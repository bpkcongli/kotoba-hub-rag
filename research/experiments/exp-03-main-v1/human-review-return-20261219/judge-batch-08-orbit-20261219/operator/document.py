import json
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


EVIDENCE = Path(
    'research/experiments/exp-03-main-v1/human-review-return-20261219/'
    'judge-batch-08-orbit-20261219'
)


def replace_once(text: str, old: str, new: str) -> str:
    assert text.count(old) == 1, old

    return text.replace(old, new)


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(
        ZoneInfo('Asia/Jakarta')
    ).strftime('%d-%m-%Y %H:%M:%S')


receipt = json.loads((EVIDENCE / 'receipt.json').read_text(encoding='utf-8'))
assert receipt['inFlightSessions'] == receipt['unknownSessions'] == 0

executed = receipt['executedNewSessions']
valid = receipt['strictValidNewResponses']
failed = receipt['failedNewResponses']
left = 100 - executed
complete = left == 0
state = 'selesai' if complete else 'parsial / HOLD'
total = receipt['cumulativeTaskOutcomes']
attempts = receipt['cumulativeActualSessionAttempts']
remaining = f"{receipt['cumulativeUnattemptedTasks']:,}".replace(',', '.')
orbit = receipt['selectedJudgeCohorts']['exp-03-judge-orbit-v1']
orbit_attempts = receipt['actualJudgeCohorts']['exp-03-judge-orbit-v1']
next_text = (
    'Antrean menunjuk batch 09 dengan `automaticDispatch=false`. Batch berikutnya '
    'memerlukan permintaan peneliti tersendiri.'
    if complete else
    f'Antrean tetap pada batch 08 dengan `automaticDispatch=false`; {left} task '
    'belum dicoba. Kelanjutan harus mengikuti guard rekonsiliasi; retry '
    'memerlukan otorisasi eksplisit peneliti.'
)
diagnostic = (
    f'\n[Rincian failure](../../{EVIDENCE}/failure-diagnostic.json) mempertahankan '
    'respons dan log asli; skor semantik failure tidak diimpor.\n'
    if failed else ''
)

report = f'''# EXP-03: judge batch 08 melalui Orbit

Batch 08 {state}: **{valid} respons valid, {failed} gagal dan {left} task belum dicoba**
dari 100 task yang diotorisasi. Seluruh {executed} sesi baru terminal,
tanpa UNKNOWN atau sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 8 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../{EVIDENCE}/authorization.json) mengikat tepat 100 ID batch 08,
hash batch, export frozen dan receipt pemulihan batch 07. Dependensinya adalah
primer `exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2,
serta ledger batch 01-07 dengan empat lapisan recovery berizin.
Seluruh task batch 08 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher memakai `--ignore-user-config` dengan konfigurasi efektif eksplisit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch08-orbit-20261219`
menyalin 700 outcome terpilih dan metadata recovery dari pemulihan batch 07.
Seluruh 3.500 artefak baseline dan sumbernya tetap identik. Export frozen
memakai symlink; identity key disalin dengan hash identik.

Peluncuran pertama tertahan sandbox dengan `spawnSync EPERM` saat pemeriksaan
versi client, sebelum ada checkpoint atau panggilan judge. Peluncuran kedua
memakai launcher yang sama dengan izin eksekusi yang diperlukan. Kegagalan
pra-dispatch tetap tercatat dan tidak dihitung sebagai model call atau retry task.
[Catatan lingkungan](../../{EVIDENCE}/environment.json) merekam kejadian tersebut.

Sesi berlangsung pada **{local_time(receipt['startedAt'])} sampai
{local_time(receipt['finishedAt'])} WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.
{diagnostic}
| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / {executed} |
| Respons valid / gagal / UNKNOWN | {valid} / {failed} / 0 |
| Task batch 08 belum dicoba | {left} |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {total} / {receipt['cumulativeSelectedValidOutcomes']} / {receipt['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {attempts} / {receipt['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {remaining} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight identik
pada 2.400 baris impor sebelumnya. Audit akhir mengubah tepat {executed} baris
task yang diotorisasi, memverifikasi freeze manusia, export dan lineage recovery.
Rekonsiliasi memeriksa {attempts} session ID aktual unik. Seluruh baseline,
ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama; tidak ada review repository independen.

Sebanyak {orbit} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {orbit_attempts} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 08](../../{EVIDENCE}/receipt.json)
- [Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
- [Manifest workspace](../../{EVIDENCE}/workspace-manifest.json)
- [Snapshot launcher](../../{EVIDENCE}/launcher/manifest.json)
- [Verifikasi](../../{EVIDENCE}/verification.json)
- [Antrean setelah batch 08](../../{EVIDENCE}/queue-state-after-batch-08.json)

{next_text}
'''

with Path('docs/research/EXP-03-judge-batch-08.md').open('x', encoding='utf-8') as out:
    out.write(report)

human_path = Path('docs/research/EXP-03-human-review-results.md')
human = human_path.read_text(encoding='utf-8')
human = replace_once(
    human,
    'Batch 06 selesai; pemulihan batch 07 selesai dengan 51 valid/0 gagal dari 51 sesi baru. Audit judge dan\nEXP-03 masih terbuka.',
    f'Batch 06 dan pemulihan batch 07 selesai. Batch 08 {state} dengan {valid} valid/{failed} gagal\ndari {executed} sesi baru. Audit judge dan EXP-03 masih terbuka.',
)
human = replace_once(human, 'batch 03–07 memakai Orbit', 'batch 03–08 memakai Orbit')
human = re.sub(
    r'^\| Total \|.*$',
    f'| 08 | Orbit | {executed} | {valid} | {failed} | {executed} | [Laporan](EXP-03-judge-batch-08.md) |\n'
    f"| Total | | {total} | {receipt['cumulativeSelectedValidOutcomes']} | {receipt['cumulativeSelectedFailedOutcomes']} | {attempts} | |",
    human, flags=re.M,
)
human = replace_once(
    human,
    '711 attempt dengan 14 kegagalan, sedangkan hasil terpilih mencakup 700\ntask dengan 3 kegagalan setelah pemulihan batch 07.',
    f"{attempts} attempt dengan {receipt['cumulativeActualFailedAttempts']} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {receipt['cumulativeSelectedFailedOutcomes']} kegagalan setelah batch 08.",
)
start = human.index('Sampel manusia tetap 480/480 slot terminal,', human.index('## Status audit terkini'))
end = human.index('## Keputusan sumber skor', start)
human = human[:start] + f'''[Batch 08](EXP-03-judge-batch-08.md) {state}: {executed} sesi baru,
{valid} respons valid, {failed} gagal dan {left} task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa {remaining} task judge seluruh antrean.
{next_text}

[Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
dan [receipt terbaru](../../{EVIDENCE}/receipt.json) menjadi acuan angka terkini.
Audit memverifikasi seluruh hash artefak terpilih dan {attempts} session ID
aktual unik; seluruh ledger lama dan lineage empat lapisan dipertahankan.

''' + human[end:]
human = replace_once(human, 'Sebanyak 508 hasil task terpilih Orbit', f'Sebanyak {orbit} hasil task terpilih Orbit')
human = replace_once(human, 'riwayat aktual Orbit mencakup 519 attempt', f'riwayat aktual Orbit mencakup {orbit_attempts} attempt')
human = replace_once(human, 'judge-batch-07-recovery-v1-20261219/verification.json', 'judge-batch-08-orbit-20261219/verification.json')
human_path.write_text(human, encoding='utf-8')

for filename, prefix in [('PRD.md', 'Status judge EXP-03'), ('TASK_BREAKDOWN.md', 'Status penilaian EXP-03')]:
    path = Path(filename)
    text = path.read_text(encoding='utf-8')
    text = re.sub(
        rf'^\[{prefix},.*$',
        f'[{prefix}, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): '
        f'[batch 08](docs/research/EXP-03-judge-batch-08.md) {state} dengan {valid} valid/{failed} gagal dari {executed} sesi baru. '
        f'Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba. '
        'Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.',
        text, count=1, flags=re.M,
    )
    if filename == 'TASK_BREAKDOWN.md':
        text = replace_once(
            text,
            '[pemulihan batch 07](docs/research/EXP-03-judge-batch-07-recovery-v1.md) selesai (100 valid/0 gagal terpilih, 0 belum dicoba)',
            f'[batch 08](docs/research/EXP-03-judge-batch-08.md) {state} ({valid} valid/{failed} gagal, {left} belum dicoba)',
        )

    path.write_text(text, encoding='utf-8')

path = Path('ARCHITECTURE.md')
text = path.read_text(encoding='utf-8')
text = replace_once(
    text,
    'Accounting membedakan 700 outcome terpilih dari 711 attempt aktual, termasuk sebelas failure asli pemulihan.',
    f'[Batch 08](docs/research/EXP-03-judge-batch-08.md) memakai launcher yang sama dan menyalin 700 outcome beserta metadata recovery empat lapisan. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual, termasuk sebelas failure asli pemulihan.',
)
path.write_text(text, encoding='utf-8')

path = Path('tools/exp-03-scoring/README.md')
text = path.read_text(encoding='utf-8')
needle = 'Seluruh sebelas failure asli pemulihan tetap masuk accounting; hasil terpilih memakai attempt terbaru yang diotorisasi.'
text = replace_once(
    text, needle,
    needle + f'\n\n[Batch 08](../../docs/research/EXP-03-judge-batch-08.md) memakai 100 task baru melalui Orbit. Workspace menyalin 700 outcome dan metadata recovery empat lapisan. Batch {state} dengan {valid} valid/{failed} gagal dari {executed} sesi baru; {left} task belum dicoba. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.',
)
path.write_text(text, encoding='utf-8')

print(json.dumps({'documentationWritten': True, 'batchState': state, 'executed': executed}))
