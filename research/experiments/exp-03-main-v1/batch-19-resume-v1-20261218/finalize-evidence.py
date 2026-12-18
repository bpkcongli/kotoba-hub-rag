from pathlib import Path
from collections import Counter
from datetime import datetime,timezone
from decimal import Decimal
import hashlib,json,shutil,re

root=Path.cwd()
d=Path('research/experiments/exp-03-main-v1/batch-19-resume-v1-20261218')
a=Path('artifacts/exp-03/exp-03-main-v1-batch-19-resume-v1')
p=Path('research/experiments/exp-03-main-v1/batch-19-20261218')
load=lambda p:json.loads(Path(p).read_bytes())
hashfile=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(name,value):
 with (d/name).open('x') as f:
  json.dump(value,f,indent=2,ensure_ascii=False);f.write('\n')
r=load(d/'report.json');old=load(p/'report.json');m=load(a/'manifest.json');receipt=load(d/'batch-receipt.json')
assert m==load(d/'manifest.json')
for path,h in m['protectedBindings'].items(): assert hashfile(path)==h,path
ops=r['primary']['operations'];parents=r['primary']['parents'];attempts=r['state']['attempts']
assert len(ops)==2400 and len(parents)==1800
assert ops[:1887]==old['primary']['operations'][:1887]
assert ops[1900:]==old['primary']['operations'][1900:]
assert ops[1886]['status']=='FAILED' and ops[1886]['result']['charges']['openai'] is None
assert ops[228]['status']=='TIMEOUT' and ops[228]['result']['charges']['openai'] is None
assert [(t['position'],t['retryIndex']) for t in attempts]==[(1887,1)]+[(i,0) for i in range(1888,1901)]
assert len({t['requestId'] for t in attempts})==14
assert attempts[0]['requestId']!=ops[1886]['requestId']
assert attempts[0]['result']['outcome']=='DOMAIN_VALID_SUCCESS'
assert len(r['retries'])==len(old['retries'])+1
assert r['retries'][:-1]==old['retries']
retry=r['retries'][-1]
assert retry['requestId']==attempts[0]['requestId']
assert retry['originalRequestId']==ops[1886]['requestId']
assert retry['analysisRole']=='SECONDARY_POST_RETRY_NOT_PRIMARY_REPLACEMENT'
assert retry['executionId']
assert receipt['newHttpExecutions']==14 and receipt['newPrimaryExecutions']==13 and receipt['newOperationalRetries']==1
assert receipt['primaryCompleted']==1900 and receipt['priorBatchHttpExecutions']==87
assert receipt['batchComplete'] is True and receipt['next']=={'kind':'COMPLETE'}
assert all(t['result']['charges']['openai'] is not None for t in attempts)
assert r['state']['pending'] is None and not r['unreconciled']
assert not r['accounting']['unaccountedAttemptIds']
assert len(r['executions'])==14
assert all(e['inspection']['traceIntegrity']=='VALID' for e in r['executions'])
assert all(ops[t['position']-1]['result']==t['result'] for t in attempts if t['retryIndex']==0)
newcost=sum(t['result']['charges']['openai'] for t in attempts)
b=receipt['budget'];assert b==r['state']['budget']
assert b['knownBatchMicroUsd']==409100+newcost
assert b['knownCohortMicroUsd']==11034801+newcost
assert b['heldBatchMicroUsd']==128512 and b['heldCohortMicroUsd']==291746
assert b['knownBatchMicroUsd']+b['heldBatchMicroUsd']<=5000000
assert b['knownCohortMicroUsd']+b['heldCohortMicroUsd']<=20000000
assert r['segmentOpenai']['cost']['unknownComponents']==0
assert r['batchOpenai']['cost']['unknownComponents']==1
assert r['combinedOpenai']['cost']['unknownComponents']==3
assert r['batchOpenai']['cost']['totalUsd'] is None and r['combinedOpenai']['cost']['totalUsd'] is None
assert Decimal(r['batchOpenai']['cost']['knownSubtotalUsd'])==Decimal(old['segmentOpenai']['cost']['knownSubtotalUsd'])+Decimal(r['segmentOpenai']['cost']['knownSubtotalUsd'])
assert Decimal(r['combinedOpenai']['cost']['knownSubtotalUsd'])==Decimal(old['combinedOpenai']['cost']['knownSubtotalUsd'])+Decimal(r['segmentOpenai']['cost']['knownSubtotalUsd'])
for field in ['calls','executions','parents','resources']:
 assert r['combinedAccounting']['input'][field]==old['combinedAccounting']['input'][field]+r['accounting']['input'][field]
# Diagnostic request evidence is isolated from the main accounting inventory.
oldids={x['accounting']['attemptId'] for x in old['combinedAccounting']['input']['calls']}
newids={x['accounting']['attemptId'] for x in r['accounting']['input']['calls']}
assert not (oldids & newids)
assert len(newids)==len(r['accounting']['input']['calls'])
# The retry input changes only request correlation and fresh observation identifiers.
prior_execution=next(e for e in old['executions'] if e['originalPosition']==1887)
current_execution=next(e for e in r['executions'] if e['originalPosition']==1887)
assert current_execution['inspection']['correlation']['requestId']==retry['requestId']
assert current_execution['inspection']['correlation']['executionId']!=prior_execution['inspection']['correlation']['executionId']
provider=[e['data'] for e in current_execution['events'] if e['data']['kind']=='model_attempt' and e['data']['provider']=='openai']
assert len(provider)==1 and provider[0]['httpStatus']==200
before=load(d/'preflight-before.json');after=load(d/'preflight-after.json')
assert before['next']=={'kind':'DISPATCH','position':1887,'retryIndex':1}
assert after['next']==receipt['next'] and after['budget']==b
assert before['index']==after['index']
assert before['index']['pointCount']==394 and before['index']['retrievalProfile']=='DENSE'
for c in [before,after]:
 assert c['providerCalls']==0 and c['readinessHttpStatus']==200
 assert c['frozenPackage']['authoritativeContentBindingsVerified']==583
config=load(d/'server-config.json');priorconfig=load(p/'server-config.json')
config['app']['observationDirectory']=priorconfig['app']['observationDirectory']
assert config==priorconfig
checks=load(d/'offline-command-results.json')
assert all(c['exitCode']==0 and c['providerCalls']==0 for c in checks)
tests={'state-tests':5,'live-tests':4,'accounting-tests':1,'journal-tests':6,'retry-request-tests':1,'transport-tests':1}
for name,count in tests.items():
 text=(d/(name+'.stdout.log')).read_text()
 assert re.search(r'(?:tests|# tests) '+str(count)+r'\b',text),name
 assert re.search(r'(?:fail|# fail) 0\b',text),name
for name in ['typecheck','lint','format',*tests,'execute','report','preflight-before','preflight-after']:
 assert (d/(name+'.stderr.log')).stat().st_size==0,name
assert 'All matched files use Prettier code style!' in (d/'format.stdout.log').read_text()
assert r['providerCallsByReporter']==0
for name in ['ledger','journal']: shutil.copytree(a/name,d/name)
shutil.copyfile(a/'started.json',d/'started.json')
shutil.copytree('tools/exp-03-batch-19-resume-v1',d/'source')
shutil.copyfile('/tmp/exp03-resume19-finalize.py',d/'finalize-evidence.py')
failures=[{'position':t['position'],'retryIndex':t['retryIndex'],'result':t['result']} for t in attempts if t['result']['outcome']!='DOMAIN_VALID_SUCCESS']
save('failures.json',failures)
save('retry-results.json',{'originalPosition':1887,'originalPrimaryStatus':'FAILED','originalOpenaiCost':None,'retry':retry,'openaiProviderHttpStatus':provider[0]['httpStatus'],'primaryOutcomeReplaced':False})
summary={'schemaVersion':'exp-03-batch-19-resume-v1-summary-v1','batch':19,'batchComplete':True,'primaryCompleted':1900,'remainingPrimaryOperations':500,'newHttpExecutions':14,'newPrimaryExecutions':13,'newOperationalRetries':1,'batchHttpExecutions':101,'batchPrimaryOperations':100,'segmentOutcomes':dict(Counter(t['result']['outcome'] for t in attempts)),'batchPrimaryOutcomes':dict(Counter(t['status'] for t in ops[1800:1900])),'cumulativeOperationOutcomes':dict(Counter(t['status'] for t in ops)),'cumulativeParentOutcomes':dict(Counter(t['status'] for t in parents)),'segmentOpenai':r['segmentOpenai'],'batchOpenai':r['batchOpenai'],'cumulativeOpenai':r['combinedOpenai'],'budget':b,'next':receipt['next'],'secondaryRetries':len(r['retries']),'nextBatchAuthorized':False}
save('summary.json',summary)
save('verification.json',{'schemaVersion':'exp-03-batch-19-resume-v1-verification-v1','checkedAt':datetime.now(timezone.utc).isoformat(),'status':'PASS','protectedBindingsVerified':len(m['protectedBindings']),'frozenBindingsVerified':583,'primaryScheduledOperations':2400,'primaryScheduledParents':1800,'newPrimaryTerminals':13,'validNewTraces':14,'historicalFirst1887OutcomesUnchanged':True,'priorRetriesUnchanged':True,'unknownCostNotReplaced':True,'historicalReservationRetainedMicroUsd':291746,'testsPassed':18,'strictTypecheck':'PASS','lint':'PASS','format':'PASS','independentAgentReview':'PASS_AFTER_REPORTING_FIX','humanValidationClaimed':False,'providerCallsByVerifier':0,'nextBatchAuthorized':False})
print(json.dumps(summary,indent=2))
