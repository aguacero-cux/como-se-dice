/* juego.js — estado, cuidado, preguntas, encargos, repaso y hojas */
{
const $ = s => document.querySelector(s), esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
Object.assign(ICONO, {
  corazon: ['............', '..rr...rr...', '.rRRr.rRRr..', 'rRwRRrRRRRr.', 'rRRRRRRRRRr.', 'rRRRRRRRRRr.', '.rRRRRRRRr..', '..rRRRRRr...', '...rRRRr....', '....rRr.....', '.....r......', '............'],
  habla: ['............', '.kkkkkkkkkk.', 'kwwwwwwwwwwk', 'kwwwwwwwwwwk', 'kwqwwqwwqwwk', 'kwqwwqwwqwwk', 'kwwwwwwwwwwk', '.kkkwwkkkkk.', '...kwk......', '...kk.......', '............', '............'],
  pelota: ['............', '....qqqq....', '..qqRRwwqq..', '..qRRRwwwq..', '.qRRRwwwAAq.', '.qwwwwwAAAq.', '.qYYwwwAAAq.', '.qYYYYwwAAq.', '..qYYYwwwq..', '..qqYYwwqq..', '....qqqq....', '............'] });
Object.assign(TINTA, { q: '#2a1526', k: '#2a1526' });
const HORA = 36e5, DIA = 864e5, LLAVE = 'como-se-dice-v1', REPASO = [HORA / 6, DIA, 3 * DIA, 7 * DIA, 16 * DIA, 35 * DIA];
const CASCOS = [['Grana', '#b3203f', '#7c1330', '#fff', '#ffc12e', '#2a1526'], ['Añil', '#2f4aa8', '#1c2d70', '#fff', '#ffc12e', '#2a1526'], ['Cempasúchil', '#ffb020', '#c97708', '#2a1526', '#c2274b', '#fff'], ['Nopal', '#1f6f4a', '#114530', '#fff', '#ff9ab0', '#2a1526']];
const NOMBRES = { tlacuache: 'Tlacuache', chapulin: 'Chapulín', ajolote: 'Ajolote', jaguar: 'Jaguar', gato: 'Gato' };
const TECLAS_V1 = 'ꞌ ä ë ï ö ü ɨ ʉ á é í ó ú ñ ¹ ² ³ ⁴ ̱ ̃';
// Grupos del teclado: se prenden y apagan en Mascota. [id, nombre, letras, encendido al inicio]
const GRUPOS = [['salt', 'Saltillo', 'Ꞌ ꞌ', 1], ['grave', 'Acento grave', 'à è ì ò ù', 1], ['agudo', 'Acento agudo', 'á é í ó ú'], ['diere', 'Diéresis', 'ä ë ï ö ü', 1], ['barra', 'Vocales con barra', 'ɨ ʉ', 1], ['otras', 'Otras vocales', 'ø æ œ ə ɛ ɔ'], ['breve', 'Breve (cóncavo)', 'ă ĕ ĭ ŏ ŭ'], ['brinv', 'Breve invertido (convexo)', 'ȃ ȇ ȋ ȏ ȗ'], ['circ', 'Circunflejo', 'â ê î ô û'], ['caron', 'Carón', 'ǎ ě ǐ ǒ ǔ'], ['nasal', 'Vocales nasales', 'ã ẽ ĩ õ ũ ą ę į ǫ ų'], ['cons', 'Consonantes', 'ñ ŋ š ž č x̱ ʔ β'], ['tonos', 'Tonos con número', '¹ ² ³ ⁴ ⁵', 1], ['marcas', 'Marcas para cualquier letra', '\u0331 \u0303 \u0300 \u0301 \u0308 \u0306 \u0311', 1]];
const tecDe = () => ({ g: GRUPOS.filter(g => g[3]).map(g => g[0]), x: '' });
const nuevo = () => ({ v: 1, lengua: '', lugar: '', tec: tecDe(), mascota: null, casco: 0, son: 0, m: { comida: 62, animo: 70, curio: 45 }, t: Date.now(), off: 0, pal: [], enc: [], salto: {}, dias: {}, vela: 0, todo: 0, modo: 'solo', yo: null, tex: 'caras', pres: [], defs: [], rec: [], mias: {}, borr: null, mod: 0 });

/* ---------- guardado ---------- */
let S = nuevo(), conDisco = true;
const cambia = o => { if (o?.mascota?.esp === 'serpiente') o.mascota.esp = 'ajolote'; return o; }; // la serpiente emplumada salió en la versión 3
const valido = o => cambia(o) && o.v === 1 && o.mascota && suyo(SERES, o.mascota.esp) && Array.isArray(o.pal) && Array.isArray(o.enc);
const suyo = (o, k) => Object.prototype.hasOwnProperty.call(o, k), FIJAS = new Set(Object.keys(PISTA));
// Todo lo que viene de fuera (respaldo pegado o disco) se vuelve a armar campo por campo: así no puede traer HTML ni tipos raros
function sano(o) {
  const b = nuevo(), obj = x => x && typeof x === 'object' && !Array.isArray(x) ? x : {}, num = (x, d = 0) => typeof x === 'number' && isFinite(x) ? x : d, ent = (x, n) => Number.isInteger(x) && x >= 0 && x < n ? x : 0, txt = (x, n = 400) => typeof x === 'string' ? x.slice(0, n) : '', de = (x, l) => l.includes(x) ? x : l[0], ide = x => typeof x === 'string' && /^[a-z0-9-]{1,40}$/i.test(x), lista = x => Array.isArray(x) ? x : [], mapa = (x, k, v) => Object.fromEntries(Object.entries(obj(x)).filter(([a, y]) => k(a) && v(y)));
  const m = o.mascota, r = { ...b, lengua: txt(o.lengua, 40), lugar: txt(o.lugar, 60), casco: ent(o.casco, CASCOS.length), son: o.son ? 1 : 0, t: num(o.t, b.t), off: num(o.off), vela: num(o.vela), todo: o.todo ? 1 : 0, mod: num(o.mod), modo: de(o.modo, ['solo', 'clase']), tex: de(o.tex, ['caras', 'geo', 'liso']) };
  r.m = Object.fromEntries(Object.keys(b.m).map(k => [k, Math.max(8, Math.min(100, num(obj(o.m)[k], b.m[k])))]));
  r.mascota = { esp: m.esp, nombre: txt(m.nombre, 16) || NOMBRES[m.esp], pal: ent(m.pal, PALETAS[m.esp].length), acc: suyo(ACCESORIOS, m.acc) ? m.acc : 'ninguno', nac: num(m.nac) };
  if (o.tec) r.tec = { g: lista(o.tec.g).filter(g => GRUPOS.some(x => x[0] === g)), x: txt(o.tec.x) }; else if (o.teclas && o.teclas !== TECLAS_V1) r.tec.x = txt(o.teclas);
  if (o.yo) r.yo = { g: de(o.yo.g, ['chica', 'chico']), n: txt(o.yo.n, 16), r: ent(o.yo.r, ROPA.length) };
  r.mias = mapa(o.mias, k => ide(k) && !FIJAS.has(k), v => typeof v === 'string'); for (const k in r.mias) PISTA[k] = { id: k, es: r.mias[k], campo: 'raras' };
  r.pal = o.pal.filter(w => w && ide(w.id) && typeof w.f === 'string' && typeof w.es === 'string').map(w => ({ id: w.id, es: txt(w.es), f: txt(w.f), f2: txt(w.f2), q: FUENTES.some(x => x[0] === w.q) ? w.q : '', campo: suyo(CAMPO, w.campo) ? w.campo : suyo(PISTA, w.id) ? PISTA[w.id].campo : 'propias', inv: w.inv ? 1 : 0, t: num(w.t), n: ent(w.n, 6), sig: num(w.sig) }));
  r.enc = o.enc.filter(e => e && ide(e.id) && suyo(PISTA, e.id)).map(e => ({ id: e.id, t: num(e.t) }));
  r.salto = mapa(o.salto, k => suyo(PISTA, k), v => typeof v === 'number'); r.dias = mapa(o.dias, k => /^\d{4}-\d\d-\d\d$/.test(k), v => typeof v === 'number');
  r.pres = lista(o.pres).slice(0, 6).map(p => ({ es: txt(p?.es), f: txt(p?.f) })); r.defs = lista(o.defs).filter(d => d && d.f && d.d).map(d => ({ f: txt(d.f), es: txt(d.es), d: txt(d.d), t: num(d.t) }));
  r.rec = lista(o.rec).filter(x => x && Array.isArray(x.l)).map(x => ({ k: txt(x.k, 20), l: x.l.map(y => txt(y)).filter(Boolean), t: num(x.t), ok: x.ok ? 1 : 0 })).filter(x => x.l.length);
  const bo = o.borr; if (bo && (bo.id === 'nueva' || suyo(PISTA, bo.id))) r.borr = { id: bo.id, f: txt(bo.f), es: txt(bo.es) };
  return r;
}
try { const g = JSON.parse(localStorage.getItem(LLAVE)); if (valido(g)) S = sano(g); } catch { conDisco = false; }
const ahora = () => Date.now() + S.off, hoy = (d = ahora()) => { const f = new Date(d); return f.getFullYear() + '-' + String(f.getMonth() + 1).padStart(2, '0') + '-' + String(f.getDate()).padStart(2, '0'); };
// Si otra pestaña guardó después, se toma lo suyo. Se conservan los mismos objetos porque las hojas abiertas apuntan a ellos.
function alDia() {
  let g; try { const x = localStorage.getItem(LLAVE); if (x === null) { if (!S.mascota || !S.mod || !conDisco) return false; quitaMias(); S = nuevo(); return true; } g = JSON.parse(x); if (!valido(g) || !(g.mod > S.mod)) return false; g = sano(g); } catch { return false; }
  const une = (k, id) => { const v = new Map(S[k].map(w => [w[id], w])); g[k] = g[k].map(w => v.has(w[id]) ? Object.assign(v.get(w[id]), w) : w); };
  une('pal', 'id'); une('rec', 't'); if (S.mascota?.nac === g.mascota.nac) g.mascota = Object.assign(S.mascota, g.mascota); S = g; return true;
}
const quitaMias = () => { for (const k in S.mias) delete PISTA[k]; };
function guarda() {
  S.mod = Math.max(Date.now(), S.mod + 1); try { localStorage.setItem(LLAVE, JSON.stringify(S)); conDisco = true; } catch { conDisco = false; }
}
// Entrega un archivo: en Claude con su permiso; en la app instalada de iPhone con Compartir, porque ahí no hay descargas; en lo demás, descarga normal
async function descarga(nombre, texto) {
  if (bajar) return bajar.save({ filename: nombre, data: texto });
  if (navigator.standalone) { const f = new File([texto], nombre, { type: 'text/plain' }); if (navigator.canShare?.({ files: [f] })) return navigator.share({ files: [f] }); }
  const a = document.createElement('a'), u = URL.createObjectURL(new Blob([texto], { type: 'text/plain;charset=utf-8' })); a.href = u; a.download = nombre; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000);
}
let bajar = null; window.claude?.use?.('downloads').then(d => bajar = d).catch(() => {});

/* ---------- lengua ---------- */
const sabe = id => S.pal.find(w => w.id === id), firme = w => (w.n || 0) >= 3, vence = w => (w.sig || 0) <= ahora();
const limpia = s => s.normalize('NFC').replace(/\s+/g, ' ').trim();
const pareja = s => limpia(s).toLowerCase().replace(/[’‘ʼꞌʹ`´]/g, "'").replace(/[¡!¿?.,]/g, '').trim();
const pelada = s => pareja(s).normalize('NFD').replace(/[\u0300-\u036f0-9¹²³⁴⁵⁰'\-\s]/g, '');
const hora = () => { const f = new Date(ahora()); return f.getHours() + f.getMinutes() / 60; };
const alAzar = a => a[Math.floor(Math.random() * a.length)], baraja = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const libre = id => !sabe(id) && !S.enc.some(e => e.id === id) && !(S.salto[id] > ahora());
function siguiente() { // pregunta según el momento: hambre, noche, mañana… y si no, el campo menos trabajado
  const h = hora(), pr = [];
  if (S.pal.length < 1) pr.push('hola');
  if (h < 12 && h >= 5) pr.push('buenos-dias', 'sol'); else if (h < 19 && h >= 12) pr.push('buenas-tardes'); else pr.push('buenas-noches', 'luna', 'estrella', 'tengo-sueno');
  if (S.m.comida < 50) pr.push('tengo-hambre', 'tortilla', 'agua');
  if (Math.random() < .5 || S.pal.length < 1) { const o = pr.filter(libre); if (o.length) return S.pal.length < 1 ? o[0] : alAzar(o); }
  const c = CAMPOS.filter(c => !c.act).map(c => { const l = c.p.filter(p => libre(p[0])); return { l, k: l.length ? 1 - l.length / c.p.length + Math.random() * .8 : 9 }; }).sort((a, b) => a.k - b.k)[0];
  if (c.l.length) return Math.random() < .6 ? c.l[0][0] : alAzar(c.l)[0];
  if (Object.keys(S.salto).length) { S.salto = {}; return siguiente(); } return null;
}
const etapa = () => S.todo || S.pal.length >= 30 ? 'grande' : S.pal.length >= 10 ? 'joven' : 'cria', NOMET = { cria: 'Cría', joven: 'Joven', grande: 'Grande' };
const abierto = a => S.todo || S.pal.length >= ACCESORIOS[a].en;

/* ---------- cuidado ---------- */
const deNoche = (h = hora()) => h >= 21 || h < 6, duerme = () => deNoche() && S.vela < ahora();
let ausente = 0;
function pasa() { ausente = Math.max(ausente, (ahora() - S.t) / HORA); // aplica el tiempo transcurrido; nunca baja de 8: la mascota no se muere
  const t = ahora(); let d = Math.min((t - S.t) / HORA, 96); if (d <= 0) { S.t = t; return; }
  let x = S.t; while (d > 0) { const p = Math.min(d, .5), n = (deNoche(new Date(x).getHours()) ? .35 : 1) * (S.modo === 'clase' ? .1 : 1); S.m.comida -= 5 * p * n; S.m.animo -= 4 * p * n; S.m.curio -= 4.5 * p * n; x += p * HORA; d -= p; }
  for (const k in S.m) S.m[k] = Math.max(8, Math.min(100, S.m[k])); S.t = t;
}
const sumaM = (k, n) => { S.m[k] = Math.max(8, Math.min(100, S.m[k] + n)); pinta1(); };

/* ---------- sonido ---------- */
let ac; const audio = () => { ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); return ac; };
const suena = (...n) => { if (!S.son) return; try { audio(); n.forEach((f, i) => { const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09; o.type = 'square'; o.frequency.value = f; g.gain.setValueAtTime(.05, t); g.gain.exponentialRampToValueAtTime(.001, t + .12); o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .13); }); } catch {} };

/* ---------- lo que dice ---------- */
const globo = $('#globo'); let dicho = 0, gesto = null, vuelta = 0;
// o: {id} habla con una pista (en la lengua si ya la sabe) · {t,s,b:[texto,acción]} mensaje libre
function habla(o, seg = 14) {
  dicho = Date.now() + seg * 1000; let g = o.t || '', s = o.s || '', b = o.b;
  if (o.id) { const w = sabe(o.id), es = PISTA[o.id].es; const nm = o.nom && S.yo?.n ? ', ' + S.yo.n : ''; g = (w ? w.f : es) + nm; s = w ? es : 'Todavía lo dice en español.'; if (!w) b = ['Enséñale a decirlo', () => preguntar(o.id)]; }
  globo.innerHTML = `<b>${esc(g)}</b>${s ? `<span>${esc(s)}</span>` : ''}${b ? `<button>${esc(b[0])}</button>` : ''}`;
  if (b) globo.lastChild.onclick = b[1]; hablaHasta = Date.now() + 1300;
}
let hablaHasta = 0;
const mueve = (g, s) => gesto = { g, h: Date.now() + s * 1000 };
function platica() {
  if (!S.mascota) return paso === 2 ? habla({ t: '¿Y tú cómo te llamas?' }, 1e6) : habla({ t: '¿Me enseñas tu lengua?' }, 1e6);
  if (duerme()) return habla({ t: 'Zzz…', s: 'Está durmiendo. Tócalo si quieres despertarlo.' }, 20);
  if (ausente > 20) { ausente = 0; mueve('feliz', 3); return habla({ id: 'te-extrane', nom: 1 }, 22); }
  if (!S.yo && S.pal.length) return habla({ t: '¿Y tú cómo te llamas?', b: ['Decirle', quien] }, 30);
  const re = S.rec.find(r => !r.ok); if (re && vuelta % 5 === 2) { vuelta++; return habla({ t: re.l.join(' '), s: 'Me dejaste este recado.', b: ['Ya lo di', () => { re.ok = 1; guarda(); mueve('feliz', 2); habla({ id: 'gracias' }); }] }, 22); }
  const h = hora(), v = vuelta++, op = [], en = S.enc.find(e => ahora() - e.t > 3 * HORA), ol = S.pal.filter(w => vence(w) && ahora() - w.t > DIA / 2);
  if (!S.pal.length && !S.enc.length) return habla({ id: 'hola' }, 60);
  if (S.m.comida < 35 && v % 2 == 0) return habla({ id: 'tengo-hambre' });
  if (S.m.animo < 35 && v % 2) return habla({ id: 'vamos-a-jugar' });
  if (en && v % 4 == 1) return habla({ t: `¿Ya averiguaste cómo se dice «${PISTA[en.id].es}»?`, b: ['Ya la tengo', () => preguntar(en.id)] });
  if (ol.length && S.pal.length > 2 && v % 4 == 3) return habla({ t: 'Se me está olvidando…', s: `«${alAzar(ol).es}»`, b: ['Repasar jugando', jugar] });
  const sal = h < 12 ? 'buenos-dias' : h < 19 ? 'buenas-tardes' : 'buenas-noches';
  op.push(() => habla({ id: sal }), () => { const n = siguiente(); n ? pide(n) : habla({ id: 'gracias' }); }, () => { const n = siguiente(); n ? pide(n) : habla({ id: 'gracias' }); });
  if (S.pal.length) op.push(() => { const w = alAzar(S.pal); habla({ t: w.f, s: w.es }); });
  if (S.m.animo > 70) op.push(() => habla({ id: 'estoy-contento' })); if (deNoche(h)) op.push(() => habla({ id: 'tengo-sueno' }));
  op[v % op.length]();
}
const pide = id => habla({ t: `¿Cómo se dice «${PISTA[id].es}»?`, b: ['Responder', () => preguntar(id)] });

/* ---------- pantalla principal ---------- */
function pinta1() {
  if (!S.mascota) return;
  $('#titulo').textContent = S.mascota.nombre; $('#etapa').textContent = `${S.modo === 'clase' ? 'Mascota del grupo' : NOMET[etapa()]}, sabe ${S.pal.length} ${S.pal.length === 1 ? 'palabra' : 'palabras'}`;
  $('#medidores').innerHTML = [['comida', 'Comida'], ['animo', 'Ánimo'], ['curio', 'Curiosidad']].map(([k, n]) => `<div role="meter" aria-label="${n}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(S.m[k])}">${n}<div class="barra${S.m[k] < 35 ? ' bajo' : ''}"><i style="width:${S.m[k]}%"></i></div></div>`).join('');
  $('#b-clase').hidden = S.modo !== 'clase';
  const b = $('#nav [data-h=encargos]'); b.innerHTML = 'Encargos' + (S.enc.length ? `<em>${S.enc.length}</em>` : '');
}
function casco() { const c = CASCOS[S.casco], r = document.documentElement.style; ['casco', 'sombra', 'sobre', 'boton', 'botinta'].forEach((k, i) => r.setProperty('--' + k, c[i + 1])); }
let elegida = 'tlacuache', paso = 1, genero = 'chica', saludo = false;
function textura() { // motivo del fondo, dibujado aquí mismo
  const c = document.createElement('canvas'), x = c.getContext('2d'), P = (f, ox, oy) => f.forEach((r, j) => [...r].forEach((k, i) => { if (k === '#') x.fillRect(ox + i, oy + j, 1, 1); })); let w = 100, h = 40;
  if (S.tex === 'geo') { w = h = 24; c.width = w; c.height = h; x.fillStyle = '#00000026'; for (let j = 0; j < 24; j++) for (let i = 0; i < 24; i++) { const d = Math.abs(i - 12) + Math.abs(j - 12), q = Math.min(i, 24 - i) + Math.min(j, 24 - j); if (d === 9 || d === 8 || d === 4 || d < 2 || q < 2) x.fillRect(i, j, 1, 1); } }
  else { c.width = w; c.height = h; x.fillStyle = '#00000026'; P(CARAS.tlacuache, 4, 5); P(CARAS.chapulin, 38, 4); P(CARAS.ajolote, 69, 6); P(CARAS.jaguar, 21, 25); P(CARAS.gato, 55, 24); for (const [a, b] of [[27, 9], [60, 9], [93, 9], [10, 29], [43, 29], [77, 29]]) { x.fillRect(a, b, 1, 3); x.fillRect(a - 1, b + 1, 3, 1); } }
  const r = document.documentElement.style; if (S.tex === 'liso') return r.setProperty('--tex', 'none'); r.setProperty('--tex', `url(${c.toDataURL()})`); r.setProperty('--texw', w * 2 + 'px');
}
const CARAS = { tlacuache: ['##.....##', '###...###', '#########', '#.#####.#', '#########', '.#######.', '..#####..', '...###...', '....#....'], chapulin: ['#.......#', '.#.....#.', '..#####..', '.#######.', '.#.###.#.', '.#.###.#.', '.#######.', '..#...#..', '...###...'], ajolote: ['#...........#', '.##.#####.##.', '...#######...', '###.#####.###', '...#######...', '.##.#...#.##.', '#...#####...#'], jaguar: ['##.....##', '##.###.##', '.#######.', '.#.###.#.', '.#######.', '.###.###.', '.##...##.', '..#####..'], gato: ['#.......#', '##.....##', '#########', '#########', '#.#####.#', '#########', '####.####', '.##...##.', '..#####..'] };
function arranca() {
  casco(); textura(); const hay = !!S.mascota; paso = 1; $('#p1').hidden = false; $('#p2').hidden = true; $('#inicio').hidden = hay; $('#mandos').hidden = !hay;
  if (hay) { pasa(); pinta1(); guarda(); } else { $('#titulo').textContent = '¿Cómo se dice?'; $('#etapa').textContent = ''; }
  mide(); platica();
}
$('#especies').innerHTML = Object.keys(SERES).map((e, i) => `<label><input type="radio" name="esp" value="${e}"${i ? '' : ' checked'}><span><canvas data-esp="${e}" width="60" height="60"></canvas>${NOMBRES[e]}</span></label>`).join('');
$('#especies').onchange = e => { elegida = e.target.value; mueve('feliz', 1.2); };
const tarjYo = (nom, g) => ['chica', 'chico'].map(k => `<label><input type="radio" name="${nom}" value="${k}"${g === k ? ' checked' : ''}><span><canvas data-yo="${k}" width="44" height="62"></canvas>${k === 'chica' ? 'Chica' : 'Chico'}</span></label>`).join('');
const pintaYo = (raiz, r) => raiz.querySelectorAll('canvas[data-yo]').forEach(c => { const x = c.getContext('2d'); x.clearRect(0, 0, 44, 62); pinta(x, persona(c.dataset.yo, r, .4, { quieto: 1 }), 20 - GX, 60 - GY); });
$('#yo').innerHTML = tarjYo('yo', genero); pintaYo($('#yo'), 0); $('#yo').onchange = e => { genero = e.target.value; saludoYo = Date.now() + 1500; };
let saludoYo = 0;
$('#inicio').onsubmit = e => {
  e.preventDefault(); const n = limpia($('#i-nombre').value), l = limpia($('#i-lengua').value); if (!n || !l) { if (paso === 2) volver(); return; }
  document.activeElement?.blur();
  if (paso === 1) { paso = 2; $('#p1').hidden = true; $('#p2').hidden = false; $('#titulo').textContent = n; saludoYo = Date.now() + 2500; mueve('feliz', 1.5); $('#consola').scrollTop = 0; return platica(); }
  const yo = { g: genero, n: limpia($('#i-yo').value), r: 0 };
  S = { ...nuevo(), mascota: { esp: elegida, nombre: n, pal: 0, acc: 'ninguno', nac: Date.now() }, lengua: l, yo, son: S.son, vela: Date.now() + HORA / 2 };
  arranca(); musica(); mueve('feliz', 2.5); habla({ id: 'mucho-gusto', nom: 1 }, 12); };
const volver = () => { paso = 1; $('#p1').hidden = false; $('#p2').hidden = true; $('#titulo').textContent = '¿Cómo se dice?'; platica(); }; $('#i-atras').onclick = volver;
document.querySelectorAll('canvas[data-i]').forEach(c => icono(c.getContext('2d'), c.dataset.i, 0, 0));
const mini = (c, D, w = 60) => { const x = c.getContext('2d'); x.clearRect(0, 0, c.width, c.height); pinta(x, D, w / 2 - GX, c.height - GY - 3); };
document.querySelectorAll('canvas[data-esp]').forEach(c => mini(c, sprite(c.dataset.esp, 0, 'joven', 'ninguno', poseDe(.4))));

/* ---------- animación ---------- */
const lz = $('#lienzo'), cx = lz.getContext('2d'), fondo = document.createElement('canvas'), quieto = matchMedia('(prefers-reduced-motion:reduce)');
let W = 130, H = 130, E = 3, minuto = '', px = .5, meta = .5, prox = 0, come = null;
function mide() { const r = $('#campo').getBoundingClientRect(); if (!r.width || !r.height) return; E = Math.max(2, Math.floor(Math.min(r.width / 126, r.height / 104))); const w = Math.ceil(r.width / E), h = Math.ceil(r.height / E); if (w !== W || h !== H || lz.width !== w) { W = lz.width = fondo.width = w; H = lz.height = fondo.height = h; minuto = ''; } lz.style.width = W * E + 'px'; lz.style.height = H * E + 'px'; }
const roCampo = new ResizeObserver(mide); roCampo.observe($('#campo'));
let ult = 0;
function cuadro(ms) {
  requestAnimationFrame(cuadro); if (ms - ult < (quieto.matches ? 600 : 83) || document.hidden) return; const dt = Math.min(.3, (ms - ult) / 1000); ult = ms;
  const t = quieto.matches ? .4 : ms / 1000, h = hora(), k = Math.floor(h * 12) + '|' + W + '|' + H;
  if (k !== minuto) { minuto = k; paisaje(fondo.getContext('2d'), W, H, h); } cx.drawImage(fondo, 0, 0);
  const os = oscuro(h), D0 = Date.now(), nub = (x, y, c) => { cx.fillStyle = c; cx.fillRect(x, y, 22, 4); cx.fillRect(x + 4, y - 3, 11, 3); cx.fillRect(x + 8, y - 5, 5, 2); cx.fillRect(x - 3, y + 2, 28, 2); };
  const cn = os > .5 ? '#3a3f72' : h > 17.5 || h < 7.5 ? '#ffd6c4' : '#ffffff'; nub(Math.round((t * 1.6 + 20) % (W + 60)) - 30, Math.round(H * .2), cn); nub(Math.round((t * .9 + W * .7) % (W + 60)) - 30, Math.round(H * .36), cn);
  if (os > .5) for (let i = 0; i < 7; i++) if (Math.sin(t * 1.7 + i * 2.1) > .1) { cx.fillStyle = '#f4ff8a'; cx.fillRect(Math.round(W * azar(i + 3) + Math.sin(t * .6 + i) * 7), Math.round(H * (.62 + azar(i + 40) * .3) + Math.cos(t * .8 + i) * 4), i % 3 ? 1 : 2, 1); }
  const y = Math.round(H * .93), dor = !!S.mascota && duerme();
  if (gesto && gesto.h < D0) gesto = null; if (come && come.h < D0) { const f = come.fin; come = null; f(); }
  let cam = false;
  if (!dor && !gesto && !come && S.mascota && !quieto.matches) { if (t > prox) { meta = S.yo ? .5 + Math.random() * .2 : .36 + Math.random() * .26; prox = t + 7 + Math.random() * 8; } const d = meta - px; if (Math.abs(d) > .012) { px += Math.sign(d) * dt * .055; cam = true; } }
  const m = S.mascota || { esp: elegida, pal: 0, acc: 'ninguno' }, tam = S.mascota ? etapa() : 'grande', x = Math.round(S.mascota && S.yo ? Math.max(W * px, 60) : W * (S.mascota ? px : .36));
  const pose = poseDe(t, dor ? { duerme: 1 } : come ? { come: 1 } : gesto?.g ? { [gesto.g]: 1 } : cam ? { camina: 1 } : hablaHasta > D0 ? { habla: 1 } : S.mascota && Math.min(S.m.comida, S.m.animo, S.m.curio) < 20 ? { triste: 1 } : {});
  if (quieto.matches) pose.parp = false;
  const som = (X, r) => { cx.fillStyle = os > .5 ? '#00000055' : '#5b341f55'; cx.fillRect(X - r, y - 1, r * 2, 3); cx.fillRect(X - r + 3, y + 2, r * 2 - 6, 1); }; som(x, tam === 'cria' ? 13 : m.esp === 'gato' || m.esp === 'ajolote' ? 24 : 19);
  if (!S.mascota) { const X = Math.round(W * .74); som(X, 11); pinta(cx, paso === 2 ? persona(genero, 0, t, { saluda: saludoYo > D0 }) : abuela(t, { saluda: 1 }), X - GX, y - GY); }
  else if (S.yo) { const X = Math.max(17, Math.round(W * (W > 170 ? .24 : .14))); som(X, 11); pinta(cx, persona(S.yo.g, S.yo.r, t, { saluda: gesto?.g === 'feliz' }), X - GX, y - GY - 1); }
  const D = sprite(m.esp, m.pal, tam, m.acc, pose), esp = cam && meta < px; pinta(cx, D, x - GX, y - GY, esp);
  if (come) { const f = Math.max(.15, (come.h - D0) / 2400); icono(cx, come.id, x + Math.round(D.A.ex - GX) + 9, y + Math.round(D.A.ey - GY) - 1, f); }
  if (dor) { cx.fillStyle = '#fff'; for (let i = 0; i < 2; i++) { const q = (t * .5 + i * .5) % 1, X = Math.round(x + D.A.hx - GX + 8 + q * 9), Y = Math.round(y + D.A.hy - GY - 2 - q * 14); cx.fillRect(X, Y, 4, 1); cx.fillRect(X + 2, Y + 1, 1, 1); cx.fillRect(X + 1, Y + 2, 1, 1); cx.fillRect(X, Y + 3, 4, 1); } }
  if (gesto?.g === 'feliz') { cx.fillStyle = '#ff4f74'; for (let i = 0; i < 3; i++) { const q = (t * .9 + i * .33) % 1, X = Math.round(x - 18 + i * 17), Y = Math.round(y - 34 - q * 22); cx.fillRect(X, Y, 2, 2); cx.fillRect(X + 3, Y, 2, 2); cx.fillRect(X, Y + 1, 5, 2); cx.fillRect(X + 1, Y + 3, 3, 1); cx.fillRect(X + 2, Y + 4, 1, 1); } }
}
lz.onclick = () => {
  if (!S.mascota) return mueve('feliz', 1.2); if (duerme()) { S.vela = ahora() + HORA / 4; guarda(); mueve('triste', 1.5); return habla({ id: 'tengo-sueno' }); }
  suena(520, 660); mueve('feliz', 1.2); if (S.m.animo < 60) sumaM('animo', 1); platica(); };
setInterval(() => { if (!hoja.open && Date.now() > dicho && !document.hidden) platica(); }, 1500);
setInterval(() => { if (S.mascota && !document.hidden) { pasa(); pinta1(); guarda(); } }, 60000);
function sincroniza() { const nac = S.mascota?.nac; if (!alDia()) return; if (S.mascota?.nac !== nac) { cierra(); if (!$('#muro').hidden) saleMuro(); arranca(); } else { casco(); textura(); pinta1(); } }
const relee = () => { sincroniza(); CL = lee('como-se-dice-clase', null) || { listas: [], rev: {} }; DIC = lee('como-se-dice-dic', null); indice = null; };
addEventListener('storage', e => { if (e.key === LLAVE || e.key === null) sincroniza(); if (e.key !== LLAVE) relee(); });
addEventListener('pageshow', e => { if (e.persisted) relee(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) return; relee(); if (S.mascota) { pasa(); pinta1(); platica(); } });

/* ---------- hojas ---------- */
const hoja = $('#hoja'), cu = $('#cuerpo');
function abre(t, html) { enBi = false; $('#h-t').textContent = t; cu.innerHTML = html; cu.scrollTop = 0; if (!hoja.open) hoja.showModal(); }
const cierra = () => { if (hoja.open) hoja.close(); };
$('#cerrar').onclick = cierra; hoja.onclick = e => { if (e.target === hoja) cierra(); };
let mayus = false;
const letras = () => [...new Set([...GRUPOS.filter(g => S.tec.g.includes(g[0])).flatMap(g => g[2].split(' ')), ...S.tec.x.split(/\s+/).filter(Boolean).slice(0, 40)])];
const NOMAR = { '\u0331': 'raya abajo', '\u0303': 'tilde nasal', '\u0300': 'acento grave', '\u0301': 'acento agudo', '\u0308': 'diéresis', '\u0306': 'breve', '\u0311': 'breve invertido' };
const teclado = () => `<div class="teclas" role="group" aria-label="Letras especiales"><button type="button" class="may" aria-pressed="${mayus}" aria-label="Mayúsculas">Aa</button>${letras().map(k => { const v = mayus ? k.toUpperCase() : k, m = /^[\u0300-\u036f]/.test(k); return `<button type="button" data-k="${esc(v)}" aria-label="${m ? 'Agregar ' + (NOMAR[k] || 'marca') : v === 'Ꞌ' ? 'Saltillo mayúscula' : v === 'ꞌ' ? 'Saltillo minúscula' : esc(v)}">${m ? '◌' + esc(v) : esc(v)}${v === 'Ꞌ' ? '<small>may.</small>' : v === 'ꞌ' ? '<small>min.</small>' : ''}</button>`; }).join('')}</div>`;
let campoL = null; document.addEventListener('focusin', e => { if (e.target.matches('[data-l]')) campoL = e.target; });
for (const z of [cu, $('#mc')]) {
  z.addEventListener('pointerdown', e => { if (e.target.closest('.teclas button')) e.preventDefault(); });
  z.addEventListener('click', e => {
    const re = () => { const t = z.querySelector('.teclas'); if (t) t.outerHTML = teclado(); }; if (e.target.closest('.may')) { mayus = !mayus; return re(); } const b = e.target.closest('[data-k]'); if (!b) return;
    const i = campoL?.isConnected && z.contains(campoL) ? campoL : z.querySelector('#forma,#resp,[data-l]'); if (!i) return; const p = i.selectionStart ?? i.value.length, q = i.selectionEnd ?? p; i.setRangeText(b.dataset.k, p, q, 'end'); i.focus(); i.dispatchEvent(new Event('input', { bubbles: true })); if (mayus) { mayus = false; re(); } });
}
const LIBRE = 'data-l autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" translate="no"';

/* Enseñar: id de pista, 'nueva' para palabra propia, o una palabra guardada para corregir */
function preguntar(id) {
  if (!id) id = siguiente() || 'nueva';
  const w = S.pal.find(x => x.id === id), pr = id === 'nueva' || (w && !PISTA[id]), p = PISTA[id], enc = S.enc.find(e => e.id === id), bo = S.borr?.id === id ? S.borr : {};
  const f = w ? w.f : bo.f || '';
  abre(w ? 'Corregir palabra' : pr ? 'Enseñar otra palabra' : '¿Cómo se dice…', `<form id="fe" autocomplete="off">
    ${pr ? `<label class="c">¿Qué quiere decir en español?<input type="text" id="es" maxlength="80" value="${esc(w ? w.es : bo.es || '')}"></label><p class="s">Puede ser algo que en español no tenga nombre: explícalo con tus palabras.</p>` : `<p class="preg">${esc(p.es)}${w ? '' : '?'}</p>${p.nota ? `<p class="s">${esc(p.nota)}</p>` : ''}`}
    <label class="c" for="forma">En ${esc(S.lengua)}</label><input type="text" id="forma" maxlength="120" enterkeyhint="done" ${LIBRE} value="${esc(f)}">${teclado()}
    <fieldset><legend>¿Quién te la dijo?</legend><div class="chips">${FUENTES.map(([k, n]) => `<label><input type="radio" name="fu" value="${k}"${(w ? w.q : enc ? '' : 'sabia') === k ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>
    <details${w?.f2 ? ' open' : ''}><summary>También se dice de otra forma</summary><input type="text" id="f2" aria-label="Otra forma de decirlo" maxlength="120" ${LIBRE} value="${esc(w?.f2 || '')}"></details>
    ${w && enDic(w.es).length ? `<p class="s">El diccionario dice: <b translate="no">${esc(enDic(w.es).join(', '))}</b>. Puede ser otra forma de decirlo, no un error.</p>` : ''}<p class="aviso" id="av" role="alert" hidden></p>
    ${w || pr ? '' : enc ? `<p class="s" style="margin-top:10px!important">Pista: ${esc(CAMPO[p.campo].q)}</p>` : `<div class="fila"><button type="button" class="lig" id="otra">Pregúntame otra</button><button type="button" class="lig" id="mia">Quiero enseñar otra palabra</button></div>`}
    <div class="pie">${w ? `<button type="button" class="sec" id="borra">Borrar palabra</button>` : pr ? '' : enc ? `<button type="button" class="sec" id="luego">Todavía no la tengo</button>` : `<button type="button" class="sec" id="inv">No la sé, la voy a investigar</button>`}<button class="ppal">${w ? 'Guardar cambios' : 'Enseñar'}</button></div></form>`);
  const av = m => { const a = $('#av'); a.hidden = false; a.textContent = m; a.scrollIntoView({ block: 'nearest' }); }; let igual = '';
  $('#fe').oninput = () => { if (!w) { S.borr = { id, f: $('#forma').value, es: $('#es')?.value }; try { localStorage.setItem(LLAVE, JSON.stringify(S)); } catch {} } };
  $('#fe').onsubmit = e => {
    e.preventDefault(); const f = limpia($('#forma').value), es = pr ? limpia($('#es').value) : p.es, f2 = limpia($('#f2').value), q = cu.querySelector('[name=fu]:checked')?.value || '';
    if (!es) return av('Falta escribir qué quiere decir.'); if (!f) return av('Falta escribir la palabra. Si no la sabes, investígala y vuelve.');
    if (pareja(f) === pareja(es.replace(/^Mi /, '')) && igual !== f) { igual = f; return av('Quedó igual que en español. Si así se dice en tu lengua, vuelve a tocar el botón.'); }
    if (w) { Object.assign(w, { f, f2, es, q }); guarda(); suena(520, 660); return palabras(); }
    aprende({ id: pr ? 'x' + Date.now().toString(36) : id, es, f, f2, q, campo: pr ? 'propias' : p.campo, inv: enc ? 1 : 0 }); };
  $('#borra')?.addEventListener('click', e => { if (e.target.dataset.s) { S.pal = S.pal.filter(x => x !== w); if (!abierto(S.mascota.acc)) S.mascota.acc = 'ninguno'; guarda(); pinta1(); palabras(); } else { e.target.dataset.s = 1; e.target.textContent = 'Toca otra vez para borrarla'; } });
  $('#inv')?.addEventListener('click', () => { if (S.enc.length >= 12) return av('Ya tienes 12 encargos. Resuelve uno antes de pedir otro.'); S.enc.push({ id, t: ahora() }); S.borr = null; sumaM('curio', 6); guarda(); pinta1(); suena(440, 550); encargos(id); });
  $('#luego')?.addEventListener('click', () => { S.borr = null; guarda(); encargos(); });
  $('#otra')?.addEventListener('click', () => { S.salto[id] = ahora() + 2 * DIA; S.borr = null; guarda(); preguntar(); });
  $('#mia')?.addEventListener('click', () => preguntar('nueva'));
}
function apunta(w) { S.pal.push({ ...w, t: ahora(), n: 0, sig: ahora() + REPASO[0] }); S.enc = S.enc.filter(e => e.id !== w.id); const d = hoy(); S.dias[d] = (S.dias[d] || 0) + 1; }
function aprende(w) {
  const et = etapa(), ab = Object.keys(ACCESORIOS).filter(abierto); apunta(w); S.borr = null;
  if (duerme()) S.vela = ahora() + HORA / 4;
  sumaM('curio', w.inv ? 35 : 22); sumaM('animo', 6); guarda(); cierra(); mueve('feliz', 2.6); suena(523, 659, 784, 1047);
  const nu = Object.keys(ACCESORIOS).find(a => abierto(a) && !ab.includes(a));
  if (etapa() !== et) habla({ t: '¡Crecí!', s: `Ya sé ${S.pal.length} palabras gracias a ti.`, b: ['Enseñar otra', () => preguntar()] }, 20);
  else if (nu) habla({ t: w.f, s: `Ganaste algo nuevo: ${ACCESORIOS[nu].n.toLowerCase()}`, b: ['Ponérselo', () => { S.mascota.acc = nu; guarda(); mueve('feliz', 1.6); habla({ id: 'me-gusta' }); }] }, 20);
  else habla({ t: w.f, s: w.es + (w.inv ? '. ¡Gracias por investigarla!' : ''), b: ['Enseñar otra', () => preguntar()] }, 16);
}

function encargos(rec) {
  abre('Encargos', `<div class="abu"><canvas id="ab" width="46" height="56"></canvas><p>${rec ? `Quedó anotada «${esc(PISTA[rec].es)}». ${esc(CAMPO[PISTA[rec].campo].q)}` : S.enc.length ? 'Estas palabras te toca averiguarlas. Pregunta con calma y pide que te las repitan.' : 'No tienes encargos. Cuando no sepas una palabra, anótala aquí y sal a preguntar.'}</p></div>
  <ul class="lista">${S.enc.map(e => `<li class="enc"><b>${esc(PISTA[e.id].es)}</b><button data-r="${esc(e.id)}">Ya la tengo</button><p class="s">${esc(CAMPO[PISTA[e.id].campo].q)}</p></li>`).join('')}</ul>
  ${S.enc.length ? '<button class="sec" id="cop">Copiar la lista para preguntar</button>' : ''}<button class="sec" id="tar">Tengo una tarea de clase</button><button class="ppal" id="mas">Pedir una palabra para investigar</button>`);
  $('#tar').onclick = buscar;
  const x = $('#ab').getContext('2d'); pinta(x, abuela(1, { saluda: 1 }), 21 - GX, 55 - GY);
  cu.querySelectorAll('[data-r]').forEach(b => b.onclick = () => preguntar(b.dataset.r));
  $('#mas').onclick = () => preguntar();
  if ($('#cop')) $('#cop').onclick = e => copia(`¿Cómo se dicen en ${S.lengua}?\n` + S.enc.map(x => '- ' + PISTA[x.id].es + ': ').join('\n'), e.target);
}
async function copia(t, b) { const o = b.textContent; try { await navigator.clipboard.writeText(t); b.textContent = 'Copiado'; } catch { let a = $('#manual'); if (!a) { a = document.createElement('textarea'); a.id = 'manual'; a.rows = 5; a.readOnly = true; b.after(a); } a.value = t; a.focus(); a.select(); b.textContent = 'Selecciona y copia el texto'; } setTimeout(() => b.textContent = o, 2500); }

const barras = n => `<span class="niv" role="img" aria-label="Memoria ${Math.min(5, n || 0)} de 5">${[1, 2, 3, 4, 5].map(i => `<i class="${(n || 0) >= i ? 'si' : ''}"></i>`).join('')}</span>`;
function palabras() {
  abre('Palabras', S.pal.length ? `<input type="search" id="bus" placeholder="Buscar" aria-label="Buscar palabra" ${LIBRE}><label class="c">Tema<select id="fil"><option value="">Todos</option>${[...CAMPOS, CAMPO.propias].filter(c => S.pal.some(w => w.campo === c.id)).map(c => `<option value="${c.id}">${c.n}</option>`).join('')}</select></label><p class="s" style="margin-top:10px!important">Las barras muestran qué tan bien la recuerdan. Toca una palabra para corregirla.</p><ul class="lista" id="li"></ul><button class="ppal" id="mia">Agregar una palabra mía</button><button class="sec" id="gr">Copiar mi lista para el grupo</button><button class="sec" id="mu">Mostrar en pantalla grande</button><button class="sec" id="cop">Copiar como tabla</button><button class="sec" id="csv">Descargar como tabla (.csv)</button>`
    : `<p class="vacio">Tu diccionario se llena con lo que le enseñes a ${esc(S.mascota.nombre)}.</p><button class="ppal" id="mia">Enseñar la primera palabra</button>`);
  $('#mia').onclick = () => preguntar(S.pal.length ? 'nueva' : undefined); if (!S.pal.length) return;
  $('#gr').onclick = e => copia(textoLista(), e.target); $('#mu').onclick = muro;
  const lis = () => { const b = pelada($('#bus').value), c = $('#fil').value, l = S.pal.filter(w => (!c || w.campo === c) && (!b || pelada(w.f + w.es + (w.f2 || '')).includes(b))).sort((a, b) => a.es.localeCompare(b.es, 'es')); $('#li').innerHTML = l.map(w => `<li><button data-w="${esc(w.id)}"><b translate="no">${esc(w.f)}${w.f2 ? `<br><span class="s">${esc(w.f2)}</span>` : ''}</b><span>${esc(w.es)}</span>${barras(w.n)}</button></li>`).join('') || '<li><p style="padding:14px 0;margin:0">No hay palabras con esa búsqueda.</p></li>'; };
  lis(); $('#bus').oninput = $('#fil').onchange = lis; $('#li').onclick = e => { const b = e.target.closest('[data-w]'); if (b) preguntar(b.dataset.w); };
  const fil = [['lengua', 'comunidad', 'palabra', 'otra_forma', 'español', 'tema', 'fuente', 'investigada', 'fecha'], ...S.pal.map(w => [S.lengua, S.lugar, w.f, w.f2 || '', w.es, CAMPO[w.campo]?.n || '', FUENTES.find(f => f[0] === w.q)?.[1] || '', w.inv ? 'sí' : 'no', hoy(w.t)])];
  $('#cop').onclick = e => copia(fil.map(r => r.join('\t')).join('\n'), e.target);
  $('#csv').onclick = async () => { try { await descarga('diccionario.csv', '\ufeff' + fil.map(r => r.map(c => '"' + String(c).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"').join(',')).join('\r\n')); } catch {} };
}

function avances() {
  const n = S.pal.length, inv = S.pal.filter(w => w.inv).length, fi = S.pal.filter(firme).length, me = n < 10 ? 10 : n < 30 ? 30 : 0, dd = Object.values(S.dias).filter(Boolean).length;
  const sem = [...Array(7)].map((_, i) => { const d = ahora() - (6 - i) * DIA; return [new Date(d).toLocaleDateString('es-MX', { weekday: 'narrow' }), S.dias[hoy(d)] || 0]; }), mx = Math.max(3, ...sem.map(s => s[1])), pf = Object.keys(ACCESORIOS).find(a => !abierto(a));
  abre('Avances', `<div class="cifras"><div><b>${n}</b><span>palabras y frases enseñadas</span></div><div><b>${inv}</b><span>investigadas por ti</span></div><div><b>${fi}</b><span>bien aprendidas</span></div></div>
  <h3>${me ? `Le ${me - n === 1 ? 'falta 1 palabra' : `faltan ${me - n} palabras`} para ser ${n < 10 ? 'joven' : 'grande'}` : `${esc(S.mascota.nombre)} ya es grande`}</h3>${me ? `<div class="tira"><i style="width:${n / me * 100}%"></i></div>` : ''}${pf ? `<p class="s" style="margin-top:8px!important">Próximo regalo: ${ACCESORIOS[pf].n.toLowerCase()}, con ${ACCESORIOS[pf].en} palabras.</p>` : ''}
  <h3>Esta semana</h3><div class="sem">${sem.map(([d, k]) => `<div><span>${k || ''}</span><i style="height:${k ? k / mx * 46 + 4 : 2}px"></i><span>${d}</span></div>`).join('')}</div><p class="s" style="margin-top:8px!important">Han aprendido juntos en ${dd} ${dd === 1 ? 'día' : 'días'}.</p>
  <h3>Por tema</h3><div class="camp">${CAMPOS.map(c => { const k = c.p.filter(p => sabe(p[0])).length; return c.act && !k ? '' : `<span>${c.n}</span><div class="tira"><i style="width:${k / c.p.length * 100}%"></i></div><span>${k}/${c.p.length}</span>`; }).join('')}</div>
  ${n ? `<h3>Quién te enseñó</h3><div class="camp">${FUENTES.map(([k, t]) => { const q = S.pal.filter(w => w.q === k).length; return q ? `<span>${t}</span><div class="tira"><i style="width:${q / n * 100}%;background:#e8315f"></i></div><span>${q}</span>` : ''; }).join('')}</div>` : ''}`);
}

function comer() {
  if (duerme()) { cierra(); return habla({ t: 'Zzz…', s: 'Primero hay que despertarlo: tócalo.' }); }
  abre('¿Qué le das de comer?', `<div class="comidas">${COMIDAS.map(c => { const w = sabe(c); return `<button data-c="${c}"><canvas width="12" height="12"></canvas>${w ? `<b translate="no">${esc(w.f)}</b>` : ''}<span>${PISTA[c].es}</span></button>`; }).join('')}</div>`);
  cu.querySelectorAll('[data-c]').forEach(b => { icono(b.firstChild.getContext('2d'), b.dataset.c, 0, 0); b.onclick = () => {
    const c = b.dataset.c; cierra(); if (S.m.comida > 96) return habla({ id: 'ya-comi' });
    suena(300, 260, 300); globo.innerHTML = '<b>Ñam, ñam…</b>'; dicho = Date.now() + 9e3;
    come = { id: c, h: Date.now() + 2400, fin: () => { sumaM('comida', 24); guarda(); mueve('feliz', 1.2); const w = sabe(c); w ? habla(Math.random() < .5 ? { t: w.f, s: w.es } : { id: 'gracias' }) : S.enc.some(e => e.id === c) ? habla({ id: 'gracias' }) : habla({ t: '¿Cómo se llama lo que me diste?', b: ['Responder', () => preguntar(c)] }); } }; }; });
}

/* Repaso: 5 preguntas con las propias palabras del jugador */
function jugar() {
  if (duerme()) { cierra(); return habla({ t: 'Zzz…', s: 'Primero hay que despertarlo: tócalo.' }); }
  if (S.pal.length < 3) { const f = 3 - S.pal.length; abre('Jugar', `<p class="vacio">Para jugar, ${esc(S.mascota.nombre)} necesita saber 3 palabras. ${f === 1 ? 'Falta 1' : 'Faltan ' + f}.</p><button class="ppal" id="ya">Enseñar una palabra</button>`); $('#ya').onclick = () => preguntar(); return; }
  const cola = baraja(S.pal).sort((a, b) => (vence(b) - vence(a)) || (a.n - b.n)).slice(0, 5); let i = 0, ok = 0;
  const ronda = () => {
    if (i >= cola.length) { sumaM('animo', 8 + ok * 6); guarda(); suena(523, 659, 784); abre('Jugar', `<p class="preg">${ok} de ${cola.length}</p><p>${ok === cola.length ? 'Se acordó de todas.' : 'Las que fallaron van a salir más seguido.'}</p><button class="ppal" id="o">Jugar otra vez</button><button class="sec" id="v">Volver con ${esc(S.mascota.nombre)}</button>`); $('#o').onclick = jugar; $('#v').onclick = () => { cierra(); mueve('feliz', 2); habla({ id: ok > 2 ? 'estoy-contento' : 'otra-vez' }); }; return; }
    const w = cola[i], modo = w.n >= 2 && Math.random() < .6 ? 'escribe' : Math.random() < .5 ? 'es' : 'f', otras = k => { const v = new Set([pareja(w[k])]), r = []; for (const o of baraja(S.pal)) { const z = pareja(o[k]); if (!v.has(z) && pareja(o.f) !== pareja(w.f)) { v.add(z); r.push(o); } if (r.length === 3) break; } return r; };
    const fin = (bien, casi, res) => { if (bien) { w.n = Math.min(5, (w.n || 0) + 1); w.sig = ahora() + REPASO[w.n]; ok++; suena(660, 880); } else if (casi) { suena(500, 500); } else { w.n = Math.max(0, (w.n || 0) - 1); w.sig = ahora(); suena(240, 200); } guarda(); const d = document.createElement('div'); d.innerHTML = `<p class="${bien ? '' : 'aviso'}" role="status" style="margin-top:14px!important">${bien ? '¡Así es!' : casi ? 'Casi. Las letras están bien; fíjate en los tonos, acentos o cortes: ' : 'Era: '}${bien ? '' : `<b translate="no">${esc(res)}</b>`}</p><button class="ppal">Seguir</button>`; cu.append(d); const b = d.querySelector('button'); b.onclick = () => { i++; ronda(); }; b.focus(); b.scrollIntoView({ block: 'nearest' }); };
    if (modo === 'escribe') {
      abre(`Jugar: ${i + 1} de ${cola.length}`, `<form id="fr"><p>¿Te acuerdas cómo se dice?</p><p class="preg">${esc(w.es)}</p><input type="text" id="resp" aria-label="Tu respuesta" ${LIBRE}>${teclado()}<button class="ppal" id="rv">Revisar</button></form>`);
      $('#fr').onsubmit = e => { e.preventDefault(); const r = $('#resp'); if (!r.value.trim() || r.readOnly) return; r.readOnly = true; $('#rv').remove(); cu.querySelector('.teclas').remove(); const v = [w.f, w.f2].filter(Boolean); v.some(f => pareja(f) === pareja(r.value)) ? fin(true) : fin(false, v.some(f => pelada(f) && pelada(f) === pelada(r.value)), w.f); };
    } else {
      const k = modo === 'es' ? 'es' : 'f', op = baraja([w, ...otras(k)]);
      abre(`Jugar: ${i + 1} de ${cola.length}`, `<p>${k === 'es' ? '¿Qué quiere decir?' : '¿Cómo se dice?'}</p><p class="preg"${k === 'es' ? ' translate="no"' : ''}>${esc(k === 'es' ? w.f : w.es)}</p><div class="ops">${op.map((o, j) => `<button data-o="${j}">${esc(o[k])}</button>`).join('')}</div>`);
      cu.querySelectorAll('[data-o]').forEach(b => b.onclick = () => { const o = op[b.dataset.o]; cu.querySelectorAll('[data-o]').forEach(z => { z.disabled = true; if (op[z.dataset.o] === w) z.className = 'bien'; }); if (o !== w) b.className = 'mal'; fin(o === w, false, w[k]); });
    }
  }; ronda();
}

function ajustes() {
  const m = S.mascota, tam = etapa();
  abre('Mascota', `<h3 style="margin-top:6px">Modo de aprendizaje</h3><div class="modo" role="radiogroup" aria-label="Modo de aprendizaje">${[['solo', 'Cuidado individual', 'Tú cuidas y enseñas.'], ['clase', 'Cuidar en clase', 'Con actividades de grupo.']].map(([k, n, d]) => `<label><input type="radio" name="modo" value="${k}"${S.modo === k ? ' checked' : ''}><span><b>${n}</b>${d}</span></label>`).join('')}</div>
  <div class="fila"><button class="sec" id="a-gu">Guía</button><button class="sec" id="a-ac">Privacidad y licencia</button></div>
  <h3>Quién juega</h3>${htmlYo()}<h3>Mascota</h3><label class="c">Nombre<input type="text" id="a-n" maxlength="16" spellcheck="false" value="${esc(m.nombre)}"></label>
  <h3>Color</h3><div class="rej" id="g-p">${PALETAS[m.esp].map((p, i) => `<button data-v="${i}" aria-pressed="${i === m.pal}"><canvas width="60" height="62"></canvas>${p.n}</button>`).join('')}</div>
  <h3>Qué lleva puesto</h3><div class="rej" id="g-a">${Object.entries(ACCESORIOS).map(([k, a]) => `<button data-v="${k}" aria-pressed="${k === m.acc}"${abierto(k) ? '' : ' disabled'}><canvas width="60" height="62"></canvas>${a.n}${abierto(k) ? '' : `<br>con ${a.en} palabras`}</button>`).join('')}</div>
  <h3>Color de la consola</h3><div class="rej" id="g-c">${CASCOS.map((c, i) => `<button data-v="${i}" aria-pressed="${i === S.casco}"><i style="background:${c[1]}"></i>${c[0]}</button>`).join('')}</div>
  <h3>Fondo del menú</h3><div class="chips" id="a-x">${[['caras', 'Caritas'], ['geo', 'Rombos'], ['liso', 'Liso']].map(([k, n]) => `<label><input type="radio" name="tex" value="${k}"${S.tex === k ? ' checked' : ''}><span>${n}</span></label>`).join('')}</div>
  <h3>Mi lengua</h3><label class="c">Lengua<input type="text" id="a-l" maxlength="40" spellcheck="false" value="${esc(S.lengua)}"></label><label class="c">Comunidad, si quieres ponerla<input type="text" id="a-u" maxlength="60" spellcheck="false" value="${esc(S.lugar)}"></label><h3>Letras especiales</h3><fieldset style="margin:0"><legend class="s" style="font-weight:400">Prende las que use tu lengua.</legend><div class="chips" id="a-g">${GRUPOS.map(g => `<label><input type="checkbox" value="${g[0]}"${S.tec.g.includes(g[0]) ? ' checked' : ''}><span>${g[1]} <b translate="no">${g[2].split(' ').slice(0, 3).map(k => /^[\u0300-\u036f]/.test(k) ? '◌' + k : k).join(' ')}</b></span></label>`).join('')}</div></fieldset><label class="c">Otras que falten<input type="text" id="a-t" maxlength="160" ${LIBRE} value="${esc(S.tec.x)}"></label><p class="s" style="margin-top:6px!important">Sepáralas con espacios. También sirven grupos, como <span translate="no">ch</span> o <span translate="no">ts</span>.</p>
  <h3>Diccionario de consulta</h3>${htmlDic()}
  <h3>Sonido y respaldo</h3><button class="sec" id="a-s">Sonido: ${S.son ? 'encendido' : 'apagado'}</button><button class="sec" id="a-m">Música de bienvenida: ${mus ? 'encendida' : 'apagada'}</button><button class="sec" id="a-b">Volver a ver la bienvenida</button><button class="sec" id="a-f">Descargar respaldo</button><button class="sec" id="a-r">Copiar respaldo</button><p class="s" style="margin-top:8px!important">Guarda tu mascota y tus palabras. Las listas del grupo no van incluidas.</p>
  <label class="c">Traer un respaldo<input type="file" id="a-i" accept=".json,.txt,application/json,text/plain"></label><label class="c">O pega el texto que copiaste<textarea id="a-p" rows="2" ${LIBRE}></textarea></label><button class="sec" id="a-t2">Recuperar</button><p class="aviso" id="a-e" role="status" hidden></p>
  <p class="s" style="margin-top:12px!important">${conDisco ? 'Tus palabras se guardan en este dispositivo' : 'Este navegador no deja guardar: copia tu respaldo antes de salir'}. No se envían a nadie más.</p>${enWeb ? `${instalada() ? '' : `<p class="s">${consejo()} Si ya empezaste, descarga antes tu respaldo y recupéralo en la aplicación.</p>`}<button class="sec" id="a-c">Compartir el juego</button>` : ''}
  <h3>Para revisar el demo</h3><div class="fila">${/[?&]prueba\b/.test(location.search) ? '<button class="sec" id="d-8">Adelantar 8 horas</button>' : ''}<button class="sec" id="d-t">${S.todo ? 'Quitar regalos de prueba' : 'Desbloquear todo'}</button></div><button class="sec" id="d-x">Empezar de cero</button>`);
  const dib = () => { cu.querySelectorAll('#g-p button').forEach(b => { mini(b.firstChild, sprite(m.esp, +b.dataset.v, tam, 'ninguno', poseDe(.4))); b.setAttribute('aria-pressed', +b.dataset.v === m.pal); }); cu.querySelectorAll('#g-a button').forEach(b => { mini(b.firstChild, sprite(m.esp, m.pal, 'joven', b.dataset.v, poseDe(.4))); b.setAttribute('aria-pressed', b.dataset.v === m.acc); }); cu.querySelectorAll('#g-c button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.v === S.casco)); }; dib();
  conectaYo(); $('#a-gu').onclick = guia; $('#a-ac').onclick = acerca; $('#a-x').onchange = e => { S.tex = e.target.value; textura(); guarda(); }; cu.querySelector('.modo').onchange = e => { S.modo = e.target.value; guarda(); pinta1(); suena(523, 659); };
  const cada = (g, f) => $(g).onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; f(b.dataset.v); guarda(); dib(); suena(600); };
  cada('#g-p', v => m.pal = +v); cada('#g-a', v => m.acc = v); cada('#g-c', v => { S.casco = +v; casco(); });
  const txt = (s, f) => $(s).onchange = e => { f(limpia(e.target.value)); guarda(); pinta1(); };
  txt('#a-n', v => m.nombre = v || m.nombre); txt('#a-l', v => S.lengua = v || S.lengua); txt('#a-u', v => S.lugar = v); $('#a-t').onchange = e => { S.tec.x = e.target.value.trim(); guarda(); }; $('#a-g').onchange = () => { S.tec.g = [...cu.querySelectorAll('#a-g :checked')].map(i => i.value); guarda(); }; conectaDic(ajustes);
  if ($('#a-c')) $('#a-c').onclick = async e => { try { if (navigator.share) return await navigator.share({ title: '¿Cómo se dice?', url: location.href.split('#')[0] }); } catch { return; } copia(location.href.split('#')[0], e.target); };
  $('#a-s').onclick = e => { S.son = S.son ? 0 : 1; guarda(); e.target.textContent = 'Sonido: ' + (S.son ? 'encendido' : 'apagado'); suena(523, 784); };
  $('#a-m').onclick = e => { muestra = mus ? 0 : Date.now() + 6000; ponMus(mus ? 0 : 1); e.target.textContent = 'Música de bienvenida: ' + (mus ? 'encendida' : 'apagada'); setTimeout(musica, 6100); }; $('#a-b').onclick = bienvenida;
  $('#a-r').onclick = e => copia(JSON.stringify(S), e.target);
  $('#a-f').onclick = async () => { try { await descarga(`respaldo-${pelada(m.nombre).replace(/[^a-z]/g, '') || 'mascota'}-${hoy()}.json`, JSON.stringify(S)); } catch {} };
  $('#a-i').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { recupera(await f.text()); } catch { recupera(''); } };
  $('#a-t2').onclick = () => recupera($('#a-p').value);
  const recupera = x => { const a = $('#a-e'); a.hidden = false; try { const o = JSON.parse(x.replace(/^\ufeff/, '')); if (!valido(o)) throw 0; const mod = S.mod; S = sano(o); S.mod = mod; guarda(); cierra(); arranca(); } catch { a.textContent = 'Ese respaldo no está completo o no es de este juego. Descárgalo o cópialo de nuevo.'; a.scrollIntoView({ block: 'nearest' }); } };
  if ($('#d-8')) $('#d-8').onclick = () => { S.off += 8 * HORA; pasa(); guarda(); pinta1(); cierra(); platica(); };
  $('#d-t').onclick = () => { S.todo = S.todo ? 0 : 1; if (!abierto(m.acc)) m.acc = 'ninguno'; guarda(); pinta1(); ajustes(); };
  $('#d-x').onclick = e => { if (!e.target.dataset.s) { e.target.dataset.s = 1; e.target.textContent = 'Toca otra vez: se borra todo, también las listas del grupo y el diccionario'; return; } for (const k of [LLAVE, 'como-se-dice-clase', 'como-se-dice-dic', 'como-se-dice-musica']) try { localStorage.removeItem(k); } catch {} quitaMias(); S = nuevo(); CL = { listas: [], rev: {} }; DIC = indice = null; mus = 0; tareaT = tema = ''; pos = 0; cierra(); $('#inicio').reset(); elegida = 'tlacuache'; arranca(); bienvenida(); };
}
/* ---------- diccionario de consulta (opcional) ---------- */
const lee = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) || d; } catch { return d; } }, escribe = (k, v) => { try { v ? localStorage.setItem(k, JSON.stringify(v)) : localStorage.removeItem(k); return true; } catch { return false; } };
const enWeb = !window.claude && location.protocol === 'https:', instalada = () => matchMedia('(display-mode:standalone)').matches || navigator.standalone;
const esIOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), tactil = matchMedia('(pointer:coarse)').matches;
const consejo = () => esIOS ? 'En iPhone y iPad, Safari puede borrar lo guardado si pasas unos 7 días sin entrar. Para evitarlo, toca Compartir, elige «Agregar a pantalla de inicio» y juega desde ahí.' : 'Para tenerlo como aplicación y abrirlo sin internet, busca en el menú del navegador «Agregar a pantalla de inicio» o «Instalar».';
let DIC = lee('como-se-dice-dic', null), indice = null;
const claveEs = s => pareja(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\(.*?\)/g, '').replace(/^(mi|el|la|los|las|un|una) /, '').trim();
function enDic(es) { if (!DIC) return []; if (!indice) { indice = new Map(); for (const [f, e] of DIC.e) for (const t of e.split(/[,;/]/)) { const k = claveEs(t); if (k) indice.set(k, [...(indice.get(k) || []), f]); } } return [...new Set(es.split(/ o |\//).flatMap(t => indice.get(claveEs(t)) || []))].slice(0, 5); }
function tabla(t) { // CSV o texto con tabuladores, respeta comillas
  t = t.replace(/^\ufeff/, ''); const l0 = t.split('\n', 1)[0], s = ['\t', ';', ','].sort((a, b) => l0.split(b).length - l0.split(a).length)[0], R = []; let r = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"' && !c) q = true; else if (x === s) { r.push(c); c = ''; } else if (x === '\n') { r.push(c); R.push(r); r = []; c = ''; } else if (x !== '\r') c += x; }
  if (c || r.length) { r.push(c); R.push(r); } return R.map(f => f.map(limpia)).filter(f => f.some(Boolean));
}
function cargaDic(n, t) {
  const R = tabla(t); if (!R.length) throw 0; const h = R[0].map(x => claveEs(x)); let a = h.findIndex(x => /^(palabra|forma|lema|entrada|lexema|headword|lx)/.test(x)), b = h.findIndex(x => /^(espanol|glosa|significado|traduccion|definicion|gn|ge)/.test(x)); const cab = a >= 0 && b >= 0; if (!cab) { a = 0; b = 1; }
  const e = R.slice(cab ? 1 : 0).filter(f => f[a] && f[b]).map(f => [f[a], f[b]]).slice(0, 20000); if (!e.length) throw 0;
  DIC = { n, e }; indice = null; return escribe('como-se-dice-dic', DIC);
}
const htmlDic = () => `${DIC ? `<p>«${esc(DIC.n)}», ${DIC.e.length} entradas. Aparece como consulta después de escribir la palabra, no antes.</p><button class="sec" id="dq">Quitar diccionario</button>` : `<p class="s">Opcional. Sirve un archivo .csv o de texto con dos columnas: la palabra y su significado en español.</p>`}<input type="file" id="df" accept=".csv,.tsv,.txt,text/csv,text/plain" aria-label="Elegir archivo de diccionario"><p class="aviso" id="de" role="alert" hidden></p>`;
function conectaDic(otra) {
  const av = m => { $('#de').hidden = false; $('#de').textContent = m; };
  $('#df').onchange = async e => { const a = e.target.files[0]; if (!a) return; try { const ok = cargaDic(a.name.replace(/\.[^.]+$/, ''), await a.text()), y = cu.scrollTop; otra(); cu.scrollTop = y; if (!ok) av('Se cargó, pero es muy grande para guardarse. Habrá que cargarlo cada vez.'); } catch { av('No pude leer dos columnas en ese archivo. Guárdalo como .csv con la palabra y su significado.'); } };
  if ($('#dq')) $('#dq').onclick = () => { DIC = null; indice = null; escribe('como-se-dice-dic', null); const y = cu.scrollTop; otra(); cu.scrollTop = y; };
}

/* ---------- pantalla del grupo ---------- */
let CL = lee('como-se-dice-clase', null) || { listas: [], rev: {} }, vista = 'todas', oculto = false, tema = '', pos = 0, visto = false, relojM;
const guardaCL = () => escribe('como-se-dice-clase', CL), porEs = new Map(Object.values(PISTA).map(p => [pareja(p.es), p]));
const marca = () => S.mascota ? `${S.mascota.nombre} (${(S.mascota.nac || 0).toString(36).slice(-3)})` : '';
const textoLista = () => `¿Cómo se dice? Lista de ${marca()}\n` + S.pal.map(w => `${w.es} = ${w.f}${w.f2 ? ' | ' + w.f2 : ''}`).join('\n');
function leeListas(t) { // una o varias listas pegadas, un renglón por palabra: Elote = forma | otra forma
  let act = null; const L = [];
  for (const l of t.split(/\r?\n/)) { const h = l.match(/Lista de (.+?)\s*$/); if (h) { act = { n: h[1].slice(0, 40), l: [] }; L.push(act); continue; } const i = l.indexOf(' = '); if (i < 1) continue; const es = limpia(l.slice(0, i)).slice(0, 80), [f, f2] = l.slice(i + 3).split(' | ').map(x => limpia(x).slice(0, 120)); if (!es || !f) continue; if (!act) { act = { n: '', l: [] }; L.push(act); } act.l.push([es, f, f2 || '']); }
  return L.filter(x => x.l.length);
}
function juntaTexto(t) { // una lista con el mismo nombre se reemplaza
  let n = 0; for (const x of leeListas(t)) { x.n ||= 'Lista ' + (CL.listas.length + 1); CL.listas = CL.listas.filter(y => y.n !== x.n); CL.listas.push(x); n += x.l.length; } guardaCL(); return n;
}
function reune() {
  const M = new Map(), pon = (es, f) => { if (!f) return; const p = porEs.get(pareja(es)), k = p ? p.id : claveEs(es); if (!M.has(k)) M.set(k, { k, es: p ? p.es : es, campo: p ? p.campo : 'propias', fs: [] }); const x = M.get(k), y = x.fs.find(z => pareja(z.f) === pareja(f)); y ? y.n++ : x.fs.push({ f, n: 1, r: k + '|' + pareja(f) }); };
  const mia = marca(); S.pal.forEach(w => { pon(w.es, w.f); pon(w.es, w.f2); }); CL.listas.forEach(l => { if (l.n !== mia) l.l.forEach(([e, f, g]) => { pon(e, f); pon(e, g); }); });
  const o = [...CAMPOS.map(c => c.id), 'propias']; return [...M.values()].sort((a, b) => o.indexOf(a.campo) - o.indexOf(b.campo) || a.es.localeCompare(b.es, 'es'));
}
const mk = z => `${z.n > 1 ? `<i class="mk" style="font-style:normal">${z.n} veces</i>` : ''}${CL.rev[z.r] ? `<i class="mk ${CL.rev[z.r]}" style="font-style:normal">${CL.rev[z.r] === 'ok' ? 'así se dice' : 'preguntar'}</i>` : ''}`;
function abreMuro(v) { cierra(); vista = v; $('#muro').hidden = false; $('#app').inert = true; clearInterval(relojM); relojM = setInterval(escena, quieto.matches ? 2000 : 100); $('#mc').scrollTop = 0; $('#mc').onclick = null; }
function muro() { abreMuro('todas'); pos = 0; pintaMuro(); escena(); }
function saleMuro() { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); $('#muro').hidden = true; $('#app').inert = false; clearInterval(relojM); if (S.mascota) { pinta1(); platica(); } }
function pintaMuro() {
  const T = reune(), L = T.filter(x => !tema || (tema === '*duda' ? x.fs.some(z => CL.rev[z.r] === 'duda') : x.campo === tema)), c = $('#mc'), una = vista === 'una' && L.length; pos = Math.max(0, Math.min(pos, L.length - 1));
  $('#mb').innerHTML = `<h2>${T.length} ${T.length === 1 ? 'palabra' : 'palabras'}${S.lengua ? ' en ' + esc(S.lengua) : ''}</h2><select id="m-t" aria-label="Tema"><option value="">Todos los temas</option>${[...CAMPOS, CAMPO.propias].filter(k => T.some(x => x.campo === k.id)).map(k => `<option value="${k.id}"${tema === k.id ? ' selected' : ''}>${k.n}</option>`).join('')}<option value="*duda"${tema === '*duda' ? ' selected' : ''}>Por preguntar</option></select>${L.length ? `<button id="m-v">${una ? 'Ver todas' : 'Una por una'}</button><button id="m-o" aria-pressed="${oculto}">Ocultar español</button>` : ''}<button id="m-j">Juntar listas</button>${document.fullscreenEnabled && innerWidth > 700 ? '<button id="m-p">Pantalla completa</button>' : ''}<button id="m-x">Salir</button>`;
  $('#m-t').onchange = e => { tema = e.target.value; pos = 0; pintaMuro(); }; $('#m-j').onclick = juntar; $('#m-x').onclick = saleMuro;
  if ($('#m-p')) $('#m-p').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : $('#muro').requestFullscreen()).catch(() => {});
  if (L.length) { $('#m-v').onclick = () => { vista = una ? 'todas' : 'una'; visto = false; pintaMuro(); }; $('#m-o').onclick = () => { oculto = !oculto; visto = false; pintaMuro(); }; }
  if (!L.length) { c.innerHTML = `<div class="vac">${T.length ? 'No hay palabras en este tema.' : '<p style="margin-top:0"><b>Aquí se juntan las palabras del grupo.</b></p><p style="margin-bottom:0">Cada quien abre Palabras, toca «Copiar mi lista para el grupo» y la manda. Pégalas en «Juntar listas» y aparecen todas aquí.</p>'}</div>`; return; }
  if (!una) { const y = c.scrollTop; c.innerHTML = `<div class="tarj">${L.map((x, i) => `<button data-i="${i}">${x.fs.map(z => `<b translate="no">${esc(z.f)}${mk(z)}</b>`).join('')}<span>${oculto ? '¿Qué quiere decir?' : esc(x.es)}</span></button>`).join('')}</div>`; c.scrollTop = y; c.onclick = e => { const b = e.target.closest('[data-i]'); if (b) { pos = +b.dataset.i; vista = 'una'; visto = false; pintaMuro(); } }; return; }
  c.onclick = null; const x = L[pos], d = enDic(x.es), tapa = oculto && !visto, lar = Math.max(...x.fs.map(z => [...z.f].length));
  c.innerHTML = `<div id="una"><div class="g">${tapa ? '<p class="es"><button id="m-r">Mostrar qué quiere decir</button></p>' : `<p class="es">${esc(x.es)}</p>`}${x.fs.map(z => `<span class="f" translate="no" style="font-size:clamp(30px,${Math.min(13, 95 / lar, 26 / x.fs.length).toFixed(1)}vw,${Math.round(170 / Math.min(3, x.fs.length))}px)">${esc(z.f)}</span><div class="r">${z.n > 1 ? `<span class="mk" style="font-size:16px;padding:12px">${z.n} veces</span>` : ''}<button data-v="ok" data-r="${esc(z.r)}" aria-pressed="${CL.rev[z.r] === 'ok'}">Así se dice</button><button data-v="duda" data-r="${esc(z.r)}" aria-pressed="${CL.rev[z.r] === 'duda'}">Preguntar otra vez</button></div>`).join('')}${x.fs.length > 1 ? '<p class="d">Hay más de una forma. ¿Quién dice cada una, y de dónde es?</p>' : ''}${d.length && !tapa ? `<p class="d">En el diccionario: <b translate="no">${esc(d.join(', '))}</b></p>` : ''}</div><div></div><div class="n"><button id="m-a">Anterior</button><span>${pos + 1} de ${L.length}</span><button id="m-s">Siguiente</button></div></div>`;
  const va = n => { pos = (pos + n + L.length) % L.length; visto = false; pintaMuro(); }; $('#m-a').onclick = () => va(-1); $('#m-s').onclick = () => va(1); if ($('#m-r')) $('#m-r').onclick = () => { visto = true; pintaMuro(); };
  c.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { const r = b.dataset.r, v = b.dataset.v; if (CL.rev[r] === v) delete CL.rev[r]; else CL.rev[r] = v; guardaCL(); const y = c.scrollTop; pintaMuro(); c.scrollTop = y; });
}
document.addEventListener('keydown', e => { if ($('#muro').hidden || hoja.open || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return; if (e.key === 'Escape' && !document.fullscreenElement) return saleMuro(); if (vista !== 'una') return; if (e.key === 'ArrowRight') $('#m-s')?.click(); else if (e.key === 'ArrowLeft') $('#m-a')?.click(); });
let hablaM = 0; const fd = $('#fondo'), fx = fd.getContext('2d'), fb = document.createElement('canvas'); let fk = '';
function escena() { // paisaje proyectado; en «una por una» la mascota acompaña
  const w = innerWidth, h = innerHeight, e = Math.max(2, Math.floor(Math.min(w / 126, h / 112))), a = Math.ceil(w / e), b = Math.ceil(h / e), H0 = hora(), k = [a, b, Math.floor(H0 * 12)].join();
  if (k !== fk) { fk = k; fd.width = fb.width = a; fd.height = fb.height = b; fd.style.width = a * e + 'px'; fd.style.height = b * e + 'px'; paisaje(fb.getContext('2d'), a, b, H0); } fx.drawImage(fb, 0, 0); if (vista === 'todas') return;
  const m = S.mascota || { esp: 'tlacuache', pal: 0, acc: 'ninguno' }, t = quieto.matches ? .4 : performance.now() / 1000; pinta(fx, sprite(m.esp, m.pal, S.mascota ? etapa() : 'grande', m.acc, poseDe(t, hablaM > Date.now() ? { habla: 1 } : {})), Math.round(a * .22) - GX, Math.round(b * .95) - GY);
  if (vista === 'act' && S.yo && a > 100) pinta(fx, persona(S.yo.g, S.yo.r, t, { saluda: hablaM > Date.now() }), Math.round(a * .82) - GX, Math.round(b * .95) - GY);
}
function juntar() {
  abre('Juntar listas', `<p>Pega aquí las listas que te mandaron. Puedes pegar varias juntas.</p><textarea id="jt" rows="5" aria-label="Listas" ${LIBRE}></textarea><p class="aviso" id="je" role="status" hidden></p><button class="ppal" id="jb">Agregar al grupo</button>
  ${CL.listas.length ? `<h3>Listas del grupo</h3><ul class="lista">${CL.listas.map((l, i) => `<li class="enc"><b>${esc(l.n)}</b><button data-q="${i}">Quitar</button><p class="s">${l.l.length} ${l.l.length === 1 ? 'palabra' : 'palabras'}</p></li>`).join('')}</ul>` : ''}<h3>Diccionario de consulta</h3>${htmlDic()}<p class="s" style="margin-top:14px!important">Todo se queda en este dispositivo.</p>`);
  $('#jb').onclick = () => { const n = juntaTexto($('#jt').value); if (n) { juntar(); } $('#je').hidden = false; $('#je').textContent = n ? `Listo: ${n} ${n === 1 ? 'palabra' : 'palabras'}.` : 'No encontré palabras. Cada renglón debe ir así: Elote = palabra'; pintaMuro(); };
  cu.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { CL.listas.splice(+b.dataset.q, 1); guardaCL(); juntar(); pintaMuro(); }); conectaDic(() => { juntar(); pintaMuro(); });
}
/* ---------- quién juega ---------- */
const htmlYo = () => `<div class="esp dosesp" id="y-g" role="radiogroup" aria-label="Quién juega">${tarjYo('yg', S.yo?.g)}</div><label class="c">Tu nombre o apodo<input type="text" id="y-n" maxlength="16" autocomplete="off" spellcheck="false" value="${esc(S.yo?.n || '')}"></label><div class="chips" id="y-r">${ROPA.map((r, i) => `<label><input type="radio" name="yr" value="${i}"${(S.yo?.r || 0) === i ? ' checked' : ''}><span>${r.n}</span></label>`).join('')}</div>`;
function conectaYo() { const pon = () => { S.yo = { g: cu.querySelector('[name=yg]:checked')?.value || S.yo?.g || 'chica', n: limpia($('#y-n').value), r: +cu.querySelector('[name=yr]:checked').value }; guarda(); pintaYo(cu, S.yo.r); }; pintaYo(cu, S.yo?.r || 0); $('#y-g').onchange = $('#y-n').onchange = $('#y-r').onchange = pon; return pon; }
function quien() { abre('¿Quién eres?', `${htmlYo()}<p class="s" style="margin-top:10px!important">El nombre es opcional y puede ser un apodo.</p><button class="ppal" id="y-ok">Listo</button>`); const pon = conectaYo(); $('#y-ok').onclick = () => { pon(); cierra(); mueve('feliz', 2.5); habla({ id: 'mucho-gusto', nom: 1 }); }; }

/* ---------- bienvenida, guía y avisos ---------- */
const parr = l => l.map(p => `<p>${esc(p)}</p>`).join('');
let mus = lee('como-se-dice-musica', 0), enBi = false, muestra = 0, banda = null; // música: apagada al inicio; solo suena en la bienvenida
const textoMus = () => 'Música: ' + (mus ? 'encendida' : 'apagada');
function musica() {
  const si = mus && !document.hidden && (!S.mascota || enBi || muestra > Date.now()); if (!si) { if (banda) { const b = banda; banda = null; clearInterval(b.r); try { b.g.gain.setTargetAtTime(0, ac.currentTime, .08); setTimeout(() => b.g.disconnect(), 600); } catch {} } return; }
  if (banda) { ac.resume(); return; }
  try { audio(); const g = ac.createGain(); g.connect(ac.destination); banda = { g, i: 0, t: 0 }; const b = banda, da = () => { if (ac.state !== 'running') return; if (b.t < ac.currentTime) b.t = ac.currentTime + .08; if (b.t < ac.currentTime + 1.2) b.t = seccion(ac, g, MUSICA.orden[b.i++ % MUSICA.orden.length], b.t); }; b.r = setInterval(da, 250); da(); } catch {}
}
const ponMus = v => { mus = v; escribe('como-se-dice-musica', v); musica(); };
document.addEventListener('pointerdown', () => { if (mus) musica(); }); document.addEventListener('visibilitychange', musica); hoja.addEventListener('close', () => { enBi = false; muestra = 0; musica(); });
function bienvenida() {
  const M = S.mascota, mio = !!M;
  abre(mio ? '¡Hola otra vez!' : BIENVENIDA.t, `<div class="bien"><canvas id="bi" width="150" height="62"></canvas></div><p class="preg" style="font-size:24px">${mio ? esc(M.nombre) + ' te está esperando.' : esc(BIENVENIDA.l)}</p>${mio ? '' : `${enWeb && tactil && !instalada() ? `<p class="aviso" style="margin-top:0!important"><b>Antes de empezar.</b> ${consejo()}</p>` : ''}<ul class="bl">${BIENVENIDA.p.map(([i, x]) => `<li><canvas data-ic="${i}" width="12" height="12"></canvas><span>${esc(x)}</span></li>`).join('')}</ul>`}<div class="pie"><button class="sec" id="bi-m" aria-pressed="${!!mus}">${textoMus()}</button><button class="ppal" id="bi-s">${mio ? 'Entrar' : 'Conocerlo'}</button></div><p class="s" style="margin-top:12px!important">Es un demo. El juego no recaba datos.</p><div class="fila"><button class="lig" id="bi-g">Guía</button><button class="lig" id="bi-a">Privacidad y licencia</button></div>`);
  const x = $('#bi').getContext('2d'), L = mio ? [[M.esp, 75]] : [['tlacuache', 24], ['ajolote', 78], ['jaguar', 128]]; L.forEach(([e, X], i) => pinta(x, sprite(e, mio ? M.pal : 0, mio ? etapa() : 'joven', mio ? M.acc : 'ninguno', poseDe(.4 + i)), X - GX, 60 - GY));
  cu.querySelectorAll('[data-ic]').forEach(c => icono(c.getContext('2d'), c.dataset.ic, 0, 0)); $('#bi-s').onclick = cierra; $('#bi-g').onclick = guia; $('#bi-a').onclick = acerca;
  enBi = true; $('#bi-m').onclick = e => { ponMus(mus ? 0 : 1); e.target.textContent = textoMus(); e.target.setAttribute('aria-pressed', !!mus); }; musica();
}
function guia() {
  abre('Guía', `${GUIA.map(([t, l], i) => `<details${i ? '' : ' open'}><summary>${esc(t)}</summary>${parr(l)}</details>`).join('')}<details><summary>Actividades para la clase</summary>${ACTIVIDADES.map(a => `<h3>${esc(a.n)}</h3><p>${esc(a.d)} <span class="s">${esc(a.t)}.</span></p><ol>${a.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol>`).join('')}</details><button class="sec" id="g-a">Privacidad y licencia</button>`); $('#g-a').onclick = acerca;
}
function acerca() { abre('Acerca del juego', `<h3 style="margin-top:0">Hecho por</h3><p>${esc(AUTOR.n)}. En GitHub: <a href="${AUTOR.r}" target="_blank" rel="noopener">${esc(AUTOR.u)}</a></p>` + ACERCA.map(([t, l]) => `<h3>${esc(t)}</h3>${parr(l)}`).join('')); }
$('#b-guia').onclick = guia; $('#i-guia').onclick = guia; $('#i-acerca').onclick = acerca;

/* ---------- actividades en clase ---------- */
const mc = $('#mc'), que = s => mc.querySelector(s);
const tecN = x => x.replace('{n}', S.yo?.n || '…').replace('{a}', S.yo?.g === 'chico' ? 'amigo' : 'amiga').replace('{l}', S.lugar || 'mi pueblo');
function acto(t, html, atras = actividades) {
  abreMuro('act'); $('#mb').innerHTML = `<h2>${esc(t)}</h2>${atras ? `<button id="m-b">${atras === actividades ? 'Actividades' : 'Atrás'}</button>` : ''}${document.fullscreenEnabled && innerWidth > 700 ? '<button id="m-p">Pantalla completa</button>' : ''}<button id="m-x">Salir</button>`;
  mc.innerHTML = `<div class="act">${html}</div>`; $('#m-x').onclick = saleMuro; if (atras) $('#m-b').onclick = () => atras(); if ($('#m-p')) $('#m-p').onclick = () => (document.fullscreenElement ? document.exitFullscreen() : $('#muro').requestFullscreen()).catch(() => {}); escena();
}
const dice = (f, es, seg = 2500) => { hablaM = Date.now() + seg; return `<p class="grande" translate="no" style="font-size:clamp(30px,${Math.max(3.4, Math.min(9, 120 / [...f].length)).toFixed(1)}vw,96px)">${esc(f)}</p>${es ? `<p class="es2">${esc(es)}</p>` : ''}`; };
const avisoA = m => { const a = que('#aa'); a.hidden = false; a.textContent = m; a.scrollIntoView({ block: 'nearest' }); };
const AV = '<p class="aviso" id="aa" role="alert" hidden></p>';
function actividades() {
  acto('Actividades', `<div class="tarj2">${ACTIVIDADES.map(a => `<button data-a="${a.id}">${a.g ? `<i>${esc(a.g)}</i>` : ''}<b>${esc(a.n)}</b><span>${esc(a.d)}</span></button>`).join('')}<button data-a="muro"><b>Pantalla del grupo</b><span>Todas las palabras juntas, para proyectar y revisar.</span></button></div>`, null);
  mc.querySelectorAll('[data-a]').forEach(b => b.onclick = () => b.dataset.a === 'muro' ? muro() : portada(b.dataset.a));
}
const INICIA = { presenta: () => S.pres.filter(f => f?.f).length >= 3 ? presentar(0) : frase(0), engrupo: engrupo, buscar: buscar, significa: significa, recado: recado };
function portada(id) {
  const a = ACTIVIDADES.find(x => x.id === id);
  acto(a.n, `<div class="g"><p class="lema">${esc(a.d)}</p><ol>${a.pasos.map(p => `<li>${esc(p)}</li>`).join('')}</ol><p class="s2">Tiempo: ${esc(a.t)}. Con ayuda de una persona adulta.</p><button class="ppal" id="va">Empezar</button></div>`); que('#va').onclick = INICIA[id];
}

// 1. La mascota presenta a quien juega
function frase(i) {
  const [q, d] = PRESENTA[i], g = S.pres[i] || {}, hechas = () => S.pres.filter(f => f?.f).length;
  acto(`Frase ${i + 1} de ${PRESENTA.length}`, `<form class="g" autocomplete="off"><p class="lema">${esc(q)}</p><label class="c">En español<input type="text" id="p-e" maxlength="90" value="${esc(g.es || tecN(d))}"></label><label class="c">En ${esc(S.lengua)}<input type="text" id="p-f" maxlength="160" ${LIBRE} value="${esc(g.f || '')}"></label>${teclado()}${AV}<div class="fila">${i ? '<button type="button" class="sec" id="p-a">Anterior</button>' : ''}<button class="ppal">${i < PRESENTA.length - 1 ? 'Siguiente' : 'Presentar'}</button></div></form>`, () => portada('presenta'));
  const g1 = () => { S.pres[i] = { es: limpia(que('#p-e').value) || tecN(d), f: limpia(que('#p-f').value) }; for (let j = 0; j < i; j++) S.pres[j] ||= { es: '', f: '' }; guarda(); };
  que('form').onsubmit = e => { e.preventDefault(); g1(); if (i < PRESENTA.length - 1) return frase(i + 1); hechas() >= 3 ? presentar(0) : avisoA('Escribe por lo menos 3 frases para que te pueda presentar.'); }; if (i) que('#p-a').onclick = () => { g1(); frase(i - 1); };
}
let sinEs = false;
function presentar(i) {
  const L = S.pres.filter(f => f?.f), fin = i >= L.length;
  acto(S.yo?.n ? 'Presentación de ' + S.yo.n : 'Presentación', fin ? `<div class="g"><p class="lema">¡Listo! ${esc(S.mascota.nombre)} terminó de presentarte.</p><button class="ppal" id="s">Otra vez</button><button class="sec" id="c">Corregir las frases</button></div>` : `<div class="g">${dice(L[i].f, sinEs ? '' : L[i].es, 2200 + L[i].f.length * 40)}<div class="fila"><button class="sec" id="h">${sinEs ? 'Mostrar español' : 'Ocultar español'}</button><button class="ppal" id="s">Siguiente</button></div></div>`, () => portada('presenta'));
  suena(440, 520); que('#s').onclick = () => presentar(fin ? 0 : i + 1); if (que('#h')) que('#h').onclick = () => { sinEs = !sinEs; presentar(i); }; if (que('#c')) que('#c').onclick = () => frase(0);
}

// 2. Enseñar en grupo: turnos con una pantalla, o intercambio entre teléfonos
function engrupo() {
  acto('Enséñale en grupo', `<div class="tarj2 dosc"><button id="u"><b>Una sola pantalla</b><span>Los equipos se turnan. Sirve con proyector, computadora o un teléfono.</span></button><button id="v"><b>Cada quien con su teléfono</b><span>Intercambian listas y cada mascota aprende de las demás.</span></button></div>`, () => portada('engrupo'));
  que('#u').onclick = () => {
    const op = (n, l, d) => `<fieldset><legend>${n}</legend><div class="chips">${l.map(k => `<label><input type="radio" name="${d[0]}" value="${k}"${k === d[1] ? ' checked' : ''}><span>${k}</span></label>`).join('')}</div></fieldset>`;
    acto('Una sola pantalla', `<form class="g">${op('¿Cuántos equipos?', [2, 3, 4, 5, 6], ['eq', 3])}${op('¿Cuántas palabras?', [5, 10, 15], ['np', 5])}${AV}<button class="ppal">Empezar</button></form>`, engrupo);
    que('form').onsubmit = e => { e.preventDefault(); const eq = +que('[name=eq]:checked').value, n = +que('[name=np]:checked').value, ids = varias(n); if (!ids.length) return avisoA('La mascota ya sabe todas las palabras de la lista.'); turno({ eq, ids, i: 0, si: 0, no: [] }); }; };
  que('#v').onclick = trueque;
}
function varias(n) { const F = baraja(CAMPOS.filter(c => !c.act)).map(c => c.p.map(p => p[0]).filter(libre)), r = []; for (let j = 0; r.length < n && F.some(f => f.length > j); j++) for (const f of F) if (f[j] && r.length < n) r.push(f[j]); return r; } // una de cada tema, por turnos
function turno(R) {
  if (R.i >= R.ids.length) { guarda(); suena(523, 659, 784); acto('Terminó la ronda', `<div class="g"><p class="lema">Entre todos le enseñaron ${R.si} ${R.si === 1 ? 'palabra' : 'palabras'} a ${esc(S.mascota.nombre)}.</p>${R.no.length ? `<p>Quedaron en Encargos para investigar: ${R.no.map(x => esc(PISTA[x].es)).join(', ')}.</p>` : ''}<button class="ppal" id="m">Ver la pantalla del grupo</button>${R.no.length ? '<button class="sec" id="c">Copiar las que faltan</button>' : ''}<button class="sec" id="o">Otra ronda</button></div>`); que('#m').onclick = muro; que('#o').onclick = engrupo; if (que('#c')) que('#c').onclick = e => copia(`¿Cómo se dicen en ${S.lengua}?\n` + R.no.map(x => '- ' + PISTA[x].es + ': ').join('\n'), e.target); return; }
  const id = R.ids[R.i], p = PISTA[id], sig = () => { R.i++; turno(R); }; hablaM = Date.now() + 1800;
  const pon = (otra) => {
    acto(otra ? 'Todos los equipos' : `Le toca al equipo ${R.i % R.eq + 1}`, `<form class="g" autocomplete="off"><p class="s2">Palabra ${R.i + 1} de ${R.ids.length}</p><p class="lema">${otra ? '¿Alguien lo dice de otra forma?' : '¿Cómo se dice?'}</p><p class="grande" style="font-size:clamp(32px,6vw,84px)">${esc(p.es)}</p>${otra ? `<p class="es2" translate="no">${esc(formasDe(id).join(' · '))}</p>` : p.nota ? `<p class="s2">${esc(p.nota)}</p>` : ''}<input type="text" id="t-f" maxlength="120" aria-label="Respuesta del equipo" ${LIBRE}>${teclado()}${AV}<div class="fila">${otra ? '<button type="button" class="sec" id="t-n">Siguiente palabra</button><button class="ppal">Agregar</button>' : '<button type="button" class="sec" id="t-n">Nadie la sabe</button><button class="ppal">Enseñar</button>'}</div></form>`, engrupo);
    que('form').onsubmit = e => { e.preventDefault(); const f = limpia(que('#t-f').value); if (!f) return avisoA('Falta escribir la palabra.'); if (otra && formasDe(id).some(x => pareja(x) === pareja(f))) return avisoA('Esa forma ya está anotada.'); if (!otra) { apunta({ id, es: p.es, f, f2: '', q: 'amigo', campo: p.campo, inv: 0 }); S.m.curio = Math.min(100, S.m.curio + 12); S.m.animo = Math.min(100, S.m.animo + 6); R.si++; } else otraForma(id, f); guarda(); suena(523, 659, 784); pon((otra || 0) + 1); };
    que('#t-n').onclick = () => { if (!otra) { if (!S.enc.some(x => x.id === id)) S.enc.push({ id, t: ahora() }); R.no.push(id); } sig(); };
  }; pon(0);
}
const NG = 'Nuestro grupo', formasDe = id => reune().find(x => x.k === id)?.fs.map(z => z.f) || [];
function otraForma(id, f) { const w = sabe(id); if (w && !w.f2) { w.f2 = f; return; } let g = CL.listas.find(l => l.n === NG); if (!g) CL.listas.push(g = { n: NG, l: [] }); g.l.push([PISTA[id].es, f, '']); guardaCL(); }
function trueque() {
  acto('Cada quien con su teléfono', `<div class="g"><ol><li>Copia tu lista y mándasela a un amigo.</li><li>Pega aquí la lista que te mandó.</li><li>Tu mascota aprende las que no sabía.</li></ol><button class="sec" id="q-c"${S.pal.length ? '' : ' disabled'}>${S.pal.length ? 'Copiar mi lista' : 'Aún no tienes palabras para compartir'}</button><label class="c">Lista de tu amigo<textarea id="q-t" rows="4" ${LIBRE}></textarea></label>${AV}<button class="ppal" id="q-a">Que las aprenda</button></div>`, engrupo);
  que('#q-c').onclick = e => copia(textoLista(), e.target);
  que('#q-a').onclick = () => {
    const L = leeListas(que('#q-t').value); let n = 0, ya = 0, d = 0;
    for (const l of L) for (const [es, f, f2] of l.l) { const p = porEs.get(pareja(es)), w = p ? sabe(p.id) : S.pal.find(x => claveEs(x.es) === claveEs(es)); if (!w) { apunta({ id: p ? p.id : 'x' + Date.now().toString(36) + n, es: p ? p.es : es, f, f2, q: 'amigo', campo: p ? p.campo : 'propias', inv: 0 }); n++; } else if ([w.f, w.f2].some(x => x && pareja(x) === pareja(f))) ya++; else { d++; w.f2 ||= f; } }
    if (n) { sumaM('curio', 20); sumaM('animo', 10); hablaM = Date.now() + 2000; suena(523, 659, 784); } guarda(); if (L.length) que('#q-t').value = '';
    avisoA(L.length ? `Aprendió ${n}. Ya sabía ${ya}.${d ? ` ${d === 1 ? 'Una se dice distinto' : d + ' se dicen distinto'}: comparen en Palabras.` : ''}` : 'No encontré palabras. Pega el mensaje completo, tal como te llegó.');
  };
}

// 3. Tarea de palabras: las escribe quien enseña; las sugerencias son opcionales
let tareaT = '';
const leeTarea = t => { let L = t.split(/\r?\n/); const v = L.filter(l => /^\s*[-•*]\s*\S/.test(l)); if (v.length) L = v; return [...new Map(L.reverse().map(l => limpia(l.replace(/^\s*[-•*]\s*/, '').replace(/[:=]\s*$/, '')).slice(0, 60)).filter(Boolean).map(x => [pareja(x), x])).values()].reverse().slice(0, 20); };
const idDe = es => { const p = porEs.get(pareja(es)); if (p) return p.id; let id = Object.keys(S.mias).find(k => pareja(S.mias[k]) === pareja(es)); if (!id) { id = 'm' + Date.now().toString(36) + Object.keys(S.mias).length; S.mias[id] = es; PISTA[id] = { id, es, campo: 'raras' }; } return id; };
const textoTarea = L => `Tarea: ¿cómo se dicen en ${S.lengua}?\n${CAMPO.raras.q}\n` + L.map(x => '- ' + x + ': ').join('\n');
function buscar() {
  acto('Buscar las palabras', `<form class="g"><label class="c" style="margin-top:0">Palabras de la tarea, una por renglón<textarea id="b-t" rows="5" autocomplete="off">${esc(tareaT)}</textarea></label><p class="s2">Las escribe la profesora o el profesor. Si te mandaron la tarea en un mensaje, pégalo completo.</p><fieldset><legend>Sugerencias, si hacen falta</legend><div class="chips sug" id="b-s"></div></fieldset><button type="button" class="lig" id="b-o">Ver otras</button>${AV}<div class="fila"><button type="button" class="sec" id="b-c">Copiar para mandarla</button><button class="ppal">Guardar en Encargos</button></div></form>`, S.modo === 'clase' ? () => portada('buscar') : saleMuro);
  const T = que('#b-t'), sug = () => { const ya = new Set(leeTarea(T.value).map(pareja)); que('#b-s').innerHTML = baraja(CAMPO.raras.p).filter(p => libre(p[0]) && !ya.has(pareja(p[1]))).slice(0, 6).map(p => `<button type="button" data-g="${p[0]}">${esc(p[1])}</button>`).join(''); }; sug();
  T.oninput = () => tareaT = T.value; que('#b-o').onclick = sug; que('#b-s').onclick = e => { const b = e.target.closest('[data-g]'); if (!b) return; T.value = (T.value.trim() ? T.value.trimEnd() + '\n' : '') + PISTA[b.dataset.g].es; tareaT = T.value; b.remove(); if (!que('#b-s').children.length) sug(); };
  const L = () => { const l = leeTarea(T.value); if (!l.length) avisoA('Escribe por lo menos una palabra.'); return l; };
  que('#b-c').onclick = e => { const l = L(); if (l.length) copia(textoTarea(l), e.target); };
  que('form').onsubmit = e => {
    e.preventDefault(); const l = L(); if (!l.length) return; const ids = l.map(idDe), van = ids.filter(id => !sabe(id)), ya = ids.length - van.length; van.forEach(id => { if (!S.enc.some(x => x.id === id)) S.enc.push({ id, t: ahora() }); }); tareaT = ''; guarda(); suena(440, 550, 660);
    acto('A preguntar', `<div class="g"><p class="lema">${van.length ? 'Quedaron en Encargos.' : 'Tu mascota ya sabe todas.'}</p>${van.length ? `<p>${esc(CAMPO.raras.q)}</p><ul>${van.map(x => `<li>${esc(PISTA[x].es)}</li>`).join('')}</ul>` : ''}${ya && van.length ? `<p class="s2">${ya === 1 ? 'Una ya la sabía' : ya + ' ya las sabía'}.</p>` : ''}<button class="ppal" id="c">Listo</button></div>`, S.modo === 'clase' ? actividades : saleMuro); que('#c').onclick = () => { saleMuro(); if (van.length) encargos(); };
  };
}

// 4. Definir sin español
const ESP = new Set('el los las del que es son para con una unos por como cuando donde muy pero sirve tiene hay está están porque también se lo su'.split(' '));
function significa() {
  acto('¿Qué significa?', `<form class="g" autocomplete="off"><label class="c">Palabra que ya conocen<input type="text" id="s-f" maxlength="80" list="s-l" ${LIBRE}><datalist id="s-l">${S.pal.map(w => `<option value="${esc(w.f)}">${esc(w.es)}</option>`).join('')}</datalist></label><label class="c">Explíquenla solo en ${esc(S.lengua)}<textarea id="s-d" rows="3" maxlength="400" ${LIBRE}></textarea></label><p class="s2">Ideas: ¿cómo es?, ¿de qué color?, ¿para qué sirve?, ¿dónde está?, ¿quién la usa?</p>${teclado()}${AV}<button class="ppal">Guardar</button>${S.defs.length ? `<button type="button" class="sec" id="s-j">Adivinar (${S.defs.length})</button>` : ''}</form>`, () => portada('significa')); let visto1 = '';
  que('form').onsubmit = e => { e.preventDefault(); const f = limpia(que('#s-f').value), d = limpia(que('#s-d').value); if (!f || !d) return avisoA('Faltan la palabra o la explicación.'); const pal = d.toLowerCase().split(/[^\p{L}\p{M}ꞌ']+/u); if (pal.some(x => x && pareja(x) === pareja(f))) return avisoA('La explicación dice la palabra. Busquen otra manera, para que el grupo pueda adivinar.');
    const h = [...new Set(pal.filter(x => ESP.has(x)))]; if (h.length > 1 && visto1 !== d) { visto1 = d; return avisoA(`Parece que hay español: ${h.slice(0, 4).join(', ')}. ¿Se puede decir en su lengua? Si así se dice, guarden otra vez.`); }
    const w = S.pal.find(x => pareja(x.f) === pareja(f)); S.defs.push({ f, es: w?.es || '', d, t: ahora() }); sumaM('curio', 15); guarda(); suena(523, 659, 784); adivina(S.defs.length - 1); };
  if (que('#s-j')) que('#s-j').onclick = () => adivina(0);
}
function adivina(i, ve) {
  const x = S.defs[i]; if (!x) return significa(); acto(`Adivinar: ${i + 1} de ${S.defs.length}`, `<div class="g">${dice(x.d, '', 3000)}${ve ? `<p class="lema" translate="no">${esc(x.f)}</p>${x.es ? `<p class="es2">${esc(x.es)}</p>` : ''}` : ''}<div class="fila">${ve ? '' : '<button class="ppal" id="v">Mostrar la palabra</button>'}${S.defs.length > 1 ? '<button class="sec" id="s">Siguiente</button>' : ''}</div><div class="fila"><button class="lig" id="o">Explicar otra</button><button class="lig" id="q">Borrar esta</button></div></div>`, () => portada('significa'));
  if (que('#v')) que('#v').onclick = () => adivina(i, true); if (que('#s')) que('#s').onclick = () => adivina((i + 1) % S.defs.length); que('#o').onclick = significa; que('#q').onclick = e => { if (!e.target.dataset.s) { e.target.dataset.s = 1; e.target.textContent = 'Toca otra vez para borrarla'; return; } S.defs.splice(i, 1); guarda(); adivina(Math.max(0, i - 1)); };
}

// 5. Recados
function recado() {
  acto('Tomemos un recado', `<div class="tarj2 dosc">${RECADOS.map(r => `<button data-r="${r.id}"><b>${esc(r.n)}</b></button>`).join('')}</div>${S.rec.length ? `<div class="g" style="margin-top:22px"><p class="lema">Recados guardados</p><ul class="lista">${S.rec.map((r, i) => `<li class="enc"><b translate="no">${esc(r.l.join(' '))}</b><button data-v="${i}">Ver</button><p class="s">${r.ok ? 'Ya se dio.' : 'Falta darlo.'}</p></li>`).reverse().join('')}</ul></div>` : ''}`, () => portada('recado'));
  mc.querySelectorAll('[data-r]').forEach(b => b.onclick = () => dicta(RECADOS.find(r => r.id === b.dataset.r))); mc.querySelectorAll('[data-v]').forEach(b => b.onclick = () => repite(+b.dataset.v));
}
function dicta(r) {
  acto(r.n, `<form class="g" autocomplete="off"><p class="lema">Díctale el recado en ${esc(S.lengua)}</p>${r.c.map((q, i) => `<label class="c">${esc(q)}<input type="text" id="r${i}" maxlength="120" ${LIBRE}></label>`).join('')}${teclado()}${AV}<button class="ppal">Que lo repita</button></form>`, recado);
  que('form').onsubmit = e => { e.preventDefault(); const l = r.c.map((_, i) => limpia(que('#r' + i).value)).filter(Boolean); if (l.length < 2) return avisoA('Escribe por lo menos dos partes del recado.'); S.rec.push({ k: r.id, l, t: ahora(), ok: 0 }); sumaM('animo', 10); guarda(); suena(440, 520, 440); repite(S.rec.length - 1); };
}
function repite(i) {
  const r = S.rec[i]; if (!r) return recado(); acto('Recado', `<div class="g">${dice(r.l.join(' '), '', 1500 + r.l.join(' ').length * 60)}<p class="s2">${r.ok ? 'Este recado ya se dio.' : `${esc(S.mascota.nombre)} te lo va a recordar cuando abras el juego.`}</p><div class="fila"><button class="sec" id="c">Copiar</button><button class="ppal" id="k">${r.ok ? 'Falta darlo' : 'Ya lo di'}</button></div><div class="fila"><button class="lig" id="o">Otra vez</button><button class="lig" id="q">Borrar recado</button></div></div>`, recado);
  que('#c').onclick = e => copia(r.l.join('\n'), e.target); que('#k').onclick = () => { r.ok = r.ok ? 0 : 1; guarda(); recado(); }; que('#o').onclick = () => repite(i); que('#q').onclick = () => { S.rec.splice(i, 1); guarda(); recado(); };
}
$('#b-clase').onclick = actividades;
$('#i-muro').onclick = muro;
if (enWeb) { navigator.storage?.persist?.().catch(() => {}); navigator.serviceWorker?.register('sw.js').catch(() => {}); }
$('#b-comer').onclick = comer; $('#b-ensenar').onclick = () => preguntar(S.borr && S.borr.f && (S.borr.id === 'nueva' || !sabe(S.borr.id)) ? S.borr.id : undefined); $('#b-jugar').onclick = jugar;
$('#nav').onclick = e => { const b = e.target.closest('[data-h]'); if (b) ({ encargos: () => encargos(), palabras, avances, ajustes })[b.dataset.h](); };
window.__juego = { get banda() { return banda ? ac.state : 'callada'; }, get mus() { return mus; }, get CL() { return CL; }, reune, juntaTexto, cargaDic, enDic, get S() { return S; }, set S(v) { S = v; } , pasa, siguiente, aprende, arranca, guarda };
arranca(); if (!S.mascota || mus) bienvenida(); requestAnimationFrame(cuadro);
}
