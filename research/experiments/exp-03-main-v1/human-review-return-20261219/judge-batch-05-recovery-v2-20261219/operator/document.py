import json,re
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219');r=json.loads((E/'receipt.json').read_text());assert r['executedNewSessions']==26 and r['unknownSessions']==0
v=r['strictValidNewResponses'];f=r['failedNewResponses'];cv=r['cumulativeSelectedValidOutcomes'];cf=r['cumulativeSelectedFailedOutcomes'];actual=r['cumulativeActualSessionAttempts'];af=r['cumulativeActualFailedAttempts'];bv=r['batch05SelectedValidOutcomes'];bf=r['batch05SelectedFailedOutcomes'];rem=r['cumulativeUnattemptedTasks'];orbit=r['selectedJudgeCohorts']['exp-03-judge-orbit-v1'];oa=r['actualJudgeCohorts']['exp-03-judge-orbit-v1']
def t(x):return datetime.fromisoformat(x.replace('Z','+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')
text=f'''# EXP-03: pemulihan judge batch 05, putaran kedua

Tanggal: 19 Desember 2026. **Pemulihan kedua selesai: {v} respons valid dan
{f} kegagalan dari 26 sesi baru.** Tiga sesi merupakan retry manual dan 23
merupakan attempt pertama. Batch 05 sudah memiliki 100 outcome terpilih
({bv} valid/{bf} gagal) dari 106 attempt aktual. EXP-03 tetap terbuka.

## Otorisasi dan riwayat

Peneliti meminta: "Tolong ulangi sesi yang gagal dan lanjutkan pengerjaan sesi
yang belum dijalankan di batch 5". [Otorisasi](../../{E}/authorization.json)
mengikat tiga hash hasil gagal terbaru dan 23 ID belum dicoba. Tiga retry
putaran pertama yang sudah valid tidak dikirim ulang. Maksimal satu retry per
failure terbaru; tidak ada izin attempt ketiga atau batch 06.

[Segmen awal batch 05](EXP-03-judge-batch-05.md) menutup 44 sesi: 41 valid dan
tiga gagal transport. Pemulihan pertama, yang diminta peneliti, menjalankan
36 sesi baru: tiga retry valid, 30 attempt pertama valid, serta tiga failure
baru pada attempt pertama. Satu respons gagal schema; dua sesi gagal mengirim
request. Launcher berhenti dengan 23 task belum dicoba.
[Receipt putaran pertama](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v1-20261219/receipt.json)
mencatat 477 outcome terpilih dan 483 attempt aktual. Rencana melanjutkan
23 task tanpa retry sempat disiapkan, tetapi tidak pernah dikirim; permintaan
terbaru menggantinya dengan tiga retry dan 23 attempt pertama.

## Workspace dan konfigurasi

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch05-recovery-v2-20261219`
menyalin 2.370 artefak baseline. Seluruh 2.385 artefak ledger sebelumnya tetap
utuh, termasuk 15 artefak tiga failure yang akan diulang. Export frozen
memakai symlink dan identity key disalin dengan hash identik.

Provider tetap `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan auth `ORBIT_API_KEY`. Concurrency
maksimum tiga; retry request/stream client dan retry otomatis nol. Pembelian
kredit serta fallback provider/model dinonaktifkan. Prompt, rubric, packet,
dataset, output main, rating manusia dan kebijakan sumber skor tetap.

Metadata recovery v3 mempertahankan tiga lapisan: pemulihan batch 03,
pemulihan pertama batch 05, lalu putaran kedua batch 05. Verifier mencocokkan
cohort, urutan lapisan, hash otorisasi/receipt/audit dan seluruh artefak asli;
siklus atau lapisan keempat ditolak. Hasil yang sudah pernah diulang ditolak
sebagai calon retry agar tidak menghasilkan attempt ketiga.

Kegagalan schema exit code 0 dan dua kegagalan koneksi exit code 1 hanya
diterima untuk tiga result yang terikat otorisasi putaran kedua. Log asli,
respons dan klasifikasi failure tidak diubah. Retry memakai `attemptNumber=2`
dan `priorResultSha256`, sedangkan 23 sesi lainnya memakai attempt pertama.
Analyzer memilih attempt terbaru yang diotorisasi tanpa membandingkan skor;
retry gagal tetap menjadi hasil terpilih gagal.

## Hasil dan verifikasi

Sesi putaran kedua berlangsung pada **{t(r['startedAt'])}–{t(r['finishedAt'])} WIB**.
Ketiga retry menghasilkan {r['manualRetriesStrictValid']} respons valid. Seluruh
23 task belum dicoba mencapai status terminal; tidak ada sesi aktif atau UNKNOWN.

| Ukuran | Jumlah |
| --- | --- |
| Sesi putaran kedua / valid / gagal | 26 / {v} / {f} |
| Retry manual / attempt pertama | 3 / 23 |
| Batch 05 terpilih / valid / gagal | 100 / {bv} / {bf} |
| Batch 05 attempt aktual / failure asli dipertahankan | 106 / 6 |
| Kumulatif task terpilih / valid / gagal | 500 / {cv} / {cf} |
| Kumulatif attempt aktual / valid / gagal | {actual} / {actual-af} / {af} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |
| Task judge belum dicoba | {rem:,} |

Empat berkas test scoring/provider/reconciliation/recovery lulus, termasuk
tujuh test perilaku recovery. Typecheck, lint dan format lulus dengan Node
24.22.3. Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir
mengubah tepat 26 baris yang diotorisasi, memverifikasi seluruh hash artefak
terpilih dan memastikan {actual} session ID aktual unik. Source TypeScript
sesuai snapshot saat dispatch. Seluruh ledger lama, salinan baseline, freeze
manusia serta bukti pemulihan sebelumnya tetap identik.

Accounting mempertahankan sembilan failure asli pemulihan: tiga dari batch 03
dan enam dari batch 05. Salinan workspace tidak dihitung sebagai call baru.
Usage, biaya, served revision dan retry internal provider yang belum
terverifikasi tetap null, bukan nol. Log koneksi putaran pertama memuat satu
event menunggu/reconnecting; itu dipertahankan sebagai observasi client,
bukan bukti jumlah retry internal provider atau biaya nol.

Sampel manusia terminal pada 480/480 slot, termasuk failure dan output
unavailable. Sebanyak {orbit} outcome terpilih berasal dari Orbit dan 192 dari
login ChatGPT; riwayat aktual Orbit mencakup {oa} attempt. ICC Q4/Q3 tetap null
karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Kelengkapan sampel tidak
mengizinkan pooling provider atau membuktikan reliabilitas judge.

Review subagent hanya mencakup logika yang disampaikan agent utama, tanpa
akses filesystem/terminal. Verifikasi repository dan test dilakukan agent
utama; tidak ada klaim validasi manusia tambahan. Penutupan EXP-03, keputusan
sumber skor serta analisis akhir EXP-04 tetap terpisah.

- [Receipt putaran kedua](../../{E}/receipt.json)
- [Audit kumulatif](../../{E}/audit/analysis.json)
- [Manifest workspace](../../{E}/workspace-manifest.json)
- [Snapshot launcher](../../{E}/launcher/manifest.json)
- [Verifikasi](../../{E}/verification.json)
- [Antrean setelah pemulihan](../../{E}/queue-state-after-recovery.json)

Antrean menunjuk batch 06 dengan `automaticDispatch=false`. Batch berikutnya
belum diotorisasi.
'''.replace(f'{rem:,}',f'{rem:,}'.replace(',','.'))
with Path('docs/research/EXP-03-judge-batch-05-recovery-v2.md').open('x') as out:out.write(text)
def replace(path,old,new):
 p=Path(path);s=p.read_text();assert s.count(old)==1,(path,old[:80]);p.write_text(s.replace(old,new))
p=Path('PRD.md');s=p.read_text();lines=s.splitlines();assert lines[2].startswith('[Status judge EXP-03, 19 Desember 2026]');lines[2]=f'[Status judge EXP-03, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): batch 01–05 terminal setelah [dua putaran pemulihan batch 05](docs/research/EXP-03-judge-batch-05-recovery-v2.md). Kumulatif 500 outcome terpilih ({cv} valid/{cf} gagal) dan {actual} attempt aktual; {rem:,} task judge belum dicoba. Sampel mencapai 480/480 slot terminal; pooling ICC lintas provider dan penutupan EXP-03 tetap tertahan. Batch 06 menunggu permintaan.'.replace(f'{rem:,}',f'{rem:,}'.replace(',','.'));p.write_text('\n'.join(lines)+'\n')
replace('ARCHITECTURE.md','[Batch 05](docs/research/EXP-03-judge-batch-05.md) memakai launcher yang sama dengan provider/endpoint/reasoning eksplisit meskipun hash config global berubah. Tiga kegagalan transport exit code 1 ditahan oleh guard kelanjutan yang hanya menerima batas kuota; 56 task belum dicoba dan failure policy tetap.','[Pemulihan batch 05](docs/research/EXP-03-judge-batch-05-recovery-v2.md) menambah metadata berantai untuk tiga lapisan recovery berizin. Verifier memeriksa hash hasil asli dan plan historis, menolak siklus serta attempt ketiga. Accounting mempertahankan sembilan failure asli tanpa menggandakan baseline. Guard kelanjutan biasa tetap; provider/endpoint/reasoning ditetapkan eksplisit.')
replace('TASK_BREAKDOWN.md','batch 01–04 terminal; [batch 05](docs/research/EXP-03-judge-batch-05.md) HOLD setelah 41 valid/tiga gagal transport, dengan 56 task belum dicoba. Sampel mencapai 457/480 slot terminal; audit sampel dan pooling ICC lintas provider belum selesai. Kelanjutan memerlukan keputusan eksplisit; EXP-03 tetap terbuka.',f'batch 01–05 terminal; [pemulihan kedua batch 05](docs/research/EXP-03-judge-batch-05-recovery-v2.md) menutup tiga retry dan 23 attempt pertama ({v} valid/{f} gagal baru). Sampel mencapai 480/480 slot terminal; pooling ICC lintas provider tetap tertahan dan batch 06 menunggu permintaan. EXP-03 tetap terbuka.')
replace('tools/exp-03-scoring/README.md','56 task belum dicoba. Tidak ada perubahan guard, retry, atau dispatch batch 06.','56 task belum dicoba pada segmen awal.\n\n[Dua putaran pemulihan batch 05](../../docs/research/EXP-03-judge-batch-05-recovery-v2.md)\nkemudian diotorisasi peneliti. Putaran pertama menutup tiga retry dan 33 attempt\npertama, lalu berhenti karena tiga failure baru. Putaran kedua menjalankan satu\nretry per failure baru ditambah 23 task tersisa. Recovery v3 memverifikasi tiga\nlapisan otorisasi/audit dan menolak siklus atau attempt ketiga. Seluruh sembilan\nfailure asli pemulihan tetap masuk accounting; hasil terpilih memakai attempt\nterbaru yang diotorisasi. Batch 06 menunggu permintaan peneliti.')
h=Path('docs/research/EXP-03-human-review-results.md');s=h.read_text().replace('dikunci. Batch judge 01–04 telah terminal; batch 05 dalam HOLD setelah 44 attempt.\nAudit judge dan EXP-03 masih terbuka.','dikunci. Batch judge 01–05 telah terminal setelah dua putaran pemulihan batch 05\nyang diotorisasi peneliti. Audit judge dan EXP-03 masih terbuka.')
s,n=re.subn(r'^\| 05 \(HOLD\).*$',f'| 05 | Orbit | 100 | {bv} | {bf} | 106 | [Pemulihan](EXP-03-judge-batch-05-recovery-v2.md) |',s,flags=re.M);assert n==1
s,n=re.subn(r'^\| Total.*$',f'| Total | | 500 | {cv} | {cf} | {actual} | |',s,flags=re.M);assert n==1
s=s.replace('447 attempt dengan sembilan kegagalan, sedangkan hasil terpilih mencakup 444\ntask dengan enam kegagalan setelah segmen parsial batch 05. Salinan workspace tidak dihitung sebagai call baru.',f'{actual} attempt dengan {af} kegagalan, sedangkan hasil terpilih mencakup 500\ntask dengan {cf} kegagalan setelah pemulihan kedua batch 05. Salinan workspace\ntidak dihitung sebagai call baru.')
start=s.index('[Batch 05](EXP-03-judge-batch-05.md) dalam HOLD');end=s.index('## Keputusan sumber skor',start)
s=s[:start]+f'''[Segmen awal batch 05](EXP-03-judge-batch-05.md) berhenti setelah 41 respons
valid dan tiga gagal transport. Pemulihan pertama menutup 36 sesi baru,
termasuk tiga retry valid dan tiga failure baru pada attempt pertama.
Peneliti kemudian meminta pengulangan failure terbaru dan kelanjutan 23 task
tersisa. [Pemulihan kedua](EXP-03-judge-batch-05-recovery-v2.md) menutup tepat
26 sesi baru: {v} valid dan {f} gagal. Enam failure asli batch 05 serta tiga
failure asli recovery batch 03 tetap dalam riwayat aktual. Pemilihan memakai
attempt terbaru yang diotorisasi, tanpa membandingkan skor.

Sampel manusia mencapai 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa {rem:,} task judge: batch 06–23 masing-masing
100 task dan batch 24 sebanyak 33. Antrean menunjuk batch 06 dengan
`automaticDispatch=false`; batch berikutnya belum diotorisasi.

[Audit kumulatif](../../{E}/audit/analysis.json)
dan [receipt terbaru](../../{E}/receipt.json)
menjadi acuan angka terkini. Audit memverifikasi seluruh hash artefak terpilih;
rekonsiliasi memastikan {actual} session ID aktual unik, seluruh ledger lama
identik, serta sembilan failure asli pemulihan tetap tercatat. Metadata
berantai menjaga otorisasi, plan historis dan accounting ketiga lapisan.

'''.replace(f'{rem:,}',f'{rem:,}'.replace(',','.'))+s[end:]
s=s.replace('ICC baru dapat dipakai sebagai gate setelah seluruh sampel mencapai status\nterminal.','Seluruh sampel sudah mencapai status terminal; penggunaan ICC sebagai gate\nmasih tertahan oleh cohort provider campuran.')
s=s.replace('Sebanyak 252 hasil task terpilih Orbit',f'Sebanyak {orbit} hasil task terpilih Orbit').replace('Dengan tiga attempt\ngagal yang telah diulang, riwayat aktual Orbit mencakup 255 attempt.',f'Dengan sembilan attempt\ngagal yang telah diulang, riwayat aktual Orbit mencakup {oa} attempt.')
s=s.replace('Selain kelengkapan sampel, penggunaan skor Orbit memerlukan keputusan atau','Meskipun sampel telah terminal, penggunaan skor Orbit memerlukan keputusan atau').replace('judge-batch-05-orbit-20261219/verification.json','judge-batch-05-recovery-v2-20261219/verification.json')
h.write_text(s)
print('Updated assigned documentation from recovery-v2 receipt.')
