import assert from 'node:assert/strict';
import { prepare } from './prepare.ts';
import { progress, verifyBundle } from './validate.ts';

const [action, directory, ...extra] = process.argv.slice(2);

assert.ok(
  directory && extra.length === 0,
  'Gunakan prepare|verify|progress|validate new-or-existing-directory',
);

if (action === 'prepare') {
  console.log(JSON.stringify(await prepare(directory), null, 2));
} else if (action === 'verify') {
  const result = await verifyBundle(directory, true);
  console.log(
    JSON.stringify(
      {
        verifiedFiles: Object.keys(result.bindings).length,
        parentUnits: result.reviews.length,
        providerCalls: 0,
      },
      null,
      2,
    ),
  );
} else if (action === 'progress' || action === 'validate') {
  console.log(JSON.stringify(await progress(directory, action === 'validate'), null, 2));
} else {
  throw new Error(
    'Gunakan prepare|verify|progress|validate directory; tidak ada eksekusi inference atau freeze rating otomatis',
  );
}
