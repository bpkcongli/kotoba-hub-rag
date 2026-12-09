import assert from 'node:assert/strict';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { evaluateOperations } from '@eval/operational';
import { buildReviewPackets } from '@eval02/packets';
import { exportExperiment } from '@exp/export';
import { createPilotPlan, writePlan, loadPlan, planHash } from '@exp/plan';
import { ObservationStore } from '@/bootstrap/observation-store';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';

const directory = await mkdtemp(join(tmpdir(), 'exp-00-verify-'));
const registry = new ObservationStore(join(directory, 'ledger'));

try {
  const plan = await createPilotPlan({
    runId: 'exp-00-offline-verification',
    createdAt: '2026-12-09T00:00:00Z',
    baseUrl: 'http://127.0.0.1:3000',
    serviceId: 'kotobahub',
    timeoutMs: 120000,
    serverConfigSha256: null,
  });
  const run = join(directory, 'run');
  await writePlan(run, plan);

  assert.deepEqual(await loadPlan(run), plan);

  const result = await exportExperiment(run, registry);
  const packet = await buildReviewPackets(result.packetInput);
  const accounting = aggregateAccounting(result.accounting);
  const operational = evaluateOperations(result.parents, result.accounting);

  assert.equal(result.reconciliation.counts.NOT_EXECUTED, 96);
  assert.equal(packet.summary.childSlots, 96);
  assert.equal(Object.keys(accounting.parents).length, 72);
  assert.deepEqual(
    operational.modes.map((mode) => mode.scheduled),
    [24, 24, 24],
  );

  console.log(
    JSON.stringify(
      {
        task: 'EXP-00',
        status: 'OFFLINE_VERIFIED_NOT_PILOT',
        planSha256: planHash(plan),
        scheduledParents: plan.parentCount,
        scheduledSlots: plan.slots.length,
        notExecuted: 96,
        providerCalls: 0,
        accountingConsumersVerified: true,
        paidExecutionAuthorized: false,
        mainFreezeReady: false,
      },
      null,
      2,
    ),
  );
} finally {
  await registry.close();
  await rm(directory, { recursive: true, force: true });
}
