export interface AuditDecision {
  readonly complete: boolean;
  readonly icc: number | null;
}

export function judgeCohortReadiness(sampleComplete: boolean, cohorts: ReadonlySet<string>) {
  if (cohorts.size > 1) {
    return { complete: false, reason: 'MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED' };
  }

  return {
    complete: sampleComplete && cohorts.size === 1,
    reason: sampleComplete && cohorts.size === 1 ? null : 'AUDIT_NOT_COMPLETE',
  };
}

export function judgeEligibility(audit: AuditDecision) {
  if (audit.icc !== null && !Number.isFinite(audit.icc)) {
    throw new Error('ICC must be finite or null');
  }
  if (!audit.complete) return { source: 'PENDING_MAIN_AUDIT', reason: 'AUDIT_NOT_COMPLETE' };
  if (audit.icc === null) return { source: 'NOT_EVALUABLE', reason: 'MAIN_AUDIT_ICC_UNDEFINED' };
  if (audit.icc < 0.75) return { source: 'NOT_EVALUABLE', reason: 'MAIN_AUDIT_ICC_BELOW_0_75' };

  return { source: 'JUDGE_V2', reason: null };
}

export function componentEligibility(
  frozenSource: string,
  audit: AuditDecision,
  manual: { readonly required: number; readonly covered: number },
) {
  if (
    !Number.isSafeInteger(manual.required) ||
    !Number.isSafeInteger(manual.covered) ||
    manual.required < 0 ||
    manual.covered < 0 ||
    manual.covered > manual.required
  ) {
    throw new Error('Invalid manual coverage counts');
  }
  if (frozenSource === 'NOT_APPLICABLE') {
    return { source: 'NOT_APPLICABLE', reason: 'FROZEN_NOT_APPLICABLE' };
  }

  if (frozenSource === 'MANUAL_ALL_OR_NE') {
    return manual.required > 0 && manual.covered === manual.required
      ? { source: 'HUMAN_ALL', reason: null }
      : { source: 'NOT_EVALUABLE', reason: 'MANUAL_GROUP_COVERAGE_INCOMPLETE' };
  }

  if (frozenSource !== 'JUDGE_V2_WITH_MAIN_AUDIT') {
    throw new Error('Unknown frozen score source');
  }

  return judgeEligibility(audit);
}
