/* ============ Vistas: catálogo, ficha, carrito, formularios y páginas ============ */
const SORTS = { rel: 'Destacados', 'price-asc': 'Precio: menor a mayor', 'price-desc': 'Precio: mayor a menor', name: 'Nombre A–Z', stock: 'Mayor stock' };
const PAGE = 24;
const hdr = (title, crumbs, lead = '') => `<section class="page-hero"><div class="shell"><nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a>${crumbs.map(c => `<i>/</i>${c[1] ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span>${esc(c[0])}</span>`}`).join('')}</nav><h1>${title}</h1>${lead ? `<p class="lead" style="color:var(--on-dark-muted)">${lead}</p>` : ''}</div></section>`;

/* ---- catálogo ---- */
const CS = { q: '', g: '', b: '', s: 'rel', stock: false, min: '', max: '', v: 'grid', n: PAGE };
function parseCatalog(q) {
  Object.assign(CS, { q: q.get('q') || '', g: q.get('g') || '', b: q.get('b') || '', s: SORTS[q.get('s')] ? q.get('s') : 'rel', stock: q.get('stock') === '1', min: q.get('min') || '', max: q.get('max') || '', v: q.get('v') === 'list' ? 'list' : store.get('view', 'grid'), n: PAGE });
}
function filterProds(skip) {
  const words = plain(CS.q).trim().split(/\s+/).filter(Boolean);
  const min = +CS.min || 0, max = +CS.max || Infinity;
  return PRODS.filter(p => (!words.length || words.every(w => p.hay.includes(w))) && (skip === 'g' || !CS.g || p.group === CS.g) && (skip === 'b' || !CS.b || p.brand === CS.b) && (!CS.stock || p.stock > 0) && (p.price >= min || p.ask) && (p.price <= max || p.ask));
}
function sortProds(a) {
  const r = [...a];
  const by = { 'price-asc': (x, y) => x.price - y.price, 'price-desc': (x, y) => y.price - x.price, name: (x, y) => x.name.localeCompare(y.name, 'es-CL'), stock: (x, y) => y.stock - x.stock, rel: (x, y) => (y.photo - x.photo) || (GROUP_ORDER.indexOf(x.group) - GROUP_ORDER.indexOf(y.group)) || x.name.localeCompare(y.name, 'es-CL') };
  return r.sort(by[CS.s]);
}
function catalogHTML() {
  const gOpts = GROUP_ORDER.map(g => ({ g }));
  return `${hdr('Ferretería <span class="grad-text">eléctrica</span>', [['Catálogo']], 'Precio y stock a la vista. Filtra por categoría, marca o disponibilidad.')}
  <div class="shell pad" id="buscar"><div class="toolbar">
    <div class="search" role="search">${icon('search')}<input id="q" class="input" type="search" placeholder="Busca por nombre, marca o código…" value="${esc(CS.q)}" aria-label="Buscar en el catálogo" autocomplete="off"></div>
    <label class="sr-only" for="sort">Ordenar</label><select id="sort" class="input" style="width:auto">${Object.entries(SORTS).map(([k, v]) => `<option value="${k}" ${CS.s === k ? 'selected' : ''}>${v}</option>`).join('')}</select>
    <div class="seg-mini" role="group" aria-label="Vista"><button type="button" data-view="grid" aria-pressed="${CS.v === 'grid'}" aria-label="Cuadrícula">${icon('grid')}</button><button type="button" data-view="list" aria-pressed="${CS.v === 'list'}" aria-label="Lista">${icon('list')}</button></div>
    <button class="btn ghost sm filter-btn" type="button" id="open-f">${icon('filter')} Filtros</button></div>
  <div class="cat-layout"><aside class="filters" id="filters" aria-label="Filtros">
    <div style="display:flex;justify-content:space-between;align-items:center"><strong style="font:800 20px var(--font-display)">Filtros</strong><button class="btn ghost sm" type="button" id="clear-f">Limpiar</button></div>
    <div><h3>Categoría</h3><div class="f-list" id="f-g"></div></div>
    <div><h3>Marca</h3><div class="f-list" id="f-b"></div></div>
    <div><h3>Precio (CLP)</h3><div class="price-row"><input id="pmin" class="input" inputmode="numeric" placeholder="Mín." value="${esc(CS.min)}" aria-label="Precio mínimo"><input id="pmax" class="input" inputmode="numeric" placeholder="Máx." value="${esc(CS.max)}" aria-label="Precio máximo"></div></div>
    <label class="f-switch">Solo con stock<input id="f-stock" type="checkbox" ${CS.stock ? 'checked' : ''}></label>
    <button class="btn block" type="button" id="apply-f" style="display:none">Ver resultados</button>
  </aside><div><div class="result-meta"><span id="count"></span><div class="active-chips" id="chips"></div></div><div id="results"></div></div></div></div>`;
}
function bindCatalog(root) {
  const $r = id => $(id, root);
  const grid = $r('#results'), count = $r('#count'), chips = $r('#chips');
  const sync = () => {
    const p = new URLSearchParams();
    if (CS.q) p.set('q', CS.q); if (CS.g) p.set('g', CS.g); if (CS.b) p.set('b', CS.b); if (CS.s !== 'rel') p.set('s', CS.s); if (CS.stock) p.set('stock', '1'); if (CS.min) p.set('min', CS.min); if (CS.max) p.set('max', CS.max); if (CS.v === 'list') p.set('v', 'list');
    history.replaceState(null, '', '#/catalogo' + (p.toString() ? '?' + p : ''));
  };
  const facets = () => {
    const gc = filterProds('g').reduce((m, p) => (m[p.group] = (m[p.group] || 0) + 1, m), {});
    const bc = filterProds('b').reduce((m, p) => p.brand ? (m[p.brand] = (m[p.brand] || 0) + 1, m) : m, {});
    $r('#f-g').innerHTML = `<button class="f-opt" type="button" data-g="" aria-pressed="${!CS.g}">Todas<em>${Object.values(gc).reduce((a, b) => a + b, 0)}</em></button>` + GROUP_ORDER.map(g => `<button class="f-opt" type="button" data-g="${g}" aria-pressed="${CS.g === g}">${esc(CATEGORIAS[g])}<em>${gc[g] || 0}</em></button>`).join('');
    $r('#f-b').innerHTML = `<button class="f-opt" type="button" data-b="" aria-pressed="${!CS.b}">Todas</button>` + BRAND_COUNT.map(([b]) => `<button class="f-opt" type="button" data-b="${esc(b)}" aria-pressed="${CS.b === b}">${esc(b)}<em>${bc[b] || 0}</em></button>`).join('');
  };
  const paint = (keepN) => {
    if (!keepN) CS.n = PAGE;
    const all = sortProds(filterProds()), shown = all.slice(0, CS.n);
    count.innerHTML = `<b>${all.length}</b> producto${all.length !== 1 ? 's' : ''}`;
    const ch = [];
    if (CS.q) ch.push(['q', `“${CS.q}”`]); if (CS.g) ch.push(['g', CATEGORIAS[CS.g]]); if (CS.b) ch.push(['b', CS.b]); if (CS.stock) ch.push(['stock', 'Con stock']); if (CS.min || CS.max) ch.push(['price', `${CS.min ? CLP(+CS.min) : '$0'} – ${CS.max ? CLP(+CS.max) : '∞'}`]);
    chips.innerHTML = ch.map(([k, t]) => `<span class="achip">${esc(t)}<button type="button" data-rmf="${k}" aria-label="Quitar filtro ${esc(t)}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button></span>`).join('');
    grid.innerHTML = all.length ? `<div class="grid-products ${CS.v}">${shown.map((p, i) => card(p, i)).join('')}</div>${all.length > shown.length ? `<div class="more"><button class="btn ghost" type="button" id="more">Mostrar más (${all.length - shown.length})</button></div>` : ''}`
      : `<div class="empty">${icon('search')}<h3>No encontramos productos</h3><p>Prueba con otras palabras o quita algún filtro.</p><div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn sm" type="button" id="reset-f">Limpiar filtros</button><a class="btn ghost sm" href="#/cotizar">Pedir asesoría</a></div></div>`;
    facets(); sync(); reveal(grid);
  };
  const reset = () => { Object.assign(CS, { q: '', g: '', b: '', s: 'rel', stock: false, min: '', max: '' }); $r('#q').value = ''; $r('#sort').value = 'rel'; $r('#pmin').value = ''; $r('#pmax').value = ''; $r('#f-stock').checked = false; paint(); };
  let t; $r('#q').addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { CS.q = e.target.value; paint(); }, 160); });
  $r('#sort').addEventListener('change', e => { CS.s = e.target.value; paint(); });
  $r('#f-stock').addEventListener('change', e => { CS.stock = e.target.checked; paint(); });
  ['#pmin', '#pmax'].forEach(id => $r(id).addEventListener('input', e => { clearTimeout(t); t = setTimeout(() => { CS[id === '#pmin' ? 'min' : 'max'] = e.target.value.replace(/\D/g, ''); paint(); }, 280); }));
  $r('#clear-f').addEventListener('click', reset);
  const fEl = $r('#filters');
  $r('#open-f').addEventListener('click', () => { fEl.classList.add('on'); scrim.classList.add('on'); $r('#apply-f').style.display = ''; });
  $r('#apply-f').addEventListener('click', closeAll);
  $r('#buscar').addEventListener('click', e => {
    const g = e.target.closest('[data-g]'), b = e.target.closest('[data-b]'), v = e.target.closest('[data-view]'), rf = e.target.closest('[data-rmf]');
    if (g) { CS.g = g.dataset.g; paint(); }
    else if (b) { CS.b = b.dataset.b; paint(); }
    else if (v) { CS.v = v.dataset.view; store.set('view', CS.v); $$('[data-view]', root).forEach(x => x.setAttribute('aria-pressed', x === v)); paint(true); }
    else if (rf) { const k = rf.dataset.rmf; if (k === 'price') { CS.min = CS.max = ''; $r('#pmin').value = $r('#pmax').value = ''; } else if (k === 'stock') { CS.stock = false; $r('#f-stock').checked = false; } else { CS[k] = ''; if (k === 'q') $r('#q').value = ''; } paint(); }
    else if (e.target.closest('#more')) { CS.n += PAGE; paint(true); }
    else if (e.target.closest('#reset-f')) reset();
  });
  paint();
  if (location.hash.includes('focus')) $r('#q').focus();
}

/* ---- ficha de producto ---- */
function productHTML(sku) {
  const p = BY_SKU.get(sku); if (!p) return notFoundHTML();
  const st = stockState(p);
  const rel = PRODS.filter(x => x.group === p.group && x.sku !== p.sku && canBuy(x)).sort((a, b) => (b.photo - a.photo)).slice(0, 8);
  const src = p.source ? `<p class="src">Fuente de referencia: <a href="${esc(p.source[1])}" target="_blank" rel="noopener noreferrer">${esc(p.source[0])}</a></p>` : '';
  const photoSrc = FOTOS[p.sku] ? `<p class="src">Foto exacta por código. Fuente: <a href="${esc(FOTOS[p.sku])}" target="_blank" rel="noopener noreferrer">ver origen</a></p>` : '';
  const rows = [['Código (SKU)', p.sku], ['Categoría', p.cat], p.brand && ['Marca', p.brand], ['Presentación', p.unit || 'unidad'], ['Disponibilidad', stockText(p)]].filter(Boolean);
  return `${hdr(esc(p.name), [['Catálogo', '#/catalogo'], [p.cat, `#/catalogo?g=${p.group}`]])}
  <div class="shell pad"><div class="pdp">
    <div><div class="pgal-main" id="gal">${p.photo ? productImg(p, 720) : art(p)}${p.photo ? '' : '<span class="ref">Ilustración referencial: aún no tenemos la foto de este producto.</span>'}</div></div>
    <div class="p-info" data-qtywrap>
      <div class="p-meta">${p.brand ? `<span class="badge" style="background:var(--surface-2);box-shadow:none">${esc(p.brand)}</span>` : ''}<span>SKU ${esc(p.sku)}</span><i class="dot"></i><a href="#/catalogo?g=${p.group}" style="color:var(--blue);font-weight:600">${esc(p.cat)}</a></div>
      <div class="p-price">${p.ask || !p.price ? '<b>Consultar</b><span>precio según modelo</span>' : `<b>${CLP(p.price)}</b><span>por ${esc(p.unit || 'unidad')} · IVA incl.</span>`}</div>
      <div class="stock ${st}"><i></i>${stockText(p)}</div>${p.stock > 0 ? `<div class="meter ${st === 'low' ? 'low' : ''}"><span style="--w:${Math.min(100, p.stock * 4)}%"></span></div>` : ''}
      <p class="p-desc">${esc(p.desc)}</p>
      ${p.needsModel ? `<div class="notice">${icon('warn')}<span><b>Confirma el modelo.</b> Antes de comprar, verifica que este producto sea compatible con tu instalación. Si tienes dudas, te asesoramos.</span></div>` : ''}
      ${canBuy(p) ? `<div class="buy"><div class="qty" role="group" aria-label="Cantidad"><button type="button" id="qm" aria-label="Menos">−</button><output id="qv">1</output><button type="button" id="qp" aria-label="Más">+</button></div><button class="btn" style="flex:1" type="button" data-add="${esc(p.sku)}">${icon('cart')} Agregar al carrito</button></div>`
        : `<div class="buy"><a class="btn" style="flex:1" href="#/cotizar?sku=${encodeURIComponent(p.sku)}">${icon('mail')} ${p.stock <= 0 ? 'Consultar disponibilidad' : 'Consultar precio'}</a></div>`}
      <a class="btn ghost sm" style="align-self:flex-start" href="#/cotizar?sku=${encodeURIComponent(p.sku)}">¿Dudas? Pregúntanos por este producto</a>
      <div class="perks"><div class="perk">${icon('pin')}Retiro en Batuco</div><div class="perk">${icon('truck')}Despacho a regiones y comunas</div><div class="perk">${icon('shield')}Garantía legal</div></div>
      <table class="specs"><tbody>${rows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>
      ${photoSrc}${src}
    </div></div>
    ${rel.length ? `<div style="margin-top:clamp(40px,6vw,80px)"><div class="sec-head"><h2 style="font-size:clamp(24px,3vw,34px)">También te puede servir</h2></div><div class="grid-products">${rel.slice(0, 4).map((x, i) => card(x, i)).join('')}</div></div>` : ''}</div>`;
}
function bindProduct(root, sku) {
  const p = BY_SKU.get(sku); if (!p) return;
  const qv = $('#qv', root); if (qv) {
    $('#qm', root).addEventListener('click', () => { qv.textContent = Math.max(1, +qv.textContent - 1); });
    $('#qp', root).addEventListener('click', () => { qv.textContent = Math.min(p.stock, +qv.textContent + 1); });
  }
  const gal = $('#gal', root);
  if (gal && p.photo && matchMedia('(hover:hover)').matches) {
    gal.addEventListener('pointermove', e => { const r = gal.getBoundingClientRect(); gal.style.setProperty('--zx', ((e.clientX - r.left) / r.width * 100) + '%'); gal.style.setProperty('--zy', ((e.clientY - r.top) / r.height * 100) + '%'); });
    gal.addEventListener('pointerenter', () => gal.classList.add('zoom')); gal.addEventListener('pointerleave', () => gal.classList.remove('zoom'));
  }
  document.title = `${p.name} · Cyber Chile Electric`;
  const ld = document.createElement('script'); ld.type = 'application/ld+json'; ld.id = 'ld'; ld.textContent = JSON.stringify({ '@context': 'https://schema.org', '@type': 'Product', name: p.name, sku: p.sku, ...(p.brand && { brand: { '@type': 'Brand', name: p.brand } }), description: p.desc, ...(p.price && !p.ask && { offers: { '@type': 'Offer', priceCurrency: 'CLP', price: p.price, availability: p.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock' } }) });
  $('#ld')?.remove(); document.head.append(ld);
}

/* ---- carrito y pedido ---- */
const ORDER = store.get('order', { nombre: '', correo: '', telefono: '', entrega: 'retiro', comuna: '', region: '', nota: '' });
function orderText(o) {
  const lines = Cart.items.map(i => { const p = BY_SKU.get(i.sku); return `• ${i.qty} × ${p.name} (SKU ${p.sku}) — ${CLP(p.price * i.qty)}`; });
  return `Pedido para Cyber Chile Electric\n\n${lines.join('\n')}\n\nSubtotal: ${CLP(Cart.total())} (IVA incluido)\nEntrega: ${o.entrega === 'retiro' ? 'Retiro en Batuco' : `Despacho a ${o.comuna}${o.region ? ', ' + o.region : ''}`}\n\nNombre: ${o.nombre}\nCorreo: ${o.correo}\nTeléfono: ${o.telefono || '—'}${o.nota ? `\nNota: ${o.nota}` : ''}`;
}
function sendButtons(text, subject) {
  const wa = waLink(text), mail = CT.correo ? `mailto:${CT.correo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}` : '';
  return `<div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center"><button class="btn" type="button" data-copy="#sumtxt">${icon('copy')} Copiar resumen</button>${wa ? `<a class="btn amber" href="${wa}" target="_blank" rel="noopener noreferrer">${icon('wa')} Enviar por WhatsApp</a>` : ''}${mail ? `<a class="btn ghost" href="${mail}">${icon('mail')} Enviar por correo</a>` : ''}</div>${wa || mail ? '' : `<p class="src" style="max-width:52ch">Aún no hay un canal de recepción conectado, así que nada se envía solo. Copia el resumen y envíalo a la tienda.</p>`}`;
}
function cartHTML() {
  if (!Cart.items.length) return `${hdr('Tu carrito', [['Carrito']])}<div class="shell pad"><div class="empty">${icon('cart')}<h3>Tu carrito está vacío</h3><p>Agrega productos desde el catálogo.</p><a class="btn" href="#/catalogo">Ir al catálogo</a></div></div>`;
  const o = ORDER;
  return `${hdr('Confirmar pedido', [['Carrito']], 'Revisa tus productos y deja tus datos para coordinar la entrega.')}
  <div class="shell pad"><div class="checkout"><div style="display:grid;gap:22px">
    <div class="card"><h2>Productos (${Cart.count()})</h2><div id="clines">${Cart.items.map(lineHTML).join('')}</div></div>
    <form class="card" id="order" novalidate><h2>Tus datos</h2><div class="form-grid">
      <div class="field"><label for="o-n">Nombre y apellido</label><input class="input" id="o-n" name="nombre" autocomplete="name" required value="${esc(o.nombre)}"></div>
      <div class="field"><label for="o-c">Correo</label><input class="input" id="o-c" name="correo" type="email" autocomplete="email" required value="${esc(o.correo)}"></div>
      <div class="field full"><label for="o-t">Teléfono o WhatsApp <small>(opcional)</small></label><input class="input" id="o-t" name="telefono" type="tel" autocomplete="tel" value="${esc(o.telefono)}"></div>
      <div class="field full"><span class="l" style="font-weight:600;font-size:14px">¿Cómo quieres recibirlo?</span><div class="choice">
        <label><input type="radio" name="entrega" value="retiro" ${o.entrega === 'retiro' ? 'checked' : ''}><span><b>Retiro en Batuco</b><small>Coordinamos día y horario contigo.</small></span></label>
        <label><input type="radio" name="entrega" value="despacho" ${o.entrega === 'despacho' ? 'checked' : ''}><span><b>Despacho</b><small>Costo y plazo se informan antes de pagar.</small></span></label></div></div>
      <div class="field" data-desp ${o.entrega === 'retiro' ? 'hidden' : ''}><label for="o-co">Comuna</label><input class="input" id="o-co" name="comuna" autocomplete="address-level2" value="${esc(o.comuna)}"></div>
      <div class="field" data-desp ${o.entrega === 'retiro' ? 'hidden' : ''}><label for="o-r">Región</label><input class="input" id="o-r" name="region" autocomplete="address-level1" value="${esc(o.region)}"></div>
      <div class="field full"><label for="o-no">Nota <small>(opcional)</small></label><textarea class="input" id="o-no" name="nota">${esc(o.nota)}</textarea></div></div>
      <p class="src" id="o-err" role="alert" style="color:var(--red);margin-top:12px" hidden></p>
      <button class="btn block" type="submit" style="margin-top:20px">Preparar pedido ${icon('arrow', 'arrow')}</button></form></div>
    <aside class="card sticky"><h2>Resumen</h2><div class="sum-row"><span>Subtotal</span><span id="s-sub">${CLP(Cart.total())}</span></div><div class="sum-row"><span>Despacho</span><span>Se informa antes de pagar</span></div><div class="sum-row total"><span>Total</span><span id="s-tot">${CLP(Cart.total())}</span></div>
      <p class="src" style="margin-top:14px">Los precios incluyen IVA. En esta etapa el pedido se coordina con la tienda; no se cobra nada en el sitio.</p><button class="btn ghost sm block" type="button" id="empty-cart" style="margin-top:14px">Vaciar carrito</button></aside></div></div>`;
}
function bindCart(root) {
  const f = $('#order', root); if (!f) return () => {};
  const refresh = () => { if (!Cart.items.length) { render(); return; } $('#clines', root).innerHTML = Cart.items.map(lineHTML).join(''); $('#s-sub', root).textContent = $('#s-tot', root).textContent = CLP(Cart.total()); };
  Cart.subs.add(refresh);
  $('#empty-cart', root).addEventListener('click', () => { Cart.clear(); });
  f.addEventListener('change', e => { if (e.target.name === 'entrega') $$('[data-desp]', f).forEach(x => x.hidden = e.target.value === 'retiro'); });
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)); Object.assign(ORDER, d); store.set('order', ORDER);
    const err = $('#o-err', f); const bad = !d.nombre.trim() ? 'Escribe tu nombre.' : !/^\S+@\S+\.\S+$/.test(d.correo) ? 'Revisa tu correo.' : d.entrega === 'despacho' && !d.comuna.trim() ? 'Indica la comuna de despacho.' : '';
    if (bad) { err.textContent = bad; err.hidden = false; return; }
    const text = orderText(d);
    $('#vista').innerHTML = `${hdr('Pedido listo', [['Carrito', '#/carrito'], ['Resumen']])}<div class="shell pad"><div class="card ok-box"><span class="tick"><svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></span><h2 style="margin:0">Tu pedido está listo para enviar</h2><p class="lead">Revisa el resumen y envíalo a la tienda para confirmar disponibilidad, despacho y forma de pago.</p><pre class="summary" id="sumtxt">${esc(text)}</pre>${sendButtons(text, 'Pedido Cyber Chile Electric')}<a class="btn ghost sm" href="#/catalogo">Seguir comprando</a></div></div>`;
    scrollTo({ top: 0, behavior: 'smooth' });
  });
  return () => Cart.subs.delete(refresh);
}

/* ---- cotización / contacto ---- */
function quoteHTML(q) {
  const sku = q.get('sku'), p = sku && BY_SKU.get(sku);
  const plan = q.get('plan') ? store.get('plan', '') : '';
  const pre = p ? `Hola, quiero consultar por: ${p.name} (SKU ${p.sku}).` : plan ? `${plan}\n\nQuiero que me ayuden a ajustar este plan a mi espacio.` : '';
  return `${hdr('Pide tu <span class="grad-text">asesoría</span>', [['Asesoría']], 'Cuéntanos qué necesitas y te respondemos con una propuesta clara.')}
  <div class="shell pad"><div class="contact-grid"><div class="card"><h2>Qué conviene contarnos</h2>
    ${[['Dónde es', 'Comuna y tipo de recinto: casa, local o bodega.'], ['Qué quieres ver o hacer', 'Accesos, patio, caja, bodega… o el trabajo eléctrico que necesitas.'], ['Qué ya tienes', 'Equipos, grabador o cableado existentes.']].map(([t, d]) => `<div class="cfact">${icon('check')}<div><b>${t}</b><span>${d}</span></div></div>`).join('')}</div>
    <form class="card" id="quote" novalidate><div class="form-grid">
      <div class="field"><label for="q-n">Nombre</label><input class="input" id="q-n" name="nombre" autocomplete="name" required></div>
      <div class="field"><label for="q-c">Correo</label><input class="input" id="q-c" name="correo" type="email" autocomplete="email" required></div>
      <div class="field"><label for="q-t">Teléfono o WhatsApp <small>(opcional)</small></label><input class="input" id="q-t" name="telefono" type="tel" autocomplete="tel"></div>
      <div class="field"><label for="q-co">Comuna</label><input class="input" id="q-co" name="comuna" autocomplete="address-level2" placeholder="Batuco, Lampa…"></div>
      <div class="field full"><label for="q-e">Tipo de proyecto</label><select class="input" id="q-e" name="tipo"><option>Cámaras e instalación</option><option>Materiales eléctricos</option><option>Ambas cosas</option><option>Otra consulta</option></select></div>
      <div class="field full"><label for="q-m">Cuéntanos tu necesidad</label><textarea class="input" id="q-m" name="mensaje" rows="6" required>${esc(pre)}</textarea></div></div>
      <p class="src" id="q-err" role="alert" style="color:var(--red);margin-top:12px" hidden></p>
      <button class="btn block" type="submit" style="margin-top:20px">Preparar mi consulta ${icon('arrow', 'arrow')}</button></form></div></div>`;
}
function bindQuote(root) {
  const f = $('#quote', root); if (!f) return;
  if (!f.mensaje.value && !new URLSearchParams(location.hash.split('?')[1] || '').get('plan')) f.tipo.value = 'Cámaras e instalación';
  f.addEventListener('submit', e => {
    e.preventDefault(); const d = Object.fromEntries(new FormData(f)); const err = $('#q-err', f);
    const bad = !d.nombre.trim() ? 'Escribe tu nombre.' : !/^\S+@\S+\.\S+$/.test(d.correo) ? 'Revisa tu correo.' : d.mensaje.trim().length < 8 ? 'Cuéntanos un poco más.' : '';
    if (bad) { err.textContent = bad; err.hidden = false; return; }
    const text = `Consulta para Cyber Chile Electric\nProyecto: ${d.tipo}\n\n${d.mensaje}\n\nNombre: ${d.nombre}\nCorreo: ${d.correo}\nTeléfono: ${d.telefono || '—'}\nComuna: ${d.comuna || '—'}`;
    $('#vista').innerHTML = `${hdr('Mensaje listo', [['Asesoría', '#/cotizar'], ['Resumen']])}<div class="shell pad"><div class="card ok-box"><span class="tick"><svg viewBox="0 0 24 24"><path d="m5 12.500 4.500 4.500L19 7.500"/></svg></span><h2 style="margin:0">Tu consulta está lista</h2><p class="lead">Envíala a la tienda para recibir tu propuesta.</p><pre class="summary" id="sumtxt">${esc(text)}</pre>${sendButtons(text, 'Consulta Cyber Chile Electric')}<a class="btn ghost sm" href="#/">Volver al inicio</a></div></div>`;
    scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---- páginas ---- */
function aboutHTML() {
  return `${hdr('Quiénes <span class="grad-text">somos</span>', [['Quiénes somos']], 'Ferretería eléctrica e instalación de cámaras en Batuco, Lampa.')}
  <section class="section"><div class="shell about-grid"><div class="rv"><span class="eyebrow">Cyber Chile Electric</span><h2 style="font-size:clamp(28px,3.8vw,44px);margin:14px 0 16px">Cerca de ti, con lo que necesitas.</h2><div class="prose"><p>Somos una ferretería eléctrica en Batuco, comuna de Lampa. Vendemos protecciones, cables, placas, herramientas y materiales, y además asesoramos e instalamos cámaras de seguridad para casas, comercios y bodegas.</p><p>Creemos que comprar bien parte por ver el precio, el stock y la referencia exacta. Por eso mostramos todo con claridad y te ayudamos a elegir cuando hay dudas.</p></div><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:24px"><a class="btn" href="#/catalogo">Ver catálogo ${icon('arrow', 'arrow')}</a><a class="btn ghost" href="#/contacto">Contacto</a></div></div>
    <div class="photo rv right" style="--i:2"><img data-parallax src="${asset('taller-editorial-1200.webp')}" alt="Mesa de trabajo con protecciones eléctricas, cable azul y cámaras de seguridad" loading="lazy" decoding="async"></div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="cards3">${[['box', 'Stock y precio a la vista', 'Cada ficha muestra precio, unidades disponibles y la referencia del producto.'], ['tool', 'Asesoría para elegir', 'Si no sabes qué modelo o cuántas unidades necesitas, te orientamos.'], ['cam', 'Instalación de cámaras', 'Definimos puntos, equipos y cableado, y dejamos todo funcionando.']].map(([i, t, d], k) => `<div class="info-card rv" style="--i:${k}"><span class="ci">${icon(i)}</span><h3>${t}</h3><p>${d}</p></div>`).join('')}</div></div></section>`;
}
function contactHTML() {
  const f = [['pin', 'Dirección', CT.direccion || 'Batuco, Lampa · dirección exacta por confirmar'], ['clock', 'Horario', CT.horario || 'Por confirmar'], ['phone', 'Teléfono / WhatsApp', CT.telefono || 'Por confirmar'], ['mail', 'Correo', CT.correo || 'Por confirmar']];
  return `${hdr('Contacto y <span class="grad-text">ubicación</span>', [['Contacto']])}
  <div class="shell pad"><div class="contact-grid"><div class="card"><h2>Cómo encontrarnos</h2>${f.map(([i, t, v]) => `<div class="cfact">${icon(i)}<div><b>${t}</b><span>${esc(v)}</span></div></div>`).join('')}
    <a class="btn ghost block" style="margin-top:18px" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Batuco+Lampa+Chile">${icon('pin')} Abrir en Google Maps</a></div>
    <div class="card" style="background:linear-gradient(135deg,var(--navy-800),#0c3a78);color:#fff;border:0"><h2 style="color:#fff">¿Prefieres que te asesoremos?</h2><p style="color:#cfe3fb;margin-bottom:22px">Déjanos tu necesidad y te respondemos con una propuesta.</p><a class="btn white" href="#/cotizar">Pedir asesoría ${icon('arrow', 'arrow')}</a></div></div></div>`;
}
function faqPage() { return `${hdr('Preguntas <span class="grad-text">frecuentes</span>', [['Preguntas']])}<div class="shell pad">${faqHTML()}</div>`; }
const POL_KEYS = ['envios', 'cambios', 'terminos', 'privacidad'];
function policyHTML(key) {
  const m = (typeof MARCO_CHILE !== 'undefined' && MARCO_CHILE[key]) || POLITICAS[key]; if (!m) return notFoundHTML();
  const srcs = m.sources || (m.source ? [m.source] : []);
  const nav = POL_KEYS.map(k => { const t = ((typeof MARCO_CHILE !== 'undefined' && MARCO_CHILE[k]) || POLITICAS[k]).title; return `<a href="#/${k}" ${k === key ? 'aria-current="page"' : ''}>${esc(t)}</a>`; }).join('');
  return `${hdr(esc(m.title), [['Información', ''], [m.title]], esc(m.intro))}
  <div class="shell pad"><div class="policy"><nav aria-label="Información de compra">${nav}</nav><div>${m.sections.map(([t, d]) => `<section><h2>${esc(t)}</h2><p>${esc(d)}</p></section>`).join('')}
    ${m.pdf ? `<p style="margin-top:22px"><a class="btn ghost sm" href="${asset('legal/' + m.pdf)}" download="${esc(m.pdf)}">${icon('download')} Descargar borrador en PDF</a></p>` : ''}
    ${srcs.length ? `<p class="srcs">Fuentes: ${srcs.map(s => `<a href="${esc(s[1])}" target="_blank" rel="noopener noreferrer">${esc(s[0])}</a>`).join(' · ')}</p>` : ''}
    <p class="srcs">Borrador de referencia: el negocio debe validarlo antes de operar.</p></div></div></div>`;
}
function notFoundHTML() { return `<div class="shell notfound"><b>404</b><h1 style="font-size:clamp(26px,3.4vw,40px)">No encontramos esa página</h1><p class="lead">Puede que el enlace haya cambiado.</p><div style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center"><a class="btn" href="#/">Ir al inicio</a><a class="btn ghost" href="#/catalogo">Ver catálogo</a></div></div>`; }
