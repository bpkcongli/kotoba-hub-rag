import hashlib,json,os,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag');os.chdir(ROOT)
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');P=B/'judge-batch-05-recovery-v1-20261219';E=B/'judge-batch-05-recovery-v2-20261219'
OLD=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-recovery-v1-20261219');W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-recovery-v2-20261219')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2,ensure_ascii=False);f.write('\n')
now=datetime.now(timezone.utc).isoformat();r=read(P/'receipt.json');a=read(P/'authorization.json');q=read(B/'queue-state.json')
assert r['status']=='HOLD' and r['executedNewSessions']==36 and len(r['notExecutedTaskIds'])==23
assert r['manualRetriesStrictValid']==3 and q['actualSessionAttempts']==483
assert q['activeScoringWorkspacePath']==str(OLD) and q['nextBatch']==5
assert sha(r['auditPath'])==r['auditSha256']
aud=read(r['auditPath']);originals={Path(p).name:h for p,h in aud['bindings']['sessionFiles'].items()};assert len(originals)==2385
assert set(originals)=={p.name for p in (OLD/'sessions').iterdir()}
for n,h in originals.items():assert sha(OLD/'sessions'/n)==h,n
old_results={i:read(OLD/'sessions'/(i+'.result.json')) for i in a['authorizedTaskIds'] if (OLD/'sessions'/(i+'.result.json')).exists()}
failures={i:sha(OLD/'sessions'/(i+'.result.json')) for i,v in old_results.items() if v['status']=='FAILED'};assert len(failures)==3
assert all(not old_results[i]['retry'] and old_results[i]['attemptNumber']==1 for i in failures)
assert not set(failures)&set(a['manualRetry']['originalResults'])
for i in r['notExecutedTaskIds']:assert not (OLD/'sessions'/(i+'.plan.json')).exists()
assert os.environ.get('ORBIT_API_KEY') and not os.environ.get('OPENAI_API_KEY') and not os.environ.get('CODEX_API_KEY')
write(P/'failure-diagnostic.json',{'recordedAt':now,'batch':5,'source':'Recovery-v1 terminal result/log artifacts','providerCalls':0,'failures':[{'taskId':i,'resultSha256':h,'result':old_results[i]} for i,h in failures.items()],'retainedAs':'FAILED','newRetryAuthority':False,'unusedContinuation23Dispatched':False})
E.mkdir(mode=0o700);W.mkdir(mode=0o700);(W/'sessions').mkdir(mode=0o700);(W/'private').mkdir(mode=0o700)
os.symlink(str((OLD/'export').resolve()),W/'export');shutil.copy2(OLD/'private/identity-key.json',W/'private/identity-key.json')
baseline={n:h for n,h in originals.items() if not any(n.startswith(i+'.') for i in failures)};assert len(baseline)==2370
for n,h in baseline.items():shutil.copy2(OLD/'sessions'/n,W/'sessions'/n);assert sha(W/'sessions'/n)==h
shutil.copy2(B/'queue-state.json',E/'queue-state-before-recovery.json')
batch=read(a['batchFilePath']);ids=[t['taskId'] for t in batch['tasks'] if t['taskId'] in failures or t['taskId'] in r['notExecutedTaskIds']];assert len(ids)==len(set(ids))==26
manual={**a['manualRetry'],'recoveryCohortId':'exp-03-judge-orbit-batch05-recovery-v2','originalResults':failures}
a.update({'recordedAt':now,'maximumNewSessions':26,'authorizedTaskIds':ids,'manualRetry':manual,'authorization':{'request':'Tolong ulangi sesi yang gagal dan lanjutkan pengerjaan sesi yang belum dijalankan di batch 5','scope':'Satu retry per tiga kegagalan baru recovery-v1, ditambah tepat 23 task belum dicoba. Tiga retry recovery-v1 yang sudah valid tidak diulang. Tanpa attempt ketiga, retry otomatis, pembelian kredit atau batch 06.'},'sourceConfigSha256':sha(a['sourceConfigPath']),'priorReceiptPath':str(P/'receipt.json'),'priorReceiptSha256':sha(P/'receipt.json'),'previousAmendmentPath':str(P/'authorization.json'),'previousAmendmentSha256':sha(P/'authorization.json'),'historicalSessions':477,'historicalSessionAttempts':483,'workspacePath':str(W),'recoveryWorkspacePath':str(W),'previouslyUnexecutedTaskIds':r['notExecutedTaskIds'],'historicalArtifactsSha256':sha(P/'audit/analysis.json')})
write(E/'authorization.json',a)
m={'schemaVersion':'exp-03-judge-recovery-workspace-v3','recordedAt':now,'recoveryCohortId':manual['recoveryCohortId'],'exportManifestSha256':sha(W/'export/manifest.json'),'authorizationPath':str(E/'authorization.json'),'authorizationSha256':sha(E/'authorization.json'),'originalSessionDirectory':str((OLD/'sessions').resolve()),'originalFiles':originals,'baselineFiles':baseline,'previousScoringDirectory':str(OLD.resolve()),'previousRecoverySha256':sha(OLD/'recovery.json'),'manualRetries':3,'newSessionBudget':26,'previouslyUnexecutedTasks':23,'priorTerminalAttempts':483}
write(W/'recovery.json',m);write(E/'workspace-manifest.json',m)
shutil.copy2(P/'baseline-failure-reconciliation.json',E/'baseline-failure-reconciliation.json')
(E/'launcher').mkdir();files={}
for p in sorted(Path('tools/exp-03-scoring').iterdir()):
 if p.is_file():shutil.copy2(p,E/'launcher'/p.name);files[p.name]=sha(p)
write(E/'launcher/manifest.json',{'recordedAt':now,'files':files,'providerCalls':0})
write(E/'historical-evidence-hashes.json',{str(p):sha(p) for p in P.rglob('*') if p.is_file()})
shutil.copy2('/tmp/exp03-judge05-recovery-v2-tests.log',E/'tests.log');shutil.copy2('/tmp/exp03-judge05-recovery-v2-behaviors.log',E/'recovery-tests.log')
write(E/'preparation.json',{'recordedAt':now,'authorizedSessions':26,'manualRetries':3,'previouslyUnexecutedTasks':23,'originalArtifactsVerified':2385,'copiedBaselineArtifactsVerified':2370,'priorActualAttempts':483,'newSessionsDispatched':0,'unusedContinuation23Dispatched':False,'globalConfigModified':False,'usage':None,'costUsd':None})
print(json.dumps({'workspace':str(W),'authorizedSessions':26,'manualRetries':3,'firstAttempts':23,'authorizationSha256':sha(E/'authorization.json')}))
