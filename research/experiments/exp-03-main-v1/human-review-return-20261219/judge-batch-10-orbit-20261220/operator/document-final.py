import json,re
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
E=B/'judge-batch-10-orbit-20261220'
r=json.loads((E/'receipt.json').read_text())
n,v,f=(r[k] for k in ['executedNewSessions','strictValidNewResponses','failedNewResponses'])
total,attempts=r['cumulativeTaskOutcomes'],r['cumulativeActualSessionAttempts']
remaining=f"{r['cumulativeUnattemptedTasks']:,}".replace(',','.')
state='selesai' if n==100 and r['unknownSessions']==0 else 'parsial / HOLD'
next_text=('Antrean menunjuk batch 11 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.' if n==100 else f'Antrean tetap pada batch 10 dengan `automaticDispatch=false`; {100-n} task belum dicoba. Kelanjutan mengikuti guard rekonsiliasi; retry memerlukan otorisasi eksplisit peneliti.')
def local(t):
 return datetime.fromisoformat(t.replace('Z','+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%d-%m-%Y %H:%M:%S')
def once(s,old,new):
 assert s.count(old)==1,(old,s.count(old))
 return s.replace(old,new)
report=f"""# EXP-03: judge batch 10 melalui Orbit

Batch 10 {state}: **{v} respons valid, {f} gagal dan {100-n} task belum dicoba**
dari 100 task yang diotorisasi. Seluruh {n} sesi baru terminal;
UNKNOWN {r['unknownSessions']}, sesi aktif {r['inFlightSessions']}. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 10 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../{E}/authorization.json) mengikat tepat 100 ID frozen batch 10,
hash batch, export frozen dan receipt batch 09. Dependensinya adalah primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2,
serta ledger batch 01-09 dengan empat lapisan recovery berizin.
Seluruh task batch 10 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher memakai `--ignore-user-config` dengan konfigurasi efektif eksplisit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Persetujuan dan pelaksanaan

Automatic approval review semula menolak peluncuran sebelum proses berjalan,
karena persetujuan payload penelitian dan potensi biaya Orbit dianggap belum
cukup spesifik. Tidak ada sesi atau checkpoint baru pada percobaan itu.
[Penolakan awal](../../{E}/approval-hold.json) dan
[verifikasi sebelum dispatch](../../{E}/verification.json) tetap disimpan.

Peneliti kemudian menyatakan: "Saya menyetujui eksekusi batch 10", sebagai
jawaban langsung atas permintaan persetujuan pengiriman prompt/rubric/packet
100 task ke Orbit serta penggunaan saldo/kuota existing dengan biaya aktual
belum terverifikasi. [Persetujuan](../../{E}/dispatch-consent.json) mengikat
otorisasi dan hash penolakan awal. Peluncuran berikutnya diizinkan.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch10-orbit-20261220`
menyalin 900 outcome terpilih dan metadata recovery dari batch 09.
Seluruh 4.500 artefak baseline dan sumbernya tetap identik. Export frozen
memakai symlink; identity key disalin dengan hash identik.

Sesi berlangsung pada **{local(r['startedAt'])} sampai
{local(r['finishedAt'])} WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / {n} |
| Respons valid / gagal / UNKNOWN | {v} / {f} / {r['unknownSessions']} |
| Task batch 10 belum dicoba | {100-n} |
| Retry operator / sesi aktif | 0 / {r['inFlightSessions']} |
| Outcome terpilih kumulatif / valid / gagal | {total} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {attempts} / {r['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {remaining} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Kegagalan yang dipertahankan

Segmen pertama berhenti setelah delapan sesi terminal: tujuh valid dan satu
respons gagal schema strict karena `taskId` kehilangan dua karakter heksadesimal
(71 karakter dibanding 73 yang diwajibkan). Hash request cocok; sesi selesai
normal dengan exit code 0, satu turn selesai dan nol error/tool eksternal.
[Diagnosis](../../{E}/failure-diagnostic.json) dan respons asli tetap disimpan.

Guard rekonsiliasi yang tersedia menerima kegagalan terminal tersebut.
[Rekonsiliasi kelanjutan](../../{E}/continuation-failure-reconciliation.json)
mengikat hash result serta tepat 92 task yang belum dicoba.
Kelanjutan memakai otorisasi batch yang sama; delapan task terminal tidak
dikirim ulang. Tidak ada perbaikan respons atau retry task gagal. Kegagalan
tersebut tetap tanpa skor semantik dan masuk denominator reliability.

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3. Preflight identik
pada 2.400 baris impor sebelumnya. Audit akhir mengubah tepat {n} baris
task yang diotorisasi, memverifikasi freeze manusia, export dan lineage recovery.
Rekonsiliasi memeriksa {attempts} session ID aktual unik. Seluruh baseline,
ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama. Subagent reviewer pada persiapan tidak
memiliki tool filesystem/terminal, sehingga review repository independen
tidak terlaksana.

Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 10](../../{E}/receipt.json)
- [Audit kumulatif](../../{E}/audit/analysis.json)
- [Manifest workspace](../../{E}/workspace-manifest.json)
- [Snapshot launcher](../../{E}/launcher/manifest.json)
- [Verifikasi akhir](../../{E}/final-verification.json)
- [Antrean setelah batch 10](../../{E}/queue-state-after-batch-10.json)

{next_text}
"""
Path('docs/research/EXP-03-judge-batch-10.md').write_text(report)
for filename in ['PRD.md','ARCHITECTURE.md','TASK_BREAKDOWN.md','docs/research/EXP-03-human-review-results.md']:
 p=Path(filename);s=p.read_text()
 s=re.sub(r'^\[Batch judge 10,.*\n\n','',s,count=1,flags=re.M)
 p.write_text(s)
p=Path('docs/research/EXP-03-human-review-results.md');s=p.read_text()
s=once(s,'Batch 08 selesai. Batch 09 selesai dengan 100 valid/0 gagal\ndari 100 sesi baru.',f'Batch 08-09 selesai. Batch 10 {state} dengan {v} valid/{f} gagal\ndari {n} sesi baru.')
s=once(s,'batch 03–09 memakai Orbit','batch 03–10 memakai Orbit')
s=re.sub(r'^\| Total \|.*$',f'| 10 | Orbit | {n} | {v} | {f} | {n} | [Laporan](EXP-03-judge-batch-10.md) |\n'+f"| Total | | {total} | {r['cumulativeSelectedValidOutcomes']} | {r['cumulativeSelectedFailedOutcomes']} | {attempts} | |",s,flags=re.M)
s=once(s,'911 attempt dengan 14 kegagalan, sedangkan hasil terpilih mencakup 900\ntask dengan 3 kegagalan setelah batch 09.',f"{attempts} attempt dengan {r['cumulativeActualFailedAttempts']} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {r['cumulativeSelectedFailedOutcomes']} kegagalan setelah batch 10.")
start=s.index('Sampel manusia tetap 480/480 slot terminal,',s.index('## Status audit terkini'));end=s.index('## Keputusan sumber skor',start)
s=s[:start]+f"""[Batch 10](EXP-03-judge-batch-10.md) {state}: {n} sesi baru,
{v} respons valid, {f} gagal dan {100-n} task batch belum dicoba.
Eksekusi dilakukan setelah persetujuan eksplisit payload/biaya Orbit;
penolakan awal sebelum dispatch tetap tersimpan sebagai riwayat.
Satu respons gagal schema karena taskId kehilangan dua karakter tetap tanpa
skor semantik. Setelah rekonsiliasi, hanya 92 task yang belum dicoba
dilanjutkan. Seluruh attempt baru melalui Orbit; tidak ada retry operator.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa {remaining} task judge seluruh antrean.
{next_text}

[Audit kumulatif](../../{E}/audit/analysis.json)
dan [receipt terbaru](../../{E}/receipt.json) menjadi acuan angka terkini.
Audit memverifikasi seluruh hash artefak terpilih dan {attempts} session ID
aktual unik; seluruh ledger lama dan lineage empat lapisan dipertahankan.

"""+s[end:]
s=once(s,'Sebanyak 708 hasil task terpilih Orbit',f"Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} hasil task terpilih Orbit")
s=once(s,'riwayat aktual Orbit mencakup 719 attempt',f"riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt")
s=once(s,'judge-batch-09-orbit-20261219/verification.json','judge-batch-10-orbit-20261220/final-verification.json');p.write_text(s)
for filename,prefix in [('PRD.md','Status judge EXP-03'),('TASK_BREAKDOWN.md','Status penilaian EXP-03')]:
 p=Path(filename);s=p.read_text()
 s=re.sub(rf'^\[{prefix},.*$',f'[{prefix}, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): [batch 10](docs/research/EXP-03-judge-batch-10.md) {state} dengan {v} valid/{f} gagal dari {n} sesi baru. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba. Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.',s,count=1,flags=re.M)
 if filename=='TASK_BREAKDOWN.md':s=once(s,'[batch 09](docs/research/EXP-03-judge-batch-09.md) selesai (100 valid/0 gagal, 0 belum dicoba)',f'[batch 10](docs/research/EXP-03-judge-batch-10.md) {state} ({v} valid/{f} gagal, {100-n} belum dicoba)')
 p.write_text(s)
p=Path('ARCHITECTURE.md');s=p.read_text();s=once(s,'Accounting membedakan 900 outcome terpilih dari 911 attempt aktual, termasuk sebelas failure asli pemulihan.',f'[Batch 10](docs/research/EXP-03-judge-batch-10.md) berjalan setelah persetujuan eksplisit payload/biaya Orbit dan menyalin 900 outcome. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual, termasuk sebelas failure asli pemulihan.');p.write_text(s)
p=Path('tools/exp-03-scoring/README.md');s=p.read_text();needle='Accounting kumulatif memisahkan 900 outcome terpilih dari 911 attempt aktual.';s=once(s,needle,needle+f'\n\n[Batch 10](../../docs/research/EXP-03-judge-batch-10.md) memakai 100 task baru melalui Orbit setelah persetujuan eksplisit payload/biaya. Penolakan awal sebelum dispatch tetap disimpan. Workspace menyalin 900 outcome dan metadata recovery empat lapisan. Batch {state} dengan {v} valid/{f} gagal dari {n} sesi baru; {100-n} task belum dicoba. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.');p.write_text(s)
print(json.dumps({'documentationWritten':True,'state':state,'executed':n}))
