import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { ratio } from '@eval/metric';
import { evaluateOperations } from '@eval/operational';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { retrievalFromTrace } from '@eval/trace';
import { hash, loadPilot } from '@eval02/package';
import { exportExperiment } from '@exp/export';
import {
  f4V3Binding,
  parseF4V3DesignReview,
  replayF4V3Candidates,
  type F4V3ReplayRow,
} from '@exp/f4-v3-calibration';
import { escalationStratum, evidenceEscalation } from '@exp/f4-v3-live-metrics';
import { loadPlan, planHash } from '@exp/plan';
import { ObservationStore } from '@/bootstrap/observation-store';
import { aggregateAccounting } from '@/modules/observability/application/aggregation';
import { publishJson } from '@/shared/files';

const [directory, output, ...extra] = process.argv.slice(2);

if (!directory || !output || extra.length) {
  throw new Error('Gunakan f4-analyze.ts stopped-f4-run new-report.json');
}

const plan = await loadPlan(directory);
const binding = f4V3Binding();
const { protocolSha256 } = binding;
const review = parseF4V3DesignReview(
  JSON.parse(await readFile(resolve(directory, 'researcher-review.json'), 'utf8')) as unknown,
  binding,
);
const snapshot: unknown = JSON.parse(
  await readFile(resolve(directory, 'server-config.json'), 'utf8'),
);

if (
  snapshot === null ||
  typeof snapshot !== 'object' ||
  hash(JSON.stringify(snapshot)) !== plan.options.serverConfigSha256 ||
  !('version' in snapshot) ||
  snapshot.version !== 'exp01-f4-v3-local-config-v1' ||
  !('f4Phase' in snapshot) ||
  !['discovery', 'validation'].includes(String(snapshot.f4Phase)) ||
  !('protocolSha256' in snapshot) ||
  snapshot.protocolSha256 !== protocolSha256
) {
  throw new Error('Snapshot/phase F4 berbeda dari plan/protokol yang ditinjau');
}

const pilot = await loadPilot();
const registry = new ObservationStore(resolve(directory, 'ledger'));

try {
  const exported = await exportExperiment(directory, registry);
  const routes: RouteObservation[] = [];
  const features: F4V3ReplayRow[] = [];
  const reasonRows: {
    unitId: string;
    stratum: ReturnType<typeof escalationStratum>;
    reasons: readonly string[];
    finalEvidenceAdequate: boolean | null;
    domainValid: boolean;
  }[] = [];

  for (const slot of plan.slots.filter((row) => row.mode === 'ADAPTIVE')) {
    const expected = pilot.cases
      .find((row) => row.case_id === slot.caseId)
      ?.evaluation.operations.find((row) => row.child_id === slot.operation);
    const child = exported.parents
      .find((row) => row.parentId === slot.parentId)
      ?.children.find((row) => row.operation === slot.operation);
    const expectedRoute = expected && 'expected_route' in expected ? expected.expected_route : null;

    if (!child || !['FAST', 'DEEP', 'NONE'].includes(String(expectedRoute))) {
      throw new Error('Slot/label pilot F4 tidak lengkap');
    }

    if (expectedRoute !== 'FAST' && expectedRoute !== 'DEEP' && expectedRoute !== 'NONE') {
      throw new Error('Label pilot tidak valid');
    }

    const events =
      child.executionId === null
        ? []
        : exported.events.filter((row) => row.correlation.executionId === child.executionId);
    const trace = retrievalFromTrace(
      events,
      child.executionId ?? '',
      'ADAPTIVE',
      slot.corpusVersion,
    );
    const decisions = events.flatMap((row) =>
      row.data.kind === 'routing_decided' ? [row.data] : [],
    );

    if (decisions.length > 1) {
      throw new Error('Keputusan routing awal ganda');
    }

    const decision = decisions[0];

    if (snapshot.f4Phase === 'discovery') {
      if (decision && decision.features.version !== 'exp01-f4-features-v3') {
        throw new Error(
          'Discovery memerlukan fitur v3 aktual; fitur historis tidak diisi dengan perkiraan',
        );
      }

      features.push({
        unitId: slot.slotId,
        expected: expectedRoute,
        features: decision?.features.version === 'exp01-f4-features-v3' ? decision.features : null,
      });
    }

    const stratum = escalationStratum(decision?.initialDecision ?? null, decision?.reasons ?? []);
    reasonRows.push({
      unitId: slot.slotId,
      stratum,
      reasons: decision?.reasons ?? [],
      finalEvidenceAdequate: trace.evidenceAdequate,
      domainValid: child.domainValid,
    });

    routes.push({
      unitId: slot.slotId,
      expected: expectedRoute,
      initial: trace.initialRoute,
      finalPath: trace.finalPath,
      escalatedForInsufficientEvidence: evidenceEscalation(stratum),
      finalEvidenceAdequate: trace.evidenceAdequate,
      domainValid: child.domainValid,
    });
  }

  const attempts = exported.events.flatMap((row) =>
    row.data.kind === 'model_attempt' ? [row.data] : [],
  );
  const countBy = (values: readonly string[]) =>
    Object.fromEntries(
      [...new Set(values)]
        .sort()
        .map((value) => [value, values.filter((row) => row === value).length]),
    );
  const routing = evaluateRouting('ADAPTIVE', routes);
  const deepEvidence = exported.parents.flatMap((parent) =>
    parent.children.flatMap((child) => {
      const events = exported.events.filter(
        (row) => child.executionId !== null && row.correlation.executionId === child.executionId,
      );
      const deepPath =
        child.executionId !== null &&
        events.some(
          (row) => row.data.kind === 'routing_decided' && row.data.initialDecision === 'DEEP',
        );

      if (!deepPath) {
        return [];
      }

      const mapping = events.find((row) => row.data.kind === 'deep_reranked')?.data;
      const mapped =
        mapping?.kind === 'deep_reranked' &&
        isDeepStrictEqual(
          [...mapping.poolIds].sort(),
          mapping.scores.map((row) => row.chunkId).sort(),
        ) &&
        new Set(mapping.poolIds).size === mapping.poolIds.length;

      return [
        {
          parentId: parent.parentId,
          executionId: child.executionId,
          stage2Succeeded: events.some(
            (row) =>
              row.data.kind === 'retrieval_completed' &&
              row.data.stage === 2 &&
              row.data.outcome === 'SUCCESS',
          ),
          successfulRerankAttempts: events.filter(
            (row) =>
              row.data.kind === 'model_attempt' &&
              row.data.purpose === 'rerank' &&
              row.data.httpStatus === 200 &&
              row.data.errorCode === null,
          ).length,
          rerankMapped: mapped,
          finalEvidenceAdequate:
            routes.find((row) => row.unitId === `${parent.parentId}/${child.operation}`)
              ?.finalEvidenceAdequate ?? null,
          outcome: child.outcome,
          domainValid: child.domainValid,
        },
      ];
    }),
  );

  const replay = snapshot.f4Phase === 'discovery' ? replayF4V3Candidates(features, review) : null;
  const macroF1 = routing.macroF1.value;
  const escalationSuccess = routing.escalationSuccess.value;
  const branchesObserved = deepEvidence.some(
    (row) => row.stage2Succeeded && row.successfulRerankAttempts > 0 && row.rerankMapped,
  );
  const closed = exported.parents.every((row) => row.closed);

  const pairAudit = [];
  for (const slot of plan.slots.filter((row) => row.mode === 'ADAPTIVE')) {
    const getEvents = (mode: 'ADAPTIVE' | 'SINGLE_STAGE') =>
      exported.events.filter(
        (event) =>
          event.correlation.executionId !== null &&
          event.correlation.mode === mode &&
          event.correlation.experiment?.caseId === slot.caseId &&
          event.correlation.operation === slot.operation,
      );
    const initial = (mode: 'ADAPTIVE' | 'SINGLE_STAGE') => {
      const events = getEvents(mode);
      return {
        retrieval: events.find(
          (event) => event.data.kind === 'retrieval_completed' && event.data.stage === 1,
        )?.data,
        context: events.find((event) => event.data.kind === 'context_built')?.data,
      };
    };
    const single = initial('SINGLE_STAGE');
    const adaptive = initial('ADAPTIVE');
    const stripRetrievalId = (data: typeof single.retrieval) => {
      if (data?.kind !== 'retrieval_completed') {
        return null;
      }
      return { ...data, retrievalId: 'IGNORED_EXECUTION_SPECIFIC_ID' };
    };
    pairAudit.push({
      unitId: slot.slotId,
      bothRetrievalObserved: !!single.retrieval && !!adaptive.retrieval,
      retrievalEqual: isDeepStrictEqual(
        stripRetrievalId(single.retrieval),
        stripRetrievalId(adaptive.retrieval),
      ),
      contextEqual: isDeepStrictEqual(single.context ?? null, adaptive.context ?? null),
    });
  }
  const contexts = exported.events.flatMap((event) =>
    event.data.kind === 'context_built' ? [event.data] : [],
  );
  const executions = new Set(
    exported.events.flatMap((event) =>
      event.correlation.executionId ? [event.correlation.executionId] : [],
    ),
  );
  const executionBounds = [...executions].map((executionId) => {
    const events = exported.events.filter((event) => event.correlation.executionId === executionId);
    const retrievals = events.flatMap((event) =>
      event.data.kind === 'retrieval_completed' ? [event.data] : [],
    );
    return {
      executionId,
      stage2ScopesPreserved: retrievals
        .filter((row) => row.stage === 2)
        .every((row) =>
          retrievals.some(
            (initial) => initial.stage === 1 && isDeepStrictEqual(initial.scope, row.scope),
          ),
        ),
      noStageAbove2: retrievals.every((row) => row.stage <= 2),
      rewriteCalls: events.filter(
        (event) => event.data.kind === 'model_attempt' && event.data.purpose === 'rewrite',
      ).length,
      retries: events.filter((event) => event.data.kind === 'retry_scheduled').length,
    };
  });

  assert.equal(new Set(attempts.map((row) => row.attemptId)).size, attempts.length);
  assert.deepEqual(exported.reconciliation.unaccountedAttemptIds, []);

  await publishJson(output, {
    version: 'exp01-f4-v3-analysis-v1',
    recordedAt: new Date().toISOString(),
    runId: plan.options.runId,
    phase: snapshot.f4Phase,
    provenance: exported.provenance,
    planSha256: planHash(plan),
    serverConfigSha256: plan.options.serverConfigSha256,
    protocolSha256,
    researcherReview: review,
    reconciliation: exported.reconciliation,
    parentOutcomes: countBy(exported.parents.map((row) => row.outcome)),
    operationErrors: countBy(
      exported.parents.flatMap((row) =>
        row.children.flatMap((child) => (child.errorCode ? [child.errorCode] : [])),
      ),
    ),
    operational: evaluateOperations(exported.parents, exported.accounting),
    accounting: aggregateAccounting(exported.accounting),
    actualAttempts: {
      count: attempts.length,
      byPurpose: countBy(attempts.map((row) => row.purpose)),
    },
    routing: {
      unit: 'OPERATION_DIAGNOSTIC_ONBOARDING_CHILDREN_NOT_INDEPENDENT_CASES',
      observations: routes,
      summary: routing,
      confusionMatrix: Object.fromEntries(
        (['FAST', 'DEEP'] as const).map((expected) => [
          expected,
          Object.fromEntries(
            (['FAST', 'DEEP', 'MISSING'] as const).map((predicted) => [
              predicted,
              routes.filter(
                (row) => row.expected === expected && (row.initial ?? 'MISSING') === predicted,
              ).length,
            ]),
          ),
        ]),
      ),
      finalPathCounts: countBy(routes.map((row) => row.finalPath ?? 'MISSING')),
      deepEvidence,
      reasonRows,
      reasonStrata: Object.fromEntries(
        ['EVIDENCE_ONLY', 'MIXED', 'INPUT_ONLY', 'FAST', 'MISSING'].map((stratum) => {
          const rows = reasonRows.filter(
            (row) =>
              row.stratum === stratum &&
              routes.some((route) => route.unitId === row.unitId && route.expected !== 'NONE'),
          );
          return [
            stratum,
            {
              count: rows.length,
              evidenceAdequateAndDomainValid: ratio(
                rows.filter((row) => row.finalEvidenceAdequate === true && row.domainValid).length,
                rows.length,
              ),
            },
          ];
        }),
      ),
    },
    replay,
    invariants: {
      pairAudit,
      executionBounds,
      contextBudgetsWithinCap: contexts.every(
        (row) =>
          row.budget.evidenceTokens <= row.budget.evidenceAvailableTokens &&
          row.budget.evidenceTokens <= row.budget.evidenceCapTokens &&
          row.budget.totalReservedTokens <= row.budget.contextWindowTokens,
      ),
      transcriptCount: exported.transcripts.length,
    },
    readiness: {
      pilotClosed: closed,
      routingTargetObserved:
        macroF1 !== null &&
        macroF1 >= 0.8 &&
        escalationSuccess !== null &&
        escalationSuccess >= 0.8,
      actualDeepRerankerObserved: exported.provenance === 'OBSERVED_OUTPUTS' && branchesObserved,
      calibrationStatus: 'UNCALIBRATED_PENDING_RESEARCHER_ACCEPTANCE_AND_ALL_PARAMETER_GATES',
      runtimeReadyForMain: false,
      experimentFrozen: false,
    },
    semanticQuality: null,
    finalQrelsAvailable: false,
    hostingCostUsd: null,
    limits: [
      'REPLAY_DOES_NOT_OBSERVE_COUNTERFACTUAL_OUTPUT_LATENCY_USAGE_COST',
      'SAME_24_PILOT_CASES_NOT_HELD_OUT_MAIN_GENERALIZATION',
      'QUALITY_QRELS_JUDGE_AND_FREEZE_SEPARATE',
    ],
  });
} finally {
  await registry.close();
}
