import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { Ajv } from 'ajv';
import addFormats from 'ajv-formats';
import { createContractValidators, validateRequest } from '@/modules/rag/application/validation';
import { validPayload } from '@/modules/rag/application/generation/schema';
import {
  createHttpContractValidators,
  toHttpBody,
} from '@/modules/rag/interface/primary/rest/http-contract';

export const directory = 'research/datasets/ds-01-v3';
export const useCases = ['PRACTICE_GENERATION', 'ANSWER_EVALUATION', 'ONBOARDING'];
export const complexities = ['SIMPLE', 'COMPLEX', 'AMBIGUOUS', 'EXTREME'];
export const modes = ['LLM_ONLY', 'SINGLE_STAGE', 'ADAPTIVE'];
export const hash = (value) => createHash('sha256').update(value).digest('hex');
export const readJson = async (path) => JSON.parse(await readFile(resolve(path), 'utf8'));

const validators = createContractValidators();
const http = createHttpContractValidators();

export async function loadArtifacts() {
  const names = ['pilot', 'profiles', 'rubric', 'review', 'evidence-map', 'manifest'];
  const values = await Promise.all(names.map((name) => readJson(`${directory}/${name}.json`)));

  return Object.fromEntries(names.map((name, index) => [name, values[index]]));
}

export async function datasetValidator() {
  const ajv = new Ajv({
    strict: true,
    allErrors: true,
    coerceTypes: false,
    removeAdditional: false,
  });
  addFormats(ajv);

  for (const name of ['domain', 'contract']) {
    ajv.addSchema(await readJson(`contracts/v1/${name}.schema.json`));
  }

  return ajv.compile(await readJson(`${directory}/dataset.schema.json`));
}

// Only approved runtime fields cross this boundary. Evaluator content is never spread into a request.
export function materialize(item, childId, schedule) {
  const child = item.runtime_input.operations.find((value) => value.child_id === childId);

  assert.ok(child, `Unknown child: ${childId}`);
  assert.ok(modes.includes(schedule.mode));
  assert.ok(Number.isInteger(schedule.repetition) && schedule.repetition >= 1);
  assert.ok(Number.isFinite(schedule.nowMs));

  const payload = structuredClone(child.payload);
  payload.metadata = { requestId: schedule.requestId };

  return {
    schema_version: '1',
    request_id: schedule.requestId,
    mode: schedule.mode,
    corpus_version: child.corpus_version,
    timeout_ms: 30000,
    deadline_at: new Date(schedule.nowMs + 30000).toISOString(),
    experiment: {
      experiment_id: schedule.experimentId,
      case_id: item.case_id,
      repetition: schedule.repetition,
    },
    payload,
  };
}

export function inspectInput(operation, request, nowMs) {
  const admitted = validateRequest(validators, operation, request, nowMs);

  if (!admitted.ok) {
    return admitted.code;
  }

  return validPayload(operation, request) ? null : 'INVALID_INPUT';
}

export function serializedHttp(operation, request) {
  const encoded = JSON.stringify(toHttpBody(request));
  const decoded = JSON.parse(encoded);

  assert.ok(http.requests[operation](decoded), JSON.stringify(http.requests[operation].errors));

  return decoded;
}

// Projections omit identifiers that vary by schedule, and retain semantic learner/question content.
export function semanticText(item) {
  return item.runtime_input.operations
    .map(({ operation, payload }) =>
      JSON.stringify({
        operation,
        skills: payload.context.catalog.map((skill) => skill.skillCode).sort(),
        note: payload.note,
        question: payload.question,
        answer: payload.userAnswer,
        count: payload.questionCount,
        difficulty: payload.difficultyBand,
      }),
    )
    .join(' ')
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\p{P}\p{Z}\s]/gu, '');
}

function unique(values, message) {
  assert.equal(new Set(values).size, values.length, message);
}

export function auditDataset(artifacts, inventory) {
  const { pilot, profiles, review, rubric, manifest } = artifacts;
  const cases = pilot.cases;
  const sources = new Map(inventory.map((source) => [source.source_id, source]));
  const profileMap = new Map(profiles.profiles.map((profile) => [profile.profile_id, profile]));
  const reviewIds = review.cases.map((item) => item.case_id);
  const cells = {};
  const levels = {};
  const locales = {};
  const cross = {};
  const routes = { FAST: 0, DEEP: 0, NONE: 0 };
  let children = 0;
  let rejectionChildren = 0;

  assert.equal(cases.length, 24);

  unique(
    cases.map((item) => item.case_id),
    'Duplicate case ID',
  );
  unique(
    profiles.profiles.map((profile) => profile.profile_id),
    'Duplicate profile ID',
  );
  unique(cases.map(semanticText), 'Exact normalized runtime duplicate');
  unique(
    cases.map((item) => item.semantic_signature),
    'Duplicate semantic signature',
  );
  unique(reviewIds, 'Duplicate review ID');

  assert.deepEqual([...reviewIds].sort(), cases.map((item) => item.case_id).sort());
  assert.equal(profileMap.size, 24);
  assert.equal(rubric.status, 'AUTHORING_DRAFT_PENDING_EVAL01_EVAL02');
  assert.equal(manifest.experiment_frozen, false);
  assert.equal(manifest.main_split_status, 'NOT_AUTHORED_DS02');
  assert.equal(artifacts['evidence-map'].unlisted_gain, null);
  assert.equal(artifacts['evidence-map'].unlisted_status, 'UNJUDGED');

  for (const item of cases) {
    const e = item.evaluation;
    const key = `${e.use_case}/${e.complexity}`;
    cells[key] = (cells[key] ?? 0) + 1;
    levels[e.level] = (levels[e.level] ?? 0) + 1;
    locales[e.locale] = (locales[e.locale] ?? 0) + 1;
    const crossKey = `${key}/${e.level}/${e.locale}`;
    cross[crossKey] = (cross[crossKey] ?? 0) + 1;

    const profile = profileMap.get(item.profile_id);

    assert.ok(profile?.synthetic && profile.personal_data === false);

    const expectedOperations =
      e.use_case === 'ONBOARDING'
        ? ['normalize', 'recommend']
        : e.use_case === 'PRACTICE_GENERATION'
          ? ['generate']
          : ['evaluate'];

    assert.deepEqual(e.required_operations, expectedOperations);
    assert.deepEqual(e.dependency_plan.order, expectedOperations);
    assert.deepEqual(
      item.runtime_input.operations.map((child) => child.operation),
      expectedOperations,
    );
    assert.deepEqual(
      e.operations.map((child) => child.child_id),
      expectedOperations,
    );
    assert.deepEqual(
      e.references.map((reference) => reference.operation),
      expectedOperations,
    );
    assert.equal(e.human_review.status, 'PENDING');
    assert.equal(
      e.primary_eligible,
      e.operations.every((label) => label.primary_eligible),
    );

    const allRejected = e.operations.every(
      (label) => label.expected_outcome === 'EXPECTED_REJECTION',
    );

    assert.equal(
      e.expected_parent_outcome,
      allRejected ? 'EXPECTED_REJECTION' : 'DOMAIN_VALID_SUCCESS',
    );
    // This cohort intentionally contains no mixed expected-success/rejection parents.
    assert.ok(
      allRejected ||
        e.operations.every((label) => label.expected_outcome === 'DOMAIN_VALID_SUCCESS'),
    );

    for (const [index, child] of item.runtime_input.operations.entries()) {
      const label = e.operations[index];

      assert.equal(
        child.corpus_version,
        manifest.corpus_bindings[child.operation === 'evaluate' ? 'evaluation' : 'syllabus'],
        'Child corpus differs from approved dataset binding',
      );

      const payload = child.payload;

      assert.equal(
        JSON.stringify(payload).includes(e.references[index].requirements[0]),
        false,
        'Evaluator instruction copied into learner context',
      );

      const codes = payload.context.catalog.map((skill) => skill.skillCode);
      const targetCodes = child.operation === 'evaluate' ? [payload.question.skillCode] : codes;
      const reject = label.expected_outcome === 'EXPECTED_REJECTION';

      assert.deepEqual(payload.context, profile.context, `${item.case_id}: profile binding`);
      assert.equal(payload.context.targetLevel, e.level);
      assert.ok(Object.values(payload.language).every((locale) => locale === e.locale));
      assert.equal(label.expected_route === 'NONE', reject);
      assert.equal(label.primary_eligible, !reject);
      assert.equal(label.retrieval_applicable, !reject);
      assert.equal(label.error_code, reject ? 'INVALID_INPUT' : null);
      assert.equal(label.qrels.length > 0, !reject);

      unique(
        label.qrels.map((qrel) => qrel.evidence_id),
        'Duplicate qrel',
      );
      routes[label.expected_route]++;
      children++;
      rejectionChildren += Number(reject);

      for (const skill of payload.context.catalog) {
        assert.ok(
          inventory.some(
            (source) =>
              source.skill_codes.includes(skill.skillCode) &&
              source.jlpt_level === e.level.replace('JLPT_', '') &&
              source.lesson_slug === skill.lessonSlug &&
              source.unit_slug === skill.unitSlug &&
              source.track_slug === skill.trackSlug,
          ),
        );
      }

      for (const qrel of label.qrels) {
        const source = sources.get(qrel.evidence_id);

        assert.ok(source?.ingestion_eligible, `Missing/ineligible evidence: ${qrel.evidence_id}`);
        assert.equal(source.locale.toLowerCase(), e.locale);
        assert.equal(source.jlpt_level, e.level.replace('JLPT_', ''));
        assert.ok(source.skill_codes.some((code) => targetCodes.includes(code)));
        assert.ok(qrel.gain === 1 || qrel.gain === 2);
        assert.ok(
          artifacts['evidence-map'].chunks.some(
            (chunk) =>
              chunk.corpus_version === child.corpus_version &&
              chunk.source_ids.includes(source.source_id),
          ),
          'Evidence not mapped to a prepared chunk',
        );
      }

      for (const mode of modes) {
        const nowMs = Date.parse('2026-11-28T00:00:00Z');
        const request = materialize(item, child.child_id, {
          requestId: '82000000-0000-4000-8000-000000000001',
          experimentId: 'ds01-offline',
          repetition: 1,
          mode,
          nowMs,
        });
        const code = inspectInput(child.operation, request, nowMs);

        assert.equal(code, label.error_code, `${item.case_id}/${child.operation}/${mode}`);
        serializedHttp(child.operation, request);
      }

      if (child.operation === 'evaluate') {
        const reference = e.references[index].reference;
        const { meaning, grammar, naturalness } = reference.assessment;
        const cap = { 0: 0, 20: 49, 40: 79, 60: 100 }[meaning];
        const score = Math.min(
          meaning + grammar + naturalness,
          cap,
          grammar <= 10 || naturalness === 0 ? 79 : 100,
        );

        assert.equal(reference.expected_numeric_score, score);
        assert.equal(reference.expected_is_correct, score >= 80);
        assert.equal(label.guidance_ref, `free-response-general-${e.locale}`);
        assert.equal(child.corpus_version, manifest.corpus_bindings.evaluation);
        assert.ok(
          artifacts['evidence-map'].official_guidance_chunks.some(
            (chunk) =>
              chunk.corpus_version === child.corpus_version &&
              chunk.source_ids.includes(
                `kotobahub:rubric_guidance:${label.guidance_ref}@1:${e.locale}`,
              ),
          ),
        );
      }
    }
  }

  for (const useCase of useCases) {
    for (const complexity of complexities) {
      assert.equal(cells[`${useCase}/${complexity}`], 2);
    }
  }

  assert.deepEqual(levels, { JLPT_N5: 18, JLPT_N4: 6 });
  assert.deepEqual(locales, { en: 12, id: 12 });

  const rejectionParents = cases.filter(
    (item) => item.evaluation.expected_parent_outcome === 'EXPECTED_REJECTION',
  ).length;

  return {
    cases: cases.length,
    children,
    cells,
    levels,
    locales,
    cross,
    routes,
    rejectionParents,
    rejectionChildren,
    primaryCandidates: cases.filter((item) => item.evaluation.primary_eligible).length,
    plannedAllRequestErrorFloor: rejectionParents / cases.length,
    plannedDomainSchemaSuccessCeiling: 1 - rejectionParents / cases.length,
  };
}

export function auditSplit(pilot, mainCases) {
  const pilotIds = new Set(pilot.cases.map((item) => item.case_id));
  const families = new Set(pilot.cases.map((item) => item.family_id));
  const texts = new Set(pilot.cases.map(semanticText));

  for (const item of mainCases) {
    assert.ok(!pilotIds.has(item.case_id), 'Pilot ID reused in main');
    assert.ok(!families.has(item.family_id), 'Pilot family reused in main');
    assert.ok(!texts.has(semanticText(item)), 'Normalized pilot input reused in main');
  }

  return {
    status:
      mainCases.length === 0
        ? 'DEFERRED_MAIN_ABSENT'
        : 'AUTOMATED_CHECKS_ONLY_HUMAN_SEMANTIC_REVIEW_REQUIRED',
    reservedPilotFamilies: [...families].sort(),
  };
}
