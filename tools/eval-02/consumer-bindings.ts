import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { relative, resolve } from 'node:path';

export const consumerRoot = 'research/evaluation/review-01-consumer-v1';

export const requiredFreezeBindings = [
  'artifacts/eval-02/eval02b-v2-human-audit-20261213/human/working/rating-sheet.json',
  'artifacts/eval-02/eval02b-v2-human-audit-20261213/human/working/review-decisions.json',
  'artifacts/eval-02/eval02b-instrument-v2-preparation-20261213/bindings.json',
  'research/evaluation/eval-02-v2/manifest.json',
  'research/evaluation/eval-02-v2/protocol.json',
  'research/evaluation/eval-02-v2/rubric.json',
  'research/evaluation/eval-02-v2/judge-config.json',
  'research/evaluation/eval-02-v2/judge-prompt.txt',
  'tools/eval-02/v2-workflow.ts',
  'tools/eval-02/human-rating.ts',
  'tools/eval-02/judge.ts',
  'tools/eval-02/calibration-analysis.ts',
  'tools/eval-02/icc.ts',
  'tools/eval-02/consumer-bindings.ts',
  `${consumerRoot}/manifest.json`,
] as const;

const digest = (bytes: Buffer): string => createHash('sha256').update(bytes).digest('hex');

function object(raw: unknown): Record<string, unknown> {
  assert.ok(raw !== null && typeof raw === 'object' && !Array.isArray(raw));

  return raw as Record<string, unknown>;
}

function checksums(raw: unknown): Record<string, string> {
  const entries = object(raw);
  const result: Record<string, string> = {};

  for (const [path, value] of Object.entries(entries)) {
    assert.ok(path.length > 0 && !path.startsWith('/') && !path.split('/').includes('..'));
    assert.ok(typeof value === 'string' && /^[a-f0-9]{64}$/u.test(value));

    result[path] = value;
  }

  return result;
}

export interface BindingAmendment {
  readonly historicalSha256: string;
  readonly consumerSha256: string;
}

/** Apply only amendments for this exact historical file set, never a path allowlist. */
export function amendedBindings(
  historical: Readonly<Record<string, string>>,
  amendments: Readonly<Record<string, BindingAmendment>>,
): Record<string, string> {
  const expected = { ...historical };

  for (const [path, amendment] of Object.entries(amendments)) {
    assert.equal(historical[path], amendment.historicalSha256, `Amendemen salah versi: ${path}`);
    assert.match(amendment.consumerSha256, /^[a-f0-9]{64}$/u);

    expected[path] = amendment.consumerSha256;
  }

  return expected;
}

/** Historical manifests stay immutable; the current consumer has its own lock. */
export async function verifyConsumerBindings(
  manifestPath: string,
  options: { readonly allowNewFreeze?: boolean } = {},
): Promise<void> {
  const lock = object(JSON.parse(await readFile(`${consumerRoot}/manifest.json`, 'utf8')));

  assert.equal(lock.schemaVersion, 'review-01-consumer-bindings-v1');
  assert.equal(lock.mainFreezeReady, false);

  for (const [path, expected] of Object.entries(checksums(lock.consumerFiles))) {
    assert.equal(digest(await readFile(path)), expected, `Source consumer berubah: ${path}`);
  }

  const bytes = await readFile(manifestPath);
  const manifest = object(JSON.parse(bytes.toString('utf8')));
  const registered = object(lock.manifests)[relative(process.cwd(), resolve(manifestPath))];

  if (registered === undefined && options.allowNewFreeze) {
    assert.equal(manifest.schemaVersion, 'eval-02b-human-freeze-v2');

    const files = checksums(manifest.files);

    for (const path of requiredFreezeBindings) {
      assert.ok(Object.hasOwn(files, path), `Binding frozen wajib hilang: ${path}`);
    }

    for (const [path, expected] of Object.entries(files)) {
      assert.equal(digest(await readFile(path)), expected, `Binding frozen berubah: ${path}`);
    }

    return;
  }

  const entry = object(registered);

  assert.equal(digest(bytes), entry.sha256, `Manifest historis berubah: ${manifestPath}`);

  const historical = checksums(manifest.files);
  const amendments: Record<string, BindingAmendment> = {};

  for (const [path, raw] of Object.entries(object(entry.amendments))) {
    const row = object(raw);

    assert.ok(typeof row.historicalSha256 === 'string' && typeof row.consumerSha256 === 'string');

    amendments[path] = {
      historicalSha256: row.historicalSha256,
      consumerSha256: row.consumerSha256,
    };
  }

  for (const [path, expected] of Object.entries(amendedBindings(historical, amendments))) {
    assert.equal(digest(await readFile(path)), expected, `Binding consumer berubah: ${path}`);
  }
}
