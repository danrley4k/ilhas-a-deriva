'use strict';
/* A muralha em volta da ilha: o desenho de um trecho, em três versões (q: 0 Leve, 1 Média, 2 Alta). As regras estão em servidor/muralha.js e os lugares em public/mundo.js (MURO, trecho).
   trecho(F, q, T, y, nv, g, st, sem, B): põe na forja F o trecho T [x0, z0, x1, z1], contado do meio da ilha. y(x, z): altura do chão; nv: 1 madeira (toras), 2 pedra, 3 pedra nível 2 (escura, com cintas de ferro); g: portão; a: altura (0 a 2, um metro cada); aP: a do vizinho de trás (o pilar entre os dois segue o mais alto); st: 0 inteiro, 1 gasto, 2 quase caindo; sem: o número do trecho; B: o vizinho seguinte não está de pé (fecha a ponta com mais um pilar).
   folha(q, nv): uma folha do portão, da dobradiça (x = 0) até o meio da passagem. A página põe as duas e abre para dentro.
   Tipos do relevo da Alta: 1 parede de pedra, 3 madeira, 4 ferro, 7 pedra solta, 10 casca. */
window.MODELO_MURALHA = ({ forja, qN, MURO }) => {
  const { hypot, floor, round, sin, PI, max, min } = Math, hs = (a, b = 0) => { const x = sin(a * 12.9898 + b * 78.233 + 3.7) * 43758.5453; return x - floor(x); };
  const V = MURO.VAO, PED2 = ['#a3abb1', '#959da4', '#b0b8bd', '#8a9299', '#a9b0b6'], PED1 = ['#a39c8c', '#968f80', '#b0a998', '#8b8577', '#a8a08d'], TORA = ['#a8764a', '#97683f', '#b48353', '#8d6039'], FE = '#4b555c';
  function trecho(F, q, T, y, nv, g, st, sem, B, a = 0, aP = 0) {
    const [x0, z0, x1, z1] = T, L = hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = uz, nz = -ux, ch = u => y(x0 + ux * u, z0 + uz * u), p = (u, h, d, b = ch(u)) => [x0 + ux * u + nx * d, b + h, z0 + uz * u + nz * d];      // d > 0: para fora da ilha
    const bloco = (a, b, h0, h1, d0, d1, cor, tipo, o) => { const ya = ch(a), yb = ch(b); F.hexa([p(a, h0, d1, ya), p(b, h0, d1, yb), p(b, h1, d1, yb), p(a, h1, d1, ya)], [p(a, h0, d0, ya), p(b, h0, d0, yb), p(b, h1, d0, yb), p(a, h1, d0, ya)], cor, tipo, o); }, esc = 1 - st * .09;
    const pinta = (c, k = 1) => F.cor(c, 0, esc * k), vaos = g ? [[0, L / 2 - V - .12], [L / 2 + V + .12, L]] : [[0, L]];
    const S = a * MURO.SOBE, SP = Math.max(a, aP) * MURO.SOBE;
    if (nv > 1) {
      const n2 = nv > 2, PEDRA = n2 ? PED2 : PED1, C = n2 ? ['#9ba3aa', '#b7bfc4', '#7c848b', '#a7afb5', '#6c737a', '#b1b9be'] : ['#9c9586', '#b7b09f', '#857f72', '#a9a292', '#6f695d', '#b3ac9b'], alto = 2.06 + S;
      const pilar = (u, S) => { const b = ch(u), c = (w, h0, h1, cor) => F.caixa([x0 + ux * u, b + (h0 + h1) / 2, z0 + uz * u], [ux * w, 0, uz * w], [0, (h1 - h0) / 2, 0], [nx * w, 0, nz * w], cor, q > 1 ? 1 : 7, { j: .05 }); c(.44, -.6, 2.72 + S, pinta(C[0])); c(.52, 2.72 + S, 2.86 + S, pinta(C[1])); if (q) { c(.50, -.6, .22, pinta(C[2])); c(.30, 2.86 + S, 3.0 + S, pinta(C[3])); } if (n2) { const f = (h, w) => F.caixa([x0 + ux * u, b + h, z0 + uz * u], [ux * w, 0, uz * w], [0, .06, 0], [nx * w, 0, nz * w], pinta(FE), 4, { j: .03 }); f(1.0, .47); f(2.4 + S, .47); if (q) F.haste([x0 + ux * u, b + 3.0 + S, z0 + uz * u], [x0 + ux * u, b + 3.34 + S, z0 + uz * u], .20, 4, pinta(C[3]), 7, { r2: .015 }); } };
      pilar(0, SP); if (B) pilar(L, S);
      for (const [a0, b0] of vaos) {
        const D = b0 - a0; if (D < .2) continue; const n = max(1, round(D / (q ? 1.1 : 2.2))); for (let i = 0; i < n; i++) for (const [h0, h1, r] of q ? [[-.6, alto, 0]] : [[-.6, alto / 2, 0], [alto / 2, alto, 1]]) bloco(a0 + D * i / n, a0 + D * (i + 1) / n, h0, h1, -.27, .27, q ? pinta(C[4]) : pinta(PEDRA[(i * 2 + sem + r * 3) % 5], .94 + r * .08), q > 1 ? 7 : 1, { j: .04, vivo: 1 });      // na Leve, duas fiadas
        // pedras dos dois lados, em fiadas desencontradas (as do nível 2 são mais compridas)
        if (q) for (const s of [1, -1]) for (let r = 0; r < 4 + a * 2; r++) { const m = max(1, round(D / (n2 ? 1.15 : .82))), h = .50, h0 = .04 + r * h, off = r % 2 ? .5 : 0; for (let i = 0; i < m + (off ? 1 : 0); i++) { const a = max(0, (i - off) / m), b = min(1, (i + 1 - off) / m), id = hs(sem * 7 + i + a0, r * 3 + s); if (b - a < .04 || st && id < .11 * st) continue; const A = a0 + D * a + .02, E = a0 + D * b - .02, cor = pinta(PEDRA[floor(hs(i + sem, r + s * 5) * 5)], .92 + min(r, 5) * .03);
          if (q > 1) F.almo((u, v) => { const w = (A + E) / 2 + (E - A + .03) / 2 * u; return [p(w, h0 + h / 2 + h / 2 * v, s * .265), [nx * s, 0, nz * s]]; }, .10, cor, 7, 1, { c: .05 }); else bloco(A, E, h0 + .02, h0 + h - .02, s > 0 ? .20 : -.33, s > 0 ? .33 : -.20, cor, 7, { tira: s > 0 ? 'b02' : 'f02', j: .05 }); } }
        bloco(a0, b0, 2.05 + S, 2.17 + S, -.40, .40, pinta(C[5]), q > 1 ? 1 : 7, { j: .04 }); if (n2) for (const h of q ? [1.04, 1.95 + S] : [1.04]) bloco(a0, b0, h - .05, h + .05, -.385, .385, pinta(FE), 4, { j: .03 });
        // ameias
        const m = max(1, round(D / 1.02)); for (let i = 0; i < m; i++) { if (st && hs(sem, i * 5) < .3 * st) continue; const c = a0 + D * (i + .5) / m, w = D / m * .30; bloco(c - w, c + w, 2.17 + S, 2.62 + S, -.30, .30, pinta(PEDRA[(i + sem) % 5], 1.03), q > 1 ? 1 : 7, { j: .06 }); }
      }
    } else {
      const N = qN(q, 4, 6, 9), tora = (u, r, h, d, cor, tp = 1) => { const b = ch(u), X = x0 + ux * u + nx * d, Z = z0 + uz * u + nz * d; F.haste([X, b - .55, Z], [X, b + h, Z], r, N, cor, 10, { j: .06, r2: r * .94 }); F.haste([X, b + h, Z], [X, b + h + (tp ? r * 2.1 : .03), Z], r * .94, N, F.cor('#d2a878', .05, esc), 3, { r2: tp ? .012 : r * .7 }); };
      const passo = q ? .37 : .62, r0 = q ? .185 : .30; for (const [a0, b0] of vaos) { const D = b0 - a0; if (D < .2) continue; const n = max(1, round(D / passo)); for (let i = 0; i < n; i++) { const u = a0 + D * (i + .5) / n, id = hs(sem * 11 + i, 2), quebra = st && id < .16 * st; tora(u, r0 * (.93 + hs(i, sem) * .14), quebra ? .75 + id * 2 : 2.12 + S + hs(sem + i, 9) * .22, (hs(i, sem + 4) - .5) * .05, pinta(quebra ? '#6d4a2c' : TORA[floor(hs(i, sem + 1) * 4)]), !quebra); }
        // travessas por dentro, seguindo o chão, e a corda que amarra (Média e Alta)
        for (const h of q ? [.72, 1.72, ...(a ? [2.72] : []), ...(a > 1 ? [3.72] : [])] : [1.25 + S / 2]) { const s = q > 1 ? 3 : 1; for (let k = 0; k < s; k++) F.haste(p(a0 + D * k / s, h, -r0 - .05), p(a0 + D * (k + 1) / s, h, -r0 - .05), .075, qN(q, 4, 5, 8), pinta('#84592f'), 3, { topo: '#c99a63' }); if (q) for (let i = 0; i < 3; i++) { const u = a0 + D * (i + .5) / 3; F.caixa(p(u, h, -.06), [ux * .05, 0, uz * .05], [0, .095, 0], [nx * .30, 0, nz * .30], pinta('#d8c28e'), 3, { j: .05 }); } } }
      const poste = (u, S) => tora(u, q ? .25 : .27, 2.62 + S, 0, pinta('#8a5d36')); poste(0, SP); if (B) poste(L, S);
    }
    if (g) {      // os dois batentes, a verga em cima com um telhadinho de tábuas e, nos altos, a parede por cima dela
      if (a) { const e = L / 2 - V - .12, f = L / 2 + V + .12; if (nv > 1) { const c = nv > 2 ? PED2 : PED1; for (let k = 0; k < 2 * a; k++) for (const i of [0, 1]) bloco(e + (f - e) * i / 2, e + (f - e) * (i + 1) / 2, 2.06 + k * .5, 2.56 + k * .5, -.31, .31, pinta(c[(k + i + sem) % 5]), q > 1 ? 1 : 7, { j: .05 }); bloco(e, f, 2.05 + S, 2.17 + S, -.40, .40, pinta(c[2]), 7); for (const i of [.2, .5, .8]) bloco(e + (f - e) * i - .24, e + (f - e) * i + .24, 2.17 + S, 2.62 + S, -.30, .30, pinta(c[0]), q > 1 ? 1 : 7, { j: .06 }); } else for (let k = 0; k < 3 * a; k++) bloco(e, f, 2.95 + k / 3 - .3, 3.26 + k / 3 - .3, -.10, .10, pinta(TORA[(k + sem) % 4]), 3, { j: .05 }); }
      const cor = pinta('#7d532d'), my = max(ch(L / 2 - V), ch(L / 2 + V)); for (const u of [L / 2 - V - .16, L / 2 + V + .16]) { const b = ch(u); F.caixa([x0 + ux * u, (b - .6 + my + 3.0 + (nv > 1 ? 0 : S)) / 2, z0 + uz * u], [ux * .17, 0, uz * .17], [0, (my + 3.0 + (nv > 1 ? 0 : S) - b + .6) / 2, 0], [nx * .24, 0, nz * .24], cor, 3, { j: .04 }); }
      const v = (h, e, w, d, c) => F.caixa([x0 + ux * L / 2, my + h, z0 + uz * L / 2], [ux * w, 0, uz * w], [0, e, 0], [nx * d, 0, nz * d], c, 3, { j: .05 }); v(2.82, .15, V + .55, .20, cor); v(3.06, .06, V + .72, .44, pinta('#a9713f')); if (q) { v(3.17, .05, V + .5, .30, pinta('#bd8b57')); for (const s of [1, -1]) F.caixa([x0 + ux * L / 2 + nx * s * .22, my + 2.82, z0 + uz * L / 2 + nz * s * .22], [ux * .16, 0, uz * .16], [0, .13, 0], [nx * .03, 0, nz * .03], '#e0ac3c', 4, { j: .03 }); }
    }
  }
  const FO = {}; const folha = (q, nv) => FO[q + '.' + nv] || (FO[q + '.' + nv] = (() => {
    const F = forja(q > 1, 911 + nv), w = V - .02, h = 2.60, n = qN(q, 2, 4, 5); for (let i = 0; i < n; i++) F.caixa([w * (i + .5) / n, h / 2 + .06, 0], [w / n / 2 - .008, 0, 0], [0, h / 2 - .02 - (i % 2) * .02, 0], [0, 0, .045], TORA[(i + nv) % 4], 3, { j: .06 });
    for (const y of [.42, 1.32, 2.22]) for (const s of [1, -1]) { F.caixa([w / 2, y, s * .058], [w / 2 - .02, 0, 0], [0, nv > 1 ? .07 : .085, 0], [0, 0, .016], nv > 1 ? FE : '#84592f', nv > 1 ? 4 : 3, { j: .04 }); if (q > 1 || nv > 2 && q) for (let i = 0; i < 4; i++) F.haste([w * (i + .5) / 4, y, s * .07], [w * (i + .5) / 4, y, s * .092], .018, 6, '#8b959b', 4, { topo: '#8b959b' }); }
    F.caixa([w - .12, 1.20, .085], [.045, 0, 0], [0, .12, 0], [0, 0, .02], FE, 4); return F.fecha();
  })());
  return { trecho, folha, limpa: () => { for (const k in FO) delete FO[k]; } };
};
