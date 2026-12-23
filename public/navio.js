'use strict';
/* Navio Mercante: só o desenho e a tripulação. As medidas por onde se anda (casco, escadas, pranchas e cais) vêm de NAVIO, meiaN e pisoNavio, em mundo.js: mudando o modelo, mantenha-as.
   Visto de dentro do navio: x para o lado, y para cima (0 é a água), z para a proa. casco: madeira, barracas e cais; velas: tudo que se vê dos dois lados; boias: o anel da área segura (em volta do centro, sem girar);
   luzes: [x, y, z, alcance, tamanho do brilho], acesas de noite. o: { g } maior que 1 é o que brilha. gente: quem está a bordo.
   É montado em partes: cada yield é uma pausa, para não travar o jogo. É o modelo simples, um só para as três qualidades (ver "Falta fazer" em GRAFICOS.md). */
window.MODELO_NAVIO = function* ({ T, P, cil, cub, con, ico3, N, meiaN }) {
  const { D, POPA, PROA, CAIS_N: C } = N, casco = [], velas = [], luzes = [], boias = [], { sin, cos, PI, abs, atan2, hypot, min } = Math, lerp = (a, b, k) => a + (b - a) * k;
  // faixas de quatro pontos, juntas por cor
  const junto = destino => { const c = new Map(); return { quad(cor, a, b, d, e) { let p = c.get(cor); if (!p) c.set(cor, p = []); p.push(...a, ...b, ...d, ...a, ...d, ...e); }, tri(cor, a, b, d) { let p = c.get(cor); if (!p) c.set(cor, p = []); p.push(...a, ...b, ...d); }, fim(j = .05) { for (const [cor, p] of c) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); destino.push(P(g, cor, [0, 0, 0], [0, 0, 0], 1, j)); } } }; };
  const F = junto(casco), V = junto(velas), add = (...a) => casco.push(P(...a));

  /* ── casco e conveses ── */
  const W = [-32, -30, -28, -26, -23, -20, -17, -14, -10, -6, -3, 0, 2.5, 6, 10, 13, 16, 18.6, 21, 24, 26.5, 29, 31, 32.6, 33.6, 34], piso = w => w < -20 ? POPA : w > 21 ? PROA : D, largo = y => y < 0 ? lerp(.55, .9, (y + 2.8) / 2.8) : lerp(.9, 1, min(1, y / 3)), larg = w => w >= 34 ? 0 : w <= -32 ? meiaN(-31.99) : meiaN(w);
  const niveis = h => [[-2.8, 0, '#3b271a'], [0, 1.2, '#523420'], [1.2, 2.5, '#643f28'], [2.5, 3.85, '#a23b2c'], [3.85, 4.12, '#e2ae49'], ...(h > D ? [[4.12, h - .1, '#7c4d2d'], [h - .1, h + .12, '#e2ae49'], [h + .12, h + 1, '#6b4429']] : [[4.12, h + 1, '#6b4429']])];
  for (let i = 0; i < W.length - 1; i++) {
    const a = W[i], b = W[i + 1], m = (a + b) / 2, h = piso(m), la = larg(a), lb = larg(b), vao = m > 0 && m < 2.5;
    for (const s of [1, -1]) {
      for (const [y0, y1, cor] of niveis(h)) { const t = vao && y1 > h ? h : y1, p = (w, l, y) => [s * l * largo(y), y, w], q = [p(b, lb, y0), p(a, la, y0), p(a, la, t), p(b, lb, t)]; F.quad(cor, ...(s > 0 ? q : [q[1], q[0], q[3], q[2]])); }
      if (!vao) { const e = .3, ia = Math.max(0, la - e), ib = Math.max(0, lb - e), q = [[s * ia, h, a], [s * ib, h, b], [s * ib, h + 1, b], [s * ia, h + 1, a]]; F.quad('#8a5a36', ...(s > 0 ? q : [q[1], q[0], q[3], q[2]])); const t = [[s * ia, h + 1.02, a], [s * ib, h + 1.02, b], [s * (lb + .06), h + 1.02, b], [s * (la + .06), h + 1.02, a]]; F.quad('#d39a55', ...(s > 0 ? t : [t[1], t[0], t[3], t[2]])); }
    }
    // tábuas ao comprido, de 60 cm, com um risco escuro entre elas
    for (let k = 0; k < 26; k++) { const x0 = -7.8 + k * .6, c = (l, x) => Math.max(-l, min(l, x)); if (x0 > Math.max(la, lb) || x0 + .6 < -Math.max(la, lb)) continue; for (const [d0, d1, cor] of [[0, .55, ['#c4965f', '#bd8f59', '#c99c66', '#b98a55'][(k * 7 + (k >> 2)) % 4]], [.55, .6, '#7d5631']]) F.quad(cor, [c(la, x0 + d0), h, a], [c(lb, x0 + d0), h, b], [c(lb, x0 + d1), h, b], [c(la, x0 + d1), h, a]); }
  }
  yield;
  // espelho de popa, com janelas acesas
  { const b = larg(-32); for (const [y0, y1, cor] of niveis(POPA)) F.quad(cor, [b * largo(y0), y0, -32], [-b * largo(y0), y0, -32], [-b * largo(y1), y1, -32], [b * largo(y1), y1, -32]); F.quad('#8a5a36', [-b, POPA, -31.7], [b, POPA, -31.7], [b, POPA + 1, -31.7], [-b, POPA + 1, -31.7]);
    for (const x of [-3.9, -1.3, 1.3, 3.9]) add(cub(1.5, 1.35, .16), '#ffdc86', [x, 5.55, -32.02], [0, 0, 0], 1, .02, { g: 1.7 }), add(cub(1.8, .16, .3), '#e2ae49', [x, 6.35, -32.05]), add(cub(1.8, .16, .3), '#e2ae49', [x, 4.75, -32.05]); }
  // paredes dos castelos
  { const l = larg(-20), m = larg(21); F.quad('#8a5a36', [-l, D, -20], [l, D, -20], [l, POPA, -20], [-l, POPA, -20]); F.quad('#8a5a36', [m, D, 21], [-m, D, 21], [-m, PROA, 21], [m, PROA, 21]); }
  add(cub(1.7, 2.3, .12), '#e2ae49', [0, D + 1.15, -19.97]); add(cub(1.4, 2.1, .16), '#56321d', [0, D + 1.05, -19.94]); add(ico3(.08), '#e2ae49', [.5, D + 1.05, -19.82]);
  for (const x of [-2.1, 2.1, -6.4, 6.4]) add(cub(.9, .9, .1), '#ffdc86', [x, D + 1.6, -19.95], [0, 0, 0], 1, .02, { g: 1.6 }), add(cub(1.08, .12, .2), '#e2ae49', [x, D + 1.1, -19.93]);
  // grade dos castelos
  const grade = (x0, x1, y, z) => { add(cub(abs(x1 - x0), .13, .18), '#d39a55', [(x0 + x1) / 2, y + .93, z]); const n = Math.round(abs(x1 - x0) / .62); for (let i = 0; i <= n; i++) add(cil(.045, .06, .9, 5), '#8a5a36', [lerp(x0, x1, i / n), y + .45, z]); };
  grade(-3.2, 3.2, POPA, -20.17); for (const s of [1, -1]) { grade(s * 5.4, s * 7.2, POPA, -20.17); grade(s * 1.5, s * 6.3, PROA, 21.17); }
  yield;
  // escadas
  for (const s of [1, -1]) { for (let k = 0; k < 8; k++) { const z = -20 + .275 + .55 * k, y = lerp(POPA, D, (z + 20) / 4.4); add(cub(2.2, y - D, .55), k & 1 ? '#a9764a' : '#b98553', [s * 4.3, (y + D) / 2, z]); } for (const x of [3.15, 5.45]) add(cub(.1, .12, 5.2), '#d39a55', [s * x, 6.5, -17.9], [.567, 0, 0]), add(cil(.06, .07, 1, 5), '#8a5a36', [s * x, D + .5, -15.7]); }
  for (let k = 0; k < 6; k++) { const z = 17.6 + .283 + .567 * k, y = lerp(D, PROA, (z - 17.6) / 3.4); add(cub(3, y - D, .567), k & 1 ? '#a9764a' : '#b98553', [0, (y + D) / 2, z]); }

  yield;
  /* ── mastros, velas e bandeirinhas ── */
  const mastro = (z, y, h, r) => { add(cil(r * .6, r, h, 10), '#9a6a3e', [0, y + h / 2, z]); add(cil(r * 1.35, r * 1.5, .5, 10), '#e2ae49', [0, y + .25, z]); }, verga = (z, y, l) => add(cil(.15, .15, l * 2, 6), '#7a4e2f', [0, y, z + .34], [0, 0, PI / 2]);
  mastro(-11, D, 25, .48); mastro(7, D, 31, .52); mastro(25, PROA, 22, .42);
  const vela = (z, y0, y1, l0, l1, bojo) => { const n = 9, m = 6, pt = (i, k) => { const u = i / n * 2 - 1, t = k / m, l = lerp(l0, l1, t); return [u * l, lerp(y0, y1, t) + (k === 0 ? .5 * (1 - u * u) : 0), z + .4 + bojo * sin(PI * (.1 + .85 * (1 - t))) * (1 - .3 * u * u)]; }; for (let i = 0; i < n; i++) for (let k = 0; k < m; k++) V.quad(i & 1 ? '#d9553f' : '#f6ecd6', pt(i, k), pt(i + 1, k), pt(i + 1, k + 1), pt(i, k + 1)); };
  for (const [z, l] of [[-11, [[13, 20.6, 6.9, 6, 1.7], [21.8, 27.6, 5.4, 4.4, 1.3]]], [7, [[13.4, 22, 8.4, 7.4, 2.1], [23.4, 30.6, 6.9, 5.4, 1.6]]], [25, [[13.4, 19.8, 6.2, 5.4, 1.5], [21, 26, 4.9, 4, 1.2]]]]) for (const [y0, y1, a, b, q] of l) { vela(z, y0, y1, a, b, q); verga(z, y1 + .1, b + .5); if (z === 7 && y0 < 14) { casco.push(P(cil(2.1, 2.1, .55, 18), '#f0b429', [0, 17.4, z + .4 + q * .97], [PI / 2, 0, 0]), P(cil(1.5, 1.5, .62, 4), '#b97a14', [0, 17.4, z + .4 + q * .97], [PI / 2, 0, 0])); } }
  add(cil(1.25, .95, 1.1, 10, 1, true), '#7a4e2f', [0, 32.4, 7]); add(cil(1.3, 1.3, .12, 10), '#d39a55', [0, 33, 7]);      // cesto da gávea
  add(cil(.12, .27, 11, 7), '#9a6a3e', [0, PROA + 2.5, 38], [1.243, 0, 0]); add(con(.55, 1.6, 8), '#f0b429', [0, 5, 34.5], [1.9, 0, 0]); add(ico3(.55), '#f0b429', [0, 5.3, 34.2]);
  V.tri('#f6ecd6', [0, 26.5, 25.2], [0, PROA + 3.9, 42], [0, PROA + 2, 33.6]);
  V.quad('#2f8f8b', [0, 36.6, 7], [0, 36.3, 3.4], [0, 34.9, 3.4], [0, 35, 7]); V.quad('#2f8f8b', [0, 29.9, -11], [0, 29.6, -13.8], [0, 28.6, -13.8], [0, 28.6, -11]); add(cil(.07, .07, 3, 5), '#e2ae49', [0, 35.4, 7]); add(cil(.06, .06, 2, 5), '#e2ae49', [0, 29.4, -11]);
  yield;
  const CB = ['#ff6b4a', '#ffd23f', '#3fa7a0', '#8a5bb5', '#f1e8d4'], fio = (a, b, cai) => { const L = hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]), n = Math.round(L / .8), p = t => [lerp(a[0], b[0], t), lerp(a[1], b[1], t) - cai * 4 * t * (1 - t), lerp(a[2], b[2], t)]; for (let i = 0; i < n; i++) { const q = p(i / n), r = p((i + 1) / n), m = p((i + .5) / n), k = .82; V.quad('#5a3a22', q, r, [r[0], r[1] - .05, r[2]], [q[0], q[1] - .05, q[2]]); V.tri(CB[i % 5], [lerp(q[0], r[0], .1), q[1], lerp(q[2], r[2], .1)], [lerp(q[0], r[0], .9), r[1], lerp(q[2], r[2], .9)], [m[0], m[1] - k, m[2]]); } };
  fio([0, 12.6, -11], [0, 12.9, 7], 1.7); fio([0, 12.9, 7], [0, 12.6, 25], 1.7); for (const s of [1, -1]) { fio([0, 12.4, -11], [s * 7.2, D + 3.1, -2.2], .9); fio([0, 12.7, 7], [s * 7.2, D + 3.1, -2.2], .8); fio([0, 12.7, 7], [s * 7.1, D + 3.1, 15.2], .9); fio([0, 12.4, -11], [s * 7.1, POPA + 1.2, -20.2], .8); }

  yield;
  /* ── lanternas ── */
  const lanterna = (x, y, z, h, q = 1) => { add(cil(.05, .07, h, 6), '#4a3222', [x, y + h / 2, z]); add(cub(.3 * q, .4 * q, .3 * q), '#ffd98a', [x, y + h + .16 * q, z], [0, 0, 0], 1, .02, { g: 2 }); add(con(.3 * q, .22 * q, 4), '#4a3222', [x, y + h + .47 * q, z], [0, PI / 4, 0]); luzes.push([x, y + h + .16, z, 7.5 * q, 1.5 * q]); };
  for (const s of [1, -1]) { for (const z of [-14.2, -2.2, 4.4, 15.2]) lanterna(s * (larg(z) - .15), D + 1, z, 1.9); lanterna(s * 7.1, POPA + 1, -20.4, .9); lanterna(s * 5.5, PROA + 1, 26, .9); for (const z of [-15.6, 15.6]) lanterna(s * 12.3, C, z, 2.1); } lanterna(0, POPA + 1, -31.8, 1.5, 1.5);

  yield;
  /* ── barracas: balcão, toldo listrado e mercadoria ── */
  const barraca = (s, z, c1, c2) => {
    const x = s * 4.9; add(cub(.8, .95, 3), '#8a5a36', [x, D + .48, z]); add(cub(1.02, .1, 3.2), '#dba866', [x, D + 1, z]); add(cub(.06, .5, 2.6), c1, [x - s * .42, D + .55, z]);
    for (const q of [-1.65, 1.65]) add(cil(.06, .07, 2.5, 6), '#6b4429', [s * 4.25, D + 1.25, z + q]), add(cil(.06, .07, 3, 6), '#6b4429', [s * 6.95, D + 1.5, z + q]);
    for (let i = 0; i < 7; i++) { const w = z - 1.68 + i * .56, c = i & 1 ? c2 : c1; add(cub(3.35, .07, .56), c, [s * 5.5, D + 2.82, w], [0, 0, s * .17], 1, .03); add(cub(.05, .34, .5), c, [s * 3.86, D + 2.4, w], [0, 0, 0], 1, .03); }
    add(cub(.2, .26, .2), '#ffd98a', [s * 5.4, D + 2.45, z], [0, 0, 0], 1, .02, { g: 2 }); luzes.push([s * 5.4, D + 2.4, z, 5, .9]); return x; };
  const caixote = (x, y, z, e = .8, r = 0) => { add(cub(e, e, e), '#b07c48', [x, y + e / 2, z], [0, r, 0]); for (const k of [.12, .88]) add(cub(e * 1.06, e * .13, e * 1.06), '#8a5a36', [x, y + e * k, z], [0, r, 0]); }, barril = (x, y, z, e = 1) => { add(cil(.36 * e, .36 * e, .95 * e, 10), '#a26c3c', [x, y + .48 * e, z]); for (const k of [.2, .75]) add(cil(.39 * e, .39 * e, .09 * e, 10), '#59656c', [x, y + .95 * e * k, z]); };
  { const x = barraca(-1, -6.5, '#3f7fd0', '#f1e8d4'); for (let i = 0; i < 3; i++) add(cil(.09, .09, .8, 7), '#8a5a36', [x, D + 1.14, -7.7 + i * .2], [0, 0, PI / 2]); add(cil(.09, .09, .8, 7), '#a9713f', [x, D + 1.3, -7.6], [0, 0, PI / 2]); for (let i = 0; i < 4; i++) add(ico3(.17), '#8d979c', [x + (i & 1) * .24 - .1, D + 1.16, -6.7 + i * .16]); add(cub(.5, .3, .5), '#e9dcc0', [x, D + 1.2, -5.5]); add(cub(.34, .12, .22), '#c6d2d9', [x + .1, D + 1.1, -6]); caixote(-6.6, D, -8.6); }
  { const x = barraca(1, -6.5, '#e0a52e', '#fff3d9'); for (let i = 0; i < 9; i++) add(ico3(.12, 1), ['#e5442f', '#ff9a2a', '#7fc04a'][i % 3], [x + (i % 3) * .2 - .2, D + 1.14 + (i > 5 ? .12 : 0), -7.6 + (i / 3 | 0) * .2]); add(cil(.3, .22, .24, 9), '#59656c', [x, D + 1.16, -6.4]); add(cil(.27, .27, .05, 9), '#d9812f', [x, D + 1.28, -6.4], [0, 0, 0], 1, .02, { g: 1.2 }); for (let i = 0; i < 3; i++) add(ico3(.16, 1), '#7a5230', [x, D + 1.18, -5.8 + i * .28]); barril(6.7, D, -8.7); }
  { const x = barraca(-1, 6.6, '#3aa66a', '#f1e8d4'); add(cil(.03, .04, .7, 6), '#e2ae49', [x, D + 1.4, 6.6]); add(cub(.06, .05, 1), '#e2ae49', [x, D + 1.72, 6.6], [.1, 0, 0]); for (const q of [-.46, .46]) add(cil(.2, .12, .07, 9), '#f0b429', [x, D + 1.42 - q * .1, 6.6 + q]); for (let i = 0; i < 6; i++) add(cil(.09, .09, .05, 9), '#ffd23f', [x + .12 * (i % 2), D + 1.08 + .05 * i, 5.6]); add(ico3(.26, 1), '#b98552', [x, D + 1.22, 7.7], [0, 0, 0], [1, .85, 1]); caixote(-6.6, D, 8.7, .7, .3); }
  { const x = barraca(1, 6.6, '#8a5bb5', '#ffe9a8'); add(ico3(.18, 0), '#ffe47a', [x, D + 1.3, 5.7], [.4, .3, 0], 1, .02, { g: 1.5 }); add(cil(.1, .14, .3, 7), '#5ccb4b', [x, D + 1.2, 6.3], [0, 0, 0], 1, .02, { g: 1.2 }); add(cil(.1, .14, .3, 7), '#ff7ac0', [x + .1, D + 1.2, 6.65], [0, 0, 0], 1, .02, { g: 1.2 }); add(con(.13, .5, 5), '#9fdcff', [x, D + 1.3, 7.2], [0, 0, .1], 1, .02, { g: 1.3 }); add(ico3(.15, 1), '#f7fbff', [x, D + 1.18, 7.7]); add(cub(.7, .5, .9), '#6b4429', [6.7, D + .25, 8.6]); add(cub(.74, .12, .94), '#e2ae49', [6.7, D + .55, 8.6]); }
  yield;
  // canto do ferreiro
  add(cub(.5, .5, .5), '#6b4429', [-4.9, D + .25, 12.2]); add(cub(.34, .2, .74), '#4d585f', [-4.9, D + .62, 12.2]); add(con(.14, .34, 4), '#4d585f', [-4.9, D + .64, 12.72], [PI / 2, 0, 0]); add(cil(.5, .36, .7, 9), '#4d4744', [-4.9, D + .35, 13.4]); add(cil(.42, .42, .08, 9), '#ff7a2e', [-4.9, D + .7, 13.4], [0, 0, 0], 1, .05, { g: 2 }); luzes.push([-4.9, D + .95, 13.4, 4.5, 1.3]);
  barril(4.4, D, 12.4); barril(5.1, D, 12.9); barril(4.7, D + .95, 12.65, .9); caixote(5.6, D, 14.4, 1.1, .2); caixote(5.5, D + 1.1, 14.3, .7, .6); caixote(-5.3, D, -13.5, 1.2, .1); caixote(-5, D + 1.2, -13.4, .8, .5); barril(5, D, -13); barril(5.7, D, -13.5); caixote(1.7, D, -11.4, .9, .4); barril(-1.6, D, 7.7); barril(-3, POPA, -29.5); caixote(3.2, POPA, -29.4, 1, .3); barril(3.4, PROA, 24);
  // leme
  add(cub(.34, 1.05, .34), '#6b4429', [0, POPA + .5, -23.7]); add(new T.TorusGeometry(.6, .06, 6, 16), '#a9713f', [0, POPA + 1.3, -23.45]); for (let i = 0; i < 4; i++) add(cub(.055, 1.6, .055), '#8a5a36', [0, POPA + 1.3, -23.45], [0, 0, i * PI / 4]); add(cil(.12, .12, .12, 8), '#e2ae49', [0, POPA + 1.3, -23.42], [PI / 2, 0, 0]);

  /* ── cais flutuante e prancha, dos dois lados ── */
  for (const s of [1, -1]) {
    yield; for (let i = 0; i < 40; i++) { const z = -15.6 + i * .8, b = larg(z); add(cub(12.6 - b, .15, .74), ['#b98a55', '#c4965f', '#ad7f4c'][i % 3], [s * (12.6 + b) / 2, C - .075, z]); }
    for (const x of [8.4, 12.35]) add(cub(.28, .42, 32), '#6b4429', [s * x, C - .36, 0]); for (let i = 0; i < 7; i++) add(cil(.52, .52, 1.7, 10), '#8a5a36', [s * 11.6, .12, -15 + i * 5], [0, 0, PI / 2]); for (let i = 0; i < 6; i++) add(cil(.15, .19, .75, 8), '#5a3a22', [s * 12.25, C + .36, -13.2 + i * 5.3]), add(cil(.21, .21, .09, 8), '#d6b98a', [s * 12.25, C + .5, -13.2 + i * 5.3]);
    const L = hypot(10, D - C), r = -atan2(D - C, 10); for (let i = 0; i < 22; i++) { const t = (i + .5) / 22; add(cub(2.1, .1, L / 22 * .92), i & 1 ? '#c4965f' : '#b98a55', [s * 8.65, lerp(C, D, t) - .05, -10 + 10 * t], [r, 0, 0]); }
    for (const x of [7.75, 9.6]) add(cub(.15, .3, L), '#6b4429', [s * x, (C + D) / 2 - .22, -5], [r, 0, 0]); add(cub(2.35, .15, 2.5), '#c4965f', [s * 8.55, D - .075, 1.25]); for (const z of [.15, 2.35]) add(cub(.22, D + .6, .22), '#6b4429', [s * 9.55, (D - .6) / 2, z]); add(cub(.18, 2.2, .18), '#6b4429', [s * 9.55, 1.6, -4]);
    for (let i = 0; i < 5; i++) { const t = i / 4; add(cil(.05, .06, 1, 5), '#8a5a36', [s * 9.62, lerp(C, D, t) + .5, -10 + 10 * t]); } add(cub(.08, .1, L), '#d39a55', [s * 9.62, (C + D) / 2 + 1, -5], [r, 0, 0]); add(cub(.08, .1, 2.5), '#d39a55', [s * 9.62, D + 1, 1.25]); add(cil(.05, .06, 1, 5), '#8a5a36', [s * 9.62, D + .5, 2.42]); add(cub(2, .1, .08), '#d39a55', [s * 8.65, D + 1, 2.42]);
  }
  yield;
  F.fim(); V.fim(.04);
  // boias: até onde vai a área segura
  for (let i = 0; i < 18; i++) { const a = i / 18 * 2 * PI, x = sin(a) * N.zona, z = cos(a) * N.zona; boias.push(P(cil(.75, .85, .55, 10), '#f6ecd6', [x, .15, z]), P(cil(.8, .8, .2, 10), '#2f9e6a', [x, .2, z]), P(con(.55, 1.2, 9), '#2f9e6a', [x, 1, z]), P(ico3(.16), '#b8ffd6', [x, 1.75, z], [0, 0, 0], 1, .02, { g: 1.8 })); }

  /* ── tripulação ──
     s cor do chapéu, f mulher, v [pele, cabelo, corte, camisa, calça, lenço]; u, w onde fica e yaw para onde olha (0 é a proa); anda: caminho em volta, vel em m/s; lj: aba da loja; mao: o que segura; mart: bate o martelo; leve: aparece também na qualidade Leve */
  const gente = [
    { n: 'Dona Marola', lj: 'mat', s: 1, f: 1, v: [3, 2, 1, 4, 0, 2], u: -6, w: -6.5, yaw: PI / 2, leve: 1 }, { n: 'Tia Brasa', lj: 'com', s: 2, f: 1, v: [6, 1, 0, 1, 5, 0], u: 6, w: -6.5, yaw: -PI / 2, leve: 1 },
    { n: 'Seu Anzol', lj: 'ven', s: 0, f: 0, v: [0, 6, 0, 0, 1, 3], u: -6, w: 6.6, yaw: PI / 2, leve: 1 }, { n: 'Madame Estrela', lj: 'rar', s: 3, f: 1, v: [4, 7, 2, 2, 7, 4], u: 6, w: 6.6, yaw: -PI / 2, leve: 1 },
    { n: 'Mestre Bigorna', s: 2, f: 0, v: [5, 1, 1, 7, 5, 0], u: -5.8, w: 12.2, yaw: PI / 2, mao: 'fH', mart: 1, leve: 1, fala: ['Estou montando a forja do navio. Na próxima viagem eu aprimoro a sua arma.', 'Junte Pó de Estrela. Você vai precisar.', 'De +1 a +5! Mas aviso: às vezes dá errado.'] },
    { n: 'Capitão Bento', s: 3, f: 0, v: [2, 6, 0, 6, 4, 1], u: 0, w: -24.5, yaw: 0, leve: 1, fala: ['Aqui a bordo é paz. Briga, só fora das boias verdes.', 'Ficamos 15 minutos e seguimos viagem. Ouça o sino!', 'Já vi um colosso virar uma jangada com um tapa.'] },
    { n: 'Guarda', s: 1, f: 0, v: [1, 1, 0, 5, 7, 7], u: 6.3, w: 3.5, yaw: PI / 2, mao: 'fL', fala: ['Pode subir. Armas guardadas, por favor.', 'Ninguém ataca ninguém aqui.'] }, { n: 'Guarda', s: 1, f: 1, v: [3, 0, 0, 5, 7, 7], u: -6.3, w: 3.5, yaw: -PI / 2, mao: 'fL', fala: ['Bem-vindo a bordo.', 'Os tubarões não passam das boias.'] },
    { n: 'Marujo', s: 0, f: 0, v: [0, 2, 0, 0, 0, 0], anda: [[-2, -14], [2.2, -14], [2.4, 15.5], [-2.2, 15.5]], vel: 1.35, leve: 1, fala: ['Já limpei este convés três vezes hoje.', 'Cuidado com o balde!'] }, { n: 'Marujo', s: 2, f: 1, v: [6, 1, 1, 6, 1, 2], anda: [[2.6, 14.5], [2.6, -13], [-2.7, -13], [-2.7, 14.5]], vel: 1.2, fala: ['O vento mudou. Vem chuva.', 'Tia Brasa faz o melhor banquete do mar.'] },
    { n: 'Marujo', s: 3, f: 0, v: [7, 1, 0, 3, 3, 5], anda: [[-3.4, -22.5], [3.4, -22.5], [3.6, -28], [-3.6, -28]], vel: 1, fala: ['Daqui dá para ver o farol de todo mundo.'] }, { n: 'Marujo', s: 0, f: 1, v: [4, 5, 2, 0, 4, 5], anda: [[-3, 23], [3, 23], [2, 28.5], [-2, 28.5]], vel: .9, fala: ['Terra à vista! Várias, aliás.'] },
    { n: 'Carregador', s: 2, f: 0, v: [5, 1, 1, 1, 5, 3], anda: [[11.2, -13], [11.2, 13]], vel: 1.4, leve: 1, fala: ['Encoste a jangada aqui e suba pela prancha.'] }, { n: 'Carregador', s: 1, f: 0, v: [1, 3, 0, 4, 2, 6], anda: [[-11.2, 13], [-11.2, -13]], vel: 1.25, fala: ['Encoste a jangada aqui e suba pela prancha.'] },
    { n: 'Viajante', s: 3, f: 1, v: [2, 4, 1, 3, 2, 1], u: 3.6, w: -5.6, yaw: PI / 2, fala: ['Estou juntando moedas para o Pó de Estrela.'] }, { n: 'Viajante', s: 0, f: 0, v: [3, 2, 0, 2, 1, 4], u: -3.5, w: 7.6, yaw: -PI / 2, fala: ['Ele só compra um pouco de cada um por visita.'] }];
  return { casco, velas, luzes, boias, gente };
};
