import json
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


EVIDENCE = Path(
    'research/experiments/exp-03-main-v1/human-review-return-20261219/'
    'judge-batch-14-orbit-20261220'
)


def replace_once(text: str, old: str, new: str) -> str:
    assert text.count(old) == 1, (old, text.count(old))

    return text.replace(old, new)


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(
        ZoneInfo('Asia/Jakarta')
    ).strftime('%d-%m-%Y %H:%M:%S')


receipt = json.loads((EVIDENCE / 'receipt.json').read_text())
assert receipt['executedNewSessions'] == 100
assert receipt['unknownSessions'] == receipt['inFlightSessions'] == 0

valid = receipt['strictValidNewResponses']
failed = receipt['failedNewResponses']
total = receipt['cumulativeTaskOutcomes']
attempts = receipt['cumulativeActualSessionAttempts']
remaining = f"{receipt['cumulativeUnattemptedTasks']:,}".replace(',', '.')
next_text = (
    'Antrean menunjuk batch 15 dengan `automaticDispatch=false`. '
    'Batch berikutnya memerlukan permintaan peneliti tersendiri.'
)

report = f'''# EXP-03: judge batch 14 melalui Orbit

Batch 14 selesai: **{valid} respons valid, {failed} gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh sesi baru terminal;
UNKNOWN 0, sesi aktif 0. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 14 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../{EVIDENCE}/authorization.json) dan
[persetujuan dispatch](../../{EVIDENCE}/dispatch-consent.json) mengikat tepat
100 ID frozen batch 14, hash batch, export frozen dan receipt batch 13.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 serta ledger batch 01-13 dengan empat lapisan recovery berizin.
Seluruh task batch 14 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator serta batas retry
request/stream client nol. Pembelian kredit dan fallback dinonaktifkan.
Launcher memakai `--ignore-user-config`. Prompt, rubric, packet, dataset,
output main serta rating manusia tetap.

## Pelaksanaan

Client sementara existing digunakan kembali dan versinya diverifikasi sebelum
dispatch. [Catatan lingkungan](../../{EVIDENCE}/environment.json) menyimpan
identitas versi. Config global, permission dan mount tidak diubah.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch14-orbit-20261220`
menyalin 1.300 outcome terpilih beserta metadata recovery dari batch 13.
Seluruh 6.500 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt dari antrean batch 13.

Sesi berlangsung pada **{local_time(receipt['startedAt'])} sampai
{local_time(receipt['finishedAt'])} WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | {valid} / {failed} / 0 |
| Task batch 14 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {total} / {receipt['cumulativeSelectedValidOutcomes']} / {receipt['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {attempts} / {receipt['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {remaining} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 100 baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa {attempts} session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Agent utama melakukan pemeriksaan; review repository independen tidak dilakukan.

Sebanyak {receipt['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {receipt['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 14](../../{EVIDENCE}/receipt.json)
- [Audit kumulatif](../../{EVIDENCE}/audit/analysis.json)
- [Manifest workspace](../../{EVIDENCE}/workspace-manifest.json)
- [Snapshot launcher](../../{EVIDENCE}/launcher/manifest.json)
- [Verifikasi akhir](../../{EVIDENCE}/final-verification.json)
- [Antrean setelah batch 14](../../{EVIDENCE}/queue-state-after-batch-14.json)

{next_text}
'''
Path('docs/research/EXP-03-judge-batch-14.md').write_text(report)

path = Path('docs/research/EXP-03-human-review-results.md')
text = path.read_text()
text = replace_once(
    text, 'Batch 13 selesai dengan 100 valid/0 gagal\ndari 100 sesi baru.',
    f'Batch 13 selesai. Batch 14 selesai dengan {valid} valid/{failed} gagal\ndari 100 sesi baru.',
)
text = replace_once(text, 'batch 03–13 memakai Orbit', 'batch 03–14 memakai Orbit')
text, count = re.subn(
    r'^\| Total \|.*$',
    f'| 14 | Orbit | 100 | {valid} | {failed} | 100 | [Laporan](EXP-03-judge-batch-14.md) |\n'
    f"| Total | | {total} | {receipt['cumulativeSelectedValidOutcomes']} | {receipt['cumulativeSelectedFailedOutcomes']} | {attempts} | |",
    text, flags=re.M,
)
assert count == 1
text = replace_once(
    text, '1311 attempt dengan 15 kegagalan, sedangkan hasil terpilih mencakup 1300\ntask dengan 4 kegagalan setelah batch 13.',
    f"{attempts} attempt dengan {receipt['cumulativeActualFailedAttempts']} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {receipt['cumulativeSelectedFailedOutcomes']} kegagalan setelah batch 14.",
)
start = text.index('Sampel manusia tetap 480/480 slot terminal,', text.index('## Status audit terkini'))
text = text[:start] + (
    f'[Batch 14](EXP-03-judge-batch-14.md) selesai: 100 sesi baru,\n'
    f'{valid} respons valid, {failed} gagal dan 0 task batch belum dicoba.\n'
    'Seluruh attempt baru melalui Orbit; tidak ada retry operator.\n\n'
) + text[start:]
text = replace_once(text, 'Tersisa 1.033 task judge seluruh antrean.', f'Tersisa {remaining} task judge seluruh antrean.')
text = replace_once(
    text, 'Antrean menunjuk batch 14 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.', next_text,
)
for name in ['audit/analysis.json', 'receipt.json', 'final-verification.json']:
    text = replace_once(text, f'judge-batch-13-orbit-20261220/{name}', f'judge-batch-14-orbit-20261220/{name}')
text = replace_once(text, '1311 session ID', f'{attempts} session ID')
text = replace_once(text, 'Sebanyak 1108 hasil task terpilih Orbit', f"Sebanyak {receipt['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} hasil task terpilih Orbit")
text = replace_once(text, 'riwayat aktual Orbit mencakup 1119 attempt', f"riwayat aktual Orbit mencakup {receipt['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt")
path.write_text(text)

for filename, prefix in [('PRD.md', 'Status judge EXP-03'), ('TASK_BREAKDOWN.md', 'Status penilaian EXP-03')]:
    path = Path(filename)
    text = path.read_text()
    text, count = re.subn(
        rf'^\[{prefix},.*$',
        f'[{prefix}, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): [batch 14](docs/research/EXP-03-judge-batch-14.md) selesai dengan {valid} valid/{failed} gagal dari 100 sesi baru. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba. Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.',
        text, count=1, flags=re.M,
    )
    assert count == 1
    if filename == 'TASK_BREAKDOWN.md':
        text = replace_once(text, '[batch 13](docs/research/EXP-03-judge-batch-13.md) selesai (100 valid/0 gagal, 0 belum dicoba)', f'[batch 14](docs/research/EXP-03-judge-batch-14.md) selesai ({valid} valid/{failed} gagal, 0 belum dicoba)')
    path.write_text(text)

path = Path('ARCHITECTURE.md')
text = replace_once(
    path.read_text(),
    'Accounting membedakan 1300 outcome terpilih dari 1311 attempt aktual, termasuk sebelas failure asli pemulihan.',
    f'[Batch 14](docs/research/EXP-03-judge-batch-14.md) menyalin 1300 outcome dan mempertahankan konfigurasi judge Orbit. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual, termasuk sebelas failure asli pemulihan.',
)
path.write_text(text)

path = Path('tools/exp-03-scoring/README.md')
needle = 'Accounting kumulatif memisahkan 1300 outcome terpilih dari 1311 attempt aktual.'
text = replace_once(
    path.read_text(), needle,
    needle + f'\n\n[Batch 14](../../docs/research/EXP-03-judge-batch-14.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1300 outcome dan metadata recovery empat lapisan. Batch selesai dengan {valid} valid/{failed} gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.',
)
path.write_text(text)

print(json.dumps({'documentationWritten': True, 'valid': valid, 'failed': failed}))
