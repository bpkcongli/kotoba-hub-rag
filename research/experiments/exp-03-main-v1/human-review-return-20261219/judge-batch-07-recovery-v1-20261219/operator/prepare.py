import hashlib,json,os,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag');os.chdir(ROOT)
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');P=B/'judge-batch-07-orbit-20261219';E=B/'judge-batch-07-recovery-v1-20261219'
OLD=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch07-orbit-20261219');W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch07-recovery-v1-20261219')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2,ensure_ascii=False);f.write('\n')
now=datetime.now(timezone.utc).isoformat();r=read(P/'receipt.json');a=read(P/'authorization.json');q=read(B/'queue-state.json')
assert r['status']=='HOLD' and r['executedNewSessions']==51 and len(r['notExecutedTaskIds'])==49
assert q['actualSessionAttempts']==660
assert q['activeScoringWorkspacePath']==str(OLD) and q['nextBatch']==7
assert sha(r['auditPath'])==r['auditSha256']
aud=read(r['auditPath']);originals={Path(p).name:h for p,h in aud['bindings']['sessionFiles'].items()};assert len(originals)==3255
assert set(originals)=={p.name for p in (OLD/'sessions').iterdir()}
for n,h in originals.items():assert sha(OLD/'sessions'/n)==h,n
old_results={i:read(OLD/'sessions'/(i+'.result.json')) for i in a['authorizedTaskIds'] if (OLD/'sessions'/(i+'.result.json')).exists()}
failures={i:sha(OLD/'sessions'/(i+'.result.json')) for i,v in old_results.items() if v['status']=='FAILED'};assert len(failures)==2
assert all(not old_results[i]['retry'] and old_results[i].get('attemptNumber') is None for i in failures)
assert len(a['authorizedTaskIds'])==100
for i in r['notExecutedTaskIds']:assert not (OLD/'sessions'/(i+'.plan.json')).exists()
assert os.environ.get('ORBIT_API_KEY') and not os.environ.get('OPENAI_API_KEY') and not os.environ.get('CODEX_API_KEY')
E.mkdir(mode=0o700);W.mkdir(mode=0o700);(W/'sessions').mkdir(mode=0o700);(W/'private').mkdir(mode=0o700)
os.symlink(str((OLD/'export').resolve()),W/'export');shutil.copy2(OLD/'private/identity-key.json',W/'private/identity-key.json')
baseline={n:h for n,h in originals.items() if not any(n.startswith(i+'.') for i in failures)};assert len(baseline)==3245
for n,h in baseline.items():shutil.copy2(OLD/'sessions'/n,W/'sessions'/n);assert sha(W/'sessions'/n)==h
shutil.copy2(B/'queue-state.json',E/'queue-state-before-recovery.json')
batch=read(a['batchFilePath']);ids=[t['taskId'] for t in batch['tasks'] if t['taskId'] in failures or t['taskId'] in r['notExecutedTaskIds']];assert len(ids)==len(set(ids))==51
manual={'schemaVersion':'exp-03-manual-retry-authorization-v1','recoveryCohortId':'exp-03-judge-orbit-batch07-recovery-v1','originalResults':failures,'maximumAttemptsPerRetriedTask':2,'preserveOriginalArtifacts':True,'automaticRetries':0,'selectionPolicy':'LATEST_EXPLICITLY_AUTHORIZED_ATTEMPT'}
a.update({'recordedAt':now,'maximumNewSessions':51,'operatorRetries':2,'authorizedTaskIds':ids,'manualRetry':manual,'authorization':{'request':'Tolong retry sesi yang gagal dan lanjutkan sesi yang belum dijalankan di batch 7','scope':'Satu retry untuk masing-masing dua failure asli batch 07 dan lanjutkan 49 task belum dicoba; maksimum 51 sesi Orbit. Tanpa attempt ketiga, retry otomatis, pembelian kredit atau batch 08.'},'sourceConfigSha256':sha(a['sourceConfigPath']),'priorReceiptPath':str(P/'receipt.json'),'priorReceiptSha256':sha(P/'receipt.json'),'previousAmendmentPath':str(P/'authorization.json'),'previousAmendmentSha256':sha(P/'authorization.json'),'historicalSessions':651,'historicalSessionAttempts':660,'workspacePath':str(W),'recoveryWorkspacePath':str(W),'previouslyUnexecutedTaskIds':r['notExecutedTaskIds'],'historicalArtifactsSha256':sha(P/'audit/analysis.json')})
write(E/'authorization.json',a)
m={'schemaVersion':'exp-03-judge-recovery-workspace-v4','recordedAt':now,'recoveryCohortId':manual['recoveryCohortId'],'exportManifestSha256':sha(W/'export/manifest.json'),'authorizationPath':str(E/'authorization.json'),'authorizationSha256':sha(E/'authorization.json'),'originalSessionDirectory':str((OLD/'sessions').resolve()),'originalFiles':originals,'baselineFiles':baseline,'previousScoringDirectory':str(OLD.resolve()),'previousRecoverySha256':sha(OLD/'recovery.json'),'manualRetries':2,'newSessionBudget':51,'previouslyUnexecutedTasks':49,'priorTerminalAttempts':660}
write(W/'recovery.json',m);write(E/'workspace-manifest.json',m)
shutil.copy2(P/'failure-reconciliation-02.json',E/'baseline-failure-reconciliation.json')
(E/'launcher').mkdir();files={}
for p in sorted(Path('tools/exp-03-scoring').iterdir()):
 if p.is_file():shutil.copy2(p,E/'launcher'/p.name);files[p.name]=sha(p)
write(E/'launcher/manifest.json',{'recordedAt':now,'files':files,'providerCalls':0})
write(E/'historical-evidence-hashes.json',{str(p):sha(p) for p in P.rglob('*') if p.is_file()})
write(E/'preparation.json',{'recordedAt':now,'authorizedSessions':51,'manualRetries':2,'previouslyUnexecutedTasks':49,'originalArtifactsVerified':3255,'copiedBaselineArtifactsVerified':3245,'priorActualAttempts':660,'newSessionsDispatched':0,'unusedContinuation23Dispatched':False,'globalConfigModified':False,'usage':None,'costUsd':None})
print(json.dumps({'workspace':str(W),'authorizedSessions':51,'manualRetries':2,'firstAttempts':49,'authorizationSha256':sha(E/'authorization.json')}))
