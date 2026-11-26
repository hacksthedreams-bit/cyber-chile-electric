/* ============ Enrutador y arranque ============ */
let cleanup = [];
const TITLES = { '': 'Cámaras y ferretería eléctrica', seguridad: 'Cámaras e instalación', catalogo: 'Ferretería eléctrica', carrito: 'Tu pedido', cotizar: 'Pide tu asesoría', nosotros: 'Quiénes somos', contacto: 'Contacto y ubicación', preguntas: 'Preguntas frecuentes', envios: 'Envíos y retiro', cambios: 'Cambios y devoluciones', terminos: 'Términos de compra', privacidad: 'Privacidad' };

function render() {
  const firstRender = !render.first;
  const raw = location.hash.slice(1);
  const [path, qs] = (raw || '/').split('?');
  const q = new URLSearchParams(qs || '');
  const seg = path.split('/').filter(Boolean);
  const name = seg[0] || '';
  const main = $('#vista');
  cleanup.forEach(f => f()); cleanup = [];
  $('#ld')?.remove();
  document.body.dataset.page = name || 'inicio';
  let html, after = () => {};
  switch (name) {
    case '': html = homeHTML(); after = r => { cleanup.push(startHero(r)); bindPlanner(r); bindRail(r); }; break;
    case 'seguridad': html = seguridadHTML(); after = r => bindPlanner(r); break;
    case 'catalogo': parseCatalog(q); html = catalogHTML(); after = r => bindCatalog(r); break;
    case 'producto': html = productHTML(decodeURIComponent(seg[1] || '')); after = r => bindProduct(r, decodeURIComponent(seg[1] || '')); break;
    case 'carrito': html = cartHTML(); after = r => cleanup.push(bindCart(r)); break;
    case 'cotizar': html = quoteHTML(q); after = r => bindQuote(r); break;
    case 'nosotros': html = aboutHTML(); break;
    case 'contacto': html = contactHTML(); break;
    case 'preguntas': html = faqPage(); break;
    case 'envios': case 'cambios': case 'terminos': case 'privacidad': html = policyHTML(name); break;
    default: html = notFoundHTML();
  }
  main.innerHTML = html;
  const p = name === 'producto' ? BY_SKU.get(decodeURIComponent(seg[1] || '')) : null;
  document.title = `${p ? p.name : (TITLES[name] ?? 'Página no encontrada')} · Cyber Chile Electric`;
  $$('.primary a').forEach(a => { const h = a.getAttribute('href').slice(2); a.toggleAttribute('aria-current', (h && name === h) || (h === 'catalogo' && name === 'producto')); if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'page'); });
  splitAll(main); after(main); reveal(main); countUp(main);
  closeAll();
  render.first = true;
  if (!firstRender) { scrollTo({ top: 0, behavior: 'instant' }); main.parentElement.focus({ preventScroll: true }); }
  const ann = $('#anuncio'); if (ann) ann.textContent = document.title;
}
function bindRail(root) {
  const rail = $('#rail', root); if (!rail) return;
  $$('[data-rail]', root).forEach(b => b.addEventListener('click', () => rail.scrollBy({ left: +b.dataset.rail * (rail.clientWidth * .8), behavior: 'smooth' })));
}

const canVT = 'startViewTransition' in document && !reduceMotion;
function navigate() {
  if (canVT && render.first) {
    const root = document.documentElement; root.classList.add('vt');
    document.startViewTransition(() => { render(); }).finished.finally(() => root.classList.remove('vt'));
  } else render();
}
function boot() {
  document.documentElement.classList.remove('no-js');
  initChrome(); mountDrawer(); mountPalette(); bindGlobal(); initPointerFx(); initScrollFx();
  addEventListener('hashchange', () => {
    const h = location.hash;
    if (h && !h.startsWith('#/') && h.length > 1) { const el = document.getElementById(decodeURIComponent(h.slice(1))); if (el) { el.scrollIntoView({ behavior: 'smooth' }); return; } }
    navigate();
  });
  render();
}
boot();
