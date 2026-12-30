'use strict';
/* A muralha em volta da ilha: o desenho de um trecho, em três versões (q: 0 Leve, 1 Média, 2 Alta). As regras estão em servidor/muralha.js e os lugares em public/mundo.js (MURO, trecho).
   trecho(F, q, T, y, nv, g, st, sem, B): põe na forja F o trecho T [x0, z0, x1, z1], contado do meio da ilha. y(x, z): altura do chão; nv: 1 madeira (toras), 2 pedra, 3 pedra nível 2 (escura, com cintas de ferro); g: portão (a passagem tem 2 × MURO.vao(comprimento)); a: altura (0 a 2, um metro cada); aP: a do vizinho de trás (o pilar entre os dois segue o mais alto); st: 0 inteiro, 1 gasto, 2 quase caindo; sem: o número do trecho; B: o vizinho seguinte não está de pé (fecha a ponta com mais um pilar).
   folha(q, nv, G): uma folha do portão, da dobradiça (x = 0) até o meio da passagem. A página põe as duas MURO.dob para dentro da linha da muralha e abre para dentro.
   Nos pilares, de quatro em quatro: tocha (sem % 4 == 0) e bandeira (sem % 4 == 2). O clarão da tocha é pintado nas pedras em volta (aG) e só aparece de noite.
   Tipos do relevo da Alta: 1 parede de pedra, 3 madeira, 4 ferro, 7 pedra solta, 10 casca. */
window.MODELO_MURALHA = ({ forja, qN, MURO, ruido }) => {
  const { hypot, floor, round, sin, PI, max, min } = Math, hs = (a, b = 0) => { const x = sin(a * 12.9898 + b * 78.233 + 3.7) * 43758.5453; return x - floor(x); };
  const PED2 = ['#a3abb1', '#959da4', '#b0b8bd', '#8a9299', '#a9b0b6'], PED1 = ['#a39c8c', '#968f80', '#b0a998', '#8b8577', '#a8a08d'], TORA = ['#a8764a', '#97683f', '#b48353', '#8d6039'], FE = '#4b555c';
  const mis = (a, b, t) => [0, 1, 2].map(i => a[i] + (b[i] - a[i]) * max(0, min(1, t))), ss = (a, b, v) => { const t = max(0, min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
  function trecho(F, q, T, y, nv, g, st, sem, B, a = 0, aP = 0) {
    const [x0, z0, x1, z1] = T, L = hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = uz, nz = -ux, ch = u => y(x0 + ux * u, z0 + uz * u), p = (u, h, d, b = ch(u)) => [x0 + ux * u + nx * d, b + h, z0 + uz * u + nz * d];      // d > 0: para fora da ilha
    const bloco = (a, b, h0, h1, d0, d1, cor, tipo, o) => { const ya = ch(a), yb = ch(b); F.hexa([p(a, h0, d1, ya), p(b, h0, d1, yb), p(b, h1, d1, yb), p(a, h1, d1, ya)], [p(a, h0, d0, ya), p(b, h0, d0, yb), p(b, h1, d0, yb), p(a, h1, d0, ya)], cor, tipo, o); }, esc = 1 - st * .09;
    const MUS = F.cor('#6f8f3c'), LIMO = F.cor('#4d6a30'), i0 = F.L.p.length, fogo = [];
    // pedra com musgo: h é a altura no trecho, t a altura do topo. Pega embaixo, em cima e em manchas
    const musgo = (c, X, h, Z, t, n = 0) => { const m = ruido(X * .9 + 3, Z * .9 + h * 1.1 + 3), k = ss(.60, .92, m + ss(.6, .0, h) * .20 + (n > .4 ? .22 : 0) + ss(t - .4, t, h) * .08); return mis(c, m > .66 ? MUS : LIMO, k * .62); };
    const pinta = (c, k = 1) => F.cor(c, 0, esc * k), G = MURO.vao(L), vaos = g ? [[0, L / 2 - G - .12], [L / 2 + G + .12, L]] : [[0, L]];
    const S = a * MURO.SOBE, SP = Math.max(a, aP) * MURO.SOBE;
    // a chama de braseiro e de tocha: O é o pé do fogo, R a largura e H a altura
    const chama = (O, R, H) => {
      fogo.push([O[0], O[1] + .15, O[2]]);
      const n0 = F.L.n.length; if (!q) { const A = F.cor('#ffd257'), B = F.cor('#ff7a1c'), N = [0, 1, 0]; for (let e = 0; e < 4; e++) { const w = e * PI / 2, z = w + PI / 2, v = a => [[O[0] + sin(a) * R, O[1], O[2] + sin(a + PI / 2) * R], [sin(a), .2, sin(a + PI / 2)], A, [0, 0], 0, 1.5]; F.tri(v(w), v(z), [[O[0], O[1] + H, O[2]], N, B, [0, 0], 0, 1.5]); } } else for (const [k, c0, c1, gl] of q > 1 ? [[1, '#ff7a1c', '#ffd35a', 1.25], [.58, '#ffe07a', '#fff6c8', 1.8]] : [[1, '#ff8a24', '#ffe07a', 1.5]]) F.malha((a, v) => { const w = a * 2 * PI, e = R * k * Math.pow(sin(PI * Math.pow(v * .96 + .02, .62)), 1.1) * (1 + .16 * sin(w * 3 + v * 5)); return [O[0] + sin(w) * e + .05 * v * v * nx + .04 * sin(v * 6), O[1] + H * k * v - .02, O[2] + sin(w + PI / 2) * e + .05 * v * v * nz]; }, qN(q, 4, 6, 8), qN(q, 2, 4, 6), (a, v) => mis(F.cor(c1), F.cor(c0), v), 0, { volta: 1, meio: [O[0], O[1] + H * .3 * k, O[2]], g: gl });
      for (let i = n0; i < F.L.n.length; i += 3) { F.L.n[i] = 0; F.L.n[i + 1] = 1; F.L.n[i + 2] = 0; }      // o fogo não tem lado escuro
    };
    // o que vai no pilar que começa o trecho: tocha ou bandeira. b: altura do chão ali
    const enfeite = (u, S, b) => { const X = x0 + ux * u, Z = z0 + uz * u, P = (d, h, e = 0) => [X + nx * d + ux * e, b + h, Z + nz * d + uz * e], tp = nv > 1 ? 3.0 + S - (q ? 0 : .14) : 2.85 + S;
      if (sem % 4 === 0) {      // braseiro de ferro em cima do pilar de pedra; tocha amarrada na ponta do poste de madeira
        const f0 = nv > 1 ? tp + .16 : tp + .34, D = nv > 1 ? 0 : .42; if (nv > 1) { F.haste(P(0, tp - .02), P(0, tp + .20), .15, qN(q, 5, 7, 12), pinta(FE), 4, { r2: .27 }); if (q) for (let i = 0; i < 4; i++) { const w = i / 4 * 2 * PI + .4; F.haste(P(sin(w) * .22, tp + .12, sin(w + PI / 2) * .22), P(sin(w) * .33, tp + .34, sin(w + PI / 2) * .33), .022, qN(q, 3, 4, 5), pinta(FE), 4, { r2: .006 }); } } else { F.haste(P(.20, tp - .75), P(D, tp + .28), .045, qN(q, 3, 5, 8), '#5c3b20', 3, { r2: .065 }); if (q) F.haste(P(D - .02, tp + .16), P(D + .01, tp + .38), .085, qN(q, 4, 7, 10), '#3a2a20', 9, { r2: .10 }); }
        chama(P(D, f0), nv > 1 ? .22 : .13, nv > 1 ? .62 : .46);
      } else if (sem % 4 === 2) {      // bandeira de pano nas duas faces, com a ponta em V e a faixa dourada
        const w = nv > 1 ? .30 : .24, h1 = 2.42 + S, h0 = h1 - 1.25, d0 = nv > 1 ? .50 : .34, VE = F.cor('#b5342c', 0, esc), ES = F.cor('#7d1f1e', 0, esc), OU = F.cor('#e3b04a', 0, esc); for (const s of [1, -1]) { const N = [nx * s, 0, nz * s], v = (e, h, c, k = 0) => [P(s * (d0 + k), h, e * w), N, c, [e * w, h], 9, 0]; if (q) F.haste(P(s * d0, h1 + .02, -w - .08), P(s * d0, h1 + .02, w + .08), .025, qN(q, 3, 5, 8), '#6b4526', 3, { topo: '#8a5c34' });
          if (!q) { F.quad(v(-1, h1, VE), v(1, h1, VE), v(1, h0 + .2, ES, .05), v(-1, h0 + .2, ES, .05)); F.tri(v(-.5, h1 - .35, OU, .03), v(.5, h1 - .35, OU, .03), v(0, h1 - .85, OU, .06)); continue; }
          const M = qN(q, 3, 5, 9), K = qN(q, 2, 4, 6), y_ = (e, t) => h1 - t * (1.25 - .26 * (1 - Math.abs(e))), dob = (e, t) => .03 + .045 * t * sin(e * 4 + t * 5 + sem) + .04 * t, cr = (e, t) => { const m = Math.abs(e) > .80 || t > .93; return m ? OU : mis(VE, ES, t * .8); }; for (let i = 0; i < K; i++) for (let j = 0; j < M; j++) { const e0 = i / K * 2 - 1, e1 = (i + 1) / K * 2 - 1, t0 = j / M, t1 = (j + 1) / M, c = cr((e0 + e1) / 2, (t0 + t1) / 2), f = (e, t) => { const k = .82 + .30 * sin(e * 4 + t * 5 + sem + 1.2) * t; return v(e, y_(e, t), c.map(w => min(1, w * k)), dob(e, t)); }; F.quad(f(e0, t0), f(e1, t0), f(e1, t1), f(e0, t1)); }
          // no meio, uma onda e um sol dourados
          F.malha((a, t) => { const z = a * 2 * PI, e = sin(z) * .10 * t, h = sin(z + PI / 2) * .10 * t; return P(s * (d0 + .062 + .010 * (1 - t)), h1 - .45 + h, e); }, qN(q, 6, 8, 14), 1, OU, 9, { volta: 1, meio: P(0, h1 - .45) }); for (const o of [.68, .80]) F.quad(v(-.62, h1 - o, OU, .075), v(.62, h1 - o, OU, .075), v(.62, h1 - o - .055, OU, .08), v(-.62, h1 - o - .055, OU, .08)); } } };
    // musgo em tufo por cima e cipó pendurado (Média e Alta)
    const mato = (a0, b0, S) => { const D = b0 - a0; for (let i = 0; i < qN(q, 0, 1, 2); i++) { const u = a0 + D * (.12 + .76 * hs(sem + i, 21)), d = (hs(i, sem + 3) - .5) * .44, w = .16 + .16 * hs(i + sem, 5), c = p(u, 2.17 + S, d); F.malha((a, v) => { const z = a * 2 * PI, e = w * sin(v * PI / 2) * (1 + .25 * sin(z * 3 + i)); return [c[0] + sin(z) * e, c[1] + .075 * sin((1 - v) * PI / 2), c[2] + sin(z + PI / 2) * e]; }, qN(q, 5, 6, 9), 2, (a, v) => mis(MUS, LIMO, v * .9), 0, { volta: 1, meio: [c[0], c[1] - .3, c[2]] }); }
      if (sem % 3 === 1) for (let i = 0; i < qN(q, 0, 2, 3); i++) { const u = a0 + D * (.15 + .7 * hs(sem * 3 + i, 9)), l = .5 + .9 * hs(i, sem + 7), s = i % 2 ? 1 : -1, n = qN(q, 2, 4, 6), CP = F.cor('#4f7030'); for (let k = 0; k < n; k++) { const h = 2.08 + S - l * k / n, e = (k % 2 ? 1 : -1) * .10, d = s * .42, N = [nx * s, .35, nz * s], c = mis(F.cor('#6f9a3c'), F.cor('#47692b'), hs(k, i + sem)), v = (a, h, d, t = 0) => [p(a, h, d), N, c.map(w => min(1, w * (1 + t))), [0, 0], 0, 0]; F.quad(v(u, h, d), v(u + e * .6, h + .05, d + s * .05, .15), v(u + e * 1.5, h - .05, d + s * .03, .25), v(u + e * .7, h - .11, d + s * .02)); } F.haste(p(u, 2.12 + S, s * .41), p(u + .05, 2.05 + S - l, s * .39), .014, 3, CP, 0, { r2: .005 }); } };
    if (nv > 1) {
      const n2 = nv > 2, PEDRA = n2 ? PED2 : PED1, C = n2 ? ['#9ba3aa', '#b7bfc4', '#7c848b', '#a7afb5', '#6c737a', '#b1b9be'] : ['#9c9586', '#b7b09f', '#857f72', '#a9a292', '#6f695d', '#b3ac9b'], alto = 2.06 + S;
      const pilar = (u, S, k = 1) => { const b = ch(u), X = x0 + ux * u, Z = z0 + uz * u, c = (w, h0, h1, cor, tira = '0') => F.caixa([X, b + (h0 + h1) / 2, Z], [ux * w, 0, uz * w], [0, (h1 - h0) / 2, 0], [nx * w, 0, nz * w], cor, q > 1 ? 1 : 7, { j: .05, tira });
        if (q) c(.44, -.6, 2.72 + S, pinta(C[0]), '02'); else {      // na Leve, três pedras por face, com a de baixo mais escura
          const H = [-.6, 1.15, 2.72 + S]; for (let r = 0; r < 2; r++) for (let e = 0; e < 4; e++) { const [a, d, A, D] = [[-1, 1, 1, 1], [1, 1, 1, -1], [1, -1, -1, -1], [-1, -1, -1, 1]][e], N = [[nx, 0, nz], [ux, 0, uz], [-nx, 0, -nz], [-ux, 0, -uz]][e], c0 = pinta(PEDRA[(r * 2 + e + sem) % 5], 1.0 + r * .03), v = (s, g, h, f) => { const P = [X + (ux * s + nx * g) * .44, b + h, Z + (uz * s + nz * g) * .44]; return [P, N, musgo(c0.map(w => w * f), P[0], h, P[2], 9), [0, 0], 7, 0]; }; F.quad(v(a, d, H[r], .70), v(A, D, H[r], .70), v(A, D, H[r + 1], 1.06), v(a, d, H[r + 1], 1.06)); } }
        c(.52, 2.72 + S, 2.86 + S, mis(pinta(C[1]), MUS, .25 * hs(sem, 6)), ''); if (q) { c(.50, -.6, .22, mis(pinta(C[2]), LIMO, .35)); c(.30, 2.86 + S, 3.0 + S, pinta(C[3])); }
        if (n2) { const f = (h, w) => F.caixa([X, b + h, Z], [ux * w, 0, uz * w], [0, .06, 0], [nx * w, 0, nz * w], pinta(FE), 4, { j: .03, tira: '0' }); f(1.0, .47); f(2.4 + S, .47); if (q && (!k || sem % 4)) F.haste([X, b + 3.0 + S, Z], [X, b + 3.34 + S, Z], .20, 4, pinta(C[3]), 7, { r2: .015 }); }
        if (k && !g) enfeite(u, S, b); };
      pilar(0, SP); if (B) pilar(L, S, 0);
      for (const [a0, b0] of vaos) {
        const D = b0 - a0; if (D < .2) continue; if (q) { const n = max(1, round(D / 1.1)); for (let i = 0; i < n; i++) bloco(a0 + D * i / n, a0 + D * (i + 1) / n, -.6, alto, -.27, .27, pinta(C[4]), q > 1 ? 7 : 1, { j: .04, vivo: 1, tira: '0123' }); }
        else { const ya = ch(a0), yb = ch(b0); for (const s of [1, -1]) for (let r = 0; r < 4 + a * 2; r++) {      // na Leve, fiadas desencontradas de pedra, só a face, com a junta pintada no pé de cada uma
          const m = max(1, round(D / 1.6)), off = r % 2 ? .5 : 0, h0 = r ? r * .515 : -.6, h1 = (r + 1) * .515; for (let i = 0; i < m + (off ? 1 : 0); i++) { const A = max(0, (i - off) / m), E = min(1, (i + 1 - off) / m); if (E - A < .04) continue; const id = hs(sem * 7 + i, r * 3 + s), c0 = pinta(PEDRA[floor(hs(i + sem, r + s * 5) * 5)], (st && id < .14 * st ? .62 : 1) * (.80 + .24 * hs(i * 3 + r, sem + s) + min(r, 5) * .02)), v = (k, h, f) => { const P = p(a0 + D * k, h, s * .31, ya + (yb - ya) * k); return [P, [nx * s, 0, nz * s], musgo(c0.map(w => w * f), P[0], h, P[2], alto), [0, 0], 7, 0]; }; F.quad(v(A, h0, r ? .66 : .80), v(E, h0, r ? .72 : .84), v(E, h1, 1.06), v(A, h1, 1.02)); } } }
        // pedras dos dois lados, em fiadas desencontradas (as do nível 2 são mais compridas)
        if (q) for (const s of [1, -1]) for (let r = 0; r < 4 + a * 2; r++) { const m = max(1, round(D / (n2 ? 1.15 : .82))), h = .50, h0 = .04 + r * h, off = r % 2 ? .5 : 0; for (let i = 0; i < m + (off ? 1 : 0); i++) { const a = max(0, (i - off) / m), b = min(1, (i + 1 - off) / m), id = hs(sem * 7 + i + a0, r * 3 + s); if (b - a < .04 || st && id < .11 * st) continue; const A = a0 + D * a + .02, E = a0 + D * b - .02, cor = pinta(PEDRA[floor(hs(i + sem, r + s * 5) * 5)], .90 + min(r, 5) * .03 + .10 * id);
          if (q > 1) F.almo((u, v) => { const w = (A + E) / 2 + (E - A + .03) / 2 * u; return [p(w, h0 + h / 2 + h / 2 * v, s * .265), [nx * s, 0, nz * s]]; }, .10, (u, v, P, N) => { const k = u < .06 || u > .94 || v < .10 ? .74 : 1; return musgo(cor.map(w => w * k), P[0], h0 + h * v, P[2], alto, N[1]); }, 7, 1, { c: .05 }); else { const P = p((A + E) / 2, 0, 0); bloco(A, E, h0 + .02, h0 + h - .02, s > 0 ? .20 : -.33, s > 0 ? .33 : -.20, musgo(cor, P[0], h0 + .2, P[2], alto), 7, { tira: s > 0 ? 'b0' : 'f0', j: .05 }); } } }
        bloco(a0, b0, 2.05 + S, 2.17 + S, -.40, .40, mis(pinta(C[5]), MUS, .10 + .30 * hs(sem, 8)), q > 1 ? 1 : 7, { j: .04, tira: '13' }); if (n2) for (const h of q ? [1.04, 1.95 + S] : [1.04]) bloco(a0, b0, h - .05, h + .05, -.385, .385, pinta(FE), 4, { j: .03, tira: q ? '13' : '013' });
        if (q) mato(a0, b0, S);
        // ameias
        const m = max(1, round(D / 1.02)); for (let i = 0; i < m; i++) { if (st && hs(sem, i * 5) < .3 * st) continue; const c = a0 + D * (i + .5) / m, w = D / m * .30; bloco(c - w, c + w, 2.17 + S, 2.62 + S, -.30, .30, mis(pinta(PEDRA[(i + sem) % 5], 1.03), MUS, .30 * hs(sem + i, 12)), q > 1 ? 1 : 7, { j: .06, tira: '0' }); }
      }
    } else {
      const N = qN(q, 4, 6, 9), tora = (u, r, h, d, cor, tp = 1) => { const b = ch(u), X = x0 + ux * u + nx * d, Z = z0 + uz * u + nz * d; F.haste([X, b - .55, Z], [X, b + h, Z], r, N, cor, 10, { j: .06, r2: r * .94, m: P => .62 + .42 * ss(-.5, 1.6, P[1] - b) }); F.haste([X, b + h, Z], [X, b + h + (tp ? r * 2.1 : .03), Z], r * .94, N, F.cor('#d2a878', .05, esc), 3, { r2: tp ? .012 : r * .7 }); };
      const passo = q ? .37 : .62, r0 = q ? .185 : .30; for (const [a0, b0] of vaos) { const D = b0 - a0; if (D < .2) continue; const n = max(1, round(D / passo)); for (let i = 0; i < n; i++) { const u = a0 + D * (i + .5) / n, id = hs(sem * 11 + i, 2), quebra = st && id < .16 * st; tora(u, r0 * (.93 + hs(i, sem) * .14), quebra ? .75 + id * 2 : 2.12 + S + hs(sem + i, 9) * .22, (hs(i, sem + 4) - .5) * .05, pinta(quebra ? '#6d4a2c' : TORA[floor(hs(i, sem + 1) * 4)]), !quebra); }
        // travessas por dentro, seguindo o chão, e a corda que amarra (Média e Alta)
        for (const h of q ? [.72, 1.72, ...(a ? [2.72] : []), ...(a > 1 ? [3.72] : [])] : [1.25 + S / 2]) { const s = q > 1 ? 3 : 1; for (let k = 0; k < s; k++) F.haste(p(a0 + D * k / s, h, -r0 - .05), p(a0 + D * (k + 1) / s, h, -r0 - .05), .075, qN(q, 4, 5, 8), pinta('#84592f'), 3, { topo: '#c99a63' }); if (q) for (let i = 0; i < 3; i++) { const u = a0 + D * (i + .5) / 3; F.caixa(p(u, h, -.06), [ux * .05, 0, uz * .05], [0, .095, 0], [nx * .30, 0, nz * .30], pinta('#d8c28e'), 3, { j: .05 }); } } }
      const poste = (u, S) => tora(u, q ? .25 : .27, 2.62 + S, 0, pinta('#8a5d36')); poste(0, SP); if (B) poste(L, S); if (!g) enfeite(0, SP, ch(0));
    }
    if (g) {      // portão: duas torres com telhadinho, arco de pedra (ou de pranchas) e telhado de duas águas. As folhas (folha) ficam por dentro e giram soltas da muralha
      const M2 = L / 2, e0 = M2 - G, e1 = M2 + G, my = max(ch(e0), ch(e1)), H0 = max(3.55, (nv > 1 ? 2.62 : 2.40) + S), TOPO = H0 + .62, Q = q > 1 ? 1 : 7, FUNDO = nv > 1 ? .27 : .17;
      const PE = nv > 2 ? PED2 : PED1, TELHA = nv > 2 ? '#4d6078' : nv > 1 ? '#a8462f' : '#a9713f', OURO = '#e3b04a', arco = t => 2.60 + .62 * Math.sqrt(max(0, 1 - t * t));
      const pm = (u, h, d) => p(u, h, d, my), cx = (u, h, d, w, e, dd, c, tipo) => F.caixa(pm(u, h, d), [ux * w, 0, uz * w], [0, e, 0], [nx * dd, 0, nz * dd], c, tipo, { j: .05 });
      // um triângulo virado para "fora", das duas cores de um telhado ou de um escudo
      const face = (A, B, C, c, fora, tipo = 3) => { const U = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], W = [C[0] - A[0], C[1] - A[1], C[2] - A[2]]; let N = [U[1] * W[2] - U[2] * W[1], U[2] * W[0] - U[0] * W[2], U[0] * W[1] - U[1] * W[0]]; const l = hypot(...N) || 1, v = (N[0] * fora[0] + N[1] * fora[1] + N[2] * fora[2]) < 0 ? -l : l; N = N.map(w => w / v); const P = V => [V, N, c, [V[0] + V[2], V[1]], tipo, 0]; F.tri(P(A), P(B), P(C)); };
      // o arco, pedra por pedra (ou prancha por prancha); muralha mais alta continua em fiadas por cima
      const K = qN(q, 6, 10, 14); for (let i = 0; i < K; i++) { const a = e0 + 2 * G * i / K, b = e0 + 2 * G * (i + 1) / K, ha = arco(i / K * 2 - 1), hb = arco((i + 1) / K * 2 - 1), c = nv > 1 ? pinta(PE[(i * 2 + sem) % 5], i % 2 ? 1.10 : .88) : pinta(TORA[(i + sem) % 4], i % 2 ? 1.04 : .88);
        F.hexa([pm(a, ha, FUNDO), pm(b, hb, FUNDO), pm(b, 3.55, FUNDO), pm(a, 3.55, FUNDO)], [pm(a, ha, -FUNDO), pm(b, hb, -FUNDO), pm(b, 3.55, -FUNDO), pm(a, 3.55, -FUNDO)], c, nv > 1 ? Q : 3, { j: .03 }); }
      for (let h = 3.55; h < H0 - .05; h += .5) { const h1 = min(H0, h + .5); for (const i of [0, 1]) cx(e0 + G * (i + .5), (h + h1) / 2, 0, G / 2 - .01, (h1 - h) / 2 - .01, FUNDO + .02, nv > 1 ? pinta(PE[(i + sem + round(h * 2)) % 5]) : pinta(TORA[(i + sem + round(h * 2)) % 4]), nv > 1 ? Q : 3); }
      cx(M2, H0 + .05, 0, G + .08, .07, FUNDO + .10, pinta(nv > 1 ? PE[2] : '#6f4a2a', 1.06), nv > 1 ? Q : 3);
      // telhado de duas águas em fiadas, a cumeeira e os dois frontões
      const BEI = H0 + .14, RID = H0 + .92, nr = q ? 3 : 1;
      for (const s of [1, -1]) for (let r = 0; r < nr; r++) { const f0 = r / nr, f1 = min(1, (r + 1) / nr + (r < nr - 1 ? .05 : 0)), d0 = s * .66 * (1 - f0), d1 = s * .66 * (1 - f1), h0 = BEI + (RID - BEI) * f0, h1 = BEI + (RID - BEI) * f1, A = e0 - .02, E = e1 + .02;
        F.hexa([pm(A, h0, d0), pm(E, h0, d0), pm(E, h1, d1), pm(A, h1, d1)], [pm(A, h0 - .09, d0), pm(E, h0 - .09, d0), pm(E, h1 - .09, d1), pm(A, h1 - .09, d1)], pinta(TELHA, r % 2 ? 1.14 : .94), 3, { j: .05 }); }
      cx(M2, RID, 0, G + .06, .06, .08, pinta(nv > 2 ? OURO : '#6f4a2a'), nv > 2 ? 4 : 3);
      for (const s of [-1, 1]) { const u = s < 0 ? e0 : e1; face(pm(u, BEI - .09, .60), pm(u, BEI - .09, -.60), pm(u, RID - .08, 0), pinta(nv > 1 ? PE[0] : TORA[0]), [ux * s, 0, uz * s], nv > 1 ? Q : 3); }
      // o escudo em cima da passagem, dos dois lados
      for (const s of [1, -1]) for (const [r, cor, sai] of [[.24, OURO, .014], [.15, '#b5342c', .028]]) { const c = pinta(cor), d = s * (FUNDO + sai), n = qN(q, 6, 8, 14), C0 = pm(M2, 3.40, d); for (let i = 0; i < n; i++) { const a = i / n * 2 * PI, b = (i + 1) / n * 2 * PI; face(C0, pm(M2 + sin(a) * r, 3.40 + sin(a + PI / 2) * r, d), pm(M2 + sin(b) * r, 3.40 + sin(b + PI / 2) * r, d), c, [nx * s, 0, nz * s], 4); } }
      // as duas torres, com cintas, telhado em ponta e uma tocha na face de fora
      for (const s of [-1, 1]) {
        const u = M2 + s * (G + .17), b = ch(u) - my, X = x0 + ux * u, Z = z0 + uz * u;
        if (nv > 1) { cx(u, (b - .6 + TOPO) / 2, 0, .20, (TOPO - b + .6) / 2, .27, pinta(PE[1], .94), Q); cx(u, TOPO + .07, 0, .29, .08, .35, pinta(PE[2], 1.08), Q); if (nv > 2) for (const h of [1.05, 2.55]) cx(u, h, 0, .215, .06, .285, pinta(FE), 4); }
        else { F.haste([X, my + b - .55, Z], [X, my + TOPO + .12, Z], .23, qN(q, 5, 7, 10), pinta('#7d532d'), 10, { j: .06, r2: .20 }); for (const h of [1.05, 2.55]) cx(u, h, 0, .245, .05, .245, pinta(FE), 4); }
        const w = .37, h = TOPO + .14, T = pm(u, h + .72, 0), c = pinta(TELHA), C = [pm(u - w, h, w), pm(u + w, h, w), pm(u + w, h, -w), pm(u - w, h, -w)], FORA = [[nx, .5, nz], [ux, .5, uz], [-nx, .5, -nz], [-ux, .5, -uz]];
        for (let i = 0; i < 4; i++) face(C[i], C[(i + 1) % 4], T, i % 2 ? c.map(v => v * .84) : c, FORA[i]);
        if (nv > 2) F.haste(pm(u, h + .66, 0), pm(u, h + .98, 0), .05, 4, pinta(OURO), 4, { r2: .006 });
        const d = (nv > 1 ? .27 : .22) + .10; F.haste(pm(u, 2.00, d - .09), pm(u, 2.40, d + .03), .040, qN(q, 4, 5, 8), pinta('#6b4526'), 3, { topo: '#8a5c34' }); chama(pm(u, 2.40, d + .03), .12, .42);
      }
    }
    // o clarão da tocha nas peças em volta: não custa nada na hora de desenhar
    if (!B && (sem + 1) % 4 === 0) { const b = ch(L); fogo.push([x1 + (nv > 1 ? 0 : nx * .42), b + 3.3 + S, z1 + (nv > 1 ? 0 : nz * .42)]); }      // a do pilar seguinte também clareia este trecho
    for (const [X, Y, Z] of fogo) { const { p: P, g: G } = F.L; for (let i = i0; i < P.length; i += 3) { const k = i / 3; if (G[k] > 1) continue; const d = hypot(P[i] - X, (P[i + 1] - Y) * .8, P[i + 2] - Z), c = .75 * Math.exp(-(d * d) / 2.2); if (c > G[k] && c > .02) G[k] = c; } }
  }
  /* os pedaços de um trecho que cai, cada um fechado por todos os lados e com o meio na origem (x ao longo da muralha, z para fora). Devolve [{ g: geometria, u: metros desde o começo do trecho, h: altura do meio, m: tamanho }] */
  function pedacos(q, nv, a, sem, L) {
    const l = [], H = 2.1 + a * MURO.SOBE, k0 = floor(hs(sem, 77) * 1000);
    if (nv > 1) {
      const PE = nv > 2 ? PED2 : PED1, nc = [2, 3, 4][q], nl = [2, 3, 3][q] + (q ? a : 0), w = L / nc, h = H / nl;
      for (let c = 0; c < nc; c++) for (let r = 0; r < nl; r++) { const F = forja(q > 1, 2100 + k0 + c * 9 + r), f = qN(q, 1, 2, 2), al = h / f; for (let i = 0; i < f; i++) { const n = qN(q, 1, 1 + (i + r) % 2, 2), of = (i % 2 ? .10 : -.10) * w; for (let j = 0; j < n; j++) { const bw = w / n * (.78 + .20 * hs(c * 7 + j, r * 3 + i)), t = floor(hs(c + j * 3, r * 5 + i) * 5), cor = F.cor(PE[t], 0, .86 + .2 * hs(j, c + r)); F.caixa([(j + .5 - n / 2) * w / n + of, (i + .5 - f / 2) * al, (hs(j + c, i + r) - .5) * .10], [bw / 2, 0, 0], [0, al * .47, 0], [0, 0, .30], hs(c + r, j + i) > .72 ? mis(cor, F.cor('#6f8f3c'), .4) : cor, q > 1 ? 7 : 1, { j: .08 }); } } if (nv > 2 && q && r === 1) F.caixa([0, 0, 0], [w * .46, 0, 0], [0, .05, 0], [0, 0, .37], FE, 4, { j: .03 }); l.push({ g: F.fecha(), u: (c + .5) * w, h: (r + .5) * h, m: hypot(w / 2, h / 2, .3) }); }
      // a cabeça do pilar, inteira
      const F = forja(q > 1, 2099 + k0), c = (w, y0, y1, k) => F.caixa([0, (y0 + y1) / 2, 0], [w, 0, 0], [0, (y1 - y0) / 2, 0], [0, 0, w], F.cor(PE[k], 0, 1), q > 1 ? 1 : 7, { j: .05 }); c(.44, -.75, .60, 1); c(.52, .60, .75, 2); l.push({ g: F.fecha(), u: .1, h: H + .1, m: .9 });
    } else { const n = [5, 7, 9][q], N = qN(q, 4, 6, 9), e = q ? .185 : .28; for (let i = 0; i < n; i++) { const F = forja(q > 1, 2100 + k0 + i), pt = hs(i, sem) < .3 ? .55 : 1, h = (H + .2) * pt, c = TORA[floor(hs(i, sem + 1) * 4)]; F.haste([0, -h / 2, 0], [0, h / 2, 0], e, N, c, 10, { j: .06, r2: e * .94 }); F.haste([0, h / 2, 0], [0, h / 2 + (pt < 1 ? .10 : e * 2.1), 0], e * .94, N, '#d2a878', 3, { r2: pt < 1 ? e * .4 : .012 }); F.haste([0, -h / 2, 0], [0, -h / 2 - .04, 0], e, N, '#8a6844', 3, { r2: .004 }); l.push({ g: F.fecha(), u: L * (i + .5) / n, h: h / 2 + (pt < 1 ? hs(i, 5) * .8 : 0), m: h / 2 }); } }
    return l;
  }
  // uma folha, da dobradiça (x = 0) até o meio da passagem. G: meia largura do vão. As duas juntas fecham em arco
  const FO = {}; const folha = (q, nv, G = MURO.VAO) => { const c = q + '.' + nv + '.' + G.toFixed(2); return FO[c] || (FO[c] = (() => {
    const F = forja(q > 1, 911 + nv), w = G - .02, n = qN(q, 3, 6, 8), alto = x => 2.52 + .62 * Math.sqrt(max(0, 1 - (1 - x / w) * (1 - x / w)));
    for (let i = 0; i < n; i++) { const a = w * i / n + .006, b = w * (i + 1) / n - .006, ha = alto(a), hb = alto(b), t = TORA[(i + nv) % 4]; F.hexa([[a, .06, .048], [b, .06, .048], [b, hb, .048], [a, ha, .048]], [[a, .06, -.048], [b, .06, -.048], [b, hb, -.048], [a, ha, -.048]], t, 3, { j: .06 }); }
    for (const y of [.45, 1.40, 2.35]) for (const s of [1, -1]) { F.caixa([w / 2, y, s * .062], [w / 2 - .02, 0, 0], [0, nv > 1 ? .075 : .09, 0], [0, 0, .016], nv > 1 ? FE : '#84592f', nv > 1 ? 4 : 3, { j: .04 }); if (q > 1 || nv > 2 && q) for (let i = 0; i < 5; i++) F.haste([w * (i + .5) / 5, y, s * .074], [w * (i + .5) / 5, y, s * .098], .02, 6, '#8b959b', 4, { topo: '#8b959b' }); }
    // a argola de cada lado, perto do meio
    for (const s of [1, -1]) { const X = w - .20, Y = 1.18, N = qN(q, 4, 8, 12), P = i => { const a = i / N * 2 * PI; return [X + sin(a) * .11, Y - sin(a + PI / 2) * .11, s * .10]; }; F.caixa([X, Y + .12, s * .062], [.05, 0, 0], [0, .05, 0], [0, 0, .02], FE, 4); for (let i = 0; i < N; i++) F.haste(P(i), P(i + 1), .018, qN(q, 3, 4, 6), '#d9a93a', 4); }
    return F.fecha();
  })()); };
  return { trecho, folha, pedacos, limpa: () => { for (const k in FO) delete FO[k]; } };
};
