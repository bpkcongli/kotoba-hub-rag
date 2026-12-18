import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import {
  aggregateAccounting,
  type AccountingInput,
} from '@/modules/observability/application/aggregation';
import { decimalUnits } from '@/modules/observability/domain/money';
import { combineAccounting } from './accounting.ts';

await test('historical and continuation calls retain execution inventory, unknown costs and exact totals', () => {
  const prior = JSON.parse(
    readFileSync('research/experiments/exp-03-main-v1/batch-19-20261218/report.json', 'utf8'),
  ) as { accounting: { input: AccountingInput } };
  const previous = prior.accounting.input;
  const last = previous.calls.find((row) => row.accounting.provider === 'openai');

  assert.ok(last);

  const next: AccountingInput = {
    ...previous,
    executions: [{ ...previous.executions[0]!, executionId: 'continuation-fixture' }],
    calls: [
      {
        ...last,
        executionId: 'continuation-fixture',
        accounting: { ...last.accounting, attemptId: 'continuation-attempt-fixture' },
      },
    ],
    parents: [],
    resources: [],
    resourceInventoryComplete: false,
  };
  const online = (input: AccountingInput) =>
    aggregateAccounting({
      ...input,
      calls: input.calls.filter((row) => row.accounting.provider === 'openai'),
      parents: [],
      resources: [],
      resourceInventoryComplete: true,
    }).run.phases.ONLINE.cost;

  assert.throws(
    () => online({ ...next, calls: [...previous.calls, ...next.calls] }),
    /Execution call/,
  );

  const combined = combineAccounting(previous, next);
  const result = online(combined);

  assert.equal(combined.resourceInventoryComplete, false);
  assert.equal(result.totalUsd, null);
  assert.equal(result.unknownComponents, 1);
  assert.equal(
    decimalUnits(result.knownSubtotalUsd),
    decimalUnits(online(previous).knownSubtotalUsd) + decimalUnits(online(next).knownSubtotalUsd),
  );
  assert.equal(combined.calls.length, previous.calls.length + 1);
  assert.throws(
    () => combineAccounting(previous, { ...next, priceSnapshots: [] }),
    /snapshots drift/,
  );
});
