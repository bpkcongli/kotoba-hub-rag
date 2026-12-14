import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { generationInput } from '../../../../src/modules/rag/application/generation/input.ts';
import { createContractValidators } from '../../../../src/modules/rag/application/validation.ts';
import { retrievalPlan } from '../../../../src/modules/rag/application/pipelines/retrieval-plan.ts';

const root = process.cwd();
const fixtures = JSON.parse(readFileSync(`${root}/contracts/v1/fixtures.json`, 'utf8'));
const validators = createContractValidators();
let fixtureCases = 0;

for (const item of fixtures.cases) {
  const request = structuredClone(item.request);
  const serialized = [];
  const plans = [];

  for (const mode of ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE']) {
    request.mode = mode;

    assert.equal(validators.requests[item.operation](request), true);

    serialized.push(generationInput(request, []));
    plans.push(retrievalPlan(item.operation, request));

    assert.equal(
      validators.requests[item.operation]({ ...request, expected_route: 'DEEP' }),
      false,
    );
  }

  assert.equal(new Set(serialized).size, 1);
  assert.deepEqual(plans[1], plans[2]);

  const input = JSON.parse(serialized[0]);

  assert.equal(Object.hasOwn(input, 'mode'), false);
  assert.equal(Object.hasOwn(input, 'experiment'), false);
  assert.equal(Object.hasOwn(input, 'metadata'), false);

  if (item.operation === 'evaluate') {
    assert.deepEqual(plans[1].targetSkillCodes, [request.payload.question.skillCode]);
  }

  fixtureCases++;
}

process.stdout.write(
  `${JSON.stringify(
    {
      fixtureCases,
      modesPerCase: 3,
      generatorSerializationParity: true,
      initialPlanParity: true,
      researchLabelRejected: true,
      metadataOmitted: true,
      evaluateScopeLimitedToQuestionSkill: true,
      evidence: 'EMPTY_SAME_ACROSS_MODES',
      rubric: 'UNDEFINED_PURE_LEGACY_PLAN_ONLY',
      providerCalls: 0,
      limitations: [
        'Pure fixture serializer/planner/validator probe; not a production rubric retrieval test.',
        'No Qdrant, transport, generator, provider or semantic quality evidence.',
      ],
    },
    null,
    2,
  )}\n`,
);
