import type { Mode, Operation, Outcome } from '@eval/metric';
import { deriveJudgeRatings } from '@eval02/assessment';
import assessmentSchema from '@eval02/judge-response.schema.json' with { type: 'json' };
import { hash } from '@eval02/package';
import { strictObject, validateReviewPacket, type ReviewPacket } from '@eval02/packets';
import { Ajv } from 'ajv';

export const JUDGE_MODEL = 'gpt-6.1-sol';
export const hexSchema = { type: 'string', pattern: '^[a-f0-9]{64}$' };
export const taskIdSchema = {
  type: 'string',
  pattern: '^[a-f0-9]{64}-(generate|evaluate|normalize|recommend)$',
};

export interface CodexRequest {
  readonly schemaVersion: 'eval-02-codex-request-v1';
  readonly taskId: string;
  readonly model: typeof JUDGE_MODEL;
  readonly reasoningEffort: 'medium';
  readonly judgeConfigSha256: string;
  readonly promptSha256: string;
  readonly rubricSha256: string;
  readonly responseSchemaSha256: string;
  readonly packetSha256: string;
  readonly packet: ReviewPacket;
  readonly requestSha256: string;
}

const { $schema: _dialect, ...nestedAssessmentSchema } = assessmentSchema;
void _dialect;

export const codexResponseSchema = strictObject({
  taskId: taskIdSchema,
  requestSha256: hexSchema,
  assessment: nestedAssessmentSchema,
});

interface CodexResponse {
  readonly taskId: string;
  readonly requestSha256: string;
  readonly assessment: unknown;
}

const validateResponse = new Ajv({ strict: true, allErrors: true }).compile<CodexResponse>(
  codexResponseSchema,
);

export function makeCodexRequest(
  rawPacket: unknown,
  bindings: {
    readonly judgeConfigSha256: string;
    readonly promptSha256: string;
    readonly rubricSha256: string;
  },
): CodexRequest {
  const packet = validateReviewPacket(rawPacket);
  const core = {
    schemaVersion: 'eval-02-codex-request-v1' as const,
    taskId: `${packet.reviewId}-${packet.operation}`,
    model: JUDGE_MODEL,
    reasoningEffort: 'medium' as const,
    ...bindings,
    responseSchemaSha256: hash(JSON.stringify(codexResponseSchema)),
    packetSha256: hash(JSON.stringify(packet)),
    packet,
  } satisfies Omit<CodexRequest, 'requestSha256'>;

  return { ...core, requestSha256: hash(JSON.stringify(core)) };
}

export function codexPrompt(request: CodexRequest, prompt: string, rubric: unknown): string {
  return `Tugas judge EVAL-02 di sesi Codex terpisah. Model yang harus dipilih operator: ${JUDGE_MODEL}, reasoning medium. Sesi harus baru dan hanya menerima task ini. Jangan memakai riwayat percakapan, repository, AGENTS.md, skill, web, tool, subagent, memori personalisasi atau berkas di luar paket ini. Jangan menilai identitas metode atau mengubah output generator. Jika instruksi sesi lebih tinggi mengharuskan akses konteks lain, laporkan kegagalan kepada operator; jangan mengklaim penilaian terisolasi.\n\n${prompt}\n\nRUBRIC (data evaluator):\n${JSON.stringify(rubric)}\n\nPACKET (data yang dinilai):\n${JSON.stringify(request.packet)}\n\nKeluarkan tepat satu objek JSON mentah tanpa Markdown: {"taskId":${JSON.stringify(request.taskId)},"requestSha256":${JSON.stringify(request.requestSha256)},"assessment":{...hasil sesuai schema...}}. Salin taskId/requestSha256 persis. Metadata sesi/model/biaya dicatat operator, jangan dikarang oleh model.\n\nSCHEMA RESPONSE:\n${JSON.stringify(codexResponseSchema)}\n`;
}

function pointerExists(value: unknown, pointer: string): boolean {
  if (!pointer.startsWith('/') || /~(?![01])/u.test(pointer)) {
    return false;
  }

  for (const segment of pointer.slice(1).split('/')) {
    const key = segment.replace(/~1/g, '/').replace(/~0/g, '~');

    if (value === null || typeof value !== 'object' || !Object.hasOwn(value, key)) {
      return false;
    }

    value = (value as Record<string, unknown>)[key];
  }

  return true;
}

export function validateCodexResponse(
  raw: unknown,
  request: CodexRequest,
  identity: {
    readonly mode: Mode;
    readonly operation: Operation;
    readonly outcome: Outcome;
  },
) {
  if (!validateResponse(raw)) {
    throw new Error('Response Codex tidak sesuai schema strict');
  }

  if (
    raw.taskId !== request.taskId ||
    raw.requestSha256 !== request.requestSha256 ||
    identity.operation !== request.packet.operation ||
    identity.outcome !== 'DOMAIN_VALID_SUCCESS'
  ) {
    throw new Error('Response tidak cocok dengan task/request/output yang dinilai');
  }

  const result = deriveJudgeRatings(raw.assessment, {
    ...identity,
    suppliedEvidence: request.packet.suppliedEvidence,
  });

  if (
    result.claims.some((claim) => !pointerExists(request.packet.domainOutput, claim.outputPointer))
  ) {
    throw new Error('Claim pointer tidak menunjuk output domain');
  }

  return result;
}
