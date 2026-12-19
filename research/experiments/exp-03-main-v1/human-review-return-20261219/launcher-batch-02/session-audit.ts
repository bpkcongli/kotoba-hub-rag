import { readFile } from 'node:fs/promises';
import { object } from '../exp-03-human-review/sources.ts';

export function inspectEvents(raw: string) {
  const events = raw
    .split('\n')
    .filter((line) => line.trim())
    .map((line) => object(JSON.parse(line)));
  const threads = events.filter((row) => row.type === 'thread.started');
  const turns = events.filter((row) => row.type === 'turn.completed');
  const tools = events.filter(
    (row) =>
      String(row.type).startsWith('item.') &&
      !['agent_message', 'reasoning'].includes(String(object(row.item).type)),
  );
  const errors = events.filter((row) => ['error', 'turn.failed'].includes(String(row.type)));

  return {
    threadCount: threads.length,
    sessionReference:
      threads.length === 1 && typeof threads[0]?.thread_id === 'string'
        ? threads[0].thread_id
        : null,
    completedTurns: turns.length,
    externalToolEvents: tools.length,
    errorEvents: errors.length,
    observedCliUsage: turns.at(-1)?.usage ?? null,
  };
}

export async function auditEvents(path: string) {
  return inspectEvents(await readFile(path, 'utf8'));
}
