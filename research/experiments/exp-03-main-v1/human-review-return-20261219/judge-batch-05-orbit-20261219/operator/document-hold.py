import hashlib,json
from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219')
r=json.loads((E/'receipt.json').read_text())
assert r['status']=='HOLD' and r['executedNewSessions']==44 and r['strictValidNewResponses']==41 and r['failedNewResponses']==3
start=datetime.fromisoformat(r['startedAt'].replace('Z','+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')
end=datetime.fromisoformat(r['finishedAt'].replace('Z','+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%H:%M:%S')
report=f'''# EXP-03: judge batch 05 melalui Orbit dalam HOLD

Tanggal: 19 Desember 2026. **Batch 05 parsial: 41 respons valid, tiga gagal
transport dan 56 task belum dicoba.** Tidak ada sesi aktif, UNKNOWN atau retry.
Batch 05 dan EXP-03 belum selesai.

## Scope dan konfigurasi

Peneliti mengonfirmasi: "Jalankan batch 05 judge melalui Orbit", setelah
pemeriksaan menemukan batch 5 eksekusi main sudah selesai pada 18 Desember.
[Otorisasi](../../{E}/authorization.json) mengikat tepat 100 ID batch 05,
hash batch, export frozen dan provider. Sebanyak 67 task termasuk sampel audit
manusia; 33 task lainnya di luar sampel. Dependensinya adalah primer
`exp-03-amended-primary-v1`, rating manusia terkunci, EVAL-02 v2, receipt
batch 04 dan lineage pemulihan batch 03.

Provider tetap `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, dan auth melalui `ORBIT_API_KEY`.
Concurrency maksimum tiga; retry operator, request dan stream client nol.
Pembelian kredit dan fallback model/provider dinonaktifkan. Prompt, rubric,
packet, dataset, output main, rating manusia serta kebijakan skor tetap.

Hash konfigurasi global berubah sejak batch 04. Otorisasi baru menyimpan hash
historis dan aktual secara terpisah. Launcher memakai `--ignore-user-config`
dan menetapkan provider, endpoint, model, reasoning serta retry secara eksplisit.
Konfigurasi global tidak diedit; hash aktual diverifikasi sebelum dan sesudah
run. Perubahan provenance ini tidak dianggap konfirmasi served revision.

## Pelaksanaan dan diagnosis

Workspace baru
`artifacts/exp-03/exp-03-main-v1-scoring-batch05-orbit-20261219` menyalin 400
outcome terpilih dan metadata recovery dari batch 04. Export frozen yang sama
dirujuk melalui symlink; identity key disalin dengan hash identik. Seluruh
2.000 artefak sesi sebelumnya beserta salinannya tetap dipertahankan.

Sesi baru berlangsung pada **{start}–{end} WIB**. Launcher berhenti setelah
44 attempt: 41 valid dan tiga gagal dengan exit code 1. Dua log mencatat
`stream disconnected before completion: Transport error: timeout`; satu log
mencatat `request timed out`. Masing-masing memiliki satu session ID, nol turn
selesai dan dua error event. Tidak ada tool eksternal. Timer operator per sesi
tidak terpicu (`timedOut=false`); status dipertahankan sebagai FAILED, bukan
UNKNOWN. Akar penyebab timeout jaringan/provider belum terkonfirmasi.

[Diagnostik](../../{E}/failure-diagnostic.json) mengikat result/log/response
dengan hash dan memeriksa ulang event. Pemeriksaan lokal terhadap
[`assertReconciledFailure`](../../tools/exp-03-scoring/attempts.ts) menolak
ketiga kegagalan: kelanjutan exit code 1 hanya menerima klasifikasi
`CODEX_USAGE_LIMIT` yang dibuktikan event. Ketiga kasus ini bukan bukti batas
kuota. Pemeriksaan diagnostik tidak membuat otorisasi rekonsiliasi baru atau
memanggil provider. Guard dan failure policy tidak diubah.

| Ukuran | Jumlah |
| --- | --- |
| Task batch 05 / attempt baru | 100 / 44 |
| Respons valid / gagal transport | 41 / 3 |
| Task batch 05 belum dicoba | 56 |
| Retry / UNKNOWN / sesi aktif | 0 / 0 / 0 |
| Outcome terpilih kumulatif / valid / gagal | 444 / 438 / 6 |
| Attempt aktual kumulatif / valid / gagal | 447 / 438 / 9 |
| Task judge belum dicoba seluruh antrean | 1.889 |
| Slot sampel terminal / seluruh sampel | 457 / 480 |
| Task judge sampel tersisa | 23 |

## Audit dan verifikasi

Empat berkas test scoring/reconciliation/provider/recovery lulus, begitu juga
typecheck tooling, lint dan format, memakai Node 24.22.3. Source TypeScript
launcher sesuai snapshot sebelum dispatch dan tidak diubah pada batch ini.
Audit preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat 44 baris sesuai otorisasi batch 05 dan memverifikasi 2.220 hash artefak
terpilih, freeze manusia, export serta lineage recovery. Seluruh 1.160 artefak
ledger sebelum recovery dan evidence batch 04 tetap identik.

Inventaris aktual memiliki 447 session ID unik. Salinan baseline tidak dihitung
sebagai panggilan baru; tiga kegagalan batch 03 yang pernah diulang tetap dalam
riwayat aktual. Sebanyak 252 outcome terpilih berasal dari Orbit dan 192 dari
login ChatGPT historis; riwayat aktual Orbit mencakup 255 attempt. Sampel belum
lengkap, ICC Q4/Q3 tetap null, dan pooling ditahan oleh
`MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`. Failure dan output unavailable
tetap tanpa skor semantik.

Usage, biaya, served revision dan retry internal provider yang belum
terverifikasi tetap null. Tidak ada klaim biaya nol, validasi manusia tambahan,
penutupan EXP-03 atau analisis akhir EXP-04. Agent utama memeriksa test dan
artefak; subagent reviewer tidak memiliki akses filesystem/terminal, sehingga
tidak ada klaim review repository independen.

- [Receipt batch 05](../../{E}/receipt.json)
- [Audit kumulatif](../../{E}/audit/analysis.json)
- [Manifest workspace](../../{E}/workspace-manifest.json)
- [Snapshot launcher](../../{E}/launcher/manifest.json)
- [Verifikasi](../../{E}/verification.json)
- [Antrean setelah batch 05](../../{E}/queue-state-after-batch-05.json)

## Keputusan yang diperlukan untuk kelanjutan

Antrean tetap pada batch 05 dengan `automaticDispatch=false`. Scope yang perlu
diputuskan adalah kelanjutan **56 task belum dicoba**, tanpa retry tiga failure,
penggantian skor, penghapusan checkpoint atau perluasan ke batch 06. ID yang
tersisa tersedia pada `notExecutedTaskIds` di receipt. Kelanjutan memerlukan
otorisasi dan penanganan terarah untuk tiga timeout yang terikat hash; guard
saat ini menolaknya. Tiga retry manual historis batch 03 tidak memberi izin
retry atau pengecualian batch 05.
'''
with Path('docs/research/EXP-03-judge-batch-05.md').open('x') as f:f.write(report)
def replace(path,old,new):
 p=Path(path);s=p.read_text();assert s.count(old)==1,(path,old[:70]);p.write_text(s.replace(old,new))
replace('PRD.md','[Status judge EXP-03, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): batch 01–04 terminal dengan 397 penilaian valid dan tiga kegagalan terpilih dari 400 task; seluruh 403 attempt aktual dipertahankan. Tersisa 1.933 task, termasuk 67 task sampel audit. Batch 05 menunggu permintaan peneliti; ICC dan penutupan EXP-03 masih tertahan.','[Status judge EXP-03, 19 Desember 2026](docs/research/EXP-03-human-review-results.md): batch 01–04 terminal; [batch 05](docs/research/EXP-03-judge-batch-05.md) HOLD setelah 41 respons valid/tiga gagal transport, dengan 56 task belum dicoba. Kumulatif 444 outcome terpilih (438 valid/enam gagal) dan 447 attempt aktual; 1.889 task judge belum dicoba, termasuk 23 task sampel audit. ICC dan penutupan EXP-03 tetap tertahan.')
replace('TASK_BREAKDOWN.md','batch 01–04 terminal; batch 05 menunggu permintaan. Audit sampel dan pooling ICC lintas provider belum selesai; EXP-03 tetap terbuka.','batch 01–04 terminal; [batch 05](docs/research/EXP-03-judge-batch-05.md) HOLD setelah 41 valid/tiga gagal transport, dengan 56 task belum dicoba. Sampel mencapai 457/480 slot terminal; audit sampel dan pooling ICC lintas provider belum selesai. Kelanjutan memerlukan keputusan eksplisit; EXP-03 tetap terbuka.')
replace('ARCHITECTURE.md','Ini tooling evaluasi, terpisah dari runtime RAG.','[Batch 05](docs/research/EXP-03-judge-batch-05.md) memakai launcher yang sama dengan provider/endpoint/reasoning eksplisit meskipun hash config global berubah. Tiga kegagalan transport exit code 1 ditahan oleh guard kelanjutan yang hanya menerima batas kuota; 56 task belum dicoba dan failure policy tetap. Ini tooling evaluasi, terpisah dari runtime RAG.')
replace('tools/exp-03-scoring/README.md','Accounting menambahkan attempt batch berikutnya\ntanpa menghitung ulang salinan baseline atau menghilangkan tiga kegagalan asli.','Accounting menambahkan attempt batch berikutnya\ntanpa menghitung ulang salinan baseline atau menghilangkan tiga kegagalan asli.\n\n[Batch 05](../../docs/research/EXP-03-judge-batch-05.md) memakai workspace baru\nyang menyalin 400 outcome sebelumnya dan metadata recovery. Hash config global\naktual berbeda dari batch 04; launcher tetap menetapkan Orbit, endpoint, model,\nreasoning dan retry secara eksplisit dengan `--ignore-user-config`. Eksekusi\nHOLD setelah 41 valid/tiga gagal timeout transport dengan exit code 1. Guard\nyang tersedia hanya menerima batas kuota untuk kelanjutan exit code 1;\n56 task belum dicoba. Tidak ada perubahan guard, retry, atau dispatch batch 06.')
h=Path('docs/research/EXP-03-human-review-results.md');s=h.read_text()
s=s.replace('Batch judge 01–04 telah terminal; audit judge dan EXP-03 masih terbuka.','Batch judge 01–04 telah terminal; batch 05 dalam HOLD setelah 44 attempt.\nAudit judge dan EXP-03 masih terbuka.')
s=s.replace('serta batch 03–04 memakai Orbit','serta batch 03–05 memakai Orbit')
s=s.replace('| Batch | Provider             | Task terminal | Valid terpilih | Gagal terpilih | Attempt aktual | Bukti', '| Batch | Provider             | Task terminal | Valid terpilih | Gagal terpilih | Attempt aktual | Bukti')
old='| Total |                      | 400           | 397            | 3              | 403            |                                                                                                         |'
assert s.count(old)==1
s=s.replace(old,'| 05 (HOLD) | Orbit | 44 | 41 | 3 | 44 | [Laporan](EXP-03-judge-batch-05.md) |\n| Total | | 444 | 438 | 6 | 447 | |')
s=s.replace('Tiga kegagalan terpilih berasal dari task ID tidak cocok pada batch 01, batas','Tiga kegagalan terpilih sampai batch 04 berasal dari task ID tidak cocok pada batch 01, batas')
s=s.replace('403 attempt dengan enam kegagalan, sedangkan hasil terpilih mencakup 400 task\ndengan tiga kegagalan.','447 attempt dengan sembilan kegagalan, sedangkan hasil terpilih mencakup 444\ntask dengan enam kegagalan setelah segmen parsial batch 05.')
start=s.index('Tersisa 1.933 task judge:');end=s.index('## Keputusan sumber skor',start)
s=s[:start]+f'''[Batch 05](EXP-03-judge-batch-05.md) dalam HOLD setelah 44 attempt: 41 valid
dan tiga gagal timeout transport. Sebanyak 56 task dalam batch tersebut belum
dicoba; keseluruhan antrean masih memiliki 1.889 task, termasuk 23 task sampel
audit. Sampel manusia mencapai 457/480 slot terminal, termasuk 13 output
unavailable dan enam kegagalan. Status terminal tidak berarti skor semantik
tersedia pada seluruh slot.

Ketiga kegagalan baru memiliki exit code 1, nol turn selesai dan dua error
event per sesi. Guard kelanjutan hanya menerima exit code 1 untuk batas kuota
yang dibuktikan event. [Diagnostik](../../{E}/failure-diagnostic.json)
menunjukkan ketiganya tidak memenuhi syarat tersebut. Antrean tetap batch 05
dengan `automaticDispatch=false`; kelanjutan 56 task memerlukan keputusan
terarah, tanpa retry atau menghapus kegagalan yang ada.

[Audit kumulatif](../../{E}/audit/analysis.json)
dan [receipt terbaru](../../{E}/receipt.json)
menjadi acuan angka terkini. Audit memverifikasi 2.220 hash artefak terpilih;
rekonsiliasi memastikan 447 session ID aktual unik dan seluruh artefak
historis tetap identik. Laporan batch 05 mencatat hash config global yang
berubah, sementara konfigurasi judge efektif tetap ditetapkan eksplisit.

'''+s[end:]
s=s.replace('Sebanyak 208 hasil task terpilih Orbit','Sebanyak 252 hasil task terpilih Orbit').replace('riwayat aktual Orbit mencakup 211 attempt','riwayat aktual Orbit mencakup 255 attempt')
s=s.replace('judge-batch-04-orbit-20261219/verification.json','judge-batch-05-orbit-20261219/verification.json')
h.write_text(s)
qpath=E/'queue-state-after-batch-05.json';q=json.loads(qpath.read_text())
q.update({'holdReason':'TRANSPORT_FAILURE_NOT_ACCEPTED_BY_EXISTING_CONTINUATION_GUARD','failureDiagnosticPath':str(E/'failure-diagnostic.json'),'failureDiagnosticSha256':hashlib.sha256((E/'failure-diagnostic.json').read_bytes()).hexdigest(),'continuationRequiresExplicitDecision':True,'newRetriesAuthorized':0})
qpath.write_text(json.dumps(q,indent=2)+'\n');(E.parent/'queue-state.json').write_bytes(qpath.read_bytes())
print('Updated HOLD report, queue and assigned documentation; no provider calls.')
