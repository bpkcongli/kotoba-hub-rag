from datetime import datetime, timedelta, timezone
from pathlib import Path
import json

BASE = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVID = BASE / 'judge-batch-18-orbit-20261220'
r = json.loads((EVID / 'receipt.json').read_text())
assert r['executedNewSessions'] == 94
assert r['unknownSessions'] == r['inFlightSessions'] == 0

valid = r['strictValidNewResponses']
failed = r['failedNewResponses']
total = r['cumulativeTaskOutcomes']
attempts = r['cumulativeActualSessionAttempts']
remaining = r['cumulativeUnattemptedTasks']
selected_valid = r['cumulativeSelectedValidOutcomes']
selected_failed = r['cumulativeSelectedFailedOutcomes']
actual_failed = r['cumulativeActualFailedAttempts']
orbit_selected = r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']
orbit_actual = r['actualJudgeCohorts']['exp-03-judge-orbit-v1']
ref = '../../' + str(EVID)


def link(label: str, filename: str) -> str:
    return f'[{label}]({ref}/{filename})'


def replace_once(text: str, old: str, new: str) -> str:
    assert text.count(old) == 1, (old, text.count(old))
    return text.replace(old, new, 1)


wib = timezone(timedelta(hours=7))
start = datetime.fromisoformat(r['startedAt'].replace('Z', '+00:00')).astimezone(wib).strftime('%d-%m-%Y %H:%M:%S')
finish = datetime.fromisoformat(r['finishedAt'].replace('Z', '+00:00')).astimezone(wib).strftime('%d-%m-%Y %H:%M:%S')
summary = f'[Batch 18](EXP-03-judge-batch-18.md) parsial / HOLD: 94 sesi baru,\n{valid} respons valid, {failed} gagal dan enam task batch belum dicoba.\nStream Orbit terputus saat decoding response body (exit code 1, bukan batas\npenggunaan), sehingga guard kelanjutan biasa menahan dispatch.\nTidak ada sesi aktif atau retry. Pemulihan memerlukan keputusan eksplisit.\n\n'
segments = len(r['dispatchSegments'])
execution = f'Pelaksanaan memakai {segments} segmen dispatch. Seluruh respons asli dan log dipertahankan.'
if failed:
    execution += f' Satu sesi gagal dengan exit code 1 setelah stream Orbit terputus saat decoding response body. Tidak ada turn selesai atau tool event. Dua sesi lain yang sudah aktif dibiarkan terminal; hasil akhirnya 93 valid dan satu gagal. Enam task tanpa checkpoint belum dikirim. Diagnosis offline mengonfirmasi bahwa guard menolak kelanjutan biasa untuk error transport ini, termasuk dengan hash result yang cocok; pengecualian exit code 1 hanya menerima batas penggunaan. Tidak ada retry, perbaikan respons, atau perubahan guard.'

body = f'''# EXP-03: judge batch 18 melalui Orbit

Batch 18 **parsial / HOLD: {valid} respons valid, {failed} gagal dan enam task belum dicoba**
dari 100 task yang diotorisasi. Sebanyak 94 sesi telah terminal; UNKNOWN 0, sesi aktif 0.
EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 18 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
{link('Otorisasi', 'authorization.json')} dan
{link('persetujuan dispatch', 'dispatch-consent.json')} mengikat tepat
100 ID frozen batch 18, hash batch, export frozen dan receipt batch 17.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 serta ledger batch 01-17 dengan empat lapisan recovery berizin.
Seluruh task batch 18 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator serta batas retry
request/stream client nol. Pembelian kredit dan fallback dinonaktifkan.
Launcher memakai `--ignore-user-config`.

## Pelaksanaan

Client sementara existing digunakan kembali dan versinya diverifikasi sebelum
dispatch. {link('Catatan lingkungan', 'environment.json')} mencatat versi
serta izin eksekusi yang diperlukan untuk dispatch. Config global, permission
filesystem dan mount tidak diubah.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch18-orbit-20261220`
menyalin 1.700 outcome terpilih beserta metadata recovery dari batch 17.
Seluruh 8.500 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt dari antrean batch 17.

{execution}

Sesi berlangsung pada **{start} sampai
{finish} WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 94 |
| Respons valid / gagal / UNKNOWN | {valid} / {failed} / 0 |
| Task batch 18 belum dicoba | 6 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {total} / {selected_valid} / {selected_failed} |
| Attempt aktual kumulatif / gagal | {attempts} / {actual_failed} |
| Task judge belum dicoba seluruh antrean | {remaining} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 94 baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa {attempts} session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Agent utama melakukan pemeriksaan perilaku dan integritas artefak;
review repository independen tidak dilakukan pada batch ini.

Sebanyak {orbit_selected} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {orbit_actual} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- {link('Receipt batch 18', 'receipt.json')}
- {link('Audit kumulatif', 'audit/analysis.json')}
- {link('Diagnosis failure dan uji guard offline', 'failure-diagnostic.json')}
- {link('Manifest workspace', 'workspace-manifest.json')}
- {link('Snapshot launcher', 'launcher/manifest.json')}
- {link('Verifikasi akhir', 'final-verification.json')}
- {link('Antrean setelah batch 18', 'queue-state-after-batch-18.json')}

Antrean tetap pada batch 18 dengan `automaticDispatch=false`.
Pemulihan memerlukan keputusan eksplisit untuk enam task yang belum dicoba
dan, bila dikehendaki peneliti, satu retry terhadap task gagal. Keduanya perlu
scope recovery berikat hash; tidak ada izin retry baru pada receipt ini.
Batch 19 belum diotorisasi.
'''

path = Path('docs/research/EXP-03-judge-batch-18.md')
assert not path.exists()
path.write_text(body)

path = Path('docs/research/EXP-03-human-review-results.md')
text = path.read_text()
text = replace_once(text, 'Batch judge 01–17 telah terminal, termasuk pemulihan batch 03, 05 dan 07.', 'Batch judge 01–17 telah terminal, termasuk pemulihan batch 03, 05 dan 07. Batch 18 dalam HOLD.')
text = replace_once(text, 'Batch 17 selesai dengan 99 valid/1 gagal', f'Batch 18 parsial / HOLD dengan {valid} valid/{failed} gagal dan enam task belum dicoba')
text = replace_once(text, 'batch 03–17 memakai Orbit', 'batch 03–18 memakai Orbit')
text = replace_once(text, 'dari 100 sesi baru. Audit judge dan EXP-03 masih terbuka.', 'dari 100 task yang diotorisasi. Sebanyak 94 sesi telah terminal.\nAudit judge dan EXP-03 masih terbuka.')
text = replace_once(text, '| Total | | 1700 | 1694 | 6 | 1711 | |', f'| 18 | Orbit | 94 | {valid} | {failed} | 94 | [Laporan](EXP-03-judge-batch-18.md) |\n| Total | | {total} | {selected_valid} | {selected_failed} | {attempts} | |')
text = replace_once(text, '1711 attempt dengan 17 kegagalan, sedangkan hasil terpilih mencakup 1700\ntask dengan 6 kegagalan setelah batch 17.', f'{attempts} attempt dengan {actual_failed} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {selected_failed} kegagalan setelah batch 18.')
text = replace_once(text, 'Sampel manusia tetap 480/480 slot terminal, termasuk 13', summary + 'Sampel manusia tetap 480/480 slot terminal, termasuk 13')
text = replace_once(text, 'Tersisa 633 task', f'Tersisa {remaining} task')
text = replace_once(text, 'Antrean menunjuk batch 18 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.', 'Antrean tetap pada batch 18 dengan `automaticDispatch=false`; enam task belum dicoba tertahan guard transport dan memerlukan keputusan recovery eksplisit. Batch berikutnya belum diotorisasi.')
text = text.replace('judge-batch-17-orbit-20261220/', 'judge-batch-18-orbit-20261220/')
text = replace_once(text, 'dan 1711 session ID', f'dan {attempts} session ID')
text = replace_once(text, 'Sebanyak 1508 hasil', f'Sebanyak {orbit_selected} hasil')
text = replace_once(text, 'mencakup 1519 attempt', f'mencakup {orbit_actual} attempt')
path.write_text(text)

for name in ['PRD.md', 'TASK_BREAKDOWN.md']:
    path = Path(name)
    text = path.read_text()
    text = replace_once(text, '[batch 17](docs/research/EXP-03-judge-batch-17.md) selesai dengan 99 valid/1 gagal dari 100 sesi baru. Kumulatif 1700 outcome terpilih dan 1711 attempt aktual; 633 task belum dicoba.', f'[batch 18](docs/research/EXP-03-judge-batch-18.md) parsial / HOLD dengan {valid} valid/{failed} gagal dari 94 sesi baru; enam task batch belum dicoba. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba.')
    if name == 'TASK_BREAKDOWN.md':
        text = replace_once(text, '[batch 17](docs/research/EXP-03-judge-batch-17.md) selesai (99 valid/1 gagal, 0 belum dicoba)', f'[batch 18](docs/research/EXP-03-judge-batch-18.md) parsial / HOLD ({valid} valid/{failed} gagal, enam belum dicoba; guard transport menahan kelanjutan)')
    path.write_text(text)

path = Path('ARCHITECTURE.md')
text = replace_once(path.read_text(), 'Accounting membedakan 1700 outcome terpilih dari 1711 attempt aktual', f'[Batch 18](docs/research/EXP-03-judge-batch-18.md) menyalin 1700 outcome dengan konfigurasi judge Orbit yang sama; segmen pertama HOLD setelah 94 sesi karena satu failure transport dan enam task belum dicoba. Guard tetap. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual')
path.write_text(text)

path = Path('tools/exp-03-scoring/README.md')
anchor = '```sh\nnode --import tsx tools/exp-03-scoring/cli.ts batches'
text = replace_once(path.read_text(), anchor, f'[Batch 18](../../docs/research/EXP-03-judge-batch-18.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1700 outcome dan metadata recovery empat lapisan. Batch parsial / HOLD dengan {valid} valid/{failed} gagal dari 94 sesi baru; enam task belum dicoba. Guard menolak kelanjutan biasa setelah failure stream transport exit code 1; diperlukan keputusan recovery eksplisit. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.\n\n' + anchor)
path.write_text(text)
print(json.dumps({'documentsUpdated': 6, 'batch': 18, 'valid': valid, 'failed': failed}))
