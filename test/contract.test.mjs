import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import test from 'node:test';

const require = createRequire(import.meta.url);
const root = path.resolve(import.meta.dirname, '..');
const app = require(path.join(root, 'index.js'));

test('Zapier app exports valid authentication, 9 creates, and 1 search', () => {
  assert.equal(app.authentication.type, 'custom');
  assert.equal(app.authentication.test.url, 'https://api.spork.run/v1/balance');
  assert.equal(Object.keys(app.creates).length, 9);
  assert.equal(Object.keys(app.searches).length, 1);
});

test('All input choices match live https://api.spork.run/openapi.json enums', async () => {
  const res = await fetch('https://api.spork.run/openapi.json');
  assert.equal(res.status, 200);
  const spec = await res.json();

  const routeMap = {
    take_screenshot: '/v1/screenshot',
    extract_markdown: '/v1/markdown',
    extract_json: '/v1/extract',
    render_pdf: '/v1/pdf',
    remove_background: '/v1/bg-remove',
    transform_image: '/v1/image',
    transcribe_audio: '/v1/transcribe',
    generate_image: '/v1/image-generate',
    estimate_cost: '/v1/estimate',
  };

  for (const [key, apiPath] of Object.entries(routeMap)) {
    const action = app.creates[key];
    assert.ok(action, `Missing create ${key}`);
    let schema = spec.paths[apiPath]?.post?.requestBody?.content?.['application/json']?.schema;
    if (schema?.$ref) {
      schema = spec.components.schemas[schema.$ref.replace('#/components/schemas/', '')];
    }
    assert.ok(schema?.properties, `Missing OpenAPI schema for ${apiPath}`);
    for (const field of action.operation.inputFields) {
      const propSchema = schema.properties[field.key];
      assert.ok(propSchema, `Field "${field.key}" on ${key} not in OpenAPI ${apiPath}`);
      if (field.choices && Array.isArray(propSchema.enum)) {
        for (const choiceKey of Object.keys(field.choices)) {
          assert.ok(
            propSchema.enum.includes(choiceKey),
            `Choice "${choiceKey}" for ${key}.${field.key} not in OpenAPI enum [${propSchema.enum.join(', ')}]`,
          );
        }
      }
    }
  }
});
