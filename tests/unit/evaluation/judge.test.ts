import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test, type TestContext } from 'node:test';
import { makeCodexRequest, validateCodexResponse } from '@eval02/judge';
import { exportCodexJudge, importCodexJudge, loadJudgeBundle, planJudge } from '@eval02/judge-run';
import { hash, readJson } from '@eval02/package';
import { writeReviewPackets } from '@eval02/packets';
import { judgeAssessment, packetImport, reviewPacket } from '@tests/__fixtures__/judge-fixture';

const bindings = {
  judgeConfigSha256: 'a'.repeat(64),
  promptSha256: 'b'.repeat(64),
  rubricSha256: 'c'.repeat(64),
};
const identity = {
  mode: 'LLM_ONLY' as const,
  operation: 'evaluate' as const,
  outcome: 'DOMAIN_VALID_SUCCESS' as const,
};
const session = (label: string) => ({
  model: 'gpt-6.1-sol',
  reasoningEffort: 'medium',
  sessionReference: label,
  referenceKind: 'OPERATOR_LABEL',
  modelSelectionEvidence: 'Synthetic operator attestation only.',
  clientVersion: null,
  contextIsolated: true,
  externalToolsUsed: false,
  usage: null,
  costUsd: null,
});

async function setup(t: TestContext) {
  const directory = await mkdtemp(join(tmpdir(), 'eval02-codex-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const input = join(directory, 'input.json');
  const bundle = join(directory, 'bundle');
  const exported = join(directory, 'export');
  const submitted = join(directory, 'submissions.json');
  await writeFile(input, JSON.stringify(await packetImport()));
  await writeReviewPackets(input, bundle);
  await exportCodexJudge(bundle, exported);
  const loaded = await loadJudgeBundle(bundle);
  const first = loaded.requests[0];

  assert.ok(first);

  const response = {
    taskId: first.taskId,
    requestSha256: first.requestSha256,
    assessment: judgeAssessment(),
  };
  const row = {
    taskId: first.taskId,
    requestSha256: first.requestSha256,
    status: 'SCORED',
    response,
    session: session('synthetic-session-1'),
  };
  const submissions = {
    schemaVersion: 'eval-02-codex-submissions-v1',
    provenance: 'SYNTHETIC_TEST',
    submissions: [row],
  };
  const run = async (value: unknown, suffix: string) => {
    await writeFile(submitted, JSON.stringify(value));
    return importCodexJudge(bundle, exported, submitted, join(directory, suffix));
  };

  return { directory, bundle, exported, submitted, loaded, first, row, submissions, run };
}

await test('Codex request binds exact packet/config/schema and never carries private treatment identity', () => {
  const packet = reviewPacket();

  const request = makeCodexRequest(packet, bindings);

  assert.equal(request.model, 'gpt-6.1-sol');
  assert.equal(request.reasoningEffort, 'medium');
  assert.deepEqual(makeCodexRequest(packet, bindings), request);
  assert.notEqual(
    makeCodexRequest(packet, { ...bindings, rubricSha256: 'd'.repeat(64) }).requestSha256,
    request.requestSha256,
  );
  assert.notEqual(
    makeCodexRequest({ ...packet, domainOutput: { numericScore: 0 } }, bindings).requestSha256,
    request.requestSha256,
  );
  assert.doesNotMatch(JSON.stringify(request), /caseId|ADAPTIVE|SINGLE_STAGE|LLM_ONLY|humanRater/);
});

await test('Imported Codex JSON validates task/hash, rubric anchors, evidence IDs and output pointers', () => {
  const request = makeCodexRequest(reviewPacket(), bindings);
  const response = {
    taskId: request.taskId,
    requestSha256: request.requestSha256,
    assessment: judgeAssessment(),
  };

  assert.equal(validateCodexResponse(response, request, identity).composite.value, 1);

  for (const altered of [
    { ...response, taskId: 'b'.repeat(64) + '-evaluate' },
    { ...response, requestSha256: 'b'.repeat(64) },
    { ...response, humanScore: 1 },
    { ...response, assessment: {} },
    {
      ...response,
      assessment: {
        ...response.assessment,
        claims: response.assessment.claims.map((row) => ({
          ...row,
          suppliedEvidenceIds: ['reference-only'],
        })),
      },
    },
    {
      ...response,
      assessment: {
        ...response.assessment,
        claims: response.assessment.claims.map((row) => ({ ...row, outputPointer: '/absent' })),
      },
    },
    {
      ...response,
      assessment: {
        ...response.assessment,
        ratings: {
          ...response.assessment.ratings,
          answer_correctness: { ...response.assessment.ratings.answer_correctness, value: 0.7 },
        },
      },
    },
  ]) {
    assert.throws(() => validateCodexResponse(altered, request, identity));
  }
});

await test('Export creates isolated task folders, operator template and strict schema without API dispatch', async (t) => {
  const data = await setup(t);

  const plan = await planJudge(data.bundle);
  const prompt = await readFile(join(data.exported, data.first.taskId, 'prompt.txt'), 'utf8');

  assert.equal(plan.client, 'CODEX');
  assert.equal(plan.executionMode, 'MANUAL_SEPARATE_CODEX_SESSION');
  assert.equal(plan.toolingProviderCalls, 0);
  assert.equal(plan.costUsd, null);
  assert.equal(plan.scoreableSlots, 3);
  assert.match(prompt, /Sesi harus baru/);
  assert.match(prompt, /gpt-6.1-sol/);
  assert.doesNotMatch(prompt, /pilot-\d|caseId|requestId/);
  assert.doesNotMatch(JSON.stringify(data.first.packet), /ADAPTIVE|SINGLE_STAGE|LLM_ONLY/);
  assert.equal((await stat(data.exported)).mode & 0o777, 0o700);
  assert.equal(
    (await stat(join(data.exported, data.first.taskId, 'prompt.txt'))).mode & 0o777,
    0o600,
  );

  const template = await readJson(join(data.exported, 'submission-template.json'));

  assert.match(JSON.stringify(template), /NOT_EXECUTED/);
  await assert.rejects(exportCodexJudge(data.bundle, data.exported), { code: 'EEXIST' });
});

await test('Valid manual submission produces ratings for all96 slots with unknown cost/calls preserved', async (t) => {
  const data = await setup(t);

  const report = await data.run(data.submissions, 'imported');

  assert.equal(report.acceptedAssessments, 1);
  assert.equal(report.recordedSessions, 1);
  assert.equal(report.scheduledChildSlots, 96);
  assert.equal(report.unimportedScoreableSlots, 2);
  assert.equal(report.toolingProviderCalls, 0);
  assert.equal(report.underlyingModelCalls, null);
  assert.equal(report.estimatedCostUsd, null);
  assert.equal(report.reportedCostUsd, null);
  assert.equal(report.finalCalibrationApproved, false);
  assert.equal(
    report.results.find((row) => row.taskId === data.first.taskId)?.ratings.answer_correctness
      .value,
    1,
  );
  assert.ok(
    report.results
      .filter((row) => row.status !== 'SCORED')
      .every((row) => row.ratings.faithfulness.value === null),
  );
  assert.deepEqual(
    await readFile(join(data.directory, 'imported/submissions.json')),
    await readFile(data.submitted),
  );
  await assert.rejects(
    importCodexJudge(data.bundle, data.exported, data.submitted, join(data.directory, 'imported')),
    { code: 'EEXIST' },
  );
});

await test('Invalid assessment remains recorded with raw response and no semantic zero', async (t) => {
  const data = await setup(t);

  const report = await data.run(
    {
      ...data.submissions,
      submissions: [{ ...data.row, response: { ...data.row.response, assessment: {} } }],
    },
    'invalid-assessment',
  );

  assert.equal(report.acceptedAssessments, 0);
  assert.equal(report.invalidAssessments, 1);
  assert.equal(report.recordedSessions, 1);

  const rejected = report.results.find((row) => row.taskId === data.first.taskId);

  assert.equal(rejected?.status, 'INVALID_RESPONSE');
  assert.equal(rejected?.ratings.answer_correctness.value, null);
  assert.match(
    await readFile(join(data.directory, 'invalid-assessment/submissions.json'), 'utf8'),
    /"assessment":\{\}/,
  );
});

await test('Wrong/duplicate tasks, reused sessions, wrong model and inconsistent attestations are rejected', async (t) => {
  const data = await setup(t);
  const second = data.loaded.requests[1];

  assert.ok(second);

  const secondRow = {
    ...data.row,
    taskId: second.taskId,
    requestSha256: second.requestSha256,
    response: { ...data.row.response, taskId: second.taskId, requestSha256: second.requestSha256 },
  };

  for (const [index, change] of [
    { provenance: 'OBSERVED_OUTPUTS' },
    { submissions: [data.row, data.row] },
    { submissions: [data.row, secondRow] },
    { submissions: [{ ...data.row, taskId: 'f'.repeat(64) + '-evaluate' }] },
    { submissions: [{ ...data.row, requestSha256: 'f'.repeat(64) }] },
    { submissions: [{ ...data.row, session: null }] },
    { submissions: [{ ...data.row, session: { ...data.row.session, model: 'gpt-6.1-terra' } }] },
    { submissions: [{ ...data.row, session: { ...data.row.session, contextIsolated: false } }] },
    { submissions: [{ ...data.row, session: { ...data.row.session, externalToolsUsed: true } }] },
    { submissions: [{ ...data.row, session: { ...data.row.session, costUsd: 0 } }] },
    { submissions: [{ ...data.row, status: 'UNKNOWN' }] },
  ].entries()) {
    await assert.rejects(data.run({ ...data.submissions, ...change }, `rejected-${index}`));
  }
});

await test('Failure/unknown/not-executed sessions remain in report and cannot become success ratings', async (t) => {
  const data = await setup(t);
  const rows = data.loaded.requests.map((request, index) => ({
    taskId: request.taskId,
    requestSha256: request.requestSha256,
    status: ['FAILED', 'UNKNOWN', 'NOT_EXECUTED'][index],
    response: null,
    session: index === 2 ? null : session(`synthetic-session-${index}`),
  }));

  const report = await data.run({ ...data.submissions, submissions: rows }, 'failure-statuses');

  assert.equal(report.acceptedAssessments, 0);
  assert.equal(report.recordedSessions, 2);
  assert.equal(report.results.filter((row) => row.status === 'FAILED').length, 1);
  assert.equal(report.results.filter((row) => row.status === 'UNKNOWN').length, 1);
  assert.ok(report.results.every((row) => row.ratings.answer_correctness.value === null));
});

await test('Task export tampering is rejected while human sheet edits remain separate from judge import', async (t) => {
  const data = await setup(t);
  await writeFile(join(data.bundle, 'human/rating-sheet.json'), '{"human":"edited independently"}');

  assert.equal((await data.run(data.submissions, 'after-human-edit')).acceptedAssessments, 1);

  const promptPath = join(data.exported, data.first.taskId, 'prompt.txt');
  const oldPromptHash = hash(await readFile(promptPath));
  await writeFile(promptPath, 'Tampered context');

  await assert.rejects(data.run(data.submissions, 'after-tamper'), /berubah/);

  const manifestPath = join(data.exported, 'manifest.json');
  const manifestBody = await readFile(manifestPath, 'utf8');
  await writeFile(manifestPath, manifestBody.replace(oldPromptHash, hash('Tampered context')));

  await assert.rejects(data.run(data.submissions, 'after-rehash'), /Konten task Codex berubah/);
});

await test('CLI rejects obsolete direct-API execute invocation even with an API key present', () => {
  const result = spawnSync(
    process.execPath,
    [
      '--import',
      'tsx',
      'tools/eval-02/workflow-cli.ts',
      'judge',
      'fake-bundle',
      'fake-run',
      'fake-auth',
      '--execute',
    ],
    {
      encoding: 'utf8',
      env: { ...process.env, OPENAI_API_KEY: 'unused-fixture-only' },
    },
  );

  assert.equal(result.status, 1);
  assert.match(result.stderr, /Pemanggilan API\/--execute tidak tersedia/);
});
