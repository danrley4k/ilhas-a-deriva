// Regras do mundo usadas pelo jogo (navegador) e pelo servidor: relevo, lugar das plantas, preços e números.
// Os dois lados precisam chegar exatamente no mesmo resultado, então aqui só há sorteio com semente fixa.
(function (raiz, faz) { if (typeof module === 'object' && module.exports) module.exports = faz(); else raiz.Mundo = faz(); })(typeof self !== 'undefined' ? self : this, function () {
  const { sin, cos, PI, hypot, max, min, floor, abs, pow, atan2, ceil, sqrt } = Math;
  const lerp = (a, b, t) => a + (b - a) * t, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const ss = (a, b, x) => { x = clamp((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
  const dif = (a, b) => { let d = (b - a) % (2 * PI); if (d > PI) d -= 2 * PI; if (d < -PI) d += 2 * PI; return d; };
  const hash = (x, y) => { const n = sin(x * 127.1 + y * 311.7) * 43758.5453; return n - floor(n); };
  const ruido = (x, y) => { const i = floor(x), j = floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
  const fbm = (x, y) => ruido(x, y) * .55 + ruido(x * 2.1 + 9, y * 2.1) * .3 + ruido(x * 4.3, y * 4.3 + 5) * .15;
  const sorteio = s => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };

  const CEL = 1.5, LAVA = [.4, 2.3, 4.4], C = 'caranguejo';
  const MAR = 740;        // metade do lado do mapa
  const NEBLINA = 680;    // a partir daqui a jangada atravessa para outro mar

  /* ── formas de ilha ── */
  // T: segundos até a maré cobrir; cx: caixas; ini: bichos; pl: plantas [tipo, quantas, altura, tamanho, raio, espaço, inclinação]
  const PL_CASA = [['palma', 17, [.9, 2.9], [.85, 1.2], .42, 2.4], ['arbusto', 12, [1.4, 4], [.9, 1.25], .6, 1.6], ['rocha', 11, [.5, 5], [.6, 1.15], 1.05, 1.8]];
  const MOLDES = [1, 23, 37, 52, 68, 81].map((s, i) => ({ id: 'casa' + i, casa: true, r: 36, s, b: 'tropical', pl: PL_CASA })).concat([
    { id: 'mata', n: 'Ilha da Mata', r: 46, s: 2, b: 'mata', per: 'Perigo baixo', T: 270, cx: 5, ini: [C, C, C], loot: { fibra: [3, 5], fruta: [1, 2], metal: [1, 2] }, pl: [['arvore', 46, [1.6, 11], [.9, 1.5], .5, 2.3], ['palma', 12, [.7, 1.9], [.9, 1.25], .42, 2.4], ['arbusto', 18, [1.5, 9], [.9, 1.4], .6, 1.6], ['rocha', 12, [.4, 9], [.7, 1.5], 1.05, 2]] },
    { id: 'naufragio', n: 'Praia do Naufrágio', r: 46, s: 3, b: 'praia', per: 'Perigo médio', T: 250, cx: 6, ini: [C, C, C, C], loot: { metal: [2, 4], coco: [0, 1], perola: [0, 1] }, pl: [['palma', 16, [.9, 4], [.85, 1.25], .42, 2.6], ['arbusto', 9, [1.4, 4], [.9, 1.2], .6, 1.8], ['rocha', 12, [.3, 4], [.6, 1.4], 1.05, 2]] },
    { id: 'gelo', n: 'Ilha Gelada', r: 50, s: 4, b: 'gelo', per: 'Perigo médio', T: 240, cx: 6, ini: ['gelado', 'gelado', 'gelado', 'gelado'], loot: { metal: [2, 3], pedra: [1, 3], perola: [0, 2] }, pl: [['pinheiro', 34, [1.5, 11], [.85, 1.4], .5, 2.4], ['cristal', 14, [.8, 14], [.8, 1.7], .7, 2], ['rocha', 10, [.4, 12], [.7, 1.4], 1.05, 2]] },
    { id: 'vulcao', n: 'Vulcão Negro', r: 58, s: 5, b: 'vulcao', per: 'Perigo alto', T: 230, cx: 7, ini: ['brasa', 'brasa', 'brasa', 'brasa', 'rei'], loot: { metal: [3, 5], perola: [1, 3] }, pl: [['seca', 26, [1.2, 9], [.8, 1.4], .4, 2.2], ['negra', 34, [.4, 13], [.7, 1.7], 1, 2.2, 1.1]] }]);
  const N_CASAS = 6, TESOUROS = [6, 7, 8, 9];
  const FIX = { bau: [4, -2.5], fogueira: [-2.5, 3.5], cabana: [-8.5, -3.5], chuva: [8.5, 3], farol: [-15, 11] };
  // o baú fica um pouco ao lado do ponto FIX.bau; a mesa de trabalho é separada dele
  const BAU = [3.3, -2.24], MESA = [7, -1];
  const OBST = { naufragio: [6, 4, .7, [[0, -6, 2.3], [0, -3, 3], [0, 0, 3.1], [0, 3, 2.9], [0, 6, 2.2]]], mata: [2, -4, .3, [[-4, -4, .8], [4, -4, .8], [-4, 4, .8], [4, 4, .8], [0, 0, 1.2]]], gelo: [17, 14, 1.1, [[0, 0, 2.5]]] };

  /* ── números ── */
  // hp: batidas até cair; volta: segundos até nascer de novo
  const TIPOS = { palma: { hp: 4, item: 'madeira', volta: 150 }, arvore: { hp: 4, item: 'madeira', volta: 200 }, pinheiro: { hp: 4, item: 'madeira', volta: 200 }, seca: { hp: 3, item: 'madeira', volta: 200 }, rocha: { hp: 3, item: 'pedra', volta: 170 }, negra: { hp: 3, item: 'pedra', volta: 200 }, cristal: { hp: 3, item: 'pedra', volta: 200 }, arbusto: { hp: 1, item: 'fibra', volta: 110 } };
  const BICHOS = { caranguejo: { k: 0, hp: 40, v: 3.3, d: 8, ag: 9, al: 1.5, r: .7, xp: 4, e: 1 }, gelado: { k: 1, hp: 60, v: 3.8, d: 11, ag: 11, al: 1.6, r: .75, xp: 7, e: 1.1 }, brasa: { k: 2, hp: 85, v: 4.4, d: 15, ag: 13, al: 1.7, r: .8, xp: 10, e: 1.2 }, rei: { k: 3, hp: 260, v: 4.1, d: 24, ag: 18, al: 2.8, r: 1.4, xp: 40, e: 2.1 } };
  const ITENS = ['madeira', 'fibra', 'pedra', 'coco', 'fruta', 'metal', 'perola'];
  const OBRAS = {
    vela: { n: 'Vela', d: 'A jangada fica bem mais rápida, ainda mais com vento a favor.', c: { madeira: 6, fibra: 10 }, p: 12 },
    fogueira: { n: 'Fogueira', d: 'Recupera a vida de quem fica por perto.', c: { madeira: 5, pedra: 4 }, p: 5, m: 1 },
    mochila: { n: 'Mochila grande', d: 'Leva 40 itens em vez de 24.', c: { fibra: 10, metal: 4 }, p: 10 },
    lanca: { n: 'Lança de metal', d: 'Quase o dobro do dano e mais alcance.', c: { madeira: 4, metal: 8 }, p: 20 },
    chuva: { n: 'Coletor de chuva', d: 'Água à vontade na sua ilha.', c: { madeira: 6, fibra: 4, metal: 2 }, p: 8, m: 4 },
    cabana: { n: 'Cabana', d: 'Sua vida máxima sobe de 100 para 140.', c: { madeira: 14, fibra: 8 }, p: 15, m: 2 },
    casco: { n: 'Casco reforçado', d: 'Jangada mais veloz e com espaço para barris.', c: { madeira: 12, metal: 8 }, p: 15 },
    farol: { n: 'Farol', d: 'O grande objetivo: todo o mar vê a luz da sua ilha.', c: { pedra: 20, metal: 14, perola: 8 }, p: 40, m: 8 } };
  const INICIANTE = 150;  // abaixo desta experiência ninguém ataca nem saqueia você, e você também não
  const PARTE = .2;       // quanto do baú um visitante consegue levar
  const nivel = xp => floor(sqrt(xp / 50)) + 1;

  /* ── relevo (coordenadas a partir do centro da ilha) ── */
  const costa = (m, a) => m.r * (.86 + .34 * ruido(cos(a) * 1.7 + m.s * 7.3 + 10, sin(a) * 1.7 + m.s * 3.1 + 10));
  function bruta(m, x, z) {
    const d = hypot(x, z); if (d > m.r * 1.75) return -12;
    const co = costa(m, atan2(z, x)), k = 1 - d / co, b = k * co; if (k < 0) return max(-12, b * .3);
    const n = fbm(x * .06 + m.s * 11, z * .06 + 50) - .5, q = ss(.14, .45, k); let h = 1.35 * (1 - Math.exp(-b * .17));
    if (m.b == 'tropical') { h += q * (1 + n * 1.6) + 4.2 * Math.exp(-((x + 15) ** 2 + (z - 11) ** 2) / 60); h = lerp(h, 2.3, 1 - ss(8, 14, d)); }
    else if (m.b == 'mata') h += q * (1.8 + n * 6) + ss(.5, .85, k) * 4;
    else if (m.b == 'praia') h += q * (.6 + n * 3);
    else if (m.b == 'gelo') h += q * (1.2 + n * 3.5) + pow(ss(.42, 1, k), 1.2) * 13;
    else { const c = clamp((k - .4) / .45, 0, 1); h += q * (1 + n * 2.4) + pow(c, 1.3) * 20; if (k > .85) h -= (k - .85) / .15 * 8; }
    return h;
  }
  const lavaM = (m, x, z) => { if (m.b != 'vulcao') return false; const d = hypot(x, z), k = 1 - d / costa(m, atan2(z, x)); if (k > .9) return true; if (k < .2) return false; const a = atan2(z, x) + sin(d * .22) * .12; return LAVA.some(l => abs(dif(l, a)) * d < 1.7); };
  function altM(m, x, z) {
    const gx = (x - m.x0) / CEL, gz = (z - m.x0) / CEL, i = floor(gx), j = floor(gz), n = m.N; if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) return -12;
    const u = gx - i, v = gz - j, H = m.H, q = j * n + i, a = H[q], b = H[q + 1], c = H[q + n], d = H[q + n + 1]; return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  }
  const altI = (I, x, z) => altM(I.m, x - I.x, z - I.z), lavaEm = (I, x, z) => lavaM(I.m, x - I.x, z - I.z);
  // quanto a ilha afundou depois de t segundos de maré
  const afunda = (m, t) => { const f = clamp(t / m.T, 0, 1); return f < .78 ? 3 * pow(f / .78, 1.7) : lerp(3, m.topo + 4, pow((f - .78) / .22, 1.4)); };

  MOLDES.forEach((m, i) => {
    m.i = i; const h = ceil(m.r * 1.75 / CEL); m.N = 2 * h + 1; m.x0 = -h * CEL; m.H = new Float32Array(m.N * m.N); m.topo = 0;
    for (let j = 0; j < m.N; j++) for (let k = 0; k < m.N; k++) { const v = bruta(m, m.x0 + k * CEL, m.x0 + j * CEL); m.H[j * m.N + k] = v; if (v > m.topo) m.topo = v; }
    m.obst = []; m.ocupa = [];
    if (m.casa) {
      let z = 0; while (altM(m, 0, z) > .55) z -= .5; m.pier = { z0: z - 11, z1: z + 2.5, w: 1.35, y: 1.02 };
      for (const k in FIX) m.ocupa.push({ x: FIX[k][0], z: FIX[k][1], r: k == 'farol' ? 4.5 : 3.4 }); m.ocupa.push({ x: 0, z, r: 6 }, { x: 0, z: z + 7, r: 3.5 });
    }
    const o = OBST[m.id]; if (o) for (const [cx, cz, r] of o[3]) { const x = o[0] + cx * cos(o[2]) + cz * sin(o[2]), z = o[1] - cx * sin(o[2]) + cz * cos(o[2]); m.obst.push({ x, z, r }); m.ocupa.push({ x, z, r: r + 1.2 }); }
    m.plantas = []; const rnd = sorteio(m.s * 7919);
    for (const [tipo, n, [h0, h1], [e0, e1], raio, esp, inc] of m.pl) {
      let feitas = 0; for (let q = 0; q < n * 40 && feitas < n; q++) {
        const a = rnd() * 6.283, d = sqrt(rnd()) * m.r * 1.1, ry = rnd() * 6.283, e = e0 + rnd() * (e1 - e0), x = cos(a) * d, z = sin(a) * d, y = altM(m, x, z), sl = max(abs(altM(m, x + .8, z) - y), abs(altM(m, x, z + .8) - y));
        if (!(y > h0 && y < h1 && sl < (inc || .75)) || lavaM(m, x, z) || lavaM(m, x + 1.5, z) || lavaM(m, x, z + 1.5) || lavaM(m, x - 1.5, z) || lavaM(m, x, z - 1.5)) continue;
        if (m.ocupa.some(o => hypot(o.x - x, o.z - z) < o.r + esp)) continue; m.ocupa.push({ x, z, r: esp * .7 });
        m.plantas.push({ idx: m.plantas.length, tipo, x, z, y: y - .05, ry, s: e, r: raio * e }); feitas++;
      }
    }
  });
  const caixaOk = (m, x, z) => { const h = altM(m, x, z); return h > 1.3 && h < 6.5 && abs(altM(m, x + 1, z) - h) < .6 && abs(altM(m, x, z + 1) - h) < .6 && !lavaM(m, x, z) && !lavaM(m, x + 2, z) && !lavaM(m, x, z + 2) && !lavaM(m, x - 2, z) && !lavaM(m, x, z - 2); };
  function lugarCaixa(m, outras, rnd) { for (let q = 0; q < 900; q++) { const a = rnd() * 6.283, d = sqrt(rnd()) * m.r * .85, x = cos(a) * d, z = sin(a) * d; if (caixaOk(m, x, z) && !m.ocupa.some(o => hypot(o.x - x, o.z - z) < o.r + .7) && !outras.some(c => hypot(c.x - x, c.z - z) < 9)) return [x, z]; } return [m.r * .5, 0]; }

  /* ── desenho do mar: anel com 8 ilhas de jogadores, 4 tesouros por dentro e 8 por fora ── */
  // lugares 0 a 7: jogadores; 8 a 11: tesouros de dentro; 12 a 19: tesouros de fora.
  // Assim cada jogador tem vizinhos dos dois lados, tesouro na frente e tesouros atrás, todos entre 200 e 290 m.
  const CASAS = 8, LUGARES = [], lugar = (a, r) => LUGARES.push([Math.round(cos(a) * r), Math.round(sin(a) * r)]);
  for (let i = 0; i < CASAS; i++) lugar(i * PI / 4, 330);
  for (let i = 0; i < 4; i++) lugar(PI / 8 + i * PI / 2, 140);
  for (let i = 0; i < 8; i++) lugar(PI / 8 + i * PI / 4 + (hash(i, 7) - .5) * .11, 545 + (hash(i, 3) - .5) * 36);      // um pouco fora do alinhamento, para não parecer desenhado com compasso
  // qual tesouro vai em cada lugar: perto de toda ilha de jogador há sempre uma Mata, um Naufrágio e uma ilha difícil
  function tesouros(rnd) {
    const f = [...TESOUROS], t = (a, b) => { if (rnd() < .5) [f[a], f[b]] = [f[b], f[a]]; }; t(0, 1); t(2, 3); const [a, c, b, d] = f, fora = [a, b, c, d];
    return [c, a, c, a, ...fora, ...fora];
  }
  // onde a jangada fica parada, a partir do centro da ilha
  const VAGAS = [[0, -3.7], [4.6, 1], [-4.6, 1], [4.6, 7], [-4.6, 7], [4.7, -5], [-4.7, -5]];

  return { MAR, NEBLINA, CEL, MOLDES, N_CASAS, TESOUROS, FIX, BAU, MESA, TIPOS, BICHOS, ITENS, OBRAS, INICIANTE, PARTE, CASAS, LUGARES, tesouros, VAGAS, nivel, hash, ruido, fbm, costa, lavaM, lavaEm, altM, altI, afunda, lugarCaixa, dif, clamp, lerp, sorteio };
});
