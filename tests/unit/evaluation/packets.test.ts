import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { hash, loadPilot } from '@eval02/package';
import { buildReviewPackets, validateReviewPacket, writeReviewPackets } from '@eval02/packets';
import { packetImport, reviewPacket } from '@tests/__fixtures__/judge-fixture';

await test('Packets preserve all72 parents/96 slots while exposing only three synthetic successes to judge', async () => {
  const input = await packetImport();

  const bundle = await buildReviewPackets(input);

  assert.equal(bundle.summary.parentUnits, 72);
  assert.equal(bundle.summary.childSlots, 96);
  assert.equal(bundle.summary.scoreableSlots, 3);
  assert.equal(bundle.summary.unavailableSlots, 93);
  assert.equal(bundle.summary.provenance, 'SYNTHETIC_TEST');
  assert.equal(bundle.summary.providerCalls, 0);
  assert.equal(
    bundle.privateIdentity.mapping.filter((row) => row.outcome === 'NOT_EXECUTED').length,
    93,
  );

  const publicText = JSON.stringify({ packets: bundle.packets, human: bundle.humanSheet });

  assert.doesNotMatch(
    publicText,
    /pilot-\d|LLM_ONLY|SINGLE_STAGE|ADAPTIVE|caseId|expected_route|complexity|requestId|judgeConfig/,
  );
  assert.ok(
    bundle.packets.every((packet) =>
      packet.suppliedEvidence.every((row) => !JSON.stringify(row).includes('answer_key_policy')),
    ),
  );
  assert.notDeepEqual(
    (await buildReviewPackets(input)).packets.map((row) => row.reviewId),
    bundle.packets.map((row) => row.reviewId),
  );
});

await test('Packet import rejects stale/unbound/duplicate data, forged transcript and invalid output', async () => {
  const input = await packetImport();
  const first = input.observations[0];

  assert.ok(first);

  for (const change of [
    { datasetSha256: 'b'.repeat(64) },
    { label: 'unexpected metadata' },
    { observations: [...input.observations, first] },
    { observations: [{ ...first, caseId: 'pilot-999' }] },
    { observations: [{ ...first, operation: 'normalize' }] },
    { observations: [{ ...first, transcriptSha256: 'b'.repeat(64) }] },
    { observations: [{ ...first, domainOutput: { numericScore: 101 } }] },
    { observations: [{ ...first, outcome: 'TIMEOUT' }] },
  ]) {
    await assert.rejects(buildReviewPackets({ ...input, ...change }));
  }

  const transcript = { instructions: 'test', input: JSON.stringify({ context: {}, evidence: [] }) };

  await assert.rejects(
    buildReviewPackets({
      ...input,
      observations: [{ ...first, transcript, transcriptSha256: hash(JSON.stringify(transcript)) }],
    }),
  );
});

await test('Selected context must be actual transcript evidence and is forbidden for LLM_ONLY', async () => {
  const input = await packetImport();
  const first = input.observations[0];

  assert.ok(first?.transcript);

  const value: unknown = JSON.parse(first.transcript.input);

  assert.ok(value && typeof value === 'object');

  const transcript = {
    instructions: first.transcript.instructions,
    input: JSON.stringify({
      ...value,
      evidence: [
        { sourceId: 'private-source', chunkId: 'private-chunk', text: 'Actual context text.' },
      ],
    }),
  };
  const observation = { ...first, transcript, transcriptSha256: hash(JSON.stringify(transcript)) };

  await assert.rejects(buildReviewPackets({ ...input, observations: [observation] }), /LLM_ONLY/);

  const bundle = await buildReviewPackets({
    ...input,
    observations: [{ ...observation, mode: 'SINGLE_STAGE' }],
  });

  assert.equal(bundle.packets[0]?.suppliedEvidence[2]?.content, 'Actual context text.');
  assert.doesNotMatch(JSON.stringify(bundle.packets), /private-source|private-chunk/);
  assert.match(JSON.stringify(bundle.privateIdentity), /private-source/);
});

await test('Failure/expected rejection produce no judge packets and share unavailable human presentation', async () => {
  const input = await packetImport();
  const first = input.observations[0];

  assert.ok(first);

  const pilot = await loadPilot();
  const rejected = pilot.cases.find((row) =>
    row.evaluation.operations.some((child) => child.expected_outcome === 'EXPECTED_REJECTION'),
  );
  const rejectedChild = rejected?.runtime_input.operations.find((child) =>
    rejected.evaluation.operations.some(
      (e) => e.child_id === child.child_id && e.expected_outcome === 'EXPECTED_REJECTION',
    ),
  );

  assert.ok(rejected && rejectedChild);

  const bundle = await buildReviewPackets({
    ...input,
    observations: [
      {
        ...first,
        outcome: 'TIMEOUT',
        domainOutput: null,
        transcript: null,
        transcriptSha256: null,
      },
      {
        ...first,
        mode: 'SINGLE_STAGE',
        caseId: rejected.case_id,
        operation: rejectedChild.operation,
        outcome: 'EXPECTED_REJECTION',
        domainOutput: null,
        transcript: null,
        transcriptSha256: null,
      },
    ],
  });

  assert.equal(bundle.packets.length, 0);
  assert.doesNotMatch(
    JSON.stringify(bundle.humanSheet),
    /TIMEOUT|EXPECTED_REJECTION|NOT_APPLICABLE/,
  );
  assert.match(JSON.stringify(bundle.privateIdentity.unavailableRatings), /NOT_APPLICABLE/);
});

await test('Strict public packet validation rejects identity fields, duplicate evidence and input mismatches', () => {
  const packet = reviewPacket();

  for (const change of [
    { mode: 'ADAPTIVE' },
    { suppliedEvidence: [...packet.suppliedEvidence, ...packet.suppliedEvidence] },
    { domainInput: { forged: true } },
    { suppliedEvidence: [] },
  ]) {
    assert.throws(() => validateReviewPacket({ ...packet, ...change }));
  }
});

await test('Packet export writes private files and portable reviewer files exclusively with checksums', async (t) => {
  const directory = await mkdtemp(join(tmpdir(), 'eval02-packets-'));
  t.after(() => rm(directory, { recursive: true, force: true }));
  const input = join(directory, 'input.json');
  const output = join(directory, 'bundle');
  await writeFile(input, JSON.stringify(await packetImport()));

  const summary = await writeReviewPackets(input, output);

  assert.equal(summary.scoreableSlots, 3);
  assert.equal((await stat(output)).mode & 0o777, 0o700);
  assert.equal((await stat(join(output, 'private/identity-key.json'))).mode & 0o777, 0o600);
  assert.match(await readFile(join(output, 'human/review.md'), 'utf8'), /Nilai secara mandiri/);
  await assert.rejects(writeReviewPackets(input, output), { code: 'EEXIST' });
});
