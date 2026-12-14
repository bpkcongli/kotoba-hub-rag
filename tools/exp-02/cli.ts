import assert from 'node:assert/strict';
import { assertFrozen, verifyCandidate, writeCandidate } from './prepare.ts';

const [command, directory, ...extra] = process.argv.slice(2);

assert.ok(
  directory && extra.length === 0,
  'Gunakan prepare|verify|freeze-check <direktori kandidat>',
);

if (command === 'prepare') {
  await writeCandidate(directory);
  console.log('Kandidat offline ditulis; belum freeze, nol dispatch.');
} else if (command === 'verify' || command === 'freeze-check') {
  const candidate = await verifyCandidate(directory);
  console.log(
    JSON.stringify({ integrity: 'PASS', gates: candidate.gates, frozen: false }, null, 2),
  );

  if (command === 'freeze-check') {
    assertFrozen();
  }
} else {
  throw new Error('Command tidak dikenal');
}
