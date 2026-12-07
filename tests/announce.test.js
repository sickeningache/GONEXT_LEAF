'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { buildPayload, whatsNew, validWebhook } = require('../scripts/announce.js');

const rel = {
  name: 'GONEXT_LEAF V1.0.1', tag_name: 'V1.0.1', prerelease: true, html_url: 'https://github.com/o/r/releases/tag/V1.0.1',
  published_at: '2026-10-20T10:00:00Z', assets: [{ name: 'GONEXT_LEAF_1.0.1_SETUP.exe', size: 244890164 }],
  body: `## GONEXT_LEAF V1.0.1\n\n### What's new\n- Faster map detection\n- Fixed the tray icon\n\n**Install**\n1. Run it\n`,
};

test('whatsNew pulls only that section', () => {
  assert.strictEqual(whatsNew(rel.body), '- Faster map detection\n- Fixed the tray icon');
  assert.strictEqual(whatsNew('no sections here'), '');
  assert.strictEqual(whatsNew("## What's new\nlast section"), 'last section');
});
test('payload has the expected parts', () => {
  const p = buildPayload(rel, 'o/r');
  const e = p.embeds[0];
  assert.match(e.title, /V1\.0\.1 is out/);
  assert.strictEqual(e.url, 'https://o.github.io/r/');
  assert.match(e.description, /Faster map detection/);
  assert.ok(e.fields.some((f) => f.name === 'DOWNLOAD' && f.value.includes('233 MB')));
  assert.ok(!e.fields.some((f) => /sha/i.test(f.name)), 'no checksum field');
  assert.deepStrictEqual(p.allowed_mentions, { parse: [] });
});
test('fits in Discord limits and falls back without notes', () => {
  const p = buildPayload({ ...rel, body: '', assets: [] }, 'o/r');
  assert.match(p.embeds[0].description, /ready to download/);
  const long = buildPayload({ ...rel, body: "### What's new\n" + 'x'.repeat(5000) }, 'o/r');
  assert.ok(long.embeds[0].description.length < 4096);
});
test('feedback link appears only when an invite is set', () => {
  assert.doesNotMatch(buildPayload(rel, 'o/r').embeds[0].description, /Feedback/);
  assert.match(buildPayload(rel, 'o/r', { discord: 'https://discord.gg/abc123' }).embeds[0].description, /\[Feedback and issues\]\(https:\/\/discord\.gg\/abc123\)/);
});
test('ping only goes out when you set one', () => {
  assert.strictEqual(buildPayload(rel, 'o/r', { ping: '@everyone' }).content, '@everyone');
  assert.deepStrictEqual(buildPayload(rel, 'o/r', { ping: '<@&123>' }).allowed_mentions, { parse: [], roles: ['123'] });
});
test('only real Discord webhook addresses are accepted', () => {
  assert.ok(validWebhook('https://discord.com/api/webhooks/123456/abc-DEF_1'));
  assert.ok(!validWebhook('https://evil.example/api/webhooks/123/abc'));
  assert.ok(!validWebhook(''));
});
