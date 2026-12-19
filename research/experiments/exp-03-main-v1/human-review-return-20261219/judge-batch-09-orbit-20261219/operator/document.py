import json, re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

B = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
E = B / 'judge-batch-09-orbit-20261219'
r = json.loads((E / 'receipt.json').read_text())
assert r['inFlightSessions'] == r['unknownSessions'] == 0
n, v, f = (r[k] for k in ['executedNewSessions', 'strictValidNewResponses', 'failedNewResponses'])
total, attempts = r['cumulativeTaskOutcomes'], r['cumulativeActualSessionAttempts']
remaining = f"{r['cumulativeUnattemptedTasks']:,}".replace(',', '.')
complete = n == 100
state = 'selesai' if complete else 'parsial / HOLD'
next_text = ('Antrean menunjuk batch 10 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.' if complete else f'Antrean tetap pada batch 09 dengan `automaticDispatch=false`; {100-n} task belum dicoba. Kelanjutan mengikuti guard rekonsiliasi; retry memerlukan otorisasi eksplisit peneliti.')
def once(s, old, new):
    assert s.count(old) == 1, old
    return s.replace(old, new)
def local(t):
    return datetime.fromisoformat(t.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%d-%m-%Y %H:%M:%S')

report = Path('docs/research/EXP-03-judge-batch-08.md').read_text()
report = report.replace('batch 08', 'batch 09').replace('Batch 08', 'Batch 09').replace('batch 8 ', 'batch 9 ').replace('batch-08', 'batch-09').replace('batch08', 'batch09')
report = report.replace('receipt pemulihan batch 07', 'receipt batch 08').replace('ledger batch 01-07', 'ledger batch 01-08').replace('menyalin 700 outcome', 'menyalin 800 outcome').replace('dari pemulihan batch 07', 'dari batch 08').replace('3.500 artefak', '4.000 artefak')
start = report.index('Peluncuran pertama tertahan sandbox')
end = report.index('Sesi berlangsung pada', start)
report = report[:start] + 'Peluncuran memakai izin eksekusi yang diperlukan untuk spawn client dan akses Orbit. Konfigurasi global diperiksa tanpa perubahan.\n\n' + report[end:]
start = report.index('Sesi berlangsung pada **')
end = report.index(' WIB**', start)
report = report[:start] + f"Sesi berlangsung pada **{local(r['startedAt'])} sampai\n{local(r['finishedAt'])}" + report[end:]
report = report.replace('Batch 09 selesai: **100 respons valid, 0 gagal dan 0 task belum dicoba**', f'Batch 09 {state}: **{v} respons valid, {f} gagal dan {100-n} task belum dicoba**').replace('Seluruh 100 sesi baru terminal', f'Seluruh {n} sesi baru terminal')
report = report.replace('| 100 / 100 |', f'| 100 / {n} |').replace('| 100 / 0 / 0 |', f'| {v} / {f} / 0 |').replace('| Task batch 09 belum dicoba | 0 |', f'| Task batch 09 belum dicoba | {100-n} |').replace('| 800 / 797 / 3 |', f"| {total} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |").replace('| 811 / 14 |', f"| {attempts} / {r['cumulativeActualFailedAttempts']} |").replace('1.533', remaining)
report = report.replace('tepat 100 baris', f'tepat {n} baris').replace('811 session ID', f'{attempts} session ID').replace('Sebanyak 608 outcome', f"Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome").replace('619 attempt', f"{r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt")
report = report.replace('Antrean menunjuk batch 09 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.', next_text)
if f:
    report = report.replace('## Verifikasi dan batas hasil', f'[Rincian failure](../../{E}/failure-diagnostic.json) menyimpan failure asli; tidak ada retry atau perbaikan respons.\n\n## Verifikasi dan batas hasil')
with Path('docs/research/EXP-03-judge-batch-09.md').open('x') as out:
    out.write(report)

p = Path('docs/research/EXP-03-human-review-results.md')
s = p.read_text()
s = once(s, 'Tanggal: 19 Desember 2026.', 'Tanggal: 20 Desember 2026.')
s = once(s, 'Batch 08 selesai dengan 100 valid/0 gagal\ndari 100 sesi baru.', f'Batch 08 selesai. Batch 09 {state} dengan {v} valid/{f} gagal\ndari {n} sesi baru.')
s = once(s, 'batch 03–08 memakai Orbit', 'batch 03–09 memakai Orbit')
s = re.sub(r'^\| Total \|.*$', f'| 09 | Orbit | {n} | {v} | {f} | {n} | [Laporan](EXP-03-judge-batch-09.md) |\n' + f"| Total | | {total} | {r['cumulativeSelectedValidOutcomes']} | {r['cumulativeSelectedFailedOutcomes']} | {attempts} | |", s, flags=re.M)
s = once(s, '811 attempt dengan 14 kegagalan, sedangkan hasil terpilih mencakup 800\ntask dengan 3 kegagalan setelah batch 08.', f"{attempts} attempt dengan {r['cumulativeActualFailedAttempts']} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {r['cumulativeSelectedFailedOutcomes']} kegagalan setelah batch 09.")
start = s.index('Sampel manusia tetap 480/480 slot terminal,', s.index('## Status audit terkini'))
end = s.index('## Keputusan sumber skor', start)
s = s[:start] + f"[Batch 09](EXP-03-judge-batch-09.md) {state}: {n} sesi baru,\n{v} respons valid, {f} gagal dan {100-n} task batch belum dicoba.\nSeluruh attempt baru melalui Orbit; tidak ada retry operator.\n\nSampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable\ndan failure yang dipertahankan. Status terminal tidak berarti seluruh slot\nmemiliki skor semantik valid. Tersisa {remaining} task judge seluruh antrean.\n{next_text}\n\n[Audit kumulatif](../../{E}/audit/analysis.json)\ndan [receipt terbaru](../../{E}/receipt.json) menjadi acuan angka terkini.\nAudit memverifikasi seluruh hash artefak terpilih dan {attempts} session ID\naktual unik; seluruh ledger lama dan lineage empat lapisan dipertahankan.\n\n" + s[end:]
s = once(s, 'Sebanyak 608 hasil task terpilih Orbit', f"Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} hasil task terpilih Orbit")
s = once(s, 'riwayat aktual Orbit mencakup 619 attempt', f"riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt")
s = once(s, 'judge-batch-08-orbit-20261219/verification.json', 'judge-batch-09-orbit-20261219/verification.json')
p.write_text(s)
for filename, prefix in [('PRD.md', 'Status judge EXP-03'), ('TASK_BREAKDOWN.md', 'Status penilaian EXP-03')]:
    p = Path(filename)
    s = p.read_text()
    s = re.sub(rf'^\[{prefix},.*$', f'[{prefix}, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): [batch 09](docs/research/EXP-03-judge-batch-09.md) {state} dengan {v} valid/{f} gagal dari {n} sesi baru. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba. Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.', s, count=1, flags=re.M)
    if filename == 'TASK_BREAKDOWN.md':
        s = once(s, '[batch 08](docs/research/EXP-03-judge-batch-08.md) selesai (100 valid/0 gagal, 0 belum dicoba)', f'[batch 09](docs/research/EXP-03-judge-batch-09.md) {state} ({v} valid/{f} gagal, {100-n} belum dicoba)')
    p.write_text(s)
p = Path('ARCHITECTURE.md')
s = p.read_text()
s = once(s, '[Judge EXP-03, 19 Desember 2026]', '[Judge EXP-03, 20 Desember 2026]')
s = once(s, 'Accounting membedakan 800 outcome terpilih dari 811 attempt aktual, termasuk sebelas failure asli pemulihan.', f'[Batch 09](docs/research/EXP-03-judge-batch-09.md) menyalin 800 outcome dan mempertahankan metadata recovery empat lapisan. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual, termasuk sebelas failure asli pemulihan.')
p.write_text(s)
p = Path('tools/exp-03-scoring/README.md')
s = p.read_text()
needle = 'Accounting kumulatif memisahkan 800 outcome terpilih dari 811 attempt aktual.'
s = once(s, needle, needle + f'\n\n[Batch 09](../../docs/research/EXP-03-judge-batch-09.md) memakai 100 task baru melalui Orbit. Workspace menyalin 800 outcome dan metadata recovery empat lapisan. Batch {state} dengan {v} valid/{f} gagal dari {n} sesi baru; {100-n} task belum dicoba. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.')
p.write_text(s)
print(json.dumps({'documentationWritten': True, 'state': state, 'executed': n}))
