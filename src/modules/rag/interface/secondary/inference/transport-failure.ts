import { transportCodes, type TransportFailure } from '@/modules/observability/application/public';

export function transportFailure(
  error: unknown,
  phase: TransportFailure['phase'],
): TransportFailure {
  // Bound cause traversal, including cycles. Never retain message, stack, URL or socket details.
  let current = error;

  for (let depth = 0; depth < 8; depth++) {
    if (!(current instanceof Error)) {
      break;
    }

    const code = 'code' in current ? current.code : undefined;
    const allowed = transportCodes.find(
      (candidate) => candidate === code && !['LOCAL_TIMEOUT', 'CANCELLED'].includes(candidate),
    );

    if (allowed) {
      return Object.freeze({ phase, code: allowed });
    }

    current = current.cause;
  }

  return Object.freeze({ phase, code: 'UNCLASSIFIED' });
}
