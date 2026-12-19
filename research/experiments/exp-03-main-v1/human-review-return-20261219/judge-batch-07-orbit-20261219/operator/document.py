import json
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


EVIDENCE = Path(
    'research/experiments/exp-03-main-v1/human-review-return-20261219/'
    'judge-batch-07-orbit-20261219'
)


def replace_once(text: str, old: str, new: str) -> str:
    assert text.count(old) == 1, old

    return text.replace(old, new)


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(
        ZoneInfo('Asia/Jakarta')
    ).strftime('%H:%M:%S')


receipt = json.loads((EVIDENCE / 'receipt.json').read_text())
assert receipt['inFlightSessions'] == 0

executed = receipt['executedNewSessions']
valid = receipt['strictValidNewResponses']
failed = receipt['failedNewResponses']
unknown = receipt['unknownSessions']
left = 100 - executed
complete = executed == 100 and unknown == 0
state = 'selesai' if complete else 'parsial / HOLD'
total = receipt['cumulativeTaskOutcomes']
attempts = receipt['cumulativeActualSessionAttempts']
remaining = f"{receipt['cumulativeUnattemptedTasks']:,}".replace(',', '.')
next_batch = receipt['nextBatch']
orbit = receipt['selectedJudgeCohorts']['exp-03-judge-orbit-v1']
orbit_attempts = receipt['actualJudgeCohorts']['exp-03-judge-orbit-v1']
period = (
    f"{local_time(receipt['startedAt'])}-{local_time(receipt['finishedAt'])} WIB"
    if executed else 'belum ada sesi'
)
next_text = (
    f'Antrean menunjuk batch {next_batch:02d} dengan `automaticDispatch=false`. '
    'Batch berikutnya memerlukan permintaan peneliti tersendiri.'
    if complete else
    f'Antrean tetap pada batch 07 dengan `automaticDispatch=false`; {left} task '
    'belum dicoba. Failure network dengan error event menahan guard kelanjutan '
    'biasa; pemulihan atau retry memerlukan keputusan eksplisit peneliti.'
)

report = f'''# EXP-03: judge batch 07 melalui Orbit

Tanggal: 19 Desember 2026. **Batch 07 {state}: {valid} respons valid,
{failed} gagal dan {left} task belum dicoba.** Sebanyak {executed} sesi baru terminal,
dengan {unknown} UNKNOWN dan nol sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 7 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../{EVIDENCE}/authorization.json) mengikat tepat 100 ID batch 07,
hash batch, export frozen dan receipt batch 06. Seluruh task berada di luar
sampel audit manusia. Dependensinya tetap primer `exp-03-amended-primary-v1`,
rating manusia terkunci, EVAL-02 v2 serta ledger batch 01-06 dan tiga lapisan
recovery berizin.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan. Retry operator nol; batas retry
request/stream client dikonfigurasi nol. Pembelian kredit serta fallback
dinonaktifkan. Launcher
memakai `--ignore-user-config` dan konfigurasi efektif eksplisit. Hash config
global diperiksa sebelum dan sesudah run. Prompt, rubric, packet, dataset,
output main dan rating manusia dipertahankan.

## Pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch07-orbit-20261219`
menyalin 600 outcome terpilih dan metadata recovery dari batch 06. Seluruh
3.000 artefak baseline serta sumbernya cocok. Export frozen dirujuk melalui
symlink dan identity key disalin dengan hash identik.

Sandbox gagal memulai pemeriksaan lokal karena quota mount `/tmp/.git`.
Pemeriksaan di luar sandbox berhasil, tetapi penulisan script di `/tmp` juga
ditolak dengan EDQUOT. Keduanya terjadi sebelum ada dispatch judge. Script
operator dan direktori sementara sesi kemudian memakai filesystem proyek,
tanpa menghapus berkas atau mengubah permission. Ruang dan inode filesystem
masih tersedia; penyebab quota `/tmp` belum terkonfirmasi.
[Catatan lingkungan](../../{EVIDENCE}/environment.json) menyimpan perubahan lokasi.

Sesi berlangsung pada **{period}**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Session ID aktual
unik; salinan baseline tidak dihitung sebagai panggilan baru. Tidak ada
pengulangan task terminal atau perbaikan respons.

Segmen pertama berhenti setelah 43 attempt: 42 valid dan satu gagal schema
strict. Respons recommend menyalin `requestSha256` menjadi 66 karakter,
sedangkan hash request asli memiliki 64 karakter. Proses client selesai
dengan exit code 0, satu thread/turn selesai, tanpa timeout atau tool event.
[Diagnostik](../../{EVIDENCE}/failure-diagnostic-01.json) mengikat hasil serta
respons asli; skor semantiknya tidak diimpor. Setelah semua sesi terminal,
[rekonsiliasi](../../{EVIDENCE}/failure-reconciliation-02.json) mengizinkan
hanya 57 task batch 07 yang belum dicoba sesuai guard existing. Segmen kedua
mempertahankan seluruh artefak segmen pertama. Failure asli tetap tanpa retry.

Segmen kedua menjalankan delapan task baru: tujuh valid dan satu gagal dengan
event `Reconnecting... waiting for network (Connection failed: error sending request)`.
Task evaluate tersebut menghasilkan respons dan satu turn selesai dengan exit
code 0, tetapi memiliki satu error event. Guard kelanjutan biasa mensyaratkan
nol error event pada exit code 0. Respons tetap berstatus FAILED tanpa impor
skor semantik; launcher, guard dan respons tidak diubah. Seluruh sesi telah
terminal; {left} task belum dicoba dan tidak ada retry operator.
[Diagnostik kedua](../../{EVIDENCE}/failure-diagnostic-02.json) mengikat bukti
network serta daftar task tersisa. Retry internal provider tetap tidak teramati.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / {executed} |
| Respons valid / gagal / UNKNOWN | {valid} / {failed} / {unknown} |
| Task batch 07 belum dicoba | {left} |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {total} / {receipt['cumulativeSelectedValidOutcomes']} / {receipt['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {attempts} / {receipt['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {remaining} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus, mencakup 22 test
perilaku. Typecheck tooling, lint dan format lulus dengan Node 24.22.3.
Preflight cocok pada seluruh 2.400 baris impor. Audit akhir memeriksa freeze
manusia, export, hash artefak terpilih serta lineage recovery; tepat {executed}
baris task yang diotorisasi berubah. Rekonsiliasi memverifikasi {attempts}
session ID aktual unik dan mempertahankan sembilan failure asli recovery.
Source TypeScript sesuai snapshot dispatch. Pemeriksaan dilakukan agent utama;
tidak ada review repository independen pada batch ini.

Sebanyak {orbit} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {orbit_attempts} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin pooling.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. EXP-03 serta analisis akhir EXP-04 belum ditutup.

- [Receipt batch 07](../../{EVIDENCE}/receipt.json)
- [Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
- [Manifest workspace](../../{EVIDENCE}/workspace-manifest.json)
- [Snapshot launcher](../../{EVIDENCE}/launcher/manifest.json)
- [Verifikasi](../../{EVIDENCE}/verification.json)
- [Antrean setelah batch 07](../../{EVIDENCE}/queue-state-after-batch-07.json)

{next_text}
'''

with Path('docs/research/EXP-03-judge-batch-07.md').open('x') as out:
    out.write(report)

human_path = Path('docs/research/EXP-03-human-review-results.md')
human = human_path.read_text()
human = replace_once(
    human,
    'Batch 06 selesai dengan 100 valid/0 gagal dari 100 attempt baru.',
    f'Batch 06 selesai; batch 07 {state} dengan {valid} valid/{failed} gagal '
    f'dari {executed} attempt baru.',
)
human = replace_once(human, 'batch 03–06 memakai Orbit', 'batch 03–07 memakai Orbit')
human = re.sub(
    r'^\| Total \|.*$',
    f'| 07 | Orbit | {executed} | {valid} | {failed} | {executed} | '
    '[Laporan](EXP-03-judge-batch-07.md) |\n'
    f"| Total | | {total} | {receipt['cumulativeSelectedValidOutcomes']} | "
    f"{receipt['cumulativeSelectedFailedOutcomes']} | {attempts} | |",
    human,
    flags=re.M,
)
human = replace_once(
    human,
    '609 attempt dengan 12 kegagalan, sedangkan hasil terpilih mencakup 600\n'
    'task dengan 3 kegagalan setelah batch 06.',
    f"{attempts} attempt dengan {receipt['cumulativeActualFailedAttempts']} kegagalan, "
    f'sedangkan hasil terpilih mencakup {total}\n'
    f"task dengan {receipt['cumulativeSelectedFailedOutcomes']} kegagalan setelah batch 07.",
)
start = human.index('[Batch 06](EXP-03-judge-batch-06.md) selesai:')
end = human.index('## Keputusan sumber skor', start)
human = human[:start] + f'''[Batch 07](EXP-03-judge-batch-07.md) {state}: {executed} attempt baru,
{valid} respons valid, {failed} gagal dan {left} task batch belum dicoba. Semua
attempt baru menggunakan Orbit; retry operator nol dan batas retry
request/stream client dikonfigurasi nol.

Segmen pertama batch 07 mempertahankan satu failure schema strict karena
`requestSha256` respons memiliki 66 karakter. Setelah rekonsiliasi, kelanjutan
hanya memilih 57 task yang belum dicoba; respons gagal tetap tanpa skor atau retry.
Kelanjutan menutup delapan task baru (tujuh valid/satu gagal network dengan
error event meskipun exit code 0). Guard menahan 49 task tersisa; kedua failure
tetap tanpa skor semantik dan memerlukan keputusan pemulihan tersendiri.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa {remaining} task judge seluruh antrean.
{next_text}

[Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
dan [receipt terbaru](../../{EVIDENCE}/receipt.json)
menjadi acuan angka terkini. Audit memverifikasi seluruh hash artefak terpilih;
rekonsiliasi memastikan {attempts} session ID aktual unik, seluruh ledger lama
identik, serta sembilan failure asli pemulihan tetap tercatat. Metadata
berantai menjaga otorisasi, plan historis dan accounting ketiga lapisan.

''' + human[end:]
human = replace_once(human, 'Sebanyak 408 hasil task terpilih Orbit', f'Sebanyak {orbit} hasil task terpilih Orbit')
human = replace_once(human, 'riwayat aktual Orbit mencakup 417 attempt', f'riwayat aktual Orbit mencakup {orbit_attempts} attempt')
human = replace_once(human, 'judge-batch-06-orbit-20261219/verification.json', 'judge-batch-07-orbit-20261219/verification.json')
human_path.write_text(human)

for filename, prefix in [('PRD.md', 'Status judge EXP-03'), ('TASK_BREAKDOWN.md', 'Status penilaian EXP-03')]:
    path = Path(filename)
    lines = path.read_text().splitlines()
    matches = [i for i, line in enumerate(lines) if line.startswith('[' + prefix + ',')]
    assert len(matches) == 1

    lines[matches[0]] = (
        f'[{prefix}, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): '
        'batch 01–06 terminal; [batch 07](docs/research/EXP-03-judge-batch-07.md) '
        f'{state} dengan {valid} valid/{failed} gagal dari {executed} attempt baru. '
        f'Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; '
        f'{remaining} task belum dicoba. Sampel manusia 480/480 slot terminal, '
        'pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.'
    )
    text = '\n'.join(lines) + '\n'
    if filename == 'TASK_BREAKDOWN.md':
        text = replace_once(
            text,
            '[batch 06](docs/research/EXP-03-judge-batch-06.md) selesai (100 valid/0 gagal, 0 belum dicoba)',
            f'[batch 07](docs/research/EXP-03-judge-batch-07.md) {state} '
            f'({valid} valid/{failed} gagal, {left} belum dicoba)',
        )

    path.write_text(text)

path = Path('ARCHITECTURE.md')
text = replace_once(
    path.read_text(),
    '[Batch 06](docs/research/EXP-03-judge-batch-06.md) memakai launcher yang sama, '
    'menyalin 500 outcome dan seluruh metadata recovery; accounting membedakan '
    '600 outcome terpilih dari 609 attempt aktual.',
    '[Batch 07](docs/research/EXP-03-judge-batch-07.md) memakai launcher yang sama, '
    'menyalin 600 outcome dan seluruh metadata recovery; accounting membedakan '
    f'{total} outcome terpilih dari {attempts} attempt aktual.',
)
path.write_text(text)

path = Path('tools/exp-03-scoring/README.md')
text = path.read_text()
needle = 'Pelaksanaan selesai dengan 100 valid/0 gagal dari 100 sesi baru.'
text = replace_once(
    text,
    needle,
    needle + ' [Batch 07](../../docs/research/EXP-03-judge-batch-07.md) memakai '
    f'100 task baru dengan konfigurasi sama dan {state}: {valid} valid/{failed} '
    f'gagal dari {executed} attempt baru. Baseline 600 outcome dan metadata '
    'recovery dipertahankan; direktori sementara memakai filesystem proyek '
    'setelah /tmp menolak penulisan sebelum dispatch.',
)
path.write_text(text)

print(json.dumps({'documentationWritten': True, 'batchState': state, 'executed': executed}))
