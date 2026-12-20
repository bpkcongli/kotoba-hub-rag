import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, readdir } from 'node:fs/promises';
import { resolve, relative } from 'node:path';

import { parseTraceEvent } from '@/modules/observability/application/public';
import { array, object, text } from '../exp-03-human-review/sources.ts';
import { caseMeans, modes, type CaseInfo, type Mode, type ParentScore } from './quality.ts';

export const cohort = 'research/experiments/exp-03-main-v1';
export const closure = `${cohort}/closure-20261221`;
export const frozen = 'research/experiments/exp-02-v1/frozen-20261216';
export const hash = (bytes: Buffer | string) => createHash('sha256').update(bytes).digest('hex');

export function finite(value: unknown): number {
  assert.ok(typeof value === 'number' && Number.isFinite(value), 'Nonfinite numeric source');

  return value;
}

export function modeOf(value: unknown): Mode {
  assert.ok(
    modes.some((mode) => mode === value),
    'Invalid mode',
  );

  return value as Mode;
}

export async function loadAnalysisSources() {
  const bindings: Record<string, string> = {};
  const read = async (path: string, expected?: unknown): Promise<unknown> => {
    const bytes = await readFile(path);
    const digest = hash(bytes);
    if (expected !== undefined) assert.equal(digest, expected, `Changed source: ${path}`);
    bindings[relative('.', resolve(path))] = digest;

    return JSON.parse(bytes.toString('utf8')) as unknown;
  };
  const closureManifest = object(await read(`${closure}/evidence-manifest.json`));
  const closureRead = (name: string) => {
    const expected = object(closureManifest.files)[name];
    assert.ok(typeof expected === 'string', `Missing closure binding: ${name}`);

    return read(`${closure}/${name}`, expected);
  };
  const summary = object(await closureRead('closure.json'));
  assert.equal(summary.exp03Complete, true);
  const parentsRaw = array(await closureRead('quality-parents.json')).map(object);
  const children = array(await closureRead('quality-children.json')).map(object);
  const audit = object(await closureRead('pooled-audit/analysis.json'));
  const freeze = object(await read(`${frozen}/manifest.json`));
  const frozenBindings = object(freeze.bindings);
  const frozenRead = (path: string) => {
    assert.ok(typeof frozenBindings[path] === 'string', `Not frozen: ${path}`);

    return read(path, frozenBindings[path]);
  };
  const plan = object(
    await frozenRead('research/experiments/exp-02-v1/analysis-plan-final-20261216.json'),
  );
  const provenance = object(await read('artifacts/exp-03/exp-03-main-v1/provenance.json'));
  const frozenHashes = object(provenance.frozenArtifactsSha256);
  assert.equal(bindings[`${frozen}/manifest.json`], frozenHashes.manifest);
  const populations = object(
    await read(`${frozen}/populations.json`, text(frozenHashes.populations)),
  );
  const dataset = object(await frozenRead('research/datasets/ds-02-v2/main.json'));
  const evidenceMap = object(await frozenRead('research/datasets/ds-02-v2/evidence-map.json'));
  const universes = object(await frozenRead('research/datasets/ds-02-v2/qrels-universes.json'));
  const rawCases = array(dataset.cases).map(object);
  const labels = new Map(
    array(populations.lessonClusters).map((raw) => {
      const row = object(raw);

      return [text(row.caseId), text(row.clusterId)];
    }),
  );
  const cases: CaseInfo[] = rawCases.map((row) => {
    const evaluation = object(row.evaluation);
    const caseId = text(row.case_id);
    const component = labels.get(caseId);
    assert.ok(component, 'Missing full-dataset lesson component');

    return {
      caseId,
      component,
      endpoint: evaluation.use_case === 'ONBOARDING' ? 'Q3_ONBOARDING' : 'Q4',
      useCase: text(evaluation.use_case),
      complexity: text(evaluation.complexity),
      level: text(evaluation.level),
      locale: text(evaluation.locale),
    };
  });
  assert.equal(cases.length, 120);
  assert.equal(new Set(labels.values()).size, 11);
  assert.deepEqual(
    cases.filter((row) => row.endpoint === 'Q4').map((row) => row.caseId),
    populations.primaryEligible,
  );
  const parents: ParentScore[] = parentsRaw.map((row) => {
    const score = object(row.score);
    assert.ok(['OK', 'NOT_EVALUABLE'].includes(text(score.status)));
    assert.equal(score.value === null, score.status === 'NOT_EVALUABLE');

    return {
      parentId: text(row.parentId),
      caseId: text(row.caseId),
      mode: modeOf(row.mode),
      repetition: finite(row.repetition),
      endpoint: row.endpoint === 'Q4' ? 'Q4' : 'Q3_ONBOARDING',
      value: score.value === null ? null : finite(score.value),
      reason: score.reason === null ? null : text(score.reason),
    };
  });
  caseMeans(cases, parents);
  assert.equal(children.length, 2400);

  const authenticatedRead = async (directory: string, name: string) => {
    const manifest = object(await read(`${directory}/evidence-manifest.json`));
    const files = object(manifest.files ?? manifest.bindings);
    const path = `${directory}/${name}`;
    const expected = files[name] ?? files[path];
    assert.ok(typeof expected === 'string', `Missing evidence binding: ${path}`);

    return read(path, expected);
  };
  const primary = object(
    await authenticatedRead(`${cohort}/primary-retry-v1-20261218`, 'report.json'),
  );
  const imputation = object(
    await authenticatedRead(`${cohort}/cost-imputation-v1-20261218`, 'summary.json'),
  );
  const executions = new Map<
    string,
    { events: ReturnType<typeof parseTraceEvent>[]; raw: Record<string, unknown> }
  >();
  const addExecutions = (raw: unknown) => {
    for (const value of array(raw)) {
      const row = object(value);
      const inspection = object(row.inspection);
      const executionId = text(object(inspection.correlation).executionId);
      const previous = executions.get(executionId);
      if (previous) {
        assert.deepEqual(previous.raw, row, 'Conflicting archived execution');
        continue;
      }
      assert.equal(inspection.traceIntegrity, 'VALID');
      const events = array(row.events).map(parseTraceEvent);
      assert.ok(events.every((event) => event.correlation.executionId === executionId));
      executions.set(executionId, { events, raw: row });
    }
  };

  addExecutions(await authenticatedRead(`${cohort}/batch-03-20261218`, 'export/executions.json'));
  for (const segment of (await readdir(cohort))
    .filter((name) => name.startsWith('batch-'))
    .sort()) {
    try {
      await readFile(`${cohort}/${segment}/report.json`);
    } catch (error) {
      if (error instanceof Error && 'code' in error && error.code === 'ENOENT') continue;
      throw error;
    }
    const report = await authenticatedRead(`${cohort}/${segment}`, 'report.json');
    addExecutions(object(report).executions);
  }
  addExecutions(primary.executions);
  const inventory = object(object(primary.combinedAccounting).input);
  const executionIds = array(inventory.executions).map((row) => text(object(row).executionId));
  assert.equal(executionIds.length, 2411);
  assert.deepEqual(
    [...executions.keys()].sort(),
    executionIds.sort(),
    'Missing actual execution trace',
  );

  const originalOperations = array(object(primary.originalPrimary).operations).map(object);
  const amendedOperations = array(object(primary.primary).operations).map(object);
  assert.equal(originalOperations.length, 2400);
  assert.equal(amendedOperations.length, 2400);
  for (const [index, original] of originalOperations.entries()) {
    const amended = amendedOperations[index];
    assert.ok(amended);
    for (const key of ['parentId', 'caseId', 'mode', 'repetition', 'operation']) {
      assert.deepEqual(amended[key], original[key], 'Original/amended schedule mismatch');
    }
    if (original.status === 'DOMAIN_VALID_SUCCESS') {
      assert.deepEqual(
        amended.result,
        original.result,
        'Successful original score cannot be reassigned to a different output',
      );
    }
  }
  const originalByParent = new Map<string, Record<string, unknown>[]>();
  for (const row of originalOperations) {
    const key = text(row.parentId);
    originalByParent.set(key, [...(originalByParent.get(key) ?? []), row]);
  }
  const originals = parents.map((parent) => {
    const rows = originalByParent.get(parent.parentId);
    assert.ok(rows);
    const changed = rows.some((row) => row.status !== 'DOMAIN_VALID_SUCCESS');

    return {
      ...parent,
      value: changed ? null : parent.value,
      reason: changed ? 'ORIGINAL_OPERATION_UNAVAILABLE' : parent.reason,
    };
  });

  return {
    cases,
    parents,
    originals,
    children,
    rawCases,
    evidenceMap,
    universes,
    primary,
    imputation,
    summary,
    audit,
    populations,
    plan,
    executions,
    bindings,
  };
}

export type AnalysisSources = Awaited<ReturnType<typeof loadAnalysisSources>>;
