'use strict';
// Posts the pinned info messages (banner, what it is, how to install, links) into a read-only Discord channel.
//   node scripts/post-info.js --dry      prints what would be sent, sends nothing
//   node scripts/post-info.js            sends it
// Needs DISCORD_INFO_WEBHOOK_URL (a webhook made in THAT channel). Keep it on your PC only; never commit it.
const fs = require('fs');
const path = require('path');

const REPO = process.env.REPO || 'sickeningache/GONEXT_LEAF';
const COLOR = 0x7ee0a8;
const HOOK_RE = /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/;

function config() {
  const cfg = {};
  try {
    const text = fs.readFileSync(path.join(__dirname, '..', 'site.config.js'), 'utf8');
    for (const k of ['version', 'discordUrl', 'size']) { const m = new RegExp(k + ":\\s*'([^']*)'").exec(text); cfg[k] = m ? m[1] : ''; }
  } catch { /* defaults below */ }
  return cfg;
}

function build(cfg) {
  const [owner, name] = REPO.split('/');
  const site = `https://${owner}.github.io/${name}/`;
  const repo = `https://github.com/${REPO}`;
  const releases = `${repo}/releases/latest`;
  const version = cfg.version || 'V1.0.0';
  const msgs = [];

  msgs.push({ file: path.join(__dirname, '..', 'assets', 'banner.png'), embeds: [{ color: COLOR, image: { url: 'attachment://banner.png' } }] });

  msgs.push({ embeds: [{
    color: COLOR, title: 'WHAT_IS_GONEXT_LEAF',
    description: 'Open beta of **GONEXT**, a Dead by Daylight companion for Windows. Anyone can download and use it, with no time limit.\n\n' +
      '**CLOCK_CALLOUTS**\nKeep map pictures in bundles, one picture per map.\n\n' +
      '**MAP_DETECTION**\nReads the map name from the screen while the game is in front and finds the matching picture.\n\n' +
      '**OVERLAY**\nShows the picture on top of the game where you placed it. Hide or show it with `Alt` `Shift` `H`. If detection misses a map, press `Alt` `Shift` `S`, type its name and press Enter.\n\n' +
      '**SHADER_MANAGEMENT**\nManage your ReShade presets and shader files without digging through Explorer.\n\n' +
      '**LOCAL_ONLY**\nNo account, no online login. Your pictures and settings stay on your PC.',
  }] });

  msgs.push({ embeds: [{
    color: COLOR, title: 'GET_STARTED',
    description: `**1.** Download the installer from the [website](${site}) or the [Releases page](${releases}).\n` +
      '**2.** Run it and pick your options. It installs for your own user and needs no admin rights.\n' +
      '**3.** Open GONEXT_LEAF and add your map pictures to a bundle.\n\n' +
      '**Windows warning?** The app is not code-signed yet, so Windows may show a SmartScreen notice. Click **More info**, then **Run anyway**.',
    fields: [
      { name: 'VERSION', value: `\`${version}\``, inline: true },
      { name: 'PLATFORM', value: '`Windows 10 / 11`', inline: true },
      { name: 'STATUS', value: '`Open beta`', inline: true },
    ],
  }] });

  const links = [`**[WEBSITE](${site})**  ·  download page`, `**[RELEASES](${releases})**  ·  every version`, `**[GITHUB](${repo})**  ·  the project page`];
  msgs.push({ embeds: [{ color: COLOR, title: 'LINKS', description: links.join('\n') }] });

  msgs.push({ embeds: [{
    color: COLOR, title: 'FEEDBACK_AND_ISSUES',
    description: 'This is an open beta, and what you report decides what gets fixed and added next. Found a bug or have an idea? Say so in the server.\n\n' +
      'A good report has:\n• your version (see Settings in the app)\n• what you did and what you expected\n• what happened instead\n• a screenshot if you can',
    footer: { text: 'GONEXT_LEAF  ·  open beta' },
  }] });

  return msgs.map((m) => ({ ...m, payload: { username: 'GONEXT', allowed_mentions: { parse: [] }, embeds: m.embeds } }));
}

async function send(hook, m) {
  let res;
  if (m.file) {
    const fd = new FormData();
    const payload = { ...m.payload, attachments: [{ id: 0, filename: 'banner.png' }] };
    fd.append('payload_json', JSON.stringify(payload));
    fd.append('files[0]', new Blob([fs.readFileSync(m.file)], { type: 'image/png' }), 'banner.png');
    res = await fetch(hook + '?wait=true', { method: 'POST', body: fd });
  } else {
    res = await fetch(hook + '?wait=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(m.payload) });
  }
  if (!res.ok) throw new Error(`Discord answered ${res.status}`);
}

async function main() {
  const msgs = build(config());
  if (process.argv.includes('--dry')) { console.log(JSON.stringify(msgs.map((m) => m.payload), null, 2)); console.log(`\n${msgs.length} messages (dry run, nothing sent)`); return; }
  const hook = (process.env.DISCORD_INFO_WEBHOOK_URL || '').trim();
  if (!HOOK_RE.test(hook)) throw new Error('DISCORD_INFO_WEBHOOK_URL is missing or is not a Discord webhook address.');
  for (const m of msgs) { await send(hook, m); await new Promise((r) => setTimeout(r, 900)); }
  console.log(`Posted ${msgs.length} messages.`);
}

if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { build, config };
