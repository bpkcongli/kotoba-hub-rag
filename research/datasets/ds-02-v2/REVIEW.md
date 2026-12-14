# DS-02 v2: review 120 kartu yang direvisi

**Status final, 14 Desember 2026: DS-02 DONE; 120 APPROVED, nol PENDING.** Peneliti menyetujui family dan kuota/desain ekstrem melalui [acceptance](acceptance-20261214/decision.json). [Review final](review.json) adalah acuan keputusan; [laporan penutupan](../../../docs/research/DS-02-closure.md) memuat batas dan handoff. Kartu serta uraian authoring berikut mempertahankan status historis sebelum acceptance. Dataset belum freeze dan main belum diotorisasi.

Status terbaru, 14 Desember 2026: **103 APPROVED, 17 PENDING review ulang qrels**, belum freeze. [Laporan revisi qrels](../../../docs/research/DS-02-v2-qrels-revision.md). Review ADR v2 sebelum revisi disalin utuh ke [qrels-review-before-revision.json](qrels-review-before-revision.json); seluruh 47 koreksi ADR dan 28 koreksi sumber setara tercatat pada [qrels-revision.json](qrels-revision.json). Approval ground truth dan split diteruskan karena kontennya tetap; qrels yang berubah belum disetujui otomatis. Keputusan kuota/desain ekstrem dan family masih pending.

Kartu yang perlu dibuka kembali:

- [main-001](review-cards/main-001.md), [main-005](review-cards/main-005.md), [main-021](review-cards/main-021.md), [main-027](review-cards/main-027.md), [main-029](review-cards/main-029.md), [main-038](review-cards/main-038.md).
- [main-043](review-cards/main-043.md), [main-044](review-cards/main-044.md), [main-046](review-cards/main-046.md), [main-047](review-cards/main-047.md), [main-063](review-cards/main-063.md), [main-071](review-cards/main-071.md), [main-072](review-cards/main-072.md), [main-080](review-cards/main-080.md).
- [main-093](review-cards/main-093.md), [main-110](review-cards/main-110.md), [main-117](review-cards/main-117.md).

[Laporan authoring awal v2](../../../docs/research/DS-02-v2-revision.md) dan review ADR v1 pada [prior-review.json](prior-review.json) dipertahankan sebagai riwayat; respons per kasus ada pada [revisions.json](revisions.json).

Qrels mencakup seluruh sumber dari chunk eligible sesuai filter runtime. Semua gain termasuk 0 memiliki alasan usulan; kelengkapan teknis tidak mengesahkan relevansinya. Delapan tambahan ADR di luar filter evaluate disimpan pada kartu, sesuai keputusan pengguna untuk mempertahankan filter. Tidak ada inference atau mutasi database.

Periksa ground truth, setiap gain, kompleksitas/route, dan split semantics. Mulai dari kartu, buka teks gain 0 pada [SOURCES.md](SOURCES.md), lalu isi [review.json](review.json). Approval v1 tidak dibawa ke v2. Jalankan npm run ds02:v2:check setelah anotasi.

Persetujuan global memerlukan 120 keputusan, kuota locale/desain ekstrem dan keputusan family dengan rationale. Review 120 kartu ini adalah review dataset sebelum main. [Sampling 20%](human-review-plan.json) tetap rencana 360 parent/480 child keluaran main, tanpa rating.

- [main-001](review-cards/main-001.md): PRACTICE_GENERATION/SIMPLE, JLPT_N5/en
- [main-002](review-cards/main-002.md): PRACTICE_GENERATION/SIMPLE, JLPT_N5/id
- [main-003](review-cards/main-003.md): PRACTICE_GENERATION/SIMPLE, JLPT_N5/en
- [main-004](review-cards/main-004.md): PRACTICE_GENERATION/SIMPLE, JLPT_N5/id
- [main-005](review-cards/main-005.md): PRACTICE_GENERATION/SIMPLE, JLPT_N5/en
- [main-006](review-cards/main-006.md): PRACTICE_GENERATION/SIMPLE, JLPT_N4/id
- [main-007](review-cards/main-007.md): PRACTICE_GENERATION/SIMPLE, JLPT_N4/en
- [main-008](review-cards/main-008.md): PRACTICE_GENERATION/SIMPLE, JLPT_N4/id
- [main-009](review-cards/main-009.md): PRACTICE_GENERATION/SIMPLE, JLPT_N4/en
- [main-010](review-cards/main-010.md): PRACTICE_GENERATION/SIMPLE, JLPT_N4/id
- [main-011](review-cards/main-011.md): PRACTICE_GENERATION/COMPLEX, JLPT_N5/id
- [main-012](review-cards/main-012.md): PRACTICE_GENERATION/COMPLEX, JLPT_N5/en
- [main-013](review-cards/main-013.md): PRACTICE_GENERATION/COMPLEX, JLPT_N5/id
- [main-014](review-cards/main-014.md): PRACTICE_GENERATION/COMPLEX, JLPT_N5/en
- [main-015](review-cards/main-015.md): PRACTICE_GENERATION/COMPLEX, JLPT_N5/id
- [main-016](review-cards/main-016.md): PRACTICE_GENERATION/COMPLEX, JLPT_N4/en
- [main-017](review-cards/main-017.md): PRACTICE_GENERATION/COMPLEX, JLPT_N4/id
- [main-018](review-cards/main-018.md): PRACTICE_GENERATION/COMPLEX, JLPT_N4/en
- [main-019](review-cards/main-019.md): PRACTICE_GENERATION/COMPLEX, JLPT_N4/id
- [main-020](review-cards/main-020.md): PRACTICE_GENERATION/COMPLEX, JLPT_N4/en
- [main-021](review-cards/main-021.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N5/en
- [main-022](review-cards/main-022.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N5/id
- [main-023](review-cards/main-023.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N5/en
- [main-024](review-cards/main-024.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N5/id
- [main-025](review-cards/main-025.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N5/en
- [main-026](review-cards/main-026.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N4/id
- [main-027](review-cards/main-027.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N4/en
- [main-028](review-cards/main-028.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N4/id
- [main-029](review-cards/main-029.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N4/en
- [main-030](review-cards/main-030.md): PRACTICE_GENERATION/AMBIGUOUS, JLPT_N4/id
- [main-031](review-cards/main-031.md): PRACTICE_GENERATION/EXTREME, JLPT_N5/id
- [main-032](review-cards/main-032.md): PRACTICE_GENERATION/EXTREME, JLPT_N5/en
- [main-033](review-cards/main-033.md): PRACTICE_GENERATION/EXTREME, JLPT_N5/id
- [main-034](review-cards/main-034.md): PRACTICE_GENERATION/EXTREME, JLPT_N5/en
- [main-035](review-cards/main-035.md): PRACTICE_GENERATION/EXTREME, JLPT_N5/id
- [main-036](review-cards/main-036.md): PRACTICE_GENERATION/EXTREME, JLPT_N4/en
- [main-037](review-cards/main-037.md): PRACTICE_GENERATION/EXTREME, JLPT_N4/id
- [main-038](review-cards/main-038.md): PRACTICE_GENERATION/EXTREME, JLPT_N4/en
- [main-039](review-cards/main-039.md): PRACTICE_GENERATION/EXTREME, JLPT_N4/id
- [main-040](review-cards/main-040.md): PRACTICE_GENERATION/EXTREME, JLPT_N4/en
- [main-041](review-cards/main-041.md): ANSWER_EVALUATION/SIMPLE, JLPT_N5/id
- [main-042](review-cards/main-042.md): ANSWER_EVALUATION/SIMPLE, JLPT_N5/en
- [main-043](review-cards/main-043.md): ANSWER_EVALUATION/SIMPLE, JLPT_N5/id
- [main-044](review-cards/main-044.md): ANSWER_EVALUATION/SIMPLE, JLPT_N5/en
- [main-045](review-cards/main-045.md): ANSWER_EVALUATION/SIMPLE, JLPT_N5/id
- [main-046](review-cards/main-046.md): ANSWER_EVALUATION/SIMPLE, JLPT_N4/en
- [main-047](review-cards/main-047.md): ANSWER_EVALUATION/SIMPLE, JLPT_N4/id
- [main-048](review-cards/main-048.md): ANSWER_EVALUATION/SIMPLE, JLPT_N4/en
- [main-049](review-cards/main-049.md): ANSWER_EVALUATION/SIMPLE, JLPT_N4/id
- [main-050](review-cards/main-050.md): ANSWER_EVALUATION/SIMPLE, JLPT_N4/en
- [main-051](review-cards/main-051.md): ANSWER_EVALUATION/COMPLEX, JLPT_N5/en
- [main-052](review-cards/main-052.md): ANSWER_EVALUATION/COMPLEX, JLPT_N5/id
- [main-053](review-cards/main-053.md): ANSWER_EVALUATION/COMPLEX, JLPT_N5/en
- [main-054](review-cards/main-054.md): ANSWER_EVALUATION/COMPLEX, JLPT_N5/id
- [main-055](review-cards/main-055.md): ANSWER_EVALUATION/COMPLEX, JLPT_N5/en
- [main-056](review-cards/main-056.md): ANSWER_EVALUATION/COMPLEX, JLPT_N4/id
- [main-057](review-cards/main-057.md): ANSWER_EVALUATION/COMPLEX, JLPT_N4/en
- [main-058](review-cards/main-058.md): ANSWER_EVALUATION/COMPLEX, JLPT_N4/id
- [main-059](review-cards/main-059.md): ANSWER_EVALUATION/COMPLEX, JLPT_N4/en
- [main-060](review-cards/main-060.md): ANSWER_EVALUATION/COMPLEX, JLPT_N4/id
- [main-061](review-cards/main-061.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N5/id
- [main-062](review-cards/main-062.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N5/en
- [main-063](review-cards/main-063.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N5/id
- [main-064](review-cards/main-064.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N5/en
- [main-065](review-cards/main-065.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N5/id
- [main-066](review-cards/main-066.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N4/en
- [main-067](review-cards/main-067.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N4/id
- [main-068](review-cards/main-068.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N4/en
- [main-069](review-cards/main-069.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N4/id
- [main-070](review-cards/main-070.md): ANSWER_EVALUATION/AMBIGUOUS, JLPT_N4/en
- [main-071](review-cards/main-071.md): ANSWER_EVALUATION/EXTREME, JLPT_N5/en
- [main-072](review-cards/main-072.md): ANSWER_EVALUATION/EXTREME, JLPT_N5/id
- [main-073](review-cards/main-073.md): ANSWER_EVALUATION/EXTREME, JLPT_N5/en
- [main-074](review-cards/main-074.md): ANSWER_EVALUATION/EXTREME, JLPT_N5/id
- [main-075](review-cards/main-075.md): ANSWER_EVALUATION/EXTREME, JLPT_N5/en
- [main-076](review-cards/main-076.md): ANSWER_EVALUATION/EXTREME, JLPT_N4/id
- [main-077](review-cards/main-077.md): ANSWER_EVALUATION/EXTREME, JLPT_N4/en
- [main-078](review-cards/main-078.md): ANSWER_EVALUATION/EXTREME, JLPT_N4/id
- [main-079](review-cards/main-079.md): ANSWER_EVALUATION/EXTREME, JLPT_N4/en
- [main-080](review-cards/main-080.md): ANSWER_EVALUATION/EXTREME, JLPT_N4/id
- [main-081](review-cards/main-081.md): ONBOARDING/SIMPLE, JLPT_N5/en
- [main-082](review-cards/main-082.md): ONBOARDING/SIMPLE, JLPT_N5/id
- [main-083](review-cards/main-083.md): ONBOARDING/SIMPLE, JLPT_N5/en
- [main-084](review-cards/main-084.md): ONBOARDING/SIMPLE, JLPT_N5/id
- [main-085](review-cards/main-085.md): ONBOARDING/SIMPLE, JLPT_N5/en
- [main-086](review-cards/main-086.md): ONBOARDING/SIMPLE, JLPT_N4/id
- [main-087](review-cards/main-087.md): ONBOARDING/SIMPLE, JLPT_N4/en
- [main-088](review-cards/main-088.md): ONBOARDING/SIMPLE, JLPT_N4/id
- [main-089](review-cards/main-089.md): ONBOARDING/SIMPLE, JLPT_N4/en
- [main-090](review-cards/main-090.md): ONBOARDING/SIMPLE, JLPT_N4/id
- [main-091](review-cards/main-091.md): ONBOARDING/COMPLEX, JLPT_N5/id
- [main-092](review-cards/main-092.md): ONBOARDING/COMPLEX, JLPT_N5/en
- [main-093](review-cards/main-093.md): ONBOARDING/COMPLEX, JLPT_N5/id
- [main-094](review-cards/main-094.md): ONBOARDING/COMPLEX, JLPT_N5/en
- [main-095](review-cards/main-095.md): ONBOARDING/COMPLEX, JLPT_N5/id
- [main-096](review-cards/main-096.md): ONBOARDING/COMPLEX, JLPT_N4/en
- [main-097](review-cards/main-097.md): ONBOARDING/COMPLEX, JLPT_N4/id
- [main-098](review-cards/main-098.md): ONBOARDING/COMPLEX, JLPT_N4/en
- [main-099](review-cards/main-099.md): ONBOARDING/COMPLEX, JLPT_N4/id
- [main-100](review-cards/main-100.md): ONBOARDING/COMPLEX, JLPT_N4/en
- [main-101](review-cards/main-101.md): ONBOARDING/AMBIGUOUS, JLPT_N5/en
- [main-102](review-cards/main-102.md): ONBOARDING/AMBIGUOUS, JLPT_N5/id
- [main-103](review-cards/main-103.md): ONBOARDING/AMBIGUOUS, JLPT_N5/en
- [main-104](review-cards/main-104.md): ONBOARDING/AMBIGUOUS, JLPT_N5/id
- [main-105](review-cards/main-105.md): ONBOARDING/AMBIGUOUS, JLPT_N5/en
- [main-106](review-cards/main-106.md): ONBOARDING/AMBIGUOUS, JLPT_N4/id
- [main-107](review-cards/main-107.md): ONBOARDING/AMBIGUOUS, JLPT_N4/en
- [main-108](review-cards/main-108.md): ONBOARDING/AMBIGUOUS, JLPT_N4/id
- [main-109](review-cards/main-109.md): ONBOARDING/AMBIGUOUS, JLPT_N4/en
- [main-110](review-cards/main-110.md): ONBOARDING/AMBIGUOUS, JLPT_N4/id
- [main-111](review-cards/main-111.md): ONBOARDING/EXTREME, JLPT_N5/id
- [main-112](review-cards/main-112.md): ONBOARDING/EXTREME, JLPT_N5/en
- [main-113](review-cards/main-113.md): ONBOARDING/EXTREME, JLPT_N5/id
- [main-114](review-cards/main-114.md): ONBOARDING/EXTREME, JLPT_N5/en
- [main-115](review-cards/main-115.md): ONBOARDING/EXTREME, JLPT_N5/id
- [main-116](review-cards/main-116.md): ONBOARDING/EXTREME, JLPT_N4/en
- [main-117](review-cards/main-117.md): ONBOARDING/EXTREME, JLPT_N4/id
- [main-118](review-cards/main-118.md): ONBOARDING/EXTREME, JLPT_N4/en
- [main-119](review-cards/main-119.md): ONBOARDING/EXTREME, JLPT_N4/id
- [main-120](review-cards/main-120.md): ONBOARDING/EXTREME, JLPT_N4/en
