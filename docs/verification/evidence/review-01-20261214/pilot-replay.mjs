import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { aggregateAccounting } from '../../../../src/modules/observability/application/aggregation.ts';

const source = await readFile(
  'docs/research/evidence/exp-01-f4-v3-calibration-20261212/audit.mjs',
  'utf8',
);
const marker = 'const output = process.argv[2];';

if (source.split(marker).length !== 2) throw new Error('Historical audit writer boundary changed');

// Run historical assertions in memory, leaving its writeFile block unexecuted.
const readonly =
  source.split(marker)[0] +
  '\nconsole.log(JSON.stringify({scope:"READ_ONLY_F4_ASSERTIONS",phases,uniqueRequests:allRequestIds.size,uniqueAttempts:allAttemptIds.size}));';
await import('data:text/javascript,' + encodeURIComponent(readonly));

const sha256 = (bytes) => createHash('sha256').update(bytes).digest('hex');
const rows = [];

for (const phase of ['discovery', 'validation']) {
  const directory = `artifacts/exp-01-f4/v3-${phase}-20261212-01`;
  const json = async (path) => JSON.parse(await readFile(`${directory}/${path}`, 'utf8'));
  const [plan, manifest, input, events] = await Promise.all(
    ['plan.json', 'export/manifest.json', 'export/accounting-input.json', 'export/events.json'].map(
      json,
    ),
  );
  const mismatches = [];

  for (const [path, expected] of Object.entries(manifest.files)) {
    if (sha256(await readFile(`${directory}/export/${path}`)) !== expected) mismatches.push(path);
  }

  const accounting = aggregateAccounting(input);
  const attempts = events
    .filter((event) => event.data.kind === 'model_attempt')
    .map((event) => event.data.attemptId);
  rows.push({
    phase,
    mismatches,
    slots: plan.slots.length,
    cases: new Set(plan.slots.map((slot) => slot.caseId)).size,
    attempts: attempts.length,
    uniqueAttempts: new Set(attempts).size,
    accountingCalls: input.calls.length,
    cost: accounting.runTotal,
    online: accounting.run.phases.ONLINE,
  });
}

console.log(
  JSON.stringify(
    { task: 'REVIEW-01', scope: 'READ_ONLY_ACCOUNTING_REPLAY_NO_INFERENCE', rows },
    null,
    2,
  ),
);
