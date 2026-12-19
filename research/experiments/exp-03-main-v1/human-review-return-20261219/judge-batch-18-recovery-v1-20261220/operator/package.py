import hashlib
import json
import shutil
from datetime import datetime, timezone
from pathlib import Path


E = Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220')
S = Path('/tmp/exp03-judge-batch18-recovery-operator')


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def write(path, value):
    with path.open('x') as output:
        json.dump(value, output, indent=2)
        output.write('\n')


diagnostic = json.loads((E / 'failure-diagnostic.json').read_text())
receipt = json.loads((E / 'receipt.json').read_text())
assert receipt['newRetriesAuthorized'] == 0
assert sha(Path(diagnostic['resultPath'])) == diagnostic['resultSha256']
proposal = {
    'schemaVersion': 'exp-03-judge-recovery-scope-proposal-v1',
    'recordedAt': datetime.now(timezone.utc).isoformat(),
    'task': 'EXP-03',
    'batch': 18,
    'status': 'PROPOSED_NOT_AUTHORIZED_NOT_DISPATCHED',
    'provider': 'orbit',
    'model': 'gpt-6.1-sol',
    'reasoningEffort': 'medium',
    'failedTaskId': diagnostic['taskId'],
    'failedResultPath': diagnostic['resultPath'],
    'failedResultSha256': diagnostic['resultSha256'],
    'proposedManualRetries': 1,
    'maximumAttemptsPerRetriedTask': 2,
    'unattemptedTaskIds': [],
    'proposedFirstAttempts': 0,
    'maximumNewSessions': 1,
    'maximumConcurrentSessions': 1,
    'clientRequestRetries': 0,
    'clientStreamRetries': 0,
    'automaticRetries': 0,
    'preserveOriginalArtifacts': True,
    'selectionPolicy': 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
    'nextBatchAuthorized': False,
    'purchasedCreditsAllowed': False,
    'modelFallback': False,
    'requiredDecision': 'Explicit researcher authorization for one retry of the newly failed task, maximum one new session; prior seven-session recovery authorization has been fully executed.',
    'implementationRequiredAfterAuthorization': 'A separately versioned recovery cohort and immutable workspace, with bounded recovery support and behavior verification; ordinary continuation guard remains unchanged.',
    'receiptPath': str(E / 'receipt.json'),
    'receiptSha256': sha(E / 'receipt.json'),
    'failureDiagnosticPath': str(E / 'failure-diagnostic.json'),
    'failureDiagnosticSha256': sha(E / 'failure-diagnostic.json'),
    'usage': None,
    'costUsd': None,
    'providerCalls': 0,
}
write(E / 'recovery-scope-proposal.json', proposal)

archive = E / 'operator'
archive.mkdir()
files = {}
for source in sorted(S.iterdir()):
    if source.is_file():
        destination = archive / source.name
        shutil.copyfile(source, destination)
        assert sha(source) == sha(destination)
        files[str(destination)] = sha(destination)
write(archive / 'manifest.json', {
    'schemaVersion': 'exp-03-judge-operator-archive-v1',
    'recordedAt': datetime.now(timezone.utc).isoformat(),
    'sourceDirectory': str(S),
    'files': files,
    'excludedDirectories': ['__pycache__'],
})
print(json.dumps({'archivedFiles': len(files), 'proposalStatus': proposal['status'], 'additionalProviderCalls': 0}))
