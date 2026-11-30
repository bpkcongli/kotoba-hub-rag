import { resolve } from 'node:path';
import type { RubricBundle } from '@/modules/knowledge/application/public';
import { loadApprovedCorpus } from '@/modules/knowledge/interface/secondary/corpus/corpus-loader';
import { loadRubricBundle } from '@/modules/knowledge/interface/secondary/corpus/rubric-loader';
import { ConfigError } from '@/shared/errors/config-error';

export async function readGradingBundle(
  env: Readonly<Record<string, unknown>>,
): Promise<RubricBundle | null> {
  const path = env.UC02_RUBRIC_BUNDLE;
  const digest = env.UC02_RUBRIC_BUNDLE_SHA256;
  if (path === undefined && digest === undefined) {
    return null;
  }

  if (
    typeof path !== 'string' ||
    !path.trim() ||
    typeof digest !== 'string' ||
    !/^[a-f0-9]{64}$/.test(digest)
  ) {
    throw new ConfigError(['UC02_RUBRIC_BUNDLE', 'UC02_RUBRIC_BUNDLE_SHA256']);
  }

  async function safely<T>(stage: string, action: () => Promise<T>): Promise<T> {
    try {
      return await action();
    } catch (error) {
      const raw = error instanceof Error && 'code' in error ? error.code : null;
      const code =
        raw === 'ENOENT'
          ? 'MISSING'
          : raw === 'EACCES' || raw === 'EPERM'
            ? 'PERMISSION_DENIED'
            : raw === 'INTEGRITY_ERROR' || raw === 'RUBRIC_INTEGRITY'
              ? 'INTEGRITY_ERROR'
              : 'INVALID';

      throw new ConfigError([`${stage}_${code}`]);
    }
  }

  const corpus = await safely('SOURCE_CORPUS', () => loadApprovedCorpus(process.cwd()));

  return safely('UC02_RUBRIC_BUNDLE', () => loadRubricBundle(resolve(path), corpus, digest));
}
