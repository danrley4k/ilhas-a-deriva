'use strict';
/* Plantação: o desenho do canteiro e das plantas. É o modelo simples, um só para as três qualidades (ver "Falta fazer" em GRAFICOS.md).
   O canteiro mede 2,3 por 1,6 m (COISAS.canteiro, em mundo.js), com a terra em y = 0.16; as laterais descem para esconder a inclinação do chão.
   planta(k, fase): fase 0 semente, 1 broto, 2 crescendo, 3 pronta para colher. Cada função devolve a lista de peças para `junta`. As plantas ficam em volta de (0, 0.16, 0). */
window.MODELO_HORTA = ({ T, P, cil, cub, con, ico3 }) => {
  const { sin, cos, PI, atan2 } = Math, Y = .16;
  // folha: um losango fino que sai de um ponto, na direção a, com inclinação e
  const folha = (x, y, z, a, e, l, w, cor) => P(con(w, l, 4), cor, [x + sin(a) * cos(e) * l * .5, y + sin(e) * l * .5, z + cos(a) * cos(e) * l * .5], [PI / 2 - e, a, 0], [1, 1, .28], .1);
  const casca = (r, cor, risca, n, p, s = [1, 1, 1]) => P(ico3(r, 3), cor, p, [0, .3, 0], s, .03, { b: [0, 1, risca], f: (x, y, z) => sin(atan2(z - p[2], x - p[0]) * n) > .15 ? 1 : 0 });
  const LUG = { milho: [[-.8, -.36], [-.27, -.36], [.27, -.36], [.8, -.36], [-.8, .36], [-.27, .36], [.27, .36], [.8, .36]], mandioca: [[-.72, -.34], [0, -.34], [.72, -.34], [-.72, .34], [0, .34], [.72, .34]], algodao: [[-.72, -.34], [0, -.34], [.72, -.34], [-.72, .34], [0, .34], [.72, .34]], melancia: [[-.6, 0], [.55, .1]], abobora: [[-.6, .05], [.6, -.05]] };
  const cada = {
    milho(x, z, f, i) { const h = f == 2 ? .85 : 1.5, l = []; l.push(P(cil(.022, .036, h, 5), '#6fae45', [x, Y + h / 2, z], [.03 * sin(i * 2), 0, .03 * cos(i * 3)])); for (let k = 0; k < (f == 2 ? 4 : 6); k++) l.push(folha(x, Y + h * (.2 + k * .13), z, i * 1.3 + k * 2.4, .55 - k * .04, f == 2 ? .42 : .58, .05, k & 1 ? '#5f9d3c' : '#79bb4c')); if (f == 3) { for (const s of [0, 2.6]) { const a = i * 1.7 + s, X = x + sin(a) * .07, Z = z + cos(a) * .07, H = Y + h * (s ? .62 : .48); l.push(P(cil(.035, .05, .24, 7), '#ffd23f', [X, H, Z], [cos(a) * .25, 0, -sin(a) * .25]), P(con(.058, .2, 6), '#8cc45a', [X, H - .06, Z], [PI + cos(a) * .25, 0, -sin(a) * .25])); } for (let k = 0; k < 3; k++) l.push(folha(x, Y + h, z, k * 2.1 + i, 1.15, .2, .018, '#e6c56a')); } return l; },
    mandioca(x, z, f, i) { const h = f == 2 ? .5 : .95, l = [P(cil(.02, .03, h, 5), '#a9583f', [x, Y + h / 2, z])]; for (let k = 0; k < (f == 2 ? 2 : 4); k++) { const a = i + k * 1.7, y = Y + h * (.62 + k * .12), X = x + sin(a) * .17, Z = z + cos(a) * .17; l.push(P(cil(.009, .009, .2, 4), '#b8604a', [x + sin(a) * .085, y, z + cos(a) * .085], [PI / 2, a, 0])); for (let q = -2; q < 3; q++) l.push(folha(X, y, Z, a + q * .62, .42 - .16 * Math.abs(q), f == 2 ? .19 : .29, .06, q & 1 ? '#4f9a45' : '#63b052')); } if (f == 3) for (const s of [0, 2.1, 4.2]) l.push(P(con(.055, .26, 6), '#8a5a3a', [x + sin(s + i) * .1, Y + .035, z + cos(s + i) * .1], [PI / 2 + .2, s + i, 0])); return l; },
    algodao(x, z, f, i) { const h = f == 2 ? .42 : .72, l = [P(cil(.018, .03, h, 5), '#7b5a36', [x, Y + h / 2, z])]; for (let k = 0; k < (f == 2 ? 5 : 7); k++) { const a = k * 2.4 + i, y = Y + h * (.35 + k * .1); l.push(folha(x, y, z, a, .35, f == 2 ? .2 : .27, .075, k & 1 ? '#5c9a46' : '#6fb054')); if (f == 3 && k > 1) { const X = x + sin(a + .5) * .19, Z = z + cos(a + .5) * .19; l.push(P(ico3(.075, 1), '#fffdf5', [X, y + .11, Z], [k, 0, 0], [1, .85, 1], .03), P(con(.045, .06, 5), '#8a6a3e', [X, y + .045, Z], [PI, 0, 0])); } } return l; },
    melancia(x, z, f, i) { const l = [], n = f == 2 ? 7 : 11; for (let k = 0; k < n; k++) { const a = k * 2.4 + i * 1.1, d = .12 + k * (f == 2 ? .035 : .042), X = x + sin(a) * d * 1.15, Z = z + cos(a) * d; l.push(folha(X, Y + .05, Z, a, .28, .2, .085, k % 3 ? '#4f9a4a' : '#6db85a')); } if (f == 3) { l.push(casca(.225, '#54b04a', '#1f6a33', 7, [x + .1, Y + .2, z + .08], [1.18, .95, 1]), P(cil(.012, .016, .09, 5), '#8aa84c', [x + .1, Y + .43, z + .08], [.4, 0, .3])); if (!i) l.push(casca(.15, '#54b04a', '#1f6a33', 7, [x - .27, Y + .13, z - .16], [1.12, .95, 1])); } else l.push(P(ico3(.045, 1), '#ffd84d', [x + .12, Y + .13, z])); return l; },
    abobora(x, z, f, i) { const l = [], n = f == 2 ? 7 : 11; for (let k = 0; k < n; k++) { const a = k * 2.4 + i * 1.9, d = .12 + k * (f == 2 ? .036 : .043), X = x + sin(a) * d * 1.15, Z = z + cos(a) * d; l.push(folha(X, Y + .07, Z, a, .32, .23, .11, k % 3 ? '#3f8a44' : '#5aa552')); } if (f == 3) { l.push(casca(.25, '#ff9330', '#d9661a', 8, [x - .04, Y + .19, z + .05], [1.12, .8, 1.12]), P(cil(.022, .035, .13, 6), '#6f8a3a', [x - .04, Y + .43, z + .05], [.2, 0, .25])); } else l.push(P(con(.06, .1, 6), '#ffb52e', [x + .1, Y + .15, z], [PI, 0, 0])); return l; }
  };
  return {
    canteiro(agua) {
      const l = [], m = ['#a26c3c', '#b07c48', '#96622f']; for (const s of [1, -1]) l.push(P(cub(2.3, .86, .09), m[s > 0 ? 0 : 1], [0, -.21, s * .76]), P(cub(.09, .86, 1.44), m[2], [s * 1.105, -.21, 0])); for (const x of [1, -1]) for (const z of [1, -1]) l.push(P(cub(.14, .98, .14), '#7d5230', [x * 1.09, -.2, z * .74]));
      const c = agua ? '#3d2616' : '#6b4529', c2 = agua ? '#4b301d' : '#7d5433'; l.push(P(cub(2.14, .5, 1.46), c, [0, -.15, 0])); for (const z of [-.36, .36]) for (let k = 0; k < 6; k++) l.push(P(ico3(.2, 1), k & 1 ? c : c2, [-.9 + k * .36, .085, z], [k, 0, 0], [1.15, .42, .95], .1)); return l;
    },
    planta(k, f) {
      f = +f; const l = []; LUG[k].forEach(([x, z], i) => {
        if (f == 0) l.push(P(ico3(.075, 1), '#8a6039', [x, Y, z], [i, 0, 0], [1, .5, 1]), P(con(.018, .07, 4), '#8fd05c', [x, Y + .06, z]));
        else if (f == 1) for (const s of [0, PI]) l.push(P(cil(.01, .014, .12, 4), '#8fd05c', [x, Y + .05, z]), folha(x, Y + .1, z, i * 1.3 + s, .5, .17, .045, '#8fd05c')); else l.push(...cada[k](x, z, f, i));
      }); return l;
    }
  };
};
