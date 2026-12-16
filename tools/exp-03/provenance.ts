import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { promisify } from 'node:util';
import { buildFrozenPackage, finalPaths } from '../exp-02/finalize.ts';

const git = promisify(execFile);
export const digest = (value: string | Buffer): string =>
  createHash('sha256').update(value).digest('hex');
export const jsonHash = (value: unknown): string => digest(JSON.stringify(value));

// Registered from the EXP-02 closure receipts, not regenerated from the current checkout.
const registered = {
  manifest: '7bc030a1b0542469200457f79ebba1a67518bf0157d6badea39ebaa977772066',
  schedule: 'a0e40879a8573a180a5d6df1c6b6b55a861c29941e292d3f04caa1eafb7df3f4',
  populations: '29a4ff2cc362e4b4d5deafb7e2605acc0451ab513d8d02dc9a730a22db0b697b',
  scoreSourcePolicy: '9f8dd4d803aa41e7d0a4c26a0005b907e4475a286677b95d7892a8551385fd70',
  gates: 'bd68349abde84e1e271168ee1b7cfc02357d611d317f5d9d561d522282dd4c93',
} as const;

export function compareRegenerated(
  frozen: Awaited<ReturnType<typeof buildFrozenPackage>>,
  regenerated: Awaited<ReturnType<typeof buildFrozenPackage>>,
): void {
  assert.deepEqual(
    {
      ...regenerated,
      manifest: { ...regenerated.manifest, serviceCommit: frozen.manifest.serviceCommit },
    },
    frozen,
    'Frozen content/config/schedule drift; only serviceCommit provenance may differ',
  );
}

export async function verifyReconciledFreeze(directory: string = finalPaths.frozen) {
  const regenerated = await buildFrozenPackage();
  const frozen = structuredClone(regenerated);

  for (const name of Object.keys(registered) as (keyof typeof registered)[]) {
    const bytes = await readFile(resolve(directory, `${name}.json`));

    assert.equal(digest(bytes), registered[name], `Registered frozen artifact changed: ${name}`);

    Object.assign(frozen, { [name]: JSON.parse(bytes.toString('utf8')) as unknown });
  }

  compareRegenerated(frozen, regenerated);

  const originalCommit = frozen.manifest.serviceCommit;
  const checkoutCommit = (await git('git', ['rev-parse', 'HEAD'])).stdout.trim();

  assert.match(originalCommit, /^[a-f0-9]{40}$/u);

  await git('git', ['merge-base', '--is-ancestor', originalCommit, checkoutCommit]);

  return {
    frozen,
    evidence: {
      schemaVersion: 'exp-03-frozen-provenance-reconciliation-v1',
      status: 'PASS',
      originalCommit,
      checkoutCommit,
      originalIsAncestor: true,
      authoritativeContentBindingsVerified: Object.keys(frozen.manifest.bindings).length,
      frozenArtifactsSha256: registered,
      normalization: 'SERVICE_COMMIT_PROVENANCE_ONLY_ALL_OTHER_FIELDS_EQUAL',
      providerCalls: 0,
    },
  };
}
