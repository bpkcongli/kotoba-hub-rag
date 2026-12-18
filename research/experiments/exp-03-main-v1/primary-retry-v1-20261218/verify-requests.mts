import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const base = resolve(root, 'research/experiments/exp-03-main-v1/primary-retry-v1-20261218');
const { loadPrepared } = await import(resolve(root, 'tools/exp-03/preparation.ts'));
const { makeMainRequest } = await import(resolve(root, 'tools/exp-03/runtime.ts'));
const { jsonHash } = await import(resolve(root, 'tools/exp-03/provenance.ts'));
const { executionSlot } = await import(resolve(root, 'tools/exp-03-resume-v1/request.ts'));
const { readJournal } = await import(resolve(root, 'tools/exp-03-resume-v1/journal.ts'));
const { plan } = await loadPrepared();
const manifest = JSON.parse(await readFile(resolve(base, 'manifest.json'), 'utf8'));
const journal = await readJournal(resolve(root, 'artifacts/exp-03/exp-03-main-v1-primary-retry-v1/journal'), jsonHash(manifest));
let verified = 0;

for (const { entry } of journal) {
  if (entry.kind !== 'BEGIN') continue;

  const slot = plan.slots[entry.task.position - 1];
  assert.ok(slot);

  const snapshot = structuredClone(slot);
  const at = new Date(entry.startedAt);
  const original = makeMainRequest(plan, slot, at);
  const retry = makeMainRequest(plan, executionSlot(slot, entry.task.requestId), at);

  assert.equal(jsonHash(retry.request), entry.requestSha256);
  assert.equal(retry.request.request_id, entry.task.requestId);
  assert.equal(retry.request.payload.metadata.requestId, entry.task.requestId);
  assert.equal(retry.httpBody.requestId, entry.task.requestId);
  assert.equal(retry.httpBody.payload.metadata.requestId, entry.task.requestId);

  retry.request.request_id = slot.requestId;
  retry.request.payload.metadata.requestId = slot.requestId;
  retry.httpBody.requestId = slot.requestId;
  retry.httpBody.payload.metadata.requestId = slot.requestId;

  assert.deepEqual(retry, original);
  assert.deepEqual(slot, snapshot);
  verified++;
}

assert.equal(verified, 9);
console.log(JSON.stringify({status: 'PASS', verifiedRequests: verified, scientificInputsUnchanged: true, originalSlotsUnchanged: true, journalRequestHashesVerified: true, providerCalls: 0}));
