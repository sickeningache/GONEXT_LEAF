(function () {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement, $ = (id) => document.getElementById(id);
  const h = (tag, attrs, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs || {})) { if (k === 'style') Object.assign(e.style, v); else e.setAttribute(k, v); } e.append(...kids); return e; };
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  // headline letters: the same letter-by-letter rise as the app's opening
  const letters = (el, delay) => { const t = el.textContent; el.textContent = ''; el.setAttribute('aria-label', t); [...t].forEach((c, i) => { const s = h('span', { 'aria-hidden': 'true', style: { animationDelay: `${delay + i * 55}ms` } }, c); el.append(s); }); };
  const h1 = document.querySelector('h1[data-letters]'); if (h1) letters(h1, 0);

  // scroll reveal
  const targets = [...document.querySelectorAll('.block h2, .grid article, .split p, .steps li, .card, .ph, .callout, .note, .shots figure')];
  let io = null;
  if (!reduced && 'IntersectionObserver' in window) {
    targets.forEach((el, i) => { el.classList.add('rv'); });
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { const sib = [...e.target.parentElement.children].indexOf(e.target); e.target.style.animationDelay = `${Math.min(sib, 6) * 70}ms`; e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
  }
  const startPage = () => { if (h1) h1.classList.add('go'); if (io) targets.forEach((el) => io.observe(el)); };

  // nav underline follows the section in view
  const links = [...document.querySelectorAll('.top nav a')];
  if ('IntersectionObserver' in window) {
    const so = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('.block[id]').forEach((s) => so.observe(s));
  }

  if (reduced || !root.classList.contains('intro')) { root.classList.remove('intro'); startPage(); return; }   // no opening when arriving from another page of the site

  // opening sequence: same composition as the app's (rings, brackets, rules, letters, 40-cell bar, steps, count), then fade into the page
  const cells = Array.from({ length: 40 }, () => h('i'));
  const title = h('div', { class: 'bf-title' }); [...'GONEXT_LEAF'].forEach((c, i) => title.append(h('span', { style: { animationDelay: `${500 + i * 65}ms` } }, c)));
  const STEPS = ['PAGE_ASSETS', 'RELEASE_INFO', 'VERSION_INFO', 'DOWNLOAD_LINK'];
  const stepEls = STEPS.map((n) => h('li', {}, h('span', {}, n), h('span', { class: 'ok' }, 'OK')));
  const label = h('div', { class: 'boot-label' }, 'INITIALIZING'), bar = h('div', { class: 'boot-bar' }, ...cells), pct = h('span', {}, '0');
  const boot = h('div', { id: 'boot', 'aria-hidden': 'true' }, h('div', { class: 'stage' },
    h('i', { class: 'pat2 t' }), h('i', { class: 'pat2 b' }),
    h('i', { class: 'bk-ring r1' }), h('i', { class: 'bk-ring r2' }), h('i', { class: 'bk-ring r3' }),
    h('i', { class: 'bk-corner tl' }), h('i', { class: 'bk-corner tr' }), h('i', { class: 'bk-corner bl' }), h('i', { class: 'bk-corner br' }),
    h('div', { class: 'bk-meta l' }, `GONEXT_LEAF ${(window.SITE && window.SITE.version) || ''}`), h('div', { class: 'bk-meta r' }, 'DBD COMPANION'),
    h('div', { class: 'bk-center' }, h('i', { class: 'bk-rule' }), title, h('i', { class: 'bk-rule dn' }), h('div', { class: 'bk-bar' }, label, bar)),
    h('ul', { class: 'boot-steps' }, ...stepEls), h('div', { class: 'bk-count' }, pct, h('em', {}, '%'))));
  document.body.append(boot);

  (async () => {
    const total = 2300, t0 = performance.now(); let skip = false;
    const sk = () => { skip = true; }; addEventListener('keydown', sk, { once: true }); addEventListener('pointerdown', sk, { once: true });
    await new Promise((res) => { const tick = () => {
      const p = skip ? 1 : Math.min(1, (performance.now() - t0) / total), on = Math.round(p * 40);
      cells.forEach((c, i) => c.classList.toggle('on', i < on)); stepEls.forEach((li, i) => li.classList.toggle('on', p >= (i + 1) / (STEPS.length + 1)));
      pct.textContent = String(Math.round(p * 100)); label.textContent = p >= 1 ? 'READY' : 'INITIALIZING'; p >= 1 ? res() : requestAnimationFrame(tick); }; tick(); });
    await wait(skip ? 0 : 700); boot.classList.add('out'); await wait(skip ? 150 : 420);
    root.classList.add('ready'); boot.classList.add('done'); startPage();
    setTimeout(() => { boot.remove(); root.classList.remove('intro', 'ready'); }, 650);
  })();
})();
