import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


root = Path('/home/user/Testing/kotoba-hub-rag')
base = root / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
evidence = base / 'judge-batch-21-orbit-20261220'
r = json.loads((evidence / 'receipt.json').read_text())
observed = json.loads((evidence / 'observed-cli-usage.json').read_text())
assert r['status'] == 'COMPLETED_WITH_RETAINED_FAILURE'
assert r['executedNewSessions'] == 100 and r['strictValidNewResponses'] == 99
assert r['failedNewResponses'] == 1


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')


report = f'''# EXP-03: judge batch 21 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 21 terminal: 99 respons valid dan satu failure schema dari 100 sesi
baru. Tidak ada UNKNOWN atau task batch yang belum dicoba.** EXP-03 masih
terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 21 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
Otorisasi terikat tepat 100 ID frozen serta hash batch, export dan receipt
batch 20. Tidak ada izin batch 22 atau retry tambahan.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01–20 dengan enam lapisan
recovery berizin. Seluruh task batch 21 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch21-orbit-20261220`
menyalin 2.000 outcome terpilih serta metadata recovery v6. Seluruh 10.000
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, {local_time(r['startedAt'])} sampai {local_time(r['finishedAt'])} WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 99 / 1 / 0 |
| Task batch belum dicoba / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {r['cumulativeTaskOutcomes']} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {r['cumulativeActualSessionAttempts']} / {r['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {r['cumulativeUnattemptedTasks']} |
| Sampel manusia terminal | 480 / 480 |

Segmen awal berhenti setelah 20 sesi: 19 valid dan satu failure schema karena
field wajib `assessment.ratings.syllabus_compliance.reason` tidak tersedia.
[Diagnosis](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/failure-diagnostic.json)
dan respons asli tetap disimpan. Setelah
[rekonsiliasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/failure-reconciliation-v2.json),
kelanjutan hanya mengirim 80 task yang belum dicoba. Seluruh 100 artefak
segmen pertama tetap identik; failure tidak mendapat skor semantik atau retry.

Kumulatif mencakup 13 failure asli recovery yang dipertahankan. Salinan
baseline tidak dihitung sebagai call baru. Batch 18 tetap memiliki 100 valid
terpilih dari 102 attempt aktual. Usage billable, biaya, served revision dan retry
internal provider yang tidak teramati tetap null.

Seluruh {observed['sessionsWithObservedCliUsage']} sesi memiliki observasi token dari client:
{observed['observedKnownSubtotal']['input_tokens']:,} input token (termasuk
{observed['observedKnownSubtotal']['cached_input_tokens']:,} cached input) dan
{observed['observedKnownSubtotal']['output_tokens']:,} output token (termasuk
{observed['observedKnownSubtotal']['reasoning_output_tokens']:,} reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang. [Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/observed-cli-usage.json)
mempertahankan setiap nilai mentah dan hash result. Angka client belum
memverifikasi usage billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi {r['actualUniqueSessionIdsVerified']} session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.
Agent utama memeriksa source, test dan binding artefak. Review subagent
terbatas pada cuplikan prosedur dari parent, tanpa akses filesystem atau
verifikasi hasil terminal independen.

Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik.
ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak memberi izin pooling atau membuktikan reliabilitas.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/authorization.json)
- [Persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/dispatch-consent.json)
- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/workspace-manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-21-orbit-20261220/final-verification.json)

Antrean berada pada batch 22 dengan `automaticDispatch=false`. Batch 22 belum
diotorisasi atau dijalankan.
'''
report = report.replace('01–20', '01-20')
for value in observed['observedKnownSubtotal'].values():
    report = report.replace(f'{value:,}', f'{value:,}'.replace(',', '.'))
(root / 'docs/research/EXP-03-judge-batch-21.md').write_text(report)

path = root / 'docs/research/EXP-03-human-review-results.md'
text = path.read_text()
replacements = {
    'Batch judge 01–20 telah terminal': 'Batch judge 01–21 telah terminal',
    'Batch 20 selesai dengan 100 respons valid dari 100 sesi baru, tanpa failure.': 'Batch 21 terminal dengan 99 respons valid dan satu failure schema dari 100 sesi baru.',
    'batch 03–20 memakai Orbit': 'batch 03–21 memakai Orbit',
    'Observasi token client batch 20': 'Observasi token client batch 21',
    'judge-batch-20-orbit-20261220/observed-cli-usage.json': 'judge-batch-21-orbit-20261220/observed-cli-usage.json',
    '| Total | | 2000 | 1994 | 6 | 2013 | |': '| 21 | Orbit | 100 | 99 | 1 | 100 | [Laporan](EXP-03-judge-batch-21.md) |\n| Total | | 2100 | 2093 | 7 | 2113 | |',
    '2013 attempt dengan 19 kegagalan, sedangkan hasil terpilih mencakup 2000': '2113 attempt dengan 20 kegagalan, sedangkan hasil terpilih mencakup 2100',
    'serta batch 19–20.': 'serta batch 19–21.',
    'Tersisa 333 task judge': 'Tersisa 233 task judge',
    'Antrean berada pada batch 21': 'Antrean berada pada batch 22',
    'Batch 21 belum diotorisasi atau dijalankan.': 'Batch 22 belum diotorisasi atau dijalankan.',
    '2013 session ID': '2113 session ID',
    'Sebanyak 1808 hasil task terpilih Orbit': 'Sebanyak 1908 hasil task terpilih Orbit',
    'Orbit mencakup 1821 attempt': 'Orbit mencakup 1921 attempt',
}
for old, new in replacements.items():
    assert old in text, old
    text = text.replace(old, new)
u = observed['observedKnownSubtotal']
fmt = lambda value: f'{value:,}'.replace(',', '.')
old_usage = '1.903.545 input token (termasuk 815.360 cached\ninput) dan 187.653 output token (termasuk 14.880 reasoning output)'
assert old_usage in text
text = text.replace('task dengan 6 kegagalan setelah pemulihan kedua batch 18 serta batch 19–21.', 'task dengan 7 kegagalan setelah pemulihan kedua batch 18 serta batch 19–21.')
text = text.replace(old_usage, f"{fmt(u['input_tokens'])} input token (termasuk {fmt(u['cached_input_tokens'])} cached\ninput) dan {fmt(u['output_tokens'])} output token (termasuk {fmt(u['reasoning_output_tokens'])} reasoning output)")
anchor = 'Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable\ndan failure yang dipertahankan.'
assert text.count(anchor) == 1
text = text.replace(anchor, '[Batch 21](EXP-03-judge-batch-21.md) terminal dengan 99 respons valid dan\nsatu failure schema dari 100 sesi baru melalui Orbit, tanpa retry operator. Seluruh 10.000\nartefak baseline dan lineage enam lapisan dipertahankan.\n\n' + anchor)
for suffix in ['audit/analysis.json', 'receipt.json', 'final-verification.json']:
    old = f'judge-batch-20-orbit-20261220/{suffix}'
    assert old in text
    text = text.replace(old, f'judge-batch-21-orbit-20261220/{suffix}')
path.write_text(text)

assert r['cumulativeTaskOutcomes'] == 2100
assert r['cumulativeActualSessionAttempts'] == 2113
assert r['cumulativeSelectedValidOutcomes'] == 2093
assert r['cumulativeSelectedFailedOutcomes'] == 7
assert r['cumulativeUnattemptedTasks'] == 233
status = ('[Status penilaian EXP-03, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): '
          '[batch 21](docs/research/EXP-03-judge-batch-21.md) terminal dengan 99 valid/1 gagal dari 100 sesi baru Orbit. '
          'Kumulatif 2100 outcome terpilih (2093 valid/7 gagal) dan 2113 attempt aktual; 233 task belum dicoba. '
          'Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. '
          'Batch 22 belum diotorisasi; EXP-03 tetap terbuka.')
for name in ['TASK_BREAKDOWN.md', 'PRD.md']:
    path = root / name
    lines = path.read_text().splitlines()
    assert lines[2].startswith('[Status ')
    lines[2] = status if name == 'TASK_BREAKDOWN.md' else status.replace('Status penilaian', 'Status judge')
    if name == 'TASK_BREAKDOWN.md':
        for index, line in enumerate(lines):
            if '| [ ] | EXP-03 / research-evaluator |' in line:
                lines[index] = line[:line.index('[Rekap judge]')] + (
                    '[Rekap judge](docs/research/EXP-03-human-review-results.md): batch 01–21 terminal; '
                    '[batch 21](docs/research/EXP-03-judge-batch-21.md) terminal dengan 99 valid/1 gagal dari 100 sesi baru Orbit. '
                    'Kumulatif 2100 outcome terpilih/2113 attempt aktual, dengan 13 failure asli recovery dipertahankan '
                    'dan 233 task belum dicoba. Sampel manusia 480/480 slot terminal; pooling ICC lintas provider tertahan. '
                    'Batch 22 belum diotorisasi. EXP-03 tetap terbuka. |')
    path.write_text('\n'.join(lines) + '\n')

path = root / 'ARCHITECTURE.md'
lines = path.read_text().splitlines()
old = 'Kumulatif terkini 2000 outcome terpilih/2013 attempt aktual, termasuk 13 failure asli recovery; 333 task belum dicoba. Batch 21 menunggu otorisasi; pooling ICC lintas provider tetap tertahan.'
assert old in lines[2]
lines[2] = lines[2].replace(old, '[Batch 21](docs/research/EXP-03-judge-batch-21.md) terminal dengan 99 respons valid dan satu failure schema dari 100 sesi baru Orbit; workspace menyalin 2000 outcome dan 10000 artefak baseline dengan lineage v6. Kumulatif terkini 2100 outcome terpilih/2113 attempt aktual, termasuk 13 failure asli recovery; 233 task belum dicoba. Batch 22 menunggu otorisasi; pooling ICC lintas provider tetap tertahan.')
path.write_text('\n'.join(lines) + '\n')

path = root / 'tools/exp-03-scoring/README.md'
text = path.read_text()
old = '13 failure asli recovery. Sebanyak 333 task belum dicoba; batch 21 belum\ndiotorisasi.'
assert old in text
text = text.replace(old, '13 failure asli recovery. Sebanyak 333 task belum dicoba pada penutupan batch 20;\notorisasi batch 21 dicatat di bawah.')
text += '''
## Batch 21

[Batch 21](../../docs/research/EXP-03-judge-batch-21.md) selesai dengan
99 valid/1 gagal dari 100 sesi baru Orbit, tanpa retry operator. Workspace
menyalin 2000 outcome terpilih dan 10000 artefak baseline dengan lineage v6.
Audit memisahkan 2100 outcome terpilih dari 2113 attempt aktual, termasuk
13 failure asli recovery. Sebanyak 233 task belum dicoba; batch 22 belum
diotorisasi. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.
'''
path.write_text(text)
print(json.dumps({'reportsUpdated': 6, 'newBatchReport': 'docs/research/EXP-03-judge-batch-21.md'}))

