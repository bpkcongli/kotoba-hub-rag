import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


root = Path('/home/user/Testing/kotoba-hub-rag')
base = root / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
evidence = base / 'judge-batch-20-orbit-20261220'
r = json.loads((evidence / 'receipt.json').read_text())
observed = json.loads((evidence / 'observed-cli-usage.json').read_text())
assert r['status'] == 'COMPLETED'
assert r['executedNewSessions'] == r['strictValidNewResponses'] == 100
assert r['failedNewResponses'] == 0


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')


report = f'''# EXP-03: judge batch 20 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 20 selesai: 100 respons valid dari 100 sesi
baru, tanpa failure, UNKNOWN atau task batch yang belum dicoba.** EXP-03 masih
terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 20 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
Otorisasi terikat tepat 100 ID frozen serta hash batch, export dan receipt
batch 19. Tidak ada izin batch 21 atau retry tambahan.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01–19 dengan enam lapisan
recovery berizin. Seluruh task batch 20 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch20-orbit-20261220`
menyalin 1.900 outcome terpilih serta metadata recovery v6. Seluruh 9.500
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, {local_time(r['startedAt'])} sampai {local_time(r['finishedAt'])} WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | 100 / 0 / 0 |
| Task batch belum dicoba / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {r['cumulativeTaskOutcomes']} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {r['cumulativeActualSessionAttempts']} / {r['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {r['cumulativeUnattemptedTasks']} |
| Sampel manusia terminal | 480 / 480 |

Kumulatif mencakup 13 failure asli recovery yang dipertahankan. Salinan
baseline tidak dihitung sebagai call baru. Batch 18 tetap memiliki 100 valid
terpilih dari 102 attempt aktual. Usage billable, biaya, served revision dan retry
internal provider yang tidak teramati tetap null.

Seluruh {observed['sessionsWithObservedCliUsage']} sesi memiliki observasi token dari client:
{observed['observedKnownSubtotal']['input_tokens']:,} input token (termasuk
{observed['observedKnownSubtotal']['cached_input_tokens']:,} cached input) dan
{observed['observedKnownSubtotal']['output_tokens']:,} output token (termasuk
{observed['observedKnownSubtotal']['reasoning_output_tokens']:,} reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang. [Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/observed-cli-usage.json)
mempertahankan setiap nilai mentah dan hash result. Angka client belum
memverifikasi usage billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi {r['actualUniqueSessionIdsVerified']} session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.
Agent utama memeriksa source, test dan binding artefak. Tidak ada review
subagent pada batch ini.

Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik.
ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak memberi izin pooling atau membuktikan reliabilitas.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/authorization.json)
- [Persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/dispatch-consent.json)
- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/workspace-manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-20-orbit-20261220/final-verification.json)

Antrean berada pada batch 21 dengan `automaticDispatch=false`. Batch 21 belum
diotorisasi atau dijalankan.
'''
report = report.replace('01–19', '01-19')
for value in observed['observedKnownSubtotal'].values():
    report = report.replace(f'{value:,}', f'{value:,}'.replace(',', '.'))
(root / 'docs/research/EXP-03-judge-batch-20.md').write_text(report)

path = root / 'docs/research/EXP-03-human-review-results.md'
text = path.read_text()
text = text.replace('Batch judge 01–19 telah terminal', 'Batch judge 01–20 telah terminal')
text = text.replace('Batch 19 selesai dengan 100 respons valid dari 100 sesi baru, tanpa failure.',
                    'Batch 20 selesai dengan 100 respons valid dari 100 sesi baru, tanpa failure.')
text = text.replace('batch 03–19 memakai Orbit', 'batch 03–20 memakai Orbit')
text = text.replace('Observasi token client batch 19', 'Observasi token client batch 20')
text = text.replace('judge-batch-19-orbit-20261220/observed-cli-usage.json',
                    'judge-batch-20-orbit-20261220/observed-cli-usage.json')
u = observed['observedKnownSubtotal']
fmt = lambda value: f'{value:,}'.replace(',', '.')
text = text.replace('1.917.477 input token (termasuk 823.680 cached\ninput) dan 202.533 output token (termasuk 16.934 reasoning output)',
                    f"{fmt(u['input_tokens'])} input token (termasuk {fmt(u['cached_input_tokens'])} cached\ninput) dan {fmt(u['output_tokens'])} output token (termasuk {fmt(u['reasoning_output_tokens'])} reasoning output)")
text = text.replace('| Total | | 1900 | 1894 | 6 | 1913 | |',
                    '| 20 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-20.md) |\n| Total | | 2000 | 1994 | 6 | 2013 | |')
text = text.replace('1913 attempt dengan 19 kegagalan, sedangkan hasil terpilih mencakup 1900',
                    '2013 attempt dengan 19 kegagalan, sedangkan hasil terpilih mencakup 2000')
text = text.replace('setelah pemulihan kedua batch 18 dan batch 19.',
                    'setelah pemulihan kedua batch 18 serta batch 19–20.')
anchor = 'Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable\ndan failure yang dipertahankan.'
addition = '[Batch 20](EXP-03-judge-batch-20.md) selesai dengan 100 respons valid dari\n100 sesi baru melalui Orbit, tanpa failure atau retry operator. Seluruh 9.500\nartefak baseline dan lineage enam lapisan dipertahankan.\n\n'
assert text.count(anchor) == 1
text = text.replace(anchor, addition + anchor)
text = text.replace('Tersisa 433 task judge', 'Tersisa 333 task judge')
text = text.replace('Antrean berada pada batch 20', 'Antrean berada pada batch 21')
text = text.replace('Batch 20 belum diotorisasi atau dijalankan.', 'Batch 21 belum diotorisasi atau dijalankan.')
for suffix in ['audit/analysis.json', 'receipt.json', 'final-verification.json']:
    text = text.replace(f'judge-batch-19-orbit-20261220/{suffix}', f'judge-batch-20-orbit-20261220/{suffix}')
text = text.replace('1913 session ID', '2013 session ID')
text = text.replace('Sebanyak 1708 hasil task terpilih Orbit', 'Sebanyak 1808 hasil task terpilih Orbit')
text = text.replace('Orbit mencakup 1721 attempt', 'Orbit mencakup 1821 attempt')
path.write_text(text)

status = ('[Status penilaian EXP-03, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): '
          '[batch 20](docs/research/EXP-03-judge-batch-20.md) selesai dengan 100 valid/0 gagal dari 100 sesi baru Orbit. '
          'Kumulatif 2000 outcome terpilih (1994 valid/6 gagal) dan 2013 attempt aktual; 333 task belum dicoba. '
          'Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. '
          'Batch 21 belum diotorisasi; EXP-03 tetap terbuka.')
path = root / 'TASK_BREAKDOWN.md'
lines = path.read_text().splitlines()
assert lines[2].startswith('[Status penilaian EXP-03')
lines[2] = status
for index, line in enumerate(lines):
    if '| [ ] | EXP-03 / research-evaluator |' in line:
        lines[index] = line[:line.index('[Rekap judge]')] + (
            '[Rekap judge](docs/research/EXP-03-human-review-results.md): batch 01–20 terminal; '
            '[batch 20](docs/research/EXP-03-judge-batch-20.md) selesai dengan 100 valid/0 gagal dari 100 sesi baru Orbit. '
            'Kumulatif 2000 outcome terpilih/2013 attempt aktual, dengan 13 failure asli recovery dipertahankan '
            'dan 333 task belum dicoba. Sampel manusia 480/480 slot terminal; pooling ICC lintas provider tertahan. '
            'Batch 21 belum diotorisasi. EXP-03 tetap terbuka. |')
path.write_text('\n'.join(lines) + '\n')

path = root / 'PRD.md'
lines = path.read_text().splitlines()
assert lines[2].startswith('[Status judge EXP-03')
lines[2] = status.replace('Status penilaian', 'Status judge')
path.write_text('\n'.join(lines) + '\n')

path = root / 'ARCHITECTURE.md'
lines = path.read_text().splitlines()
assert lines[2].startswith('[Judge EXP-03')
lines[2] = lines[2].replace('termasuk sebelas failure asli pemulihan',
                            'termasuk dua belas failure asli pemulihan')
lines[2] += (' [Pemulihan kedua batch 18](docs/research/EXP-03-judge-batch-18-recovery-v2.md) '
             'menambah lineage v6 dan menutup satu retry valid; batch 18 memiliki 100 valid dari 102 attempt aktual. '
             '[Batch 19](docs/research/EXP-03-judge-batch-19.md) dan '
             '[batch 20](docs/research/EXP-03-judge-batch-20.md) masing-masing menutup 100 respons valid. '
             'Workspace batch 20 menyalin 1900 outcome dan 9500 artefak baseline, mempertahankan enam lapisan recovery. '
             'Kumulatif terkini 2000 outcome terpilih/2013 attempt aktual, termasuk 13 failure asli recovery; '
             '333 task belum dicoba. Batch 21 menunggu otorisasi; pooling ICC lintas provider tetap tertahan.')
path.write_text('\n'.join(lines) + '\n')

path = root / 'tools/exp-03-scoring/README.md'
text = path.read_text().replace('belum dicoba; batch 20 belum diotorisasi.',
                               'belum dicoba pada penutupan batch 19; otorisasi batch 20 dicatat di bawah.')
text += '''
## Batch 20

[Batch 20](../../docs/research/EXP-03-judge-batch-20.md) selesai dengan
100 valid/0 gagal dari 100 sesi baru Orbit, tanpa retry operator. Workspace
menyalin 1900 outcome terpilih dan 9500 artefak baseline dengan lineage v6.
Audit memisahkan 2000 outcome terpilih dari 2013 attempt aktual, termasuk
13 failure asli recovery. Sebanyak 333 task belum dicoba; batch 21 belum
diotorisasi. Sampel manusia 480/480 terminal dan pooling ICC tetap tertahan.
'''
path.write_text(text)
print(json.dumps({'reportsUpdated': 6, 'newBatchReport': 'docs/research/EXP-03-judge-batch-20.md'}))

