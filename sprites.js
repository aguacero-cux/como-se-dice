/* sprites.js — motor de pixel art por piezas.
   Cada ser se arma con elipses y extremidades sombreadas en 3 tonos (luz, base, sombra) y contorno automático.
   La animación sale de mover las piezas con una "pose": no hay que dibujar cuadros a mano.
   Para agregar un animal: una función nueva en SERES con su paleta en PALETAS. */
const N = 84, GX = 40, GY = 74; // lienzo del sprite y punto donde pisa

class Capa {
  constructor() { this.d = new Array(N * N); }
  p(x, y, c) { x = Math.round(x); y = Math.round(y); if (x >= 0 && y >= 0 && x < N && y < N) this.d[y * N + x] = c; }
  en(x, y) { return this.d[Math.round(y) * N + Math.round(x)]; }
  luz(nx, ny, r) { const l = -(nx * .45 + ny * .85); return l > .42 ? r[0] : l < -.38 ? r[2] : r[1]; }
  el(cx, cy, rx, ry, r, a = 0) {
    const m = Math.ceil(Math.max(rx, ry)) + 1, c = Math.cos(a), s = Math.sin(a);
    for (let y = Math.floor(cy - m); y <= cy + m; y++) for (let x = Math.floor(cx - m); x <= cx + m; x++) {
      const dx = x - cx, dy = y - cy, u = (dx * c + dy * s) / rx, v = (-dx * s + dy * c) / ry;
      if (u * u + v * v <= 1) this.p(x, y, this.luz(dx / rx, dy / ry, r));
    }
    return this;
  }
  // extremidad: curva de tres puntos con grosor que cambia de r0 a r1
  ex(x0, y0, x1, y1, x2, y2, r0, r1, r) {
    const q = [];
    for (let i = 0; i <= 18; i++) { const t = i / 18, k = 1 - t; q.push([k * k * x0 + 2 * k * t * x1 + t * t * x2, k * k * y0 + 2 * k * t * y1 + t * t * y2, r0 + (r1 - r0) * t]); }
    const m = Math.max(r0, r1) + 1, X = q.map(e => e[0]), Y = q.map(e => e[1]);
    for (let y = Math.floor(Math.min(...Y) - m); y <= Math.max(...Y) + m; y++) for (let x = Math.floor(Math.min(...X) - m); x <= Math.max(...X) + m; x++) {
      let b = 1e9, e; for (const s of q) { const d = Math.hypot(x - s[0], y - s[1]) - s[2]; if (d < b) { b = d; e = s; } }
      if (b <= 0) this.p(x, y, e[2] < 1.3 ? r[1] : this.luz((x - e[0]) / e[2], (y - e[1]) / e[2], r));
    }
    return this;
  }
  rect(x, y, w, h, c) { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.p(x + i, y + j, c); return this; }
  // pinta solo donde ya hay color
  sobre(x, y, c) { if (this.en(x, y)) this.p(x, y, c); return this; }
  borde(c) {
    const o = [];
    for (let y = 1; y < N - 1; y++) for (let x = 1; x < N - 1; x++) { const i = y * N + x; if (!this.d[i] && (this.d[i - 1] || this.d[i + 1] || this.d[i - N] || this.d[i + N])) o.push(i); }
    for (const i of o) this.d[i] = c; return this;
  }
  a(dst) { for (let i = 0; i < this.d.length; i++) if (this.d[i]) dst.d[i] = this.d[i]; return dst; }
}

const T = { neg: '#1d1626', bla: '#fff7e8', ros: ['#ffc4bd', '#f0938f', '#c9646c'] };
const ojo = (c, x, y, P, g = 1) => {
  x = Math.round(x); y = Math.round(y);
  if (P.duerme || P.parp) { c.rect(x - 1, y + 1, 3 + g, 1, T.neg); return; }
  if (P.feliz) { c.p(x - 1, y + 1, T.neg); c.rect(x, y, 1 + g, 1, T.neg); c.p(x + 1 + g, y + 1, T.neg); return; }
  c.rect(x - 1, y - 1, 2 + g, 3 + g, T.neg); c.p(x - 1, y - 1, '#fff');
  if (P.triste) { c.rect(x - 1, y - 1, 2 + g, 1, P.parpado || '#8a7f92'); c.p(x - 1, y, '#fff'); }
};

const PALETAS = {
  tlacuache: [
    { n: 'Gris', b: ['#a9a4b8', '#7c768f', '#565069'], c: ['#fffaf0', '#f0e4d6', '#cbb8b4'], o: '#241c30' },
    { n: 'Café', b: ['#c79a6b', '#96683f', '#6a4430'], c: ['#fff3dc', '#f0d9b4', '#cda77e'], o: '#2a1820' },
    { n: 'Noche', b: ['#6470ab', '#434c86', '#2d325f'], c: ['#eef1ff', '#cdd5f5', '#98a2d3'], o: '#161733' },
    { n: 'Rosa', b: ['#f7a6bd', '#d9708f', '#a4486c'], c: ['#fff2f2', '#ffdcdc', '#e3a9b2'], o: '#3a1530' }],
  chapulin: [
    { n: 'Verde', b: ['#b7e067', '#79b83c', '#43822f'], c: ['#8fc94a', '#5a9a35', '#336b2c'], o: '#16301f' },
    { n: 'Rojo', b: ['#ff9a6b', '#dd5a3c', '#a13333'], c: ['#f07a4d', '#b9402f', '#7e2630'], o: '#321020' },
    { n: 'Milpa seca', b: ['#ffe28a', '#dfae45', '#a87a30'], c: ['#f3c763', '#c08c34', '#835a29'], o: '#33200f' },
    { n: 'Añil', b: ['#8cc3ff', '#4d86dd', '#3057a6'], c: ['#6ba6ef', '#3a6cc0', '#264386'], o: '#121c40' }],
  ajolote: [
    { n: 'Rosa', b: ['#ffd9d6', '#f7b3b8', '#d97f92'], c: ['#fff3ee', '#ffe0dc', '#efb9bd'], f: ['#ff7f9b', '#d9406b', '#9c2450'], o: '#4a1a33' },
    { n: 'Pardo', b: ['#8d8a63', '#5f6147', '#3f4336'], c: ['#c3b98a', '#9c9468', '#716c4c'], f: ['#c0705c', '#8a4540', '#5c2c31'], o: '#1d1f1c', m: '#3a3d30' },
    { n: 'Dorado', b: ['#ffeaa0', '#f5c85a', '#cf9335'], c: ['#fff8dc', '#ffeab5', '#edca86'], f: ['#ff9f7a', '#e2674e', '#a63d3c'], o: '#40230f' },
    { n: 'Azulado', b: ['#8fa3c9', '#5f74a3', '#40507c'], c: ['#ccd7ee', '#a7b6d8', '#7e8fb8'], f: ['#b58be0', '#8358b8', '#573a85'], o: '#171d38', m: '#46568a' }],
  jaguar: [
    { n: 'Dorado', b: ['#ffd276', '#eda23c', '#ba6d2b'], c: ['#fffaf0', '#fbe6c4', '#dcb78b'], o: '#33180f' },
    { n: 'Negro', b: ['#69627f', '#433d58', '#2b263d'], c: ['#a49bb8', '#7a7192', '#564e6d'], o: '#100c19', m: '#231e33' },
    { n: 'Barro', b: ['#f5a184', '#cf6547', '#943f37'], c: ['#ffeadb', '#f8cbb0', '#d1937b'], o: '#331116' },
    { n: 'Luna', b: ['#fff', '#dfe3f2', '#aeb5d0'], c: ['#fff', '#f3f4fb', '#c9cee2'], o: '#262a47', m: '#7d86ab' }]
};

// Cada ser devuelve anclas para colgarle accesorios: cabeza (hx,hy,hr), cuello (nx,ny), ojo (ex,ey), cuerpo (bx,by)
const SERES = {
  tlacuache(D, P, C, s, h) {
    const y0 = GY - P.alto, b = P.resp, cr = [C.c[1], C.c[1], C.c[2]];
    const cola = new Capa(), w = P.cola * 5 * s;
    cola.ex(GX - 13 * s, y0 - 12 * s, GX - 30 * s, y0 - 2 * s, GX - 28 * s + w, y0 - 23 * s, 2.4 * s, 1.1, T.ros).borde(C.o).a(D);
    const at = new Capa(), q = P.paso * 2 * s;
    at.ex(GX - 9 * s - q, y0 - 8 * s, GX - 10 * s - q, y0 - 4 * s, GX - 9 * s - q, y0 - 1, 3.4 * s, 2.2 * s, C.b.map(() => C.b[2])).borde(C.o).a(D);
    const cu = new Capa();
    cu.el(GX - 3 * s, y0 - (13 + b) * s, 14 * s, (10 + b * .6) * s, C.b);
    for (let i = 0; i < 7; i++) cu.sobre(GX + (-12 + i * 3.4) * s, y0 - (19 - (i % 2) * 4) * s, C.b[0]);
    cu.ex(GX + 4 * s, y0 - 8 * s, GX + 5 * s, y0 - 4 * s, GX + 5 * s + q, y0 - 1.5, 3.4 * s, 2.3 * s, C.b);
    cu.ex(GX - 6 * s, y0 - 8 * s, GX - 7 * s, y0 - 4 * s, GX - 5 * s + q, y0 - 1.5, 4 * s, 2.3 * s, C.b);
    cu.rect(GX + 4 * s + q, y0 - 1, 5 * s, 2, T.ros[1]).rect(GX - 6 * s + q, y0 - 1, 5 * s, 2, T.ros[1]);
    cu.borde(C.o).a(D);
    const hx = GX + 9 * s, hy = y0 - (22 + b * 1.5) * s + P.cab, r = 8.6 * s * h;
    const o = new Capa();
    o.el(hx - r * .75, hy - r * .85, r * .42, r * .46, ['#4c4258', '#33293f', T.neg]).el(hx + r * .35, hy - r * .95, r * .42, r * .46, ['#4c4258', '#33293f', T.neg]);
    o.p(hx - r * .75, hy - r * .95, T.ros[1]); o.p(hx + r * .35, hy - r * 1.05, T.ros[1]); o.borde(C.o).a(D);
    const c = new Capa();
    c.ex(hx, hy + r * .1, hx + r * .8, hy + r * .2, hx + r * 1.55, hy + r * .42, r * .72, r * .2, C.c);
    c.el(hx, hy, r, r * .88, C.c);
    for (let x = -r; x <= r; x++) for (let y = -r; y < -r * .42 + Math.abs(x) * .22; y++) c.sobre(hx + x * .8 - r * .1, hy + y, C.b[y < -r * .7 ? 0 : 1]);
    if (P.boca) c.el(hx + r * .95, hy + r * .62, r * .28, r * .22, ['#8f2f47', '#8f2f47', '#5e1d35']);
    c.borde(C.o);
    c.rect(hx + r * 1.5, hy + r * .2, 3, 2, T.ros[1]); c.p(hx + r * 1.5, hy + r * .2, T.ros[0]);
    c.rect(hx - r * .15, hy + r * .42, 2, 1, T.ros[0]);
    ojo(c, hx + r * .42, hy - r * .06, P, s > .8 ? 1 : 1); c.a(D);
    return { hx: hx - r * .15, hy: hy - r * .85, hr: r, nx: hx - r * .15, ny: hy + r * .85, ex: hx + r * .42, ey: hy, bx: GX - 5 * s, by: y0 - 14 * s };
  },
  chapulin(D, P, C, s, h) {
    const y0 = GY - P.alto, b = P.resp, q = P.paso * 2 * s;
    const pat = new Capa(), fino = [C.c[1], C.c[1], C.c[2]];
    pat.ex(GX - 6 * s, y0 - 13 * s, GX - 10 * s, y0 - 22 * s, GX - 13 * s + q, y0 - 28 * s, 3 * s, 1.6 * s, C.c).ex(GX - 13 * s + q, y0 - 28 * s, GX - 16 * s, y0 - 14 * s, GX - 20 * s, y0 - 1, 1.3, 1.1, fino).borde(C.o).a(D);
    const cu = new Capa();
    for (const [x, k] of [[3, 0], [9, 1]]) cu.ex(GX + x * s, y0 - 10 * s, GX + (x + 3) * s, y0 - 5 * s, GX + (x + 2 - k) * s - q, y0 - 1, 1.5, 1, fino);
    cu.ex(GX - 23 * s, y0 - 9 * s, GX - 8 * s, y0 - (13 + b) * s, GX + 8 * s, y0 - (15 + b) * s, 3.4 * s, 7.2 * s, C.b);
    for (let i = 0; i < 5; i++) for (let j = 0; j < 6 * s; j++) { const x = GX + (-19 + i * 4.2) * s, y = y0 - 5 * s - j; if (cu.en(x, y)) cu.p(x, y, C.b[2]); }
    cu.ex(GX - 21 * s, y0 - 13.5 * s, GX - 7 * s, y0 - (19 + b) * s, GX + 5 * s, y0 - (18 + b) * s, 1.4 * s, 3.8 * s, C.c);
    cu.borde(C.o).a(D);
    const f = new Capa();
    f.ex(GX - 1 * s, y0 - 11 * s, GX - 6 * s, y0 - 20 * s, GX - 10 * s + q, y0 - 30 * s, 4.3 * s, 1.9 * s, C.b).ex(GX - 10 * s + q, y0 - 30 * s, GX - 13 * s, y0 - 14 * s, GX - 14 * s, y0 - 1, 1.5, 1.2, fino).rect(GX - 15 * s, y0 - 1, 5 * s, 2, C.c[2]);
    for (let i = 0; i < 4; i++) f.sobre(GX + (-3 - i * 1.9) * s, y0 - (15 + i * 3.6) * s, C.b[2]);
    f.borde(C.o).a(D);
    const hx = GX + 13 * s, hy = y0 - (20 + b * 1.4) * s + P.cab, r = 7.6 * s * h, an = new Capa(), w = P.cola * 3;
    an.ex(hx - r * .1, hy - r * .8, hx - r * .2, hy - r * 2, hx - r * 1.1 + w, hy - r * 2.4, 1, .8, fino).ex(hx + r * .45, hy - r * .8, hx + r * .7, hy - r * 1.9, hx + r * 1.5 + w, hy - r * 2.2, 1, .8, fino).a(D);
    const c = new Capa();
    c.el(hx, hy, r * .95, r * 1.05, C.b).el(hx + r * .35, hy + r * .55, r * .62, r * .5, C.b);
    if (P.boca) c.el(hx + r * .55, hy + r * .62, r * .26, r * .24, ['#8f2f47', '#8f2f47', '#5e1d35']);
    else if (!P.triste) { c.rect(hx + r * .25, hy + r * .7, r * .5, 1, C.o); c.p(hx + r * .75, hy + r * .7 - 1, C.o); } else c.rect(hx + r * .35, hy + r * .72, r * .4, 1, C.o);
    c.borde(C.o);
    if (!P.duerme && !P.parp && !P.feliz) c.el(hx + r * .32, hy - r * .15, r * .42, r * .5, ['#fff', '#fff7e8', '#e3dccb']);
    c.rect(hx - r * .45, hy + r * .38, 2, 1, T.ros[0]);
    ojo(c, hx + r * .4, hy - r * .1, { ...P, parpado: C.b[1] }, s > .8 ? 1 : 1); c.a(D);
    return { hx, hy: hy - r * .95, hr: r * .95, nx: hx - r * .1, ny: hy + r * 1.05, ex: hx + r * .4, ey: hy, bx: GX - 3 * s, by: y0 - 13 * s };
  },
  ajolote(D, P, C, s, h) {
    const y0 = GY - P.alto, b = P.resp, q = P.paso * 2 * s, w = P.cola * 3 * s, osc = C.b.map(() => C.b[2]);
    const al = new Capa(); // aleta de la cola, detrás
    al.ex(GX - 8 * s, y0 - 14 * s, GX - 24 * s, y0 - (17 + P.cola) * s, GX - 33 * s, y0 - 13 * s - w, 5 * s, 2.2 * s, C.c).ex(GX - 14 * s, y0 - 6 * s, GX - 25 * s, y0 - 7 * s, GX - 33 * s, y0 - 12 * s - w, 4 * s, 2 * s, C.c).borde(C.o).a(D);
    const at = new Capa();
    at.ex(GX - 11 * s, y0 - 7 * s, GX - 14 * s - q, y0 - 4 * s, GX - 15 * s - q, y0 - 1, 2.3 * s, 1.8 * s, osc).ex(GX + 6 * s, y0 - 7 * s, GX + 9 * s - q, y0 - 4 * s, GX + 10 * s - q, y0 - 1, 2.3 * s, 1.8 * s, osc).borde(C.o).a(D);
    const cu = new Capa();
    cu.ex(GX - 12 * s, y0 - 10 * s, GX - 22 * s, y0 - (12 + P.cola) * s, GX - 31 * s, y0 - 12.5 * s - w, 5.4 * s, 1.3 * s, C.b).el(GX - 3 * s, y0 - (10 + b * .5) * s, 14.5 * s, (7.4 + b * .5) * s, C.b);
    for (let i = -11; i < 8; i++) cu.sobre(GX + i * s, y0 - 4.4 * s, C.c[1]).sobre(GX + i * s, y0 - 3.4 * s, C.c[2]);
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) cu.sobre(GX + (-13 + i * 4.4) * s, y0 - 8 * s - j, C.b[2]);
    if (C.m) for (const [x, y] of [[-16, 13], [-10, 15], [-5, 12], [-1, 16], [4, 13], [-22, 12]]) cu.sobre(GX + x * s, y0 - y * s, C.m).sobre(GX + x * s + 1, y0 - y * s, C.m);
    cu.ex(GX - 7 * s, y0 - 6 * s, GX - 9 * s + q, y0 - 3 * s, GX - 8 * s + q, y0 - 1, 2.5 * s, 2 * s, C.b).ex(GX + 2 * s, y0 - 6 * s, GX + 3 * s + q, y0 - 3 * s, GX + 4 * s + q, y0 - 1, 2.5 * s, 2 * s, C.b);
    for (const X of [-8, 4]) cu.rect(GX + X * s + q - 1, y0 - 1, 5 * s, 2, C.b[1]);
    cu.borde(C.o).a(D);
    const hx = GX + 11 * s, hy = y0 - (19 + b * 1.2) * s + P.cab, r = 10.4 * s * h;
    for (const d of [-1, 1]) { // branquias: tres ramas por lado, con flecos
      const g = new Capa();
      [[-1.05, 1.02], [-.45, 1.12], [.12, .95]].forEach(([a, l], i) => {
        const A = a + P.cola * .07 * (i - 1) + (P.triste ? .45 : 0), x0 = hx + d * r * .72, y1 = hy - r * (.35 - i * .28), ux = Math.cos(A) * d, uy = Math.sin(A), L = r * l * .92;
        g.ex(x0, y1, x0 + ux * L * .6, y1 + uy * L * .5, x0 + ux * L, y1 + uy * L, 1.9 * s, 1 * s, C.f);
        for (let k = .3; k < 1.05; k += .2) { const X = x0 + ux * L * k, Y = y1 + uy * L * k; g.p(X - uy * 2.4 * s, Y + ux * 2.4 * s * d, C.f[0]); g.p(X + uy * 2.4 * s, Y - ux * 2.4 * s * d, C.f[0]); g.p(X - uy * 1.6 * s, Y + ux * 1.6 * s * d, C.f[1]); g.p(X + uy * 1.6 * s, Y - ux * 1.6 * s * d, C.f[1]); }
      });
      g.borde(C.o).a(D);
    }
    const c = new Capa();
    c.el(hx, hy, r, r * .74, C.b).el(hx, hy + r * .3, r * .8, r * .42, [C.c[1], C.c[1], C.c[2]]).el(hx, hy - r * .1, r * .96, r * .6, C.b);
    if (C.m) for (const [x, y] of [[-.3, -.5], [.2, -.6], [.5, -.4], [-.6, -.3]]) c.sobre(hx + x * r, hy + y * r, C.m).sobre(hx + x * r + 1, hy + y * r, C.m);
    c.borde(C.o);
    if (P.boca) c.el(hx + r * .04, hy + r * .38, r * .24, r * .17, ['#8f2f47', '#8f2f47', '#5e1d35']);
    else for (let i = -.36; i <= .37; i += .06) c.p(hx + r * i, hy + r * (P.triste ? .34 + i * i * .9 : .42 - i * i * 1.1), C.o);
    for (const X of [-.62, .56]) c.rect(hx + X * r, hy + r * .22, 2, 1, C.f[0]);
    const Q = { ...P, parpado: C.b[2] }; ojo(c, hx - r * .5, hy - r * .02, Q, 0); ojo(c, hx + r * .54, hy - r * .02, Q, 0); c.a(D);
    return { hx, hy: hy - r * .68, hr: r * .92, nx: hx - r * .15, ny: hy + r * .82, ex: hx + r * .02, ey: hy + r * .02, dos: r, bx: GX - 5 * s, by: y0 - 12 * s };
  },
  jaguar(D, P, C, s, h) {
    const y0 = GY - P.alto, b = P.resp, q = P.paso * 2 * s, m = C.m || '#5a2f22';
    const cola = new Capa(), w = P.cola * 5 * s;
    cola.ex(GX - 14 * s, y0 - 13 * s, GX - 29 * s, y0 - 8 * s, GX - 25 * s + w, y0 - 26 * s, 2.6 * s, 2.2 * s, C.b);
    for (let i = 0; i < 4; i++) for (let k = -3; k < 4; k++) cola.sobre(GX - 25 * s + w * (1 - i * .2) + k, y0 - (26 - i * 4.4) * s, m);
    cola.borde(C.o).a(D);
    const at = new Capa(), so = C.b.map(() => C.b[2]);
    at.ex(GX - 11 * s - q, y0 - 9 * s, GX - 12 * s - q, y0 - 5 * s, GX - 11 * s - q, y0 - 2, 3.6 * s, 2.8 * s, so).ex(GX + 9 * s - q, y0 - 9 * s, GX + 9 * s - q, y0 - 5 * s, GX + 10 * s - q, y0 - 2, 3 * s, 2.6 * s, so).borde(C.o).a(D);
    const cu = new Capa();
    cu.el(GX - 2 * s, y0 - (14 + b) * s, 15 * s, (9.4 + b * .6) * s, C.b);
    cu.ex(GX + 5 * s, y0 - 9 * s, GX + 5 * s, y0 - 5 * s, GX + 6 * s + q, y0 - 1.5, 3.8 * s, 2.9 * s, C.b).ex(GX - 9 * s, y0 - 9 * s, GX - 10 * s, y0 - 5 * s, GX - 8 * s + q, y0 - 1.5, 4.4 * s, 2.9 * s, C.b);
    for (const [x, y] of [[-13, 15], [-9, 20], [-7, 14], [-3, 18], [-1, 12], [2, 20], [3, 15], [-10, 8], [6, 9], [-5, 22]]) { const X = GX + x * s, Y = y0 - (y + b) * s; cu.sobre(X, Y, m).sobre(X + 1, Y, m).sobre(X, Y + 1, m); if (s > .8) cu.sobre(X + 2, Y + 1, m).sobre(X + 1, Y + 2, m).sobre(X + 1, Y + 1, C.b[2]); }
    cu.borde(C.o).a(D);
    const hx = GX + 10 * s, hy = y0 - (24 + b * 1.5) * s + P.cab, r = 9.2 * s * h, o = new Capa();
    o.el(hx - r * .68, hy - r * .78, r * .36, r * .36, C.b).el(hx + r * .68, hy - r * .78, r * .36, r * .36, C.b).borde(C.o);
    o.rect(hx - r * .72, hy - r * .8, 2, 2, m).rect(hx + r * .62, hy - r * .8, 2, 2, m); o.a(D);
    const c = new Capa();
    c.el(hx, hy, r * 1.04, r * .92, C.b);
    c.el(hx + r * .22, hy + r * .46, r * .56, r * .42, C.c);
    for (const [x, y] of [[-.1, -.72], [.25, -.6], [-.4, -.55], [-.8, .1], [-.72, .4], [.05, -.42]]) c.sobre(hx + x * r, hy + y * r, m).sobre(hx + x * r + 1, hy + y * r, m);
    if (P.boca) c.el(hx + r * .24, hy + r * .64, r * .24, r * .2, ['#8f2f47', '#8f2f47', '#5e1d35']);
    c.borde(C.o);
    c.rect(hx + r * .22 - 1, hy + r * .2, 3, 2, '#d9566b'); if (!P.boca) { c.p(hx + r * .22, hy + r * .2 + 2, C.o); c.p(hx + r * .22 - 1, hy + r * .2 + 3 , C.o); c.p(hx + r * .22 + 1, hy + r * .2 + 3, C.o); }
    const Q = { ...P, parpado: C.b[1] };
    ojo(c, hx - r * .34, hy - r * .08, Q, s > .8 ? 1 : 0); ojo(c, hx + r * .64, hy - r * .08, Q, s > .8 ? 1 : 0); c.a(D);
    return { hx, hy: hy - r * .85, hr: r, nx: hx - r * .1, ny: hy + r * .95, ex: hx + r * .1, ey: hy - r * .02, dos: r * .98, bx: GX - 4 * s, by: y0 - 14 * s };
  }
};

const ACCESORIOS = {
  ninguno: { n: 'Nada', en: 0 },
  flor: { n: 'Flor', en: 3, f(D, A) { const c = new Capa(), x = Math.round(A.hx - A.hr * .6), y = Math.round(A.hy + A.hr * .12); for (const [a, b] of [[-2, 0], [2, 0], [0, -2], [0, 2], [-1, -1], [1, 1], [1, -1], [-1, 1]]) c.rect(x + a - 1, y + b - 1, 2, 2, a + b > 0 ? '#e2790f' : '#ffa21f'); c.rect(x - 1, y - 1, 2, 2, '#ffe26b'); c.borde('#3a1530').a(D); } },
  paliacate: { n: 'Paliacate', en: 6, f(D, A) { const c = new Capa(), r = A.hr, R = ['#ff5f6d', '#d92f49', '#9b1d3c']; c.ex(A.nx - r * .75, A.ny - r * .25, A.nx, A.ny + r * .15, A.nx + r * .8, A.ny - r * .2, 2, 2, R); for (let i = 0; i < r * .8; i++) c.rect(A.nx - r * .5 + i * .6, A.ny + 1 + i, r * 1.1 - i * 1.2, 1, R[1]); for (let i = 0; i < 4; i++) c.sobre(A.nx - r * .45 + i * r * .3, A.ny + 1 + (i % 2) * 2, '#fff'); c.borde('#3a0f22').a(D); } },
  sombrero: { n: 'Sombrero', en: 10, f(D, A) { const c = new Capa(), r = A.hr, R = ['#fff0bd', '#ecc974', '#b98d45'], y = A.hy + r * .16; c.el(A.hx, y - r * .42, r * .66, r * .6, R).rect(A.hx - r * .66, y - r * .28, r * 1.32, 2, '#c2274b').el(A.hx, y, r * 1.5, Math.max(1.8, r * .26), R).borde('#3b2413').a(D); } },
  lentes: { n: 'Lentes', en: 15, f(D, A) { const c = new Capa(), x = Math.round(A.ex), y = Math.round(A.ey), k = A.hr > 7 ? 3 : 2; const l = X => { c.rect(X - k, y - k + 1, k * 2 + 1, k * 2 - 1, '#1d1626').rect(X - k + 1, y - k + 1, 2, 1, '#7fd6ff'); }; if (A.dos) { l(Math.round(A.ex - A.dos * .48)); l(Math.round(A.ex + A.dos * .55)); c.rect(x - 1, y - 1, 3, 1, '#1d1626'); } else { l(x); c.rect(x - A.hr * 1.1, y - 1, A.hr * 1.1, 1, '#1d1626'); } c.a(D); } },
  morral: { n: 'Morral', en: 20, f(D, A) { const c = new Capa(), r = A.hr, x = A.bx, y = A.by; c.ex(A.nx - r * .3, A.ny - 1, A.nx - r * .9, A.ny + 3, x, y + 2, 1, 1, ['#f2f0e6', '#f2f0e6', '#f2f0e6']); c.rect(x - r * .55, y, r * 1.1, r * 1.05, '#f7efe0').rect(x - r * .55, y + r * .3, r * 1.1, 2, '#c2274b').rect(x - r * .55, y + r * .3 + 3, r * 1.1, 1, '#1f8a7a').borde('#2b1b28').a(D); } },
  audifonos: { n: 'Audífonos', en: 25, f(D, A) { const c = new Capa(), r = A.hr, R = ['#ff7da0', '#e8315f', '#a81c4b']; c.ex(A.hx - r * .75, A.hy + r * .7, A.hx - r * .1, A.hy - r * .95, A.hx + r * .75, A.hy + r * .35, 1.2, 1.2, ['#3a3350', '#3a3350', '#3a3350']); c.el(A.hx - r * .7, A.hy + r * .85, r * .36, r * .44, R).borde('#1d1626').a(D); } }
};

const POSE = { alto: 0, resp: 0, cola: 0, cab: 0, paso: 0 };
// tam: 'cria' | 'joven' | 'grande'
const TAM = { cria: [.62, 1.28], joven: [.8, 1.14], grande: [1, 1] };
function sprite(esp, pal, tam, acc, pose) {
  const D = new Capa(), P = { ...POSE, ...pose }, [s, h] = TAM[tam], C = PALETAS[esp][pal] || PALETAS[esp][0];
  const A = SERES[esp](D, P, C, s, h);
  const a = ACCESORIOS[acc]; if (a && a.f) a.f(D, A);
  D.A = A; return D;
}
// t en segundos → pose
function poseDe(t, e = {}) {
  const P = { t, cola: Math.sin(t * 2.2), resp: Math.sin(t * 2.4) * .5 + .5, parp: (t % 3.7) < .16, lengua: (t % 2.9) < .35 };
  if (e.duerme) return { t, duerme: 1, cola: -.6, resp: Math.sin(t * 1.3) + .2, cab: 4 };
  if (e.triste) return { ...P, triste: 1, cab: 3, cola: -.8, resp: P.resp * .4 };
  if (e.come) return { ...P, boca: (t * 5 | 0) % 2, cab: (t * 5 | 0) % 2 ? 1 : 0 };
  if (e.feliz) return { ...P, feliz: 1, alto: Math.abs(Math.sin(t * 6)) * 9, paso: Math.sin(t * 6), cola: Math.sin(t * 9) };
  if (e.camina) return { ...P, paso: Math.sin(t * 9), alto: Math.abs(Math.sin(t * 9)) * 1.5 };
  if (e.habla) return { ...P, boca: (t * 6 | 0) % 2 };
  return P;
}
function pinta(ctx, D, ox = 0, oy = 0, espejo) {
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const c = D.d[y * N + x]; if (c) { ctx.fillStyle = c; ctx.fillRect(ox + (espejo ? 2 * GX - x : x), oy + y, 1, 1); } }
}

// Personaje: abuela (misma técnica)
function abuela(t = 0, e = {}) {
  const D = new Capa(), x = GX, y = GY, b = Math.sin(t * 2) * .5, o = '#2a1526';
  const piel = ['#d99a72', '#b9764f', '#8b5140'], pelo = ['#e9e6ee', '#bdb7c9', '#8b849c'], hui = ['#f4516a', '#c2274b', '#8c1a40'], fal = ['#3b56a8', '#2b3f8f', '#1d2a66'], reb = ['#5a4a7c', '#40325f', '#2a2042'];
  const f = new Capa();
  f.rect(x - 6, y - 3, 5, 3, '#5a3627').rect(x + 2, y - 3, 5, 3, '#5a3627');
  for (let i = 0; i < 15; i++) f.rect(x - 9 - i * .25, y - 18 + i, 19 + i * .5, 1, fal[i > 11 ? 2 : 1]); f.rect(x - 12, y - 7, 25, 1, '#ffc12e').rect(x - 12, y - 5, 25, 1, '#f4516a').borde(o).a(D);
  const c = new Capa();
  c.ex(x - 9, y - 30 + b, x - 15, y - 24, x - 11, y - 18, 3, 2.4, hui).el(x - 11, y - 17, 2, 2, piel);
  if (e.saluda) { const w = Math.sin(t * 8) * 2; c.ex(x + 9, y - 30 + b, x + 16, y - 30, x + 17 + w, y - 40, 3, 2.4, hui).el(x + 18 + w, y - 43, 2.4, 2.6, piel); }
  else c.ex(x + 9, y - 30 + b, x + 15, y - 24, x + 11, y - 18, 3, 2.4, hui).el(x + 11, y - 17, 2, 2, piel);
  for (let i = 0; i < 18; i++) c.rect(x - 9 - i * .15, y - 34 + i + b, 19 + i * .3, 1, hui[i > 14 ? 2 : i < 3 ? 0 : 1]);
  for (let i = 0; i < 6; i++) { c.rect(x - 7 + i * 3, y - 24 + b, 1, 1, '#ffc12e').rect(x - 8 + i * 3, y - 23 + b, 3, 1, '#ffc12e').rect(x - 7 + i * 3, y - 22 + b, 1, 1, '#ffc12e'); } c.rect(x - 9, y - 27 + b, 19, 1, '#2fae93').rect(x - 9, y - 19 + b, 19, 1, '#2fae93').rect(x - 3, y - 34 + b, 7, 3, piel[1]);
  c.borde(o).a(D);
  const h = new Capa();
  h.ex(x - 8, y - 42 + b, x - 11, y - 34, x - 8, y - 26 + b, 2.4, 1.5, pelo).ex(x + 8, y - 42 + b, x + 11, y - 34, x + 8, y - 26 + b, 2.4, 1.5, pelo).rect(x - 10, y - 26 + b, 4, 2, '#28b39a').rect(x + 7, y - 26 + b, 4, 2, '#28b39a').el(x, y - 45 + b, 10, 9.4, pelo).borde(o).a(D);
  const k = new Capa();
  k.el(x, y - 42.5 + b, 8.3, 7.6, piel); for (let i = -8; i <= 8; i++) for (let j = 0; j < 3 + (8 - Math.abs(i)) * -.18; j++) k.sobre(x + i, y - 50 + j + b, pelo[1]);
  const p = (t % 4) < .15; for (const s of [-4, 3]) { p ? k.rect(x + s, y - 42 + b, 2, 1, o) : k.rect(x + s, y - 43 + b, 2, 2, o); k.p(x + s + (s < 0 ? -1 : 2), y - 41 + b, piel[2]); }
  k.rect(x - 6, y - 39 + b, 2, 1, '#e08a72').rect(x + 5, y - 39 + b, 2, 1, '#e08a72').rect(x, y - 41 + b, 1, 2, piel[2]);
  if (e.habla && (t * 6 | 0) % 2) k.rect(x - 1, y - 38 + b, 3, 2, '#7a2338'); else { k.rect(x - 2, y - 38 + b, 5, 1, '#8a3040'); k.p(x - 3, y - 39 + b, '#8a3040'); k.p(x + 3, y - 39 + b, '#8a3040'); }
  k.a(D); D.A = {}; return D;
}

/* Quien juega: chico y chica. r: tela · f: color de la franja tejida */
const ROPA = [{ n: 'Crudo', r: ['#fff8e6', '#f1dfba', '#b8a893'], f: '#27346f', p: ['#fbeccb', '#e6cd9d', '#a99478'] }, { n: 'Grana', r: ['#f4637a', '#c93253', '#8c1a40'], f: '#4a1030', p: ['#93a9d6', '#5f78b0', '#3d4f80'] }, { n: 'Turquesa', r: ['#7fe0d4', '#2ba89f', '#1a6f72'], f: '#0f3b4a', p: ['#fbeccb', '#e6cd9d', '#a99478'] }, { n: 'Mostaza', r: ['#ffdc7d', '#e8a92f', '#b0741f'], f: '#5a2a1c', p: ['#93a9d6', '#5f78b0', '#3d4f80'] }];
function persona(g, ropa = 0, t = 0, e = {}) {
  const D = new Capa(), x = GX, y = GY, b = Math.sin(t * 2.1) > .2 ? 1 : 0, C = ROPA[ropa] || ROPA[0], R = C.r, Q = C.p, o = '#17193a', piel = ['#eeb184', '#cf8a5b', '#a0603f'], pelo = ['#4a5488', '#262c56', '#15183a'], chica = g === 'chica';
  // franja tejida: rombos claros con centro dorado, solo sobre la tela
  const franja = (c, x0, y0, w) => { for (let i = 0; i < w; i++) for (let j = 0; j < 5; j++) { const k = i % 4; c.sobre(x0 + i, y0 + j, (j === 1 || j === 3) && k === 2 || j === 2 && (k === 1 || k === 3) ? '#fff6df' : j === 2 && k === 2 ? '#ffc12e' : C.f); } };
  const u = e.saluda ? Math.sin(t * 8) * 2 : 0, sh = y - 41 + b;
  if (!chica) { const m = new Capa(); m.el(x - 9, y - 30 + b, 5, 9, ['#4a5488', '#2b3363', '#1b2047']).borde(o).a(D); }
  if (chica) { const m = new Capa(); m.el(x + 1, y - 49 + b, 9, 9, pelo).ex(x + 7, y - 46 + b, x + 9, y - 40, x + 7, y - 36 + b, 2.6, 1.6, pelo).borde(o).a(D); }
  // zapatos y pantalón
  const z = new Capa();
  for (const X of [-6, 4]) { z.el(x + X, y - 2.4, 4.6, 2.6, ['#fffaf0', '#efe6d8', '#b9b3c4']).rect(x + X - 5, y - 1, 10, 1, '#fff'); z.p(x + X, y - 4, C.f); z.p(x + X + 1, y - 3, C.f); z.p(x + X - 1, y - 3, C.f); } z.borde(o).a(D);
  const pa = new Capa(), an = chica ? 1 : 0;
  for (let i = 0; i < 20; i++) { const a = chica ? Math.floor(i / 6) : 0; pa.rect(x - 9 - a, y - 24 + i, 8 + a, 1, Q[1]).rect(x + 1, y - 24 + i, 8 + a, 1, Q[1]); if (i < 5) pa.rect(x - 1, y - 24 + i, 2, 1, Q[1]); pa.p(x - 9 - a, y - 24 + i, Q[0]); pa.p(x - 8 - a, y - 24 + i, Q[0]); pa.p(x - 2, y - 24 + i, Q[2]); pa.p(x + 2, y - 24 + i, Q[0]); pa.p(x + 8 + a, y - 24 + i, Q[2]); pa.p(x + 7 + a, y - 24 + i, Q[2]); }
  if (chica) { pa.rect(x - 12, y - 7, 11, 3, Q[0]).rect(x + 1, y - 7, 11, 3, Q[0]).rect(x - 12, y - 7, 11, 1, Q[2]).rect(x + 1, y - 7, 11, 1, Q[2]).rect(x - 9, y - 25, 18, 2, Q[2]).rect(x - 1, y - 25, 2, 2, '#ffc12e'); }
  else for (const X of [-11, 7]) pa.rect(x + X, y - 17, 4, 7, Q[1]).rect(x + X, y - 17, 4, 2, Q[0]).rect(x + X, y - 15, 4, 1, Q[2]);
  pa.borde(o).a(D);
  // brazo de atrás
  const br = (lado, up) => { const c = new Capa(), X = x + lado * 9; if (up) { c.ex(X, sh + 3, X + lado * 6, sh + 1, X + lado * (7 + u * .4), sh - 7, 3, 2.5, chica ? piel : R); if (chica) c.ex(X, sh + 3, X + lado * 3, sh + 3, X + lado * 5, sh + 1, 3.3, 3, R); c.el(X + lado * (8 + u * .5), sh - 10, 2.5, 2.7, piel); }
    else if (chica) { c.ex(X, sh + 5, X + lado * 3.4, sh + 11, X + lado * 2, sh + 18, 2.2, 1.9, piel).el(X + lado * 2, sh + 19.5, 2, 2.2, piel).ex(X - lado, sh + 3, X + lado * 2, sh + 4, X + lado * 3, sh + 8, 3.1, 3.1, R); franja(c, Math.round(X + lado * 3) - 4, sh + 6, 8); }
    else { c.ex(X, sh + 3, X + lado * 4.6, sh + 10, X + lado * .6, sh + 17, 3.2, 3, R); franja(c, Math.round(X + lado * 2.8) - 4, sh + 7, 9); c.el(X - lado * .4, sh + 19, 2, 1.8, piel); } c.borde(o).a(D); };
  br(-1, false);
  const c = new Capa();
  for (let i = 0; i < 18; i++) { const w = i < 2 ? 7 + i : 9; c.rect(x - w, sh + i, w * 2, 1, R[1]); c.p(x - w, sh + i, R[0]); c.p(x - w + 1, sh + i, R[0]); c.p(x + w - 1, sh + i, R[2]); c.p(x + w - 2, sh + i, R[2]); }
  if (chica) { c.rect(x - 4, sh, 8, 3, piel[1]).rect(x - 3, sh + 3, 6, 1, piel[1]); franja(c, x - 8, sh + 4, 16); c.p(x - 1, sh + 3, '#ffc12e'); c.p(x, sh + 3, '#ffc12e'); c.rect(x - 9, sh + 17, 18, 1, R[2]); }
  else { franja(c, x - 9, sh + 6, 18); c.rect(x - 5, sh + 12, 10, 5, R[0]).rect(x - 5, sh + 12, 10, 1, R[2]).rect(x - 9, sh + 17, 18, 1, R[2]).rect(x - 3, sh + 2, 1, 8, '#fff').rect(x + 2, sh + 2, 1, 8, '#fff').rect(x - 8, sh, 2, 10, C.f); }
  c.borde(o).a(D);
  if (!chica) { const k = new Capa(); k.el(x, sh + .5, 7.4, 3, R).el(x, sh - .6, 4.6, 1.8, piel.map(() => piel[2])).borde(o).a(D); }
  // cabeza
  const hy = y - 49 + b, h = new Capa(); h.el(x, hy, 7.6, 7.8, piel); if (!chica) h.el(x - 7.4, hy + 1, 1.8, 2.2, piel);
  h.borde(o);
  const p = !e.quieto && (t % 4.3) < .15; for (const s of [-4, 2]) { if (p) h.rect(x + s, hy + 1, 2, 1, o); else { h.rect(x + s, hy, 2, 3, o); h.p(x + s, hy, '#fff'); } h.rect(x + s - (s < 0 ? 1 : 0), hy - 3, 3, 1, pelo[2]); }
  h.rect(x - 6, hy + 4, 2, 1, '#e8806a').rect(x + 4, hy + 4, 2, 1, '#e8806a').rect(x, hy + 2, 1, 2, piel[2]);
  if (e.habla && (t * 6 | 0) % 2) h.rect(x - 1, hy + 5, 3, 2, '#7a2338'); else { h.rect(x - 1, hy + 5, 3, 1, '#8a3040'); h.p(x - 2, hy + 4, '#8a3040'); h.p(x + 2, hy + 4, '#8a3040'); }
  h.a(D);
  const f = new Capa();
  if (chica) {
    f.ex(x, hy - 7.6, x - 6, hy - 7, x - 7.6, hy + 1, 2.4, 1.7, pelo).ex(x, hy - 7.6, x + 6, hy - 7, x + 7.6, hy + 1, 2.4, 1.7, pelo).borde(o).a(D);
    const tr = new Capa(); for (let i = 0; i < 5; i++) tr.el(x - 8 + (i % 2) * 1.2, hy + 5 + i * 3.1, 2.5, 2.3, pelo); tr.rect(x - 9, hy + 19, 4, 1, '#ffc12e').ex(x - 7.4, hy + 20, x - 7.4, hy + 22, x - 7.6, hy + 23, 1.6, 1, pelo).borde(o).a(D);
    const ar = new Capa(); ar.rect(x + 8, hy + 4, 1, 3, '#ffc12e').rect(x + 9, hy + 6, 1, 1, '#ffc12e'); ar.a(D);
  } else { for (const [X, Y, r] of [[-6, -5, 3], [-2, -8, 3.2], [3, -8, 3.2], [7, -5, 2.8], [0, -6, 3], [-7.4, -2, 2], [7.6, -2, 1.9], [4, -5.6, 2.2], [-3.6, -5.4, 2.2]]) f.el(x + X, hy + Y, r, r, pelo); f.borde(o).a(D); }
  br(1, !!e.saluda);
  if (chica) { // morral
    const m = new Capa(); m.ex(x + 6, sh + 1, x + 9, sh + 8, x + 11, sh + 17, .9, .9, [C.f, C.f, C.f]); m.a(D); const k = new Capa(); k.rect(x + 7, sh + 17, 10, 11, '#fff6df'); const F = C.f; C.f = F; franja(k, x + 7, sh + 19, 10); k.rect(x + 7, sh + 25, 10, 1, '#c2274b'); for (let i = 0; i < 10; i += 2) k.rect(x + 7 + i, sh + 28, 1, 2, F); k.borde(o).a(D);
  }
  D.A = {}; return D;
}

/* Objetos chicos, 12×12, dibujados como texto */
const ICONO = {
  tortilla: ['............', '...yyyyyy...', '..yYYYYYYy..', '.yYYoYYYYYy.', '.yYYYYYoYYy.', 'yYYYYYYYYYYy', 'yYYoYYYYYYYy', '.yYYYYYYoYy.', '.oYYYoYYYYo.', '..oYYYYYYo..', '...oooooo...', '............'],
  elote: ['.......yy...', '......yYyy..', '.....yYyYy..', '....yYyYyY..', '....YyYyYy..', '...gyYyYyg..', '..gGYyYygG..', '..gGgYygGg..', '..gGGggGGg..', '...gGGGGg...', '....gGGg....', '.....gg.....'],
  frijol: ['............', '............', '..r....rr...', '.rRr..rRRr..', '.rRRr.rRwr..', '..rRRr.rr...', 'bbbbbbbbbbbb', 'bBBBBBBBBBBb', '.bBBBBBBBBb.', '..bBwBwBBb..', '...bbbbbb...', '............'],
  platano: ['............', '........o...', '........oy..', '........yy..', '.......yYy..', '......yYYy..', '.o...yYYy...', '.yyyyYYYy...', '.yYYYYYy....', '..yYYyy.....', '...yy.......', '............'],
  calabaza: ['......g.....', '.....gg.....', '...nngnnn...', '..nNNnNNnn..', '.nNNnNNNnNn.', '.nNNnNNNnNn.', '.nNNnNNNnNn.', '.nNNnNNNnNn.', '..nNnNNNnn..', '...nnnnnn...', '............', '............'],
  agua: ['............', '..kkkkkkkk..', '..kaaaaaak..', '..kAAAAAAk..', '..kAwAAAAk..', '...kAwAAk...', '...kAAAAk...', '...kAAAAk...', '...kAAAAk...', '....kkkk....', '............', '............'],
  chile: ['.......gg...', '......gg....', '.....rgg....', '....rRRr....', '....rRRr....', '....rRwr....', '...rRRr.....', '...rRRr.....', '..rRRr......', '.rRRr.......', '.rrr........', '............'],
  miel: ['............', '...kkkkkk...', '...KKKKKK...', '..nYYYYYYn..', '.nYwNNNNNYn.', '.nYNNNNNNNn.', '.nNNNNNNNNn.', '.nNNNNNNNNn.', '.nNNNNNNNNn.', '..nnnnnnnn..', '............', '............']
};
const TINTA = { y: '#d99a2b', Y: '#ffdf86', o: '#a8682f', g: '#3f8a3a', G: '#7cc24d', r: '#8a1f38', R: '#d23a52', w: '#ffffff', b: '#7a3f2a', B: '#c46f45', n: '#c2611c', N: '#f59a35', k: '#5b6b8c', K: '#c9d5ea', a: '#dff4ff', A: '#5bb8ec' };
function icono(ctx, id, ox, oy, frac = 1) { (ICONO[id] || []).forEach((f, y) => [...f].forEach((k, x) => { if (TINTA[k] && x >= 12 * (1 - frac)) { ctx.fillStyle = TINTA[k]; ctx.fillRect(ox + x, oy + y, 1, 1); } })); }

/* Paisaje: cambia con la hora real */
const CIELO = [[0, '#0f1233', '#1d2256', '#39346f'], [5, '#151a45', '#3a3572', '#8a5487'], [6.3, '#4766b0', '#e58c8c', '#ffd08a'], [8, '#58b3e8', '#9bd9f2', '#dff3e6'], [13, '#36a0e6', '#7fd0f4', '#d2f1f2'], [17, '#4d9fdd', '#a9d8ea', '#ffe5ad'], [18.6, '#5a4a9c', '#e8697a', '#ffb45c'], [19.8, '#232661', '#5c3d80', '#b75d80'], [21, '#0f1233', '#1d2256', '#39346f'], [24, '#0f1233', '#1d2256', '#39346f']];
const hexa = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mez = (a, b, t) => { const A = hexa(a), B = hexa(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
function cieloEn(h) { let i = 0; while (CIELO[i + 1][0] <= h && i < CIELO.length - 2) i++; const a = CIELO[i], b = CIELO[i + 1], t = (h - a[0]) / (b[0] - a[0]); return [1, 2, 3].map(k => mez(a[k], b[k], Math.min(1, Math.max(0, t)))); }
const oscuro = h => h >= 21 || h < 5 ? 1 : h < 6.5 ? (6.5 - h) / 1.5 : h > 18.5 ? Math.min(1, (h - 18.5) / 2.5) : 0;
const azar = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };

function paisaje(ctx, W, H, h) {
  const [a, b, c] = cieloEn(h), os = oscuro(h), suelo = Math.round(H * .74), R = (x, y, w, k, f) => { ctx.fillStyle = f; ctx.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(k)); };
  const n = 14; for (let y = 0; y < suelo; y++) { const f = y / suelo * n, k = Math.floor(f), g = f - k, col = i => { const t = Math.min(1, i / (n - 1)); return t < .5 ? mez(a, b, t * 2) : mez(b, c, (t - .5) * 2); }; R(0, y, W, 1, col(k)); if (g > .55) { ctx.fillStyle = col(k + 1); for (let x = (y % 2); x < W; x += g > .8 ? 2 : 4) ctx.fillRect(x, y, 1, 1); } }
  if (os > .3) for (let i = 0; i < 60; i++) if (azar(i) < os) R(azar(i + 9) * W, azar(i + 77) * suelo * .62, 1, 1, i % 7 ? '#cfd3ff' : '#ffffff');
  const disco = (x, y, r, f) => { ctx.fillStyle = f; for (let j = -r; j <= r; j++) { const w = Math.floor(Math.sqrt(r * r - j * j)); ctx.fillRect(Math.round(x - w), Math.round(y + j), w * 2 + 1, 1); } };
  if (h > 6 && h < 19) { const t = (h - 6) / 13, x = W * (.1 + t * .8), y = suelo * (.62 - Math.sin(t * Math.PI) * .42); disco(x, y, 9, h < 8 || h > 17 ? '#ffc977' : '#ffeaa0'); disco(x, y, 7, h < 8 || h > 17 ? '#ff9d5c' : '#fffbe0'); }
  else { const t = ((h + 24 - 19) % 24) / 11, x = W * (.12 + t * .76), y = suelo * (.55 - Math.sin(t * Math.PI) * .36); disco(x, y, 8, '#fdf3cf'); ctx.fillStyle = '#e2d3a8'; for (const [i, j] of [[-3, -2], [2, 1], [-1, 4], [3, -4]]) ctx.fillRect(Math.round(x + i), Math.round(y + j), 2, 2); }
  const N0 = '#12143a', cap = (col, k) => mez(mez(col, c, k), N0, os * .62);
  const cerro = (base, amp, f, s, col, luz) => { for (let x = 0; x < W; x++) { const v = Math.sin(x * f + s) * .6 + Math.sin(x * f * 2.3 + s * 2) * .28 + Math.sin(x * f * 5.1 + s) * .1, y = Math.round(suelo - base - v * amp); R(x, y, 1, suelo - y, col); const up = Math.cos(x * f + s) * .6 + Math.cos(x * f * 2.3 + s * 2) * .64; if (up > .1) R(x, y, 1, 3 + azar(x) * 7, luz); } };
  cerro(H * .27, H * .1, .035, 1.2, cap('#5d78b5', .42), cap('#8fa6d4', .42));
  cerro(H * .16, H * .07, .05, 3.9, cap('#3f7f86', .22), cap('#66a598', .22));
  cerro(H * .07, H * .035, .08, .6, cap('#3c8a55', .06), cap('#66b061', .06));
  // casa de adobe
  const cx = Math.round(W * .8), cy = suelo + 2, A = k => mez(k, N0, os * .55);
  R(cx - 13, cy - 16, 27, 16, A('#d98d5f')); R(cx - 13, cy - 16, 4, 16, A('#eeb07e')); R(cx + 9, cy - 16, 5, 16, A('#b06a4a'));
  for (let i = 0; i < 7; i++) R(cx - 17 + i, cy - 17 - i, 35 - i * 2, 1, A(i % 2 ? '#c4473c' : '#a43535')); R(cx - 17, cy - 16, 35, 1, A('#7d2a33'));
  R(cx - 3, cy - 10, 6, 10, A('#2b7f86')); R(cx + 5, cy - 11, 5, 5, os > .4 ? '#ffd766' : '#35506e'); R(cx + 7, cy - 11, 1, 5, A('#7d4a35')); R(cx - 9, cy - 11, 3, 4, os > .4 ? '#ffd766' : '#35506e');
  // suelo
  for (let y = suelo; y < H; y++) { const t = (y - suelo) / (H - suelo); R(0, y, W, 1, A(mez('#79b854', '#d99b57', Math.min(1, t * 2.4)))); }
  for (let i = 0; i < W * 1.4; i++) { const y = suelo + 1 + azar(i + 5) * (H - suelo), t = (y - suelo) / (H - suelo); R(azar(i + 300) * W, y, 1 + azar(i) * 2, 1, A(t < .35 ? '#5b9c43' : azar(i + 1) > .5 ? '#c08244' : '#edb673')); }
  // milpa
  const mata = (x, y, k) => { const g = A('#3f8f3b'), l = A('#8ccb4e'); for (let i = 0; i < k; i++) R(x, y - i, 1, 1, g); for (let i = 1; i < 5; i++) { const s = i % 2 ? 1 : -1, yy = y - i * k / 5; for (let j = 1; j < 6; j++) R(x + s * j, yy - Math.sin(j / 5 * 2.6) * 3 + (j > 4 ? 1 : 0), 1, 1, j < 3 ? g : l); } R(x - 1, y - k - 2, 3, 1, A('#f0cd62')); R(x, y - k - 4, 1, 4, A('#f0cd62')); R(x + 1, y - k * .55, 2, 4, A('#ffdf70')); };
  for (let i = 0; i < 5; i++) mata(5 + i * 9, suelo + 4 + (i % 2) * 2, 19 + (i % 3) * 2); for (let i = 0; i < 3; i++) mata(9 + i * 11, suelo + 12, 23 + (i % 2) * 2);
  // nopal
  const nx = Math.round(W * .95), ny = Math.round(H * .93), pe = (x, y, r, q) => { ctx.fillStyle = A('#2f7f4d'); for (let j = -q; j <= q; j++) { const w = Math.floor(r * Math.sqrt(1 - j * j / (q * q + .1))); ctx.fillRect(x - w, y + j, w * 2 + 1, 1); } ctx.fillStyle = A('#5cb668'); for (let j = -q + 2; j < q - 1; j += 3) ctx.fillRect(x - Math.floor(r / 2), y + j, 1, 1), ctx.fillRect(x + 1, y + j + 1, 1, 1); };
  pe(nx, ny - 6, 5, 8); pe(nx - 7, ny - 16, 4, 6); pe(nx + 4, ny - 19, 4, 6); R(nx - 8, ny - 24, 3, 2, A('#e8315f')); R(nx + 3, ny - 27, 3, 2, A('#e8315f'));
}
