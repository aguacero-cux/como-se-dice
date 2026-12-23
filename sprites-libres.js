/* sprites-libres.js — sprites de repositorios libres.
   GATO: Pixel Grove, «Cat / 16-bit». Licencia CC0 según la nota del propio archivo. Código original sin cambios.
   Para sumar otro del mismo formato: pega su función y agrégalo abajo con deLienzo(). */
// Pixel Grove (CC0) | Cat / 16-bit | 12fps (64f)
// ctx.drawImage(cat_16bit(frame), x, y);
const cat_16bit = (() => {
  // 猫　12fps・64コマ
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 73;
  const ctx = canvas.getContext("2d");
  const palette = {
    K: "#251728", D: "#453049", B: "#535165", S: "#888c9e",
    A: "#b8bfcb", C: "#daeaff", W: "#fffefd", M: "#7e1933",
    P: "#ff8980", N: "#237942", p: "#ff90b5"
  };

  const tail = { x: -1, y: 1, rows: [
    "............KK.....",
    ".........KKKDDKK...",
    ".......KKDDDBBDDKK.",
    "......KDDDBDDBBBDDK",
    ".....KDDBBBDDSSBBDK",
    ".....KDBBSSDDDSSBDK",
    "....KDBBSSSSDDSSBDK",
    "...KDDBBSSSSDDBBBDK",
    "..KDDBBSSSBDDDDDDDK",
    "..KDBBSSSBDKKKKKKK.",
    ".KDBBBSSSBDK.......",
    ".KDDDSSSBDK........",
    ".KDDDDDSBDK........",
    ".KDBDDDDDK.........",
    ".KDBBSDDDK.........",
    "KDBBSSSBDK.........",
    "KDBBSSSBDDK........",
    "KDBBSSSSBDK........",
    "KDBBSSDDDDK........",
    "KDDDDDDDDDKK.......",
    ".KDDDDDSBDDDKK.....",
    ".KDDBBBSSBBDDDKK...",
    "..KDBBBBSBBBBDDDK..",
    "..KDDBBBSSBBBBBDDK.",
    "...KDBBBBSSBBBBBK..",
    "...KDDBBBBSBBBBDK..",
    "....KDBBBBBSBBBK...",
    "....KDDDBBBBBBDK...",
    ".....KKDDDDBBDK....",
    ".......KKDDDDDK....",
    ".........KKDDK.....",
    "...........KK......"
  ] };

  const tabby = { x: 5, y: -1, rows: [
    "................KK.........................K......",
    "...............KDDKK......................KDKK....",
    "...............KDSDDK...................KKDDSDK...",
    "...............KDSSDDKK................KDDDSSDK...",
    "...............KDSSSSDDK..............KDDDSSSDK...",
    "...............KDSSSSSDDK...........KKDDDSSpSDK...",
    "...............KDSpSSSSDDKK.KKKKKK.KDDDDSSppSDK...",
    "...............KDSppSSSSDDDKADDDDDKDDDDSSpppSDK...",
    "...............KDSpppSSSADAAADDDDDAAADSSSpppSDK...",
    "...............KDSpppDADDDDAADDDDAAADDADppppSDK...",
    "..............KDSSppSADDDDDAADDDDAAADDDDSpppSDK...",
    "..............KDSSpSAAADDDDDADDDDAAADDDAASppSDK...",
    "..............KDSSSAAAAADDDDADDDDAADDDAAAASpSDK...",
    "..............KDSSAAAAAAADDDDADDAAADDAAAAAASSDK...",
    "..............KDDSAAAAAAAAADDAADAAADAAAAAAASDDK...",
    "..............KDSSAAAAAAAAAAAAAAAAAAAAAAAAASSDK...",
    "..............KDSAAAAAAAAAAAAAAAAAAAAAAAAAAASDK...",
    "..............KDDDAAAAAAAAAAAAAAAAAAAAAAAAAASSK...",
    ".............KDDDDDDAAAAAAAAAAACCCCCAAAAAAAASSDK..",
    ".............KDSSDDDDDAAAAACCWWWCCCCCWWWAAASSSDK..",
    ".............KDSSSADDDAAACWWWWWWWWWWWWWWWWWSSSDK..",
    "..........KKKKDSSSAAAAAACWWWWWWWWWWWWWWWWWWWSSDK..",
    ".......KKKDDDDDDSSSAAAAPPPWWWWWWMMMMMWWWWPPPPDDK..",
    "......KDDDBBBBDDDDDDDPPPPPPPWWWWWMMMWWWWWPPPPDKKK.",
    ".....KDDDBDDSSDDDDDDDDDDDDWWWWWWWWDWWWWWWWWWWDDDDK",
    ".....KDDDDDDAADDDSDDDDCCWWWWWWWWDDWDDWWWWWDDDDKKK.",
    "....KDDBDDDDDADDDDSSSSCCDDWWWWWDWWWWWDWWWWWWCK....",
    "...KDDBSADDDDAADDDDSSDDDCWWWWWWWWWWWWWWWWWDDKK....",
    "...KDBSAADDDDAADDADDDSSCCCWWWWWWWWWWWWWWWWWCDDKK..",
    "..KDBSAAADDDDAADDAADDDSSCCCCCWWWCCCCCWWWCCCKKKDDK.",
    "..KDSAAAADDDAAADAAACDDDDSCCCCCCCCCCCCCCCCCK...KK..",
    ".KDDSSSSSSDDSSSSSSSSCDDDDDDCCCCCCCCCCCCCKK........",
    ".KDDSSSSSSDSSSSSSSSSCCCCDDDDDDDCCCCCDKKK..........",
    "KDDDSSSSSSDSSSSSSSSSSCCCCCCCDDDDDDDBDK............",
    "KDDBSSSSSSSSSSSSSSSSSCCCCCCCCCCBDDSBBDK...........",
    "KDBBBBSSSSSSSSSSSSBBBCCCCCCCCCBBDDSSBDK...........",
    "KDBBBBBBBSSSSBBBBBBBBBCCCCCCCCBBDSSSBDK...........",
    "KDDSSBBBBSSBBBBBBBBBBBCCCCCCCBBDDSSSBDK...........",
    "KDDSSSSSSSBBBBBBBDDDDDBSSCCCCBBDSSSSBDK...........",
    ".KDSSSSSBBBDDDDDDDDDDDBSSCCCBBBDSSSSBDK...........",
    ".KDBBBBBBKKKDDDDBDKKKDDBSCBBBBKKKSSSBDK...........",
    ".KDBBBBBBK.KSSSSBDK.KDDBSBBBBBK.KSSSBDK...........",
    ".KDBBBBBBK.KSSSSBDK.KDDBBBBBBDK.KSSSBDK...........",
    ".KDBBBBBDK.KSSSSBDK.KDDBBBBBBDK.KSSSBDK...........",
    ".KDCWWWWWK.KSSSSBDK.KDDDCWWWWCK.KSSSBDKK..........",
    ".KCWWWWWWK.KBCCCCCK..KDCWWWWWWK.KCCCCCCCK.........",
    "KCWWWWWWWK.KDCCCCCK..KCWWWWWWWK.KCCCCCCCK.........",
    "KCCWWWWWWK..KCCCCCK..KCCWWWWWWK.KCCCCCCCK.........",
    "KDCCWWBWWK...KKKKK...KDCCWWWBCKKKKKKKKKK..........",
    "KDDCCCBCCK...........KDDCCCCBCDDDK................",
    "KDDDDDDDDK...........KDDDDDDDDDDK.................",
    ".KKKKKKKK.............KKKKKKKKKK.................."
  ] };

  const eyes = { x: 30, y: 14, rows: [
    ".KKK..........KKK.",
    "KKWWK........KKWWK",
    "KKWWK........KKWWK",
    "KKKKK........KKKKK",
    "KKKKK........KKKKK",
    "KNNNK........KNNNK",
    ".KKK..........KKK."
  ] };

  const blink = { x: 29, y: 17, rows: [
    "KK...KKK.....KK..KKK",
    "KKKKKKKK.....KKKKKKK",
    ".KKKKK........KKKK.."
  ] };

  function dot(x, y, color) {
    if (color === ".") return;
    ctx.fillStyle = palette[color];
    ctx.fillRect(x + 11, y + 12, 1, 1);
  }

  function paint(part, dx = 0, dy = 0) {
    part.rows.forEach((row, j) => {
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  function bend(part, shift, dy = 0) {
    part.rows.forEach((row, j) => {
      const dx = Math.round(shift(j, part.y + j));
      for (let i = 0; i < row.length; i++) dot(part.x + i + dx, part.y + j + dy, row[i]);
    });
  }

  return function(frame = 0) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const t = frame % 64;
    const a = t * Math.PI / 32;
    bend(tail, (j, y) => (29 - y) * .14 * Math.sin(2 * a - .07 * y));
    paint(tabby);
    paint(t >= 20 && t <= 22 || t === 50 || t === 51 ? blink : eyes);
    return canvas;
  };
})();

/* Adaptador: convierte una función (cuadro) => canvas en un ser del juego.
   o.pie: punto donde pisa · o.cab/cue/ojos/lomo: anclas de accesorios, en pixeles del sprite original
   o.parpadeo: un cuadro con los ojos cerrados · o.evita: cuadros que no se usan despierto */
function deLienzo(fn, o) {
  const memo = new Map();
  const lee = (f, C) => {
    const k = f + C.n; if (memo.has(k)) return memo.get(k);
    const c = fn(f), w = c.width, h = c.height, d = c.getContext('2d').getImageData(0, 0, w, h).data, q = new Array(w * h);
    for (let i = 0; i < w * h; i++) if (d[i * 4 + 3] > 127) { const x = '#' + [0, 1, 2].map(j => d[i * 4 + j].toString(16).padStart(2, '0')).join(''); q[i] = (C.t && C.t[x]) || x; }
    const r = { w, h, q }; memo.set(k, r); return r;
  };
  return (D, P, C, s) => {
    let f = Math.floor((P.t || 0) * 12) % 64; if (P.duerme) f = o.parpadeo; else if (o.evita.includes(f)) f = o.parpadeo - 1;
    const I = lee(f, C), [px, py] = o.pie, y0 = GY - P.alto, X = x => GX + (x - px) * s, Y = y => y0 + (y - py) * s, L = new Capa(), osc = C.t?.['#251728'] || '#251728';
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      // al reducir, gana el color más frecuente de la zona; el contorno oscuro pesa un poco más
      if (s === 1) { const u = x - GX + px, v = Math.round(y - y0 + py); if (u >= 0 && v >= 0 && u < I.w && v < I.h && I.q[v * I.w + u]) L.p(x, y, I.q[v * I.w + u]); continue; }
      const n = {}; let t = 0, m = 0, best; for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const u = Math.floor((x - GX + (i + .5) / 3) / s + px), v = Math.floor((y - y0 + (j + .5) / 3) / s + py); const c = u >= 0 && v >= 0 && u < I.w && v < I.h && I.q[v * I.w + u]; t++; if (!c) { n._ = (n._ || 0) + 1; continue; } n[c] = (n[c] || 0) + (c === osc ? 1.25 : 1); if (n[c] > m) { m = n[c]; best = c; } }
      if (best && (n._ || 0) < 5) L.p(x, y, best);
    }
    L.a(D); const a = ([x, y]) => [X(x), Y(y)], [hx, hy] = a(o.cab), [nx, ny] = a(o.cue), [ex, ey] = a(o.ojos), [bx, by] = a(o.lomo);
    return { hx, hy, hr: o.r * s, nx, ny, ex, ey, dos: o.dos * s, bx, by };
  };
}
SERES.gato = deLienzo(cat_16bit, { pie: [35, 63], cab: [46, 20], cue: [47, 43], ojos: [49.5, 31], lomo: [27, 47], r: 13, dos: 13, parpadeo: 21, evita: [20, 21, 22, 50, 51] });
const tinte = (D, B, S, A, K) => ({ '#453049': D, '#535165': B, '#888c9e': S, '#b8bfcb': A, ...(K && { '#251728': K }) });
PALETAS.gato = [{ n: 'Gris' }, { n: 'Naranja', t: tinte('#8a3d22', '#b85a26', '#e58a3a', '#ffb765', '#3a1a16') }, { n: 'Negro', t: tinte('#231f33', '#2f2b45', '#464162', '#5d587e', '#120f1c') }, { n: 'Café', t: tinte('#4f3026', '#6f4a36', '#a1775a', '#cba382', '#2a1814') }];
