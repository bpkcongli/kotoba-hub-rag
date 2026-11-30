import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { readConfig } from '@/bootstrap/config';
import { readGradingBundle } from '@/bootstrap/grading-config';
import { readExecutionPolicy } from '@/modules/execution/application/execution-policy';
import { readQdrantConfig } from '@/modules/knowledge/application/connection-settings';
import { createIndexReadinessProbe } from '@/modules/knowledge/interface/secondary/qdrant/readiness';
import { readDeepPolicy } from '@/modules/rag/application/pipelines/deep-config';
import { readEvidencePolicy } from '@/modules/rag/application/pipelines/evidence';
import { readRouterPolicy } from '@/modules/rag/application/pipelines/router';
import { readContextConfig } from '@/modules/rag/infrastructure/config/context';
import { readHfConfig } from '@/modules/rag/infrastructure/config/hf-config';
import { readOpenAiConfig } from '@/modules/rag/infrastructure/config/openai-config';
import { readRetrievalConfig } from '@/modules/rag/infrastructure/config/retrieval';
import { ConfigError } from '@/shared/errors/config-error';

export class DeploymentCheckError extends Error {
  readonly stage: string;
  readonly code: string;

  constructor(stage: string, code: string) {
    super(code);
    this.name = 'DeploymentCheckError';
    this.stage = stage;
    this.code = code;
  }
}

export async function checkMountedRuntime(env: Readonly<Record<string, unknown>>): Promise<void> {
  let stage = 'config';

  try {
    const app = readConfig(env);
    const hf = readHfConfig(env);
    const qdrant = readQdrantConfig(env);
    const openAi = readOpenAiConfig(env);

    if (openAi) {
      readContextConfig(env, openAi);
    }

    readEvidencePolicy(env);
    readRouterPolicy(env);
    readDeepPolicy(env);
    readExecutionPolicy(env);

    if (
      app.api.token === null ||
      app.api.corpusVersion === null ||
      !openAi ||
      (app.api.allowedModes.some((mode) => mode !== 'LLM_ONLY') &&
        (!hf || !qdrant || env.RETRIEVAL_ENABLED !== 'true'))
    ) {
      throw new DeploymentCheckError(stage, 'MODE_CAPABILITY_MISSING');
    }

    stage = 'source-rubric';
    const rubric = await readGradingBundle(env);

    if (!rubric) {
      throw new DeploymentCheckError(stage, 'RUBRIC_NOT_CONFIGURED');
    }

    stage = 'retrieval-manifest';
    const retrieval = await readRetrievalConfig({ ...env, RETRIEVAL_ENABLED: 'true' });

    if (
      retrieval &&
      (retrieval.index.corpusVersion !== app.api.corpusVersion ||
        retrieval.index.corpusVersion !== rubric.corpusVersion)
    ) {
      throw new DeploymentCheckError(stage, 'CORPUS_MISMATCH');
    }

    // Disabled provider flags remain supported by the isolated OPS fixture.
    // Enabled deployment configurations must bind every requested RAG capability explicitly.
    if (
      retrieval &&
      ((env.RETRIEVAL_ENABLED === 'true' && (!qdrant || !hf || hf.profile !== 'DENSE')) ||
        (hf && hf.profile !== retrieval.index.retrievalProfile))
    ) {
      throw new DeploymentCheckError(stage, 'RETRIEVAL_CONFIG_MISMATCH');
    }

    if (qdrant && retrieval) {
      stage = 'qdrant-index';
      await createIndexReadinessProbe(qdrant, retrieval.index)();
    }
  } catch (error) {
    if (error instanceof DeploymentCheckError) {
      throw error;
    }

    const configCode = error instanceof ConfigError ? error.fields[0] : undefined;
    const adapterCode = error instanceof Error && 'code' in error ? error.code : undefined;
    const code = configCode ?? adapterCode;

    throw new DeploymentCheckError(
      stage,
      typeof code === 'string' && /^[A-Z_0-9]{1,100}$/.test(code) ? code : 'VALIDATION_FAILED',
    );
  }
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  void checkMountedRuntime(process.env)
    .then(() => process.stdout.write(`${JSON.stringify({ status: 'ready' })}\n`))
    .catch((error: unknown) => {
      const failure =
        error instanceof DeploymentCheckError
          ? { status: 'not_ready', stage: error.stage, code: error.code }
          : { status: 'not_ready', stage: 'config', code: 'VALIDATION_FAILED' };

      process.stderr.write(`${JSON.stringify(failure)}\n`);
      process.exitCode = 1;
    });
}
