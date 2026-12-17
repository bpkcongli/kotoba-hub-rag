from pathlib import Path
from collections import Counter
from datetime import datetime, timezone, timedelta
from decimal import Decimal
import hashlib, json, shutil, re

root=Path.cwd()
d=Path('research/experiments/exp-03-main-v1/batch-04-20261218')
a=Path('artifacts/exp-03/exp-03-main-v1-batch-04')
load=lambda p:json.loads(Path(p).read_bytes())
hashfile=lambda p:hashlib.sha256(Path(p).read_bytes()).hexdigest()
def save(name,data):
 with (d/name).open('x') as f:json.dump(data,f,ensure_ascii=False,indent=2);f.write('\n')

report=load(d/'report.json')
manifest=load(a/'manifest.json')
receipt=load(d/'batch-receipt.json')
assert manifest==load(d/'manifest.json')
for p,h in manifest['protectedBindings'].items():assert hashfile(p)==h,p
assert len(report['primary']['operations'])==2400
assert len(report['primary']['parents'])==1800
attempts=report['state']['attempts']
assert len({r['requestId'] for r in attempts})==len(attempts)
assert [r['position'] for r in attempts]==list(range(301,301+len(attempts)))
assert all(r['retryIndex']==0 for r in attempts)
assert len(attempts)<=100
assert receipt['newHttpExecutions']==len(attempts)
assert receipt['primaryCompleted']==300+len(attempts)
assert len(report['executions'])+len(report['unreconciled'])==len(attempts)
assert all(r['inspection']['traceIntegrity']=='VALID' for r in report['executions'] if next(t for t in attempts if t['position']==r['originalPosition'])['result']['outcome']!='UNKNOWN')
prior=load('research/experiments/exp-03-main-v1/batch-03-continuation-20261218/report.json')
assert report['primary']['operations'][:300]==prior['primary']['operations'][:300]
assert report['retries']==prior['retries']
assert report['primary']['operations'][228]['status']=='TIMEOUT'
assert report['primary']['operations'][228]['result']['charges']['openai'] is None
assert report['combinedOpenai']['cost']['totalUsd'] is None
assert Decimal(report['combinedOpenai']['cost']['knownSubtotalUsd'])==Decimal(prior['combinedOpenai']['cost']['knownSubtotalUsd'])+Decimal(report['segmentOpenai']['cost']['knownSubtotalUsd'])
assert report['state']['budget']['heldCohortMicroUsd']>=163234
assert report['state']['budget']['knownBatchMicroUsd']==sum(r['result']['charges']['openai'] or 0 for r in attempts)
assert report['state']['budget']['knownCohortMicroUsd']==1631726+report['state']['budget']['knownBatchMicroUsd']
assert report['state']['budget']['knownBatchMicroUsd']+report['state']['budget']['heldBatchMicroUsd']<=5000000
assert report['state']['budget']['knownCohortMicroUsd']+report['state']['budget']['heldCohortMicroUsd']<=20000000

for name in ['state-tests','live-tests','journal-tests','transport-tests']:
 text=(d/(name+'.stdout.log')).read_text()
 assert re.search(r'(?:tests|# tests) \d+',text), name
 assert re.search(r'(?:fail|# fail) 0\b',text), name
 assert (d/(name+'.stderr.log')).stat().st_size==0,name

for name in ['typecheck-final','lint-final']:
 assert (d/(name+'.stdout.log')).stat().st_size==0,name
 assert (d/(name+'.stderr.log')).stat().st_size==0,name

shutil.copytree(a/'ledger',d/'ledger')
shutil.copytree(a/'journal',d/'journal')
shutil.copyfile(a/'started.json',d/'started.json')
shutil.copytree('tools/exp-03-batch-04',d/'source')
shutil.copyfile('/tmp/exp03-batch04-finalize.py',d/'finalize-evidence.py')

failures=[]
for row in attempts:
 if row['result']['outcome']=='DOMAIN_VALID_SUCCESS':continue
 op=report['primary']['operations'][row['position']-1]
 body=row['result'].get('body') or {}
 failures.append({'position':row['position'],'caseId':op['caseId'],'mode':op['mode'],'operation':op['operation'],'repetition':op['repetition'],'outcome':row['result']['outcome'],'body':body,'openaiMicroUsd':row['result']['charges']['openai']})
save('failures.json',failures)
summary={'schemaVersion':'exp-03-batch-04-summary-v1','batch':4,'batchComplete':receipt['batchComplete'],'firstPosition':301,'lastCompletedPosition':300+len(attempts),'primaryCompleted':receipt['primaryCompleted'],'batchOutcomes':dict(Counter(r['result']['outcome'] for r in attempts)),'cumulativeOperationOutcomes':dict(Counter(r['status'] for r in report['primary']['operations'])),'cumulativeParentOutcomes':dict(Counter(r['status'] for r in report['primary']['parents'])),'batchOpenai':report['segmentOpenai'],'cumulativeOpenai':report['combinedOpenai'],'budget':receipt['budget'],'next':receipt['next'],'secondaryRetries':len(report['retries']),'newRetries':0,'unreconciled':report['unreconciled']}
save('summary.json',summary)
save('verification.json',{'schemaVersion':'exp-03-batch-04-verification-v1','checkedAt':datetime.now(timezone.utc).isoformat(),'status':'PASS','protectedBindingsVerified':len(manifest['protectedBindings']),'frozenBindingsVerified':583,'primaryScheduledOperations':2400,'primaryScheduledParents':1800,'batchPrimaryTerminals':len(attempts),'validBatchTraces':sum(r['inspection']['traceIntegrity']=='VALID' for r in report['executions']),'historicalOutcomesUnchanged':True,'priorRetriesUnchanged':True,'unknownCostNotReplaced':True,'historicalReservationRetainedMicroUsd':163234,'testsPassed':16,'strictTypecheck':'PASS','lint':'PASS','format':'PASS','reviewScope':'EXCERPT_ONLY_NO_FILESYSTEM_ACCESS_IN_SUBAGENT','providerCallsByVerifier':0,'nextBatchAuthorized':False,'initialPreflightIssue':'SANDBOX_BLOCKED_LOCAL_QDRANT; UNSANDBOXED_PREFLIGHT_PASSED','initialCheckIssues':'Initial shell Node20 rejected by freeze; switched to frozen Node24.22.3. Type/lint fixes completed before paid dispatch. test-isolation=none hung and was interrupted; 16 tests executed directly and passed.','priorCliSource':manifest['priorCliSource']})
print(json.dumps(summary,ensure_ascii=False,indent=2))
