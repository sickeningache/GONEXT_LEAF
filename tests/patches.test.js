'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs'); const path = require('path'); const vm = require('vm');
const load = () => { const ctx = { window: {} }; vm.runInNewContext(fs.readFileSync(path.join(__dirname, '..', 'patches.config.js'), 'utf8'), ctx); return ctx.window.PATCHES; };

test('patches.config.js: valid, unique versions with notes, no leftover sample entries', () => {
  const list = load(); assert.ok(Array.isArray(list) && list.length >= 1);
  const seen = new Set();
  for (const p of list) {
    assert.match(p.version, /^\d{1,9}\.\d{1,9}\.\d{1,9}$/); assert.ok(!seen.has(p.version), 'duplicate ' + p.version); seen.add(p.version);
    assert.match(p.date || '', /^\d{4}-\d{2}-\d{2}$/); assert.ok(Array.isArray(p.notes) && p.notes.length && p.notes.every((n) => typeof n === 'string' && n.length));
    assert.ok(!/sample/i.test(JSON.stringify(p)), 'sample entry left in');
  }
});
test('the pages link the patch page and load its data', () => {
  const idx = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8'), pg = fs.readFileSync(path.join(__dirname, '..', 'patches.html'), 'utf8');
  assert.ok(idx.includes('id="patch-card"') && idx.includes('patches.config.js'));
  assert.ok(pg.includes('patches.config.js') && pg.includes('js/patches.js') && pg.includes('index.html'));
});
