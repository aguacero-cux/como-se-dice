/* musica.js — música de la bienvenida, en 6/8, escrita para este juego (MIT). No es arreglo de ninguna pieza existente.
   Para cambiarla: cada nota va como NOTA:duración, en octavos; «r» es silencio y | separa compases (se ignora).
   Todas las voces de una sección deben durar lo mismo. */
const MUSICA = {
  octavo: .185, orden: ['A', 'A', 'B', 'A'],
  A: {
    canto: 'D5:1 G5:1 B5:1 A5:1 G5:2 | F#5:2 A5:2 C6:2 | B5:1 A5:1 F#5:1 D5:3 | G5:2 A5:1 B5:3 | D6:1 B5:1 G5:1 B5:1 D6:2 | E6:2 C6:2 G5:2 | A5:1 B5:1 C6:1 A5:1 F#5:2 | G5:4 r:2',
    segunda: 'r:1 B4:1 D5:1 r:1 B4:1 D5:1 | r:1 C5:1 D5:1 r:1 C5:1 D5:1 | r:1 C5:1 D5:1 r:1 C5:1 D5:1 | r:1 B4:1 D5:1 r:1 B4:1 D5:1 | r:1 B4:1 D5:1 r:1 B4:1 D5:1 | r:1 C5:1 E5:1 r:1 C5:1 E5:1 | r:1 C5:1 D5:1 r:1 C5:1 D5:1 | r:1 B4:1 D5:1 B4:2 r:1',
    bajo: 'G2:2 D3:2 G2:2 | D2:2 A2:2 D3:2 | D2:2 A2:2 D3:2 | G2:2 D3:2 G2:2 | G2:2 B2:2 D3:2 | C3:2 G2:2 C3:2 | D3:2 A2:2 D2:2 | G2:3 D2:2 r:1'
  },
  B: {
    canto: 'E5:1 G5:1 C6:1 E6:3 | D6:2 B5:2 G5:2 | C6:1 A5:1 F#5:1 A5:3 | B5:1 D6:1 B5:1 G5:3 | E6:1 D6:1 C6:1 G5:3 | B5:2 A5:2 G5:2 | F#5:1 A5:1 D6:1 C6:1 A5:2 | G5:4 r:2',
    segunda: 'r:1 C5:1 E5:1 r:1 C5:1 E5:1 | r:1 B4:1 D5:1 r:1 B4:1 D5:1 | r:1 C5:1 D5:1 r:1 C5:1 D5:1 | r:1 B4:1 D5:1 r:1 B4:1 D5:1 | r:1 C5:1 E5:1 r:1 C5:1 E5:1 | r:1 B4:1 D5:1 r:1 B4:1 D5:1 | r:1 C5:1 D5:1 r:1 C5:1 D5:1 | r:1 B4:1 D5:1 B4:2 r:1',
    bajo: 'C3:2 G2:2 C3:2 | G2:2 D3:2 G2:2 | D2:2 A2:2 D3:2 | G2:2 D3:2 G2:2 | C3:2 G2:2 C3:2 | G2:2 B2:2 D3:2 | D3:2 A2:2 D2:2 | G2:3 D2:2 r:1'
  }
};
const VOZ = { canto: ['square', .05, .92], segunda: ['square', .018, .55], bajo: ['triangle', .13, .8] };
const GOLPE = [1, 0, .45, 0, .7, .45]; // percusión por compás
const frec = n => { const m = n.match(/^([A-G])(#?)(\d)$/); return 440 * 2 ** (({ C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[m[1]] + (m[2] ? 1 : 0) + 12 * (+m[3] + 1) - 69) / 12); };
const notasDe = t => t.split(/\s+/).filter(x => x && x !== '|').map(x => { const [n, d] = x.split(':'); return [n, +d]; });
// Programa una sección a partir del tiempo t y devuelve cuándo termina. Sirve igual en vivo o para exportar.
function seccion(ctx, salida, nombre, t) {
  const o = MUSICA.octavo, s = MUSICA[nombre]; let fin = t;
  for (const v in VOZ) { let x = t; for (const [n, d] of notasDe(s[v])) { if (n !== 'r') { const [tipo, vol, parte] = VOZ[v], a = ctx.createOscillator(), g = ctx.createGain(), f = x + d * o * parte; a.type = tipo; a.frequency.value = frec(n); g.gain.setValueAtTime(0, x); g.gain.linearRampToValueAtTime(vol, x + .008); g.gain.setValueAtTime(vol * .8, Math.max(x + .01, f - .04)); g.gain.linearRampToValueAtTime(0, f); a.connect(g).connect(salida); a.start(x); a.stop(f + .01); } x += d * o; } fin = Math.max(fin, x); }
  const R = seccion.ruido?.ctx === ctx ? seccion.ruido : seccion.ruido = { ctx, b: (() => { const b = ctx.createBuffer(1, ctx.sampleRate * .05, ctx.sampleRate), c = b.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = (Math.random() * 2 - 1) * (1 - i / c.length) ** 3; return b; })() };
  for (let i = 0, x = t; x < fin - .01; i++, x += o) if (GOLPE[i % 6]) { const b = ctx.createBufferSource(), g = ctx.createGain(); b.buffer = R.b; g.gain.value = .05 * GOLPE[i % 6]; b.connect(g).connect(salida); b.start(x); }
  return fin;
}
