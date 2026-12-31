'use strict';
/* Bichos de companhia (dono, 30/12): cachorro, gato, lontra, javali e tigre. As regras estão em AMIGO (mundo.js) e servidor/amigos.js; aqui é só o desenho e o movimento.
   Cada um é uma malha com ossos, uma chamada de desenho, em três versões (nv: 0 Leve e de longe, 1 Média, 2 Alta), feita com as peças de carneP (jogo.js), no mesmo material dos outros bichos.
   Todos usam o mesmo esqueleto de quatro patas; o que muda está em FORMA: L anéis do corpo e H da cabeça [y, z, meia largura, meia altura, achatado embaixo], Q a queixada, R o rabo [x, y, z, raio], P as pernas { h altura, r grossura, x abertura, f e t onde ficam, k comprimento da passada }.
   faz(k, nv, q): o modelo (q: a cor). pose(o, dt, t): o movimento. o = { b (ossos), k, vs, golpe, id, sen (0 a 1 sentado), fe (0 a 1 feliz), dor } */
window.MODELO_AMIGO = ({ carneP, miG, hash, ruido, PI, ss, lerp }) => {
  const { sin, cos, max, min, abs, exp } = Math, LADO = [1, -1], un = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); };
  // as pernas da frente (F) e de trás (T) do lobo: [y, z contado do ombro ou da anca, meia largura, meio comprimento, x]. Cada bicho estica e engrossa as suas
  const F0 = [[.68, -.025, .040, .090, .070], [.60, -.015, .060, .098, .094], [.52, 0, .057, .078, .106], [.445, .012, .042, .052, .106], [.36, .012, .0325, .038, .105], [.305, .014, .0345, .039, .105], [.235, .014, .0275, .030, .105], [.135, .018, .0265, .029, .105], [.088, .026, .033, .038, .105], [.055, .042, .040, .054, .105], [.024, .050, .043, .064, .105], [.003, .050, .038, .057, .105], [0, .052, .002, .003, .105]],
    T0 = [[.70, .010, .040, .100, .064], [.63, .005, .072, .132, .088], [.545, .015, .080, .132, .104], [.46, .025, .067, .106, .110], [.392, -.012, .046, .064, .108], [.335, -.068, .031, .040, .106], [.288, -.102, .028, .036, .105], [.215, -.092, .0245, .029, .105], [.135, -.064, .0245, .028, .105], [.088, -.042, .032, .037, .105], [.055, -.024, .039, .054, .105], [.024, -.014, .042, .063, .105], [.003, -.014, .037, .056, .105], [0, -.012, .002, .003, .105]];
  const FORMA = {
    cachorro: {
      P: { h: .80, r: .84, x: .084, f: .235, t: -.300, k: .86 }, cab: [.62, .33], boca: [.690, .500], rb: [.548, -.400],
      L: [[.520, -.425, .004, .006], [.520, -.415, .040, .046], [.518, -.38, .072, .082], [.512, -.32, .088, .104], [.508, -.22, .086, .100], [.512, -.11, .080, .088], [.504, 0, .090, .106], [.492, .10, .100, .128], [.494, .19, .100, .140], [.516, .265, .092, .132], [.566, .330, .080, .110], [.622, .378, .071, .094], [.672, .418, .065, .081], [.706, .455, .055, .064], [.718, .488, .022, .028]],
      H: [[.712, .395, .052, .058], [.735, .435, .078, .080], [.746, .482, .087, .085, .10], [.744, .525, .081, .079, .18], [.734, .562, .063, .062, .32], [.722, .598, .049, .048, .46], [.714, .642, .042, .042, .52], [.710, .684, .038, .038, .52], [.708, .712, .031, .032, .5], [.708, .728, .018, .019, .4], [.708, .734, .002, .003]],
      Q: [[.694, .482, .030, .016], [.684, .512, .045, .024], [.682, .552, .046, .021], [.684, .604, .037, .018], [.688, .660, .030, .015], [.690, .694, .022, .011], [.691, .708, .010, .006], [.691, .711, .001, .001]],
      R: [[0, .545, -.395, .024], [0, .585, -.455, .029], [0, .655, -.495, .033], [0, .722, -.482, .031], [0, .762, -.432, .025], [0, .762, -.390, .014], [0, .756, -.372, .001]],
      nar: [.7235, .727, .021], olho: [.0525, .7680, .5600, .0150], iris: '#6b3f1c'
    },
    gato: {
      P: { h: .72, r: .62, x: .058, f: .175, t: -.235, k: .74 }, cab: [.520, .250], boca: [.565, .385], rb: [.500, -.325],
      L: [[.475, -.345, .004, .006], [.475, -.336, .032, .038], [.476, -.30, .058, .070], [.472, -.25, .070, .086], [.466, -.16, .071, .083], [.462, -.05, .071, .081], [.458, .05, .074, .088], [.458, .13, .073, .092], [.470, .20, .066, .084], [.502, .255, .057, .072], [.540, .295, .051, .062], [.572, .33, .044, .052], [.588, .36, .018, .022]],
      H: [[.575, .285, .046, .050], [.600, .318, .078, .077], [.610, .360, .091, .086], [.606, .400, .085, .078, .1], [.594, .432, .065, .058, .25], [.585, .455, .047, .042, .35], [.581, .474, .032, .029, .4], [.580, .486, .015, .014], [.580, .490, .001, .001]],
      Q: [[.560, .385, .030, .014], [.554, .412, .038, .017], [.555, .440, .032, .014], [.560, .464, .019, .008], [.561, .472, .001, .001]],
      R: [[0, .500, -.325, .020], [0, .540, -.395, .021], [0, .625, -.442, .021], [0, .715, -.455, .020], [0, .797, -.438, .019], [0, .852, -.402, .015], [0, .868, -.374, .001]],
      nar: [.5895, .484, .0105], olho: [.0465, .6240, .4300, .0205], iris: '#a9d23f'
    },
    lontra: {
      P: { h: .37, r: .98, x: .098, f: .235, t: -.305, k: .62 }, cab: [.330, .290], boca: [.375, .470], rb: [.285, -.430],
      L: [[.285, -.47, .004, .006], [.285, -.46, .052, .052], [.290, -.42, .087, .087], [.295, -.34, .110, .111], [.298, -.22, .118, .119], [.296, -.08, .114, .114], [.294, .06, .108, .109], [.300, .18, .102, .105], [.322, .27, .092, .093], [.360, .34, .080, .081], [.395, .39, .070, .070], [.415, .425, .030, .034]],
      H: [[.385, .365, .060, .058], [.408, .405, .083, .075], [.415, .455, .086, .073, .1], [.410, .50, .077, .062, .2], [.400, .538, .062, .047, .3], [.395, .562, .043, .033, .3], [.394, .576, .018, .016], [.394, .580, .001, .001]],
      Q: [[.366, .455, .034, .014], [.361, .490, .044, .017], [.363, .528, .038, .014], [.369, .552, .022, .008], [.370, .560, .001, .001]],
      R: [[0, .288, -.43, .078], [0, .262, -.56, .066], [0, .225, -.68, .053], [0, .180, -.80, .038], [0, .145, -.90, .021], [0, .130, -.95, .002]],
      nar: [.4075, .574, .0165], olho: [.0500, .4330, .5180, .0110], iris: '#1d120c'
    },
    javali: {
      P: { h: .84, r: 1.02, x: .115, f: .265, t: -.345, k: .80 }, cab: [.600, .420], boca: [.470, .640], rb: [.600, -.490],
      L: [[.560, -.52, .004, .006], [.562, -.505, .070, .080], [.570, -.46, .118, .130], [.577, -.37, .148, .165], [.587, -.22, .158, .178], [.600, -.06, .160, .190], [.617, .10, .164, .212], [.624, .23, .158, .220], [.614, .34, .140, .196], [.592, .43, .118, .165], [.567, .50, .100, .135], [.547, .55, .050, .070]],
      H: [[.590, .44, .100, .120], [.574, .53, .108, .122], [.547, .62, .095, .103], [.514, .70, .073, .079], [.484, .77, .057, .061], [.464, .83, .050, .053], [.454, .872, .048, .050], [.451, .885, .032, .034], [.451, .889, .001, .001]],
      Q: [[.500, .60, .050, .030], [.462, .68, .046, .026], [.432, .75, .037, .020], [.418, .81, .030, .016], [.414, .84, .001, .001]],
      R: [[0, .640, -.495, .016], [0, .600, -.545, .013], [0, .535, -.565, .011], [0, .470, -.560, .010], [0, .435, -.553, .017], [0, .400, -.548, .001]],
      nar: null, olho: [.0790, .6060, .6250, .0125], iris: '#5a2f16'
    },
    tigre: {
      P: { h: 1.12, r: 1.62, x: .145, f: .370, t: -.520, k: 1.20 }, cab: [.840, .500], boca: [.835, .670], rb: [.800, -.700],
      L: [[.780, -.74, .004, .006], [.780, -.72, .070, .080], [.775, -.66, .128, .145], [.765, -.54, .162, .184], [.755, -.36, .162, .180], [.750, -.16, .162, .184], [.745, .04, .172, .202], [.750, .22, .178, .217], [.775, .36, .168, .207], [.820, .46, .152, .187], [.870, .54, .140, .167], [.905, .60, .110, .130], [.915, .65, .045, .055]],
      H: [[.880, .53, .098, .108], [.915, .59, .153, .147], [.930, .66, .169, .154, .05], [.925, .73, .158, .142, .12], [.908, .79, .125, .110, .25], [.893, .84, .098, .084, .35], [.885, .885, .083, .070, .4], [.882, .915, .060, .050, .4], [.882, .930, .029, .025, .3], [.882, .935, .001, .002]],
      Q: [[.838, .66, .060, .030], [.817, .72, .083, .038], [.813, .79, .077, .034], [.819, .86, .061, .028], [.825, .90, .040, .018], [.827, .915, .001, .001]],
      R: [[0, .800, -.70, .042], [0, .765, -.84, .038], [0, .645, -.96, .036], [0, .505, -1.04, .036], [0, .425, -1.12, .036], [0, .420, -1.20, .034], [0, .450, -1.26, .024], [0, .462, -1.29, .002]],
      nar: [.8960, .926, .0260], olho: [.0920, .9620, .7960, .0190], iris: '#e2b43a'
    }
  };
  // tigre: a cabeça fica quase na altura do lombo, e o focinho é curto. As medidas dele abaixo de H passam por aqui (tz, ty)
  const ty = y => y - .075, tz = z => (z > .71 ? .71 + (z - .71) * .74 : z) - .05;
  { const T = FORMA.tigre; for (const l of [T.H, T.Q]) for (const r of l) { r[0] = ty(r[0]); r[1] = tz(r[1]); } for (const o of [T.nar, T.cab, T.boca]) { o[0] = ty(o[0]); o[1] = tz(o[1]); } T.olho[1] = ty(T.olho[1]); T.olho[2] = tz(T.olho[2]) - .004; T.olho[3] = .0225; T.L.forEach((r, i) => { if (i > 8) { r[0] -= .012 * (i - 8) + .02; r[1] -= .004 * (i - 8); r[2] *= 1.04; } }); }
  // as cores de cada um: a primeira é a mais comum. c costas, l lado, b barriga, o escuro (orelha, focinho), m malha (listra ou mancha)
  const COR = {
    cachorro: [{ c: '#b9743a', l: '#cd8d50', b: '#ecd2a8', o: '#6b3f22', f: '#8a5529' }, { c: '#6f7278', l: '#8d9096', b: '#dfe0e0', o: '#3f4247', f: '#5a5d63' }, { c: '#242123', l: '#322e30', b: '#4a4446', o: '#151314', f: '#1d1a1b' }, { c: '#e0a62a', l: '#f2c14a', b: '#ffeab0', o: '#a8741a', f: '#c98f22' }, { c: '#efe6d6', l: '#f6efe2', b: '#fffaf0', o: '#6d4a34', m: '#7b5238', f: '#7b5238', ma: 1 }],
    gato: [{ c: '#c8692a', l: '#de8a45', b: '#fbeedd', o: '#a34f1c', m: '#a8501d' }, { c: '#6a6b70', l: '#8b8c90', b: '#eceae6', o: '#3c3d42', m: '#3d3e44' }, { c: '#1f1d21', l: '#2b292e', b: '#38353a', o: '#141216' }, { c: '#dda22a', l: '#f0bf4c', b: '#fff0c4', o: '#a8741a', m: '#c0851c' }, { c: '#f0e9dd', l: '#f8f3ea', b: '#ffffff', o: '#7a5236', m: '#a8683a', ma: 1 }],
    lontra: [{ c: '#5b3d29', l: '#6f4d34', b: '#d3b78f', o: '#2c1c13' }, { c: '#5d5f64', l: '#777a80', b: '#d5d6d6', o: '#33353a' }, { c: '#2b2523', l: '#3a3230', b: '#6d615a', o: '#171312' }, { c: '#c98f2a', l: '#dfa942', b: '#ffeab4', o: '#8f6318' }, { c: '#8a6240', l: '#a0764e', b: '#ecd7b2', o: '#4a3120' }],
    javali: [{ c: '#3b2f28', l: '#574438', b: '#6d5747', o: '#231b17' }, { c: '#4f5053', l: '#6c6d70', b: '#86878a', o: '#2b2c2e' }, { c: '#1f1b1a', l: '#2c2725', b: '#3a3431', o: '#121010' }, { c: '#b9822a', l: '#d39c3e', b: '#ecc879', o: '#7f5716' }, { c: '#5a3a26', l: '#7a5338', b: '#927052', o: '#33211a' }],
    tigre: [{ c: '#d9731f', l: '#e88a34', b: '#fdf3e2', o: '#1c1514', m: '#1c1514' }, { c: '#e9e6df', l: '#f4f1ea', b: '#ffffff', o: '#241f1f', m: '#2a2526' }, { c: '#e9e6df', l: '#f4f1ea', b: '#ffffff', o: '#241f1f', m: '#2a2526' }, { c: '#e8ae2a', l: '#f7c948', b: '#fff4cf', o: '#5a3a10', m: '#6b4512' }, { c: '#c9651a', l: '#dd7f2e', b: '#fbeedb', o: '#1c1514', m: '#1c1514' }]
  };
  const ossos = (k, V = FORMA[k], P = V.P) => { const o = { raiz: [0, 0, 0], corpo: [0, .62 * P.h, 0, 'raiz'], cab: [0, V.cab[0], V.cab[1], 'corpo'], boca: [0, V.boca[0], V.boca[1], 'cab'], rb: [0, V.rb[0], V.rb[1], 'corpo'] }; for (const [n, y, z, ky, kz, fy, fz] of [['f', .56, .02, .30, 0, .07, .02], ['t', .58, 0, .33, -.09, .07, -.02]]) for (const s of LADO) { const m = n + (s > 0 ? 1 : 2), z0 = P[n]; o[m] = [s * P.x, y * P.h, z0 + z * P.k, 'raiz']; o[m + 'b'] = [s * P.x, ky * P.h, z0 + kz * P.k, m]; o[m + 'c'] = [s * P.x, fy * P.h, z0 + fz * P.k, m + 'b']; } return o; };
  const rui = (x, y, z, f) => ruido(x * f + z * f * .6 + 31, y * f + z * f * .8 + 9);

  function corpo(F, k, nv, q) {
    const { sup, tub, fio, folha, esf, olho } = F, V = FORMA[k], P = V.P, C = COR[k][q] || COR[k][0], N = (l, m, a) => [l, m, a][nv], cachorro = k === 'cachorro', gato = k === 'gato', lontra = k === 'lontra', javali = k === 'javali', tigre = k === 'tigre', H = V.H, L = V.L, zc = V.cab[1];
    // listras do tigre e do gato: faixas que descem do lombo, tortas, e somem na barriga
    const listra = (x, y, z, n, f, on) => { const a = z * f + 1.5 * sin(y * 13 + z * 5) + 1.1 * sin(abs(x) * 21 + z * 3), w = ss(on, on + .22, sin(a) * (.62 + .55 * ruido(z * 7 + 3, y * 9 + 5))); return w * ss(-.62, -.05, n[1]); },
      mancha = (x, y, z, s) => ss(.52, .60, ruido(x * 5.2 + z * 4.1 + s, y * 4.6 + z * 2.3 + s + 9));
    const pel = (x, y, z, u, a, n) => {
      const t = n[1] + (rui(x, y, z, 9) - .5) * .45; let c = miG(C.b, C.l, ss(-.80, -.30, t)); c = miG(c, C.c, ss(.05, .75, t)); if (tigre) c = miG(c, C.m, listra(x, y, z, n, 25, .28)); else if (C.ma) c = miG(c, C.m, mancha(x, y, z, 11)); else if (gato && C.m) c = miG(c, C.m, listra(x, y, z, n, 43, .30) * .85);
      if (javali) c = miG(c, '#8d735c', ss(.72, .9, rui(x, y, z, 23)) * .5); return c;
    };
    tub(L, tigre ? N(18, 24, 36) : N(10, 16, 32), N(8, 12, 22), { tipo: 3, cor: pel, osso: (x, y, z) => z > zc - .14 ? ['corpo', 'cab', ss(zc - .12, zc + .10, z)] : ['corpo'], sb: (x, y) => .80 + .20 * ss(L[4][0] - .16, L[4][0], y), des: (x, y, z, u, c) => .07 * exp(-(((z - P.t) / .10) ** 2)) * abs(c) + .06 * exp(-(((z - P.f + .02) / .09) ** 2)) * abs(c) });
    // cabeça
    const zf = H[H.length - 1][1], zo = V.olho[2], face = (x, y, z, u, a, n) => {
      const up = n[1], X = abs(x); let c = miG(C.b, C.l, ss(-.35, .15, up)); c = miG(c, C.c, ss(.25, .8, up) * ss(zf, zo - .02, z));
      if (cachorro) { c = miG(c, C.f, ss(zo + .05, zf - .02, z) * (C.ma ? .25 : .55)); if (C.ma) c = miG(c, C.m, ss(.012, .035, X) * ss(zo + .03, zo - .03, z)); }
      if (gato) { c = miG(c, C.b, ss(zo + .01, zo + .04, z) * (C.m ? .9 : .3)); if (C.ma) c = miG(c, C.m, ss(.014, .034, x) * ss(zo + .02, zo - .02, z)); else if (C.m) c = miG(c, C.m, ss(.35, .55, sin(x * 95)) * ss(.45, .8, up) * ss(zo + .01, zo - .03, z)); }
      if (lontra) c = miG(c, C.b, ss(.25, -.2, up) * ss(zo - .06, zo, z));
      if (tigre) { c = miG(c, C.b, ss(zo + .02, zo + .06, z) * .95); c = miG(c, C.b, exp(-(((X - V.olho[0]) / .035) ** 2) - (((y - V.olho[1] - .035) / .022) ** 2)) * .95); c = miG(c, C.m, listra(x * 1.9, y * 1.6, z, [0, .8, 0], 40, .25) * ss(zo + .03, zo - .02, z) * ss(.02, .05, X + .02)); c = miG(c, C.m, ss(.35, .7, sin(z * 60 + X * 20)) * ss(.105, .14, X) * ss(zo + .03, zo - .04, z)); }
      if (javali) c = miG(c, C.o, ss(zo + .02, zf - .06, z) * .55); return n[1] < -.93 && z > V.boca[1] + .04 ? miG('#6b2c30', '#3a1a1c', ss(zf - .02, V.boca[1], z)) : c;
    };
    tub(H, N(9, 14, 26), N(8, 12, 20), { tipo: 3, osso: 'cab', cor: face, sb: (x, y) => .86 + .14 * ss(H[2][0] - .08, H[2][0], y) });
    tub(V.Q, N(4, 6, 12), N(5, 8, 14), { tipo: 3, osso: 'boca', cor: (x, y, z, u, a, n) => n[1] > .78 ? '#8a3a40' : miG(C.b, javali ? C.o : C.l, ss(-.2, .4, n[1]) * .5) }); if (nv && !javali) esf([0, V.Q[2][0] + .014, (V.boca[1] + zf) / 2 + .02], [V.Q[2][2] * .52, .007, (zf - V.boca[1]) * .36], [0, 1, 0], N(0, 2, 4), N(0, 6, 10), PI / 2, { osso: 'boca', tipo: 6, cor: '#e0707a' });
    if (V.nar) { const [y, z, r] = V.nar, cn = tigre ? '#d07a72' : gato ? '#d98a86' : '#1b1514'; esf([0, y, z], [r * 1.2, r, r * .9], [0, .3, 1], N(3, 4, 7), N(6, 8, 14), PI * .72, { osso: 'cab', tipo: 7, cor: cn }); if (nv > 1) for (const s of LADO) esf([s * r * .5, y - r * .1, z + r * .72], [r * .30, r * .26, r * .2], [s * .4, 0, 1], 2, 7, PI / 2, { osso: 'cab', tipo: 0, cor: '#0a0606' }); }
    for (const s of LADO) {
      const [ex, ey, ez, er] = V.olho; olho('cab', [s * ex, ey, ez], N(er * 1.15, er * 1.03, er), [s * (javali || lontra ? .85 : .58), .06, .78], { iris: V.iris, palp: [tigre || gato ? C.o : '#241a17', 3], gi: tigre ? .25 : gato ? .2 : .05, ab: gato || cachorro ? .06 : 0, pu: cachorro || lontra ? .36 : .25 });
      // orelhas
      if (cachorro) folha([[s * .050, .806, .462, .030, .004], [s * .082, .822, .464, .040, .010], [s * .108, .794, .474, .041, .012], [s * .120, .742, .488, .031, .008], [s * .119, .706, .496, .006, 0]], [0, .1, 1], un([s, .35, 0]), N(4, 5, 10), N(2, 2, 6), { osso: 'cab', tipo: 3, cen: [s * .06, .74, .47], cor: C.ma ? C.m : C.f, dentro: '#c99077', sb: (x, y, z, u) => 1 - .14 * u });
      else if (gato) folha([[s * .056, .668, .352, .032, .006], [s * .062, .698, .350, .025, .012], [s * .066, .728, .349, .013, .006], [s * .068, .748, .349, .001, 0]], un([1, s * -.15, s * -.30]), un([s * .28, -.1, 1]), N(3, 4, 8), N(2, 2, 6), { osso: 'cab', tipo: 3, cen: [s * .06, .69, .50], cor: C.c, dentro: '#d79a8c' });
      else if (tigre) folha([[s * .100, 1.045, .640, .046, .010], [s * .122, 1.082, .632, .056, .024], [s * .138, 1.112, .628, .044, .018], [s * .145, 1.130, .627, .010, 0]].map(r => [r[0], ty(r[1]), tz(r[2]), r[3], r[4]]), un([1, s * -.55, s * -.25]), un([s * .30, 0, 1]), N(3, 4, 8), N(3, 4, 8), { osso: 'cab', tipo: 3, cen: [s * .11, 1.00, .80], cor: (x, y, z, u) => miG(C.m, '#f6efe4', exp(-(((u - .55) / .22) ** 2))), dentro: '#efdcc6' });
      else if (lontra) esf([s * .072, .462, .418], [.018, .020, .011], [s * .5, .5, .7], N(3, 4, 6), N(5, 7, 12), PI, { osso: 'cab', tipo: 3, cor: C.o });
      else folha([[s * .085, .672, .500, .036, .006], [s * .112, .722, .486, .040, .016], [s * .128, .766, .474, .024, .010], [s * .134, .792, .468, .002, 0]], un([.55, 0, s * .8]), un([s * .8, 0, .6]), N(3, 4, 8), N(2, 2, 6), { osso: 'cab', tipo: 3, cen: [s * .12, .72, .70], cor: C.o, dentro: '#8a5f52' });
      // bigodes
      if (nv && (gato || lontra || tigre)) for (let i = 0; i < N(0, 2, 4); i++) { const m = tigre ? 1.9 : 1, y = V.nar[0] - .012 * m - i * .004 * m, z = zf - (gato ? .022 : .035) * m - i * .006 * m, x = s * (gato ? .026 : lontra ? .045 : .062); fio([[x, y, z, .0016 * m], [x + s * .045 * m, y + .004 - i * .005, z + .006, .0012 * m], [x + s * .088 * m, y - .006 - i * .012, z - .004, .0003]], 3, 3, { osso: 'cab', tipo: 5, cor: '#fbf7ee', ref: [0, 1, .2] }); }
      // presas do javali e do tigre
      if (javali) fio([[s * .040, .430, .770, .0125], [s * .070, .448, .800, .0115], [s * .084, .490, .812, .0085], [s * .078, .532, .806, .0008]], N(3, 5, 9), N(4, 6, 9), { osso: 'boca', tipo: 5, cor: '#f6ecd2', ref: [0, 0, 1] });
      if (tigre) fio([[s * .044, .858, .872, .0125], [s * .046, .826, .880, .0090], [s * .045, .792, .876, .0006]].map(r => [r[0], ty(r[1]), tz(r[2]), r[3]]), N(2, 3, 6), N(4, 5, 8), { osso: 'cab', tipo: 5, cor: '#fbf5e2', ref: [1, 0, 0] });
      // pernas
      for (const [A, n0, z0] of [[F0, 'f', P.f], [T0, 't', P.t]]) {
        const n = n0 + (s > 0 ? 1 : 2), kb = (n0 === 't' ? .33 : .30) * P.h, rw = P.r, cl = lontra || javali ? C.o : C.b, at = tigre || gato && !C.ma;
        tub(A.map(r => [r[0] * P.h, z0 + r[1] * P.k, r[2] * rw, r[3] * rw, 0, s * P.x * r[4] / .105]), N(8, 11, 20), N(6, 8, 12), { tipo: 3, osso: (x, y) => y > .15 * P.h ? [n, n + 'b', ss(kb + .06 * P.h, kb - .05 * P.h, y)] : [n + 'b', n + 'c', ss(.115 * P.h, .065 * P.h, y)], cor: (x, y, z, u, a, m) => { let c = miG(miG(cl, C.l, ss(.05, .38, y / P.h)), C.c, ss(.42, .66, y / P.h) * .55); if (at && C.m) c = miG(c, C.m, ss(.35, .6, sin(y * (tigre ? 42 : 66) + z * 9 + 1.4 * sin(x * 30))) * ss(.10, .24, y / P.h) * ss(.72, .55, y / P.h) * (.35 + .65 * ss(-.2, .5, m[0] * s))); if (C.ma) c = miG(c, C.m, mancha(x, y, z, 11) * ss(.3, .5, y / P.h)); if (javali) c = miG('#1a1412', c, ss(.03, .07, y / P.h)); return c; }, sb: (x, y) => .86 + .14 * ss(0, .12, y) });
        if (nv && !javali) for (let i = 0; i < (nv > 1 ? 4 : 3); i++) { const e = nv > 1 ? i - 1.5 : (i - 1) * 1.4; esf([s * P.x + e * .0215 * rw, .020 * rw, z0 + ((n0 === 't' ? -.012 : .052) + (abs(e) < 1 ? .058 : .046)) * P.k], [.0145 * rw, .018 * rw, .024 * rw], [0, 0, 1], N(0, 2, 3), N(0, 5, 7), PI * .62, { osso: n + 'c', tipo: 3, cor: cl }); }
      }
    }
    // rabo
    const R = V.R, ry = (x, y, z, u) => tigre ? (u > .90 || sin(u * 34) > .35 ? C.m : miG(C.c, C.b, .25)) : gato ? (C.ma ? miG(C.c, C.m, ss(.55, .7, u)) : C.m && (u > .86 || sin(u * 38) > .3) ? C.m : C.c) : javali ? miG(C.l, C.o, ss(.6, .8, u)) : cachorro ? (C.ma ? miG(C.b, C.m, ss(.7, .3, u)) : miG(C.c, C.b, ss(.6, 1, u))) : C.c;
    fio(R, N(6, 9, 20), N(5, 7, 12), { osso: 'rb', tipo: 3, ref: [1, 0, 0], ac: lontra ? .72 : 1, cor: ry });
    // crista eriçada do javali, focinho de disco
    if (javali) {
      const nc = N(9, 18, 40); for (let i = 0; i < nc; i++) { const u = i / nc, z = .46 - u * .72, l = L.findIndex(r => r[1] > z), a = L[l - 1], b = L[l], t = (z - a[1]) / (b[1] - a[1]), y = lerp(a[0] + a[3], b[0] + b[3], t), s = i % 2 ? 1 : -1, h = N(.12, .095, .085) * (1 - .55 * u) * (.75 + .5 * hash(i, 3)); folha([[s * .008, y - .02, z, N(.034, .022, .013), 0], [s * .012, y + h * .55, z - .035, N(.026, .016, .009), 0], [s * .010, y + h, z - .085, .001, 0]], [0, .35, 1], [1, 0, 0], N(1, 2, 3), 1, { osso: ['corpo', 'cab'].length && z > zc - .02 ? 'cab' : 'corpo', tipo: 3, cor: (x, y, z, u) => miG(C.o, '#8a745f', u * u) }); }
      esf([0, .4525, .886], [.046, .046, .012], [0, 0, 1], N(2, 3, 5), N(7, 10, 18), PI / 2, { osso: 'cab', tipo: 7, cor: '#a06a60' }); for (const s of LADO) if (nv || s) esf([s * .0165, .4530, .8950], [.0100, .0125, .005], [0, 0, 1], N(2, 2, 3), N(5, 6, 9), PI / 2, { osso: 'cab', tipo: 0, cor: '#2a1413' });
    }
    // coleira de quem é de casa: vai em outro osso para poder sumir (ver pose)
  }
  function* faz(k, nv, q = 0) { return yield* carneP(ossos(k), nv, F => corpo(F, k, nv, q)); }

  /* ── movimento ──
     anda em diagonal, corre com as patas da frente juntas; parado, olha em volta, abana o rabo e, depois de um tempo, senta. golpe: 0 a .85, com a mordida no meio */
  function pose(o, dt, t) {
    const b = o.b, k = o.kp || o.k, V = FORMA[k], P = V.P, g = o.golpe ?? -1, T = t + (o.id || 0) * 1.7, v = o.vs, na = o.na || 0, w = ss(.08, 1, o.vs), k1 = g >= 0 ? ss(0, .32, g) * (1 - ss(.42, .5, g)) : 0, k2 = g >= 0 ? ss(.42, .5, g) * (1 - ss(.58, .85, g)) : 0, h = o.dor > 0 ? sin(min(1, o.dor / .22) * PI) : 0, s = (o.sen || 0) * (1 - w), fe = o.fe || 0, co = ss(2.4, 4.4, v);
    o.fp = ((o.fp ?? hash(o.id || 0, 3)) + dt * (na ? 1.5 : v / (.72 * P.h * (1.5 + co * 1.2)))) % 1; const f = o.fp * 2 * PI, am = (na ? .55 : (k === 'lontra' ? .62 : .52) * w * (1 + co * .35)), seg = k === 'cachorro' || k === 'gato' || k === 'tigre';
    for (const [n, a, c] of [['f1', 0, 0], ['f2', PI, .5], ['t1', PI, PI], ['t2', 0, PI + .5]]) { const p = f + lerp(a, c, na ? 0 : co), q = n[0] === 't'; b[n].rotation.set(-sin(p) * am, 0, 0); b[n + 'b'].rotation.set((q ? -1 : 1) * -max(0, cos(p)) * am * (q ? 1.25 : -1.35), 0, 0); b[n + 'c'].rotation.set(max(0, cos(p)) * am * .6, 0, 0); }
    // sentado: a garupa desce e as pernas de trás dobram; as da frente continuam em pé
    const st = seg ? s : 0, inc = .62 * st, zt = P.f, R = b.raiz; R.rotation.set(-inc - .05 * h, 0, 0); R.position.set(0, zt * sin(-inc) * -1 * 0 + abs(sin(f)) * (.02 + .05 * co) * w * P.h - .05 * k1 * P.h - (st ? (P.f - P.t) * 0 : 0), -.10 * k1 + .42 * k2);
    if (st > 0) { const c = cos(inc), sn = sin(inc); R.position.y += P.h * .56 * (1 - c) - zt * sn; R.position.z += zt - zt * c - P.h * .56 * sn * .35; for (const n of ['f1', 'f2']) b[n].rotation.x += inc * 1.02; for (const n of ['t1', 't2']) { b[n].rotation.x += -.62 * st; b[n + 'b'].rotation.x += 1.55 * st; b[n + 'c'].rotation.x += -.36 * st; } }
    for (const n of ['f1', 'f2']) { b[n].rotation.x += -.50 * k2 + .25 * k1; b[n + 'b'].rotation.x += -.45 * k1; }
    const c = b.corpo; c.rotation.set((k === 'lontra' ? .10 * sin(f * 2) * w : sin(f + .6) * .09 * co * w), k === 'lontra' ? .14 * sin(f) * w : 0, sin(f) * .03 * w * (1 - co)); c.scale.set(1 + .07 * h, 1 - .10 * h + (1 - w) * .013 * sin(T * 2), 1 + .05 * h);
    const vira = o.ol || 0, dis = sin(T * .5) * .30 * (1 - w) * (1 - fe) + .12 * sin(T * 1.31) * (1 - w); b.cab.rotation.set((.06 + .10 * co) * w - .28 * k1 + .20 * k2 + inc * .92 + sin(T * .9) * .05 * (1 - w) - .10 * fe - .25 * na + (o.come ? .75 + .10 * sin(T * 9) : 0), vira + dis * (o.come ? 0 : 1), .16 * fe * sin(T * 1.7)); b.boca.rotation.set((k === 'cachorro' ? .10 * (1 - w) + .16 * w + .10 * fe : .01) * (.8 + .2 * sin(T * 9)) + .55 * k1 + .12 * k2 + (o.come ? .16 * abs(sin(T * 9)) : 0) + (o.fala > 0 ? .45 * abs(sin(o.fala * 16)) : 0), 0, 0);
    const rab = k === 'cachorro' ? sin(T * (5 + 8 * fe)) * (.28 + .42 * fe) : k === 'gato' ? sin(T * 1.3) * .20 + .10 * sin(T * 2.9) : k === 'lontra' ? sin(f) * .30 * (w + na) + sin(T * .9) * .06 : k === 'javali' ? sin(T * 6) * .30 : sin(T * 1.2) * .28; b.rb.rotation.set((k === 'gato' ? .55 * w + (.35 * st) : k === 'tigre' ? -.12 * w + .30 * st : k === 'cachorro' ? .25 * co * w + inc * .4 : 0), rab, 0);
  }
  return { faz, pose, FORMA, COR };
};
