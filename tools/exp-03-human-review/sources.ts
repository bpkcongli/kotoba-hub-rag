import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, relative } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { hash, readJson } from '@eval02/package';
import { selectReview } from '@eval02/sampling';
import { validateReviewPacket, type ReviewPacket } from '@eval02/packets';
import type { Mode, Operation } from '@eval/metric';
import type { Requests } from '@/contracts/types';
import { generationInput } from '@/modules/rag/application/generation/input';
import { validateOutput } from '@/modules/rag/application/generation/schema';
import { parseGeneratorTranscript } from '@/modules/observability/application/generator-transcript';
import { loadMain } from '../exp-02/prepare.ts';

export const cohortRoot = 'research/experiments/exp-03-main-v1';
export const sourceRoot = `${cohortRoot}/primary-retry-v1-20261218`;
export const frozenRoot = 'research/experiments/exp-02-v1/frozen-20261216';
export const instrumentRoot = 'research/evaluation/eval-02-v2';

export function object(value: unknown): Record<string, unknown> {
  assert.ok(value !== null && typeof value === 'object' && !Array.isArray(value));

  return value as Record<string, unknown>;
}

export function array(value: unknown): unknown[] {
  assert.ok(Array.isArray(value));

  return value as unknown[];
}

export function text(value: unknown): string {
  assert.ok(typeof value === 'string' && value.length > 0);

  return value;
}

export function makePacket(
  reviewId: string,
  operation: Operation,
  mode: Mode,
  payload: Requests[Operation]['payload'],
  output: unknown,
  transcriptRaw: unknown,
  evaluatorReference: unknown,
): ReviewPacket {
  const transcript = parseGeneratorTranscript(transcriptRaw);

  assert.equal(transcript.operation, operation);

  const raw = object(JSON.parse(transcript.input));
  const evidence = array(raw.evidence).map((item) => {
    const row = object(item);

    assert.deepEqual(Object.keys(row).sort(), ['chunkId', 'sourceId', 'text']);

    return { sourceId: text(row.sourceId), chunkId: text(row.chunkId), text: text(row.text) };
  });

  assert.ok(mode !== 'LLM_ONLY' || evidence.length === 0);

  const request = { payload } as Requests[Operation];
  const expected: unknown = JSON.parse(
    generationInput(
      request,
      evidence.map((row) => ({ ...row, score: 0, scoreType: 'transcript' })),
    ),
  );

  assert.deepEqual(raw, expected, 'Transcript berbeda dari input domain DS-02 aktual');
  assert.equal(validateOutput(operation, request, output), null, 'Output tidak valid');

  const { evidence: _evidence, ...domainInput } = raw;
  void _evidence;

  return validateReviewPacket({
    reviewId,
    operation,
    domainInput,
    domainOutput: output,
    suppliedEvidence: [
      { id: 'input', origin: 'DOMAIN_INPUT', content: domainInput },
      { id: 'instructions', origin: 'DOMAIN_INPUT', content: transcript.instructions },
      ...evidence.map((row, i) => ({
        id: `context-${i + 1}`,
        origin: 'SELECTED_CONTEXT',
        content: row.text,
      })),
    ],
    evaluatorReference,
  });
}

export async function loadSources() {
  const frozen = object(await readJson(`${frozenRoot}/manifest.json`));

  assert.equal(frozen.experimentFrozen, true);
  assert.equal(frozen.runId, 'exp-03-main-v1');

  // Verify the historical package without regenerating its Git/environment metadata.
  for (const [path, expected] of Object.entries(object(frozen.bindings))) {
    assert.equal(hash(await readFile(path)), expected, `Frozen binding berubah: ${path}`);
  }

  const dataset = await loadMain();
  const populations = object(await readJson(`${frozenRoot}/populations.json`));
  const units = selectReview(
    dataset.cases.map((row) => ({
      caseId: row.case_id,
      split: row.split,
      useCase: row.evaluation.use_case,
      complexity: row.evaluation.complexity,
      operations: row.evaluation.required_operations,
    })),
    'main',
    text(populations.reviewSeed),
  );

  assert.deepEqual(units, populations.reviewUnits, 'Sampling berbeda dari daftar frozen');
  assert.equal(units.length, 360);
  assert.equal(
    units.reduce((sum, row) => sum + row.operations.length, 0),
    480,
  );

  const reportBytes = await readFile(`${sourceRoot}/report.json`);

  assert.ok(reportBytes.length <= 64 * 1024 * 1024, 'Main report melebihi 64 MiB');

  const report = object(JSON.parse(reportBytes.toString('utf8')));
  const manifest = object(await readJson(`${sourceRoot}/manifest.json`));

  assert.equal(report.primaryAnalysisVersion, 'exp-03-amended-primary-v1');
  assert.deepEqual(report.unreconciled, []);
  assert.equal(report.providerCallsByReporter, 0);
  assert.equal(object(manifest.decision).primaryAnalysisVersion, report.primaryAnalysisVersion);
  assert.equal(object(manifest.decision).originalPrimaryPreserved, true);
  assert.equal(
    hash(await readFile(`${cohortRoot}/batch-24-20261218/report.json`)),
    manifest.previousReportSha256,
  );

  const verified = new Map<string, string>();
  const candidates = new Map<string, Set<string>>();
  const bind = async (path: string, expected: unknown) => {
    const absolute = resolve(path);

    assert.ok(absolute.startsWith(resolve('.') + '/'));
    assert.equal(hash(await readFile(absolute)), expected, `Source berubah: ${path}`);

    verified.set(relative('.', absolute), text(expected));

    if (path.includes('/generator-inputs/') || path.includes('/responses/')) {
      const executionId = path.includes('/generator-inputs/')
        ? path.split('/generator-inputs/')[1]?.split('/')[0]
        : path.split('/responses/')[1]?.replace('.json', '');

      assert.ok(executionId);

      const entries = candidates.get(executionId) ?? new Set<string>();
      entries.add(absolute);
      candidates.set(executionId, entries);
    }
  };

  for (const [path, expected] of Object.entries(object(manifest.protectedBindings))) {
    await bind(path, expected);
  }

  const provenance = object(await readJson('artifacts/exp-03/exp-03-main-v1/provenance.json'));

  for (const [name, expected] of Object.entries(object(provenance.frozenArtifactsSha256))) {
    assert.ok(['manifest', 'schedule', 'populations', 'scoreSourcePolicy', 'gates'].includes(name));

    await bind(`${frozenRoot}/${name}.json`, expected);
  }

  // Archived ledger copies are authenticated by each segment's evidence manifest.
  for (const segment of await readdir(cohortRoot)) {
    if (!/^batch-.*|^primary-retry-v1-20261218$/u.test(segment)) continue;

    const path = `${cohortRoot}/${segment}/evidence-manifest.json`;
    let evidence: unknown;
    try {
      evidence = await readJson(path);
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') continue;
      throw error;
    }

    verified.set(path, hash(await readFile(path)));
    const files = object(object(evidence).files ?? {});

    for (const [name, expected] of Object.entries(files)) {
      const filePath = name.startsWith(`${cohortRoot}/${segment}/`)
        ? name
        : `${cohortRoot}/${segment}/${name}`;

      if (
        filePath.includes('/ledger/generator-inputs/') ||
        filePath.includes('/ledger/responses/') ||
        (segment === 'primary-retry-v1-20261218' &&
          ['report.json', 'manifest.json', 'decision.json'].includes(name))
      ) {
        assert.ok(!name.split('/').includes('..'));

        await bind(filePath, expected);
      }
    }
  }

  const operations = array(object(report.primary).operations).map(object);
  const originals = array(object(report.originalPrimary).operations).map(object);
  const parents = array(object(report.primary).parents).map(object);
  const selection = array(report.primarySelections).map(object);
  const schedule = array(object(await readJson(`${frozenRoot}/schedule.json`)).slots).map(object);

  assert.equal(operations.length, 2400);
  assert.equal(originals.length, 2400);
  assert.equal(parents.length, 1800);
  assert.equal(new Set(operations.map((row) => row.requestId)).size, 2400);
  assert.equal(
    new Set(operations.map((row) => `${text(row.parentId)}:${text(row.operation)}`)).size,
    2400,
  );
  assert.equal(new Set(parents.map((row) => row.parentId)).size, 1800);
  assert.deepEqual(
    selection.map((row) => row.position),
    [201, 229, 247, 1887, 2171, 2177, 2247, 2248, 2250],
  );

  for (const [index, row] of operations.entries()) {
    const original = originals[index];
    const scheduled = schedule[index];

    assert.ok(original && scheduled);
    assert.equal(original.requestId, scheduled.requestId, 'Request berbeda dari jadwal frozen');
    assert.equal(row.parentId, `${text(row.caseId)}:${text(row.mode)}:${Number(row.repetition)}`);
    assert.ok(['DOMAIN_VALID_SUCCESS', 'FAILED'].includes(text(row.status)));
    assert.equal(row.scheduledRequestId, original.requestId);

    for (const key of ['caseId', 'mode', 'repetition', 'operation', 'parentId']) {
      assert.deepEqual(row[key], original[key]);
      assert.deepEqual(row[key], scheduled[key], 'Identitas berbeda dari jadwal frozen');
    }

    const replacement = selection.find((item) => item.position === index + 1);

    assert.deepEqual(row.result, replacement ? replacement.result : original.result);
    assert.equal(row.requestId, replacement ? replacement.requestId : original.requestId);
    assert.equal(row.selectedAttempt, replacement ? 'PRIMARY_RETRY_V1' : 'ORIGINAL');
  }

  const rawCases = array(object(await readJson('research/datasets/ds-02-v2/main.json')).cases).map(
    object,
  );
  const findSource = async (executionId: string, kind: 'generator-inputs' | 'responses') => {
    const paths = [...(candidates.get(executionId) ?? [])].filter((path) =>
      path.includes(`/${kind}/`),
    );

    assert.ok(paths.length > 0, `Sumber ${kind} tidak tersedia: ${executionId}`);

    const first = await readJson(text(paths[0]));

    for (const path of paths.slice(1))
      assert.ok(isDeepStrictEqual(first, await readJson(path)), 'Arsip execution berbeda');

    return { path: relative('.', text(paths[0])), raw: first };
  };

  return {
    units,
    operations,
    originals,
    parents,
    rawCases,
    findSource,
    verified,
  };
}
