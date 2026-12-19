from pathlib import Path
import json
import subprocess

EVID = Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-18-recovery-v1-20261220')
node = '/home/user/.nvm/versions/node/v24.22.3/bin/node'
checks = [
    ('prettierCheckExitCode', [node, 'node_modules/prettier/bin/prettier.cjs', '--check', 'tools/exp-03-scoring']),
    ('gitDiffCheckExitCode', ['git', 'diff', '--check']),
]
results = {}

with (EVID / 'documentation-checks.log').open('x') as output:
    for name, arguments in checks:
        result = subprocess.run(arguments, stdout=output, stderr=subprocess.STDOUT)
        results[name] = result.returncode

with (EVID / 'documentation-checks.json').open('x') as output:
    json.dump(results, output, indent=2)
    output.write('\n')

print(json.dumps(results))
assert all(value == 0 for value in results.values())
