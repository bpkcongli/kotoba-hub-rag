import type { RouteReason } from '@/modules/rag/application/pipelines/router';

export type EscalationStratum = 'EVIDENCE_ONLY' | 'INPUT_ONLY' | 'MIXED' | 'FAST' | 'MISSING';

export function escalationStratum(
  decision: 'FAST' | 'DEEP' | null,
  reasons: readonly RouteReason[],
): EscalationStratum {
  if (decision === null) {
    return 'MISSING';
  }
  if (decision === 'FAST') {
    return 'FAST';
  }

  const input = reasons.some((reason) => reason.startsWith('INPUT_'));
  const evidence = reasons.some(
    (reason) => !reason.startsWith('INPUT_') && reason !== 'INITIAL_EVIDENCE_SUFFICIENT',
  );

  if (!input && !evidence) {
    throw new Error('DEEP tanpa alasan eskalasi');
  }

  return evidence ? (input ? 'MIXED' : 'EVIDENCE_ONLY') : 'INPUT_ONLY';
}

export function evidenceEscalation(stratum: EscalationStratum): boolean | null {
  return stratum === 'MISSING' ? null : stratum === 'EVIDENCE_ONLY' || stratum === 'MIXED';
}
