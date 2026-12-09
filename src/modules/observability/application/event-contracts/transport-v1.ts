// Client-side observations only; these codes do not establish a provider outage.
export const transportCodes = [
  'UND_ERR_CONNECT_TIMEOUT',
  'UND_ERR_HEADERS_TIMEOUT',
  'UND_ERR_BODY_TIMEOUT',
  'UND_ERR_SOCKET',
  'ECONNRESET',
  'ECONNREFUSED',
  'ETIMEDOUT',
  'ENOTFOUND',
  'EAI_AGAIN',
  'CERT_HAS_EXPIRED',
  'UNABLE_TO_VERIFY_LEAF_SIGNATURE',
  'LOCAL_TIMEOUT',
  'CANCELLED',
  'UNCLASSIFIED',
] as const;

export interface TransportFailure {
  readonly phase: 'FETCH' | 'BODY';
  readonly code: (typeof transportCodes)[number];
}
