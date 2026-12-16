import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { accountCall } from '@/modules/observability/application/pricing';
import type { AccountingInput } from '@/modules/observability/application/aggregation';
import type {
  CallMeasurement,
  PriceSnapshot,
} from '@/modules/observability/domain/accounting-types';
import { aggregateMainOpenAiCost } from './main-cost.ts';

const price = JSON.parse(await readFile('configs/pricing/obs-02-v1.json', 'utf8')) as PriceSnapshot;
const entry = price.entries.find(
  (row) => row.provider === 'openai' && row.purposes.includes('generate') && row.kind === 'TOKENS',
);

assert.ok(entry);

const uuid = (label: string): string => {
  const h = createHash('sha256').update(label).digest('hex');

  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
};

const measurement = (attemptId: string): CallMeasurement => ({
  attemptId: uuid(attemptId),
  purpose: 'generate',
  phase: 'ONLINE',
  retryKind: 'INITIAL',
  provider: 'openai',
  model: entry.model,
  billingProfile: entry.billingProfile,
  timestamp: `${price.asOf}T00:00:00Z`,
  usage: {
    inputTokens: 100,
    outputTokens: 20,
    cachedInputTokens: 0,
    cacheWriteInputTokens: 0,
    reasoningTokens: 0,
    totalTokens: 120,
  },
  billableUnits: [],
  reportedCost: null,
  hostingChargeId: null,
});
const schedule = [
  { parentId: 'a', mode: 'ADAPTIVE' },
  { parentId: 's', mode: 'SINGLE_STAGE' },
  { parentId: 'l', mode: 'LLM_ONLY' },
] as const;

function fixture(): AccountingInput {
  return {
    executions: schedule.map((row) => ({
      executionId: uuid(row.parentId),
      mode: row.mode,
      closed: true,
      traceComplete: true,
    })),
    parents: schedule.map((row) => ({
      ...row,
      executionIds: [uuid(row.parentId)],
      missingOperationCount: 0,
      noCallEvidenceHash: null,
    })),
    calls: schedule.map((row) => ({
      executionId: uuid(row.parentId),
      accounting: accountCall(measurement(row.parentId), price),
    })),
    resources: [],
    resourceInventoryComplete: false,
    priceSnapshots: [price],
  };
}

await test('Unknown resources do not withhold OpenAI-only endpoint; all scheduled denominators retained', () => {
  const result = aggregateMainOpenAiCost(schedule, fixture());

  assert.equal(result.adaptiveVsSingleStageMeanRatio.value, 1);
  assert.equal(result.ratioCriterion, 'MET');
  assert.deepEqual(
    result.modes.map((row) => row.cost.scheduled),
    [1, 1, 1],
  );
  assert.equal(result.allInclusiveBudgetEnforcement, false);
});

await test('Identical replay counted once while additional failed/retry attempts still add cost', () => {
  const original = fixture();
  const replay = original.calls[0];

  assert.ok(replay);

  const retry = { ...measurement('retry'), retryKind: 'PROVIDER_RETRY' as const };
  const result = aggregateMainOpenAiCost(schedule, {
    ...original,
    calls: [
      ...original.calls,
      replay,
      { executionId: uuid('a'), accounting: accountCall(retry, price) },
    ],
  });

  assert.equal(result.replayRowsIgnored, 1);
  assert.equal(result.adaptiveVsSingleStageMeanRatio.value, 2);
  assert.equal(result.ratioCriterion, 'NOT_MET');
});

await test('HF unknown and judge costs are excluded without being assigned zero', () => {
  const original = fixture();
  const hf = accountCall(
    {
      ...measurement('hf'),
      provider: 'hf-inference',
      model: 'BAAI/bge-m3',
      purpose: 'query',
      usage: null,
    },
    price,
  );
  const judge = accountCall(
    {
      ...measurement('judge'),
      phase: 'JUDGE',
      purpose: 'judge',
      reportedCost: { amountUsd: '5', evidenceHash: 'a'.repeat(64) },
    },
    price,
  );
  const result = aggregateMainOpenAiCost(schedule, {
    ...original,
    calls: [
      ...original.calls,
      { executionId: uuid('a'), accounting: hf },
      { executionId: uuid('a'), accounting: judge },
    ],
  });

  assert.equal(hf.cost.kind, 'PER_CALL');
  assert.equal(result.adaptiveVsSingleStageMeanRatio.value, 1);
});

await test('Unknown OpenAI usage and incomplete attempt inventory each withhold ratio', () => {
  const original = fixture();
  const unknown = accountCall({ ...measurement('a'), usage: null }, price);

  assert.equal(
    aggregateMainOpenAiCost(schedule, {
      ...original,
      calls: [{ executionId: uuid('a'), accounting: unknown }, ...original.calls.slice(1)],
    }).ratioCriterion,
    'NOT_EVALUABLE',
  );
  assert.equal(
    aggregateMainOpenAiCost(schedule, {
      ...original,
      executions: original.executions.map((row) => ({ ...row, traceComplete: false })),
    }).ratioCriterion,
    'NOT_EVALUABLE',
  );
});

await test('Missing scheduled parent is null, never omitted from denominator', () => {
  const original = fixture();
  const expanded = [...schedule, { parentId: 'a2', mode: 'ADAPTIVE' as const }];
  const result = aggregateMainOpenAiCost(expanded, original);
  const mode = result.modes.find((row) => row.mode === 'ADAPTIVE');

  assert.equal(mode?.cost.scheduled, 2);
  assert.equal(mode?.cost.missing, 1);
  assert.equal(result.ratioCriterion, 'NOT_EVALUABLE');
});

await test('Zero cost denominator and conflicting attempt replay cannot produce favorable ratio', () => {
  const original = fixture();
  const zero = original.calls.map((row) => ({
    ...row,
    accounting: accountCall(
      {
        ...measurement(row.executionId),
        usage: {
          inputTokens: 0,
          outputTokens: 0,
          cachedInputTokens: 0,
          cacheWriteInputTokens: 0,
          reasoningTokens: 0,
          totalTokens: 0,
        },
      },
      price,
    ),
  }));

  assert.equal(
    aggregateMainOpenAiCost(schedule, { ...original, calls: zero }).ratioCriterion,
    'NOT_EVALUABLE',
  );
  assert.throws(() =>
    aggregateMainOpenAiCost(schedule, {
      ...original,
      calls: [
        ...original.calls,
        {
          executionId: uuid('a'),
          accounting: accountCall({ ...measurement('a'), usage: null }, price),
        },
      ],
    }),
  );
  assert.throws(() => aggregateMainOpenAiCost(schedule.slice(1), original));
});
