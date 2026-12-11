import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import Fastify from 'fastify';
import { readConfig } from '@/bootstrap/config';
import { ObservationStore } from '@/bootstrap/observation-store';
import { createContractValidators } from '@/modules/rag/application/validation';
import { registerOperationRoutes } from '@/modules/rag/interface/primary/rest/routes';
import { systemClock } from '@/shared/system-clock';
import test from 'node:test';
import {
  auditDataset,
  auditSplit,
  datasetValidator,
  inspectInput,
  loadArtifacts,
  materialize,
  modes,
  serializedHttp,
} from './dataset.mjs';

const original = await loadArtifacts();
const validate = await datasetValidator();
const inventory = (await readFile('research/corpus/data-01-v3/source-inventory.jsonl', 'utf8'))
  .trim()
  .split('\n')
  .map((line) => JSON.parse(line));
const schedule = {
  requestId: '82000000-0000-4000-8000-000000000001',
  experimentId: 'ds01-test',
  repetition: 1,
  mode: 'ADAPTIVE',
  nowMs: Date.parse('2026-11-28T00:00:00Z'),
};

function changed(mutator) {
  const data = structuredClone(original);
  mutator(data);

  return data;
}

test('24 cases retain 32 children, quota, rejected requests and candidate eligibility', () => {
  const report = auditDataset(original, inventory);

  assert.ok(validate(original.pilot), JSON.stringify(validate.errors));
  assert.equal(original.pilot.dataset_version, 'ds-01-pilot-v4');
  assert.equal(original.review.status, 'APPROVED');
  assert.equal(original.review.cases.filter((row) => row.decision === 'APPROVED').length, 24);
  assert.equal(report.children, 32);
  assert.equal(report.rejectionParents, 2);
  assert.equal(report.rejectionChildren, 3);
  assert.equal(report.primaryCandidates, 22);
  assert.equal(report.plannedAllRequestErrorFloor, 2 / 24);
});

test('historical v3 corpus refresh preserves every domain input, judgment and reference from v1', async () => {
  const previous = JSON.parse(await readFile('research/datasets/ds-01-v1/pilot.json', 'utf8'));
  const historical = JSON.parse(await readFile('research/datasets/ds-01-v3/pilot.json', 'utf8'));
  const rebound = structuredClone(historical);

  rebound.dataset_version = previous.dataset_version;

  for (const [index, item] of rebound.cases.entries()) {
    for (const [childIndex, child] of item.runtime_input.operations.entries()) {
      child.corpus_version =
        previous.cases[index].runtime_input.operations[childIndex].corpus_version;
    }
  }

  assert.deepEqual(rebound, previous);
  assert.equal(original['evidence-map'].chunks.length, 392);
  assert.equal(original['evidence-map'].official_guidance_chunks.length, 2);
});

test('strict dataset schema rejects labels inserted into runtime payload and unknown evaluator fields', () => {
  const leaked = changed((data) => {
    data.pilot.cases[0].runtime_input.operations[0].payload.expected_route = 'FAST';
  });
  const unknown = changed((data) => {
    data.pilot.cases[0].evaluation.fakeResult = 1;
  });

  assert.equal(validate(leaked.pilot), false);
  assert.equal(validate(unknown.pilot), false);
});

test('serialized HTTP requests stay identical when evaluation fields are replaced', () => {
  for (const item of original.pilot.cases) {
    for (const child of item.runtime_input.operations) {
      const poisoned = structuredClone(item);
      poisoned.evaluation = {
        secretAnswer: 'EVALUATOR_SECRET',
        expected_route: 'DEEP',
        qrels: ['PRIVATE'],
      };
      poisoned.provenance = { secret: 'PROVENANCE_SECRET' };
      poisoned.runtime_input.labels = { secret: 'RUNTIME_WRAPPER_SECRET' };
      const before = materialize(item, child.child_id, schedule);
      const after = materialize(poisoned, child.child_id, schedule);

      assert.deepEqual(
        serializedHttp(child.operation, before),
        serializedHttp(child.operation, after),
      );
      assert.equal(JSON.stringify(after).includes('SECRET'), false);
    }
  }
});

test('repeated materialization assigns fresh envelope IDs/deadlines without altering fixed input or corpus', () => {
  const item = original.pilot.cases[16];
  const initial = JSON.stringify(item);

  for (const mode of modes) {
    const request = materialize(item, 'normalize', {
      ...schedule,
      mode,
      repetition: 5,
      nowMs: schedule.nowMs + 60000,
    });
    request.payload.context.weakSkillCodes.length = 0;

    assert.equal(request.request_id, request.payload.metadata.requestId);
    assert.equal(request.deadline_at, '2026-11-28T00:01:30.000Z');
    assert.equal(request.experiment.repetition, 5);
    assert.equal(JSON.stringify(item), initial);
  }
});

test('both onboarding children keep fixed profiles even after expected rejection', () => {
  const item = original.pilot.cases[23];
  const requests = item.runtime_input.operations.map((child) =>
    materialize(item, child.child_id, schedule),
  );
  const results = requests.map((request, index) =>
    inspectInput(item.runtime_input.operations[index].operation, request, schedule.nowMs),
  );

  assert.deepEqual(results, ['INVALID_INPUT', 'INVALID_INPUT']);
  assert.deepEqual(requests[0].payload.context, requests[1].payload.context);
  assert.equal('suggestedKnownSkillClaims' in requests[1].payload, false);
  assert.equal(item.evaluation.dependency_plan.continue_after_expected_rejection, true);
});

test('quota drift, duplicate IDs, profile drift and relabelled invalid input are rejected', () => {
  const mutations = [
    (data) => {
      data.pilot.cases.pop();
    },
    (data) => {
      data.pilot.cases[1].case_id = data.pilot.cases[0].case_id;
    },
    (data) => {
      data.pilot.cases[0].runtime_input.operations[0].payload.context.weakSkillCodes = [];
    },
    (data) => {
      data.pilot.cases[7].evaluation.operations[0].error_code = null;
    },
  ];

  for (const mutation of mutations) {
    assert.throws(() => auditDataset(changed(mutation), inventory));
  }
});

test('nonexistent, duplicate, wrong-locale and wrong-skill qrels are rejected', () => {
  const mutations = [
    (qrels) => {
      qrels[0].evidence_id = 'missing';
    },
    (qrels) => {
      qrels.push(structuredClone(qrels[0]));
    },
    (qrels) => {
      qrels[0].evidence_id = qrels[0].evidence_id.replace(/:en$/, ':id');
    },
    (qrels) => {
      qrels[0].evidence_id = inventory.find(
        (source) => source.locale === 'EN' && !source.skill_codes.includes('n5_copula_affirmative'),
      ).source_id;
    },
  ];

  for (const mutation of mutations) {
    const data = changed((value) => mutation(value.pilot.cases[0].evaluation.operations[0].qrels));

    assert.throws(() => auditDataset(data, inventory));
  }
});

test('main split rejects reused IDs, semantic family and normalized payload across renamed cases', () => {
  const item = structuredClone(original.pilot.cases[0]);

  assert.throws(() => auditSplit(original.pilot, [item]), /ID reused/);

  item.case_id = 'main-001';

  assert.throws(() => auditSplit(original.pilot, [item]), /family reused/);

  item.family_id = 'invented-new-family';

  assert.throws(() => auditSplit(original.pilot, [item]), /input reused/);
  assert.equal(auditSplit(original.pilot, []).status, 'DEFERRED_MAIN_ABSENT');
});

test('scores inconsistent with approved policy and unjudged evidence silently zeroed are rejected', () => {
  const wrongScore = changed((data) => {
    data.pilot.cases[14].evaluation.references[0].reference.expected_numeric_score = 100;
  });
  const zeroed = changed((data) => {
    data['evidence-map'].unlisted_gain = 0;
  });

  assert.throws(() => auditDataset(wrongScore, inventory));
  assert.throws(() => auditDataset(zeroed, inventory));
});

test('actual API rejects all three invalid children in every mode before entering RAG service', async (t) => {
  const scratch = await mkdtemp(join(tmpdir(), 'ds01-http-'));
  const registry = new ObservationStore(scratch, systemClock);
  const server = Fastify({ logger: false });
  let serviceCalls = 0;
  const token = 'ds01-offline-fixture-token';
  const config = readConfig({
    API_SERVICE_TOKEN: token,
    API_CORPUS_VERSION: original.manifest.corpus_bindings.syllabus,
  }).api;
  const paths = {
    generate: '/v1/practice/generate',
    normalize: '/v1/onboarding/normalize',
    recommend: '/v1/onboarding/recommend',
  };
  registerOperationRoutes(server, {
    config,
    clock: systemClock,
    contracts: createContractValidators(),
    registry,
    availableModes: modes,
    operations: {
      async execute() {
        serviceCalls++;
        throw new Error('Unexpected RAG service call');
      },
    },
  });
  t.after(async () => {
    await server.close();
    await registry.close();
    await rm(scratch, { recursive: true, force: true });
  });

  for (const item of [original.pilot.cases[7], original.pilot.cases[23]]) {
    for (const child of item.runtime_input.operations) {
      for (const [index, mode] of modes.entries()) {
        const request = materialize(item, child.child_id, {
          ...schedule,
          mode,
          nowMs: Date.now(),
          requestId: `83000000-0000-4000-8000-${String(Number(item.case_id.slice(-3)) * 10 + index + (child.operation === 'recommend' ? 100 : 0)).padStart(12, '0')}`,
        });
        const response = await server.inject({
          method: 'POST',
          url: paths[child.operation],
          headers: { authorization: `Bearer ${token}` },
          payload: serializedHttp(child.operation, request),
        });

        assert.equal(response.statusCode, 400, response.body);
        assert.equal(response.json().error.code, 'INVALID_INPUT');
      }
    }
  }

  assert.equal(serviceCalls, 0);
});

test('approved v3 amendment changes only version/corpus binding and preserves v2 case review and evidence content', async () => {
  const prior = JSON.parse(await readFile('research/datasets/ds-01-v2/pilot.json', 'utf8'));
  const historical = JSON.parse(await readFile('research/datasets/ds-01-v3/pilot.json', 'utf8'));
  const rebound = structuredClone(historical);
  rebound.dataset_version = prior.dataset_version;

  for (const [index, item] of rebound.cases.entries()) {
    for (const [childIndex, child] of item.runtime_input.operations.entries()) {
      assert.equal(child.corpus_version, 'uc-02-rubric-v3');

      child.corpus_version = prior.cases[index].runtime_input.operations[childIndex].corpus_version;
    }
  }

  assert.deepEqual(rebound, prior);

  for (const name of ['profiles', 'rubric']) {
    assert.deepEqual(
      await readFile(`research/datasets/ds-01-v3/${name}.json`),
      await readFile(`research/datasets/ds-01-v2/${name}.json`),
    );
  }

  const priorReview = await readFile(
    'research/datasets/ds-01-v3/history/before-review-20261212/review.json',
  );

  assert.deepEqual(priorReview, await readFile('research/datasets/ds-01-v2/review.json'));

  const historicalReview = JSON.parse(
    await readFile('research/datasets/ds-01-v3/review.json', 'utf8'),
  );

  assert.equal(historicalReview.status, 'NEEDS_REVISION');
  assert.equal(
    historicalReview.cases.filter((row) => row.decision === 'NEEDS_REVISION').length,
    12,
  );
  assert.equal(historicalReview.cases.filter((row) => row.decision === 'APPROVED').length, 12);

  const oldMap = JSON.parse(await readFile('research/datasets/ds-01-v2/evidence-map.json', 'utf8'));
  const content = (rows) =>
    rows.map((row) => JSON.stringify([row.content_checksum, row.source_ids])).sort();

  assert.deepEqual(
    original['evidence-map'].chunks,
    oldMap.chunks.filter((row) => row.corpus_version === 'uc-02-rubric-v3'),
  );
  assert.deepEqual(
    content(original['evidence-map'].chunks),
    content(oldMap.chunks.filter((row) => row.corpus_version !== 'uc-02-rubric-v3')),
  );
  assert.deepEqual(
    original['evidence-map'].official_guidance_chunks,
    oldMap.official_guidance_chunks,
  );
  assert.throws(
    () =>
      auditDataset(
        changed((data) => {
          data.pilot.cases[0].runtime_input.operations[0].corpus_version =
            'kotobahub-n5n4-data01-20261129-v3';
        }),
        inventory,
      ),
    /corpus/,
  );
});
