import subprocess,json,concurrent.futures,datetime
from pathlib import Path
n='/home/user/.nvm/versions/node/v24.22.3/bin/node'
p='tools/exp-03-primary-retry-v1'
d=Path('research/experiments/exp-03-main-v1/primary-retry-v1-20261218')
commands={'typecheck':[n,'node_modules/typescript/bin/tsc','-p',p+'/tsconfig.json','--noEmit'],'lint':[n,'node_modules/eslint/bin/eslint.js','--config',p+'/eslint.config.mjs',*map(str,sorted(Path(p).glob('*.ts')))],'format':[n,'node_modules/prettier/bin/prettier.cjs','--check',p]}
for name,path in [('state-tests',p+'/state.test.ts'),('projection-tests',p+'/projection.test.ts'),('request-tests','tools/exp-03-resume-v1/request.test.ts'),('live-tests',p+'/live.test.ts'),('accounting-tests','tools/exp-03-batch-19-resume-v1/accounting.test.ts'),('journal-tests','tools/exp-03-resume-v1/journal.test.ts'),('transport-tests','tools/exp-03/transport.test.ts')]:
 commands[name]=[n,'--import','tsx',path]
def run(item):
 name,cmd=item
 start=datetime.datetime.now(datetime.timezone.utc).isoformat()
 with (d/(name+'.stdout.log')).open('x') as out,(d/(name+'.stderr.log')).open('x') as err:
  r=subprocess.run(cmd,stdout=out,stderr=err)
 return {'name':name,'command':cmd,'startedAt':start,'exitCode':r.returncode,'providerCalls':0}
with concurrent.futures.ThreadPoolExecutor(max_workers=4) as e: results=list(e.map(run,commands.items()))
with (d/'offline-command-results.json').open('x') as f:json.dump(results,f,indent=2);f.write('\n')
print(json.dumps(results,indent=2))
raise SystemExit(int(any(r['exitCode'] for r in results)))
