export const generationValidationReasons = [
  'JSON_INVALID',
  'SCHEMA_INVALID',
  'REQUEST_SHAPE_INVALID',
  'QUESTION_COUNT_MISMATCH',
  'SKILL_NOT_IN_CATALOG',
  'QUESTION_TYPE_NOT_ALLOWED',
  'DIFFICULTY_MISMATCH',
  'BLANK_COUNT_INVALID',
  'JAPANESE_SENTENCE_REQUIRED',
  'KANA_ANSWER_REQUIRED',
  'OPTION_IDS_INVALID',
  'OPTION_LABELS_NOT_UNIQUE',
  'OPTION_LABEL_NOT_JAPANESE',
  'CORRECT_OPTION_UNKNOWN',
  'TRANSLATION_DIRECTION_MISMATCH',
  'PROMPT_LANGUAGE_MISMATCH',
  'ANSWER_LANGUAGE_MISMATCH',
  'SOURCE_LANGUAGE_INVALID',
  'TOKEN_LABEL_LANGUAGE_INVALID',
  'TOKEN_IDS_NOT_UNIQUE',
  'TOKEN_ORDER_INVALID',
  'REFERENCE_NOT_JAPANESE',
] as const;

export type GenerationValidationReason = (typeof generationValidationReasons)[number];

export interface GenerationValidationDiagnostic {
  readonly outcome: 'VALID' | 'SCHEMA_INVALID' | 'DOMAIN_INVALID';
  readonly reason: GenerationValidationReason | null;
  readonly questionIndex: number | null;
}

export interface GenerationValidationTrace extends GenerationValidationDiagnostic {
  readonly kind: 'generation_validated';
  readonly version: 'exp01-f3-v1';
  // Counts validations, not provider attempts (HTTP retries can precede one validation).
  readonly validationOrdinal: number;
}

export const generationValidationSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['kind', 'version', 'validationOrdinal', 'outcome', 'reason', 'questionIndex'],
  properties: {
    kind: { const: 'generation_validated' },
    version: { const: 'exp01-f3-v1' },
    validationOrdinal: { type: 'integer', minimum: 1, maximum: 3 },
    outcome: { enum: ['VALID', 'SCHEMA_INVALID', 'DOMAIN_INVALID'] },
    reason: { enum: [null, ...generationValidationReasons] },
    questionIndex: { anyOf: [{ type: 'null' }, { type: 'integer', minimum: 0, maximum: 19 }] },
  },
};

export function validGenerationValidation(data: GenerationValidationTrace): boolean {
  if (data.outcome === 'VALID') {
    return data.reason === null && data.questionIndex === null;
  }

  if (data.outcome === 'SCHEMA_INVALID') {
    return (
      (data.reason === 'JSON_INVALID' || data.reason === 'SCHEMA_INVALID') &&
      data.questionIndex === null
    );
  }

  return (
    data.reason !== null &&
    !['JSON_INVALID', 'SCHEMA_INVALID'].includes(data.reason) &&
    (['REQUEST_SHAPE_INVALID', 'QUESTION_COUNT_MISMATCH'].includes(data.reason)
      ? data.questionIndex === null
      : data.questionIndex !== null)
  );
}
