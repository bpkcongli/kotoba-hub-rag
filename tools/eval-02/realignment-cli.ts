import { writeAlignedReviewPackets } from '@eval02/realignment';

const [action, input, output, ...extra] = process.argv.slice(2);

if (action !== 'prepare' || !input || !output || extra.length > 0) {
  throw new Error('Gunakan realignment-cli.ts prepare observed-eval02-input.json new-v2-directory');
}

console.log(JSON.stringify(await writeAlignedReviewPackets(input, output), null, 2));
