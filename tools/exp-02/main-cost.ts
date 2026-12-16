import assert from 'node:assert/strict';
import { absent, distribution, completeRatio, type Mode } from '@eval/metric';
import {
  aggregateAccounting,
  type AccountingInput,
} from '@/modules/observability/application/aggregation';

export interface CostScheduledParent {
  readonly parentId: string;
  readonly mode: Mode;
}

// OBS-02 validates and reprices every attempt before filtering this research endpoint.
// The experiment spending ceiling uses a separate all-provider reservation policy.
export function aggregateMainOpenAiCost(schedule: readonly CostScheduledParent[], raw: unknown) {
  aggregateAccounting(raw);
  const input = raw as AccountingInput;
  const ids = new Map(schedule.map((row) => [row.parentId, row.mode]));

  assert.equal(ids.size, schedule.length, 'Duplicate scheduled parent');

  for (const parent of input.parents) {
    assert.equal(ids.get(parent.parentId), parent.mode, 'Accounting parent outside schedule/mode');
  }

  const online = input.calls.filter(
    (row) => row.accounting.provider === 'openai' && row.accounting.phase === 'ONLINE',
  );
  const owned = new Set(input.parents.flatMap((parent) => parent.executionIds));

  assert.ok(
    online.every((row) => owned.has(row.executionId)),
    'Online OpenAI attempt has no scheduled parent',
  );
  assert.ok(
    online.every((row) =>
      ['generate', 'evaluate', 'normalize', 'recommend', 'rewrite', 'repair'].includes(
        row.accounting.purpose,
      ),
    ),
    'Unexpected OpenAI online purpose',
  );
  assert.ok(
    online.every((row) => row.accounting.hostingChargeId === null),
    'OpenAI online endpoint requires direct cost',
  );

  const ledger = aggregateAccounting({
    ...input,
    calls: online,
    resources: [],
    resourceInventoryComplete: true,
  });
  const modes = (['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const).map((mode) => {
    const parents = schedule
      .filter((row) => row.mode === mode)
      .map((row) => ({
        parentId: row.parentId,
        totalUsd: ledger.parents[row.parentId]?.phases.ONLINE.cost.totalUsd ?? null,
        knownSubtotalUsd: ledger.parents[row.parentId]?.phases.ONLINE.cost.knownSubtotalUsd ?? null,
      }));

    return {
      mode,
      parents,
      cost: distribution(
        parents.map((row) => (row.totalUsd === null ? null : Number(row.totalUsd))),
      ),
    };
  });
  const adaptive = modes.find((row) => row.mode === 'ADAPTIVE');
  const baseline = modes.find((row) => row.mode === 'SINGLE_STAGE');

  assert.ok(adaptive && baseline);

  const ratio =
    adaptive.cost.scheduled > 0 && baseline.cost.scheduled > 0
      ? completeRatio(adaptive.cost, baseline.cost, 'mean')
      : absent('NO_SCHEDULED_MODE_PARENTS');

  return {
    endpoint: 'OPENAI_LLM_ONLINE_INFERENCE_ONLY' as const,
    denominator: 'ALL_SCHEDULED_PARENTS_PER_MODE' as const,
    modes,
    adaptiveVsSingleStageMeanRatio: ratio,
    ratioCriterion: ratio.value === null ? 'NOT_EVALUABLE' : ratio.value <= 1.4 ? 'MET' : 'NOT_MET',
    replayRowsIgnored: ledger.replayRowsIgnored,
    excluded: ['HF', 'DOCUMENT_INDEXING', 'JUDGE', 'HOSTING'] as const,
    allInclusiveBudgetEnforcement: false,
  };
}
