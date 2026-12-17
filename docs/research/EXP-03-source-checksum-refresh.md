# EXP-03: pembaruan checksum source setelah batch 3

Tanggal: 18 Desember 2026. Scope: checksum empat paket tooling setelah
perubahan pengguna pada 16 berkas. Tidak ada eksekusi eksperimen tambahan.

Checksum SHA-256 terbaru dicatat untuk 26 berkas pada
`tools/exp-03-continue-v3/`, `tools/exp-03-diagnostic/`,
`tools/exp-03-resume-v1/` dan `tools/exp-03-timeout-v2/`.
Sebanyak 16 hash berubah dan 10 tetap sama. Peta perubahan mencantumkan
hash historis, hash terbaru serta manifest yang memuat binding sebelumnya.
Source pengguna tidak disunting dalam pembaruan ini.

## Pemisahan source terbaru dan bukti eksekusi

Manifest eksekusi lama tetap memakai checksum source pada saat eksperimen
dijalankan. Manifest tersebut juga menjadi pangkal rantai hash journal;
mengganti binding di dalamnya akan membuat journal historis tidak konsisten.
Karena itu checksum terbaru tersedia sebagai catatan terpisah, bukan
penggantian manifest atau bukti bahwa source terbaru menghasilkan run lama.

CLI historis yang membandingkan source saat ini dengan manifest eksekusi
masih akan menolak perbedaan hash. Pembaruan ini menyediakan verifikasi
checksum source saat ini tanpa mengubah guard, mengaktifkan ulang dispatch,
atau mengklaim kesetaraan perilaku dengan source yang menjalankan batch 3.
Checkpoint gabungan tetap 300 dan checkpoint consumer awal tetap 229.

## Pemulihan log dan verifikasi

Peneliti menyetujui pemulihan lima log stderr kosong yang ditemukan hilang
pada pemeriksaan awal. Pemeriksaan seluruh arsip menemukan tujuh log kosong
tambahan; pemulihan yang sama diterapkan berdasarkan checksum historis.
Jumlah akhir adalah 12 berkas berukuran nol byte, semuanya cocok dengan
SHA-256 berkas kosong yang sudah tercatat. Tidak ada isi log nonkosong,
manifest, journal, hasil, usage atau biaya lama yang ditulis ulang.
Kedua tahap pemulihan dicatat terpisah di arsip pembaruan.

Verifikasi akhir menghasilkan:

- Seluruh 26 checksum source terbaru cocok; tepat 16 perubahan teridentifikasi.
- Sebanyak 43 tes offline, typecheck, lint dan format pada empat paket lulus.
- Tujuh manifest historis tetap identik dan empat rantai journal runtime/arsip valid.
- Sebanyak 597 berkas arsip dan 1714 binding terlindungi yang tidak berubah cocok.
- Seluruh 583 binding frozen lulus; tidak ada panggilan provider atau replay main.

Manifest diagnostik juga merekam checksum lama `EXP-03-preparation.md`.
Dokumen itu sudah mendapat pembaruan status batch setelah diagnostik;
perbedaan tersebut dicatat sebagai perbedaan dokumentasi historis, tanpa
menulis ulang checksum lama atau menyatakannya cocok dengan dokumen terbaru.

## Penggunaan dan bukti

Dari root repository, verifikasi source terbaru dengan:

```sh
sha256sum --check research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/source-checksums.sha256
```

Arsip pembaruan:
`research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/`.

- [Peta checksum dan perubahan](../../research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/source-bindings.json).
- [Hasil verifikasi](../../research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/verification.json).
- [Pemulihan lima log awal](../../research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/empty-log-restoration.json).
- [Pemulihan tujuh log tambahan](../../research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/additional-empty-log-restoration.json).
- [Verifikasi rantai journal](../../research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/journal-verification.json).
- [Perintah dan hasil pemeriksaan](../../research/experiments/exp-03-main-v1/source-checksum-refresh-20261218/command-results.json).
