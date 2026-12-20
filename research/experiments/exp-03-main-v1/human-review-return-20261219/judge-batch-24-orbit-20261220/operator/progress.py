import collections
import json
from datetime import datetime, timezone
from pathlib import Path


base = Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-24-orbit-20261220')
auth = json.loads((base / 'authorization.json').read_text())
sessions = Path(auth['workspacePath']) / 'sessions'
results = []
active = []

for task_id in auth['authorizedTaskIds']:
    result_path = sessions / f'{task_id}.result.json'
    plan_path = sessions / f'{task_id}.plan.json'
    if result_path.exists():
        results.append(json.loads(result_path.read_text()))
    elif plan_path.exists():
        active.append(task_id)

print(json.dumps({'recordedAt': datetime.now(timezone.utc).isoformat(), 'terminal': len(results),
                  'statuses': dict(collections.Counter(row['status'] for row in results)),
                  'active': len(active), 'notDispatched': len(auth['authorizedTaskIds']) - len(results) - len(active)}))
