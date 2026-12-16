import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import { Ajv } from 'ajv';
import addFormats from 'ajv-formats';
import { balanceSchedule } from '@exp/schedule';
import { selectReview, type ReviewCase } from '@eval02/sampling';
import { verifyBindings } from '@eval02/package';
import type { Operation, Mode } from '@/shared/operations';
import type { Requests } from '@/contracts/types';

export const root = 'research/experiments/exp-02-v1';
export const currentCandidate = `${root}/candidate-20261216`;
const decisionPath = `${root}/decision-20261216.json`;
const datasetRoot = 'research/datasets/ds-02-v2';
const datasetPath = `${datasetRoot}/main.json`;

interface MainCase {
  readonly case_id: string;
  readonly split: 'main';
  readonly family_id: string;
  readonly runtime_input: {
    readonly operations: readonly {
      readonly operation: Operation;
      readonly corpus_version: string;
      readonly payload: Requests[Operation]['payload'];
    }[];
  };
  readonly evaluation: {
    readonly use_case: ReviewCase['useCase'];
    readonly complexity: ReviewCase['complexity'];
    readonly expected_parent_outcome: string;
    readonly required_operations: readonly Operation[];
  };
}

interface Dataset {
  readonly dataset_version: string;
  readonly cases: readonly MainCase[];
}

export const sha256 = (bytes: string | Buffer): string =>
  createHash('sha256').update(bytes).digest('hex');

async function json(path: string): Promise<unknown> {
  return JSON.parse(await readFile(path, 'utf8')) as unknown;
}

async function gitHead(): Promise<string> {
  const head = (await readFile('.git/HEAD', 'utf8')).trim();

  if (/^[a-f0-9]{40}$/u.test(head)) {
    return head;
  }

  assert.match(head, /^ref: refs\/[a-zA-Z0-9_./-]+$/u);

  const ref = head.slice(5);

  assert.ok(!ref.split('/').includes('..'));

  let commit: string;
  try {
    commit = (await readFile(`.git/${ref}`, 'utf8')).trim();
  } catch (error) {
    if (!(error instanceof Error) || !('code' in error) || error.code !== 'ENOENT') {
      throw error;
    }

    const packed = await readFile('.git/packed-refs', 'utf8');
    commit =
      packed
        .split('\n')
        .find((line) => line.endsWith(` ${ref}`))
        ?.split(' ')[0] ?? '';
  }

  assert.match(commit, /^[a-f0-9]{40}$/u);

  return commit;
}

function object(value: unknown): Record<string, unknown> {
  assert.ok(value !== null && typeof value === 'object' && !Array.isArray(value));

  return value as Record<string, unknown>;
}

async function verifyFileMap(value: unknown): Promise<void> {
  const files = object(value);

  assert.ok(Object.keys(files).length > 0, 'Daftar binding kosong');

  for (const [path, expected] of Object.entries(files)) {
    assert.ok(!path.startsWith('/') && !path.split('/').includes('..'));
    assert.equal(typeof expected, 'string');
    assert.match(String(expected), /^[a-f0-9]{64}$/u);
    assert.equal(sha256(await readFile(path)), expected, `Binding berubah: ${path}`);
  }
}

export async function loadMain(): Promise<Dataset> {
  const raw = await json(datasetPath);
  const schema = object(await json(`${datasetRoot}/dataset.schema.json`));
  const ajv = new Ajv({ strict: true, allErrors: true });
  addFormats.default(ajv);

  for (const name of ['domain', 'contract']) {
    ajv.addSchema(object(await json(`contracts/v1/${name}.schema.json`)));
  }

  const validate = ajv.compile<Dataset>(schema);

  assert.ok(validate(raw), JSON.stringify(validate.errors));

  const manifest = object(await json(`${datasetRoot}/manifest.json`));
  await verifyFileMap(manifest.files);

  const acceptance = object(await json(`${datasetRoot}/acceptance-20261214/decision.json`));
  const review = object(await json(`${datasetRoot}/review.json`));

  assert.equal(manifest.researcher_signoff, 'APPROVED');
  assert.equal(acceptance.status, 'DONE');
  assert.equal(acceptance.dataset_sha256, sha256(await readFile(datasetPath)));
  assert.equal(acceptance.review_sha256, sha256(await readFile(`${datasetRoot}/review.json`)));
  assert.equal(review.status, 'APPROVED');
  assert.equal(object(review.family_dependence_decision).status, 'APPROVED');
  assert.equal(review.quota_and_extreme_design_approved, true);
  assert.ok(Array.isArray(review.cases));
  assert.equal(review.cases.length, 120);

  const reviewRows: Record<string, unknown>[] = review.cases.map(object);

  for (const item of raw.cases) {
    const rows = reviewRows.filter((row) => row.case_id === item.case_id);

    assert.equal(rows.length, 1);

    const row = rows[0];

    assert.ok(row);
    assert.equal(row.status, 'APPROVED');
    assert.equal(row.case_sha256, sha256(JSON.stringify(item)));
    assert.equal(row.ground_truth_approved, true);
    assert.equal(row.qrels_approved, true);
    assert.equal(row.split_semantics_approved, true);
    assert.equal(item.evaluation.expected_parent_outcome, 'DOMAIN_VALID_SUCCESS');
    assert.deepEqual(
      item.runtime_input.operations.map((child) => child.operation),
      item.evaluation.required_operations,
    );
  }

  return raw;
}

function requestId(key: string): string {
  const h = sha256(key);

  return `${h.slice(0, 8)}-${h.slice(8, 12)}-4${h.slice(13, 16)}-8${h.slice(17, 20)}-${h.slice(20, 32)}`;
}

export interface MainSlot {
  readonly parentId: string;
  readonly caseId: string;
  readonly mode: Mode;
  readonly repetition: number;
  readonly operation: Operation;
  readonly corpusVersion: string;
  readonly requestId: string;
  readonly payload: Requests[Operation]['payload'];
}

export function materializeMain(dataset: Dataset, seed: string, runId: string) {
  assert.match(runId, /^[a-zA-Z0-9_-]{1,80}$/u);

  const cases = dataset.cases.map((item) => ({
    caseId: item.case_id,
    split: item.split,
    useCase: item.evaluation.use_case,
    complexity: item.evaluation.complexity,
    operations: item.evaluation.required_operations,
  }));
  const parents = balanceSchedule(cases, 'main', seed);
  const slots: MainSlot[] = [];

  for (const parent of parents) {
    const item = dataset.cases.find((row) => row.case_id === parent.caseId);

    assert.ok(item);

    const parentId = `${parent.caseId}:${parent.mode}:${parent.repetition}`;

    for (const child of item.runtime_input.operations) {
      const id = requestId(JSON.stringify([runId, parentId, child.operation]));
      const payload = structuredClone(child.payload);
      payload.metadata.requestId = id;

      slots.push({
        parentId,
        caseId: parent.caseId,
        mode: parent.mode,
        repetition: parent.repetition,
        operation: child.operation,
        corpusVersion: child.corpus_version,
        requestId: id,
        payload,
      });
    }
  }

  assert.equal(parents.length, 1800);
  assert.equal(slots.length, 2400);
  assert.equal(new Set(slots.map((slot) => slot.requestId)).size, 2400);

  return { cases, parents, slots };
}

export function lessonClusters(dataset: Dataset) {
  const sets = dataset.cases.map(
    (item) =>
      new Set(
        item.runtime_input.operations.flatMap((child) =>
          child.payload.context.catalog.map((entry) => entry.lessonSlug),
        ),
      ),
  );
  const labels = dataset.cases.map((item) => item.case_id);
  let changed = true;

  while (changed) {
    changed = false;

    for (let i = 0; i < sets.length; i++) {
      for (let j = 0; j < i; j++) {
        const a = sets[i];
        const b = sets[j];
        const left = labels[i];
        const right = labels[j];

        assert.ok(a && b && left && right);

        if (left !== right && [...a].some((lesson) => b.has(lesson))) {
          const label = left < right ? left : right;
          labels[i] = label;
          labels[j] = label;
          changed = true;
        }
      }
    }
  }

  return dataset.cases.map((item, index) => ({
    caseId: item.case_id,
    clusterId: `lesson-component:${String(labels[index])}`,
    lessons: [...(sets[index] ?? [])].sort(),
  }));
}

export function lessonComponentAudit(dataset: Dataset) {
  const clusters = lessonClusters(dataset);
  const ids = [...new Set(clusters.map((row) => row.clusterId))].sort();
  const families = new Map<string, Set<string>>();

  for (const item of dataset.cases) {
    const row = clusters.find((entry) => entry.caseId === item.case_id);

    assert.ok(row);

    const components = families.get(item.family_id) ?? new Set<string>();
    components.add(row.clusterId);
    families.set(item.family_id, components);
  }

  assert.ok([...families.values()].every((components) => components.size === 1));

  return ids.map((clusterId) => {
    const caseIds = clusters.filter((row) => row.clusterId === clusterId).map((row) => row.caseId);
    const members = dataset.cases.filter((row) => caseIds.includes(row.case_id));

    return {
      clusterId,
      cases: members.length,
      q4Cases: members.filter((row) => row.evaluation.use_case !== 'ONBOARDING').length,
      q3Cases: members.filter((row) => row.evaluation.use_case === 'ONBOARDING').length,
    };
  });
}

async function inventory(): Promise<Record<string, string>> {
  const paths = new Set([
    'package.json',
    'package-lock.json',
    'tsconfig.json',
    'eslint.config.mjs',
    '.node-version',
    'Dockerfile',
    'PRD.md',
    'ARCHITECTURE.md',
    'TASK_BREAKDOWN.md',
    'docs/Andrian_41522120004_TA_Draft.docx',
    'docs/research/RES-01-protocol.md',
    'docs/research/RES-02-dense-amendment.md',
    'docs/research/RES-03-exp-02-amendment.md',
    'docs/research/EXP-02-analysis-plan.md',
    decisionPath,
    'docs/verification/REVIEW-01-fixes.md',
    'docs/verification/REVIEW-01-fixes-verification.json',
    'research/evaluation/eval-02-closure-20261213/closure.json',
    'research/evaluation/eval-02-closure-audit-20261214/verification.json',
    'research/indexing/data-03-v2/rubric-index-manifest.json',
    'research/indexing/data-03-v2/index-manifest.json',
    'research/indexing/data-03-v2/promotion-acceptance-20261130.json',
    'docs/inference/INF-01-manifest-v3.json',
    'artifacts/exp-01-f4/v3-validation-20261212-01/server-config.json',
    'artifacts/exp-01-f4/v3-validation-20261212-01/environment.json',
    'artifacts/exp-01-f4/v3-validation-20261212-01/plan.json',
    'artifacts/exp-01-f4/v3-validation-20261212-01/manifest.json',
    `${root}/analysis-plan.json`,
  ]);

  for (const directory of [
    'src',
    'configs',
    'contracts/v1',
    'tools/exp-00',
    'tools/exp-02',
    'tools/eval-01',
    'tools/eval-02',
    datasetRoot,
    'research/evaluation/eval-02-v2',
    'research/evaluation/eval-01-v1',
    'research/evaluation/review-01-consumer-v1',
    'research/experiments/exp-01-f4-v2',
    'research/experiments/exp-01-v1',
    'research/corpus/data-01-v3',
    'research/chunking/data-02-v2',
    'research/rubrics/uc-02-v3',
  ]) {
    const entries = await readdir(directory, { recursive: true, withFileTypes: true });

    for (const entry of entries) {
      if (entry.isFile()) {
        paths.add(`${entry.parentPath}/${entry.name}`.replace(`${process.cwd()}/`, ''));
      }
    }
  }

  const result: Record<string, string> = {};

  for (const path of [...paths].sort()) {
    result[path] = sha256(await readFile(path));
  }

  return result;
}

// A candidate records unresolved gates. It is deliberately not a paid-run authorization format.
export async function buildCandidate() {
  await verifyBindings();
  const dataset = await loadMain();
  const analysis = object(await json(`${root}/analysis-plan.json`));
  const decision = object(await json(decisionPath));

  assert.equal(analysis.status, 'PARTIALLY_APPROVED_PENDING_VERIFICATION');
  assert.equal(analysis.researcherDecision, decisionPath);
  assert.equal(decision.status, 'APPROVED_SCOPED_AMENDMENT_NOT_FREEZE');
  assert.equal(object(analysis.primary).eligibilityApproval, 'PROJECT_RESEARCHER_USER_20261216');
  assert.equal(
    object(analysis.onboardingQuality).definitionApproval,
    'PROJECT_RESEARCHER_USER_20261216',
  );
  assert.equal(object(analysis.providerAmendment).hfServedRevisionRequiredForFreeze, false);
  assert.equal(
    object(analysis.operational).cost,
    'OPENAI_LLM_ONLINE_INFERENCE_ONLY_ALL_ACTUAL_ATTEMPTS_ONCE',
  );

  const scheduleSeed = 'exp-02-v1-main-schedule-20261214';
  const runId = 'exp-02-main-candidate-v1';
  const { cases, parents, slots } = materializeMain(dataset, scheduleSeed, runId);
  const reviewPlan = object(await json(`${datasetRoot}/human-review-plan.json`));

  assert.equal(typeof reviewPlan.seed, 'string');
  assert.equal(reviewPlan.dataset_sha256, sha256(await readFile(datasetPath)));

  const reviewUnits = selectReview(cases, 'main', String(reviewPlan.seed));

  assert.deepEqual(reviewUnits, reviewPlan.units);

  const eligible = dataset.cases.filter((row) => row.evaluation.use_case !== 'ONBOARDING');
  const excluded = dataset.cases.filter((row) => row.evaluation.use_case === 'ONBOARDING');
  const clusters = lessonClusters(dataset);

  assert.equal(eligible.length, 80);
  assert.equal(excluded.length, 40);
  assert.equal(new Set(clusters.map((row) => row.clusterId)).size, 11);
  assert.equal(new Set(dataset.cases.map((row) => row.family_id)).size, 45);

  const policy = await json('research/experiments/exp-01-f4-v2/validation-policy-20261212.json');
  const pilotConfigPath = 'artifacts/exp-01-f4/v3-validation-20261212-01/server-config.json';
  const pilotConfig = object(await json(pilotConfigPath));

  assert.deepEqual(pilotConfig.router, policy);

  await verifyFileMap(pilotConfig.files);
  const hfManifest = object(await json('docs/inference/INF-01-manifest-v3.json'));
  const judgeConfig = object(await json('research/evaluation/eval-02-v2/judge-config.json'));
  const calibrationAcceptance = object(
    await json('research/evaluation/eval-02-v2/acceptance-20261213/decision.json'),
  );

  assert.equal(calibrationAcceptance.status, 'DONE');
  assert.equal(calibrationAcceptance.finalCalibrationApproved, true);

  await verifyFileMap(calibrationAcceptance.bindings);
  const index = object(await json('research/indexing/data-03-v2/rubric-index-manifest.json'));

  assert.equal(index.embeddingModelRevision, null, 'Bukti revision berubah; audit versi baru');

  return {
    manifest: {
      version: 'exp-02-candidate-v2',
      task: 'EXP-02',
      status: 'PREPARED_NOT_FROZEN',
      experimentFrozen: false,
      mainExecutionAuthorized: false,
      paidExecutionAuthorized: false,
      frozenAt: null,
      researcherSignoff: null,
      paidScopeBudgetApproval: null,
      researcherDecision: decisionPath,
      researcherDecisionSha256: sha256(await readFile(decisionPath)),
      scopedApprovalsDoNotGrantFreeze: true,
      serviceCommit: await gitHead(),
      sourcePolicy: 'CONTENT_HASHES_AUTHORITATIVE_CANDIDATE_WORKTREE_NOT_A_RELEASE',
      datasetVersion: dataset.dataset_version,
      datasetSha256: sha256(await readFile(datasetPath)),
      analysisPlanSha256: sha256(await readFile(`${root}/analysis-plan.json`)),
      judgeInstrument: 'eval-02-v2',
      providerManifest: 'docs/inference/INF-01-manifest-v3.json',
      providersObserved: {
        documentEmbedding: hfManifest.embedding,
        queryEmbedding: hfManifest.embedding,
        rerank: hfManifest.reranker,
        generatorAndNormalizerRequested: pilotConfig.openAi,
        endpointConfiguration: pilotConfig.providers,
        judge: judgeConfig,
        generationServedRevisionVerifiedForFreeze: false,
        judgeServedRevisionVerifiedForFreeze: false,
        providerFallback: false,
        modeFallback: false,
        hfServedRevisionRequiredForFreeze: false,
        hfRevisionWaiver: decisionPath,
      },
      index,
      routerPolicyCandidate: policy,
      pilotConfigEvidence: pilotConfigPath,
      controlsCandidate: {
        retrievalProfile: 'DENSE',
        sparseEnabled: false,
        fusion: null,
        maxStages: 2,
        maxRewriteCalls: 1,
        rewriteEnabled: false,
        concurrency: 1,
        warmup: 'NONE',
        responseQueryCache: 'OFF',
        providerCache: 'PROVIDER_MANAGED_OBSERVED_IN_USAGE',
        httpRetries: 0,
        providerRetries: 0,
        schemaRetries: 0,
        deadlineMs: 120000,
        topK: 5,
        candidateLimit: 20,
        rerankPoolLimit: 10,
        contextEvidenceCapTokens: 8192,
        maxModelCalls: 72,
      },
      pricing: {
        snapshot: 'configs/pricing/obs-02-v1.json',
        sha256: sha256(await readFile('configs/pricing/obs-02-v1.json')),
        currency: 'USD',
        researchEndpoint: 'OPENAI_LLM_ONLINE_INFERENCE_ONLY',
        researchCostObserved: null,
        excludedFromResearchEndpoint: ['HF', 'DOCUMENT_INDEXING', 'JUDGE', 'HOSTING'],
        hfExactPrice: null,
        totalOnlineCost: null,
        unknownPolicy: 'NULL_KNOWN_SUBTOTAL_AND_COVERAGE_SEPARATE',
        indexingJudgeSeparate: true,
        hostingAllocation: 'OUTSIDE_RESEARCH_COST_ENDPOINT',
      },
      effectiveMainConfig: null,
      indexQueryCompatibilityVerifiedForFreeze: false,
      environment: {
        observedNode: process.version,
        requiredNode: (await readFile('.node-version', 'utf8')).trim(),
        platform: process.platform,
        architecture: process.arch,
        remoteHardware: null,
        remotePrecision: null,
        unobservableReason: 'HF Serverless tidak mengekspos hardware/precision pada bukti smoke.',
      },
      bindings: await inventory(),
    },
    schedule: {
      version: 'exp-02-main-schedule-candidate-v1',
      executable: false,
      runId,
      datasetVersion: dataset.dataset_version,
      seed: scheduleSeed,
      parentCount: parents.length,
      operationCount: slots.length,
      slots,
    },
    populations: {
      status: 'ENDPOINT_DEFINITIONS_APPROVED_OBSERVED_PAIRS_PENDING',
      primaryEligible: eligible.map((row) => row.case_id),
      primaryExcluded: excluded.map((row) => ({
        caseId: row.case_id,
        reason: 'SEPARATE_Q3_ONBOARDING_ENDPOINT_NOT_POOLED_WITH_Q4',
      })),
      onboardingQ3Eligible: excluded.map((row) => row.case_id),
      families: dataset.cases.map((row) => ({ caseId: row.case_id, familyId: row.family_id })),
      lessonClusters: clusters,
      lessonComponentAudit: lessonComponentAudit(dataset),
      lessonLabelPolicy: 'FULL_120_CASE_MAPPING_RETAINED_IN_ENDPOINT_SUBSETS',
      observedCompletePairs: null,
      reviewSeed: reviewPlan.seed,
      reviewUnits,
      reviewParentCount: reviewUnits.length,
      reviewChildCount: reviewUnits.reduce((sum, row) => sum + row.operations.length, 0),
    },
    gates: [
      {
        id: 'G-DATA',
        status: 'PASS',
        evidence: `${datasetRoot}/acceptance-20261214/decision.json`,
        blockers: [],
      },
      {
        id: 'G-PROVIDER',
        status: 'PENDING',
        evidence: 'research/indexing/data-03-v2/rubric-index-manifest.json',
        acceptedExceptions: ['HF_SERVED_REVISION_NOT_REQUIRED_FOR_FREEZE_20261216'],
        blockers: [
          'Kompatibilitas index/query, endpoint/config dan identitas generator/judge untuk freeze masih perlu bukti; pengecualian HF tidak mencakupnya.',
        ],
      },
      {
        id: 'G-RUBRIC',
        status: 'PENDING',
        evidence: `${root}/analysis-plan.json`,
        blockers: [
          'Definisi Q4 primer 80 kasus dan Q3 onboarding terpisah 40 kasus disetujui; agregasi/applicability Q3 serta consumer main belum diverifikasi.',
        ],
      },
      {
        id: 'G-JUDGE',
        status: 'PENDING',
        evidence: 'research/evaluation/eval-02-closure-20261213/closure.json',
        blockers: [
          'Keputusan pemakaian enam komponen ICC rendah/12 kelompok NE serta kapasitas manual belum disahkan; satu N/A tidak memerlukan manual.',
          'Reliabilitas Q3 onboarding perlu dihitung dari rating pilot yang tersedia dan diaudit pada main; penerimaan Q4 tidak diwariskan.',
        ],
      },
      {
        id: 'G-PILOT',
        status: 'PENDING',
        evidence: 'research/experiments/exp-01-f4-v2/calibration-final-acceptance-20261212.json',
        blockers: [
          'Policy pilot diterima; effective main config dan bukti penggunaan policy terpilih belum diikat/dry-run.',
        ],
      },
      {
        id: 'G-ANALYSIS',
        status: 'PENDING',
        evidence: `${root}/analysis-plan.json`,
        blockers: [
          'Arah primer kelompok lesson disetujui; pemetaan 11 kelompok tersedia, asumsi independensi/simetri-exchangeability serta effect/CI memerlukan sign-off dan implementasi numerik belum diverifikasi.',
        ],
      },
      {
        id: 'G-RUNTIME',
        status: 'PENDING',
        evidence: 'docs/verification/REVIEW-01-fixes-verification.json',
        blockers: [
          'Review/pilot selesai; consumer ini membentuk jadwal offline, runner/evaluator main v2 dan replay/reconciliation end-to-end main belum diverifikasi.',
          'Environment teramati Node 24.22.1 berbeda dari pin 24.22.3; environment main belum dibekukan/diverifikasi.',
        ],
      },
      {
        id: 'G-FREEZE',
        status: 'PENDING',
        evidence: null,
        blockers: ['Sign-off manifest, cohort, scope dan budget main berbayar belum tersedia.'],
      },
    ],
  };
}

export async function writeCandidate(directory: string): Promise<void> {
  const candidate = await buildCandidate();
  await mkdir(directory, { recursive: false, mode: 0o700 });

  for (const [name, value] of Object.entries(candidate)) {
    await writeFile(resolve(directory, `${name}.json`), JSON.stringify(value, null, 2) + '\n', {
      flag: 'wx',
    });
  }
}

export async function verifyCandidate(
  directory: string,
): Promise<ReturnType<typeof buildCandidate> extends Promise<infer T> ? T : never> {
  const expected = await buildCandidate();

  for (const [name, value] of Object.entries(expected)) {
    assert.ok(
      isDeepStrictEqual(await json(resolve(directory, `${name}.json`)), value),
      `Kandidat/binding berubah: ${name}; buat versi baru`,
    );
  }

  return expected;
}

export function assertFrozen(): never {
  throw new Error(
    'EXP-02 PREPARED_NOT_FROZEN: kandidat offline tidak mengotorisasi main. Tutup delapan gate, sign-off dan scope/budget pada versi freeze baru.',
  );
}
