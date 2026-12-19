import hashlib,json,os,subprocess
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag');os.chdir(ROOT)
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');E=B/'judge-batch-18-recovery-v1-20261220'
W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch18-recovery-v1-20261220')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2);f.write('\n')
assert all(v['exitCode']==0 for v in read(E/'test-checks.json'))
a=read(E/'authorization.json');m=read(W/'recovery.json');audit=read(E/'preflight-audit/analysis.json')
assert a['maximumNewSessions']==7 and a['operatorRetries']==1 and len(a['manualRetry']['originalResults'])==1
assert len(a['previouslyUnexecutedTaskIds'])==6 and len(set(a['authorizedTaskIds']))==7
assert read(B/'judge-batch-18-orbit-20261220/audit/judge-import.json')==read(E/'preflight-audit/judge-import.json')
assert audit['recordedSessions']==1794 and audit['recovery']['actualTerminalAttempts']==1805
for p,h in read(E/'historical-evidence-hashes.json').items():assert sha(p)==h
for n,h in m['baselineFiles'].items():assert sha(W/'sessions'/n)==h
for n,h in read(E/'launcher/manifest.json')['files'].items():assert sha(Path('tools/exp-03-scoring')/n)==h
assert sha(a['sourceConfigPath'])==a['sourceConfigSha256']
assert sha(a['batchFilePath'])==a['batchFileSha256']
assert all(not (W/'sessions'/(i+'.plan.json')).exists() for i in a['authorizedTaskIds'])
write(E/'preflight.json',{'schemaVersion':'exp-03-judge-recovery-preflight-v1','recordedAt':datetime.now(timezone.utc).isoformat(),'status':'PASSED','batch':18,'testFilesPassed':4,'recoveryBehaviorTestsPassed':11,'typecheckExitCode':0,'lintExitCode':0,'formatCheckExitCode':0,'priorImportRowsCompared':2400,'priorImportRowsChanged':0,'priorActualAttempts':1805,'humanFreezeVerified':True,'authorizedNewSessions':7,'manualRetries':1,'previouslyUnexecutedTasks':6,'newSessionsBeforeDispatch':0,'maximumConcurrentSessions':3,'authorizationSha256':sha(E/'authorization.json'),'recoveryMetadataSha256':sha(W/'recovery.json'),'launcherManifestSha256':sha(E/'launcher/manifest.json'),'preflightAuditSha256':sha(E/'preflight-audit/analysis.json'),'providerCalls':0,'usage':None,'costUsd':None})
node='/home/user/.nvm/versions/node/v24.22.3/bin/node'
args=[node,'--import','tsx','tools/exp-03-scoring/sessions.ts','run-batch',str(W/'export'),str(W/'sessions'),a['batchFilePath'],str(E/'baseline-failure-reconciliation.json'),str(E/'authorization.json')]
env=dict(os.environ);env['PATH']=str(Path(node).parent)+':'+env['PATH'];env['TMPDIR']=str((W/'runtime-tmp').resolve());start=datetime.now(timezone.utc).isoformat()
with (E/'dispatch-01.log').open('x') as log:p=subprocess.run(args,env=env,stdout=log,stderr=subprocess.STDOUT)
write(E/'dispatch-01.json',{'startedAt':start,'finishedAt':datetime.now(timezone.utc).isoformat(),'arguments':args,'exitCode':p.returncode,'logSha256':sha(E/'dispatch-01.log'),'authorizationSha256':sha(E/'authorization.json'),'automaticRetry':False})
print(json.dumps({'dispatchExitCode':p.returncode,'log':str(E/'dispatch-01.log')}))
raise SystemExit(p.returncode)
