import assert from 'node:assert/strict';
import { mkdtemp, readFile, rename, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import type { TestContext } from 'node:test';
import { append, readJournal } from './journal.ts';
import type { Entry, Record } from './journal.ts';

const manifestSha256 = 'a'.repeat(64);
const task = { position: 229, retryIndex: 1, requestId: 'retry-229' } as const;
const begin: Entry = {
  kind: 'BEGIN',
  task,
  reservationMicroUsd: 81_617,
  startedAt: '2026-12-18T00:00:00.000Z',
  requestSha256: 'b'.repeat(64),
};
const terminal: Entry = {
  kind: 'TERMINAL',
  task,
  result: {
    outcome: 'TIMEOUT',
    charges: { openai: null, hf: null, judge: 0, other: 0 },
    body: null,
  },
};

async function fixture(context: TestContext): Promise<string> {
  const directory = await mkdtemp(join(tmpdir(), 'exp-03-resume-journal-'));
  context.after(() => rm(directory, { recursive: true, force: true }));

  return directory;
}

await test('durable BEGIN and TERMINAL round-trip as an ordered chain retaining failed outcome', async (context) => {
  const directory = await fixture(context);
  const records: Record[] = [];

  await append(directory, records, manifestSha256, begin);
  await append(directory, records, manifestSha256, terminal);
  const recovered = await readJournal(directory, manifestSha256);

  assert.deepEqual(recovered, records);
  assert.deepEqual(
    recovered.map((record) => record.entry),
    [begin, terminal],
  );
  assert.equal(recovered[0]?.previous, manifestSha256);
  assert.equal(recovered[1]?.previous, recovered[0]?.sha256);
  assert.equal(recovered[1]?.entry.kind, 'TERMINAL');
});

await test('duplicate append cannot overwrite an existing BEGIN or mutate stale caller state', async (context) => {
  const directory = await fixture(context);
  const records: Record[] = [];
  const staleRecords: Record[] = [];
  await append(directory, records, manifestSha256, begin);
  const before = await readFile(join(directory, '000000.json'), 'utf8');

  await assert.rejects(append(directory, staleRecords, manifestSha256, terminal), {
    code: 'EEXIST',
  });

  assert.equal(await readFile(join(directory, '000000.json'), 'utf8'), before);
  assert.deepEqual(staleRecords, []);
  assert.deepEqual(await readJournal(directory, manifestSha256), records);
});

await test('an incomplete BEGIN remains visible for conservative pending-dispatch recovery', async (context) => {
  const directory = await fixture(context);
  const records: Record[] = [];
  await append(directory, records, manifestSha256, begin);

  const recovered = await readJournal(directory, manifestSha256);

  assert.equal(recovered.length, 1);
  assert.deepEqual(recovered[0]?.entry, begin);
  assert.equal(
    recovered.some((record) => record.entry.kind === 'TERMINAL'),
    false,
  );
});

await test('a different manifest binding cannot read an otherwise intact journal', async (context) => {
  const directory = await fixture(context);
  const records: Record[] = [];
  await append(directory, records, manifestSha256, begin);

  await assert.rejects(readJournal(directory, 'c'.repeat(64)), /Journal hash chain invalid/);
});

await test('changed payload, predecessor, sequence or digest is rejected', async (context) => {
  const mutations = [
    (record: Record) => ({ ...record, entry: terminal }),
    (record: Record) => ({ ...record, previous: 'c'.repeat(64) }),
    (record: Record) => ({ ...record, sequence: 9 }),
    (record: Record) => ({ ...record, sha256: 'd'.repeat(64) }),
  ];

  for (const mutate of mutations) {
    const directory = await fixture(context);
    const records: Record[] = [];
    await append(directory, records, manifestSha256, begin);
    const first = records[0];

    assert.ok(first);

    await writeFile(join(directory, '000000.json'), JSON.stringify(mutate(first)));

    await assert.rejects(readJournal(directory, manifestSha256), /Journal hash chain invalid/);
  }
});

await test('a gap or unexpected file prevents silently reading only part of the journal', async (context) => {
  const missingSequenceDirectory = await fixture(context);
  const records: Record[] = [];
  await append(missingSequenceDirectory, records, manifestSha256, begin);
  await rename(
    join(missingSequenceDirectory, '000000.json'),
    join(missingSequenceDirectory, '000001.json'),
  );
  const unexpectedFileDirectory = await fixture(context);
  await writeFile(join(unexpectedFileDirectory, 'untracked.json'), '{}');

  await assert.rejects(
    readJournal(missingSequenceDirectory, manifestSha256),
    /Journal inventory drift/,
  );
  await assert.rejects(
    readJournal(unexpectedFileDirectory, manifestSha256),
    /Journal inventory drift/,
  );
});
