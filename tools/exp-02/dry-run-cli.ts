import assert from 'node:assert/strict';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { finalPaths } from './finalize.ts';
import { verifyOfflineMainRuntime } from './main-runtime.ts';

const [directory, ...extra] = process.argv.slice(2);

assert.ok(directory && extra.length === 0, 'Use dry-run-cli.ts <new temporary journal directory>');

const raw: unknown = JSON.parse(await readFile(finalPaths.config, 'utf8'));

assert.ok(raw !== null && typeof raw === 'object' && 'runtimeConfiguration' in raw);

await mkdir(directory, { recursive: false, mode: 0o700 });

const result = await verifyOfflineMainRuntime(
  directory,
  {
    runId: 'exp-03-main-v1',
    seed: 'exp-02-v1-main-schedule-20261214',
    createdAt: '2026-12-16T00:00:00.000Z',
    timeoutMs: 120000,
  },
  raw.runtimeConfiguration,
);
await writeFile(
  resolve(directory, 'offline-evidence.json'),
  JSON.stringify(result, null, 2) + '\n',
  { flag: 'wx', mode: 0o600 },
);
console.log(JSON.stringify(result, null, 2));
