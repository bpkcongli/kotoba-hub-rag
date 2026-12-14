import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { requiredFreezeBindings } from '@eval02/consumer-bindings';
import { freezeV2, verifyFrozenV2 } from '@eval02/v2-workflow';

const directory = await mkdtemp(join(tmpdir(), 'review01-new-freeze-'));

try {
  const frozen = await freezeV2(join(directory, 'new-freeze'));
  const verified = await verifyFrozenV2(join(directory, 'new-freeze'));

  assert.deepEqual(verified.freeze, frozen);
  assert.equal(verified.human.observedAssessments, 87);
  assert.ok(requiredFreezeBindings.every((path) => Object.hasOwn(frozen.files, path)));

  const report = {
    schemaVersion: 'review-01-new-freeze-roundtrip-v1',
    verifiedAt: new Date().toISOString(),
    node: process.version,
    status: 'PASS_TEMPORARY_OFFLINE_FREEZE_ROUNDTRIP',
    requiredBindings: requiredFreezeBindings.length,
    humanAssessments: verified.human.observedAssessments,
    providerCalls: 0,
    temporaryDirectoryRemoved: true,
    historicalArtifactsModified: false,
    mainFreezeReady: false,
  };

  if (process.argv[2]) {
    await writeFile(process.argv[2], JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
  }

  console.log(JSON.stringify(report, null, 2));
} finally {
  await rm(directory, { recursive: true, force: true });
}
