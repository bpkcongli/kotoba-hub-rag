from pathlib import Path
import json
import shutil

DIRECTORY = Path('research/experiments/exp-03-main-v1/batch-23-20261218')
report = json.loads((DIRECTORY / 'report.json').read_text(encoding='utf-8'))
timeouts = []
parent_ids: set[str] = set()

for attempt in report['state']['attempts']:
    if attempt['result']['outcome'] != 'TIMEOUT':
        continue

    operation = report['primary']['operations'][attempt['position'] - 1]
    execution = next(row for row in report['executions'] if row['originalPosition'] == attempt['position'])
    calls = [row['data'] for row in execution['events'] if row['data']['kind'] == 'model_attempt']
    openai_calls = [row for row in calls if row['provider'] == 'openai']
    hf_calls = [row for row in calls if row['provider'] == 'hf-inference']

    assert len(calls) == len(hf_calls) == 1 and not openai_calls
    hf = hf_calls[0]
    assert hf['model'] == 'BAAI/bge-m3' and hf['purpose'] == 'query'
    assert hf['errorCode'] == 'DEADLINE_EXCEEDED'
    assert hf['remoteOutcome'] == 'unknown'
    assert hf['transportFailure'] == {'phase': 'FETCH', 'code': 'LOCAL_TIMEOUT'}
    assert hf['accounting']['usage'] is None
    assert hf['accounting']['cost']['totalUsd'] is None
    assert attempt['result']['charges']['openai'] == 0
    assert attempt['result']['charges']['hf'] is None
    assert attempt['result']['body']['httpStatus'] == 504
    assert execution['inspection']['traceIntegrity'] == 'VALID'
    assert attempt['retryIndex'] == 0

    parent_ids.add(operation['parentId'])
    timeouts.append({
        'position': attempt['position'], 'requestId': attempt['requestId'],
        **{key: operation[key] for key in ['caseId', 'mode', 'operation', 'repetition', 'parentId']},
        'terminalOutcome': 'TIMEOUT', 'serviceHttpStatus': 504,
        'openaiAttemptCount': 0, 'openaiMicroUsd': 0,
        'openaiZeroReason': 'NO_OPENAI_CALL_OCCURRED',
        'hfAttempt': hf, 'hfCostUsd': None, 'retryIndex': 0, 'traceIntegrity': 'VALID',
    })

assert [row['position'] for row in timeouts] == [2247, 2248, 2250]
assert len(parent_ids) == 2
diagnosis = {
    'schemaVersion': 'exp-03-batch-23-timeout-diagnosis-v1', 'status': 'VERIFIED',
    'providerCallsByVerifier': 0, 'serviceTerminalOutcomesKnown': True,
    'remoteHfOutcomesRemainUnknown': True, 'unknownHfCostsNotReplaced': True,
    'timeoutOperationCount': len(timeouts), 'affectedParentCount': len(parent_ids),
    'timeouts': timeouts,
}

with (DIRECTORY / 'timeout-diagnosis.json').open('x', encoding='utf-8') as stream:
    json.dump(diagnosis, stream, ensure_ascii=False, indent=2)
    stream.write('\n')
shutil.copyfile('/tmp/exp03-batch23-diagnose.py', DIRECTORY / 'diagnose-timeouts.py')
print(json.dumps({'status': 'PASS', 'timeoutOperations': len(timeouts), 'affectedParents': len(parent_ids), 'providerCalls': 0}))
