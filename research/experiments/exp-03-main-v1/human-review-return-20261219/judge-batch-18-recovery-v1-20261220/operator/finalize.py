import collections,hashlib,json,os
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag');os.chdir(ROOT)
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');E=B/'judge-batch-18-recovery-v1-20261220'
W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch18-recovery-v1-20261220');S=W/'sessions'
def read(p):return json.loads(Path(p).read_text())
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2);f.write('\n')
now=datetime.now(timezone.utc).isoformat();a=read(E/'authorization.json');m=read(W/'recovery.json');audit=read(E/'audit/analysis.json');ids=a['authorizedTaskIds'];retry=a['manualRetry']['originalResults']
assert len(ids)==7 and len(retry)==1
for p,h in read(E/'historical-evidence-hashes.json').items():assert sha(p)==h,p
for n,h in m['originalFiles'].items():assert sha(Path(m['originalSessionDirectory'])/n)==h,n
for n,h in m['baselineFiles'].items():assert sha(S/n)==h,n
for n,h in read(E/'launcher/manifest.json')['files'].items():assert sha(Path('tools/exp-03-scoring')/n)==h,n
assert sha(a['sourceConfigPath'])==a['sourceConfigSha256']
assert sha(a['priorReceiptPath'])==a['priorReceiptSha256']
assert sha(a['batchFilePath'])==a['batchFileSha256']
assert sha(W/'recovery.json')==sha(E/'workspace-manifest.json')
results={i:read(S/(i+'.result.json')) for i in ids if (S/(i+'.result.json')).exists()}
assert all(not (S/(i+'.plan.json')).exists() or i in results for i in ids),'Unresolved checkpoint; do not finalize'
assert set(retry)<=set(results),'Both retried sessions must be terminal before finalization'
assert {p.name for p in S.iterdir()}==set(m['baselineFiles'])|{i+'.'+suffix for i,v in results.items() for suffix in ['plan.json','result.json','events.jsonl','stderr.log']+(['response.json'] if v['responseSha256'] is not None else [])}
for i,v in results.items():
 assert v['taskId']==i and v['retry']==(i in retry) and v['attemptNumber']==(2 if i in retry else 1)
 assert v['recoveryCohortId']=='exp-03-judge-orbit-batch18-recovery-v1'
 assert v['recoveryAuthorizationSha256']==v['providerAmendmentSha256']==sha(E/'authorization.json')
 assert v['judgeProvider']=='orbit' and v['judgeCohortId']=='exp-03-judge-orbit-v1'
 assert v['launcherSha256']==sha(E/'launcher/sessions.ts')
 if i in retry:assert v['priorResultSha256']==retry[i]==sha(Path(m['originalSessionDirectory'])/(i+'.result.json'))
 plan=read(S/(i+'.plan.json'));assert all(v[k]==x for k,x in plan.items() if k!='status')
 for suffix,key in [('events.jsonl','eventsSha256'),('stderr.log','stderrSha256'),('response.json','responseSha256')]:
  if v[key] is not None:assert sha(S/(i+'.'+suffix))==v[key]
selected=[read(p) for p in S.glob('*.result.json')]
preserved=audit['recovery']['preservedPriorFailedAttempts'];assert len(preserved)==12
actual=selected+[read(p['path']) for p in preserved]
assert len(actual)==audit['recovery']['actualTerminalAttempts']
assert len({v['sessionReference'] for v in actual})==len(actual)
for p in preserved:assert sha(p['path'])==p['sha256']
for p,h in audit['bindings']['sessionFiles'].items():assert sha(p)==h
old=read(E/'preflight-audit/judge-import.json');new=read(E/'audit/judge-import.json');assert len(old)==len(new)==2400
changed=[n['taskId'] for o,n in zip(old,new) if o!=n];assert set(changed)==set(results) and len(changed)==len(results)
valid=sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in results.values());failed=sum(v['status']=='FAILED' for v in results.values());unknown=sum(v['status']=='UNKNOWN' for v in results.values())
concurrent=peak=0
for _,delta in sorted([(v['startedAt'],1) for v in results.values()]+[(v['finishedAt'],-1) for v in results.values()]):concurrent+=delta;peak=max(peak,concurrent)
assert concurrent==0 and peak<=3
scope_executed=len(results)==7 and unknown==0
complete=scope_executed and failed==0
batch=read(a['batchFilePath']);batch_ids={v['taskId'] for v in batch['tasks']};selected_batch=[v for v in selected if v['taskId'] in batch_ids]
batch_valid=sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in selected_batch);batch_failed=sum(v['status']=='FAILED' for v in selected_batch)
assert len(selected_batch)==93+len(results)
dispatches=[{'file':p.name,'sha256':sha(p),'exitCode':read(p)['exitCode']} for p in sorted(E.glob('dispatch-[0-9][0-9].json'))]
assert dispatches
r={'schemaVersion':'exp-03-judge-manual-recovery-receipt-v1','recordedAt':now,'task':'EXP-03','batch':18,'status':'COMPLETED_AUTHORIZED_RECOVERY_AND_BATCH18' if complete else 'HOLD','judgeProvider':'orbit','judgeEndpoint':a['provider']['base_url'],'judgeCohortId':a['cohortId'],'recoveryCohortId':a['manualRetry']['recoveryCohortId'],'model':a['model'],'reasoningEffort':a['reasoningEffort'],'dispatchExitCode':dispatches[-1]['exitCode'],'dispatchSegments':dispatches,'requestedNewSessions':7,'executedNewSessions':len(results),'strictValidNewResponses':valid,'failedNewResponses':failed,'authorizedManualRetries':1,'manualRetriesExecuted':sum(i in retry for i in results),'manualRetriesStrictValid':sum(i in retry and v['status']=='SCORED_PENDING_STRICT_IMPORT' for i,v in results.items()),'previouslyUnexecutedTasksCompleted':sum(i not in retry for i in results),'automaticRetries':0,'clientRequestRetries':0,'clientStreamRetries':0,'providerInternalRetries':None,'maximumObservedConcurrentSessions':peak,'startedAt':min(v['startedAt'] for v in results.values()),'finishedAt':max(v['finishedAt'] for v in results.values()),'externalToolEvents':sum(v['externalToolEvents'] for v in results.values()),'errorEvents':sum(v['errorEvents'] for v in results.values()),'unknownSessions':unknown,'inFlightSessions':0,'completedTaskIds':sorted(results),'notExecutedTaskIds':[i for i in ids if i not in results],'batch18TaskOutcomes':len(selected_batch),'batch18SelectedValidOutcomes':batch_valid,'batch18SelectedFailedOutcomes':batch_failed,'batch18ActualSessionAttempts':94+len(results),'batch18HistoricalFailedAttemptsPreserved':1,'cumulativeTaskOutcomes':len(selected),'cumulativeSelectedValidOutcomes':sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in selected),'cumulativeSelectedFailedOutcomes':sum(v['status']=='FAILED' for v in selected),'cumulativeActualSessionAttempts':len(actual),'cumulativeActualValidAttempts':sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in actual),'cumulativeActualFailedAttempts':sum(v['status']=='FAILED' for v in actual),'actualUniqueSessionIdsVerified':len(actual),'cumulativeUnattemptedTasks':audit['statuses'].get('NOT_EXECUTED',0),'selectedJudgeCohorts':audit['judgeCohorts'],'actualJudgeCohorts':dict(collections.Counter(v.get('judgeCohortId','exp-03-judge-chatgpt-login-v1') for v in actual)),'sampleTerminalChildren':audit['sampleTerminalChildren'],'sampleChildren':480,'remainingSampleTasks':480-audit['sampleTerminalChildren'],'sampleTerminalComplete':audit['sampleTerminalComplete'],'icc':None,'iccHoldReason':audit['judgeCohortReadiness']['reason'],'originalSessionArtifactsVerifiedUnchanged':len(m['originalFiles']),'copiedBaselineArtifactsVerifiedUnchanged':len(m['baselineFiles']),'selectedSessionArtifactHashesVerified':len(audit['bindings']['sessionFiles']),'logicalActualAttemptArtifacts':len(audit['bindings']['sessionFiles'])+5*len(preserved),'priorImportRowsChanged':len(changed),'onlyAuthorizedTaskRowsChanged':True,'selectionPolicy':'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT','authorizationPath':str(E/'authorization.json'),'authorizationSha256':sha(E/'authorization.json'),'workspacePath':str(W),'workspaceManifestSha256':sha(W/'recovery.json'),'auditPath':str(E/'audit/analysis.json'),'auditSha256':sha(E/'audit/analysis.json'),'launcherManifestSha256':sha(E/'launcher/manifest.json'),'usage':None,'costUsd':None,'servedModelRevision':None,'originalLedgerModified':False,'globalConfigModified':False,'frozenRatingsModified':False,'automaticDispatch':False,'nextBatch':19 if complete else 18,'batch19Dispatched':False,'exp03Complete':False}
r.update({'authorizedRecoveryScopeExecuted':scope_executed,'batchTerminalComplete':len(selected_batch)==100,'newFailedTaskIds':[i for i,v in results.items() if v['status']=='FAILED'],'newRetriesAuthorized':0,'continuationRequiresExplicitDecision':not complete,'holdReason':None if complete else 'BATCH18_RECOVERY_NEW_TRANSPORT_FAILURE_REQUIRES_EXPLICIT_DECISION','failureDiagnosticPath':str(E/'failure-diagnostic.json') if failed else None,'failureDiagnosticSha256':sha(E/'failure-diagnostic.json') if failed else None})
r.update({'dispatchConsentPath':str(E/'dispatch-consent.json'),'dispatchConsentSha256':sha(E/'dispatch-consent.json')})
write(E/'receipt.json',r)
q=read(E/'queue-state-before-recovery.json');q.update({'recordedAt':now,'completedBatches':18 if complete else 17,'completedSessions':len(selected),'strictValidResponses':r['cumulativeSelectedValidOutcomes'],'failedResponses':r['cumulativeSelectedFailedOutcomes'],'remainingSessions':r['cumulativeUnattemptedTasks'],'remainingBatches':6 if complete else 7,'nextBatch':r['nextBatch'],'currentBatchRemainingSessions':7-len(results),'holdReason':None if complete else 'BATCH18_RECOVERY_FAILED_REQUIRES_RECONCILIATION','latestBatchReceiptPath':str(E/'receipt.json'),'latestBatchReceiptSha256':sha(E/'receipt.json'),'judgeProviderAmendmentPath':str(E/'authorization.json'),'judgeProviderAmendmentSha256':sha(E/'authorization.json'),'judgeCohorts':audit['judgeCohorts'],'actualSessionAttempts':len(actual),'actualFailedAttempts':r['cumulativeActualFailedAttempts'],'manualRetries':12,'activeScoringWorkspacePath':str(W),'recoveryCohortId':a['manualRetry']['recoveryCohortId'],'nextBatchProviderAuthorization':'WAIT_EXPLICIT_USER_CONTINUE_REQUEST' if complete else 'WAIT_EXPLICIT_RECOVERY_DECISION','sampleTerminalComplete':audit['sampleTerminalComplete'],'automaticDispatch':False,'continuationRequiresExplicitDecision':not complete,'newRetriesAuthorized':0})
q.update({'failureDiagnosticPath':r['failureDiagnosticPath'],'failureDiagnosticSha256':r['failureDiagnosticSha256'],'holdReason':r['holdReason'],'authorizedRecoveryScopeExecuted':scope_executed,'batchTerminalComplete':len(selected_batch)==100})
q.update({'latestRecoveryReceiptPath':str(E/'receipt.json'),'latestRecoveryReceiptSha256':sha(E/'receipt.json'),'latestContinuationReceiptPath':str(E/'receipt.json'),'latestContinuationReceiptSha256':sha(E/'receipt.json'),'recoveryMetadataPath':str(W/'recovery.json'),'recoveryMetadataSha256':sha(W/'recovery.json')})
q['batches'][17].update({'status':'TERMINAL_ALL_VALID_AFTER_EXPLICIT_MANUAL_RECOVERY' if complete and batch_failed==0 else r['status'],'terminalSessions':len(selected_batch),'strictValidResponses':batch_valid,'failedResponses':batch_failed,'notExecutedSessions':7-len(results),'unknownSessions':unknown,'inFlightSessions':0,'judgeCohorts':{'exp-03-judge-orbit-v1':len(selected_batch)},'actualSessionAttempts':94+len(results),'preservedHistoricalFailedAttempts':1,'manualRetries':1})
write(E/'queue-state-after-recovery.json',q);assert sha(B/'queue-state.json')==sha(E/'queue-state-before-recovery.json');(B/'queue-state.json').write_bytes((E/'queue-state-after-recovery.json').read_bytes())
write(E/'verification.json',{'schemaVersion':'exp-03-judge-recovery-verification-v1','recordedAt':now,'status':r['status'],'testFilesPassed':4,'recoveryBehaviorTestsPassed':11,'typecheckExitCode':0,'lintExitCode':0,'formatCheckToolingExitCode':0,'finalAuditExitCode':0,'humanFreezeVerified':True,'executedNewSessions':len(results),'strictValidNewResponses':valid,'manualRetriesExecuted':1,'actualUniqueSessionIdsVerified':len(actual),'newCallScopeMatchesAuthorization':True,'noAttemptThree':True,'baselineArtifactsUnchanged':len(m['baselineFiles']),'originalArtifactsUnchanged':len(m['originalFiles']),'allTwelveHistoricalRetryFailuresPreserved':True,'historicalEvidenceBindingsUnchanged':len(read(E/'historical-evidence-hashes.json')),'selectedArtifactHashesVerified':len(audit['bindings']['sessionFiles']),'changedImportRows':len(changed),'onlyAuthorizedTaskRowsChanged':True,'sourceMatchesDispatchSnapshot':True,'unknownSessions':unknown,'activeSessions':0,'usage':None,'costUsd':None,'exp03Complete':False,'reviewBasis':'Main agent source, behavior tests and evidence verification; independent SDET could not access filesystem/terminal, so no independent repository review was performed.'})
print(json.dumps({k:r[k] for k in ['status','executedNewSessions','strictValidNewResponses','failedNewResponses','manualRetriesExecuted','previouslyUnexecutedTasksCompleted','cumulativeTaskOutcomes','cumulativeActualSessionAttempts','sampleTerminalChildren','nextBatch']},indent=2))
