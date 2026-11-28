import type { RetrievalFilter } from '@/modules/rag/domain/models/evidence';
import type { ContextCandidate } from '@/modules/rag/domain/models/retrieval';

// Global rubric references never supply curriculum ownership or target-skill coverage.
export function matchesCandidateScope(row: ContextCandidate, filter: RetrievalFilter): boolean {
  if (filter.language !== undefined && row.locale !== filter.language) {
    return false;
  }

  if (row.rubric) {
    return (
      filter.contentType !== undefined &&
      filter.policyRef !== undefined &&
      row.jlptLevel === null &&
      row.skillCodes.length === 0 &&
      row.lessonSlug === null &&
      row.unitSlug === null &&
      row.trackSlug === null &&
      row.rubric.policyId === filter.policyRef.id &&
      row.rubric.policyRevision === filter.policyRef.revision &&
      row.rubric.policyContentSha256 === filter.policyRef.contentSha256
    );
  }

  return (
    filter.contentType !== 'RUBRIC' &&
    row.jlptLevel === filter.targetLevel &&
    row.skillCodes.some((code) => filter.skillCodes.includes(code))
  );
}
