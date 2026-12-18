/* Rincón de la cocinera: crear recetas y publicarlas en GitHub */
'use strict';
const GHK = 'mi-cocina.github';
let GH = leer(GHK, null) || (() => { try { return JSON.parse(sessionStorage.getItem(GHK)); } catch { return null; } })() || {};
let ed = null;
const detecta = () => { const m = location.hostname.match(/^([\w-]+)\.github\.io$/i); return m ? { due: m[1], repo: location.pathname.split('/').filter(x => x && !/\.html$/.test(x))[0] || location.hostname } : { due: '', repo: '' }; };
const cambios = () => Object.values(B.recetas).filter(b => !b.pub).length + (B.web && !B.web.pub ? 1 : 0);
const guardaB = () => { const ok = escribir(LSB, B); if (!ok) di('No cabe más en este navegador. Publica lo que tienes y sigue después.', 'sorpresa'); montar(); return ok; };
const slug = t => sinT(t).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50) || 'receta';

V.cocinera = (sub, id) => {
  if (sub === 'receta') return formReceta(id);
  if (sub === 'esenciales') return editaEsenciales();
  const n = cambios(), esp = Object.values(B.recetas).some(b => b.pub) || B.web?.pub, D = detecta();
  return pag('Rincón de la cocinera', 'chef', 'Aquí cargas tus platos. Lo que publiques le aparece a tu prima.') +
  `<section class="caja ${n ? 'rosa' : ''} fila"><p><b>${n ? `Tienes ${n} ${n === 1 ? 'cambio' : 'cambios'} sin publicar` : 'Todo publicado'}</b><br><span class="suave">${n ? 'De momento solo los ves tú, en este navegador.' : esp ? 'GitHub tarda uno o dos minutos en enseñarlo a todo el mundo.' : 'No hay nada pendiente.'}</span></p><div class="acc"><button class="bt fuerte" data-a="publicar" ${n ? '' : 'disabled'}>${I.subir} Publicar</button></div></section>
  <section class="caja">${cab('libro', 'Tus recetas', `<a class="bt fuerte" href="#/cocinera/receta">${I.mas} Nueva receta</a>`)}<ul class="adm">${RECETAS.map(r => { const b = B.recetas[r.id]; return `<li>${foto(r)}<span><b>${h(r.titulo)}</b><small>${r.dulce ? 'Dulce · ' : ''}${b ? (b.pub ? 'Publicándose' : 'Sin publicar') : r.ejemplo ? 'Ejemplo, cámbiala o bórrala' : 'Publicada'}${r.foto || r.fotoData ? '' : ' · sin foto'}</small></span><a class="bx" href="#/cocinera/receta/${encodeURIComponent(r.id)}" aria-label="Editar ${h(r.titulo)}">${I.lapiz}</a><button class="bx" data-a="borrar-r" data-id="${h(r.id)}" aria-label="Borrar ${h(r.titulo)}">${I.papelera}</button></li>`; }).join('')}</ul></section>
  <section class="caja form">${cab('sobre', 'La carta y los nombres')}<p>La carta le sale la primera vez que entra. La web es pública: si pones nombres, puede leerlos cualquiera que tenga el enlace.</p><form data-f="web"><label>Nombre de la web<input name="titulo" value="${h(WEB.titulo)}" maxlength="40" required></label><label>Cómo llamas a tu prima (opcional)<input name="prima" value="${h(WEB.prima)}" maxlength="30"></label><label>Cómo firmas tú (opcional)<input name="cocinera" value="${h(WEB.cocinera)}" maxlength="30" placeholder="tu prima"></label><label>Tu carta<textarea name="carta" rows="9">${h(WEB.carta || CARTA)}</textarea></label><div class="acc"><button class="bt fuerte">Guardar</button><button type="button" class="bt blanco" data-a="carta">Ver cómo queda</button></div></form></section>
  <section class="caja fila"><div><h2>Esenciales de nevera y despensa</h2><p class="suave">Lo que tener siempre en casa. Añade y quita lo que quieras.</p></div><a class="bt fuerte" href="#/cocinera/esenciales">${I.nevera} Cambiar la lista</a></section>
  <section class="caja form">${cab('ajustes', 'Conexión con GitHub')}<p>${GH.token ? `Conectada a <b>${h(GH.due)}/${h(GH.repo)}</b>.` : 'Se hace una sola vez. Los pasos están en el archivo LEEME.'}</p><form data-f="gh"><label>Tu usuario de GitHub<input name="due" value="${h(GH.due || D.due)}" required autocapitalize="none" autocomplete="off"></label><label>Nombre del repositorio<input name="repo" value="${h(GH.repo || D.repo)}" required autocapitalize="none" autocomplete="off"></label><label>Llave (token)<input name="token" type="password" placeholder="${GH.token ? 'Guardada. Escribe otra para cambiarla' : 'github_pat_…'}" ${GH.token ? '' : 'required'} autocomplete="off"></label><label class="lin"><input type="checkbox" name="rec" ${GH.token && !localStorage.getItem(GHK) ? '' : 'checked'}> Recordarla en este dispositivo. Hazlo solo si es tuyo.</label><div class="acc"><button class="bt fuerte">Conectar</button>${GH.token ? '<button type="button" class="bt blanco" data-a="gh-fuera">Olvidar la llave</button>' : ''}</div></form>
  <details><summary>No quiero usar llave, prefiero subirlo a mano</summary><p>Descarga tus cambios, descomprime el archivo y arrastra las carpetas a tu repositorio, en «Add file», «Upload files».</p><button class="bt" data-a="zip" ${n || esp ? '' : 'disabled'}>Descargar mis cambios</button></details></section>`;
};

/* esenciales de nevera y despensa, uno a uno */
const ESE = [['nevera', 'En la nevera', 'nevera', 'Ej.: huevos'], ['alacena', 'En la despensa', 'pasta', 'Ej.: arroz']];
const esen = () => { const b = { ...BASICOS, ...(WEB.basicos || {}) }; return { nevera: [...b.nevera], alacena: [...b.alacena] }; };
function editaEsenciales() {
  const b = esen(), n = cambios();
  return `<a class="vuelve" href="#/cocinera">${I.izq} Rincón de la cocinera</a>` + pag('Esenciales', 'chef', 'Pon aquí lo que tu prima debería tener siempre en casa.') +
  `<div class="f-dos iguales">${ESE.map(([k, t, ic, ej]) => `<section class="caja">${cab(ic, t)}<form class="anade" data-f="esencial" data-k="${k}"><input name="t" placeholder="${ej}" aria-label="Añadir: ${t.toLowerCase()}" required maxlength="120" autocomplete="off"><button class="bt fuerte">${I.mas} Añadir</button></form>${b[k].length ? `<ul class="bas">${b[k].map(x => `<li><span>${h(x)}</span><button class="bx" data-a="ese-x" data-g="${k}" data-t="${h(x)}" aria-label="Quitar ${h(x)}">${I.papelera}</button></li>`).join('')}</ul><button class="bt blanco mini vaciar" data-a="ese-vacia" data-g="${k}">Vaciar y empezar de cero</button>` : '<p class="suave">Está vacía. Añade lo primero aquí arriba.</p>'}</section>`).join('')}</div>
  <section class="caja ${n ? 'rosa' : ''} fila"><p><b>${n ? `Tienes ${n} ${n === 1 ? 'cambio' : 'cambios'} sin publicar` : 'Todo publicado'}</b><br><span class="suave">${n ? 'Cuando termines, publícalo para que lo vea tu prima.' : 'No hay nada pendiente.'}</span></p><div class="acc"><button class="bt fuerte" data-a="publicar" ${n ? '' : 'disabled'}>${I.subir} Publicar</button></div></section>`;
}
const guardaEse = b => { const ant = B.web; B.web = { ...webAhora(), basicos: b }; if (guardaB()) { pinta(true); return true; } B.web = ant; montar(); return false; };
F.esencial = f => {
  const k = f.dataset.k, b = esen(), hay = new Set(b[k].map(x => sinT(x))), no = [];
  for (const t of f.t.value.split(/[,;]/).map(x => may(x.trim())).filter(Boolean)) { if (hay.has(sinT(t))) no.push(t); else { hay.add(sinT(t)); b[k].push(t); } }
  if (b[k].length !== esen()[k].length) guardaEse(b);
  if (no.length) di(`Ya estaba: ${no.join(', ')}.`, 'pensando');
  const i = $(`[data-f=esencial][data-k=${k}] input`); if (i) { i.value = ''; i.focus({ preventScroll: true }); }
};
const quitaEse = (b, msg) => { const ant = esen(); if (guardaEse(b)) di(msg, 'normal', ['Deshacer', () => guardaEse(ant)]); };
A['ese-x'] = e => { const { g, t } = e.dataset, b = esen(); b[g] = b[g].filter(x => x !== t); quitaEse(b, `${t}: quitado.`); };
A['ese-vacia'] = e => { const b = esen(); b[e.dataset.g] = []; quitaEse(b, 'Lista vacía. Ahora pon la tuya.'); };

function formReceta(id) {
  const r = id && rec(id); if (!ed || ed.id !== (id || null)) ed = { id: id || null, fotoData: r?.fotoData || '', foto: r?.foto || '', pasillos: { ...(r?.pasillos || {}) } };
  const x = r || { titulo: '', desc: '', tiempo: 30, dificultad: 'Fácil', raciones: 2, momento: ['comida', 'cena'], tags: [], ingredientes: [], pasos: [], antes: [], consejo: '', barriguita: '' };
  const ck = (n, v, t, si) => `<label class="chip-c"><input type="checkbox" name="${n}" value="${v}" ${si ? 'checked' : ''}><span>${t}</span></label>`;
  return `<a class="vuelve" href="#/cocinera">${I.izq} Rincón de la cocinera</a>` + pag(r ? 'Editar receta' : 'Nueva receta', 'chef', 'Escribe como hablas. Un renglón por cosa y yo lo ordeno.') +
  `<form class="caja form alta" data-f="receta"><div class="sube"><label class="zona" id="zona">${verFoto(x)}<input type="file" accept="image/*" id="ffoto" hidden></label></div>
  <label>Nombre del plato<input name="titulo" value="${h(x.titulo)}" required maxlength="70"></label><label>Una frase que dé hambre<input name="desc" value="${h(x.desc)}" maxlength="110"></label>
  <div class="tres-c"><label>Minutos<input name="tiempo" type="number" min="1" max="600" value="${x.tiempo}" required inputmode="numeric"></label><label>Raciones<input name="raciones" type="number" min="1" max="20" value="${x.raciones}" required inputmode="numeric"></label><label>Dificultad<select name="dificultad">${['Fácil', 'Media', 'De domingo'].map(d => `<option ${d === x.dificultad ? 'selected' : ''}>${d}</option>`).join('')}</select></label></div>
  <fieldset><legend>¿Qué es?</legend>${[['plato', 'Comida o cena'], ['dulce', 'Dulce, postre o merienda']].map(([v, t]) => `<label class="chip-c"><input type="radio" name="clase" value="${v}" ${(v === 'dulce') === !!x.dulce ? 'checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
  <fieldset class="solo-plato"><legend>¿Para cuándo?</legend>${MOM.map(m => ck('momento', m, Mom[m], x.momento.includes(m))).join('')}</fieldset>
  <fieldset class="solo-plato"><legend>Etiquetas</legend>${Object.entries(ETQ).map(([k, [t]]) => ck('tags', k, t, x.tags.includes(k))).join('')}</fieldset>
  <label>Ingredientes, uno por renglón<textarea name="ingredientes" rows="8" required placeholder="200 g arroz&#10;1 cebolla&#10;2 dientes de ajo&#10;sal">${h(x.ingredientes.join('\n'))}</textarea></label><div id="previa" class="previa"></div>
  <label>Paso a paso, un paso por renglón<textarea name="pasos" rows="9" required placeholder="Pica la cebolla.&#10;Sofríe 10 minutos a fuego suave.">${h(x.pasos.join('\n'))}</textarea></label><p class="suave">Si un paso dice «10 minutos», le sale un botón para poner el reloj.</p>
  <label>¿Hay que hacer algo el día antes? (opcional)<textarea name="antes" rows="2" placeholder="Pasa el pescado del congelador a la nevera.">${h((x.antes || []).join('\n'))}</textarea></label>
  <label>Tu consejo, se lo dice tu avatar (opcional)<textarea name="consejo" rows="2">${h(x.consejo)}</textarea></label><label>Ojo con la barriguita (opcional)<textarea name="barriguita" rows="2" placeholder="Algo que deba tener en cuenta durante el embarazo">${h(x.barriguita)}</textarea></label>
  <div class="acc"><button class="bt fuerte">Guardar receta</button><a class="bt blanco" href="#/cocinera">Cancelar</a></div></form>`;
}
const verFoto = r => ed.fotoData || ed.foto ? `<img src="${h(ed.fotoData || ed.foto)}" alt=""><span class="bt">${I.foto} Cambiar foto</span>` : `<i>${I.foto}</i><span class="bt">${I.foto} Subir foto de tu plato</span><small>La hago más pequeña yo, no te preocupes por el tamaño</small>`;
const renglones = t => t.split(/\r?\n/).map(x => x.trim().replace(/^(?:[-•*]|\d+[.)])\s+/, '')).filter(Boolean);
function previa() {
  const t = $('.alta [name=ingredientes]'), p = $('#previa'); if (!t) return; const L = renglones(t.value);
  p.innerHTML = L.length ? `<p class="suave">Así lo entiendo. Cambia el pasillo si me equivoco.</p>` + L.map(l => { const v = verIng(l), i = ing(l), k = clave(i.n); return `<div><span>${v.q ? `<b>${h(v.q)}</b> ` : ''}${h(v.n)}</span><select data-pas="${h(k)}" aria-label="Pasillo de ${h(i.n)}">${PAS.map(([c, n]) => `<option value="${c}" ${pasillo(i.n, ed) === c ? 'selected' : ''}>${c === 'basico' ? 'Básico de casa' : n}</option>`).join('')}</select></div>`; }).join('') : '';
}
V.cocinera.luego = previa;
document.addEventListener('input', e => { if (e.target.matches('.alta [name=ingredientes]')) previa(); });
document.addEventListener('change', async e => {
  if (e.target.dataset.pas) ed.pasillos[e.target.dataset.pas] = e.target.value;
  if (e.target.id === 'ffoto' && e.target.files[0]) { try { ed.fotoData = await reduce(e.target.files[0]); const i = e.target; $('#zona').innerHTML = verFoto(); $('#zona').append(i); } catch { di('No puedo abrir esa foto. Si es HEIC de iPhone, pásala antes a JPG.', 'sorpresa'); } }
});
async function reduce(f) {
  const u = URL.createObjectURL(f);
  try { const im = new Image(); im.src = u; await im.decode(); const k = Math.min(1, 1200 / Math.max(im.naturalWidth, im.naturalHeight)), c = document.createElement('canvas'); c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k); const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .8); } finally { URL.revokeObjectURL(u); }
}
F.receta = f => {
  const D = new FormData(f), g = k => String(D.get(k) || '').trim(), ant = ed.id && rec(ed.id), titulo = g('titulo'); let id = ed.id;
  if (!id) { const s = slug(titulo); id = s; let n = 2; while (rec(id) || B.recetas[id]) id = s + '-' + n++; }
  const ings = renglones(g('ingredientes')), ks = ings.map(l => clave(ing(l).n)), pas = Object.fromEntries(Object.entries(ed.pasillos).filter(([k]) => ks.includes(k)));
  const r = { id, titulo, desc: g('desc'), foto: ed.foto, dibujo: ant?.dibujo, tiempo: +g('tiempo'), dificultad: g('dificultad'), raciones: +g('raciones'), momento: D.getAll('momento').length ? D.getAll('momento') : [...MOM], tags: g('clase') === 'dulce' ? [] : D.getAll('tags'), ingredientes: ings, pasos: renglones(g('pasos')), antes: renglones(g('antes')), consejo: g('consejo'), barriguita: g('barriguita') };
  if (g('clase') === 'dulce') r.dulce = true;
  if (Object.keys(pas).length) r.pasillos = pas; if (ed.fotoData) r.fotoData = ed.fotoData; if (!r.dibujo) delete r.dibujo;
  const prev = B.recetas[id]; B.recetas[id] = r; if (!guardaB()) { if (prev) B.recetas[id] = prev; else delete B.recetas[id]; montar(); return; }
  ed = null; location.hash = '#/cocinera'; di('¡Qué pinta! Cuando quieras, dale a Publicar.', 'chef');
};
const webAhora = () => { const { pub, ...w } = { ...(window.COCINA?.web || {}), ...(B.web || {}) }; return w; };
F.web = f => { B.web = { ...webAhora(), titulo: f.titulo.value.trim(), prima: f.prima.value.trim(), cocinera: f.cocinera.value.trim(), carta: f.carta.value.trim() === CARTA ? '' : f.carta.value.trim() }; if (guardaB()) { $('.logo b').textContent = WEB.titulo; pinta(true); di('Guardado. Dale a Publicar cuando termines.', 'guino'); } };
A['borrar-r'] = e => { const id = e.dataset.id, ant = B.recetas[id], t = rec(id).titulo, esta = (window.COCINA?.recetas || []).some(r => r.id === id); if (esta) B.recetas[id] = { id, borrada: true }; else delete B.recetas[id]; guardaB(); pinta(true); di(`«${t}» borrada.`, 'sorpresa', ['Deshacer', () => { if (ant) B.recetas[id] = ant; else delete B.recetas[id]; guardaB(); pinta(true); }]); };

/* ---------- publicar ---------- */
const aB64 = t => { const b = new TextEncoder().encode(t); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); };
const archivo = d => 'window.COCINA = ' + JSON.stringify(d, null, 1) + ';\n';
/* mezcla los cambios con lo que ya hay publicado; devuelve datos y fotos nuevas */
function mezcla(pub, todo) {
  const d = { version: Date.now(), web: { ...pub.web }, recetas: [...pub.recetas] }, fotos = [];
  if (B.web && (todo || !B.web.pub)) { const { pub: _, ...w } = B.web; d.web = w; }
  for (const b of Object.values(B.recetas)) {
    if (b.pub && !todo) continue; const i = d.recetas.findIndex(r => r.id === b.id);
    if (b.borrada) { if (i >= 0) d.recetas.splice(i, 1); continue; }
    const { fotoData, pub: _, ...r } = b; if (fotoData) { r.foto = `img/recetas/${r.id}-${d.version.toString(36)}.jpg`; fotos.push({ ruta: r.foto, b64: fotoData.split(',')[1] }); }
    i >= 0 ? d.recetas[i] = r : d.recetas.unshift(r);
  }
  return { d, fotos };
}
async function api(ruta, op = {}) {
  let r; try { r = await fetch('https://api.github.com/' + ruta, { ...op, cache: 'no-store', headers: { Authorization: 'Bearer ' + GH.token, Accept: op.crudo ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', ...(op.body ? { 'Content-Type': 'application/json' } : {}) }, body: op.body && JSON.stringify(op.body) }); } catch { throw Error('No hay conexión con GitHub. Mira tu internet y prueba otra vez.'); }
  if (r.ok) return op.crudo ? r.text() : r.json();
  throw Error({ 401: 'La llave no vale o ha caducado. Crea otra y vuelve a conectar.', 403: 'La llave no tiene permiso. Revisa que «Contents» esté en «Read and write».', 404: 'No encuentro ese repositorio. Revisa usuario, nombre y que la llave sea para él.', 409: 'GitHub está ocupado. Prueba otra vez.', 422: 'Alguien ha publicado a la vez. Prueba otra vez.' }[r.status] || `GitHub ha respondido con un error ${r.status}.`);
}
const base = () => `repos/${encodeURIComponent(GH.due)}/${encodeURIComponent(GH.repo)}`;
let ocupada = false;
A.publicar = async e => {
  if (!GH.token) { di('Primero conecta con GitHub, aquí abajo. Es solo una vez.', 'pensando'); const ll = () => $('[data-f=gh] [name=token]')?.scrollIntoView({ block: 'center' }); if ($('[data-f=gh]')) ll(); else { location.hash = '#/cocinera'; setTimeout(ll, 150); } return; }
  if (ocupada) return; ocupada = true; e.disabled = true; e.textContent = 'Publicando…';
  try {
    const rama = (await api(base())).default_branch, ref = `${base()}/git/refs/heads/${rama}`, sha = (await api(`${base()}/git/ref/heads/${rama}`)).object.sha, arbol = (await api(`${base()}/git/commits/${sha}`)).tree.sha;
    const txt = await api(`${base()}/contents/datos/recetas.js?ref=${sha}`, { crudo: true }), pub = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1));
    const { d, fotos } = mezcla(pub), tree = [];
    for (const f of [...fotos, { ruta: 'datos/recetas.js', b64: aB64(archivo(d)) }]) tree.push({ path: f.ruta, mode: '100644', type: 'blob', sha: (await api(`${base()}/git/blobs`, { method: 'POST', body: { content: f.b64, encoding: 'base64' } })).sha });
    const nt = await api(`${base()}/git/trees`, { method: 'POST', body: { base_tree: arbol, tree } }), nc = await api(`${base()}/git/commits`, { method: 'POST', body: { message: 'Recetas nuevas desde la web', tree: nt.sha, parents: [sha] } });
    await api(ref, { method: 'PATCH', body: { sha: nc.sha } });
    for (const b of Object.values(B.recetas)) if (!b.pub) b.pub = d.version; if (B.web && !B.web.pub) B.web.pub = d.version; guardaB();
    ocupada = false; pinta(true); di('¡Publicado! En un par de minutos lo ve tu prima.', 'amor');
  } catch (err) { ocupada = false; pinta(true); di(err.message, 'sorpresa'); }
};
F.gh = async f => {
  const ant = GH; GH = { due: f.due.value.trim(), repo: f.repo.value.trim(), token: f.token.value.trim() || GH.token };
  try { const r = await api(base()); if (r.permissions && !r.permissions.push) throw Error('La llave entra, pero no puede escribir. Revisa los permisos.'); try { localStorage.removeItem(GHK); sessionStorage.removeItem(GHK); (f.rec.checked ? localStorage : sessionStorage).setItem(GHK, JSON.stringify(GH)); } catch { } pinta(true); di('¡Conectada! Ya puedes publicar.', 'feliz'); } catch (e) { GH = ant; di(e.message, 'sorpresa'); }
};
A['gh-fuera'] = () => { GH = {}; try { localStorage.removeItem(GHK); sessionStorage.removeItem(GHK); } catch { } pinta(true); di('Llave olvidada en este dispositivo.', 'normal'); };

/* zip sin comprimir, para subir a mano */
const TCRC = [...Array(256)].map((_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
function zip(fs) {
  const te = new TextEncoder(), p = [], cd = []; let off = 0, tam = 0; const cab = (n, f) => { const v = new DataView(new ArrayBuffer(n)); f.forEach(([o, b, x]) => b === 2 ? v.setUint16(o, x, true) : v.setUint32(o, x, true)); return new Uint8Array(v.buffer); };
  for (const f of fs) {
    let c = ~0; for (const b of f.b) c = TCRC[(c ^ b) & 255] ^ (c >>> 8); c = ~c >>> 0; const n = te.encode(f.n), L = f.b.length;
    p.push(cab(30, [[0, 4, 0x04034b50], [4, 2, 20], [6, 2, 0x800], [12, 2, 33], [14, 4, c], [18, 4, L], [22, 4, L], [26, 2, n.length]]), n, f.b);
    const e = cab(46, [[0, 4, 0x02014b50], [4, 2, 20], [6, 2, 20], [8, 2, 0x800], [14, 2, 33], [16, 4, c], [20, 4, L], [24, 4, L], [28, 2, n.length], [42, 4, off]]); cd.push(e, n); tam += 46 + n.length; off += 30 + n.length + L;
  }
  return new Blob([...p, ...cd, cab(22, [[0, 4, 0x06054b50], [8, 2, fs.length], [10, 2, fs.length], [12, 4, tam], [16, 4, off]])], { type: 'application/zip' });
}
A.zip = () => { const { d, fotos } = mezcla(window.COCINA, true); bajar('mis-cambios.zip', zip([{ n: 'datos/recetas.js', b: new TextEncoder().encode(archivo(d)) }, ...fotos.map(f => ({ n: f.ruta, b: Uint8Array.from(atob(f.b64), c => c.charCodeAt(0)) }))])); for (const b of Object.values(B.recetas)) b.pub = d.version; if (B.web) B.web.pub = d.version; guardaB(); pinta(true); di('Descargado. Súbelo a GitHub y listo.', 'guino'); };
