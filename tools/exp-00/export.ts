import { readFile, mkdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import type { Outcome } from '@eval/metric';
import { parentOutcome, type OperationalParent, type ChildOutcome } from '@eval/operational';
import { retrievalFromTrace } from '@eval/trace';
import { datasetRoot, hash, loadPilot } from '@eval02/package';
import type { PacketInput } from '@eval02/packets';
import { loadPlan, planHash, targetFor } from '@exp/plan';
import { parseApproval, readStarted, readCompleted } from '@exp/run';
import type { ExecutionRegistryService } from '@/modules/execution/application/public';
import type {
  AccountingInput,
  GeneratorTranscript,
  TraceEvent,
} from '@/modules/observability/application/public';
import { validateOutput } from '@/modules/rag/application/generation/schema';
import { createContractValidators } from '@/modules/rag/application/validation';
import { toHttpBody } from '@/modules/rag/interface/primary/rest/http-contract';
import { isMissing, publishJson, ensureDirectory } from '@/shared/files';

function multipleRegistries(
  value: ExecutionRegistryService | readonly ExecutionRegistryService[],
): value is readonly ExecutionRegistryService[] {
  return Array.isArray(value);
}

// No inference and no UNKNOWN recovery mutation. Registry must be owned exclusively during export.
export async function exportExperiment(
  directory: string,
  source: ExecutionRegistryService | readonly ExecutionRegistryService[],
) {
  const registries = multipleRegistries(source) ? source : [source];

  if (registries.length === 0 || new Set(registries).size !== registries.length) {
    throw new Error('Daftar ledger kosong/duplikat');
  }

  const owners = new Map<string, ExecutionRegistryService>();
  const inspections = [];
  const rejections = [];

  for (const registry of registries) {
    const rows = await registry.inspect();

    for (const row of rows) {
      const id = row.correlation.executionId;

      if (!id || owners.has(id)) {
        throw new Error('Execution ganda lintas ledger');
      }

      owners.set(id, registry);
    }

    inspections.push(...rows);
    rejections.push(...(await registry.rejected()));
  }

  const plan = await loadPlan(directory);
  const pilot = await loadPilot();
  const validators = createContractValidators();
  let provenance: PacketInput['provenance'] = 'OBSERVED_OUTPUTS';

  try {
    const approval: unknown = JSON.parse(
      await readFile(resolve(directory, 'approval.json'), 'utf8'),
    );
    provenance = parseApproval(approval, plan).provenance;
  } catch (error) {
    if (!isMissing(error)) {
      throw error;
    }
  }

  const observations: PacketInput['observations'][number][] = [];
  const archive: unknown[] = [];
  const runtimeOutcomes: Outcome[] = [];
  const parents = new Map<string, OperationalParent>();
  const selectedIds = new Set<string>();
  const eventArchive: TraceEvent[] = [];
  const transcriptArchive: GeneratorTranscript[] = [];
  const retrieval: unknown[] = [];
  const noCalls = new Map<string, string>();
  const problems: { slotId: string; reason: string }[] = [];

  for (const slot of plan.slots) {
    const started = await readStarted(directory, plan, slot);
    const completed = started ? await readCompleted(directory, slot, started) : null;
    const matches = inspections.filter((row) => row.correlation.requestId === slot.requestId);

    if (matches.length > 1 || (!started && matches.length)) {
      throw new Error('Execution duplikat atau tidak terjadwal');
    }

    const row = matches[0];
    let outcome: Outcome = started ? 'UNKNOWN' : 'NOT_EXECUTED';
    let runtimeOutcome: Outcome | null = null;
    let errorCode: string | null = null;
    let response: unknown = null;
    let events: readonly TraceEvent[] = [];
    let transcripts: readonly GeneratorTranscript[] = [];
    let actualTranscript: { instructions: string; input: string } | null = null;
    let domainOutput: unknown = null;
    let traceComplete = false;
    let retryCount: number | null = null;
    const item = pilot.cases.find((c) => c.case_id === slot.caseId);
    const child = item?.runtime_input.operations.find((c) => c.operation === slot.operation);
    const expectation = item?.evaluation.operations.find((e) => e.child_id === child?.child_id);

    if (!item || !child || !expectation) {
      throw new Error('Expectation slot hilang');
    }

    const expectedErrorCode =
      'error_code' in expectation && typeof expectation.error_code === 'string'
        ? expectation.error_code
        : null;

    if (row && started && row.correlation.executionId) {
      const registry = owners.get(row.correlation.executionId);

      if (!registry) {
        throw new Error('Ledger owner hilang');
      }

      const found = await registry.lookup({
        serviceId: targetFor(plan, slot.corpusVersion).serviceId,
        requestId: slot.requestId,
        operation: slot.operation,
        mode: slot.mode,
        request: started.request,
        experiment: { experimentId: plan.options.runId, caseId: slot.caseId, repetition: 1 },
      });

      if (!found || found.correlation.executionId !== row.correlation.executionId) {
        throw new Error('Fingerprint/principal request berbeda');
      }

      const id = row.correlation.executionId;
      selectedIds.add(id);

      if (row.traceIntegrity === 'VALID') {
        events = await registry.readEvents(id);
        eventArchive.push(...events);
        const derived = retrievalFromTrace(events, id, slot.mode, slot.corpusVersion);
        retryCount = derived.retryCount;
        retrieval.push({ slotId: slot.slotId, ...derived });
      }

      try {
        transcripts = await registry.readGeneratorTranscripts(id);
        transcriptArchive.push(...transcripts);
      } catch {
        problems.push({ slotId: slot.slotId, reason: 'TRANSCRIPT_INVALID' });
      }

      if (
        row.state === 'TERMINAL' &&
        row.traceIntegrity === 'VALID' &&
        row.terminal?.data.kind === 'terminal' &&
        row.terminal.data.traceComplete
      ) {
        traceComplete = true;
        errorCode = row.terminal.data.code;
        outcome =
          row.terminal.data.outcome === 'TIMEOUT'
            ? 'TIMEOUT'
            : row.terminal.data.outcome === 'FAILED'
              ? 'FAILED'
              : 'UNKNOWN';

        if (row.responseIntegrity === 'VALID') {
          response = await registry.readResponse(id);

          if (
            (!validators.responses[slot.operation](response) && !validators.error(response)) ||
            response.request_id !== slot.requestId ||
            response.execution_id !== id ||
            response.mode !== slot.mode ||
            response.meta.trace_id !== row.correlation.traceId
          ) {
            throw new Error('Envelope registry/schema/korelasi berbeda');
          }

          if (
            completed?.transportOutcome === 'RESPONSE' &&
            !isDeepStrictEqual(toHttpBody(response), completed.body)
          ) {
            throw new Error('Response HTTP dan registry berbeda');
          }

          if (
            validators.responses[slot.operation](response) &&
            row.terminal.data.outcome === 'SUCCESS' &&
            validateOutput(slot.operation, started.request, response.data) === null
          ) {
            runtimeOutcome = 'DOMAIN_VALID_SUCCESS';
            const attempts = events.filter(
              (e) => e.data.kind === 'model_attempt' && e.data.purpose === slot.operation,
            );
            const last = attempts.at(-1)?.data;
            const capture =
              last?.kind === 'model_attempt' && last.errorCode === null
                ? transcripts.find(
                    (t) =>
                      t.attemptId === last.attemptId &&
                      t.operation === slot.operation &&
                      t.model === last.model,
                  )
                : undefined;

            if (capture) {
              actualTranscript = { instructions: capture.instructions, input: capture.input };
              domainOutput = response.data;
              outcome = 'DOMAIN_VALID_SUCCESS';
            } else {
              problems.push({
                slotId: slot.slotId,
                reason: 'SUCCESS_WITHOUT_BOUND_ACTUAL_TRANSCRIPT',
              });
            }
          }
        } else {
          problems.push({ slotId: slot.slotId, reason: 'RESPONSE_MISSING_OR_INVALID' });
        }
      }
    } else if (started) {
      const rejected = rejections.filter(
        (e) =>
          e.correlation.requestId === slot.requestId &&
          e.correlation.mode === slot.mode &&
          e.correlation.operation === slot.operation,
      );

      if (rejected.length > 1) {
        throw new Error('Rejection ganda tanpa jadwal baru');
      }

      const event = rejected[0];

      if (event?.data.kind === 'admission_rejected' && event.data.traceComplete) {
        errorCode = event.data.code;
        traceComplete = true;
        outcome =
          expectation.expected_outcome === 'EXPECTED_REJECTION' && errorCode === expectedErrorCode
            ? 'EXPECTED_REJECTION'
            : errorCode === 'TIMEOUT'
              ? 'TIMEOUT'
              : 'FAILED';
        noCalls.set(slot.slotId, hash(JSON.stringify(event)));
        eventArchive.push(event);
      }
    }

    runtimeOutcome ??= outcome;
    runtimeOutcomes.push(runtimeOutcome);

    observations.push({
      caseId: slot.caseId,
      mode: slot.mode,
      repetition: 1,
      operation: slot.operation,
      outcome,
      domainOutput,
      transcript: actualTranscript,
      transcriptSha256: actualTranscript ? hash(JSON.stringify(actualTranscript)) : null,
    });
    archive.push({
      slot,
      started,
      completed,
      inspection: row ?? null,
      outcome: runtimeOutcome,
      packetOutcome: outcome,
      response,
      events,
      transcripts,
    });

    const childOutcome: ChildOutcome = {
      operation: slot.operation,
      executionId: row?.correlation.executionId ?? null,
      outcome: runtimeOutcome,
      errorCode,
      expectedOutcome:
        expectation.expected_outcome === 'EXPECTED_REJECTION'
          ? 'EXPECTED_REJECTION'
          : 'DOMAIN_VALID_SUCCESS',
      expectedErrorCode: expectedErrorCode,
      schemaValid: runtimeOutcome === 'DOMAIN_VALID_SUCCESS' ? true : null,
      domainValid: runtimeOutcome === 'DOMAIN_VALID_SUCCESS',
      retryCount,
      outOfSyllabus: null,
    };
    const previous = parents.get(slot.parentId);
    const children = [...(previous?.children ?? []), childOutcome];
    const latency = completed?.transportOutcome === 'RESPONSE' ? completed.durationMs : null;
    parents.set(slot.parentId, {
      parentId: slot.parentId,
      caseId: slot.caseId,
      repetition: 1,
      mode: slot.mode,
      closed: (previous?.closed ?? true) && traceComplete,
      requiredOperations: [...(previous?.requiredOperations ?? []), slot.operation],
      children,
      latencyMs:
        latency === null || (previous && previous.latencyMs === null)
          ? null
          : (previous?.latencyMs ?? 0) + latency,
    });
  }

  const ledgers = [];

  for (const registry of registries) {
    ledgers.push(await registry.exportAccounting(false));
  }

  const rawAccounting = {
    input: {
      executions: ledgers.flatMap((l) => l.input.executions),
      calls: ledgers.flatMap((l) => l.input.calls),
      resources: ledgers.flatMap((l) => l.input.resources),
      resourceInventoryComplete: false,
      parents: [],
      priceSnapshots: [
        ...new Map(
          ledgers.flatMap((l) => l.input.priceSnapshots).map((p) => [hash(JSON.stringify(p)), p]),
        ).values(),
      ],
    },
    unaccountedAttemptIds: ledgers.flatMap((l) => l.unaccountedAttemptIds),
  };

  if (
    new Set(rawAccounting.input.calls.map((c) => c.accounting.attemptId)).size !==
      rawAccounting.input.calls.length ||
    new Set(rawAccounting.input.resources.map((c) => c.chargeId)).size !==
      rawAccounting.input.resources.length
  ) {
    throw new Error('Attempt/resource ganda lintas ledger');
  }

  if (rawAccounting.input.executions.some((e) => !selectedIds.has(e.executionId))) {
    throw new Error('Ekspor memerlukan ledger khusus run; execution di luar jadwal ditemukan');
  }

  const accounting: AccountingInput = {
    ...rawAccounting.input,
    executions: rawAccounting.input.executions.filter((e) => selectedIds.has(e.executionId)),
    calls: rawAccounting.input.calls.filter((c) => selectedIds.has(c.executionId)),
    // Require a dedicated ledger so resource allocation cannot drift across runs.
    resources: rawAccounting.input.resources,
    parents: [...parents.values()].map((p) => ({
      parentId: p.parentId,
      mode: p.mode,
      executionIds: p.children.flatMap((c) => (c.executionId ? [c.executionId] : [])),
      missingOperationCount: p.children.filter(
        (c) => !c.executionId && !noCalls.has(`${p.parentId}/${c.operation}`),
      ).length,
      noCallEvidenceHash: p.children.every((c) => noCalls.has(`${p.parentId}/${c.operation}`))
        ? hash(JSON.stringify(p.children.map((c) => noCalls.get(`${p.parentId}/${c.operation}`))))
        : null,
    })),
  };
  const packetInput: PacketInput = {
    schemaVersion: 'eval-02-output-import-v1',
    provenance,
    datasetSha256: plan.bindings[`${datasetRoot}/pilot.json`] ?? '',
    transcriptAttestation: 'ACTUAL_GENERATOR_MESSAGES_WITHOUT_RECONSTRUCTION',
    observations,
  };

  return {
    version: 'exp-00-export-v1',
    planSha256: planHash(plan),
    provenance,
    packetInput,
    archive,
    parents: [...parents.values()].map((p) => {
      const outcome = parentOutcome(p);

      return {
        ...p,
        outcome:
          outcome === 'EXPECTED_REJECTION' &&
          p.children.some((c) => c.outcome !== 'EXPECTED_REJECTION')
            ? 'FAILED'
            : outcome,
      };
    }),
    accounting,
    events: eventArchive,
    transcripts: transcriptArchive,
    retrieval,
    reconciliation: {
      scheduledParents: parents.size,
      scheduledSlots: observations.length,
      counts: Object.fromEntries(
        [
          'DOMAIN_VALID_SUCCESS',
          'EXPECTED_REJECTION',
          'FAILED',
          'TIMEOUT',
          'UNKNOWN',
          'NOT_EXECUTED',
        ].map((o) => [o, runtimeOutcomes.filter((r) => r === o).length]),
      ),
      packetCounts: Object.fromEntries(
        [
          'DOMAIN_VALID_SUCCESS',
          'EXPECTED_REJECTION',
          'FAILED',
          'TIMEOUT',
          'UNKNOWN',
          'NOT_EXECUTED',
        ].map((o) => [o, observations.filter((r) => r.outcome === o).length]),
      ),
      preparedWithoutAttemptIds: transcriptArchive
        .filter(
          (t) =>
            !eventArchive.some(
              (e) => e.data.kind === 'model_attempt' && e.data.attemptId === t.attemptId,
            ),
        )
        .map((t) => t.attemptId),
      unaccountedAttemptIds: rawAccounting.unaccountedAttemptIds,
      problems,
      resourceInventoryComplete: false,
    },
  };
}

export async function writeExport(
  directory: string,
  target: string,
  registry: ExecutionRegistryService | readonly ExecutionRegistryService[],
) {
  const exported = await exportExperiment(directory, registry);
  await ensureDirectory(dirname(resolve(target)));
  await mkdir(target, { mode: 0o700 });
  const files: Record<string, unknown> = {
    'eval02-input.json': exported.packetInput,
    'operation-outcomes.json': exported.archive,
    'terminal-outcomes.json': exported.parents,
    'accounting-input.json': exported.accounting,
    'model-calls.json': exported.accounting.calls,
    'retrieval-traces.json': exported.retrieval,
    'events.json': exported.events,
    'generator-transcripts.json': exported.transcripts,
    'reconciliation.json': exported.reconciliation,
  };
  const fileHashes: Record<string, string> = {};

  for (const [name, value] of Object.entries(files)) {
    await publishJson(resolve(target, name), value);
    fileHashes[name] = hash(await readFile(resolve(target, name)));
  }

  await publishJson(resolve(target, 'manifest.json'), {
    version: exported.version,
    planSha256: exported.planSha256,
    provenance: exported.provenance,
    files: fileHashes,
  });

  return exported.reconciliation;
}
