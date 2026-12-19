import hashlib,json,os,re,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag'); os.chdir(ROOT)
E=Path('research/experiments/exp-03-main-v1/human-review-return-20261219/judge-batch-05-orbit-20261219')
W=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-orbit-20261219')
def sha(p):return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p):return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f:json.dump(v,f,indent=2);f.write('\n')
r=read(E/'receipt.json'); v=read(E/'verification.json'); q=read(E/'queue-state-after-batch-05.json')
assert sha(BASE:=E.parent/'queue-state.json')==sha(E/'queue-state-after-batch-05.json')
assert q['latestBatchReceiptSha256']==sha(E/'receipt.json')
assert r['auditSha256']==sha(r['auditPath'])
assert r['authorizationSha256']==sha(r['authorizationPath'])
assert q['reconciliationSha256']==sha(q['reconciliationPath'])
for p,d in read(E/'launcher/manifest.json')['files'].items():
 if p.endswith('.ts') or p.endswith('.json'): assert sha(p)==d,p
checks=read('/tmp/exp03-judge05-final-checks.json')
assert all(n==0 for n in checks.values()),checks
assigned=[Path(p) for p in ['PRD.md','ARCHITECTURE.md','TASK_BREAKDOWN.md','docs/research/EXP-03-human-review-results.md','docs/research/EXP-03-judge-batch-05.md','tools/exp-03-scoring/README.md']]
links=0
for p in assigned:
 for target in re.findall(r'\]\(([^)]+)\)',p.read_text()):
  target=target.strip('<>').split('#')[0]
  if not target or '://' in target or target.startswith('mailto:'):continue
  if not (p.parent/target).exists():raise AssertionError(f'Unresolved link {p}: {target}')
  links+=1
scan=[p for p in E.rglob('*') if p.is_file()]
for i in read(E/'authorization.json')['authorizedTaskIds']:
 scan.extend(p for p in (W/'sessions').glob(i+'.*') if p.is_file())
secrets=[os.environ[k].encode() for k in ['ORBIT_API_KEY','OPENAI_API_KEY','CODEX_API_KEY'] if os.environ.get(k) and len(os.environ[k])>=8]
for p in scan:
 content=p.read_bytes()
 assert not any(s in content for s in secrets),f'Secret value detected in {p}'
for n in ['prepare','run','progress','finalize','document-hold','seal']:
 p=E/'operator'/(n+'.py')
 if p.exists():assert sha(p)==sha('/tmp/exp03-judge05-'+n+'.py')
 else:shutil.copy2('/tmp/exp03-judge05-'+n+'.py',p)
shutil.copy2('/tmp/exp03-judge05-final-checks.json',E/'documentation-checks.json')
v.update({'recordedAt':datetime.now(timezone.utc).isoformat(),'formatCheckAssignedMarkdownExitCode':checks['markdownFormatCheckExitCode'],'gitDiffCheckExitCode':checks['gitDiffCheckExitCode'],'documentationLocalLinksVerified':links,'secretValuesFound':False,'secretScanFiles':len(scan),'documentationEvidenceFiles':{str(p):sha(p) for p in assigned},'receiptAuditQueueBindingsVerified':True})
(E/'verification.json').write_text(json.dumps(v,indent=2)+'\n')
manifest={'schemaVersion':'exp-03-judge-batch-evidence-manifest-v1','recordedAt':datetime.now(timezone.utc).isoformat(),'files':{str(p):sha(p) for p in sorted(E.rglob('*')) if p.is_file()},'workspaceArtifactHashes':read(r['auditPath'])['bindings']['sessionFiles'],'documentation':v['documentationEvidenceFiles']}
write(E/'evidence-manifest.json',manifest)
for p,d in manifest['files'].items(): assert sha(p)==d,p
print(json.dumps({'status':r['status'],'evidenceFiles':len(manifest['files']),'sessionArtifactHashes':len(manifest['workspaceArtifactHashes']),'localLinksVerified':links,'secretValuesFound':False,'nextBatch':q['nextBatch'],'automaticDispatch':q['automaticDispatch']}))
