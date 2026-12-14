import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { hash, readJson } from '@eval02/package';
import { analyzeV2, object, verifyFrozenV2 } from '@eval02/v2-workflow';

const frozen = 'artifacts/eval-02/eval02b-v2-human-frozen-final-20261213';
const exported = 'artifacts/eval-02/eval02b-v2-codex-tasks-20261213';
const sessions = 'artifacts/eval-02/eval02b-v2-codex-sessions-20261213';
const original = 'artifacts/eval-02/eval02b-v2-calibration-report-20261213';

/** Recompute session provenance from raw events; never import the executable launcher. */
export function replaySessionEvents(body: string) {
  const events = body
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => object(JSON.parse(line)));
  const threads = events.filter((row) => row.type === 'thread.started');
  const turns = events.filter((row) => row.type === 'turn.completed');
  const tools = events.filter(
    (row) =>
      String(row.type).startsWith('item.') &&
      !['agent_message', 'reasoning'].includes(String(object(row.item).type)),
  );

  assert.equal(threads.length, 1);
  assert.equal(turns.length, 1);
  assert.equal(tools.length, 0);
  assert.equal(
    events.filter((row) => ['error', 'turn.failed'].includes(String(row.type))).length,
    0,
  );
  assert.equal(typeof threads[0]?.thread_id, 'string');

  return { sessionReference: threads[0]?.thread_id, observedCliUsage: turns[0]?.usage ?? null };
}

export async function replayFrozenV2() {
  const verified = await verifyFrozenV2(frozen);
  const manifest = object(await readJson(`${exported}/manifest.json`));
  const submissions = object(await readJson(`${sessions}/submissions.json`));
  const ledger: unknown = await readJson(`${sessions}/session-ledger.json`);

  assert.ok(Array.isArray(submissions.submissions) && Array.isArray(ledger));

  const rows = submissions.submissions.map(object);
  const sessionIds = new Set<unknown>();
  const bindings: Record<string, string> = {};
  const bind = async (path: string) => {
    const body = await readFile(path);
    bindings[path] = hash(body);

    return body;
  };

  assert.equal(rows.length, 87);
  assert.equal(ledger.length, 87);

  for (const request of verified.loaded.requests) {
    const prefix = `${sessions}/${request.taskId}`;
    const result = object(JSON.parse((await bind(`${prefix}.result.json`)).toString('utf8')));
    const plan = object(JSON.parse((await bind(`${prefix}.plan.json`)).toString('utf8')));
    const events = await bind(`${prefix}.events.jsonl`);
    const response = await bind(`${prefix}.response.json`);
    const stderr = await bind(`${prefix}.stderr.log`);
    const replay = replaySessionEvents(events.toString('utf8'));
    const submission = rows.find((row) => row.taskId === request.taskId);
    const ledgerRow: unknown = ledger.find((raw: unknown) => object(raw).taskId === request.taskId);

    assert.ok(submission && ledgerRow);
    assert.equal(result.taskId, request.taskId);
    assert.equal(result.requestSha256, request.requestSha256);
    assert.equal(result.eventsSha256, hash(events));
    assert.equal(result.responseSha256, hash(response));
    assert.equal(result.stderrSha256, hash(stderr));
    assert.equal(result.exportManifestSha256, hash(await readFile(`${exported}/manifest.json`)));
    assert.equal(
      result.inputSha256,
      hash(await readFile(`${exported}/${request.taskId}/prompt.txt`)),
    );
    assert.equal(result.retry, false);
    assert.equal(result.status, 'SCORED_PENDING_STRICT_IMPORT');
    assert.equal(result.exitCode, 0);
    assert.equal(result.timedOut, false);
    assert.equal(result.threadCount, 1);
    assert.equal(result.completedTurns, 1);
    assert.equal(result.externalToolEvents, 0);
    assert.equal(result.errorEvents, 0);
    assert.equal(result.sessionReference, replay.sessionReference);
    assert.deepEqual(result.observedCliUsage, replay.observedCliUsage);
    assert.ok(Date.parse(String(result.startedAt)) > Date.parse(String(manifest.frozenAt)));
    assert.ok(Date.parse(String(result.finishedAt)) >= Date.parse(String(result.startedAt)));

    for (const [key, value] of Object.entries(plan)) {
      if (key === 'status') {
        assert.equal(value, 'CHECKPOINT_BEFORE_DISPATCH');
      } else {
        assert.deepEqual(result[key], value, `Plan/result berbeda: ${key}`);
      }
    }

    assert.deepEqual(result, ledgerRow);
    assert.equal(submission.requestSha256, request.requestSha256);
    assert.equal(submission.status, 'SCORED');
    assert.equal(object(submission.session).sessionReference, replay.sessionReference);
    assert.deepEqual(submission.response, JSON.parse(response.toString('utf8')));
    assert.equal(result.usage, null);
    assert.equal(result.costUsd, null);
    assert.equal(result.servedModelRevision, null);
    assert.ok(!sessionIds.has(replay.sessionReference));

    sessionIds.add(replay.sessionReference);
  }

  const temp = await mkdtemp(join(tmpdir(), 'review01-v2-replay-'));

  try {
    const report = await analyzeV2(
      frozen,
      exported,
      `${sessions}/submissions.json`,
      `${temp}/report`,
    );
    const saved = object(await readJson(`${original}/analysis.json`));
    const { recordedAt: replayTime, ...replayed } = report;
    const { recordedAt: historicalTime, ...historical } = saved;

    assert.ok(typeof replayTime === 'string' && typeof historicalTime === 'string');
    assert.deepEqual(replayed, historical);

    for (const name of ['judge-import.json', 'paired-units.json']) {
      assert.deepEqual(
        await readJson(`${temp}/report/${name}`),
        await readJson(`${original}/${name}`),
      );
    }

    return {
      schemaVersion: 'review-01-v2-full-replay-v1',
      verifiedAt: new Date().toISOString(),
      node: process.version,
      consumer: 'review-01-consumer-v1',
      status: 'PASS_COHORT_SPECIFIC_FULL_CHAIN_REPLAY',
      chain: [
        'SOURCE_PACKET_OVERLAY',
        'HUMAN_IMPACT_AUDIT',
        'WORKING_RATINGS_AND_SIGNOFF',
        'FROZEN_RATINGS',
        'EXPORTED_REQUESTS_AND_PROMPTS',
        'RAW_SESSION_EVENTS_AND_RESPONSES',
        'STRICT_IMPORT',
        'PAIRED_UNITS',
        'BOOTSTRAP_ANALYSIS',
      ],
      scheduledParents: report.scheduledParents,
      scheduledChildren: report.scheduledChildren,
      requestsAndSessions: sessionIds.size,
      judge: report.judge,
      parentQ: report.parentQ.agreement,
      identical: ['judge-import', 'paired-units', 'analysis except recordedAt'],
      historicalSourceEquivalence: 'NOT_CLAIMED_UNRECOVERED_HISTORICAL_SOURCE',
      providerCalls: 0,
      mainFreezeReady: false,
      sourceArtifactBindings: {
        ...bindings,
        [`${frozen}/freeze.json`]: hash(await readFile(`${frozen}/freeze.json`)),
        [`${exported}/manifest.json`]: hash(await readFile(`${exported}/manifest.json`)),
        [`${sessions}/submissions.json`]: hash(await readFile(`${sessions}/submissions.json`)),
        [`${sessions}/session-ledger.json`]: hash(
          await readFile(`${sessions}/session-ledger.json`),
        ),
        [`${original}/analysis.json`]: hash(await readFile(`${original}/analysis.json`)),
      },
    };
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}

// Importing this module only exposes offline helpers; running it never invokes a model.
if (process.argv[1]?.endsWith('/replay-v2.ts')) {
  const report = await replayFrozenV2();
  const output = process.argv[2];

  if (output) {
    await writeFile(output, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  }

  console.log(
    JSON.stringify(
      { status: report.status, sessions: report.requestsAndSessions, parentQ: report.parentQ },
      null,
      2,
    ),
  );
}
