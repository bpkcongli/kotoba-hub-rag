import assert from 'node:assert/strict';
import { createHmac, randomBytes } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { relative, resolve } from 'node:path';
import { codexPrompt, makeCodexRequest } from '@eval02/judge';
import { hash, readJson } from '@eval02/package';
import type { Mode, Operation } from '@eval/metric';
import type { Requests } from '@/contracts/types';
import { progress, verifyBundle } from '../exp-03-human-review/validate.ts';
import {
  array,
  instrumentRoot,
  loadSources,
  makePacket,
  object,
  text,
} from '../exp-03-human-review/sources.ts';

export async function writeJson(path: string, value: unknown) {
  await writeFile(path, JSON.stringify(value, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
}

export async function verifyHumanFreeze(directory: string) {
  const freeze = object(await readJson(resolve(directory, 'freeze.json')));

  assert.equal(freeze.schemaVersion, 'exp-03-human-freeze-v1');
  assert.equal(freeze.humanFrozen, true);
  assert.equal(freeze.primaryAnalysisVersion, 'exp-03-amended-primary-v1');
  assert.ok(Number.isFinite(Date.parse(text(freeze.recordedAt))));
  assert.ok(Date.parse(text(freeze.recordedAt)) <= Date.now());

  for (const [name, expected] of Object.entries(object(freeze.files))) {
    assert.ok(!name.startsWith('/') && !name.split('/').includes('..'));
    assert.equal(hash(await readFile(resolve(directory, name))), expected, name);
  }

  await verifyBundle(directory, true);
  const completed = await progress(directory, true);
  const sheet = object(await readJson(resolve(directory, 'rating-sheet-frozen.json')));
  const queue = array(await readJson(resolve(directory, 'human/queue.json'))).map(object);
  const reviews = await Promise.all(
    queue.map((row) => readJson(resolve(directory, 'human/working/ratings', text(row.file)))),
  );

  assert.equal(completed.complete, 467);
  assert.equal(completed.unavailable, 13);
  assert.equal(sheet.frozenAt, freeze.recordedAt);
  assert.equal(sheet.humanRaterId, freeze.humanRaterId);
  assert.deepEqual(sheet.reviews, reviews);

  return { freeze, reviews: reviews.map(object) };
}

export async function exportMain(frozenDirectory: string, directory: string) {
  const human = await verifyHumanFreeze(frozenDirectory);
  const sources = await loadSources();
  const identity = array(
    object(await readJson(resolve(frozenDirectory, 'private/identity-key.json'))).mapping,
  ).map(object);
  const secret = randomBytes(32).toString('hex');
  const target = resolve(directory);
  const prompt = await readFile(`${instrumentRoot}/judge-prompt.txt`, 'utf8');
  const rubric: unknown = await readJson(`${instrumentRoot}/rubric.json`);
  const bindings = {
    judgeConfigSha256: hash(await readFile(`${instrumentRoot}/judge-config.json`)),
    promptSha256: hash(prompt),
    rubricSha256: hash(await readFile(`${instrumentRoot}/rubric.json`)),
  };
  const tasks: { taskId: string; requestSha256: string }[] = [];
  const mapping: Record<string, unknown>[] = [];
  const files: Record<string, string> = {};

  // Exclusive creation prevents new IDs or prompts from replacing an existing export.
  await mkdir(target, { mode: 0o700 });
  await mkdir(`${target}/export`, { mode: 0o700 });
  await mkdir(`${target}/private`, { mode: 0o700 });

  for (const [index, row] of sources.operations.entries()) {
    const mode = text(row.mode) as Mode;
    const operation = text(row.operation) as Operation;
    const sampled = identity.find(
      (entry) =>
        entry.caseId === row.caseId &&
        entry.mode === row.mode &&
        entry.repetition === row.repetition &&
        entry.operation === operation,
    );
    const reviewId = sampled
      ? text(sampled.reviewId)
      : createHmac('sha256', secret).update(text(row.parentId)).digest('hex');
    const sourceIdentity = {
      position: index + 1,
      reviewId,
      caseId: row.caseId,
      mode,
      repetition: row.repetition,
      operation,
      parentId: row.parentId,
      outcome: row.status,
      selectedAttempt: row.selectedAttempt,
      sampledForHumanAudit: sampled !== undefined,
    };

    if (row.status !== 'DOMAIN_VALID_SUCCESS') {
      mapping.push({ ...sourceIdentity, taskId: null, sourceFiles: null });
      continue;
    }

    const item = sources.rawCases.find((entry) => entry.case_id === row.caseId);
    assert.ok(item);

    const domain = array(object(item.runtime_input).operations)
      .map(object)
      .find((entry) => entry.operation === operation);
    const reference = array(object(item.evaluation).references)
      .map(object)
      .find((entry) => entry.operation === operation);
    assert.ok(domain && reference);

    const response = object(object(object(row.result).body).response);
    assert.equal(response.requestId, row.requestId);
    assert.equal(response.mode, mode);

    const executionId = text(response.executionId);
    const transcript = await sources.findSource(executionId, 'generator-inputs');
    const envelope = await sources.findSource(executionId, 'responses');
    const stored = object(object(envelope.raw).response);
    assert.equal(stored.request_id, row.requestId);
    assert.equal(stored.execution_id, executionId);
    assert.equal(stored.mode, mode);
    assert.equal(object(transcript.raw).executionId, executionId);
    assert.deepEqual(stored.data, response.data);

    const packet = makePacket(
      reviewId,
      operation,
      mode,
      domain.payload as Requests[typeof operation]['payload'],
      response.data,
      transcript.raw,
      { requirements: reference.requirements, reference: reference.reference },
    );

    if (sampled) {
      const child = array(
        object(human.reviews.find((review) => review.reviewId === reviewId)).children,
      )
        .map(object)
        .find((entry) => entry.operation === operation);
      assert.ok(child);
      assert.deepEqual(packet, child.packet, 'Packet main berbeda dari packet manusia frozen');
    }

    const request = makeCodexRequest(packet, bindings);
    const taskPath = `${target}/export/${request.taskId}`;
    await mkdir(taskPath, { mode: 0o700 });
    await writeJson(`${taskPath}/request.json`, request);
    await writeFile(`${taskPath}/prompt.txt`, codexPrompt(request, prompt, rubric), {
      flag: 'wx',
      mode: 0o600,
    });

    for (const name of ['request.json', 'prompt.txt']) {
      files[`${request.taskId}/${name}`] = hash(await readFile(`${taskPath}/${name}`));
    }
    tasks.push({ taskId: request.taskId, requestSha256: request.requestSha256 });
    mapping.push({
      ...sourceIdentity,
      taskId: request.taskId,
      sourceFiles: {
        transcript: transcript.path,
        transcriptSha256: hash(await readFile(transcript.path)),
        response: envelope.path,
        responseSha256: hash(await readFile(envelope.path)),
      },
    });
  }

  assert.equal(tasks.length, 2333);
  assert.equal(mapping.length, 2400);
  assert.equal(mapping.filter((row) => row.sampledForHumanAudit).length, 480);
  assert.equal(new Set(tasks.map((row) => row.taskId)).size, tasks.length);

  // Task order uses anonymous IDs; methods and human ratings never enter prompts.
  tasks.sort((a, b) => a.taskId.localeCompare(b.taskId));
  const manifest = {
    schemaVersion: 'exp-03-codex-export-v1',
    instrumentVersion: 'eval-02-v2',
    primaryAnalysisVersion: 'exp-03-amended-primary-v1',
    recordedAt: new Date().toISOString(),
    frozenAt: human.freeze.recordedAt,
    humanFreezePath: relative('.', resolve(frozenDirectory, 'freeze.json')),
    humanFreezeSha256: hash(await readFile(resolve(frozenDirectory, 'freeze.json'))),
    model: 'gpt-6.1-sol',
    reasoningEffort: 'medium',
    maximumSessions: tasks.length,
    maximumConcurrentSessions: 3,
    operatorRetries: 0,
    modelFallback: false,
    judgeIncludedProOnly: true,
    purchasedJudgeCreditsAllowed: false,
    scheduledChildSlots: 2400,
    unavailableChildren: 67,
    sampledScoreableChildren: 467,
    tasks,
    files,
    usage: null,
    costUsd: null,
  };
  await writeJson(`${target}/private/identity-key.json`, { secret, mapping });
  await writeJson(`${target}/private/source-bindings.json`, Object.fromEntries(sources.verified));
  const boundManifest = {
    ...manifest,
    privateMappingSha256: hash(await readFile(`${target}/private/identity-key.json`)),
    sourceBindingsSha256: hash(await readFile(`${target}/private/source-bindings.json`)),
  };
  await writeJson(`${target}/export/manifest.json`, boundManifest);

  return {
    ...boundManifest,
    tasks: tasks.length,
    files: Object.keys(files).length,
    providerCalls: 0,
    judgeSessionsExecuted: 0,
  };
}
