import json
from pathlib import Path


ROOT = Path('/home/user/Testing/kotoba-hub-rag')
BASE = ROOT / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
EVIDENCE = BASE / 'judge-batch-24-orbit-20261220'
receipt = json.loads((EVIDENCE / 'receipt.json').read_text())
observed = json.loads((EVIDENCE / 'observed-cli-usage.json').read_text())
assert receipt['executedNewSessions'] == 33
assert receipt['unknownSessions'] == receipt['inFlightSessions'] == 0
assert receipt['cumulativeUnattemptedTasks'] == 0
valid = receipt['strictValidNewResponses']
failed = receipt['failedNewResponses']


def fmt(value: int) -> str:
    return f'{value:,}'.replace(',', '.')


path = ROOT / 'docs/research/EXP-03-human-review-results.md'
text = path.read_text()
text = text.replace('Batch judge 01–23 telah terminal', 'Batch judge 01–24 telah terminal')
text = text.replace('Batch 23 terminal dengan 100 respons valid dan 0 respons gagal dari 100 sesi baru.', f'Batch 24 terminal dengan {valid} respons valid dan {failed} respons gagal dari 33 sesi baru.')
text = text.replace('batch 03–23 memakai Orbit', 'batch 03–24 memakai Orbit')
text = text.replace('Observasi token client batch 23', 'Observasi token client batch 24')
u = observed['observedKnownSubtotal']
text = text.replace('tersedia untuk 100/100 sesi: 1.915.977 input token (termasuk 832.000 cached\ninput) dan 206.972 output token (termasuk 15.993 reasoning output).', f'tersedia untuk {observed["sessionsWithObservedCliUsage"]}/33 sesi: {fmt(u["input_tokens"])} input token (termasuk {fmt(u["cached_input_tokens"])} cached\ninput) dan {fmt(u["output_tokens"])} output token (termasuk {fmt(u["reasoning_output_tokens"])} reasoning output).')
old = '| Total | | 2300 | 2293 | 7 | 2313 | |'
assert old in text
text = text.replace(old, f'| 24 | Orbit | 33 | {valid} | {failed} | 33 | [Laporan](EXP-03-judge-batch-24.md) |\n| Total | | {receipt["cumulativeTaskOutcomes"]} | {receipt["cumulativeSelectedValidOutcomes"]} | {receipt["cumulativeSelectedFailedOutcomes"]} | {receipt["cumulativeActualSessionAttempts"]} | |')
text = text.replace('2313 attempt dengan 20 kegagalan, sedangkan hasil terpilih mencakup 2300', f'{receipt["cumulativeActualSessionAttempts"]} attempt dengan {receipt["cumulativeActualFailedAttempts"]} kegagalan, sedangkan hasil terpilih mencakup {receipt["cumulativeTaskOutcomes"]}')
text = text.replace('task dengan 7 kegagalan setelah pemulihan kedua batch 18 serta batch 19–23.', f'task dengan {receipt["cumulativeSelectedFailedOutcomes"]} kegagalan setelah pemulihan kedua batch 18 serta batch 19–24.')
old = '''Tersisa 33 task judge seluruh antrean.
Antrean berada pada batch 24 dengan `automaticDispatch=false`.
[Batch 24](EXP-03-judge-batch-24.md) telah diotorisasi untuk 33 task terakhir,
tetapi HOLD sebelum dispatch: automatic approval review meminta persetujuan
pengiriman payload penelitian ke Orbit yang spesifik. Tidak ada sesi atau
checkpoint baru; preflight identik pada 2.400 baris dan 11.500 artefak baseline
terverifikasi. Antrean dan receipt batch 23 tetap menjadi status eksekusi terkini.'''
assert old in text
text = text.replace(old, f'''Seluruh 2.333 task judge telah terminal;
tidak ada task yang belum dicoba. `nextBatch=null` dan `automaticDispatch=false`.

[Batch 24](EXP-03-judge-batch-24.md) menutup 33 sesi baru melalui Orbit:
{valid} valid dan {failed} gagal. Penolakan approval awal diselesaikan melalui
persetujuan payload/biaya eksplisit peneliti. Satu respons gagal schema karena
`requestSha256` berisi 65 karakter; setelah rekonsiliasi, hanya 30 task belum
dicoba yang dilanjutkan. Failure asli dipertahankan tanpa retry atau perbaikan.
Seluruh 11.500 artefak baseline serta lineage enam lapisan identik.''')
for suffix in ['observed-cli-usage.json', 'audit/analysis.json', 'receipt.json', 'final-verification.json']:
    text = text.replace(f'judge-batch-23-orbit-20261220/{suffix}', f'judge-batch-24-orbit-20261220/{suffix}')
text = text.replace('2313 session ID', f'{receipt["actualUniqueSessionIdsVerified"]} session ID')
text = text.replace('Sebanyak 2108 hasil task terpilih Orbit', f'Sebanyak {receipt["selectedJudgeCohorts"]["exp-03-judge-orbit-v1"]} hasil task terpilih Orbit')
text = text.replace('Orbit mencakup 2121 attempt', f'Orbit mencakup {receipt["actualJudgeCohorts"]["exp-03-judge-orbit-v1"]} attempt')
path.write_text(text)

status = (f'[Status penilaian EXP-03, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): '
          f'[batch 24](docs/research/EXP-03-judge-batch-24.md) terminal dengan {valid} valid/{failed} gagal dari 33 sesi baru Orbit. '
          f'Seluruh 24 batch terminal: {receipt["cumulativeTaskOutcomes"]} outcome terpilih ({receipt["cumulativeSelectedValidOutcomes"]} valid/{receipt["cumulativeSelectedFailedOutcomes"]} gagal) dan {receipt["cumulativeActualSessionAttempts"]} attempt aktual; 0 task belum dicoba. '
          'Sampel manusia 480/480 slot terminal; pooling ICC lintas provider tertahan. EXP-03 tetap terbuka untuk keputusan sumber skor/NE dan rekonsiliasi akhir.')
for name in ['PRD.md', 'TASK_BREAKDOWN.md']:
    path = ROOT / name
    lines = path.read_text().splitlines()
    assert lines[2].startswith('[Status ')
    lines[2] = status if name == 'TASK_BREAKDOWN.md' else status.replace('Status penilaian', 'Status judge')
    if name == 'TASK_BREAKDOWN.md':
        for index, line in enumerate(lines):
            if '| [ ] | EXP-03 / research-evaluator |' in line:
                lines[index] = line[:line.index('[Rekap judge]')] + (
                    '[Rekap judge](docs/research/EXP-03-human-review-results.md): batch 01–24 terminal; '
                    f'[batch 24](docs/research/EXP-03-judge-batch-24.md) terminal dengan {valid} valid/{failed} gagal dari 33 sesi baru Orbit. '
                    f'Kumulatif {receipt["cumulativeTaskOutcomes"]} outcome terpilih/{receipt["cumulativeActualSessionAttempts"]} attempt aktual, termasuk 13 failure asli recovery; '
                    '0 task belum dicoba. Sampel manusia 480/480 terminal; pooling ICC lintas provider tertahan. '
                    'EXP-03 tetap terbuka untuk keputusan sumber skor/NE dan rekonsiliasi akhir; tanpa retry tambahan. |')

    path.write_text('\n'.join(lines) + '\n')

path = ROOT / 'ARCHITECTURE.md'
text = path.read_text()
start = text.index('Kumulatif terkini 2300 outcome terpilih/2313 attempt aktual')
end = text.index('\n', start)
text = text[:start] + (
    f'[Batch 24](docs/research/EXP-03-judge-batch-24.md) terminal dengan {valid} valid/{failed} gagal dari 33 sesi baru Orbit setelah persetujuan payload/biaya eksplisit. '
    'Workspace menyalin 2300 outcome dan 11500 artefak baseline dengan lineage v6. Satu failure schema requestSha256 65 karakter dipertahankan; kelanjutan hanya 30 task belum dicoba, tanpa retry. '
    f'Seluruh 24 batch terminal: {receipt["cumulativeTaskOutcomes"]} outcome terpilih/{receipt["cumulativeActualSessionAttempts"]} attempt aktual, termasuk 13 failure asli recovery; '
    '0 task belum dicoba, nextBatch=null dan automaticDispatch=false. Pooling ICC lintas provider tetap tertahan; EXP-03 tetap terbuka.'
) + text[end:]
path.write_text(text)

path = ROOT / 'tools/exp-03-scoring/README.md'
text = path.read_text()
start = text.index('\n## Batch 24\n')
text = text[:start] + f'''
## Batch 24

[Batch 24](../../docs/research/EXP-03-judge-batch-24.md) terminal dengan
{valid} valid/{failed} gagal dari 33 sesi baru Orbit setelah persetujuan
payload/biaya eksplisit peneliti. Workspace menyalin 2300 outcome dan 11500
artefak baseline dengan lineage v6. Satu failure schema requestSha256 berisi
65 karakter dipertahankan; kelanjutan hanya 30 task belum dicoba, tanpa retry.
Audit memisahkan {receipt['cumulativeTaskOutcomes']} outcome terpilih dari
{receipt['cumulativeActualSessionAttempts']} attempt aktual, termasuk 13 failure asli recovery.
Seluruh 24 batch terminal; 0 task belum dicoba, `nextBatch=null` dan
`automaticDispatch=false`. Sampel manusia 480/480 terminal; pooling ICC
lintas provider tertahan. EXP-03 tetap terbuka untuk keputusan sumber skor/NE
dan rekonsiliasi akhir. Biaya Orbit yang belum terverifikasi tetap null.
'''
path.write_text(text)
print(json.dumps({'reportsUpdated': 5, 'nextBatch': None, 'exp03Complete': False}))
