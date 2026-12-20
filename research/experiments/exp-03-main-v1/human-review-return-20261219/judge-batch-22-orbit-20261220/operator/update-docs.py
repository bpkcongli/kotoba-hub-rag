import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


ROOT = Path('/home/user/Testing/kotoba-hub-rag')
BASE = ROOT / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
EVIDENCE = BASE / 'judge-batch-22-orbit-20261220'
PREFIX = '../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-22-orbit-20261220'


def read(path: Path) -> dict:
    return json.loads(path.read_text(encoding='utf-8'))


def fmt(value: int) -> str:
    return f'{value:,}'.replace(',', '.')


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')


r = read(EVIDENCE / 'receipt.json')
observed = read(EVIDENCE / 'observed-cli-usage.json')
u = observed['observedKnownSubtotal']
assert r['executedNewSessions'] == 100
assert r['unknownSessions'] == r['inFlightSessions'] == 0
assert r['status'] in ['COMPLETED', 'COMPLETED_WITH_RETAINED_FAILURE']
valid = r['strictValidNewResponses']
failed = r['failedNewResponses']
summary = f'{valid} valid/{failed} gagal dari 100 sesi baru Orbit'

report = f'''# EXP-03: judge batch 22 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 22 terminal: {valid} respons valid dan {failed}
respons gagal dari 100 sesi baru. Tidak ada UNKNOWN atau task batch yang belum
dicoba.** EXP-03 tetap terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 22 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi]({PREFIX}/authorization.json) dan
[persetujuan dispatch]({PREFIX}/dispatch-consent.json) mengikat tepat 100 ID
frozen serta hash batch, export dan receipt batch 21. Tidak ada izin retry
atau batch 23.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01-21 dengan enam lapisan
recovery berizin. Seluruh task batch 22 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch22-orbit-20261220`
menyalin 2.100 outcome terpilih serta metadata recovery v6. Seluruh 10.500
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, {local_time(r['startedAt'])} sampai {local_time(r['finishedAt'])} WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | {valid} / {failed} / 0 |
| Task batch belum dicoba / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {r['cumulativeTaskOutcomes']} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {r['cumulativeActualSessionAttempts']} / {r['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {r['cumulativeUnattemptedTasks']} |
| Sampel manusia terminal | 480 / 480 |

Kumulatif mempertahankan 13 failure asli recovery sebagai attempt aktual.
Salinan baseline tidak dihitung sebagai call baru. Batch 18 tetap memiliki
100 valid terpilih dari 102 attempt aktual. Usage billable, biaya, served
revision dan retry internal provider yang tidak teramati tetap null.

Observasi token client tersedia untuk {observed['sessionsWithObservedCliUsage']}/{observed['actualSessions']} sesi:
{fmt(u['input_tokens'])} input token (termasuk {fmt(u['cached_input_tokens'])} cached input) dan
{fmt(u['output_tokens'])} output token (termasuk {fmt(u['reasoning_output_tokens'])} reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang.
[Ringkasan observasi client]({PREFIX}/observed-cli-usage.json) mempertahankan
nilai mentah serta hash result. Observasi ini belum memverifikasi usage
billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi {r['actualUniqueSessionIdsVerified']} session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.

Agent utama memeriksa source, test dan binding artefak. Subagent reviewer
melaporkan tidak memiliki akses filesystem atau shell, sehingga review
independen tidak terlaksana. Catatan ini tidak dihitung sebagai hasil
"tanpa temuan" atau verifikasi hasil terminal independen.

Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena
`MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Kelengkapan sampel tidak
memberi izin pooling atau membuktikan reliabilitas. Penutupan EXP-03 dan
analisis akhir EXP-04 tetap terpisah.

- [Receipt]({PREFIX}/receipt.json)
- [Audit kumulatif]({PREFIX}/audit/analysis.json)
- [Manifest workspace]({PREFIX}/workspace-manifest.json)
- [Snapshot launcher]({PREFIX}/launcher/manifest.json)
- [Verifikasi akhir]({PREFIX}/final-verification.json)

Antrean berada pada batch 23 dengan `automaticDispatch=false`. Batch 23 belum
diotorisasi atau dijalankan.
'''
(ROOT / 'docs/research/EXP-03-judge-batch-22.md').write_text(report, encoding='utf-8')

path = ROOT / 'docs/research/EXP-03-human-review-results.md'
text = path.read_text(encoding='utf-8')
replacements = {
    'Batch judge 01–21 telah terminal': 'Batch judge 01–22 telah terminal',
    'Batch 21 terminal dengan 99 respons valid dan satu failure schema dari 100 sesi baru.': f'Batch 22 terminal dengan {valid} respons valid dan {failed} respons gagal dari 100 sesi baru.',
    'batch 03–21 memakai Orbit': 'batch 03–22 memakai Orbit',
    'Observasi token client batch 21': 'Observasi token client batch 22',
    '| Total | | 2100 | 2093 | 7 | 2113 | |': f'| 22 | Orbit | 100 | {valid} | {failed} | 100 | [Laporan](EXP-03-judge-batch-22.md) |\n| Total | | {r["cumulativeTaskOutcomes"]} | {r["cumulativeSelectedValidOutcomes"]} | {r["cumulativeSelectedFailedOutcomes"]} | {r["cumulativeActualSessionAttempts"]} | |',
    '2113 attempt dengan 20 kegagalan, sedangkan hasil terpilih mencakup 2100': f'{r["cumulativeActualSessionAttempts"]} attempt dengan {r["cumulativeActualFailedAttempts"]} kegagalan, sedangkan hasil terpilih mencakup {r["cumulativeTaskOutcomes"]}',
    'task dengan 7 kegagalan setelah pemulihan kedua batch 18 serta batch 19–21.': f'task dengan {r["cumulativeSelectedFailedOutcomes"]} kegagalan setelah pemulihan kedua batch 18 serta batch 19–22.',
    'Tersisa 233 task judge': f'Tersisa {r["cumulativeUnattemptedTasks"]} task judge',
    'Antrean berada pada batch 22': 'Antrean berada pada batch 23',
    'Batch 22 belum diotorisasi atau dijalankan.': 'Batch 23 belum diotorisasi atau dijalankan.',
    '2113 session ID': f'{r["actualUniqueSessionIdsVerified"]} session ID',
    'Sebanyak 1908 hasil task terpilih Orbit': f'Sebanyak {r["selectedJudgeCohorts"]["exp-03-judge-orbit-v1"]} hasil task terpilih Orbit',
    'Orbit mencakup 1921 attempt': f'Orbit mencakup {r["actualJudgeCohorts"]["exp-03-judge-orbit-v1"]} attempt',
    '1.926.210 input token (termasuk 832.000 cached\ninput) dan 200.425 output token (termasuk 17.400 reasoning output)': f'{fmt(u["input_tokens"])} input token (termasuk {fmt(u["cached_input_tokens"])} cached\ninput) dan {fmt(u["output_tokens"])} output token (termasuk {fmt(u["reasoning_output_tokens"])} reasoning output)',
}
for old, new in replacements.items():
    assert old in text, old
    text = text.replace(old, new)

for suffix in ['observed-cli-usage.json', 'audit/analysis.json', 'receipt.json', 'final-verification.json']:
    old = f'judge-batch-21-orbit-20261220/{suffix}'
    assert old in text, old
    text = text.replace(old, f'judge-batch-22-orbit-20261220/{suffix}')

anchor = 'Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable\ndan failure yang dipertahankan.'
assert text.count(anchor) == 1
text = text.replace(anchor, f'[Batch 22](EXP-03-judge-batch-22.md) terminal dengan {valid} respons valid dan\n{failed} respons gagal dari 100 sesi baru melalui Orbit, tanpa retry operator. Seluruh\n10.500 artefak baseline dan lineage enam lapisan dipertahankan.\n\n' + anchor)
path.write_text(text, encoding='utf-8')

status = (f'[Status penilaian EXP-03, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): '
          f'[batch 22](docs/research/EXP-03-judge-batch-22.md) terminal dengan {summary}. '
          f'Kumulatif {r["cumulativeTaskOutcomes"]} outcome terpilih ({r["cumulativeSelectedValidOutcomes"]} valid/{r["cumulativeSelectedFailedOutcomes"]} gagal) dan {r["cumulativeActualSessionAttempts"]} attempt aktual; {r["cumulativeUnattemptedTasks"]} task belum dicoba. '
          'Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. '
          'Batch 23 belum diotorisasi; EXP-03 tetap terbuka.')
for name in ['TASK_BREAKDOWN.md', 'PRD.md']:
    path = ROOT / name
    lines = path.read_text(encoding='utf-8').splitlines()
    assert lines[2].startswith('[Status ')
    lines[2] = status if name == 'TASK_BREAKDOWN.md' else status.replace('Status penilaian', 'Status judge')
    if name == 'TASK_BREAKDOWN.md':
        for index, line in enumerate(lines):
            if '| [ ] | EXP-03 / research-evaluator |' in line:
                lines[index] = line[:line.index('[Rekap judge]')] + (
                    '[Rekap judge](docs/research/EXP-03-human-review-results.md): batch 01–22 terminal; '
                    f'[batch 22](docs/research/EXP-03-judge-batch-22.md) terminal dengan {summary}. '
                    f'Kumulatif {r["cumulativeTaskOutcomes"]} outcome terpilih/{r["cumulativeActualSessionAttempts"]} attempt aktual, dengan 13 failure asli recovery dipertahankan '
                    f'dan {r["cumulativeUnattemptedTasks"]} task belum dicoba. Sampel manusia 480/480 slot terminal; pooling ICC lintas provider tertahan. '
                    'Batch 23 belum diotorisasi. EXP-03 tetap terbuka. |')
    path.write_text('\n'.join(lines) + '\n', encoding='utf-8')

path = ROOT / 'ARCHITECTURE.md'
text = path.read_text(encoding='utf-8')
old = 'Kumulatif terkini 2100 outcome terpilih/2113 attempt aktual, termasuk 13 failure asli recovery; 233 task belum dicoba. Batch 22 menunggu otorisasi; pooling ICC lintas provider tetap tertahan.'
assert old in text
text = text.replace(old, f'[Batch 22](docs/research/EXP-03-judge-batch-22.md) terminal dengan {summary}; workspace menyalin 2100 outcome dan 10500 artefak baseline dengan lineage v6. Kumulatif terkini {r["cumulativeTaskOutcomes"]} outcome terpilih/{r["cumulativeActualSessionAttempts"]} attempt aktual, termasuk 13 failure asli recovery; {r["cumulativeUnattemptedTasks"]} task belum dicoba. Batch 23 menunggu otorisasi; pooling ICC lintas provider tetap tertahan.')
path.write_text(text, encoding='utf-8')

path = ROOT / 'tools/exp-03-scoring/README.md'
text = path.read_text(encoding='utf-8')
old = '13 failure asli recovery. Sebanyak 233 task belum dicoba; batch 22 belum\ndiotorisasi.'
assert old in text
text = text.replace(old, '13 failure asli recovery. Sebanyak 233 task belum dicoba pada penutupan batch 21;\notorisasi batch 22 dicatat di bawah.')
text += f'''
## Batch 22

[Batch 22](../../docs/research/EXP-03-judge-batch-22.md) terminal dengan
{summary}, tanpa retry operator. Workspace
menyalin 2100 outcome terpilih dan 10500 artefak baseline dengan lineage v6.
Audit memisahkan {r['cumulativeTaskOutcomes']} outcome terpilih dari {r['cumulativeActualSessionAttempts']} attempt aktual, termasuk
13 failure asli recovery. Sebanyak {r['cumulativeUnattemptedTasks']} task belum dicoba; batch 23 belum
diotorisasi. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.
'''
path.write_text(text, encoding='utf-8')
print(json.dumps({'reportsUpdated': 6, 'batch': 22, 'nextBatch': 23}))
