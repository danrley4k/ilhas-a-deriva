'use strict';
/* A muralha em volta da ilha: o desenho de um trecho, em três versões (q: 0 Leve, 1 Média, 2 Alta). As regras estão em servidor/muralha.js e os lugares em public/mundo.js (MURO, trecho).
   trecho(F, q, T, y, nv, g, st, sem, B): põe na forja F o trecho T [x0, z0, x1, z1], contado do meio da ilha. y(x, z): altura do chão; nv: 1 madeira (toras), 2 pedra; g: portão; st: 0 inteiro, 1 gasto, 2 quase caindo; sem: o número do trecho; B: o vizinho seguinte não está de pé (fecha a ponta com mais um pilar).
   folha(q, nv): uma folha do portão, da dobradiça (x = 0) até o meio da passagem. A página põe as duas e abre para dentro.
   Tipos do relevo da Alta: 1 parede de pedra, 3 madeira, 4 ferro, 7 pedra solta, 10 casca. */
window.MODELO_MURALHA = ({ forja, qN, MURO }) => {
  const { hypot, floor, round, sin, PI, max, min } = Math, hs = (a, b = 0) => { const x = sin(a * 12.9898 + b * 78.233 + 3.7) * 43758.5453; return x - floor(x); };
  const V = MURO.VAO, PEDRA = ['#a39c8c', '#968f80', '#b0a998', '#8b8577', '#a8a08d'], TORA = ['#a8764a', '#97683f', '#b48353', '#8d6039'], FE = '#4b555c';
  function trecho(F, q, T, y, nv, g, st, sem, B) {
    const [x0, z0, x1, z1] = T, L = hypot(x1 - x0, z1 - z0), ux = (x1 - x0) / L, uz = (z1 - z0) / L, nx = uz, nz = -ux, ch = u => y(x0 + ux * u, z0 + uz * u), p = (u, h, d, b = ch(u)) => [x0 + ux * u + nx * d, b + h, z0 + uz * u + nz * d];      // d > 0: para fora da ilha
    const bloco = (a, b, h0, h1, d0, d1, cor, tipo, o) => { const ya = ch(a), yb = ch(b); F.hexa([p(a, h0, d1, ya), p(b, h0, d1, yb), p(b, h1, d1, yb), p(a, h1, d1, ya)], [p(a, h0, d0, ya), p(b, h0, d0, yb), p(b, h1, d0, yb), p(a, h1, d0, ya)], cor, tipo, o); }, esc = 1 - st * .09;
    const pinta = (c, k = 1) => F.cor(c, 0, esc * k), vaos = g ? [[0, L / 2 - V - .12], [L / 2 + V + .12, L]] : [[0, L]];
    if (nv > 1) {
      const pilar = u => { const b = ch(u), c = (w, h0, h1, cor) => F.caixa([x0 + ux * u, b + (h0 + h1) / 2, z0 + uz * u], [ux * w, 0, uz * w], [0, (h1 - h0) / 2, 0], [nx * w, 0, nz * w], cor, q > 1 ? 1 : 7, { j: .05 }); c(.44, -.6, 2.72, pinta('#9c9586')); c(.52, 2.72, 2.86, pinta('#b7b09f')); if (q) { c(.50, -.6, .22, pinta('#857f72')); c(.30, 2.86, 3.0, pinta('#a9a292')); } };
      pilar(0); if (B) pilar(L);
      for (const [a0, b0] of vaos) {
        const D = b0 - a0; if (D < .2) continue; const n = max(1, round(D / (q ? 1.1 : 2.2))); for (let i = 0; i < n; i++) for (const [h0, h1, r] of q ? [[-.6, 2.06, 0]] : [[-.6, 1.02, 0], [1.02, 2.06, 1]]) bloco(a0 + D * i / n, a0 + D * (i + 1) / n, h0, h1, -.27, .27, q ? pinta('#6f695d') : pinta(PEDRA[(i * 2 + sem + r * 3) % 5], .94 + r * .08), q > 1 ? 7 : 1, { j: .04, vivo: 1 });      // na Leve, duas fiadas
        // pedras dos dois lados, em quatro fiadas desencontradas
        if (q) for (const s of [1, -1]) for (let r = 0; r < 4; r++) { const m = max(1, round(D / .82)), h = .50, h0 = .04 + r * h, off = r % 2 ? .5 : 0; for (let i = 0; i < m + (off ? 1 : 0); i++) { const a = max(0, (i - off) / m), b = min(1, (i + 1 - off) / m), id = hs(sem * 7 + i + a0, r * 3 + s); if (b - a < .04 || st && id < .11 * st) continue; const A = a0 + D * a + .02, E = a0 + D * b - .02, cor = pinta(PEDRA[floor(hs(i + sem, r + s * 5) * 5)], .92 + r * .035);
          if (q > 1) F.almo((u, v) => { const w = (A + E) / 2 + (E - A + .03) / 2 * u; return [p(w, h0 + h / 2 + h / 2 * v, s * .265), [nx * s, 0, nz * s]]; }, .10, cor, 7, 1, { c: .05 }); else bloco(A, E, h0 + .02, h0 + h - .02, s > 0 ? .20 : -.33, s > 0 ? .33 : -.20, cor, 7, { tira: s > 0 ? 'b02' : 'f02', j: .05 }); } }
        bloco(a0, b0, 2.05, 2.17, -.40, .40, pinta('#b3ac9b'), q > 1 ? 1 : 7, { j: .04 });
        // ameias
        const m = max(1, round(D / 1.02)); for (let i = 0; i < m; i++) { if (st && hs(sem, i * 5) < .3 * st) continue; const c = a0 + D * (i + .5) / m, w = D / m * .30; bloco(c - w, c + w, 2.17, 2.62, -.30, .30, pinta(PEDRA[(i + sem) % 5], 1.03), q > 1 ? 1 : 7, { j: .06 }); }
      }
    } else {
      const N = qN(q, 4, 6, 9), tora = (u, r, h, d, cor, tp = 1) => { const b = ch(u), X = x0 + ux * u + nx * d, Z = z0 + uz * u + nz * d; F.haste([X, b - .55, Z], [X, b + h, Z], r, N, cor, 10, { j: .06, r2: r * .94 }); F.haste([X, b + h, Z], [X, b + h + (tp ? r * 2.1 : .03), Z], r * .94, N, F.cor('#d2a878', .05, esc), 3, { r2: tp ? .012 : r * .7 }); };
      const passo = q ? .37 : .62, r0 = q ? .185 : .30; for (const [a0, b0] of vaos) { const D = b0 - a0; if (D < .2) continue; const n = max(1, round(D / passo)); for (let i = 0; i < n; i++) { const u = a0 + D * (i + .5) / n, id = hs(sem * 11 + i, 2), quebra = st && id < .16 * st; tora(u, r0 * (.93 + hs(i, sem) * .14), quebra ? .75 + id * 2 : 2.12 + hs(sem + i, 9) * .22, (hs(i, sem + 4) - .5) * .05, pinta(quebra ? '#6d4a2c' : TORA[floor(hs(i, sem + 1) * 4)]), !quebra); }
        // travessas por dentro, seguindo o chão, e a corda que amarra (Média e Alta)
        for (const h of q ? [.72, 1.72] : [1.25]) { const s = q > 1 ? 3 : 1; for (let k = 0; k < s; k++) F.haste(p(a0 + D * k / s, h, -r0 - .05), p(a0 + D * (k + 1) / s, h, -r0 - .05), .075, qN(q, 4, 5, 8), pinta('#84592f'), 3, { topo: '#c99a63' }); if (q) for (let i = 0; i < 3; i++) { const u = a0 + D * (i + .5) / 3; F.caixa(p(u, h, -.06), [ux * .05, 0, uz * .05], [0, .095, 0], [nx * .30, 0, nz * .30], pinta('#d8c28e'), 3, { j: .05 }); } } }
      const poste = u => tora(u, q ? .25 : .27, 2.62, 0, pinta('#8a5d36')); poste(0); if (B) poste(L);
    }
    if (g) {      // os dois batentes, a verga em cima e, na pedra, um telhadinho de tábuas
      const cor = pinta('#7d532d'), my = max(ch(L / 2 - V), ch(L / 2 + V)); for (const u of [L / 2 - V - .16, L / 2 + V + .16]) { const b = ch(u); F.caixa([x0 + ux * u, (b - .6 + my + 3.0) / 2, z0 + uz * u], [ux * .17, 0, uz * .17], [0, (my + 3.0 - b + .6) / 2, 0], [nx * .24, 0, nz * .24], cor, 3, { j: .04 }); }
      const v = (h, e, w, d, c) => F.caixa([x0 + ux * L / 2, my + h, z0 + uz * L / 2], [ux * w, 0, uz * w], [0, e, 0], [nx * d, 0, nz * d], c, 3, { j: .05 }); v(2.82, .15, V + .55, .20, cor); v(3.06, .06, V + .72, .44, pinta('#a9713f')); if (q) { v(3.17, .05, V + .5, .30, pinta('#bd8b57')); for (const s of [1, -1]) F.caixa([x0 + ux * L / 2 + nx * s * .22, my + 2.82, z0 + uz * L / 2 + nz * s * .22], [ux * .16, 0, uz * .16], [0, .13, 0], [nx * .03, 0, nz * .03], '#e0ac3c', 4, { j: .03 }); }
    }
  }
  const FO = {}; const folha = (q, nv) => FO[q + '.' + nv] || (FO[q + '.' + nv] = (() => {
    const F = forja(q > 1, 911 + nv), w = V - .02, h = 2.60, n = qN(q, 2, 4, 5); for (let i = 0; i < n; i++) F.caixa([w * (i + .5) / n, h / 2 + .06, 0], [w / n / 2 - .008, 0, 0], [0, h / 2 - .02 - (i % 2) * .02, 0], [0, 0, .045], TORA[(i + nv) % 4], 3, { j: .06 });
    for (const y of [.42, 1.32, 2.22]) for (const s of [1, -1]) { F.caixa([w / 2, y, s * .058], [w / 2 - .02, 0, 0], [0, nv > 1 ? .07 : .085, 0], [0, 0, .016], nv > 1 ? FE : '#84592f', nv > 1 ? 4 : 3, { j: .04 }); if (q > 1) for (let i = 0; i < 4; i++) F.haste([w * (i + .5) / 4, y, s * .07], [w * (i + .5) / 4, y, s * .092], .018, 6, '#8b959b', 4, { topo: '#8b959b' }); }
    F.caixa([w - .12, 1.20, .085], [.045, 0, 0], [0, .12, 0], [0, 0, .02], FE, 4); return F.fecha();
  })());
  return { trecho, folha, limpa: () => { for (const k in FO) delete FO[k]; } };
};
