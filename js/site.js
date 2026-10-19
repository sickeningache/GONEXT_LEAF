(function () {
  'use strict';
  const S = window.SITE || {}, $ = (id) => document.getElementById(id);
  const set = (id, t) => { const el = $(id); if (el && t) el.textContent = t; };
  ['ver', 'ver2', 'd-ver'].forEach((id) => set(id, S.version));
  set('fname', S.fileName); set('hash-cmd', S.fileName && `Get-FileHash .\\${S.fileName}`); set('d-file', S.fileName); set('d-size', S.size);
  const ready = typeof S.downloadUrl === 'string' && /^https:\/\//.test(S.downloadUrl);
  for (const id of ['dl-btn', 'dl-btn2']) {
    const b = $(id); if (!b) continue;
    if (ready) { b.href = S.downloadUrl; b.setAttribute('aria-disabled', 'false'); b.setAttribute('download', S.fileName || ''); }
    else { b.textContent = 'COMING_SOON'; }
  }
  if (ready) set('dl-meta', `${S.fileName}${S.size ? ' · ' + S.size + ' installed' : ''} · Windows 10 or 11, 64-bit`);
  if (S.sha256) { set('hash', S.sha256); $('hash-box').hidden = false; }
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
})();
