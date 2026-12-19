import assert from 'node:assert/strict';
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const [pidRaw, limitRaw, receiptPath] = process.argv.slice(2);
const pid = Number(pidRaw);
const limit = Number(limitRaw);
const args = (await readFile(`/proc/${pid}/cmdline`)).toString().split('\0');
assert.ok(args.includes('tools/exp-03-scoring/sessions.ts') && args.includes('466'));
assert.equal(limit, 99);

process.kill(pid, 'SIGUSR1');
let targets;
for (let attempt = 0; attempt < 30; attempt++) {
  try {
    targets = await (await fetch('http://127.0.0.1:9229/json/list')).json();
    if (targets.length === 1) break;
  } catch {}
  await new Promise(resolve => setTimeout(resolve, 100));
}
assert.equal(targets?.length, 1);
const socket = new WebSocket(targets[0].webSocketDebuggerUrl);
await new Promise((resolve, reject) => { socket.addEventListener('open', resolve, { once: true }); socket.addEventListener('error', reject, { once: true }); });
let sequence = 0;
const pending = new Map();
const scripts = [];
let pausedResolve;
const paused = new Promise(resolve => { pausedResolve = resolve; });
socket.addEventListener('message', ({data}) => {
  const message = JSON.parse(String(data));
  if (message.id) {
    const request = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) request.reject(new Error(JSON.stringify(message.error)));
    else request.resolve(message.result);
  } else if (message.method === 'Debugger.scriptParsed') scripts.push(message.params);
  else if (message.method === 'Debugger.paused') pausedResolve(message.params);
});
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++sequence;
  pending.set(id, {resolve, reject});
  socket.send(JSON.stringify({id, method, params}));
});
await send('Debugger.enable');
const script = scripts.find(row => row.url.endsWith('/tools/exp-03-scoring/sessions.ts'));
assert.ok(script, 'Launcher script must be identified exactly');
const {scriptSource} = await send('Debugger.getScriptSource', {scriptId: script.scriptId});
const marker = 'const task=selected[cursor++]';
const position = scriptSource.indexOf(marker);
assert.ok(position >= 0, 'Expected unmodified scheduler loop');
const prefix = scriptSource.slice(0, position);
const lineNumber = prefix.split('\n').length - 1;
const columnNumber = prefix.length - prefix.lastIndexOf('\n') - 1;
const breakpoint = await send('Debugger.setBreakpoint', {location: {scriptId: script.scriptId, lineNumber, columnNumber}});
const timeout = setTimeout(() => { console.error('Timed out waiting for scheduler boundary'); process.exitCode = 1; socket.close(); }, 180000);
const event = await paused;
clearTimeout(timeout);
const frame = event.callFrames.find(row => row.location.scriptId === script.scriptId);
assert.ok(frame);
const expression = `JSON.stringify((()=>{const before=selected.length;const allocated=cursor;if(allocated>99)throw new Error('Limit already passed');selected.length=99;return {before,after:selected.length,cursor:allocated,stopped}})())`;
const result = await send('Debugger.evaluateOnCallFrame', {callFrameId: frame.callFrameId, expression, returnByValue: true});
assert.ok(!result.exceptionDetails, JSON.stringify(result.exceptionDetails));
const adjustment = JSON.parse(result.result.value);
assert.equal(adjustment.before, 466);
assert.equal(adjustment.after, 99);
await send('Debugger.removeBreakpoint', {breakpointId: breakpoint.breakpointId});
await send('Debugger.resume');
await send('Debugger.disable');
const receipt = {
  schemaVersion: 'exp-03-active-batch-limit-adjustment-v1',
  recordedAt: new Date().toISOString(), pid,
  authority: 'EXPLICIT_USER_REQUEST_STOP_AT_100_TOTAL_JUDGE_SESSIONS',
  previousCompletedStandaloneSessions: 1,
  activeInvocationOriginalLimit: 466,
  activeInvocationAdjustedLimit: limit,
  totalSessionLimit: 100,
  adjustment,
  method: 'NODE_DEBUGGER_SCHEDULER_BOUNDARY_SELECTED_ARRAY_LENGTH_ONLY',
  sourceFileModified: false,
  schedulerScriptSha256: createHash('sha256').update(scriptSource).digest('hex'),
  modelSessionsInterrupted: false,
  ratingOrPacketModified: false,
};
await writeFile(receiptPath, JSON.stringify(receipt, null, 2)+'\n', {flag:'wx'});
console.log(JSON.stringify(receipt, null, 2));
await send('Runtime.evaluate', {expression: "import('node:inspector').then(m=>{setTimeout(()=>m.close(),100);return true})", awaitPromise: true});
socket.close();
