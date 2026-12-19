import json,re
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-06-orbit-20261219')
r=json.loads((E/'receipt.json').read_text());assert r['inFlightSessions']==0
n=r['executedNewSessions'];valid=r['strictValidNewResponses'];fail=r['failedNewResponses'];unknown=r['unknownSessions'];left=100-n
cum=r['cumulativeTaskOutcomes'];cv=r['cumulativeSelectedValidOutcomes'];cf=r['cumulativeSelectedFailedOutcomes'];actual=r['cumulativeActualSessionAttempts'];af=r['cumulativeActualFailedAttempts'];remain=r['cumulativeUnattemptedTasks'];nxt=r['nextBatch'];complete=n==100 and unknown==0
orbit=r['selectedJudgeCohorts']['exp-03-judge-orbit-v1'];oa=r['actualJudgeCohorts']['exp-03-judge-orbit-v1']
def local(t):return datetime.fromisoformat(t.replace('Z','+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')
period=f"{local(r['startedAt'])}-{local(r['finishedAt'])} WIB" if n else 'belum ada sesi'
state='selesai' if complete else 'parsial / HOLD'
nexttext=(f'Antrean menunjuk batch {nxt:02d} dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.' if complete else f'Antrean tetap pada batch 06 dengan `automaticDispatch=false`. Tersisa {left} task batch ini yang belum dicoba. Kelanjutan memerlukan rekonsiliasi failure sesuai guard; retry membutuhkan otorisasi eksplisit terpisah.')
report=f'''# EXP-03: judge batch 06 melalui Orbit

Tanggal: 19 Desember 2026. **Batch 06 {state}: {valid} respons valid,
{fail} gagal dan {left} task belum dicoba.** Sebanyak {n} sesi baru mencapai
status terminal, dengan {unknown} UNKNOWN dan nol sesi aktif. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti meminta: "Tolong jalankan batch 6 untuk penilaian judge EXP-03 menggunakan provider Orbit".
[Otorisasi](../../{E}/authorization.json) mengikat tepat 100 ID baru batch 06,
hash batch, export frozen, provider serta receipt pemulihan kedua batch 05.
Seluruh task berada di luar sampel audit manusia. Dependensinya adalah primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2, serta ledger
batch 01-05 dengan tiga lapisan recovery berizin.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan auth melalui `ORBIT_API_KEY`.
Concurrency maksimum tiga; retry operator, request dan stream client nol.
Pembelian kredit serta fallback provider/model dinonaktifkan. Launcher memakai
`--ignore-user-config` dan menetapkan konfigurasi efektif secara eksplisit.
Hash config global diperiksa sebelum dan sesudah run; config tidak diedit.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch06-orbit-20261219`
menyalin 500 outcome terpilih dan metadata recovery dari batch05-recovery-v2.
Seluruh 2.500 artefak baseline dan sumbernya tetap identik. Export frozen
dirujuk melalui symlink; identity key disalin dengan hash identik.

Peluncuran pertama ditolak sandbox saat pemeriksaan versi client dengan
`spawnSync EPERM`, sebelum ada checkpoint atau panggilan judge. Sesudah
pemeriksaan nol checkpoint baru, peluncuran kedua memakai izin eksekusi yang
diperlukan. Keduanya tersimpan dalam bukti dispatch; kegagalan peluncuran
pertama tidak dihitung sebagai model call atau retry task.

Sesi judge berlangsung pada **{period}**. Launcher menulis checkpoint sebelum
dispatch dan memvalidasi respons terhadap request serta assessment frozen.
Inventaris aktual memakai session ID unik; salinan baseline tidak dihitung
sebagai panggilan baru. Tidak ada pengulangan task terminal atau perbaikan respons.

Satu polling progres melalui sandbox gagal menyiapkan mount `/tmp/.git` dengan
`Quota exceeded`. Pemeriksaan lokal dengan izin eksekusi yang diperlukan
berhasil dan menemukan ruang serta inode masih tersedia. Proses judge tetap
berjalan tanpa restart; penyebab error mount belum terkonfirmasi.
[Diagnostik lingkungan](../../{E}/progress-environment-diagnostic.json)
disimpan terpisah dan tidak dihitung sebagai model call.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / {n} |
| Respons valid / gagal / UNKNOWN | {valid} / {fail} / {unknown} |
| Task batch 06 belum dicoba | {left} |
| Retry operator / sesi aktif | 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | {cum} / {cv} / {cf} |
| Attempt aktual kumulatif / valid / gagal | {actual} / {actual-af-unknown} / {af} |
| Task judge belum dicoba seluruh antrean | {remain} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat berkas test scoring/reconciliation/provider/recovery lulus: 22 test
perilaku. Typecheck tooling, lint dan format juga lulus dengan Node 24.22.3.
Source TypeScript launcher sesuai snapshot dispatch. Preflight cocok pada
seluruh 2.400 baris impor. Audit akhir mengubah tepat {n} baris yang diotorisasi,
memeriksa freeze manusia, export, hash artefak terpilih serta lineage recovery.
Rekonsiliasi memverifikasi {actual} session ID aktual unik dan mempertahankan
sembilan failure asli dari recovery batch 03/05.

Sebanyak {orbit} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {oa} attempt. Sampel manusia tetap 480/480 slot
terminal, termasuk failure dan output unavailable tanpa skor semantik. ICC
Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin pooling.

Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Tidak ada klaim biaya nol, validasi manusia tambahan, penutupan
EXP-03 atau analisis akhir EXP-04. Verifikasi source, test dan artefak dilakukan
agent utama. Subagent reviewer tidak memiliki akses filesystem/terminal,
sehingga tidak ada klaim review repository independen.

- [Receipt batch 06](../../{E}/receipt.json)
- [Audit kumulatif](../../{E}/audit/analysis.json)
- [Manifest workspace](../../{E}/workspace-manifest.json)
- [Snapshot launcher](../../{E}/launcher/manifest.json)
- [Verifikasi](../../{E}/verification.json)
- [Antrean setelah batch 06](../../{E}/queue-state-after-batch-06.json)

{nexttext}
'''
with Path('docs/research/EXP-03-judge-batch-06.md').open('x') as f:f.write(report)
h=Path('docs/research/EXP-03-human-review-results.md');s=h.read_text()
s=s.replace('Batch judge 01–05 telah terminal setelah dua putaran pemulihan batch 05\nyang diotorisasi peneliti.',f'Batch judge 01–05 telah terminal setelah dua putaran pemulihan batch 05.\nBatch 06 {state} dengan {valid} valid/{fail} gagal dari {n} attempt baru.')
s=s.replace('serta batch 03–05 memakai Orbit','serta batch 03–06 memakai Orbit')
s=re.sub(r'^\| Total \|.*$',f'| 06 | Orbit | {n} | {valid} | {fail} | {n} | [Laporan](EXP-03-judge-batch-06.md) |\n| Total | | {cum} | {cv} | {cf} | {actual} | |',s,flags=re.M)
s=s.replace('509 attempt dengan 12 kegagalan, sedangkan hasil terpilih mencakup 500\ntask dengan 3 kegagalan setelah pemulihan kedua batch 05.',f'{actual} attempt dengan {af} kegagalan, sedangkan hasil terpilih mencakup {cum}\ntask dengan {cf} kegagalan setelah batch 06.')
start=s.index('Sampel manusia mencapai 480/480 slot terminal,');end=s.index('## Keputusan sumber skor',start)
s=s[:start]+f'''[Batch 06](EXP-03-judge-batch-06.md) {state}: {n} attempt baru,
{valid} respons valid, {fail} gagal dan {left} task batch belum dicoba. Semua
attempt baru menggunakan Orbit; tidak ada retry operator atau otomatis.

Sampel manusia tetap 480/480 slot terminal, termasuk 13 output unavailable
dan failure yang dipertahankan. Status terminal tidak berarti seluruh slot
memiliki skor semantik valid. Tersisa {remain:,} task judge seluruh antrean.
{nexttext}

[Audit kumulatif](../../{E}/audit/analysis.json)
dan [receipt terbaru](../../{E}/receipt.json)
menjadi acuan angka terkini. Audit memverifikasi seluruh hash artefak terpilih;
rekonsiliasi memastikan {actual} session ID aktual unik, seluruh ledger lama
identik, serta sembilan failure asli pemulihan tetap tercatat. Metadata
berantai menjaga otorisasi, plan historis dan accounting ketiga lapisan.

'''.replace(f'{remain:,}',f'{remain:,}'.replace(',','.'))+s[end:]
s=s.replace('Sebanyak 308 hasil task terpilih Orbit',f'Sebanyak {orbit} hasil task terpilih Orbit').replace('riwayat aktual Orbit mencakup 317 attempt',f'riwayat aktual Orbit mencakup {oa} attempt')
s=s.replace('judge-batch-05-recovery-v2-20261219/verification.json','judge-batch-06-orbit-20261219/verification.json')
h.write_text(s)
for name,prefix in [('PRD.md','Status judge EXP-03'),('TASK_BREAKDOWN.md','Status penilaian EXP-03')]:
 p=Path(name);s=p.read_text();lines=s.splitlines();matches=[i for i,l in enumerate(lines) if l.startswith('['+prefix+',')];assert len(matches)==1
 lines[matches[0]]=f'[{prefix}, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): batch 01–05 terminal; [batch 06](docs/research/EXP-03-judge-batch-06.md) {state} dengan {valid} valid/{fail} gagal dari {n} attempt baru. Kumulatif {cum} outcome terpilih dan {actual} attempt aktual; {remain:,} task belum dicoba. Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.'.replace(f'{remain:,}',f'{remain:,}'.replace(',','.'))
 s='\n'.join(lines)+'\n'
 if name=='TASK_BREAKDOWN.md':
  old='Sampel mencapai 480/480 slot terminal; pooling ICC lintas provider tetap tertahan dan batch 06 menunggu permintaan.'
  assert old in s;s=s.replace(old,f'Sampel mencapai 480/480 slot terminal; [batch 06](docs/research/EXP-03-judge-batch-06.md) {state} ({valid} valid/{fail} gagal, {left} belum dicoba), pooling ICC lintas provider tetap tertahan.')
 p.write_text(s)
p=Path('ARCHITECTURE.md');s=p.read_text();old='Ini tooling evaluasi, terpisah dari runtime RAG.';assert s.count(old)==1;s=s.replace(old,f'[Batch 06](docs/research/EXP-03-judge-batch-06.md) memakai launcher yang sama, menyalin 500 outcome dan seluruh metadata recovery; accounting membedakan {cum} outcome terpilih dari {actual} attempt aktual. Ini tooling evaluasi, terpisah dari runtime RAG.');p.write_text(s)
p=Path('tools/exp-03-scoring/README.md');s=p.read_text();old='Batch 06 menunggu permintaan peneliti.';assert s.count(old)==1;s=s.replace(old,f'[Batch 06](../../docs/research/EXP-03-judge-batch-06.md) diotorisasi untuk 100 task baru melalui Orbit. Workspace baru menyalin 500 outcome terpilih dan metadata recovery tiga lapisan; tidak ada izin retry baru. Pelaksanaan {state} dengan {valid} valid/{fail} gagal dari {n} sesi baru.');p.write_text(s)
print(json.dumps({'documentationWritten':True,'batchState':state,'executed':n}))
