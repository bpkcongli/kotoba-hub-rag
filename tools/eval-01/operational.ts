import {
  absent,
  completeRatio,
  distribution,
  nonnegative,
  ratio,
  unique,
  type Mode,
  type Operation,
  type Outcome,
} from '@eval/metric';
import {
  aggregateAccounting,
  type AccountingInput,
} from '@/modules/observability/application/aggregation';

export interface ChildOutcome {
  readonly operation: Operation;
  readonly executionId: string | null;
  readonly outcome: Outcome;
  readonly errorCode: string | null;
  readonly expectedOutcome: 'DOMAIN_VALID_SUCCESS' | 'EXPECTED_REJECTION';
  readonly expectedErrorCode: string | null;
  readonly schemaValid: boolean | null;
  readonly domainValid: boolean;
  readonly retryCount: number | null;
  readonly outOfSyllabus: boolean | null;
}

export interface OperationalParent {
  readonly parentId: string;
  readonly caseId: string;
  readonly repetition: number;
  readonly mode: Mode;
  readonly closed: boolean;
  readonly requiredOperations: readonly Operation[];
  readonly children: readonly ChildOutcome[];
  readonly latencyMs: number | null;
}

export function parentOutcome(row: OperationalParent): Outcome {
  if (
    row.children.some((child) => child.outcome === 'UNKNOWN') ||
    (row.children.length > 0 && row.children.length !== row.requiredOperations.length)
  ) {
    return 'UNKNOWN';
  }

  if (row.children.some((child) => child.outcome === 'TIMEOUT')) {
    return 'TIMEOUT';
  }

  if (
    row.children.length === row.requiredOperations.length &&
    row.children.every(
      (child) =>
        child.expectedOutcome === 'EXPECTED_REJECTION' &&
        !child.domainValid &&
        child.expectedErrorCode === child.errorCode &&
        child.errorCode !== null,
    )
  ) {
    return 'EXPECTED_REJECTION';
  }

  if (!row.children.length || row.children.every((child) => child.outcome === 'NOT_EXECUTED')) {
    return 'NOT_EXECUTED';
  }

  return row.children.length === row.requiredOperations.length &&
    row.children.every((child) => child.domainValid)
    ? 'DOMAIN_VALID_SUCCESS'
    : 'FAILED';
}

export function evaluateOperations(rows: readonly OperationalParent[], rawAccounting: unknown) {
  unique(
    rows.map((row) => row.parentId),
    'Operational parent',
  );
  unique(
    rows.map((row) => `${row.caseId}/${row.mode}/${row.repetition}`),
    'Scheduled parent unit',
  );

  // OBS-02 validates the full input before this boundary assertion.
  const ledger = aggregateAccounting(rawAccounting);
  const accounting = rawAccounting as AccountingInput;

  for (const row of rows) {
    unique(row.requiredOperations, 'Required operation');
    unique(
      row.children.map((child) => child.operation),
      'Operational child',
    );

    if (
      !row.requiredOperations.length ||
      row.children.some((child) => !row.requiredOperations.includes(child.operation)) ||
      !Number.isSafeInteger(row.repetition) ||
      row.repetition < 1
    ) {
      throw new Error('Operational schedule/child tidak valid');
    }

    if (row.latencyMs !== null) {
      nonnegative(row.latencyMs, 'Latency');
    }

    const parent = accounting.parents.find((entry) => entry.parentId === row.parentId);
    if (
      parent &&
      (parent.mode !== row.mode ||
        JSON.stringify([...parent.executionIds].sort()) !==
          JSON.stringify(
            row.children
              .flatMap((child) => (child.executionId === null ? [] : [child.executionId]))
              .sort(),
          ))
    ) {
      throw new Error('Mode accounting parent tidak cocok');
    }

    unique(
      row.children.flatMap((child) => (child.executionId === null ? [] : [child.executionId])),
      'Child execution',
    );
    for (const child of row.children) {
      if (
        child.executionId !== null &&
        accounting.calls.some(
          (call) =>
            call.executionId === child.executionId &&
            ['generate', 'evaluate', 'normalize', 'recommend'].includes(call.accounting.purpose) &&
            call.accounting.purpose !== child.operation,
        )
      ) {
        throw new Error('Accounting purpose berbeda dari child operation');
      }

      const inventory = accounting.executions.find(
        (entry) => entry.executionId === child.executionId,
      );

      if (inventory?.closed && inventory.traceComplete && child.retryCount !== null) {
        const retryAttempts = new Set(
          accounting.calls
            .filter(
              (call) =>
                call.executionId === child.executionId &&
                call.accounting.phase === 'ONLINE' &&
                call.accounting.retryKind !== 'INITIAL',
            )
            .map((call) => call.accounting.attemptId),
        );

        if (retryAttempts.size !== child.retryCount) {
          throw new Error('Retry observation berbeda dari actual attempts');
        }
      }

      if (
        child.retryCount !== null &&
        (!Number.isSafeInteger(child.retryCount) || child.retryCount < 0)
      ) {
        throw new Error('Retry count tidak valid');
      }

      if (
        child.domainValid &&
        (child.schemaValid !== true ||
          child.outcome !== 'DOMAIN_VALID_SUCCESS' ||
          child.errorCode !== null)
      ) {
        throw new Error('Domain-valid outcome bertentangan dengan schema/terminal');
      }

      if ((child.expectedOutcome === 'EXPECTED_REJECTION') !== (child.expectedErrorCode !== null)) {
        throw new Error('Ekspektasi rejection memerlukan kode eksplisit');
      }
    }
  }

  const summaries = (['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'] as const).map((mode) => {
    const scheduled = rows.filter((row) => row.mode === mode);
    const closed = scheduled.filter((row) => row.closed);
    const allChildren = closed.flatMap((row) => row.children);

    const completeChildren = (row: OperationalParent): boolean =>
      row.children.length === row.requiredOperations.length;
    const domainPass = (row: OperationalParent): boolean =>
      completeChildren(row) && row.children.every((child) => child.domainValid);
    const schemaPass = (row: OperationalParent): boolean =>
      completeChildren(row) && row.children.every((child) => child.schemaValid === true);
    const adherence = (row: OperationalParent): boolean =>
      completeChildren(row) &&
      row.children.every((child) =>
        child.expectedOutcome === 'DOMAIN_VALID_SUCCESS'
          ? child.domainValid
          : !child.domainValid && child.errorCode === child.expectedErrorCode,
      );
    const retryKnown = (row: OperationalParent): boolean =>
      row.children.some((child) => (child.retryCount ?? 0) > 0) ||
      (completeChildren(row) && row.children.every((child) => child.retryCount !== null));

    const retryParents = closed.filter((row) =>
      row.children.some((child) => (child.retryCount ?? 0) > 0),
    ).length;
    const retryDenominatorComplete = closed.every(retryKnown);
    const expectedValid = closed.filter(
      (row) =>
        completeChildren(row) &&
        row.children.every((child) => child.expectedOutcome === 'DOMAIN_VALID_SUCCESS'),
    );
    const inspectableOutputs = allChildren.filter(
      (child) => child.schemaValid === true || child.outOfSyllabus !== null,
    );
    const assessableSyllabus = allChildren.filter((child) => child.outOfSyllabus !== null);
    const onlineCosts = closed.map(
      (row) => ledger.parents[row.parentId]?.phases.ONLINE.cost.totalUsd ?? null,
    );
    const knownCostSubtotals = closed.map(
      (row) => ledger.parents[row.parentId]?.phases.ONLINE.cost.knownSubtotalUsd ?? null,
    );
    const tokenField = (
      name:
        | 'inputTokens'
        | 'outputTokens'
        | 'cachedInputTokens'
        | 'cacheWriteInputTokens'
        | 'reasoningTokens'
        | 'totalTokens',
    ) =>
      distribution(
        closed.map(
          (row) => ledger.parents[row.parentId]?.phases.ONLINE.llmTokens[name].total ?? null,
        ),
      );
    const llmInputOutput = closed.map((row) => {
      const tokens = ledger.parents[row.parentId]?.phases.ONLINE.llmTokens;
      const input = tokens?.inputTokens.total;
      const output = tokens?.outputTokens.total;

      return input === null || input === undefined || output === null || output === undefined
        ? null
        : input + output;
    });

    return {
      mode,
      scheduled: scheduled.length,
      closed: closed.length,
      openParentIds: scheduled.filter((row) => !row.closed).map((row) => row.parentId),
      allScheduledClosed: scheduled.length > 0 && closed.length === scheduled.length,
      unitKeys: closed.map((row) => `${row.caseId}/${row.repetition}`).sort(),
      terminalCounts: Object.fromEntries(
        (
          [
            'DOMAIN_VALID_SUCCESS',
            'EXPECTED_REJECTION',
            'FAILED',
            'TIMEOUT',
            'UNKNOWN',
            'NOT_EXECUTED',
          ] as const
        ).map((outcome) => [
          outcome,
          closed.filter((row) => parentOutcome(row) === outcome).length,
        ]),
      ),
      domainSuccess: ratio(closed.filter(domainPass).length, closed.length),
      schemaParseSuccess: ratio(closed.filter(schemaPass).length, closed.length),
      errorRate: ratio(closed.filter((row) => !domainPass(row)).length, closed.length),
      expectedOutcomeAdherence: ratio(closed.filter(adherence).length, closed.length),
      expectedValidErrorRate: ratio(
        expectedValid.filter((row) => !domainPass(row)).length,
        expectedValid.length,
      ),
      retryRate: retryDenominatorComplete
        ? ratio(retryParents, closed.length)
        : absent('RETRY_INVENTORY_INCOMPLETE', 'NOT_EVALUABLE', retryParents, closed.length),
      latency: {
        all: distribution(closed.map((row) => row.latencyMs)),
        success: distribution(closed.filter(domainPass).map((row) => row.latencyMs)),
        failure: distribution(closed.filter((row) => !domainPass(row)).map((row) => row.latencyMs)),
      },
      tokens: {
        input: tokenField('inputTokens'),
        output: tokenField('outputTokens'),
        cachedInput: tokenField('cachedInputTokens'),
        cacheWriteInput: tokenField('cacheWriteInputTokens'),
        reasoning: tokenField('reasoningTokens'),
        providerTotal: tokenField('totalTokens'),
        inputPlusOutput: distribution(llmInputOutput),
      },
      onlineCostUsd: distribution(
        onlineCosts.map((value) => (value === null ? null : Number(value))),
      ),
      onlineCostRows: closed.map((row, index) => ({
        parentId: row.parentId,
        totalUsd: onlineCosts[index] ?? null,
        knownSubtotalUsd: knownCostSubtotals[index] ?? null,
      })),
      outOfSyllabus: {
        conditional: ratio(
          assessableSyllabus.filter((child) => child.outOfSyllabus).length,
          assessableSyllabus.length,
        ),
        assessableOutputs: assessableSyllabus.length,
        missingInspectableOutputJudgments: inspectableOutputs.length - assessableSyllabus.length,
        unassessableScheduledChildren:
          closed.reduce((sum, row) => sum + row.requiredOperations.length, 0) -
          assessableSyllabus.length,
        violationsPerScheduledParent: ratio(
          closed.filter((row) => row.children.some((child) => child.outOfSyllabus === true)).length,
          closed.length,
        ),
      },
      childOperations: (['generate', 'evaluate', 'normalize', 'recommend'] as const).map(
        (operation) => {
          const childRows = allChildren.filter((child) => child.operation === operation);
          const requiredCount = closed.filter((row) =>
            row.requiredOperations.includes(operation),
          ).length;

          return {
            operation,
            scheduled: requiredCount,
            observed: childRows.length,
            domainSuccess: ratio(
              childRows.filter((child) => child.domainValid).length,
              requiredCount,
            ),
            schemaParseSuccess: ratio(
              childRows.filter((child) => child.schemaValid === true).length,
              requiredCount,
            ),
          };
        },
      ),
    };
  });
  const adaptive = summaries.find((row) => row.mode === 'ADAPTIVE');
  const baseline = summaries.find((row) => row.mode === 'SINGLE_STAGE');

  if (!adaptive || !baseline) {
    throw new Error('Mode summaries tidak lengkap');
  }

  const comparable =
    adaptive.allScheduledClosed &&
    baseline.allScheduledClosed &&
    JSON.stringify(adaptive.unitKeys) === JSON.stringify(baseline.unitKeys);
  const missing = absent('ALL_SCHEDULED_PAIRED_UNITS_NOT_CLOSED');

  return {
    modes: summaries,
    adaptiveVsSingleStage: {
      p95LatencyRatio: comparable
        ? completeRatio(adaptive.latency.all, baseline.latency.all, 'p95')
        : missing,
      meanLlmTokenRatio: comparable
        ? completeRatio(adaptive.tokens.inputPlusOutput, baseline.tokens.inputPlusOutput, 'mean')
        : missing,
      meanOnlineCostRatio: comparable
        ? completeRatio(adaptive.onlineCostUsd, baseline.onlineCostUsd, 'mean')
        : missing,
    },
    accounting: {
      replayRowsIgnored: ledger.replayRowsIgnored,
      phases: ledger.run.phases,
      runTotal: ledger.runTotal,
      unallocatedResources: ledger.unallocatedResources,
    },
  };
}
