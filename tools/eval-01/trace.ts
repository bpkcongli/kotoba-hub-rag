import type { Mode } from '@eval/metric';
import type { RankedChunk } from '@eval/retrieval';
import { parseTraceEvent } from '@/modules/observability/application/public';
import { canonical } from '@/shared/hash';

// Consumes a single execution's ordered durable events. It never invokes a provider or scheduler.
export function retrievalFromTrace(
  events: readonly unknown[],
  executionId: string,
  mode: Mode,
  corpusVersion: string,
) {
  let initial: readonly RankedChunk[] | null = null;
  let selected: readonly RankedChunk[] | null = null;
  let initialRoute: 'FAST' | 'DEEP' | null = null;
  let finalPath: 'FAST' | 'DEEP' | null = null;
  let evidenceAdequate: boolean | null = null;
  let retryCount = 0;
  let legacyAttempts = false;
  let correlation: string | null = null;
  const attempts = new Map<string, string>();
  let terminalObserved = false;
  let traceComplete = false;
  const identities = new Map<string, string>();

  for (const raw of events) {
    const event = parseTraceEvent(raw);
    const previous = identities.get(event.eventId);
    const encoded = canonical(event);

    if (previous !== undefined) {
      if (previous !== encoded) {
        throw new Error('Replay event konflik');
      }

      continue;
    }

    if (event.correlation.executionId !== executionId || event.correlation.mode !== mode) {
      throw new Error('Trace execution/mode berbeda');
    }

    const currentCorrelation = canonical(event.correlation);

    if (correlation !== null && correlation !== currentCorrelation) {
      throw new Error('Korelasi trace berubah dalam satu execution');
    }

    correlation = currentCorrelation;
    identities.set(event.eventId, encoded);
    const data = event.data;

    if (
      mode === 'LLM_ONLY' &&
      ['retrieval_completed', 'context_built', 'routing_decided', 'deep_reranked'].includes(
        data.kind,
      )
    ) {
      throw new Error('Retrieval/routing event pada LLM_ONLY');
    }

    if (data.kind === 'retrieval_completed') {
      if (data.scope.corpusVersion !== corpusVersion) {
        throw new Error('Trace corpus berbeda');
      }

      if (data.stage === 1 && data.scope.contentType !== 'RUBRIC') {
        if (initial !== null) {
          throw new Error('Initial retrieval silabus ganda');
        }

        initial =
          data.outcome === 'SUCCESS'
            ? data.candidates.map(({ chunkId, rank }) => ({ chunkId, rank }))
            : [];
      }
    }

    if (data.kind === 'context_built') {
      selected = data.selected.map(({ chunkId }, index) => ({ chunkId, rank: index + 1 }));
    }

    if (data.kind === 'routing_decided') {
      initialRoute = data.initialDecision;
    }

    if (data.kind === 'adaptive_path_completed') {
      finalPath = data.finalPath;
    }

    if (data.kind === 'evidence_assessed') {
      evidenceAdequate = data.decision === 'ACCEPT';
    }

    if (data.kind === 'model_attempt') {
      if (!('accounting' in data)) {
        legacyAttempts = true;
      } else {
        const digest = canonical(data.accounting);
        const previousAttempt = attempts.get(data.attemptId);

        if (previousAttempt !== undefined && previousAttempt !== digest) {
          throw new Error('Accounting attempt konflik');
        }

        if (
          previousAttempt === undefined &&
          data.accounting.phase === 'ONLINE' &&
          data.accounting.retryKind !== 'INITIAL'
        ) {
          retryCount++;
        }

        attempts.set(data.attemptId, digest);
      }
    }
    if (data.kind === 'terminal' || data.kind === 'admission_rejected') {
      terminalObserved = true;
      traceComplete = data.traceComplete;
    }
  }

  return {
    initial,
    selected,
    initialRoute,
    finalPath,
    evidenceAdequate,
    retryCount: terminalObserved && traceComplete && !legacyAttempts ? retryCount : null,
    terminalObserved,
    traceComplete,
  };
}
