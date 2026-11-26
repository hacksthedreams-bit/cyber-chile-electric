/* ============ Interfaz: tarjetas, cabecera, carrito lateral, buscador, efectos ============ */
function card(p, i = 0) {
  const st = stockState(p);
  const media = p.photo ? productImg(p, 360) : art(p);
  const price = p.ask || !p.price ? '<span class="price">Consultar<small>Precio según modelo</small></span>' : `<span class="price">${CLP(p.price)}<small>por ${esc(p.unit || 'unidad')}</small></span>`;
  return `<article class="pc rv" style="--i:${Math.min(i % 8, 7)}" data-sku="${esc(p.sku)}">
    <div class="pc-media">${media}
      <div class="badges">${p.brand ? `<span class="badge">${esc(p.brand)}</span>` : ''}${st === 'low' ? `<span class="badge low">${stockText(p)}</span>` : ''}${st === 'out' ? '<span class="badge out">Sin stock</span>' : ''}</div>
      ${p.photo ? '' : '<span class="ref">Ilustración referencial</span>'}
    </div>
    <div class="pc-body">
      <span class="pc-brand">${esc(p.cat)}</span>
      <h3 class="pc-name"><a href="#/producto/${encodeURIComponent(p.sku)}">${esc(p.name)}</a></h3>
      <div class="pc-foot">${price}
        ${canBuy(p) ? `<button class="add" type="button" data-add="${esc(p.sku)}" aria-label="Agregar al carrito: ${esc(p.name)}">${icon('plus')}</button>` : `<a class="add" href="#/producto/${encodeURIComponent(p.sku)}" aria-label="Ver ficha: ${esc(p.name)}" style="background:var(--blue)">${icon('arrow')}</a>`}
      </div>
    </div></article>`;
}

/* ---- cabecera, tema, progreso ---- */
function initChrome() {
  const header = $('.site-header'), bar = $('.progress');
  let tick = false;
  const onScroll = () => {
    if (tick) return; tick = true;
    requestAnimationFrame(() => {
      const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
      header.classList.toggle('scrolled', y > 24);
      bar.style.transform = `scaleX(${h > 0 ? Math.min(1, y / h) : 0})`;
      tick = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  const root = document.documentElement;
  const themeBtn = $('#theme');
  const applyTheme = t => { if (t) root.dataset.theme = t; else delete root.dataset.theme; const dark = root.dataset.theme === 'dark'; themeBtn.innerHTML = icon(dark ? 'sun' : 'moon'); themeBtn.setAttribute('aria-label', dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'); };
  applyTheme(store.get('theme', null));
  themeBtn.addEventListener('click', () => { const dark = root.dataset.theme === 'dark'; const next = dark ? 'light' : 'dark'; store.set('theme', next); applyTheme(next); });

  // badge del carrito
  const count = $('#cart-count');
  let last = Cart.count();
  Cart.subs.add(() => { const n = Cart.count(); count.textContent = n; if (n > last) { count.classList.remove('bump'); void count.offsetWidth; count.classList.add('bump'); } last = n; });
  count.textContent = last;

  // reloj local
  const clock = $('[data-clock]');
  if (clock) { const f = () => { clock.textContent = new Date().toLocaleTimeString('es-CL', { hour: '2-digit', minute: '2-digit', timeZone: 'America/Santiago' }); }; f(); setInterval(f, 30000); }
  const open = $('.utility i');
  if (open) open.className = '';

  // menú móvil
  const mb = $('#menu'), nav = $('.primary');
  mb.addEventListener('click', () => { openDrawer('menu'); });
}

/* ---- apariciones al hacer scroll + efecto foco en tarjetas ---- */
let io;
function reveal(root = document) {
  const els = $$('.rv:not(.in)', root);
  if (reduceMotion || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
  io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: .08 });
  els.forEach(e => io.observe(e));
}
function countUp(root = document) {
  $$('[data-count]', root).forEach(el => {
    const to = +el.dataset.count, suf = el.dataset.suf || '';
    if (reduceMotion) { el.textContent = to.toLocaleString('es-CL') + suf; return; }
    const o = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; o.disconnect();
      const t0 = performance.now(), d = 1400;
      (function step(t) { const k = Math.min(1, (t - t0) / d), v = Math.round(to * (1 - Math.pow(1 - k, 4))); el.textContent = v.toLocaleString('es-CL') + suf; if (k < 1) requestAnimationFrame(step); })(t0);
    }, { threshold: .6 });
    o.observe(el);
  });
}

/* ---- cajón lateral (carrito / menú) ---- */
let drawerEl, scrim;
function mountDrawer() {
  drawerEl = document.createElement('aside'); drawerEl.className = 'drawer'; drawerEl.setAttribute('role', 'dialog'); drawerEl.setAttribute('aria-modal', 'true'); drawerEl.setAttribute('aria-hidden', 'true');
  scrim = document.createElement('div'); scrim.className = 'scrim';
  document.body.append(scrim, drawerEl);
  scrim.addEventListener('click', closeAll);
  Cart.subs.add(() => { if (drawerEl.dataset.kind === 'cart' && drawerEl.classList.contains('on')) renderDrawer('cart'); });
}
function lineHTML(it) {
  const p = BY_SKU.get(it.sku);
  return `<div class="line" data-sku="${esc(p.sku)}"><div class="th">${p.photo ? productImg(p, 360) : art(p)}</div>
    <div><h4><a href="#/producto/${encodeURIComponent(p.sku)}">${esc(p.name)}</a></h4><small>${CLP(p.price)} · ${esc(p.unit)}</small>
    <div class="ctl"><div class="qty"><button type="button" data-dec="${esc(p.sku)}" aria-label="Quitar uno">−</button><output>${it.qty}</output><button type="button" data-inc="${esc(p.sku)}" aria-label="Agregar uno" ${it.qty >= p.stock ? 'disabled' : ''}>+</button></div><button class="rm" type="button" data-rm="${esc(p.sku)}">Quitar</button></div></div>
    <div class="lp">${CLP(p.price * it.qty)}</div></div>`;
}
function renderDrawer(kind) {
  drawerEl.dataset.kind = kind;
  if (kind === 'cart') {
    const items = Cart.items;
    drawerEl.innerHTML = `<div class="drawer-head"><h2>Tu carrito</h2><button class="icon-btn" style="color:var(--text)" data-close aria-label="Cerrar">${icon('close')}</button></div>
      <div class="drawer-body">${items.length ? items.map(lineHTML).join('') : `<div class="empty-cart">${icon('cart')}<h3 style="color:var(--text)">Tu carrito está vacío</h3><p>Explora el catálogo y agrega lo que necesitas.</p><a class="btn sm" href="#/catalogo" data-close>Ver catálogo</a></div>`}</div>
      ${items.length ? `<div class="drawer-foot"><div class="row-between"><span>Subtotal (${Cart.count()} u.)</span><b>${CLP(Cart.total())}</b></div><p class="src">IVA incluido en los precios publicados. Despacho se informa al confirmar.</p><a class="btn block" href="#/carrito" data-close>Ir a confirmar pedido ${icon('arrow', 'arrow')}</a></div>` : ''}`;
  } else {
    const link = (h, t) => `<a href="${h}" data-close style="display:block;padding:16px 4px;border-bottom:1px solid var(--line);font:700 22px var(--font-display);letter-spacing:-.02em">${t}</a>`;
    drawerEl.innerHTML = `<div class="drawer-head"><h2>Menú</h2><button class="icon-btn" style="color:var(--text)" data-close aria-label="Cerrar">${icon('close')}</button></div>
      <div class="drawer-body">${link('#/', 'Inicio')}${link('#/seguridad', 'Cámaras e instalación')}${link('#/catalogo', 'Ferretería eléctrica')}${link('#/nosotros', 'Quiénes somos')}${link('#/contacto', 'Contacto')}${link('#/preguntas', 'Preguntas frecuentes')}</div>
      <div class="drawer-foot"><a class="btn block" href="#/cotizar" data-close>Pedir asesoría</a><button class="btn ghost block" type="button" data-toggle-theme>Cambiar tema claro / oscuro</button></div>`;
  }
}
function openDrawer(kind) {
  drawerEl._ret = document.activeElement;
  renderDrawer(kind);
  drawerEl.classList.add('on'); drawerEl.setAttribute('aria-hidden', 'false'); scrim.classList.add('on'); document.body.style.overflow = 'hidden';
  setTimeout(() => ($('[data-close]', drawerEl) || drawerEl).focus(), 60);
}
function closeAll() {
  const was = drawerEl.classList.contains('on') || pal.classList.contains('on');
  drawerEl.classList.remove('on'); drawerEl.setAttribute('aria-hidden', 'true'); scrim.classList.remove('on');
  closePalette(); $('.filters')?.classList.remove('on'); document.body.style.overflow = '';
  if (was) { const r = drawerEl._ret || palRet; if (r && r.focus && document.contains(r)) r.focus({ preventScroll: true }); drawerEl._ret = palRet = null; }
}

/* ---- buscador rápido (Ctrl+K o /) ---- */
let pal, palList, palIn, palSel = 0, palItems = [], palRet = null;
function mountPalette() {
  pal = document.createElement('div'); pal.className = 'palette'; pal.setAttribute('role', 'dialog'); pal.setAttribute('aria-label', 'Buscar productos');
  pal.innerHTML = `<div class="pin">${icon('search')}<input type="search" placeholder="Busca por nombre, marca o código…" aria-label="Buscar" autocomplete="off"><span class="kbd">Esc</span></div><ul role="listbox"></ul><div class="hint"><span>↑ ↓ navegar</span><span>Enter abrir</span><span>Esc cerrar</span></div>`;
  document.body.append(pal);
  palIn = $('input', pal); palList = $('ul', pal);
  palIn.addEventListener('input', renderPal);
  palIn.addEventListener('keydown', e => {
    if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palItems.length - 1, palSel + 1); markPal(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(0, palSel - 1); markPal(); }
    else if (e.key === 'Enter') { e.preventDefault(); const it = palItems[palSel]; if (it) { location.hash = `#/producto/${encodeURIComponent(it.sku)}`; closeAll(); } else if (palIn.value.trim()) { location.hash = `#/catalogo?q=${encodeURIComponent(palIn.value.trim())}`; closeAll(); } }
  });
  palList.addEventListener('click', e => { if (e.target.closest('a')) closeAll(); });
  $$('[data-search]').forEach(b => b.addEventListener('click', openPalette));
}
function markPal() { $$('a', palList).forEach((a, i) => { a.classList.toggle('sel', i === palSel); if (i === palSel) a.scrollIntoView({ block: 'nearest' }); }); }
function renderPal() {
  const q = plain(palIn.value).trim().split(/\s+/).filter(Boolean);
  palItems = (q.length ? PRODS.filter(p => q.every(w => p.hay.includes(w))) : PRODS.filter(p => p.photo)).slice(0, 8);
  palSel = 0;
  palList.innerHTML = palItems.length ? palItems.map(p => `<li><a href="#/producto/${encodeURIComponent(p.sku)}"><span class="pth">${p.photo ? productImg(p, 360) : art(p)}</span><span><span class="t">${esc(p.name)}</span><small>${esc(p.cat)}${p.brand ? ' · ' + esc(p.brand) : ''}</small></span><span class="pr">${p.price ? CLP(p.price) : ''}</span></a></li>`).join('') : `<li class="none">Sin resultados para “${esc(palIn.value)}”. Prueba con otra palabra o <a href="#/cotizar" style="color:var(--blue);font-weight:700" data-x>pide asesoría</a>.</li>`;
  markPal();
}
function openPalette() { palRet = document.activeElement; scrim.classList.add('on'); pal.classList.add('on'); document.body.style.overflow = 'hidden'; palIn.value = ''; renderPal(); setTimeout(() => palIn.focus(), 30); }
function closePalette() { pal && pal.classList.remove('on'); }

/* ---- eventos globales delegados ---- */
function bindGlobal() {
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      e.preventDefault(); const sku = add.dataset.add; const p = BY_SKU.get(sku);
      const qtyEl = add.closest('[data-qtywrap]') ? $('output', add.closest('[data-qtywrap]')) : null;
      const q = qtyEl ? +qtyEl.textContent : 1;
      if (Cart.add(sku, q)) {
        add.classList.add('done'); setTimeout(() => add.classList.remove('done'), 900); flyToCart(add);
        toast(`${p.name.length > 42 ? p.name.slice(0, 40) + '…' : p.name} agregado`, ['Ver carrito', '#/carrito']);
      } else toast('No hay más unidades disponibles');
      return;
    }
    const inc = e.target.closest('[data-inc]'), dec = e.target.closest('[data-dec]'), rm = e.target.closest('[data-rm]');
    if (inc) Cart.set(inc.dataset.inc, Cart.qtyOf(inc.dataset.inc) + 1);
    else if (dec) Cart.set(dec.dataset.dec, Cart.qtyOf(dec.dataset.dec) - 1);
    else if (rm) Cart.set(rm.dataset.rm, 0);
    if (e.target.closest('[data-cart]')) { e.preventDefault(); openDrawer('cart'); }
    if (e.target.closest('[data-toggle-theme]')) $('#theme').click();
    if (e.target.closest('[data-close]')) closeAll();
    const cp = e.target.closest('[data-copy]');
    if (cp) { e.preventDefault(); const src = $(cp.dataset.copy); copyText(src ? (src.value ?? src.textContent) : '').then(ok => toast(ok ? 'Copiado al portapapeles' : 'No se pudo copiar')); }
  });
  document.addEventListener('keydown', e => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openPalette(); }
    else if (e.key === '/' && !/input|textarea|select/i.test(document.activeElement.tagName)) { e.preventDefault(); openPalette(); }
    else if (e.key === 'Escape') closeAll();
    else if (e.key === 'Tab') {
      const box = drawerEl.classList.contains('on') ? drawerEl : pal.classList.contains('on') ? pal : $('.filters.on');
      if (!box) return;
      const f = $$('a[href],button:not([disabled]),input,select,textarea', box).filter(x => x.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}
