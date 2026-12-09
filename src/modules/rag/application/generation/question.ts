import type { GeneratedPracticeSession } from '@/contracts/v1.generated';
import type { GenerationValidationReason } from '@/modules/observability/application/public';

function firstFailure(
  checks: readonly (readonly [boolean, GenerationValidationReason])[],
): GenerationValidationReason | null {
  return checks.find(([valid]) => !valid)?.[1] ?? null;
}

// CON-01 domain refinements mirrored from AiServiceImpl; keep compatibility tests against app.
export function validQuestion(
  question: GeneratedPracticeSession['questions'][number],
  locale: 'en' | 'id',
): boolean {
  return questionFailure(question, locale) === null;
}

export function questionFailure(
  question: GeneratedPracticeSession['questions'][number],
  locale: 'en' | 'id',
): GenerationValidationReason | null {
  const japanese = (text: string) =>
    /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}]/u.test(text) && !/[<>]/u.test(text);

  const latinSentence = (text: string) =>
    /[a-z]/iu.test(text) &&
    !/[\r\n]|[.!?]\s+\S/u.test(text) &&
    !/[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}<>]/u.test(text);

  if (question.questionType === 'SHORT_FREE_RESPONSE' || question.questionType === 'SLOT_FILL') {
    if ((question.promptPayload.sentenceTemplate.match(/___/g) ?? []).length !== 1) {
      return 'BLANK_COUNT_INVALID';
    }

    if (!japanese(question.promptPayload.sentenceTemplate)) {
      return 'JAPANESE_SENTENCE_REQUIRED';
    }

    if (question.questionType === 'SHORT_FREE_RESPONSE') {
      return question.expectedAnswer.acceptedTextAnswers.every(
        (text) =>
          /^[\u3040-\u30ffー\s・]+$/u.test(text) && /[\u3041-\u3096\u30a1-\u30fa]/u.test(text),
      )
        ? null
        : 'KANA_ANSWER_REQUIRED';
    }

    const options = question.promptPayload.options;

    return firstFailure([
      [new Set(options.map((option) => option.id)).size === 4, 'OPTION_IDS_INVALID'],
      [
        new Set(options.map((option) => option.label.normalize('NFKC').trim())).size === 4,
        'OPTION_LABELS_NOT_UNIQUE',
      ],
      [options.every((option) => japanese(option.label)), 'OPTION_LABEL_NOT_JAPANESE'],
      [
        options.some((option) => option.id === question.expectedAnswer.correctOptionId),
        'CORRECT_OPTION_UNKNOWN',
      ],
    ]);
  }

  if (question.questionType === 'ARRANGE_TOKEN') {
    const prompt = question.promptPayload;
    const toJa = prompt.direction === 'EN_TO_JA' || prompt.direction === 'ID_TO_JA';
    const sourceLanguage = locale === 'id' ? 'ID' : 'EN';
    const ids = prompt.arrangeTokens.map((token) => token.id);

    return firstFailure([
      [
        prompt.direction === (toJa ? `${sourceLanguage}_TO_JA` : `JA_TO_${sourceLanguage}`),
        'TRANSLATION_DIRECTION_MISMATCH',
      ],
      [prompt.promptLanguage === (toJa ? sourceLanguage : 'JA'), 'PROMPT_LANGUAGE_MISMATCH'],
      [prompt.answerLanguage === (toJa ? 'JA' : sourceLanguage), 'ANSWER_LANGUAGE_MISMATCH'],
      [
        toJa ? latinSentence(prompt.sourceSentence) : japanese(prompt.sourceSentence),
        'SOURCE_LANGUAGE_INVALID',
      ],
      [
        prompt.arrangeTokens.every((token) =>
          toJa
            ? japanese(token.label) || /^[。、！？!?]$/u.test(token.label)
            : latinSentence(token.label) || /^[0-9.,!?;:'"()—–“”‘’-]+$/u.test(token.label),
        ),
        'TOKEN_LABEL_LANGUAGE_INVALID',
      ],
      [new Set(ids).size === ids.length, 'TOKEN_IDS_NOT_UNIQUE'],
      [
        question.expectedAnswer.acceptedTokenOrders.every(
          (order) =>
            order.length === ids.length &&
            new Set(order).size === ids.length &&
            order.every((id) => ids.includes(id)),
        ),
        'TOKEN_ORDER_INVALID',
      ],
    ]);
  }

  return firstFailure([
    [
      question.promptPayload.promptLanguage === (locale === 'id' ? 'ID' : 'EN'),
      'PROMPT_LANGUAGE_MISMATCH',
    ],
    [latinSentence(question.promptPayload.sourceSentence), 'SOURCE_LANGUAGE_INVALID'],
    [japanese(question.expectedAnswer.referenceAnswer), 'REFERENCE_NOT_JAPANESE'],
  ]);
}
