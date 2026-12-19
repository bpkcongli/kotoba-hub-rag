import json
import re
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

E = Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-11-orbit-20261220')
r = json.loads((E / 'receipt.json').read_text())
assert r['executedNewSessions'] == 100 and r['unknownSessions'] == r['inFlightSessions'] == 0
n, v, f = (r[k] for k in ['executedNewSessions', 'strictValidNewResponses', 'failedNewResponses'])
total, attempts = r['cumulativeTaskOutcomes'], r['cumulativeActualSessionAttempts']
remaining = f"{r['cumulativeUnattemptedTasks']:,}".replace(',', '.')
next_text = 'Antrean menunjuk batch 12 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.'

def local(t):
    return datetime.fromisoformat(t.replace('Z', '+00:00')).astimezone(ZoneInfo('Asia/Jakarta')).strftime('%d-%m-%Y %H:%M:%S')

def once(s, old, new):
    assert s.count(old) == 1, (old, s.count(old))
    return s.replace(old, new)

report = f'''# EXP-03: judge batch 11 melalui Orbit

Batch 11 selesai: **{v} respons valid, {f} gagal dan 0 task belum dicoba**
dari 100 task yang diotorisasi. Seluruh {n} sesi baru terminal;
UNKNOWN {r['unknownSessions']}, sesi aktif {r['inFlightSessions']}. EXP-03 tetap terbuka.

## Scope dan konfigurasi

Peneliti menyatakan: "Tolong jalankan batch 11 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan."
[Otorisasi](../../{E}/authorization.json) dan
[persetujuan dispatch](../../{E}/dispatch-consent.json) mengikat tepat 100 ID
frozen batch 11, hash batch, export frozen dan receipt batch 10.
Dependensinya adalah primer `exp-03-amended-primary-v1`, rating manusia
terkunci, EVAL-02 v2 dan ledger batch 01-10 dengan empat lapisan recovery berizin.
Seluruh task batch 11 berada di luar sampel audit manusia.

Provider `orbit`, endpoint `https://orbit.digitalcommunitylabs.com/api/v1`,
model `gpt-6.1-sol`, reasoning `medium`, client Codex 0.177.3 dan autentikasi
`ORBIT_API_KEY`. Concurrency maksimum tiga; retry operator nol dan batas
retry request/stream client nol. Pembelian kredit serta fallback dinonaktifkan.
Launcher menetapkan konfigurasi efektif dengan `--ignore-user-config`.
Prompt, rubric, packet, dataset, output main dan rating manusia tetap.

## Pelaksanaan

Client sementara dipulihkan dari lockfile historis karena direktori sesi
sebelumnya tidak tersedia. Versi 0.177.3 diverifikasi sebelum dispatch;
config global dan permission/mount tidak diubah.
[Catatan lingkungan](../../{E}/environment.json) menyimpan identitas versi.

Workspace `artifacts/exp-03/exp-03-main-v1-scoring-batch11-orbit-20261220`
menyalin 1.000 outcome terpilih beserta metadata recovery dari batch 10.
Seluruh 5.000 artefak baseline dan sumbernya tetap identik.
Export frozen memakai symlink; identity key disalin dengan hash identik.
Rekonsiliasi failure terdahulu memakai receipt terbaru dari antrean batch 10.

Sesi berlangsung pada **{local(r['startedAt'])} sampai
{local(r['finishedAt'])} WIB**. Checkpoint ditulis sebelum dispatch;
respons diperiksa terhadap request dan assessment frozen. Tidak ada pengulangan
task terminal atau perbaikan respons.

| Ukuran | Jumlah |
| --- | --- |
| Task diotorisasi / attempt baru | 100 / {n} |
| Respons valid / gagal / UNKNOWN | {v} / {f} / {r['unknownSessions']} |
| Task batch 11 belum dicoba | 0 |
| Retry operator / sesi aktif | 0 / {r['inFlightSessions']} |
| Outcome terpilih kumulatif / valid / gagal | {total} / {r['cumulativeSelectedValidOutcomes']} / {r['cumulativeSelectedFailedOutcomes']} |
| Attempt aktual kumulatif / gagal | {attempts} / {r['cumulativeActualFailedAttempts']} |
| Task judge belum dicoba seluruh antrean | {remaining} |
| Slot sampel terminal / seluruh sampel | 480 / 480 |

## Verifikasi dan batas hasil

Empat suite scoring/reconciliation/provider/recovery lulus: 25 test perilaku.
Typecheck, lint dan format tooling lulus dengan Node 24.22.3.
Preflight identik pada 2.400 baris impor sebelumnya. Audit akhir mengubah
tepat {n} baris task yang diotorisasi, memverifikasi freeze manusia, export
dan lineage recovery. Rekonsiliasi memeriksa {attempts} session ID aktual unik.
Ledger lama dan sebelas failure asli pemulihan tetap dalam accounting tanpa
menggandakan salinan baseline. Source TypeScript sesuai snapshot dispatch.
Pemeriksaan dilakukan agent utama; subagent reviewer tidak memiliki tool
filesystem/terminal sehingga review repository independen tidak terlaksana.

Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} outcome terpilih berasal dari Orbit dan 192 dari login ChatGPT;
riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt. Sampel manusia tetap
480/480 slot terminal, termasuk failure dan output unavailable tanpa skor
semantik. ICC Q4/Q3 tetap null karena `MIXED_JUDGE_PROVIDER_COHORTS_NOT_CALIBRATED`.
Usage, biaya, served revision dan retry internal provider yang tidak teramati
tetap null. Kelengkapan sampel tidak membuktikan reliabilitas atau memberi izin
pooling. Penutupan EXP-03 serta analisis akhir EXP-04 tetap terpisah.

- [Receipt batch 11](../../{E}/receipt.json)
- [Audit kumulatif](../../{E}/audit/analysis.json)
- [Manifest workspace](../../{E}/workspace-manifest.json)
- [Snapshot launcher](../../{E}/launcher/manifest.json)
- [Verifikasi akhir](../../{E}/final-verification.json)
- [Antrean setelah batch 11](../../{E}/queue-state-after-batch-11.json)

{next_text}
'''
Path('docs/research/EXP-03-judge-batch-11.md').write_text(report)

p = Path('docs/research/EXP-03-human-review-results.md')
s = p.read_text()
s = once(s, 'Batch 10 selesai dengan 99 valid/1 gagal\ndari 100 sesi baru.', f'Batch 10 selesai. Batch 11 selesai dengan {v} valid/{f} gagal\ndari {n} sesi baru.')
s = once(s, 'batch 03–10 memakai Orbit', 'batch 03–11 memakai Orbit')
s = re.sub(r'^\| Total \|.*$', f'| 11 | Orbit | {n} | {v} | {f} | {n} | [Laporan](EXP-03-judge-batch-11.md) |\n' + f"| Total | | {total} | {r['cumulativeSelectedValidOutcomes']} | {r['cumulativeSelectedFailedOutcomes']} | {attempts} | |", s, flags=re.M)
s = once(s, '1011 attempt dengan 15 kegagalan, sedangkan hasil terpilih mencakup 1000\ntask dengan 4 kegagalan setelah batch 10.', f"{attempts} attempt dengan {r['cumulativeActualFailedAttempts']} kegagalan, sedangkan hasil terpilih mencakup {total}\ntask dengan {r['cumulativeSelectedFailedOutcomes']} kegagalan setelah batch 11.")
start = s.index('Sampel manusia tetap 480/480 slot terminal,', s.index('## Status audit terkini'))
s = s[:start] + f'''[Batch 11](EXP-03-judge-batch-11.md) selesai: {n} sesi baru,
{v} respons valid, {f} gagal dan 0 task batch belum dicoba.
Seluruh attempt baru melalui Orbit; tidak ada retry operator.

''' + s[start:]
s = once(s, 'Tersisa 1.333 task judge seluruh antrean.', f'Tersisa {remaining} task judge seluruh antrean.')
s = once(s, 'Antrean menunjuk batch 11 dengan `automaticDispatch=false`. Batch berikutnya memerlukan permintaan peneliti tersendiri.', next_text)
s = s.replace('judge-batch-10-orbit-20261220/audit/analysis.json', 'judge-batch-11-orbit-20261220/audit/analysis.json').replace('judge-batch-10-orbit-20261220/receipt.json', 'judge-batch-11-orbit-20261220/receipt.json')
s = once(s, '1011 session ID', f'{attempts} session ID')
s = once(s, 'Sebanyak 808 hasil task terpilih Orbit', f"Sebanyak {r['selectedJudgeCohorts']['exp-03-judge-orbit-v1']} hasil task terpilih Orbit")
s = once(s, 'riwayat aktual Orbit mencakup 819 attempt', f"riwayat aktual Orbit mencakup {r['actualJudgeCohorts']['exp-03-judge-orbit-v1']} attempt")
s = once(s, 'judge-batch-10-orbit-20261220/final-verification.json', 'judge-batch-11-orbit-20261220/final-verification.json')
p.write_text(s)

for filename, prefix in [('PRD.md', 'Status judge EXP-03'), ('TASK_BREAKDOWN.md', 'Status penilaian EXP-03')]:
    p = Path(filename)
    s = p.read_text()
    s, count = re.subn(rf'^\[{prefix},.*$', f'[{prefix}, 20 Desember 2026](docs/research/EXP-03-human-review-results.md): [batch 11](docs/research/EXP-03-judge-batch-11.md) selesai dengan {v} valid/{f} gagal dari {n} sesi baru. Kumulatif {total} outcome terpilih dan {attempts} attempt aktual; {remaining} task belum dicoba. Sampel manusia 480/480 slot terminal, pooling ICC lintas provider tertahan. EXP-03 tetap terbuka.', s, count=1, flags=re.M)
    assert count == 1
    if filename == 'TASK_BREAKDOWN.md':
        s = once(s, '[batch 10](docs/research/EXP-03-judge-batch-10.md) selesai (99 valid/1 gagal, 0 belum dicoba)', f'[batch 11](docs/research/EXP-03-judge-batch-11.md) selesai ({v} valid/{f} gagal, 0 belum dicoba)')
    p.write_text(s)

p = Path('ARCHITECTURE.md')
s = p.read_text()
s = once(s, 'Accounting membedakan 1000 outcome terpilih dari 1011 attempt aktual, termasuk sebelas failure asli pemulihan.', f'[Batch 11](docs/research/EXP-03-judge-batch-11.md) menyalin 1000 outcome dan mempertahankan konfigurasi judge Orbit. Accounting membedakan {total} outcome terpilih dari {attempts} attempt aktual, termasuk sebelas failure asli pemulihan.')
p.write_text(s)
p = Path('tools/exp-03-scoring/README.md')
s = p.read_text()
needle = 'Accounting kumulatif memisahkan 1000 outcome terpilih dari 1011 attempt aktual.'
s = once(s, needle, needle + f'\n\n[Batch 11](../../docs/research/EXP-03-judge-batch-11.md) memakai 100 task baru melalui Orbit dengan persetujuan eksplisit peneliti. Workspace menyalin 1000 outcome dan metadata recovery empat lapisan. Batch selesai dengan {v} valid/{f} gagal dari {n} sesi baru; 0 task belum dicoba. Accounting kumulatif memisahkan {total} outcome terpilih dari {attempts} attempt aktual.')
p.write_text(s)
print(json.dumps({'documentationWritten': True, 'executed': n, 'valid': v, 'failed': f}))
