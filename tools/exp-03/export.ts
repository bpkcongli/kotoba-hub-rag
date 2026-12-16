import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { publishJson } from '@/shared/files';
import { loadPrepared, mainDirectory } from './preparation.ts';
import { digest } from './provenance.ts';
import { readMainResults, type MainRuntimePlan, type MainTransportResult } from './runtime.ts';

export function reconcileMainSlots(
  plan: MainRuntimePlan,
  records: Awaited<ReturnType<typeof readMainResults>>,
) {
  const terminals = new Map<string, MainTransportResult>();
  const started = new Set<string>();
  let pending: string | null = null;
  let cursor = 0;

  for (const entry of records) {
    if (entry.kind === 'BEGIN') {
      assert.equal(pending, null, 'Concurrent BEGIN in export');
      assert.equal(entry.requestId, plan.slots[cursor]?.requestId, 'Export schedule mismatch');

      started.add(entry.requestId);
      pending = entry.requestId;
    } else {
      assert.equal(entry.requestId, pending, 'Terminal without matching BEGIN');
      assert.ok(!terminals.has(entry.requestId), 'Duplicate result');

      terminals.set(entry.requestId, entry.result);
      pending = null;
      cursor++;
    }
  }

  const operations = plan.slots.map((slot) => ({
    requestId: slot.requestId,
    parentId: slot.parentId,
    caseId: slot.caseId,
    mode: slot.mode,
    repetition: slot.repetition,
    operation: slot.operation,
    status:
      terminals.get(slot.requestId)?.outcome ??
      (started.has(slot.requestId) ? 'UNKNOWN' : 'NOT_EXECUTED'),
    result: terminals.get(slot.requestId) ?? null,
  }));
  const parents = [...new Set(operations.map((row) => row.parentId))].map((parentId) => {
    const children = operations.filter((row) => row.parentId === parentId);
    const status = children.every((row) => row.status === 'DOMAIN_VALID_SUCCESS')
      ? 'DOMAIN_VALID_SUCCESS'
      : children.some((row) => row.status === 'UNKNOWN')
        ? 'UNKNOWN'
        : children.some((row) => row.status === 'TIMEOUT')
          ? 'TIMEOUT'
          : children.some((row) => row.status === 'FAILED')
            ? 'FAILED'
            : children.some((row) => row.status === 'NOT_EXECUTED')
              ? 'NOT_EXECUTED'
              : 'EXPECTED_REJECTION';

    return { parentId, status, requestIds: children.map((row) => row.requestId) };
  });

  assert.equal(operations.length, 2400);
  assert.equal(parents.length, 1800);

  return { operations, parents };
}

export async function exportMain(destination: string, directory = mainDirectory) {
  const { plan, live } = await loadPrepared(directory);
  const records = await readMainResults(resolve(directory, 'consumer'));
  const reconciled = reconcileMainSlots(plan, records);
  const app = live.createApplication();

  try {
    const accounting = await app.observations.exportAccounting(false);
    const inspections = await app.observations.inspect();
    const executions: object[] = [];

    for (const inspection of inspections) {
      const executionId = inspection.correlation.executionId;

      assert.ok(executionId);

      executions.push({
        inspection,
        events: await app.observations.readEvents(executionId),
        generatorTranscripts: await app.observations.readGeneratorTranscripts(executionId),
      });
    }

    const reviewPath = 'research/datasets/ds-02-v2/human-review-plan.json';
    const reviewBytes = await readFile(reviewPath);

    await mkdir(destination, { recursive: false, mode: 0o700 });

    for (const [name, value] of Object.entries({
      'operation-outcomes': reconciled.operations,
      'parent-outcomes': reconciled.parents,
      accounting,
      executions,
      'human-review-plan': JSON.parse(reviewBytes.toString('utf8')) as unknown,
      manifest: {
        schemaVersion: 'exp-03-reconciled-export-v1',
        scheduledParents: 1800,
        scheduledOperations: 2400,
        mainExecuted: records.length > 0,
        providerCallsByExporter: 0,
        resourceInventoryComplete: false,
        reviewPlanSha256: digest(reviewBytes),
        unknownUsageAndCostPreserved: true,
        notExecutedSlotsRetained: true,
      },
    }))
      await publishJson(resolve(destination, `${name}.json`), value);

    return { destination, scheduledParents: 1800, scheduledOperations: 2400, providerCalls: 0 };
  } finally {
    await app.server.close();
  }
}
