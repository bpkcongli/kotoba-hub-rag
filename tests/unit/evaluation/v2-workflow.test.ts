import assert from 'node:assert/strict';
import { test } from 'node:test';
import { makeCodexRequest } from '@eval02/judge';
import { validateV2Submissions } from '@eval02/v2-workflow';
import { reviewPacket } from '@tests/__fixtures__/judge-fixture';

function fixture() {
  const requests = ['a', 'b'].map((id) =>
    makeCodexRequest(
      { ...reviewPacket(), reviewId: id.repeat(64) },
      {
        judgeConfigSha256: 'c'.repeat(64),
        promptSha256: 'd'.repeat(64),
        rubricSha256: 'e'.repeat(64),
      },
    ),
  );
  const raw = {
    schemaVersion: 'eval-02-codex-submissions-v1',
    provenance: 'OBSERVED_OUTPUTS',
    submissions: requests.map((row, index) => ({
      taskId: row.taskId,
      requestSha256: row.requestSha256,
      status: 'SCORED',
      response: {},
      session: {
        model: 'gpt-6.1-sol',
        reasoningEffort: 'medium',
        sessionReference: `session-${index}`,
        referenceKind: 'CLIENT_SESSION_ID',
        modelSelectionEvidence: 'Synthetic operator attestation',
        clientVersion: '0.177.3',
        contextIsolated: true,
        externalToolsUsed: false,
        usage: null,
        costUsd: null,
      },
    })),
  };

  return { requests, raw };
}

await test('v2 import retains failures and missing tasks without inventing scored pairs', () => {
  const { requests, raw } = fixture();
  const row = raw.submissions[0];
  assert.ok(row);
  const partial = {
    ...raw,
    submissions: [{ ...row, status: 'FAILED', session: null, response: null }],
  };

  const result = validateV2Submissions(partial, requests);

  assert.equal(result.rows.length, 1);
  assert.equal(result.rows[0]?.status, 'FAILED');
  assert.equal(result.sessions.length, 0);
});

await test('v2 import rejects cross-version request bindings and duplicate task/session identities', () => {
  const { requests, raw } = fixture();
  const first = raw.submissions[0];
  const second = raw.submissions[1];
  assert.ok(first && second);

  assert.throws(() =>
    validateV2Submissions(
      { ...raw, submissions: [{ ...first, requestSha256: '0'.repeat(64) }] },
      requests,
    ),
  );
  assert.throws(() => validateV2Submissions({ ...raw, submissions: [first, first] }, requests));
  assert.throws(
    () =>
      validateV2Submissions(
        { ...raw, submissions: [first, { ...second, session: first.session }] },
        requests,
      ),
    /berulang/,
  );
});

await test('v2 import refuses scored rows without session, tools, invented costs and failure responses', () => {
  const { requests, raw } = fixture();
  const first = raw.submissions[0];
  assert.ok(first);

  for (const row of [
    { ...first, session: null },
    { ...first, session: { ...first.session, externalToolsUsed: true } },
    { ...first, session: { ...first.session, costUsd: 0 } },
    { ...first, status: 'FAILED' },
  ]) {
    assert.throws(() => validateV2Submissions({ ...raw, submissions: [row] }, requests));
  }
});
