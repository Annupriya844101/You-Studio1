'use strict';

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');

test('free Render blueprint is explicitly a demo preview with generated API key and no persistent disk', () => {
  const yaml = fs.readFileSync(path.join(root, 'render-free-preview.yaml'), 'utf8');
  assert.match(yaml, /plan: free/);
  assert.match(yaml, /DEMO_MODE[\s\S]*value: "1"/);
  assert.match(yaml, /API_KEY[\s\S]*generateValue: true/);
  assert.doesNotMatch(yaml, /^\s+disk:/m);
  assert.match(yaml, /healthCheckPath: \/health/);
});

test('Android preview documentation warns that free preview storage is ephemeral', () => {
  const guide = fs.readFileSync(path.join(root, 'docs', 'android-cloud-preview.md'), 'utf8');
  assert.match(guide, /ephemeral/i);
  assert.match(guide, /DEMO_MODE=1/);
  assert.match(guide, /Do not enter real channel credentials/i);
});
