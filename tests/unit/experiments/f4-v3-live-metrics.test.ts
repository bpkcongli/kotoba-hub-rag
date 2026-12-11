import assert from 'node:assert/strict';
import { test } from 'node:test';
import { evaluateRouting, type RouteObservation } from '@eval/routing';
import { escalationStratum, evidenceEscalation } from '@exp/f4-v3-live-metrics';

await test('v3 evidence escalation denominator excludes input-only and retains mixed failures', () => {
  const make = (
    id: string,
    reasons: Parameters<typeof escalationStratum>[1],
    domainValid: boolean,
  ): RouteObservation => ({
    unitId: id,
    expected: 'DEEP',
    initial: 'DEEP',
    finalPath: 'DEEP',
    escalatedForInsufficientEvidence: evidenceEscalation(escalationStratum('DEEP', reasons)),
    finalEvidenceAdequate: true,
    domainValid,
  });
  const rows = [
    make('input', ['INPUT_MULTI_SKILL_SYNTHESIS'], true),
    make('evidence', ['LOW_TARGET_SELECTED_SUPPORT'], true),
    make('mixed-failure', ['LOW_TARGET_SELECTED_SUPPORT', 'INPUT_AMBIGUOUS_NOTE'], false),
  ];

  const result = evaluateRouting('ADAPTIVE', rows);

  assert.equal(result.escalationSuccess.numerator, 1);
  assert.equal(result.escalationSuccess.denominator, 2);
  assert.equal(result.escalationSuccess.value, 0.5);
});

await test('v3 input-only success cannot manufacture an evidence escalation score', () => {
  const stratum = escalationStratum('DEEP', ['INPUT_COMPOSITIONAL_ANSWER']);

  assert.equal(stratum, 'INPUT_ONLY');
  assert.equal(evidenceEscalation(stratum), false);
  assert.equal(evidenceEscalation(escalationStratum(null, [])), null);
  assert.equal(escalationStratum('FAST', ['INITIAL_EVIDENCE_SUFFICIENT']), 'FAST');
  assert.throws(() => escalationStratum('DEEP', []));
});
