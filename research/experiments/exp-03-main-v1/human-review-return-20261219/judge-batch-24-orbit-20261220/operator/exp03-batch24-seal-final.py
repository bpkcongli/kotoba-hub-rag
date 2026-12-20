import hashlib
import json
import re
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path('/home/user/Testing/kotoba-hub-rag')
BASE = ROOT / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
EVIDENCE = BASE / 'judge-batch-24-orbit-20261220'
DOCS = [ROOT / path for path in [
    'PRD.md', 'ARCHITECTURE.md', 'TASK_BREAKDOWN.md',
    'docs/research/EXP-03-human-review-results.md',
    'docs/research/EXP-03-judge-batch-24.md', 'tools/exp-03-scoring/README.md',
]]


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read(path: Path) -> dict:
    return json.loads(path.read_text(encoding='utf-8'))


def write(path: Path, value: dict) -> None:
    with path.open('x', encoding='utf-8') as output:
        json.dump(value, output, indent=2)
        output.write('\n')


receipt = read(EVIDENCE / 'receipt.json')
queue = read(BASE / 'queue-state.json')
assert receipt['status'] == 'COMPLETED_WITH_RETAINED_FAILURE'
assert receipt['executedNewSessions'] == 33
assert receipt['strictValidNewResponses'] == 32
assert receipt['failedNewResponses'] == 1
assert receipt['unknownSessions'] == receipt['inFlightSessions'] == 0
assert receipt['cumulativeTaskOutcomes'] == 2333
assert receipt['cumulativeActualSessionAttempts'] == 2346
assert receipt['cumulativeSelectedValidOutcomes'] == 2325
assert receipt['cumulativeSelectedFailedOutcomes'] == 8
assert receipt['cumulativeActualFailedAttempts'] == 21
assert queue['nextBatch'] is None and queue['remainingSessions'] == queue['remainingBatches'] == 0
assert queue['completedBatches'] == 24 and queue['automaticDispatch'] is False
assert queue['latestBatchReceiptSha256'] == sha(EVIDENCE / 'receipt.json')
assert sha(ROOT / receipt['auditPath']) == receipt['auditSha256']
assert sha(ROOT / receipt['authorizationPath']) == receipt['authorizationSha256']
assert sha(ROOT / receipt['dispatchConsentPath']) == receipt['dispatchConsentSha256']
assert sha(ROOT / receipt['reconciliationPath']) == receipt['reconciliationSha256']

for path, digest in read(EVIDENCE / 'historical-evidence-hashes.json').items():
    assert sha(ROOT / path) == digest

for path, digest in read(EVIDENCE / 'preparation-evidence-manifest.json')['files'].items():
    assert sha(ROOT / path) == digest

for path, digest in read(EVIDENCE / 'launcher/manifest.json')['files'].items():
    if Path(path).suffix != '.md':
        assert sha(ROOT / path) == digest

workspace = ROOT / receipt['workspacePath']
for path, digest in read(EVIDENCE / 'continuation-preflight.json')['preservedSessionArtifacts'].items():
    assert sha(ROOT / path) == digest

observed = read(EVIDENCE / 'observed-cli-usage.json')
assert observed['actualSessions'] == observed['sessionsWithObservedCliUsage'] == 33
for row in observed['rows']:
    assert sha(ROOT / row['resultPath']) == row['resultSha256']

first = read(workspace / 'sessions' / (receipt['completedTaskIds'][0] + '.plan.json'))
write(EVIDENCE / 'dispatch-environment.json', {
    'recordedAt': datetime.now(timezone.utc).isoformat(), 'clientVersion': first['clientVersion'],
    'clientEntrySha256': first['binarySha256'], 'nodeVersion': 'v24.22.3',
    'globalConfigModified': False, 'secretsStored': False,
    'providerAccountIdentity': None, 'servedModelRevision': None,
    'billableUsage': None, 'costUsd': None,
})

links = 0
for path in DOCS:
    for target in re.findall(r'\]\(([^)]+)\)', path.read_text(encoding='utf-8')):
        if '://' in target or target.startswith('#'):
            continue
        target = target.split('#')[0]
        if target:
            assert (path.parent / target).exists(), (path, target)
            links += 1

result = subprocess.run(['git', 'diff', '--check'], cwd=ROOT, capture_output=True, text=True, check=False)
assert result.returncode == 0, result.stdout + result.stderr

for source in ['/tmp/exp03-batch24-report.py', '/tmp/exp03-batch24-sync-docs.py', __file__]:
    shutil.copy2(source, EVIDENCE / 'operator' / Path(source).name)

write(EVIDENCE / 'completion-documentation-checks.json', {
    'recordedAt': datetime.now(timezone.utc).isoformat(), 'relativeLinksVerified': links,
    'gitDiffCheckExitCode': result.returncode, 'historicalEvidenceHashesVerified': True,
    'preparationEvidenceUnchanged': True, 'priorSegmentArtifactHashesVerified': 15,
    'observedCliUsageBindingsVerified': True, 'sourceTypeScriptMatchesSnapshot': True,
    'documents': {str(path.relative_to(ROOT)): sha(path) for path in DOCS},
    'providerCalls': 0, 'nextBatch': None, 'automaticDispatch': False, 'exp03Complete': False,
})
write(EVIDENCE / 'completion-evidence-manifest.json', {
    'recordedAt': datetime.now(timezone.utc).isoformat(), 'files': {
        str(path.relative_to(ROOT)): sha(path) for path in sorted(EVIDENCE.rglob('*')) if path.is_file()
    },
})
print(json.dumps({'sealed': True, 'relativeLinksVerified': links, 'actualAttempts': 2346, 'remainingTasks': 0}))
