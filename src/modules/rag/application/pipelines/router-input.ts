import type { Requests } from '@/contracts/types';
import { GenerationError } from '@/shared/errors/generation-error';
import type { Operation } from '@/shared/operations';

export interface RouterInputSignals {
  readonly operation: Operation;

  readonly multiSkillSynthesis: boolean;

  readonly conflictingLearnerSignals: boolean;

  readonly ambiguousNote: boolean;

  readonly compositionalAnswer: boolean;
}

const surface = (text: string): string =>
  text
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replace(/[\s\p{P}]/gu, '');

const clauses = (text: string): number =>
  text
    .normalize('NFKC')
    .replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|St|Jr|Sr)\./giu, '')
    .replace(/\b(?:e\.g|i\.e)\./giu, '')
    .split(/[。！？!?;；\n]+|\.(?:\s|$)/u)
    .filter((part) => surface(part).length > 0).length;

function hasUncertainty(note: string): boolean {
  // Negated cues are common in otherwise straightforward placement notes.
  const text = note
    .normalize('NFKC')
    .toLocaleLowerCase('en')
    .replace(
      /\b(?:not|never)\s+(?:(?:at\s+all|really|ever)\s+)?(?:confused|uncertain|unsure)\b/gu,
      '',
    )
    .replace(/\b(?:tidak|tak)\s+(?:pernah\s+)?(?:bingung|ragu(?:-ragu)?)\b/gu, '')
    .replace(/(?:混乱していない|曖昧ではない|あいまいではない)/gu, '');

  return /\b(?:unsure|uncertain|confused|not\s+sure|bingung|ragu|belum\s+yakin|tidak\s+yakin|sulit\s+membedakan|tertukar)\b|(?:分からない|わからない|自信がない|混乱|区別できない|曖昧|あいまい)/u.test(
    text,
  );
}

// Caller supplies an admitted domain request. Only these primitive signals cross into routing/trace.
// No metadata, experiment labels, raw note/answer, difficulty or learner identifier is returned.
export function extractRouterInputSignals(
  operation: Operation,
  request: Requests[Operation],
  targetSkillCodes: readonly string[],
): RouterInputSignals {
  const payload = request.payload;

  if (
    (operation === 'generate' && !('questionCount' in payload)) ||
    (operation === 'evaluate' && !('question' in payload)) ||
    (operation === 'normalize' && !('note' in payload)) ||
    (operation === 'recommend' &&
      ('questionCount' in payload || 'question' in payload || 'note' in payload))
  ) {
    throw new GenerationError('INVALID_INPUT');
  }

  const context = payload.context;
  const targets = new Set(targetSkillCodes);
  const catalog = context.catalog.filter((skill) => targets.has(skill.skillCode));

  if (
    targets.size === 0 ||
    targets.size !== targetSkillCodes.length ||
    catalog.length !== targets.size
  ) {
    throw new GenerationError('INVALID_INPUT');
  }

  const weak = new Set(context.weakSkillCodes.filter((skill) => targets.has(skill)));
  const mastered = new Set(context.masteredSkillCodes.filter((skill) => targets.has(skill)));
  const recent = new Set(context.recentMistakes.map((mistake) => mistake.skillCode));
  const weakLessons = new Set(
    catalog.filter((skill) => weak.has(skill.skillCode)).map((skill) => skill.lessonSlug),
  );
  // Evaluate retrieves only question.skillCode. Its reasoning signal, like normalize,
  // describes the admitted input catalogue without widening the retrieval scope.
  const inputSkills = new Map(context.catalog.map((skill) => [skill.skillCode, skill]));
  const inputLessons = new Set([...inputSkills.values()].map((skill) => skill.lessonSlug));
  const multiSkillSynthesis =
    operation === 'evaluate' || operation === 'normalize'
      ? inputSkills.size >= 2 && inputLessons.size >= 2
      : (operation === 'recommend' || ('questionCount' in payload && payload.questionCount >= 2)) &&
        weak.size >= 2 &&
        weakLessons.size >= 2;
  const conflictingLearnerSignals = [...mastered].some(
    (skill) => weak.has(skill) || recent.has(skill),
  );
  const ambiguousNote =
    operation === 'normalize' && 'note' in payload && hasUncertainty(payload.note);

  // A surface mismatch alone is not reasoning demand or a grading decision. Multiple clauses
  // plus mismatch flag a candidate need for composition; this does not judge semantic equivalence.
  const compositionalAnswer =
    operation === 'evaluate' &&
    'question' in payload &&
    ![payload.userAnswer.normalizedKana, payload.userAnswer.normalizedKanji].some(
      (answer) => answer !== null && surface(answer) === surface(payload.question.referenceAnswer),
    ) &&
    Math.max(
      clauses(payload.question.sourceSentence),
      clauses(payload.question.referenceAnswer),
      clauses(payload.userAnswer.normalizedKanji ?? payload.userAnswer.normalizedKana),
    ) >= 2;

  return Object.freeze({
    operation,
    multiSkillSynthesis,
    conflictingLearnerSignals,
    ambiguousNote,
    compositionalAnswer,
  });
}
