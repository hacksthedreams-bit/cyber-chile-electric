/* ============ Vistas: inicio, seguridad y planificador ============ */
const GROUP_ORDER = ['seguridad', 'protecciones', 'tableros', 'placas', 'cables', 'conexiones', 'luces', 'herramientas', 'redes', 'taller'];
const GROUP_BLURB = {
  seguridad: 'Cámaras IP y análogas, sirenas y accesorios para cuidar tu casa, local o bodega.',
  protecciones: 'Automáticos, diferenciales e interruptores de marcas reconocidas.',
  tableros: 'Gabinetes, barras y cajas para armar un tablero ordenado.',
  placas: 'Enchufes, placas y módulos para renovar tus puntos eléctricos.',
  cables: 'Conductores para tus circuitos.',
  conexiones: 'Conectores, canalización y terminales para unir bien.',
  luces: 'Luminarias y reflectores para accesos, patios y bodegas.',
  herramientas: 'Discos, sierras y corte para el trabajo de cada día.',
  redes: 'Placas, switches y repetidores para tu red.',
  taller: 'Selladores, pinturas y consumibles para el taller.',
};
const TOPICS = {
  seguridad: { eyebrow: 'Cámaras e instalación en Batuco', h: 'Mantén tu espacio<em>a la vista.</em>', lead: 'Elige qué zonas quieres vigilar. Te ayudamos a definir las cámaras y la instalación para tu casa o negocio.', cta: 'Ver cámaras e instalación', href: '#/seguridad', cta2: ['Armar mi plan', '#planificador'], media: 0 },
  ferreteria: { eyebrow: 'Ferretería eléctrica en Batuco', h: 'Todo para tu<em>instalación eléctrica.</em>', lead: 'Protecciones, cables, placas y herramientas con precio y stock a la vista. Encuentra la referencia exacta y retira en Batuco o pide despacho.', cta: 'Explorar ferretería eléctrica', href: '#/catalogo', cta2: ['Buscar un producto', '#buscar'], media: 1 },
};

function heroHTML() {
  const T = TOPICS.seguridad;
  return `<section class="hero playing" data-slide="seguridad" aria-label="Portada de Cyber Chile Electric">
    <div class="scene" aria-hidden="true">
      <figure class="active" style="--focus:76% 51%;--phone:79% 48%"><img src="${asset('camara.webp')}" alt="" fetchpriority="high" decoding="async"></figure>
      <figure style="--focus:72% 56%;--phone:80% 58%"><img src="${asset('ferreteria-amplia.webp')}" alt="" decoding="async"></figure>
    </div>
    <div class="shade"></div><div class="grid"></div><div class="glow"></div><div class="scan"></div>
    <div class="hero-inner"><div class="shell" style="width:min(100% - 2*var(--edge),var(--maxw))">
      <div class="hero-copy-wrap"><div class="hero-copy" id="hero-copy" role="tabpanel" aria-live="polite">
        <p class="eyebrow" id="h-eye">${T.eyebrow}</p>
        <h1 id="h-h">${T.h}</h1>
        <p class="lead" id="h-lead">${T.lead}</p>
        <div class="hero-actions"><a class="btn" id="h-cta" href="${T.href}">${T.cta}${icon('arrow', 'arrow')}</a><a class="btn ghost-dark" id="h-cta2" href="#/cotizar">Pedir asesoría</a></div>
      </div></div></div>
    </div>
    <div class="rec" aria-hidden="true"><i></i>REC <time>00:00:00</time><span>· CAM 01</span></div>
    <div class="hero-chips" aria-hidden="true">
      <div class="chip"><span class="ico">${icon('box')}</span><div><b data-count="${PRODS.length}">${PRODS.length}</b><small>productos en catálogo</small></div></div>
      <div class="chip"><span class="ico am">${icon('pin')}</span><div><b>Batuco, Lampa</b><small>Retiro o despacho</small></div></div>
      <div class="chip"><span class="ico">${icon('shield')}</span><div><b>Instalación</b><small>Cámaras para casa, local o bodega</small></div></div>
    </div>
    <i class="scroll-cue" aria-hidden="true"></i>
    <div class="hero-bar"><div class="shell"><div role="tablist" aria-label="Elige un rubro" style="display:contents">
      <button class="tab" role="tab" id="tab-seguridad" aria-selected="true" data-tab="seguridad">${icon('cam')}<span><strong>Seguridad e instalación</strong><small>Cámaras para casas y negocios</small></span></button>
      <button class="tab" role="tab" id="tab-ferreteria" aria-selected="false" data-tab="ferreteria" tabindex="-1">${icon('bolt')}<span><strong>Ferretería eléctrica</strong><small>Materiales y herramientas</small></span></button></div>
      <button class="tour" type="button" aria-pressed="true" aria-label="Pausar recorrido"><i></i><span>Pausar recorrido</span></button></div></div>
  </section>`;
}

function startHero(root) {
  const hero = $('.hero', root); if (!hero) return () => {};
  const figs = $$('.scene figure', hero), tabs = $$('.tab', hero), copy = $('#hero-copy', hero), tour = $('.tour', hero);
  let cur = 'seguridad', timer = null, playing = !reduceMotion;
  hero.classList.toggle('playing', playing);
  tour.setAttribute('aria-pressed', String(playing));
  const set = key => {
    cur = key; const T = TOPICS[key]; hero.dataset.slide = key;
    figs.forEach((f, i) => f.classList.toggle('active', i === T.media));
    tabs.forEach(t => { const on = t.dataset.tab === key; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; });
    $('#h-eye', hero).textContent = T.eyebrow; const hh = $('#h-h', hero); hh.innerHTML = T.h; delete hh.dataset.split; splitWords(hh); $('#h-lead', hero).textContent = T.lead;
    const c = $('#h-cta', hero); c.innerHTML = `${T.cta}${icon('arrow', 'arrow')}`; c.href = T.href;
    const c2 = $('#h-cta2', hero); c2.textContent = key === 'seguridad' ? 'Pedir asesoría' : 'Buscar un producto'; c2.href = key === 'seguridad' ? '#/cotizar' : '#/catalogo';
    copy.classList.remove('swap'); void copy.offsetWidth; copy.classList.add('swap');
    // reinicia la barra de progreso
    hero.classList.remove('playing'); void hero.offsetWidth; hero.classList.toggle('playing', playing);
    clearTimeout(timer); if (playing) timer = setTimeout(() => set(cur === 'seguridad' ? 'ferreteria' : 'seguridad'), 7000);
  };
  tabs.forEach(t => t.addEventListener('click', () => set(t.dataset.tab)));
  tabs.forEach(t => t.addEventListener('keydown', e => { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { const n = cur === 'seguridad' ? 'ferreteria' : 'seguridad'; set(n); $('#tab-' + n, hero).focus(); } }));
  tour.addEventListener('click', () => {
    playing = !playing; tour.setAttribute('aria-pressed', String(playing)); $('span', tour).textContent = playing ? 'Pausar recorrido' : 'Reproducir recorrido'; tour.setAttribute('aria-label', playing ? 'Pausar recorrido' : 'Reproducir recorrido');
    hero.classList.toggle('playing', playing); clearTimeout(timer); if (playing) { set(cur); }
  });
  const vis = () => { if (document.hidden) { clearTimeout(timer); } else if (playing) set(cur); };
  document.addEventListener('visibilitychange', vis);
  // paralaje con el puntero
  const onMove = e => { if (reduceMotion || innerWidth < 900) return; const r = hero.getBoundingClientRect(); hero.style.setProperty('--gx', (e.clientX - r.left) + 'px'); hero.style.setProperty('--gy', (e.clientY - r.top) + 'px'); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; hero.style.setProperty('--px', (x * -18).toFixed(1) + 'px'); hero.style.setProperty('--py', (y * -12).toFixed(1) + 'px'); };
  hero.addEventListener('pointermove', onMove, { passive: true });
  if (playing) timer = setTimeout(() => set('ferreteria'), 7000);
  const rec = $('.rec time', hero), t0 = Date.now();
  const tick = setInterval(() => { const n = Math.floor((Date.now() - t0) / 1000) + 3600 * 3 + 47 * 60 + 12; rec.textContent = [n / 3600 | 0, (n / 60 | 0) % 60, n % 60].map(v => String(v).padStart(2, '0')).join(':'); }, 1000);
  return () => { clearInterval(tick); clearTimeout(timer); document.removeEventListener('visibilitychange', vis); };
}

/* ---- planificador de cámaras ---- */
const PLAN = { space: 'casa', zones: 4, night: 'ir' };
function planResult() {
  const { space, zones, night } = PLAN;
  const ext = space === 'casa' ? Math.ceil(zones * .6) : space === 'comercio' ? Math.ceil(zones * .5) : Math.ceil(zones * .85);
  const int = zones - ext;
  const ch = zones <= 4 ? 4 : zones <= 8 ? 8 : zones <= 16 ? 16 : 32;
  const tb = Math.max(1, Math.ceil(zones / 4));
  const cable = zones * 20;
  const li = [
    `<li>${icon('check')}<span><b>${zones} cámara${zones > 1 ? 's' : ''}</b>: ${ext} exterior${ext !== 1 ? 'es' : ''} (tipo bala) y ${int} interior${int !== 1 ? 'es' : ''} (tipo domo)</span></li>`,
    `<li>${icon('check')}<span><b>Grabador de ${ch} canales</b> con acceso desde el celular</span></li>`,
    `<li>${icon('check')}<span><b>Disco de ${tb} TB o más</b> para guardar grabaciones</span></li>`,
    `<li>${icon('check')}<span><b>${night === 'ir' ? 'Visión nocturna infrarroja' : 'Visión nocturna a color'}</b> ${night === 'ir' ? 'para ver en total oscuridad' : 'con luz de apoyo en los accesos'}</span></li>`,
    `<li>${icon('check')}<span>Unos <b>${cable} m de cable de red</b>, canalización y accesorios de montaje</span></li>`,
  ].map((l, i) => l.replace('<li>', `<li style="--n:${i}">`)).join('');
  return { li, text: `Plan de cámaras (referencial)\nEspacio: ${space}\nZonas a vigilar: ${zones}\nCámaras: ${ext} exterior(es) + ${int} interior(es)\nGrabador: ${ch} canales\nAlmacenamiento: ${tb} TB o más\nVisión nocturna: ${night === 'ir' ? 'infrarroja' : 'a color'}\nCable estimado: ${cable} m` };
}
function plannerHTML() {
  const sp = [['casa', 'Casa', 'home'], ['comercio', 'Comercio', 'shop'], ['bodega', 'Bodega', 'box']];
  return `<section class="planner section" id="planificador"><div class="shell">
    <div class="rv left"><span class="eyebrow light">Planificador de cámaras</span>
      <h2>Arma tu plan en <span class="grad-text">30 segundos.</span></h2>
      <p class="lead">Dinos qué quieres cuidar y te armamos una lista inicial: cámaras, grabador, almacenamiento y cableado. Después un técnico la ajusta a tu espacio.</p>
      <ul class="pl-list" style="margin-top:26px;color:var(--on-dark-muted)"><li>${icon('check')}<span>Sin compromiso</span></li><li>${icon('check')}<span>Pensado para casa, local o bodega</span></li><li>${icon('check')}<span>Estimación referencial: el plan final se confirma en terreno</span></li></ul></div>
    <div class="pl-card rv right" id="pl" style="--i:2">
      <div class="pl-step"><span class="l">¿Qué espacio quieres cuidar?</span><div class="seg" role="group" aria-label="Tipo de espacio">${sp.map(([k, t, i]) => `<button type="button" data-space="${k}" aria-pressed="${PLAN.space === k}"><svg viewBox="0 0 24 24" aria-hidden="true">${IC[i]}</svg>${t}</button>`).join('')}</div></div>
      <div class="pl-step"><label for="pl-z">Zonas a vigilar <output id="pl-zo">${PLAN.zones}</output></label><input id="pl-z" type="range" min="1" max="24" value="${PLAN.zones}" aria-describedby="pl-zh"><small id="pl-zh" style="color:var(--on-dark-muted)">Accesos, patios, bodegas, caja, estacionamiento…</small></div>
      <div class="pl-step"><span class="l">Visión nocturna</span><div class="seg two" role="group" aria-label="Visión nocturna"><button type="button" data-night="ir" aria-pressed="${PLAN.night === 'ir'}">${icon('night')} Infrarroja</button><button type="button" data-night="color" aria-pressed="${PLAN.night === 'color'}">${icon('eye')} A color</button></div></div>
      <div class="pl-result" aria-live="polite"><h3>Tu plan inicial</h3><ul class="pl-list" id="pl-out"></ul>
        <div style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn amber" id="pl-send" href="#/cotizar?plan=1">Solicitar este plan ${icon('arrow', 'arrow')}</a><a class="btn ghost-dark sm" href="#/catalogo?g=seguridad" style="min-height:48px">Ver cámaras</a></div>
        <p class="pl-note">Referencial. La cantidad exacta depende de alturas, distancias, luz y señal.</p></div>
    </div></div></section>`;
}
function bindPlanner(root) {
  const pl = $('#pl', root); if (!pl) return;
  const out = $('#pl-out', pl), z = $('#pl-z', pl), zo = $('#pl-zo', pl);
  const paint = () => { out.innerHTML = planResult().li; zo.textContent = PLAN.zones; z.style.setProperty('--fill', ((PLAN.zones - 1) / 23 * 100) + '%'); store.set('plan', planResult().text); };
  pl.addEventListener('click', e => {
    const s = e.target.closest('[data-space]'), n = e.target.closest('[data-night]');
    if (s) { PLAN.space = s.dataset.space; $$('[data-space]', pl).forEach(b => b.setAttribute('aria-pressed', b === s)); paint(); }
    if (n) { PLAN.night = n.dataset.night; $$('[data-night]', pl).forEach(b => b.setAttribute('aria-pressed', b === n)); paint(); }
  });
  z.addEventListener('input', () => { PLAN.zones = +z.value; paint(); });
  paint();
}

/* ---- inicio ---- */
function homeHTML() {
  const feat = [...PRODS.filter(p => p.photo && canBuy(p)), ...PRODS.filter(p => !p.photo && canBuy(p) && p.brand)].slice(0, 12);
  const trust = [['shield', 'Instalación de cámaras', 'Para casa, local o bodega'], ['box', `${PRODS.length} productos`, 'Precio y stock siempre a la vista'], ['pin', 'Batuco, Lampa', 'Retira o pide despacho'], ['tool', 'Asesoría cercana', 'Te ayudamos a elegir bien']];
  const cats = GROUP_ORDER.map((g, i) => {
    const cls = i === 0 ? 'big' : i === 1 ? 'wide' : i < 4 ? '' : 'm';
    return `<a class="cat ${cls} rv" style="--i:${i % 4}" href="#/catalogo?g=${g}">${i === 0 ? `<span class="art"><img src="${asset('alero-900.webp')}" alt="" loading="lazy" decoding="async"></span>` : ''}
      <span class="ci">${icon(GROUP_ICON[g])}</span>
      <span><h3>${esc(CATEGORIAS[g])}</h3><p>${esc(GROUP_BLURB[g])}</p></span>
      <span class="go"><span class="count">${GROUP_COUNT[g]} productos</span>${icon('arrow')}</span></a>`;
  }).join('');
  const steps = [['Cuéntanos qué necesitas', 'Describe tu espacio y qué quieres ver. Si ya tienes equipos, cuéntanos cuáles.'], ['Definimos el plan', 'Elegimos cámaras, grabador y cableado según distancias, alturas y luz.'], ['Instalamos y configuramos', 'Montaje ordenado, pruebas de imagen y acceso desde tu celular.'], ['Te acompañamos', 'Resolvemos dudas de uso y ampliaciones cuando las necesites.']];
  const brands = BRAND_COUNT.slice(0, 16).map(([b]) => b);
  const mq = brands.map(b => `<a href="#/catalogo?b=${encodeURIComponent(b)}"><span>${esc(b)}</span></a>`).join('');
  return `${heroHTML()}
  <div class="trust"><div class="shell">${trust.map(([i, t, s]) => `<div class="trust-item">${icon(i)}<span>${t}<small>${s}</small></span></div>`).join('')}</div></div>
  <section class="section mesh"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">Catálogo</span><h2 style="margin-top:14px">Encuentra lo que<br>necesitas, rápido.</h2></div><a class="btn ghost" href="#/catalogo">Ver todo el catálogo ${icon('arrow', 'arrow')}</a></div><div class="bento">${cats}</div></div></section>
  ${plannerHTML()}
  <section class="section band" style="padding-bottom:20px"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">Destacados</span><h2 style="margin-top:14px">Listos para llevar</h2></div><div class="rail-ctl"><button type="button" data-rail="-1" aria-label="Anterior">${icon('left')}</button><button type="button" data-rail="1" aria-label="Siguiente">${icon('right')}</button></div></div><div class="rail" id="rail">${feat.map((p, i) => card(p, i)).join('')}</div></div></section>
  <section class="section"><div class="shell split"><div class="photo rv left"><img data-parallax src="${asset('alero-1200.webp')}" alt="Cámara de seguridad instalada bajo un alero frente a una bodega" loading="lazy" decoding="async"><span class="tag"><i></i>Instalación de cámaras en Batuco</span></div>
    <div class="rv right" style="--i:2"><span class="eyebrow">Cámaras e instalación</span><h2 style="font-size:clamp(30px,4.2vw,50px);margin:14px 0 14px">De la idea a la imagen en tu celular.</h2><p class="lead">Un proceso simple, pensado para que no tengas que ser experto.</p>
      <ol class="steps">${steps.map(([t, d]) => `<li><div><h3>${t}</h3><p>${d}</p></div></li>`).join('')}</ol>
      <div class="stats"><div class="stat"><b data-count="${PRODS.length}">0</b><span>productos</span></div><div class="stat"><b data-count="${BRAND_COUNT.length}">0</b><span>marcas</span></div><div class="stat"><b data-count="${PRODS.reduce((n, p) => n + p.stock, 0)}">0</b><span>unidades en stock</span></div></div></div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Proyectos</span><h2>Empieza por lo que vas a hacer</h2></div><div class="proj">${PROYECTOS.map((p, i) => `<a class="proj-card rv" style="--i:${i}" href="#/catalogo?g=${p.groups[0]}"><span class="n">0${i + 1}</span><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p><span class="tags">${p.groups.map(g => `<span class="tag">${esc(CATEGORIAS[g])}</span>`).join('')}</span></a>`).join('')}</div></div></section>
  <div class="brands"><small>Marcas en nuestro catálogo</small><div class="marquee-mask"><div class="marquee">${mq}${mq}</div></div></div>
  <section class="section"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Preguntas frecuentes</span><h2>Lo que más nos preguntan</h2></div>${faqHTML(6)}<p style="margin-top:20px"><a class="btn ghost sm" href="#/preguntas">Ver todas las preguntas</a></p></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="cta-band rv zoom"><div><h2>¿Tienes un proyecto en mente?</h2><p>Cuéntanos qué quieres lograr y te respondemos con una propuesta clara.</p></div><div class="acts"><a class="btn white" href="#/cotizar">Pedir asesoría ${icon('arrow', 'arrow')}</a><a class="btn ghost-dark" href="#/contacto">Cómo llegar</a></div></div></div></section>`;
}
function faqHTML(n = 99) {
  return `<div class="faq">${PREGUNTAS.slice(0, n).map(([q, a], i) => `<details class="rv" style="--i:${i % 4}"><summary>${esc(q)}<i></i></summary><div class="ans">${esc(a)}</div></details>`).join('')}</div>`;
}

/* ---- seguridad ---- */
function seguridadHTML() {
  const cams = PRODS.filter(p => p.group === 'seguridad' || /camara|sirena/.test(plain(p.name))).filter((p, i, a) => a.indexOf(p) === i).slice(0, 8);
  return `<section class="page-hero"><div class="shell"><nav class="crumbs" aria-label="Ruta"><a href="#/">Inicio</a><i>/</i><span>Cámaras e instalación</span></nav><h1>Cámaras e instalación<br><span class="grad-text">en Batuco.</span></h1><p class="lead" style="color:var(--on-dark-muted)">Define qué quieres vigilar y te proponemos el equipo y el montaje.</p></div></section>
  <section class="section" style="padding-bottom:20px"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Para cada espacio</span><h2>¿Dónde vas a instalar?</h2></div><div class="cards3">${ESPACIOS.map((e, i) => `<div class="info-card rv" style="--i:${i}"><span class="ci">${icon(e.icon === 'house' ? 'home' : e.icon === 'shop' ? 'shop' : 'box')}</span><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></div>`).join('')}</div></div></section>
  ${plannerHTML()}
  <section class="section"><div class="shell"><div class="sec-head rv"><span class="eyebrow">Antes de elegir</span><h2>Tres cosas que conviene revisar</h2></div><div class="cards3">${FICHAS_SEGURIDAD.map(([t, d], i) => `<div class="info-card rv" style="--i:${i}"><span class="ci">${icon(['net', 'night', 'eye'][i])}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></div>`).join('')}</div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="sec-head row rv"><div><span class="eyebrow">En catálogo</span><h2 style="margin-top:14px">Cámaras y accesorios</h2></div><a class="btn ghost" href="#/catalogo?g=seguridad">Ver todas ${icon('arrow', 'arrow')}</a></div><div class="grid-products">${cams.map((p, i) => card(p, i)).join('')}</div></div></section>
  <section class="section" style="padding-top:0"><div class="shell"><div class="cta-band rv"><div><h2>¿Cuántas cámaras necesitas?</h2><p>Te ayudamos a definirlo según tu espacio, sin compromiso.</p></div><div class="acts"><a class="btn white" href="#/cotizar">Pedir asesoría ${icon('arrow', 'arrow')}</a></div></div></div></section>`;
}
