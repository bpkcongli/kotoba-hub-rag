import collections
import hashlib
import json
import os
import shutil
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path


ROOT = Path('/home/user/Testing/kotoba-hub-rag')
os.chdir(ROOT)
BASE = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
NODE = '/home/user/.nvm/versions/node/v24.22.3/bin/node'
RETRY_ID = 'abd417440405fab8f31ae191485541bd16587f17245816bcb76b1838b64234a6-evaluate'
RETRY_HASH = 'ecd90fa7594314692329f80fbe33ff4fe7c7d787b7971a5e382f8190f7e6baa3'
REQUEST = 'Tolong jalankan batch 24 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan.'
RECOVERY_REQUEST = 'Pulihkan dahulu: setujui satu retry failure batch 18'
kind, action = sys.argv[1:]
recovery = False
assert kind == 'batch24'
name = 'judge-batch-18-recovery-v2-20261220' if recovery else 'judge-batch-24-orbit-20261220'
prior_name = 'judge-batch-23-orbit-20261220'
E = BASE / name
P = BASE / prior_name
W = Path('artifacts/exp-03') / ('exp-03-main-v1-scoring-batch18-recovery-v2-20261220' if recovery else 'exp-03-main-v1-scoring-batch24-orbit-20261220')
BATCH = BASE / ('judge-batches/batch-18.json' if recovery else 'judge-batches/batch-24.json')
env = dict(os.environ)
env['PATH'] = str(Path(NODE).parent) + ':' + env['PATH']


def read(path: Path) -> dict:
    return json.loads(path.read_text(encoding='utf-8'))


def sha(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def write(path: Path, value: object) -> None:
    with path.open('x', encoding='utf-8') as handle:
        json.dump(value, handle, indent=2, ensure_ascii=False)
        handle.write('\n')


def now() -> str:
    return datetime.now(timezone.utc).isoformat()


def command(args: list[str], log: Path) -> int:
    with log.open('x', encoding='utf-8') as output:
        result = subprocess.run(args, env=env, stdout=output, stderr=subprocess.STDOUT, check=False)

    return result.returncode


if action == 'prepare':
    q = read(BASE / 'queue-state.json')
    prior = read(P / 'receipt.json')
    old = Path(prior['workspacePath'])
    assert q['activeScoringWorkspacePath'] == str(old)
    assert sha(P / 'receipt.json') == q['latestBatchReceiptSha256']
    assert prior['unknownSessions'] == prior['inFlightSessions'] == 0
    assert sha(Path(prior['auditPath'])) == prior['auditSha256']
    audit = read(Path(prior['auditPath']))
    originals = {Path(p).name: digest for p, digest in audit['bindings']['sessionFiles'].items()}
    assert len(originals) == 11500
    assert set(originals) == {p.name for p in (old / 'sessions').iterdir()}
    for filename, digest in originals.items():
        assert sha(old / 'sessions' / filename) == digest

    batch = read(BATCH)
    assert sha(BATCH) == read(BASE / 'judge-batches/manifest.json')['files'][BATCH.name]
    ids = [RETRY_ID] if recovery else [task['taskId'] for task in batch['tasks']]
    assert len(ids) == len(set(ids)) == (1 if recovery else 33)
    assert q['automaticDispatch'] is False
    if recovery:
        assert q['nextBatch'] == 18 and prior['status'] == 'HOLD'
        assert sha(old / 'sessions' / (RETRY_ID + '.result.json')) == RETRY_HASH
        original_result = read(old / 'sessions' / (RETRY_ID + '.result.json'))
        assert original_result['retry'] is False and original_result['attemptNumber'] == 1
    else:
        assert q['nextBatch'] == 24 and prior['status'] == 'COMPLETED'
        assert all(not any(filename.startswith(task_id + '.') for filename in originals) for task_id in ids)

    assert env.get('ORBIT_API_KEY') and not env.get('OPENAI_API_KEY') and not env.get('CODEX_API_KEY')
    E.mkdir(mode=0o700)
    W.mkdir(mode=0o700)
    (W / 'sessions').mkdir(mode=0o700)
    (W / 'private').mkdir(mode=0o700)
    (W / 'runtime-tmp').mkdir(mode=0o700)
    os.symlink(str((old / 'export').resolve()), W / 'export')
    shutil.copy2(old / 'private/identity-key.json', W / 'private/identity-key.json')
    baseline = {n: h for n, h in originals.items() if not (recovery and n.startswith(RETRY_ID + '.'))}
    for filename in baseline:
        shutil.copy2(old / 'sessions' / filename, W / 'sessions' / filename)

    auth = read(P / 'authorization.json')
    auth.update(recordedAt=now(), batch=24, maximumNewSessions=len(ids),
                authorizedTaskIds=ids, operatorRetries=1 if recovery else 0,
                sourceConfigSha256=sha(Path(auth['sourceConfigPath'])),
                priorReceiptPath=str(P / 'receipt.json'), priorReceiptSha256=sha(P / 'receipt.json'),
                previousAmendmentPath=str(P / 'authorization.json'), previousAmendmentSha256=sha(P / 'authorization.json'),
                historicalSessions=2300, historicalSessionAttempts=prior['cumulativeActualSessionAttempts'],
                historicalArtifactsSha256=sha(Path(prior['auditPath'])),
                batchFilePath=str(BATCH), batchFileSha256=sha(BATCH), workspacePath=str(W),
                authorization={'request': RECOVERY_REQUEST if recovery else REQUEST,
                               'scope': 'Tepat satu retry failure batch 18 berikat hash, attempt kedua; tanpa task baru atau attempt ketiga.' if recovery else 'Tepat 33 task frozen batch 24 setelah batch 23; tanpa retry atau perluasan scope.',
                               'originalBatch24Request': REQUEST})
    if recovery:
        auth['manualRetry'] = {'schemaVersion': 'exp-03-manual-retry-authorization-v1',
                               'recoveryCohortId': 'exp-03-judge-orbit-batch18-recovery-v2',
                               'maximumAttemptsPerRetriedTask': 2, 'preserveOriginalArtifacts': True,
                               'automaticRetries': 0, 'selectionPolicy': 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
                               'originalResults': {RETRY_ID: RETRY_HASH}}

    write(E / 'authorization.json', auth)
    if recovery:
        metadata = {'schemaVersion': 'exp-03-judge-recovery-workspace-v6', 'recordedAt': now(),
                    'recoveryCohortId': auth['manualRetry']['recoveryCohortId'],
                    'exportManifestSha256': sha(W / 'export/manifest.json'),
                    'authorizationPath': str(E / 'authorization.json'), 'authorizationSha256': sha(E / 'authorization.json'),
                    'originalSessionDirectory': str((old / 'sessions').resolve()),
                    'originalFiles': originals, 'baselineFiles': baseline,
                    'previousScoringDirectory': str(old.resolve()), 'previousRecoverySha256': sha(old / 'recovery.json'),
                    'manualRetries': 1, 'newSessionBudget': 1, 'previouslyUnexecutedTasks': 0}
        write(W / 'recovery.json', metadata)
    else:
        shutil.copy2(old / 'recovery.json', W / 'recovery.json')

    write(E / 'workspace-manifest.json', {'recordedAt': now(), 'workspacePath': str(W),
          'previousWorkspacePath': str(old), 'copiedSessionArtifacts': baseline, 'originalFiles': originals,
          'recoveryMetadataSha256': sha(W / 'recovery.json'), 'identityMappingSha256': sha(W / 'private/identity-key.json'),
          'priorReceiptPath': str(P / 'receipt.json'), 'priorReceiptSha256': sha(P / 'receipt.json')})
    reconciliation_path = P / 'failure-reconciliation.json'
    shutil.copy2(reconciliation_path, E / 'failure-reconciliation.json')
    shutil.copy2(BASE / 'queue-state.json', E / 'queue-state-before.json')
    write(E / 'historical-evidence-hashes.json', {str(p): sha(p) for p in P.rglob('*') if p.is_file()})
    (E / 'launcher').mkdir()
    source_hashes = {}
    for path in sorted(Path('tools/exp-03-scoring').iterdir()):
        if path.is_file():
            shutil.copy2(path, E / 'launcher' / path.name)
            source_hashes[str(path)] = sha(path)
    write(E / 'launcher/manifest.json', {'recordedAt': now(), 'files': source_hashes, 'providerCalls': 0})
    (E / 'operator').mkdir()
    
    if Path(__file__).resolve() != (E / 'operator/execute.py').resolve():
        shutil.copy2(Path(__file__), E / 'operator/execute.py')
    write(E / 'dispatch-consent.json', {'schemaVersion': 'exp-03-judge-explicit-dispatch-consent-v1',
          'recordedAt': now(), 'task': 'EXP-03', 'batch': auth['batch'],
          'request': auth['authorization']['request'], 'originalBatch24Request': REQUEST,
          'provider': 'orbit', 'endpoint': auth['provider']['base_url'], 'maximumNewSessions': len(ids),
          'operatorRetries': auth['operatorRetries'], 'maximumConcurrentSessions': 3,
          'purchasedCreditsAllowed': False, 'modelFallback': False,
          'authorizationPath': str(E / 'authorization.json'), 'authorizationSha256': sha(E / 'authorization.json'),
          'usage': None, 'costUsd': None})
    print(json.dumps({'prepared': str(E), 'sessions': len(ids), 'copiedArtifacts': len(baseline)}))

elif action == 'checks':
    commands = [[NODE, '--import', 'tsx', f'tools/exp-03-scoring/{test}.test.ts'] for test in ['scoring', 'reconciliation', 'provider', 'recovery']]
    commands.extend([[NODE, 'node_modules/typescript/bin/tsc', '-p', 'tools/exp-03-scoring/tsconfig.json', '--noEmit'],
                     [NODE, 'node_modules/eslint/bin/eslint.js', '--config', 'tools/exp-03-scoring/eslint.config.mjs', *map(str, sorted(Path('tools/exp-03-scoring').glob('*.ts')))],
                     [NODE, 'node_modules/prettier/bin/prettier.cjs', '--check', 'tools/exp-03-scoring']])
    checks = []
    for index, args in enumerate(commands):
        log = E / f'check-{index + 1:02}.log'
        code = command(args, log)
        checks.append({'arguments': args, 'exitCode': code, 'logSha256': sha(log)})

    write(E / 'test-checks.json', checks)
    assert all(record['exitCode'] == 0 for record in checks)
    print(json.dumps({'checksPassed': len(checks)}))

elif action in ('preflight', 'audit'):
    target = E / ('preflight-audit' if action == 'preflight' else 'audit')
    args = [NODE, '--import', 'tsx', 'tools/exp-03-scoring/cli.ts', 'audit',
            'artifacts/exp-03/exp-03-main-v1-human-frozen-20261219', str(W), str(target)]
    code = command(args, E / f'{action}-audit.log')
    assert code == 0
    if action == 'preflight':
        assert read(P / 'audit/judge-import.json') == read(target / 'judge-import.json')
        write(E / 'preflight.json', {'recordedAt': now(), 'status': 'PASSED', 'providerCalls': 0,
              'priorImportRowsCompared': 2400, 'priorImportRowsChanged': 0, 'humanFreezeVerified': True,
              'analysisSha256': sha(target / 'analysis.json'), 'authorizationSha256': sha(E / 'authorization.json')})
    print(json.dumps({'audit': str(target), 'exitCode': code}))

elif action == 'dispatch':
    auth = read(E / 'authorization.json')
    assert all(record['exitCode'] == 0 for record in read(E / 'test-checks.json'))
    assert read(E / 'preflight.json')['status'] == 'PASSED'
    assert sha(Path(auth['sourceConfigPath'])) == auth['sourceConfigSha256']
    assert sha(BATCH) == auth['batchFileSha256']
    assert sha(P / 'receipt.json') == auth['priorReceiptSha256']
    for path, digest in read(E / 'launcher/manifest.json')['files'].items():
        assert sha(Path(path) if Path(path).suffix != '.md' else E / 'launcher' / Path(path).name) == digest

    consent = read(E / 'dispatch-consent-confirmed.json')
    assert consent['authorizationSha256'] == sha(E / 'authorization.json')
    assert consent['maximumNewSessions'] == 33 and consent['operatorRetries'] == 0
    env['TMPDIR'] = str((W / 'runtime-tmp').resolve())
    args = [NODE, '--import', 'tsx', 'tools/exp-03-scoring/sessions.ts', 'run-batch', str(W / 'export'), str(W / 'sessions'),
            str(BATCH), str(E / 'failure-reconciliation.json'), str(E / 'authorization.json')]
    segment = 1 + len(list(E.glob('dispatch-[0-9][0-9].json')))
    log = E / f'dispatch-{segment:02}.log'
    started = now()
    code = command(args, log)
    write(E / f'dispatch-{segment:02}.json', {'startedAt': started, 'finishedAt': now(), 'arguments': args,
          'exitCode': code, 'logSha256': sha(log), 'authorizationSha256': sha(E / 'authorization.json'), 'automaticRetry': False})
    print(json.dumps({'dispatchExitCode': code, 'log': str(log)}))
    sys.exit(code)

elif action == 'finalize':
    auth = read(E / 'authorization.json')
    wm = read(E / 'workspace-manifest.json')
    audit = read(E / 'audit/analysis.json')
    ids = auth['authorizedTaskIds']
    selected = {p.name[:-12]: read(p) for p in (W / 'sessions').glob('*.result.json')}
    results = {task_id: selected[task_id] for task_id in ids if task_id in selected}
    assert results
    assert all(not (W / 'sessions' / (task_id + '.plan.json')).exists() or task_id in results for task_id in ids)
    for path, digest in read(E / 'historical-evidence-hashes.json').items():
        assert sha(Path(path)) == digest
    for filename, digest in wm['copiedSessionArtifacts'].items():
        assert sha(W / 'sessions' / filename) == digest
    for filename, digest in wm['originalFiles'].items():
        assert sha(Path(wm['previousWorkspacePath']) / 'sessions' / filename) == digest
    for path, digest in read(E / 'launcher/manifest.json')['files'].items():
        assert sha(Path(path) if Path(path).suffix != '.md' else E / 'launcher' / Path(path).name) == digest
    for path, digest in audit['bindings']['sessionFiles'].items():
        assert sha(Path(path)) == digest

    preserved = audit['recovery']['preservedPriorFailedAttempts']
    assert len(preserved) == 13
    actual = list(selected.values()) + [read(Path(row['path'])) for row in preserved]
    assert len(actual) == audit['recovery']['actualTerminalAttempts']
    assert len({row['sessionReference'] for row in actual}) == len(actual)
    for row in preserved:
        assert sha(Path(row['path'])) == row['sha256']
    for task_id, row in results.items():
        assert row['taskId'] == task_id and row['retry'] == recovery
        assert row['judgeProvider'] == 'orbit'
        assert row['providerAmendmentSha256'] == sha(E / 'authorization.json')
        if recovery:
            assert row['attemptNumber'] == 2 and row['priorResultSha256'] == RETRY_HASH
        for suffix, key in [('events.jsonl', 'eventsSha256'), ('stderr.log', 'stderrSha256'), ('response.json', 'responseSha256')]:
            if row[key] is not None:
                assert sha(W / 'sessions' / f'{task_id}.{suffix}') == row[key]

    before = read(E / 'preflight-audit/judge-import.json')
    after = read(E / 'audit/judge-import.json')
    changed = [n['taskId'] for o, n in zip(before, after) if o != n]
    assert len(before) == len(after) == 2400
    assert set(changed) == set(results) and len(changed) == len(results)
    valid = sum(row['status'] == 'SCORED_PENDING_STRICT_IMPORT' for row in results.values())
    failed = sum(row['status'] == 'FAILED' for row in results.values())
    unknown = sum(row['status'] == 'UNKNOWN' for row in results.values())
    complete = len(results) == len(ids) and unknown == 0
    concurrent = peak = 0
    for _, delta in sorted([(row['startedAt'], 1) for row in results.values()] + [(row['finishedAt'], -1) for row in results.values()]):
        concurrent += delta
        peak = max(peak, concurrent)
    assert concurrent == 0 and peak <= 3
    batch_ids = {row['taskId'] for row in read(BATCH)['tasks']}
    batch_selected = [row for task_id, row in selected.items() if task_id in batch_ids]
    dispatches = [{'file': p.name, 'sha256': sha(p), 'exitCode': read(p)['exitCode']} for p in sorted(E.glob('dispatch-[0-9][0-9].json'))]
    status = ('COMPLETED_AUTHORIZED_RECOVERY_AND_BATCH18' if recovery else ('COMPLETED_WITH_RETAINED_FAILURE' if failed else 'COMPLETED')) if complete else 'HOLD'
    final_reconciliation = Path(read(E / dispatches[-1]['file'])['arguments'][-2])
    reconciliation = read(final_reconciliation)
    for task_id, row in results.items():
        if row['status'] == 'FAILED':
            assert row['exitCode'] == 0 and not row['timedOut']
            assert row['completedTurns'] == 1 and row['errorEvents'] == row['externalToolEvents'] == 0
            assert reconciliation['terminalFailures'][task_id] == sha(W / 'sessions' / (task_id + '.result.json'))

    consent = E / 'dispatch-consent-confirmed.json'
    assert read(consent)['authorizationSha256'] == sha(E / 'authorization.json')
    receipt = {'schemaVersion': 'exp-03-judge-manual-recovery-receipt-v1' if recovery else 'exp-03-judge-batch-receipt-v1',
               'recordedAt': now(), 'task': 'EXP-03', 'batch': auth['batch'], 'status': status,
               'judgeProvider': 'orbit', 'judgeEndpoint': auth['provider']['base_url'], 'judgeCohortId': auth['cohortId'],
               'model': auth['model'], 'reasoningEffort': auth['reasoningEffort'],
               'requestedNewSessions': len(ids), 'executedNewSessions': len(results),
               'strictValidNewResponses': valid, 'failedNewResponses': failed, 'unknownSessions': unknown, 'inFlightSessions': 0,
               'operatorRetries': auth['operatorRetries'], 'automaticRetries': 0, 'clientRequestRetries': 0, 'clientStreamRetries': 0,
               'providerInternalRetries': None, 'maximumObservedConcurrentSessions': peak,
               'dispatchSegments': dispatches, 'dispatchExitCode': dispatches[-1]['exitCode'],
               'startedAt': min(row['startedAt'] for row in results.values()), 'finishedAt': max(row['finishedAt'] for row in results.values()),
               'externalToolEvents': sum(row['externalToolEvents'] for row in results.values()),
               'completedTaskIds': sorted(results), 'notExecutedTaskIds': [task_id for task_id in ids if task_id not in results],
               'batchTaskOutcomes': len(batch_selected),
               'batchSelectedValidOutcomes': sum(row['status'] == 'SCORED_PENDING_STRICT_IMPORT' for row in batch_selected),
               'batchSelectedFailedOutcomes': sum(row['status'] == 'FAILED' for row in batch_selected),
               'batchActualSessionAttempts': 102 if recovery else len(results),
               'cumulativeTaskOutcomes': len(selected), 'cumulativeActualSessionAttempts': len(actual),
               'cumulativeSelectedValidOutcomes': sum(row['status'] == 'SCORED_PENDING_STRICT_IMPORT' for row in selected.values()),
               'cumulativeSelectedFailedOutcomes': sum(row['status'] == 'FAILED' for row in selected.values()),
               'cumulativeActualFailedAttempts': sum(row['status'] == 'FAILED' for row in actual),
               'actualUniqueSessionIdsVerified': len(actual), 'cumulativeUnattemptedTasks': audit['statuses'].get('NOT_EXECUTED', 0),
               'selectedJudgeCohorts': audit['judgeCohorts'],
               'actualJudgeCohorts': dict(collections.Counter(row.get('judgeCohortId', 'exp-03-judge-chatgpt-login-v1') for row in actual)),
               'sampleTerminalChildren': audit['sampleTerminalChildren'], 'sampleChildren': 480, 'sampleTerminalComplete': audit['sampleTerminalComplete'],
               'icc': None, 'iccHoldReason': audit['judgeCohortReadiness']['reason'],
               'preservedHistoricalFailedAttempts': len(preserved), 'originalSessionArtifactsVerifiedUnchanged': len(wm['originalFiles']),
               'copiedBaselineArtifactsVerifiedUnchanged': len(wm['copiedSessionArtifacts']), 'priorImportRowsChanged': len(changed),
               'onlyAuthorizedTaskRowsChanged': True, 'selectionPolicy': 'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT',
               'authorizationPath': str(E / 'authorization.json'), 'authorizationSha256': sha(E / 'authorization.json'),
               'workspacePath': str(W), 'auditPath': str(E / 'audit/analysis.json'), 'auditSha256': sha(E / 'audit/analysis.json'),
               'usage': None, 'costUsd': None, 'servedModelRevision': None, 'automaticDispatch': False,
               'nextBatch': None if complete else auth['batch'], 'exp03Complete': False}
    receipt.update(dispatchConsentPath=str(consent), dispatchConsentSha256=sha(consent),
                   reconciliationPath=str(final_reconciliation), reconciliationSha256=sha(final_reconciliation),
                   previousAttemptsRedispatched=0)
    write(E / 'receipt.json', receipt)
    q = read(E / 'queue-state-before.json')
    q.update(recordedAt=now(), completedBatches=auth['batch'] if complete else auth['batch'] - 1,
             completedSessions=len(selected), strictValidResponses=receipt['cumulativeSelectedValidOutcomes'],
             failedResponses=receipt['cumulativeSelectedFailedOutcomes'], remainingSessions=receipt['cumulativeUnattemptedTasks'],
             remainingBatches=24 - auth['batch'] if complete else 25 - auth['batch'], nextBatch=receipt['nextBatch'],
             currentBatchRemainingSessions=len(ids) - len(results), holdReason=None if complete else 'FAILED_OR_INCOMPLETE_REQUIRES_RECONCILIATION',
             latestBatchReceiptPath=str(E / 'receipt.json'), latestBatchReceiptSha256=sha(E / 'receipt.json'),
             judgeProviderAmendmentPath=str(E / 'authorization.json'), judgeProviderAmendmentSha256=sha(E / 'authorization.json'),
             judgeCohorts=audit['judgeCohorts'], actualSessionAttempts=len(actual), actualFailedAttempts=receipt['cumulativeActualFailedAttempts'],
             manualRetries=13, activeScoringWorkspacePath=str(W), recoveryCohortId='exp-03-judge-orbit-batch18-recovery-v2',
             recoveryMetadataPath=str(W / 'recovery.json'), recoveryMetadataSha256=sha(W / 'recovery.json'),
             reconciliationPath=str(final_reconciliation), reconciliationSha256=sha(final_reconciliation),
             nextBatchProviderAuthorization='BATCH20_AUTHORIZED_BY_EXISTING_REQUEST' if recovery and complete else ('NO_REMAINING_BATCHES' if complete else 'WAIT_EXPLICIT_USER_CONTINUE_REQUEST'),
             continuationRequiresExplicitDecision=not complete, automaticDispatch=False, newRetriesAuthorized=0,
             failureDiagnosticPath=str(E / 'failure-diagnostic.json'), failureDiagnosticSha256=sha(E / 'failure-diagnostic.json'))
    q['batches'][auth['batch'] - 1].update(status='TERMINAL_ALL_VALID_AFTER_EXPLICIT_MANUAL_RECOVERY' if recovery and complete else status,
             terminalSessions=len(batch_selected), strictValidResponses=receipt['batchSelectedValidOutcomes'],
             failedResponses=receipt['batchSelectedFailedOutcomes'], notExecutedSessions=len(ids) - len(results),
             unknownSessions=unknown, inFlightSessions=0, actualSessionAttempts=receipt['batchActualSessionAttempts'],
             judgeCohorts={'exp-03-judge-orbit-v1': len(batch_selected)},
             preservedHistoricalFailedAttempts=2 if recovery else 0, manualRetries=2 if recovery else 0)
    if recovery:
        q.update(latestRecoveryReceiptPath=str(E / 'receipt.json'), latestRecoveryReceiptSha256=sha(E / 'receipt.json'),
                 latestContinuationReceiptPath=str(E / 'receipt.json'), latestContinuationReceiptSha256=sha(E / 'receipt.json'))

    write(E / 'queue-state-after.json', q)
    assert sha(BASE / 'queue-state.json') == sha(E / 'queue-state-before.json')
    (BASE / 'queue-state.json').write_bytes((E / 'queue-state-after.json').read_bytes())
    write(E / 'final-verification.json', {'recordedAt': now(), 'status': status, 'checks': read(E / 'test-checks.json'),
          'actualUniqueSessionIdsVerified': len(actual), 'preservedHistoricalFailedAttempts': len(preserved),
          'sourceMatchesDispatchSnapshot': True, 'originalArtifactsUnchanged': len(wm['originalFiles']),
          'copiedBaselineArtifactsUnchanged': len(wm['copiedSessionArtifacts']), 'onlyAuthorizedTaskRowsChanged': True,
          'changedImportRows': len(changed), 'humanFreezeVerified': True, 'usage': None, 'costUsd': None,
          'reviewBasis': 'Agent utama memeriksa source, test dan binding artefak. Subagent pada persiapan melaporkan tidak ada akses filesystem/terminal; review independen tidak terlaksana.',
          'exp03Complete': False})
    print(json.dumps({key: receipt[key] for key in ['status', 'executedNewSessions', 'strictValidNewResponses', 'failedNewResponses', 'cumulativeTaskOutcomes', 'cumulativeActualSessionAttempts', 'nextBatch']}))

else:
    raise ValueError(action)
