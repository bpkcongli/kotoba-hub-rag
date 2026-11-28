import type { ParentSpec } from '@/modules/observability/application/aggregation';
import {
  type Correlation,
  type Outcome,
  type TraceEvent,
  parseTraceEvent,
  validateCorrelation,
} from '@/modules/observability/application/events';
import { canonical, hashValue } from '@/shared/hash';
import type { Mode } from '@/shared/operations';

type OnboardingOperation = 'normalize' | 'recommend';

export interface OnboardingPlan {
  readonly mode: Mode;
  readonly experiment: NonNullable<Correlation['experiment']>;
  readonly requiredOperations: readonly OnboardingOperation[];
}

// Structural input from the registry inspection facade; no dependency on execution internals.
export interface OnboardingExecution {
  readonly correlation: Correlation;
  readonly state: 'IN_FLIGHT' | 'TERMINAL' | 'UNKNOWN';
  readonly terminal: TraceEvent | null;
  readonly traceIntegrity: 'VALID' | 'INVALID' | 'MISSING';
}

export interface OnboardingParent {
  readonly parentId: string;
  readonly mode: Mode;
  readonly experiment: NonNullable<Correlation['experiment']>;
  readonly outcome: Outcome | 'NOT_EXECUTED';
  readonly traceComplete: boolean;
  readonly children: readonly {
    readonly operation: OnboardingOperation;
    readonly requestId: string | null;
    readonly executionId: string | null;
    readonly traceId: string | null;
    readonly outcome: Outcome | 'NOT_EXECUTED';
  }[];
  readonly accounting: ParentSpec;
}

// Read-only projection, not a scheduler or a second inference/terminal ledger.
// Callers select this parent's inspection rows explicitly; mismatched rows are rejected.
export function projectOnboardingParent(
  plan: OnboardingPlan,
  executions: readonly OnboardingExecution[],
): OnboardingParent {
  const required = new Set(plan.requiredOperations);

  if (
    required.size === 0 ||
    required.size !== plan.requiredOperations.length ||
    [...required].some((operation) => !['normalize', 'recommend'].includes(operation))
  ) {
    throw new Error('Rencana operasi onboarding tidak valid');
  }

  const rows = new Map<OnboardingOperation, OnboardingExecution>();
  const requestIds = new Set<string>();
  const traceIds = new Set<string>();

  for (const row of executions) {
    const correlation = row.correlation;
    const operation = correlation.operation;

    if (
      !validateCorrelation(correlation) ||
      correlation.requestId === null ||
      correlation.executionId === null ||
      correlation.mode !== plan.mode ||
      canonical(correlation.experiment) !== canonical(plan.experiment) ||
      (operation !== 'normalize' && operation !== 'recommend') ||
      !required.has(operation)
    ) {
      throw new Error('Korelasi child onboarding tidak cocok');
    }

    const previous = rows.get(operation);

    if (previous) {
      // Replayed inspection rows do not create another child or replace a failed execution.
      if (canonical(previous) !== canonical(row)) {
        throw new Error('Execution child onboarding konflik');
      }

      continue;
    }

    if (
      requestIds.has(correlation.requestId) ||
      traceIds.has(correlation.traceId) ||
      [...rows.values()].some(
        (existing) => existing.correlation.executionId === correlation.executionId,
      )
    ) {
      throw new Error('Identitas child onboarding dipakai ulang');
    }

    requestIds.add(correlation.requestId);
    traceIds.add(correlation.traceId);
    rows.set(operation, row);
  }

  const children = plan.requiredOperations.map((operation) => {
    const row = rows.get(operation);
    let outcome: Outcome | 'NOT_EXECUTED' = row ? 'UNKNOWN' : 'NOT_EXECUTED';

    if (row?.state === 'TERMINAL' && row.traceIntegrity === 'VALID' && row.terminal) {
      const terminal = parseTraceEvent(row.terminal);

      if (
        terminal.data.kind !== 'terminal' ||
        canonical(terminal.correlation) !== canonical(row.correlation)
      ) {
        throw new Error('Terminal child onboarding tidak cocok');
      }

      outcome = terminal.data.traceComplete ? terminal.data.outcome : 'UNKNOWN';
    }

    return {
      operation,
      requestId: row?.correlation.requestId ?? null,
      executionId: row?.correlation.executionId ?? null,
      traceId: row?.correlation.traceId ?? null,
      outcome,
    };
  });
  const outcomes = children.map((child) => child.outcome);
  const outcome = outcomes.includes('UNKNOWN')
    ? 'UNKNOWN'
    : outcomes.includes('TIMEOUT')
      ? 'TIMEOUT'
      : rows.size === 0
        ? 'NOT_EXECUTED'
        : outcomes.some((value) => value !== 'SUCCESS')
          ? 'FAILED'
          : 'SUCCESS';
  const parentId = `onboarding:${hashValue(canonical({ mode: plan.mode, experiment: plan.experiment }))}`;

  return {
    parentId,
    mode: plan.mode,
    experiment: structuredClone(plan.experiment),
    outcome,
    traceComplete: children.every(
      (child) => child.outcome !== 'UNKNOWN' && child.outcome !== 'NOT_EXECUTED',
    ),
    children,
    accounting: {
      parentId,
      mode: plan.mode,
      executionIds: children.flatMap((child) => (child.executionId ? [child.executionId] : [])),
      missingOperationCount: children.filter((child) => child.outcome === 'NOT_EXECUTED').length,
      noCallEvidenceHash: null,
    },
  };
}
