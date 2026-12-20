# Rekonsiliasi dan Penutupan EXP-03

Tool ini memeriksa identitas jadwal DS-02, primer asli dan primer amendemen,
seluruh eksekusi/retry, inventaris model call, biaya tercatat dan estimasi,
hasil judge serta sampel manusia. `reconcile.py` menghasilkan snapshot
rekonsiliasi tanpa menentukan sumber skor. `pooled-audit.ts` menghitung audit
ICC dengan keputusan asumsi kesetaraan provider yang diterima peneliti,
kemudian `handoff.ts` menerapkan sumber skor dan membentuk paket penutupan.
Seluruh command berjalan offline.

Jalankan dari root repository dengan Python standard library dan Node/dependency
proyek yang sudah tersedia. Gunakan direktori baru untuk setiap eksekusi.

```sh
node --import tsx tools/exp-03-scoring/cli.ts audit \
  artifacts/exp-03/exp-03-main-v1-human-frozen-20261219 \
  artifacts/exp-03/exp-03-main-v1-scoring-batch24-orbit-20261220 \
  /tmp/exp03-audit-baru
python3 -m unittest discover -s tools/exp-03-closure -p 'test_*.py'
python3 tools/exp-03-closure/reconcile.py \
  /tmp/exp03-audit-baru /tmp/exp03-rekonsiliasi-baru
```

Audit ulang harus identik dengan audit batch 24, kecuali timestamp analisis.
Bindings sumber dan sesi diperiksa terhadap manifest yang sudah tersedia.
Pemeriksaan frozen memverifikasi 580 binding aktual dan tiga dokumen status
melalui versi Git yang hash-nya sama dengan manifest frozen. Salinan historis
PRD, arsitektur dan task breakdown disertakan dalam output; dokumen progres
aktual tidak dipaksa kembali ke status sebelum main.

`reconciliation.json` mencatat output manual tambahan serta cakupan pasangan
manusia/judge per operasi dan provider. Jumlah pasangan belum membuktikan
kelayakan kalibrasi. Penilaian ICC baru, keputusan penggunaan sumber skor, dan
penutupan dengan NE memerlukan keputusan penelitian tersendiri. Audit historis
dan kebijakan frozen tidak ditimpa.

Keputusan 21 Desember 2026 menerima pooling dengan asumsi model alias dan
reasoning sama; kesetaraan provider tidak diklaim terbukti secara empiris.
Kutipan peneliti, batas scope dan hash input berada pada
`research/experiments/exp-03-main-v1/closure-20261221/provider-assumption-decision.json`.
Keputusan direkam sebelum ICC gabungan dihitung. Formula/ambang/seed frozen
dan kebijakan manual-all-or-NE tetap dipakai. Audit strict historis tidak
diubah; laporan numerik baru disimpan terpisah.

Untuk mereproduksi audit dan handoff pada direktori baru:

```sh
mkdir /tmp/exp03-closure-replay
cp research/experiments/exp-03-main-v1/closure-20261221/provider-assumption-decision.json \
  /tmp/exp03-closure-replay/provider-assumption-decision.json
node --import tsx tools/exp-03-closure/pooled-audit.ts \
  /tmp/exp03-closure-replay/provider-assumption-decision.json \
  /tmp/exp03-closure-replay/pooled-audit
node --import tsx tools/exp-03-closure/handoff.ts /tmp/exp03-closure-replay
```

Handoff memisahkan komponen yang memenuhi syarat dari komposit yang memiliki
gate tersendiri. Komposit memakai semua komponen raw judge yang diwajibkan,
tanpa campuran manusia/judge atau reweighting missing. Seluruh 2.400 child dan
1.800 parent tetap tersedia, termasuk failure dan NE. Analisis kasus/statistik
akhir tetap EXP-04.

Checks TypeScript terarah:

```sh
node --import tsx tools/exp-03-closure/pooled-audit.test.ts
node --import tsx tools/exp-03-closure/handoff.test.ts
node_modules/.bin/tsc --noEmit -p tools/exp-03-closure/tsconfig.json
node_modules/.bin/eslint -c tools/exp-03-closure/eslint.config.mjs tools/exp-03-closure/*.ts
python3 research/experiments/exp-03-main-v1/closure-20261221/verify-numerics.py
```

Pemeriksa numerik Python menghitung ulang ICC dengan implementasi terpisah
dan memeriksa seluruh skor handoff terhadap raw judge. Ini pemeriksaan
aritmetika dan pemetaan, bukan review manusia independen. Snapshot sumber
dan dokumen progres dari rekonsiliasi lama tersedia pada paket penutupan.

Test memakai inventaris arsip EXP-03 yang sama sebagai pemeriksaan regresi.
Test sengaja mengubah salinan di memori untuk memastikan identitas ganda,
retry yang hilang, penggantian primer tanpa izin, call ganda, target imputasi
yang berbeda, scoring output unavailable, sesi yang dipakai ulang dan binding
yang berubah ditolak. Tidak ada inference atau perubahan sumber penelitian.
