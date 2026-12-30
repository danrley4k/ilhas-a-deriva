'use strict';
/* o curral por nível: o que vai por cima da cerca solta, em três versões (q: 0 Leve, 1 Média, 2 Alta). As regras estão em servidor/curral.js; a forma (formaCur) e os preços (CUR), em public/mundo.js.
   monta(q, f, y, nv): f é a volta da cerca vista de cima { cx, cz, p: [[x, z]…] em volta do meio, g: [1 se o lado i, de p[i] a p[i + 1], é porteira] }; y(x, z): altura do chão. Vai aos poucos (yield) e devolve { g: o que é sólido, v: os vitrais ou null (userData.domo: a altura em que a cúpula começa e quanto ela sobe), t: a palha ou null }.
   nv: 2 pés de pedra e ferro nos mourões e tábua no pé · 3 mais um telhado de palha no lado maior · 4 mais uma rede em postes de ferro · 5 o domo de bordo com vitrais, que fica no lugar da palha e da rede.
   Tipos do relevo da Alta: 3 madeira, 4 ferro, 7 pedra solta, 9 pano e corda, 13 metal limpo. */
window.MODELO_CURRAL = ({ forja, qN }) => {
  const { hypot, floor, round, sin, cos, PI, max, min } = Math, hs = (a, b = 0) => { const x = sin(a * 12.9898 + b * 78.233 + 1.7) * 43758.5453; return x - floor(x); }, le = (a, b, t) => a + (b - a) * t;
  const FE = '#4b555c', PALHA = ['#d9b562', '#c9a24c', '#e4c67a', '#bd9443', '#d2ad58'], BORDO = ['#8c3b26', '#a04a2e', '#7a3020'], OURO = '#e3b04a', VIDRO = [['#1f6fd0', '#2f9ce0'], ['#f09a10', '#f7bc30'], ['#d02a22', '#e8552a'], ['#149a62', '#3cbf80'], ['#7cc4ea', '#a5dcf0']];
  function* monta(q, f, y, nv) {
    const F = forja(q > 1, 1700 + round(abs_(f.cx) * 7 + abs_(f.cz))), P = f.p, n = P.length, C = [f.cx, f.cz], ps = P.map(([x, z]) => y(x, z)), lado = i => [P[i], P[(i + 1) % n], ps[i], ps[(i + 1) % n]]; let vid = null, pal = null;
    // o reforço: pé de pedra, cinta e ponta de ferro em cada mourão, e uma tábua larga no pé da cerca
    P.forEach(([x, z], i) => { const b = ps[i]; F.haste([x, b - .25, z], [x, b + .30, z], .23, qN(q, 5, 7, 10), ['#9a948a', '#8b857b', '#a7a196'][i % 3], 7, { r2: .19, topo: '#b3ada2' }); if (nv > 4) return; F.haste([x, b + .72, z], [x, b + .82, z], .118, qN(q, 5, 7, 10), FE, 4, q ? { topo: FE } : {}); if (!f.g[i] && !f.g[(i + n - 1) % n]) F.haste([x, b + 1.12, z], [x, b + 1.36, z], .115, qN(q, 4, 6, 8), FE, 4, { r2: .012 }); });
    for (let i = 0; i < n; i++) { if (f.g[i]) continue; const [A, B] = lado(i), L = hypot(B[0] - A[0], B[1] - A[1]), m = max(1, round(L / (q ? 1.2 : 2.2))), nx = (B[1] - A[1]) / L, nz = -(B[0] - A[0]) / L; for (let k = 0; k < m; k++) { const t0 = k / m, t1 = (k + 1) / m, a = [le(A[0], B[0], t0), le(A[1], B[1], t0)], b = [le(A[0], B[0], t1), le(A[1], B[1], t1)], ya = y(...a), yb = y(...b), v = (p, h, d, yy) => [p[0] + nx * d, yy + h, p[1] + nz * d]; F.hexa([v(a, .02, .06, ya), v(b, .02, .06, yb), v(b, .27, .06, yb), v(a, .27, .06, ya)], [v(a, .02, -.06, ya), v(b, .02, -.06, yb), v(b, .27, -.06, yb), v(a, .27, -.06, ya)], ['#b58653', '#a87a49', '#c09260'][(i + k) % 3], 3, { j: .05 }); } }
    yield;
    if (nv === 3 || nv === 4) { const T_ = forja(q > 1, 1900); palha(F, T_, q, f, y, C); if (T_.conta()) pal = yield* T_.fechaP(); }
    if (nv === 4) yield* rede(F, q, f, y, ps, C);
    if (nv > 4) vid = yield* domo(F, q, f, y, ps, C);
    return { g: yield* F.fechaP(), v: vid, t: pal };
  }
  const abs_ = Math.abs;
  // até onde vai o curral, do ponto (x, z) no rumo (dx, dz)
  const alcance = (f, x, z, dx, dz) => { let m = 99; const n = f.p.length; for (let i = 0; i < n; i++) { const [ax, az] = f.p[i], [bx, bz] = f.p[(i + 1) % n], ux = bx - ax, uz = bz - az, D = dx * uz - dz * ux; if (abs_(D) < 1e-6) continue; const t = ((ax - x) * uz - (az - z) * ux) / D, u = ((ax - x) * dz - (az - z) * dx) / D; if (t > .3 && u >= 0 && u <= 1) m = min(m, t); } return m; };
  // telhado de palha encostado no lado maior: baixo atrás, na cerca, e alto na frente
  function palha(F, T_, q, f, y, C) {
    // o lado: as peças seguidas, sem porteira, que formam quase uma reta (até 30 cm de barriga). De dois iguais, o que fica mais longe da porteira
    const n = f.p.length, pg = f.g.map((g, i) => g && f.p[i]).filter(Boolean)[0] || C; let mel = null, ml = 0; for (let i = 0; i < n; i++) { let a = f.p[i], alt = y(...a); for (let k = 1; k < n && !f.g[(i + k - 1) % n]; k++) { const b = f.p[(i + k) % n], L = hypot(b[0] - a[0], b[1] - a[1]); alt = max(alt, y(...b)); let reto = L > .5; for (let e = 1; e < k && reto; e++) { const p = f.p[(i + e) % n]; if (abs_((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / L > .30) reto = false; } if (!reto) break; const s = L + .02 * hypot((a[0] + b[0]) / 2 - pg[0], (a[1] + b[1]) / 2 - pg[1]); if (s > ml && L < 14) { ml = s; mel = [a, b, alt]; } } } if (!mel) return;
    const [A, B, ya] = mel, yb = ya, L = hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L; let nx = uz, nz = -ux; if ((C[0] - A[0]) * nx + (C[1] - A[1]) * nz < 0) { nx = -nx; nz = -nz; }
    const d = min(2.7, max(1.2, alcance(f, (A[0] + B[0]) / 2, (A[1] + B[1]) / 2, nx, nz) * .62)), pt = (u, w) => [A[0] + ux * u + nx * w, A[1] + uz * u + nz * w], base = max(ya, yb), hT = base + 1.72, hF = max(base, y(...pt(0, d)), y(...pt(L, d))) + 2.42, at = (u, w, h = 0) => { const p = pt(u, w); return [p[0], le(hT, hF, w / d) + h, p[1]]; }, N = qN(q, 4, 6, 9), pau = (a, b, r, c = '#8f6840') => F.haste(a, b, r, N, c, 3, { r2: r * .92, topo: '#d2a878' });
    for (const u of L > 6 ? [.12, L / 3, L * 2 / 3, L - .12] : L > 3 ? [.12, L / 2, L - .12] : [.12, L - .12]) for (const w of [.10, d - .10]) { const p = pt(u, w), b = y(...p); pau([p[0], b - .25, p[1]], at(u, w, -.10), .075); if (q && w > 1) for (const s of [1, -1]) if (u + s * .5 > 0 && u + s * .5 < L) pau([p[0], at(u, w)[1] - .62, p[1]], at(u + s * .48, w, -.12), .035); }
    for (const w of [.10, d - .10, ...(q ? [d / 2] : [])]) pau(at(-.30, w, -.06), at(L + .30, w, -.06), .06, '#9c7347');
    // a palha, em fiadas que caem para trás: a de cima cobre a de baixo
    const nr = qN(q, 3, 5, 7), W0 = -.38, W1 = d + .40, m2 = max(2, round((L + .8) / qN(q, 1.6, .8, .5))); for (let r = 0; r < nr; r++) { const w0 = le(W0, W1, r / nr), w1 = le(W0, W1, (r + 1) / nr) + (r < nr - 1 ? .10 : 0); for (let i = 0; i < m2; i++) { const u0 = -.40 + (L + .8) * i / m2, u1 = -.40 + (L + .8) * (i + 1) / m2, j = hs(i * 3 + r, r + 5), g = q ? .07 * hs(i, r * 7) : 0, c = T_.cor(PALHA[floor(hs(i + r * 5, 3) * 5)], 0, .90 + .16 * j), e = .13 + .03 * j; T_.hexa([at(u0, w0 - g, e), at(u1, w0 - g, e), at(u1, w1, .10), at(u0, w1, .10)], [at(u0, w0 - g, e - .11), at(u1, w0 - g, e - .11), at(u1, w1, -.02), at(u0, w1, -.02)], c, 3, { j: .05 });
      if (q && (r === 0 || r === nr - 1)) for (let k = 0; k < q * 2; k++) { const u = le(u0, u1, (k + .5) / (q * 2)), w = r ? w1 : w0 - g, s = r ? 1 : -1, l = .10 + .10 * hs(i * 4 + k, r); T_.haste(at(u, w - s * .05, .05), at(u + (hs(k, i) - .5) * .06, w + s * l, .02 - l * .5), .035, 3, PALHA[(i + k) % 5], 3, { r2: .006 }); } } }
    T_.haste(at(-.42, W1 - .06, .13), at(L + .42, W1 - .06, .13), .055, N, '#7d5a36', 3, { topo: '#d2a878' });
  }
  // rede: postes de ferro na volta, um mais alto no meio e as cordas entre eles, com barriga
  function* rede(F, q, f, y, ps, C) {
    const n = f.p.length, N = qN(q, 4, 6, 8), H = 3.0, yc = y(...C), alto = max(yc, ...ps) + 4.1, CO = ['#fbf1d2', '#efdfb0'], per = [];
    f.p.forEach(([x, z], i) => { const b = ps[i]; F.haste([x, b - .2, z], [x, b + H, z], .062, N, '#6c7882', 4); F.haste([x, b + H, z], [x, b + H + .14, z], .10, N, '#8d99a3', 13, { r2: .02 }); });
    F.haste([C[0], yc - .3, C[1]], [C[0], alto, C[1]], .085, N, '#6c7882', 4); F.haste([C[0], alto - .02, C[1]], [C[0], alto + .10, C[1]], .17, N, '#8d99a3', 13, { r2: .12, topo: '#a5b1ba' });
    for (let i = 0; i < n; i++) { const [ax, az] = f.p[i], j = (i + 1) % n, [bx, bz] = f.p[j], m = max(1, round(hypot(bx - ax, bz - az) / qN(q, 1.5, 1.0, .75))); for (let k = 0; k < m; k++) { const t = k / m; per.push([le(ax, bx, t), le(ps[i], ps[j], t) + H - .02 - .10 * sin(PI * t), le(az, bz, t)]); } }
    const K = qN(q, 4, 6, 8), M = per.length, r = q > 1 ? .017 : q ? .021 : .028, at = (j, k) => { const p = per[(j + M) % M], t = k / K; return [le(p[0], C[0], t), le(p[1], alto - .05, t) - .62 * sin(PI * t) * (1 - t * .35), le(p[2], C[1], t)]; };
    for (let j = 0; j < M; j++) { if (j % 6 === 5) yield; for (let k = 0; k < K; k++) { if (k >= K - 2 && j % 2 && k > 0) continue; F.haste(at(j, k), at(j, k + 1), k ? r : r * 1.3, 3, CO[(j + k) % 2], 9); F.haste(at(j, k), at(j + 1, k), k ? r : r * 2.2, k ? 3 : N > 5 ? 5 : 3, k ? CO[k % 2] : '#b89f68', 9); } }
  }
  // domo de bordo: pilares na volta, viga em anel e uma cúpula de nervuras com vitrais entre elas
  function* domo(F, q, f, y, ps, C) {
    const n = f.p.length, N = qN(q, 5, 7, 10), hb = max(...ps) + 2.62, V_ = forja(false, 88, false), per = [], cz_ = BORDO;
    let rm = 0; f.p.forEach(p => { rm += hypot(p[0] - C[0], p[1] - C[1]) / n; }); const H = min(5.2, max(1.9, rm * .74));
    f.p.forEach(([x, z], i) => { const b = ps[i]; F.haste([x, b + .30, z], [x, hb, z], .125, N, cz_[i % 3], 3, { r2: .108 }); for (const [h, r, e] of [[.30, .165, .10], [hb - b - .22, .165, .12]]) F.haste([x, b + h, z], [x, b + h + e, z], r, N, OURO, 13, q ? { topo: OURO } : {}); });
    for (let i = 0; i < n; i++) { const [ax, az] = f.p[i], j = (i + 1) % n, [bx, bz] = f.p[j], L = hypot(bx - ax, bz - az), m = max(1, round(L / qN(q, 2.4, 1.5, 1.05))); F.haste([ax, hb, az], [bx, hb, bz], .115, N, cz_[(i + 1) % 3], 3); if (q) F.haste([ax, hb + .13, az], [bx, hb + .13, bz], .045, qN(q, 3, 4, 6), OURO, 13);
      // arco de madeira entre dois pilares
      if (L > 1) { const K = qN(q, 2, 4, 6), pa = t => [le(ax, bx, t), hb - .10 - min(.75, L * .22) * Math.pow(abs_(t * 2 - 1), 2.2), le(az, bz, t)]; for (let k = 0; k < K; k++) F.haste(pa(k / K), pa((k + 1) / K), .055, qN(q, 3, 4, 6), cz_[2], 3); }
      for (let k = 0; k < m; k++) per.push([le(ax, bx, k / m), le(az, bz, k / m), k === 0]); }
    const M = per.length, K = qN(q, 4, 5, 7), fim = .15, at = (j, k, s = 0) => { const p = per[(j + M) % M], w = Math.acos(fim) * k / K, u = p[0] - C[0], v = p[1] - C[1], a = k / K, e = (cos(w) + s) * le(1, rm / (hypot(u, v) || 1), a * a * (3 - 2 * a)); return [C[0] + u * e, hb + .06 + H * sin(w) * (1 + s * .5), C[1] + v * e]; };
    for (let j = 0; j < M; j++) { if (j % 4 === 3) yield; for (let k = 0; k < K; k++) {
      const forte = per[j][2]; F.haste(at(j, k, .012), at(j, k + 1, .012), forte ? .070 : .040, forte ? qN(q, 4, 5, 7) : qN(q, 3, 4, 5), forte ? cz_[0] : cz_[1], 3); if (k) F.haste(at(j, k, .010), at(j + 1, k, .010), .036, qN(q, 3, 4, 5), k === 1 || k === K - 1 ? OURO : cz_[2], k === 1 || k === K - 1 ? 13 : 3);
      const par = VIDRO[k === 0 ? 0 : k === K - 1 ? 4 : (j + k) % 2 ? 1 + (floor(j / 2) + k) % 3 : 4], c = V_.cor(par[(j + k) % 2], 0, .95 + .1 * hs(j, k)), A = at(j, k), B = at(j + 1, k), D = at(j + 1, k + 1), E = at(j, k + 1), mx = (A[0] + D[0]) / 2 - C[0], mz = (A[2] + D[2]) / 2 - C[1], l = hypot(mx, mz) || 1, w = Math.acos(fim) * (k + .5) / K, N_ = [mx / l * cos(w), sin(w), mz / l * cos(w)], v = p => [p, N_, c, [0, 0], 0, .55]; V_.quad(v(A), v(B), v(D), v(E));
    } }
    // a lanterna do alto
    const t0 = hb + .06 + H * sin(Math.acos(fim)), R = rm * fim * 1.12 + .05; F.haste([C[0], t0 - .06, C[1]], [C[0], t0 + .16, C[1]], R, qN(q, 6, 10, 16), cz_[0], 3, { topo: cz_[1] }); F.haste([C[0], t0 + .16, C[1]], [C[0], t0 + .16 + R * 1.1 + .25, C[1]], R * 1.12, qN(q, 6, 10, 16), '#c2653c', 3, { r2: .03 }); const h = t0 + .16 + R * 1.1 + .22; F.haste([C[0], h, C[1]], [C[0], h + .62, C[1]], .05, qN(q, 4, 6, 8), OURO, 13, { r2: .008 });
    if (q) F.haste([C[0], h + .10, C[1]], [C[0], h + .22, C[1]], .11, qN(q, 4, 6, 10), OURO, 13, { r2: .06, topo: OURO });
    const V = yield* V_.fechaP(); V.userData.domo = [hb, H]; return V;
  }
  return { monta };
};
