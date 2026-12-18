from collections import Counter
from datetime import datetime, timezone
from decimal import Decimal, ROUND_CEILING
from pathlib import Path
import hashlib
import json
import re
import shutil

ARCHIVE = Path('research/experiments/exp-03-main-v1/primary-retry-v1-20261218')
ACTIVE = Path('artifacts/exp-03/exp-03-main-v1-primary-retry-v1')
PREVIOUS = ARCHIVE.parent / 'batch-24-20261218'
SOURCE = Path('tools/exp-03-primary-retry-v1')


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
for path, expected in manifest['protectedBindings'].items():
    assert hashfile(Path(path)) == expected, path

positions = [201, 229, 247, 1887, 2171, 2177, 2247, 2248, 2250]
assert len(operations) == 2400 and len(parents) == 1800
assert 0 < len(attempts) <= 9
assert [row['position'] for row in attempts] == positions[:len(attempts)]
assert len({row['requestId'] for row in attempts}) == len(attempts)
assert all(row['retryIndex'] == 1 for row in attempts)
assert receipt['newHttpExecutions'] == len(attempts)
assert receipt['selectedPrimaryReplacements'] == len(attempts)
assert receipt['scheduledOperations'] == 2400
assert report['state']['next'] == receipt['next']
assert report['state']['budget'] == budget
assert report['state']['pending'] is None
assert not report['unreconciled']
assert not report['accounting']['unaccountedAttemptIds']
assert report['providerCallsByReporter'] == 0
assert len(report['executions']) == len(attempts)
assert all(row['inspection']['traceIntegrity'] == 'VALID' for row in report['executions'])
assert report['originalPrimary'] == prior['primary']
assert report['historicalSecondaryRetries'] == prior['retries']
assert len(report['historicalSecondaryRetries']) == 2
assert len(report['primarySelections']) == len(attempts)

selected = {row['position']: row for row in attempts}
for position, (op, old) in enumerate(zip(operations, prior['primary']['operations']), 1):
    attempt = selected.get(position)
    expected_id = old['requestId']
    if attempt:
        hexid = hashlib.sha256(f"exp-03-primary-retry-v1:{old['requestId']}:1".encode()).hexdigest()
        expected_id = f'{hexid[:8]}-{hexid[8:12]}-5{hexid[13:16]}-a{hexid[17:20]}-{hexid[20:32]}'
        assert attempt['requestId'] == expected_id
        assert expected_id != old['requestId']

    assert op['requestId'] == expected_id
    assert op['scheduledRequestId'] == old['requestId']
    for key in ['parentId', 'caseId', 'mode', 'operation', 'repetition']:
        assert op[key] == old[key]
    expected_result = attempt['result'] if attempt else old['result']
    assert op['result'] == expected_result
    outcome = expected_result['outcome'] if attempt else old['status']
    code = (expected_result.get('body') or {}).get('response', {}).get('error', {}).get('code')
    expected_status = 'TECHNICAL_ERROR' if outcome == 'FAILED' and code != 'POST_VALIDATION_FAILED' else outcome
    assert op['status'] == expected_status and op['serviceOutcome'] == outcome
    assert op['errorCode'] == code
    assert op['selectedAttempt'] == ('PRIMARY_RETRY_V1' if attempt else 'ORIGINAL')
    if op['status'] == 'FAILED':
        assert op['errorCode'] == 'POST_VALIDATION_FAILED'

for row in report['primarySelections']:
    old = prior['primary']['operations'][row['position'] - 1]
    assert row['originalResult'] == old['result']
    assert row['scheduledRequestId'] == old['requestId']
    assert row['originalParentId'] == old['parentId']
    assert row['absoluteOperationalAttemptOrdinal'] == 1 + sum(r['position'] == row['position'] for r in prior['retries'])

for parent, old in zip(parents, prior['primary']['parents']):
    children = [op for op in operations if op['parentId'] == parent['parentId']]
    statuses = [op['status'] for op in children]
    expected = 'DOMAIN_VALID_SUCCESS' if all(s == 'DOMAIN_VALID_SUCCESS' for s in statuses) else next(s for s in ['UNKNOWN', 'TIMEOUT', 'FAILED', 'TECHNICAL_ERROR', 'NOT_EXECUTED', 'EXPECTED_REJECTION'] if s in statuses)
    assert parent['status'] == expected
    assert parent['scheduledRequestIds'] == old['requestIds']
    assert parent['requestIds'] == [op['requestId'] for op in children]

original_failed = [op for op in prior['primary']['operations'] if op['status'] == 'FAILED' and (op['result'].get('body') or {}).get('response', {}).get('error', {}).get('code') == 'POST_VALIDATION_FAILED']
assert len(original_failed) == 67
assert all(op['requestId'] in {row['requestId'] for row in operations if row['status'] == 'FAILED'} for op in original_failed)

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
assert budget['knownCohortMicroUsd'] == 14110040 + known_micro
assert budget['heldBatchMicroUsd'] == new_held_micro
assert budget['heldCohortMicroUsd'] == 291746 + new_held_micro
historical_batch = {3: (775377, 163234), 19: (500222, 128512), 22: (853101, 0), 23: (663108, 0)}
for batch, (historical_known, historical_held) in historical_batch.items():
    additions = [row for row in attempts if (row['position'] - 1) // 100 + 1 == batch]
    known = historical_known + sum(row['result']['charges']['openai'] or 0 for row in additions)
    held = historical_held + sum(row['reservationMicroUsd'] for row in additions if row['result']['charges']['openai'] is None)
    assert known + held <= 5000000

assert budget['knownBatchMicroUsd'] + budget['heldBatchMicroUsd'] <= 5000000
assert budget['knownCohortMicroUsd'] + budget['heldCohortMicroUsd'] <= 20000000
if receipt['batchComplete']:
    assert len(attempts) == 9 and receipt['next'] == {'kind': 'COMPLETE'}
    assert new_held_micro == 0
    assert all(row['status'] != 'NOT_EXECUTED' for row in operations)
    assert all(row['status'] != 'NOT_EXECUTED' for row in parents)
else:
    assert receipt['next']['kind'] == 'HOLD'

for name, count in [('state-tests', 12), ('projection-tests', 8), ('request-tests', 1), ('live-tests', 4), ('accounting-tests', 1), ('journal-tests', 6), ('transport-tests', 1)]:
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
assert before['next'] == {'kind': 'DISPATCH', 'position': 201, 'retryIndex': 1}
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
    shutil.copyfile(f'/tmp/exp03-primary-retry-v1-{filename}.py', ARCHIVE / target)

history = []
for selection in report['primarySelections']:
    pos = selection['position']
    old = prior['primary']['operations'][pos - 1]
    new = operations[pos - 1]
    history.append({
        'position': pos, 'originalBatch': (pos - 1) // 100 + 1,
        'positionWithinBatch': (pos - 1) % 100 + 1,
        **{key: new[key] for key in ['caseId', 'mode', 'operation', 'repetition', 'scheduledRequestId', 'requestId', 'status', 'serviceOutcome', 'errorCode']},
        'originalStatus': old['status'], 'originalResult': old['result'],
        'selectedResult': new['result'],
        'absoluteOperationalAttemptOrdinal': selection['absoluteOperationalAttemptOrdinal'],
        'selectionPolicy': 'NEW_TERMINAL_UNCONDITIONAL',
    })

summary = {
    'schemaVersion': 'exp-03-primary-retry-v1-summary-v1',
    'primaryAnalysisVersion': report['primaryAnalysisVersion'],
    'postMainPrimarySelectionAmendment': True,
    'batchComplete': receipt['batchComplete'],
    'authorizedPositions': positions,
    'newRetries': len(attempts), 'historicalSecondaryRetries': 2,
    'primaryCompleted': 2400, 'parentCompleted': 1800,
    'retryOutcomes': dict(Counter(row['result']['outcome'] for row in attempts)),
    'originalOperationOutcomes': dict(Counter(row['status'] for row in prior['primary']['operations'])),
    'originalParentOutcomes': dict(Counter(row['status'] for row in prior['primary']['parents'])),
    'amendedOperationOutcomes': dict(Counter(row['status'] for row in operations)),
    'amendedParentOutcomes': dict(Counter(row['status'] for row in parents)),
    'amendedFailedErrorCodes': dict(Counter(row['errorCode'] for row in operations if row['status'] == 'FAILED')),
    'segmentOpenai': report['segmentOpenai'], 'cumulativeOpenai': report['combinedOpenai'],
    'budget': budget, 'next': receipt['next'],
    'unreconciled': report['unreconciled'],
    'hfAttemptCount': sum(row['accounting']['provider'] == 'hf-inference' for row in new_input['calls']),
}
save('failures.json', failures)
save('selection-history.json', history)
save('summary.json', summary)
save('verification.json', {
    'schemaVersion': 'exp-03-primary-retry-v1-verification-v1',
    'checkedAt': datetime.now(timezone.utc).isoformat(), 'status': 'PASS',
    'protectedBindingsVerified': len(manifest['protectedBindings']), 'frozenBindingsVerified': 583,
    'primaryScheduledOperations': 2400, 'primaryScheduledParents': 1800,
    'newRetries': len(attempts), 'validNewTraces': len(report['executions']),
    'originalPrimaryUnchanged': True, 'historicalSecondaryRetriesUnchanged': True,
    'selectedNewTerminalRegardlessOfOutcome': True,
    'amendedFailedCodesOnlyPostValidationFailed': True,
    'unknownCostNotReplaced': True, 'historicalReservationRetainedMicroUsd': 291746,
    'accountingInventoriesMergedWithoutDuplicateAttempts': True,
    'openaiDecimalSubtotalAndPerOperationGuardIndependentlyRecomputed': True,
    'testsPassed': 33, 'strictTypecheck': 'PASS', 'lint': 'PASS', 'format': 'PASS',
    'reviewEvidence': 'review.json',
    'humanValidation': False, 'providerCallsByVerifier': 0, 'furtherRetriesAuthorized': False,
})
print(json.dumps(summary, ensure_ascii=False, indent=2))
