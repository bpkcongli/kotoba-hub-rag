import hashlib,json,os,re,shutil
from pathlib import Path
from datetime import datetime,timezone
B=Path('research/experiments/exp-03-main-v1/human-review-return-20261219');E=B/'judge-batch-10-orbit-20261220';W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch10-orbit-20261220')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2);f.write('\n')
initial=read(E/'evidence-manifest.json')
for p,h in initial['files'].items():assert sha(p)==h,p
assert sha(E/'authorization.json')==read(E/'dispatch-consent.json')['authorizationSha256']
for n,h in read(E/'continuation-session-hashes.json').items():assert sha(W/'sessions'/n)==h,n
r=read(E/'receipt.json');v=read(E/'final-verification.json');q=read(E/'queue-state-after-batch-10.json');checks=read(E/'documentation-checks.json')
assert all(x==0 for x in checks.values()),checks
assert q['latestBatchReceiptSha256']==sha(E/'receipt.json')
assert sha(B/'queue-state.json')==sha(E/'queue-state-after-batch-10.json')
assert r['auditSha256']==sha(r['auditPath'])
assert r['authorizationSha256']==sha(r['authorizationPath'])
for p,h in read(E/'launcher/manifest.json')['files'].items():
 if Path(p).suffix in ['.ts','.json','.mjs']:assert sha(p)==h,p
for p,h in read(E/'workspace-manifest.json')['historicalEvidenceFiles'].items():assert sha(p)==h,p
assigned=[Path(p) for p in ['PRD.md','ARCHITECTURE.md','TASK_BREAKDOWN.md','docs/research/EXP-03-human-review-results.md','docs/research/EXP-03-judge-batch-10.md','tools/exp-03-scoring/README.md']]
links=0
for p in assigned:
 for target in re.findall(r'\]\(([^)]+)\)',p.read_text()):
  target=target.strip('<>').split('#')[0]
  if not target or '://' in target or target.startswith('mailto:'):continue
  assert (p.parent/target).exists(),f'Missing local link {p}: {target}'
  links+=1
scan=[p for p in E.rglob('*') if p.is_file()]
for i in read(E/'authorization.json')['authorizedTaskIds']:
 scan.extend(p for p in (W/'sessions').glob(i+'.*') if p.is_file())
secrets=[os.environ[k].encode() for k in ['ORBIT_API_KEY','OPENAI_API_KEY','CODEX_API_KEY'] if os.environ.get(k) and len(os.environ[k])>=8]
for p in scan:assert not any(s in p.read_bytes() for s in secrets),f'Secret value found in {p}'
v.update({'recordedAt':datetime.now(timezone.utc).isoformat(),'documentationChecks':checks,'documentationLocalLinksVerified':links,'secretValuesFound':False,'secretScanFiles':len(scan),'receiptAuditQueueBindingsVerified':True,'documentationEvidenceFiles':{str(p):sha(p) for p in assigned},'nextBatch':q['nextBatch'],'automaticDispatch':False,'dispatchConsentSha256':sha(E/'dispatch-consent.json'),'initialPreDispatchEvidenceBindingsVerified':len(initial['files']),'continuationArtifactsVerifiedUnchanged':len(read(E/'continuation-session-hashes.json'))})
(E/'final-verification.json').write_text(json.dumps(v,indent=2)+'\n')
manifest={'schemaVersion':'exp-03-judge-batch-evidence-manifest-v1','recordedAt':datetime.now(timezone.utc).isoformat(),'files':{str(p):sha(p) for p in sorted(E.rglob('*')) if p.is_file()},'sessionArtifactHashes':read(r['auditPath'])['bindings']['sessionFiles'],'documentation':v['documentationEvidenceFiles']}
write(E/'completion-evidence-manifest.json',manifest)
for p,h in manifest['files'].items():assert sha(p)==h,p
print(json.dumps({'status':r['status'],'evidenceFiles':len(manifest['files']),'sessionArtifactHashes':len(manifest['sessionArtifactHashes']),'localLinksVerified':links,'secretValuesFound':False,'nextBatch':q['nextBatch'],'automaticDispatch':False,'dispatchConsentSha256':sha(E/'dispatch-consent.json'),'initialPreDispatchEvidenceBindingsVerified':len(initial['files']),'continuationArtifactsVerifiedUnchanged':len(read(E/'continuation-session-hashes.json'))}))
