import { Ajv } from 'ajv';
import { canonical, hashValue } from '@/shared/hash';

// Private sidecar; raw messages never enter the redacted event stream.
export interface GeneratorTranscript {
  readonly version: 'exp-00-transcript-v1';
  readonly executionId: string;
  readonly attemptId: string;
  readonly operation: 'generate' | 'evaluate' | 'normalize' | 'recommend' | 'rewrite';
  readonly model: string;
  readonly instructions: string;
  readonly input: string;
  readonly schemaName: string;
  readonly jsonSchema: Readonly<Record<string, unknown>>;
  readonly sha256: string;
}

const uuid = { type: 'string', pattern: '^[a-f0-9-]{36}$' };
const text = { type: 'string', minLength: 1, maxLength: 500000 };
const validate = new Ajv({ strict: true }).compile<GeneratorTranscript>({
  type: 'object',
  additionalProperties: false,
  required: [
    'version',
    'executionId',
    'attemptId',
    'operation',
    'model',
    'instructions',
    'input',
    'schemaName',
    'jsonSchema',
    'sha256',
  ],
  properties: {
    version: { const: 'exp-00-transcript-v1' },
    executionId: uuid,
    attemptId: uuid,
    operation: { enum: ['generate', 'evaluate', 'normalize', 'recommend', 'rewrite'] },
    model: text,
    instructions: text,
    input: text,
    schemaName: text,
    jsonSchema: { type: 'object' },
    sha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
  },
});

export function transcriptRecord(value: Omit<GeneratorTranscript, 'sha256'>): GeneratorTranscript {
  return parseGeneratorTranscript({ ...value, sha256: hashValue(canonical(value)) });
}

export function parseGeneratorTranscript(value: unknown): GeneratorTranscript {
  if (!validate(value)) {
    throw new Error('Transcript generator invalid');
  }

  const { sha256, ...body } = value;

  if (sha256 !== hashValue(canonical(body))) {
    throw new Error('Hash transcript generator berbeda');
  }

  return structuredClone(value);
}
