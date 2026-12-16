import assert from 'node:assert/strict';
import { writeFrozenPackage, verifyFrozenPackage } from './finalize.ts';

const [command, directory, ...extra] = process.argv.slice(2);

assert.ok(directory && extra.length === 0, 'Use freeze|verify <new/existing directory>');

if (command === 'freeze') {
  await writeFrozenPackage(directory);
  console.log(
    'Research freeze written; no provider calls. Actual dispatch still requires live config/index and financial reservation admission.',
  );
} else if (command === 'verify') {
  const result = await verifyFrozenPackage(directory);
  console.log(
    JSON.stringify(
      {
        integrity: 'PASS',
        experimentFrozen: result.manifest.experimentFrozen,
        paidDispatchReady: result.manifest.paidDispatchReady,
        gates: result.gates,
      },
      null,
      2,
    ),
  );
} else throw new Error('Unknown finalization command');
