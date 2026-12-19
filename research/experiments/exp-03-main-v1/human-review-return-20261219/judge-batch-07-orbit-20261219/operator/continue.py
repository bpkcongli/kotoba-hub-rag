import hashlib
import json
import os
import subprocess
from datetime import datetime, timezone
from pathlib import Path


BASE = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVIDENCE = BASE / 'judge-batch-07-orbit-20261219'
WORK = Path('artifacts/exp-03/exp-03-main-v1-scoring-batch07-orbit-20261219')
NODE = '/home/user/.nvm/versions/node/v24.22.3/bin/node'


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read(path: Path) -> dict:
    return json.loads(path.read_text())


def write(path: Path, value: object) -> None:
    with path.open('x') as out:
        json.dump(value, out, indent=2)
        out.write('\n')


authorization = read(EVIDENCE / 'authorization.json')
baseline = read(EVIDENCE / 'continuation-baseline.json')
reconciliation = read(EVIDENCE / 'failure-reconciliation-02.json')
assert len(baseline['terminalTaskIds']) == 43
assert len(baseline['remainingTaskIds']) == 57
assert reconciliation['authorizedTaskIds'] == baseline['remainingTaskIds']
assert reconciliation['retryAuthorized'] is False
assert sha(Path(authorization['sourceConfigPath'])) == authorization['sourceConfigSha256']
assert sha(Path(authorization['batchFilePath'])) == authorization['batchFileSha256']
assert sha(EVIDENCE / 'authorization.json') == reconciliation['authorizationSha256']

for name, digest in baseline['sessionArtifactHashes'].items():
    assert sha(WORK / 'sessions' / name) == digest, name

for task in baseline['remainingTaskIds']:
    assert not any((WORK / 'sessions').glob(task + '.*')), task

for path, digest in read(EVIDENCE / 'launcher/manifest.json')['files'].items():
    assert sha(Path(path)) == digest, path

environment = dict(os.environ)
environment['PATH'] = str(Path(NODE).parent) + ':' + environment['PATH']
environment['TMPDIR'] = str((WORK / 'runtime-tmp').resolve())
audit_args = [
    NODE, '--import', 'tsx', 'tools/exp-03-scoring/cli.ts', 'audit',
    'artifacts/exp-03/exp-03-main-v1-human-frozen-20261219',
    str(WORK), str(EVIDENCE / 'segment-01-audit'),
]
with (EVIDENCE / 'segment-01-audit.log').open('x') as out:
    audit = subprocess.run(audit_args, env=environment, stdout=out, stderr=subprocess.STDOUT)
assert audit.returncode == 0

partial = read(EVIDENCE / 'segment-01-audit/analysis.json')
assert partial['recordedSessions'] == 643
assert partial['recovery']['actualTerminalAttempts'] == 652

arguments = [
    NODE, '--import', 'tsx', 'tools/exp-03-scoring/sessions.ts', 'run-batch',
    str(WORK / 'export'), str(WORK / 'sessions'), authorization['batchFilePath'],
    str(EVIDENCE / 'failure-reconciliation-02.json'), str(EVIDENCE / 'authorization.json'),
]
started = datetime.now(timezone.utc).isoformat()
with (EVIDENCE / 'dispatch-02.log').open('x') as out:
    result = subprocess.run(arguments, env=environment, stdout=out, stderr=subprocess.STDOUT)

for name, digest in baseline['sessionArtifactHashes'].items():
    assert sha(WORK / 'sessions' / name) == digest, name

write(EVIDENCE / 'dispatch-02.json', {
    'startedAt': started, 'finishedAt': datetime.now(timezone.utc).isoformat(),
    'arguments': arguments, 'exitCode': result.returncode,
    'logSha256': sha(EVIDENCE / 'dispatch-02.log'),
    'authorizationSha256': sha(EVIDENCE / 'authorization.json'),
    'reconciliationSha256': sha(EVIDENCE / 'failure-reconciliation-02.json'),
    'continuationBaselineSha256': sha(EVIDENCE / 'continuation-baseline.json'),
    'maximumNewSessions': 57, 'previousTaskArtifactsUnchanged': True,
    'automaticRetry': False, 'operatorRetries': 0,
})
print(json.dumps({'dispatchExitCode': result.returncode, 'maximumNewSessions': 57}))
raise SystemExit(result.returncode)
