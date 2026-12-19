import assert from 'node:assert/strict';
import { mkdir, readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { hash } from '@eval02/package';
import { array, object, text } from '../exp-03-human-review/sources.ts';
import { writeJson } from './export.ts';

export interface BatchTask {
  readonly taskId: string;
  readonly requestSha256: string;
}

export function partitionTasks(
  tasks: readonly BatchTask[],
  auditIds: ReadonlySet<string>,
  size = 100,
) {
  assert.equal(size, 100);
  assert.equal(new Set(tasks.map((task) => task.taskId)).size, tasks.length);
  assert.ok([...auditIds].every((id) => tasks.some((task) => task.taskId === id)));

  const sorted = [...tasks].sort((a, b) => {
    const phase = Number(auditIds.has(b.taskId)) - Number(auditIds.has(a.taskId));
    return phase || a.taskId.localeCompare(b.taskId);
  });

  return Array.from({ length: Math.ceil(sorted.length / size) }, (_, index) =>
    sorted.slice(index * size, (index + 1) * size),
  );
}

export async function prepareBatches(scoringDirectory: string, directory: string) {
  const input = resolve(scoringDirectory);
  const exportBytes = await readFile(`${input}/export/manifest.json`);
  const exported = object(JSON.parse(exportBytes.toString('utf8')));
  assert.equal(exported.schemaVersion, 'exp-03-codex-export-v1');
  const privateBytes = await readFile(`${input}/private/identity-key.json`);
  assert.equal(hash(privateBytes), exported.privateMappingSha256);
  const mapping = array(object(JSON.parse(privateBytes.toString('utf8'))).mapping).map(object);
  const tasks = array(exported.tasks).map((raw) => {
    const row = object(raw);
    return { taskId: text(row.taskId), requestSha256: text(row.requestSha256) };
  });
  const auditIds = new Set(
    mapping.filter((row) => row.sampledForHumanAudit && row.taskId).map((row) => text(row.taskId)),
  );
  assert.equal(tasks.length, 2333);
  assert.equal(auditIds.size, 467);
  const batches = partitionTasks(tasks, auditIds);
  const target = resolve(directory);
  await mkdir(target, { mode: 0o700 });
  const files: Record<string, string> = {};
  const summaries = [];

  for (const [index, batch] of batches.entries()) {
    const name = `batch-${String(index + 1).padStart(2, '0')}.json`;
    const record = {
      schemaVersion: 'exp-03-judge-batch-v1',
      batch: index + 1,
      tasks: batch,
      sessions: batch.length,
      sampledAuditSessions: batch.filter((task) => auditIds.has(task.taskId)).length,
      exportManifestSha256: hash(exportBytes),
      humanFreezeSha256: exported.humanFreezeSha256,
      maximumConcurrentSessions: 3,
      operatorRetries: 0,
      executionTrigger: 'EXPLICIT_USER_CONTINUE_REQUEST',
    };
    await writeJson(`${target}/${name}`, record);
    files[name] = hash(await readFile(`${target}/${name}`));
    summaries.push({
      batch: index + 1,
      file: name,
      sessions: record.sessions,
      sampledAuditSessions: record.sampledAuditSessions,
    });
  }

  const manifest = {
    schemaVersion: 'exp-03-judge-batch-plan-v1',
    recordedAt: new Date().toISOString(),
    authority: 'EXPLICIT_USER_REQUEST_100_SESSIONS_NOW_REMAINING_100_PER_BATCH_ON_REQUEST',
    status: 'QUEUED_NOT_AUTOMATICALLY_DISPATCHED',
    batchSize: 100,
    totalTasks: tasks.length,
    totalBatches: batches.length,
    sampledAuditTasks: auditIds.size,
    auditFirst: true,
    exportManifestPath: `${input}/export/manifest.json`,
    exportManifestSha256: hash(exportBytes),
    batches: summaries,
    files,
    futureDispatchAuthorizedByPlanAlone: false,
    operatorRetries: 0,
    purchasedJudgeCreditsAllowed: false,
  };
  await writeJson(`${target}/manifest.json`, manifest);

  return { ...manifest, files: Object.keys(files).length };
}
