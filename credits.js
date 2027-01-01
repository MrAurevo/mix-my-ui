/* même choix de langue que l'outil */
(() => {
  const CLE = 'melangeur-langue', q = new URLSearchParams(location.search).get('lang');
  let g; try { g = localStorage[CLE]; } catch {}
  let l = [q, g].find(x => x === 'fr' || x === 'en') || (/^fr/i.test(navigator.language) ? 'fr' : 'en');
  const pose = () => {
    document.documentElement.lang = l;
    document.title = l === 'fr' ? 'Crédits, UI Shaker' : 'Credits, UI Shaker';
    for (const b of document.querySelectorAll('[data-l]')) b.setAttribute('aria-pressed', b.dataset.l === l);
    const r = document.querySelector('#retour'); if (r) r.href = './?lang=' + l;
  };
  pose();
  addEventListener('DOMContentLoaded', () => {
    pose();
    for (const b of document.querySelectorAll('[data-l]')) b.onclick = () => { l = b.dataset.l; try { localStorage[CLE] = l; } catch {} pose(); };
  });
})();
