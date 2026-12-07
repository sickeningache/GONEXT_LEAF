'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const { build } = require('../scripts/post-info.js');

test('info messages are within Discord limits and the banner exists', () => {
  const msgs = build({ version: 'V1.0.0' });
  assert.strictEqual(msgs.length, 5);
  assert.ok(fs.existsSync(msgs[0].file));
  for (const m of msgs) for (const e of m.payload.embeds) {
    assert.ok((e.description || '').length < 4096);
    assert.ok((e.title || '').length < 256);
  }
  assert.deepStrictEqual(msgs[1].payload.allowed_mentions, { parse: [] });
});
test('links point at the website and the repo', () => {
  const all = JSON.stringify(build({}).map((m) => m.payload));
  assert.match(all, /sickeningache\.github\.io\/GONEXT_LEAF\//);
  assert.match(all, /github\.com\/sickeningache\/GONEXT_LEAF\/releases\/latest/);
});
