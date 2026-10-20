'use strict';
// Posts a Discord announcement when a release is published.
//   In GitHub Actions: runs from .github/workflows/announce.yml (reads the release from the event).
//   By hand:           DISCORD_WEBHOOK_URL=... node scripts/announce.js --dry     (prints the message, sends nothing)
// The webhook address is a secret. It is only ever read from the environment and never printed.
const fs = require('fs');

const COLOR = 0x00342e;                     // teal accent of the embed's left bar
const HOOK_RE = /^https:\/\/(?:ptb\.|canary\.)?discord(?:app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/;

function validWebhook(url) { return typeof url === 'string' && HOOK_RE.test(url.trim()); }

// "What's new" section of the release notes (any heading level), up to the next heading or bold label line.
function whatsNew(body) {
  const m = /^#{1,4}[ \t]*what['’]?s new[ \t]*\r?\n([\s\S]*?)(?=^(?:#{1,4}[ \t]|\*\*)|(?![\s\S]))/im.exec(body || '');
  return m ? m[1].trim() : '';
}
function clip(s, n) { s = String(s || ''); return s.length <= n ? s : s.slice(0, n - 1).trimEnd() + '…'; }
function sha(body) { const m = /\b([A-Fa-f0-9]{64})\b/.exec(body || ''); return m ? m[1].toUpperCase() : ''; }
function mb(bytes) { const v = bytes / 1048576; return v >= 10 ? `${Math.floor(v)} MB` : `${v.toFixed(1)} MB`; }

function buildPayload(release, repo, opts = {}) {
  const [owner, name] = String(repo).split('/');
  const site = `https://${owner}.github.io/${name}/`;
  const asset = (release.assets || []).find((a) => /\.exe$/i.test(a.name)) || null;
  const news = whatsNew(release.body);
  const version = String(release.name || release.tag_name || '').replace(/^GONEXT_LEAF\s+/i, '') || String(release.tag_name);
  const hash = sha(release.body);

  const lines = [
    news ? clip(news, 1200) : 'A new version of GONEXT_LEAF is ready to download.',
    '',
    `**[DOWNLOAD_PAGE](${site})**  ·  [Release notes](${release.html_url})` + (opts.discord ? `  ·  [Feedback and issues](${opts.discord})` : ''),
  ];
  const fields = [
    { name: 'VERSION', value: `\`${version}\``, inline: true },
    { name: 'PLATFORM', value: '`Windows 10 / 11`', inline: true },
  ];
  if (asset) fields.push({ name: 'DOWNLOAD', value: `\`${mb(asset.size)}\``, inline: true });
  if (hash) fields.push({ name: 'SHA-256', value: '```' + hash + '```', inline: false });

  const ping = (opts.ping || '').trim();
  const payload = {
    username: 'GONEXT',
    content: ping || undefined,
    allowed_mentions: ping ? { parse: ping.includes('@everyone') || ping.includes('@here') ? ['everyone'] : [], roles: (ping.match(/<@&(\d+)>/g) || []).map((x) => x.replace(/\D/g, '')) } : { parse: [] },
    embeds: [{
      author: { name: 'GONEXT_LEAF  //  NEW_VERSION' },
      title: clip(`${version} is out`, 250),
      url: site,
      description: lines.join('\n'),
      color: COLOR,
      fields,
      footer: { text: release.prerelease ? 'GONEXT_LEAF  ·  early access' : 'GONEXT_LEAF' },
      timestamp: release.published_at || new Date().toISOString(),
    }],
  };
  return payload;
}

// The Discord invite from site.config.js, if one is set there.
function discordInvite() {
  try {
    const m = /discordUrl:\s*'(https:\/\/(?:discord\.gg|discord\.com\/invite)\/[\w-]+\/?)'/.exec(fs.readFileSync(require('path').join(__dirname, '..', 'site.config.js'), 'utf8'));
    return m ? m[1] : '';
  } catch { return ''; }
}

async function latestRelease(repo, token) {
  const res = await fetch(`https://api.github.com/repos/${repo}/releases?per_page=1`, {
    headers: { 'User-Agent': 'announce', Accept: 'application/vnd.github+json', ...(token ? { Authorization: `Bearer ${token}` } : {}) },
  });
  if (!res.ok) throw new Error(`GitHub API ${res.status}`);
  const list = await res.json();
  if (!list.length) throw new Error('No release found yet.');
  return list[0];
}

async function main() {
  const dry = process.argv.includes('--dry');
  const repo = process.env.GITHUB_REPOSITORY || process.env.REPO;
  if (!repo || !repo.includes('/')) throw new Error('Set GITHUB_REPOSITORY=owner/repo');
  let release = null;
  const ev = process.env.GITHUB_EVENT_PATH;
  if (ev && fs.existsSync(ev)) { try { release = JSON.parse(fs.readFileSync(ev, 'utf8')).release || null; } catch { /* manual run */ } }
  if (!release) release = await latestRelease(repo, process.env.GITHUB_TOKEN);

  const payload = buildPayload(release, repo, { ping: process.env.DISCORD_PING, discord: discordInvite() });
  if (dry) { console.log(JSON.stringify(payload, null, 2)); return; }

  const hook = process.env.DISCORD_WEBHOOK_URL;
  if (!validWebhook(hook)) throw new Error('DISCORD_WEBHOOK_URL is missing or is not a Discord webhook address.');
  const res = await fetch(hook.trim() + '?wait=true', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
  if (!res.ok) throw new Error(`Discord answered ${res.status}`);
  console.log('Announcement sent.');
}

if (require.main === module) main().catch((e) => { console.error(e.message); process.exit(1); });
module.exports = { buildPayload, whatsNew, sha, validWebhook, mb };
