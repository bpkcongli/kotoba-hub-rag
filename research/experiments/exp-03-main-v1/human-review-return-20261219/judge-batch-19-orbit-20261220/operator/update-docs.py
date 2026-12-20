import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


root = Path('/home/user/Testing/kotoba-hub-rag')
base = root / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
evidence = base / 'judge-batch-19-orbit-20261220'
r = json.loads((evidence / 'receipt.json').read_text())
observed = json.loads((evidence / 'observed-cli-usage.json').read_text())
assert r['status'] == 'COMPLETED'
assert r['executedNewSessions'] == r['strictValidNewResponses'] == 100
assert r['failedNewResponses'] == 0


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')


report = f'''# EXP-03: judge batch 19 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 19 selesai: 100 respons valid dari 100 sesi
baru, tanpa failure, UNKNOWN atau task batch yang belum dicoba.** EXP-03 masih
terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 19 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan." Ketika guard
menemukan failure transport baru pada pemulihan batch 18, peneliti memilih:
"Pulihkan dahulu: setujui satu retry failure batch 18".
[Pemulihan kedua batch 18](EXP-03-judge-batch-18-recovery-v2.md) diselesaikan
terlebih dahulu dengan satu respons valid. Otorisasi batch 19 tetap terpisah,
terikat tepat 100 ID frozen serta hash batch, export dan receipt pemulihan.
Tidak ada izin batch 20 atau retry tambahan.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01–18 dengan enam lapisan
recovery berizin. Seluruh task batch 19 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch19-orbit-20261220`
menyalin 1.800 outcome terpilih serta metadata recovery v6. Seluruh 9.000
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
terpilih dari 102 attempt aktual. Usage, biaya, served revision dan retry
internal provider yang tidak teramati tetap null.

Seluruh {observed['sessionsWithObservedCliUsage']} sesi memiliki observasi token dari client:
{observed['observedKnownSubtotal']['input_tokens']:,} input token (termasuk
{observed['observedKnownSubtotal']['cached_input_tokens']:,} cached input) dan
{observed['observedKnownSubtotal']['output_tokens']:,} output token (termasuk
{observed['observedKnownSubtotal']['reasoning_output_tokens']:,} reasoning output).
Subset cache/reasoning tidak dijumlahkan ulang. [Ringkasan observasi client](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/observed-cli-usage.json)
mempertahankan setiap nilai mentah dan hash result. Angka client belum
memverifikasi usage billable, tarif atau settlement Orbit; biaya tetap null.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 100 baris task
yang diotorisasi, memverifikasi {r['actualUniqueSessionIdsVerified']} session ID aktual unik,
serta mempertahankan semua baseline dan lineage enam lapisan.
Agent utama memeriksa source, test dan artefak. Subagent tidak menyediakan
akses filesystem/terminal, sehingga tidak ada klaim review repository independen.

Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik.
ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak memberi izin pooling atau membuktikan reliabilitas.
Penutupan EXP-03 dan analisis akhir EXP-04 tetap terpisah.

- [Otorisasi](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/authorization.json)
- [Persetujuan dispatch](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/dispatch-consent.json)
- [Receipt](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/receipt.json)
- [Audit kumulatif](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/audit/analysis.json)
- [Manifest workspace](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/workspace-manifest.json)
- [Verifikasi akhir](../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-19-orbit-20261220/final-verification.json)

Antrean berada pada batch 20 dengan `automaticDispatch=false`. Batch 20 belum
diotorisasi atau dijalankan.
'''
(root / 'docs/research/EXP-03-judge-batch-19.md').write_text(report)

path = root / 'docs/research/EXP-03-human-review-results.md'
text = path.read_text()
old = '''Tanggal: 20 Desember 2026. Penilaian manusia sudah diterima, divalidasi dan
dikunci. Batch judge 01–18 telah terminal, termasuk pemulihan batch 03, 05, 07 dan 18.
Tujuh sesi pemulihan batch 18 terminal dengan 6 valid/1 gagal baru;
batch 18 memiliki 99 valid/1 gagal terpilih dari 101 attempt aktual dan tetap HOLD.
Audit judge dan EXP-03 masih terbuka.'''
new = '''Tanggal: 20 Desember 2026. Penilaian manusia sudah diterima, divalidasi dan
dikunci. Batch judge 01–19 telah terminal, termasuk pemulihan batch 03, 05, 07 dan 18.
Pemulihan kedua batch 18 berhasil: 100 valid terpilih dari 102 attempt aktual.
Batch 19 selesai dengan 100 respons valid dari 100 sesi baru, tanpa failure.
Audit judge dan EXP-03 masih terbuka.'''
assert old in text
text = text.replace(old, new).replace('batch 03–18 memakai Orbit', 'batch 03–19 memakai Orbit')
old_row = '| 18 | Orbit | 100 | 99 | 1 | 101 | [Pemulihan](EXP-03-judge-batch-18-recovery-v1.md) |'
new_rows = '| 18 | Orbit | 100 | 100 | 0 | 102 | [Pemulihan kedua](EXP-03-judge-batch-18-recovery-v2.md) |\n| 19 | Orbit | 100 | 100 | 0 | 100 | [Laporan](EXP-03-judge-batch-19.md) |'
assert old_row in text
text = text.replace(old_row, new_rows).replace('| Total | | 1800 | 1793 | 7 | 1812 | |', '| Total | | 1900 | 1894 | 6 | 1913 | |')
text = text.replace('1812 attempt dengan 19 kegagalan, sedangkan hasil terpilih mencakup 1800\ntask dengan 7 kegagalan setelah pemulihan batch 18.', '1913 attempt dengan 19 kegagalan, sedangkan hasil terpilih mencakup 1900\ntask dengan 6 kegagalan setelah pemulihan kedua batch 18 dan batch 19.')
old = '''Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa 533 task judge seluruh antrean.
Antrean tetap pada batch 18 / HOLD dengan `automaticDispatch=false`; satu failure transport baru memerlukan keputusan recovery terpisah. Seluruh task batch sudah dicoba. Batch 19 belum diotorisasi.'''
new = '''[Pemulihan kedua batch 18](EXP-03-judge-batch-18-recovery-v2.md) kemudian
menutup satu retry berizin: satu respons valid tanpa failure baru. Batch 18
kini memiliki 100 valid terpilih dari 102 attempt aktual. Metadata v6
menambahkan lapisan keenam serta mempertahankan 13 failure asli recovery.
Guard kelanjutan biasa dipertahankan; tidak ada attempt ketiga.

[Batch 19](EXP-03-judge-batch-19.md) selesai dengan 100 respons valid dari
100 sesi baru melalui Orbit, tanpa failure atau retry operator. Otorisasi
awal batch 19 dijalankan setelah pemulihan batch 18 berhasil.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa 433 task judge seluruh antrean.
Antrean berada pada batch 20 dengan `automaticDispatch=false`.
Batch 20 belum diotorisasi atau dijalankan.'''
assert old in text
text = text.replace(old, new)
text = text.replace('judge-batch-18-recovery-v1-20261220/audit/analysis.json', 'judge-batch-19-orbit-20261220/audit/analysis.json')
text = text.replace('judge-batch-18-recovery-v1-20261220/receipt.json', 'judge-batch-19-orbit-20261220/receipt.json')
text = text.replace('judge-batch-18-recovery-v1-20261220/final-verification.json', 'judge-batch-19-orbit-20261220/final-verification.json')
text = text.replace('1812 session ID\naktual unik; seluruh ledger lama dan lineage lima lapisan dipertahankan.', '1913 session ID\naktual unik; seluruh ledger lama dan lineage enam lapisan dipertahankan.')
text = text.replace('Sebanyak 1608 hasil task terpilih Orbit', 'Sebanyak 1708 hasil task terpilih Orbit')
text = text.replace('Dengan dua belas attempt\ngagal yang telah diulang, riwayat aktual Orbit mencakup 1620 attempt.', 'Dengan tiga belas attempt\ngagal yang telah diulang, riwayat aktual Orbit mencakup 1721 attempt.')
path.write_text(text)

path = root / 'TASK_BREAKDOWN.md'
text = path.read_text()
lines = text.splitlines()
lines[2] = '[Status penilaian EXP-03, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): [pemulihan kedua batch 18](docs/research/EXP-03-judge-batch-18-recovery-v2.md) berhasil (100 valid terpilih/102 attempt aktual); [batch 19](docs/research/EXP-03-judge-batch-19.md) selesai dengan 100 valid/0 gagal dari 100 sesi baru. Kumulatif 1900 outcome terpilih (1894 valid/6 gagal) dan 1913 attempt aktual; 433 task belum dicoba. Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. Batch 20 belum diotorisasi; EXP-03 tetap terbuka.'
for index, line in enumerate(lines):
    if '| [ ] | EXP-03 / research-evaluator |' in line:
        start = line.index('[Rekap judge]')
        lines[index] = line[:start] + '[Rekap judge](docs/research/EXP-03-human-review-results.md): batch 01–19 terminal; [pemulihan kedua batch 18](docs/research/EXP-03-judge-batch-18-recovery-v2.md) menutup satu retry valid, sehingga batch 18 memiliki 100 valid dari 102 attempt aktual. [Batch 19](docs/research/EXP-03-judge-batch-19.md) selesai dengan 100 valid/0 gagal dari 100 sesi baru. Kumulatif 1900 outcome terpilih/1913 attempt aktual, dengan 13 failure asli recovery dipertahankan dan 433 task belum dicoba. Sampel manusia 480/480 slot terminal; pooling ICC lintas provider tertahan. Batch 20 belum diotorisasi. EXP-03 tetap terbuka. |'
path.write_text('\n'.join(lines) + '\n')

path = root / 'tools/exp-03-scoring/README.md'
text = path.read_text()
text += '''
## Pemulihan kedua batch 18 dan batch 19

[Pemulihan kedua batch 18](../../docs/research/EXP-03-judge-batch-18-recovery-v2.md)
diotorisasi untuk tepat satu failure baru pada attempt pertama dari pemulihan
sebelumnya. Workspace v6 menambah lapisan keenam, mengikat otorisasi/hash failure
serta lineage v5. Satu retry berhasil; batch 18 memiliki 100 valid terpilih dari
102 attempt aktual. Scope tujuh sesi pada recovery v1 tetap dipertahankan.
Guard kelanjutan biasa tidak berubah; siklus, lapisan ketujuh dan attempt ketiga
ditolak. Seluruh 13 failure asli recovery masuk accounting.

[Batch 19](../../docs/research/EXP-03-judge-batch-19.md) kemudian selesai dengan
100 valid/0 gagal dari 100 sesi baru Orbit, tanpa retry operator. Kumulatif
1900 outcome terpilih dibedakan dari 1913 attempt aktual. Sebanyak 433 task
belum dicoba; batch 20 belum diotorisasi. Sampel manusia tetap 480/480 terminal,
dan pooling ICC lintas provider masih tertahan.
'''
path.write_text(text)
print(json.dumps({'reportsUpdated': 4, 'newBatchReport': 'docs/research/EXP-03-judge-batch-19.md'}))
