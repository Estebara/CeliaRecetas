/* Mi cocina con cariño · lógica de la web */
'use strict';
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const azar = a => a[Math.floor(Math.random() * a.length)];
const sinT = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

/* ---------- datos ---------- */
const LS = 'mi-cocina.v1', LSB = 'mi-cocina.borradores';
const leer = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const escribir = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch { return false; } };
const BASE = { plan: {}, comprado: {}, extras: [], fav: [], cong: [], hecho: {}, carta: false, raciones: 2, etapa: 'barriguita', aviso: '20:00' };
let E = { ...BASE, ...leer(LS, {}) };
let B = leer(LSB, { recetas: {}, web: null });   // cambios de la cocinera sin publicar
let WEB = {}, RECETAS = [], avisoGuardar = false;
function guardar() { if (!escribir(LS, E) && !avisoGuardar) { avisoGuardar = true; di('No consigo guardar en este navegador. ¿Estás en modo privado?', 'sorpresa'); } }
function montar() {
  const pub = window.COCINA || { recetas: [], web: {}, version: 0 };
  let cambia = false;
  for (const [id, b] of Object.entries(B.recetas)) if (b.pub && pub.version >= b.pub) { delete B.recetas[id]; cambia = true; }
  if (B.web?.pub && pub.version >= B.web.pub) { B.web = null; cambia = true; }
  if (cambia) escribir(LSB, B);
  WEB = { titulo: 'Mi cocina con cariño', ...pub.web, ...(B.web || {}) };
  RECETAS = pub.recetas.filter(r => !B.recetas[r.id]).map(r => r.ejemplo && ETQ_EJ[r.id] ? { ...r, tags: ETQ_EJ[r.id] } : r);
  for (const b of Object.values(B.recetas)) if (!b.borrada) RECETAS.unshift(b);
}
const rec = id => RECETAS.find(r => r.id === id);

/* ---------- fechas ---------- */
const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'], MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fecha = s => { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d, 12); };
const suma = (s, n) => { const d = fecha(s); d.setDate(d.getDate() + n); return iso(d); };
const hoy = () => iso(new Date());
const lunes = s => suma(s, -((fecha(s).getDay() + 6) % 7));
const semana = l => [0, 1, 2, 3, 4, 5, 6].map(i => suma(l, i));
const dia = s => DIAS[fecha(s).getDay()], larga = s => `${dia(s)}, ${fecha(s).getDate()} de ${MESES[fecha(s).getMonth()]}`;
const relativo = s => s === hoy() ? 'hoy' : s === suma(hoy(), 1) ? 'mañana' : 'el ' + dia(s).toLowerCase();
const rango = l => { const a = fecha(l), b = fecha(suma(l, 6)); return a.getMonth() === b.getMonth() ? `${a.getDate()} al ${b.getDate()} de ${MESES[b.getMonth()]}` : `${a.getDate()} de ${MESES[a.getMonth()]} al ${b.getDate()} de ${MESES[b.getMonth()]}`; };
const MOM = ['comida', 'cena'], Mom = { comida: 'Comida', cena: 'Cena' };

/* ---------- ingredientes ---------- */
const UD = { kg: 'kg', kilo: 'kg', kilos: 'kg', g: 'g', gr: 'g', grs: 'g', gramo: 'g', gramos: 'g', ml: 'ml', cl: 'cl', l: 'l', litro: 'l', litros: 'l', cda: 'cda', cdas: 'cda', cucharada: 'cda', cucharadas: 'cda', cdta: 'cdta', cdtas: 'cdta', cucharadita: 'cdta', cucharaditas: 'cdta', diente: 'diente', dientes: 'diente', lata: 'lata', latas: 'lata', bote: 'bote', botes: 'bote', paquete: 'paquete', paquetes: 'paquete', punado: 'puñado', punados: 'puñado', pizca: 'pizca', pizcas: 'pizca', rebanada: 'rebanada', rebanadas: 'rebanada', loncha: 'loncha', lonchas: 'loncha', vaso: 'vaso', vasos: 'vaso', taza: 'taza', tazas: 'taza', lomo: 'lomo', lomos: 'lomo', filete: 'filete', filetes: 'filete', hoja: 'hoja', hojas: 'hoja', rama: 'rama', ramas: 'rama', manojo: 'manojo', manojos: 'manojo', brick: 'brick', bricks: 'brick', bolsa: 'bolsa', bolsas: 'bolsa', tarro: 'tarro', tarros: 'tarro' };
const FR = { '½': .5, '¼': .25, '¾': .75, medio: .5, media: .5, un: 1, una: 1, dos: 2, tres: 3, cuatro: 4 };
function ing(linea) {
  let t = linea.trim().replace(/^[-•*]\s*/, ''), c = null, u = '';
  let m = t.match(/^(\d+)\s*(?:y\s*)?([½¼¾])\s*/) || null;
  if (m) { c = +m[1] + FR[m[2]]; t = t.slice(m[0].length); }
  else if ((m = t.match(/^(\d+)\s*\/\s*(\d+)\s*/))) { c = m[1] / m[2]; t = t.slice(m[0].length); }
  else if ((m = t.match(/^(\d+(?:[.,]\d+)?)(?:\s*[-–]\s*(\d+(?:[.,]\d+)?))?\s*/))) { c = parseFloat((m[2] || m[1]).replace(',', '.')); t = t.slice(m[0].length); }
  else if ((m = t.match(/^([½¼¾]|(?:medio|media|una?|dos|tres|cuatro)(?=\s))\s*/i))) { c = FR[m[1].toLowerCase()]; t = t.slice(m[0].length); }
  if (c != null && (m = t.match(/^([a-zñáéíóú]+)\.?(?:\s+|$)/i)) && UD[sinT(m[1])] && t.length > m[0].length) { u = UD[sinT(m[1])]; t = t.slice(m[0].length).replace(/^de\s+/i, ''); }
  if (u === 'kg') { c *= 1000; u = 'g'; } if (u === 'l') { c *= 1000; u = 'ml'; } if (u === 'cl') { c *= 10; u = 'ml'; }
  return { c, u, n: t.trim() };
}
const num = c => { const f = Math.round(c * 4) / 4, e = Math.floor(f), q = { .25: '¼', .5: '½', .75: '¾' }[f - e] || ''; return f ? (e || '') + (e && q ? ' ' : '') + q : '¼'; };
const CORTE = /^(de|del|para|en|con|al|a|y|sin)$/;
const may = t => t.charAt(0).toUpperCase() + t.slice(1);
const sing = p => /ones$/.test(p) ? p.replace(/ones$/, 'ón') : /ines$/.test(p) ? p.replace(/ines$/, 'ín') : /[rldn]es$/.test(p) && p.length > 5 ? p.slice(0, -2) : /[aeo]s$/.test(p) && p.length > 3 ? p.slice(0, -1) : p;
const plur = p => /ón$/.test(p) ? p.replace(/ón$/, 'ones') : /ín$/.test(p) ? p.replace(/ín$/, 'ines') : /[aeo]$/.test(p) ? p + 's' : /[lrdn]$/.test(p) ? p + 'es' : p;
const num2 = (n, f) => { let para = false; return n.split(' ').map(p => { if (CORTE.test(p)) para = true; return para ? p : f(p); }).join(' '); };
const clave = n => sinT(n.split(/[,(]/)[0]).split(/\s+/).map(sing).map(sinT).join(' ').trim();
function cant(c, u) {
  if (c == null) return '';
  if (u === 'g' || u === 'ml') { const r = c >= 1000 ? (Math.round(c / 10) / 100).toLocaleString('es') + (u === 'g' ? ' kg' : ' l') : Math.max(5, Math.round(c / 5) * 5) + ' ' + u; return r; }
  const p = c > 1;
  return num(c) + (u ? ' ' + (p ? (u === 'brick' ? 'bricks' : u + 's') : u) : '');
}
function verIng(linea, k = 1) {
  const i = ing(linea); if (i.c == null) return { q: '', n: i.n };
  const c = i.c * k, n = i.u ? i.n : num2(i.n, c > 1 ? p => plur(sing(p)) : sing);
  return { q: cant(c, i.u), n: (i.u && !['g', 'ml', 'cda', 'cdta'].includes(i.u) ? 'de ' : '') + n };
}
const PAS = [['verdura', 'Fruta y verdura'], ['carne', 'Carnicería'], ['pescado', 'Pescadería'], ['nevera', 'Huevos y nevera'], ['pan', 'Panadería'], ['despensa', 'Despensa'], ['cong', 'Congelados'], ['otros', 'Otras cosas'], ['basico', 'Comprueba que tienes en casa']];
const DICC = {
  basico: 'aceite,sal,pimienta,vinagre,pimenton,comino,oregano,canela,curry,nuez moscada,laurel,especia,azucar,bicarbonato,curcuma,tomillo seco,ajo en polvo,agua',
  despensa: 'arroz,pasta,macarron,espagueti,fideo,quinoa,cuscus,lenteja,garbanzo,alubia,judia blanca,caldo,tomate frito,tomate triturado,harina,pan rallado,levadura,maiz,aceituna,atun,mejillon en escabeche,miel,mostaza,soja,salsa,semilla,nuez,nueces,almendra,pinon,pasa,avena,cacao,chocolate,leche de coco,cacahuete,galleta,mermelada,bonito en conserva,maicena,gelatina,vainilla,coco rallado,datil,leche condensada',
  carne: 'pollo,pavo,ternera,cerdo,carne,cordero,conejo,jamon,bacon,beicon,panceta,chorizo,salchicha,hamburguesa,costilla,solomillo',
  pescado: 'merluza,salmon,bacalao,dorada,lubina,pescado,gamba,langostino,calamar,sepia,mejillon,almeja,sardina,rape,lenguado,trucha,pulpo,boqueron,caballa',
  nevera: 'huevo,leche,nata,queso,yogur,mantequilla,mozzarella,parmesano,tofu,hummus,masa de hojaldre,hojaldre,masa de pizza,bebida de avena',
  pan: 'pan,tortilla de trigo,tortilla de maiz,barra,bollo,tostada,pan de molde,pita',
  cong: 'congelado,congelada,hielo,helado',
  verdura: 'ensalada,tomate,cebolla,cebolleta,ajo,patata,zanahoria,pimiento,puerro,calabaza,calabacin,berenjena,espinaca,lechuga,brocoli,coliflor,champinon,seta,aguacate,limon,lima,naranja,manzana,platano,pera,fresa,pepino,apio,perejil,cilantro,albahaca,jengibre,boniato,guisante,judia verde,esparrago,col,repollo,kale,rucula,canonigo,alcachofa,remolacha,rabano,mango,pina,uva,arandano,frambuesa,melon,sandia,hierbabuena,menta,romero,tomillo,nabo,acelga'
};
const PALABRAS = Object.entries(DICC).flatMap(([c, s]) => s.split(',').map(p => [clave(p), c])).sort((a, b) => b[0].length - a[0].length);
function pasillo(n, r) {
  const k = clave(n); if (r?.pasillos?.[k]) return r.pasillos[k];
  if (/congelad/.test(k)) return 'cong';
  const pal = ' ' + k + ' '; let mejor = null; for (const [p, c] of PALABRAS) { const i = pal.indexOf(' ' + p + ' '); if (i >= 0 && (!mejor || i < mejor[0])) mejor = [i, c]; } return mejor ? mejor[1] : 'otros';
}

/* ---------- plan ---------- */
const hueco = (d, m) => E.plan[d]?.[m] || null;
const nombreH = s => !s ? '' : s.r ? (rec(s.r)?.titulo || s.t || 'Receta retirada') : s.t;
function poner(d, m, v) { (E.plan[d] ||= {}); if (v) E.plan[d][m] = v; else { delete E.plan[d][m]; if (!Object.keys(E.plan[d]).length) delete E.plan[d]; } guardar(); }
const slots = ds => ds.flatMap(d => MOM.map(m => ({ d, m, s: hueco(d, m) })).filter(x => x.s));
const usados = cid => Object.values(E.plan).flatMap(d => Object.values(d)).filter(s => s.cid === cid).reduce((a, s) => a + s.p, 0);
const congel = () => E.cong.map(c => ({ ...c, libre: c.n - usados(c.id) }));
/* cosas que hay que hacer la víspera del día d */
function vispera(d) {
  return slots([d]).flatMap(({ m, s }) => {
    if (s.cid) return [{ id: `${d}|${m}|c${s.cid}`, d, m, t: `Pasa del congelador a la nevera: ${nombreH(s)} (${s.p} ${s.p > 1 ? 'raciones' : 'ración'}).`, n: nombreH(s), r: s.r }];
    const r = s.r && rec(s.r); return r ? (r.antes || []).map((t, i) => ({ id: `${d}|${m}|${r.id}|${i}`, d, m, t, n: r.titulo, r: r.id })) : [];
  });
}
function compra(l) {
  const ds = semana(l).filter(d => d >= hoy()), M = {};
  for (const { s } of slots(ds)) {
    const r = s.r && !s.cid && rec(s.r); if (!r) continue;
    for (const li of r.ingredientes) {
      const i = ing(li), k = clave(i.n); if (!k) continue;
      const x = M[k] ||= { k, n: i.n, cat: pasillo(i.n, r), u: {}, de: new Set() };
      x.de.add(r.titulo); if (i.c != null) x.u[i.u] = (x.u[i.u] || 0) + i.c * s.p / (r.raciones || 2);
    }
  }
  const yo = E.comprado[l] || {};
  return Object.values(M).map(x => {
    const us = Object.keys(x.u), q = x.cat === 'basico' ? '' : us.map(u => cant(u ? x.u[u] : Math.ceil(x.u[u] - .01), u)).join(' + ');
    const n = us.length === 1 && us[0] === '' ? num2(x.n, x.u[''] > 1 ? p => plur(sing(p)) : sing) : x.n;
    const v = yo[x.k]; return { ...x, q, n, ok: !!v && us.every(u => (v[u] || 0) >= x.u[u] - .01) };
  }).sort((a, b) => a.n.localeCompare(b.n, 'es'));
}

/* ---------- la prima ---------- */
const av = (e, c = '', alt = '') => `<img class="av ${c}" data-e="${e}" src="img/avatar/${e}.webp" alt="${alt}" ${alt ? '' : 'aria-hidden="true"'} draggable="false">`;
const cara = (e, c = '') => `<span class="cara ${c}">${av(e)}</span>`;
const dice = (e, html, c = '') => `<div class="dice ${c}">${cara(e)}<div class="globo">${html}</div></div>`;
const saludo = () => { const x = new Date().getHours(), p = WEB.prima ? ', ' + h(WEB.prima) : ''; return (x < 6 ? '¿Aún despierta' + p + '?' : x < 13 ? '¡Buenos días' + p + '!' : x < 20 ? '¡Hola' + p + '!' : '¡Buenas noches' + p + '!'); };
let tDi; function di(t, e = 'feliz', accion) {
  const el = $('#aviso'); el.innerHTML = `${cara(e)}<p>${h(t)}</p>${accion ? `<button class="bt mini" id="av-acc">${h(accion[0])}</button>` : ''}`;
  clearTimeout(tDi); const fuera = () => { el.classList.remove('on'); try { el.hidePopover?.(); } catch { } }; fuera(); try { el.showPopover(); } catch { el.style.display = 'flex'; } el.classList.add('on'); tDi = setTimeout(fuera, accion ? 7000 : 4200);
  if (accion) $('#av-acc').onclick = () => { fuera(); accion[1](); };
}
setInterval(() => { if (matchMedia('(prefers-reduced-motion: reduce)').matches) return; $$('img.av[data-e="normal"]').forEach(i => { i.src = 'img/avatar/parpadeo.webp'; setTimeout(() => { if (i.dataset.e === 'normal') i.src = 'img/avatar/normal.webp'; }, 150); }); }, 4300);

const TRUCOS = ['Ponle fecha a todo lo que metas en el congelador. Dentro de un mes nadie se acuerda.', 'Lava y corta la verdura de varios días de una sentada. Cocinar entre semana se queda en la mitad.', 'Cocina siempre una ración de más. Es un regalo para tu yo de mañana.', 'Ve a la compra comida y con la lista. Con hambre acaba todo en el carro.', 'Pon el agua a hervir antes de quitarte el abrigo. Cinco minutos ganados.', 'Si hoy solo te da la vida para una tostada, también vale. Mañana será otro día.', 'Congela en raciones sueltas y planas: se descongelan antes y ocupan menos.', 'Deja un bote de garbanzos y uno de tomate en el armario. Siempre hay cena.', 'Pide ayuda para cortar, fregar o bajar la basura. Cocinar en equipo también es cocinar.', 'Usa el papel de horno para todo. Fregar menos es calidad de vida.'];
const ETQ = { carne: ['Carne', 'carne'], pescado: ['Pescado', 'pez'], pollo: ['Pollo', 'pollo'], verdura: ['Verdura', 'hoja'], pasta: ['Pasta', 'pasta'], patata: ['Patata/Batata', 'patata'], legumbre: ['Legumbre', 'cuchara'], huevo: ['Huevo', 'huevo'], cuchara: ['De cuchara', 'cuchara'] };
const marca = r => r?.dulce ? I.dulce : I[(ETQ[(r?.tags || []).find(t => ETQ[t])] || [0, 'corazon'])[1]];
const platos = () => RECETAS.filter(r => !r.dulce), dulces = () => RECETAS.filter(r => r.dulce);
/* etiquetas al día de las recetas de ejemplo que sigan publicadas con las antiguas */
const ETQ_EJ = { 'bowl-arroz-pollo-aguacate': ['pollo', 'verdura'], 'merluza-horno-patatas': ['pescado', 'patata'], 'tortilla-patatas': ['huevo', 'patata'], 'tacos-pollo-aguacate': ['pollo', 'verdura'] };

/* ---------- piezas ---------- */
const foto = (r, c = '') => `<span class="foto ${c}">${r.fotoData || r.foto ? `<img src="${h(r.fotoData || r.foto)}" alt="${h(r.titulo)}" loading="lazy">` : plato(r)}</span>`;
const meta = r => `<span class="meta">${I.reloj}${r.tiempo} min ${I.barras}${h(r.dificultad)}</span>`;
const fav = r => `<button class="fav" data-a="fav" data-id="${h(r.id)}" aria-pressed="${E.fav.includes(r.id)}" aria-label="Favorita: ${h(r.titulo)}">${E.fav.includes(r.id) ? I.corazon : I.corazonV}</button>`;
const tarjeta = r => `<article class="tar">${fav(r)}<a href="#/receta/${encodeURIComponent(r.id)}">${foto(r)}<h3>${h(r.titulo)}</h3>${meta(r)}</a></article>`;
const cab = (ic, t, extra = '') => `<div class="cab">${I[ic]}<h2>${t}</h2>${extra}</div>`;
const pag = (t, e, frase, extra = '') => `<header class="pag"><div><h1>${t}</h1><p>${frase}</p>${extra}</div>${av(e)}</header>`;

/* ---------- vistas ---------- */
let semV = lunes(hoy()), compV = lunes(hoy()), filtro = '', busca = '', rac = {};
const V = {
  inicio() {
    const H = hoy(), l = lunes(H), n = slots(semana(l)).length, man = vispera(suma(H, 1)), lista = compra(l).filter(x => !x.ok && x.cat !== 'basico');
    const pend = man.filter(x => !E.hecho[x.id]), nada = !hueco(H, 'comida') && !hueco(H, 'cena'), tarde = new Date().getHours() >= 21;
    const sub = pend.length ? ['Hay que dejar algo preparado hoy. Te lo apunto aquí abajo.', 'guino'] : !n ? ['¿Organizamos la semana? En dos minutos la tienes lista.', 'feliz'] : nada ? ['Hoy no tienes nada apuntado. ¿Miramos una idea rápida?', 'guino'] : tarde ? ['Ya está todo por hoy. A descansar esos pies.', 'feliz'] : ['Aquí tienes tu plan de hoy. Yo te acompaño.', 'guino'];
    const bloque = m => { const s = hueco(H, m), r = s?.r && rec(s.r); return `<div class="hoy ${m}"><span class="lab">${m === 'comida' ? I.sol : I.luna}${Mom[m]}</span>${r ? `<a class="hf" href="#/receta/${encodeURIComponent(r.id)}" aria-label="${h(r.titulo)}">${foto(r)}</a><div><h3>${h(r.titulo)}</h3>${meta(r)}<a class="bt" href="#/receta/${encodeURIComponent(r.id)}?p=${s.p}">Ver receta ${I.flecha}</a></div>` : s ? `<div class="solo"><h3>${h(nombreH(s))}</h3><button class="bt" data-a="elegir" data-d="${H}" data-m="${m}">Cambiar</button></div>` : `<div class="solo"><h3>Sin plan todavía</h3><button class="bt" data-a="elegir" data-d="${H}" data-m="${m}">${I.mas} Elegir plato</button></div>`}</div>`; };
    const rs = platos().sort((a, b) => (E.fav.includes(b.id) - E.fav.includes(a.id)) || (!!(b.foto || b.fotoData) - !!(a.foto || a.fotoData))).slice(0, 4);
    return `<header class="hero">${av(sub[1], 'grande', 'Tu prima, saludándote')}<div class="globo bh"><h1>${saludo()} ${I.corazon}</h1><p class="g">¿Qué cocinamos hoy?</p><p>${sub[0]}</p></div>${estante}
      <a class="nota" href="#/semana"><b>${I.cal} Tu semana</b><span>${n} de 14 comidas planificadas</span><i class="barra"><i style="width:${n / 14 * 100}%"></i></i></a></header>
    <div class="reja">
     <section class="caja c-hoy">${cab('corazon', 'Hoy en tu cocina', `<span class="pil">${larga(H)}</span>`)}<div class="dos">${MOM.map(bloque).join('')}</div>
      <div class="rec">${man.length ? `<h3>${I.copo} Deja listo para mañana</h3>${man.map(tarea).join('')}` : `<h3>${I.copo} Para mañana no hay que preparar nada</h3>`}</div></section>
     <section class="caja c-sem">${cab('cal', 'Tus próximos días', `<a class="bt mini" href="#/semana">Ver todo ${I.flecha}</a>`)}<ul class="plan">${[0, 1, 2, 3, 4, 5, 6].map(i => suma(H, i)).map((d, i) => { const a = MOM.map(m => hueco(d, m)).filter(Boolean); return `<li class="${d === H ? 'es-hoy' : ''}"><a href="#/semana"><b class="d${i % 3}">${dia(d).slice(0, 3)}</b><span>${a.length ? a.map(s => h(nombreH(s))).join('<br>') : '<em>Libre</em>'}</span>${a.length ? marca(a[0].r && rec(a[0].r)) : ''}</a></li>`; }).join('')}</ul></section>
     <section class="caja c-rec">${cab('estrella', 'Recetas que te van a encantar', `<a class="bt mini" href="#/recetas">Ver todas ${I.flecha}</a>`)}<div class="tars cuatro">${rs.map(tarjeta).join('')}</div></section>
     <section class="caja c-com">${cab('carro', 'Lista de la compra')}${lista.length ? `<ul class="mini-l">${lista.slice(0, 5).map(x => `<li><label><input type="checkbox" data-a="comprado" data-l="${l}" data-k="${h(x.k)}"><span>${h(may(x.n))}</span></label></li>`).join('')}</ul>${bolsa}` : `<p class="suave">${n ? 'Lo tienes todo. ¡Qué organizada!' : 'En cuanto elijas platos, la lista se hace sola.'}</p>${bolsa}`}<a class="bt ancho" href="#/compra">${lista.length > 5 ? `Ver las ${lista.length} cosas` : 'Ver lista completa'} ${I.flecha}</a></section>
     <section class="caja c-idea">${cab('bombilla', '¿Necesitas ideas?')}<p>Dime cómo estás y te busco algo.</p><div class="animos">${Object.entries(ANIMO).filter(([k]) => k !== 'dulce' || dulces().length).map(([k, a]) => `<button class="bt blanco" data-a="idea" data-k="${k}">${I[a[1]]}${a[0]}</button>`).join('')}</div>${av('abrazo', 'abajo')}</section>
     <section class="truco">${dice('normal', `<b>Un truqui de tu prima</b><p>${truco()}</p>`)}</section>
    </div>`;
  },
  recetas() {
    const fs = [['', 'Todas'], ['fav', 'Favoritas'], ['rapida', 'En 25 min'], ['congela', 'Se congelan'], ...Object.entries(ETQ).map(([k, [t]]) => [k, t])];
    return pag(filtro === 'fav' ? 'Tus favoritas' : 'Recetario', 'amor', 'Todas probadas por mí. Nada de platos imposibles.') + `<div class="busca">${I.lupa}<input id="busca" type="search" placeholder="Busca un plato o un ingrediente" aria-label="Buscar recetas" value="${h(busca)}"></div><div class="chips filtros"><a class="chip" href="#/dulces">${I.dulce} Dulces</a>${fs.map(([k, t]) => `<button class="chip" data-a="filtro" data-k="${k}" aria-pressed="${filtro === k}">${t}</button>`).join('')}</div><div id="res">${resultados()}</div>`;
  },
  dulces() {
    const D = dulces();
    return pag('Dulces', 'amor', 'Postres, meriendas y caprichos. Sin plan, para cuando te apetezca.') + (D.length ? `<div class="tars">${D.map(tarjeta).join('')}</div>` : `<div class="vacio">${av('guino', 'med')}<p>Aquí van a ir mis dulces. Dame un poquito de tiempo, que están en el horno.</p></div>`);
  },
  receta(id, q) {
    const r = rec(id); if (!r) return pag('Esta receta ya no está', 'pensando', 'Puede que la haya cambiado de nombre. Búscala en el recetario.', `<a class="bt" href="#/recetas">Ir al recetario ${I.flecha}</a>`);
    if (q) rac[id] = +q; const p = rac[id] ||= r.raciones, k = p / r.raciones;
    return `<a class="vuelve" href="#/${r.dulce ? 'dulces' : 'recetas'}">${I.izq} ${r.dulce ? 'Dulces' : 'Recetario'}</a><article class="ficha"><div class="f-foto">${foto(r, 'gr')}${fav(r)}</div>
     <div class="f-tit"><h1>${h(r.titulo)}</h1><p>${h(r.desc)}</p>${meta(r)}<div class="etqs">${r.dulce ? `<span>${I.dulce}Dulce</span>` : ''}${(r.tags || []).filter(t => ETQ[t]).map(t => `<span>${I[ETQ[t][1]]}${ETQ[t][0]}</span>`).join('')}</div><div class="acc">${r.dulce ? `<button class="bt" data-a="a-compra" data-id="${h(id)}">${I.carro} Añadir a la compra</button>` : `<button class="bt" data-a="al-plan" data-id="${h(id)}">${I.cal} Añadir a mi semana</button>`}<button class="bt fuerte" data-a="cocinar" data-id="${h(id)}">${I.gorro} Cocinar conmigo</button></div></div></article>
     ${(r.antes || []).length ? `<section class="caja azul"><h2>${I.copo} El día antes</h2><ul class="pts">${r.antes.map(t => `<li>${h(t)}</li>`).join('')}</ul>${r.dulce ? '' : '<p class="suave">Si la pones en tu semana, te lo recuerdo la víspera.</p>'}</section>` : ''}
     <div class="f-dos"><section class="caja"><div class="cab">${I.carro}<h2>Ingredientes</h2></div><div class="cont"><span>Raciones</span><button data-a="rac" data-id="${h(id)}" data-n="-1" aria-label="Una ración menos">${I.menos}</button><b aria-live="polite">${p}</b><button data-a="rac" data-id="${h(id)}" data-n="1" aria-label="Una ración más">${I.mas}</button></div><ul class="ings">${r.ingredientes.map(x => { const v = verIng(x, k); return `<li><label><input type="checkbox"><span>${v.q ? `<b>${h(v.q)}</b> ` : ''}${h(v.q ? v.n : may(v.n))}</span></label></li>`; }).join('')}</ul></section>
     <section class="caja"><div class="cab">${I.libro}<h2>Paso a paso</h2></div><ol class="pasos">${r.pasos.map(t => `<li><span>${h(t)}</span></li>`).join('')}</ol></section></div>
     ${r.consejo ? dice('guino', `<b>Te lo digo yo</b><p>${h(r.consejo)}</p>`) : ''}
     ${r.barriguita && E.etapa === 'barriguita' ? dice('pensando', `<b>Ojo con la barriguita</b><p>${h(r.barriguita)}</p>`, 'rosa') : ''}
     ${(r.tags || []).includes('congela') ? `<section class="caja azul fila"><p>${I.copo} ¿Te han sobrado raciones? ${r.dulce ? 'Apúntalas y tendrás un capricho guardado.' : 'Apúntalas y luego las metes en la semana.'}</p><button class="bt" data-a="congelar" data-id="${h(id)}">Guardar en el congelador</button></section>` : ''}`;
  },
  semana() {
    const H = hoy(), act = lunes(H), n = slots(semana(semV)).length;
    return pag('Tu semana', n === 14 ? 'amor' : n ? 'normal' : 'pensando', n === 14 ? '¡Completa! Ahora solo queda disfrutarla.' : n ? `Llevas ${n} de 14. No hace falta llenarla entera.` : 'Toca un hueco y elige plato. O dale a «Rellénala por mí».') +
    `<div class="nav-s"><button data-a="sem" data-n="-7" aria-label="Semana anterior">${I.izq}</button><div><b>${semV === act ? 'Esta semana' : semV === suma(act, 7) ? 'La semana que viene' : 'Semana'}</b><span>${rango(semV)}</span></div><button data-a="sem" data-n="7" aria-label="Semana siguiente">${I.der}</button></div>
    <div class="acc"><button class="bt fuerte" data-a="rellenar">${I.varita} Rellénala por mí</button><button class="bt" data-a="copiar-sem">${I.copiar} Copiar la anterior</button><button class="bt" data-a="compartir-sem">${I.compartir} Compartir</button><button class="bt" data-a="ics">${I.cal} Pasar a mi calendario</button></div>
    <div class="dias">${semana(semV).filter(d => d >= H || E.plan[d]).map(d => { const v = d < H ? [] : vispera(suma(d, 1)); return `<section class="dia ${d === H ? 'es-hoy' : ''} ${d < H ? 'pasado' : ''}"><h2>${dia(d)} <small>${fecha(d).getDate()}${d === H ? ' · hoy' : ''}</small></h2>${MOM.map(m => { const s = hueco(d, m), r = s?.r && rec(s.r); return `<button class="slot ${m} ${s ? 'lleno' : ''}" data-a="elegir" data-d="${d}" data-m="${m}"><span class="q">${m === 'comida' ? I.sol : I.luna}${Mom[m]}</span>${r ? foto(r) : ''}<span class="t">${s ? h(nombreH(s)) : `${I.mas} Añadir`}</span>${s?.cid ? `<span class="cg">${I.copo} del congelador</span>` : ''}</button>`; }).join('')}${v.length ? `<p class="prev">${I.copo}<span>Para el ${dia(suma(d, 1)).toLowerCase()}, prepara:</span></p>${v.map(tarea).join('')}` : ''}</section>`; }).join('')}</div>`;
  },
  compra() {
    const act = lunes(hoy()), L = compra(compV), ex = E.extras, falta = L.filter(x => !x.ok && x.cat !== 'basico').length + ex.filter(x => !x.ok).length, tot = L.filter(x => x.cat !== 'basico').length + ex.length;
    return pag('Lista de la compra', tot && !falta ? 'amor' : 'normal', !tot ? 'Elige platos para la semana y te la hago yo.' : falta ? `Te ${falta === 1 ? 'falta 1 cosa' : `faltan ${falta} cosas`}. Ve tachando sin prisa.` : '¡Todo en el carro! Eres una máquina.') +
    `<div class="chips">${[[act, 'Esta semana'], [suma(act, 7), 'La que viene']].map(([l, t]) => `<button class="chip" data-a="comp-sem" data-l="${l}" aria-pressed="${compV === l}">${t}</button>`).join('')}<button class="chip sep" data-a="compartir-com">${I.compartir} Enviar la lista</button></div>
    <form class="anade" data-f="extra"><input name="t" placeholder="Añadir algo más: café, servilletas…" aria-label="Añadir a la lista" required maxlength="80"><button class="bt fuerte">${I.mas} Añadir</button></form>
    <div class="pasillos">${ex.length ? `<section class="caja"><h2>Tus extras</h2><ul class="lista">${ex.map(x => `<li class="${x.ok ? 'ok' : ''}"><label><input type="checkbox" data-a="extra-ok" data-id="${x.id}" ${x.ok ? 'checked' : ''}><span>${h(x.t)}</span></label><button class="bx" data-a="extra-x" data-id="${x.id}" aria-label="Quitar ${h(x.t)}">${I.x}</button></li>`).join('')}</ul></section>` : ''}
    ${PAS.map(([c, t]) => { const g = L.filter(x => x.cat === c); return g.length ? `<section class="caja ${c}"><h2>${t}</h2><ul class="lista">${g.map(x => `<li class="${x.ok ? 'ok' : ''}"><label><input type="checkbox" data-a="comprado" data-l="${compV}" data-k="${h(x.k)}" ${x.ok ? 'checked' : ''}><span>${h(may(x.n))} ${x.q ? `<b>${h(x.q)}</b>` : ''}<small>${h([...x.de].join(', '))}</small></span></label></li>`).join('')}</ul></section>` : ''; }).join('')}</div>
    ${tot ? '' : `<div class="vacio">${bolsa}<a class="bt fuerte" href="#/semana">${I.cal} Organizar la semana</a></div>`}`;
  },
  congelador() {
    const C = congel().filter(c => c.libre > 0 || Object.entries(E.plan).some(([d, x]) => d >= hoy() && Object.values(x).some(s => s.cid === c.id)));
    return pag('Tu congelador', C.length ? 'feliz' : 'pensando', C.length ? 'Cada táper de aquí es una noche sin cocinar.' : 'Llénalo poco a poco y tu yo del futuro te hará la ola.') +
    `<form class="anade tres" data-f="cong"><input name="t" list="dl" placeholder="¿Qué guardas? Lentejas, crema…" aria-label="Qué guardas" required maxlength="80"><datalist id="dl">${RECETAS.filter(r => (r.tags || []).includes('congela')).map(r => `<option value="${h(r.titulo)}">`).join('')}</datalist><input name="n" type="number" min="1" max="30" value="2" inputmode="numeric" aria-label="Raciones"><button class="bt fuerte">${I.copo} Guardar</button></form>
    <div class="tapers">${C.map(c => { const sem = Math.floor((new Date() - fecha(c.f)) / 6048e5); return `<section class="caja taper"><h2>${h(c.t)}</h2><p><b>${c.libre}</b> ${c.libre === 1 ? 'ración libre' : 'raciones libres'}${usados(c.id) ? ` <small>(${usados(c.id)} en el plan)</small>` : ''}</p><p class="suave">Guardado el ${fecha(c.f).getDate()} de ${MESES[fecha(c.f).getMonth()]}${sem >= 12 ? '. Ya lleva tiempo, gástalo pronto' : ''}</p><div class="acc">${c.libre > 0 ? `<button class="bt" data-a="cong-plan" data-id="${c.id}">${I.cal} A mi semana</button><button class="bt blanco" data-a="cong-menos" data-id="${c.id}">Me comí una</button>` : ''}<button class="bx" data-a="cong-x" data-id="${c.id}" aria-label="Quitar ${h(c.t)}">${I.papelera}</button></div></section>`; }).join('')}</div>
    <h2 class="st">Buenas para congelar</h2><div class="tars">${RECETAS.filter(r => (r.tags || []).includes('congela')).map(tarjeta).join('')}</div>`;
  },
  consejos() {
    const b = { barriguita: `<section class="caja rosa"><div class="cab">${I.barriga}<h2>Con barriguita, esto importa</h2></div><ul class="pts">
      <li><b>Carne</b>, hecha del todo: 71 ºC en el centro y nada rosa.</li><li><b>Huevo</b>, siempre cuajado. Nada de mayonesa casera ni postres con huevo crudo.</li><li><b>Pescado</b>, sí, tres o cuatro veces por semana y variando, pero bien cocinado. Nada crudo, marinado ni ahumado de nevera.</li><li><b>Pez espada, atún rojo, tiburón</b> (cazón, marrajo) <b>y lucio</b>, mejor fuera: tienen mucho mercurio.</li><li><b>Fruta y verdura cruda</b>: 10 minutos en agua con lejía apta para alimentos y luego aclarar con mucha agua. También la ensalada de bolsa.</li><li><b>Quesos</b>: que ponga leche pasteurizada, sin corteza, y evita los que vienen ya en lonchas o rallados.</li><li><b>Embutido curado</b>: si no has pasado la toxoplasmosis, no. Pregunta a tu médico cómo estás tú.</li><li><b>Sobras</b>: recaliéntalas bien, a más de 70 ºC durante dos minutos.</li><li><b>Alcohol</b>, nada. <b>Café y té</b>, con moderación.</li></ul>
      <p class="suave">Es un resumen de las recomendaciones de la Agencia Española de Seguridad Alimentaria (AESAN). <a href="https://www.aesan.gob.es/AECOSAN/web/para_el_consumidor/ampliacion/Consejos_Embarazo.htm" target="_blank" rel="noopener">Léelas completas aquí</a>. Y lo que diga tu matrona o tu médico va siempre por delante.</p></section>`,
      bebe: `<section class="caja rosa"><div class="cab">${I.corazon}<h2>Con el bebé en casa</h2></div><ul class="pts"><li>Come lo que puedas y cuando puedas. La semana perfecta no existe.</li><li>En el recetario, el filtro <b>En 25 min</b> está pensado para ti.</li><li>Si alguien pregunta qué te lleva, di <b>un táper</b>.</li><li>Deja un vaso de agua en cada sitio donde te sientes.</li></ul></section>` }[E.etapa] || '';
    return pag('Consejos de tu prima', 'guino', 'Trucos que a mí me funcionan.') + b + `<div class="trucos">${TRUCOS.map(t => `<p class="caja">${I.bombilla}<span>${t}</span></p>`).join('')}</div>`;
  },
  ajustes() {
    return pag('Ajustes', 'normal', 'Déjalo a tu gusto.') + `<section class="caja form"><h2>Tu cocina</h2>
     <label>¿Para cuántas personas cocinas?<input type="number" min="1" max="12" value="${E.raciones}" data-c="raciones" inputmode="numeric"></label>
     <label>¿En qué momento estás?<select data-c="etapa">${[['barriguita', 'Con barriguita'], ['bebe', 'Con el bebé en casa'], ['ninguna', 'Sin consejos de embarazo ni bebé']].map(([k, t]) => `<option value="${k}" ${E.etapa === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>
     <label>Hora del aviso de la víspera, para tu calendario<input type="time" value="${h(E.aviso)}" data-c="aviso"></label></section>
     <section class="caja"><h2>Tu copia de seguridad</h2><p>Tu semana, la lista y el congelador se guardan solo en este dispositivo. Si cambias de móvil o quieres tenerlo en otro, descarga la copia y ábrela allí.</p><div class="acc"><button class="bt" data-a="copia">Descargar mi copia</button><label class="bt">Abrir una copia<input type="file" accept=".json,application/json" data-a="restaurar" hidden></label></div></section>
     <section class="caja"><h2>Más cosas</h2><div class="acc"><button class="bt" data-a="carta">${I.sobre} Volver a leer la carta</button><a class="bt blanco" href="#/cocinera">${I.gorro} Entrada de la cocinera</a></div></section>`;
  }
};
const tarea = x => `<label class="tarea ${E.hecho[x.id] ? 'ok' : ''}"><input type="checkbox" data-a="hecho" data-id="${h(x.id)}" ${E.hecho[x.id] ? 'checked' : ''}><span>${h(x.t)} <small>${h(x.n)}, ${Mom[x.m].toLowerCase()} del ${dia(x.d).toLowerCase()}</small></span></label>`;
const truco = () => TRUCOS[Math.floor(Date.now() / 864e5) % TRUCOS.length];
const ANIMO = {
  agotada: ['Estoy agotada', 'sofa', r => !r.dulce && r.tiempo <= 25, ['Pues hoy, mínimo esfuerzo. Mira esto:', 'parpadeo']],
  calentito: ['Algo calentito', 'cuchara', r => !r.dulce && (r.tags || []).includes('cuchara'), ['Un plato de cuchara lo arregla casi todo.', 'feliz']],
  futuro: ['Para congelar', 'copo', r => !r.dulce && (r.tags || []).includes('congela'), ['Cocina hoy, descansa otro día. Haz el doble de esto:', 'guino']],
  sorpresa: ['Sorpréndeme', 'varita', r => !r.dulce, ['¡Tachán! ¿Y si haces esto?', 'sorpresa']],
  dulce: ['Algo dulce', 'dulce', r => r.dulce, ['Un antojo es un antojo. Mira:', 'amor']]
};
const pasaF = r => !filtro || (filtro === 'fav' ? E.fav.includes(r.id) : filtro === 'rapida' ? r.tiempo <= 25 : (r.tags || []).includes(filtro));
function resultados() {
  const q = sinT(busca.trim()), rs = RECETAS.filter(r => (!r.dulce || q || filtro === 'fav' || filtro === 'congela') && pasaF(r) && (!q || sinT([r.titulo, r.desc, ...r.ingredientes].join(' ')).includes(q)));
  return rs.length ? `<div class="tars">${rs.map(tarjeta).join('')}</div>` : `<div class="vacio">${av(filtro === 'fav' && !q ? 'pensando' : 'sorpresa', 'med')}<p>${filtro === 'fav' && !q ? 'Aún no tienes favoritas. Toca el corazón de las que más te gusten.' : 'Con eso no tengo nada… todavía. Prueba otra palabra o pídemela.'}</p></div>`;
}

/* ---------- ventanas ---------- */
const dlg = () => $('#hoja');
function hoja(html, cls = '') { const d = dlg(); d.className = cls; d.innerHTML = `<button class="cerrar" data-a="cerrar" aria-label="Cerrar">${I.x}</button>${html}`; if (!d.open) d.showModal(); d.tabIndex = -1; d.focus(); d.scrollTop = 0; }
const cerrar = () => dlg().open && dlg().close();
function elegir(d, m) {
  const s = hueco(d, m), C = congel().filter(c => c.libre > 0), p = s?.p || E.raciones, r = s?.r && rec(s.r);
  const orden = platos().sort((a, b) => ((b.momento || []).includes(m) - (a.momento || []).includes(m)) || (E.fav.includes(b.id) - E.fav.includes(a.id)));
  hoja(`<h2>${Mom[m]} de ${relativo(d) === 'hoy' || relativo(d) === 'mañana' ? relativo(d) : dia(d).toLowerCase()}</h2>
   ${s ? `<div class="actual">${r ? foto(r) : ''}<div><b>${h(nombreH(s))}</b>${r ? `<div class="cont"><span>Raciones</span><button data-a="slot-rac" data-d="${d}" data-m="${m}" data-n="-1" aria-label="Una ración menos">${I.menos}</button><b>${p}</b><button data-a="slot-rac" data-d="${d}" data-m="${m}" data-n="1" aria-label="Una ración más">${I.mas}</button></div>` : ''}<div class="acc">${r ? `<a class="bt" href="#/receta/${encodeURIComponent(r.id)}?p=${p}">Ver receta</a>` : ''}<button class="bt blanco" data-a="quitar" data-d="${d}" data-m="${m}">Quitar</button></div></div></div><h3>Cambiar por</h3>` : ''}
   <form class="anade" data-f="libre" data-d="${d}" data-m="${m}"><input name="t" placeholder="Escribe: sobras, cena fuera…" aria-label="Otro plan" maxlength="80" required><button class="bt">Poner</button></form>
   ${C.length ? `<h3>${I.copo} Del congelador</h3><div class="ops">${C.map(c => `<button data-a="pon-cong" data-d="${d}" data-m="${m}" data-id="${c.id}"><span class="foto">${I.copo}</span><span>${h(c.t)}<small>${c.libre} ${c.libre > 1 ? 'raciones' : 'ración'}</small></span></button>`).join('')}</div>` : ''}
   <h3>${I.libro} Del recetario</h3><div class="ops">${orden.map(r => `<button data-a="pon" data-d="${d}" data-m="${m}" data-id="${h(r.id)}">${foto(r)}<span>${h(r.titulo)}<small>${r.tiempo} min${E.fav.includes(r.id) ? ' · favorita' : ''}</small></span></button>`).join('')}</div>`);
}
function alPlan(attrs, t) {
  const H = hoy(), ds = [...Array(10)].map((_, i) => suma(H, i));
  hoja(`<h2>¿Cuándo lo comes?</h2><p>${h(t)}</p><div class="cuando">${ds.map(d => `<div><b>${dia(d).slice(0, 3)} ${fecha(d).getDate()}</b>${MOM.map(m => `<button data-a="pon-en" data-d="${d}" data-m="${m}" ${attrs} class="${hueco(d, m) ? 'lleno' : ''}">${m === 'comida' ? I.sol : I.luna}<span>${hueco(d, m) ? h(nombreH(hueco(d, m))) : Mom[m]}</span></button>`).join('')}</div>`).join('')}</div><p class="suave">Si tocas uno ocupado, se cambia por este.</p>`);
}
let ideaAnt = '';
function idea(k) {
  const a = ANIMO[k], C = k === 'agotada' ? congel().filter(c => c.libre > 0) : [], rs = RECETAS.filter(a[2]), op = rs.filter(r => r.id !== ideaAnt), r = azar(op.length ? op : rs);
  if (!r) return di('De eso aún no tengo receta. ¡Me la apunto!', 'pensando'); ideaAnt = r.id;
  hoja(`${dice(a[3][1], `<p>${a[3][0]}</p>`)}${C.length ? `<p class="caja azul">${I.copo} Espera, ¡si tienes ${h(C[0].t.toLowerCase())} en el congelador! Ni cocinar.</p>` : ''}<div class="idea">${foto(r, 'gr')}<h2>${h(r.titulo)}</h2><p>${h(r.desc)}</p>${meta(r)}</div><div class="acc cen"><a class="bt fuerte" href="#/receta/${encodeURIComponent(r.id)}">Ver receta</a>${r.dulce ? '' : `<button class="bt" data-a="al-plan" data-id="${h(r.id)}">${I.cal} A mi semana</button>`}<button class="bt blanco" data-a="idea" data-k="${k}">Otra</button></div>`);
}
const CARTA = `Vienen meses preciosos y también días de no saber ni qué cenar. Para esos días te he hecho esto.\n\nAquí tienes mis recetas de siempre, las fáciles y las que salen bien. Tú eliges los platos de la semana y la lista de la compra se hace sola. Si hay que sacar algo del congelador la noche antes, te aviso.\n\nNo tienes que hacerlo perfecto. Yo estoy aquí al lado, con la cuchara en la mano.`;
function carta() {
  hoja(`<div class="carta">${av('abrazo', 'med', 'Tu prima con un corazón enorme')}<h2>${WEB.prima ? h(WEB.prima) + ', esto' : 'Esto'} es para ti</h2>${(WEB.carta || CARTA).split(/\n+/).map(p => `<p>${h(p)}</p>`).join('')}<p class="firma">Te quiere,<br>${h(WEB.cocinera || 'tu prima')}</p><button class="bt fuerte" data-a="carta-ok">¡Vamos a la cocina! ${I.flecha}</button></div>`, 'papel');
}

/* ---------- cocinar conmigo ---------- */
let coc = null, relojes = [], candado = null, audio = null;
const ANIMA = ['¡Vamos allá!', 'Vas genial.', 'Huele bien desde aquí.', 'Sin prisa, que no es un concurso.', 'Siéntate si puedes mientras esto va solo.', 'Ya casi lo tienes.'];
function minutos(t) { const m = t.match(/(\d+)(?:\s*(?:-|–|a|o)\s*\d+)?\s*(minutos?|min\b|horas?)/i); return m ? +m[1] * (/^h/i.test(m[2]) ? 60 : 1) : 0; }
async function cocinar(id) { const r = rec(id); if (!r) return; coc = { r, i: -1 }; try { candado = await navigator.wakeLock?.request('screen'); } catch { } pintaCoc(); }
function pintaCoc() {
  const { r, i } = coc, n = r.pasos.length, k = (rac[r.id] || r.raciones) / r.raciones; let x;
  if (i < 0) x = `${av('chef', 'med')}<h2>Antes de empezar, saca esto</h2><ul class="ings dos-c">${r.ingredientes.map(t => { const v = verIng(t, k); return `<li><label><input type="checkbox"><span>${v.q ? `<b>${h(v.q)}</b> ` : ''}${h(v.n)}</span></label></li>`; }).join('')}</ul>`;
  else if (i >= n) x = `${av('amor', 'med')}<h2>¡Lo has hecho tú!</h2><p>Hazle una foto y mándamela, que quiero presumir de prima.</p><div class="acc cen"><button class="bt" data-a="fav-fin" data-id="${h(r.id)}">${I.corazon} ${E.fav.includes(r.id) ? 'Ya es favorita' : 'Guardar en favoritas'}</button>${(r.tags || []).includes('congela') ? `<button class="bt" data-a="congelar" data-id="${h(r.id)}">${I.copo} Congelar lo que sobra</button>` : ''}</div>`;
  else { const m = minutos(r.pasos[i]); x = `<p class="np">Paso ${i + 1} de ${n}</p><p class="paso">${h(r.pasos[i])}</p>${m ? `<button class="bt reloj" data-a="reloj" data-m="${m}">${I.reloj} Avísame en ${m} min</button>` : ''}${dice(i === n - 1 ? 'feliz' : i % 2 ? 'guino' : 'normal', `<p>${i === n - 1 && n > 2 ? ANIMA[5] : m >= 10 ? ANIMA[4] : ANIMA[i % 4]}</p>`)}`; }
  $('#cocina').innerHTML = `<div class="cc"><header><b>${h(r.titulo)}</b><button class="bx" data-a="coc-x" aria-label="Salir de la cocina">${I.x}</button></header><i class="barra"><i style="width:${Math.max(0, Math.min(n, i + 1)) / n * 100}%"></i></i><main>${x}</main><div id="relojes"></div><footer>${i >= 0 ? `<button class="bt blanco" data-a="coc-n" data-n="-1">${I.izq} Atrás</button>` : ''}<button class="bt fuerte" data-a="${i >= n ? 'coc-x' : 'coc-n'}" data-n="1">${i < 0 ? 'Lo tengo todo' : i >= n ? 'A comer' : i === n - 1 ? 'Terminado' : 'Siguiente'} ${I.der}</button></footer></div>`;
  if (!$('#cocina').open) $('#cocina').showModal(); pintaRel();
}
const pintaRel = () => { const e = $('#relojes'); if (e) e.innerHTML = relojes.map((t, i) => { const s = Math.max(0, Math.round((t.f - Date.now()) / 1000)); return `<button data-a="reloj-x" data-i="${i}" class="${s ? '' : 'ya'}" aria-label="Quitar reloj">${I.reloj}<span>Paso ${t.p}</span><b>${s ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` : '¡Ya!'}</b>${I.x}</button>`; }).join(''); };
function pita() { try { [0, .3, .6].forEach(t => { const o = audio.createOscillator(), g = audio.createGain(); o.frequency.value = 880; g.gain.setValueAtTime(.25, audio.currentTime + t); g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + t + .25); o.connect(g).connect(audio.destination); o.start(audio.currentTime + t); o.stop(audio.currentTime + t + .26); }); } catch { } navigator.vibrate?.([200, 100, 200]); }
setInterval(() => { if (!relojes.length) return; for (const t of relojes) if (Date.now() >= t.f && (!t.av || Date.now() - t.av > 8000) && (t.nv = (t.nv || 0) + 1) < 5) { t.av = Date.now(); pita(); } pintaRel(); }, 500);
function salirCoc() { const c = $('#cocina'); if (c.open) c.close(); }
document.addEventListener('visibilitychange', async () => { if (!document.hidden && $('#cocina').open) try { candado = await navigator.wakeLock?.request('screen'); } catch { } });

/* ---------- compartir y archivos ---------- */
async function compartir(t) { if (navigator.share && matchMedia('(pointer: coarse)').matches) { try { await navigator.share({ text: t }); return; } catch (e) { if (e.name === 'AbortError') return; } } try { await navigator.clipboard.writeText(t); di('Copiado. Pégalo donde quieras, por ejemplo en WhatsApp.', 'guino'); } catch { hoja(`<h2>Copia este texto</h2><textarea rows="12" readonly>${h(t)}</textarea>`); } }
function bajar(n, datos, tipo) { const a = document.createElement('a'), b = datos instanceof Blob ? datos : new Blob([datos], { type: tipo }); a.href = URL.createObjectURL(b); a.download = n; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
function ics() {
  const D = d => d.replace(/-/g, ''), esc = s => s.replace(/\\/g, '\\\\').replace(/([,;])/g, '\\$1').replace(/\n/g, '\\n'), ev = [], z = D(hoy()) + 'T000000Z', av = (E.aviso || '20:00').replace(':', '') + '00';
  const add = (id, d, a, b, t, desc, al) => ev.push('BEGIN:VEVENT', `UID:${sinT(id).replace(/[^a-z0-9]+/g, '-')}@mi-cocina`, `DTSTAMP:${z}`, `DTSTART:${D(d)}T${a}`, `DTEND:${D(d)}T${b}`, `SUMMARY:${esc(t)}`, ...(desc ? [`DESCRIPTION:${esc(desc)}`] : []), ...(al ? ['BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${esc(t)}`, 'TRIGGER:PT0M', 'END:VALARM'] : []), 'END:VEVENT');
  const ds = semana(semV).filter(d => d >= hoy());
  for (const { d, m, s } of slots(ds)) add(d + m, d, m === 'comida' ? '140000' : '210000', m === 'comida' ? '150000' : '220000', `${Mom[m]}: ${nombreH(s)}`, '', false);
  for (const d of ds) for (const v of vispera(d)) { const p = suma(d, -1); if (p >= hoy()) add('v' + v.id, p, av, av.slice(0, 2) + (+av.slice(2, 4) < 45 ? String(+av.slice(2, 4) + 15).padStart(2, '0') : '59') + '00', 'Para mañana: ' + v.t, v.n, true); }
  if (!ev.length) return di('Primero pon algún plato en esta semana.', 'pensando');
  const pliega = l => { let o = '', n = 0; for (const c of l) { const b = new TextEncoder().encode(c).length; if (n + b > 73) { o += '\r\n '; n = 1; } o += c; n += b; } return o; };
  bajar('mi-semana.ics', ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Mi cocina//ES', ...ev, 'END:VCALENDAR'].map(pliega).join('\r\n') + '\r\n', 'text/calendar');
  di('Abre el archivo y tu calendario te avisará la víspera.', 'guino');
}

/* ---------- acciones ---------- */
const ponSlot = (d, m, v, msg) => { const ant = hueco(d, m); poner(d, m, v); cerrar(); pinta(true); di(msg, v?.cid ? 'guino' : 'feliz', ['Deshacer', () => { poner(d, m, ant); pinta(true); }]); };
const deCong = (id, d, m) => { const c = congel().find(c => c.id === id), p = Math.min(E.raciones, c.libre); const prev = d > hoy(); ponSlot(d, m, { r: c.r, t: c.t, p, cid: id }, prev ? '¡Hecho! Te recuerdo sacarlo la noche antes.' : 'Es para hoy: descongélalo en el micro y caliéntalo muy bien.'); };
const A = {
  cerrar, fav(e) { const id = e.dataset.id, si = !E.fav.includes(id); E.fav = si ? [id, ...E.fav] : E.fav.filter(x => x !== id); guardar(); if (si) di(azar(['¡Esa también es de mis favoritas!', '¡Qué buen gusto tienes!', 'Guardada con un corazón.']), 'amor'); if (location.hash.startsWith('#/recetas') && filtro === 'fav') pinta(true); else $$(`.fav`).filter(b => b.dataset.id === id).forEach(b => { b.setAttribute('aria-pressed', si); b.innerHTML = si ? I.corazon : I.corazonV; }); },
  'fav-fin'(e) { if (!E.fav.includes(e.dataset.id)) { E.fav.unshift(e.dataset.id); guardar(); } pintaCoc(); },
  filtro(e) { const x = $('.filtros').scrollLeft; filtro = e.dataset.k; pinta(true); $('.filtros').scrollLeft = x; },
  rac(e) { const id = e.dataset.id; rac[id] = Math.max(1, Math.min(20, rac[id] + +e.dataset.n)); history.replaceState(null, '', '#/receta/' + encodeURIComponent(id)); pinta(true); $(`[data-a=rac][data-n="${e.dataset.n}"]`)?.focus(); },
  sem(e) { semV = suma(semV, +e.dataset.n); pinta(true); },
  elegir(e) { elegir(e.dataset.d, e.dataset.m); },
  pon(e) { const { d, m, id } = e.dataset; ponSlot(d, m, { r: id, t: rec(id).titulo, p: hueco(d, m)?.p || E.raciones }, (rec(id).antes || []).length ? '¡Apuntado! Te aviso la víspera de lo que hay que preparar.' : azar(['¡Apuntado! Y a la lista de la compra también.', '¡Marchando!', 'Buena elección.'])); },
  'pon-cong'(e) { deCong(e.dataset.id, e.dataset.d, e.dataset.m); },
  'pon-en'(e) { const { d, m, r, c } = e.dataset; if (c) return deCong(c, d, m); ponSlot(d, m, { r, t: rec(r).titulo, p: +e.dataset.p || E.raciones }, `Apuntado para ${relativo(d)}.`); },
  quitar(e) { ponSlot(e.dataset.d, e.dataset.m, null, 'Quitado. Hueco libre.'); },
  'slot-rac'(e) { const { d, m, n } = e.dataset, s = hueco(d, m); let p = Math.max(1, Math.min(20, s.p + +n)); if (s.cid) { const c = congel().find(c => c.id === s.cid); if (c) p = Math.min(p, s.p + Math.max(0, c.libre)); } s.p = p; guardar(); pinta(true); elegir(d, m); },
  'al-plan'(e) { const id = e.dataset.id; alPlan(`data-r="${h(id)}" data-p="${rac[id] && rac[id] !== rec(id).raciones ? rac[id] : ''}"`, rec(id).titulo); },
  'a-compra'(e) {
    const r = rec(e.dataset.id), k = (rac[r.id] || r.raciones) / r.raciones, casa = []; let n = 0;
    for (const l of r.ingredientes) { const v = verIng(l, k), i = ing(l); if (pasillo(i.n, r) === 'basico') { casa.push(i.n); continue; } const t = may(i.n) + (v.q ? ': ' + v.q : ''); if (E.extras.some(x => x.t === t && !x.ok)) continue; E.extras.push({ id: uid(), t, ok: false }); n++; }
    guardar(); di((n ? 'Apuntado en tu lista.' : 'Ya lo tenías en la lista.') + (casa.length ? ` Mira si tienes en casa: ${casa.join(', ')}.` : ''), 'guino');
  },
  idea(e) { idea(e.dataset.k); },
  rellenar() {
    if (!platos().length) return di('Primero hacen falta recetas de comida o cena.', 'pensando'); const ant = JSON.stringify(E.plan), us = new Set(slots([-7, 0].flatMap(n => semana(suma(semV, n)))).map(x => x.s.r)); let n = 0;
    for (const d of semana(semV)) { if (d < hoy()) continue; for (const m of MOM) { if (hueco(d, m)) continue; const otro = hueco(d, m === 'comida' ? 'cena' : 'comida')?.r; let ap = platos().filter(r => (r.momento || MOM).includes(m) && r.id !== otro), lib = ap.filter(r => !us.has(r.id)); if (!ap.length) ap = platos(); if (!lib.length) { const cuenta = r => slots(semana(semV)).filter(x => x.s.r === r.id).length, min = Math.min(...ap.map(cuenta)); lib = ap.filter(r => cuenta(r) === min); } const r = azar(lib); us.add(r.id); poner(d, m, { r: r.id, t: r.titulo, p: E.raciones }); n++; } }
    pinta(true); n ? di('¡Hecho! Cambia lo que no te apetezca, que no me ofendo.', 'feliz', ['Deshacer', () => { E.plan = JSON.parse(ant); guardar(); pinta(true); }]) : di('No quedan huecos libres. ¡Todo planeado!', 'amor');
  },
  'copiar-sem'() { const ant = JSON.stringify(E.plan); let n = 0; for (const d of semana(semV)) for (const m of MOM) { const s = hueco(suma(d, -7), m); if (s && !hueco(d, m) && d >= hoy()) { poner(d, m, s.cid ? { r: s.r, t: s.t, p: s.p } : { ...s }); n++; } } pinta(true); n ? di('Copiada. Repetir también es organizarse.', 'guino', ['Deshacer', () => { E.plan = JSON.parse(ant); guardar(); pinta(true); }]) : di('No había nada que copiar en los huecos libres.', 'pensando'); },
  'compartir-sem'() { const t = semana(semV).filter(d => E.plan[d]).map(d => `*${dia(d)}*\n` + MOM.filter(m => hueco(d, m)).map(m => `${Mom[m]}: ${nombreH(hueco(d, m))}`).join('\n')).join('\n\n'); t ? compartir('Nuestra semana\n\n' + t) : di('Esta semana aún está vacía.', 'pensando'); },
  ics, 'comp-sem'(e) { compV = e.dataset.l; pinta(true); },
  comprado(e) { const { l, k } = e.dataset, x = compra(l).find(x => x.k === k); (E.comprado[l] ||= {}); if (e.checked) E.comprado[l][k] = { _: 1, ...x.u }; else delete E.comprado[l][k]; guardar(); pinta(true); finCompra(e.checked, l); },
  'extra-ok'(e) { E.extras.find(x => x.id === e.dataset.id).ok = e.checked; guardar(); pinta(true); finCompra(e.checked, compV); },
  'extra-x'(e) { E.extras = E.extras.filter(x => x.id !== e.dataset.id); guardar(); pinta(true); },
  'compartir-com'() { const L = compra(compV).filter(x => !x.ok), t = [...PAS.filter(p => p[0] !== 'basico').map(([c, n]) => { const g = L.filter(x => x.cat === c); return g.length ? `*${n}*\n` + g.map(x => `- ${may(x.n)}${x.q ? ': ' + x.q : ''}`).join('\n') : ''; }), E.extras.some(x => !x.ok) ? '*Además*\n' + E.extras.filter(x => !x.ok).map(x => '- ' + x.t).join('\n') : ''].filter(Boolean).join('\n\n'); t ? compartir('Lista de la compra\n\n' + t) : di('No falta nada por comprar.', 'amor'); },
  hecho(e) { if (e.checked) { E.hecho[e.dataset.id] = 1; di(azar(['¡Una cosa menos!', 'Tu yo de mañana te da las gracias.', '¡Olé!']), 'feliz'); } else delete E.hecho[e.dataset.id]; guardar(); pinta(true); },
  congelar(e) { const r = rec(e.dataset.id); salirCoc(); hoja(`${dice('feliz', '<p>¡Así me gusta! ¿Cuántas raciones guardas?</p>')}<form class="anade tres" data-f="cong"><input name="t" value="${h(r.titulo)}" aria-label="Qué guardas" required><input name="n" type="number" min="1" max="30" value="2" inputmode="numeric" aria-label="Raciones"><button class="bt fuerte">Guardar</button></form>`); },
  'cong-plan'(e) { const c = E.cong.find(c => c.id === e.dataset.id); alPlan(`data-c="${c.id}"`, c.t); },
  'cong-menos'(e) { const c = E.cong.find(c => c.id === e.dataset.id); c.n--; guardar(); pinta(true); },
  'cong-x'(e) { const id = e.dataset.id, ant = JSON.stringify([E.cong, E.plan]); E.cong = E.cong.filter(c => c.id !== id); for (const [d, x] of Object.entries(E.plan)) for (const m of MOM) if (x[m]?.cid === id && d >= hoy()) poner(d, m, null); guardar(); pinta(true); di('Quitado del congelador.', 'normal', ['Deshacer', () => { [E.cong, E.plan] = JSON.parse(ant); guardar(); pinta(true); }]); },
  cocinar(e) { try { audio ||= new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch { } cocinar(e.dataset.id); },
  'coc-n'(e) { coc.i += +e.dataset.n; pintaCoc(); }, 'coc-x': salirCoc,
  reloj(e) { relojes.push({ f: Date.now() + e.dataset.m * 6e4, p: coc.i + 1 }); pintaRel(); e.disabled = true; },
  'reloj-x'(e) { relojes.splice(+e.dataset.i, 1); pintaRel(); },
  carta, 'carta-ok'() { cerrar(); },
  copia() { bajar('copia-mi-cocina.json', JSON.stringify(E), 'application/json'); },
  async restaurar(e) { try { const x = JSON.parse(await e.files[0].text()); if (typeof x.plan !== 'object' || !Array.isArray(x.fav)) throw 0; E = { ...BASE, ...x }; guardar(); pinta(); di('¡Todo en su sitio!', 'feliz'); } catch { di('Ese archivo no parece una copia de esta web.', 'sorpresa'); } },
  mas() { hoja(`<h2>Más cosas</h2><nav class="mas">${NAV.slice(4).map(n => `<a href="#/${n[0]}">${I[n[1]]}${n[2]}</a>`).join('')}</nav>`); },
  favoritos() { filtro = 'fav'; location.hash === '#/recetas' ? pinta() : location.hash = '#/recetas'; }
};
function finCompra(si, l) { if (si && !compra(l).some(x => !x.ok && x.cat !== 'basico') && E.extras.every(x => x.ok)) di('¡Lista completa! Ahora, a casa y pies en alto.', 'amor'); }
const F = {
  extra(f) { const t = f.t.value.trim(); if (!t) return; E.extras.push({ id: uid(), t, ok: false }); guardar(); pinta(true); $('[data-f=extra] input')?.focus(); },
  libre(f) { const t = f.t.value.trim(); if (t) ponSlot(f.dataset.d, f.dataset.m, { t, p: E.raciones }, 'Apuntado. Cocinar poco también es un plan.'); },
  cong(f) { const t = f.t.value.trim(), r = RECETAS.find(r => r.titulo === t); if (!t) return; E.cong.unshift({ id: uid(), t, r: r?.id || null, n: Math.max(1, +f.n.value || 1), f: hoy() }); guardar(); cerrar(); pinta(true); di('Al congelador. Acuérdate de ponerle la fecha.', 'guino'); }
};
document.addEventListener('click', ev => { const e = ev.target.closest('[data-a]'); if (!e || e.matches('input')) return; const f = A[e.dataset.a]; if (f) { ev.preventDefault(); f(e, ev); } });
document.addEventListener('change', ev => { const e = ev.target; if (e.matches('input[data-a]') && A[e.dataset.a]) A[e.dataset.a](e); if (e.dataset.c) { E[e.dataset.c] = e.type === 'number' ? Math.max(1, Math.min(12, +e.value || 2)) : e.value; guardar(); di('Guardado.', 'guino'); } });
document.addEventListener('submit', ev => { const f = ev.target; if (F[f.dataset.f]) { ev.preventDefault(); F[f.dataset.f](f); } });
document.addEventListener('input', ev => { if (ev.target.id === 'busca') { busca = ev.target.value; $('#res').innerHTML = resultados(); } });

/* ---------- navegación ---------- */
const NAV = [['inicio', 'casa', 'Inicio'], ['recetas', 'libro', 'Recetario'], ['semana', 'cal', 'Planificador'], ['compra', 'carro', 'Lista de la compra'], ['dulces', 'dulce', 'Dulces'], ['congelador', 'copo', 'Congelador'], ['consejos', 'bombilla', 'Consejos'], ['ajustes', 'ajustes', 'Ajustes']];
function pinta(quieto) {
  const [ruta, qs] = (location.hash.slice(2) || 'inicio').split('?'), [v, ...a] = ruta.split('/'); const arg = a.map(x => { try { return decodeURIComponent(x); } catch { return x; } });
  const vista = v !== '' && V[v] ? v : 'inicio', y = scrollY, act = document.activeElement, foc = quieto && act?.dataset?.k ? [act.dataset.a, act.dataset.k] : null;
  $('#vista').innerHTML = V[vista](...arg, qs && new URLSearchParams(qs).get('p')); document.body.dataset.v = vista;
  const en = { receta: rec(arg[0])?.dulce ? 'dulces' : 'recetas', cocinera: 'ajustes' }[vista] || vista;
  $$('[data-nav]').forEach(n => n.dataset.nav === en && !(en === 'recetas' && filtro === 'fav' && $('#n-fav') && n.closest('aside')) ? n.setAttribute('aria-current', 'page') : n.removeAttribute('aria-current'));
  $('#n-fav')?.toggleAttribute('data-on', vista === 'recetas' && filtro === 'fav');
  const r = vista === 'receta' && rec(arg[0]); document.title = (r ? r.titulo + ' · ' : '') + WEB.titulo;
  if (quieto) { scrollTo(0, y); if (foc) $$(`[data-a="${foc[0]}"]`).find(x => x.dataset.k === foc[1])?.focus({ preventScroll: true }); } else { scrollTo(0, 0); }
  V[vista].luego?.();
}
addEventListener('hashchange', () => { ed = null; cerrar(); salirCoc(); if (!location.hash.startsWith('#/recet')) { filtro = ''; busca = ''; } pinta(); });

function arranca() {
  montar();
  const li = n => `<a href="#/${n[0]}" data-nav="${n[0]}">${I[n[1]]}<span>${n[2]}</span></a>`;
  $('#lado').innerHTML = `<a class="logo" href="#/inicio">${I.gorro}<b>${h(WEB.titulo)}</b>${I.corazon}</a><nav aria-label="Principal">${NAV.slice(0, 4).map(li).join('')}<button id="n-fav" data-a="favoritos">${I.estrella}<span>Favoritos</span></button>${NAV.slice(4).map(li).join('')}</nav><div class="pie-l"><p>Cocinar también es cuidarse</p><div>${rama('a')}${olla}${rama('b')}</div><span class="puedes">${I.corazon} Tú <u>puedes</u></span></div>`;
  $('#abajo').innerHTML = [NAV[0], NAV[1], NAV[2], NAV[3]].map((n, i) => li([n[0], n[1], ['Inicio', 'Recetas', 'Semana', 'Compra'][i]])).join('') + `<button data-a="mas">${I.menu}<span>Más</span></button>`;
  dlg().addEventListener('click', e => { if (e.target === dlg()) cerrar(); });
  dlg().addEventListener('close', () => { if (dlg().className === 'papel' && !E.carta) { E.carta = true; guardar(); } });
  $('#cocina').addEventListener('close', () => { relojes = []; candado?.release?.().catch(() => { }); candado = null; });
  pinta(); if (!E.carta && !location.hash.startsWith('#/cocinera')) carta();
  ['parpadeo', 'feliz', 'guino', 'amor'].forEach(e => { new Image().src = `img/avatar/${e}.webp`; });
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
}
{ const s = document.createElement('script'); s.src = 'datos/recetas.js' + (location.protocol === 'file:' ? '' : '?v=' + Date.now()); s.onload = s.onerror = arranca; document.head.append(s); }
