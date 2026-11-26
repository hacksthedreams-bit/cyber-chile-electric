/* ============ Efectos: titulares, inclinación, imanes, parallax, vuelo al carrito ============ */

/* Divide un titular en palabras (conserva <em>, <span> y <br>) para animarlo palabra a palabra */
function splitWords(el) {
  if (!el || reduceMotion || el.dataset.split) return;
  let k = 0;
  const walk = node => {
    [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(t => {
          if (!t) return;
          if (/^\s+$/.test(t)) { frag.append(' '); return; }
          const w = document.createElement('span'); w.className = 'w';
          const i = document.createElement('span'); i.textContent = t; w.append(i);
          w.style.setProperty('--k', k++); frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el); el.dataset.split = '1';
}
function splitAll(root = document) {
  $$('.hero h1, .page-hero h1, .sec-head h2, .planner h2, .split h2, .cta-band h2, .notfound h1', root).forEach(splitWords);
}

/* Inclinación 3D + foco de luz + botones magnéticos (solo con puntero fino) */
const finePointer = matchMedia('(hover:hover) and (pointer:fine)').matches;
function initPointerFx() {
  if (!finePointer || reduceMotion) return;
  const TILT = '.cat,.proj-card,.info-card,.pc';
  let raf = 0, ev = null;
  document.addEventListener('pointermove', e => {
    ev = e; if (raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0; const t = ev.target.closest ? ev.target : null; if (!t) return;
      const c = t.closest(TILT);
      if (c) {
        const r = c.getBoundingClientRect(), x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
        const max = c.classList.contains('pc') ? 3 : 4.5;
        c.style.setProperty('--ry', (x * max).toFixed(2) + 'deg'); c.style.setProperty('--rx', (-y * max).toFixed(2) + 'deg');
        c.style.setProperty('--mx', (ev.clientX - r.left) + 'px'); c.style.setProperty('--my', (ev.clientY - r.top) + 'px');
      }
      const b = t.closest('.btn:not(.sm)');
      if (b) { const r = b.getBoundingClientRect(); b.style.setProperty('--tx', (((ev.clientX - r.left) / r.width - .5) * 10).toFixed(1) + 'px'); b.style.setProperty('--ty', (((ev.clientY - r.top) / r.height - .5) * 8).toFixed(1) + 'px'); }
    });
  }, { passive: true });
  document.addEventListener('pointerout', e => {
    const c = e.target.closest && e.target.closest(TILT);
    if (c && !c.contains(e.relatedTarget)) { c.style.setProperty('--rx', '0deg'); c.style.setProperty('--ry', '0deg'); }
    const b = e.target.closest && e.target.closest('.btn');
    if (b && !b.contains(e.relatedTarget)) { b.style.setProperty('--tx', '0px'); b.style.setProperty('--ty', '0px'); }
  }, { passive: true });
}

/* Parallax y volver arriba, enganchados al scroll */
let totop;
function initScrollFx() {
  totop = document.createElement('button'); totop.className = 'totop'; totop.type = 'button'; totop.setAttribute('aria-label', 'Volver arriba');
  totop.innerHTML = `<svg class="ring" viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="24"/></svg>${icon('arrow').replace('<svg ', '<svg style="transform:rotate(-90deg)" ')}`;
  document.body.append(totop);
  totop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  let tick = false;
  const run = () => {
    tick = false; const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
    document.documentElement.style.setProperty('--sy', Math.min(y, 900));
    totop.classList.toggle('on', y > 700); totop.style.setProperty('--prog', h > 0 ? Math.min(1, y / h).toFixed(3) : 0);
    if (!reduceMotion) $$('[data-parallax]').forEach(el => { const r = el.getBoundingClientRect(); if (r.bottom < -80 || r.top > innerHeight + 80) return; el.style.setProperty('--p', Math.max(0, Math.min(1, (r.top + r.height / 2) / innerHeight)).toFixed(3)); });
  };
  addEventListener('scroll', () => { if (!tick) { tick = true; requestAnimationFrame(run); } }, { passive: true });
  addEventListener('resize', run, { passive: true }); run();
}

/* Vuelo del producto hacia el carrito */
function flyToCart(from) {
  if (reduceMotion || !from || !from.getBoundingClientRect) return;
  const cb = $('.cart-btn'); if (!cb || !cb.getBoundingClientRect) return;
  const a = from.getBoundingClientRect(), b = cb.getBoundingClientRect();
  const holder = from.closest('.pc,.pdp'); const img = holder && $('.pc-media img, .pgal-main img', holder);
  const dot = document.createElement('div'); dot.className = 'fly';
  if (img) dot.style.backgroundImage = `url("${img.currentSrc || img.src}")`; else dot.style.background = 'var(--blue)';
  document.body.append(dot);
  const sx = a.left + a.width / 2 - 27, sy = a.top + a.height / 2 - 27, ex = b.left + b.width / 2 - 27, ey = b.top + b.height / 2 - 27;
  const anim = dot.animate([
    { transform: `translate(${sx}px,${sy}px) scale(.9)`, opacity: 1 },
    { transform: `translate(${(sx + ex) / 2}px,${Math.min(sy, ey) - 90}px) scale(.8)`, opacity: 1, offset: .5 },
    { transform: `translate(${ex}px,${ey}px) scale(.25)`, opacity: .2 },
  ], { duration: 780, easing: 'cubic-bezier(.5,0,.3,1)' });
  anim.onfinish = () => { dot.remove(); cb.classList.remove('wiggle'); void cb.offsetWidth; cb.classList.add('wiggle'); };
}
