import assert from 'node:assert/strict';
import { Ajv } from 'ajv';

function object(value: unknown): Record<string, unknown> {
  assert.ok(typeof value === 'object' && value !== null && !Array.isArray(value));

  return value as Record<string, unknown>;
}

// Targeted Structured Outputs checks, not a complete emulator of the remote provider.
// https://developers.openai.com/api/docs/guides/structured-outputs#supported-schemas
export function assertStructuredAssessmentRequest(body: unknown): void {
  const format = object(object(object(body).text).format);
  const schema = object(format.schema);

  assert.equal(format.type, 'json_schema');
  assert.equal(format.name, 'FreeResponseAssessmentV2');
  assert.equal(format.strict, true);
  assert.equal(schema.type, 'object');
  assert.equal(schema.anyOf, undefined);

  const visit = (value: unknown): void => {
    const node = object(value);

    if (Array.isArray(node.anyOf)) {
      assert.ok(node.anyOf.length > 0);

      node.anyOf.forEach(visit);

      return;
    }

    assert.ok(
      ['object', 'array', 'string', 'number', 'integer', 'boolean', 'null'].includes(
        String(node.type),
      ),
      'Structured Outputs schema nodes require an explicit supported type',
    );

    if (node.type === 'object') {
      const properties = object(node.properties);

      assert.equal(node.additionalProperties, false);
      assert.ok(Array.isArray(node.required));

      const required: readonly unknown[] = node.required;

      assert.deepEqual([...required].sort(), Object.keys(properties).sort());

      Object.values(properties).forEach(visit);
    }

    if (node.type === 'array') {
      visit(node.items);
    }
  };

  visit(schema);
  new Ajv({ strict: true }).compile(schema);
}
