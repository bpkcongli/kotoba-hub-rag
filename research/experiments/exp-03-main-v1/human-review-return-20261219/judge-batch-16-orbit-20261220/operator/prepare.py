import hashlib,json,os,shutil
from pathlib import Path
from datetime import datetime,timezone
ROOT=Path('/home/user/Testing/kotoba-hub-rag'); os.chdir(ROOT)
BASE=Path('research/experiments/exp-03-main-v1/human-review-return-20261219')
PREV=BASE/'judge-batch-15-orbit-20261220'
EVID=BASE/'judge-batch-16-orbit-20261220'
OLD=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch15-orbit-20261220')
WORK=Path('artifacts/exp-03/exp-03-main-v1-scoring-batch16-orbit-20261220')
BATCH=BASE/'judge-batches/batch-16.json'
def sha(p): return hashlib.sha256(Path(p).read_bytes()).hexdigest()
def read(p): return json.loads(Path(p).read_text())
def write(p,v):
 with Path(p).open('x') as f: json.dump(v,f,indent=2,ensure_ascii=False); f.write('\n')
now=datetime.now(timezone.utc).isoformat()
queue=read(BASE/'queue-state.json')
assert queue['nextBatch']==16 and queue['automaticDispatch'] is False
assert queue['activeScoringWorkspacePath']==str(OLD)
assert sha(PREV/'receipt.json')==queue['latestBatchReceiptSha256']
receipt=read(PREV/'receipt.json')
assert receipt['unknownSessions']==receipt['inFlightSessions']==0
assert sha(receipt['auditPath'])==receipt['auditSha256']
audit=read(receipt['auditPath'])
assert audit['recordedSessions']==1500 and audit['recovery']['actualTerminalAttempts']==1511
for p,d in audit['bindings']['sessionFiles'].items(): assert sha(p)==d,p
historical={p.name:sha(p) for p in sorted((OLD/'sessions').iterdir())}
assert len(historical)==7500
results=[read(p) for p in (OLD/'sessions').glob('*.result.json')]
assert len(results)==1500 and len({v['sessionReference'] for v in results})==1500
assert sum(v['status']=='SCORED_PENDING_STRICT_IMPORT' for v in results)==1495
assert sum(v['status']=='FAILED' for v in results)==5
batch=read(BATCH)
assert batch['batch']==16 and batch['sessions']==100
assert sha(BATCH)==read(BASE/'judge-batches/manifest.json')['files'][BATCH.name]
ids=[x['taskId'] for x in batch['tasks']]
assert len(ids)==len(set(ids))==100
assert all(not any(n.startswith(i+'.') for n in historical) for i in ids)
priorauth=read(BASE/'judge-batch-05-orbit-20261219/authorization.json')
current_config_sha=sha(priorauth['sourceConfigPath'])
assert os.environ.get('ORBIT_API_KEY') and not os.environ.get('OPENAI_API_KEY') and not os.environ.get('CODEX_API_KEY')
EVID.mkdir(mode=0o700); WORK.mkdir(mode=0o700)
(WORK/'private').mkdir(mode=0o700); (WORK/'sessions').mkdir(mode=0o700)
os.symlink(str((OLD/'export').resolve()),WORK/'export')
shutil.copy2(OLD/'private/identity-key.json',WORK/'private/identity-key.json')
shutil.copy2(OLD/'recovery.json',WORK/'recovery.json')
for n,d in historical.items():
 shutil.copy2(OLD/'sessions'/n,WORK/'sessions'/n)
 assert sha(WORK/'sessions'/n)==d
shutil.copy2(BASE/'queue-state.json',EVID/'queue-state-before-batch-16.json')
assert sha(queue['reconciliationPath'])==queue['reconciliationSha256']
shutil.copy2(queue['reconciliationPath'],EVID/'failure-reconciliation.json')
write(EVID/'historical-session-hashes.json',{'sourceSessionDirectory':str(OLD/'sessions'),'files':historical})
auth={**priorauth,'recordedAt':now,'sourceConfigSha256':current_config_sha,'priorSourceConfigSha256':read(PREV/'authorization.json')['sourceConfigSha256'],'configProvenanceNote':'Launcher ignores user config and pins Orbit endpoint/model/reasoning/retry explicitly; no global config edits. Current and prior config hashes recorded separately.','batch':16,'authorizedTaskIds':ids,'maximumNewSessions':100,'operatorRetries':0,
 'authorization':{'request':'Tolong jalankan batch 16 untuk penilaian judge EXP-03 menggunakan provider Orbit. Saya menyetujui eksekusi dijalankan.','scope':'Tepat 100 task frozen batch 16 yang belum dicoba, memakai kredensial Orbit existing; tanpa pembelian kredit, retry, atau batch berikutnya.'},
 'historicalSessions':1500,'historicalSessionAttempts':1511,'historicalArtifactsSha256':sha(EVID/'historical-session-hashes.json'),
 'batchFilePath':str(BATCH),'batchFileSha256':sha(BATCH),'previousAmendmentPath':str(PREV/'authorization.json'),'previousAmendmentSha256':sha(PREV/'authorization.json'),
 'priorReceiptPath':str(PREV/'receipt.json'),'priorReceiptSha256':sha(PREV/'receipt.json'),'workspacePath':str(WORK)}
write(EVID/'authorization.json',auth)
launcher=EVID/'launcher'; launcher.mkdir(); files={}
for p in sorted(Path('tools/exp-03-scoring').iterdir()):
 if p.is_file(): shutil.copy2(p,launcher/p.name); files[str(p)]=sha(p)
write(launcher/'manifest.json',{'recordedAt':now,'files':files,'providerCalls':0})
hist_evidence={str(p):sha(p) for p in PREV.rglob('*') if p.is_file()}
write(EVID/'workspace-manifest.json',{'schemaVersion':'exp-03-judge-batch-workspace-v1','recordedAt':now,'workspacePath':str(WORK),'previousWorkspacePath':str(OLD),'authorizationPath':str(EVID/'authorization.json'),'authorizationSha256':sha(EVID/'authorization.json'),'exportManifestSha256':sha(WORK/'export/manifest.json'),'recoveryMetadataSha256':sha(WORK/'recovery.json'),'identityMappingSha256':sha(WORK/'private/identity-key.json'),'copiedSessionArtifacts':historical,'priorReceiptPath':str(PREV/'receipt.json'),'priorReceiptSha256':sha(PREV/'receipt.json'),'historicalEvidenceFiles':hist_evidence})
write(EVID/'preparation.json',{'recordedAt':now,'task':'EXP-03','batch':16,'authorizedSessions':100,'sampledAuditSessions':batch['sampledAuditSessions'],'notExecutedBeforeDispatch':100,'priorSelectedTaskOutcomes':1500,'priorActualSessionAttempts':1511,'historicalSelectedArtifactsVerified':7500,'copiedSessionArtifactsVerified':7500,'orbitApiKeyPresent':True,'secretValuesRecorded':False,'globalConfigModified':False,'operatorRetries':0,'clientRequestRetries':0,'clientStreamRetries':0,'nodeVersion':'24.22.3','usage':None,'costUsd':None})
print(json.dumps({'workspace':str(WORK),'evidence':str(EVID),'authorizationSha256':sha(EVID/'authorization.json'),'historicalArtifacts':len(historical),'newAuthorizedTasks':len(ids)}))
