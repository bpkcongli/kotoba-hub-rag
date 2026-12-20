import json
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo


ROOT = Path('/home/user/Testing/kotoba-hub-rag')
BASE = ROOT / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
EVIDENCE = BASE / 'judge-batch-24-orbit-20261220'
PREFIX = '../../research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220'


def read(path: Path) -> dict:
    return json.loads(path.read_text(encoding='utf-8'))


def fmt(value: int) -> str:
    return f'{value:,}'.replace(',', '.')


def local_time(value: str) -> str:
    return datetime.fromisoformat(value.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')


r = read(EVIDENCE / 'receipt.json')
observed = read(EVIDENCE / 'observed-cli-usage.json')
u = observed['observedKnownSubtotal']
assert r['executedNewSessions'] == 33
assert r['unknownSessions'] == r['inFlightSessions'] == 0
assert r['status'] in ['COMPLETED', 'COMPLETED_WITH_RETAINED_FAILURE']
valid = r['strictValidNewResponses']
failed = r['failedNewResponses']
summary = f'{valid} valid/{failed} gagal dari 33 sesi baru Orbit'

report = f'''# EXP-03: judge batch 24 melalui Orbit

Tanggal: 20 Desember 2026. **Batch 24 terminal: {valid} respons valid dan {failed}
respons gagal dari 33 sesi baru. Tidak ada UNKNOWN atau task batch yang belum
dicoba.** EXP-03 tetap terbuka.

## Scope dan dependensi

Peneliti mengotorisasi: "Tolong jalankan batch 24 untuk penilaian judge EXP-03
menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi]({PREFIX}/authorization.json) dan
[persetujuan dispatch]({PREFIX}/dispatch-consent-confirmed.json) mengikat tepat 33 ID
frozen serta hash batch, export dan receipt batch 23. Tidak ada izin retry
atau perluasan scope.

Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, instrumen EVAL-02 v2 dan ledger batch 01-23 dengan enam lapisan
recovery berizin. Seluruh task batch 24 berada di luar sampel audit manusia.
Prompt, rubric, dataset, output main serta rating manusia dipertahankan.

## Persetujuan dan pelaksanaan

Automatic approval review semula menolak dispatch sebelum proses berjalan,
karena persetujuan pengiriman payload penelitian ke Orbit dinilai belum
spesifik. [Catatan HOLD]({PREFIX}/approval-hold.json), verifikasi awal dan
manifest persiapan tetap disimpan sebagai bukti historis.

Peneliti kemudian menyatakan: "Iya, saya menyetujui", sebagai jawaban langsung
atas konfirmasi pengiriman prompt, rubric dan packet frozen untuk 33 task
batch 24 ke Orbit serta penggunaan saldo/kuota existing dengan biaya aktual
belum terverifikasi, tanpa pembelian kredit atau retry. Persetujuan tambahan
disimpan terpisah dan peluncuran berikutnya diizinkan.

## Pelaksanaan dan accounting

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Maksimum tiga sesi bersamaan; retry operator serta retry
request/stream client nol. Fallback dan pembelian kredit dinonaktifkan.
Launcher memakai `--ignore-user-config`; config global, permission filesystem
dan mount dipertahankan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch24-orbit-20261220`
menyalin 2.300 outcome terpilih serta metadata recovery v6. Seluruh 11.500
artefak baseline dan sumbernya tetap identik. Export memakai symlink dan
identity key disalin dengan hash identik. Sesi baru berlangsung pada
**20 Desember 2026, {local_time(r['startedAt'])} sampai {local_time(r['finishedAt'])} WIB**.
Checkpoint ditulis sebelum dispatch; seluruh sesi baru memakai attempt pertama.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / sesi baru | 33 / 33 |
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

## Kegagalan yang dipertahankan

Segmen pertama menutup tiga sesi: dua valid dan satu gagal schema strict
karena `requestSha256` berisi 65 karakter, sedangkan schema mewajibkan 64.
Sesi gagal berakhir normal dengan exit code 0, satu turn selesai dan nol
error/tool eksternal. [Diagnosis]({PREFIX}/failure-diagnostic.json)
mengikat respons dan result asli. Tidak ada skor semantik untuk failure ini.

[Rekonsiliasi kelanjutan]({PREFIX}/failure-reconciliation-v2.json) mengikat
hash failure serta tepat 30 task yang belum dicoba. Kelanjutan memakai
launcher dan otorisasi batch yang sama; ketiga task terminal tidak dikirim
ulang. Tidak ada perbaikan respons atau retry. Failure tetap masuk denominator
reliability.

## Verifikasi dan batas hasil

Empat suite menjalankan 30 test perilaku yang lulus, termasuk 12 test recovery.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight
identik pada 2.400 baris impor. Audit akhir mengubah tepat 33 baris task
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

Seluruh 24 batch telah terminal; tidak ada batch berikutnya atau task judge
yang belum dicoba. `nextBatch=null` dan `automaticDispatch=false`. Kegagalan terpilih pada tabel tetap dipertahankan tanpa retry.
'''
(ROOT / 'docs/research/EXP-03-judge-batch-24.md').write_text(report, encoding='utf-8')

