import type { Schemas } from '@qdrant/js-client-rest';

import type { IndexManifest } from '@/modules/knowledge/application/index-manifest';
import { validateKnowledgeScope } from '@/modules/knowledge/application/index-scope';
import type { RetrievalFilter } from '@/modules/knowledge/domain/models/retrieval-filter';

export function knowledgeFilter(input: RetrievalFilter, value: IndexManifest): Schemas['Filter'] {
  const manifest = validateKnowledgeScope(input, value);
  const ordinary: Schemas['Filter'] = {
    must: [
      { key: 'jlpt_level', match: { value: input.targetLevel } },
      { key: 'skill_codes', match: { any: [...new Set(input.skillCodes)] } },
    ],
    must_not: [{ key: 'content_type', match: { value: 'RUBRIC' } }],
  };
  const policy = input.policyRef;
  const rubric: Schemas['Filter'] = {
    must: [
      { key: 'content_type', match: { value: 'RUBRIC' } },
      { is_null: { key: 'jlpt_level' } },
      { is_null: { key: 'track_slug' } },
      { is_null: { key: 'unit_slug' } },
      { is_null: { key: 'lesson_slug' } },
      { is_empty: { key: 'skill_codes' } },
      ...(policy === undefined
        ? []
        : [
            { key: 'rubric.policyId', match: { value: policy.id } },
            { key: 'rubric.policyRevision', match: { value: policy.revision } },
            { key: 'rubric.policyContentSha256', match: { value: policy.contentSha256 } },
          ]),
    ],
  };
  const scope =
    input.contentType === 'RUBRIC'
      ? rubric
      : input.contentType === 'EVALUATION_CONTEXT'
        ? { should: [rubric, ordinary] }
        : ordinary;

  return {
    must: [
      { key: 'published', match: { value: true } },
      { key: 'corpus_version', match: { value: manifest.corpusVersion } },
      { key: 'embedding_config_id', match: { value: manifest.embeddingConfigId } },
      ...(input.language === undefined
        ? []
        : [{ key: 'locale', match: { value: input.language } }]),
      scope,
    ],
  };
}
