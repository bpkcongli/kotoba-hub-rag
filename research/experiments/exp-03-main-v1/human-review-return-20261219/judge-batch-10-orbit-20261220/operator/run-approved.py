import hashlib,json,os,subprocess
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag')
os.chdir(ROOT)
BASE=Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
EVID=BASE/'judge-batch-10-orbit-20261220'
PREV=BASE/'judge-batch-09-orbit-20261219'
WORK=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch10-orbit-20261220')
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p): return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f: json.dump(v,f,indent=2); f.write('\n')
assert len(read(EVID/'test-checks.json'))==7 and all(x['exitCode']==0 for x in read(EVID/'test-checks.json'))
a=read(EVID/'authorization.json')
consent=read(EVID/'dispatch-consent.json')
assert consent['batch']==10 and consent['maximumNewSessions']==100
assert consent['authorizationSha256']==sha(EVID/'authorization.json')
assert a['batch']==10 and a['maximumNewSessions']==100 and a['operatorRetries']==0
assert sha(a['sourceConfigPath'])==a['sourceConfigSha256']
assert sha(a['batchFilePath'])==a['batchFileSha256']
old=read(PREV/'audit/judge-import.json'); new=read(EVID/'preflight-audit/judge-import.json')
assert len(old)==len(new)==2400 and old==new
pre=read(EVID/'preflight-audit/analysis.json')
assert pre['recordedSessions']==900 and pre['recovery']['actualTerminalAttempts']==911
wm=read(EVID/'workspace-manifest.json')
for n,d in wm['copiedSessionArtifacts'].items():
 assert sha(WORK/'sessions'/n)==d
 assert sha(Path(wm['previousWorkspacePath'])/'sessions'/n)==d
lm=read(EVID/'launcher/manifest.json')
for p,d in lm['files'].items(): assert sha(p)==d
assert not any((WORK/'sessions'/(i+'.plan.json')).exists() for i in a['authorizedTaskIds'])
write(EVID/'preflight-after-approval.json',{'schemaVersion':'exp-03-judge-batch-preflight-v1','task':'EXP-03','batch':10,'recordedAt':datetime.now(timezone.utc).isoformat(),'status':'PASSED','authorizationSha256':sha(EVID/'authorization.json'),'workspaceManifestSha256':sha(EVID/'workspace-manifest.json'),'launcherManifestSha256':sha(EVID/'launcher/manifest.json'),'preflightAuditSha256':sha(EVID/'preflight-audit/analysis.json'),'priorImportRowsCompared':2400,'priorImportRowsChanged':0,'priorTaskOutcomes':900,'priorActualAttempts':911,'humanFreezeVerified':True,'newSessionsBeforeDispatch':0,'maximumNewSessions':100,'maximumConcurrentSessions':3,'testFilesPassed':4,'testFilesFailed':0,'typecheckExitCode':0,'lintExitCode':0,'formatCheckExitCode':0,'operatorRetries':0,'clientRequestRetries':0,'clientStreamRetries':0,'usage':None,'costUsd':None,'exp03Complete':False})
node='/home/user/.nvm/versions/node/v24.22.3/bin/node'
args=[node,'--import','tsx','tools/exp-03-scoring/sessions.ts','run-batch',str(WORK/'export'),str(WORK/'sessions'),a['batchFilePath'],str(EVID/'failure-reconciliation.json'),str(EVID/'authorization.json')]
env=dict(os.environ); env['PATH']=str(Path(node).parent)+':'+env['PATH']
env['TMPDIR']=str((WORK/'runtime-tmp').resolve())
started=datetime.now(timezone.utc).isoformat()
with (EVID/'dispatch-01.log').open('x') as out:
 p=subprocess.run(args,env=env,stdout=out,stderr=subprocess.STDOUT)
write(EVID/'dispatch-01.json',{'startedAt':started,'finishedAt':datetime.now(timezone.utc).isoformat(),'arguments':args,'exitCode':p.returncode,'logSha256':sha(EVID/'dispatch-01.log'),'authorizationSha256':sha(EVID/'authorization.json'),'automaticRetry':False})
print(json.dumps({'dispatchExitCode':p.returncode,'log':str(EVID/'dispatch-01.log')}))
raise SystemExit(p.returncode)
