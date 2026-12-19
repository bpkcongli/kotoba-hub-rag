from pathlib import Path
from datetime import datetime,timedelta,timezone
import json
BASE=Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVID=BASE/'judge-batch-16-orbit-20261220'
r=json.loads((EVID/'receipt.json').read_text())
assert r['executedNewSessions']==100 and r['unknownSessions']==r['inFlightSessions']==0
valid=r['strictValidNewResponses'];failed=r['failedNewResponses'];total=r['cumulativeTaskOutcomes'];attempts=r['cumulativeActualSessionAttempts'];remaining=r['cumulativeUnattemptedTasks']
selected_valid=r['cumulativeSelectedValidOutcomes'];selected_failed=r['cumulativeSelectedFailedOutcomes'];actual_failed=r['cumulativeActualFailedAttempts']
orbit_selected=r['selectedJudgeCohorts']['exp-03-judge-orbit-v1'];orbit_actual=r['actualJudgeCohorts']['exp-03-judge-orbit-v1']
ref='../../'+str(EVID)
def link(label,file):return f'[{label}]({ref}/{file})'
wib=timezone(timedelta(hours=7))
start=datetime.fromisoformat(r['startedAt'].replace('Z','+00:00')).astimezone(wib).strftime('%d-%m-%Y %H:%M:%S')
finish=datetime.fromisoformat(r['finishedAt'].replace('Z','+00:00')).astimezone(wib).strftime('%d-%m-%Y %H:%M:%S')
body=f'''# EXP-03: judge batch 16 melalui Orbit

Batch 16 selesai: **{valid} respons valid, {failed} gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh sesi baru terminal;
UNKNOWN 0, sesi aktif 0. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 16 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
{link('Otorisasi','authorization.json')} dan
{link('persetujuan dispatch','dispatch-consent.json')} mengikat tepat
100 ID frozen batch 16, hash batch, export frozen dan receipt batch 15.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 serta ledger batch 01-15 dengan empat lapisan recovery berizin.
Seluruh task batch 16 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator serta batas retry
request/stream client nol. Pembelian kredit dan fallback dinonaktifkan.
Launcher memakai `--ignore-user-config`. Prompt, rubric, packet, dataset,
output main serta rating manusia tetap.

## Pelaksanaan

Client sementara existing digunakan kembali dan versinya diverifikasi sebelum
dispatch. {link('Catatan lingkungan','environment.json')} menyimpan
identitas versi. Config global, permission dan mount tidak diubah.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch16-orbit-20261220`
menyalin 1.500 outcome terpilih beserta metadata recovery dari batch 15.
Seluruh 7.500 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt dari antrean batch 15.

Launcher pertama berhenti sebelum dispatch saat sandbox menolak pemeriksaan
versi client dengan `EPERM`. Belum ada checkpoint task atau panggilan model.
{link('Diagnosis pra-dispatch','predispatch-diagnostic.json')} dan log pertama
dipertahankan. Launcher kemudian dijalankan dengan izin eksekusi yang diperlukan
untuk scope task yang sama; hal ini tidak mengulang sesi model.

Sesi berlangsung pada **{start} sampai
{finish} WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / 100 |
| Respons valid / gagal / UNKNOWN | {valid} / {failed} / 0 |
| Task batch 16 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {total} / {selected_valid} / {selected_failed} |
| Attempt aktual kumulatif / gagal | {attempts} / {actual_failed} |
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
Agent utama melakukan pemeriksaan; reviewer terpisah tidak dapat mengakses
filesystem tools pada sesinya, sehingga review repository independen tidak dilakukan.

Sebanyak {orbit_selected} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {orbit_actual} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- {link('Receipt batch 16','receipt.json')}
- {link('Audit kumulatif','audit/analysis.json')}
- {link('Manifest workspace','workspace-manifest.json')}
- {link('Snapshot launcher','launcher/manifest.json')}
- {link('Verifikasi akhir','final-verification.json')}
- {link('Antrean setelah batch 16','queue-state-after-batch-16.json')}

Antrean menunjuk batch 17 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.
'''
path=Path('docs/research/EXP-03-judge-batch-16.md');assert not path.exists();path.write_text(body)
p=Path('docs/research/EXP-03-human-review-results.md');s=p.read_text()
s=s.replace('Batch judge 01–15','Batch judge 01–16').replace('Batch 15 selesai dengan 99 valid/1 gagal',f'Batch 16 selesai dengan {valid} valid/{failed} gagal').replace('batch 03–15 memakai Orbit','batch 03–16 memakai Orbit')
row=f'| 16 | Orbit | 100 | {valid} | {failed} | 100 | [Laporan](EXP-03-judge-batch-16.md) |\n'
s=s.replace('| Total | | 1500 | 1495 | 5 | 1511 | |',row+f'| Total | | {total} | {selected_valid} | {selected_failed} | {attempts} | |')
s=s.replace('1511 attempt dengan 16 kegagalan, sedangkan hasil terpilih mencakup 1500\ntask dengan 5 kegagalan setelah batch 15.',f'{attempts} attempt dengan {actual_failed} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {selected_failed} kegagalan setelah batch 16.')
new=f'''[Batch 16](EXP-03-judge-batch-16.md) selesai: 100 sesi baru,
{valid} respons valid, {failed} gagal dan 0 task batch belum dicoba.
Percobaan launcher pertama berhenti sebelum dispatch karena sandbox menolak
pemeriksaan versi client; log dipertahankan dan task belum dikirim.
Eksekusi dengan izin yang diperlukan memakai seluruh task yang belum dicoba
pada scope yang sama. Seluruh attempt baru melalui Orbit; tidak ada retry operator.

'''
assert 'Sampel manusia tetap 480/480 slot terminal, termasuk 13' in s
s=s.replace('Sampel manusia tetap 480/480 slot terminal, termasuk 13',new+'Sampel manusia tetap 480/480 slot terminal, termasuk 13',1)
s=s.replace('Tersisa 833 task',f'Tersisa {remaining} task').replace('Antrean menunjuk batch 16','Antrean menunjuk batch 17')
s=s.replace('judge-batch-15-orbit-20261220/','judge-batch-16-orbit-20261220/')
s=s.replace('dan 1511 session ID',f'dan {attempts} session ID').replace('Sebanyak 1308 hasil',f'Sebanyak {orbit_selected} hasil').replace('mencakup 1319 attempt',f'mencakup {orbit_actual} attempt');p.write_text(s)
for name in ['PRD.md','TASK_BREAKDOWN.md']:
 p=Path(name);s=p.read_text();old='[batch 15](docs/research/EXP-03-judge-batch-15.md) selesai dengan 99 valid/1 gagal dari 100 sesi baru. Kumulatif 1500 outcome terpilih dan 1511 attempt aktual; 833 task belum dicoba.'
 new=f'[batch 16](docs/research/EXP-03-judge-batch-16.md) selesai dengan {valid} valid/{failed} gagal dari 100 sesi baru. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba.'
 assert old in s;s=s.replace(old,new)
 if name=='TASK_BREAKDOWN.md':s=s.replace('[batch 15](docs/research/EXP-03-judge-batch-15.md) selesai (99 valid/1 gagal, 0 belum dicoba)',f'[batch 16](docs/research/EXP-03-judge-batch-16.md) selesai ({valid} valid/{failed} gagal, 0 belum dicoba)')
 p.write_text(s)
p=Path('ARCHITECTURE.md');s=p.read_text();old='Accounting membedakan 1500 outcome terpilih dari 1511 attempt aktual';assert old in s;s=s.replace(old,f'[Batch 16](docs/research/EXP-03-judge-batch-16.md) menyalin 1500 outcome dan mempertahankan konfigurasi judge Orbit; hambatan sandbox sebelum dispatch dicatat tanpa panggilan model. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual');p.write_text(s)
p=Path('tools/exp-03-scoring/README.md');s=p.read_text();anchor='```sh\nnode --import tsx tools/exp-03-scoring/cli.ts batches';assert anchor in s
s=s.replace(anchor,f'[Batch 16](../../docs/research/EXP-03-judge-batch-16.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1500 outcome dan metadata recovery empat lapisan. Percobaan launcher pertama berhenti sebelum dispatch karena `EPERM`; eksekusi berikutnya memakai izin yang diperlukan tanpa mengulang sesi model. Batch selesai dengan {valid} valid/{failed} gagal dari 100 sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.\n\n'+anchor,1);p.write_text(s)
print(json.dumps({'documentsUpdated':6,'batch':16,'valid':valid,'failed':failed}))
