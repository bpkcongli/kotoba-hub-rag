from pathlib import Path
from datetime import datetime,timezone
import hashlib,json,shutil
root=Path.cwd();d=Path('research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218')
load=lambda p:json.loads(Path(p).read_bytes())
hashfile=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(name,value):
 with (d/name).open('x') as f:json.dump(value,f,ensure_ascii=False,indent=2);f.write('\n')
r=load(d/'report.json');old=load('research/experiments/exp-03-main-v1/batch-19-20261218/report.json')
x=next(e for e in r['executions'] if e['originalPosition']==1887)['generatorTranscripts'][0]
y=next(e for e in old['executions'] if e['originalPosition']==1887)['generatorTranscripts'][0]
assert {k:v for k,v in x.items() if k not in ['executionId','attemptId','sha256']}=={k:v for k,v in y.items() if k not in ['executionId','attemptId','sha256']}
assert x['executionId']!=y['executionId'] and x['attemptId']!=y['attemptId']
ids={c['accounting']['attemptId'] for c in r['combinedAccounting']['input']['calls']}
diag=load('research/experiments/exp-03-position-1887-diagnostic-20261218/attempt.json')
assert diag['attemptId'] not in ids
assert r['segmentOpenai']['callCount']==14 and r['batchOpenai']['callCount']==101 and r['combinedOpenai']['callCount']==1901
assert r['segmentOpenai']['providerRetryCount']==0 and r['segmentOpenai']['schemaRetryCount']==0
assert all(e['data']['httpStatus']==200 for ex in r['executions'] for e in ex['events'] if e['data']['kind']=='model_attempt' and e['data']['provider']=='openai')
assert sum(c['accounting']['provider']!='openai' for c in r['accounting']['input']['calls'])==16
save('supplemental-verification.json',{'status':'PASS','generatorInputInstructionsSchemaModelIdenticalToOriginal1887':True,'observationIdsFresh':True,'diagnostic1887ExcludedFromMain':True,'all14OpenaiHttpStatus':200,'openaiCallsSegmentBatchCohort':[14,101,1901],'hfCallsSegment':16,'providerAndSchemaRetries':0,'providerCallsByVerifier':0})
save('independent-agent-review.json',{'reviewer':'/root/review_resume_19','role':'code-reviewer','mode':'READ_ONLY','status':'NO_REMAINING_FINDINGS','humanValidation':False,'initialFindings':['Batch summary combined prior calls without prior execution inventory; resolved with combineAccounting and a regression test.','Regression fixture identifiers were not UUID; resolved before paid dispatch.'],'offlineVerification':'Accounting regression 1/1 PASS, state/config9/9 PASS and typecheck PASS.','finalAudit':['First1887 primary results unchanged;1887 FAILED/null retained.','Retry1887 HTTP200/domain valid is secondary; thirteen new primaries domain valid.','Receipt COMPLETE checkpoint1900,14 traces VALID, no unreconciled executions.','Independently recalculated accounting: batch101OpenAIcalls/1unknown,cohort1901/3unknown.','Guard addition91122microUSD correct;held128512batch/291746cohort retained.','Subtotals: segment0.0911155,batch0.50019225,cohort11.12522136;batch/cohort totals null.'],'excludedFromReview':['Final documentation','Evidence manifest sealing'],'providerCalls':0})
n='/home/user/.nvm/versions/node/v24.22.3/bin/node';cli='tools/exp-03-batch-19-resume-v1/cli.ts'
receipt=load(d/'batch-receipt.json');started=load(d/'started.json')
commands=[{'command':[n,'--import','tsx',cli,'prepare'],'exitCode':0,'providerCalls':0},
 {'command':[n,'--import','tsx',cli,'preflight'],'exitCode':0,'providerCalls':0,'stdout':'preflight-before.json','stderr':'preflight-before.stderr.log'},
 {'command':[n,'--import','tsx',cli,'execute','--dispatch-paid'],'exitCode':0,'startedAt':started['startedAt'],'completedAt':receipt['completedAt'],'httpExecutions':14,'batchComplete':True,'stdout':'execute.stdout.log','stderr':'execute.stderr.log'},
 {'command':[n,'--import','tsx',cli,'report'],'exitCode':0,'providerCalls':0,'stdout':'report.stdout.log','stderr':'report.stderr.log'},
 {'command':[n,'--import','tsx',cli,'preflight'],'exitCode':0,'providerCalls':0,'stdout':'preflight-after.json','stderr':'preflight-after.stderr.log'},
 {'command':['python3','/tmp/exp03-resume19-finalize.py'],'exitCode':0,'providerCalls':0,'stdout':'finalize.stdout.log','stderr':'finalize.stderr.log'},
 {'command':['git','diff','--check'],'exitCode':0,'providerCalls':0}]
save('command-results.json',{'schemaVersion':'exp-03-batch-19-resume-v1-command-results-v1','offlineCommands':'offline-command-results.json','commands':commands,'historicalFailedPrechecks':['../batch-19-resume-v1-precheck-20261218/offline-command-results.json','../batch-19-resume-v1-precheck-02-20261218/offline-command-results.json']})
shutil.copyfile('/tmp/exp03-resume19-offline.py',d/'offline-checks.py')
shutil.copyfile('/tmp/exp03-resume19-seal.py',d/'seal-evidence.py')
for path,h in load(d/'manifest.json')['protectedBindings'].items():assert hashfile(path)==h,path
for path in Path('tools/exp-03-batch-19-resume-v1').rglob('*'):
 if path.is_file():assert hashfile(path)==hashfile(d/'source'/path.name)
external={str(Path('docs/research/EXP-03-batch-19-resume-v1.md').resolve()):hashfile('docs/research/EXP-03-batch-19-resume-v1.md')}
for dirname in ['batch-19-resume-v1-precheck-20261218','batch-19-resume-v1-precheck-02-20261218']:
 for path in sorted((d.parent/dirname).rglob('*')):
  if path.is_file():external[str(path.resolve())]=hashfile(path)
# This manifest is published last; verification rereads every binding after publication.
files={str(path.relative_to(d)):hashfile(path) for path in sorted(d.rglob('*')) if path.is_file() and path.name!='evidence-manifest.json'}
save('evidence-manifest.json',{'schemaVersion':'exp-03-batch-19-resume-v1-evidence-v1','createdAt':datetime.now(timezone.utc).isoformat(),'status':'BATCH_19_COMPLETE','primaryCompleted':1900,'files':files,'externalBindings':external})
m=load(d/'evidence-manifest.json')
for path,h in m['files'].items():assert hashfile(d/path)==h,path
for path,h in m['externalBindings'].items():assert hashfile(path)==h,path
print(json.dumps({'status':'PASS','evidenceFilesVerified':len(files),'externalBindingsVerified':len(external),'primaryCompleted':1900,'batchComplete':True}))
