import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import {
  complexities,
  hash,
  inspectInput,
  materialize,
  modes,
  readJson,
  serializedHttp,
  useCases,
} from '../ds-01/dataset.mjs';
import { Ajv } from 'ajv';
import addFormats from 'ajv-formats';

export const directory = 'research/datasets/ds-02-v1';
export const snapshot = 'artifacts/data-01/snapshot-20261129-v3/candidates.jsonl';
export const pilotPaths = [1, 2, 3, 4].map(
  (version) => `research/datasets/ds-01-v${version}/pilot.json`,
);
export { complexities, hash, inspectInput, materialize, modes, readJson, serializedHttp, useCases };

export async function loadSources() {
  const manifest = await readJson('research/corpus/data-01-v3/manifest.json');
  const bytes = await readFile(snapshot);
  const inventoryBytes = await readFile('research/corpus/data-01-v3/source-inventory.jsonl');

  assert.equal(hash(bytes), manifest.immutable_snapshot_files['candidates.jsonl'].sha256);
  assert.equal(hash(inventoryBytes), manifest.artifacts['source-inventory.jsonl'].sha256);

  const inventory = new Map(
    inventoryBytes
      .toString('utf8')
      .trim()
      .split('\n')
      .map((line) => {
        const row = JSON.parse(line);

        return [row.source_id, row];
      }),
  );

  return bytes
    .toString('utf8')
    .trim()
    .split('\n')
    .map((line) => {
      const row = JSON.parse(line);
      const approved = inventory.get(row.source_id);

      assert.ok(approved, `Missing audited source: ${row.source_id}`);
      assert.equal(row.content_checksum, approved.content_checksum);

      // Snapshot content is immutable; eligibility comes from the subsequent DATA-01 audit.
      return { ...row, ...approved, content: row.content };
    });
}

export async function validateSchema(dataset, schema = null) {
  const ajv = new Ajv({ strict: true, allErrors: true });
  addFormats(ajv);

  for (const name of ['domain', 'contract']) {
    ajv.addSchema(await readJson(`contracts/v1/${name}.schema.json`));
  }

  const validate = ajv.compile(schema ?? (await readJson(`${directory}/dataset.schema.json`)));

  assert.ok(validate(dataset), JSON.stringify(validate.errors));
}

function unique(values, message) {
  assert.equal(new Set(values).size, values.length, message);
}

function normalized(text) {
  return text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\p{P}\p{Z}\s]/gu, '');
}

export function semanticKey(item) {
  return JSON.stringify(
    item.runtime_input.operations.map(({ operation, payload }) => ({
      operation,
      language: payload.language,
      currentLevel: payload.context.currentLevel,
      currentUnitSlug: payload.context.currentUnitSlug,
      lessonUnderstanding: payload.context.lessonUnderstanding,
      skills: payload.context.catalog.map((skill) => skill.skillCode).sort(),
      note: payload.note ? normalized(payload.note) : null,
      question: payload.question ? normalized(payload.question.sourceSentence) : null,
      reference: payload.question ? normalized(payload.question.referenceAnswer) : null,
      answer: payload.userAnswer
        ? normalized(payload.userAnswer.normalizedKanji ?? payload.userAnswer.normalizedKana)
        : null,
      count: payload.questionCount ?? null,
      mix: payload.questionMix ?? null,
      difficulty: payload.difficultyBand ?? null,
      types: payload.context.allowedQuestionTypes,
      weak: [...payload.context.weakSkillCodes].sort(),
      mastered: [...payload.context.masteredSkillCodes].sort(),
      mistakes: payload.context.recentMistakes.map((row) => normalized(row.summary)),
    })),
  );
}

export function auditSplit(cases, pilots) {
  const pilotCases = pilots.flatMap((pilot) => pilot.cases);
  const reservedLessons = new Set(
    pilotCases.flatMap((item) =>
      item.runtime_input.operations.flatMap((child) =>
        child.payload.context.catalog.map((skill) => skill.lessonSlug),
      ),
    ),
  );
  const families = new Set(pilotCases.map((item) => item.family_id));
  const keys = new Set(pilotCases.map(semanticKey));
  const pilotIds = new Set(pilotCases.map((item) => item.case_id));
  const pilotAnswers = new Set(
    pilotCases.flatMap((item) =>
      item.runtime_input.operations
        .filter((child) => child.operation === 'evaluate')
        .map((child) => normalized(child.payload.question.referenceAnswer)),
    ),
  );

  for (const item of cases) {
    assert.ok(!pilotIds.has(item.case_id), 'Pilot case ID reused');
    assert.ok(!families.has(item.family_id), 'Pilot family reused');
    assert.ok(!keys.has(semanticKey(item)), 'Pilot semantic input reused');

    for (const child of item.runtime_input.operations) {
      assert.ok(
        child.payload.context.catalog.every((skill) => !reservedLessons.has(skill.lessonSlug)),
        `${item.case_id}: pilot lesson reused`,
      );

      if (child.operation === 'evaluate') {
        assert.ok(
          !pilotAnswers.has(normalized(child.payload.question.referenceAnswer)),
          `${item.case_id}: pilot answer paraphrase candidate`,
        );
      }
    }
  }

  return {
    status: 'AUTOMATED_DISJOINTNESS_PASS_HUMAN_SEMANTIC_REVIEW_PENDING',
    pilotVersions: pilots.map((pilot) => pilot.dataset_version),
    reservedPilotLessons: [...reservedLessons].sort(),
    crossSplitLessonOverlap: 0,
    crossSplitFamilyOverlap: 0,
    crossSplitExactInputOverlap: 0,
    limitation:
      'Disjoint lesson/catalog and normalized checks do not prove semantic independence; researcher reviews references, translation equivalents and family clusters.',
  };
}

export function auditDataset(dataset, sources, evidenceMap, quota) {
  const cases = dataset.cases;
  const sourceMap = new Map(sources.map((row) => [row.source_id, row]));
  const mappedSources = new Set(evidenceMap.chunks.flatMap((chunk) => chunk.source_ids));
  const cells = {};
  const levels = {};
  const locales = {};
  const routes = { FAST: 0, DEEP: 0, NONE: 0 };
  let children = 0;
  let inputValidations = 0;

  assert.equal(cases.length, 120);
  unique(
    cases.map((item) => item.case_id),
    'Duplicate case ID',
  );
  unique(
    cases.map((item) => item.profile_id),
    'Duplicate synthetic profile',
  );
  unique(
    cases.map((item) => item.semantic_signature),
    'Duplicate semantic signature',
  );
  unique(cases.map(semanticKey), 'Duplicate runtime semantics');
  assert.equal(evidenceMap.unlisted_gain, null);
  assert.equal(evidenceMap.unlisted_status, 'UNJUDGED');

  for (const item of cases) {
    const evaluation = item.evaluation;
    const key = `${evaluation.use_case}/${evaluation.complexity}`;
    cells[key] ??= { total: 0, JLPT_N5: 0, JLPT_N4: 0, en: 0, id: 0 };
    cells[key].total++;
    cells[key][evaluation.level]++;
    cells[key][evaluation.locale]++;
    levels[evaluation.level] = (levels[evaluation.level] ?? 0) + 1;
    locales[evaluation.locale] = (locales[evaluation.locale] ?? 0) + 1;
    const required =
      evaluation.use_case === 'ONBOARDING'
        ? ['normalize', 'recommend']
        : evaluation.use_case === 'PRACTICE_GENERATION'
          ? ['generate']
          : ['evaluate'];

    assert.equal(item.split, 'main');
    assert.equal(item.provenance.personal_data, false);
    assert.deepEqual(evaluation.required_operations, required);
    assert.deepEqual(evaluation.dependency_plan.order, required);
    assert.equal(evaluation.dependency_plan.input_binding, 'FIXED_INPUTS_NO_CHAINING');
    assert.deepEqual(
      item.runtime_input.operations.map((row) => row.operation),
      required,
    );
    assert.deepEqual(
      evaluation.operations.map((row) => row.child_id),
      required,
    );
    assert.deepEqual(
      evaluation.references.map((row) => row.operation),
      required,
    );
    assert.equal(evaluation.primary_eligible, evaluation.use_case !== 'ONBOARDING');
    assert.equal(evaluation.expected_parent_outcome, 'DOMAIN_VALID_SUCCESS');

    for (const [index, child] of item.runtime_input.operations.entries()) {
      const payload = child.payload;
      const label = evaluation.operations[index];
      const reference = evaluation.references[index].reference;
      const catalog = payload.context.catalog;
      const codes = catalog.map((row) => row.skillCode);
      const targetCodes = child.operation === 'evaluate' ? [payload.question.skillCode] : codes;

      assert.equal(child.child_id, child.operation);
      assert.equal(child.corpus_version, 'uc-02-rubric-v3');
      assert.equal(payload.context.targetLevel, evaluation.level);
      assert.ok(Object.values(payload.language).every((locale) => locale === evaluation.locale));
      assert.equal(label.expected_outcome, 'DOMAIN_VALID_SUCCESS');
      assert.equal(label.error_code, null);
      assert.ok(['FAST', 'DEEP'].includes(label.expected_route));
      assert.ok(label.qrels.length > 0, `${item.case_id}/${child.operation}: missing qrels`);
      unique(
        label.qrels.map((row) => row.evidence_id),
        'Duplicate qrel',
      );

      for (const skill of catalog) {
        assert.ok(
          sources.some(
            (source) =>
              source.source_table === 'skills' &&
              source.ingestion_eligible &&
              source.skill_codes.includes(skill.skillCode) &&
              source.lesson_slug === skill.lessonSlug &&
              source.unit_slug === skill.unitSlug &&
              source.track_slug === skill.trackSlug &&
              `JLPT_${source.jlpt_level}` === evaluation.level &&
              source.locale.toLowerCase() === evaluation.locale,
          ),
          `Unknown catalog identity: ${skill.skillCode}`,
        );
      }

      for (const qrel of label.qrels) {
        const source = sourceMap.get(qrel.evidence_id);

        assert.ok(
          source?.ingestion_eligible && mappedSources.has(qrel.evidence_id),
          'Unmapped/ineligible qrel',
        );
        assert.equal(`JLPT_${source.jlpt_level}`, evaluation.level);
        assert.equal(source.locale.toLowerCase(), evaluation.locale);
        assert.ok(
          source.skill_codes.some((code) => targetCodes.includes(code)),
          'Qrel outside target hard filter',
        );
      }

      if (child.operation === 'evaluate') {
        const { meaning, grammar, naturalness } = reference.assessment;
        const score = Math.min(
          meaning + grammar + naturalness,
          { 0: 0, 20: 49, 40: 79, 60: 100 }[meaning],
          grammar <= 10 || naturalness === 0 ? 79 : 100,
        );

        assert.equal(reference.expected_numeric_score, score);
        assert.equal(reference.expected_is_correct, score >= 80);
        assert.equal(payload.question.promptLanguage, evaluation.locale.toUpperCase());
        assert.equal(label.guidance_ref, `free-response-general-${evaluation.locale}`);
        assert.ok(
          evidenceMap.official_guidance_chunks.some((chunk) =>
            chunk.source_ids.includes(
              `kotobahub:rubric_guidance:${label.guidance_ref}@1:${evaluation.locale}`,
            ),
          ),
        );
      }

      if (child.operation === 'recommend') {
        assert.ok(!Object.hasOwn(payload, 'note'));
        assert.deepEqual(payload.context, item.runtime_input.operations[0].payload.context);
        assert.ok(
          reference.allowed_lesson_slugs.every((slug) =>
            catalog.some((row) => row.lessonSlug === slug),
          ),
        );
      }

      for (const mode of modes) {
        for (let repetition = 1; repetition <= 5; repetition++) {
          const nowMs = Date.parse('2026-12-13T00:00:00Z');
          const request = materialize(item, child.child_id, {
            requestId: '92000000-0000-4000-8000-000000000001',
            experimentId: 'ds02-offline-contract-check',
            repetition,
            mode,
            nowMs,
          });

          assert.equal(
            inspectInput(child.operation, request, nowMs),
            null,
            `${item.case_id}/${child.operation}/${mode}/${repetition}`,
          );

          serializedHttp(child.operation, request);
          inputValidations++;
        }
      }

      routes[label.expected_route]++;
      children++;
    }
  }

  for (const useCase of useCases) {
    for (const complexity of complexities) {
      assert.deepEqual(cells[`${useCase}/${complexity}`], {
        total: 10,
        JLPT_N5: 5,
        JLPT_N4: 5,
        en: 5,
        id: 5,
      });
    }
  }

  assert.deepEqual(levels, quota.levels);
  assert.deepEqual(locales, quota.locales);
  assert.equal(children, 160);
  assert.equal(inputValidations, 2400);

  return {
    cases: 120,
    childOperations: children,
    cells,
    levels,
    locales,
    routes,
    offlineInputValidations: inputValidations,
    scheduledParents: 1800,
    scheduledChildOperations: 2400,
    expectedRejectionParents: 0,
    plannedAllRequestErrorFloor: 0,
    primaryQualityCandidates: 80,
    onboardingQualityNotApplicable: 40,
    primaryPopulationFrozen: false,
  };
}

export function reviewGate(dataset, review) {
  assert.ok(['PENDING', 'APPROVED', 'NEEDS_REVISION'].includes(review.status));
  assert.equal(review.cases.length, dataset.cases.length);
  unique(
    review.cases.map((row) => row.case_id),
    'Duplicate review case',
  );

  const decisions = new Map(review.cases.map((row) => [row.case_id, row]));

  for (const item of dataset.cases) {
    const row = decisions.get(item.case_id);

    assert.ok(row, 'Missing case review');
    assert.equal(row.case_sha256, hash(JSON.stringify(item)), 'Stale researcher review');
    assert.ok(['PENDING', 'APPROVED', 'NEEDS_REVISION'].includes(row.status));

    if (row.status !== 'PENDING') {
      assert.ok(typeof row.reviewer === 'string' && row.reviewer.trim());
      assert.ok(Number.isFinite(Date.parse(row.reviewed_at)));
    }
  }

  if (review.status === 'APPROVED') {
    assert.ok(typeof review.reviewer === 'string' && review.reviewer.trim());
    assert.ok(Number.isFinite(Date.parse(review.reviewed_at)));
    assert.ok(
      typeof review.family_dependence_decision?.decision === 'string' &&
        review.family_dependence_decision.decision.trim(),
    );
    assert.ok(
      typeof review.family_dependence_decision?.rationale === 'string' &&
        review.family_dependence_decision.rationale.trim(),
    );
  }

  return {
    approvedCases: review.cases.filter((row) => row.status === 'APPROVED').length,
    pendingCases: review.cases.filter((row) => row.status === 'PENDING').length,
    readyForTaskClosure:
      review.status === 'APPROVED' &&
      review.quota_and_extreme_design_approved === true &&
      review.cases.every(
        (row) =>
          row.status === 'APPROVED' &&
          row.ground_truth_approved === true &&
          row.qrels_approved === true &&
          row.split_semantics_approved === true,
      ) &&
      review.family_dependence_decision?.status === 'APPROVED',
  };
}

export async function verifyBindings(manifest) {
  for (const [path, expected] of Object.entries(manifest.files)) {
    assert.equal(hash(await readFile(resolve(path))), expected, `Stale binding: ${path}`);
  }
}

export function auditFamilies(cases) {
  const groups = (key) => {
    const map = new Map();

    for (const item of cases) {
      for (const value of new Set(key(item))) {
        const members = map.get(value) ?? [];

        members.push(item.case_id);
        map.set(value, members);
      }
    }

    return [...map].map(([value, case_ids]) => ({ value, case_ids }));
  };
  const lessons = groups((item) =>
    item.runtime_input.operations[0].payload.context.catalog.map((row) => row.lessonSlug),
  );
  const families = groups((item) => [item.family_id]);
  const skills = groups((item) =>
    item.runtime_input.operations[0].payload.context.catalog.map((row) => row.skillCode),
  );
  const remaining = new Set(cases.map((item) => item.case_id));
  const components = [];

  // Combined lesson tuples can differ while still sharing topics. Expose their transitive clusters.
  while (remaining.size) {
    const members = new Set([remaining.values().next().value]);
    let previous;

    do {
      previous = members.size;

      for (const lesson of lessons) {
        if (lesson.case_ids.some((id) => members.has(id))) {
          lesson.case_ids.forEach((id) => members.add(id));
        }
      }
    } while (members.size !== previous);

    members.forEach((id) => remaining.delete(id));
    components.push([...members].sort());
  }

  const childInputs = new Map();

  for (const item of cases) {
    for (const child of item.runtime_input.operations) {
      const key = semanticKey({ runtime_input: { operations: [child] } });
      const members = childInputs.get(key) ?? [];

      members.push(`${item.case_id}/${child.child_id}`);
      childInputs.set(key, members);
    }
  }

  return {
    status: 'DESCRIPTIVE_PENDING_RESEARCHER_FAMILY_DECISION',
    distinctDeclaredFamilies: families.length,
    distinctLessons: lessons.length,
    distinctSkills: skills.length,
    families,
    sharedLessonGroups: lessons.filter((group) => group.case_ids.length > 1),
    sharedSkillGroups: skills.filter((group) => group.case_ids.length > 1),
    connectedLessonComponents: components,
    duplicateChildSemanticGroups: [...childInputs.values()].filter((members) => members.length > 1),
    interpretation:
      'Shared topics and fixed child inputs are dependence candidates, not proof of duplicate cases. Review all clusters and preregister case/family treatment at EXP-02; 120 case IDs are not 120 independent pedagogical families.',
  };
}

export function auditTextOverlap(cases, pilots) {
  const texts = (items) =>
    items.flatMap((item) =>
      item.runtime_input.operations.flatMap((child) => {
        const payload = child.payload;
        const values =
          child.operation === 'evaluate'
            ? [payload.question.sourceSentence, payload.question.referenceAnswer]
            : child.operation === 'normalize'
              ? [payload.note]
              : child.operation === 'generate'
                ? payload.context.recentMistakes.map((row) => row.summary)
                : [];

        return values.map((value, index) => ({
          case_id: item.case_id,
          operation: child.operation,
          field_index: index,
          text: normalized(value),
        }));
      }),
    );
  const shingles = (value) =>
    new Set(
      Array.from({ length: Math.max(0, value.length - 2) }, (_, index) =>
        value.slice(index, index + 3),
      ),
    );
  const left = texts(cases);
  const right = texts(pilots.flatMap((pilot) => pilot.cases));
  const candidates = new Map();

  for (const main of left) {
    const a = shingles(main.text);

    for (const pilot of right) {
      if (main.operation !== pilot.operation || main.field_index !== pilot.field_index) {
        continue;
      }

      const b = shingles(pilot.text);
      const intersection = [...a].filter((value) => b.has(value)).length;
      const union = a.size + b.size - intersection;
      const similarity = union ? intersection / union : 0;

      if (similarity >= 0.6) {
        const row = {
          main_case: main.case_id,
          pilot_case: pilot.case_id,
          operation: main.operation,
          field_index: main.field_index,
          similarity,
        };

        candidates.set(JSON.stringify(row), row);
      }
    }
  }

  return {
    method:
      'NFKC punctuation/space-insensitive character trigrams, Jaccard >=0.6; same operation/field only',
    semanticIndependenceProven: false,
    limitation:
      'Lexical heuristic only; paraphrases, cross-language equivalents and incidental grammar need researcher review.',
    candidates: [...candidates.values()],
  };
}
