import assert from 'node:assert/strict';
import { test } from 'node:test';
import { onboardingScenarios } from '@tests/__fixtures__/onboarding-fixture';
import { generationInput } from '@/modules/rag/application/generation/input';
import { validPayload, validateOutput } from '@/modules/rag/application/generation/schema';

await test('UC-03: strict schema, candidate claims dan relasi katalog rekomendasi', async (t) => {
  for (const scenario of onboardingScenarios()) {
    await t.test(scenario.name, () => {
      const before = structuredClone(scenario);

      const result = validateOutput(scenario.operation, scenario.request, scenario.output);

      assert.equal(result, scenario.expected);
      assert.deepEqual(scenario, before);
    });
  }
});

await test('UC-03: note di-trim, whitespace ditolak dan metadata tidak masuk input model', () => {
  const scenario = onboardingScenarios().find((item) => item.operation === 'normalize');

  assert.ok(scenario && 'note' in scenario.request.payload);

  scenario.request.payload.note = '  I know basic greetings.  ';
  const before = structuredClone(scenario.request);

  const input: unknown = JSON.parse(generationInput(scenario.request, []));

  assert.ok(typeof input === 'object' && input !== null);
  assert.ok('note' in input);
  assert.equal(input.note, 'I know basic greetings.');
  assert.equal('metadata' in input, false);
  assert.equal('experiment' in input, false);
  assert.deepEqual(scenario.request, before);

  scenario.request.payload.note = ' \n\t ';

  assert.equal(validPayload('normalize', scenario.request), false);
});
