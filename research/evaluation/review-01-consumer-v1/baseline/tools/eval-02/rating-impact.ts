import { isDeepStrictEqual } from 'node:util';
import { qualityComponents, type QualityComponent } from '@eval/quality';
import { parseHumanSheet, type HumanSheet } from '@eval02/human-rating';
import { hash } from '@eval02/package';
import { alignReviewPacket } from '@eval02/realignment';

export type AuditCategory = 'RETAINABLE' | 'CONFIRM' | 'REVISE';
export type HumanChild = HumanSheet['reviews'][number]['children'][number];
export type SourceAssessment = Pick<HumanChild, 'ratings' | 'rationale' | 'claims' | 'notes'>;

export interface AuditOverride {
  readonly sourceReviewId: string;
  readonly operation: string;
  readonly component: QualityComponent;
  readonly category: 'REVISE';
  readonly ruleId: string;
  readonly sourceRationaleSha256: string;
  readonly reason: string;
}

export interface ImpactDecision {
  readonly category: AuditCategory;
  readonly ruleId: string;
  readonly reason: string;
}

export interface ImpactRow extends ImpactDecision {
  readonly actionId: string;
  readonly reviewId: string;
  readonly operation: HumanChild['operation'];
  readonly component: QualityComponent;
  readonly sourceReviewId: string;
  readonly sourceRating: HumanChild['ratings'][QualityComponent];
  readonly sourceRationale: string;
}

export interface IdentityPair {
  readonly sourceReviewId: string;
  readonly targetReviewId: string;
  readonly operation: HumanChild['operation'];
}

function object(raw: unknown): Record<string, unknown> {
  if (raw === null || typeof raw !== 'object' || Array.isArray(raw)) {
    throw new Error('Data audit harus object');
  }

  return raw as Record<string, unknown>;
}

function decision(category: AuditCategory, ruleId: string, reason: string): ImpactDecision {
  return { category, ruleId, reason };
}

export function classifyHumanRating(
  sourceReviewId: string,
  child: HumanChild,
  component: QualityComponent,
  overrides: readonly AuditOverride[],
): ImpactDecision {
  if (!child.packet) {
    throw new Error('Unavailable output tidak mempunyai rating semantik untuk diaudit');
  }

  const rating = child.ratings[component];
  const rationale = child.rationale[component];
  const packet = child.packet;
  const ordinal = ['REMEDIAL', 'STANDARD', 'STRETCH'];
  const override = overrides.find(
    (row) =>
      row.sourceReviewId === sourceReviewId &&
      row.operation === child.operation &&
      row.component === component,
  );

  if (override) {
    if (hash(rationale) !== override.sourceRationaleSha256) {
      throw new Error('Rationale override berubah; audit manual perlu versi baru');
    }

    return decision(override.category, override.ruleId, override.reason);
  }

  if (!rationale.trim()) {
    return decision(
      'CONFIRM',
      'SOURCE_RATIONALE_INSUFFICIENT',
      'Alasan v1 belum cukup untuk menunjukkan kesesuaian dengan kriteria v2.',
    );
  }

  if (component === 'faithfulness') {
    if (child.operation === 'generate') {
      return decision(
        'REVISE',
        'GENERATE_CLAIM_UNIT_AND_SUPPORT',
        'Inventaris v1 memasukkan label/struktur atau mendukung band dari kesamaan label request. V2 memisahkan struktur dari proposisi dan menilai klaim tuntutan aktual. Periksa inventaris serta dasar dukungan sebelum menghitung ulang rasio; angka akhir belum ditentukan.',
      );
    }

    if (child.operation === 'recommend') {
      return decision(
        'REVISE',
        'RECOMMEND_TUPLE_AND_TYPE_INVENTORY',
        'Inventaris v1 menghitung track/unit/lesson secara terpisah dan enum tipe sebagai klaim. V2 memakai satu relasi tuple, pemetaan target tersendiri dan tidak menghitung enum struktural mandiri. Inventaris dan rasio harus diperiksa ulang walaupun nilai akhirnya mungkin tetap sama.',
      );
    }

    if (child.operation === 'evaluate') {
      return decision(
        'CONFIRM',
        'EVALUATE_ENTAILMENT_REVIEW',
        'Konfirmasi setiap proposisi grading/feedback terhadap evidence lokal dan batas inferensi v2. Kebenaran Jepang atau reference saja tidak membuktikan dukungan generator; inventaris lama tersedia sebagai bahan awal.',
      );
    }

    const claims = object(packet.domainOutput).suggestedKnownSkillClaims;

    if (!Array.isArray(claims)) {
      throw new Error('Normalize tanpa daftar kandidat klaim');
    }

    if (claims.length === 0 && child.claims.length === 0 && rating.status === 'NOT_EVALUABLE') {
      return decision(
        'RETAINABLE',
        'EMPTY_NORMALIZE_FAITHFULNESS_NE',
        'Output kosong dan inventaris kosong tetap NE menurut aturan no-assessable-claims yang tidak berubah; tidak diubah menjadi satu.',
      );
    }

    const split = claims.every(
      (_item, index) =>
        child.claims.some(
          (claim) => claim.outputPointer === `/suggestedKnownSkillClaims/${index}/skillCode`,
        ) &&
        child.claims.some(
          (claim) => claim.outputPointer === `/suggestedKnownSkillClaims/${index}/confidence`,
        ),
    );

    if (!split || child.claims.length !== 2 * claims.length) {
      return decision(
        'REVISE',
        'NORMALIZE_SPLIT_SKILL_CONFIDENCE',
        'Inventaris v1 menggabungkan pemetaan skill dan confidence. V2 mewajibkan dua proposisi terpisah per kandidat; pecah klaim dan periksa dukungan masing-masing sebelum menghitung rasio.',
      );
    }

    if (
      child.claims.some(
        (claim) => claim.outputPointer.endsWith('/confidence') && claim.verdict !== 'SUPPORTED',
      )
    ) {
      const candidateCodes = claims.map((item: unknown) => object(item).skillCode);
      const expected = object(
        object(packet.evaluatorReference).reference,
      ).expected_claim_skill_codes;

      if (
        Array.isArray(expected) &&
        expected.length > 0 &&
        candidateCodes.every((code) => expected.includes(code))
      ) {
        return decision(
          'CONFIRM',
          'NORMALIZE_CONFIDENCE_SUPPORT',
          'Inventaris sudah terpisah, tetapi dasar menolak confidence perlu dikonfirmasi: rentang valid bukan bukti dukungan dan v2 tidak menetapkan satu angka confidence ideal atau field alasan tambahan.',
        );
      }
    }

    return decision(
      'RETAINABLE',
      'NORMALIZE_ATOMIC_INVENTORY_COMPATIBLE',
      'Inventaris v1 sudah memisahkan skill dan confidence; note, evidence dan aturan pemetaan yang digunakan tetap sama. Skor, alasan dan inventaris dipertahankan sebagai satu paket asal.',
    );
  }

  if (child.operation === 'recommend' && component === 'difficulty_fit') {
    const outputBand = object(packet.domainOutput).difficultyBand;
    const referenceBand = object(object(packet.evaluatorReference).reference).difficulty_band;
    const outputIndex = ordinal.indexOf(String(outputBand));
    const referenceIndex = ordinal.indexOf(String(referenceBand));

    if (outputIndex < 0 || referenceIndex < 0) {
      return decision(
        'CONFIRM',
        'RECOMMEND_DIFFICULTY_BASIS_MISSING',
        'Band output atau band acuan belum tersedia untuk menerapkan patokan v2.',
      );
    }

    const distance = Math.abs(outputIndex - referenceIndex);
    const valueByDistance = [1, 0.5, 0];

    if (rating.status !== 'OK' || rating.value !== valueByDistance[distance]) {
      return decision(
        'REVISE',
        'RECOMMEND_DIFFICULTY_ANCHOR_CONFLICT',
        `Band output ${String(outputBand)} dan acuan ${String(referenceBand)} berjarak ${distance}; penerapan anchor v1 berbeda dari aturan ordinal v2. Peneliti menetapkan rating baru setelah meninjau aturan tersebut.`,
      );
    }

    if (/\b(alasan|penjelasan)\b/iu.test(rationale) || !rationale.includes(String(referenceBand))) {
      return decision(
        'CONFIRM',
        'RECOMMEND_DIFFICULTY_RATIONALE',
        'Angka v1 sesuai jarak band v2, tetapi alasan lama masih menyebut penjelasan/alasan output atau belum menjelaskan acuan band. Konfirmasi angka dan sesuaikan dasar penilaiannya; DTO tidak menyediakan alasan tertulis.',
      );
    }

    return decision(
      'RETAINABLE',
      'RECOMMEND_DIFFICULTY_SAME_BASIS',
      'Band output, acuan dan alasan v1 sesuai patokan ordinal v2 tanpa menuntut field tambahan.',
    );
  }

  if (child.operation === 'recommend' && component === 'response_relevancy' && rating.value !== 1) {
    return /requirements|reference/iu.test(rationale) &&
      /penjelas|alasan|menjelask/iu.test(rationale)
      ? decision(
          'REVISE',
          'RECOMMEND_NO_PROSE_PENALTY',
          'Pengurangan relevansi v1 secara eksplisit menuntut penjelasan prioritas pada output. Tuntutan itu dihapus pada v2 karena DTO tidak menyediakan alasan; nilai kembali relevansi tuple tanpa penalti tersebut.',
        )
      : decision(
          'CONFIRM',
          'RECOMMEND_RELEVANCY_OTHER_DEFECT',
          'Kekurangan relevansi tidak dapat dipastikan berasal dari tuntutan prose; periksa bagian yang masih bermasalah menurut v2.',
        );
  }

  if (child.operation === 'normalize') {
    if (
      (component === 'answer_correctness' || component === 'profile_alignment') &&
      rating.value === 0.5
    ) {
      return decision(
        'CONFIRM',
        'NORMALIZE_PARTIAL_SEVERITY',
        'Konfirmasi apakah kekurangan v1 merupakan kelalaian/pemetaan yang nyata atau tuntutan confidence/alasan tambahan. Tidak ada nilai confidence exact-match pada v2.',
      );
    }

    if (component === 'response_relevancy' && rating.value !== 1) {
      return decision(
        'CONFIRM',
        'NORMALIZE_RELEVANCY_VS_CORRECTNESS',
        'Periksa dasar skor relevansi secara terpisah dari kesalahan pemetaan. Tetap membahas note tidak otomatis cukup, tetapi kesalahan correctness juga tidak otomatis menjadi nol pada relevansi.',
      );
    }

    if (component === 'profile_alignment') {
      const actual = object(packet.domainOutput).suggestedKnownSkillClaims;
      const expected = object(
        object(packet.evaluatorReference).reference,
      ).expected_claim_skill_codes;

      if (
        Array.isArray(actual) &&
        Array.isArray(expected) &&
        actual.length > 0 &&
        expected.length === 0
      ) {
        return decision(
          'CONFIRM',
          'NORMALIZE_PROFILE_VS_DRAFT_STATE',
          'Output menambahkan kandidat ketika acuan tidak memuat klaim positif. Konfirmasi keselarasan isi dengan note; sifat draft dan tidak menulis state saja tidak membuktikan seluruh profil selaras.',
        );
      }
    }
  }

  if (child.operation === 'generate' && component === 'syllabus_compliance' && rating.value !== 1) {
    return decision(
      'CONFIRM',
      'SYLLABUS_SCOPE_VS_TARGET_SCOPE',
      'Periksa apakah pelanggaran menyangkut cakupan katalog resmi atau hanya target/reference yang lebih sempit. V2 membedakan syllabus compliance dari target adherence.',
    );
  }

  return decision(
    'RETAINABLE',
    'SAME_CRITERION_SOURCE_RATIONALE',
    'Definisi komponen dan data yang menjadi dasar tidak berubah; alasan manusia v1 sudah menjelaskan pemenuhan atau kekurangan yang relevan. Skor dan alasan asal dapat dibawa sebagai usulan tanpa penilaian numerik baru oleh agent.',
  );
}

export function buildHumanImpactAudit(
  sourceRaw: unknown,
  targetRaw: unknown,
  pairs: readonly IdentityPair[],
  overlay: unknown,
  overrides: readonly AuditOverride[],
) {
  const source = parseHumanSheet(sourceRaw);
  const target = parseHumanSheet(targetRaw);
  const rows: ImpactRow[] = [];
  const sourceAssessments: Record<string, SourceAssessment> = {};
  const working = structuredClone(target);
  const pairKey = (reviewId: string, operation: string) => `${reviewId}-${operation}`;
  const pairKeys = pairs.map((pair) => pairKey(pair.targetReviewId, pair.operation));

  if (
    target.humanRaterId !== null ||
    target.frozenAt !== null ||
    target.reviews.some((review) =>
      review.children.some(
        (child) =>
          child.claims.length > 0 ||
          Object.values(child.ratings).some((rating) => rating.value !== null),
      ),
    )
  ) {
    throw new Error('Audit hanya boleh menyiapkan salinan baru dari template v2 kosong');
  }

  if (
    pairs.length !== 96 ||
    new Set(pairKeys).size !== 96 ||
    new Set(pairs.map((pair) => pairKey(pair.sourceReviewId, pair.operation))).size !== 96
  ) {
    throw new Error('Join audit harus mencakup 96 slot unik pada kedua versi');
  }

  for (const review of working.reviews) {
    for (const child of review.children) {
      const pair = pairs.find(
        (item) => item.targetReviewId === review.reviewId && item.operation === child.operation,
      );
      const old = source.reviews
        .find((item) => item.reviewId === pair?.sourceReviewId)
        ?.children.find((item) => item.operation === child.operation);

      if (
        !pair ||
        !old ||
        child.packetStatus !== old.packetStatus ||
        Boolean(child.packet) !== Boolean(old.packet)
      ) {
        throw new Error('Slot sumber/tujuan tidak cocok');
      }

      if (!child.packet || !old.packet) {
        continue;
      }

      if (
        !isDeepStrictEqual(child.packet, {
          ...alignReviewPacket(old.packet, overlay),
          reviewId: review.reviewId,
        })
      ) {
        throw new Error('Input/output/evidence/reference di luar overlay berubah');
      }

      sourceAssessments[pairKey(review.reviewId, child.operation)] = structuredClone({
        ratings: old.ratings,
        rationale: old.rationale,
        claims: old.claims,
        notes: old.notes,
      });

      for (const component of qualityComponents) {
        const item: ImpactRow = {
          actionId: `${pairKey(review.reviewId, child.operation)}:${component}`,
          reviewId: review.reviewId,
          operation: child.operation,
          component,
          sourceReviewId: pair.sourceReviewId,
          sourceRating: old.ratings[component],
          sourceRationale: old.rationale[component],
          ...classifyHumanRating(pair.sourceReviewId, old, component, overrides),
        };
        rows.push(item);

        if (item.category === 'RETAINABLE') {
          // Original values are copied verbatim as proposals, never authored by the audit.
          Object.assign(child.ratings, { [component]: structuredClone(old.ratings[component]) });
          Object.assign(child.rationale, { [component]: old.rationale[component] });

          if (component === 'faithfulness') {
            Object.assign(child, { claims: structuredClone(old.claims) });
          }
        }
      }
    }
  }

  return { rows, working, sourceAssessments };
}
