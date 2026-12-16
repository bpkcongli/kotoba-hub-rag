import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { publishJson } from '@/shared/files';
import { admitBatchBudget } from './batch-budget.ts';
import { formatBatchCosts, reportMainCosts } from './cost-report.ts';
import { createObservedPolicy, materializeFinancialEvidence } from './finance.ts';
import { exportMain } from './export.ts';
import { loadPrepared, mainDirectory, preflightMain, prepareMain } from './preparation.ts';
import { verifyReconciledFreeze } from './provenance.ts';
import { readMainProgress, runMainRuntime } from './runtime.ts';
import { createLiveTransport } from './transport.ts';

const [action, argument, paidFlag, ...extra] = process.argv.slice(2);

assert.equal(extra.length, 0);

if (action === 'verify' && argument === undefined) {
  console.log(JSON.stringify((await verifyReconciledFreeze()).evidence, null, 2));
} else if (action === 'prepare' && argument === undefined) {
  console.log(JSON.stringify(await prepareMain(), null, 2));
} else if (action === 'preflight' && argument === undefined) {
  const result = await preflightMain();

  await publishJson(resolve(mainDirectory, `preflight-${randomUUID()}.json`), result);
  console.log(JSON.stringify(result, null, 2));

  if (!result.paidDispatchReady) process.exitCode = 2;
} else if (action === 'admit-finance' && argument && paidFlag === undefined) {
  const { plan } = await loadPrepared();
  const raw: unknown = JSON.parse(await readFile(argument, 'utf8'));
  const evidence = await materializeFinancialEvidence(raw, plan);

  await publishJson(resolve(mainDirectory, 'financial-caps.json'), evidence);
  console.log(JSON.stringify({ status: 'FINANCIAL_EVIDENCE_BOUND', providerCalls: 0 }));
} else if (action === 'admit-budget' && argument && paidFlag === undefined) {
  const { plan } = await loadPrepared();
  const approval = await admitBatchBudget(
    argument,
    resolve(mainDirectory, 'budget-approvals'),
    plan,
  );

  console.log(JSON.stringify({ status: 'BATCH_BUDGET_BOUND', ...approval, providerCalls: 0 }));
} else if (action === 'status' && argument === undefined) {
  console.log(JSON.stringify(await readMainProgress(resolve(mainDirectory, 'consumer')), null, 2));
} else if (
  action === 'cost-report' &&
  (argument === undefined || argument === '--json') &&
  paidFlag === undefined
) {
  const report = await reportMainCosts();

  console.log(argument === '--json' ? JSON.stringify(report, null, 2) : formatBatchCosts(report));
} else if (action === 'export' && argument && paidFlag === undefined) {
  console.log(JSON.stringify(await exportMain(argument), null, 2));
} else if (action === 'execute' && argument && paidFlag === '--dispatch-paid') {
  assert.match(argument, /^(?:[1-9]|1[0-9]|2[0-4])$/u, 'Batch must be 1..24');

  const preflight = await preflightMain(mainDirectory, Number(argument));

  assert.ok(preflight.paidDispatchReady, 'Preflight holds dispatch; inspect financial evidence');

  const { live, plan } = await loadPrepared();
  const policy = await createObservedPolicy(mainDirectory, plan);
  const app = live.createApplication();

  try {
    await app.server.listen({ host: live.config.host, port: live.config.port });

    const transport = createLiveTransport({
      baseUrl: live.baseUrl,
      token: live.config.api.token ?? '',
      serviceId: live.config.api.serviceId,
      effectiveConfigSha256: live.effectiveConfigSha256,
      observations: app.observations,
    });
    const result = await runMainRuntime(
      resolve(mainDirectory, 'consumer'),
      plan,
      policy,
      live.snapshot,
      transport,
      { batch: Number(argument) },
    );

    await publishJson(resolve(mainDirectory, `batch-${argument}-${randomUUID()}.json`), result);
    console.log(JSON.stringify(result, null, 2));

    const costs = await reportMainCosts();
    const costReportPath = resolve(mainDirectory, `cost-batch-${argument}-${randomUUID()}.json`);

    await publishJson(costReportPath, costs);
    console.log(formatBatchCosts(costs));
    console.log(JSON.stringify({ costReportPath }));

    if (result.holdReason) process.exitCode = 2;
  } finally {
    await app.server.close();
  }
} else
  throw new Error(
    'Use verify | prepare | preflight | status | cost-report [--json] | export <new-directory> | admit-finance <evidence.json> | admit-budget <approval.json> | execute <batch 1..24> --dispatch-paid',
  );
