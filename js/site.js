(function () {
  'use strict';
  const S = window.SITE || {}, $ = (id) => document.getElementById(id);
  const set = (id, t) => { const el = $(id); if (el && t) el.textContent = t; };
  ['ver', 'ver2', 'd-ver'].forEach((id) => set(id, S.version));
  set('fname', S.fileName); set('d-file', S.fileName); set('d-size', S.size);
  const ready = typeof S.downloadUrl === 'string' && /^https:\/\//.test(S.downloadUrl);
  for (const id of ['dl-btn', 'dl-btn2']) {
    const b = $(id); if (!b) continue;
    if (ready) { b.href = S.downloadUrl; b.setAttribute('aria-disabled', 'false'); b.setAttribute('download', S.fileName || ''); }
    else { b.textContent = 'COMING_SOON'; }
  }
  if (ready) set('dl-meta', `${S.fileName}${S.size ? ' · ' + S.size + ' installed' : ''} · Windows 10 or 11, 64-bit`);
  if (typeof S.discordUrl === 'string' && /^https:\/\/(discord\.gg|discord\.com\/invite)\/[\w-]+\/?$/.test(S.discordUrl)) {
    for (const id of ['dc-btn', 'dc-btn2']) { const b = $(id); if (b) { b.href = S.discordUrl; b.hidden = false; } }
    for (const id of ['feedback', 'nav-dc']) { const el = $(id); if (el) el.hidden = false; }
  }
  if (S.contact) { const c = $('contact'); c.hidden = false; c.textContent = S.contact; }
  if (Array.isArray(S.screenshots) && S.screenshots.length) {
    const box = $('shots'); box.hidden = false;
    for (const s of S.screenshots) {
      const f = document.createElement('figure'), i = document.createElement('img'), c = document.createElement('figcaption');
      i.src = s.src; i.alt = s.caption || 'Screenshot'; i.loading = 'lazy'; c.textContent = s.caption || '';
      f.append(i, c); box.append(f);
    }
  }
  // Latest patch block: the newest entry of patches.config.js, shown as a panel that opens the patch notes page at that version.
  (function () {
    const list = (Array.isArray(window.PATCHES) ? window.PATCHES : []).filter((p) => p && /^\d{1,9}\.\d{1,9}\.\d{1,9}$/.test(p.version));
    if (!list.length) return;
    const key = (v) => v.split('.').map(Number);
    list.sort((a, b) => { const x = key(a.version), y = key(b.version); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i]; return 0; });
    const p = list[0], notes = (Array.isArray(p.notes) ? p.notes : []).filter((n) => typeof n === 'string');
    set('p-ver', 'V' + p.version); set('p-date', p.date); set('p-title', p.title || 'Version ' + p.version);
    const ul = $('p-notes');
    for (const n of notes.slice(0, 4)) { const li = document.createElement('li'); li.textContent = n; ul.append(li); }
    if (notes.length > 4) { const li = document.createElement('li'); li.className = 'ph-extra'; li.textContent = `+ ${notes.length - 4} more`; ul.append(li); }
    if (list.length > 1) set('p-more', `ALL_PATCH_NOTES (${list.length})`);
    $('patch-card').href = 'patches.html#v' + p.version;
    $('patch').hidden = false; $('nav-patch').hidden = false;
  })();
})();
