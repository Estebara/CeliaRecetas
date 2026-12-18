/* Iconos, platos y adornos dibujados. No hace falta tocar nada aquí. */
const I = (() => {
  const L = '#5a2533';
  const w = (b, v = 32) => `<svg class="ic" viewBox="0 0 ${v} ${v}" fill="none" stroke="${L}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
  return {
    casa: w(`<path fill="#f9cf63" d="M7 15v12h18V15"/><path fill="#f9cf63" d="M4 16 16 5l12 11"/><path fill="#fff7ee" d="M13 27v-7h6v7"/>`),
    libro: w(`<path fill="#cdb4ee" d="M16 8c-3-2-7-3-12-2v18c5-1 9 0 12 2 3-2 7-3 12-2V6c-5-1-9 0-12 2Z"/><path d="M16 8v18"/>`),
    cal: w(`<rect x="5" y="7" width="22" height="20" rx="4" fill="#ffb9bd"/><path fill="#fff7ee" d="M5 13h22v10a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4Z"/><path d="M11 4v5M21 4v5M11 18h.01M16 18h.01M21 18h.01M11 22h.01M16 22h.01"/>`),
    carro: w(`<path fill="#ffb9bd" d="M8 10h19l-3 10H11Z"/><path d="M3 6h4l4 14h13"/><circle cx="13" cy="25" r="2" fill="#fff"/><circle cx="23" cy="25" r="2" fill="#fff"/>`),
    estrella: w(`<path fill="#f9cf63" d="m16 4 3.7 7.6 8.3 1.2-6 5.9 1.4 8.3-7.4-3.9L8.600 27 10 18.700l-6-5.900 8.300-1.200Z"/>`),
    bombilla: w(`<path fill="#fbdc7c" d="M11 21c0-3-4-4-4-10a9 9 0 0 1 18 0c0 6-4 7-4 10Z"/><path d="M12 25h8M14 28h4"/>`),
    ajustes: w(`<path fill="#cdb4ee" d="m13.500 4-.7 3.300-2.300 1.300L7.300 7.500 4.800 12l2.500 2.200v2.700L4.800 19l2.500 4.500 3.200-1 2.300 1.300.7 3.200h5l.7-3.200 2.300-1.300 3.200 1 2.500-4.500-2.500-2.200v-2.600l2.500-2.200-2.500-4.500-3.200 1.100-2.300-1.300L18.500 4Z"/><circle cx="16" cy="15.500" r="4" fill="#fff7ee"/>`),
    corazon: w(`<path fill="#f7788c" stroke="#c9475f" d="M16 27C5 19 3 14 4 10c1.500-5 8.500-6 12-.5C19.500 4 26.500 5 28 10c1 4-1 9-12 17Z"/>`),
    corazonV: w(`<path fill="#fff" d="M16 27C5 19 3 14 4 10c1.500-5 8.500-6 12-.5C19.500 4 26.500 5 28 10c1 4-1 9-12 17Z"/>`),
    sol: w(`<g stroke="#e39a2d"><circle cx="16" cy="16" r="6" fill="#fbd063"/><path d="M16 4v2.500M16 25.500V28M4 16h2.500M25.500 16H28M7.500 7.500l1.800 1.800M22.700 22.700l1.800 1.800M24.500 7.500l-1.800 1.800M9.300 22.700l-1.800 1.800"/></g>`),
    luna: w(`<path fill="#8f8ad6" stroke="#504a96" d="M26 19A11 11 0 1 1 13 6a9 9 0 0 0 13 13Z"/>`),
    reloj: w(`<circle cx="16" cy="16" r="11" fill="#fff7ee"/><path d="M16 9v7l5 3"/>`),
    barras: w(`<path fill="#ffb9bd" d="M5 20h5v7H5zM13.500 14h5v13h-5zM22 7h5v20h-5z"/>`),
    flecha: w(`<path d="M5 16h21M18 8l8 8-8 8"/>`), izq: w(`<path d="M20 6 10 16l10 10"/>`), der: w(`<path d="m12 6 10 10-10 10"/>`),
    mas: w(`<path d="M16 6v20M6 16h20"/>`), menos: w(`<path d="M6 16h20"/>`), x: w(`<path d="m8 8 16 16M24 8 8 24"/>`), ok: w(`<path d="m6 17 7 7L26 9"/>`),
    lupa: w(`<circle cx="14" cy="14" r="8.500" fill="#fff7ee"/><path d="m21 21 6 6"/>`),
    compartir: w(`<path fill="#fff7ee" d="M9 14H7v13h18V14h-2"/><path d="M16 19V4M11 9l5-5 5 5"/>`),
    varita: w(`<path d="M5 27 19 13"/><path fill="#f9cf63" d="m22 4 1.500 4.500L28 10l-4.500 1.500L22 16l-1.500-4.500L16 10l4.500-1.500Z"/><path d="M9 6v4M7 8h4M26 20v4M24 22h4"/>`),
    copiar: w(`<rect x="11" y="11" width="16" height="16" rx="3" fill="#fff7ee"/><path d="M7 21H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v1"/>`),
    sofa: w(`<path fill="#cdb4ee" d="M7 15V10a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v5"/><path fill="#e3d2f7" d="M3 17a3 3 0 0 1 6 0v3h14v-3a3 3 0 0 1 6 0v8H3Z"/><path d="M6 25v3M26 25v3"/>`),
    cuchara: w(`<path fill="#ffd9b8" d="M4 15h24c0 7-5 11-12 11S4 22 4 15Z"/><path d="M11 10c-2-2 2-3 0-6M17 10c-2-2 2-3 0-6M23 10c-2-2 2-3 0-6"/>`),
    hoja: w(`<path fill="#a9c48c" stroke="#5d8048" d="M27 5C12 5 6 12 8 23c11 2 18-4 19-18Z"/><path stroke="#5d8048" d="M5 28 18 14"/>`),
    pez: w(`<path fill="#b9cdea" stroke="#4d689a" d="M4 16c5-8 14-8 19 0l5-5v10l-5-5c-5 8-14 8-19 0Z"/><path stroke="#4d689a" d="M10 14h.01"/>`),
    mano: w(`<path fill="#ffd9b8" d="M11 17V7a2.200 2.200 0 0 1 4.400 0v7V5a2.200 2.200 0 0 1 4.400 0v9-6a2.200 2.200 0 0 1 4.400 0v11c0 6-3 9-7.500 9-4 0-6-2-8-5l-3.500-5.500c1.500-2 3.500-1.500 5.800.5Z"/>`),
    lapiz: w(`<path fill="#f9cf63" d="m6 26 1.500-6L21 6.500l4.500 4.500L12 24.500Z"/><path d="m18 9.500 4.500 4.500"/>`),
    papelera: w(`<path fill="#ffb9bd" d="M8 10h16l-1.500 17h-13Z"/><path d="M5 10h22M13 10V6h6v4M13.500 15v7M18.500 15v7"/>`),
    foto: w(`<path fill="#ffd9b8" d="M4 10h6l2-4h8l2 4h6v16H4Z"/><circle cx="16" cy="17.500" r="5" fill="#fff7ee"/>`),
    subir: w(`<path fill="#dfeecf" d="M9 25a6 6 0 0 1-.5-12 8 8 0 0 1 15.200 1.500A5.300 5.300 0 0 1 23 25Z"/><path d="M16 23v-8M12.500 18 16 14.500l3.500 3.500"/>`),
    sobre: w(`<rect x="4" y="8" width="24" height="17" rx="3" fill="#ffd9dd"/><path d="m5 10 11 9 11-9"/>`),
    barriga: w(`<path fill="#ffd9dd" d="M16 28c-7 0-11-4-11-10S9 6 16 6s11 6 11 12-4 10-11 10Z"/><path fill="#f7788c" stroke="#c9475f" d="M16 23c-5-3.500-6-6-5.300-7.800.8-2.200 3.900-2.400 5.300 0 1.400-2.400 4.500-2.200 5.300 0 .7 1.800-.3 4.300-5.300 7.800Z"/>`),
    carne: w(`<path fill="#f29a94" d="M7 9c5-5 17-5 20 2 2 6-3 8-6 10-3 3-5 6-10 5C4 25 2 14 7 9Z"/><circle cx="13" cy="15" r="3.500" fill="#fff7ee"/><path d="M19 11c3 0 4 2 3 4"/>`),
    pollo: w(`<path fill="#e8a862" d="M14 19C10 14 13 5 20 5s10 8 6 12-8 5-12 2Z"/><path fill="#fff7ee" d="m13 18 2 2-5 5c1 2-2 4-3 2-2-1 0-4 2-3Z"/>`),
    patata: w(`<path fill="#e6bd78" d="M8 9c5-5 12-4 16 1s4 12-1 15-11 0-15-3S3 14 8 9Z"/><path d="M12 13h.01M18 12h.01M21 18h.01M14 20h.01"/>`),
    huevo: w(`<path fill="#fff" d="M16 4c5 0 9 8 9 14a9 9 0 0 1-18 0c0-6 4-14 9-14Z"/><circle cx="16" cy="18" r="4.500" fill="#f9cf63"/>`),
    pasta: w(`<path fill="#f0d79a" d="M5 17h22c0 6-4 10-11 10S5 23 5 17Z"/><path d="M9 17c0-5 5-5 5 0M13 17c0-7 6-7 6 0M18 17c0-5 5-5 5 0M22 12l5-8"/>`),
    dulce: w(`<path fill="#ffb9bd" d="M7 16c-3-4 1-8 4-7 1-6 10-6 11 0 4-1 6 4 3 7Z"/><path fill="#f9cf63" d="M7 16h18l-3 11H10Z"/><path d="M13 16l1 11M19 16l-1 11M16 4.500V3"/>`),
    nevera: w(`<rect x="8" y="3" width="16" height="25" rx="4" fill="#b9cdea"/><path d="M8 12h16M12 7v2M12 15.500v4M11 28v1.500M21 28v1.500"/>`),
    taza: w(`<path fill="#fff7ee" d="M6 13h17v7a7 7 0 0 1-7 7h-3a7 7 0 0 1-7-7Z"/><path fill="#a8683f" d="M6 13h17v3H6Z"/><path d="M23 15h2a3.500 3.500 0 0 1 0 7h-2.500M11 9c-1.500-2 1.500-3 0-5M17 9c-1.500-2 1.500-3 0-5"/>`),
    pesa: w(`<path d="M11 16h10"/><rect x="6.500" y="8" width="5" height="16" rx="2" fill="#cdb4ee"/><rect x="20.500" y="8" width="5" height="16" rx="2" fill="#cdb4ee"/><path d="M3.500 13v6M28.500 13v6"/>`),
    birrete: w(`<path fill="#8f8ad6" d="M3 13 16 7l13 6-13 6Z"/><path fill="#cdb4ee" d="M9 16v7c4 3 10 3 14 0v-7l-7 3Z"/><path d="M29 13v8"/><circle cx="29" cy="23" r="1.500" fill="#f9cf63"/>`),
    gorro: w(`<path fill="#fff" d="M9 20c-6 0-7-9 0-9 1-7 13-7 14 0 7 0 6 9 0 9v7H9Z"/><path d="M9 23h14"/>`),
    menu: w(`<path d="M5 9h22M5 16h22M5 23h22"/>`)
  };
})();

/* Dibujo de relleno mientras la receta no tenga foto */
function plato(r) {
  const d = r.dulce && !r.dibujo ? { tipo: 'galletas', c: ['#e3ac68', '#6b3d2a'] } : r.dibujo || { tipo: 'bol', c: ['#f4e3bd', '#7fa05a', '#e2543f', '#d9a05f'] }, c = d.c;
  let s = 7; for (const ch of r.titulo || 'x') s = (s * 31 + ch.charCodeAt(0)) % 99991;
  const R = () => (s = (s * 1103 + 377) % 99991) / 99991;
  const fondo = ['#f6d9cb', '#e6dbf3', '#dfe8d2', '#fae6bd', '#d9e5ec'][Math.floor(R() * 5)];
  const pt = m => { const a = R() * 6.283, q = Math.sqrt(R()) * m; return [160 + Math.cos(a) * q, 120 + Math.sin(a) * q]; };
  const hoja = (x, y, f, k = 1) => `<path transform="translate(${x},${y}) rotate(${R() * 360}) scale(${k})" d="M-13 0C-6-10 7-10 14 0 7 10-6 10-13 0Z" fill="${f}" stroke="#0002" stroke-width="1.500"/>`;
  const bola = (x, y, r, f) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#0002" stroke-width="2"/><ellipse cx="${x - r * .3}" cy="${y - r * .35}" rx="${r * .3}" ry="${r * .18}" fill="#fff6"/>`;
  let f = '', borde = '#fffaf4';
  const base = col => `<circle cx="160" cy="120" r="78" fill="${col}"/>`;
  if (d.tipo === 'crema') {
    f = base(c[0]) + `<path d="M112 128c0-40 70-52 86-14 10 34-44 46-56 18-6-18 22-26 28-10" fill="none" stroke="${c[1]}" stroke-width="9" stroke-linecap="round"/>`;
    for (let i = 0; i < 9; i++) { const [x, y] = pt(30); f += hoja(x, y, c[2], .55); }
  } else if (d.tipo === 'pasta') {
    f = base(c[0]);
    for (let i = 0; i < 26; i++) { const [x, y] = pt(62); f += `<path d="M${x - 16} ${y}q8 -13 16 0t16 0" transform="rotate(${R() * 360} ${x} ${y})" fill="none" stroke="${i % 2 ? '#fbeac0' : '#dfba72'}" stroke-width="7" stroke-linecap="round"/>`; }
    for (let i = 0; i < 8; i++) { const [x, y] = pt(54); f += `<path transform="translate(${x},${y}) rotate(${R() * 90 - 45})" d="M-13 0C-13-16 13-16 13 0H5v9H-5V0Z" fill="${c[1]}" stroke="#0002" stroke-width="2"/>`; }
    for (let i = 0; i < 7; i++) { const [x, y] = pt(60); f += hoja(x, y, c[2], .45); }
  } else if (d.tipo === 'plato') {
    f = base('#fff3e2');
    for (let i = 0; i < 9; i++) f += bola(102 + (i % 5) * 28, i < 5 ? 156 : 176 - (i % 2) * 4, 17, c[1]);
    f += `<path d="M95 104c18-40 92-48 128-14 8 10 6 26-6 32-36 20-92 22-118 2-8-6-8-14-4-20Z" fill="${c[0]}" stroke="#d9b48c" stroke-width="3"/><path d="M124 84l16 42M154 74l14 54M186 76l8 46" stroke="#e3c7a4" stroke-width="3" stroke-linecap="round"/>`;
    f += `<circle cx="150" cy="104" r="17" fill="${c[2]}" stroke="#d8b83c" stroke-width="4"/><path d="M150 90v28M137 97l26 14M163 97l-26 14" stroke="#fff" stroke-width="2"/>`;
    for (let i = 0; i < 5; i++) f += hoja(186 + R() * 26, 88 + R() * 26, c[3], .5);
  } else if (d.tipo === 'tortilla') {
    f = `<circle cx="160" cy="122" r="70" fill="${c[1]}"/><circle cx="160" cy="117" r="70" fill="${c[0]}"/>`;
    for (let i = 0; i < 12; i++) { const [x, y] = pt(54); f += `<ellipse cx="${x}" cy="${y - 2}" rx="${7 + R() * 9}" ry="${5 + R() * 5}" fill="${c[1]}" opacity=".45"/>`; }
    f += `<path d="M160 117 226 92A70 70 0 0 1 222 150Z" fill="${'#fff3e2'}"/><path d="M160 117 226 92M160 117l62 33" stroke="${c[1]}" stroke-width="5" stroke-linecap="round"/>` + hoja(206, 118, c[2], .7) + hoja(194, 126, c[2], .6);
  } else if (d.tipo === 'tacos') {
    f = base('#fff3e2');
    for (let k = 0; k < 3; k++) {
      const x = 112 + k * 46; let g = '';
      for (let i = 0; i < 6; i++) g += hoja(x - 18 + R() * 14, 78 + i * 16, c[1], .7);
      for (let i = 0; i < 4; i++) g += bola(x - 12 + R() * 8, 84 + i * 22, 8, i % 2 ? c[2] : c[3]);
      f += g + `<path d="M${x - 8} 66c34 8 34 96 0 106-8-30-8-76 0-106Z" fill="${c[0]}" stroke="#c99a52" stroke-width="3"/><circle cx="${x + 6}" cy="104" r="3" fill="#c99a52"/><circle cx="${x + 3}" cy="134" r="4" fill="#c99a52"/>`;
    }
  } else if (d.tipo === 'galletas') {
    f = base('#fff3e2');
    for (const [x, y] of [[128, 92], [190, 90], [160, 148], [112, 146], [208, 146]]) { f += `<circle cx="${x}" cy="${y}" r="29" fill="${c[0]}" stroke="#b97f47" stroke-width="3"/>`; for (let i = 0; i < 6; i++) { const a = i * 1.05 + R(), q = i ? 17 : 0; f += `<circle cx="${x + Math.cos(a) * q}" cy="${y + Math.sin(a) * q}" r="${3.5 + R() * 2}" fill="${c[1]}"/>`; } }
  } else if (d.tipo === 'albondigas') {
    f = base(c[0]);
    for (const [x, y] of [[128, 92], [172, 84], [202, 116], [158, 124], [118, 136], [184, 156], [146, 164]]) f += bola(x, y, 20, c[1]);
    for (let i = 0; i < 10; i++) { const [x, y] = pt(62); f += hoja(x, y, c[2], .45); }
  } else {
    f = base(c[0]);
    for (let i = 0; i < 46; i++) { const [x, y] = pt(68), k = i % 4; f += k === 1 ? hoja(x, y, c[1], .8) : k === 2 && i % 8 === 2 ? bola(x, y, 11, c[2]) : bola(x, y, k === 3 ? 8 : 6, c[3] || c[0]); }
  }
  return `<svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="320" height="240" fill="${fondo}"/><path d="M-10 190Q80 150 170 200T340 180V250H-10Z" fill="#fff4"/><ellipse cx="166" cy="132" rx="102" ry="98" fill="#5a253318"/><circle cx="160" cy="120" r="96" fill="${borde}"/><circle cx="160" cy="120" r="84" fill="#eadfd3"/>${f}</svg>`;
}

const rama = (cls = '', c = '#a3b98b') => `<svg class="rama ${cls}" viewBox="0 0 90 120" aria-hidden="true"><path d="M45 118C44 80 46 40 50 8" fill="none" stroke="#7d9468" stroke-width="3" stroke-linecap="round"/>${[[49, 34, 1], [47, 46, -1], [46, 68, 1], [45, 80, -1], [45, 100, 1]].map(([x, y, s]) => `<path transform="translate(${x},${y}) scale(${s},1)" d="M0 0C6-20 22-26 36-22 36-6 20 4 0 0Z" fill="${c}"/>`).join('')}<path d="M50 14c-9-6-8-12 0-14 8 2 8 8 0 14Z" fill="${c}"/></svg>`;

const estante = `<svg class="estante" viewBox="0 0 300 250" aria-hidden="true">
<path d="M10 236q140-12 285 0" stroke="#e9b594" stroke-width="10" stroke-linecap="round" fill="none" opacity=".6"/>
<path d="M40 84h92l-8 58a14 14 0 0 1-14 12H62a14 14 0 0 1-14-12Z" fill="#f7d9c8"/><rect x="34" y="76" width="104" height="18" rx="8" fill="#fbe6da"/>
${[[60, 78, 190], [84, 72, 222], [108, 78, 176], [126, 84, 206], [44, 84, 150]].map(([x, y, h], i) => `<path d="M${x} ${y}C${x - 14 + i * 4} ${y + 40} ${x + 12} ${h - 50} ${x - 4 + i * 2} ${h}" stroke="#7d9468" stroke-width="3" fill="none"/>` + [0, 1, 2, 3].map(k => { const yy = y + 14 + k * (h - y - 14) / 3.4; return `<path d="M${x} ${yy}c14-12 26-8 28 2-8 10-20 10-28-2Z" fill="#9db683"/><path d="M${x - 2} ${yy + 10}c-14-10-25-6-27 3 8 9 20 8 27-3Z" fill="#86a36c"/>`; }).join('')).join('')}
<path d="M60 76c-16-26-34-26-40-16 8 18 24 22 40 16ZM88 72c-8-32 6-50 20-50 6 20-2 42-20 50ZM112 76c10-26 30-30 40-22-4 18-22 26-40 22Z" fill="#9db683"/>
<g stroke="#a8682f" stroke-width="2"><path d="M214 130 200 44c-12-12-8-34 4-36s20 18 12 34l12 88Z" fill="#d89552"/><path d="M234 130V40c-14-10-12-34 4-34s18 24 6 34l2 90Z" fill="#e2a463"/><path d="m256 130 10-78c-8-16 0-34 12-32s16 24 2 34l-12 78Z" fill="#cf8a47"/></g>
<path d="M198 124h84l-6 98a14 14 0 0 1-14 13h-44a14 14 0 0 1-14-13Z" fill="#fff6ee"/><rect x="192" y="116" width="96" height="16" rx="8" fill="#fffdf9"/><path d="M240 196c-18-12-18-28-8-28 5 0 8 5 8 8 0-3 3-8 8-8 10 0 10 16-8 28Z" fill="#f9a7b2"/></svg>`;

const olla = `<svg class="olla" viewBox="0 0 130 100" aria-hidden="true" stroke="#5a2533" stroke-width="3" stroke-linejoin="round"><path d="M10 50h12v14h-8a6 6 0 0 1-6-6v-4ZM120 50h-12v14h8a6 6 0 0 0 6-6v-4Z" fill="#f7a0a6"/><path d="M20 42h90v34a18 18 0 0 1-18 18H38a18 18 0 0 1-18-18Z" fill="#fbb3b5"/><path d="M18 42c4-22 90-22 94 0Z" fill="#f99fa5"/><rect x="55" y="13" width="20" height="10" rx="5" fill="#5a2533"/><path d="M65 80c-16-10-15-24-7-24 4 0 7 4 7 7 0-3 3-7 7-7 8 0 9 14-7 24Z" fill="#fff" stroke="none"/></svg>`;

const bolsa = `<svg class="bolsa" viewBox="0 0 130 160" aria-hidden="true"><g stroke="#5d8048" stroke-width="2"><path d="M30 66C10 50 14 28 22 18c14 12 18 30 8 48ZM46 60c-6-26 4-44 14-50 10 18 4 38-14 50ZM92 62c-4-24 10-40 22-44 6 18-4 38-22 44Z" fill="#9db683"/></g><path d="M60 64 72 22l12 42Z" fill="#f2a04a" stroke="#c9752a" stroke-width="2"/><path d="M72 22c-6-8-4-14 0-18 5 4 6 10 0 18Z" fill="#86a36c"/><circle cx="50" cy="60" r="15" fill="#e9644f" stroke="#b8402f" stroke-width="2"/><path d="M16 58h98l-6 94H22Z" fill="#e6b17c" stroke="#b97f47" stroke-width="3" stroke-linejoin="round"/><path d="M96 58h18l-6 94H92Z" fill="#d89c63"/><path d="M60 122c-20-13-19-30-9-30 5 0 9 5 9 9 0-4 4-9 9-9 10 0 11 17-9 30Z" fill="#b5733f"/></svg>`;
