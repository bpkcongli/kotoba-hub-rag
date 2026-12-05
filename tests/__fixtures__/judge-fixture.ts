import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { measured } from '@eval/metric';
import { qualityComponents, type Ratings } from '@eval/quality';
import type { JudgeAssessment } from '@eval02/assessment';
import { datasetRoot, hash, loadPilot } from '@eval02/package';
import { type PacketInput, type ReviewPacket } from '@eval02/packets';
import type { Requests } from '@/contracts/types';
import { generationInput } from '@/modules/rag/application/generation/input';
import { aiInstructions } from '@/modules/rag/application/generation/prompt';

export function judgeAssessment(): JudgeAssessment {
  return {
    claims: [
      {
        id: 'claim-1',
        outputPointer: '/numericScore',
        verdict: 'SUPPORTED',
        suppliedEvidenceIds: ['input'],
        reason: 'Synthetic fixture only.',
      },
    ],
    ratings: Object.fromEntries(qualityComponents.map((name) => [name, measured(1)])) as Ratings,
    rationale: Object.fromEntries(
      qualityComponents.map((name) => [name, 'Synthetic assessment; see /numericScore.']),
    ) as JudgeAssessment['rationale'],
  };
}

export function reviewPacket(): ReviewPacket {
  return {
    reviewId: 'a'.repeat(64),
    operation: 'evaluate',
    domainInput: { question: 'synthetic' },
    domainOutput: { numericScore: 100 },
    suppliedEvidence: [
      { id: 'input', origin: 'DOMAIN_INPUT', content: { question: 'synthetic' } },
      { id: 'instructions', origin: 'DOMAIN_INPUT', content: 'Synthetic instruction.' },
    ],
    evaluatorReference: { reference: 'synthetic' },
  };
}

export async function packetImport(): Promise<PacketInput> {
  const pilot = await loadPilot();
  const item = pilot.cases.find((row) =>
    row.runtime_input.operations.some((child) => child.operation === 'evaluate'),
  );
  const child = item?.runtime_input.operations.find((row) => row.operation === 'evaluate');

  assert.ok(item && child);

  const request = { payload: child.payload } as Requests['evaluate'];
  const transcript = {
    instructions: aiInstructions('evaluate'),
    input: generationInput(request, []),
  };

  return {
    schemaVersion: 'eval-02-output-import-v1',
    provenance: 'SYNTHETIC_TEST',
    datasetSha256: hash(await readFile(`${datasetRoot}/pilot.json`)),
    transcriptAttestation: 'ACTUAL_GENERATOR_MESSAGES_WITHOUT_RECONSTRUCTION',
    observations: ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'].map((mode) => ({
      caseId: item.case_id,
      mode: mode as 'LLM_ONLY' | 'SINGLE_STAGE' | 'ADAPTIVE',
      repetition: 1,
      operation: 'evaluate',
      outcome: 'DOMAIN_VALID_SUCCESS',
      domainOutput: { isCorrect: true, numericScore: 100, feedbackText: 'Synthetic fixture only.' },
      transcript,
      transcriptSha256: hash(JSON.stringify(transcript)),
    })),
  };
}
