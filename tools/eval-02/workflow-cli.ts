import { exportCodexJudge, importCodexJudge, planJudge } from '@eval02/judge-run';
import { writeReviewPackets } from '@eval02/packets';

const [action, input, output, submissions, importOutput, ...extra] = process.argv.slice(2);

if (action === 'packets' && input && output && submissions === undefined) {
  console.log(JSON.stringify(await writeReviewPackets(input, output), null, 2));
} else if (action === 'judge' && input && output === undefined) {
  console.log(JSON.stringify(await planJudge(input), null, 2));
} else if (action === 'judge' && input && output && submissions === undefined) {
  console.log(JSON.stringify(await exportCodexJudge(input, output), null, 2));
} else if (
  action === 'judge-import' &&
  input &&
  output &&
  submissions &&
  importOutput &&
  extra.length === 0
) {
  const result = await importCodexJudge(input, output, submissions, importOutput);
  console.log(JSON.stringify({ ...result, results: undefined }, null, 2));
} else {
  throw new Error(
    'Gunakan packets input.json new-bundle; judge bundle [new-codex-export]; judge-import bundle codex-export submissions.json new-import-directory. Pemanggilan API/--execute tidak tersedia.',
  );
}
