# Rekonsiliasi EXP-03

Tool ini memeriksa identitas jadwal DS-02, primer asli dan primer amendemen,
seluruh eksekusi/retry, inventaris model call, biaya tercatat dan estimasi,
hasil judge serta sampel manusia. Tool tidak memanggil provider, menghitung ICC
baru, menentukan sumber skor, atau menutup EXP-03.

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

Test memakai inventaris arsip EXP-03 yang sama sebagai pemeriksaan regresi.
Test sengaja mengubah salinan di memori untuk memastikan identitas ganda,
retry yang hilang, penggantian primer tanpa izin, call ganda, target imputasi
yang berbeda, scoring output unavailable, sesi yang dipakai ulang dan binding
yang berubah ditolak. Tidak ada inference atau perubahan sumber penelitian.
