import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import {
  createObservedPolicy,
  financialTemplate,
  materializeFinancialEvidence,
} from './finance.ts';
import { mainOptions } from './preparation.ts';
import { digest } from './provenance.ts';
import { createMainRuntimePlan, runMainRuntime, type MainRuntimeTransport } from './runtime.ts';

void test('observed admission fixture retains null HF accounting with one shared reserve; changed proof blocks resume', async () => {
  const approved: unknown = JSON.parse(
    await readFile('research/experiments/exp-02-v1/main-config-approved-20261216.json', 'utf8'),
  );

  assert.ok(approved && typeof approved === 'object' && 'runtimeConfiguration' in approved);

  const config = approved.runtimeConfiguration;
  const plan = await createMainRuntimePlan(mainOptions, config);
  const directory = await mkdtemp(join(tmpdir(), 'exp03-synthetic-observed-admission-'));

  try {
    const proofPath = join(directory, 'synthetic-proof.txt');
    const proof = 'SYNTHETIC_TEST_ONLY_NOT_A_REAL_COST_CERTIFICATION';

    await writeFile(proofPath, proof);

    const template = financialTemplate(plan);
    const input = {
      ...template,
      status: 'OPERATOR_ATTESTED_CONSERVATIVE_UPPER_BOUNDS',
      approvedBy: 'SYNTHETIC_TEST_ONLY',
      approvedAt: mainOptions.createdAt,
      cohort: {
        charges: { openai: 0, hf: 5_000_000, judge: 0, other: 0 },
        evidence: Object.fromEntries(
          ['openai', 'hf', 'judge', 'other'].map((name) => [
            name,
            {
              path: proofPath,
              sha256: digest(proof),
              basis: 'Synthetic shared-account reserve fixture only',
            },
          ]),
        ),
      },
      groups: Object.fromEntries(
        Object.keys(template.groups).map((key) => [
          key,
          {
            charges: { openai: 500, hf: 0, judge: 200, other: 0 },
            evidence: Object.fromEntries(
              ['openai', 'hf', 'judge', 'other'].map((name) => [
                name,
                {
                  path: proofPath,
                  sha256: digest(proof),
                  basis: 'Synthetic branch fixture, not actual spending evidence',
                },
              ]),
            ),
          },
        ]),
      ),
    };

    await writeFile(
      join(directory, 'financial-caps.json'),
      JSON.stringify(await materializeFinancialEvidence(input, plan)),
    );

    const policy = await createObservedPolicy(directory, plan);
    let calls = 0;
    const fake: MainRuntimeTransport = {
      effectiveConfigSha256: plan.effectiveConfigSha256,
      dispatch: () => {
        calls++;

        return Promise.resolve({
          outcome: 'DOMAIN_VALID_SUCCESS',
          charges: { openai: 68, hf: null, judge: 0, other: null },
          body: { provenance: 'SYNTHETIC_TEST_ONLY' },
        });
      },
    };
    const first = await runMainRuntime(join(directory, 'consumer'), plan, policy, config, fake, {
      batch: 1,
    });

    assert.equal(first.dispatched, 100);
    assert.equal(first.holdReason, null);
    assert.equal(first.cohortReservedMicroUsd, 5_000_000);
    assert.equal(first.reservedMicroUsd, 5_070_000);

    await writeFile(proofPath, 'CHANGED_SYNTHETIC_PROOF');

    await assert.rejects(
      runMainRuntime(join(directory, 'consumer'), plan, policy, config, fake, { batch: 2 }),
      /proof hash mismatch/u,
    );
    assert.equal(calls, 100);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
