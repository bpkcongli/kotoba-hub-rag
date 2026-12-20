import hashlib
import json
import shutil
import sys
from datetime import datetime, timezone
from pathlib import Path


base = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
evidence = base / sys.argv[1]
auth = json.loads((evidence / 'authorization.json').read_text())
sessions = Path(auth['workspacePath']) / 'sessions'
fields = ['input_tokens', 'cached_input_tokens', 'cache_write_input_tokens', 'output_tokens', 'reasoning_output_tokens']
rows = []

for task_id in auth['authorizedTaskIds']:
    path = sessions / f'{task_id}.result.json'
    result = json.loads(path.read_text())
    usage = result['observedCliUsage']
    if usage is not None:
        for field in fields:
            assert type(usage[field]) is int and usage[field] >= 0
        assert usage['cached_input_tokens'] + usage['cache_write_input_tokens'] <= usage['input_tokens']
        assert usage['reasoning_output_tokens'] <= usage['output_tokens']

    rows.append({'taskId': task_id, 'sessionReference': result['sessionReference'],
                 'resultPath': str(path), 'resultSha256': hashlib.sha256(path.read_bytes()).hexdigest(),
                 'observedCliUsage': usage})

available = [row['observedCliUsage'] for row in rows if row['observedCliUsage'] is not None]
summary = {'schemaVersion': 'exp-03-observed-cli-usage-summary-v1',
           'recordedAt': datetime.now(timezone.utc).isoformat(), 'task': 'EXP-03', 'batch': auth['batch'],
           'scope': 'Actual sessions from this authorization only; baseline copies and prior attempts excluded.',
           'source': 'Codex turn.completed.usage; raw client observation, not verified Orbit invoice or billable usage.',
           'actualSessions': len(rows), 'sessionsWithObservedCliUsage': len(available),
           'sessionsWithoutObservedCliUsage': len(rows) - len(available),
           'coverage': len(available) / len(rows),
           'observedKnownSubtotal': {field: sum(usage[field] for usage in available) for field in fields},
           'completeForAuthorizedSessions': len(available) == len(rows),
           'subsetAccounting': 'Cached/cache-write tokens are subsets of input; reasoning tokens are a subset of output. Do not add them to their parent totals.',
           'verifiedProviderBillableUsage': None, 'costUsd': None, 'priceVersion': None,
           'additionalProviderCalls': 0, 'rows': rows}

with (evidence / 'observed-cli-usage.json').open('x') as output:
    json.dump(summary, output, indent=2)
    output.write('\n')
if Path(__file__).resolve() != (evidence / 'operator/collect-observed-usage.py').resolve():
    shutil.copy2(Path(__file__), evidence / 'operator/collect-observed-usage.py')
print(json.dumps({key: summary[key] for key in ['actualSessions', 'sessionsWithObservedCliUsage', 'observedKnownSubtotal', 'costUsd']}))
