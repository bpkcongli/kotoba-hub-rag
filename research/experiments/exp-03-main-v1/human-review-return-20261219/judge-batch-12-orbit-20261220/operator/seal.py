import hashlib
import json
import os
import re
from datetime import datetime, timezone
from pathlib import Path

B = Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
E = B / 'judge-batch-12-orbit-20261220'
W = Path('artifacts/exp-03/exp-03-main-v1-scoring-batch12-orbit-20261220')

def sha(p):
    return hashlib.sha256(Path(p).read_bytes()).hexdigest()

def read(p):
    return json.loads(Path(p).read_text())

def write(p, value):
    with Path(p).open('x') as f:
        json.dump(value, f, indent=2)
        f.write('\n')

r = read(E / 'receipt.json')
v = read(E / 'verification.json')
q = read(E / 'queue-state-after-batch-12.json')
checks = read(E / 'documentation-checks.json')
assert all(value == 0 for value in checks.values())
assert q['latestBatchReceiptSha256'] == sha(E / 'receipt.json')
assert sha(B / 'queue-state.json') == sha(E / 'queue-state-after-batch-12.json')
assert r['auditSha256'] == sha(r['auditPath'])
assert r['authorizationSha256'] == sha(r['authorizationPath'])
assert read(E / 'dispatch-consent.json')['authorizationSha256'] == sha(E / 'authorization.json')
for p, expected in read(E / 'launcher/manifest.json')['files'].items():
    if Path(p).suffix in ['.ts', '.json', '.mjs']:
        assert sha(p) == expected, p
for p, expected in read(E / 'workspace-manifest.json')['historicalEvidenceFiles'].items():
    assert sha(p) == expected, p
for p, expected in read(r['auditPath'])['bindings']['sessionFiles'].items():
    assert sha(p) == expected, p
assigned = [Path(p) for p in ['PRD.md', 'ARCHITECTURE.md', 'TASK_BREAKDOWN.md', 'docs/research/EXP-03-human-review-results.md', 'docs/research/EXP-03-judge-batch-12.md', 'tools/exp-03-scoring/README.md']]
links = 0
deferred = []
for p in assigned:
    for target in re.findall(r'\]\(([^)]+)\)', p.read_text()):
        target = target.strip('<>').split('#')[0]
        if not target or '://' in target or target.startswith('mailto:'):
            continue
        destination = (p.parent / target).resolve()
        if destination == (E / 'final-verification.json').resolve():
            deferred.append(destination)
        else:
            assert destination.exists(), (p, target)
        links += 1
scan = [p for p in E.rglob('*') if p.is_file()]
for task_id in read(E / 'authorization.json')['authorizedTaskIds']:
    scan.extend(p for p in (W / 'sessions').glob(task_id + '.*') if p.is_file())
secrets = [os.environ[k].encode() for k in ['ORBIT_API_KEY', 'OPENAI_API_KEY', 'CODEX_API_KEY'] if os.environ.get(k) and len(os.environ[k]) >= 8]
for p in scan:
    assert not any(secret in p.read_bytes() for secret in secrets), ('Secret value found', p)
v.update({'recordedAt': datetime.now(timezone.utc).isoformat(), 'testCountPassedBeforeDispatch': 25, 'documentationChecks': checks, 'documentationLocalLinksVerified': links, 'secretValuesFound': False, 'secretScanFiles': len(scan), 'documentationEvidenceFiles': {str(p): sha(p) for p in assigned}, 'dispatchConsentSha256': sha(E / 'dispatch-consent.json'), 'independentRepositoryReviewPerformed': False, 'independentReviewLimitation': 'Subagent reviewer reported no filesystem or terminal tools. Main agent verified source, behavior tests, authorization scope and artifact bindings directly; independent repository review was not performed.'})
write(E / 'final-verification.json', v)
assert all(p.exists() for p in deferred)
manifest = {'schemaVersion': 'exp-03-judge-batch-evidence-manifest-v1', 'recordedAt': datetime.now(timezone.utc).isoformat(), 'files': {str(p): sha(p) for p in sorted(E.rglob('*')) if p.is_file()}, 'sessionArtifactHashes': read(r['auditPath'])['bindings']['sessionFiles'], 'documentation': v['documentationEvidenceFiles']}
write(E / 'completion-evidence-manifest.json', manifest)
for p, expected in manifest['files'].items():
    assert sha(p) == expected, p
print(json.dumps({'status': r['status'], 'evidenceFiles': len(manifest['files']), 'sessionArtifactHashes': len(manifest['sessionArtifactHashes']), 'localLinksVerified': links, 'secretValuesFound': False, 'nextBatch': q['nextBatch'], 'automaticDispatch': False}))
