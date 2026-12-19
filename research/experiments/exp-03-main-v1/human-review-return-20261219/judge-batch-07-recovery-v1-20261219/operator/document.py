import json
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


EVIDENCE = Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-07-recovery-v1-20261219')


def replace_once(text: str, old: str, new: str) -> str:
    assert text.count(old) == 1, old

    return text.replace(old, new)


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(
        ZoneInfo('Asia/Jakarta')
    ).strftime('%H:%M:%S')


r = json.loads((EVIDENCE / 'receipt.json').read_text())
assert r['inFlightSessions'] == 0

n = r['executedNewSessions']
valid = r['strictValidNewResponses']
failed = r['failedNewResponses']
left = 51 - n
complete = n == 51 and r['unknownSessions'] == 0
state = 'selesai' if complete else 'parsial / HOLD'
total = r['cumulativeTaskOutcomes']
attempts = r['cumulativeActualSessionAttempts']
remaining = f"{r['cumulativeUnattemptedTasks']:,}".replace(',', '.')
orbit = r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']
orbit_attempts = r['actualJudgeCohorts']['exp-03-judge-orbit-v1']
next_text = (
    f"Antrean menunjuk batch {r['nextBatch']:02d} dengan `automaticDispatch=false`. "
    'Batch berikutnya memerlukan permintaan peneliti tersendiri.'
    if complete else
    f'Antrean tetap pada batch 07 dengan `automaticDispatch=false`; {left} task '
    'scope pemulihan belum dicoba. Failure terbaru tetap dipertahankan; '
    'retry tambahan memerlukan otorisasi eksplisit tersendiri.'
)
period = f"{local_time(r['startedAt'])}-{local_time(r['finishedAt'])} WIB"

report = f'''# EXP-03: pemulihan judge batch 07 melalui Orbit

Tanggal: 19 Desember 2026. **Pemulihan {state}: {valid} respons valid,
{failed} gagal dari {n} sesi baru.** Dua sesi merupakan retry manual dan
{r['previouslyUnexecutedTasksCompleted']} merupakan attempt pertama.
Batch 07 memiliki {r['batch07TaskOutcomes']} outcome terpilih
({r['batch07SelectedValidOutcomes']} valid/{r['batch07SelectedFailedOutcomes']} gagal),
dari {r['batch07ActualSessionAttempts']} attempt aktual. EXP-03 tetap terbuka.

## Otorisasi dan riwayat

Peneliti meminta: "Tolong retry sesi yang gagal dan lanjutkan sesi yang belum dijalankan di batch 7".
[Otorisasi](../../{EVIDENCE}/authorization.json) mengikat dua hash failure asli
dan 49 ID task yang belum dicoba, maksimum 51 sesi melalui Orbit. Setiap
failure hanya mendapat satu retry; tidak ada izin attempt ketiga atau batch 08.

[Segmen awal batch 07](EXP-03-judge-batch-07.md) menutup 51 sesi: 49 valid dan
dua gagal. Failure recommend menyalin request hash menjadi 66 karakter.
Failure evaluate menghasilkan respons, tetapi mencatat satu error koneksi.
Keduanya dipertahankan tanpa impor skor semantik. Guard kelanjutan biasa
menahan 49 task tersisa sampai peneliti mengotorisasi pemulihan ini.

## Workspace dan pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch07-recovery-v1-20261219`
menyalin 3.245 artefak baseline. Seluruh 3.255 artefak ledger sebelumnya tetap
identik, termasuk sepuluh artefak dua failure yang diulang. Export frozen
memakai symlink dan identity key disalin dengan hash identik.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; batas retry request/stream
client dikonfigurasi nol. Pembelian kredit serta fallback dinonaktifkan.
Config global, prompt, rubric, packet, dataset, output main dan rating manusia
dipertahankan. Direktori sementara memakai filesystem proyek mengikuti
penanganan quota `/tmp` pada segmen awal.

Metadata recovery v4 menambahkan lapisan keempat khusus batch 07 di atas
pemulihan batch 03 dan dua pemulihan batch 05. Verifier mengikat cohort,
otorisasi, receipt/audit serta hash semua artefak asli; siklus dan lapisan
kelima ditolak. Dua jenis failure asli diterima hanya pada otorisasi baru
yang terikat hash. Guard kelanjutan biasa pada `attempts.ts` tidak diubah.
Retry memakai `attemptNumber=2` dan `priorResultSha256`; task baru memakai
attempt pertama. Pemilihan memakai `LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT`,
tanpa membandingkan skor. Retry gagal tetap dipilih sebagai hasil gagal.

Sesi pemulihan berlangsung pada **{period}**. Kedua retry terminal dengan
{r['manualRetriesStrictValid']} respons valid. Tidak ada sesi aktif atau UNKNOWN.

| Ukuran | Jumlah |
| --- | --- |
| Sesi pemulihan / valid / gagal | {n} / {valid} / {failed} |
| Retry manual / attempt pertama | {r['manualRetriesExecuted']} / {r['previouslyUnexecutedTasksCompleted']} |
| Scope pemulihan belum dicoba | {left} |
| Batch 07 terpilih / valid / gagal | {r['batch07TaskOutcomes']} / {r['batch07SelectedValidOutcomes']} / {r['batch07SelectedFailedOutcomes']} |
| Batch 07 attempt aktual / failure asli dipertahankan | {r['batch07ActualSessionAttempts']} / 2 |
| Kumulatif outcome terpilih / valid / gagal | {total} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |
| Kumulatif attempt aktual / valid / gagal | {attempts} / {r['cumulativeActualValidAttempts']} / {r['cumulativeActualFailedAttempts']} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |
| Task judge belum dicoba seluruh antrean | {remaining} |

## Verifikasi dan batas hasil

Empat suite scoring/provider/reconciliation/recovery lulus: 25 test perilaku,
termasuk sembilan test recovery. Typecheck tooling, lint dan format lulus
dengan Node 24.22.3. Preflight identik pada 2.400 baris impor sebelumnya.
Audit akhir mengubah tepat {n} baris yang diotorisasi dan memverifikasi
{attempts} session ID aktual unik. Semua baseline, ledger lama, freeze manusia,
dan bukti pemulihan sebelumnya tetap identik. Source TypeScript sesuai
snapshot dispatch. Pemeriksaan repository dilakukan agent utama; subagent
hanya meninjau ringkasan logika tanpa akses filesystem atau terminal.

Accounting mempertahankan sebelas failure asli pemulihan: tiga dari batch 03,
enam dari batch 05 dan dua dari batch 07. Salinan baseline tidak dihitung
sebagai call baru. Usage, biaya, served revision dan retry internal provider
yang belum terverifikasi tetap null. Event reconnect pada attempt asli tetap
disimpan sebagai observasi client, tanpa klaim jumlah retry internal provider.

Sebanyak {orbit} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {orbit_attempts} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak mengizinkan pooling atau membuktikan reliabilitas judge.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Receipt pemulihan](../../{EVIDENCE}/receipt.json)
- [Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
- [Manifest workspace](../../{EVIDENCE}/workspace-manifest.json)
- [Snapshot launcher](../../{EVIDENCE}/launcher/manifest.json)
- [Verifikasi](../../{EVIDENCE}/verification.json)
- [Antrean setelah pemulihan](../../{EVIDENCE}/queue-state-after-recovery.json)

{next_text}
'''

with Path('docs/research/EXP-03-judge-batch-07-recovery-v1.md').open('x') as out:
    out.write(report)

path = Path('docs/research/EXP-03-human-review-results.md')
text = path.read_text()
text = replace_once(text,
    'Batch 06 selesai; batch 07 parsial / HOLD dengan 49 valid/2 gagal dari 51 attempt baru.',
    f'Batch 06 selesai; pemulihan batch 07 {state} dengan {valid} valid/{failed} gagal dari {n} sesi baru.')
text = re.sub(r'^\| 07\s*\|.*$',
    f"| 07 | Orbit | {r['batch07TaskOutcomes']} | {r['batch07SelectedValidOutcomes']} | {r['batch07SelectedFailedOutcomes']} | {r['batch07ActualSessionAttempts']} | [Pemulihan](EXP-03-judge-batch-07-recovery-v1.md) |", text, flags=re.M)
text = re.sub(r'^\| Total\s*\|.*$',
    f"| Total | | {total} | {r['cumulativeSelectedValidOutcomes']} | {r['cumulativeSelectedFailedOutcomes']} | {attempts} | |", text, flags=re.M)
text = replace_once(text,
    '660 attempt dengan 14 kegagalan, sedangkan hasil terpilih mencakup 651\ntask dengan 5 kegagalan setelah batch 07.',
    f"{attempts} attempt dengan {r['cumulativeActualFailedAttempts']} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {r['cumulativeSelectedFailedOutcomes']} kegagalan setelah pemulihan batch 07.")
start = text.index('[Batch 07](EXP-03-judge-batch-07.md) parsial / HOLD:')
end = text.index('## Keputusan sumber skor', start)
text = text[:start] + f'''[Pemulihan batch 07](EXP-03-judge-batch-07-recovery-v1.md) {state}:
{n} sesi baru, {valid} valid dan {failed} gagal. Dua sesi merupakan retry berizin
untuk failure schema/hash dan network pada attempt pertama; {r['previouslyUnexecutedTasksCompleted']}
sesi merupakan attempt pertama. Failure asli serta ledger parsial tetap
identik. Batch 07 memiliki {r['batch07TaskOutcomes']} outcome terpilih
({r['batch07SelectedValidOutcomes']} valid/{r['batch07SelectedFailedOutcomes']} gagal) dari
{r['batch07ActualSessionAttempts']} attempt aktual.

Pemilihan memakai attempt terbaru yang diotorisasi, tanpa membandingkan skor.
Metadata v4 menambah lapisan keempat dan mempertahankan sebelas failure asli
pemulihan dalam accounting. Tidak ada attempt ketiga atau perubahan guard
kelanjutan biasa. Seluruh sesi telah terminal; {left} task scope pemulihan belum dicoba.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa {remaining} task judge seluruh antrean.
{next_text}

[Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
dan [receipt terbaru](../../{EVIDENCE}/receipt.json) menjadi acuan angka terkini.
Audit memverifikasi seluruh hash artefak terpilih dan {attempts} session ID
aktual unik; seluruh ledger lama dan lineage empat lapisan dipertahankan.

''' + text[end:]
text = replace_once(text, 'Sebanyak 459 hasil task terpilih Orbit', f'Sebanyak {orbit} hasil task terpilih Orbit')
text = replace_once(text, 'Dengan sembilan attempt\ngagal yang telah diulang, riwayat aktual Orbit mencakup 468 attempt.',
    f'Dengan sebelas attempt\ngagal yang telah diulang, riwayat aktual Orbit mencakup {orbit_attempts} attempt.')
text = replace_once(text, 'judge-batch-07-orbit-20261219/verification.json', 'judge-batch-07-recovery-v1-20261219/verification.json')
path.write_text(text)

for filename, prefix in [('PRD.md', 'Status judge EXP-03'), ('TASK_BREAKDOWN.md', 'Status penilaian EXP-03')]:
    path = Path(filename)
    lines = path.read_text().splitlines()
    matches = [index for index, line in enumerate(lines) if line.startswith('[' + prefix + ',')]
    assert len(matches) == 1
    lines[matches[0]] = (
        f'[{prefix}, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): '
        f'[pemulihan batch 07](docs/research/EXP-03-judge-batch-07-recovery-v1.md) {state} '
        f'dengan {valid} valid/{failed} gagal dari {n} sesi baru (dua retry dan '
        f"{r['previouslyUnexecutedTasksCompleted']} attempt pertama). Kumulatif {total} outcome "
        f'terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba. '
        'Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.'
    )
    text = '\n'.join(lines) + '\n'
    if filename == 'TASK_BREAKDOWN.md':
        text = replace_once(text,
            '[batch 07](docs/research/EXP-03-judge-batch-07.md) parsial / HOLD (49 valid/2 gagal, 49 belum dicoba)',
            f'[pemulihan batch 07](docs/research/EXP-03-judge-batch-07-recovery-v1.md) {state} '
            f"({r['batch07SelectedValidOutcomes']} valid/{r['batch07SelectedFailedOutcomes']} gagal terpilih, {left} belum dicoba)")
    path.write_text(text)

path = Path('ARCHITECTURE.md')
text = replace_once(path.read_text(),
    '[Batch 07](docs/research/EXP-03-judge-batch-07.md) memakai launcher yang sama, menyalin 600 outcome dan seluruh metadata recovery; accounting membedakan 651 outcome terpilih dari 660 attempt aktual.',
    '[Pemulihan batch 07](docs/research/EXP-03-judge-batch-07-recovery-v1.md) memakai metadata v4 khusus dua retry dan 49 task baru. Lapisan keempat mempertahankan seluruh lineage, menolak lapisan kelima dan attempt ketiga; guard kelanjutan biasa tetap. '
    f'Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual, termasuk sebelas failure asli pemulihan.')
path.write_text(text)

path = Path('tools/exp-03-scoring/README.md')
text = path.read_text()
needle = 'setelah /tmp menolak penulisan sebelum dispatch.'
text = replace_once(text, needle, needle + '\n\n'
    '[Pemulihan batch 07](../../docs/research/EXP-03-judge-batch-07-recovery-v1.md) '
    'menambahkan schema workspace v4 untuk dua retry berikat hash dan 49 task baru. '
    'Verifier menerima lapisan keempat sesudah batch05 recovery v2, menolak lapisan '
    'kelima/siklus/attempt ketiga, dan mempertahankan guard kelanjutan biasa. '
    f'Pemulihan {state}: {valid} valid/{failed} gagal dari {n} sesi baru. '
    'Seluruh sebelas failure asli pemulihan tetap masuk accounting; hasil terpilih '
    'memakai attempt terbaru yang diotorisasi.')
path.write_text(text)

print(json.dumps({'documentationWritten': True, 'state': state, 'executedNewSessions': n}))
