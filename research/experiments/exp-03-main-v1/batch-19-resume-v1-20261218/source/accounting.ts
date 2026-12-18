import assert from 'node:assert/strict';

import type { AccountingInput } from '@/modules/observability/application/aggregation';

export function combineAccounting(
  previous: AccountingInput,
  next: AccountingInput,
): AccountingInput {
  assert.deepEqual(previous.priceSnapshots, next.priceSnapshots, 'Frozen price snapshots drift');

  return {
    ...next,
    calls: [...previous.calls, ...next.calls],
    executions: [...previous.executions, ...next.executions],
    parents: [...previous.parents, ...next.parents],
    resources: [...previous.resources, ...next.resources],
    resourceInventoryComplete: previous.resourceInventoryComplete && next.resourceInventoryComplete,
  };
}
