import assert from 'node:assert/strict';
import { scoreAssessment } from '@/modules/rag/application/generation/grading';
import {
  complexities,
  inspectInput,
  materialize,
  modes,
  semanticKey,
  serializedHttp,
  useCases,
} from '../ds-02/dataset.mjs';
import { runtimeScope, schedule } from './revision.mjs';

function unique(values, message) {
  assert.equal(new Set(values).size, values.length, message);
}

export function auditDataset(dataset, inputs, universes, quota) {
  const sources = new Map(inputs.sources.map((row) => [row.source_id, row]));
  const scopes = new Map(universes.entries.map((row) => [`${row.case_id}/${row.operation}`, row]));
  const cells = {};
  const routes = { FAST: 0, DEEP: 0 };
  const levels = {};
  const locales = {};
  const gains = { 0: 0, 1: 0, 2: 0 };
  let validations = 0;
  let children = 0;

  assert.equal(dataset.cases.length, 120);
  assert.equal(scopes.size, 160);
  unique(
    dataset.cases.map((row) => row.case_id),
    'Duplicate case ID',
  );
  unique(
    dataset.cases.map((row) => row.profile_id),
    'Duplicate profile',
  );
  unique(
    dataset.cases.map((row) => row.semantic_signature),
    'Duplicate signature',
  );
  unique(dataset.cases.map(semanticKey), 'Duplicate semantics');
  assert.equal(universes.status, 'COMPLETE_PROPOSALS_NOT_HUMAN_VALIDATED');

  for (const item of dataset.cases) {
    const e = item.evaluation;
    const operations =
      e.use_case === 'ONBOARDING'
        ? ['normalize', 'recommend']
        : e.use_case === 'PRACTICE_GENERATION'
          ? ['generate']
          : ['evaluate'];
    const key = `${e.use_case}/${e.complexity}`;
    cells[key] ??= { total: 0, JLPT_N5: 0, JLPT_N4: 0, en: 0, id: 0 };

    for (const value of ['total', e.level, e.locale]) cells[key][value]++;

    levels[e.level] = (levels[e.level] ?? 0) + 1;
    locales[e.locale] = (locales[e.locale] ?? 0) + 1;

    assert.equal(item.split, 'main');
    assert.equal(item.provenance.personal_data, false);
    assert.deepEqual(e.required_operations, operations);
    assert.deepEqual(e.dependency_plan.order, operations);
    assert.equal(e.dependency_plan.execution, 'SEQUENTIAL_ALWAYS');
    assert.equal(e.dependency_plan.input_binding, 'FIXED_INPUTS_NO_CHAINING');
    assert.equal(e.expected_parent_outcome, 'DOMAIN_VALID_SUCCESS');
    assert.equal(e.primary_eligible, e.use_case !== 'ONBOARDING');
    assert.deepEqual(
      item.runtime_input.operations.map((row) => row.operation),
      operations,
    );
    assert.deepEqual(
      e.operations.map((row) => row.child_id),
      operations,
    );
    assert.deepEqual(
      e.references.map((row) => row.operation),
      operations,
    );

    for (const [index, child] of item.runtime_input.operations.entries()) {
      const label = e.operations[index];
      const ref = e.references[index].reference;
      const context = child.payload.context;

      assert.equal(child.child_id, child.operation);
      assert.equal(child.corpus_version, 'uc-02-rubric-v3');
      assert.equal(context.targetLevel, e.level);
      assert.ok(Object.values(child.payload.language).every((value) => value === e.locale));
      assert.equal(label.expected_outcome, 'DOMAIN_VALID_SUCCESS');
      assert.equal(label.error_code, null);
      assert.ok(['FAST', 'DEEP'].includes(label.expected_route));

      for (const skill of context.catalog) {
        assert.ok(
          inputs.sources.some(
            (s) =>
              s.source_table === 'skills' &&
              s.ingestion_eligible &&
              s.published &&
              s.skill_codes.includes(skill.skillCode) &&
              s.lesson_slug === skill.lessonSlug &&
              s.unit_slug === skill.unitSlug &&
              s.track_slug === skill.trackSlug &&
              `JLPT_${s.jlpt_level}` === e.level &&
              s.locale.toLowerCase() === e.locale,
          ),
          `Unknown catalog: ${skill.skillCode}`,
        );
      }

      const actual = runtimeScope(item, child, inputs.chunks, inputs.rubric);
      const scope = scopes.get(`${item.case_id}/${child.operation}`);

      assert.ok(scope, 'Missing universe');
      assert.deepEqual(scope.filter, actual.filter, 'Runtime filter drift');
      assert.deepEqual(scope.eligible_chunk_ids, actual.chunks.map((row) => row.chunkId).sort());
      assert.deepEqual(scope.universe_source_ids, actual.sourceIds, 'Universe drift');
      unique(
        label.qrels.map((row) => row.evidence_id),
        'Duplicate judgment',
      );
      assert.deepEqual(
        label.qrels.map((row) => row.evidence_id).sort(),
        actual.sourceIds,
        'Incomplete/outside qrels',
      );
      assert.equal(scope.source_count, actual.sourceIds.length);
      assert.equal(scope.judgment_count, label.qrels.length);
      assert.equal(scope.positive_count, label.qrels.filter((row) => row.gain > 0).length);
      assert.equal(scope.zero_count, label.qrels.filter((row) => row.gain === 0).length);
      assert.equal(scope.status, 'COMPLETE_PROPOSAL_PENDING_RESEARCHER');
      assert.equal(scope.excluded_official_guidance, true);
      assert.equal(scope.unlisted_gain, null);
      assert.equal(scope.unlisted_status, 'UNJUDGED');

      for (const qrel of label.qrels) {
        const source = sources.get(qrel.evidence_id);

        assert.ok(source?.ingestion_eligible && source.published, 'Ineligible qrel');
        assert.ok([0, 1, 2].includes(qrel.gain));
        assert.ok(qrel.reason.trim().length > 30, 'Missing semantic reason');

        gains[qrel.gain]++;
      }

      assert.ok(
        label.qrels.some((row) => row.gain > 0),
        'No relevant evidence',
      );

      if (child.operation === 'evaluate') {
        const score = scoreAssessment(ref.assessment);

        assert.equal(ref.expected_numeric_score, score.numericScore);
        assert.equal(ref.expected_is_correct, score.isCorrect);
        assert.equal(child.payload.question.promptLanguage, e.locale.toUpperCase());
        assert.equal(label.guidance_ref, `free-response-general-${e.locale}`);
        assert.ok(
          label.qrels.every(
            (row) => sources.get(row.evidence_id).locale === e.locale.toUpperCase(),
          ),
        );
      }

      if (child.operation === 'recommend') {
        assert.ok(!Object.hasOwn(child.payload, 'note'));
        assert.deepEqual(
          context,
          item.runtime_input.operations[0].payload.context,
          'Hidden chaining',
        );
        assert.ok(
          ref.allowed_lesson_slugs.every((slug) =>
            context.catalog.some((row) => row.lessonSlug === slug),
          ),
        );
        assert.ok(ref.allowed_difficulty_bands.includes(ref.difficulty_band));
      }

      for (const mode of modes) {
        for (let repetition = 1; repetition <= 5; repetition++) {
          const request = materialize(item, child.child_id, { ...schedule, mode, repetition });

          assert.equal(
            inspectInput(child.operation, request, schedule.nowMs),
            null,
            `${item.case_id}/${child.operation}/${mode}/${repetition}`,
          );

          serializedHttp(child.operation, request);
          validations++;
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
  assert.equal(validations, 2400);

  return {
    cases: 120,
    childOperations: children,
    cells,
    levels,
    locales,
    routes,
    qrelsJudgments: Object.values(gains).reduce((n, v) => n + v, 0),
    gains,
    offlineInputValidations: validations,
    scheduledParents: 1800,
    scheduledChildOperations: 2400,
    primaryQualityCandidates: 80,
    onboardingQualityNotApplicable: 40,
    primaryPopulationFrozen: false,
  };
}
