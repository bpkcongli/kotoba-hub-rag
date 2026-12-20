import hashlib,json,os,subprocess
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag');os.chdir(ROOT)
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def put(p,v):
 with p.open('x') as f:json.dump(v,f,indent=2,ensure_ascii=False);f.write('\n')
a=read(E/'authorization.json');w=Path(a['workspacePath']);ids=a['authorizedTaskIds']
assert read(E/'dispatch-01.json')['exitCode']==1
assert sha(a['sourceConfigPath'])==a['sourceConfigSha256']
assert sha(a['batchFilePath'])==a['batchFileSha256']
assert read(E/'dispatch-consent-confirmed.json')['authorizationSha256']==sha(E/'authorization.json')
for p,h in read(E/'launcher/manifest.json')['files'].items():
 assert sha(Path(p) if Path(p).suffix != '.md' else E/'launcher'/Path(p).name)==h
results={i:read(w/'sessions'/(i+'.result.json')) for i in ids if (w/'sessions'/(i+'.result.json')).exists()}
assert len(results)==3
assert all(not (w/'sessions'/(i+'.plan.json')).exists() for i in ids if i not in results)
assert sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in results.values())==2
failed=[i for i,v in results.items() if v['status']=='FAILED'];assert len(failed)==1
id=failed[0];r=results[id];d=read(E/'failure-diagnostic.json')
assert d['taskId']==id and d['resultSha256']==sha(w/'sessions'/(id+'.result.json'))
assert r['exitCode']==0 and not r['timedOut'] and r['completedTurns']==1 and r['externalToolEvents']==r['errorEvents']==0
for suffix,key in [('events.jsonl','eventsSha256'),('stderr.log','stderrSha256'),('response.json','responseSha256')]:assert sha(w/'sessions'/(id+'.'+suffix))==r[key]
remaining=[i for i in ids if i not in results];assert len(remaining)==30
recon=read(E/'failure-reconciliation.json');recon['terminalFailures'][id]=sha(w/'sessions'/(id+'.result.json'));recon['failureClassifications'][id]=d['classification']
recon.update({'recordedAt':datetime.now(timezone.utc).isoformat(),'batch':24,'retryAuthorized':False,'continueUnattemptedOnly':True,'continuationAuthority':a['authorization']['request'],'authorizedTaskIds':remaining,'maximumNewSessions':30,'priorReconciliationPath':str(E/'failure-reconciliation.json'),'priorReconciliationSha256':sha(E/'failure-reconciliation.json'),'authorizationPath':str(E/'authorization.json'),'authorizationSha256':sha(E/'authorization.json'),'dispatchConsentPath':str(E/'dispatch-consent-confirmed.json'),'dispatchConsentSha256':sha(E/'dispatch-consent-confirmed.json'),'failureDiagnosticPath':str(E/'failure-diagnostic.json'),'failureDiagnosticSha256':sha(E/'failure-diagnostic.json'),'reason':'Retain failed original response with malformed requestSha256. Continue only 30 unattempted batch-24 tasks; no retries or response repairs.'})
put(E/'failure-reconciliation-v2.json',recon)
preserved={str(p):sha(p) for i in results for p in (w/'sessions').glob(i+'.*')}
assert len(preserved)==15
put(E/'continuation-preflight.json',{'recordedAt':datetime.now(timezone.utc).isoformat(),'task':'EXP-03','batch':24,'terminalSessions':3,'strictValidResponses':2,'failedResponses':1,'unknownSessions':0,'inFlightSessions':0,'remainingTaskIds':remaining,'maximumNewSessions':30,'operatorRetries':0,'preservedSessionArtifacts':preserved,'reconciliationSha256':sha(E/'failure-reconciliation-v2.json')})
node='/home/user/.nvm/versions/node/v24.22.3/bin/node';args=[node,'--import','tsx','tools/exp-03-scoring/sessions.ts','run-batch',str(w/'export'),str(w/'sessions'),a['batchFilePath'],str(E/'failure-reconciliation-v2.json'),str(E/'authorization.json')]
env=dict(os.environ);env['PATH']=str(Path(node).parent)+':'+env['PATH'];env['TMPDIR']=str((w/'runtime-tmp').resolve());started=datetime.now(timezone.utc).isoformat()
with (E/'dispatch-02.log').open('x') as out:p=subprocess.run(args,env=env,stdout=out,stderr=subprocess.STDOUT)
for pth,h in preserved.items():assert sha(pth)==h
put(E/'dispatch-02.json',{'startedAt':started,'finishedAt':datetime.now(timezone.utc).isoformat(),'arguments':args,'exitCode':p.returncode,'logSha256':sha(E/'dispatch-02.log'),'authorizationSha256':sha(E/'authorization.json'),'automaticRetry':False,'previousAttemptsRedispatched':0,'maximumNewSessions':30,'priorSegmentArtifactHashesVerified':15})
print(json.dumps({'dispatchExitCode':p.returncode,'log':str(E/'dispatch-02.log')}));raise SystemExit(p.returncode)
