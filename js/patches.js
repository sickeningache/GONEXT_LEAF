(function () {
  'use strict';
  const S = window.SITE || {}, $ = (id) => document.getElementById(id);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const key = (v) => v.split('.').map(Number);
  const list = (Array.isArray(window.PATCHES) ? window.PATCHES : []).filter((p) => p && /^\d{1,9}\.\d{1,9}\.\d{1,9}$/.test(p.version));
  list.sort((a, b) => { const x = key(a.version), y = key(b.version); for (let i = 0; i < 3; i++) if (x[i] !== y[i]) return y[i] - x[i]; return 0; });
  if (S.version) $('ver2').textContent = S.version;
  const notesOf = (p) => (Array.isArray(p.notes) ? p.notes : []).filter((n) => typeof n === 'string');
  const ul = (p, cls) => { const u = el('ul', cls); notesOf(p).forEach((n) => u.append(el('li', '', n))); return u; };

  if (!list.length) { $('pn-latest').append(el('p', 'note', 'No patch notes yet.')); return; }
  $('pn-lead').textContent = list.length === 1 ? 'Everything that changed in GONEXT_LEAF. One release so far.' : `Everything that changed in GONEXT_LEAF, newest first. ${list.length} releases so far.`;

  // Latest: the same panel as on the front page, fully open.
  const p = list[0], latest = el('div', 'ph'); latest.dataset.v = p.version;   // no id: the browser must not jump to it by itself, mark() decides
  const side = el('div', 'ph-side'); side.append(el('span', 'ph-tag', 'LATEST'), el('span', 'ph-ver', 'V' + p.version), el('span', 'ph-date', p.date || ''));
  const body = el('div', 'ph-body'); body.append(el('h3', 'ph-title', p.title || 'Version ' + p.version), ul(p, 'ph-notes'));
  const pat = el('i', 'pat'); pat.setAttribute('aria-hidden', 'true');
  latest.append(pat, side, body); $('pn-latest').append(latest);

  // Older: an accordion. Each row opens with a smooth height animation; the whole row is the button.
  const older = list.slice(1), rows = [];
  if (older.length) {
    $('pn-older-wrap').hidden = false;
    older.forEach((q, i) => {
      const row = el('div', 'pn-row'); row.dataset.v = q.version;
      const btn = el('button', 'pn-btn'); btn.type = 'button'; btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-controls', 'pn-c' + i);
      btn.append(el('span', 'pn-ver', 'V' + q.version), el('span', 'pn-title', q.title || ''), el('span', 'pn-date', q.date || ''), el('span', 'pn-icon'));
      const wrap = el('div', 'pn-panel'); wrap.id = 'pn-c' + i; wrap.setAttribute('role', 'region');
      const inner = el('div', 'pn-inner'); inner.append(ul(q, 'ph-notes')); wrap.append(inner);
      btn.onclick = () => { toggle(row, !row.classList.contains('open')); syncAll(); };
      row.append(btn, wrap); $('pn-list').append(row); rows.push(row);
    });
  }
  function toggle(row, open) { row.classList.toggle('open', open); row.querySelector('.pn-btn').setAttribute('aria-expanded', String(open)); }
  const allBtn = $('pn-all');
  function syncAll() { const all = rows.length && rows.every((r) => r.classList.contains('open')); allBtn.textContent = all ? 'COLLAPSE_ALL' : 'EXPAND_ALL'; allBtn.setAttribute('aria-pressed', String(all)); }
  allBtn.onclick = () => { const open = !rows.every((r) => r.classList.contains('open')); rows.forEach((r) => toggle(r, open)); syncAll(); };

  // patches.html#v1.0.0 (the link in the app's update card): open that patch, scroll to it and mark it.
  const mark = () => {
    document.querySelectorAll('.target').forEach((n) => n.classList.remove('target'));
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch { /* */ }
    const t = /^v\d{1,9}\.\d{1,9}\.\d{1,9}$/.test(id) ? document.querySelector(`[data-v="${id.slice(1)}"]`) : null;
    if (!t) return;
    if (t.classList.contains('pn-row')) { toggle(t, true); syncAll(); }
    t.classList.add('target');
    if (t === latest) return;   // the newest patch is already in view below the header: no jump
    const arriving = document.documentElement.classList.contains('pg-enter');
    setTimeout(() => t.scrollIntoView({ block: 'center', behavior: arriving || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }), arriving ? 0 : 60);
  };
  window.addEventListener('hashchange', mark); mark();
})();
