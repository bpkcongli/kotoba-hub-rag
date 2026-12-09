# EXP01-F2 — Investigasi transport HF

Tanggal: 9 Desember 2026. Status: selesai untuk investigasi dan perbaikan diagnosis offline. Dependensi: EXP-01, INF-02, ADP-03, OBS-01 dan OBS-02. Kesiapan runtime tetap NOT_READY_FOR_MAIN. Tidak ada inference berbayar, deployment atau perubahan index pada task ini.

## Bukti dua kegagalan

Sumber privat: `artifacts/exp-01/pilot-local-20261209/export/events.json`, snapshot `server-config.json` dan `plan.json`. [Bukti verifikasi](EXP-01-F2-verification.json) mencatat checksum sumber serta proyeksi metadata kedua attempt. Arsip, hasil dan manifest EXP-01 dipertahankan.

| Kasus / mode / operasi | Execution ID | Attempt ID | Mulai UTC | Durasi attempt |
| --- | --- | --- | --- | --- |
| pilot-005 / SINGLE_STAGE / generate | `144e3ef8-dfee-462e-8da7-18233a62538f` | `bfe2cd63-631f-4e42-bcfc-8bf154c9f11d` | 09:16:10.307 | 10.185,851513 ms |
| pilot-014 / ADAPTIVE / evaluate | `518d32ff-7ac9-44cb-993a-c78fedb8b060` | `2c493360-77ae-4fb5-8422-b76922c66a24` | 09:16:20.515 | 10.473,828359 ms |

Keduanya merupakan query `BAAI/bge-m3` pada `hf-inference`, profil DENSE, satu item dan retry kind INITIAL. Status HTTP, hash request ID provider dan Retry-After tidak tersedia. Error adapter adalah PROVIDER_UNAVAILABLE, remote outcome `unknown`, lalu terminal FAILED/INFERENCE_FAILED dengan trace lengkap. Tidak ada retry atau fallback. Accounting masing-masing memuat satu actual attempt, usage dan compute quantity null, serta total biaya null dengan status UNKNOWN. Known subtotal nol berarti belum ada komponen biaya yang diketahui, bukan bukti layanan gratis.

Snapshot HF menetapkan timeout 15.000 ms; budget runner saat policy dicatat masing-masing 119.990 dan 119.991 ms. Source adapter memetakan signal timeout lokal menjadi DEADLINE_EXCEEDED dan pembatalan menjadi CANCELLED. Kode historis PROVIDER_UNAVAILABLE mendukung diagnosis bahwa transport melempar error di luar jalur signal tersebut. Cause asli tidak disimpan, sehingga DNS, TLS, socket reset, timeout internal transport, jaringan host dan masalah provider belum dapat dibedakan. Durasi sekitar sepuluh detik hanya petunjuk waktu, bukan konfirmasi penyebab atau outage HF.

## Perbaikan yang tersedia

Adapter kini menyimpan `transportFailure` opsional berisi fase FETCH atau BODY dan satu kode allowlist. FETCH mencakup pemanggilan fetch sebelum header diterima; BODY mencakup pembacaan stream setelah header diterima. Kode Node/Undici yang dikenali meliputi timeout connect/header/body, socket, DNS, koneksi dan dua error sertifikat. Kode yang tidak dikenal menjadi UNCLASSIFIED. Penelusuran `Error.cause` dibatasi delapan simpul; AggregateError tanpa kode/cause yang dikenali tetap UNCLASSIFIED. LOCAL_TIMEOUT dan CANCELLED berasal dari signal lokal, bukan dari teks error provider.

Tidak ada message, stack, hostname, alamat IP, URL, header, token atau detail socket dalam diagnosis. Recorder memproyeksikan dua field secara eksplisit; validator trace menolak kode, fase dan atribut tambahan di luar schema. Field ini opsional pada event model_attempt, sehingga event OBS-01/OBS-02 lama tetap terbaca. Semua 1.034 event pilot, termasuk 143 model attempt, berhasil diparse ulang tanpa mengubah arsip. Diagnosis baru tidak diisikan secara retrospektif.

Ada koreksi klasifikasi outcome: pembacaan body dan parsing JSON dipisahkan. Body lengkap yang berisi JSON invalid kini tetap `response_received` dengan INVALID_RESPONSE. Socket putus saat body belum lengkap tetap `unknown`, walaupun header HTTP 200 sudah diterima. Ini membedakan respons invalid dari kegagalan transport; tidak menghasilkan output domain sukses.

Nama kode merujuk [dokumentasi resmi error Undici](https://undici.nodejs.org/api/Errors), diakses 9 Desember 2026. Dokumentasi tersebut menjelaskan kategori error klien, bukan bukti penyebab kedua attempt pilot. Task ini tidak mengubah dispatcher, DNS, TLS, connection timeout bawaan fetch atau provider berdasarkan dugaan.

## Batas eksekusi dan accounting

Pemilik retry tetap execution-control ADP-03. Default nol retry dipertahankan. Hanya respons transient HTTP 408/429/5xx yang memenuhi policy retry eksplisit; kegagalan tanpa status HTTP, timeout lokal, cancellation dan stream putus tidak memicu retry otomatis. Retry HTTP tetap dibatasi budget provider/total/call dan deadline; setiap actual attempt memperoleh ID/accounting sendiri. Tidak ada pergantian provider/model atau baseline.

Timeout/cancellation mengakhiri penantian caller dan membatalkan signal transport. Transport yang mengabaikan abort tetap menahan slot concurrency sampai settle. Late response tidak menjadi sukses atau attempt baru; outcome compute/billing remote tetap tidak diasumsikan berhenti. Grace observer hanya untuk pencatatan attempt yang sudah terjadi. Readiness/capability tidak melakukan inference; test health existing dijalankan dalam suite penuh.

## Verifikasi dan batas penutupan

Regresi mencakup socket loopback nyata yang putus sebelum header dan ketika streaming body setelah HTTP 200, cause tersanitasi/tidak dikenal/siklik, JSON invalid, timeout/ignored abort, cancellation stream, terminal kedua mode RAG, dan exhaustion HTTP 429/503. Dengan retry diaktifkan, network failure tetap tepat satu call; kegagalan HTTP transient dengan budget dua provider retry berhenti setelah tiga actual calls yang tercatat sekali. Validator juga menolak diagnosis berisi pesan atau kode arbitrer dan menerima event tanpa field baru.

Suite final lulus 982 test, tanpa failure. Typecheck, lint, boundary architecture, kontrak/OpenAPI, build serta verifikasi EVAL-01, EVAL-02 dan EXP-00 lulus. Format seluruh berkas task lulus; format global masih gagal pada berkas Modernize existing `.github/modernize/.runtime/agent-hooks/guardModernizeDelegation.mjs` yang tidak disentuh. Node aktual 24.22.1 dengan Undici bawaan 7.30.1; pin proyek Node 24.22.3 belum diuji. Hasil command terdapat pada [verifikasi terstruktur](EXP-01-F2-verification.json). Provider seluruh test memakai fixture atau loopback; tidak ada call HF nyata. Subagent audit tidak mempunyai akses filesystem/terminal pada sesi ini, sehingga tidak ada klaim review arsip independen. Pemeriksaan artefak, implementasi dan test dilakukan agent utama.

Binding source EVAL-01 aktif diperbarui untuk schema event dan kontrak diagnosis tambahannya; binding manifest EVAL-01 pada EVAL-02 ikut disinkronkan. Isi dataset, label, rubric, metrik, hasil maupun manifest pilot historis tidak ditulis ulang. Plan lama tetap terikat source/config historis dan tidak digunakan untuk menjalankan source baru. Suite awal sempat menangkap perubahan binding ketika manifest diedit saat test masih berjalan; suite final diulang pada source dan manifest stabil, lalu seluruh test lulus.

Penutupan offline membuktikan kelengkapan diagnosis dan perilaku failure yang diuji, bukan pemulihan jaringan HF atau hilangnya outage. Verifikasi HF nyata memerlukan scope/budget tersendiri serta laporan pilot versi baru. EXP01-F3/F4, evaluasi semantik, served revision dan gate freeze tetap terpisah.
