import { absent, measured, unique, type Metric, type Mode } from '@eval/metric';

export interface Judgment {
  readonly evidenceId: string;
  readonly gain: 0 | 1 | 2;
}

export interface Qrels {
  readonly corpusVersion: string;
  readonly status: 'VALIDATED' | 'PROVISIONAL';
  readonly reviewer: string | null;
  readonly universe: readonly string[];
  readonly judgments: readonly Judgment[];
}

export interface ChunkMapping {
  readonly corpusVersion: string;
  readonly chunkId: string;
  readonly sourceIds: readonly string[];
  readonly scope: 'SYLLABUS' | 'OFFICIAL_GUIDANCE';
}

export interface RankedChunk {
  readonly chunkId: string;
  readonly rank: number;
}

export interface RetrievalInput {
  readonly mode: Mode;
  readonly applicable: boolean;
  readonly corpusVersion: string;
  readonly k: number;
  readonly qrels: Qrels;
  readonly mapping: readonly ChunkMapping[];
  readonly initial: readonly RankedChunk[] | null;
  readonly selected: readonly RankedChunk[] | null;
}

export interface RetrievalMetrics {
  readonly labelPrecision: Metric;
  readonly contextRecall: Metric;
  readonly rankAwareContextPrecision: Metric;
  readonly ndcg: Metric;
  readonly mrr: Metric;
}

export interface RetrievalResult {
  readonly initial: RetrievalMetrics;
  readonly selected: RetrievalMetrics;
  readonly kUnit: 'UNIQUE_SOURCE_DOCUMENT';
}

function unavailable(
  reason: string,
  status: 'NOT_APPLICABLE' | 'NOT_EVALUABLE' = 'NOT_EVALUABLE',
): RetrievalMetrics {
  const metric = absent(reason, status);

  return {
    labelPrecision: metric,
    contextRecall: metric,
    rankAwareContextPrecision: metric,
    ndcg: metric,
    mrr: metric,
  };
}

// Ties preserve chunk rank. Source ID spelling never selects a better/worse discount position.
export function projectSources(
  ranking: readonly RankedChunk[],
  mapping: readonly ChunkMapping[],
  corpusVersion: string,
): readonly (readonly string[])[] {
  unique(
    mapping.filter((row) => row.corpusVersion === corpusVersion).map((row) => row.chunkId),
    'Chunk mapping',
  );
  unique(
    ranking.map((row) => row.chunkId),
    'Ranked chunk',
  );
  const index = new Map(
    mapping.filter((row) => row.corpusVersion === corpusVersion).map((row) => [row.chunkId, row]),
  );
  const seen = new Set<string>();
  const groups: string[][] = [];

  for (const [position, hit] of ranking.entries()) {
    if (hit.rank !== position + 1) {
      throw new Error('Rank trace harus berurutan mulai dari 1');
    }

    const entry = index.get(hit.chunkId);

    if (!entry) {
      throw new Error(`UNKNOWN_CHUNK_MAPPING:${hit.chunkId}`);
    }

    if (entry.scope === 'OFFICIAL_GUIDANCE') {
      continue;
    }

    unique(entry.sourceIds, 'Source dalam chunk');
    if (entry.sourceIds.length === 0) {
      throw new Error('Chunk silabus tidak memiliki source');
    }

    const added = entry.sourceIds.filter((source) => !seen.has(source));
    added.forEach((source) => seen.add(source));

    if (added.length) {
      groups.push(added);
    }
  }

  return groups;
}

function logChoose(n: number, k: number): number {
  if (k < 0 || k > n) {
    return -Infinity;
  }

  let total = 0;
  for (let i = 1; i <= Math.min(k, n - k); i++) {
    total += Math.log(n - i + 1) - Math.log(i);
  }

  return total;
}

function precisionNumerator(
  slotsBefore: number,
  hitsBefore: number,
  size: number,
  relevant: number,
  take: number,
): number {
  let sum = 0;

  for (let j = 1; j <= take; j++) {
    const earlier = size > 1 ? ((j - 1) * (relevant - 1)) / (size - 1) : 0;
    sum += ((relevant / size) * (hitsBefore + 1 + earlier)) / (slotsBefore + j);
  }

  return sum;
}

// Expected AP for a uniformly ordered final tie, including a tie that crosses k.
function partialAveragePrecision(
  slots: number,
  hits: number,
  numerator: number,
  size: number,
  relevant: number,
  take: number,
): number {
  const terms: { probability: number; score: number }[] = [];

  for (let h = Math.max(0, take - (size - relevant)); h <= Math.min(take, relevant); h++) {
    const probability = Math.exp(
      logChoose(relevant, h) + logChoose(size - relevant, take - h) - logChoose(size, take),
    );
    const added = precisionNumerator(slots, hits, take, h, take);
    terms.push({ probability, score: hits + h === 0 ? 0 : (numerator + added) / (hits + h) });
  }

  const mass = terms.reduce((sum, item) => sum + item.probability, 0);

  return terms.reduce((sum, item) => sum + item.probability * item.score, 0) / mass;
}

function unitMetric(
  value: number,
  numerator: number | null = null,
  denominator: number | null = null,
): Metric {
  if (value < -1e-12 || value > 1 + 1e-12) {
    throw new Error('Retrieval metric di luar rentang [0,1]');
  }

  return measured(Math.max(0, Math.min(1, value)), numerator, denominator);
}

function score(groups: readonly (readonly string[])[], qrels: Qrels, k: number): RetrievalMetrics {
  const gains = new Map(qrels.judgments.map((row) => [row.evidenceId, row.gain]));
  const positives = qrels.judgments.filter((row) => row.gain > 0).length;
  const primary = qrels.judgments.filter((row) => row.gain === 2);

  if (positives === 0) {
    return unavailable('NO_RELEVANT_GROUND_TRUTH_DATASET_DEFECT');
  }

  if (groups.flat().some((source) => !gains.has(source))) {
    return unavailable('RETRIEVED_SOURCE_UNJUDGED_OR_OUTSIDE_UNIVERSE');
  }

  let slots = 0;
  let hits = 0;
  let dcg = 0;
  let precisionSum = 0;
  let cp = 0;
  let reciprocal = 0;

  for (const group of groups) {
    if (slots >= k) {
      break;
    }

    const size = group.length;
    const take = Math.min(size, k - slots);
    const relevant = group.filter((id) => (gains.get(id) ?? 0) > 0).length;
    const averageGain = group.reduce((sum, id) => sum + (2 ** (gains.get(id) ?? 0) - 1), 0) / size;

    for (let j = 1; j <= take; j++) {
      dcg += averageGain / Math.log2(slots + j + 1);

      if (primary.length === 1 && group.includes(primary[0]?.evidenceId ?? '')) {
        reciprocal += 1 / (size * (slots + j));
      }
    }

    if (take < size) {
      cp = partialAveragePrecision(slots, hits, precisionSum, size, relevant, take);
      hits += (relevant * take) / size;
      break;
    }

    precisionSum += precisionNumerator(slots, hits, size, relevant, take);
    hits += relevant;
    slots += take;
    cp = hits ? precisionSum / hits : 0;
  }

  const ideal = [...qrels.judgments]
    .sort((a, b) => b.gain - a.gain)
    .slice(0, k)
    .reduce((sum, row, index) => sum + (2 ** row.gain - 1) / Math.log2(index + 2), 0);

  return {
    labelPrecision: unitMetric(hits / k, hits, k),
    contextRecall: unitMetric(hits / positives, hits, positives),
    rankAwareContextPrecision: unitMetric(cp),
    ndcg: unitMetric(dcg / ideal, dcg, ideal),
    mrr:
      primary.length === 1
        ? unitMetric(reciprocal)
        : absent('REQUIRES_EXACTLY_ONE_PRIMARY_EVIDENCE', 'NOT_APPLICABLE'),
  };
}

export function evaluateRetrieval(input: RetrievalInput): RetrievalResult {
  if (!Number.isSafeInteger(input.k) || input.k < 1 || input.k > 10000) {
    throw new Error('k_source tidak valid');
  }

  const pair = (metrics: RetrievalMetrics): RetrievalResult => ({
    initial: metrics,
    selected: metrics,
    kUnit: 'UNIQUE_SOURCE_DOCUMENT',
  });

  if (input.mode === 'LLM_ONLY' || !input.applicable) {
    return pair(
      unavailable(
        input.mode === 'LLM_ONLY' ? 'LLM_ONLY_NO_RETRIEVAL' : 'EXPECTED_ABSTENTION_OR_REJECTION',
        'NOT_APPLICABLE',
      ),
    );
  }

  unique(input.qrels.universe, 'Universe qrels');
  unique(
    input.qrels.judgments.map((row) => row.evidenceId),
    'Qrel',
  );

  if (
    input.qrels.judgments.some(
      (row) => ![0, 1, 2].includes(row.gain) || !input.qrels.universe.includes(row.evidenceId),
    )
  ) {
    throw new Error('Qrels malformed');
  }

  if (input.qrels.corpusVersion !== input.corpusVersion) {
    return pair(unavailable('QRELS_CORPUS_MISMATCH'));
  }

  if (
    input.qrels.status !== 'VALIDATED' ||
    !input.qrels.reviewer?.trim() ||
    input.qrels.universe.length !== input.qrels.judgments.length
  ) {
    return pair(unavailable('QRELS_PROVISIONAL_OR_INCOMPLETE'));
  }

  const stage = (ranking: readonly RankedChunk[] | null): RetrievalMetrics => {
    if (ranking === null) {
      return unavailable('RETRIEVAL_TRACE_MISSING');
    }

    return score(projectSources(ranking, input.mapping, input.corpusVersion), input.qrels, input.k);
  };

  return {
    initial: stage(input.initial),
    selected: stage(input.selected),
    kUnit: 'UNIQUE_SOURCE_DOCUMENT',
  };
}
