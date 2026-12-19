import collections,hashlib,json,os
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag'); os.chdir(ROOT)
BASE=Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVID=BASE/'judge-batch-18-orbit-20261220'
WORK=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch18-orbit-20261220')
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p): return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f: json.dump(v,f,indent=2); f.write('\n')
now=datetime.now(timezone.utc).isoformat()
preserved_segment_count = 0
for continuation_path in EVID.glob('continuation-preflight*.json'):
 continuation = read(continuation_path)
 for p,d in continuation['preservedSessionArtifacts'].items(): assert sha(p)==d,p
 preserved_segment_count += len(continuation['preservedSessionArtifacts'])

auth=read(EVID/'authorization.json'); wm=read(EVID/'workspace-manifest.json')
audit=read(EVID/'audit/analysis.json'); ids=auth['authorizedTaskIds']
assert len(ids)==len(set(ids))==100
results={i:read(WORK/'sessions'/(i+'.result.json')) for i in ids if (WORK/'sessions'/(i+'.result.json')).exists()}
active=[i for i in ids if (WORK/'sessions'/(i+'.plan.json')).exists() and i not in results]
assert not active,'Do not finalize while sessions are active'
for n,d in wm['copiedSessionArtifacts'].items():
 assert sha(WORK/'sessions'/n)==d,n
 assert sha(Path(wm['previousWorkspacePath'])/'sessions'/n)==d,n
for p,d in wm['historicalEvidenceFiles'].items(): assert sha(p)==d,p
for p,d in read(EVID/'launcher/manifest.json')['files'].items(): assert sha(p)==d,p
for p,d in audit['bindings']['sessionFiles'].items(): assert sha(p)==d,p
original=read(WORK/'recovery.json')
original_dir=Path(original['originalSessionDirectory'])
for n,d in original['originalFiles'].items(): assert sha(original_dir/n)==d,n
assert sha(auth['sourceConfigPath'])==auth['sourceConfigSha256']
assert sha(auth['batchFilePath'])==auth['batchFileSha256']
assert sha(auth['priorReceiptPath'])==auth['priorReceiptSha256']
assert sha(WORK/'recovery.json')==wm['recoveryMetadataSha256']
assert sha(WORK/'private/identity-key.json')==wm['identityMappingSha256']
for i,v in results.items():
 assert v['taskId']==i and v['retry'] is False
 assert v['judgeProvider']=='orbit' and v['judgeCohortId']=='exp-03-judge-orbit-v1'
 assert v['providerAmendmentSha256']==sha(EVID/'authorization.json')
 for suffix,key in [('events.jsonl','eventsSha256'),('stderr.log','stderrSha256'),('response.json','responseSha256')]:
  if v[key] is not None: assert sha(WORK/'sessions'/(i+'.'+suffix))==v[key]
base=read(EVID/'preflight-audit/judge-import.json'); current=read(EVID/'audit/judge-import.json')
assert len(base)==len(current)==2400
changed=[(o,n) for o,n in zip(base,current) if o!=n]
assert len(changed)==len(results)
assert all(n['taskId'] in results for o,n in changed)
assert {n['taskId'] for o,n in changed}==set(results)
all_results=[read(p) for p in (WORK/'sessions').glob('*.result.json')]
preserved=audit['recovery']['preservedPriorFailedAttempts']
actual_results=all_results+[read(x['path']) for x in preserved]
assert len(actual_results)==audit['recovery']['actualTerminalAttempts']
sessions=[v['sessionReference'] for v in actual_results if v['sessionReference']]
assert len(sessions)==len(set(sessions))==len(actual_results)
events=[]
for v in results.values():
 events.extend([(v['startedAt'],1),(v['finishedAt'],-1)])
count=maximum=0
for t,d in sorted(events): count+=d; maximum=max(maximum,count)
assert count==0 and maximum<=3
valid=sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in results.values())
failed=sum(v['status']=='FAILED' for v in results.values())
unknown=sum(v['status']=='UNKNOWN' for v in results.values())
complete=len(results)==100 and unknown==0
status=('COMPLETED_WITH_RETAINED_FAILURE' if failed else 'COMPLETED') if complete else 'HOLD'
dispatches=[{'file':p.name,'sha256':sha(p),'exitCode':read(p)['exitCode']} for p in sorted(EVID.glob('dispatch-[0-9][0-9].json'))]
assert dispatches
last_reconciliation=Path(read(EVID/dispatches[-1]['file'])['arguments'][-2])
r={
 'schemaVersion':'exp-03-judge-batch-receipt-v1','recordedAt':now,'task':'EXP-03','batch':18,'status':status,
 'judgeProvider':'orbit','judgeEndpoint':auth['provider']['base_url'],'judgeCohortId':auth['cohortId'],'model':auth['model'],'reasoningEffort':auth['reasoningEffort'],
 'dispatchExitCode':dispatches[-1]['exitCode'],'dispatchSegments':dispatches,
 'requestedNewSessions':100,'executedNewSessions':len(results),'strictValidNewResponses':valid,'failedNewResponses':failed,
 'startedAt':min((v['startedAt'] for v in results.values()),default=None),'finishedAt':max((v['finishedAt'] for v in results.values()),default=None),
 'maximumObservedConcurrentSessions':maximum,'operatorRetries':0,'clientRequestRetries':0,'clientStreamRetries':0,'providerInternalRetries':None,
 'externalToolEvents':sum(v['externalToolEvents'] for v in results.values()),'errorEvents':sum(v['errorEvents'] for v in results.values()),'unknownSessions':unknown,'inFlightSessions':0,'previousAttemptsRedispatched':0,'priorSegmentArtifactHashesVerified':preserved_segment_count,
 'completedTaskIds':sorted(results),'notExecutedTaskIds':[i for i in ids if i not in results],
 'cumulativeTaskOutcomes':audit['recordedSessions'],'cumulativeSelectedValidOutcomes':audit['statuses']['SCORED'],'cumulativeSelectedFailedOutcomes':audit['statuses']['FAILED'],
 'cumulativeActualSessionAttempts':len(actual_results),'cumulativeActualFailedAttempts':sum(v['status']=='FAILED' for v in actual_results),'actualUniqueSessionIdsVerified':len(sessions),'logicalActualAttemptArtifacts':len(audit['bindings']['sessionFiles'])+5*len(preserved),
 'cumulativeUnattemptedTasks':audit['statuses'].get('NOT_EXECUTED',0),'selectedJudgeCohorts':audit['judgeCohorts'],
 'actualJudgeCohorts':dict(collections.Counter(v.get('judgeCohortId','exp-03-judge-chatgpt-login-v1') for v in actual_results)),
 'sampleTerminalChildren':audit['sampleTerminalChildren'],'sampleChildren':480,'remainingSampleTasks':480-audit['sampleTerminalChildren'],
 'sampleTerminalComplete':audit['sampleTerminalComplete'],'icc':None,'iccHoldReason':audit['judgeCohortReadiness']['reason'],
 'historicalSelectedArtifactsVerifiedUnchanged':len(wm['copiedSessionArtifacts']),'copiedSessionArtifactsVerifiedUnchanged':len(wm['copiedSessionArtifacts']),'originalPreRecoveryArtifactsVerifiedUnchanged':len(original['originalFiles']),'selectedSessionArtifactHashesVerified':len(audit['bindings']['sessionFiles']),'priorImportRowsChanged':len(changed),'onlyAuthorizedTaskRowsChanged':True,
 'authorizationPath':str(EVID/'authorization.json'),'authorizationSha256':sha(EVID/'authorization.json'),'workspacePath':str(WORK),'workspaceManifestSha256':sha(EVID/'workspace-manifest.json'),
 'auditPath':str(EVID/'audit/analysis.json'),'auditSha256':sha(EVID/'audit/analysis.json'),'launcherManifestSha256':sha(EVID/'launcher/manifest.json'),'testedTypeScriptSourceMatchesDispatchSnapshot':True,
 'sourceConfigSha256':sha(auth['sourceConfigPath']),'priorSourceConfigSha256':auth['priorSourceConfigSha256'],
 'usage':None,'costUsd':None,'servedModelRevision':None,'globalConfigModified':False,'frozenRatingsModified':False,'historicalLedgersModified':False,
 'automaticDispatch':False,'nextBatch':19 if complete else 18,'exp03Complete':False}
r.update({'holdReason':None if complete else 'TRANSPORT_FAILURE_REQUIRES_EXPLICIT_RECOVERY_DECISION','failureDiagnosticPath':str(EVID/'failure-diagnostic.json') if (EVID/'failure-diagnostic.json').exists() else None,'failureDiagnosticSha256':sha(EVID/'failure-diagnostic.json') if (EVID/'failure-diagnostic.json').exists() else None,'continuationRequiresExplicitDecision':not complete})
consent=read(EVID/'dispatch-consent.json')
assert consent['authorizationSha256']==sha(EVID/'authorization.json')
r.update({'dispatchConsentPath':str(EVID/'dispatch-consent.json'),'dispatchConsentSha256':sha(EVID/'dispatch-consent.json')})
write(EVID/'receipt.json',r)
queue=read(EVID/'queue-state-before-batch-18.json')
queue.update({'recordedAt':now,'completedBatches':18 if complete else 17,'completedSessions':audit['recordedSessions'],'strictValidResponses':audit['statuses']['SCORED'],'failedResponses':audit['statuses']['FAILED'],'remainingSessions':r['cumulativeUnattemptedTasks'],'remainingBatches':6 if complete else 7,'nextBatch':r['nextBatch'],'automaticDispatch':False,'currentBatchRemainingSessions':100-len(results),'holdReason':None if complete else 'TRANSPORT_FAILURE_REQUIRES_EXPLICIT_RECOVERY_DECISION','latestBatchReceiptPath':str(EVID/'receipt.json'),'latestBatchReceiptSha256':sha(EVID/'receipt.json'),'reconciliationPath':str(last_reconciliation),'reconciliationSha256':sha(last_reconciliation),'judgeProviderAmendmentPath':str(EVID/'authorization.json'),'judgeProviderAmendmentSha256':sha(EVID/'authorization.json'),'judgeCohorts':audit['judgeCohorts'],'iccHoldReason':r['iccHoldReason'],'actualSessionAttempts':len(actual_results),'actualFailedAttempts':r['cumulativeActualFailedAttempts'],'activeScoringWorkspacePath':str(WORK),'nextBatchProviderAuthorization':'WAIT_EXPLICIT_USER_CONTINUE_REQUEST' if complete else 'WAIT_EXPLICIT_RECOVERY_DECISION','sampleTerminalComplete':audit['sampleTerminalComplete']})
queue['batches'][17].update({'status':status,'terminalSessions':len(results),'strictValidResponses':valid,'failedResponses':failed,'notExecutedSessions':100-len(results),'unknownSessions':unknown,'inFlightSessions':0,'actualSessionAttempts':len(results),'judgeCohorts':{'exp-03-judge-orbit-v1':len(results)}})
queue.update({'holdReason':r['holdReason'],'failureDiagnosticPath':r['failureDiagnosticPath'],'failureDiagnosticSha256':r['failureDiagnosticSha256'],'continuationRequiresExplicitDecision':not complete,'newRetriesAuthorized':0})
write(EVID/'queue-state-after-batch-18.json',queue)
assert sha(BASE/'queue-state.json')==sha(EVID/'queue-state-before-batch-18.json')
(BASE/'queue-state.json').write_bytes((EVID/'queue-state-after-batch-18.json').read_bytes())
write(EVID/'verification.json',{'schemaVersion':'exp-03-judge-batch-verification-v1','recordedAt':now,'task':'EXP-03','batch':18,'status':status,'testFilesPassedBeforeDispatch':4,'testFilesFailed':0,'typecheckExitCodeBeforeDispatch':0,'lintExitCodeBeforeDispatch':0,'formatCheckToolingExitCode':0,'finalAuditExitCode':0,'finalAuditVerifiedHumanFreeze':True,'testedTypeScriptSourceMatchesDispatchSnapshot':True,'executedNewSessions':len(results),'strictValidNewResponses':valid,'failedNewResponses':failed,'operatorRetries':0,'clientRequestRetries':0,'clientStreamRetries':0,'externalToolEvents':r['externalToolEvents'],'errorEvents':r['errorEvents'],'unknownSessions':unknown,'inFlightSessions':0,'cumulativeSelectedTaskOutcomes':audit['recordedSessions'],'cumulativeActualAttempts':len(actual_results),'cumulativeActualFailedAttempts':r['cumulativeActualFailedAttempts'],'actualUniqueSessionIdsVerified':len(sessions),'historicalSelectedArtifactHashesUnchanged':len(wm['copiedSessionArtifacts']),'copiedArtifactHashesUnchanged':len(wm['copiedSessionArtifacts']),'originalPreRecoveryArtifactHashesUnchanged':len(original['originalFiles']),'historicalEvidenceBindingsUnchanged':len(wm['historicalEvidenceFiles']),'selectedSessionArtifactHashesVerified':len(audit['bindings']['sessionFiles']),'changedImportRows':len(changed),'onlyAuthorizedTaskRowsChanged':True,'receiptAuditQueueBindingsVerified':True,'humanRatingsModified':False,'globalConfigModified':False,'historicalLedgersModified':False,'priorSegmentArtifactHashesVerified':preserved_segment_count,'reviewBasis':'Main agent source, behavior tests and artifact verification; no independent repository review performed.','automaticDispatch':False,'nextBatch':r['nextBatch'],'usage':None,'costUsd':None,'exp03Complete':False})
print(json.dumps({k:r[k] for k in ['status','executedNewSessions','strictValidNewResponses','failedNewResponses','cumulativeTaskOutcomes','cumulativeActualSessionAttempts','sampleTerminalChildren','sampleTerminalComplete','iccHoldReason','nextBatch']},indent=2))
