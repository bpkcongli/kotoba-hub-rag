import { measured } from '@eval/metric';
import type { OperationalParent } from '@eval/operational';
import type { QualityChild, Ratings } from '@eval/quality';
import type { RetrievalInput } from '@eval/retrieval';

export function ratings(value = 1): Ratings {
  return {
    faithfulness: measured(value),
    answer_correctness: measured(value),
    target_skill_adherence: measured(value),
    difficulty_fit: measured(value),
    response_relevancy: measured(value),
    profile_alignment: measured(value),
    syllabus_compliance: measured(value),
  };
}

export function qualityChild(overrides: Partial<QualityChild> = {}): QualityChild {
  return {
    operation: 'generate',
    mode: 'SINGLE_STAGE',
    outcome: 'DOMAIN_VALID_SUCCESS',
    evidenceBasis: 'SUPPLIED_CONTEXT_AND_RETRIEVAL',
    ratings: ratings(),
    ...overrides,
  };
}

export function retrievalInput(overrides: Partial<RetrievalInput> = {}): RetrievalInput {
  return {
    mode: 'SINGLE_STAGE',
    applicable: true,
    corpusVersion: 'synthetic-evaluation-v1',
    k: 4,
    qrels: {
      corpusVersion: 'synthetic-evaluation-v1',
      status: 'VALIDATED',
      reviewer: 'SYNTHETIC_FIXTURE_NOT_HUMAN_SIGNOFF',
      universe: ['a', 'b', 'c', 'd', 'e'],
      judgments: [
        { evidenceId: 'a', gain: 2 },
        { evidenceId: 'b', gain: 1 },
        { evidenceId: 'c', gain: 0 },
        { evidenceId: 'd', gain: 0 },
        { evidenceId: 'e', gain: 1 },
      ],
    },
    mapping: ['a', 'b', 'c', 'd', 'e'].map((id) => ({
      corpusVersion: 'synthetic-evaluation-v1',
      chunkId: id,
      sourceIds: [id],
      scope: 'SYLLABUS',
    })),
    initial: [
      { chunkId: 'c', rank: 1 },
      { chunkId: 'a', rank: 2 },
      { chunkId: 'd', rank: 3 },
      { chunkId: 'b', rank: 4 },
    ],
    selected: [
      { chunkId: 'a', rank: 1 },
      { chunkId: 'b', rank: 2 },
    ],
    ...overrides,
  };
}

export function operationalParent(overrides: Partial<OperationalParent> = {}): OperationalParent {
  return {
    parentId: 'parent-1',
    caseId: 'case-1',
    repetition: 1,
    mode: 'SINGLE_STAGE',
    closed: true,
    requiredOperations: ['generate'],
    latencyMs: 100,
    children: [
      {
        operation: 'generate',
        executionId: null,
        outcome: 'DOMAIN_VALID_SUCCESS',
        errorCode: null,
        expectedOutcome: 'DOMAIN_VALID_SUCCESS',
        expectedErrorCode: null,
        schemaValid: true,
        domainValid: true,
        retryCount: 0,
        outOfSyllabus: false,
      },
    ],
    ...overrides,
  };
}
