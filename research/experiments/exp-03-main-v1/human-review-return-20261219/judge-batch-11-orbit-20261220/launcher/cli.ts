import assert from 'node:assert/strict';
import { exportMain, verifyHumanFreeze } from './export.ts';
import { analyzeMain } from './analysis.ts';
import { prepareBatches } from './batches.ts';

const [action, source, target, output, ...extra] = process.argv.slice(2);
assert.ok(
  source && extra.length === 0,
  'Gunakan verify-freeze frozen-dir | export frozen-dir target | batches scoring-dir target | audit frozen-dir scoring-dir output',
);

if (action === 'verify-freeze' && !target && !output) {
  const { freeze } = await verifyHumanFreeze(source);
  console.log(
    JSON.stringify({ ...freeze, files: Object.keys(freeze.files as object).length }, null, 2),
  );
} else if (action === 'export' && target && !output) {
  console.log(JSON.stringify(await exportMain(source, target), null, 2));
} else if (action === 'audit' && target && output) {
  console.log(JSON.stringify(await analyzeMain(source, target, output), null, 2));
} else if (action === 'batches' && target && !output) {
  console.log(JSON.stringify(await prepareBatches(source, target), null, 2));
} else {
  throw new Error(
    'Action/argumen tidak sesuai; gunakan verify-freeze, export, batches, atau audit',
  );
}
