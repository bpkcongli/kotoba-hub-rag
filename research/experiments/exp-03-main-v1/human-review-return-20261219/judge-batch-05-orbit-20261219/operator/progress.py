import collections,json
from pathlib import Path
from datetime import datetime,timezone
BASE=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219')
WORK=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-orbit-20261219/sessions')
a=json.loads((BASE/'authorization.json').read_text()); ids=a['authorizedTaskIds']
r=[json.loads((WORK/(i+'.result.json')).read_text()) for i in ids if (WORK/(i+'.result.json')).exists()]
active=[i for i in ids if (WORK/(i+'.plan.json')).exists() and not (WORK/(i+'.result.json')).exists()]
print(json.dumps({'at':datetime.now(timezone.utc).isoformat(),'terminal':len(r),'statuses':dict(collections.Counter(x['status'] for x in r)),'active':len(active),'notExecuted':len(ids)-len(r)-len(active),'dispatchFinished':(BASE/'dispatch-01.json').exists(),'failed':[{'taskId':v['taskId'],'status':v['status'],'exitCode':v['exitCode'],'strictImportError':v['strictImportError'],'timedOut':v['timedOut'],'completedTurns':v['completedTurns'],'errorEvents':v['errorEvents']} for v in r if v['status']!='SCORED_PENDING_STRICT_IMPORT']}))
