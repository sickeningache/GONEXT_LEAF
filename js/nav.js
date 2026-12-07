(function () {
  'use strict';
  // Page transitions between the pages of this site, in the app's style: the content fades up and out, a 1px scan line sweeps under the
  // header, the next page's header stays put and its content rises in, block by block (like the app's page switch).
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LEAVE_MS = 300, ENTER_MS = 1100;
  let leaving = false;

  const endEnter = () => setTimeout(() => root.classList.remove('pg-enter'), ENTER_MS);
  if (root.classList.contains('pg-enter')) endEnter();

  // Patch page title: letter-by-letter rise, the same as the front page and the app's opening.
  const h1 = document.querySelector('h1[data-letters]');
  if (h1 && !window.__lettersDone && !document.querySelector('script[src$="fx.js"]')) {
    const t = h1.textContent; h1.textContent = ''; h1.setAttribute('aria-label', t);
    [...t].forEach((c, i) => { const s = document.createElement('span'); s.setAttribute('aria-hidden', 'true'); s.style.animationDelay = `${120 + i * 45}ms`; s.textContent = c; h1.append(s); });
    requestAnimationFrame(() => h1.classList.add('go'));
  }

  document.addEventListener('click', (e) => {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest && e.target.closest('a[href]'); if (!a || a.target || a.hasAttribute('download')) return;
    let url; try { url = new URL(a.href, location.href); } catch { return; }
    if (url.origin !== location.origin) return;
    const same = url.pathname.replace(/index\.html$/, '') === location.pathname.replace(/index\.html$/, '');
    if (same) return;                                           // a jump within this page: normal smooth scroll
    try { sessionStorage.setItem('gnl-nav', '1'); } catch { /* */ }
    if (reduced) return;                                        // no animation: just go
    e.preventDefault(); if (leaving) return; leaving = true;
    root.classList.remove('pg-enter'); root.classList.add('pg-leave');
    setTimeout(() => { location.href = url.href; }, LEAVE_MS);
  });

  // Back/forward can restore this page from the browser cache in its "leaving" state: bring it back in.
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false; root.classList.remove('pg-leave');
    try { sessionStorage.removeItem('gnl-nav'); } catch { /* */ }
    if (!reduced) { root.classList.remove('pg-enter'); void root.offsetWidth; root.classList.add('pg-enter'); endEnter(); }
  });
})();
