import assert from 'node:assert/strict';
import { test } from 'node:test';
import { replaySessionEvents } from '@eval02/replay-v2';

await test('offline session replay rejects duplicate sessions, failed turns and tool activity', () => {
  const events = [
    { type: 'thread.started', thread_id: 'synthetic-thread' },
    { type: 'item.completed', item: { type: 'agent_message' } },
    { type: 'turn.completed', usage: { input_tokens: 10 } },
  ];
  const body = (rows: readonly unknown[]) => rows.map((row) => JSON.stringify(row)).join('\n');

  const replay = replaySessionEvents(body(events));

  assert.deepEqual(replay, {
    sessionReference: 'synthetic-thread',
    observedCliUsage: { input_tokens: 10 },
  });
  assert.throws(() => replaySessionEvents(body([...events, events[0]])));
  assert.throws(() => replaySessionEvents(body([...events, { type: 'turn.failed' }])));
  assert.throws(() =>
    replaySessionEvents(
      body([...events, { type: 'item.completed', item: { type: 'command_execution' } }]),
    ),
  );
  assert.throws(() => replaySessionEvents(body(events.slice(0, 2))));
});
