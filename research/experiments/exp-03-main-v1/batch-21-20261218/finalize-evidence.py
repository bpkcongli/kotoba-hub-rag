from collections import Counter
from datetime import datetime, timezone
from decimal import Decimal, ROUND_CEILING
from pathlib import Path
import hashlib
import json
import re
import shutil

ARCHIVE = Path('research/experiments/exp-03-main-v1/batch-21-20261218')
ACTIVE = Path('artifacts/exp-03/exp-03-main-v1-batch-21')
PREVIOUS = ARCHIVE.parent / 'batch-20-20261218'
SOURCE = Path('tools/exp-03-batch-21')
PRECHECK = ARCHIVE.parent / 'batch-21-precheck-20261218'


def load(path: Path) -> dict:
    return json.loads(path.read_text(encoding='utf-8'))


def hashfile(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def save(name: str, value: object) -> None:
    with (ARCHIVE / name).open('x', encoding='utf-8') as stream:
        json.dump(value, stream, ensure_ascii=False, indent=2)
        stream.write('\n')


report = load(ARCHIVE / 'report.json')
prior = load(PREVIOUS / 'report.json')
manifest = load(ACTIVE / 'manifest.json')
receipt = load(ARCHIVE / 'batch-receipt.json')
attempts = report['state']['attempts']
operations = report['primary']['operations']
parents = report['primary']['parents']
budget = receipt['budget']

assert manifest == load(ARCHIVE / 'manifest.json')
assert not (PRECHECK / 'active' / 'started.json').exists()
assert not list((PRECHECK / 'active' / 'journal').iterdir())
assert load(PRECHECK / 'precheck-note.json')['providerCalls'] == 0
for path, expected in manifest['protectedBindings'].items():
    assert hashfile(Path(path)) == expected, path

assert len(operations) == 2400 and len(parents) == 1800
assert 0 < len(attempts) <= 100
assert len({row['requestId'] for row in attempts}) == len(attempts)
assert [row['position'] for row in attempts] == list(range(2001, 2001 + len(attempts)))
assert all(row['retryIndex'] == 0 for row in attempts)
assert receipt['batch'] == 21
assert receipt['newHttpExecutions'] == len(attempts)
assert receipt['primaryCompleted'] == 2000 + len(attempts)
assert report['state']['next'] == receipt['next']
assert report['state']['budget'] == budget
assert report['state']['pending'] is None
assert not report['unreconciled']
assert not report['accounting']['unaccountedAttemptIds']
assert report['providerCallsByReporter'] == 0
assert len(report['executions']) == len(attempts)
assert all(row['inspection']['traceIntegrity'] == 'VALID' for row in report['executions'])

assert operations[:2000] == prior['primary']['operations'][:2000]
assert operations[2000 + len(attempts):] == prior['primary']['operations'][2000 + len(attempts):]
assert report['retries'] == prior['retries'] and len(report['retries']) == 2
assert operations[228]['status'] == 'TIMEOUT'
assert operations[228]['result']['charges']['openai'] is None
assert operations[1886]['status'] == 'FAILED'
assert operations[1886]['result']['charges']['openai'] is None

for attempt in attempts:
    op = operations[attempt['position'] - 1]
    assert op['requestId'] == attempt['requestId']
    assert op['status'] == attempt['result']['outcome']
    assert op['result'] == attempt['result']

combined_input = report['combinedAccounting']['input']
prior_input = prior['combinedAccounting']['input']
new_input = report['accounting']['input']
for key in ['calls', 'executions', 'parents', 'resources']:
    assert combined_input[key] == prior_input[key] + new_input[key], key
assert combined_input['priceSnapshots'] == prior_input['priceSnapshots'] == new_input['priceSnapshots']
assert combined_input['resourceInventoryComplete'] == (prior_input['resourceInventoryComplete'] and new_input['resourceInventoryComplete'])
call_ids = [row['accounting']['attemptId'] for row in combined_input['calls']]
assert len(call_ids) == len(set(call_ids)), 'Duplicate provider attempts'

online_openai = [row for row in new_input['calls'] if row['accounting']['provider'] == 'openai' and row['accounting']['phase'] == 'ONLINE']
known_calls = [row['accounting']['cost']['totalUsd'] for row in online_openai if row['accounting']['cost']['totalUsd'] is not None]
subtotal = sum((Decimal(value) for value in known_calls), Decimal(0))
assert Decimal(report['segmentOpenai']['cost']['knownSubtotalUsd']) == subtotal
assert report['segmentOpenai']['callCount'] == len(online_openai)
assert report['segmentOpenai']['providerRetryCount'] == 0
assert report['segmentOpenai']['schemaRetryCount'] == 0
assert report['segmentOpenai']['cost']['unknownComponents'] == len(online_openai) - len(known_calls)
assert Decimal(report['combinedOpenai']['cost']['knownSubtotalUsd']) == Decimal(prior['combinedOpenai']['cost']['knownSubtotalUsd']) + subtotal
assert report['combinedOpenai']['cost']['totalUsd'] is None
assert report['combinedOpenai']['cost']['unknownComponents'] == 3 + report['segmentOpenai']['cost']['unknownComponents']

known_micro = 0
new_held_micro = 0
for attempt in attempts:
    ex = next(row for row in report['executions'] if row['originalPosition'] == attempt['position'])
    calls = [row['data'] for row in ex['events'] if row['data']['kind'] == 'model_attempt' and row['data']['provider'] == 'openai']
    unknown = any(row['accounting']['cost']['totalUsd'] is None for row in calls)
    actual = attempt['result']['charges']['openai']
    if unknown:
        assert actual is None
        new_held_micro += attempt['reservationMicroUsd']
    else:
        expected = int((sum((Decimal(row['accounting']['cost']['totalUsd']) for row in calls), Decimal(0)) * 1000000).to_integral_value(rounding=ROUND_CEILING))
        assert actual == expected
        known_micro += actual

assert budget['knownBatchMicroUsd'] == known_micro
assert budget['knownCohortMicroUsd'] == 11696597 + known_micro
assert budget['heldBatchMicroUsd'] == new_held_micro
assert budget['heldCohortMicroUsd'] == 291746 + new_held_micro
assert budget['knownBatchMicroUsd'] + budget['heldBatchMicroUsd'] <= 5000000
assert budget['knownCohortMicroUsd'] + budget['heldCohortMicroUsd'] <= 20000000
if receipt['batchComplete']:
    assert len(attempts) == 100 and receipt['next'] == {'kind': 'COMPLETE'}
    assert new_held_micro == 0
else:
    assert receipt['next']['kind'] == 'HOLD'

for name, count in [('state-tests', 5), ('live-tests', 4), ('accounting-tests', 1), ('journal-tests', 6), ('transport-tests', 1)]:
    output = (ARCHIVE / (name + '.stdout.log')).read_text(encoding='utf-8')
    assert re.search(rf'(?:tests|# tests) {count}\b', output), name
    assert re.search(r'(?:fail|# fail) 0\b', output), name
    assert (ARCHIVE / (name + '.stderr.log')).stat().st_size == 0
for name in ['typecheck', 'lint']:
    assert (ARCHIVE / (name + '.stdout.log')).stat().st_size == 0
    assert (ARCHIVE / (name + '.stderr.log')).stat().st_size == 0
assert all(row['exitCode'] == 0 for row in load(ARCHIVE / 'offline-command-results.json'))
assert 'All matched files use Prettier code style!' in (ARCHIVE / 'format.stdout.log').read_text(encoding='utf-8')
for name in ['preflight-before', 'preflight-after', 'execute', 'report']:
    assert load(ARCHIVE / (name + '-command.json'))['exitCode'] == 0
    assert (ARCHIVE / (name + '.stderr.log')).stat().st_size == 0

before = load(ARCHIVE / 'preflight-before.json')
after = load(ARCHIVE / 'preflight-after.json')
assert before['next'] == {'kind': 'DISPATCH', 'position': 2001}
assert before['budget'] == manifest['startingBudget']
assert after['next'] == receipt['next'] and after['budget'] == budget
assert before['index'] == after['index']
assert after['index']['pointCount'] == 394 and after['index']['retrievalProfile'] == 'DENSE'
for check in [before, after]:
    assert check['providerCalls'] == 0 and check['readinessHttpStatus'] == 200
    assert check['frozenPackage']['authoritativeContentBindingsVerified'] == 583

snapshot = load(ARCHIVE / 'server-config.json')
previous_snapshot = load(PREVIOUS / 'server-config.json')
snapshot['app']['observationDirectory'] = previous_snapshot['app']['observationDirectory']
assert snapshot == previous_snapshot, 'Unexpected effective config drift'

failures = []
for attempt in attempts:
    if attempt['result']['outcome'] == 'DOMAIN_VALID_SUCCESS':
        continue

    op = operations[attempt['position'] - 1]
    failures.append({key: op[key] for key in ['caseId', 'mode', 'operation', 'repetition']} | {
        'position': attempt['position'], 'outcome': attempt['result']['outcome'],
        'body': attempt['result']['body'], 'openaiMicroUsd': attempt['result']['charges']['openai'],
    })

shutil.copytree(ACTIVE / 'ledger', ARCHIVE / 'ledger')
shutil.copytree(ACTIVE / 'journal', ARCHIVE / 'journal')
shutil.copyfile(ACTIVE / 'started.json', ARCHIVE / 'started.json')
shutil.copytree(SOURCE, ARCHIVE / 'source')
for filename, target in [('finalize', 'finalize-evidence.py'), ('offline', 'offline-checks.py'), ('command', 'run-command.py')]:
    shutil.copyfile(f'/tmp/exp03-batch21-{filename}.py', ARCHIVE / target)

summary = {
    'schemaVersion': 'exp-03-batch-21-summary-v1', 'batch': 21,
    'batchComplete': receipt['batchComplete'], 'firstPosition': 2001,
    'lastCompletedPosition': receipt['primaryCompleted'],
    'primaryCompleted': receipt['primaryCompleted'],
    'batchOutcomes': dict(Counter(row['result']['outcome'] for row in attempts)),
    'cumulativeOperationOutcomes': dict(Counter(row['status'] for row in operations)),
    'cumulativeParentOutcomes': dict(Counter(row['status'] for row in parents)),
    'batchOpenai': report['segmentOpenai'], 'cumulativeOpenai': report['combinedOpenai'],
    'budget': budget, 'next': receipt['next'], 'secondaryRetries': 2,
    'newRetries': 0, 'unreconciled': report['unreconciled'],
    'hfAttemptCount': sum(row['accounting']['provider'] == 'hf-inference' for row in new_input['calls']),
}
save('failures.json', failures)
save('summary.json', summary)
save('verification.json', {
    'schemaVersion': 'exp-03-batch-21-verification-v1',
    'checkedAt': datetime.now(timezone.utc).isoformat(), 'status': 'PASS',
    'protectedBindingsVerified': len(manifest['protectedBindings']), 'frozenBindingsVerified': 583,
    'primaryScheduledOperations': 2400, 'primaryScheduledParents': 1800,
    'batchPrimaryTerminals': len(attempts), 'validBatchTraces': len(report['executions']),
    'historicalOutcomesUnchanged': True, 'priorRetriesUnchanged': True,
    'unknownCostNotReplaced': True, 'historicalReservationRetainedMicroUsd': 291746,
    'accountingInventoriesMergedWithoutDuplicateAttempts': True,
    'openaiDecimalSubtotalAndPerOperationGuardIndependentlyRecomputed': True,
    'testsPassed': 17, 'strictTypecheck': 'PASS', 'lint': 'PASS', 'format': 'PASS',
    'reviewScope': 'MAIN_AGENT_DIFF_AND_BEHAVIOR_VERIFICATION',
    'independentAgentReview': 'NOT_PERFORMED_MAIN_AGENT_VERIFICATION',
    'humanValidation': False, 'providerCallsByVerifier': 0, 'nextBatchAuthorized': False,
    'supersededPrecheck': '../batch-21-precheck-20261218/precheck-note.json',
})
print(json.dumps(summary, ensure_ascii=False, indent=2))
