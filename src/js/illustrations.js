/* Ilustraciones referenciales por tipo de producto (se usan cuando no hay foto oficial). */
(() => {
  'use strict';
  const SH = (rx = 50, cx = 100) => `<ellipse cx="${cx}" cy="134" rx="${rx}" ry="6" fill="#0A1F3D" opacity=".13"/>`;
  const S = 'stroke="#A9B6C9" stroke-width="1.4"';
  const mods = (x, y, n, w, h, gap, fill) => Array.from({ length: n }, (_, i) => `<rect x="${x + i * (w + gap)}" y="${y}" width="${w}" height="${h}" rx="2" fill="${fill || 'url(#gD)'}"/>`).join('');
  const screw = (cx, cy, r = 4) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#gM)" stroke="#8496AE" stroke-width="1"/><path d="M${cx - r + 1} ${cy}h${2 * r - 2}" stroke="#6B7C95" stroke-width="1"/>`;

  const T = {
    breaker: (n = 1) => { const x0 = 100 - n * 15; let s = SH(34 + n * 14);
      for (let i = 0; i < n; i++) { const x = x0 + i * 30; s += `<rect x="${x}" y="14" width="30" height="104" rx="4" fill="url(#gB)" ${S}/><rect x="${x + 7}" y="21" width="16" height="9" rx="2" fill="#8EA0B8"/><rect x="${x + 7}" y="102" width="16" height="9" rx="2" fill="#8EA0B8"/><rect x="${x + 5}" y="42" width="20" height="13" rx="2" fill="#fff" stroke="#C9D3E1"/><rect x="${x + 8}" y="46" width="14" height="2" fill="#9AA9BF"/><rect x="${x + 8}" y="50" width="9" height="2" fill="#9AA9BF"/>`; }
      s += `<rect x="${x0 + 3}" y="64" width="${n * 30 - 6}" height="30" rx="3" fill="url(#gD)"/>`;
      for (let i = 0; i < n; i++) s += `<rect x="${x0 + i * 30 + 7}" y="68" width="16" height="22" rx="2" fill="#3A4860"/><rect x="${x0 + i * 30 + 7}" y="68" width="16" height="6" rx="2" fill="var(--ac,#FFB81C)"/>`;
      return s; },
    rcd: () => T.breaker(2) + `<rect x="106" y="32" width="20" height="8" rx="2" fill="var(--ac,#2F6FDE)"/>`,
    panel: (cols = 6, rows = 2) => { let s = SH(66) + `<rect x="34" y="14" width="132" height="108" rx="8" fill="url(#gB)" ${S}/><rect x="42" y="22" width="116" height="92" rx="5" fill="url(#gG)" opacity=".75" stroke="#9FB4CE"/>`;
      const rh = 92 / rows; for (let r = 0; r < rows; r++) { const y = 22 + r * rh + rh / 2 - 15; s += `<rect x="46" y="${y + 29}" width="108" height="3" fill="#8EA0B8" opacity=".7"/>`; const w = Math.min(14, 100 / cols); s += mods(50 + (104 - cols * (w + 2)) / 2, y, cols, w, 26, 2, 'url(#gD)'); }
      s += `<rect x="42" y="22" width="116" height="10" rx="3" fill="#fff" opacity=".25"/><circle cx="162" cy="68" r="2.4" fill="#7C8CA5"/>`; return s; },
    encl: () => SH(52) + `<rect x="48" y="26" width="104" height="82" rx="8" fill="url(#gB)" ${S}/><rect x="58" y="36" width="84" height="62" rx="4" fill="url(#gG)" opacity=".7" stroke="#9FB4CE"/>` + mods(76, 48, 4, 10, 30, 3, 'url(#gD)') + screw(54, 32, 2.5) + screw(146, 32, 2.5) + screw(54, 102, 2.5) + screw(146, 102, 2.5),
    junction: () => SH(58) + `<rect x="40" y="34" width="120" height="82" rx="9" fill="url(#gB)" ${S}/><rect x="50" y="44" width="100" height="62" rx="5" fill="#EEF2F8" stroke="#C9D3E1"/>` + screw(56, 50, 3) + screw(144, 50, 3) + screw(56, 100, 3) + screw(144, 100, 3) + `<rect x="58" y="116" width="14" height="10" rx="2" fill="url(#gD)"/><rect x="92" y="116" width="14" height="10" rx="2" fill="url(#gD)"/><rect x="128" y="116" width="14" height="10" rx="2" fill="url(#gD)"/>`,
    conduit: () => SH(46) + `<rect x="54" y="30" width="92" height="84" rx="8" fill="url(#gB)" ${S}/><circle cx="100" cy="72" r="26" fill="#EEF2F8" stroke="#B5C2D5" stroke-width="2"/><circle cx="100" cy="72" r="14" fill="#fff" stroke="#C9D3E1"/>` + screw(66, 42, 3) + screw(134, 42, 3) + screw(66, 102, 3) + screw(134, 102, 3),
    socket: () => SH(50) + `<rect x="50" y="22" width="100" height="100" rx="16" fill="url(#gB)" ${S}/><circle cx="100" cy="72" r="34" fill="#F3F6FA" stroke="#B5C2D5" stroke-width="2"/><circle cx="86" cy="72" r="4.2" fill="#3A4860"/><circle cx="114" cy="72" r="4.2" fill="#3A4860"/><rect x="96" y="90" width="8" height="8" rx="2" fill="#3A4860"/><rect x="96" y="46" width="8" height="8" rx="2" fill="#3A4860"/>` + screw(60, 32, 3) + screw(140, 112, 3),
    plate: (n = 1) => { const w = 46 + n * 30; const x = 100 - w / 2; let s = SH(w / 2 + 8) + `<rect x="${x}" y="20" width="${w}" height="104" rx="9" fill="url(#gB)" ${S}/>`;
      for (let i = 0; i < n; i++) { const cx = x + w / 2 + (i - (n - 1) / 2) * 34; s += `<rect x="${cx - 14}" y="${72 - 20}" width="28" height="40" rx="5" fill="#EEF2F8" stroke="#B5C2D5"/>`; } return s; },
    blank: () => SH(40) + `<rect x="60" y="30" width="80" height="84" rx="12" fill="url(#gB)" ${S}/><rect x="70" y="40" width="60" height="64" rx="8" fill="#F3F6FA" stroke="#D0D9E6"/>` + screw(100, 36, 2.5) + screw(100, 108, 2.5),
    frame: () => SH(44) + `<rect x="56" y="26" width="88" height="88" rx="8" fill="none" stroke="var(--ac,#7C8CA5)" stroke-width="10"/><rect x="74" y="48" width="52" height="44" rx="4" fill="#fff" stroke="#C9D3E1"/><circle cx="64" cy="35" r="3" fill="#8EA0B8"/><circle cx="136" cy="105" r="3" fill="#8EA0B8"/>`,
    faceplate: () => SH(46) + `<rect x="54" y="30" width="92" height="84" rx="8" fill="url(#gB)" ${S}/><rect x="86" y="54" width="28" height="30" rx="3" fill="#EEF2F8" stroke="#B5C2D5"/><rect x="92" y="62" width="16" height="12" rx="1" fill="#3A4860"/>` + screw(66, 42, 2.5) + screw(134, 102, 2.5),
    busbar: () => SH(70) + `<rect x="32" y="62" width="136" height="38" rx="5" fill="url(#gD)"/><rect x="32" y="56" width="136" height="12" rx="3" fill="#E7ECF4" ${S}/>` + Array.from({ length: 7 }, (_, i) => screw(44 + i * 18.6, 62, 4.5)).join('') + Array.from({ length: 7 }, (_, i) => `<rect x="${40 + i * 18.6}" y="100" width="8" height="14" rx="1" fill="url(#gM)"/>`).join(''),
    coil: () => SH(64) + `<ellipse cx="100" cy="74" rx="64" ry="52" fill="var(--ac,#2F6FDE)"/><ellipse cx="100" cy="74" rx="56" ry="45" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/><ellipse cx="100" cy="74" rx="48" ry="38" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><ellipse cx="100" cy="74" rx="38" ry="29" fill="#EEF2F8" stroke="rgba(0,0,0,.18)"/><ellipse cx="100" cy="74" rx="28" ry="20" fill="#CBD5E3"/><path d="M148 100c14 8 28 8 36 0" fill="none" stroke="var(--ac,#2F6FDE)" stroke-width="6" stroke-linecap="round"/><ellipse cx="72" cy="46" rx="26" ry="8" fill="#fff" opacity=".22" transform="rotate(-24 72 46)"/>`,
    tape: () => SH(46) + `<circle cx="100" cy="72" r="50" fill="var(--ac,#1F2937)"/><circle cx="100" cy="72" r="43" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="2"/><circle cx="100" cy="72" r="24" fill="#EEF2F8" stroke="rgba(0,0,0,.2)"/><circle cx="100" cy="72" r="15" fill="#fff"/><path d="M62 38a50 50 0 0 1 40-14" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="5" stroke-linecap="round"/><path d="M148 96l22 20-34 4z" fill="var(--ac,#1F2937)"/>`,
    connector: (n = 1) => { const one = (x, y, k) => `<path d="M${x - 15 * k} ${y - 38 * k}h${30 * k}l${9 * k} ${70 * k}h${-48 * k}z" fill="var(--ac,#FFC21A)"/><path d="M${x - 15 * k} ${y - 38 * k}h${30 * k}l${2 * k} ${14 * k}h${-34 * k}z" fill="#fff" opacity=".25"/><ellipse cx="${x}" cy="${y + 32 * k}" rx="${24 * k}" ry="${6 * k}" fill="#B88400"/><path d="M${x - 12 * k} ${y + 33 * k}q${6 * k} ${-14 * k} ${12 * k} 0t${12 * k} 0" fill="none" stroke="#C9D3E1" stroke-width="${2 * k}"/>`;
      return SH(60) + (n > 1 ? one(70, 72, .8) + one(130, 72, .8) : '') + one(100, 74, n > 1 ? 1 : 1.12); },
    terminal: () => SH(56) + [60, 100, 140].map((x, i) => `<rect x="${x - 11}" y="${40 + (i % 2) * 8}" width="22" height="46" rx="6" fill="var(--ac,#1FA35A)"/><rect x="${x - 6}" y="${86 + (i % 2) * 8}" width="12" height="26" rx="2" fill="url(#gM)"/><circle cx="${x}" cy="${104 + (i % 2) * 8}" r="3.4" fill="#fff" stroke="#8496AE"/><rect x="${x - 11}" y="${40 + (i % 2) * 8}" width="8" height="46" rx="4" fill="#fff" opacity=".22"/>`).join(''),
    mower: () => SH(66) + `<path d="M40 96c0-18 12-30 32-32h56c18 0 30 10 32 32z" fill="var(--ac,#E8590C)"/><rect x="38" y="94" width="126" height="12" rx="5" fill="url(#gD)"/><circle cx="58" cy="112" r="14" fill="url(#gD)"/><circle cx="58" cy="112" r="5.5" fill="url(#gM)"/><circle cx="146" cy="112" r="14" fill="url(#gD)"/><circle cx="146" cy="112" r="5.5" fill="url(#gM)"/><rect x="92" y="54" width="34" height="18" rx="4" fill="#27334A"/><rect x="98" y="58" width="22" height="3" fill="#7FB2EA"/><path d="M150 70 176 22" stroke="#27334A" stroke-width="5" stroke-linecap="round"/><path d="M166 20h20" stroke="#27334A" stroke-width="8" stroke-linecap="round"/>`,
    elbow: () => SH(50) + `<path d="M62 40h42q40 0 40 40v36" fill="none" stroke="#B9C5D6" stroke-width="34" stroke-linecap="butt"/><path d="M62 40h42q40 0 40 40v36" fill="none" stroke="url(#gB)" stroke-width="26" stroke-linecap="butt"/><rect x="52" y="22" width="12" height="36" rx="3" fill="#CBD5E3" ${S}/><rect x="126" y="112" width="36" height="12" rx="3" fill="#CBD5E3" ${S}/>`,
    cutdisc: () => SH(54) + `<circle cx="100" cy="72" r="54" fill="#2B3850"/><circle cx="100" cy="72" r="46" fill="none" stroke="#fff" stroke-opacity=".1" stroke-width="2"/><circle cx="100" cy="72" r="30" fill="var(--ac,#1E6BD6)"/><circle cx="100" cy="72" r="8" fill="#EEF2F8" stroke="#8496AE" stroke-width="2"/><path d="M100 46 106 60 100 56 94 60z" fill="#fff" opacity=".85" transform="translate(0 -2)"/><path d="M60 40a54 54 0 0 1 40-18" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>`,
    grinddisc: () => SH(54) + `<circle cx="100" cy="72" r="54" fill="#454F63"/><circle cx="100" cy="72" r="46" fill="#556077"/><circle cx="100" cy="72" r="24" fill="url(#gM)"/><circle cx="100" cy="72" r="9" fill="#EEF2F8" stroke="#6B7C95" stroke-width="2"/><circle cx="100" cy="72" r="34" fill="none" stroke="var(--ac,#FFB81C)" stroke-width="3" stroke-dasharray="6 5"/><path d="M60 40a54 54 0 0 1 40-18" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>`,
    flapdisc: () => { let s = SH(54) + `<circle cx="100" cy="72" r="54" fill="#B8732A"/>`; for (let i = 0; i < 30; i++) { const a = i * 12; s += `<path d="M100 72 L100 20 L${100 + 11} 21Z" fill="${i % 2 ? '#E0953A' : '#CC7F22'}" transform="rotate(${a} 100 72)"/>`; } return s + `<circle cx="100" cy="72" r="20" fill="url(#gM)"/><circle cx="100" cy="72" r="8" fill="#EEF2F8" stroke="#6B7C95" stroke-width="2"/>`; },
    can: () => SH(46) + `<rect x="58" y="44" width="84" height="82" rx="6" fill="url(#gM)"/><ellipse cx="100" cy="126" rx="42" ry="6" fill="#8496AE"/><ellipse cx="100" cy="44" rx="42" ry="8" fill="#DCE4EF" stroke="#8496AE"/><ellipse cx="100" cy="44" rx="34" ry="5.5" fill="#B7C3D5"/><path d="M62 44C62 14 138 14 142 44" fill="none" stroke="#6B7C95" stroke-width="3"/><rect x="58" y="62" width="84" height="46" fill="var(--ac,#D6291F)"/><rect x="70" y="72" width="44" height="5" rx="2" fill="#fff" opacity=".9"/><rect x="70" y="82" width="30" height="4" rx="2" fill="#fff" opacity=".7"/><rect x="58" y="44" width="14" height="82" fill="#fff" opacity=".22"/>`,
    hoist: () => SH(56) + `<rect x="46" y="22" width="108" height="56" rx="9" fill="var(--ac,#FFB81C)"/><rect x="58" y="32" width="46" height="36" rx="5" fill="#27334A"/><circle cx="130" cy="50" r="14" fill="url(#gD)"/><circle cx="130" cy="50" r="5" fill="url(#gM)"/><rect x="46" y="22" width="108" height="14" rx="7" fill="#fff" opacity=".22"/><path d="M100 78v26" stroke="#4B5C75" stroke-width="4"/><path d="M100 104a12 12 0 1 0 10 6" fill="none" stroke="#3A4860" stroke-width="6" stroke-linecap="round"/><path d="M76 22v-10h48v10" fill="none" stroke="#6B7C95" stroke-width="5"/>`,
    pump: () => SH(62) + `<rect x="34" y="62" width="82" height="48" rx="12" fill="var(--ac,#1E6BD6)"/><rect x="34" y="62" width="82" height="14" rx="7" fill="#fff" opacity=".2"/><path d="M44 74v26M54 74v26M64 74v26M74 74v26" stroke="#0A1F3D" stroke-opacity=".25" stroke-width="2"/><circle cx="138" cy="86" r="30" fill="url(#gM)" ${S}/><circle cx="138" cy="86" r="14" fill="#8EA0B8"/><rect x="150" y="36" width="16" height="30" rx="3" fill="url(#gM)" ${S}/><rect x="162" y="82" width="26" height="14" rx="3" fill="url(#gM)" ${S}/><rect x="50" y="110" width="16" height="10" fill="#27334A"/><rect x="100" y="110" width="16" height="10" fill="#27334A"/>`,
    plug: () => SH(56) + `<rect x="62" y="40" width="76" height="62" rx="14" fill="var(--ac,#1F2937)"/><rect x="62" y="40" width="76" height="16" rx="8" fill="#fff" opacity=".13"/><circle cx="86" cy="60" r="5" fill="#EEF2F8"/><circle cx="114" cy="60" r="5" fill="#EEF2F8"/><rect x="96" y="76" width="8" height="10" rx="2" fill="#EEF2F8"/><rect x="82" y="26" width="8" height="18" rx="2" fill="url(#gM)"/><rect x="110" y="26" width="8" height="18" rx="2" fill="url(#gM)"/><path d="M100 102c0 22 40 10 56 24" fill="none" stroke="var(--ac,#1F2937)" stroke-width="9" stroke-linecap="round"/>`,
    indplug: () => SH(46) + `<circle cx="100" cy="64" r="40" fill="var(--ac,#1E6BD6)"/><circle cx="100" cy="64" r="30" fill="#EEF2F8" stroke="#8496AE" stroke-width="2"/><circle cx="100" cy="64" r="22" fill="#27334A"/><circle cx="88" cy="58" r="4" fill="url(#gM)"/><circle cx="112" cy="58" r="4" fill="url(#gM)"/><circle cx="100" cy="76" r="4" fill="url(#gM)"/><rect x="82" y="102" width="36" height="24" rx="6" fill="var(--ac,#1E6BD6)"/><rect x="88" y="104" width="10" height="20" fill="#fff" opacity=".2"/>`,
    hose: () => SH(60) + `<path d="M46 98c0-46 108-46 108 0" fill="none" stroke="#9FB0C6" stroke-width="14" stroke-linecap="round"/><path d="M46 98c0-46 108-46 108 0" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="14" stroke-dasharray="2 3" stroke-linecap="round"/><path d="M62 112c0-30 76-30 76 0" fill="none" stroke="#B7C3D5" stroke-width="12" stroke-linecap="round"/><rect x="36" y="94" width="20" height="26" rx="3" fill="url(#gM)" ${S}/><rect x="144" y="94" width="20" height="26" rx="3" fill="url(#gM)" ${S}/>`,
    gloves: () => SH(52) + `<path d="M64 120V74l-8-30a7 7 0 0 1 13-4l8 22V30a7 7 0 0 1 14 0v34V24a7 7 0 0 1 14 0v40V30a7 7 0 0 1 14 0v40l8-16a7 7 0 0 1 13 4l-14 44v34z" fill="var(--ac,#2B3850)"/><path d="M70 100h60" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><rect x="64" y="108" width="72" height="14" rx="3" fill="#fff" opacity=".18"/>`,
    blade: () => SH(48) + `<path d="M52 98 78 36h58l16 62z" fill="url(#gM)" stroke="#8496AE"/><rect x="92" y="62" width="22" height="9" rx="4.5" fill="#fff" stroke="#8496AE"/><path d="M52 98h100" stroke="#6B7C95" stroke-width="3"/><path d="M60 100 90 120" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`,
    knife: () => SH(62) + `<path d="M26 74c0-14 12-22 24-22h112c8 0 14 6 14 14v14c0 8-6 14-14 14H50c-12 0-24-8-24-20z" fill="#1F2937"/><path d="M26 74c0-14 12-22 24-22h36" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="3"/><path d="M26 74l16-6v12z" fill="#EEF2F8"/><rect x="108" y="64" width="46" height="10" rx="5" fill="#EEF2F8" opacity=".35"/>`,
    floodlight: (solar) => SH(58) + (solar ? `<rect x="70" y="8" width="60" height="32" rx="3" fill="#1E3A8A" stroke="#C9D3E1" stroke-width="2"/><path d="M90 8v32M110 8v32M70 24h60" stroke="#C9D3E1" stroke-width="1.4"/>` : '') + `<rect x="${solar ? 46 : 44}" y="${solar ? 48 : 34}" width="108" height="${solar ? 56 : 68}" rx="9" fill="url(#gD)"/><rect x="54" y="${solar ? 56 : 42}" width="92" height="${solar ? 40 : 52}" rx="5" fill="#F4F7FB"/>` + Array.from({ length: 4 }, (_, r) => Array.from({ length: 6 }, (_, c) => `<circle cx="${64 + c * 14.4}" cy="${(solar ? 64 : 52) + r * 9.6}" r="3.4" fill="#FFE08A" stroke="#E0B53A" stroke-width=".8"/>`).join('')).join('') + `<path d="M100 ${solar ? 104 : 102}v14M80 124h40" stroke="#4B5C75" stroke-width="5" stroke-linecap="round"/>`,
    street: () => SH(30, 70) + `<rect x="64" y="40" width="6" height="92" rx="2" fill="url(#gD)"/><path d="M67 44 150 36" stroke="#3A4860" stroke-width="6" stroke-linecap="round"/><rect x="132" y="30" width="46" height="16" rx="8" fill="url(#gD)"/><path d="M140 48h30l8 20h-46z" fill="#FFE08A" opacity=".55"/><rect x="40" y="14" width="56" height="26" rx="3" fill="#1E3A8A" stroke="#C9D3E1" stroke-width="2" transform="rotate(-8 68 27)"/><path d="M40 27 96 20" stroke="#C9D3E1" stroke-width="1.2"/>`,
    luminaire: () => SH(66) + `<ellipse cx="100" cy="74" rx="68" ry="30" fill="url(#gB)" ${S}/><ellipse cx="100" cy="70" rx="58" ry="22" fill="#FFF7D6" stroke="#EAD38A"/><ellipse cx="100" cy="68" rx="42" ry="14" fill="#FFFDF2"/><ellipse cx="100" cy="104" rx="60" ry="8" fill="#FFE9A8" opacity=".5"/>`,
    ledtube: () => SH(76) + `<rect x="22" y="60" width="156" height="26" rx="13" fill="#F4F7FB" stroke="#C9D3E1"/><rect x="22" y="66" width="156" height="8" rx="4" fill="#fff"/><rect x="14" y="62" width="14" height="22" rx="3" fill="url(#gM)"/><rect x="172" y="62" width="14" height="22" rx="3" fill="url(#gM)"/><path d="M40 98v10M70 98v14M100 98v18M130 98v14M160 98v10" stroke="#FFD34D" stroke-width="3" stroke-linecap="round" opacity=".7"/>`,
    mesh: () => SH(56) + `<ellipse cx="100" cy="102" rx="54" ry="14" fill="#CBD5E3"/><rect x="46" y="48" width="108" height="54" fill="#EDF1F7"/><ellipse cx="100" cy="48" rx="54" ry="14" fill="#fff" ${S}/><ellipse cx="100" cy="48" rx="16" ry="4.5" fill="#B7C3D5"/><path d="M60 62h80M60 74h80M60 86h80M74 52v48M92 52v50M110 52v50M128 52v48" stroke="#9FB0C6" stroke-width="1.2" stroke-opacity=".8"/><path d="M148 96c14 6 24 4 34-6" fill="none" stroke="#EDF1F7" stroke-width="10" stroke-linecap="round"/>`,
    film: () => SH(62) + `<rect x="46" y="44" width="108" height="72" fill="#E8F1FA" opacity=".85"/><ellipse cx="46" cy="80" rx="14" ry="36" fill="#F7FAFD" ${S}/><ellipse cx="46" cy="80" rx="5" ry="12" fill="#B7C3D5"/><ellipse cx="154" cy="80" rx="14" ry="36" fill="#DCE8F4" ${S}/><path d="M60 52h86M60 108h86" stroke="#fff" stroke-width="2" opacity=".8"/>`,
    arbor: () => SH(42) + `<rect x="92" y="12" width="16" height="26" rx="2" fill="url(#gM)"/><path d="M92 20h16M92 28h16" stroke="#6B7C95"/><rect x="82" y="38" width="36" height="46" rx="5" fill="var(--ac,#FFB81C)"/><rect x="60" y="82" width="80" height="12" rx="4" fill="url(#gM)" ${S}/><rect x="95" y="94" width="10" height="34" rx="2" fill="url(#gM)"/><path d="M96 98l8 6M96 106l8 6M96 114l8 6" stroke="#6B7C95"/>`,
    bottle: () => SH(36) + `<rect x="88" y="10" width="24" height="18" rx="4" fill="var(--ac,#E8590C)"/><path d="M84 28h32l10 18v72c0 6-4 10-10 10H84c-6 0-10-4-10-10V46z" fill="#F4F7FB" ${S}/><rect x="74" y="58" width="52" height="46" fill="var(--ac,#E8590C)"/><rect x="82" y="68" width="36" height="5" rx="2" fill="#fff" opacity=".9"/><rect x="82" y="78" width="24" height="4" rx="2" fill="#fff" opacity=".7"/><path d="M80 48v66" stroke="#fff" stroke-opacity=".6" stroke-width="3"/>`,
    cartridge: () => SH(66) + `<rect x="34" y="56" width="96" height="42" rx="6" fill="var(--ac,#1F2937)"/><rect x="34" y="56" width="96" height="12" rx="6" fill="#fff" opacity=".18"/><rect x="48" y="72" width="52" height="5" rx="2" fill="#fff" opacity=".85"/><rect x="48" y="82" width="34" height="4" rx="2" fill="#fff" opacity=".6"/><path d="M130 62h14l24 10v12l-24 10h-14z" fill="#DCE4EF" ${S}/><rect x="164" y="70" width="14" height="16" rx="2" fill="#C2CDDC"/><rect x="24" y="52" width="14" height="50" rx="3" fill="url(#gM)"/>`,
    siren: () => SH(50) + `<rect x="62" y="48" width="76" height="62" rx="10" fill="#F4F7FB" ${S}/><path d="M76 60h48v34H76z" fill="url(#gD)"/><circle cx="100" cy="77" r="12" fill="#3A4860" stroke="#6B7C95"/><circle cx="100" cy="77" r="5" fill="#EEF2F8"/><rect x="88" y="30" width="24" height="20" rx="8" fill="var(--ac,#D6291F)"/><path d="M142 60c8 4 8 28 0 32M150 52c14 8 14 40 0 48" fill="none" stroke="#9FB0C6" stroke-width="3" stroke-linecap="round"/>`,
    keystone: () => SH(42) + `<rect x="68" y="26" width="64" height="86" rx="7" fill="url(#gD)"/><rect x="78" y="36" width="44" height="34" rx="3" fill="#EEF2F8"/>` + Array.from({ length: 8 }, (_, i) => `<rect x="${81 + i * 5}" y="52" width="2.4" height="14" fill="#E0B53A"/>`).join('') + `<rect x="88" y="42" width="24" height="6" fill="#C9D3E1"/><rect x="74" y="80" width="52" height="26" rx="4" fill="var(--ac,#2F6FDE)"/><rect x="74" y="80" width="14" height="26" rx="4" fill="#fff" opacity=".2"/>`,
    netswitch: (ports = 8, poe) => { let s = SH(76) + `<rect x="22" y="52" width="156" height="46" rx="8" fill="${poe ? 'url(#gD)' : 'url(#gB)'}" ${S}/>`; const w = Math.min(14, 130 / ports - 3); for (let i = 0; i < ports; i++) s += `<rect x="${(200 - ports * (w + 3)) / 2 + 2 + i * (w + 3)}" y="66" width="${w}" height="14" rx="1.5" fill="${poe ? '#0E1726' : '#3A4860'}"/><circle cx="${(200 - ports * (w + 3)) / 2 + 2 + w / 2 + i * (w + 3)}" cy="87" r="1.6" fill="${i % 3 ? '#27C16A' : '#FFB81C'}"/>`; return s + `<rect x="26" y="56" width="12" height="4" rx="2" fill="var(--ac,#2F6FDE)"/>`; },
    repeater: () => SH(40) + `<rect x="66" y="34" width="68" height="78" rx="16" fill="url(#gB)" ${S}/><circle cx="100" cy="64" r="5" fill="var(--ac,#2F6FDE)"/><rect x="82" y="112" width="8" height="14" rx="2" fill="url(#gM)"/><rect x="110" y="112" width="8" height="14" rx="2" fill="url(#gM)"/><path d="M86 90c8-8 20-8 28 0M80 82c12-12 28-12 40 0" fill="none" stroke="#9FB0C6" stroke-width="3" stroke-linecap="round"/><path d="M82 22c10-8 26-8 36 0M74 14c14-12 38-12 52 0" fill="none" stroke="var(--ac,#2F6FDE)" stroke-width="3.5" stroke-linecap="round" opacity=".8"/>`,
    phone: () => SH(66) + `<path d="M44 124l12-48h88l12 48z" fill="url(#gD)"/><rect x="62" y="82" width="76" height="20" rx="3" fill="#0E1726"/><rect x="66" y="86" width="68" height="12" rx="2" fill="#7FB2EA" opacity=".8"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${78 + (i % 3) * 22}" cy="${108 + Math.floor(i / 3) * 0}" r="0"/>`).join('') + `<path d="M40 60c0-14 14-22 30-22h60c16 0 30 8 30 22v8c0 4-4 6-8 6h-16c-4 0-6-3-6-7v-3c0-4-6-6-14-6H88c-8 0-14 2-14 6v3c0 4-2 7-6 7H48c-4 0-8-2-8-6z" fill="#27334A"/><rect x="82" y="108" width="36" height="10" rx="3" fill="#3A4860"/>`,
    ipcam: () => SH(46) + `<rect x="58" y="34" width="84" height="58" rx="12" fill="url(#gB)" ${S}/><circle cx="100" cy="62" r="19" fill="url(#gD)"/><circle cx="100" cy="62" r="11" fill="#0E1726"/><circle cx="96" cy="58" r="3.4" fill="#7FB2EA" opacity=".8"/><rect x="88" y="92" width="24" height="16" fill="url(#gM)"/><rect x="66" y="108" width="68" height="10" rx="5" fill="url(#gD)"/><rect x="146" y="20" width="5" height="34" rx="2.5" fill="#B7C3D5"/>`,
    bullet: () => SH(58) + `<path d="M56 54h66c14 0 24 10 24 22s-10 22-24 22H56z" fill="url(#gB)" ${S}/><ellipse cx="56" cy="76" rx="10" ry="22" fill="url(#gD)"/><ellipse cx="56" cy="76" rx="5.5" ry="13" fill="#0E1726"/><path d="M62 44h74" stroke="#C9D3E1" stroke-width="8" stroke-linecap="round"/><path d="M112 98v12h-20" fill="none" stroke="#6B7C95" stroke-width="6" stroke-linecap="round"/><rect x="148" y="104" width="20" height="14" rx="3" fill="url(#gM)"/>`,
    ptz: () => SH(46) + `<rect x="76" y="14" width="48" height="12" rx="3" fill="url(#gM)"/><rect x="94" y="24" width="12" height="18" fill="url(#gM)"/><circle cx="100" cy="76" r="40" fill="url(#gB)" ${S}/><path d="M60 78a40 40 0 0 0 80 0z" fill="#E4EAF2"/><circle cx="100" cy="82" r="22" fill="url(#gD)"/><circle cx="100" cy="82" r="13" fill="#0E1726"/><circle cx="95" cy="77" r="3.6" fill="#7FB2EA" opacity=".85"/><path d="M68 56a40 40 0 0 1 64 0" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="3"/>`
  };

  function svg(inner, ac) {
    return `<svg class="il" viewBox="0 0 200 150" role="img" aria-hidden="true" style="${ac ? '--ac:' + ac : ''}">${inner}</svg>`;
  }
  const rules = [
    [/soporte plastico para interruptores/, () => ['frame', '#7C8CA5']],
    [/tubo led/, () => ['ledtube', '']],
    [/diferencial/, () => ['rcd', '#2F6FDE']],
    [/automatico bipolar|bipolar/, () => ['breaker2', '#FFB81C']],
    [/3p\b/, () => ['breaker3', '#FFB81C']],
    [/interruptor/, () => ['breaker1', '#FFB81C']],
    [/tablero empotrar lexo 8/, () => ['panel8', '#FFB81C']],
    [/t-16|t10|t-10/, () => ['panel12', '']],
    [/t-8/, () => ['panel8', '']],
    [/t-6/, () => ['panel6', '']],
    [/t-4/, () => ['panel4', '']],
    [/tablero/, () => ['panel8', '']],
    [/barra repartidora/, () => ['busbar', '']],
    [/cofret|calota/, () => ['encl', '']],
    [/caja estanca/, () => ['junction', '']],
    [/salida caja/, () => ['conduit', '']],
    [/tapa ciega|placa ciega/, () => ['blank', '']],
    [/placa 2 puestos/, () => ['plate2', '']],
    [/placa 1 puesto/, () => ['plate1', '']],
    [/soporte plastico/, () => ['frame', '#7C8CA5']],
    [/faceplate/, () => ['faceplate', '']],
    [/enchufes industriales/, () => ['indplug', '#1E6BD6']],
    [/enchufe mec|enchufe/, () => ['plug', '#1F2937']],
    [/modulo tomacorriente|modulo interruptor/, () => ['socket', '']],
    [/cable flexible azul/, () => ['coil', '#2F6FDE']],
    [/cable flexible blanco/, () => ['coil', '#EEF2F8']],
    [/cable flexible verde|rollo de cable flexible/, () => ['coil', '#1FA35A']],
    [/rollo de cable/, () => ['coil', '#D6291F']],
    [/dispositivo de elevacion/, () => ['hoist', '#FFB81C']],
    [/cinta electrica/, () => ['tape', '#1F2937']],
    [/conector conico n/, () => ['connector3', '#F28C28']],
    [/conector conico.*(100|50) unidades/, () => ['connector3', '#FFC21A']],
    [/conector conico/, () => ['connector1', '#FFC21A']],
    [/terminal/, () => ['terminal', '#1FA35A']],
    [/cortadora/, () => ['mower', '#E8590C']],
    [/curva pvp/, () => ['elbow', '']],
    [/camara movil/, () => ['ptz', '']],
    [/camara ip/, () => ['ipcam', '#2F6FDE']],
    [/camara analoga|camara/, () => ['bullet', '']],
    [/sirena/, () => ['siren', '#D6291F']],
    [/reflector solar|1000w/, () => ['flood-solar', '']],
    [/lampara de calle|street lamp|solar light/, () => ['street', '']],
    [/luminaria/, () => ['luminaire', '']],
    [/tubo led/, () => ['ledtube', '']],
    [/switch.*poe|poe switch/, () => ['switch10', '#27C16A']],
    [/switch/, () => ['switch8', '#2F6FDE']],
    [/repetidor/, () => ['repeater', '#7C3AED']],
    [/keystone|jack/, () => ['keystone', '#2F6FDE']],
    [/telefono/, () => ['phone', '']],
    [/disco.*(corte|abrasivo)/, () => ['cutdisc', '#1E6BD6']],
    [/disco.*desbaste/, () => ['grinddisc', '#FFB81C']],
    [/klingspor/, () => ['flapdisc', '']],
    [/soporte para sierra/, () => ['arbor', '#FFB81C']],
    [/fast cut/, () => ['arbor', '#FFD21A']],
    [/hoja industrial/, () => ['blade', '']],
    [/cuchillo/, () => ['knife', '']],
    [/guante.*grip|grip nitr/, () => ['gloves', '#2B3850']],
    [/guante/, () => ['gloves', '#C58B4E']],
    [/epomar.*rojo/, () => ['can', '#D6291F']],
    [/epomar/, () => ['can', '#1FA35A']],
    [/catalizador|disolvente|dosolvente/, () => ['can', '#1E3A8A']],
    [/silicona crema/, () => ['bottle', '#2F6FDE']],
    [/shampoo/, () => ['bottle', '#E8590C']],
    [/silicona.*negra/, () => ['cartridge', '#1F2937']],
    [/silicona/, () => ['cartridge', '#C9D3E1']],
    [/malla/, () => ['mesh', '']],
    [/rollo de film/, () => ['film', '']],
    [/electrobomba/, () => ['pump', '#1E6BD6']],
    [/flexible fil/, () => ['hose', '']],
    [/separador/, () => ['spacer', '#FFB81C']]
  ];
  const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
  const catFallback = { interruptores: 'breaker1', tableros: 'panel8', enchufes: 'socket', cables: 'coil', iluminacion: 'luminaire', seguridad: 'bullet', redes: 'switch8', herramientas: 'cutdisc', quimicos: 'can', hogar: 'spacer' };

  function build(key, ac) {
    let m;
    if ((m = /^breaker(\d)$/.exec(key))) return T.breaker(+m[1]);
    if (key === 'rcd') return T.rcd();
    if ((m = /^panel(\d+)$/.exec(key))) { const n = +m[1]; return n <= 6 ? T.panel(Math.max(2, n), 1) : T.panel(Math.min(n / 2, 8), n > 6 ? 2 : 1); }
    if ((m = /^connector(\d)$/.exec(key))) return T.connector(+m[1]);
    if (key === 'plate1') return T.plate(1);
    if (key === 'plate2') return T.plate(2);
    if (key === 'flood-solar') return T.floodlight(true);
    if (key === 'switch8') return T.netswitch(8, false);
    if (key === 'switch10') return T.netswitch(10, true);
    return (T[key] || T.can)();
  }
  window.illustration = function (p) {
    const n = norm(p.n + ' ' + p.sku);
    let key = null, ac = '';
    for (const [re, f] of rules) { if (re.test(n)) { [key, ac] = f(); break; } }
    if (!key) key = catFallback[p.c] || 'can';
    return svg(build(key, ac), ac);
  };
  window.illusDefs = '<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    '<linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#D3DCE9"/></linearGradient>' +
    '<linearGradient id="gD" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5A6A84"/><stop offset="1" stop-color="#27334A"/></linearGradient>' +
    '<linearGradient id="gM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E9EEF5"/><stop offset=".5" stop-color="#9FB0C6"/><stop offset="1" stop-color="#D6DFEB"/></linearGradient>' +
    '<linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E4F0FF"/><stop offset="1" stop-color="#9CC3EE"/></linearGradient>' +
    '</defs></svg>';
})();
