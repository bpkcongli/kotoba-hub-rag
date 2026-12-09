import { readFile, stat } from 'node:fs/promises';
import { writeExport } from '@exp/export';
import { createPilotPlan, loadPlan, writePlan } from '@exp/plan';
import { httpTransport, parseApproval, runExperiment } from '@exp/run';
import { ObservationStore } from '@/bootstrap/observation-store';

const [action, directory, input, target, ...extra] = process.argv.slice(2);

if (action === 'plan' && directory && input && !target) {
  const options: unknown = JSON.parse(await readFile(input, 'utf8'));
  const { parsePlanOptions } = await import('@exp/plan');
  const plan = await createPilotPlan(parsePlanOptions(options));
  await writePlan(directory, plan);
  console.log(
    JSON.stringify(
      { parents: plan.parentCount, slots: plan.slots.length, status: 'OFFLINE_PLAN_NOT_EXECUTED' },
      null,
      2,
    ),
  );
} else if (
  (action === 'run' || action === 'resume') &&
  directory &&
  input &&
  target === '--execute' &&
  extra.length === 0
) {
  const plan = await loadPlan(directory);
  const approval = parseApproval(JSON.parse(await readFile(input, 'utf8')) as unknown, plan);

  if (approval.provenance !== 'OBSERVED_OUTPUTS') {
    throw new Error('CLI HTTP memerlukan provenance OBSERVED_OUTPUTS');
  }

  console.log(
    JSON.stringify(
      await runExperiment(
        directory,
        approval,
        httpTransport(plan, process.env.API_SERVICE_TOKEN ?? ''),
      ),
      null,
      2,
    ),
  );
} else if (action === 'export' && directory && input && target && extra.length === 0) {
  // Open only existing, stopped ledgers. Runtime writer locks prevent concurrent exports.
  const info = await stat(input);
  const raw: unknown = info.isDirectory() ? [input] : JSON.parse(await readFile(input, 'utf8'));

  if (
    !Array.isArray(raw) ||
    raw.length === 0 ||
    raw.length > 4 ||
    !raw.every((p): p is string => typeof p === 'string' && p.length > 0) ||
    new Set(raw).size !== raw.length
  ) {
    throw new Error('Input ekspor harus ledger directory atau JSON array path ledger unik');
  }

  const registries = [];

  try {
    for (const path of raw) {
      await stat(`${path}/admissions`);
      registries.push(new ObservationStore(path));
    }

    console.log(JSON.stringify(await writeExport(directory, target, registries), null, 2));
  } finally {
    for (const registry of registries) {
      await registry.close();
    }
  }
} else {
  throw new Error(
    'Gunakan plan new-run options.json; run|resume run approval.json --execute; export run stopped-ledger new-export. Tanpa retry HTTP/paid call otomatis.',
  );
}
