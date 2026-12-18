import sys,subprocess,json,datetime
from pathlib import Path
name,action,*flags=sys.argv[1:]
d=Path('research/experiments/exp-03-main-v1/primary-retry-v1-20261218')
cmd=['/home/user/.nvm/versions/node/v24.22.3/bin/node','--import','tsx','tools/exp-03-primary-retry-v1/cli.ts',action,*flags]
suffix='json' if action=='preflight' else 'stdout.log'
start=datetime.datetime.now(datetime.timezone.utc).isoformat()
with (d/(name+'.'+suffix)).open('x') as out,(d/(name+'.stderr.log')).open('x') as err:
 result=subprocess.run(cmd,stdout=out,stderr=err)
record={'name':name,'command':cmd,'startedAt':start,'completedAt':datetime.datetime.now(datetime.timezone.utc).isoformat(),'exitCode':result.returncode,'stdout':name+'.'+suffix,'stderr':name+'.stderr.log'}
with (d/(name+'-command.json')).open('x') as f:json.dump(record,f,indent=2);f.write('\n')
print(json.dumps(record))
if result.returncode: print((d/(name+'.stderr.log')).read_text()[-4000:])
raise SystemExit(result.returncode)
