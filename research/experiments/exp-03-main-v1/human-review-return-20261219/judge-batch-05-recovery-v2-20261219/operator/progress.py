import collections,json
from pathlib import Path
from datetime import datetime,timezone
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-recovery-v2-20261219');W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-recovery-v2-20261219/sessions')
a=json.loads((E/'authorization.json').read_text());ids=a['authorizedTaskIds'];retry=a['manualRetry']['originalResults']
r=[json.loads((W/(i+'.result.json')).read_text()) for i in ids if (W/(i+'.result.json')).exists()];active=[i for i in ids if (W/(i+'.plan.json')).exists() and not (W/(i+'.result.json')).exists()]
print(json.dumps({'at':datetime.now(timezone.utc).isoformat(),'newTerminal':len(r),'statuses':dict(collections.Counter(v['status'] for v in r)),'manualRetriesFinished':sum(v['taskId'] in retry for v in r),'firstAttemptsFinished':sum(v['taskId'] not in retry for v in r),'active':len(active),'notExecuted':26-len(r)-len(active),'dispatchFinished':(E/'dispatch-01.json').exists(),'failed':[{'taskId':v['taskId'],'status':v['status'],'exitCode':v['exitCode'],'timedOut':v['timedOut'],'strictImportError':v['strictImportError']} for v in r if v['status']!='SCORED_PENDING_STRICT_IMPORT']}))
