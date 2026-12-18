from pathlib import Path

from collections import Counter

from datetime import datetime, timezone, timedelta

from decimal import Decimal

import hashlib, json, shutil, re

root = Path.cwd()

d = Path('research/experiments/exp-03-main-v1/batch-18-20261218')

a = Path('artifacts/exp-03/exp-03-main-v1-batch-18')

load = lambda p: json.loads(Path(p).read_bytes())

hashfile = lambda p: hashlib.sha256(Path(p).read_bytes()).hexdigest()

def save(name, data):
    with (d / name).open('x') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write('\n')

report = load(d / 'report.json')

manifest = load(a / 'manifest.json')

receipt = load(d / 'batch-receipt.json')

assert manifest == load(d / 'manifest.json')

for p, h in manifest['protectedBindings'].items():
    assert hashfile(p) == h, p

assert len(report['primary']['operations']) == 2400

assert len(report['primary']['parents']) == 1800

attempts = report['state']['attempts']

assert len({r['requestId'] for r in attempts}) == len(attempts)

assert [r['position'] for r in attempts] == list(range(1701, 1701 + len(attempts)))

assert all((r['retryIndex'] == 0 for r in attempts))

assert len(attempts) <= 100

assert receipt['newHttpExecutions'] == len(attempts)

assert receipt['primaryCompleted'] == 1700 + len(attempts)

assert len(report['executions']) + len(report['unreconciled']) == len(attempts)

assert all((r['inspection']['traceIntegrity'] == 'VALID' for r in report['executions'] if next((t for t in attempts if t['position'] == r['originalPosition']))['result']['outcome'] != 'UNKNOWN'))

prior = load('research/experiments/exp-03-main-v1/batch-17-20261218/report.json')

assert report['primary']['operations'][:1700] == prior['primary']['operations'][:1700]

assert report['retries'] == prior['retries']

assert report['primary']['operations'][228]['status'] == 'TIMEOUT'

assert report['primary']['operations'][228]['result']['charges']['openai'] is None

assert report['combinedOpenai']['cost']['totalUsd'] is None

assert Decimal(report['combinedOpenai']['cost']['knownSubtotalUsd']) == Decimal(prior['combinedOpenai']['cost']['knownSubtotalUsd']) + Decimal(report['segmentOpenai']['cost']['knownSubtotalUsd'])

assert report['state']['budget']['heldCohortMicroUsd'] >= 163234

assert report['state']['budget']['knownBatchMicroUsd'] == sum((r['result']['charges']['openai'] or 0 for r in attempts))

assert report['state']['budget']['knownCohortMicroUsd'] == 9989867 + report['state']['budget']['knownBatchMicroUsd']

assert report['state']['budget']['knownBatchMicroUsd'] + report['state']['budget']['heldBatchMicroUsd'] <= 5000000

assert report['state']['budget']['knownCohortMicroUsd'] + report['state']['budget']['heldCohortMicroUsd'] <= 20000000

for name, count in [('state-tests', 5), ('live-tests', 4), ('journal-tests', 6), ('transport-tests', 1)]:
    text = (d / (name + '.stdout.log')).read_text()
    assert re.search(f'(?:tests|# tests) {count}\\b', text), name
    assert re.search('(?:fail|# fail) 0\\b', text), name
    assert (d / (name + '.stderr.log')).stat().st_size == 0, name

for name in ['typecheck', 'lint']:
    assert (d / (name + '.stdout.log')).stat().st_size == 0, name
    assert (d / (name + '.stderr.log')).stat().st_size == 0, name

before = load(d / 'preflight-before.json')

after = load(d / 'preflight-after.json')

assert before['next'] == {'kind': 'DISPATCH', 'position': 1701}

assert after['next'] == receipt['next']

assert before['index'] == after['index']

assert after['budget'] == receipt['budget']

for check in [before, after]:
    assert check['providerCalls'] == 0
    assert check['readinessHttpStatus'] == 200
    assert check['frozenPackage']['authoritativeContentBindingsVerified'] == 583

assert 'All matched files use Prettier code style!' in (d / 'format.stdout.log').read_text()

for name in ['preflight-before', 'preflight-after', 'execute', 'report', 'format']:
    assert (d / (name + '.stderr.log')).stat().st_size == 0, name

assert all((r['exitCode'] == 0 for r in load(d / 'offline-command-results.json')))

shutil.copytree(a / 'ledger', d / 'ledger')

shutil.copytree(a / 'journal', d / 'journal')

shutil.copyfile(a / 'started.json', d / 'started.json')

shutil.copytree('tools/exp-03-batch-18', d / 'source')

shutil.copyfile('/tmp/exp03-batch18-finalize.py', d / 'finalize-evidence.py')

failures = []

for row in attempts:
    if row['result']['outcome'] == 'DOMAIN_VALID_SUCCESS':
        continue
    op = report['primary']['operations'][row['position'] - 1]
    body = row['result'].get('body') or {}
    failures.append({'position': row['position'], 'caseId': op['caseId'], 'mode': op['mode'], 'operation': op['operation'], 'repetition': op['repetition'], 'outcome': row['result']['outcome'], 'body': body, 'openaiMicroUsd': row['result']['charges']['openai']})

save('failures.json', failures)

summary = {'schemaVersion': 'exp-03-batch-18-summary-v1', 'batch': 18, 'batchComplete': receipt['batchComplete'], 'firstPosition': 1701, 'lastCompletedPosition': 1700 + len(attempts), 'primaryCompleted': receipt['primaryCompleted'], 'batchOutcomes': dict(Counter((r['result']['outcome'] for r in attempts))), 'cumulativeOperationOutcomes': dict(Counter((r['status'] for r in report['primary']['operations']))), 'cumulativeParentOutcomes': dict(Counter((r['status'] for r in report['primary']['parents']))), 'batchOpenai': report['segmentOpenai'], 'cumulativeOpenai': report['combinedOpenai'], 'budget': receipt['budget'], 'next': receipt['next'], 'secondaryRetries': len(report['retries']), 'newRetries': 0, 'unreconciled': report['unreconciled']}

save('summary.json', summary)

save('verification.json', {'schemaVersion': 'exp-03-batch-18-verification-v1', 'checkedAt': datetime.now(timezone.utc).isoformat(), 'status': 'PASS', 'protectedBindingsVerified': len(manifest['protectedBindings']), 'frozenBindingsVerified': 583, 'primaryScheduledOperations': 2400, 'primaryScheduledParents': 1800, 'batchPrimaryTerminals': len(attempts), 'validBatchTraces': sum((r['inspection']['traceIntegrity'] == 'VALID' for r in report['executions'])), 'historicalOutcomesUnchanged': True, 'priorRetriesUnchanged': True, 'unknownCostNotReplaced': True, 'historicalReservationRetainedMicroUsd': 163234, 'testsPassed': 16, 'strictTypecheck': 'PASS', 'lint': 'PASS', 'format': 'PASS', 'reviewScope': 'MAIN_AGENT_DIFF_AND_BEHAVIOR_VERIFICATION', 'providerCallsByVerifier': 0, 'nextBatchAuthorized': False})

print(json.dumps(summary, ensure_ascii=False, indent=2))
