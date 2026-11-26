/* ============ Núcleo: utilidades, modelo de producto, carrito, avisos ============ */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plain = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const CLP = n => '$' + Math.round(n).toLocaleString('es-CL');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const CT = Object.assign({ whatsapp: '', telefono: '', correo: '', direccion: '', horario: '', rut: '' }, window.CONTACTO || {});
const asset = p => (window.CC_ASSETS && window.CC_ASSETS[p]) || 'assets/' + p;
const store = {
  get(k, d) { try { const v = localStorage.getItem('cc3:' + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem('cc3:' + k, JSON.stringify(v)); } catch {} },
};

/* ---- iconos (trazo) ---- */
const IC = {
  cam: '<rect x="3" y="6" width="13" height="9" rx="2"/><path d="m16 9 5-2v7l-5-2M8 15v4h7"/>',
  bolt: '<path d="m13 2-7 11h5l-1 9 8-12h-5l1-8z"/>',
  search: '<circle cx="10.5" cy="10.5" r="6"/><path d="m15 15 5 5"/>',
  cart: '<path d="M3 4h2l2.2 11h11.4l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  arrow: '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  left: '<path d="m15 5-7 7 7 7"/>', right: '<path d="m9 5 7 7-7 7"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  pin: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  shield: '<path d="M12 3 4 6v6c0 4.5 3.4 8 8 9 4.6-1 8-4.5 8-9V6z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
  truck: '<path d="M2 6h11v10H2zM13 10h4l4 3v3h-8"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
  tool: '<path d="M14.5 6.5a4 4 0 0 0-5 5L3 18l3 3 6.5-6.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  home: '<path d="m3 11 9-8 9 8v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  shop: '<path d="M4 9V4h16v5M3 9h18l-1 4a2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0 2 2 0 0 1-4 0zM5 14v6h14v-6"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5zM3 7.5l9 4.5 9-4.5M12 12v9"/>',
  warn: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5v.5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.5"/>',
  grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
  list: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
  panel: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h3M13 11h3M8 15h3M13 15h3"/>',
  light: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 0 1-12 0zM12 17v4"/>',
  cable: '<path d="M4 8c0-3 3-3 5-3h6c3 0 5 1.500 5 4s-2 4-5 4H9c-3 0-5 1.500-5 4s2 3 5 3h8"/>',
  net: '<rect x="3" y="14" width="18" height="6" rx="1.500"/><path d="M7 17h.01M11 17h.01M12 14V9M12 9a8 8 0 0 1 6 2M12 9a8 8 0 0 0-6 2"/>',
  wrench: '<path d="M21 6.500a5 5 0 0 1-7 5L6 19.500a2 2 0 0 1-3-3l8-8a5 5 0 0 1 5-7l-3 3 1 3 3 1z"/>',
  fix: '<path d="M4 20 14 10M14 10l-2-5 5-2 4 4-2 5zM4 20l3-1"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  wa: '<path d="M4 20l1.300-4A8 8 0 1 1 8 18.700z"/><path d="M9 9.500c0 3 2.500 5.500 5.500 5.500l1-1.500-2-1-1 .8a4 4 0 0 1-1.800-1.800l.8-1-1-2z"/>',
  download: '<path d="M12 4v11m-4-4 4 4 4-4M5 20h14"/>',
  eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  night: '<path d="M20 14.500A8 8 0 0 1 9.500 4a8 8 0 1 0 10.500 10.500z"/><path d="M16 4v3M14.500 5.500h3"/>',
  play: '<path d="M8 5v14l11-7z"/>',
};
const icon = (n, cls = '') => `<svg viewBox="0 0 24 24" ${cls ? `class="${cls}"` : ''} aria-hidden="true">${IC[n] || ''}</svg>`;
const GROUP_ICON = { protecciones: 'bolt', cables: 'cable', placas: 'plug', tableros: 'panel', conexiones: 'box', luces: 'light', herramientas: 'wrench', seguridad: 'cam', redes: 'net', taller: 'fix' };
const GROUP_ILLUS = { protecciones: 'interruptores', cables: 'cables', placas: 'enchufes', tableros: 'tableros', conexiones: 'tableros', luces: 'iluminacion', herramientas: 'herramientas', seguridad: 'seguridad', redes: 'redes', taller: 'quimicos' };

/* ---- modelo de producto ---- */
const BRAND_LIST = [['BTicino', /bticino/], ['Legrand', /legrand/], ['CHINT', /chint/], ['Schneider Electric', /schneider/], ['Bosch', /bosch/], ['3M', /\b3m\b/], ['Starrett', /starrett/], ['Renner', /renner/], ['Madeco', /madeco/], ['Lexo', /lexo/], ['Ekoline', /ekoline/], ['Gewiss', /gewiss/], ['Cisco', /cisco/], ['IMOU', /imou/], ['UNV', /\bunv\b/], ['Yealink', /yealink/], ['Martor', /martor|secumax/], ['Seal Bond', /seal bond/], ['Alpina', /alpina/], ['Craftsman', /craftsman/], ['Klingspor', /klingspor/], ['Kronenflex', /kronenflex/], ['MEC', /\bmec\b/]];
const brandOf = n => (BRAND_LIST.find(([, re]) => re.test(plain(n))) || [''])[0];
const PRODS = CATALOGO.map(p => ({
  ...p,
  brand: brandOf(p.name),
  photo: !!FOTOS[p.sku],
  desc: COPY_PRODUCTO[p.sku] || p.description,
  cat: CATEGORIAS[p.group] || p.group,
  hay: plain(`${p.name} ${p.sku} ${brandOf(p.name)} ${CATEGORIAS[p.group] || ''}`),
}));
const BY_SKU = new Map(PRODS.map(p => [p.sku, p]));
const GROUP_COUNT = PRODS.reduce((m, p) => (m[p.group] = (m[p.group] || 0) + 1, m), {});
const BRAND_COUNT = [...PRODS.reduce((m, p) => (p.brand && m.set(p.brand, (m.get(p.brand) || 0) + 1), m), new Map())].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'es-CL'));
const LOW = 3;
const canBuy = p => !p.ask && p.price > 0 && p.stock > 0;
const stockState = p => p.stock <= 0 ? 'out' : p.stock <= LOW ? 'low' : 'ok';
const stockText = p => p.stock <= 0 ? 'Sin stock' : p.stock <= LOW ? `Quedan ${p.stock}` : `${p.stock} disponibles`;
const art = p => window.illustration ? window.illustration({ n: p.name, sku: p.sku, c: GROUP_ILLUS[p.group] }).replace('class="il"', 'class="il art"') : icon(GROUP_ICON[p.group]);
const productImg = (p, size = 720) => `<img src="${asset(`productos/${p.sku}-${size}.webp`)}" alt="${esc(p.name)}" loading="lazy" decoding="async" width="${size}" height="${size}">`;

/* ---- carrito ---- */
const Cart = {
  items: store.get('cart', []).filter(i => BY_SKU.has(i.sku)),
  subs: new Set(),
  save() { store.set('cart', this.items); this.subs.forEach(f => f()); },
  count() { return this.items.reduce((n, i) => n + i.qty, 0); },
  total() { return this.items.reduce((n, i) => n + i.qty * BY_SKU.get(i.sku).price, 0); },
  qtyOf(sku) { return (this.items.find(i => i.sku === sku) || {}).qty || 0; },
  add(sku, qty = 1) {
    const p = BY_SKU.get(sku); if (!p || !canBuy(p)) return false;
    const it = this.items.find(i => i.sku === sku);
    const next = Math.min(p.stock, (it ? it.qty : 0) + qty);
    if (it) it.qty = next; else this.items.push({ sku, qty: next });
    this.save(); return true;
  },
  set(sku, qty) {
    const p = BY_SKU.get(sku); const it = this.items.find(i => i.sku === sku); if (!it) return;
    it.qty = Math.max(0, Math.min(p.stock, qty));
    if (!it.qty) this.items = this.items.filter(i => i !== it);
    this.save();
  },
  clear() { this.items = []; this.save(); },
};

/* ---- avisos ---- */
function toast(msg, link) {
  let box = $('.toasts'); if (!box) { box = document.createElement('div'); box.className = 'toasts'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.append(box); }
  const t = document.createElement('div'); t.className = 'toast';
  t.innerHTML = `${icon('check')}<span>${esc(msg)}</span>${link ? `<a href="${link[1]}">${esc(link[0])}</a>` : ''}`;
  box.append(t);
  while (box.children.length > 3) box.firstChild.remove();
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 360); }, 3200);
}
async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; } catch {
    const ta = document.createElement('textarea'); ta.value = text; ta.style.cssText = 'position:fixed;opacity:0'; document.body.append(ta); ta.select();
    try { return document.execCommand('copy'); } catch { return false; } finally { ta.remove(); }
  }
}
const waLink = text => CT.whatsapp ? `https://wa.me/${String(CT.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(text)}` : '';
