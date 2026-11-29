import { createHash } from 'node:crypto';
import { Ajv } from 'ajv';
import { canonicalRubricContent } from '@/modules/knowledge/application/rubric-canonical';
import type {
  ChunkConfig,
  Json,
  JsonObject,
  RubricBinding,
  SourceDocument,
} from '@/modules/knowledge/domain/models/ingestion';
import { IngestionError } from '@/modules/knowledge/domain/models/ingestion';

export const hash = (text: string | Uint8Array): string =>
  createHash('sha256').update(text).digest('hex');

export function canonical(value: unknown): string {
  return JSON.stringify(value, function (this: unknown, key: string, item: unknown): unknown {
    void key;

    if (item !== null && typeof item === 'object' && !Array.isArray(item)) {
      return Object.fromEntries(
        Object.entries(item).sort(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
      );
    }

    return item;
  });
}

export function object(value: unknown): Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    throw new IngestionError('INVALID_SOURCE');
  }

  return value as Record<string, unknown>;
}

export function string(value: unknown): string {
  if (typeof value !== 'string' || value.trim().length === 0) {
    throw new IngestionError('INVALID_SOURCE');
  }

  return value;
}

export function array(value: unknown): unknown[] {
  if (!Array.isArray(value)) {
    throw new IngestionError('INVALID_SOURCE');
  }

  return value;
}

export function rejectPrivateKeys(value: unknown): void {
  const forbidden =
    /^(expected_?answer.*|accepted_?text_?answers|answer_?key|reference_?answer|comprehension_?checks|expected_?route|complexity|ground_?truth|evaluation_?rubric|user_?id|learner_?id|email|password|database_?url)$/i;

  const visit = (item: unknown, depth: number): void => {
    if (depth > 32) {
      throw new IngestionError('INVALID_SOURCE');
    }

    if (Array.isArray(item)) {
      for (const child of item) {
        visit(child, depth + 1);
      }
    } else if (item !== null && typeof item === 'object') {
      for (const [key, child] of Object.entries(item)) {
        if (forbidden.test(key)) {
          throw new IngestionError('INVALID_SOURCE');
        }

        visit(child, depth + 1);
      }
    }
  };

  visit(value, 0);
}

const text = { type: 'string', minLength: 1, maxLength: 4096 };
const revision = { type: 'integer', minimum: 1 };
const nullable = { anyOf: [text, { type: 'null' }] };

export const rubricBindingSchema = {
  type: 'object',
  additionalProperties: false,
  required: [
    'guidanceId',
    'guidanceRevision',
    'guidanceContentSha256',
    'policyId',
    'policyRevision',
    'policyContentSha256',
  ],
  properties: {
    guidanceId: text,
    guidanceRevision: revision,
    guidanceContentSha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
    policyId: text,
    policyRevision: revision,
    policyContentSha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
  },
};

const properties = {
  source_id: text,
  parent_id: text,
  source_table: { enum: ['skills', 'lesson_content_blocks', 'rubric_guidance'] },
  source_row_id: text,
  source_uri: text,
  track_id: nullable,
  track_slug: nullable,
  unit_id: nullable,
  unit_slug: nullable,
  lesson_id: nullable,
  lesson_slug: nullable,
  skill_codes: { type: 'array', minItems: 0, maxItems: 64, uniqueItems: true, items: text },
  jlpt_level: { enum: ['N5', 'N4', null] },
  locale: { enum: ['EN', 'ID'] },
  content_type: {
    enum: [
      'GRAMMAR',
      'VOCABULARY',
      'KANJI',
      'READING',
      'PARAGRAPH',
      'EXAMPLE_SENTENCE',
      'GRAMMAR_STRUCTURE',
      'RUBRIC',
    ],
  },
  rubric: rubricBindingSchema,
  published: { const: true },
  sort_order: { type: 'integer', minimum: 1 },
  content_revision: revision,
  source_revision: revision,
  translation_revision: revision,
  source_updated_at: text,
  translation_updated_at: text,
  source_refs: { type: 'array', minItems: 1, items: { type: 'object' } },
  content: { type: 'object', minProperties: 1 },
  content_checksum: { type: 'string', pattern: '^[a-f0-9]{64}$' },
  removed_paths: { type: 'array', items: text },
  license: { anyOf: [text, { type: 'null' }] },
  researcher_review: text,
  ingestion_eligible: { type: 'boolean' },
  hold_reasons: { type: 'array', items: text },
};

const ajv = new Ajv({
  strict: true,
  coerceTypes: false,
  useDefaults: false,
  removeAdditional: false,
});
const validateSource = ajv.compile<SourceDocument>({
  type: 'object',
  additionalProperties: false,
  properties,
  required: Object.keys(properties).filter((key) => key !== 'sort_order' && key !== 'rubric'),
});

const validateConfig = ajv.compile<ChunkConfig>({
  type: 'object',
  additionalProperties: false,
  required: ['version', 'unicode', 'maxTokens', 'overlapTokens', 'overlapUnits'],
  properties: {
    version: { const: 'pedagogical-v1' },
    unicode: { enum: ['NONE', 'NFC'] },
    maxTokens: { type: 'integer', minimum: 16, maximum: 8192 },
    overlapTokens: { type: 'integer', minimum: 0, maximum: 8191 },
    overlapUnits: { type: 'integer', minimum: 0, maximum: 32 },
  },
});

function validateRubricSource(value: SourceDocument, binding: RubricBinding): void {
  const scope = object(value.content.scope);
  const policy = object(value.content.policyRef);

  if (
    value.content_checksum !== binding.guidanceContentSha256 ||
    value.source_row_id !== `${binding.guidanceId}@${binding.guidanceRevision}` ||
    value.content_revision !== binding.guidanceRevision ||
    value.translation_revision !== binding.guidanceRevision
  ) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (value.content.locale !== value.locale.toLowerCase()) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (
    policy.id !== binding.policyId ||
    policy.revision !== binding.policyRevision ||
    policy.contentSha256 !== binding.policyContentSha256
  ) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (
    scope.questionType !== 'FREE_RESPONSE' ||
    canonical(scope.jlptLevels) !== canonical(['N5', 'N4']) ||
    Object.keys(scope).length !== 2
  ) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  const curriculum = [
    value.track_id,
    value.track_slug,
    value.unit_id,
    value.unit_slug,
    value.lesson_id,
    value.lesson_slug,
    value.jlpt_level,
  ];

  if (curriculum.some((entry) => entry !== null) || value.skill_codes.length !== 0) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (value.sort_order !== undefined) {
    throw new IngestionError('INTEGRITY_ERROR');
  }
}

export function parseSource(value: unknown): SourceDocument {
  if (!validateSource(value)) {
    throw new IngestionError('INVALID_SOURCE');
  }

  rejectPrivateKeys(value.content);

  rejectPrivateKeys(value.source_refs);

  const isSkillType = ['GRAMMAR', 'VOCABULARY', 'KANJI', 'READING'].includes(value.content_type);

  if (
    (value.content_type === 'RUBRIC') !== (value.source_table === 'rubric_guidance') ||
    (value.content_type === 'RUBRIC') !== (value.rubric !== undefined)
  ) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (value.rubric) {
    validateRubricSource(value, value.rubric);
  } else {
    const curriculum = [
      value.track_id,
      value.track_slug,
      value.unit_id,
      value.unit_slug,
      value.lesson_id,
      value.lesson_slug,
    ];

    if (
      curriculum.some((entry) => typeof entry !== 'string' || !entry.trim()) ||
      value.jlpt_level === null ||
      value.skill_codes.length === 0
    ) {
      throw new IngestionError('INVALID_SOURCE');
    }
  }

  if (
    (value.source_table === 'skills') !== isSkillType ||
    value.source_revision !== value.content_revision
  ) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  const content =
    value.content_type === 'RUBRIC'
      ? canonicalRubricContent(value.content)
      : canonical(value.content);

  if (hash(content) !== value.content_checksum) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (
    value.source_id !==
      `kotobahub:${value.source_table}:${value.source_row_id}:${value.locale.toLowerCase()}` ||
    value.parent_id !==
      (value.content_type === 'RUBRIC'
        ? `kotobahub:rubric_guidance:${value.source_row_id}`
        : `kotobahub:lessons:${value.lesson_id}`)
  ) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  if (value.source_table === 'lesson_content_blocks' && value.sort_order === undefined) {
    throw new IngestionError('INTEGRITY_ERROR');
  }

  return value;
}

export function parseChunkConfig(value: unknown): ChunkConfig {
  if (!validateConfig(value) || value.overlapTokens >= value.maxTokens) {
    throw new IngestionError('INVALID_CONFIG');
  }

  return Object.freeze({ ...value });
}

export function jsonObject(value: Json | undefined): JsonObject {
  return object(value) as JsonObject;
}
