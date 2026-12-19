from datetime import datetime, timedelta, timezone
from pathlib import Path
import json

BASE = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVID = BASE / 'judge-batch-18-recovery-v1-20261220'
r = json.loads((EVID / 'receipt.json').read_text())
assert r['executedNewSessions'] == 7
assert r['unknownSessions'] == r['inFlightSessions'] == 0

valid = r['strictValidNewResponses']
failed = r['failedNewResponses']
batch_valid = r['batch18SelectedValidOutcomes']
batch_failed = r['batch18SelectedFailedOutcomes']
total = r['cumulativeTaskOutcomes']
attempts = r['cumulativeActualSessionAttempts']
remaining = r['cumulativeUnattemptedTasks']
selected_valid = r['cumulativeSelectedValidOutcomes']
selected_failed = r['cumulativeSelectedFailedOutcomes']
actual_failed = r['cumulativeActualFailedAttempts']
orbit_selected = r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']
orbit_actual = r['actualJudgeCohorts']['exp-03-judge-orbit-v1']
ref = '../../' + str(EVID)


def link(label: str, filename: str) -> str:
    return f'[{label}]({ref}/{filename})'


def replace_once(text: str, old: str, new: str) -> str:
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new, 1)


wib = timezone(timedelta(hours=7))
start = datetime.fromisoformat(r['startedAt'].replace('Z', '+00:00')).astimezone(wib).strftime('%d-%m-%Y %H:%M:%S')
finish = datetime.fromisoformat(r['finishedAt'].replace('Z', '+00:00')).astimezone(wib).strftime('%d-%m-%Y %H:%M:%S')
body = f'''# EXP-03: pemulihan judge batch 18 melalui Orbit

Tanggal: 20 Desember 2026. **Ketujuh sesi pemulihan terminal: {valid} respons valid,
{failed} gagal baru. Status keseluruhan batch tetap HOLD.** Satu sesi merupakan retry manual dan
enam sesi merupakan attempt pertama. Batch 18 memiliki 100 outcome terpilih
({batch_valid} valid/{batch_failed} gagal) dari 101 attempt aktual. EXP-03 tetap terbuka.

## Otorisasi dan riwayat

Peneliti menyatakan: "Iya, saya menyetujui pemulihan satu retry untuk task gagal dan enam task yang belum dicoba".
{link('Otorisasi', 'authorization.json')} dan
{link('persetujuan dispatch', 'dispatch-consent.json')} mengikat satu hash failure asli
beserta enam ID task yang belum dicoba, maksimum tujuh sesi melalui Orbit.
Seluruh scope tujuh sesi dijalankan. Tidak ada izin retry untuk failure baru, attempt ketiga atau batch 19.

[Segmen awal batch 18](EXP-03-judge-batch-18.md) menutup 94 sesi:
93 valid dan satu gagal transport. Stream terputus saat decoding response body,
exit code 1, tanpa turn selesai atau tool event. Guard kelanjutan biasa menahan
enam task tersisa. Failure asli, receipt, diagnosis dan proposal awal tetap
tersimpan; proposal historis berstatus belum diotorisasi digantikan untuk scope
ini oleh otorisasi baru, tanpa menulis ulang bukti tersebut.

## Workspace dan pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch18-recovery-v1-20261220`
menyalin 8.965 artefak baseline. Seluruh 8.970 artefak ledger sebelumnya tetap
identik, termasuk lima artefak failure yang diulang. Export frozen memakai
symlink dan identity key disalin dengan hash identik.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; batas retry request/stream
client nol. Pembelian kredit dan fallback dinonaktifkan. Config global,
prompt, rubric, packet, dataset, output main dan rating manusia dipertahankan.
{link('Catatan lingkungan', 'environment.json')} mencatat versi client dan direktori sementara.

Metadata recovery v5 menambahkan lapisan kelima khusus batch 18 di atas
pemulihan batch 03, dua pemulihan batch 05, dan pemulihan batch 07.
Verifier mengikat cohort, otorisasi, receipt/audit dan hash semua artefak asli;
siklus, lapisan keenam dan attempt ketiga ditolak. Failure transport asli
hanya diterima dengan klasifikasi pesan yang sesuai dan otorisasi berikat hash.
Guard kelanjutan biasa pada `attempts.ts` tidak diubah.

Retry memakai `attemptNumber=2` dan `priorResultSha256`; enam task baru memakai
attempt pertama. Pemilihan memakai `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`,
tanpa membandingkan skor. Retry gagal tetap dipilih sebagai hasil gagal.
Sesi berlangsung pada **{start} sampai {finish} WIB**.
Checkpoint ditulis sebelum dispatch; respons diperiksa terhadap request dan assessment frozen.

Retry terhadap failure awal berhasil. Satu failure baru terjadi pada
`abd417440405fab8f31ae191485541bd16587f17245816bcb76b1838b64234a6-evaluate`,
yang merupakan attempt pertama. Stream kembali terputus saat decoding response body,
exit code 1, tanpa turn selesai atau tool event. Respons kosong dan kedua error
event dipertahankan. Seluruh enam task yang sebelumnya belum dicoba telah
dijalankan; tidak ada task scope pemulihan yang belum dicoba. Diagnosis offline
membuktikan guard kelanjutan biasa tetap menolak failure transport ini.
Retry tambahan memerlukan keputusan baru dan tidak dijalankan pada task ini.

| Ukuran | Jumlah |
| --- | --- |
| Sesi pemulihan / valid / gagal | 7 / {valid} / {failed} |
| Retry manual / attempt pertama | 1 / 6 |
| Scope pemulihan belum dicoba / UNKNOWN / sesi aktif | 0 / 0 / 0 |
| Batch 18 terpilih / valid / gagal | 100 / {batch_valid} / {batch_failed} |
| Batch 18 attempt aktual / failure asli dipertahankan | 101 / 1 |
| Kumulatif outcome terpilih / valid / gagal | {total} / {selected_valid} / {selected_failed} |
| Kumulatif attempt aktual / gagal | {attempts} / {actual_failed} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |
| Task judge belum dicoba seluruh antrean | {remaining} |

## Verifikasi dan batas hasil

Empat suite scoring/provider/reconciliation/recovery lulus: 28 test perilaku,
termasuk sebelas test recovery. Typecheck, lint dan format tooling lulus
dengan Node 24.22.3. Preflight identik pada 2.400 baris impor sebelumnya.
Audit akhir mengubah tepat tujuh baris task yang diotorisasi dan memverifikasi
{attempts} session ID aktual unik. Semua baseline, ledger lama, freeze manusia
dan bukti pemulihan sebelumnya tetap identik. Source TypeScript sesuai snapshot dispatch.

Agent utama memeriksa source, test dan artefak. Sesi SDET terpisah tidak
menyediakan akses filesystem/terminal; test dan verifikasi repository karena
itu dikerjakan agent utama. Tidak ada klaim review repository independen.

Accounting mempertahankan dua belas failure asli pemulihan: tiga dari batch 03,
enam dari batch 05, dua dari batch 07 dan satu dari batch 18. Salinan baseline
tidak dihitung sebagai call baru. Usage, biaya, served revision dan retry
internal provider yang belum terverifikasi tetap null.

Sebanyak {orbit_selected} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {orbit_actual} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak mengizinkan pooling atau membuktikan reliabilitas judge.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- {link('Receipt pemulihan', 'receipt.json')}
- {link('Audit kumulatif', 'audit/analysis.json')}
- {link('Diagnosis failure baru', 'failure-diagnostic.json')}
- {link('Manifest workspace', 'workspace-manifest.json')}
- {link('Snapshot launcher', 'launcher/manifest.json')}
- {link('Verifikasi akhir', 'final-verification.json')}
- {link('Antrean setelah pemulihan', 'queue-state-after-recovery.json')}

Antrean tetap pada batch 18 / HOLD dengan `automaticDispatch=false`.
Seluruh 100 task batch sudah terminal, tetapi satu failure transport baru
menahan kelanjutan. Pemulihan failure tersebut memerlukan otorisasi terpisah.
Batch 19 belum diotorisasi atau dijalankan.
'''
path = Path('docs/research/EXP-03-judge-batch-18-recovery-v1.md')
assert not path.exists()
path.write_text(body)

path = Path('docs/research/EXP-03-human-review-results.md')
text = path.read_text()
text = replace_once(text, 'Batch judge 01–17 telah terminal, termasuk pemulihan batch 03, 05 dan 07. Batch 18 dalam HOLD.\nBatch 18 parsial / HOLD dengan 93 valid/1 gagal dan enam task belum dicoba\ndari 100 task yang diotorisasi. Sebanyak 94 sesi telah terminal.', f'Batch judge 01–18 telah terminal, termasuk pemulihan batch 03, 05, 07 dan 18.\nTujuh sesi pemulihan batch 18 terminal dengan {valid} valid/{failed} gagal baru;\nbatch 18 memiliki {batch_valid} valid/{batch_failed} gagal terpilih dari 101 attempt aktual dan tetap HOLD.')
text = replace_once(text, '| 18 | Orbit | 94 | 93 | 1 | 94 | [Laporan](EXP-03-judge-batch-18.md) |', f'| 18 | Orbit | 100 | {batch_valid} | {batch_failed} | 101 | [Pemulihan](EXP-03-judge-batch-18-recovery-v1.md) |')
text = replace_once(text, '| Total | | 1794 | 1787 | 7 | 1805 | |', f'| Total | | {total} | {selected_valid} | {selected_failed} | {attempts} | |')
text = replace_once(text, '1805 attempt dengan 18 kegagalan, sedangkan hasil terpilih mencakup 1794\ntask dengan 7 kegagalan setelah batch 18.', f'{attempts} attempt dengan {actual_failed} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {selected_failed} kegagalan setelah pemulihan batch 18.')
summary = f'''[Pemulihan batch 18](EXP-03-judge-batch-18-recovery-v1.md) menutup
seluruh tujuh sesi baru: {valid} valid/{failed} gagal, termasuk satu retry berizin dan enam
attempt pertama. Batch 18 memiliki {batch_valid} valid/{batch_failed} gagal terpilih dari 101
attempt aktual. Lapisan recovery kelima mempertahankan seluruh dua belas
failure asli pemulihan dalam accounting; guard kelanjutan biasa tetap.
Retry failure awal berhasil; satu task attempt pertama mengalami failure
transport baru dengan pesan decoding response body. Tidak ada task batch
yang belum dicoba. Guard menahan kelanjutan sampai ada keputusan recovery baru.
Tidak ada attempt ketiga, UNKNOWN atau sesi aktif.

'''
text = replace_once(text, 'Sampel manusia tetap 480/480 slot terminal, termasuk 13', summary + 'Sampel manusia tetap 480/480 slot terminal, termasuk 13')
text = replace_once(text, 'Tersisa 539 task', f'Tersisa {remaining} task')
text = replace_once(text, 'Antrean tetap pada batch 18 dengan `automaticDispatch=false`; enam task belum dicoba tertahan guard transport dan memerlukan keputusan recovery eksplisit. Batch berikutnya belum diotorisasi.', 'Antrean tetap pada batch 18 / HOLD dengan `automaticDispatch=false`; satu failure transport baru memerlukan keputusan recovery terpisah. Seluruh task batch sudah dicoba. Batch 19 belum diotorisasi.')
text = text.replace('judge-batch-18-orbit-20261220/', 'judge-batch-18-recovery-v1-20261220/')
text = replace_once(text, 'dan 1805 session ID', f'dan {attempts} session ID')
text = replace_once(text, 'lineage empat lapisan dipertahankan.', 'lineage lima lapisan dipertahankan.')
text = replace_once(text, 'Sebanyak 1602 hasil', f'Sebanyak {orbit_selected} hasil')
text = replace_once(text, 'Dengan sebelas attempt', 'Dengan dua belas attempt')
text = replace_once(text, 'mencakup 1613 attempt', f'mencakup {orbit_actual} attempt')
path.write_text(text)

for name in ['PRD.md', 'TASK_BREAKDOWN.md']:
    path = Path(name)
    text = path.read_text()
    text = replace_once(text, '[batch 18](docs/research/EXP-03-judge-batch-18.md) parsial / HOLD dengan 93 valid/1 gagal dari 94 sesi baru; enam task batch belum dicoba. Kumulatif 1794 outcome terpilih dan 1805 attempt aktual; 539 task belum dicoba.', f'[pemulihan batch 18](docs/research/EXP-03-judge-batch-18-recovery-v1.md) menutup tujuh sesi baru ({valid} valid/{failed} gagal baru); batch 18 tetap HOLD dengan {batch_valid} valid/{batch_failed} gagal terpilih dari 101 attempt aktual dan 0 belum dicoba. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba.')
    if name == 'TASK_BREAKDOWN.md':
        text = replace_once(text, '[batch 18](docs/research/EXP-03-judge-batch-18.md) parsial / HOLD (93 valid/1 gagal, enam belum dicoba; guard transport menahan kelanjutan)', f'[pemulihan batch 18](docs/research/EXP-03-judge-batch-18-recovery-v1.md) menutup tujuh sesi baru ({valid} valid/{failed} gagal baru; {batch_valid} valid/{batch_failed} gagal terpilih dan 0 belum dicoba pada batch 18; HOLD menunggu keputusan failure baru)')
    path.write_text(text)

path = Path('ARCHITECTURE.md')
text = replace_once(path.read_text(), 'Accounting membedakan 1794 outcome terpilih dari 1805 attempt aktual', f'[Pemulihan batch 18](docs/research/EXP-03-judge-batch-18-recovery-v1.md) menambahkan workspace v5/lapisan kelima untuk satu retry berikat hash dan enam task baru; guard biasa tetap, lapisan keenam/attempt ketiga ditolak. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual')
path.write_text(text)

path = Path('tools/exp-03-scoring/README.md')
anchor = '```sh\nnode --import tsx tools/exp-03-scoring/cli.ts batches'
text = replace_once(path.read_text(), anchor, f'[Pemulihan batch 18](../../docs/research/EXP-03-judge-batch-18-recovery-v1.md) menambahkan workspace v5/lapisan kelima khusus satu retry failure stream transport dan enam task baru yang diotorisasi peneliti. Tujuh sesi selesai: {valid} valid/{failed} gagal. Batch 18 memiliki {batch_valid} valid/{batch_failed} gagal terpilih dari 101 attempt aktual; accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual dengan dua belas failure asli pemulihan dipertahankan. Guard kelanjutan biasa tetap; siklus, lapisan keenam dan attempt ketiga ditolak. Failure transport baru mempertahankan HOLD meskipun seluruh tujuh sesi telah terminal.\n\n' + anchor)
path.write_text(text)
print(json.dumps({'documentsUpdated': 6, 'batch': 18, 'recoveryValid': valid, 'batchValid': batch_valid, 'actualAttempts': attempts}))
