import hashlib,json,os,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag')
os.chdir(ROOT)
BASE=Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
PREV=BASE/'judge-batch-04-orbit-20261219'
EVID=BASE/'judge-batch-05-orbit-20261219'
OLD=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch04-orbit-20261219')
WORK=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch05-orbit-20261219')
BATCH=BASE/'judge-batches/batch-05.json'
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p): return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f: json.dump(v,f,indent=2,ensure_ascii=False); f.write('\n')
now=datetime.now(timezone.utc).isoformat()
queue=read(BASE/'queue-state.json')
assert queue['nextBatch']==5 and queue['automaticDispatch'] is False
assert queue['activeScoringWorkspacePath']==str(OLD)
assert sha(PREV/'receipt.json')==queue['latestBatchReceiptSha256']
receipt=read(PREV/'receipt.json')
assert receipt['executedNewSessions']==100
assert receipt['unknownSessions']==receipt['inFlightSessions']==0
assert sha(receipt['auditPath'])==receipt['auditSha256']
audit=read(receipt['auditPath'])
for p,d in audit['bindings']['sessionFiles'].items(): assert sha(p)==d,p
historical={p.name:sha(p) for p in sorted((OLD/'sessions').iterdir())}
assert len(historical)==2000
results=[read(p) for p in (OLD/'sessions').glob('*.result.json')]
assert len(results)==400 and len({v['sessionReference'] for v in results})==400
assert sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in results)==397
assert sum(v['status']=='FAILED' for v in results)==3
assert not list(ROOT.glob('artifacts/exp-03/*batch05*'))
batch=read(BATCH)
assert batch['batch']==5 and batch['sessions']==100
assert sha(BATCH)==read(BASE/'judge-batches/manifest.json')['files'][BATCH.name]
ids=[x['taskId'] for x in batch['tasks']]
assert len(ids)==len(set(ids))==100
assert all(not any(n.startswith(i+'.') for n in historical) for i in ids)
priorauth=read(PREV/'authorization.json')
current_config_sha=sha(priorauth['sourceConfigPath'])
assert os.environ.get('ORBIT_API_KEY') and not os.environ.get('OPENAI_API_KEY') and not os.environ.get('CODEX_API_KEY')
EVID.mkdir(mode=0o700)
WORK.mkdir(mode=0o700)
(WORK/'private').mkdir(mode=0o700)
(WORK/'sessions').mkdir(mode=0o700)
os.symlink(str((OLD/'export').resolve()),WORK/'export')
shutil.copy2(OLD/'private/identity-key.json',WORK/'private/identity-key.json')
shutil.copy2(OLD/'recovery.json',WORK/'recovery.json')
for n,d in historical.items():
 shutil.copy2(OLD/'sessions'/n,WORK/'sessions'/n)
 assert sha(WORK/'sessions'/n)==d
shutil.copy2(BASE/'queue-state.json',EVID/'queue-state-before-batch-05.json')
shutil.copy2(PREV/'failure-reconciliation-02.json',EVID/'failure-reconciliation.json')
write(EVID/'historical-session-hashes.json',{'sourceSessionDirectory':str(OLD/'sessions'),'files':historical})
auth={**priorauth,'recordedAt':now,'sourceConfigSha256':current_config_sha,'priorSourceConfigSha256':priorauth['sourceConfigSha256'],'configProvenanceNote':'Global config changed since batch04. Launcher ignores user config and pins Orbit endpoint/model/reasoning/retry explicitly; no global config edits.','batch':5,'authorizedTaskIds':ids,'maximumNewSessions':100,
 'authorization':{'request':'Jalankan batch 05 judge melalui Orbit','priorRequest':'Tolong jalankan batch 5 main experiment','clarification':'Peneliti memilih batch 05 judge melalui Orbit setelah dikonfirmasi bahwa batch 5 eksekusi main sudah selesai.','scope':'Tepat 100 task frozen batch 05 yang belum dicoba, memakai kredensial Orbit existing dan konfigurasi batch 04; tanpa pembelian kredit, retry, atau batch berikutnya.'},
 'historicalSessions':400,'historicalSessionAttempts':403,'historicalArtifactsSha256':sha(EVID/'historical-session-hashes.json'),
 'batchFilePath':str(BATCH),'batchFileSha256':sha(BATCH),'previousAmendmentPath':str(PREV/'authorization.json'),'previousAmendmentSha256':sha(PREV/'authorization.json'),
 'priorReceiptPath':str(PREV/'receipt.json'),'priorReceiptSha256':sha(PREV/'receipt.json'),'workspacePath':str(WORK)}
write(EVID/'authorization.json',auth)
launcher=EVID/'launcher'; launcher.mkdir()
files={}
for p in sorted(Path('tools/exp-03-scoring').iterdir()):
 if p.is_file():
  shutil.copy2(p,launcher/p.name); files[str(p)]=sha(p)
write(launcher/'manifest.json',{'recordedAt':now,'files':files,'providerCalls':0})
hist_evidence={str(p):sha(p) for p in PREV.rglob('*') if p.is_file()}
write(EVID/'workspace-manifest.json',{'schemaVersion':'exp-03-judge-batch-workspace-v1','recordedAt':now,'workspacePath':str(WORK),'previousWorkspacePath':str(OLD),'authorizationPath':str(EVID/'authorization.json'),'authorizationSha256':sha(EVID/'authorization.json'),'exportManifestSha256':sha(WORK/'export/manifest.json'),'recoveryMetadataSha256':sha(WORK/'recovery.json'),'identityMappingSha256':sha(WORK/'private/identity-key.json'),'copiedSessionArtifacts':historical,'priorReceiptPath':str(PREV/'receipt.json'),'priorReceiptSha256':sha(PREV/'receipt.json'),'historicalEvidenceFiles':hist_evidence})
shutil.copy2('/tmp/exp03-judge05-tests.log',EVID/'tests.log')
write(EVID/'preparation.json',{'recordedAt':now,'task':'EXP-03','batch':5,'authorizedSessions':100,'sampledAuditSessions':batch['sampledAuditSessions'],'notExecutedBeforeDispatch':100,'priorSelectedTaskOutcomes':400,'priorActualSessionAttempts':403,'historicalSelectedArtifactsVerified':2000,'copiedSessionArtifactsVerified':2000,'orbitApiKeyPresent':True,'secretValuesRecorded':False,'globalConfigModified':False,'operatorRetries':0,'clientRequestRetries':0,'clientStreamRetries':0,'nodeVersion':'24.22.3','usage':None,'costUsd':None})
print(json.dumps({'workspace':str(WORK),'evidence':str(EVID),'authorizationSha256':sha(EVID/'authorization.json'),'historicalArtifacts':len(historical),'newAuthorizedTasks':len(ids)}))
