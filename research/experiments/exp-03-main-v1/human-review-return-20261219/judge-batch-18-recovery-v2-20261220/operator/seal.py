import hashlib
import json
import re
import shutil
import subprocess
from datetime import datetime, timezone
from pathlib import Path


root = Path('/home/user/Testing/kotoba-hub-rag')
base = root / 'research/experiments/exp-03-main-v1/human-review-return-20261219'
names = ['judge-batch-18-recovery-v2-20261220', 'judge-batch-19-orbit-20261220']
docs = [root / path for path in ['docs/research/EXP-03-judge-batch-18-recovery-v2.md',
        'docs/research/EXP-03-judge-batch-19.md', 'docs/research/EXP-03-human-review-results.md',
        'TASK_BREAKDOWN.md', 'tools/exp-03-scoring/README.md']]


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read(path: Path) -> dict:
    return json.loads(path.read_text())


links = 0
for path in docs:
    for target in re.findall(r'\]\(([^)]+)\)', path.read_text()):
        if '://' in target or target.startswith('#'):
            continue
        target = target.split('#')[0]
        if target:
            assert (path.parent / target).exists(), (path, target)
            links += 1

diff = subprocess.run(['git', 'diff', '--check'], cwd=root, capture_output=True, text=True, check=False)
assert diff.returncode == 0, diff.stdout + diff.stderr
queue = read(base / 'queue-state.json')
assert queue['nextBatch'] == 20 and queue['automaticDispatch'] is False
latest = base / names[1] / 'receipt.json'
assert queue['latestBatchReceiptSha256'] == sha(latest)

for name in names:
    evidence = base / name
    receipt = read(evidence / 'receipt.json')
    assert receipt['failedNewResponses'] == receipt['unknownSessions'] == receipt['inFlightSessions'] == 0
    assert receipt['cumulativeActualSessionAttempts'] == (1813 if 'recovery' in name else 1913)
    assert sha(root / receipt['auditPath']) == receipt['auditSha256']
    assert sha(root / receipt['authorizationPath']) == receipt['authorizationSha256']
    for source, digest in read(evidence / 'launcher/manifest.json')['files'].items():
        if Path(source).suffix == '.ts':
            assert sha(root / source) == digest
    for previous, digest in read(evidence / 'historical-evidence-hashes.json').items():
        assert sha(root / previous) == digest

    observed = read(evidence / 'observed-cli-usage.json')
    assert observed['actualSessions'] == receipt['executedNewSessions']
    assert observed['sessionsWithoutObservedCliUsage'] == 0
    for row in observed['rows']:
        assert sha(root / row['resultPath']) == row['resultSha256']

    shutil.copy2(Path(__file__), evidence / 'operator/seal.py')
    checks = {'recordedAt': datetime.now(timezone.utc).isoformat(), 'relativeLinksVerified': links,
              'gitDiffCheckExitCode': diff.returncode, 'sourceTypeScriptMatchesDispatchSnapshot': True,
              'historicalEvidenceHashesVerified': True, 'observedCliUsageBindingsVerified': True,
              'documents': {str(path.relative_to(root)): sha(path) for path in docs},
              'providerCalls': 0, 'nextBatch': 20, 'automaticDispatch': False, 'exp03Complete': False}
    with (evidence / 'documentation-checks.json').open('x') as output:
        json.dump(checks, output, indent=2)
        output.write('\n')

    manifest = {'recordedAt': datetime.now(timezone.utc).isoformat(), 'files': {
        str(path.relative_to(root)): sha(path) for path in sorted(evidence.rglob('*')) if path.is_file()}}
    with (evidence / 'completion-evidence-manifest.json').open('x') as output:
        json.dump(manifest, output, indent=2)
        output.write('\n')

print(json.dumps({'relativeLinksVerified': links, 'sealedEvidenceDirectories': names, 'nextBatch': 20}))
