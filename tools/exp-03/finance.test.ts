import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { financialTemplate, materializeFinancialEvidence } from './finance.ts';
import { digest } from './provenance.ts';
import { createMainRuntimePlan } from './runtime.ts';

void test('draft/unknown financial bounds cannot admit paid work; evidence is tied to every mode/operation', async () => {
  const plan = await createMainRuntimePlan(
    {
      runId: 'synthetic-finance',
      seed: 'synthetic-finance',
      createdAt: '2026-12-16T00:00:00.000Z',
      timeoutMs: 120000,
    },
    { synthetic: true },
  );
  const template = financialTemplate(plan);

  await assert.rejects(materializeFinancialEvidence(template, plan));

  const directory = await mkdtemp(join(tmpdir(), 'exp03-finance-'));

  try {
    const path = join(directory, 'synthetic-proof.txt');
    const proof = 'SYNTHETIC_TEST_ONLY_NOT_ACTUAL_FINANCIAL_EVIDENCE';

    await writeFile(path, proof);

    const input = {
      ...template,
      status: 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS',
      approvedBy: 'SYNTHETIC_TEST_ONLY',
      approvedAt: plan.options.createdAt,
      groups: Object.fromEntries(
        Object.keys(template.groups).map((key) => [
          key,
          {
            charges: { openai: 500, hf: 100, judge: 200, other: 0 },
            evidence: Object.fromEntries(
              ['openai', 'hf', 'judge', 'other'].map((name) => [
                name,
                { path, sha256: digest(proof), basis: 'Synthetic test fixture only' },
              ]),
            ),
          },
        ]),
      ),
    };
    const result = await materializeFinancialEvidence(input, plan);

    assert.equal(Object.keys(result.reservations).length, 2400);
    assert.ok(Object.values(result.reservations).every((row) => row.hf === 100));

    const cohort = {
      charges: { openai: 0, hf: 5_000_000, judge: 0, other: 0 },
      evidence: Object.values(input.groups)[0]?.evidence,
    };

    await assert.rejects(materializeFinancialEvidence({ ...input, cohort }, plan), /double-count/u);

    const shared = await materializeFinancialEvidence(
      {
        ...input,
        cohort,
        groups: Object.fromEntries(
          Object.entries(input.groups).map(([key, group]) => [
            key,
            { ...group, charges: { ...group.charges, hf: 0 } },
          ]),
        ),
      },
      plan,
    );

    assert.equal(shared.cohortReservations?.hf, 5_000_000);
    assert.ok(Object.values(shared.reservations).every((row) => row.hf === 0));

    await assert.rejects(
      materializeFinancialEvidence({ ...input, units: 'USD_PER_OPERATION' }, plan),
      /micro-USD/u,
    );

    await writeFile(path, `${proof}-tampered`);

    await assert.rejects(materializeFinancialEvidence(input, plan), /proof hash mismatch/u);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
