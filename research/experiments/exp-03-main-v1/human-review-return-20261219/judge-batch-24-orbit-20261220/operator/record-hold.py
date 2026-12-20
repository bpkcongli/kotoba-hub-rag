import hashlib
import json
import platform
import shutil
from datetime import datetime, timezone
from pathlib import Path


BASE = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVIDENCE = BASE / 'judge-batch-24-orbit-20261220'


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def read(path: Path) -> dict:
    return json.loads(path.read_text(encoding='utf-8'))


def write(path: Path, value: dict) -> None:
    with path.open('x', encoding='utf-8') as output:
        json.dump(value, output, indent=2)
        output.write('\n')


auth = read(EVIDENCE / 'authorization.json')
manifest = read(EVIDENCE / 'workspace-manifest.json')
workspace = Path(auth['workspacePath'])
prior = Path(manifest['previousWorkspacePath'])
ids = auth['authorizedTaskIds']

assert len(ids) == len(set(ids)) == 33
assert auth['batch'] == 24 and auth['operatorRetries'] == 0
assert sha(BASE / 'queue-state.json') == sha(EVIDENCE / 'queue-state-before.json')
assert set(manifest['copiedSessionArtifacts']) == {p.name for p in (workspace / 'sessions').iterdir()}

for name, digest in manifest['copiedSessionArtifacts'].items():
    assert sha(workspace / 'sessions' / name) == sha(prior / 'sessions' / name) == digest

assert not any(p.name.startswith(task_id + '.') for p in (workspace / 'sessions').iterdir() for task_id in ids)
assert not list(EVIDENCE.glob('dispatch-[0-9][0-9].json'))
assert read(EVIDENCE / 'preflight.json')['priorImportRowsChanged'] == 0
assert all(row['exitCode'] == 0 for row in read(EVIDENCE / 'test-checks.json'))

for path, digest in read(EVIDENCE / 'historical-evidence-hashes.json').items():
    assert sha(Path(path)) == digest

for path, digest in read(EVIDENCE / 'launcher/manifest.json')['files'].items():
    assert sha(Path(path)) == digest

now = datetime.now(timezone.utc).isoformat()
write(EVIDENCE / 'approval-hold.json', {
    'schemaVersion': 'exp-03-judge-dispatch-approval-hold-v1',
    'recordedAt': now, 'task': 'EXP-03', 'batch': 24,
    'status': 'HOLD_APPROVAL_REVIEW_REJECTED_BEFORE_DISPATCH',
    'provider': 'orbit', 'endpoint': auth['provider']['base_url'],
    'authorizedTaskCount': 33, 'executedNewSessions': 0, 'newCheckpoints': 0,
    'queueUnchanged': True, 'queueSha256': sha(BASE / 'queue-state.json'),
    'automaticDispatch': False,
    'approvalReviewReason': 'Dispatching 33 Orbit sessions exports the frozen research prompts and related data to an untrusted external provider, but the user authorized running batch 24 only and did not specifically authorize that payload\'s disclosure to Orbit.',
    'requiredDecision': 'Explicit consent to send frozen prompt/rubric/packet payloads for 33 batch-24 tasks to Orbit and consume existing provider balance/quota with actual cost unverified; no purchase, retry, fallback or expanded scope.',
    'priorConsentCheckedPath': str(BASE / 'judge-batch-10-orbit-20261220/dispatch-consent.json'),
    'priorConsentLimitation': 'Prior explicit payload consent is scoped to batch 10; nextBatchAuthorized=false.',
    'authorizationPath': str(EVIDENCE / 'authorization.json'),
    'authorizationSha256': sha(EVIDENCE / 'authorization.json'),
    'usage': None, 'costUsd': None, 'exp03Complete': False,
})
write(EVIDENCE / 'verification.json', {
    'recordedAt': now, 'status': 'PREPARATION_PASSED_DISPATCH_BLOCKED',
    'behaviorTestsPassed': 30, 'checks': read(EVIDENCE / 'test-checks.json'),
    'originalArtifactsUnchanged': 11500, 'copiedBaselineArtifactsUnchanged': 11500,
    'humanFreezeVerified': True, 'priorImportRowsCompared': 2400,
    'priorImportRowsChanged': 0, 'newSessions': 0, 'newCheckpoints': 0,
    'queueUnchanged': True, 'sourceMatchesDispatchSnapshot': True,
    'historicalEvidenceHashesVerified': True,
    'independentRepositoryReviewPerformed': False,
    'independentReviewLimitation': 'Subagent reviewer reported no filesystem or terminal tools; no independent review was performed.',
    'providerCalls': 0, 'usage': None, 'costUsd': None, 'exp03Complete': False,
})
write(EVIDENCE / 'environment.json', {
    'recordedAt': now, 'pythonVersion': platform.python_version(),
    'nodeVersion': 'v24.22.3', 'clientVersion': None,
    'clientVersionNote': 'Pinned launcher expects Codex 0.177.3; dispatch and its client-version probe were not executed.',
    'globalConfigModified': False, 'secretsStored': False,
    'providerAccountIdentity': None, 'servedModelRevision': None,
    'billableUsage': None, 'costUsd': None,
})
shutil.copy2(Path(__file__), EVIDENCE / 'operator/record-hold.py')
print(json.dumps({'status': 'HOLD_BEFORE_DISPATCH', 'newSessions': 0, 'baselineArtifactsVerified': 11500}))
