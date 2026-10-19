'use strict';
const test = require('node:test'); const assert = require('node:assert'); const fs = require('fs'), os = require('os'), path = require('path');
const { describe, stamp } = require('../scripts/stamp');
test('stamp writes size and sha256 into the config', () => {
  const f = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'st-')), 'a.bin'); fs.writeFileSync(f, 'hello');
  const info = describe(f);
  assert.equal(info.sha256, '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824');
  const out = stamp("size: '347 MB', sha256: '' ,", info);
  assert.ok(out.includes(info.sha256) && out.includes('347 MB'));
});
test('config file has the fields the page reads', () => {
  const t = fs.readFileSync(path.join(__dirname, '..', 'site.config.js'), 'utf8');
  for (const k of ['downloadUrl', 'size', 'sha256', 'version', 'fileName']) assert.ok(t.includes(k + ':'), k);
});
