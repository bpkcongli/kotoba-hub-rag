from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import json
import os
import subprocess

base = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
evidence = base / 'judge-batch-18-recovery-v1-20261220'
prior = json.loads((base / 'judge-batch-17-orbit-20261220/test-checks.json').read_text())
env = dict(os.environ)
env['PATH'] = '/home/user/.nvm/versions/node/v24.22.3/bin:' + env['PATH']

def run(check: dict) -> tuple[dict, str]:
    result = subprocess.run(check['arguments'], env=env, text=True, stdout=subprocess.PIPE, stderr=subprocess.STDOUT)
    return {'arguments': check['arguments'], 'exitCode': result.returncode}, result.stdout

with ThreadPoolExecutor(max_workers=4) as executor:
    completed = list(executor.map(run, prior))

with (evidence / 'test-checks.json').open('x') as output:
    json.dump([record for record, log in completed], output, indent=2)
    output.write('\n')
with (evidence / 'tests.log').open('x') as output:
    for record, log in completed:
        output.write(json.dumps(record) + '\n' + log + '\n')

print(json.dumps({'checks': len(completed), 'exitCodes': [record['exitCode'] for record, log in completed]}))
assert all(record['exitCode'] == 0 for record, log in completed)
