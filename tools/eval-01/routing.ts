import { absent, ratio, unique, type Metric, type Mode } from '@eval/metric';

export interface RouteObservation {
  readonly unitId: string;
  readonly expected: 'FAST' | 'DEEP' | 'NONE';
  readonly initial: 'FAST' | 'DEEP' | null;
  readonly finalPath: 'FAST' | 'DEEP' | null;
  readonly escalatedForInsufficientEvidence: boolean | null;
  readonly finalEvidenceAdequate: boolean | null;
  readonly domainValid: boolean;
}

export function evaluateRouting(mode: Mode, rows: readonly RouteObservation[]) {
  unique(
    rows.map((row) => row.unitId),
    'Routing unit',
  );
  const scheduled = rows.filter((row) => row.expected !== 'NONE');
  const missing = scheduled.filter((row) => row.initial === null).length;
  const active = mode === 'ADAPTIVE';
  const count = (label: 'FAST' | 'DEEP') => {
    const tp = scheduled.filter((row) => row.expected === label && row.initial === label).length;
    const fp = scheduled.filter((row) => row.expected !== label && row.initial === label).length;
    const fn = scheduled.filter((row) => row.expected === label && row.initial !== label).length;
    const support = scheduled.filter((row) => row.expected === label).length;

    return {
      tp,
      fp,
      fn,
      support,
      precision: ratio(tp, tp + fp),
      recall: ratio(tp, tp + fn),
      f1: ratio(2 * tp, 2 * tp + fp + fn),
    };
  };
  const classes = { FAST: count('FAST'), DEEP: count('DEEP') };
  const fast = classes.FAST.f1.value;
  const deep = classes.DEEP.f1.value;
  const macroF1: Metric =
    fast === null || deep === null || classes.FAST.support === 0 || classes.DEEP.support === 0
      ? absent('BOTH_CLASS_SUPPORT_AND_DEFINED_F1_REQUIRED')
      : { status: 'OK', value: (fast + deep) / 2, numerator: null, denominator: 2, reason: null };
  const escalations = scheduled.filter((row) => row.escalatedForInsufficientEvidence === true);
  const escalationSuccesses = escalations.filter(
    (row) => row.finalEvidenceAdequate === true && row.domainValid,
  ).length;
  const observedEscalation = ratio(escalationSuccesses, escalations.length);
  const escalationSuccess = scheduled.some((row) => row.escalatedForInsufficientEvidence === null)
    ? absent(
        'ESCALATION_INVENTORY_INCOMPLETE',
        'NOT_EVALUABLE',
        escalationSuccesses,
        escalations.length,
      )
    : observedEscalation;
  const applicable = (metric: Metric): Metric =>
    active ? metric : absent('ROUTING_ONLY_ADAPTIVE', 'NOT_APPLICABLE');

  return {
    scheduled: scheduled.length,
    excludedNone: rows.length - scheduled.length,
    unexpectedDecisionsOnNone: rows.filter((row) => row.expected === 'NONE' && row.initial !== null)
      .length,
    missingInitialDecisions: missing,
    missingEscalationInventory: scheduled.filter(
      (row) => row.escalatedForInsufficientEvidence === null,
    ).length,
    missingFinalEvidenceOnEscalation: escalations.filter(
      (row) => row.finalEvidenceAdequate === null,
    ).length,
    unexpectedRoutingInNonAdaptive: active
      ? 0
      : rows.filter((row) => row.initial !== null || row.finalPath !== null).length,
    missingFinalPaths: scheduled.filter((row) => row.finalPath === null).length,
    classes: active ? classes : null,
    accuracy: applicable(
      ratio(scheduled.filter((row) => row.initial === row.expected).length, scheduled.length),
    ),
    macroF1: applicable(macroF1),
    deepF1: applicable(classes.DEEP.f1),
    deepActivation: applicable(
      ratio(scheduled.filter((row) => row.finalPath === 'DEEP').length, scheduled.length),
    ),
    escalationSuccess: applicable(escalationSuccess),
  };
}
