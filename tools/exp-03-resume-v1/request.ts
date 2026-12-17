import type { MainSlot } from '../exp-02/prepare.ts';

export function executionSlot(original: MainSlot, requestId: string): MainSlot {
  return {
    ...original,
    requestId,
    payload: {
      ...structuredClone(original.payload),
      metadata: { ...original.payload.metadata, requestId },
    },
  };
}
