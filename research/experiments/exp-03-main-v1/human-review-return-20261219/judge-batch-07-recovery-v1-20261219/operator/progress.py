from pathlib import Path
import json,collections
b=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');e=b/'judge-batch-07-recovery-v1-20261219'
a=json.loads((e/'authorization.json').read_text());w=Path(a['workspacePath'])/'sessions'
rows=[json.loads((w/(i+'.result.json')).read_text()) for i in a['authorizedTaskIds'] if (w/(i+'.result.json')).exists()]
print(json.dumps({'terminal':len(rows),'active':sum((w/(i+'.plan.json')).exists() and not (w/(i+'.result.json')).exists() for i in a['authorizedTaskIds']),'statuses':dict(collections.Counter(r['status'] for r in rows)),'latestFinishedAt':max((r['finishedAt'] for r in rows),default=None)}))
for r in rows:
 if r['status']!='SCORED_PENDING_STRICT_IMPORT':print(json.dumps({k:r.get(k) for k in ['taskId','status','exitCode','timedOut','strictImportError','errorEvents','completedTurns','sessionReference']}))
