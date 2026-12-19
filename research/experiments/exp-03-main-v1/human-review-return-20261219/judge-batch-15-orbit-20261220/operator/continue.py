import hashlib,json,os,subprocess
from pathlib import Path
from datetime import datetime,timezone
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-15-orbit-20261220')
read=lambda p:json.loads(Path(p).read_text())
sha=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
a=read(E/'authorization.json');w=Path(a['workspacePath']);r=read(E/'continuation-failure-reconciliation.json')
assert r['retryAuthorized'] is False and r['continueUnattemptedOnly'] is True
assert r['authorizationSha256']==sha(E/'authorization.json')
assert r['dispatchConsentSha256']==sha(E/'dispatch-consent.json')
assert len(r['authorizedTaskIds'])==r['maximumNewSessions']==73
assert sha(a['sourceConfigPath'])==a['sourceConfigSha256']
assert not (E/'dispatch-02.json').exists()
for n,h in read(E/'continuation-session-hashes.json').items():assert sha(w/'sessions'/n)==h
for p,h in read(E/'launcher/manifest.json')['files'].items():assert sha(p)==h
assert all(not (w/'sessions'/(i+'.plan.json')).exists() for i in r['authorizedTaskIds'])
node='/home/user/.nvm/versions/node/v24.22.3/bin/node'
args=[node,'--import','tsx','tools/exp-03-scoring/sessions.ts','run-batch',str(w/'export'),str(w/'sessions'),a['batchFilePath'],str(E/'continuation-failure-reconciliation.json'),str(E/'authorization.json')]
env=dict(os.environ);env['PATH']=str(Path(node).parent)+':'+env['PATH'];env['TMPDIR']=str((w/'runtime-tmp').resolve())
started=datetime.now(timezone.utc).isoformat()
with (E/'dispatch-02.log').open('x') as log:p=subprocess.run(args,env=env,stdout=log,stderr=subprocess.STDOUT)
with (E/'dispatch-02.json').open('x') as f:
 json.dump({'startedAt':started,'finishedAt':datetime.now(timezone.utc).isoformat(),'arguments':args,'exitCode':p.returncode,'logSha256':sha(E/'dispatch-02.log'),'authorizationSha256':sha(E/'authorization.json'),'dispatchConsentSha256':sha(E/'dispatch-consent.json'),'automaticRetry':False,'continueUnattemptedOnly':True,'maximumNewSessions':73},f,indent=2);f.write('\n')
print(json.dumps({'dispatchExitCode':p.returncode,'log':str(E/'dispatch-02.log')}))
raise SystemExit(p.returncode)
