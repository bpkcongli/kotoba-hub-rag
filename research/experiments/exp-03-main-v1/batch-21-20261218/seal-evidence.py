from datetime import datetime, timezone
from pathlib import Path
import hashlib
import json
import shutil
import subprocess

DIRECTORY = Path('research/experiments/exp-03-main-v1/batch-21-20261218')
DOCUMENT = Path('docs/research/EXP-03-batch-21.md')


def hashfile(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def save(name: str, value: object) -> None:
    with (DIRECTORY / name).open('x', encoding='utf-8') as stream:
        json.dump(value, stream, ensure_ascii=False, indent=2)
        stream.write('\n')


with (DIRECTORY / 'diff-check.stdout.log').open('x') as stdout, (DIRECTORY / 'diff-check.stderr.log').open('x') as stderr:
    result = subprocess.run(['git', 'diff', '--check'], stdout=stdout, stderr=stderr)
assert result.returncode == 0

commands = [json.loads(path.read_text(encoding='utf-8')) for path in sorted(DIRECTORY.glob('*-command.json'))]
save('command-results.json', {
    'schemaVersion': 'exp-03-batch-21-command-results-v1',
    'prepare': {'command': ['/home/user/.nvm/versions/node/v24.22.3/bin/node', '--import', 'tsx', 'tools/exp-03-batch-21/cli.ts', 'prepare'], 'exitCode': 0, 'providerCalls': 0},
    'offlineCommands': 'offline-command-results.json',
    'supersededPrecheck': '../batch-21-precheck-20261218/precheck-note.json',
    'commands': commands,
    'finalize': {'command': ['python3', '/tmp/exp03-batch21-finalize.py'], 'exitCode': 0, 'providerCalls': 0},
    'diffCheck': {'command': ['git', 'diff', '--check'], 'exitCode': result.returncode, 'providerCalls': 0},
})
shutil.copyfile('/tmp/exp03-batch21-seal.py', DIRECTORY / 'seal-evidence.py')

manifest = json.loads((DIRECTORY / 'manifest.json').read_text(encoding='utf-8'))
for path, expected in manifest['protectedBindings'].items():
    assert hashfile(Path(path)) == expected, path
for path in Path('tools/exp-03-batch-21').iterdir():
    if path.is_file():
        assert hashfile(path) == hashfile(DIRECTORY / 'source' / path.name)

receipt = json.loads((DIRECTORY / 'batch-receipt.json').read_text(encoding='utf-8'))
files = {str(path.relative_to(DIRECTORY)): hashfile(path) for path in sorted(DIRECTORY.rglob('*')) if path.is_file() and path.name != 'evidence-manifest.json'}
external = {str(DOCUMENT.resolve()): hashfile(DOCUMENT)}
precheck = DIRECTORY.parent / 'batch-21-precheck-20261218'
for path in sorted(precheck.rglob('*')):
    if path.is_file():
        external[str(path.resolve())] = hashfile(path)
save('evidence-manifest.json', {
    'schemaVersion': 'exp-03-batch-21-evidence-v1',
    'createdAt': datetime.now(timezone.utc).isoformat(),
    'status': 'BATCH_21_COMPLETE' if receipt['batchComplete'] else 'BATCH_21_HOLD',
    'primaryCompleted': receipt['primaryCompleted'], 'files': files,
    'externalBindings': external,
})
sealed = json.loads((DIRECTORY / 'evidence-manifest.json').read_text(encoding='utf-8'))
for path, expected in sealed['files'].items():
    assert hashfile(DIRECTORY / path) == expected, path
for path, expected in sealed['externalBindings'].items():
    assert hashfile(Path(path)) == expected, path
print(json.dumps({'status': 'PASS', 'evidenceFilesVerified': len(files), 'externalBindingsVerified': len(external), 'primaryCompleted': receipt['primaryCompleted'], 'batchComplete': receipt['batchComplete']}))
