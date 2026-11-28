import assert from 'node:assert/strict';
import { outputFor, requestFor } from '@tests/__fixtures__/generation-fixture';
import type { Requests } from '@/contracts/types';

export interface OnboardingScenario {
  readonly name: string;
  readonly operation: 'normalize' | 'recommend';
  readonly request: Requests['normalize'] | Requests['recommend'];
  readonly output: unknown;
  readonly expected: null | 'SCHEMA_PARSE_FAILED' | 'POST_VALIDATION_FAILED';
}

export function onboardingScenarios(): OnboardingScenario[] {
  const scenarios: OnboardingScenario[] = [];

  for (let index = 0; index < 4; index++) {
    const normalize = requestFor('normalize', index);
    const recommend = requestFor('recommend', index);
    const claims = outputFor('normalize', index);
    const recommendation = outputFor('recommend', index);
    const suffix = `${normalize.payload.context.targetLevel}/${normalize.payload.language.feedbackLocale}`;
    const add = (
      name: string,
      operation: OnboardingScenario['operation'],
      output: unknown,
      expected: OnboardingScenario['expected'] = null,
      request = operation === 'normalize' ? normalize : recommend,
    ) => scenarios.push({ name: `${name}/${suffix}`, operation, request, output, expected });

    add('claims', 'normalize', claims);
    add('no-inferred-skills', 'normalize', { suggestedKnownSkillClaims: [] });

    for (const confidence of [0, 1]) {
      add(`confidence-${confidence}`, 'normalize', {
        suggestedKnownSkillClaims: [{ skillCode: 'synthetic_copula', confidence }],
      });
    }

    for (const confidence of [-0.01, 1.01, '0.9', null]) {
      add(
        `invalid-confidence-${String(confidence)}`,
        'normalize',
        { suggestedKnownSkillClaims: [{ skillCode: 'synthetic_copula', confidence }] },
        'SCHEMA_PARSE_FAILED',
      );
    }

    add(
      'foreign-claim',
      'normalize',
      {
        suggestedKnownSkillClaims: [{ skillCode: 'foreign', confidence: 0.9 }],
      },
      'POST_VALIDATION_FAILED',
    );
    add(
      'duplicate-claim',
      'normalize',
      {
        suggestedKnownSkillClaims: [
          { skillCode: 'synthetic_copula', confidence: 0.5 },
          { skillCode: 'synthetic_copula', confidence: 0.9 },
        ],
      },
      'POST_VALIDATION_FAILED',
    );
    add(
      'claims-cannot-confirm-mastery',
      'normalize',
      {
        suggestedKnownSkillClaims: [
          { skillCode: 'synthetic_copula', confidence: 1, confirmed: true },
        ],
      },
      'SCHEMA_PARSE_FAILED',
    );
    add(
      'claims-cannot-write-profile',
      'normalize',
      {
        ...claims,
        masteredSkillCodes: ['synthetic_copula'],
      },
      'SCHEMA_PARSE_FAILED',
    );

    add('recommendation', 'recommend', recommendation);

    for (const field of [
      'recommendedTrackSlug',
      'recommendedUnitSlug',
      'nextLessonSlug',
    ] as const) {
      add(
        `foreign-${field}`,
        'recommend',
        { ...recommendation, [field]: 'foreign' },
        'POST_VALIDATION_FAILED',
      );
    }

    add(
      'foreign-target',
      'recommend',
      { ...recommendation, targetSkillCodes: ['foreign'] },
      'POST_VALIDATION_FAILED',
    );
    add(
      'duplicate-target',
      'recommend',
      { ...recommendation, targetSkillCodes: ['synthetic_copula', 'synthetic_copula'] },
      'POST_VALIDATION_FAILED',
    );
    add(
      'empty-target',
      'recommend',
      { ...recommendation, targetSkillCodes: [] },
      'SCHEMA_PARSE_FAILED',
    );
    add(
      'duplicate-types',
      'recommend',
      { ...recommendation, allowedQuestionTypes: ['FREE_RESPONSE', 'FREE_RESPONSE'] },
      'POST_VALIDATION_FAILED',
    );
    add(
      'empty-types',
      'recommend',
      { ...recommendation, allowedQuestionTypes: [] },
      'SCHEMA_PARSE_FAILED',
    );
    add(
      'invalid-difficulty',
      'recommend',
      { ...recommendation, difficultyBand: 'HARD' },
      'SCHEMA_PARSE_FAILED',
    );
    add(
      'recommendation-cannot-write-profile',
      'recommend',
      { ...recommendation, confirmed: true },
      'SCHEMA_PARSE_FAILED',
    );

    const limited = structuredClone(recommend);
    limited.payload.context.allowedQuestionTypes = [];
    add(
      'empty-type-allowlist-default',
      'recommend',
      { ...recommendation, allowedQuestionTypes: ['SHORT_FREE_RESPONSE'] },
      null,
      limited,
    );
    add(
      'empty-type-allowlist-rejects-free',
      'recommend',
      { ...recommendation, allowedQuestionTypes: ['FREE_RESPONSE'] },
      'POST_VALIDATION_FAILED',
      limited,
    );

    const catalog = structuredClone(recommend);
    const first = catalog.payload.context.catalog[0];

    assert.ok(first);

    catalog.payload.context.catalog.push({
      ...first,
      skillCode: 'other_skill',
      title: 'Other catalog skill',
      lessonSlug: 'other-lesson',
      unitSlug: 'other-unit',
      trackSlug: 'other-track',
    });
    add(
      'valid-other-path',
      'recommend',
      {
        ...recommendation,
        nextLessonSlug: 'other-lesson',
        recommendedUnitSlug: 'other-unit',
        recommendedTrackSlug: 'other-track',
        targetSkillCodes: ['other_skill'],
      },
      null,
      catalog,
    );
    add(
      'known-but-mixed-path',
      'recommend',
      { ...recommendation, recommendedUnitSlug: 'other-unit' },
      'POST_VALIDATION_FAILED',
      catalog,
    );
    add(
      'known-skill-wrong-lesson',
      'recommend',
      { ...recommendation, targetSkillCodes: ['other_skill'] },
      'POST_VALIDATION_FAILED',
      catalog,
    );
  }

  return scenarios;
}
