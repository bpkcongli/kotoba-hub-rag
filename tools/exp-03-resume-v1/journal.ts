import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import { resolve } from 'node:path';
import { publishJson } from '@/shared/files';
import { jsonHash } from '../exp-03/provenance.ts';
import type { MainTransportResult } from '../exp-03/runtime.ts';
import type { Task } from './state.ts';

export type Entry =
  | {
      readonly kind: 'BEGIN';
      readonly task: Task;
      readonly reservationMicroUsd: number;
      readonly startedAt: string;
      readonly requestSha256: string;
    }
  | { readonly kind: 'TERMINAL'; readonly task: Task; readonly result: MainTransportResult };

export interface Record {
  readonly sequence: number;
  readonly previous: string;
  readonly entry: Entry;
  readonly sha256: string;
}

export async function readJournal(directory: string, manifestSha256: string): Promise<Record[]> {
  const files = (await readdir(directory)).sort();
  const records: Record[] = [];

  for (const file of files) {
    assert.equal(
      file,
      `${String(records.length).padStart(6, '0')}.json`,
      'Journal inventory drift',
    );

    const raw: unknown = JSON.parse(await readFile(resolve(directory, file), 'utf8'));

    assert.ok(raw && typeof raw === 'object' && 'entry' in raw && 'sha256' in raw);

    // The runner checks the entry structure against the regenerated task and transport schema.
    const record = raw as Record;
    const payload = {
      sequence: records.length,
      previous: records.at(-1)?.sha256 ?? manifestSha256,
      entry: record.entry,
    };

    assert.deepEqual(
      record,
      { ...payload, sha256: jsonHash(payload) },
      'Journal hash chain invalid',
    );

    records.push(record);
  }

  return records;
}

export async function append(
  directory: string,
  records: Record[],
  manifestSha256: string,
  entry: Entry,
) {
  const payload = {
    sequence: records.length,
    previous: records.at(-1)?.sha256 ?? manifestSha256,
    entry,
  };
  const record: Record = { ...payload, sha256: jsonHash(payload) };

  await publishJson(resolve(directory, `${String(records.length).padStart(6, '0')}.json`), record);
  records.push(record);
}
