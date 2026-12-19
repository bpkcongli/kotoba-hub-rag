import hashlib,json,os,re,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag');os.chdir(ROOT)
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');E=B/'judge-batch-05-recovery-v2-20261219';W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-recovery-v2-20261219')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2);f.write('\n')
r=read(E/'receipt.json');v=read(E/'verification.json');q=read(E/'queue-state-after-recovery.json');checks=read('/tmp/exp03-judge05-recovery-v2-final-checks.json')
assert all(x==0 for x in checks.values()),checks
assert q['latestBatchReceiptSha256']==sha(E/'receipt.json')
assert q['recoveryMetadataSha256']==sha(W/'recovery.json')
assert sha(B/'queue-state.json')==sha(E/'queue-state-after-recovery.json')
assert r['auditSha256']==sha(r['auditPath'])
assert r['authorizationSha256']==sha(r['authorizationPath'])
for n,h in read(E/'launcher/manifest.json')['files'].items():
 if n.endswith('.ts') or n.endswith('.json'):assert sha(Path('tools/exp-03-scoring')/n)==h,n
for p,h in read(E/'historical-evidence-hashes.json').items():assert sha(p)==h,p
assigned=[Path(p) for p in ['PRD.md','ARCHITECTURE.md','TASK_BREAKDOWN.md','docs/research/EXP-03-human-review-results.md','docs/research/EXP-03-judge-batch-05-recovery-v2.md','tools/exp-03-scoring/README.md']]
links=0
for p in assigned:
 for target in re.findall(r'\]\(([^)]+)\)',p.read_text()):
  target=target.strip('<>').split('#')[0]
  if not target or '://' in target or target.startswith('mailto:'):continue
  assert (p.parent/target).exists(),f'Missing local link {p}: {target}'
  links+=1
operator=E/'operator';operator.mkdir()
for name in ['prepare','run','progress','finalize','document','seal']:
 shutil.copy2('/tmp/exp03-judge05-recovery-v2-'+name+'.py',operator/(name+'.py'))
shutil.copy2('/tmp/exp03-judge05-recovery-v2-final-checks.json',E/'documentation-checks.json')
scan=[p for p in E.rglob('*') if p.is_file()]
for i in read(E/'authorization.json')['authorizedTaskIds']:
 scan.extend(p for p in (W/'sessions').glob(i+'.*') if p.is_file())
secrets=[os.environ[k].encode() for k in ['ORBIT_API_KEY','OPENAI_API_KEY','CODEX_API_KEY'] if os.environ.get(k) and len(os.environ[k])>=8]
for p in scan:assert not any(s in p.read_bytes() for s in secrets),f'Secret value found in {p}'
v.update({'recordedAt':datetime.now(timezone.utc).isoformat(),'documentationChecks':checks,'documentationLocalLinksVerified':links,'secretValuesFound':False,'secretScanFiles':len(scan),'receiptAuditQueueBindingsVerified':True,'documentationEvidenceFiles':{str(p):sha(p) for p in assigned},'nextBatch':q['nextBatch'],'automaticDispatch':False})
(E/'verification.json').write_text(json.dumps(v,indent=2)+'\n')
manifest={'schemaVersion':'exp-03-judge-recovery-evidence-manifest-v1','recordedAt':datetime.now(timezone.utc).isoformat(),'files':{str(p):sha(p) for p in sorted(E.rglob('*')) if p.is_file()},'sessionArtifactHashes':read(r['auditPath'])['bindings']['sessionFiles'],'documentation':v['documentationEvidenceFiles']}
write(E/'evidence-manifest.json',manifest)
for p,h in manifest['files'].items():assert sha(p)==h,p
print(json.dumps({'status':r['status'],'evidenceFiles':len(manifest['files']),'sessionArtifactHashes':len(manifest['sessionArtifactHashes']),'localLinksVerified':links,'secretValuesFound':False,'nextBatch':q['nextBatch'],'automaticDispatch':False}))
