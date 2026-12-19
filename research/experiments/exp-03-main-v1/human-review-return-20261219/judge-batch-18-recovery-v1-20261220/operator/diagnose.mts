import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';

import { assertReconciledFailure } from '/home/user/Testing/kotoba-hub-rag/tools/exp-03-scoring/attempts.ts';
import { inspectEvents } from '/home/user/Testing/kotoba-hub-rag/tools/exp-03-scoring/session-audit.ts';

const evidence = 'research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220';
const workspace = 'artifacts/exp-03/exp-03-main-v1-scoring-batch18-recovery-v1-20261220';
const taskId = 'abd417440405fab8f31ae191485541bd16587f17245816bcb76b1838b64234a6-evaluate';
const resultPath = `${workspace}/sessions/${taskId}.result.json`;
const bytes = await readFile(resultPath);
const result = JSON.parse(bytes.toString('utf8'));
const sha = (value: Uint8Array) => createHash('sha256').update(value).digest('hex');
const eventAudit = inspectEvents(await readFile(`${workspace}/sessions/${taskId}.events.jsonl`, 'utf8'));

assert.equal(result.status, 'FAILED');
assert.equal(result.exitCode, 1);
assert.equal(result.timedOut, false);
assert.equal(eventAudit.threadCount, 1);
assert.equal(eventAudit.completedTurns, 0);
assert.equal(eventAudit.externalToolEvents, 0);
assert.equal(eventAudit.errorEvents, 2);
assert.equal(eventAudit.usageLimitReached, false);

for (const [suffix, field] of [['response.json', 'responseSha256'], ['events.jsonl', 'eventsSha256'], ['stderr.log', 'stderrSha256']]) {
  assert.equal(sha(await readFile(`${workspace}/sessions/${taskId}.${suffix}`)), result[field]);
}

let continuationRejection: string | null = null;
try {
  assertReconciledFailure(result, sha(bytes), sha(bytes), eventAudit, 'STREAM_TRANSPORT_RESPONSE_BODY_DECODE_ERROR');
} catch (error) {
  continuationRejection = error instanceof Error ? error.message : String(error);
}
assert.ok(continuationRejection);

const diagnostic = {
  schemaVersion: 'exp-03-judge-failure-diagnostic-v1',
  recordedAt: new Date().toISOString(),
  task: 'EXP-03',
  batch: 18,
  taskId,
  resultPath,
  resultSha256: sha(bytes),
  responseSha256: result.responseSha256,
  eventsSha256: result.eventsSha256,
  stderrSha256: result.stderrSha256,
  status: result.status,
  exitCode: result.exitCode,
  timedOut: result.timedOut,
  strictImportError: result.strictImportError,
  eventAudit,
  observedError: 'stream disconnected before completion: Transport error: network error: error decoding response body',
  classification: 'STREAM_TRANSPORT_RESPONSE_BODY_DECODE_ERROR',
  ordinaryContinuationAllowed: false,
  ordinaryContinuationRejection: continuationRejection,
  classificationIsUsageLimit: false,
  retryAuthorized: false,
  originalResponseModified: false,
  disposition: 'RETAIN_FAILED_NO_SEMANTIC_SCORES',
  holdReason: 'TRANSPORT_FAILURE_REQUIRES_EXPLICIT_RECOVERY_DECISION',
  remainingUnattemptedTaskCount: 0,
  additionalProviderCalls: 0,
  usage: null,
  costUsd: null,
};
await writeFile(`${evidence}/failure-diagnostic.json`, `${JSON.stringify(diagnostic, null, 2)}\n`, { flag: 'wx' });
console.log(JSON.stringify({ classification: diagnostic.classification, ordinaryContinuationAllowed: false, remainingUnattemptedTaskCount: 0, additionalProviderCalls: 0 }));
