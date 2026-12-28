/* Case study transition (index.html ↔ case studies): the page you're leaving blurs out while the next one
   comes into focus. The browser does the work (cross-document view transitions); the look is in site.css,
   under "Case study transition". Only the homepage and the case studies load this file, so Play and About
   change as usual. Browsers without support, and people who prefer reduced motion, just get the next page. */
(() => {
  const style = document.createElement('style');
  style.textContent = '@media (prefers-reduced-motion: no-preference){@view-transition{navigation:auto}}';
  document.head.append(style);

  // the homepage's opening animation (first visit) plays on its own, not through the blur
  addEventListener('pagereveal', e => {
    if (e.viewTransition && document.documentElement.classList.contains('opening')) e.viewTransition.skipTransition();
  });

  // the logo takes you back to the spot on the homepage you left from (the Back button already does)
  const HOME_Y = 'vt-home-y';
  const page = location.pathname.replace(/\.html$/, '').split('/').pop() || 'index';
  const isHome = page === 'index';
  try {
    if (isHome) {
      const y = +sessionStorage.getItem(HOME_Y), nav = performance.getEntriesByType('navigation')[0];
      sessionStorage.removeItem(HOME_Y);
      if (y && nav && nav.type === 'navigate') document.addEventListener('DOMContentLoaded', () => scrollTo(0, y), { once: true });
      document.addEventListener('click', e => { if (e.target.closest('a.card')) sessionStorage.setItem(HOME_Y, String(scrollY)); });
    }
  } catch (e) {}
})();
