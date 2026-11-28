import { readFile, writeFile } from 'node:fs/promises';
import { evaluateBatch } from '@eval/batch';

const [inputPath, outputPath, ...extra] = process.argv.slice(2);

if (!inputPath || !outputPath || extra.length) {
  throw new Error('Usage: npm run eval:run -- input.json output.json');
}

const input = await readFile(inputPath);
if (input.byteLength > 32 * 1024 * 1024) {
  throw new Error('Batch offline melebihi 32 MiB; pecah di harness EXP-00');
}

const raw: unknown = JSON.parse(input.toString('utf8'));
const report = evaluateBatch(raw);

// Refuse replacement: the original input and prior report remain reviewable.
await writeFile(outputPath, JSON.stringify(report, null, 2) + '\n', { flag: 'wx' });
console.log(
  JSON.stringify({
    outputPath,
    qualityParents: report.quality.length,
    retrievalOperations: report.retrieval.length,
  }),
);
