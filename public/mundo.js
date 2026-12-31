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
  const MAR = 1550;       // metade do lado do mapa
  const NEBLINA = 1475;   // a partir daqui a jangada atravessa para outro mar

  /* ── formas de ilha ── */
  // T: segundos até a maré cobrir; cx: caixas; ini: bichos; pl: plantas [tipo, quantas, altura, tamanho, raio, espaço, inclinação]
  const PL_CASA = [['palma', 17, [.9, 2.9], [.85, 1.2], .42, 2.4], ['arbusto', 12, [1.4, 4], [.9, 1.25], .6, 1.6], ['rocha', 11, [.5, 5], [.6, 1.15], 1.05, 1.8],
    // no chão, para pegar com a mão. Ficam no fim da lista para não mudar o lugar das outras plantas
    ['graveto', 18, [.9, 6], [.9, 1.2], .3, 1.2, 1.1], ['pedrinha', 15, [.7, 6], [.85, 1.25], .3, 1.2, 1.1]];
  const MOLDES = [1, 23, 37, 52, 68, 81].map((s, i) => ({ id: 'casa' + i, casa: true, r: 44, r0: 36, s, b: 'tropical', pl: PL_CASA })).concat([
    { id: 'mata', n: 'Ilha da Mata', r: 46, s: 2, b: 'mata', per: 'Perigo baixo', T: 270, cx: 5, ini: [C, C, C], loot: { fibra: [2, 3], fruta: [0, 1], metal: [0, 2] }, pl: [['arvore', 46, [1.6, 11], [.9, 1.5], .5, 2.3], ['palma', 12, [.7, 1.9], [.9, 1.25], .42, 2.4], ['arbusto', 18, [1.5, 9], [.9, 1.4], .6, 1.6], ['rocha', 12, [.4, 9], [.7, 1.5], 1.05, 2], ['ferro', 4, [1.5, 11], [.75, 1.05], .85, 2.2], ['cenouraM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['batataM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['bordo', 2, [1.8, 10], [1.05, 1.3], .55, 2.6], ['cobre', 4, [1.5, 11], [.75, 1.05], .85, 2.2]] },
    { id: 'naufragio', n: 'Praia do Naufrágio', r: 46, s: 3, b: 'praia', per: 'Perigo médio', T: 250, cx: 6, ini: [C, C, C, C], loot: { metal: [1, 2], coco: [0, 1], perola: [-1, 1] }, pl: [['palma', 16, [.9, 4], [.85, 1.25], .42, 2.6], ['arbusto', 9, [1.4, 4], [.9, 1.2], .6, 1.8], ['rocha', 12, [.3, 4], [.6, 1.4], 1.05, 2], ['ferro', 5, [.6, 4], [.75, 1.05], .85, 2.2], ['cenouraM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['batataM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['cobre', 3, [.6, 4], [.75, 1.05], .85, 2.2]] },
    { id: 'gelo', n: 'Ilha Gelada', r: 50, s: 4, b: 'gelo', per: 'Perigo médio', T: 240, cx: 6, ini: ['gelado', 'gelado', 'gelado', 'gelado'], loot: { metal: [1, 2], pedra: [1, 2], perola: [0, 1] }, pl: [['pinheiro', 34, [1.5, 11], [.85, 1.4], .5, 2.4], ['cristal', 14, [.8, 14], [.8, 1.7], .7, 2], ['rocha', 10, [.4, 12], [.7, 1.4], 1.05, 2], ['ferro', 6, [1, 13], [.8, 1.1], .85, 2.2], ['ouro', 3, [3, 16], [.75, 1], .8, 2.2, 1], ['bordo', 2, [1.8, 10], [1.05, 1.3], .55, 2.6]] },
    { id: 'vulcao', n: 'Vulcão Negro', r: 58, s: 5, b: 'vulcao', per: 'Perigo alto', T: 230, cx: 7, ini: ['brasa', 'brasa', 'brasa', 'brasa', 'rei'], loot: { metal: [2, 3], perola: [0, 2] }, pl: [['seca', 26, [1.2, 9], [.8, 1.4], .4, 2.2], ['negra', 34, [.4, 13], [.7, 1.7], 1, 2.2, 1.1], ['ferro', 4, [.8, 12], [.85, 1.2], .85, 2.2, 1.1], ['ouro', 5, [1.5, 15], [.8, 1.05], .8, 2.2, 1.1], ['obsidiana', 6, [2, 17], [.85, 1.2], .8, 2.2, 1.1]] },
    /* ilhas de evento (servidor/eventos.js): surgem nos lugares EVENTOS em diante, ficam T segundos e afundam. ev: 1; chefe: onde ele nasce; dec: o enfeite grande, igual ao de outra ilha */
    { id: 'meteoro', n: 'Cratera do Meteoro', r: 42, s: 9, b: 'vulcao', ev: 1, per: 'Evento, perigo alto', T: 600, cx: 4, ini: ['brasa', 'brasa', 'brasa', 'brasa', 'brasa'], loot: { metal: [2, 4], perola: [0, 1], ouro: [1, 2], obsidiana: [0, 1] }, pl: [['negra', 16, [.4, 7], [.8, 1.6], 1, 2.2, 1.1], ['obsidiana', 9, [.9, 8], [.9, 1.3], .8, 2.2, 1.1], ['ouro', 8, [.8, 8], [.85, 1.15], .8, 2.2, 1.1], ['ferro', 8, [.6, 7], [.85, 1.2], .85, 2.2, 1.1]] },
    { id: 'fantasma', n: 'Navio Fantasma', r: 42, s: 13, b: 'praia', ev: 1, dec: 'naufragio', chefe: [-7, -5], per: 'Evento, perigo alto', T: 600, cx: 6, ini: ['almirante', 'fantasma', 'fantasma', 'fantasma', 'fantasma', 'fantasma'], loot: { metal: [2, 3], perola: [0, 2], ouro: [0, 2], pano: [1, 2] }, pl: [['seca', 22, [.8, 4], [.8, 1.4], .4, 2.4], ['rocha', 12, [.3, 4], [.6, 1.4], 1.05, 2], ['ferro', 4, [.6, 4], [.75, 1.05], .85, 2.2]] },
    { id: 'colosso', n: 'Ilha do Colosso', r: 46, s: 21, b: 'praia', ev: 1, chefe: [0, 0], per: 'Evento, perigo muito alto', T: 600, cx: 5, ini: ['colosso', C, C, C], loot: { metal: [2, 4], perola: [1, 2], ouro: [1, 2] }, pl: [['palma', 12, [.7, 2.2], [.9, 1.3], .42, 2.6], ['arbusto', 10, [1, 3], [.9, 1.2], .6, 1.8], ['rocha', 10, [.3, 3], [.7, 1.4], 1.05, 2], ['ouro', 3, [.6, 4], [.75, 1], .8, 2.2, 1], ['cenouraM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['batataM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1]] }]);
  /* ilhas que entram no sorteio (sorteiaIlha), além das quatro de sempre. fo: o formato (talha, em bruta); fam: a ilha de sempre que dá os mesmos recursos; hx: até que altura vão as caixas */
  MOLDES.push(
    { id: 'lua', n: 'Ilha Meia-Lua', r: 52, s: 31, b: 'praia', fo: 'lua', fam: 'naufragio', per: 'Perigo médio', T: 260, cx: 6, ini: [C, C, C, C], loot: { metal: [1, 2], coco: [0, 2], perola: [-1, 1] }, pl: [['palma', 24, [.9, 4], [.85, 1.3], .42, 2.4], ['arbusto', 12, [1.4, 4], [.9, 1.2], .6, 1.8], ['rocha', 12, [.3, 4], [.6, 1.4], 1.05, 2], ['ferro', 5, [.6, 4], [.75, 1.05], .85, 2.2], ['cenouraM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['batataM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['cobre', 3, [.6, 4], [.75, 1.05], .85, 2.2]] },
    { id: 'atol', n: 'Atol das Pérolas', r: 54, s: 43, b: 'praia', fo: 'atol', fam: 'naufragio', per: 'Perigo médio', T: 260, cx: 6, ini: [C, C, C, C], loot: { metal: [0, 2], coco: [1, 2], perola: [0, 2] }, pl: [['palma', 28, [.8, 4], [.85, 1.25], .42, 2.4], ['arbusto', 10, [1.2, 4], [.9, 1.2], .6, 1.8], ['rocha', 10, [.3, 4], [.6, 1.3], 1.05, 2], ['ferro', 5, [.6, 4], [.75, 1.05], .85, 2.2], ['cenouraM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['batataM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['cobre', 3, [.6, 4], [.75, 1.05], .85, 2.2]] },
    { id: 'gemeas', n: 'Ilhas Gêmeas', r: 56, s: 57, b: 'mata', fo: 'gemeas', fam: 'mata', per: 'Perigo baixo', T: 280, cx: 6, ini: [C, C, C, C], loot: { fibra: [2, 3], fruta: [0, 2], metal: [0, 2] }, pl: [['arvore', 44, [1.6, 12], [.9, 1.5], .5, 2.3], ['palma', 14, [.7, 1.9], [.9, 1.25], .42, 2.4], ['arbusto', 18, [1.5, 9], [.9, 1.4], .6, 1.6], ['rocha', 12, [.4, 9], [.7, 1.5], 1.05, 2], ['ferro', 5, [1.5, 11], [.75, 1.05], .85, 2.2], ['bordo', 3, [1.8, 10], [1.05, 1.3], .55, 2.6], ['cenouraM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['batataM', 6, [1, 9], [1.35, 1.7], .3, 1.3, 1], ['cobre', 3, [1.5, 11], [.75, 1.05], .85, 2.2]] },
    { id: 'canion', n: 'Cânion Vermelho', r: 52, s: 71, b: 'praia', fo: 'canion', fam: 'gelo', hx: 13, per: 'Perigo médio', T: 260, cx: 7, ini: [C, C, C, C, C], loot: { metal: [1, 3], pedra: [1, 2], perola: [0, 1] }, pl: [['seca', 20, [1, 13], [.8, 1.4], .4, 2.4], ['rocha', 26, [.4, 13], [.7, 1.7], 1.05, 2, 1], ['ferro', 8, [.8, 13], [.8, 1.15], .85, 2.2, 1], ['ouro', 4, [1.4, 13], [.75, 1.05], .8, 2.2, 1], ['arbusto', 8, [1.2, 13], [.8, 1.1], .6, 1.8]] },
    { id: 'geleira', n: 'Geleira Partida', r: 54, s: 83, b: 'gelo', fo: 'geleira', fam: 'gelo', hx: 9, per: 'Perigo médio', T: 250, cx: 7, ini: ['gelado', 'gelado', 'gelado', 'gelado', 'gelado'], loot: { metal: [1, 2], pedra: [1, 2], perola: [0, 1] }, pl: [['pinheiro', 26, [1.5, 11], [.85, 1.4], .5, 2.4], ['cristal', 20, [.8, 15], [.8, 1.9], .7, 2, 1], ['rocha', 10, [.4, 12], [.7, 1.4], 1.05, 2], ['ferro', 6, [1, 14], [.8, 1.1], .85, 2.2, 1], ['ouro', 4, [2, 16], [.75, 1], .8, 2.2, 1], ['bordo', 2, [1.8, 10], [1.05, 1.3], .55, 2.6]] },
    { id: 'garra', n: 'Garra do Vulcão', r: 60, s: 97, b: 'vulcao', fo: 'garra', fam: 'vulcao', per: 'Perigo alto', T: 240, cx: 7, ini: ['brasa', 'brasa', 'brasa', 'brasa', 'rei'], loot: { metal: [2, 3], perola: [0, 2] }, pl: [['seca', 22, [1.2, 9], [.8, 1.4], .4, 2.2], ['negra', 32, [.4, 13], [.7, 1.7], 1, 2.2, 1.1], ['ferro', 4, [.8, 12], [.85, 1.2], .85, 2.2, 1.1], ['ouro', 5, [1.5, 15], [.8, 1.05], .8, 2.2, 1.1], ['obsidiana', 6, [2, 17], [.85, 1.2], .8, 2.2, 1.1]] });
  /* a ilha com a boca de uma caverna, e as cavernas. A caverna é uma "ilha" à parte, longe de tudo (lugares CAVAS em diante): o chão é o de um túnel, e o teto é só desenho (public/caverna.js).
     cava: 1; boca: onde fica a entrada na ilha de cima. T é igual nas duas: a maré enche a caverna do fundo para a entrada. Regras em servidor/caverna.js */
  const T_CAVA = 1200, NV_CAVA = 13, CAVERNA_L = { metal: [2, 4], ferro: [1, 3], ouro: [0, 2], perola: [-2, 1], obsidiana: [-1, 1] };
  MOLDES.push(
    { id: 'abismo', n: 'Ilha do Abismo', r: 54, s: 113, b: 'praia', fo: 'abismo', fam: 'naufragio', hx: 5, per: 'Perigo muito alto', T: T_CAVA, cx: 5, ini: [C, C, C], loot: { metal: [1, 3], perola: [0, 1] }, boca: [0, -8.2, 0], pl: [['seca', 24, [1, 9], [.8, 1.5], .4, 2.4], ['rocha', 20, [.4, 9], [.7, 1.7], 1.05, 2, 1.2], ['negra', 12, [.6, 10], [.7, 1.5], 1, 2.2, 1.2], ['ferro', 7, [.7, 8], [.8, 1.1], .85, 2.2, 1], ['arbusto', 6, [1.2, 5], [.8, 1.1], .6, 1.8]] },
    ...[['cava1', 'Caverna do Abismo', 6], ['cava2', 'Caverna do Abismo', 14]].map(([id, n, s]) => ({ id, n, r: 70, s, b: 'cava', cava: 1, per: 'Vá em grupo', T: T_CAVA, cx: 0, ini: [], loot: CAVERNA_L, pl: [] })));
  const EVENTO = MOLDES.filter(m => m.ev), famDe = m => m.boca ? 'abismo' : m.fam || m.id;
  const N_CASAS = 6, TESOUROS = [6, 7, 8, 9];
  const FIX = { bau: [4, -2.5], fogueira: [-2.5, 3.5], clareira: [-8.5, -3.5], chuva: [8.5, 3], farol: [-15, 11] };
  // clareira: chão plano e sem árvores, bom para começar a casa
  // o baú fica um pouco ao lado do ponto FIX.bau; a mesa de trabalho é separada dele
  const BAU = [3.3, -2.24, .35], MESA = [7.25, -.87];      // BAU é o lugar de fábrica: o jogador pode levar o baú para outro ponto da ilha dele
  const OBST = { naufragio: [6, 4, .7, [[0, -6, 2.3], [0, -3, 3], [0, 0, 3.1], [0, 3, 2.9], [0, 6, 2.2]]], mata: [2, -4, .3, [[-4, -4, .8], [4, -4, .8], [-4, 4, .8], [4, 4, .8], [0, 0, 1.2]]], gelo: [17, 14, 1.1, [[0, 0, 2.5]]] };

  EVENTO.forEach(m => { if (m.dec) OBST[m.id] = OBST[m.dec]; });

  /* ── números ── */
  // mac: nível do machado que corta (a árvore de bordo pede o de ferro e dá 1 por golpe, 3 ao todo)
  // hp: batidas até cair; volta: segundos até nascer de novo (arbusto 12 min, palmeira 15, árvore e pedra 20)
  const TIPOS = {
    // mudas nascidas sozinhas nas ilhas do tesouro: nem sempre estão lá (povoa, no servidor). mato: dá também a semente
    cenouraM: { hp: 1, item: 'cenoura', volta: 3600, mao: 1, mato: 'cenoura' }, batataM: { hp: 1, item: 'batata', volta: 3600, mao: 1, mato: 'batata' }, palma: { hp: 4, item: 'madeira', volta: 2700 }, arvore: { hp: 4, item: 'madeira', volta: 3600 }, pinheiro: { hp: 4, item: 'madeira', volta: 3600 }, seca: { hp: 3, item: 'madeira', volta: 3600 }, bordo: { hp: 6, item: 'bordo', volta: 10800, mac: 2 }, rocha: { hp: 3, item: 'pedra', volta: 1200 }, negra: { hp: 3, item: 'pedra', volta: 1200 }, cristal: { hp: 3, item: 'pedra', volta: 1200 }, arbusto: { hp: 1, item: 'fibra', volta: 2400 },
    // minérios: só nas ilhas do tesouro. pic: nível da picareta que quebra; rende: a chance de cada golpe soltar um (o último sempre solta)
    cobre: { hp: 4, item: 'cobre', volta: 2400, pic: 1, rende: 1 }, ferro: { hp: 4, item: 'ferro', volta: 2400, pic: 2, rende: 1 }, ouro: { hp: 5, item: 'ouro', volta: 3600, pic: 2, rende: .5 }, obsidiana: { hp: 6, item: 'obsidiana', volta: 3600, pic: 3, rende: .45 }, diamante: { hp: 7, item: 'diamante', volta: 5400, pic: 3, rende: .15 },
    graveto: { hp: 1, item: 'madeira', volta: 600, mao: 1 }, pedrinha: { hp: 1, item: 'pedra', volta: 600, mao: 1 } };      // mao: pega do chão, sem ferramenta, e não atrapalha andar nem construir
  // bicho não arremessa mais nada (pedido do dono, 25/12): quem jogava coisa agora dá um bote curto ou corre para cima. Só o almirante e alguns piratas têm pistola (tiro)
  const BICHOS = { caranguejo: { k: 0, hp: 50, v: 3, d: 10, ag: 10, al: 1.5, r: .7, xp: 4, e: 1, bote: { min: 2.4, max: 5.5, nv: 4 } }, gelado: { k: 1, hp: 75, v: 3.4, d: 14, ag: 13, al: 1.6, r: .75, xp: 7, e: 1.1, bote: { min: 2.4, max: 6 } }, brasa: { k: 2, hp: 105, v: 3.9, d: 18, ag: 16, al: 1.7, r: .8, xp: 10, e: 1.2, bote: { min: 2.4, max: 6.5 } }, rei: { k: 3, hp: 380, v: 3.7, d: 28, ag: 20, al: 2.8, r: 1.4, xp: 40, e: 2.1, nd: .9, salto: { r: 4.8 }, inv: { min: 6, max: 14 } },
    // piratas (servidor/piratas.js): vida e dano de verdade dependem do nível do dono da ilha
    pirata: { k: 4, pir: 1, hp: 90, v: 3.1, d: 9, ag: 9, al: 1.7, r: .45, xp: 18, e: 1 }, capitao: { k: 5, pir: 1, hp: 180, v: 2.9, d: 13, ag: 9, al: 1.9, r: .5, xp: 60, e: 1.12 },
    /* feras (fera): só aparecem para quem já passou do começo, veja feras(). ht: altura; nt: de noite percebe de quantas vezes mais longe; roda: depois de morder, dá a volta antes de morder de novo;
       esc: fica enterrada até alguém chegar perto; ven: segundos de veneno; emp: metros que o golpe empurra; espera: quantas vezes o descanso comum entre dois golpes */
    lobo: { k: 6, av: 1.8, fera: 1, hp: 55, v: 5, d: 10, ag: 13, bote: { min: 3, max: 7.5 }, al: 1.7, r: .6, xp: 7, e: 1.1, ht: 1.2, nt: 1.9, roda: 1, espera: 2.2 }, urso: { k: 7, av: 2.3, fera: 1, hp: 240, v: 4.4, d: 25, ag: 15, inv: { min: 4.5, max: 14 }, al: 2.5, r: 1.1, xp: 32, e: 1.2, ht: 2, emp: 2.2, espera: 1.5 },
    cobra: { k: 8, av: 1.3, fera: 1, hp: 34, v: 3.6, d: 8, ag: 5, bote: { min: 2, max: 4.8 }, al: 1.8, r: .45, xp: 7, e: 1.25, ht: .6, esc: 1, ven: 8, espera: 2.4 },
    // polvo do mar aberto (servidor/feras.js): quatro tentáculos em volta da jangada e a cabeça atrás
    tentaculo: { k: 9, fera: 1, mol: 1, hp: 34, v: 0, d: 13, ag: 0, al: 6, r: .7, xp: 6, e: 1, ht: 3 }, polvo: { k: 10, fera: 1, mol: 1, hp: 110, v: 0, d: 0, ag: 0, al: 0, r: 1.3, xp: 25, e: 1, ht: 1.3 },
    // ilhas de evento. chefe: a vida cresce com quantas pessoas estão na ilha, e o prêmio é de todos que bateram nele; area: o golpe pega todo mundo em volta; chama: chama caranguejos quando perde um terço da vida; gen: corpo de gente
    colosso: { k: 11, chefe: 1, hp: 1800, v: 3.3, d: 31, ag: 26, nd: .9, inv: { min: 7, max: 20 }, al: 4.6, r: 2.5, xp: 120, e: 3.7, ht: 4.2, area: 1, emp: 3, chama: 1, espera: 1.9 }, fantasma: { k: 12, gen: 1, hp: 80, v: 3.3, d: 11, ag: 14, nd: 1, al: 1.9, r: .5, xp: 12, e: 1, ht: 1.85 }, almirante: { k: 13, gen: 1, chefe: 1, hp: 850, v: 3.2, d: 21, ag: 20, nd: 1, tiro: { k: 'bala', min: 6, max: 20, d: .7 }, al: 2.4, r: .7, xp: 80, e: 1.35, ht: 2.5, emp: 1.5 },
    // lobo alfa: um por bando, na Ilha da Mata difícil. Enquanto vive, os lobos apanham menos; quando uiva (uivo: segundos), eles ficam em fúria. Bater nele corta o uivo. Quando cai, o bando foge com medo (servidor/feras.js)
    alfa: { k: 14, av: 2, fera: 1, hp: 210, v: 5.1, d: 17, ag: 16, al: 2, r: .85, xp: 34, e: 1.55, ht: 1.75, nt: 1.6, roda: 1, espera: 1.9, uivo: 1.5, bote: { min: 3, max: 8.5 } },
    /* monstros novos (28/12, pedido do dono): o desenho está em public/monstros.js. mon: 1; longe: de quem prefere brigar de longe, a que distância ele recua; tiro: o que atira, a flecha é mais rápida.
       Fracos: gosma e morcego. De luta: esqueleto e sapo (que também cospe veneno; em 28/12 entrou no lugar da aranha, a pedido do dono). De longe: arqueiro e bruxo. Fortes: golem e o guardião, chefe da caverna */
    gosma: { k: 15, mon: 1, fera: 1, hp: 32, v: 2.6, d: 7, ag: 9, al: 1.4, r: .5, xp: 4, e: 1, ht: .7, nd: .7, bote: { min: 2, max: 4.5 } }, morcego: { k: 16, mon: 1, fera: 1, hp: 24, v: 5.4, d: 6, ag: 14, al: 1.5, r: .45, xp: 5, e: .9, ht: 1.7, nd: 1, voa: 1, roda: 1, espera: 1.6, nt: 1.4 },
    esqueleto: { k: 17, mon: 1, fera: 1, hp: 62, v: 3.5, d: 12, ag: 14, al: 1.8, r: .5, xp: 9, e: 1.05, ht: 1.85 }, arqueiro: { k: 18, mon: 1, fera: 1, hp: 44, v: 3.4, d: 11, ag: 20, al: 1.6, r: .45, xp: 11, e: 1.02, ht: 1.85, longe: 8, tiro: { k: 'flecha', min: 4, max: 20, d: 1, a: .9 } },
    sapo: { k: 19, mon: 1, fera: 1, hp: 72, v: 4.4, d: 12, ag: 14, al: 1.8, r: .65, xp: 13, e: 1.3, ht: .85, nd: 1.1, ven: 5, bote: { min: 3, max: 7 }, tiro: { k: 'veneno', min: 5, max: 13, d: .6, a: 1.2, ven: 5 } }, bruxo: { k: 20, mon: 1, fera: 1, hp: 70, v: 2.9, d: 15, ag: 19, al: 1.7, r: .5, xp: 18, e: 1.08, ht: 1.95, longe: 9, tiro: { k: 'fogo', min: 4, max: 19, d: 1.1, a: 2 } },
    golem: { k: 21, mon: 1, fera: 1, hp: 210, v: 2.5, d: 26, ag: 13, al: 3, r: 1.1, xp: 45, e: 1.35, ht: 2.6, area: 1, emp: 2.4, espera: 1.8, tiro: { k: 'rocha', min: 6, max: 18, d: .85, a: 2.1 } }, guardiao: { k: 22, mon: 1, fera: 1, chefe: 1, hp: 1500, v: 3.4, d: 30, ag: 24, al: 3.6, r: 1.1, xp: 160, e: 2.05, ht: 3.9, area: 1, emp: 2.6, espera: 1.5, ritmo: 1.1, inv: { min: 6, max: 16 }, tiro: { k: 'fogo', min: 5, max: 22, d: .8, a: 2.6 } },
    // águia: vem à ilha de alguém atrás dos filhotes (servidor/aguia.js). ave: voa de verdade, e a altura vem do servidor; ag: pousada, de que distância ela foge
    aguia: { k: 23, mon: 1, ave: 1, fera: 1, hp: 66, v: 8.5, d: 13, ag: 9, al: 1.8, r: .6, xp: 24, e: 1, ht: 1.05 },
    // gaivota ladra (servidor/gaivota.js): o mesmo esqueleto da águia, bem menor
    gaivota: { k: 24, mon: 1, ave: 1, fera: 1, hp: 14, v: 7.2, d: 0, ag: 0, al: 1, r: .45, xp: 5, e: .62, ht: .7 },
    // bichos de companhia ainda soltos (servidor/amigos.js). amg: não luta e não morre, só foge; ag: de que distância; esc: não vira alvo nem aparece no mapa como inimigo
    cachorro: { k: 25, mon: 1, fera: 1, amg: 1, esc: 1, hp: 60, v: 6.0, d: 0, ag: 8, al: 1, r: .4, xp: 0, e: 1, ht: .9 }, gato: { k: 26, mon: 1, fera: 1, amg: 1, esc: 1, hp: 40, v: 6.4, d: 0, ag: 7, al: 1, r: .3, xp: 0, e: 1, ht: .7 },
    lontra: { k: 27, mon: 1, fera: 1, amg: 1, esc: 1, hp: 50, v: 5.4, d: 0, ag: 8, al: 1, r: .4, xp: 0, e: 1, ht: .6 }, javali: { k: 28, mon: 1, fera: 1, amg: 1, esc: 1, hp: 110, v: 6.2, d: 0, ag: 6, al: 1.3, r: .55, xp: 0, e: 1, ht: 1 },
    tigre: { k: 29, mon: 1, fera: 1, amg: 1, esc: 1, hp: 300, v: 6.6, d: 0, ag: 11, al: 1.5, r: .7, xp: 0, e: 1, ht: 1.2 },
    lobom: { k: 30, mon: 1, fera: 1, amg: 1, esc: 1, hp: 160, v: 6.8, d: 0, ag: 11, al: 1.3, r: .5, xp: 0, e: 1, ht: 1.1 }, ursop: { k: 31, mon: 1, fera: 1, amg: 1, esc: 1, hp: 340, v: 6.0, d: 0, ag: 10, al: 1.6, r: .8, xp: 0, e: 1, ht: 1.3 },
    cavalo: { k: 32, mon: 1, fera: 1, amg: 1, esc: 1, hp: 200, v: 8.0, d: 0, ag: 12, al: 1.6, r: .7, xp: 0, e: 1, ht: 1.8 }, burro: { k: 33, mon: 1, fera: 1, amg: 1, esc: 1, hp: 160, v: 6.2, d: 0, ag: 9, al: 1.4, r: .6, xp: 0, e: 1, ht: 1.4 },
    macaco: { k: 34, mon: 1, fera: 1, amg: 1, esc: 1, hp: 50, v: 6.6, d: 0, ag: 9, al: 1, r: .35, xp: 0, e: 1, ht: .75 }, jabuti: { k: 35, mon: 1, fera: 1, amg: 1, esc: 1, hp: 90, v: 1.5, d: 0, ag: 4, al: 1, r: .4, xp: 0, e: 1, ht: .5 } };
  /* cada: segundos entre uma águia e outra (de, até), contados só com alguém da casa na ilha e de dia; filhote: quantas vezes mais rápido eles passam se há filhote sem cobertura segura; ronda: segundos rondando (4 a menos a cada nível de esperteza);
     alto e raio: do voo; chao: segundos pousada; guarda: a que distância do filhote uma pessoa espanta a águia; rasga: quantos rasgos a rede aguenta; max: o nível mais alto de esperteza */
  /* gaivota: cada: segundos entre uma e outra (de, até), contados no barco; na areia passam pela metade; parado: quantas vezes mais rápido para quem está parado há 25 s; corre: velocidade do barco em que ela desiste; leva: quantas comidas; max: ao mesmo tempo no mar */
  /* ── bichos de companhia (dono, 30/12; servidor/amigos.js; o desenho está em public/amigos.js) ──
     come: o que come e quanto enche; isca: o que atrai para a armadilha (a primeira que a pessoa tiver); g: dano do golpe no nível 1 e no 5; casa e com: o que faz deixado em casa e andando com a pessoa, [efeito, no nível 1, no 5].
     avisa: segundos antes dos piratas; pega: de quantos metros busca o que está no chão; guarda: ninguém rouba comida; furtivo: quanto a menos os bichos enxergam quem está agachado; peixe: quantos por hora; trufa: quantas por dia; perola: quantas por hora no mar e na praia; tesouro: quanto a mais de sorte cavando e nas caixas; medo: quanto demora a mais para os piratas virem; derruba: o golpe deixa tonto; n5: o que ganha no nível 5.
     c: a chance de um aparecer em cada ilha do tesouro que surge, só nas que combinam com ele (onde: mata, praia, gelo ou vulcao). Um de cada tipo vale por vez: iguais não somam */
  const PEIXES_ = { sardinha: 25, robalo: 30, baiacu: 20, atum: 60, dourado: 70, peixea: 60 },
    PET = {
      cachorro: { n: 'Cachorro', o: 'o', r: 0, c: .18, onde: ['praia', 'mata'], gosta: 'carne', come: { carne: 35, assada: 50 }, isca: ['carne', 'assada'], g: [8, 25], casa: ['avisa', 60, 180], com: ['pega', 4, 12], n5: 'levanta' },
      gato: { n: 'Gato', o: 'o', r: 0, c: .18, onde: ['mata', 'praia'], gosta: 'peixe', come: PEIXES_, isca: ['sardinha', 'baiacu', 'robalo', 'peixea', 'atum', 'dourado'], g: [8, 25], casa: ['guarda', 1, 1], com: ['furtivo', .2, .6] },
      // barco: só ataca de dentro do barco; beira: vive perto da água; brabo: solto, investe em quem chega perto e tira isto de vida
      lontra: { n: 'Lontra', o: 'a', r: 0, c: .24, onde: ['praia'], beira: 1, barco: 1, gosta: 'peixe', come: PEIXES_, isca: ['sardinha', 'baiacu', 'robalo', 'peixea', 'atum', 'dourado'], g: [8, 25], casa: ['peixe', 2, 6], com: ['perola', .25, 1] },
      javali: { n: 'Javali', o: 'o', r: 1, c: .18, onde: ['mata'], brabo: 16, gosta: 'trufa, raiz e milho', come: { trufa: 60, abobora: 45, mandioca: 35, batata: 30, milho: 25, cenoura: 20, fruta: 12 }, isca: ['batata', 'cenoura', 'mandioca', 'milho', 'abobora', 'trufa'], g: [12, 35], casa: ['trufa', 1, 5], com: ['tesouro', .2, .6] },
      // reforca: só a armadilha reforçada segura, e a caixa vai quebrando (PETS.caixa segundos; cada carne devolve um pouco); jaula: em casa fica preso na jaula de ferro até confiar; onde e df: em que ilhas aparece, e a partir de que dificuldade
      tigre: { n: 'Tigre', o: 'o', r: 4, c: .09, brabo: 27, reforca: 1, jaula: 1, onde: ['mata'], df: 1, refs: 6, ref_t: 180, gosta: 'carne', come: { carne: 30, assada: 40 }, isca: ['carne', 'assada'], g: [30, 80], casa: ['medo', .15, .4], com: ['feroz', 1, 1], n5: 'derruba' },
      // nascem do ovo, na chocadeira, e já confiam na pessoa. voa: o modelo em monstros.js; ovo: o item; T: segundos com a chocadeira acesa
      aguia: { n: 'Águia', o: 'a', r: 4, voa: 23, e: .9, ovo: 'ovoaguia', T: 7200, gosta: 'carne e peixe', come: { carne: 30, assada: 45, sardinha: 20, robalo: 25, atum: 50 }, g: [30, 80], casa: ['espanta', 1, 1], com: ['alto', 16, 28] },
      gaivota: { n: 'Gaivota', o: 'a', r: 4, voa: 24, e: .62, ovo: 'ovogaivota', T: 1800, gosta: 'peixe', come: PEIXES_, g: [30, 80], casa: ['tempo', 60, 300], com: ['saque', 5, 20] },
      dourada: { n: 'Águia dourada', o: 'a', r: 4, voa: 23, e: 1, ovo: 'ovodourado', T: 21600, gosta: 'carne e peixe', come: { carne: 30, assada: 45, sardinha: 20, robalo: 25, atum: 50 }, g: [30, 80], casa: ['espanta', 1, 1], com: ['tesouro', .4, 1.2] },
      // de ninho e de evento (servidor/aves.js; o desenho, em public/aves.js). marca: segundos que o ladrão aparece no mapa; alarme: a quantos metros avisa quem chega; descarrega: a quantos metros do píer tira a carga do barco; pescap: segundos entre um peixe e outro; noite: o nível do farol que ela vale de noite; visao: até quantos metros o mapinha mostra monstros; lenha: quanto a menos o fogo gasta; salva: quantos equipamentos não caem na morte
      papagaio: { n: 'Papagaio', o: 'o', r: 4, voa: 40, e: .60, ovo: 'ovopapagaio', T: 3600, gosta: 'fruta e milho', come: { fruta: 15, coco: 20, milho: 30, melancia: 40 }, g: [30, 80], casa: ['marca', 600, 1800], com: ['alarme', 20, 60] },
      pelicano: { n: 'Pelicano', o: 'o', r: 4, voa: 41, e: .85, ovo: 'ovopelicano', T: 5400, gosta: 'peixe', come: PEIXES_, g: [30, 80], casa: ['descarrega', 30, 120], com: ['pescap', 300, 150] },
      coruja: { n: 'Coruja', o: 'a', r: 4, voa: 42, e: .72, ovo: 'ovocoruja', T: 5400, gosta: 'carne', come: { carne: 30, assada: 45 }, g: [30, 80], casa: ['noite', 2, 5], com: ['visao', 50, 90] },
      fenix: { n: 'Fênix', o: 'a', r: 4, voa: 43, e: .95, ovo: 'ovofenix', T: 28800, gosta: 'carne assada e enxofre', come: { assada: 40, enxofre: 25 }, g: [30, 80], casa: ['lenha', .25, .75], com: ['salva', 1, 2] },
      // lobo e urso (31/12): como o tigre, só na armadilha reforçada e na jaula. curral: ninguém rouba os animais; dano: quanto a mais a pessoa tira de bichos e piratas; protege: quanto a menos os piratas levam do baú; aguenta: que parte de cada golpe o urso recebe no lugar da pessoa
      lobom: { n: 'Lobo', o: 'o', r: 3, c: .11, brabo: 22, reforca: 1, jaula: 1, onde: ['mata', 'gelo'], df: 1, refs: 5, ref_t: 150, gosta: 'carne', come: { carne: 30, assada: 40 }, isca: ['carne', 'assada'], g: [20, 55], casa: ['curral', 1, 1], com: ['dano', .1, .3], n5: 'assusta' },
      ursop: { n: 'Urso', o: 'o', r: 3, c: .14, brabo: 30, reforca: 1, jaula: 1, onde: ['gelo'], df: 1, refs: 5, ref_t: 180, gosta: 'peixe e carne', come: { carne: 25, assada: 35, sardinha: 25, robalo: 30, baiacu: 20, atum: 60, dourado: 70, peixea: 60 }, isca: ['sardinha', 'robalo', 'atum', 'carne', 'peixea', 'dourado', 'assada', 'baiacu'], g: [20, 55], casa: ['protege', .2, .7], com: ['aguenta', .2, .5], n5: 'derruba' },
      // cavalo e burro (31/12): grandes, só na armadilha reforçada, mas mansos: não vão para a jaula e, se a caixa quebra, só fogem. colheita: quanto a mais rende a horta; corre: quanto a mais a pessoa anda em terra; forja: quanto mais rápido as oficinas trabalham com alguém da casa jogando; carga: quanto a mais cabe na mochila
      cavalo: { n: 'Cavalo', o: 'o', r: 2, c: .09, reforca: 1, onde: ['mata'], refs: 4, ref_t: 90, gosta: 'cenoura e milho', come: { cenoura: 30, milho: 35, abobora: 45, melancia: 40, fibra: 6 }, isca: ['cenoura', 'milho', 'abobora', 'melancia'], g: [15, 45], casa: ['colheita', .1, .3], com: ['corre', .3, .7], n5: 'derruba' },
      burro: { n: 'Burro', o: 'o', r: 1, c: .11, reforca: 1, onde: ['mata', 'praia'], refs: 4, ref_t: 60, gosta: 'cenoura e milho', come: { cenoura: 30, milho: 35, abobora: 45, melancia: 40, fibra: 6 }, isca: ['cenoura', 'milho', 'abobora', 'melancia'], g: [12, 35], casa: ['forja', .1, .35], com: ['carga', .2, .6], n5: 'derruba' },
      // fruta: quantas por hora ele junta; colhe: quanto a mais rende o que a pessoa colhe e junta; horta: quanto mais rápido as plantas crescem com alguém da casa jogando; casco: quanto a menos cada golpe tira
      macaco: { n: 'Macaco', o: 'o', r: 1, c: .15, onde: ['mata', 'praia'], gosta: 'fruta e coco', come: { fruta: 15, coco: 25, melancia: 40 }, isca: ['fruta', 'coco', 'melancia'], g: [12, 35], casa: ['fruta', 2, 6], com: ['colhe', .15, .5] },
      jabuti: { n: 'Jabuti', o: 'o', r: 0, c: .15, onde: ['praia', 'mata'], gosta: 'fruta e cenoura', come: { fruta: 15, cenoura: 25, melancia: 40, abobora: 40 }, isca: ['fruta', 'cenoura', 'melancia', 'abobora'], g: [8, 25], casa: ['horta', .1, .35], com: ['casco', .05, .2] }
    },
    PET_N5 = { levanta: 'Agora ele levanta você quando cair.', derruba: 'Agora o golpe dele derruba.', assusta: 'Agora a mordida dele assusta os bichos.' },
    PET_RAR = ['comum', 'incomum', 'raro', 'épico', 'lendário'],
    OVOS = Object.fromEntries(Object.keys(PET).filter(k => PET[k].ovo).map(k => [PET[k].ovo, k])), CHOCA = { chance: .01, dourado: .1, lenha: 180, max: 20, vez: 5 }, NINHO = { chance: 1 / 300, fenix: .01 },      // OVOS: item → quem nasce. CHOCA: a chance de cair um ovo de quem voa, e de o da águia ser dourado; segundos de cada tronco, quantos cabem e quantos vão por vez
    PETK = Object.keys(PET), PET_XP = [0, 200, 700, 1800, 4000], PET_NV = xp => { let n = 1; while (n < 5 && xp >= PET_XP[n]) n++; return n; },
    // o bônus sorteado quando ele passa a confiar. p: chance em 100
    PET_B = { forte: { p: 30, n: 'Forte', d: 'o golpe dele tira 20% a mais' }, veloz: { p: 30, n: 'Veloz', d: 'ataca 20% mais rápido' }, economico: { p: 20, n: 'Econômico', d: 'come metade' }, carregador: { p: 10, n: 'Carregador', d: 'com você, a mochila fica 25% maior' }, vigia: { p: 5, n: 'Vigia', d: 'avisa dos piratas; o aviso do cachorro dobra' }, curandeiro: { p: 3, n: 'Curandeiro', d: 'com você, cura um pouco de vida sem parar' }, alfa: { p: 1.5, n: 'Alfa', d: 'o golpe dele tira 50% a mais' }, mestre: { p: .5, n: 'Mestre', d: 'tudo o que ele faz vale 25% a mais' } },
    PET_COR = [['', 90], ['cinza', 6], ['preto', 3.5], ['dourado', .5]],      // a cor é só visual; a 4 é a outra pelagem comum
    sorteiaPeso = (l, r) => { let s = 0; for (const e of l) s += e[1]; let v = r * s; for (const e of l) if ((v -= e[1]) < 0) return e[0]; return l[0][0]; },
    PET_JUNTA = { peixe: 15, trufa: 5, fruta: 20 }, PETS = { cabe: 12, refs: 3, ref_t: 60, vida: 60, vidaN: 20, cura: 10, cura_t: 3600, arms: 3, dist: 34, caixa: 300, acalma: 45, acalma_t: 12, jaula: 1500, forca: 300 },      // cabe: quantos em casa; refs: refeições até confiar, com ref_t segundos entre elas; vida: no nível 1 e mais por nível; cura: quantos peixes e cocos para tratar quem desmaiou, e em quantos segundos ele levanta; arms: armadilhas armadas ao mesmo tempo; dist: de que distância o bicho sente a isca; caixa: segundos que a caixa reforçada aguenta; acalma: quantos segundos uma carne devolve, e de quanto em quanto tempo; jaula: em quantos segundos a fome vai de 100 a 0 na jaula; forca: segundos forçando a jaula até escapar
    petV = (p, q) => { const f = PET[p.k][q], n = PET_NV(p.xp || 0); return (f[1] + (f[2] - f[1]) * (n - 1) / 4) * (p.b === 'mestre' ? q === 'com' && f[0] === 'furtivo' ? 1.2 : 1.25 : 1); }, petG = p => { const g = PET[p.k].g; return Math.round((g[0] + (g[1] - g[0]) * (PET_NV(p.xp || 0) - 1) / 4) * (p.b === 'forte' ? 1.2 : p.b === 'alfa' ? 1.5 : p.b === 'mestre' ? 1.25 : 1)); }, petVida = p => PETS.vida + PETS.vidaN * PET_NV(p.xp || 0);
  // águia gigante de montar: só para a conta com c.mont (servidor/pedidos.js). e: tamanho; v: metros por segundo; sobe: para cima e para baixo; max: a altura mais alta; no alto da pessoa: alt
  const VOO = { e: 3.7, v: 18, sobe: 8, max: 60, alt: 3.4 };
  const GAIVOTA = { cada: [420, 840], parado: 3, corre: 5, leva: 3, max: 6 };
  const AGUIA = { cada: [1500, 2400], filhote: 3, ronda: 42, alto: 14, raio: 11, chao: [35, 70], guarda: 3.4, rasga: 3, max: 6 };
  /* que monstros novos aparecem em cada família de ilha, pela dificuldade (n: o nível da ilha): fácil, média, difícil e muito difícil */
  const MISTURA = { mata: [['gosma', 'gosma'], ['gosma', 'gosma', 'morcego', 'sapo'], ['morcego', 'morcego', 'sapo', 'sapo', 'bruxo'], ['morcego', 'sapo', 'sapo', 'bruxo', 'bruxo', 'golem']], naufragio: [['gosma'], ['esqueleto', 'arqueiro', 'gosma'], ['esqueleto', 'esqueleto', 'arqueiro', 'arqueiro'], ['esqueleto', 'esqueleto', 'arqueiro', 'arqueiro', 'bruxo', 'golem']], gelo: [['morcego', 'morcego'], ['morcego', 'esqueleto', 'arqueiro'], ['esqueleto', 'arqueiro', 'arqueiro', 'golem'], ['esqueleto', 'esqueleto', 'arqueiro', 'arqueiro', 'bruxo', 'golem']], vulcao: [['morcego'], ['morcego', 'morcego', 'esqueleto'], ['esqueleto', 'arqueiro', 'bruxo', 'golem'], ['esqueleto', 'arqueiro', 'bruxo', 'bruxo', 'golem', 'golem']] },
    mistura = (m, n) => (MISTURA[m.fam || m.id] || [])[n < 3 ? 0 : n < 7 ? 1 : n < 12 ? 2 : 3] || [];
  const AVISO = 1.6;      // segundos que um bicho encara e rosna antes de avançar, quando não tem av próprio
  // quantas feras há em cada ilha, pelo nível de quem está nela
  const FERA_DE = { mata: 'lobo', naufragio: 'cobra', gelo: 'urso', gemeas: 'lobo', lua: 'cobra', atol: 'cobra', canion: 'cobra', geleira: 'urso' }, FERA_C = { gemeas: 'mata', lua: 'naufragio', atol: 'naufragio', canion: 'naufragio', geleira: 'gelo' }, feras = (id, n) => (id = FERA_C[id] || id, !FERA_DE[id]) ? 0 : n < 3 ? (id === 'mata' ? 2 : 0) : id === 'mata' ? n < 5 ? 2 : n < 8 ? 3 : n < 12 ? 4 : 5 : id === 'naufragio' ? Math.min(6, 3 + Math.floor((n - 3) / 3)) : n < 4 ? 0 : n < 15 ? 1 : 2,
    SOLTA = { rei: { perola: 1, metal: 3 }, brasa: { fruta: 1, metal: 1 }, lobo: { carne: 2, couro: 1 }, alfa: { carne: 5, couro: 4 }, urso: { carne: 5, couro: 4 }, cobra: { carne: 1, couro: 1 }, tentaculo: { carne: 1 }, aguia: { pena: 3, carne: 1 }, gaivota: { carne: 1 }, colosso: { perola: 2, ouro: 5, obsidiana: 2, metal: 6 }, almirante: { ouro: 4, perola: 2, metal: 6, pano: 4 }, fantasma: { metal: 1, pano: 1 }, gosma: { fibra: 1 }, morcego: { couro: 1 }, esqueleto: { metal: 1 }, arqueiro: { metal: 1, fibra: 1 }, sapo: { couro: 1, carne: 1 }, bruxo: { perola: 1, enxofre: 1 }, golem: { pedra: 4, ferro: 2, ouro: 1 }, guardiao: { ouro: 6, perola: 3, aco: 4, barrao: 3, obsidiana: 3 } },
    DIA = 3600, CLARO = .75, diaEm = s => { const k = s / DIA % 1; return k < CLARO ? k / CLARO * .67 : .67 + (k - CLARO) / (1 - CLARO) * .33; }, noite = ms => ms / 1e3 / DIA % 1 >= CLARO;      // DIA: segundos de um dia inteiro do jogo (45 minutos claros e 15 de noite: CLARO é a parte clara). diaEm: a hora do jogo, de 0 a 1 (a noite começa em .67)
  /* dificuldade das ilhas do tesouro. n: o nível da ilha (nvIlha), que cresce com quem chega (servidor/desafio.js). teto: até quanto o dano pode multiplicar. Até o nível 2 é o mais simples; daí em diante os bichos têm mais vida e dano, andam mais rápido,
     percebem de mais longe, atacam mais depressa (ritmo) e recuam menos com o golpe (firme). extras: quantos aparecem a mais; fartura: quanto a ilha difícil vale a mais para os itens raros; farturaC: quanto as caixas dela rendem a mais */
  const forca = (tipo, n, teto = 2) => { const f = BICHOS[tipo], k = max(0, Math.min(30, n || 1) - 2); return !k || f.pir ? f : { ...f, hp: Math.round(f.hp * (1 + .24 * k)), d: Math.round(f.d * Math.min(teto, 1 + .075 * k)), v: f.v * Math.min(f.fera ? 1.3 : 1.35, 1 + .03 * k), ag: f.ag * Math.min(1.3, 1 + .03 * k), xp: Math.round(f.xp * (1 + .12 * k)), ritmo: Math.min(1.5, 1 + .04 * k), firme: Math.min(.7, .12 * k) }; },
    extras = n => max(0, Math.min(3, Math.floor((n - 1) / 3.5))), /* o que um bicho solta ao cair (31/12, pedido do dono): couro, metade das vezes; pérola quase nunca; o resto, na maioria. Chefe continua dando tudo */
    soltaDe = (tipo, r = Math.random) => { const g = SOLTA[tipo] || { fruta: 1 }, o = {}; for (const k in g) if (r() < (k === 'couro' ? .5 : k === 'perola' ? tipo === 'rei' ? .5 : .08 : .65)) o[k] = g[k]; return o; }, semCouro = (g, r = Math.random) => { const o = { ...g }; if (o.couro && r() >= .5) delete o.couro; return o; }, fartura = n => Math.min(3.6, 1 + .12 * max(0, n - 2)), farturaC = n => Math.min(1.6, 1 + .03 * max(0, n - 2));
  // eventos (ms): o primeiro depois que o mar abre, o intervalo entre um e outro [de, até] e o aviso antes. EVENTO=segundos, no servidor, é para testar
  const EV_T = typeof process !== 'undefined' && +process.env.EVENTO * 1e3 || 0, EV_1 = EV_T || 6 * 60e3, EV_ENTRE = EV_T ? [EV_T, EV_T] : [18 * 60e3, 28 * 60e3], EV_AVISO = EV_T ? 14e3 : 60e3;
  const VENENO = 1.25, LENTO = .62;      // veneno: vida por segundo; LENTO: a velocidade do golpe do tentáculo
  /* móveis que cabem na mochila (28/12): cada um é um item 'm_' + a chave dele em COISAS. Criar faz o item; Colocar (ou Construir, Móveis) põe na ilha e gasta o item, ou o material se não houver nenhum; remover devolve o item.
     O móvel que perde o piso ou a parede cai no chão como item */
  const MOVI = ['bau2', 'cama', 'mesa2', 'forja2', 'carp2', 'pedr2', 'fogueira2', 'bigorna', 'lampiao', 'tocha', 'lampPar', 'poste', 'moradores', 'tanque', 'canhaod'];
  const ITENS = ['madeira', 'fibra', 'pedra', 'coco', 'fruta', 'metal', 'perola', 'tabua', 'pano', 'carne', 'assada', 'couro', 'ferro', 'ouro', 'obsidiana', 'milho', 'mandioca', 'melancia', 'abobora', 'sardinha', 'robalo', 'baiacu', 'atum', 'dourado', 'peixea', 'cenoura', 'batata', 'barra', 'barrao', 'aco', 'bordo', 'tbordo', 'bloco', 'enxofre', 'polvora', 'bala', 'la', 'prego', 'corda', 'ovo', 'leite', 'trufa', 'queijo', 'ovof', 'omelete', 'sopa', 'jantar', 'torta', 'bolo', 'armadilha', 'armadilhar', 'jaula', 'chocadeira', 'ovogaivota', 'ovoaguia', 'ovodourado', 'ovopapagaio', 'ovopelicano', 'ovocoruja', 'ovofenix',
    'pena',      // pena de águia (30/12): com uma na mochila, cada feixe de flechas rende o dobro
    'cobre', 'diamante', 'barcobre', 'brilhante',      // cobre, diamante bruto, barra de cobre e diamante lapidado (dono, 30/12)
    // itens raros (RAROS): ficam na mochila e no baú como os outros. O nome é 'r_' + a chave deles
    'r_coracao', 'r_bussola', 'r_olho', 'r_presa', 'r_garra', 'r_veneno', 'r_negra', 'r_po', 'r_meteoro', 'r_lagrima', 'r_amuleto', 'r_presaal', 'r_carapaca', 'r_coracaof', 'r_nucleo', 'r_osso', ...MOVI.map(k => 'm_' + k)];
  // mao: dá para fazer em qualquer lugar da própria ilha, sem a bancada
  const OBRAS = {
    machado: { n: 'Machado', d: 'Corta palmeiras: muito mais troncos, fibra e coco.', c: { madeira: 3, pedra: 2 }, p: 0, mao: 1 },
    picareta: { n: 'Picareta', d: 'Quebra as pedras grandes.', c: { madeira: 3, pedra: 3 }, p: 0, mao: 1 },
    mesa: { n: 'Bancada', d: 'Perto de qualquer bancada, sua ou dos outros, dá para fazer o resto.', c: { madeira: 8, pedra: 4 }, p: 0, m: 16, mao: 1 },
    cantil: { n: 'Cantil', d: 'Encha no coletor de chuva da sua ilha e beba até 3 vezes. Pode ter mais de um: cada um guarda 3 goles.', c: { coco: 1, fibra: 3 }, p: 0 },
    vela: { n: 'Vela', d: 'Nível 2. A jangada cresce, fica bem mais rápida e pode levar animais.', c: { tabua: 8, pano: 8 }, p: 12 },
    fogueira: { n: 'Fogueira', d: 'Assa a carne e recupera a vida de quem fica por perto. A chuva apaga o fogo a céu aberto; com telhado em cima, não apaga. Vai na terra ou em piso de pedra, nunca em cima de madeira.', c: { madeira: 5, pedra: 4 }, p: 5, m: 1 },
    mochila: { n: 'Mochila grande', d: 'Mochila de 30 quadrados em vez de 20.', c: { fibra: 10, metal: 4 }, p: 10, mao: 1 },
    lanca: { n: 'Lança de metal', d: 'Quase o dobro do dano e mais alcance.', c: { madeira: 4, metal: 8 }, p: 20 },
    arco: { n: 'Arco', d: 'Toque rápido: atira sozinho no alvo, mas pode errar. Segure para mirar: o dano é bem maior. Vem com 8 flechas.', c: { madeira: 8, corda: 1, fibra: 4, metal: 2 }, p: 15 },
    // armas especiais (esp): só com o Mestre Bigorna, no Navio Mercante. O preço em moedas, o item raro e o poder estão em ESPEC
    espfogo: { n: 'Espada de Fogo', d: 'O bicho continua queimando por 3 segundos depois do golpe.', c: { obsidiana: 10, barra: 6, enxofre: 8 }, p: 50, esp: 1 },
    martelof: { n: 'Martelo de Fogo', d: 'Lento e pesado. O golpe pega todos os bichos em volta.', c: { obsidiana: 12, aco: 6, enxofre: 6 }, p: 60, esp: 1 },
    sabre: { n: 'Sabre do Almirante', d: 'Rápido. Um golpe em cada cinco bate muito mais forte.', c: { aco: 8, barrao: 4 }, p: 55, esp: 1 },
    arpao: { n: 'Arpão das Profundezas', d: 'Alcança mais longe e bate mais forte em bicho do mar.', c: { aco: 6, tbordo: 6, perola: 4 }, p: 55, esp: 1 },
    adaga: { n: 'Adaga de Gelo', d: 'A mais rápida de todas. Deixa o bicho lento.', c: { aco: 5, couro: 8 }, p: 45, esp: 1 },
    machadog: { n: 'Machado do Trovão', d: 'Pesado. O raio pula para outro bicho por perto.', c: { aco: 10, tbordo: 4 }, p: 55, esp: 1 },
    lancav: { n: 'Lança Envenenada', d: 'O veneno continua machucando por 5 segundos.', c: { aco: 5, tbordo: 4 }, p: 45, esp: 1 },
    lamina: { n: 'Lâmina Negra', d: 'A mais forte do jogo. Cada golpe devolve um pouco da sua vida.', c: { obsidiana: 20, aco: 10, barrao: 6 }, p: 80, esp: 1 },
    /* épicos (r 3) e lendários (r 4), do dono (30/12): feitos na forja, com o que cai dos chefes. O tempo está em FORNO */
    tridente: { n: 'Tridente das Marés', d: 'Épico. Cada golpe acerta até três bichos na sua frente.', c: { r_carapaca: 2, barra: 15 }, p: 60, esp: 1, fo: 1 },
    escudor: { n: 'Escudo Real', d: 'Épico. Segura bem mais que o escudo comum: 20% menos dano.', c: { r_carapaca: 3, barrao: 10 }, p: 50, fo: 1 },
    botasal: { n: 'Botas do Alfa', d: 'Épico. Corre 10% mais. Protege como o couro de corsário.', c: { r_presaal: 2, couro: 10 }, p: 40, fo: 1 },
    arcoal: { n: 'Arco da Alcateia', d: 'Épico. A flecha automática vai a 42 metros, e bate 15% mais forte.', c: { r_presaal: 1, tbordo: 5, corda: 2 }, p: 50, fo: 1 },
    laminaf: { n: 'Lâmina Fantasma', d: 'Lendária. De noite bate 35% mais forte.', c: { r_coracaof: 1, brilhante: 3 }, p: 90, esp: 1, fo: 1 },
    picaretag: { n: 'Picareta do Guardião', d: 'Lendária. Quebra qualquer minério, e um em cada quatro vem em dobro.', c: { r_nucleo: 1, brilhante: 4 }, p: 80, fo: 1 },
    enxada: { n: 'Enxada', d: 'Ara a terra da sua ilha para plantar. Cada pedaço de terra arada recebe uma semente.', c: { madeira: 4, pedra: 3 }, p: 3, mao: 1 },
    pa: { n: 'Pá', d: 'Cava até 2 vezes em cada lugar. Sai pedra e, com sorte, minério, pérola ou um baú enterrado. No lugar cavado dá para plantar mudas de árvore.', c: { madeira: 4, pedra: 4 }, p: 3, mao: 1 },
    vara: { n: 'Vara de pescar', d: 'Pesque na praia, no cais ou na jangada. Os maiores peixes estão no mar fundo.', c: { madeira: 4, corda: 1 }, p: 6 },
    colete: { n: 'Colete de couro', d: 'É a peça que mais protege. As cinco de couro dão 10% de defesa e fazem correr mais.', c: { couro: 6, corda: 1 }, p: 10 },
    capacete: { n: 'Capacete de couro', d: 'Protege a cabeça: cada golpe tira um pouco menos.', c: { couro: 4, fibra: 6 }, p: 6 },
    calca: { n: 'Calça de couro', d: 'Protege as pernas: cada golpe tira um pouco menos.', c: { couro: 5, corda: 1 }, p: 6 },
    luvas: { n: 'Luvas de couro', d: 'Ferramentas e armas gastam menos. Também protege um pouco.', c: { couro: 2, fibra: 4 }, p: 4 },
    botas: { n: 'Botas de couro', d: 'A fome cai mais devagar. Também protege um pouco.', c: { couro: 3, corda: 1 }, p: 4 },
    chuva: { n: 'Coletor de chuva', d: 'Água à vontade na sua ilha. É o único lugar que enche o cantil.', c: { madeira: 6, fibra: 4, metal: 2 }, p: 8, m: 4 },
    cais2: { n: 'Cais reforçado', d: 'Nível 2. Com lanternas e portal. Chame daqui a jangada ou o navio, de onde ele estiver.', c: { madeira: 30, pedra: 20, corda: 2 }, p: 6, m: 512 },
    cercado: { n: 'Cercado', d: 'Nível 1. Os animais ficam presos nele e a ilha passa a ter lugar para 12. Dois do mesmo tipo dão filhote.', c: { madeira: 30, fibra: 12 }, p: 8, m: 4096, fora: 1 },
    casco: { n: 'Casco reforçado', d: 'Nível 3. Mais veloz, aguenta mais batidas e vem com um baú de 20 quadrados para o saque.', c: { tabua: 20, metal: 12, barra: 4 }, p: 15 },
    leme: { n: 'Leme e proa', d: 'Nível 4. Vira mais depressa, anda ainda mais, é a mais resistente, leva 5 animais e o baú passa a ter 30 quadrados.', c: { tabua: 25, pano: 14, barra: 8, aco: 4, perola: 3 }, p: 22 },
    cais3: { n: 'Porto', d: 'Nível 3. Plataforma larga na ponta, com cobertura e guindaste. Chame o seu barco de qualquer praia da sua ilha.', c: { tabua: 40, pedra: 60, pano: 8, barra: 8 }, p: 12, m: 1024 },
    cercado2: { n: 'Curral', d: 'Nível 2. Bem maior, com abrigo e cocho de pedra. Lugar para 16 animais.', c: { tabua: 25, pedra: 20, fibra: 15, metal: 6 }, p: 12, m: 8192, fora: 1 },
    cocho: { n: 'Cocho', d: 'Comida de um lado, água do outro: 200 de cada, e a chuva enche a água. Os animais da mesma cerca comem e bebem dele. Com os dois, os soltos entram sozinhos pela porteira e dão filhotes.', c: { tabua: 8, prego: 4 }, p: 6, m: 33554432 },
    farol: { n: 'Farol', d: 'Nível 1. O mapa mostra quem pisa na sua ilha, mesmo com você longe. Você escolhe o lugar.', c: { pedra: 30, metal: 14, perola: 8 }, p: 40, m: 8 },
    farol2: { n: 'Farol alto', d: 'Nível 2. Avisa quando um inimigo chega perto da sua ilha. Dá para entrar e subir até a sacada.', c: { pedra: 40, tabua: 25, barra: 8 }, p: 20, m: 32 },
    farol3: { n: 'Grande farol', d: 'Nível 3. O mapa mostra os inimigos até as ilhas vizinhas, os tubarões e os caranguejos. A escada vai até o topo.', c: { pedra: 60, tabua: 40, barra: 12, aco: 4, perola: 6 }, p: 25, m: 64 },
    farol4: { n: 'Farol mestre', d: 'Nível 4. Vigia quase o mar todo e mostra o nome, o nível e quem está carregando saque.', c: { pedra: 80, tabua: 50, barra: 16, aco: 10, perola: 12 }, p: 30, m: 128 },
    farol5: { n: 'Farol dos mares', d: 'Nível 5. Vigia o mar inteiro, avisa quem chega pela neblina e conta quem está nos outros mares.', c: { pedra: 110, tabua: 70, pano: 25, barrao: 6, aco: 22, perola: 24 }, p: 40, m: 256 },
    cais4: { n: 'Grande porto', d: 'Nível 4. De pedra e ferro. A até 200 m dele o seu barco anda 25% mais rápido, e a jangada, 10%.', c: { tabua: 60, pedra: 100, barra: 12, aco: 10, perola: 6 }, p: 20, m: 2048 },
    cais5: { n: 'Estaleiro', d: 'Nível 5. Libera o 2º barco: você pode ter dois e escolher qual usar.', c: { tabua: 80, bloco: 30, barra: 20, aco: 12, perola: 8 }, p: 22, m: 131072 },
    cais6: { n: 'Doca seca', d: 'Nível 6. Consertar o barco aqui rende o dobro, e o barco afundado volta por metade do material.', c: { tabua: 100, bloco: 45, tbordo: 10, barra: 25, aco: 16 }, p: 24, m: 262144 },
    cais7: { n: 'Porto de carga', d: 'Nível 7. Guardar tudo leva junto o baú do barco que está parado aqui.', c: { tabua: 120, bloco: 60, tbordo: 18, barra: 30, aco: 20 }, p: 26, m: 524288 },
    cais8: { n: 'Porto veloz', d: 'Nível 8. A até 300 m dele o seu barco anda 40% mais rápido.', c: { tabua: 140, bloco: 80, tbordo: 26, barra: 36, aco: 26, perola: 14 }, p: 28, m: 1048576 },
    cais9: { n: 'Porto dos mestres', d: 'Nível 9. O barco parado aqui se conserta sozinho, aos poucos.', c: { tabua: 160, bloco: 100, tbordo: 36, barra: 42, aco: 32 }, p: 30, m: 2097152 },
    cais10: { n: 'Porto forte', d: 'Nível 10. Com canhões na ponta. Os piratas demoram bem mais para voltar.', c: { tabua: 185, bloco: 125, tbordo: 48, barra: 50, barrao: 8, aco: 40 }, p: 33, m: 4194304 },
    cais11: { n: 'Porto dos mares', d: 'Nível 11. Cada nível do barco pede 10% menos material.', c: { tabua: 210, bloco: 150, tbordo: 62, barra: 58, barrao: 12, aco: 50 }, p: 36, m: 8388608 },
    cais12: { n: 'Porto real', d: 'Nível 12. O maior de todos. A até 400 m dele o seu barco anda 50% mais rápido.', c: { tabua: 240, bloco: 180, tbordo: 80, barra: 68, barrao: 18, aco: 62, perola: 30 }, p: 40, m: 16777216 },
    picareta2: { n: 'Picareta de ferro', d: 'Quebra minério de ferro e de ouro, e pedra na metade das batidas.', c: { madeira: 6, metal: 12 }, p: 15 },
    forja: { n: 'Forja', d: 'Você escolhe onde ela fica na sua ilha. Transforma minério em barra e barra em placa de aço. É também a sua bigorna: conserta e melhora equipamento.', c: { pedra: 60, metal: 12, madeira: 15 }, p: 20, m: 16384 },
    carp: { n: 'Bancada de carpinteiro', d: 'Serra os troncos: 1 tronco vira 1 tábua. Tronco de bordo vira tábua de bordo, bem mais devagar.', c: { madeira: 20, fibra: 6 }, p: 5, m: 32768, mao: 1 },
    pedr: { n: 'Bancada de pedra', d: 'Corta pedra e faz bloco, para a casa de pedra.', c: { madeira: 20, pedra: 30 }, p: 8, m: 65536 },
    machado2: { n: 'Machado de ferro', d: 'Derruba árvore na metade das batidas, bate mais forte e é o único que corta árvore de bordo.', c: { madeira: 6, barra: 5 }, p: 12, fo: 1 },
    espada: { n: 'Espada', d: 'Uma vez e meia o dano da lança.', c: { barra: 8, couro: 3 }, p: 25, fo: 1 },
    escudo: { n: 'Escudo', d: 'Cada golpe que você leva tira 13% a menos. Some com a armadura.', c: { tabua: 8, barra: 4 }, p: 15, fo: 1 },
    armadura: { n: 'Peitoral de ferro', d: 'É a peça que mais protege. As cinco de ferro dão 30% de defesa e +20 de vida.', c: { barra: 10, couro: 5 }, p: 20, fo: 1 },
    capacetef: { n: 'Capacete de ferro', d: 'Protege a cabeça mais que o de couro.', c: { barra: 5, couro: 2 }, p: 10, fo: 1 },
    luvasf: { n: 'Luvas de ferro', d: 'Ferramentas e armas gastam bem menos. Protege mais que as de couro.', c: { barra: 3, couro: 2 }, p: 7, fo: 1 },
    calcaf: { n: 'Calça de ferro', d: 'Placas na coxa, no joelho e na canela. Protege mais que a de couro.', c: { barra: 7, couro: 3 }, p: 12, fo: 1 },
    botasf: { n: 'Botas de ferro', d: 'A fome cai bem mais devagar. Protege mais que as de couro.', c: { barra: 4, couro: 2 }, p: 7, fo: 1 },
    tranca: { n: 'Tranca do baú', d: 'Quem tenta arrombar o seu baú demora o dobro do tempo.', c: { barra: 6, barrao: 2 }, p: 15, fo: 1 },
    picareta3: { n: 'Picareta de ouro', d: 'A única que quebra obsidiana e diamante.', c: { barra: 6, barrao: 5 }, p: 25, fo: 1 },
    espada2: { n: 'Espada de obsidiana', d: 'Mais que o dobro do dano da lança.', c: { obsidiana: 12, barrao: 4, aco: 4 }, p: 45, fo: 1 },
    armadura2: { n: 'Peitoral de obsidiana', d: 'É a peça que mais protege. As cinco de obsidiana dão 45% de defesa e aguentam a lava por 5 segundos.', c: { obsidiana: 10, barrao: 4, aco: 4 }, p: 40, fo: 1 },
    capaceteo: { n: 'Capacete de obsidiana', d: 'Protege a cabeça mais que o de ouro.', c: { obsidiana: 6, barrao: 2, aco: 2 }, p: 20, fo: 1 },
    luvaso: { n: 'Luvas de obsidiana', d: 'Uma em cada quatro vezes, a ferramenta ou a arma não gasta nada.', c: { obsidiana: 4, barrao: 1, aco: 1 }, p: 14, fo: 1 },
    calcao: { n: 'Calça de obsidiana', d: 'Protege as pernas mais que a de ouro.', c: { obsidiana: 8, barrao: 2, aco: 3 }, p: 24, fo: 1 },
    botaso: { n: 'Botas de obsidiana', d: 'A fome cai quase um quarto mais devagar.', c: { obsidiana: 5, barrao: 1, aco: 2 }, p: 14, fo: 1 } };
  /* armaduras de cobre, ouro, diamante e do Colosso (dono, 30/12): as mesmas cinco peças das de ferro, na ordem de ROUPA. s: a letra no fim do nome; mt: o metal (3 + mt é o número em feitos.rp); fo: de qual modelo é o corpo dela (1 ferro, 2 obsidiana; as cores são trocadas em jogo.js);
     c: o material de cada peça; u: quanto dura; bn: o que o conjunto inteiro faz (conjunto) */
  // DEF_R: a defesa, em %, das cinco peças juntas em cada nível de feitos.rp (dono, 30/12: couro 10, cobre 20, ferro 30, ouro 40, diamante 50, Colosso 60; obsidiana 45, e o couro reforçado e o de corsário, 14 e 18). PARTE_D: quanto disso é de cada peça, na ordem de ROUPA
  const DEF_R = [0, 10, 14, 18, 30, 45, 20, 40, 50, 60], PARTE_D = [.19, .08, .46, .19, .08];
  const METAIS = {
    cobre: { s: 'c', n: 'de cobre', mt: 3, fo: 1, nv: 1.5, u: [160, 160, 150, 160, 160], p: [8, 6, 16, 10, 6], c: { barcobre: [5, 3, 10, 7, 4], couro: [2, 2, 4, 3, 2] }, bn: 'coleta 10% mais rápido', ch: .10 },
    ouro: { s: 'u', n: 'de ouro', mt: 4, fo: 1, nv: 2.5, u: [290, 290, 270, 290, 290], p: [15, 10, 30, 18, 10], c: { barrao: [5, 3, 10, 7, 4], aco: [1, 1, 2, 2, 1], couro: [2, 2, 5, 3, 2] }, bn: 'ganha 10% mais experiência', ch: .02 },
    diamante: { s: 'd', n: 'de diamante', mt: 5, fo: 2, nv: 4, u: [420, 420, 400, 420, 420], p: [28, 20, 55, 34, 20], c: { brilhante: [4, 3, 8, 5, 3], aco: [4, 2, 8, 5, 3], barrao: [1, 1, 2, 1, 1] }, bn: '+30 de vida e 10% mais dano', ch: .005 },
    colosso: { s: 'k', n: 'do Colosso', mt: 6, fo: 2, nv: 5, u: [520, 520, 500, 520, 520], p: [40, 30, 80, 50, 30], c: { aco: [6, 4, 12, 8, 5], brilhante: [2, 1, 4, 3, 1], r_coracao: [1, 1, 2, 1, 1] }, bn: 'nenhum golpe empurra você', ch: .005 } };
  const PECA_M = ['capacete', 'luvas', 'peito', 'calca', 'botas'], pecasM = q => PECA_M.map(k => k + METAIS[q].s);
  for (const q in METAIS) { const m = METAIS[q]; [['Capacete', 'Protege a cabeça.'], ['Luvas', 'Ferramentas e armas gastam menos.'], ['Peitoral', 'É a peça que mais protege.'], ['Calça', 'Protege as pernas.'], ['Botas', 'A fome cai mais devagar.']].forEach(([n, d], i) => { const c = {}; for (const k in m.c) c[k] = m.c[k][i]; OBRAS[PECA_M[i] + m.s] = { n: n + ' ' + m.n, d: `${d} Com as cinco peças: ${DEF_R[3 + m.mt]}% de defesa, ${m.bn}.`, c, p: m.p[i], fo: 1 }; }); }
  // o que cada um usa. fo: só perto de uma forja
  /* bônus sorteado no equipamento: no máximo um por item, criado ou achado. No item, bn = [tipo, nível]: 1 Boa, 2 Ótima, 3 Perfeita (BONUS_CH: a chance de nenhum e de cada nível). v: quanto vale em %; u: quanto dura a mais.
     Os das peças em uso vão para feitos.bn, por família (sinc, em servidor/eqbase.js). Tipos: d dano · a golpes mais rápidos · c vida ao acertar · p proteção · h vida máxima · r corrida · g coleta mais rápida · m um a mais na coleta · u dura mais */
  const BONUS = [null, { n: 'Boa', v: 3, u: 10, cor: '#7fe07a' }, { n: 'Ótima', v: 6, u: 25, cor: '#c98bff' }, { n: 'Perfeita', v: 10, u: 50, cor: '#ffc94d' }], BONUS_CH = [.70, .23, .06, .01], TETO_P = .3, TETO_R = 25,
    BONUS_FAM = { espada: 'dacu', lanca: 'dacu', arco: 'dacu', especial: 'dacu', corpo: 'phru', cabeca: 'phru', maos: 'phru', pernas: 'phru', pes: 'phru', escudo: 'phru', machado: 'gmu', picareta: 'gmu', pa: 'mu', enxada: 'u', vara: 'u' };
  function sorteiaBonus(k, min, sorte = Math.random) { const E = EQUIP[k], t = E && E.u && BONUS_FAM[E.f]; if (!t) return; let x = sorte(), q = 0; while (q < 3 && x >= BONUS_CH[q]) x -= BONUS_CH[q++]; q = Math.max(q, min || 0); return q ? [t[Math.floor(sorte() * t.length)], q] : undefined; }
  const bonusV = (f, fam, t) => { const b = f.bn && f.bn[fam]; return b && b[0] === t ? BONUS[b[1]][t === 'u' ? 'u' : 'v'] : 0; }, bonusSoma = (f, t) => { let s = 0; for (const fam in f.bn) s += bonusV(f, fam, t); return s; };
  // conjunto completo: as cinco peças do mesmo material (roupa, mais abaixo). O de couro vale com o reforçado e o de corsário, que são o couro melhorado
  const CONJUNTOS = { couro: 'Conjunto de couro: corre 5% mais', ferro: 'Conjunto de ferro: +20 de vida', obsidiana: 'Conjunto de obsidiana: aguenta a lava por 5 segundos', ...Object.fromEntries(Object.entries(METAIS).map(([k, m]) => [k, `Conjunto ${m.n}: ${m.bn}`])) }, LAVA_AG = 5000, CONJ_R = ['', 'couro', 'couro', 'couro', 'ferro', 'obsidiana', 'cobre', 'ouro', 'diamante', 'colosso'],
    conjunto = f => { const c = CONJ_R[roupa(f, 0)]; return c && ROUPA.every((_, i) => CONJ_R[roupa(f, i)] === c) ? c : ''; };
  const vidaMax = f => Math.round((f.lar ? 140 : 100) * (1 + bonusSoma(f, 'h') / 100)) + ({ ferro: 20, diamante: 30 }[conjunto(f)] || 0), corrida = f => 1 + Math.min(TETO_R, bonusSoma(f, 'r') + (conjunto(f) === 'couro' ? 5 : 0) + (f.botasal ? 10 : 0)) / 100 + (f.cav || 0), lida = (f, fam) => LIDA / (1 + (bonusV(f, fam, 'g') + (conjunto(f) === 'cobre' ? 10 : 0)) / 100);
  const textoBonus = b => { if (!b || !BONUS[b[1]]) return ''; const Q = BONUS[b[1]], v = Q.v; return Q.n + ': ' + ({ d: `+${v}% de dano`, a: `golpes ${v}% mais rápidos`, c: `${v}% do dano volta como vida`, p: `${v}% menos dano recebido`, h: `+${v}% de vida`, r: `corre ${v}% mais`, g: `coleta ${v}% mais rápido`, m: `${v}% de chance de tirar um a mais`, u: `dura ${Q.u}% mais` })[b[0]]; };
  const nvPic = f => f.picareta3 || f.picaretag ? 3 : f.picareta2 ? 2 : f.picareta ? 1 : 0, 
    // roupa vestida: f.rp tem um número por peça, na ordem de ROUPA (0 nada, 1 couro, 2 reforçado, 3 corsário, 4 ferro, 5 obsidiana, 6 cobre, 7 ouro, 8 diamante, 9 Colosso). FORMA_R: o modelo do peito (1 ferro, 2 obsidiana). ROUPAF: a família de cada lugar. PROT: quanto do dano ainda passa. LUVA: chance de a ferramenta não gastar. BOTA: quanto da fome ainda cai
    ROUPA = ['capacete', 'luvas', 'colete', 'calca', 'botas'], ROUPAF = ['cabeca', 'maos', 'corpo', 'pernas', 'pes'], roupa = (f, i) => f.rp ? +f.rp[i] || 0 : i !== 2 ? 0 : f.armadura2 ? 5 : f.armadura ? 4 : f.colete ? 1 : 0, FORMA_R = [0, 0, 0, 0, 1, 2, 1, 1, 2, 2],
    PROT = PARTE_D.map(p => DEF_R.map(v => Math.pow(1 - v / 100, p))), LUVA = [0, .1, .15, .2, .2, .25, .15, .2, .28, .3], BOTA = [1, .93, .88, .82, .82, .77, .88, .8, .75, .73],
    protege = f => Math.max(TETO_P, PROT.reduce((s, p, i) => s * p[roupa(f, i)], f.escudor ? .8 : f.escudo ? .87 : 1) * (1 - bonusSoma(f, 'p') / 100));
  /* forja: o que ela faz, de quê e em quantos segundos cada uma. da: o que sai, quando não é o próprio nome. Trabalha uma de cada vez (servidor/forno.js) */
  // tempos do dono (30/12): cobre 1 min, ferro 5, ouro 15, diamante 35. Na fila esperam até FILA_F; prontas, até PRONTO_F
  const FORNO = { barcobre: { c: { cobre: 2, madeira: 2 }, T: 20 }, barra: { c: { ferro: 2, madeira: 2 }, T: 60 }, sucata: { da: 'barra', c: { metal: 3, madeira: 2 }, T: 60 }, barrao: { c: { ouro: 2, madeira: 3 }, T: 180 }, brilhante: { c: { diamante: 1, madeira: 5 }, T: 480 }, aco: { c: { barra: 2, madeira: 5 }, T: 40 }, bala: { c: { barra: 1, madeira: 1 }, T: 30, q: 2 }, polvora: { c: { enxofre: 2, madeira: 1 }, T: 30, q: 2 }, prego: { c: { barra: 1 }, T: 20, q: 6 },
    // eq: sai um equipamento desta raridade (3 épico, 20 minutos; 4 lendário, 2 horas), sempre com bônus
    ...Object.fromEntries([['botasal', 3], ['arcoal', 3], ['tridente', 3], ['escudor', 3], ['picaretag', 4], ['laminaf', 4]].map(([k, eq]) => [k, { c: OBRAS[k].c, T: eq > 3 ? 7200 : 1200, eq }])) }, FILA_F = 10, PRONTO_F = 60;
  const NOME_F = { barcobre: ['barra de cobre', 'barras de cobre'], brilhante: ['diamante lapidado', 'diamantes lapidados'], barra: ['barra de ferro', 'barras de ferro'], barrao: ['barra de ouro', 'barras de ouro'], aco: ['placa de aço', 'placas de aço'], tabua: ['tábua', 'tábuas'], tbordo: ['tábua de bordo', 'tábuas de bordo'], bloco: ['bloco de pedra', 'blocos de pedra'], bala: ['bala de canhão', 'balas de canhão'], polvora: ['pólvora', 'pólvoras'], prego: ['prego', 'pregos'], corda: ['corda', 'cordas'], la: ['lã', 'lãs'], queijo: ['queijo', 'queijos'], ovof: ['ovo frito', 'ovos fritos'], omelete: ['omelete', 'omeletes'], sopa: ['sopa', 'sopas'], jantar: ['prato com trufas', 'pratos com trufas'], torta: ['torta de abóbora', 'tortas de abóbora'], bolo: ['bolo', 'bolos'],
    botasal: ['Botas do Alfa', 'Botas do Alfa'], arcoal: ['Arco da Alcateia', 'Arcos da Alcateia'], tridente: ['Tridente das Marés', 'Tridentes das Marés'], escudor: ['Escudo Real', 'Escudos Reais'], picaretag: ['Picareta do Guardião', 'Picaretas do Guardião'], laminaf: ['Lâmina Fantasma', 'Lâminas Fantasma'] };
  /* oficinas: o que trabalha sozinho na ilha, com fila e tempo (servidor/forno.js). ob: qual construção é; R: receitas; fila: quantas cabem entre as que esperam e as prontas. Na conta do dono: c[k] */
  const OFICINA = { fn: { ob: 'forja', n: 'Forja', R: FORNO, fila: FILA_F, pronto: PRONTO_F }, cp: { ob: 'carp', n: 'Bancada de carpinteiro', fila: 120, R: { tabua: { c: { madeira: 1 }, T: 10 }, tbordo: { c: { bordo: 1 }, T: 180 } } }, pd: { ob: 'pedr', n: 'Bancada de pedra', fila: 120, R: { bloco: { c: { pedra: 3 }, T: 20 } } },
    // cozinha: na fogueira. As comidas estão em COME
    cz: { ob: 'fogueira', n: 'Cozinha', fila: 30, R: { ovof: { c: { ovo: 1, madeira: 1 }, T: 15 }, queijo: { c: { leite: 3 }, T: 60 }, omelete: { c: { ovo: 2, leite: 1, madeira: 1 }, T: 40 }, sopa: { c: { cenoura: 1, batata: 1, mandioca: 1, madeira: 1 }, T: 60 }, jantar: { c: { trufa: 2, assada: 1, batata: 1, madeira: 1 }, T: 60 }, torta: { c: { abobora: 1, ovo: 2, leite: 1, madeira: 2 }, T: 90 }, bolo: { c: { ovo: 3, leite: 2, milho: 2, fruta: 2, madeira: 2 }, T: 120 } } } };
  const FLECHA = { c: { madeira: 2, pedra: 1, fibra: 1 }, n: 5, max: 40 }, ARCO = { alcance: 30, livre: 60, g: 12, vel: 34, auto: [22, 13], mira: [48, 28], espera: 850 };      // auto e mira: dano em bicho e em gente. O toque rápido (auto) mira sozinho, fere menos e pode errar; quem segura e mira fere mais e nunca erra por sorte      // cada feixe faz 5 flechas; elas não ocupam a mochila
  // jangada: meia largura, meio comprimento e altura do convés; com a vela ela cresce por inteiro
  const JAN = { l: 2.05, c: 2.45, a: .2, vela: 1.22 };
  // vida da jangada por nível; BATE_V: a partir de que velocidade a batida gasta; CONSERTAJ: o que cada conserto custa e devolve (servidor/jangada.js)
  /* navio (24/12): separado da jangada, do nível 5 ao 20. A pessoa escolhe no píer qual dos dois usa. Na conta: c.nau = { n nível, e o que já foi entregue para o próximo, p peças feitas, uso 1 se é ele que está na água, q 1 se afundou, jv vida }.
     Com ele em uso, sincN (servidor/nau.js) copia para c.feitos: nau (nível), nc (quantos canhões), nl lanternas, na proa de ferro, nh chapas. Cada nível pede mais que o anterior. v: vida; r: itens raros (chefe: um dos três de chefão) */
  const NAUS = {
    1: { n: 'Jangada', d: 'Vinte troncos amarrados', v: 100, c: { madeira: 20, fibra: 8 } }, 2: { n: 'Jangada com vela', d: 'Bem mais rápida, e leva animais', v: 150, c: OBRAS.vela.c }, 3: { n: 'Casco reforçado', d: 'Mais veloz e com baú', v: 240, c: OBRAS.casco.c }, 4: { n: 'Leme e proa', d: 'A mais rápida de todas', v: 340, c: OBRAS.leme.c },
    5: { n: 'Balsa', d: 'Começa a virar navio: mais forte, mais lenta, e libera o 1º canhão', v: 380, c: { madeira: 80, tabua: 35, barra: 10, aco: 5 } }, 6: { n: 'Balsa com toldo', d: 'Abrigo contra a chuva', v: 420, c: { madeira: 100, tabua: 45, barra: 12, aco: 6, pano: 18 } }, 7: { n: 'Balsa dupla', d: 'Aguenta mais batidas', v: 480, c: { madeira: 130, tabua: 55, barra: 14, aco: 8, perola: 4 } }, 8: { n: 'Barco aberto', d: 'Primeiro casco de bordo', v: 560, c: { tabua: 65, tbordo: 10, barra: 16, aco: 10 } },
    9: { n: 'Barco de convés', d: 'Libera o 2º canhão', v: 640, c: { tabua: 75, tbordo: 16, barra: 18, aco: 12, perola: 6 } }, 10: { n: 'Barco reforçado', d: 'Convés mais largo', v: 720, c: { tabua: 90, tbordo: 24, barra: 22, aco: 14 }, r: { po: 5 } }, 11: { n: 'Barco com cabine', d: 'Cabine e baú maior', v: 800, c: { tabua: 100, tbordo: 30, barra: 24, aco: 16, pano: 24 } }, 12: { n: 'Barco com timão', d: 'Libera as lanternas', v: 880, c: { tabua: 110, tbordo: 36, barra: 27, aco: 18, perola: 10 } },
    13: { n: 'Barco com porão', d: 'Muito mais carga e o 3º canhão', v: 970, c: { tabua: 125, tbordo: 42, barra: 30, aco: 21, couro: 12 } }, 14: { n: 'Barco de batida', d: 'Libera a proa de ferro', v: 1080, c: { tabua: 140, tbordo: 48, barra: 34, aco: 25 }, r: { presa: 1 } }, 15: { n: 'Barco de guerra', d: 'O canhão carrega mais rápido', v: 1180, c: { tabua: 155, tbordo: 55, barra: 38, aco: 30 }, r: { meteoro: 2 } }, 16: { n: 'Dois mastros', d: 'Mais veloz', v: 1280, c: { tabua: 170, tbordo: 62, barra: 42, aco: 35, pano: 60 }, r: { lagrima: 1 } },
    17: { n: 'Casco pesado', d: '4º canhão e chapas de aço', v: 1500, c: { tabua: 185, tbordo: 70, barra: 46, aco: 42 }, r: { garra: 1 } }, 18: { n: 'Cabine do capitão', d: 'Dirige do alto, vendo longe', v: 1600, c: { tabua: 200, tbordo: 78, barra: 50, aco: 50, barrao: 12, perola: 20 } }, 19: { n: 'Navio de batalha', d: 'Bala mais forte', v: 1750, c: { tabua: 220, tbordo: 88, barra: 55, aco: 60 }, r: { meteoro: 4 } }, 20: { n: 'Navio pequeno', d: 'Cesto no mastro e tudo no máximo', v: 2000, c: { tabua: 250, tbordo: 100, barra: 60, aco: 75, barrao: 20 }, r: { negra: 1, chefe: 1 } } }, NAU_MAX = 20, CHEFE = ['coracao', 'bussola', 'olho'];
  // o que o nível libera e a pessoa constrói à parte. nv: a partir de que nível; de: a peça que vem antes
  const PECAS_N = { can1: { n: '1º canhão', d: 'Fica na proa', nv: 5, c: { tabua: 20, barra: 14, aco: 8 } }, can2: { n: '2º canhão', d: 'Fica de um lado', nv: 9, de: 'can1', c: { tbordo: 12, barra: 22, aco: 16 }, r: { meteoro: 1 } }, can3: { n: '3º canhão', d: 'Fica do outro lado', nv: 13, de: 'can2', c: { tbordo: 20, barra: 32, aco: 26 }, r: { meteoro: 2 } }, can4: { n: '4º canhão', d: 'Fica mais atrás', nv: 17, de: 'can3', c: { tbordo: 30, barra: 45, aco: 40 }, r: { meteoro: 3 } },
    luz: { n: 'Lanternas', d: 'Clareiam o mar de noite', nv: 12, c: { barra: 10, barrao: 3, pano: 6 } }, ari: { n: 'Proa de ferro', d: 'A batida machuca o outro barco, e o seu perde menos', nv: 14, c: { barra: 20, aco: 24 } }, cha: { n: 'Chapas de aço', d: 'Bala de canhão tira um terço a menos', nv: 17, c: { barra: 30, aco: 45 } },
    esp: { n: 'Vela Espectral', d: 'Lendária. O barco anda 15% mais rápido', nv: 5, c: { pano: 10 }, r: { coracaof: 2 } } }, ESPV = 1.15;
  // canhão: de que distância até que distância atira, segundos para carregar, dano em gente e bicho, dano em barco, raio, e o que gasta por tiro
  const CANHAO = { min: 5, max: 110, giro: 1.13, v: 30, raio: 2.6, d: 34, jan: 46, gasta: { bala: 1, polvora: 1 }, carga: n => n >= 15 ? 4.5 : 6.5, forca: n => n >= 19 ? 1.35 : 1 };
  /* canhão de defesa da ilha: cabe balas; leva: quantas saem do baú de uma vez; de min até ve metros atira em estranho, e até max em quem atacou e nos piratas; giro: quanto vira para cada lado (65 graus); carga: segundos entre dois tiros; d: dano em gente; jan: em barco;
     aviso: segundos do aviso até o primeiro tiro; marca: por quantos segundos quem atacou fica marcado; vida: pontos até quebrar; peso: quanto conta nos 20% da ilha */
  const DEFESA = { cabe: 60, leva: 20, min: 5, ve: 55, max: 110, giro: 1.13, v: 30, raio: 2.6, d: 34, jan: 40, carga: 6.5, aviso: 5, marca: 60, vida: 1200, peso: 3, conserta: { barra: 4, bloco: 4 } };
  const VELN = n => n >= 16 ? 9 : [12, 11.5, 11, 10.4, 9.8, 9.2, 8.7, 8.3, 8, 8, 8][n - 5],      // m/s com o vento de lado. Vai caindo do nível 5 ao 13
    VELJ = (f, v = 0) => (f.vela ? 9 + 1.8 * v : 6.5) + (f.casco ? 1.5 : 0) + (f.leme ? 1.5 : 0);      // a jangada, do nível 1 ao 4: 6,5, 9, 10,5 e 12 m/s. v: o vento, de -1 (contra) a 1 (a favor). A página e o servidor usam as duas contas
  /* medidas de cada barco, em metros, vistas de dentro (u para o lado, w para a frente). l meia largura, c meio comprimento, a altura do convés, meia(w) meia largura em cada ponto; ass onde fica quem dirige [u, w, quanto acima do convés]; bau; mastros [u, w, raio]; can lugares dos canhões; cab a cabine {l, w0, w1, h}.
     n: 0 jangada sem vela, 1 com vela, 5 a 20 navio.
     cab: { l, w0, w1, h, ud meio da porta, dh meia largura da porta }. can: [u, w, altura do berço]; sem altura, o canhão fica no convés; com ela, fica no porão e só atira para o lado dele */
  const CASCOS = [], casco = n => {
    n = n >= 5 ? Math.min(NAU_MAX, n) : n ? 1 : 0; if (CASCOS[n]) return CASCOS[n]; if (n < 5) { const e = n ? 1.22 : 1, l = 2.05 * e; return CASCOS[n] = { n, nau: 0, e, l, c: 2.45 * e, a: .2 * e, raio: 3.4 * e, rb: 2.35 * e, px: 2.7 * e, lado: 1.9 * e, ass: [0, -1.38 * e, 0], bau: [1.42 * e, -1.5 * e], mastros: n ? [[0, .5 * e, .13 * e]] : [], can: [], cab: null, meia: () => l, vaga: [0, -3.7, Math.PI] }; }
    const c = (7.3 + (n - 5) * .513) / 2, l = 2.2 + (n - 5) * .055, tipo = n < 7 ? 0 : n < 8 ? 1 : n < 9 ? 2 : 3, a = n >= 13 ? 1.5 + (n - 13) * .01 : [.42, .7, .45, .85][tipo] + (tipo > 2 ? (n - 9) * .018 : 0), cab = n >= 11 ? { l: l * .72, w0: -c + .45, w1: -c + (n >= 18 ? 3.6 : 3), h: 2.05, ud: n >= 18 ? -.3 : 0, dh: .55 } : null, s = l - .95;
    const meia = tipo < 2 ? () => l : w => { const t = w / c; return l * (t < -.5 ? 1 - .24 * Math.pow(Math.min(1, (-.5 - t) / .5), 1.6) : t < .28 ? 1 : Math.sqrt(Math.max(.012, 1 - Math.pow(Math.min(1, (t - .28) / .72), 2)))); };
    // 13 em diante: porão. u e l: meio e meia largura do buraco, que fica à direita; desce de w = a (no convés, do lado da cabine) até b (no fundo); f: altura do piso; r e v: até onde ele vai, atrás e na frente
    const pa = n >= 18 ? cab.w1 + 3.8 : n >= 16 ? -.12 * c + .95 : n >= 13 ? cab.w1 + 1.35 : 0, por = n >= 13 ? { u: l * .42, l: .65, a: pa, b: pa + 2.4, f: -.5, r: -.78 * c, v: .70 * c } : null, cp = n >= 13 && [meia(pa - 1.35) * .97 - .55, pa - 1.35, .02];
    return CASCOS[n] = { n, nau: n, e: 1, tipo, l, c, a, raio: c + .9, rb: c * .62, px: c * .97, lado: l + .25, cab, meia, ass: cab ? n >= 18 ? [0, cab.w1 - 1.1, cab.h + .1] : [0, cab.w1 + .75, 0] : [0, -c + 1.25, 0], bau: n >= 18 ? [-(cab.l - .45), cab.w1 + .5] : cab ? [-(l - .72), cab.w1 + .55] : [l - .72, -c + 1.9], mastros: n < 16 ? [[0, .10 * c, .15]] : [[0, .36 * c, .15], [0, -.12 * c, .17]],
      can: [[0, tipo < 2 ? c - 1.3 : c * .60], cp || [s, .06 * c], cp ? [-cp[0], cp[1], cp[2]] : [-s, .06 * c], [-s, -.25 * c]], por, vaga: [.24 * c, -(l + .55), Math.PI / 2],
      // 18 em diante: escada na frente da cabine, à direita da porta, de w = a (embaixo) até b (no alto). u0 e u1: de que lado a que lado
      esc: n >= 18 ? { u0: cab.l - 1.4, u1: cab.l, a: cab.w1 + 2.7, b: cab.w1 + .15 } : null };
  },
  /* escada do casco, fixa dos dois lados do navio, do 8 em diante: o meio dela, em w. Fica entre as cordas do mastro, longe dos canhões e das portinholas. Do 5 ao 7 o convés é baixo e não precisa */
  ESCADA = K => K.n < 8 ? null : K.n < 16 ? .30 * K.c : K.n === 18 ? -.14 : -.05 * K.c,
  MEIAP = (K, w) => K.meia(w) * .56,      // meia largura do piso do porão
  /* onde se pisa num barco, no ponto (u, w) de dentro dele, para quem está com os pés na altura y (contada da base dele): convés, escada e alto da cabine, buraco e fundo do porão. Sem y, o convés. Nulo fora do barco */
  pisoB = (K, u, w, y) => {
    if (!noCasco(K, u, w)) return null; if (!K.nau || y === undefined) return K.a; const P = K.por, E = K.esc;
    if (P) { const t = (w - P.a) / (P.b - P.a), r = K.a + (P.f - K.a) * t; if (abs(u - P.u) < P.l && t > 0 && t < 1 && r <= y + .8) return r; if (y < K.a - .7) return P.f; }      // a grade em volta do buraco é quem não deixa cair de lado (noNavioP, em jogo.js)
    if (E) { const top = K.a + K.cab.h + .08; if (y > top - .85 && abs(u) < K.cab.l + .16 && w > K.cab.w0 - .16 && w < K.cab.w1 + .16) return top; if (u > E.u0 - .05 && u < E.u1 + .05 && w < E.a && w > E.b - .1) { const r = K.a + (top - K.a) * Math.min(1, (E.a - w) / (E.a - E.b)); if (r <= y + .8) return r; } }
    return K.a;
  }, POLVO = { pega: .06, bate: .02 }, polvoT = K => K.nau ? Math.round(Math.min(2.1, 1 + K.a * .5 + (K.c - 3.6) * .085) * 100) / 100 : 1, cascoDe = f => casco(f.nau || (f.vela ? 1 : 0)), noCasco = (k, u, w, q = 0) => abs(w) < k.c + q && abs(u) < k.meia(w) + q,
    // montado: tem barco inteiro. temBarco: e ele está na água (a jangada desconectada do píer, ds, não está: servidor/pier.js)
    montado = c => !!c.feitos.nau || c.troncos >= 20 && !!c.amarrada, temBarco = c => montado(c) && !(c.barcos && !c.emp && (c.barcos[c.bu | 0] || {}).ds);
  const VIDAJ = f => f.nau ? NAUS[f.nau].v : f.leme ? 340 : f.casco ? 240 : f.vela ? 150 : 100, BATE_V = 3.2, CONSERTAJ = f => { const v = f.nau ? max(120, NAUS[f.nau].v * .1) : f.leme ? 80 : f.casco ? 60 : 35; return { c: { madeira: Math.round(v / 9), fibra: Math.round(v / 25) }, v }; };      // conserto só com madeira e fibra, que se acham em qualquer ilha (28/12, pedido do dono)
  // animais mansos: velocidade, corrida, altura do pescoço (onde vai a corda), o que dão em casa e onde aparecem
  // res: o que cada animal dá, um a cada LEITE segundos. bota: aparece no chão, perto dele (servidor/gado.js, bota); os outros a pessoa pega no próprio animal
  const GADO = [{ n: 'galinha', o: 'a', v: 1, c: 4.4, h: .5, da: 'ovos', res: 'ovo', bota: 1, hp: 40, ab: { carne: 1 }, fi: 'pintinho' }, { n: 'porco', o: 'o', v: .8, c: 4, h: .55, da: 'trufas', res: 'trufa', x: .5, bota: 1, hp: 100, ab: { carne: 3, couro: 1 }, fi: 'leitãozinho' }, { n: 'cabra', o: 'a', v: 1.1, c: 5.2, h: .85, da: 'leite', res: 'leite', hp: 80, ab: { carne: 2, couro: 2 }, fi: 'cabritinho' },
    // x: rende x vezes mais; min: só dá para pegar quando juntou isso (a lã precisa crescer); cria: quanto do tempo comum leva para ter filhote. Sem res, o animal não dá nada vivo
    { n: 'ovelha', o: 'a', v: .9, c: 4.6, h: .8, da: 'lã', res: 'la', min: 2, hp: 80, ab: { carne: 2, couro: 1, la: 2 }, fi: 'cordeiro' }, { n: 'vaca', o: 'a', v: .8, c: 4.2, h: 1.3, da: 'leite', res: 'leite', x: 2, hp: 160, ab: { carne: 5, couro: 3 }, fi: 'bezerro' },
    { n: 'pato', o: 'o', v: .8, c: 4, h: .45, da: 'ovos', res: 'ovo', bota: 1, hp: 40, ab: { carne: 1 }, fi: 'patinho' }, { n: 'coelho', o: 'o', v: 1.2, c: 6, h: .35, da: 'carinho', hp: 30, ab: { carne: 1, couro: 1 }, fi: 'coelhinho', cria: .5 }];
  const MANSOS = { tropical: [0, 1, 5], praia: [0, 5, 6], mata: [1, 2, 3, 4, 6], gelo: [2, 3] }, LEITE = 7200, JUNTA_G = 2, CASTRO = (gt, cbt) => limDe(30, gt) + (cbt && cbt.some(e => (e.nv || e[2]) > 4) ? CUR.lugar : 0), CRIA = 1200, CRESCE = 600, CONVES = f => f.nau || f.leme ? 5 : 3, BAUJ = f => f.nau ? f.nau >= 13 ? 60 : f.nau >= 11 ? 40 : 30 : f.leme ? 30 : 20;      // LEITE: segundos por ovo, leite ou lã (31/12, pedido do dono: era 6 minutos, agora é raro, 2 horas); JUNTA_G: quantos cada animal junta; CASTRO: quantos cabem numa ilha com gt moradores (cbt: os currais por nível, porque o domo dá mais lugar); CRIA: segundos para dois do mesmo tipo darem filhote no cercado; CRESCE: segundos até o filhote virar adulto; CONVES: quantos numa jangada
  // mochila em quadrados: cada um leva até PILHA do mesmo item. Ferramenta não empilha: ocupa um quadrado inteiro
  // jangada: quantos troncos e fibras para ficar pronta, e a ordem das melhorias (cada uma pede a anterior)
  const TRONCOS = 20, AMARRA = 8, NIVEIS = ['vela', 'casco', 'leme'], ANTES = { farol2: 'farol', farol3: 'farol2', farol4: 'farol3', farol5: 'farol4', cais3: 'cais2', cais4: 'cais3', cais5: 'cais4', cais6: 'cais5', cais7: 'cais6', cais8: 'cais7', cais9: 'cais8', cais10: 'cais9', cais11: 'cais10', cais12: 'cais11', cercado2: 'cercado', picareta2: 'picareta', picareta3: 'picareta2', machado2: 'machado', espada2: 'espada', armadura2: 'armadura', forja: 'mesa' }, podeNivel = (k, f, pronta) => { if (ANTES[k]) return !!f[ANTES[k]]; const i = NIVEIS.indexOf(k); return i < 0 || pronta && (!i || !!f[NIVEIS[i - 1]]); };
  // peças feitas na mesa ou no cais: do que são feitas
  const FEITIO = { pano: { fibra: 4 }, corda: { fibra: 8 }, armadilha: { madeira: 12, fibra: 6, corda: 2 }, armadilhar: { tabua: 10, barra: 6, corda: 4, prego: 8 }, jaula: { barra: 14, prego: 12 }, chocadeira: { madeira: 20, fibra: 15, bloco: 5, barra: 2 } }, MAOF = { corda: 1 };      // corda (30/12): item que junta 20 por quadrado; cada animal amarrado gasta uma, e ela volta quando ele é solto (gado.js)
  const PILHA = 20, GOLES = 3, FERRA = ['machado', 'picareta', 'enxada', 'pa', 'cantil', 'lanca', 'espada', 'arco', 'vara', 'especial'], quadrados = f => Math.round((f.mochila ? 30 : 20) * (1 + (f.amq === 1 ? .25 : f.amq || 0)));      // amq: o bicho de companhia Carregador está junto
  const usados = (inv, f) => ITENS.reduce((s, k) => s + Math.ceil((inv[k] || 0) / PILHA), 0) + (f && f.eqn || 0);      // eqn: quadrados ocupados por equipamento (servidor/eqbase.js)
  const cabeMais = (inv, k, total, f) => max(0, total - usados(inv, f)) * PILHA + (PILHA - (inv[k] || 0) % PILHA) % PILHA;      // quantos deste item ainda entram
  /* ── missões e itens raros ── */
  // f fácil, n normal, d difícil. espera: segundos até a próxima depois de receber o prêmio; troca: depois de trocar; po: quantos Pós de Estrela; amuleto: chance de 1 em
  const MI = { f: { n: 'Fácil', nv: 1, moedas: 15, xp: 15, po: 0, espera: 1800, troca: 600 }, n: { n: 'Normal', nv: 3, moedas: 50, xp: 40, po: 1, espera: 7200, troca: 1800 }, d: { n: 'Difícil', nv: 6, moedas: 150, xp: 120, po: 3, amuleto: 40, espera: 21600, troca: 5400 } };
  // [tipo (c coletar, m matar, f fabricar), o quê, quanto, a partir de que nível, …o que precisa ter]
  const MISSOES = {
    f: [['c', 'madeira', 20, 1], ['c', 'pedra', 15, 1], ['c', 'fibra', 12, 1], ['c', 'fruta', 5, 1], ['c', 'coco', 4, 1, 'machado'], ['m', 'animal', 2, 1], ['m', 'caranguejo', 4, 1, 'jangada'], ['f', 'tabua', 4, 1, 'carp'], ['f', 'pano', 4, 1, 'mesa'], ['f', 'assada', 3, 1, 'fogueira'], ['f', 'flecha', 10, 1, 'arco', 'mesa'], ['c', 'milho', 6, 1, 'horta'], ['c', 'cenoura', 6, 1, 'horta'], ['c', 'batata', 8, 1, 'horta'], ['c', 'peixe', 3, 1, 'vara']],
    n: [['c', 'madeira', 70, 3, 'machado'], ['c', 'pedra', 60, 3, 'picareta'], ['c', 'fibra', 45, 3], ['c', 'metal', 12, 3, 'jangada'], ['c', 'perola', 4, 3, 'jangada'], ['c', 'couro', 6, 3, 'jangada'], ['c', 'ferro', 10, 3, 'jangada', 'picareta2'], ['c', 'caixa', 8, 3, 'jangada'], ['c', 'mandioca', 12, 3, 'horta'], ['c', 'melancia', 8, 3, 'horta'], ['c', 'peixe', 10, 3, 'vara'], ['c', 'atum', 3, 5, 'vara', 'jangada'],
      ['m', 'caranguejo', 12, 3, 'jangada'], ['m', 'bicho', 20, 3, 'jangada'], ['m', 'animal', 5, 3, 'jangada'], ['m', 'lobo', 5, 4, 'jangada'], ['m', 'cobra', 5, 4, 'jangada'], ['m', 'urso', 1, 5, 'jangada'], ['m', 'chefe', 1, 5, 'jangada'],
      ['f', 'tabua', 20, 3, 'carp'], ['f', 'pano', 15, 3, 'mesa'], ['f', 'assada', 10, 3, 'fogueira'], ['f', 'flecha', 25, 3, 'arco', 'mesa'], ['f', 'barra', 6, 3, 'forja', 'picareta2']],
    d: [['c', 'madeira', 200, 6, 'machado'], ['c', 'pedra', 180, 6, 'picareta'], ['c', 'metal', 40, 6, 'jangada'], ['c', 'perola', 12, 6, 'jangada'], ['c', 'couro', 20, 6, 'jangada'], ['c', 'ferro', 35, 6, 'jangada', 'picareta2'], ['c', 'ouro', 15, 6, 'jangada', 'picareta2'], ['c', 'obsidiana', 10, 6, 'jangada', 'picareta3'], ['c', 'caixa', 25, 6, 'jangada'], ['c', 'abobora', 12, 6, 'horta'], ['c', 'peixe', 35, 6, 'vara'], ['c', 'atum', 10, 6, 'vara', 'jangada'],
      ['m', 'bicho', 60, 6, 'jangada'], ['m', 'lobo', 15, 6, 'jangada'], ['m', 'cobra', 15, 6, 'jangada'], ['m', 'urso', 5, 7, 'jangada'], ['m', 'chefe', 3, 7, 'jangada'],
      ['f', 'tabua', 60, 6, 'carp'], ['f', 'pano', 45, 6, 'mesa'], ['f', 'assada', 30, 6, 'fogueira'], ['f', 'barra', 20, 6, 'forja', 'picareta2'], ['f', 'aco', 6, 7, 'forja', 'picareta2']] };
  // por quais alvos de missão vale cada bicho derrubado
  const VALE = { animal: ['animal'], caranguejo: ['caranguejo', 'bicho'], gelado: ['caranguejo', 'bicho'], brasa: ['caranguejo', 'bicho'], rei: ['caranguejo', 'chefe', 'bicho'], lobo: ['lobo', 'bicho'], alfa: ['lobo', 'chefe', 'bicho'], cobra: ['cobra', 'bicho'], urso: ['urso', 'bicho'], capitao: ['chefe', 'bicho'], colosso: ['chefe', 'bicho'], almirante: ['chefe', 'bicho'], polvo: ['chefe', 'bicho'], guardiao: ['chefe', 'bicho'], aguia: ['bicho'], gaivota: ['bicho'] };
  /* itens raros. em: a chance é de 1 em tantos; g: na tentativa g ele sai de qualquer jeito (c.az conta as que não deram); de: o bicho que dá (caixa e minério do meteoro são tratados à parte); o: onde achar; d: para que vai servir; grito: todo mundo fica sabendo.
     São itens de verdade (ITENS, com 'r_' na frente): ocupam a mochila, caem com quem é derrotado e podem ser largados e guardados. Do baú, ninguém rouba (ehRaro). O aprimoramento usa po, meteoro, lagrima e amuleto (APRI); as armas especiais vão usar os outros */
  const ehRaro = k => k.startsWith('r_');
  const RAROS = {
    coracao: { n: 'Coração do Colosso', de: 'colosso', em: 15, g: 25, o: 'Cai do Colosso, na ilha de evento', d: 'Para um martelo de fogo', grito: 1 },
    bussola: { n: 'Bússola do Almirante', de: 'almirante', em: 15, g: 25, o: 'Cai do Almirante Fantasma, na ilha de evento', d: 'Para um sabre pirata', grito: 1 },
    olho: { n: 'Olho do Polvo', de: 'polvo', em: 25, g: 40, o: 'Cai do polvo gigante, em mar aberto', d: 'Para um arpão', grito: 1 },
    presa: { n: 'Presa do Lobo Branco', de: 'lobo', em: 120, g: 200, o: 'Cai dos lobos, na Ilha da Mata. O lobo alfa dá muito mais chance', d: 'Para uma adaga rápida', grito: 1 },
    garra: { n: 'Garra do Urso Ancião', de: 'urso', em: 80, g: 130, o: 'Cai do urso, na Ilha Gelada', d: 'Para um machado de guerra', grito: 1 },
    veneno: { n: 'Veneno Puro', de: 'cobra', em: 120, g: 200, o: 'Cai das cobras, na Praia do Naufrágio', d: 'Para flechas e lança com veneno', grito: 1 },
    negra: { n: 'Pérola Negra', em: 300, g: 500, o: 'Em qualquer caixa das ilhas sem dono', d: 'Para a arma mais forte do jogo', grito: 1 },
    po: { n: 'Pó de Estrela', em: 1, o: 'Prêmio das missões normais e difíceis', d: 'Para aprimorar armas com o Mestre Bigorna' },
    meteoro: { n: 'Fragmento de Meteoro', em: 20, g: 35, o: 'Minérios e caixas da Cratera do Meteoro', d: 'Para aprimorar armas em +4 e +5' },
    lagrima: { n: 'Lágrima de Fantasma', de: 'fantasma', em: 80, g: 130, o: 'Cai dos fantasmas, no Navio Fantasma', d: 'Aumenta a chance de o aprimoramento dar certo', grito: 1 },
    amuleto: { n: 'Amuleto do Náufrago', em: 20, g: 30, o: 'Prêmio muito raro das missões difíceis', d: 'Se o aprimoramento falhar, a arma não perde nível', grito: 1 },
    // dos chefes, para os épicos e os lendários da forja (dono, 30/12)
    presaal: { n: 'Presa do Alfa', de: 'alfa', em: 10, g: 20, o: 'Cai do lobo alfa, na Ilha da Mata', d: 'Épico: Botas do Alfa e Arco da Alcateia, na forja', grito: 1, q: 3 },
    carapaca: { n: 'Carapaça Real', de: 'rei', em: 8, g: 16, o: 'Cai do Rei Caranguejo', d: 'Épico: Tridente das Marés e Escudo Real, na forja', grito: 1, q: 3 },
    coracaof: { n: 'Coração Fantasma', de: 'almirante', em: 100, g: 180, o: 'Muito raro. Cai do Almirante Fantasma, na ilha de evento', d: 'Lendário: Lâmina Fantasma, na forja, e Vela Espectral, no píer', grito: 1, q: 4 },
    nucleo: { n: 'Núcleo do Guardião', de: 'guardiao', em: 100, g: 180, o: 'Muito raro. Cai do Guardião da caverna', d: 'Lendário: Picareta do Guardião, na forja', grito: 1, q: 4 },
    osso: { n: 'Osso do Colosso', de: 'colosso', em: 100, g: 180, o: 'Muito raro. Cai do Colosso, na ilha de evento', d: 'Lendário: guarde para a Coroa dos Mares', grito: 1, q: 4 } };
  /* ── Navio Mercante: ancora no meio do mar, com loja e tripulação. Em volta dele ninguém ataca ninguém ──
     Medidas em metros, vistas de dentro do navio: u para o lado, w para a proa. D: altura do convés; CAIS_N: a do cais flutuante. Quem anda usa pisoNavio: se o modelo mudar, mantenha estas medidas.
     T: segundos de cada fase. chega e sai: ele navega em linha reta, de V metros de distância até o lugar (e o contrário), passando entre as ilhas */
  const NAVIO = { x: 0, z: 0, yaw: PI * 1.125, V: 430, zona: 70, D: 4.2, POPA: 7, PROA: 6, CAIS_N: .88, w0: -32, w1: 34, T: { fora: 600, chega: 60, fica: 900, sai: 45 }, primeira: 90,
    // o que não deixa passar: mastros, balcões, leme e caixotes [u, w, raio]
    obst: [[0, -11, .6], [0, 7, .6], [0, 25, .5], [0, -23.6, .7], ...[-1, 1].flatMap(s => [[s * 4.9, -7.4, .55], [s * 4.9, -6.5, .55], [s * 4.9, -5.6, .55], [s * 4.9, 5.7, .55], [s * 4.9, 6.6, .55], [s * 4.9, 7.5, .55]]), [-4.9, 12.2, .6], [-4.9, 13.2, .6], [4.6, 12.6, .9], [5.6, 14.4, .8], [-5.2, -13.4, .9], [5.2, -13.2, .8], [1.7, -11.4, .6], [-1.6, 7.6, .55]] };
  const meiaN = w => w > 10 ? 7.5 * sqrt(max(0, 1 - ((w - 10) / 24) ** 2)) : w < -22 ? 7.5 - 1.4 * ((-22 - w) / 10) ** 2 : 7.5;      // metade da largura do casco
  // altura do que se pisa naquele ponto, ou null (mar). A amurada é um degrau alto: andando não se passa, pulando sim. As pranchas ficam no meio, dos dois lados
  function pisoNavio(u, w) {
    const N = NAVIO, a = abs(u), b = w > N.w0 && w < N.w1 ? meiaN(w) : 0;
    if (a < b) {
      const escP = a > 3.2 && a < 5.4, escF = a < 1.5; let y = N.D;
      if (w < -20) y = N.POPA; else if (w < -15.6 && escP) y = lerp(N.POPA, N.D, (w + 20) / 4.4); else if (w > 21) y = N.PROA; else if (w > 17.6 && escF) y = lerp(N.D, N.PROA, (w - 17.6) / 3.4);
      if (a > b - .35 || w < N.w0 + .35) { if (!(w > 0 && w < 2.5)) y += 1; } else if (w < -20 && w > -20.35 && !escP || w > 21 && w < 21.35 && !escF) y += .95;
      return y;
    }
    if (a < 12.6 && abs(w) < 16) return a < 9.7 && w > -10 && w < 2.5 ? (w < 0 ? lerp(N.CAIS_N, N.D, (w + 10) / 10) : N.D) + (a > 9.45 || w > 2.2 ? 1 : 0) : N.CAIS_N;      // o corrimão também segura
    return null;
  }
  const noNavio = (x, z) => { const s = sin(NAVIO.yaw), c = cos(NAVIO.yaw), dx = x - NAVIO.x, dz = z - NAVIO.z; return [dx * c - dz * s, dx * s + dz * c]; }, doNavio = (u, w) => { const s = sin(NAVIO.yaw), c = cos(NAVIO.yaw); return [NAVIO.x + u * c + w * s, NAVIO.z - u * s + w * c]; };
  // a loja: quem atende cada aba e o que tem. l: [o quê, quantos, moedas]. Em ven, o jogador vende e recebe; TETO: moedas que ela paga a cada pessoa por visita; LIM: quantos Pós cada um compra por visita
  // regra: o que se faz de outra coisa custa e vale um pouco mais que as partes (precos.js confere)
  const LOJA = {
    mat: { t: 'Materiais', n: 'Dona Marola', l: [['madeira', 10, 12], ['pedra', 10, 12], ['fibra', 10, 10], ['tabua', 5, 8], ['pano', 5, 22], ['couro', 3, 18], ['la', 4, 30], ['prego', 10, 22], ['metal', 5, 30], ['ferro', 5, 24], ['ouro', 2, 32], ['obsidiana', 2, 48], ['flecha', 10, 10]] },
    sem: { t: 'Sementes', n: 'Dona Marola', l: [['cenoura', 3, 6], ['batata', 3, 8], ['milho', 3, 6], ['mandioca', 3, 10], ['melancia', 3, 12], ['algodao', 3, 18], ['abobora', 3, 24]] },
    com: { t: 'Comida', n: 'Tia Brasa', l: [['banquete', 1, 15], ['assada', 3, 14], ['fruta', 5, 8], ['coco', 3, 8]] },
    rar: { t: 'Raridades', n: 'Madame Estrela', l: [['po', 1, 90], ['perola', 1, 18]] },
    ven: { t: 'Vender', n: 'Seu Anzol', l: [['madeira', 10, 3], ['pedra', 10, 3], ['fibra', 10, 4], ['tabua', 5, 3], ['pano', 5, 10], ['couro', 1, 2], ['la', 1, 2], ['metal', 2, 4], ['ferro', 2, 3], ['barra', 1, 5], ['barrao', 1, 15], ['aco', 1, 15], ['ouro', 1, 6], ['obsidiana', 1, 9], ['perola', 1, 6], ['cenoura', 3, 3], ['batata', 4, 4], ['milho', 3, 3], ['mandioca', 3, 5], ['melancia', 2, 5], ['abobora', 1, 5], ['sardinha', 2, 3], ['robalo', 1, 4], ['baiacu', 1, 6], ['atum', 1, 9], ['dourado', 1, 28], ['ovo', 3, 4], ['leite', 2, 4], ['trufa', 1, 4], ['queijo', 1, 8], ['omelete', 1, 6], ['jantar', 1, 14], ['torta', 1, 16], ['bolo', 1, 22]] } }, TETO = 150, LIM = 3;
  /* ── equipamento ── f: a família (um de cada família em uso); u: quantos usos dura o comum (sem ele, não gasta); nv: qual da família é melhor; v: 1 é de vestir, e no corpo não ocupa a mochila */
  const EQUIP = {
    machado: { f: 'machado', u: 110, nv: 1 }, machado2: { f: 'machado', u: 260, nv: 2 }, picareta: { f: 'picareta', u: 110, nv: 1 }, picareta2: { f: 'picareta', u: 240, nv: 2 }, picareta3: { f: 'picareta', u: 360, nv: 3 }, enxada: { f: 'enxada', u: 70 }, pa: { f: 'pa', u: 70 }, vara: { f: 'vara', u: 60 },
    lanca: { f: 'lanca', u: 170 }, espada: { f: 'espada', u: 260, nv: 1 }, espada2: { f: 'espada', u: 420, nv: 2 }, arco: { f: 'arco', u: 170 }, colete: { f: 'corpo', u: 90, nv: 1, v: 1 }, armadura: { f: 'corpo', u: 200, nv: 2, v: 1, mt: 1 }, armadura2: { f: 'corpo', u: 340, nv: 3, v: 1, mt: 2 }, escudo: { f: 'escudo', u: 170, v: 1 },
    capacete: { f: 'cabeca', u: 110, v: 1 }, luvas: { f: 'maos', u: 110, v: 1 }, calca: { f: 'pernas', u: 110, v: 1 }, botas: { f: 'pes', u: 110, v: 1 },
    // mt: o metal da peça (1 ferro, 2 obsidiana, 3 em diante em METAIS)
    capacetef: { f: 'cabeca', u: 220, nv: 2, v: 1, mt: 1 }, luvasf: { f: 'maos', u: 220, nv: 2, v: 1, mt: 1 }, calcaf: { f: 'pernas', u: 220, nv: 2, v: 1, mt: 1 }, botasf: { f: 'pes', u: 220, nv: 2, v: 1, mt: 1 },
    capaceteo: { f: 'cabeca', u: 360, nv: 3, v: 1, mt: 2 }, luvaso: { f: 'maos', u: 360, nv: 3, v: 1, mt: 2 }, calcao: { f: 'pernas', u: 360, nv: 3, v: 1, mt: 2 }, botaso: { f: 'pes', u: 360, nv: 3, v: 1, mt: 2 },
    cantil: { f: 'cantil' },
    // rp: o número em feitos.rp, para quem não segue a raridade nem o metal
    tridente: { f: 'especial', u: 200, nv: 4 }, laminaf: { f: 'especial', u: 190, nv: 5 }, escudor: { f: 'escudo', u: 150, nv: 2, v: 1 }, botasal: { f: 'pes', u: 90, nv: 3, v: 1, rp: 3 }, arcoal: { f: 'arco', u: 130, nv: 2 }, picaretag: { f: 'picareta', u: 170, nv: 4 },
    espfogo: { f: 'especial', u: 300, nv: 3 }, martelof: { f: 'especial', u: 280, nv: 3 }, sabre: { f: 'especial', u: 340, nv: 3 }, arpao: { f: 'especial', u: 300, nv: 3 }, adaga: { f: 'especial', u: 420, nv: 3 }, machadog: { f: 'especial', u: 280, nv: 3 }, lancav: { f: 'especial', u: 300, nv: 3 }, lamina: { f: 'especial', u: 360, nv: 4 } };
  /* armas especiais. d: dano em bicho e em gente; t: segundos de cada golpe (o comum é .54); al: metros a mais de alcance; m: moedas; r: itens raros; ef: o efeito que se mexe na arma (efeE, em jogo.js). O poder de cada uma está em servidor/especiais.js */
  const ESPEC = { espfogo: { d: [100, 46], t: .54, m: 1500, r: { meteoro: 3, po: 5 }, ef: 'fogo' }, martelof: { d: [125, 50], t: .85, m: 1500, r: { coracao: 1 }, ef: 'fogo' }, sabre: { d: [92, 46], t: .42, m: 1200, r: { bussola: 1 }, ef: 'fantasma' }, arpao: { d: [98, 44], t: .60, al: 1.3, m: 1200, r: { olho: 1 }, ef: 'agua' }, adaga: { d: [58, 30], t: .32, m: 1000, r: { presa: 1 }, ef: 'gelo' }, machadog: { d: [118, 50], t: .68, m: 1200, r: { garra: 1 }, ef: 'raio' }, lancav: { d: [78, 38], t: .54, al: .6, m: 1000, r: { veneno: 1 }, ef: 'veneno' }, lamina: { d: [135, 56], t: .54, m: 2500, r: { negra: 1 }, ef: 'fumaca' },
    // os da forja: sem moedas e sem o Mestre Bigorna
    tridente: { d: [105, 46], t: .6, al: .9, ef: 'agua', forja: 1 }, laminaf: { d: [122, 52], t: .5, ef: 'fantasma', forja: 1 } }, ESPK = Object.keys(ESPEC);
  for (const q in METAIS) { const m = METAIS[q]; PECA_M.forEach((k, i) => { EQUIP[k + m.s] = { f: ROUPAF[i], u: m.u[i], nv: m.nv, v: 1, mt: m.mt }; }); }
  const NA_MAO = ['machado', 'picareta', 'enxada', 'pa', 'vara', 'lanca', 'espada', 'arco', 'especial'];      // famílias que se seguram na mão
  for (const k in EQUIP) OBRAS[k].mao = 1;      // equipamento se faz em qualquer lugar
  // raridade: quantas vezes mais dura. O que se cria sai sempre comum, e o comum quebra de vez; o incomum é feito do comum, na bigorna (melhoraEq)
  const RARO_EQ = [{ n: 'Comum', x: 1, cor: '#d5dde0' }, { n: 'Incomum', x: 1.7, cor: '#7fe07a' }, { n: 'Raro', x: 2.8, cor: '#5fbcff' }, { n: 'Épico', x: 3, cor: '#c98bff' }, { n: 'Lendário', x: 3.6, cor: '#ffc94d' }], durMax = (k, r) => EQUIP[k].u ? Math.round(EQUIP[k].u * RARO_EQ[r].x) : 0;
  // bigorna. conserto: material (c) na forja ou moedas (m) no navio, conforme o que gastou; melhora: material e moedas, para subir uma raridade
  const PRECO = {}; for (const [k, n, c] of LOJA.mat.l) PRECO[k] = c / n; Object.assign(PRECO, { barra: 14, barrao: 36, aco: 34, bordo: 20, tbordo: 45, bloco: 5, enxofre: 6, polvora: 9, bala: 8, barcobre: 10, brilhante: 120, pena: 18 }); const valorEq = c => Object.entries(c).reduce((s, [k, n]) => s + n * (PRECO[k] || 4), 0);
  function consertoEq(k, r, u) { const g = 1 - u / durMax(k, r), c = {}; for (const i in OBRAS[k].c) { const n = i[1] === '_' ? 0 : Math.round(OBRAS[k].c[i] * (i === 'brilhante' ? .25 : .6) * g); if (n > 0) c[i] = n; } if (!Object.keys(c).length) c[Object.keys(OBRAS[k].c)[0]] = 1; return { c, m: Math.max(1, ceil(valorEq(OBRAS[k].c) * .55 * g)) }; }
  // subir de raridade gasta o próprio item e mais: lã e couro no que é de vestir, tábua e pregos nas ferramentas e armas. Do incomum para o raro é o dobro, com aço e moedas
  // a roupa sobe com outros materiais: couro reforçado leva rebites; a de corsário, pano e ouro
  const NOMES_R = { capacete: ['Capacete de couro', 'Capacete reforçado', 'Chapéu de corsário'], luvas: ['Luvas de couro', 'Luvas reforçadas', 'Luvas de corsário'], colete: ['Colete de couro', 'Colete reforçado', 'Casaco de corsário'], calca: ['Calça de couro', 'Calça reforçada', 'Calça de corsário'], botas: ['Botas de couro', 'Botas reforçadas', 'Botas de corsário'] }, PESO_R = { capacete: 2, luvas: 1, colete: 3, calca: 2, botas: 1 };
  function melhoraEq(k, r) { const w = PESO_R[k], mt = [0, 1, 2, 1, 2, 3, 3][EQUIP[k].mt | 0]; if (mt) { const p = [2, 1, 3, 2, 1][ROUPAF.indexOf(EQUIP[k].f)], x = p * (mt + 1); return r ? { c: { la: x * 2, aco: x }, m: p * (mt > 1 ? 80 : 50) } : { c: { couro: x, prego: x * 2 }, m: 0 }; } if (w) return r ? { c: { pano: w * 4, barrao: w }, m: w * 50 } : { c: { couro: w * 3, prego: w * 4 }, m: 0 }; const E = EQUIP[k], n = E.nv || 1, x = r + 1, c = E.v ? { la: (2 + n * 3) * x, couro: (1 + n * 3) * x } : { tabua: (2 + n * 3) * x, prego: (4 + n * 4) * x }; if (r) c.aco = n * 2; return { c, m: [0, 150][r] }; }
  /* aprimorar, de +1 a +5, com o Mestre Bigorna (aprimora, em servidor/equipo.js). No equipamento: e.m é o nível e e.s, quantas vezes seguidas deu errado. APRI[n], para chegar em +n: moedas (m), itens raros (r), a chance (p) e se perde um nível quando dá errado (cai).
     LAGRI: quanto a Lágrima de Fantasma soma na chance; INSISTE: quanto cada erro seguido soma, até 5 vezes. MEL_B e MEL_G: dano a mais em bicho e em gente. MELF: as famílias de arma que ele aprimora; feitos.ml tem um número para cada uma, na mesma ordem (só a que está em uso) */
  const APRI = [null, { m: 100, r: { po: 1 }, p: 1 }, { m: 200, r: { po: 2 }, p: .9 }, { m: 400, r: { po: 3 }, p: .7 }, { m: 700, r: { po: 3, meteoro: 1 }, p: .5, cai: 1 }, { m: 1200, r: { po: 5, meteoro: 2 }, p: .35, cai: 1 }], LAGRI = .25, INSISTE = .05, MEL_B = [0, .06, .12, .2, .3, .42], MEL_G = [0, .03, .06, .1, .15, .2], MELF = ['espada', 'lanca', 'machado', 'arco', 'especial'];
  const chanceM = (e, l) => Math.min(1, APRI[(e.m | 0) + 1].p + (l ? LAGRI : 0) + INSISTE * Math.min(5, e.s | 0)), melDe = (f, a) => +((f.ml || '')[MELF.indexOf(a)]) || 0, comMel = (n, d) => n ? [Math.round(d[0] * (1 + MEL_B[n])), Math.round(d[1] * (1 + MEL_G[n]))] : d;
  const INICIANTE = 150;  // abaixo desta experiência ninguém ataca nem saqueia você, e você também não
  // metros por segundo a pé, correndo e nadando. LIDA: segundos de cada golpe em árvore, pedra e arbusto
  const ANDA = { passo: 4, corre: 6.3, nado: 2.6, nadaR: 4.3 }, LIDA = .85;
  // carne: segundos para assar cada uma, e o que a assada devolve. COLETE: quanto do golpe passa por quem usa o colete
  // lenha da fogueira. T: segundos que cada madeira queima; max: quantas cabem; nasce: com quantas ela começa; vez: quantas vão de cada toque
  const LENHA = { T: 360, max: 20, nasce: 10, vez: 5 };
  const ASSA = 30, FOGO = 12, COLETE = .8;
  const CORPO = { fome: 5400, sede: 3600, corre: .005 };   // segundos até zerar: 1 h 30 e 1 h; correr gasta um pouco mais de fome
  const PARTE = .2, PARTE_B = .5;       // quanto do baú do barco um visitante leva; e do baú da ilha, onde ele escolhe (dono, 30/12)
  const nivel = xp => floor(sqrt(xp / 50)) + 1;
  /* tutorial (servidor/tutor.js confere e paga; tutor(), em jogo.js, mostra). Na conta: c.tu, quantos passos já foram. O passo só anda para a frente: perder o machado depois não volta nada.
     k: nome; t: título; m: moedas; ok(c, tem, g): já fez? tem(i): quantos na mochila e no baú; g: animais na ilha. TU_1: quantos são da primeira parte; quem já passou do nível TU_NV não precisa dele */
  const TU_1 = 12, TU_NV = 8, TU_FIM = 40, TUTOR = [
    { k: 'graveto', t: 'Pegue gravetos no chão', m: 5, q: 6, ok: (c, tem) => tem('madeira') >= 6 || c.feitos.machado }, { k: 'pedrinha', t: 'Pegue pedras no chão', m: 5, q: 5, ok: (c, tem) => tem('pedra') >= 5 || c.feitos.machado }, { k: 'baga', t: 'Colha bagas nos arbustos', m: 5, q: 3, ok: (c, tem) => tem('fruta') >= 3 },
    { k: 'machado', t: 'Faça um machado', m: 10, ok: c => c.feitos.machado }, { k: 'picareta', t: 'Faça uma picareta', m: 10, ok: c => c.feitos.picareta }, { k: 'mesa', t: 'Monte a bancada', m: 10, ok: c => c.feitos.mesa }, { k: 'bau', t: 'Faça um baú', m: 10, ok: c => c.bp !== 0 }, { k: 'cantil', t: 'Faça um cantil', m: 10, ok: c => c.feitos.cantil },
    { k: 'tronco', t: 'Coloque 20 troncos no píer', m: 15, ok: c => c.troncos >= TRONCOS }, { k: 'amarra', t: 'Amarre a jangada', m: 15, ok: c => c.troncos >= TRONCOS && c.amarrada }, { k: 'caixa', t: 'Abra uma caixa em outra ilha', m: 20, ok: c => c.comSaque || c.saques > 0 }, { k: 'guarda', t: 'Guarde o saque no seu baú', m: 25, ok: c => c.saques > 0 || c.sg },
    { k: 'casa', t: 'Construa a sua casa', m: 30, ok: c => c.feitos.lar }, { k: 'carp', t: 'Faça a bancada de carpinteiro', m: 15, ok: c => c.feitos.carp }, { k: 'vela', t: 'Ponha a vela na jangada', m: 30, ok: c => c.feitos.vela || (c.barcos || []).some(b => b.n > 1) }, { k: 'animal', t: 'Traga um animal para a sua ilha', m: 25, ok: (c, tem, g) => g > 0 },
    { k: 'cais2', t: 'Melhore o píer para o nível 2', m: 25, ok: c => c.feitos.cais2 }, { k: 'forja', t: 'Faça a forja', m: 30, ok: c => c.feitos.forja }, { k: 'pirata', t: 'Vença um ataque de piratas', m: 40, ok: c => c.def > 0 }, { k: 'amigo', t: 'Chame um amigo para jogar', m: 40, ok: c => Object.keys(c.am || {}).length > 0 }];

  /* ── relevo (coordenadas a partir do centro da ilha) ── */
  /* a ilha dos jogadores cresceu (24/12) sem mexer no que já estava nela: até uns 11 m da praia antiga o chão é igual ao de antes, ponto por ponto (r0: o raio daquela época); dali para fora ganhou uma faixa de uns 8 m (MAIS), e a praia foi junto.
     Quem mudar isto de novo precisa manter o meio igual, ou as casas ficam enterradas ou no ar (assentaCasa conserta só um pouco) */
  // recorte da praia, por formato: quanto do raio a ilha tem naquele rumo
  const RECORTE = { gemeas: a => .36 + .66 * pow(abs(cos(a)), 1.3), garra: a => .60 + .52 * pow(.5 + .5 * cos(3 * a + .6), 1.6), geleira: a => .80 + .24 * abs(sin(a)), canion: a => .9 + .1 * abs(cos(a)), abismo: a => .88 + .12 * abs(sin(a * 1.5)) };
  const costa0 = (m, a) => (m.r0 || m.r) * (.86 + .34 * ruido(cos(a) * 1.7 + m.s * 7.3 + 10, sin(a) * 1.7 + m.s * 3.1 + 10)) * (RECORTE[m.fo] ? RECORTE[m.fo](a) : 1);
  /* o que cada formato muda no chão h. k: 0 na praia, 1 no meio; b: metros até a praia. margem: o perfil de uma praia a s metros dela */
  const margem = (s, fundo = -12) => s < 0 ? max(fundo, s * .3) : 1.35 * (1 - Math.exp(-s * .17)) + ss(3, 18, s) * 40;
  function talha(m, x, z, h, k, b) {
    const R = m.r, d = hypot(x, z), w = (ruido(x * .11 + m.s, z * .11 + 3) - .5) * 5;
    if (m.fo === 'lua') return min(h, margem(hypot(x - R * .60, z) - R * .52 + w, -6));      // a baía entra até o meio
    if (m.fo === 'atol') { const s = d - R * .52 + w * .7, c = z > 0 ? abs(x + sin(z * .12) * 3) - 4.5 : 99, l = min(h, margem(s, -3.4), margem(c, -3)), i = 8.5 - hypot(x + 3, z + 4) + w * .3; return max(l, i < 0 ? max(-12, i * .5) : 1.5 * (1 - Math.exp(-i * .3))); }      // lagoa rasa, um canal e uma ilhota no meio
    if (m.fo === 'gemeas') return h + 5.5 * ss(3, 12, b) * (Math.exp(-((x - R * .55) ** 2 + z * z) / 190) + 1.25 * Math.exp(-((x + R * .55) ** 2 + z * z) / 210));
    if (m.fo === 'canion') {      // uma mesa alta cortada por um vale torto, com duas rampas para subir
      const r1 = ss(.95, .35, abs(dif(atan2(z, x), 1.9))), r2 = ss(.95, .35, abs(dif(atan2(z, x), -1.2))), l = .30 + .34 * max(r1, r2), M_ = ss(.27, l, k) * (8.2 + (ruido(x * .05 + 9, z * .05 + m.s) - .5) * 3.4), v = abs(z - sin(x * .085) * 8.5 + w * .5); return h + M_ * ss(3.6, 6.4, v);
    }
    if (m.fo === 'abismo') {      // um morro oco: anel de pedra alto, aberto só para o lado +z, com a boca da caverna no fundo
      const n = ss(.62, .30, abs(dif(atan2(z, x), PI / 2))) * ss(-2, 3, z), an = 10.5 * Math.exp(-(((d - 14.5) / 5.2) ** 2)) * (1 - n) * (1 + .30 * ss(.2, -1, z / (d + .1))) + (ruido(x * .16 + 5, z * .16 + m.s) - .5) * 2.6 * ss(9, 13, d) * ss(27, 19, d) * (1 - n); return lerp(lerp(h + an, 1.7, ss(9.5, 7, d)), 1.5, ss(3.1, 1.8, abs(x)) * ss(-12.4, -10.8, z) * ss(-3, -5, z));      // e um corte reto no morro, atrás do portal
    }
    if (m.fo === 'geleira') return lerp(min(h, 2.2 + w * .1), h, ss(2.6, 8.5, abs(x + sin(z * .1) * 5 + w * .6)));      // uma fenda de gelo de ponta a ponta
    return h;
  }
  const MAIS0 = (m, a) => m.r0 ? 7 + 2.6 * ruido(cos(a) * 2.1 + m.s * 5.7 + 40, sin(a) * 2.1 + m.s * 2.9 + 40) : 0;
  /* ilha onde mora mais gente (m.g: quantas pessoas além do dono, até 3): ganha MAIS_G metros de terra por pessoa dos lados e atrás, nunca do lado do píer (eram 6 até 25/12). O chão de antes não muda, só a beirada da praia sobe um pouco. Veja grande() */
  const MAIS_G = 12;
  const CRESCE_G = (m, a) => m.g ? m.g * MAIS_G * ss(.75, 1.45, abs(dif(a, -PI / 2))) * (.8 + .4 * ruido(cos(a) * 1.9 + m.s * 3.3 + 70, sin(a) * 1.9 + m.s * 4.1 + 70)) : 0, MAIS = (m, a) => MAIS0(m, a) + CRESCE_G(m, a), costa = (m, a) => costa0(m, a) + MAIS(m, a);
  function bruta(m, x, z, antiga) {
    const d = hypot(x, z); if (d > m.r * 1.75) return -12;
    const a = atan2(z, x), co = costa0(m, a), k = 1 - d / co, b = k * co;
    if (m.r0 && !antiga && b < 11) {                                   // a faixa nova: b, metros até a praia antiga; c, até a de agora
      const c0 = b + MAIS0(m, a), E = CRESCE_G(m, a), n = fbm(x * .06 + m.s * 11, z * .06 + 50) - .5, faixa = c => c < 0 ? max(-12, c * .3) : 1.35 * (1 - Math.exp(-c * .17)) + ss(4.5, 10, c) * (.42 + .9 * n) + 4.2 * Math.exp(-((x + 15) ** 2 + (z - 11) ** 2) / 60);
      let h = faixa(c0); if (E > 0 && c0 < 3.2) { const c = c0 + E; h = max(h, lerp(h, c < 0 ? max(-12, c * .3) : 1.3 * (1 - Math.exp(-c * .3)) + ss(3, 8, c) * .5 * (n + .2) + ss(-3, -13, c0) * ss(5, 14, c) * (.45 + 1.1 * n), ss(3.2, 1.1, c0))); if (c < 0) return h; }
      return b > 4 ? lerp(bruta(m, x, z, 1), h, ss(11, 4, b)) : h;
    }
    if (k < 0) return max(-12, b * .3);
    const n = fbm(x * .06 + m.s * 11, z * .06 + 50) - .5, q = m.fo === 'canion' ? 0 : ss(.14, .45, k); let h = 1.35 * (1 - Math.exp(-b * .17)) + (m.fo === 'canion' ? (n + .3) * .8 * ss(4, 12, b) : 0);
    if (m.b == 'tropical') { h += q * (1 + n * 1.6) + 4.2 * Math.exp(-((x + 15) ** 2 + (z - 11) ** 2) / 60); h = lerp(h, 2.3, 1 - ss(8, 14, d)); }
    else if (m.b == 'mata') h += q * (1.8 + n * 6) + ss(.5, .85, k) * 4;
    else if (m.id == 'meteoro') h += q * (.8 + n * 2.4) + 5.2 * Math.exp(-(((d - 15) / 5.5) ** 2)) - 1.4 * Math.exp(-((d / 9) ** 2));      // cratera: borda alta e o meio fundo
    else if (m.b == 'praia') h += q * (.6 + n * 3);
    else if (m.b == 'gelo') h += q * (1.2 + n * 3.5) + pow(ss(.42, 1, k), 1.2) * 13;
    else { const c = clamp((k - .4) / .45, 0, 1); h += q * (1 + n * 2.4) + pow(c, 1.3) * 20; if (k > .85) h -= (k - .85) / .15 * 8; }
    return m.fo ? talha(m, x, z, h, k, b) : h;
  }
  /* a ilha dos jogadores ficou plana (dono, 30/12: o relevo atrapalhava construir). O miolo inteiro fica a PLANA metros, que já era a altura do meio; da praia até uns 8 m para dentro sobe devagar.
     Só o chão mudou: as plantas são sorteadas no chão antigo (bruta), então o número e o lugar delas são os mesmos. As casas que estavam no morro descem uma vez (desceCasa, chamada em contas.js) */
  const PLANA = 2.3, lisa = (m, x, z, h) => { const c = costa(m, atan2(z, x)) - hypot(x, z); return c <= 3 ? h : lerp(h, PLANA, ss(3, 8.5, c)); };
  const lavaM = (m, x, z) => { if (m.b != 'vulcao') return false; const d = hypot(x, z), k = 1 - d / costa(m, atan2(z, x)); if (k > .9) return true; if (k < .2) return false; const a = atan2(z, x) + sin(d * .22) * .12; return LAVA.some(l => abs(dif(l, a)) * d < 1.7); };
  function altM(m, x, z) {
    const gx = (x - m.x0) / CEL, gz = (z - m.x0) / CEL, i = floor(gx), j = floor(gz), n = m.N; if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) return -12;
    const u = gx - i, v = gz - j, H = m.H, q = j * n + i, a = H[q], b = H[q + 1], c = H[q + n], d = H[q + n + 1]; return u + v < 1 ? a + (b - a) * u + (c - a) * v : d + (c - d) * (1 - u) + (b - d) * (1 - v);
  }
  const altI = (I, x, z) => altM(I.m, x - I.x, z - I.z), lavaEm = (I, x, z) => lavaM(I.m, x - I.x, z - I.z);
  // quanto a ilha afundou depois de t segundos de maré
  const afunda = (m, t) => { if (m.cava) return t < m.T * .74 ? 0 : (m.topo - 4.5) * pow(clamp((t / m.T - .74) / .24, 0, 1), 1.15);      // na caverna a água sobe do fundo até cobrir a entrada
    const f = m.ev ? clamp((t / m.T - .72) / .28, 0, 1) : clamp(t / m.T, 0, 1);      // a de evento só começa a afundar no fim
    return f < .78 ? 3 * pow(f / .78, 1.7) : lerp(3, m.topo + 4, pow((f - .78) / .22, 1.4)); };

  /* o miolo de uma caverna: salas numa grade de 5 por 5, ligadas por túneis tortos que só descem. A entrada fica numa ponta e o chefe na sala mais funda. Tudo sai da semente: é igual no navegador e no servidor.
     m.sala: [{ x, z, r, y do chão, d a quantos túneis da entrada, f 1 sem saída, c 1 a do chefe }]; m.tun: [{ a, b, mx, mz o meio, w meia largura }]; m.D: distância até a parede (negativa dentro); cavD lê isso.
     m.bau: [x, z, giro, sala]; m.tocha: [x, z, para onde ela olha]; m.saida: onde se sobe de volta */
  const CAV = { lado: 5, passo: 25, salas: 19, alto: 33, fundo: 3, rocha: 7 };
  function escava(m, i) {
    m.i = i; const rnd = sorteio(m.s * 977), L = CAV.lado, h = ceil(m.r / CEL), N = m.N = 2 * h + 1; m.x0 = -h * CEL; m.obst = []; m.ocupa = []; m.plantas = []; m.H = new Float32Array(N * N); m.D = new Float32Array(N * N).fill(9);
    const no = []; for (let j = 0; j < L; j++) for (let k = 0; k < L; k++) no.push({ k, j, x: (k - 2) * CAV.passo + (rnd() - .5) * 5, z: (j - 2) * CAV.passo + (rnd() - .5) * 5, d: -1, v: [] });
    const viz = n => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => n.k + a >= 0 && n.k + a < L && n.j + b >= 0 && n.j + b < L ? no[(n.j + b) * L + n.k + a] : null).filter(Boolean), ini = no[(L - 1) * L + 2], p = [ini]; ini.d = 0;
    while (p.length) { const n = p[p.length - 1 - (rnd() < .3 ? floor(rnd() * p.length) : 0)], l = viz(n).filter(o => o.d < 0); if (!l.length) { p.splice(p.indexOf(n), 1); continue; } const o = l[floor(rnd() * l.length)]; o.d = n.d + 1; o.pai = n; n.v.push(o); o.v.push(n); p.push(o); }
    let vivas = no.slice(); const fundo = no.reduce((a, b) => b.d > a.d ? b : a); while (vivas.length > CAV.salas) { const l = vivas.filter(n => n.v.length === 1 && n !== ini && n !== fundo), o = l[floor(rnd() * l.length)]; if (!o) break; vivas = vivas.filter(n => n !== o); o.v[0].v = o.v[0].v.filter(n => n !== o); }
    m.sala = vivas.map(n => ({ n, x: n.x, z: n.z, d: n.d, y: CAV.alto - (CAV.alto - CAV.fundo) * n.d / fundo.d, f: n.v.length === 1 && n !== ini ? 1 : 0, c: n === fundo ? 1 : 0, r: n === ini ? 6.4 : n === fundo ? 9.6 : n.v.length === 1 ? 6.2 : 4.4 + rnd() * 2.4 })); m.fundo = fundo.d;
    const S = new Map(m.sala.map((s, q) => [s.n, q])), par = []; for (const n of vivas) if (n.pai) par.push([n.pai, n]); let mais = 3; for (const n of vivas) for (const o of viz(n)) if (mais && S.has(o) && S.get(o) > S.get(n) && n !== fundo && o !== fundo && !n.v.includes(o) && abs(n.d - o.d) < 4 && rnd() < .5) { par.push([n, o]); mais--; }
    m.tun = par.map(([a, b]) => { const A = m.sala[S.get(a)], B = m.sala[S.get(b)], dx = B.x - A.x, dz = B.z - A.z, l = hypot(dx, dz), t = (rnd() < .5 ? -1 : 1) * (1.6 + rnd() * 2.4); return { a: S.get(a), b: S.get(b), mx: (A.x + B.x) / 2 - dz / l * t, mz: (A.z + B.z) / 2 + dx / l * t, w: 1.9 + rnd() * .7 }; }); for (const s of m.sala) delete s.n;
    // o chão e a distância até a parede: cada sala e cada túnel marca só os quadrados perto dele
    const Y = new Float32Array(N * N), W = new Float32Array(N * N), marca = (x0, z0, x1, z1, f) => { for (let j = max(0, floor((z0 - m.x0) / CEL)); j <= min(N - 1, ceil((z1 - m.x0) / CEL)); j++) for (let k = max(0, floor((x0 - m.x0) / CEL)); k <= min(N - 1, ceil((x1 - m.x0) / CEL)); k++) { const x = m.x0 + k * CEL, z = m.x0 + j * CEL, [d, y] = f(x, z), q = j * N + k, w = d < 3 ? (3 - d) ** 3 : 1e-6; if (d < m.D[q]) m.D[q] = d; Y[q] += y * w; W[q] += w; } };
    for (const s of m.sala) { const R = s.r + 7; marca(s.x - R, s.z - R, s.x + R, s.z + R, (x, z) => [hypot(x - s.x, z - s.z) - s.r * (.90 + .24 * ruido(atan2(z - s.z, x - s.x) * 1.5 + 20 + s.x, s.z)), s.y]); }
    const noSeg = (x, z, a, b, c, d) => { const ux = c - a, uz = d - b, l = hypot(ux, uz), k = clamp(((x - a) * ux + (z - b) * uz) / (l * l), 0, 1); return [hypot(x - a - ux * k, z - b - uz * k), k * l, l]; };
    for (const t of m.tun) { const A = m.sala[t.a], B = m.sala[t.b], R = t.w + 7; marca(min(A.x, B.x, t.mx) - R, min(A.z, B.z, t.mz) - R, max(A.x, B.x, t.mx) + R, max(A.z, B.z, t.mz) + R, (x, z) => { const [d1, k1, l1] = noSeg(x, z, A.x, A.z, t.mx, t.mz), [d2, k2, l2] = noSeg(x, z, t.mx, t.mz, B.x, B.z), s = d1 < d2 ? k1 : l1 + k2, g = clamp((s - A.r * .85) / (l1 + l2 - (A.r + B.r) * .85), 0, 1); return [min(d1, d2) - t.w * (.86 + .30 * ruido(x * .35 + 9, z * .35)), lerp(A.y, B.y, g)]; }); }
    m.Y = Float32Array.from(Y, (y, q) => W[q] ? y / W[q] : CAV.alto);      // o chão sem a parede: é dele que sai o teto (public/caverna.js)
    for (let q = 0; q < N * N; q++) m.H[q] = W[q] ? Y[q] / W[q] + CAV.rocha * ss(.3, 1.9, m.D[q]) + (m.D[q] < 1 ? (ruido(q % N * .7, floor(q / N) * .7) - .5) * .22 : 0) : CAV.alto + CAV.rocha; m.topo = CAV.alto + CAV.rocha;
    // o que fica dentro: a saída, tochas nas paredes, baús e minérios. livreT: longe do meio dos túneis, para não tapar a passagem
    const livreT = (x, z, r) => m.tun.every(t => { const A = m.sala[t.a], B = m.sala[t.b]; return min(noSeg(x, z, A.x, A.z, t.mx, t.mz)[0], noSeg(x, z, t.mx, t.mz, B.x, B.z)[0]) > r; }), dir = (s, r, q, n = 24) => { for (let v = 0; v < n; v++) { const a = rnd() * 6.283, x = s.x + cos(a) * r, z = s.z + sin(a) * r; if (livreT(x, z, q) && cavD(m, x, z) < -.7 && !m.ocupa.some(o => hypot(o.x - x, o.z - z) < o.r + 1.1)) return [x, z, atan2(s.x - x, s.z - z)]; } return null; };
    { const s = m.sala[S.get(ini)], [x, z, r] = dir(s, s.r - 1.6, 2.6, 200) || [s.x, s.z, 0]; m.saida = [x, z, r]; m.ocupa.push({ x, z, r: 2.2 }); m.chefe = [m.sala[S.get(fundo)].x, m.sala[S.get(fundo)].z]; m.ini0 = [lerp(x, s.x, .55), lerp(z, s.z, .55), r]; }
    m.tocha = []; m.bau = []; m.sala.forEach((s, q) => { const e = s.d / m.fundo;
      for (let k = 0, n = s.c ? 5 : q === S.get(ini) ? 3 : e > .75 ? 1 : 2, v = 0; k < n && v < 60; v++) { const a = rnd() * 6.283; let r = s.r * .6; while (cavD(m, s.x + cos(a) * r, s.z + sin(a) * r) < -.35 && r < 14) r += .2; const x = s.x + cos(a) * r, z = s.z + sin(a) * r; if (r > s.r + 1.2 || !livreT(x, z, 2.7) || m.tocha.some(t => hypot(t[0] - x, t[1] - z) < 4.5)) continue; m.tocha.push([x, z, atan2(s.x - x, s.z - z)]); k++; }
      for (let k = s.c ? 3 : s.f ? 2 : s.d > 1 && rnd() < .45 ? 1 : 0; k--;) { const l = dir(s, s.r * (.55 + .2 * rnd()), 1.9, 60); if (l) { m.bau.push([...l, q]); m.ocupa.push({ x: l[0], z: l[1], r: 1 }); } }
      for (let k = q === S.get(ini) ? 0 : 1 + floor(rnd() * 3); k--;) { const tipo = e > .65 && rnd() < .4 ? 'obsidiana' : e > .35 && rnd() < .4 ? 'ouro' : rnd() < .55 ? 'ferro' : rnd() < .5 ? 'cristal' : 'rocha', g = tipo === 'cristal' ? .8 + rnd() * .7 : .75 + rnd() * .35, l = dir(s, s.r * (.72 + .16 * rnd()), 2.5, 40); if (!l) continue; const [x, z] = l; m.ocupa.push({ x, z, r: .9 }); m.plantas.push({ idx: m.plantas.length, tipo, x, z, y: altM(m, x, z) - .05, ry: rnd() * 6.283, s: g, r: .82 * g }); }
    });
  }
  // CAVERNA: as duas últimas pedras de ouro ou obsidiana viram diamante (dono, 30/12)
  const daDiamante = m => { let n = 2; for (let k = m.plantas.length - 1; k >= 0 && n; k--) if (m.plantas[k].tipo === 'ouro' || m.plantas[k].tipo === 'obsidiana') { m.plantas[k].tipo = 'diamante'; n--; } };
  // distância até a parede da caverna: negativa no vão, positiva dentro da pedra. veCava: dá para ver de um ponto ao outro?
  function cavD(m, x, z) { const gx = (x - m.x0) / CEL, gz = (z - m.x0) / CEL, i = floor(gx), j = floor(gz), n = m.N; if (i < 0 || j < 0 || i >= n - 1 || j >= n - 1) return 9; const u = gx - i, v = gz - j, D = m.D, q = j * n + i; return lerp(lerp(D[q], D[q + 1], u), lerp(D[q + n], D[q + n + 1], u), v); }
  function veCava(m, a, b, c, d) { const l = hypot(c - a, d - b), n = ceil(l / .8); for (let k = 1; k < n; k++) if (cavD(m, lerp(a, c, k / n), lerp(b, d, k / n)) > -.05) return false; return true; }
  function monta(m, i) {
    if (m.cava) return escava(m, i);
    m.i = i; const h = ceil(m.r * 1.75 / CEL); m.N = 2 * h + 1; m.x0 = -h * CEL; m.H = new Float32Array(m.N * m.N); m.topo = 0;
    for (let j = 0; j < m.N; j++) for (let k = 0; k < m.N; k++) { const v = bruta(m, m.x0 + k * CEL, m.x0 + j * CEL); m.H[j * m.N + k] = v; if (v > m.topo) m.topo = v; }
    const velho = m.casa ? { ...m, H: m.H.slice() } : m;      // velho: o relevo de antes, que ainda diz onde ficam o píer e as plantas
    m.obst = []; m.ocupa = []; let ch = m, R = m.r;      // ch: o chão em que as plantas são sorteadas
    if (m.casa) {
      const beira = c => { let z = 0; while (altM(c, 0, z) > .55) z -= .5; return z; }, zp = beira(velho); m.topo = 0; for (let q = 0; q < m.H.length; q++) { const h = m.H[q]; if (h > 0) m.H[q] = lisa(m, m.x0 + q % m.N * CEL, m.x0 + floor(q / m.N) * CEL, h); if (m.H[q] > m.topo) m.topo = m.H[q]; } m.pier = { z0: zp - 11, z1: zp + 2.5, w: 1.35, y: 1.02 };
      ch = { ...m, H: new Float32Array(m.N * m.N) }; R = m.r0; for (let j = 0; j < m.N; j++) for (let k = 0; k < m.N; k++) ch.H[j * m.N + k] = bruta(m, m.x0 + k * CEL, m.x0 + j * CEL, 1); const z = beira(ch);
      for (const k in FIX) m.ocupa.push({ x: FIX[k][0], z: FIX[k][1], r: k == 'farol' ? 4.5 : 3.4 }); m.ocupa.push({ x: 0, z, r: 6 }, { x: 0, z: z + 7, r: 3.5 });
    }
    const o = OBST[m.id]; if (o) for (const [cx, cz, r] of o[3]) { const x = o[0] + cx * cos(o[2]) + cz * sin(o[2]), z = o[1] - cx * sin(o[2]) + cz * cos(o[2]); m.obst.push({ x, z, r }); m.ocupa.push({ x, z, r: r + 1.2 }); }
    if (m.boca) { const [x, z] = m.boca; m.obst.push({ x: x - 2.35, z: z + .1, r: 1.05 }, { x: x + 2.35, z: z + .1, r: 1.05 }, { x, z: z - 2.6, r: 1.9 }); m.ocupa.push({ x: 0, z: 0, r: 9.5 }, { x: 0, z: 12, r: 5 }, { x: 0, z: 20, r: 5 }); }
    m.plantas = []; const rnd = sorteio(m.s * 7919);
    for (const [tipo, n, [h0, h1], [e0, e1], raio, esp, inc] of m.pl) {
      let feitas = 0; for (let q = 0; q < n * 40 && feitas < n; q++) {
        const a = rnd() * 6.283, d = sqrt(rnd()) * R * 1.1, ry = rnd() * 6.283, e = e0 + rnd() * (e1 - e0), x = cos(a) * d, z = sin(a) * d, y = altM(ch, x, z), sl = max(abs(altM(ch, x + .8, z) - y), abs(altM(ch, x, z + .8) - y));
        if (!(y > h0 && y < h1 && sl < (inc || .75)) || lavaM(m, x, z) || lavaM(m, x + 1.5, z) || lavaM(m, x, z + 1.5) || lavaM(m, x - 1.5, z) || lavaM(m, x, z - 1.5)) continue;
        if (m.ocupa.some(o => hypot(o.x - x, o.z - z) < o.r + esp)) continue; m.ocupa.push({ x, z, r: esp * .7 });
        m.plantas.push({ idx: m.plantas.length, tipo, x, z, y: y - .05, ry, s: e, r: raio * e }); feitas++;
      }
    }
    if (m.r0) for (const p of m.plantas) { const a = atan2(p.z, p.x), d = hypot(p.x, p.z), n = d + MAIS0(m, a); if ((p.tipo === 'palma' || p.tipo === 'rocha') && costa0(m, a) - d < 8.5) { p.x = cos(a) * n; p.z = sin(a) * n; } p.y = altM(m, p.x, p.z) - .05; }
    if (m.g) maisPlantas(m, velho);
  }
  // o que nasce na parte nova da ilha compartilhada. Vai no fim da lista: o número das outras plantas não muda
  function maisPlantas(m, velho) {
    const rnd = sorteio(m.s * 7919 + 101 * m.g), g = m.g; if (g > 1) for (const p of grande(m.base, g - 1).plantas.slice(m.plantas.length)) m.plantas.push({ ...p, y: p.z < -300 ? -30 : altM(m, p.x, p.z) - .05 });
    for (const [tipo, n, e0, e1, raio] of [['palma', 8, .85, 1.2, .42], ['rocha', 5, .6, 1.1, 1.05], ['arbusto', 6, .9, 1.2, .6], ['graveto', 5, .9, 1.2, .3], ['pedrinha', 5, .85, 1.25, .3]]) {
      let q = 0; for (let k = 0; k < n * 60 && q < n; k++) { const a = rnd() * 6.283, u = rnd(), ry = rnd() * 6.283, e = e0 + rnd() * (e1 - e0), E1 = CRESCE_G({ ...m, g }, a), E0 = CRESCE_G({ ...m, g: g - 1 }, a), d = costa0(m, a) + MAIS0(m, a) + lerp(E0, E1, u) - 2.2, x = cos(a) * d, z = sin(a) * d, y = altM(m, x, z); if (E1 - E0 < 2.5 || altM(velho, x, z) < .5 || m.plantas.some(p => hypot(p.x - x, p.z - z) < p.r + raio * e + 1.3)) continue; m.plantas.push({ idx: m.plantas.length, tipo, x, z, y: y - .05, ry, s: e, r: raio * e, g }); q++; }
      for (; q < n; q++) m.plantas.push({ idx: m.plantas.length, tipo, x: 0, z: -400, y: -30, ry: 0, s: .001, r: .01, g });      // sem lugar: fica fora do mapa, para a conta de cada tamanho bater
    }
  }
  MOLDES.forEach(monta); MOLDES.forEach(m => { if (m.cava) daDiamante(m); });
  /* o minério vai pela dificuldade da ilha do tesouro (dono, 30/12): fácil 8 pedras de cobre, média 5 de ferro, difícil 3 de ouro, muito difícil 2 de diamante. As pedras de minério que sobram no molde viram pedra comum,
     então o lugar e o número de cada planta não mudam. A obsidiana continua só nas ilhas de vulcão. mina(m, df): a mesma ilha com os minérios daquela dificuldade, sempre o mesmo objeto */
  const MINA = [['cobre', 8], ['ferro', 5], ['ouro', 3], ['diamante', 2]], MINERIO = new Set(MINA.map(e => e[0])), MINAS = new Map();
  function mina(m, df) {
    if (!m || !m.T || m.ev || m.cava || !MINA[df]) return m; const k = m.i * 4 + df; let v = MINAS.get(k); if (v) return v;
    const [t, n] = MINA[df], fica = new Set(m.plantas.filter(p => MINERIO.has(p.tipo)).sort((a, b) => hash(a.x, a.z) - hash(b.x, b.z)).slice(0, n).map(p => p.idx)), resto = m.b === 'vulcao' ? 'negra' : 'rocha';
    v = { ...m, plantas: m.plantas.map(p => MINERIO.has(p.tipo) ? { ...p, tipo: fica.has(p.idx) ? t : resto } : p) }; MINAS.set(k, v); return v;
  }
  /* a mesma ilha de casa, maior. i: qual dos moldes; g: quantas pessoas a mais moram nela. Feita só quando alguém precisa */
  const GRANDE = new Map(); function grande(i, g) { const b = MOLDES[i]; if (!g || !b || !b.casa) return b; g = min(3, g); const k = i * 4 + g; let m = GRANDE.get(k); if (!m) { m = { id: b.id, casa: true, r: 44 + g * 9, r0: b.r0, s: b.s, b: b.b, pl: b.pl, g, base: i }; monta(m, 100 + k); GRANDE.set(k, m); } return m; }
  const caixaOk = (m, x, z) => { const h = altM(m, x, z); return h > (m.fo ? 1 : 1.3) && h < (m.hx || 6.5) && abs(altM(m, x + 1, z) - h) < .6 && abs(altM(m, x, z + 1) - h) < .6 && !lavaM(m, x, z) && !lavaM(m, x + 2, z) && !lavaM(m, x, z + 2) && !lavaM(m, x - 2, z) && !lavaM(m, x, z - 2); };
  function lugarCaixa(m, outras, rnd) { for (let q = 0; q < 900; q++) { const a = rnd() * 6.283, d = sqrt(rnd()) * m.r * .85, x = cos(a) * d, z = sin(a) * d; if (caixaOk(m, x, z) && !m.ocupa.some(o => hypot(o.x - x, o.z - z) < o.r + .7) && !outras.some(c => hypot(c.x - x, c.z - z) < 9)) return [x, z]; } return [m.r * .5, 0]; }

  /* ── desenho do mar: 20 ilhas de jogadores em dois anéis (8 por dentro, 12 por fora) e 24 tesouros espalhados entre elas ── */
  // lugares 0 a 7: anel de dentro; 8 a 19: anel de fora; 20 em diante: tesouros. Todo múltiplo de 5 m (o fundo do mar depende disso, veja assa em jogo.js).
  // Entre ilhas de jogadores vizinhas são uns 355 a 375 m (antes de 24/12, 245); de qualquer uma ao tesouro mais perto, uns 200 m, como sempre foi. A rota do Navio Mercante passa a mais de 130 m de todas.
  // Feito por espalha.js: quatro quartos quase iguais (o sorteio dos tesouros gira de um para o outro)
  const CASAS = 20, DENTRO = 8, VIZINHO = 540, LUGARES = [
    [640, 25], [375, 395], [-95, 525], [-510, 375], [-505, -75], [-390, -510], [50, -620], [420, -370],
    [1025, 240], [800, 645], [360, 840], [-95, 1020], [-525, 825], [-975, 360], [-975, -130], [-830, -600], [-345, -960], [110, -1060], [500, -830], [875, -380],
    [345, 140], [-300, 210], [-305, -250], [175, -340],
    [495, 640], [680, -230], [875, 25], [705, 410], [1030, 505], [-745, 475], [-5, 750], [155, 990], [-300, 680], [-760, 900],
    [-530, -725], [-660, 110], [-900, 105], [-910, -370], [-1080, -695], [655, -495], [-145, -800], [-130, -1070], [240, -820], [670, -1010],
    [845, 895], [-1205, 120], [-420, -1275], [1095, -210], [1410, 1410], [-1410, -1410]], EVENTOS = 44, CAVAS = 48;      // CAVAS em diante: as cavernas, nos cantos do mapa, fora do mar redondo (ninguém chega de barco)
       // de EVENTOS em diante: lugares vazios onde surgem as ilhas de evento. VIZINHO: até que distância duas ilhas de jogador são vizinhas
  // qual tesouro vai em cada lugar, sempre o mesmo em todo mar: 0 Mata, 1 Naufrágio, 2 Gelada, 3 Vulcão; iguais longe um do outro. DIF_T é a dificuldade do lugar (veja DIFS).
  // Toda ilha de jogador tem uma fácil a uns 290 m (a pior, 396 m); as médias ficam no meio do mar e as muito difíceis nas pontas
  const TIPO_T = [3, 2, 3, 2, 1, 1, 2, 0, 3, 0, 0, 2, 1, 3, 0, 1, 3, 1, 2, 0, 1, 3, 0, 2], DIF_T = [1, 1, 1, 1, 0, 0, 2, 0, 3, 0, 1, 2, 0, 3, 0, 0, 2, 2, 3, 2, 1, 2, 0, 3], tesouros = () => TIPO_T.map(k => TESOUROS[k]);
  // a dificuldade é da ilha, não de quem chega: [nome, nível dos bichos e das caixas]. As de evento são todas do nível EV_NV. maisGente: quantos bichos a mais, de n, quando g pessoas estão na ilha (conta até 4)
  const DIFS = [['fácil', 1], ['média', 4], ['difícil', 9], ['muito difícil', 15]], EV_NV = 8, difIlha = i => DIF_T[i - CASAS] ?? -1, nvIlha = i => i >= EVENTOS ? EV_NV : (DIFS[difIlha(i)] || DIFS[0])[1], maisGente = (n, g) => Math.round(n * .33 * (min(4, max(1, g || 1)) - 1));
  /* o sorteio (28/12, pedido do dono): quando a maré cobre uma ilha do tesouro, a que volta é outra. l: [[molde, dificuldade], …] de todas as ilhas do tesouro agora; q: qual delas (0 a primeira). Devolve [molde, dificuldade].
     A ilha fácil que fica perto de cada jogador continua fácil. De cada família (os recursos das quatro de sempre) ficam sempre pelo menos MIN_FAM no mar, e a mesma ilha não volta no mesmo lugar nem fica ao lado de uma igual */
  const SORTE = MOLDES.filter(m => m.T && !m.ev && !m.cava && !m.boca), MIN_FAM = 3, ABISMO = MOLDES.findIndex(m => m.boca), CAVERNAS = MOLDES.filter(m => m.cava).map(m => m.i), naCava = (x, z) => LUGARES.findIndex((l, i) => i >= CAVAS && abs(x - l[0]) < 80 && abs(z - l[1]) < 80);      // a Ilha do Abismo tem regra própria (servidor/caverna.js)
  function sorteiaIlha(l, q, rnd = Math.random) {
    const facil = DIF_T[q] === 0, eu = l[q][0], [X, Z] = LUGARES[CASAS + q], viz = l.map((e, i) => [e[0], hypot(LUGARES[CASAS + i][0] - X, LUGARES[CASAS + i][1] - Z), i]).filter(e => e[2] !== q).sort((a, b) => a[1] - b[1]).slice(0, 3).map(e => e[0]), nf = {}; l.forEach((e, i) => { if (i !== q) { const f = famDe(MOLDES[e[0]]); nf[f] = (nf[f] || 0) + 1; } });
    const falta = TESOUROS.map(k => MOLDES[k].id).filter(f => (nf[f] || 0) < MIN_FAM), serve = m => !facil || famDe(m) !== 'vulcao'; let c = SORTE.filter(m => m.i !== eu && serve(m) && (!falta.length || falta.includes(famDe(m)))); if (!c.length) c = SORTE.filter(m => m.i !== eu && serve(m)); const s = c.filter(m => !viz.includes(m.i)); if (s.length) c = s;
    const w = c.map(m => 1 / (1 + l.filter(e => e[0] === m.i).length)); let r = rnd() * w.reduce((a, b) => a + b, 0), k = 0; while (k < c.length - 1 && (r -= w[k]) > 0) k++; const v = rnd(); return [c[k].i, facil ? 0 : v < .4 ? 1 : v < .74 ? 2 : 3];
  }
  // onde a jangada fica parada, a partir do centro da ilha
  const VAGAS = [[0, -3.7], [4.6, 1], [-4.6, 1], [4.6, 7], [-4.6, 7], [4.7, -5], [-4.7, -5]];

  /* ── casa montada por peças, em uma grade de 3 m presa à ilha. O mesmo cálculo vale no navegador e no servidor ──
     peça: [tipo, i, j, r, altura]. p piso e t telhado ocupam a célula (i,j); w parede, d porta e j janela ficam na borda dela:
     r 0 = borda que corre em x, no começo da célula em z; r 1 = borda que corre em z, no começo da célula em x.
     Dois números a mais, só quando precisa: [..., nível do material (1 a 4), andar (0 é o térreo)]. e escada ocupa a célula: sobe do andar dela para o de cima, na direção r (0 +z, 1 +x, 2 -z, 3 -x).
     Na chave, o andar de cima leva ^andar. Quem procura sem dizer o andar acha o térreo */
  const LADO = 3, ALTURA = 3.2, ANDAR = 3.22, ANDARES = 3, MAX_PECAS = 800, andarDe = p => p[6] | 0, nvPeca = p => p[5] || 1, suf = a => a > 0 ? '^' + a : '', DEVOLVE_BAU = { madeira: 6 };
  const PECAS = { p: { n: 'Piso', c: { madeira: 2 } }, w: { n: 'Parede', c: { madeira: 2 } }, d: { n: 'Porta', c: { madeira: 2, fibra: 1 } }, j: { n: 'Janela', c: { madeira: 2, fibra: 1 } }, t: { n: 'Telhado', c: { madeira: 1, fibra: 2 } }, e: { n: 'Escada', c: { madeira: 6 } } };
  /* materiais da casa, por nível: x é quantas vezes a vida aumenta (parede: 300, 600, 1200 e 2000). Cada peça tem o seu nível, e subir de nível devolve o material antigo */
  const MATERIAL = [null, { n: 'Troncos', x: 1 }, { n: 'Tábuas', x: 2 }, { n: 'Pedra', x: 4 }, { n: 'Bordo e pedra', x: 20 / 3 }, { n: 'Celeiro', x: 2 }];
  /* cocho: quanto cada coisa rende de comida (na ordem em que sai da mochila), quanto cabe de cada lado, quanto vale um gole do cantil, e de quantos em quantos segundos cada animal do celeiro come 1 e bebe 1 */
  const RACAO = { fibra: 1, coco: 2, fruta: 2, cenoura: 3, batata: 3, milho: 4, mandioca: 4, melancia: 4, abobora: 6 }, COCHO = { cabe: 200, gole: 10, T: 600, vez: 10 };
  /* pasto (servidor/pasto.js). fome: segundos até a fome ou a sede do animal zerar; vida: daí até morrer; sara: quanto leva para a vida voltar; cheia: quanto da fome um quadrado cheio de grama mata; racao: quanto vale 1 de comida ou água do cocho;
     volta: segundos de chuva forte para a grama crescer do zero; rega: com a água do tanque; enche e seca: as poças; cocho: segundos de chuva para encher o lado da água; poca e tanque: quantos goles cabem (nas poças da ilha toda); q: lado do quadrado, em metros */
  const PASTO = { fome: 10800, vida: 10800, sara: 7200, cheia: 30, racao: 12, volta: 7200, rega: 5400, enche: 240, seca: 5400, cocho: 3600, poca: 480, tanque: 150, q: 3,
    balde: 60, raio: 3.2,      // o balde do tanque: quanta água põe no cocho, e até onde molha quando é jogado
    molha: 180, secaA: 3600, morreA: 18000,
    muitos: [6, .05, 2], mata: [30, .02, 2], arvore: 4800 };      // árvore plantada. molha: segundos de chuva até a terra encher de água; secaA: até secar; morreA: seca de vez, até morrer; arvore: segundos crescendo que gastam um quadrado cheio de solo. muitos e mata: [a partir de quantos animais ou árvores tudo gasta mais rápido, quanto a mais cada um, até quantas vezes]
  const quadPasto = (x, z) => (floor(x / PASTO.q) + 40) * 81 + floor(z / PASTO.q) + 40, celPasto = k => [(floor(k / 81) - 39.5) * PASTO.q, (k % 81 - 39.5) * PASTO.q];
  // o celeiro montado com peças de casa ficou no ar por meia hora em 24/12 e saiu: contas.js devolve o que foi gasto nele (material 5, CELEIRO)
  const CELEIRO = 5, ehCel = p => p[5] === CELEIRO;
  const CUSTO_NV = { 2: { p: { tabua: 3 }, w: { tabua: 4 }, d: { tabua: 4, prego: 2 }, j: { tabua: 4, prego: 2 }, t: { tabua: 3 }, e: { tabua: 6, prego: 4 } }, 3: { p: { bloco: 4 }, w: { bloco: 6, barra: 1 }, d: { bloco: 5, barra: 1, tabua: 2 }, j: { bloco: 5, barra: 1, tabua: 1 }, t: { tabua: 5, prego: 4 }, e: { bloco: 8, barra: 1 } }, 4: { p: { tbordo: 3 }, w: { tbordo: 4, bloco: 4, aco: 1 }, d: { tbordo: 4, bloco: 3, aco: 1 }, j: { tbordo: 4, bloco: 3, aco: 1 }, t: { bloco: 4, tbordo: 1, prego: 4 }, e: { tbordo: 6, aco: 1 } }, 5: { p: { madeira: 1, fibra: 2 }, w: { tabua: 3, prego: 1 }, d: { tabua: 4, prego: 2 }, j: { tabua: 3, prego: 1 }, t: { tabua: 2, fibra: 2 }, e: { tabua: 5, prego: 2 } } };
  const custoPeca = (t, nv = 1) => nv > 1 ? CUSTO_NV[nv][t] : PECAS[t].c, vidaPeca = p => VIDA[p[0]] * MATERIAL[nvPeca(p)].x;
  /* vida das peças que os piratas quebram. dn: peças machucadas (chave -> % que resta); qb: peças quebradas. conserto: quanto custa arrumar tudo.
     estrago: em que estágio a peça está (0 inteira, 1 rachada, 2 com buracos, 3 quase caindo). O desenho muda por estágio (larGeo, em jogo.js) */
  // dano em bicho e em gente de cada arma de mão. Sem dizer qual (ou sem ter), vale a melhor que a pessoa tem
  const DANO = { enxada: [16, 11], pa: [16, 11], espada: [60, 36], lanca: [40, 28], machado: [22, 16], picareta: [18, 13], soco: [12, 8] }, armaDe = (f, w) => w === 'soco' || (DANO[w] || w === 'especial') && f[w] ? w : f.especial ? 'especial' : f.espada ? 'espada' : f.lanca ? 'lanca' : f.machado ? 'machado' : 'soco',
    comBn = (f, a, d) => { const k = 1 + (bonusV(f, a, 'd') + (conjunto(f) === 'diamante' ? 10 : 0)) / 100; return k > 1 ? [Math.round(d[0] * k), Math.round(d[1] * k)] : d; }, danoDe = (f, w) => { const a = armaDe(f, w); return comBn(f, a, comMel(melDe(f, a), a === 'especial' ? ESPEC[f.especial].d : a === 'espada' && f.espada2 ? [95, 46] : a === 'machado' && f.machado2 ? [30, 21] : DANO[a])); }, tempoA = (f, w) => { const a = armaDe(f, w); return (a === 'especial' ? ESPEC[f.especial].t : .54) / (1 + bonusV(f, a, 'a') / 100); }, esperaArco = f => ARCO.espera / (1 + bonusV(f, 'arco', 'a') / 100), alcA = (f, w) => armaDe(f, w) === 'especial' ? ESPEC[f.especial].al || 0 : 0, alcArco = f => f.arcoal ? 42 : ARCO.alcance, danoFle = (f, mira) => comBn(f, 'arco', comMel(melDe(f, 'arco'), (d => f.arcoal ? d.map(v => Math.round(v * 1.15)) : d)(mira ? ARCO.mira : ARCO.auto))), erraArco = d => .10 + .42 * Math.max(0, Math.min(1, (d - 6) / 24));      // erraArco: chance de o tiro automático errar, de 10% de perto a 52% a 30 m. danoFle: [em bicho, em gente]
  const VIDA = { w: 300, j: 220, d: 180 }, estrago = h => !(h < 100) ? 0 : h > 66 ? 1 : h > 33 ? 2 : 3;
  // cerca: vida de cada lado (0 frente, 1 direita, 2 fundo, 3 esquerda), por nível. cq: % que resta de cada um; furos: os lados caídos, em bits
  const VCERCA = [0, 140, 210], furos = cq => cq ? cq.reduce((s, h, i) => h > 0 ? s : s | 1 << i, 0) : 0, estCerca = h => !(h < 100) ? 0 : h > 66 ? 1 : h > 33 ? 2 : h > 0 ? 3 : 4;
  const consertoCerca = (nv, h) => { const f = 1 - h / 100, c = {}; if (f > 0) { c.madeira = ceil((nv > 1 ? 8 : 5) * f); c.fibra = ceil(2 * f); } return c; };
  function conserto(dn, qb, cq, nv, mc) { if (cq) { const c = conserto(dn, qb, null, 0, mc); for (const h of cq) { const q = consertoCerca(nv, h); for (const k in q) c[k] = (c[k] || 0) + q[k]; } return c; }
    const c = {}; for (const k in dn) { const p = mc && mc.get(k), v = p && nvPeca(p) > 1 ? custoPeca(p[0], nvPeca(p)) : { madeira: 2 }, i = Object.keys(v)[0]; c[i] = (c[i] || 0) + ceil(v[i] * (1 - dn[k] / 100)); } for (const p of qb || []) { const v = custoPeca(p[0], nvPeca(p)); for (const k in v) c[k] = (c[k] || 0) + v[k]; } return c; }
  const naBorda = t => t == 'w' || t == 'd' || t == 'j', chavePeca = (t, i, j, r, y, nv, a) => (naBorda(t) ? 'w' + i + ',' + j + ',' + r : t + i + ',' + j) + suf(a);
  const mapaCasa = l => new Map((l || []).map(p => [chavePeca(...p), p]));
  const bordasDe = (i, j) => [[i, j, 0], [i, j + 1, 0], [i, j, 1], [i + 1, j, 1]], ladosDe = (i, j, r) => r ? [[i, j], [i - 1, j]] : [[i, j], [i, j - 1]], vizinhas = (i, j) => [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]];
  /* objetos da ilha. Tamanho a partir do meio: l para cada lado, f para a frente, t para trás; q: folga até plantas; p: folga até um piso novo; solta: não encosta em parede.
     O dono muda de lugar o baú (conta.bp), a bancada, a fogueira e o coletor (conta.mv); sem isso valem os lugares de fábrica (PADRAO: x, z e giro) */
  const MOVEL = { bau: { n: 'Baú', l: .66, f: .53, t: .47, q: .7 }, mesa: { bit: 16, n: 'Bancada', l: 1.17, f: .47, t: .5, q: 1, p: 1.4 }, forja: { bit: 16384, n: 'Forja', l: .62, f: .56, t: .52, q: .9, p: 1.3 }, fogueira: { bit: 1, n: 'Fogueira', l: 1, f: 1, t: 1, q: .9, p: 1.2, solta: 1 }, chuva: { bit: 4, n: 'Coletor de chuva', l: 1.72, f: 1.72, t: 1.72, q: 1.3, p: 1.5 }, carp: { bit: 32768, n: 'Bancada de carpinteiro', l: 1.15, f: .75, t: .6, q: 1, p: 1.4 }, pedr: { bit: 65536, n: 'Bancada de pedra', l: 1.15, f: .75, t: .6, q: 1, p: 1.4 }, farol: { bit: 8, n: 'Farol', l: 2.6, f: 2.6, t: 2.6, q: 3, p: 3, solta: 1 }, cocho: { bit: 33554432, n: 'Cocho', l: 1.08, f: .45, t: .42, q: .7, p: 1.1 }, cercado: { bit: 4096, n: 'Cercado', l: 3, f: 3, t: 3, q: 3, p: 3, solta: 1 } };
  const PADRAO = { mesa: [...MESA, -.5], forja: [MESA[0] + 1.62 * cos(.5), MESA[1] + 1.62 * Math.sin(.5), -.5], fogueira: [...FIX.fogueira, 0], chuva: [...FIX.chuva, 0], carp: [11, -4.5, -.5], pedr: [12.5, -8, -.5], farol: [...FIX.farol, 0], cocho: [16, 6, 0], cercado: [10, 13, PI] }, OBJETOS = Object.keys(PADRAO), lugarDe = (mv, k) => mv && mv[k] || PADRAO[k];
  /* farol, por nível. O 1 é maciço; do 2 em diante dá para entrar e subir.
     B: raio da base (o chão de dentro fica na altura dela). Ri, Re: raio por dentro e por fora da parede. voltas x passo = H, a altura do piso de cima.
     Rg: até onde vai a sacada (sac: meia largura dela, só na frente; sem isso ela dá a volta toda). luz: altura da lâmpada.
     cf: as colunas de pedra encostadas por fora (torreP, em jogo.js): quantas, meia largura, quanto saem da parede e a altura.
     vigia: até que distância da ilha ele mostra os inimigos ao dono (`vigia`, no servidor) */
  const FAROL = [null, { l: 2.6, f: 2.6, t: 2.6, q: 3, p: 3, luz: 10.6, vigia: 80 },
    { l: 3.2, f: 4.2, t: 3.2, q: 3.6, p: 3.4, B: 3.2, Ri: 2.1, Re: 2.45, voltas: 1.7, passo: 3.2, H: 5.44, Rg: 4, sac: 1.7, luz: 11.4, vigia: 270 },
    { l: 3.8, f: 4.8, t: 3.8, q: 4.2, p: 4, B: 3.8, Ri: 2.4, Re: 2.8, voltas: 4.7, passo: 3.2, H: 15.04, Rg: 4.2, luz: 16.9, vigia: 750 },
    { l: 4.2, f: 5.2, t: 4.2, q: 4.6, p: 4.4, B: 4.2, Ri: 2.6, Re: 3.1, voltas: 6.7, passo: 3.2, H: 21.44, Rg: 4.7, luz: 23.3, vigia: 1375, cf: [5, .37, .66, 4.4] },
    { l: 4.7, f: 5.7, t: 4.7, q: 5.1, p: 4.9, B: 4.7, Ri: 2.9, Re: 3.45, voltas: 8.7, passo: 3.2, H: 27.84, Rg: 5.2, luz: 29.7, vigia: 3000, cf: [7, .43, .82, 6.4] }];
  const nvFarol = f => f < 0 ? 1 : !(f & 8) ? 0 : f & 256 ? 5 : f & 128 ? 4 : f & 64 ? 3 : f & 32 ? 2 : 1, NV = { farol: 1, farol2: 2, farol3: 3, farol4: 4, farol5: 5 };
  // cercado, por nível: meia largura (l) e meio comprimento (f, t). A porteira fica no meio da frente (+z), com PORTEIRA de meia largura
  const CERCA = [null, { l: 3, f: 3, t: 3, q: 3, p: 3 }, { l: 4.2, f: 3.9, t: 3.9, q: 4.2, p: 4.2 }], PORTEIRA = .8, nvCerca = f => f < 0 ? 0 : f & 8192 ? 2 : f & 4096 ? 1 : 0;
  // o que tem nível e lugar: de qual objeto é a obra e qual nível ela dá. nvDe: em que nível está
  const NIV = { cocho: ['cocho', 1], cercado: ['cercado', 1], cercado2: ['cercado', 2] }; for (const k in NV) NIV[k] = ['farol', NV[k]]; const nvDe = (k, f) => k == 'farol' ? nvFarol(f) : k == 'cercado' ? nvCerca(f) : 1;
  // degrau de fora: altura e fundo. INI: ângulo em que a escada começa (0 é a porta). PLAT: que fração da volta tem piso lá em cima. VAO: meia porta. EIXO: a coluna do meio
  const ESPELHO = .3, PISADA = .42, INI = .6, PLAT = .4, VAO = .7, EIXO = .28, ABRE = 1.16, volta = v => v - floor(v);
  const praFarol = ([x, z, r], X, Z) => { const s = Math.sin(r), c = cos(r), a = X - x, b = Z - z; return [a * c - b * s, a * s + b * c]; }, doFarol = ([x, z, r], a, b) => { const s = Math.sin(r), c = cos(r); return [x + a * c + b * s, z + b * c - a * s]; };
  /* coisas que a pessoa põe na ilha, quantas quiser até max (servidor/horta.js). l, f, t: meia largura, frente e trás; q e p: folga para plantas e para o piso da casa; c: do que é feita; horta: dá para plantar nela */
  /* limites por ilha (os de construir foram aumentados a pedido do dono em 30/12): os números daqui valem para um morador. Na terra arada, nas árvores e nos animais dobram a cada novo (30, 60, 120, 240); na casa e no que tem mais: 1, cada novo soma metade. Quando alguém sai, voltam ao de antes e o que passou sai da ilha (cortaExtra, em servidor/morar.js). gt: quantos moram. As camas não dobram: são uma por morador */
  const GENTE = 4, limDe = (n, gt = 1) => n * 2 ** (min(GENTE, Math.max(1, gt | 0)) - 1), maxDe = (k, gt) => COISAS[k].fixo || COISAS[k].cama || COISAS[k].um || COISAS[k].big || COISAS[k].de ? COISAS[k].max : COISAS[k].mais ? limMais(COISAS[k].max, gt) : limDe(COISAS[k].max, gt), limMais = (n, gt = 1) => Math.round(n * (1 + .5 * (min(GENTE, Math.max(1, gt | 0)) - 1))), pecasMax = gt => min(1600, limMais(MAX_PECAS, gt)), limBaus = () => BAUS;
  const OFMAX = 2, todasDe = (mv, tem, co, k) => [...(tem ? [[0, ...lugarDe(mv, k)]] : []), ...(co || []).filter(o => COISAS[o.k].de === k).map(o => [o.id, o.x, o.z, o.r, o.a | 0])];      // todasDe: onde estão todas as bancadas ou forjas da ilha: [[id (0 a primeira), x, z, giro, andar], …]
  const COISAS = {      // o canteiro de madeira saiu do jogo em 25/12: contas.js troca cada um por terra arada, no mesmo lugar
    arado: { n: 'Terra arada', g: 'horta', l: 1.15, f: .8, t: .8, q: 1.1, p: .9, c: {}, max: 30, horta: 1, rap: 1 },
    // tanque: enche: segundos de chuva forte para encher; gole: quanto gasta para regar uma planta ou matar a sede; rg: até onde rega; col: não dá para atravessar; ceu: não vai embaixo de telhado
    tanque: { n: 'Tanque de chuva', g: 'horta', l: .95, f: 1, t: 1.4, q: 1.5, p: 1.3, c: { madeira: 12, fibra: 6, metal: 4, pano: 2 }, max: 14, mais: 1, rg: 5.5, gole: 1 / 40, enche: 1200, col: .82, ceu: 1 },
    // cerca (1) e porteira (2): peças soltas na terra, em qualquer ângulo. g de cada uma é o comprimento, em metros
    cerca: { n: 'Cerca', g: 'cerca', l: 1.5, f: .1, t: .1, q: .3, p: .3, c: { madeira: 3, fibra: 1 }, max: 250, mais: 1, cerca: 1, vai: [.8, 4.3] },
    porteira: { n: 'Porteira', g: 'cerca', l: 1, f: .1, t: .1, q: .4, p: .4, c: { madeira: 5, fibra: 2 }, max: 30, mais: 1, cerca: 2, vai: [1.6, 2.6] },
    // cama: dentro de casa, no térreo e embaixo de telhado. A cabeceira fica em -z. Quem cai acorda do lado dela (ladoCama)
    cama: { n: 'Cama', g: 'casa', l: .6, f: 1.1, t: 1.1, q: 1.2, p: .9, c: { tabua: 10, pano: 4, prego: 6 }, max: 4, cama: 1 },
    // mais baús além do primeiro (c.bp). Cada um guarda as suas coisas (servidor/baus.js), e para fabricar vale o que há em todos
    bau2: { n: 'Baú', g: 'casa', l: .66, f: .53, t: .47, q: .7, p: .6, c: { madeira: 6 }, max: 19, bau: 1 },
    // mais de uma bancada e forja: a primeira é obra (feitos e mv) e as outras são coisas da ilha. de: qual obra; of: a oficina dela, com fila própria (conta.of[id], em servidor/forno.js). Ao todo, OFMAX de cada
    ...Object.fromEntries([['mesa', ''], ['forja', 'fn'], ['carp', 'cp'], ['pedr', 'pd'], ['fogueira', 'cz']].map(([k, of]) => { const { n, l, f, t, q, p, solta } = MOVEL[k]; return [k + '2', { n, g: 'casa', l, f, t, q, p, solta, c: OBRAS[k].c, max: OFMAX - 1, de: k, of }]; })),
    // luz: ficam na terra ou no piso de casa. O lampião só acende de noite; a tocha fica sempre acesa
    lampiao: { n: 'Lampião', g: 'casa', l: .35, f: .35, t: .35, q: .5, p: .45, c: { tabua: 3, barra: 1, pano: 1 }, max: 55, mais: 1, luz: 1 },
    tocha: { n: 'Tocha', g: 'casa', l: .2, f: .2, t: .2, q: .35, p: .3, c: { madeira: 3, fibra: 3 }, max: 80, mais: 1, luz: 1 },
    // par: preso em parede lisa, do lado de dentro ou de fora (paredeDe); chao: só na terra, fora da casa
    lampPar: { n: 'Lampião de parede', g: 'casa', l: .1, f: .4, t: .02, q: .3, p: .3, c: { tabua: 2, barra: 1, pano: 1 }, max: 55, mais: 1, luz: 1, par: 1 },
    poste: { n: 'Poste de luz', g: 'casa', l: .3, f: .3, t: .3, q: .45, p: .4, c: { tabua: 6, barra: 2, pano: 1 }, max: 40, mais: 1, luz: 1, chao: 1 },
    // o nome de quem mora na ilha, um por tábua. um: só uma por ilha, more quem morar
    moradores: { n: 'Placa dos moradores', g: 'casa', l: .95, f: .3, t: .3, q: 1, p: .9, c: { madeira: 6, tabua: 6, fibra: 4 }, max: 1, um: 1 },
    // bigorna: conserta e melhora como a da forja (pertoBig, em servidor/mar.js)
    bigorna: { n: 'Bigorna', g: 'casa', l: .35, f: .35, t: .35, q: .6, p: .5, c: { barra: 5, madeira: 10 }, max: 2, big: 1 },
    // canhão de defesa (servidor/defesa.js): a frente dele, para onde atira, é +z
    canhaod: { n: 'Canhão de defesa', g: 'casa', l: 1.15, f: 1.15, t: 1.15, q: 1.7, p: 1.3, c: { bloco: 20, tabua: 20, barra: 16, aco: 8 }, max: 50, fixo: 1, chao: 1, ceu: 1, can: 1 },
    // mudas de árvore (servidor/arvores.js): plantadas viram uma árvore de verdade, na lista de plantas da ilha. muda: qual árvore (MUDA)
    ...Object.fromEntries(['palma', 'arvore', 'pinheiro', 'bordo'].map(k => ['m' + k, { n: 'Muda', g: 'horta', l: .45, f: .45, t: .45, q: 1.2, p: 1, c: {}, max: 99, ceu: 1, muda: k }])) };      // arado: feito com a enxada. rap: quantas vezes mais rápido a planta cresce ali
  /* árvores plantadas. T: segundos até ficar do tamanho certo (cresce sozinha, sem regar); r: raio do tronco; e: tamanho; ARVS: quantas por ilha; NOVAS: quantas crescendo ao mesmo tempo (30 e 10 até 30/12: sem água a muda para de crescer, e as 10 vagas ficavam presas); MUDA_V: segundos até tentar de novo na mesma árvore; MUDA_S: a chance de a pá tirar uma muda; onde: em que ilha a árvore nasce */
  const MUDA = { palma: { n: 'Palmeira', o: 'palmeira', T: 2400, r: .42, e: [.9, 1.2], onde: 'Na sua ilha, na Mata e no Naufrágio' }, arvore: { n: 'Árvore da mata', o: 'árvore da mata', T: 3000, r: .5, e: [.9, 1.35], onde: 'Na Ilha da Mata' }, pinheiro: { n: 'Pinheiro', o: 'pinheiro', T: 3000, r: .5, e: [.9, 1.3], onde: 'Na Ilha Gelada' }, bordo: { n: 'Bordo', o: 'bordo', T: 7200, r: .55, e: [1, 1.2], onde: 'Raro, na Mata e na Ilha Gelada' } }, ARVS = 120, NOVAS = 40, MUDA_V = 3600, MUDA_C = .25, NUNCA = 3e8, /* MUDA_C: a chance de a árvore derrubada deixar uma muda. voltaDe: segundos para a planta nascer de novo. Na ilha de alguém (casa), árvore não volta: só plantando; pedra e arbusto demoram 2 h (pedido do dono, 30/12) */
    voltaDe = (t, casa) => !casa || t.mao || t.pic ? t.volta : t.item === 'madeira' || t.item === 'bordo' ? NUNCA : 7200, MUDA_S = { palma: .3, arvore: .3, pinheiro: .3, bordo: .2 };
  const tempoM = ms => { const n = ceil(ms / 60000); return n > 59 ? floor(n / 60) + ' h' + (n % 60 ? ' ' + n % 60 : '') : n + ' min'; };
  /* a mesma ilha com as árvores plantadas no fim da lista de plantas. l: [{ k, x, z, r, s (tamanho), ate (ms, no relógio de quem chama) }]. bs: a ilha sem elas; pm: a posição em l; o: a própria linha de l */
  const arvoredo = (b, l) => ({ ...b, bs: b, plantas: l && l.length ? b.plantas.concat(l.map((o, n) => ({ idx: b.plantas.length + n, tipo: o.k, x: o.x, z: o.z, y: altM(b, o.x, o.z) - .05, ry: o.r, s: o.s, r: MUDA[o.k].r * o.s, pm: n, o }))) : b.plantas }), jovem = (p, ag) => !!p.o && p.o.ate > ag;
  /* baús por nível (dono, 30/12): quadrados iguais aos da mochila, PILHA de cada item em cada um. O nível 1 tem 20 quadrados, e cada nível soma 20. BAU_NV[n]: o que custa chegar no nível n; bordo e itens raros do 3 para cima.
     BAUS: quantos por ilha, more quem morar. co: as coisas da ilha; um: se o primeiro está posto. usaB: quantos quadrados os itens i ocupam, com eq equipamentos */
  const BAU_NV = [null, null, { tabua: 30, barra: 10 }, { bordo: 10, barra: 10, barrao: 5 }, { bordo: 25, aco: 10, r_meteoro: 2 }, { bordo: 50, aco: 20, r_coracao: 1 }], quadB = nv => 20 * (nv || 1), quadS = i => { let n = 0; for (const k in i) if (i[k] > 0) n += Math.ceil(i[k] / PILHA); return n; }, usaB = (i, eq = 0, s) => eq + quadS(i) + quadS(s);      // s: sementes e mudas, que também ocupam quadrado (dono, 30/12)
  const BAU_CABE = 400, BAUS = 30, nBaus = (co, um = 1) => (um ? 1 : 0) + (co || []).filter(o => o.k === 'bau2').length, cabeBau = (co, um) => BAU_CABE * nBaus(co, um), somaBau = b => ITENS.reduce((s, k) => s + (b[k] || 0), 0);
  // quanto chove agora, de 0 a 1 (t em segundos). Sai do relógio, então chove ao mesmo tempo para todos e o servidor sabe quanto choveu com a pessoa fora. DUR: segundos de cada pedaço do tempo, seco ou de chuva
  const DUR = 480, chove = s => hash(s * 3.7 + 1.3, s * .91 + 5.1) < .12, degrau = (a, b, x) => { const k = max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
  const chuvaEm = t => { const s = floor(t / DUR), k = t / DUR - s; return chove(s) ? (.6 + .4 * hash(s + 9.1, 2.3)) * degrau(0, .13, k) * degrau(1, .87, k) : 0; };
  /* calor (30/12): de dia, em parte dos pedaços sem chuva. De 0 a 1, também sai do relógio. sedeX: quantas vezes mais rápido a sede cai (cal; teto: na sombra de um telhado; agua: nadando). GASTA_CAL: a chance de o uso de ferramenta, arma e roupa valer por dois */
  const calorEm = t => { const s = floor(t / DUR), k = t / DUR - s, d = diaEm(t); return chove(s) || hash(s * 2.9 + 4.7, s * 1.3 + 8.8) >= .38 ? 0 : (.7 + .3 * hash(s + 4.4, 6.1)) * degrau(0, .12, k) * degrau(1, .88, k) * degrau(.05, .16, d) * degrau(.6, .48, d); };
  const sedeX = (cal, teto, agua) => 1 + cal * (agua ? 0 : teto ? .4 : 1.5), GASTA_CAL = .5;
  /* tempestade no mar aberto (servidor/tempestade.js decide; a página desenha com a mesma força). Em segundos: av de aviso, ch com o mar bravo, fim para acalmar; c: uma por pedaço do relógio, com a hora sorteada em até 35% dele,
     então de uma a outra passam de 58 a 121 minutos. onda: de uma vaga a outra; dir: para que lado elas correm (o mesmo rumo de VAG, em jogo.js). tmpEm(t, mar): quando começa a do pedaço de agora, em ms. tmpF(s): a força, de 0 a 1, s segundos depois do aviso */
  const TMP = { av: 60, ch: 240, fim: 25, c: 5400, onda: 7.6, dir: Math.PI / 4 }, tmpEm = (t, mar) => { const s = floor(t / 1000 / TMP.c); return Math.round((s + .35 * hash(s % 9973 * 1.7 + .3, mar * 2.1 + 4.4)) * TMP.c * 1000); },
    tmpF = s => { const A = TMP.av, F = A + TMP.ch; return s <= 0 || s >= F + TMP.fim ? 0 : s < A ? .3 * degrau(0, A, s) : s < A + 9 ? .3 + .7 * degrau(A, A + 9, s) : 1 - degrau(F, F + TMP.fim, s); },
    tmpMolha = s => s > TMP.av * .5 && s < TMP.av + TMP.ch + TMP.fim * .5;      // nas ilhas ela é chuva como a outra: apaga a fogueira sem teto, enche o tanque e fecha os buracos
  /* a chuva apaga a fogueira a céu aberto. fogoMolha(t): está chovendo o bastante para isso (t em segundos). fogoAte(t, dur): quando terminam dur segundos de fogo que começam em t, contando só o tempo sem chuva.
     sobTeto: tem telhado ou piso de outro andar em cima deste ponto da ilha */
  const MOLHA = [.06, .94], fogoMolha = t => { const s = floor(t / DUR), k = t / DUR - s; return k > MOLHA[0] && k < MOLHA[1] && chove(s); },
    // quantos segundos choveu entre a e b (em segundos)
    molhou = (a, b) => { let n = 0; for (let s = max(floor(a / DUR), floor(b / DUR) - 2000); s <= b / DUR; s++) if (chove(s)) n += max(0, Math.min(b, (s + MOLHA[1]) * DUR) - max(a, (s + MOLHA[0]) * DUR)); return n; };
  const fogoAte = (t, dur) => {
    for (let n = 0; n < 2000 && dur > 1e-6; n++) {
      const s = floor(t / DUR), f = (s + 1) * DUR; if (!chove(s)) { const q = Math.min(dur, f - t); t += q; dur -= q; continue; } const a = (s + MOLHA[0]) * DUR, b = (s + MOLHA[1]) * DUR;
      if (t < a) { const q = Math.min(dur, a - t); t += q; dur -= q; if (dur > 1e-6) t = b; } else if (t < b) t = b; else { const q = Math.min(dur, f - t); t += q; dur -= q; }
    } return t + dur;
  };
  const sobTeto = (mc, x, z) => !!mc && temTeto(mc, floor(x / LADO), floor(z / LADO));
  // o que se planta. T: segundos para ficar pronta com água (sem água leva o dobro); da: o que sai de cada canteiro; n e s: nome e nome da semente; onde: de onde vem a semente
  // T vale com a planta regada; seca, leva o dobro. HV: versão destes tempos (quando mudarem, contas.js refaz a conta do que já estava plantado)
  const HV = 2, PLANTA = {
    cenoura: { n: 'Cenoura', T: 1800, da: { cenoura: 2 }, onde: 'Nas ilhas, nas caixas e na loja' }, batata: { n: 'Batata', T: 2700, da: { batata: 3 }, onde: 'Nas ilhas, nas caixas e na loja' },
    milho: { n: 'Milho', T: 2400, da: { milho: 2 }, onde: 'Arbustos e loja' }, mandioca: { n: 'Mandioca', T: 4200, da: { mandioca: 2 }, onde: 'Arbustos e loja' }, melancia: { n: 'Melancia', T: 3600, da: { melancia: 2 }, onde: 'Arbustos e loja' },
    algodao: { n: 'Algodão', T: 5400, da: { pano: 2 }, onde: 'Caixas do tesouro e loja' }, abobora: { n: 'Abóbora', T: 7200, da: { abobora: 2 }, onde: 'Caixas do tesouro e loja' } }, SEM_ARB = ['milho', 'milho', 'mandioca', 'melancia'], SEM_CX = ['melancia', 'algodao', 'algodao', 'abobora', 'cenoura', 'batata'];
  /* pesca. kg: do menor ao maior; raso e fundo: a chance em cada água (FUNDO: a partir de que profundidade); noite: quantas vezes mais comum de noite; t: ms para puxar depois que a boia afunda; as: quantos peixes assados rende */
  const FUNDO = -7, PEIXE = {
    sardinha: { n: 'Sardinha', kg: [.05, .25], raso: 58, fundo: 24, t: 1500, xp: 2, as: 1, o: 'Em qualquer água' }, robalo: { n: 'Robalo', kg: [.6, 5], raso: 26, fundo: 14, t: 1250, xp: 4, as: 1, o: 'Perto da praia e do cais' }, baiacu: { n: 'Baiacu', kg: [.2, 1.8], raso: 9, fundo: 7, t: 1050, xp: 5, as: 1, o: 'Perto da praia, mais raro' },
    atum: { n: 'Atum', kg: [4, 90], raso: 0, fundo: 36, t: 950, xp: 9, as: 2, o: 'Mar fundo, longe das ilhas' }, dourado: { n: 'Dourado', kg: [3, 32], raso: .8, fundo: 4, noite: 2.2, t: 800, xp: 25, as: 3, o: 'Mar fundo, mais de noite. Raro' } };
  /* cardume (servidor/peixes.js). PXS: a ordem das espécies na rede. peixeNo: onde está o peixe i do cardume s na hora t, contado do meio dele: [x, z, fundura de 0 a 1]. Nadam em volta do meio, cada um no seu ritmo; com susto (p) eles se abrem. A tela e o servidor fazem a mesma conta */
  const PXS = ['sardinha', 'robalo', 'baiacu', 'atum', 'dourado'], PXN = { sardinha: 9, robalo: 5, baiacu: 3, atum: 6, dourado: 4 }, sorte1 = q => { const v = Math.sin(q * 12.9898) * 43758.5453; return v - floor(v); }, PXR = { sardinha: 1, robalo: 1.25, baiacu: 1.1, atum: 2.6, dourado: 2.2 };
  const peixeNo = (s, i, t) => { const h = q => { const v = Math.sin(s.id * 12.9898 + i * 78.233 + q * 37.719) * 43758.5453; return v - floor(v); }, R = PXR[s.k || PXS[s.e]], a = h(1) * 6.283 + t * (.34 + .34 * h(2)) * (s.id & 1 ? -1 : 1), r = R * (.35 + 1.05 * h(3)) * (1 + .9 * (s.p || 0)) * (1 + .12 * Math.sin(t * .7 + i)), S = Math.sin(s.y), C = cos(s.y), u = cos(a) * r * .8, w = Math.sin(a) * r * 1.25; return [u * C + w * S, -u * S + w * C, h(4)]; };
  const ACHADO = { alga: 7, bota: 4, garrafa: 2.5, concha: .5 };      // o que mais vem na linha: fibra, couro, moedas e pérola
  // o que vai para o fogo e o que sai
  const CRU = { carne: ['assada', 1] }; for (const k in PEIXE) CRU[k] = ['peixea', PEIXE[k].as];
  /* andar furtivo (25/12): agachado, v m/s. veFur: quanto da visão do bicho vale para quem está assim, pelo lado em que a pessoa está: 70% na frente, 35% de lado e nada nas costas (a partir de costas, em rad). O golpe nas costas vale x vezes (chefe: xc) */
  const FURTA = { v: 1.9, limite: 2.8, costas: 1.75, x: 3, xc: 2 }, rumoB = (yaw, dx, dz) => abs(dif(yaw, Math.atan2(dx, dz))), veFur = (yaw, dx, dz) => { const a = rumoB(yaw, dx, dz); return a < 1.05 ? .7 : a < FURTA.costas ? .35 : 0; }, nasCostas = (yaw, dx, dz) => rumoB(yaw, dx, dz) > FURTA.costas;
  /* cavar (servidor/cavar.js): a pá afunda um pouco o chão, até 2 vezes em cada lugar. Cada ilha tem um Solo: uma grade de c em c metros, contada do meio da ilha, com a profundidade de cada ponto em unidades de u metros. Cada pazada abaixa os pontos em volta (perfil), mais no meio.
     R: raio da pazada; pa: quanto desce por pazada; lim: o mais fundo que fica (duas pazadas, meio metro); seco: altura mínima do chão; max: pontos cavados por ilha; raso: de quanto a quanto dá para plantar muda
     VEIOS: os números que a página usa para desenhar pedra e minério no chão (não aparecem mais em meio metro de terra) */
  // chuva: segundos de chuva para a terra subir um ponto (u). Uma chuva inteira fecha o buraco de duas pazadas
  const CAVA = { c: .5, H: 160, N: 321, u: .05, R: 1.06, pa: 5, lim: 10, seco: .8, max: 3600, raso: [4, 24], chuva: 40 }, VEIOS = { pedra: { k: 1, it: 'pedra', n: 'pedra' }, ferro: { k: 2, it: 'ferro', pic: 2, n: 'minério de ferro' }, enx: { k: 3, it: 'enxofre', n: 'enxofre' }, ouro: { k: 4, it: 'ouro', pic: 2, n: 'minério de ouro' }, obs: { k: 5, it: 'obsidiana', pic: 3, n: 'obsidiana' }, perola: { k: 6, it: 'perola', mao: 1, n: 'pérola' }, bau: { k: 7, mao: 1, n: 'baú enterrado' } };
  // o que sai na 1ª e na 2ª cavada de cada lugar, por tipo de ilha: a chance de cada coisa. Nenhum lugar dá duas vezes
  const SOLO = { casa: [{ pedra: .35, perola: .002, bau: .008 }, { pedra: .35, ferro: .07, enxofre: .03, perola: .004, bau: .015 }], praia: [{ pedra: .22, perola: .006, bau: .015 }, { pedra: .20, ferro: .06, perola: .010, bau: .03 }], mata: [{ pedra: .35, perola: .002, bau: .012 }, { pedra: .30, ferro: .12, bau: .02 }],
    gelo: [{ pedra: .35, bau: .012 }, { pedra: .28, ferro: .12, ouro: .02, bau: .02 }], vulcao: [{ pedra: .25, enxofre: .15, bau: .012 }, { pedra: .18, enxofre: .22, ferro: .08, bau: .02 }] };
  // até onde vai a terra naquele ponto, em metros. Dali para baixo é pedra
  const terraAte = (m, x, z) => (m.b === 'vulcao' ? .7 : m.b === 'praia' ? 1.9 : m.b === 'gelo' ? 1 : 1.4) + .9 * ruido(x * .13 + m.s * 3.7 + 20, z * .13 + 9);
  // quanto a pazada abaixa um ponto a d metros do meio (0 a 1). h: o sorteio do ponto, que deixa a beirada torta
  const perfil = (d, h) => 1 - ss(.56, 1, d / CAVA.R * (1 + (h - .5) * .15));
  /* v[k]: bits 0 a 7, a profundidade; 8 a 11, o que está à mostra ali (k de VEIOS, 0 terra ou pedra comum); 12 a 19, o mais fundo que já foi (só no servidor: terra que voltou não tem mais nada dentro) */
  class Solo {
    constructor(l) { this.v = new Uint32Array(CAVA.N * CAVA.N); this.n = 0; if (l) this.muda(l, true); }
    // l: [salto até o próximo ponto, valor, ...] (delta) ou [ponto, valor, ...]
    muda(l, delta) { let k = 0; for (let q = 0; q + 1 < l.length; q += 2) { k = delta ? k + l[q] : l[q]; if (!(k >= 0 && k < this.v.length)) return; if (!this.v[k] && l[q + 1]) this.n++; else if (this.v[k] && !l[q + 1]) this.n--; this.v[k] = l[q + 1]; } }
    lista(rede) { const l = []; let u = 0; for (let k = 0; k < this.v.length; k++) { const w = rede ? this.v[k] & 4095 : this.v[k]; if (w) { l.push(k - u, w); u = k; } } return l; }
    chave(i, j) { return i < -CAVA.H || j < -CAVA.H || i > CAVA.H || j > CAVA.H ? -1 : (j + CAVA.H) * CAVA.N + i + CAVA.H; }
    no(i, j) { const k = this.chave(i, j); return k < 0 ? 0 : this.v[k] & 255; }
    // o que era mais fundo que duas pazadas sobe até lá, e o minério que estava à mostra some. Devolve se mudou alguma coisa
    raso() { let m = false; for (let k = 0; k < this.v.length; k++) { const v = this.v[k], p = v & 255; if (!v || p <= CAVA.lim && !(v >> 8 & 15)) continue; this.v[k] = Math.min(p, CAVA.lim) | (v >>> 12) << 12; m = true; } return m; }
    // a chuva leva terra para dentro: tudo sobe u pontos. Lugar que fecha volta a ser terra nova. Devolve os pontos que mudaram de altura
    enche(u) { const l = []; for (let k = 0; k < this.v.length; k++) { const v = this.v[k], p = v & 255; if (!v) continue; if (p) l.push(k); if (p > u) this.v[k] = v - u; else { this.v[k] = 0; this.n--; } } return l; }
    // profundidade em metros em qualquer ponto, com os mesmos triângulos da malha
    fundo(x, z) {
      const X = x / CAVA.c + CAVA.H, Z = z / CAVA.c + CAVA.H, i = floor(X), j = floor(Z); if (i < 0 || j < 0 || i >= CAVA.N - 1 || j >= CAVA.N - 1) return 0; const k = j * CAVA.N + i, v = this.v, a = v[k] & 255, b = v[k + 1] & 255, c = v[k + CAVA.N] & 255, d = v[k + CAVA.N + 1] & 255; if (!(a | b | c | d)) return 0;
      const u = X - i, w = Z - j; return CAVA.u * (u + w < 1 ? a + (b - a) * u + (c - a) * w : d + (c - d) * (1 - u) + (b - d) * (1 - w));
    }
    // tem buraco a menos de r metros?
    perto(x, z, r) { const n = Math.ceil(r / CAVA.c), i = Math.round(x / CAVA.c), j = Math.round(z / CAVA.c); for (let b = -n; b <= n; b++) for (let a = -n; a <= n; a++) if (this.no(i + a, j + b) && hypot((i + a) * CAVA.c - x, (j + b) * CAVA.c - z) < r) return true; return false; }
  }
  const furado = (mc, x, z, r) => !!(mc && mc.solo && mc.solo.perto(x, z, r)), FURADO = { e: 'Tem um buraco aqui' };
  // o que cada comida devolve: f fome, s sede
  // v: a vida que devolve. Crua cura pouco; assada e cozida, bem mais. CURA: dali para cima, dá para comer de barriga cheia só para curar
  const COME_T = 1000, CURA = 10, COME = { fruta: { f: 26, s: 5, v: 3 }, coco: { f: 8, s: 32, v: 3 }, cenoura: { f: 20, s: 6, v: 4 }, batata: { f: 27, s: 0, v: 4 }, milho: { f: 22, s: 4, v: 4 }, mandioca: { f: 36, s: 0, v: 5 }, melancia: { f: 12, s: 38, v: 5 }, abobora: { f: 48, s: 6, v: 6 }, leite: { f: 10, s: 30, v: 5 },
    // na fogueira e na cozinha
    assada: { f: 45, s: 0, v: 22 }, peixea: { f: 40, s: 0, v: 20 }, ovof: { f: 30, s: 0, v: 14 }, queijo: { f: 45, s: 0, v: 14 }, omelete: { f: 60, s: 5, v: 30 }, sopa: { f: 60, s: 45, v: 32 }, jantar: { f: 90, s: 0, v: 55 }, torta: { f: 85, s: 10, v: 48 }, bolo: { f: 100, s: 20, v: 80 } };
  const ehFogueira = k => k == 'fogueira' || k == 'fogueira2';
  const tamanho = (k, nv = 1) => k == 'farol' ? FAROL[nv] : k == 'cercado' ? CERCA[nv || 1] : MOVEL[k] || COISAS[k], nomeOb = k => (MOVEL[k] || COISAS[k]).n;
  // o que já está construído na ilha: [nome, [x, z, giro], nível]. f: a máscara das obras (OBRAS.m)
  const presentes = (mv, f = 29, co) => { const l = OBJETOS.filter(k => f & MOVEL[k].bit).map(k => [k, lugarDe(mv, k), nvDe(k, f)]); if (co) for (const o of co) if (!COISAS[o.k].par) l.push([o.k, [o.x, o.z, o.r, o.a | 0], 1]); return l; };      // co: as coisas (COISAS) que a pessoa pôs. O quarto número do lugar é o andar da casa; sem ele, é o chão ou o térreo
  // onde a base do farol assenta: y, o ponto mais baixo do chão em volta (lo) e quantos degraus a porta precisa (deg)
  function baseFarol(m, A, nv) {
    const T = FAROL[nv], [x, z] = A, h = altM(m, x, z); let hi = h, lo = h; for (let a = 0; a < 16; a++) for (const e of [.5, 1]) { const q = altM(m, x + cos(a * .3927) * T.l * e, z + Math.sin(a * .3927) * T.l * e); hi = max(hi, q); lo = Math.min(lo, q); }
    if (nv < 2) return { y: h, lo, hi, deg: 0 }; const y = max(hi, .7) + .12; let deg = 0; while (deg < 16 && y - ESPELHO * deg - altM(m, ...doFarol(A, 0, T.B + PISADA * (deg + .5))) > .35) deg++; return { y, lo, hi, deg };
  }
  const naSacada = (T, a, b) => T.sac ? b > 0 && abs(a) <= T.sac && b <= T.Rg : hypot(a, b) <= T.Rg;
  // alturas de piso em cima do ponto (a, b) de dentro da torre: o chão, cada volta da escada e o piso de cima
  function andares(T, a, b) { const v = volta((Math.atan2(a, b) - INI) / (2 * Math.PI)), l = [0]; for (let k = 0; k < T.voltas; k++) if (k + v <= T.voltas) l.push(T.passo * (k + v)); if (volta(v - T.voltas) < PLAT) l.push(T.H); return l; }
  // em que altura se pisa no farol (contada da base), para quem está na altura y. Sem y, vale o andar de baixo. Nulo: fora dele
  function pisoFarol(T, a, b, y, deg = 0) {
    const d = hypot(a, b); if (d > T.Ri) { if (y > T.H - 1 && naSacada(T, a, b)) return T.H; if (d <= T.B) return 0; const k = abs(a) < .95 && b > 0 ? Math.ceil((b - T.B + .08) / PISADA) : 0; return k > 0 && k <= deg ? -k * ESPELHO : null; }
    let h = 0; if (y !== undefined) for (const q of andares(T, a, b)) if (q <= y + .6 && q > h) h = q; return h;
  }
  // o que está logo acima da cabeça de quem está em (a, b, y) dentro da torre
  const tetoFarol = (T, a, b, y) => { let h = 99; if (hypot(a, b) < T.Ri) for (const q of andares(T, a, b)) if (q > y + .6 && q < h) h = q; return h; };
  // parede redonda, coluna do meio, porta e grade da sacada: de (a0, b0) para (a, b). Devolve onde a pessoa fica
  function paredeFarol(T, a0, b0, a, b, y) {
    const r = .34, d0 = hypot(a0, b0), cima = y > T.H - 1, Ro = T.Re + .4 * (1 - clamp(y / T.H, 0, 1)); let d = hypot(a, b); if (y < -1.4 || d > T.Rg + 1 && !cima) return [a, b];
    if (d < EIXO + r) { const n = (EIXO + r) / (d || 1); a = d ? a * n : EIXO + r; b *= n; d = EIXO + r; }
    // no alto dos faróis redondos (3 em diante), o lado que tem piso é aberto (ABRE para cada lado da porta); a mureta só fecha a volta do buraco da escada
    if (cima && !T.sac) {
      if (d > T.Ri - r && d < T.Re + r) { const L = ABRE - r / d, an = Math.atan2(a, b); if (abs(an) > L) { if (d0 > T.Ri - r + .02 && d0 < T.Re + r - .02 && abs(Math.atan2(a0, b0)) < ABRE) { a = Math.sign(an) * Math.sin(L) * d; b = cos(L) * d; } else { const n = (d0 < (T.Ri + T.Re) / 2 ? T.Ri - r : T.Re + r) / d; a *= n; b *= n; } } }
    } else if (d > T.Ri - r && d < Ro + r) {
      if (b > 0 && (cima || y < 1.7) && (abs(a) < VAO || abs(a0) < VAO && b0 > 0 && d0 > T.Ri - r + .02 && d0 < Ro + r - .02)) a = clamp(a, r - VAO - .06, VAO - r + .06);
      else { const n = (d0 < (T.Ri + T.Re) / 2 ? T.Ri - r : Ro + r) / d; a *= n; b *= n; }
    }
    // colunas de fora: quem vem de lado para no lado; quem vem de frente, na frente
    if (T.cf && !cima && d0 > T.Re && y < T.cf[3]) {
      const [q, w, fu, h] = T.cf, L = w + r, F = T.Re + .4 + fu * (y < h * .55 ? 1 : .62) + r; for (let i = 0; i < q; i++) {
        const g = 1.12 + (2 * Math.PI - 2.24) * i / (q - 1), s = Math.sin(g), c = cos(g), u = a * c - b * s, v = a * s + b * c; if (v <= 0 || v >= F || abs(u) >= L) continue;
        const u0 = a0 * c - b0 * s, v0 = a0 * s + b0 * c; let U = u, V = v; if (v0 > F - .03 && abs(u0) < L || F - v < L - abs(u)) V = F; else U = (abs(u0) > .01 ? u0 : u) < 0 ? -L : L; a = U * c + V * s; b = V * c - U * s; break;
      }
    }
    if (cima && hypot(a, b) > T.Re) { if (T.sac) { a = clamp(a, .28 - T.sac, T.sac - .28); b = Math.min(b, T.Rg - .28); } else { const q = hypot(a, b), n = Math.min(1, (T.Rg - .28) / q); a *= n; b *= n; } }
    return [a, b];
  }
  // os quatro cantos de um objeto, com o giro dele; e: aumenta ou diminui
  const cantos = (k, [x, z, r = 0], e = 1, nv) => { const q = tamanho(k, nv), s = Math.sin(r), c = cos(r); return [[-q.l, -q.t], [q.l, -q.t], [q.l, q.f], [-q.l, q.f]].map(([a, b]) => [x + (a * c + b * s) * e, z + (b * c - a * s) * e]); };
  /* cais, por nível. O deque de sempre (m.pier) não muda; do 3 em diante tem uma plataforma atravessada na ponta.
     plat: [meia largura, onde começa, onde termina], contado da ponta do cais. PORTO: até onde o cais 4 empurra a jangada, e quanto */
  const CAIS = [null, {}, {}, { plat: [4.4, 1.4, 5.2] }, { plat: [4.8, 1.4, 5.6] }, ...[0, 0, 0, 1, 1, 1, 2, 2].map(q => ({ plat: [4.8 + q * .7, 1.4, 5.6] }))], NV_CAIS = 12, NVC = {}, porto = nv => nv >= 12 ? [400, 1.5] : nv >= 8 ? [300, 1.4] : nv >= 4 ? [200, 1.25] : [0, 1], PORTO_J = 1.1; for (let n = 2; n <= NV_CAIS; n++) NVC['cais' + n] = n;
  // o que o cais libera: BARCO2 o segundo barco de cada morador, DOCA conserto pela metade, CARGA descarrega o baú do barco, MESTRE conserta sozinho o barco parado, FORTE piratas demoram mais, OBRA barco custa 10% menos
  const PORTOS = { barco2: 5, doca: 6, carga: 7, mestre: 9, forte: 10, obra: 11 }, custoBarco = (n, cais) => { const o = NAUS[n].c; if (!(cais >= PORTOS.obra)) return o; const c = {}; for (const k in o) c[k] = ceil(o[k] * .9); return c; };
  const nvCais = f => { if (f < 0) return 1; for (let n = NV_CAIS; n > 1; n--) if (f & OBRAS['cais' + n].m) return n; return 1; };
  // o ponto (contado da ilha) está em cima do cais? q: folga
  const noDeque = (m, nv, x, z, q = 0) => { const p = m.pier, c = p && CAIS[nv].plat; return !!p && (abs(x) < p.w + q && z > p.z0 - q && z < p.z1 || !!c && abs(x) < c[0] + q && z > p.z0 + c[1] - q && z < p.z0 + c[2] + q || z < p.z0 + q && ala(bracos(m, nv)).some(r => x > r[0] - q && x < r[1] + q && z > p.z0 + r[2] - q && z < p.z0 + r[3] + q)); };
  /* vagas dos barcos. Com mais de uma pessoa morando na ilha, ou com o 2º barco liberado, sai da ponta do píer uma passarela com um braço por morador, e cada braço tem uma vaga de cada lado (1º e 2º barco dele): até 8. Sem ela, o 1º barco para atravessado na ponta e o 2º ao lado do píer.
     ALA: w e b meia largura da passarela e do braço, x até onde o braço vai, z do primeiro par de braços e passo até o seguinte (contados da ponta para o mar), vao entre o casco e o braço, sai da popa até o meio da passarela
     bracos(m, nv): quantos braços · ala(n): os trechos do chão [x0, x1, z0, z1], contados da ponta · vagaP(m, nv, p, i, K): [x, z, rumo] contado do meio da ilha, para o barco i (0 ou 1) do morador p (0 é o dono), com o casco K. A proa fica virada para fora */
  const ALA = { w: 1.2, b: 1.3, x: 10.2, z: 7.4, passo: 16.4, vao: .35, sai: 2 }, ALAS = [[]], bracos = (m, nv) => !m.pier ? 0 : m.g ? min(4, m.g + 1) : nv >= PORTOS.barco2 ? 1 : 0, bracoE = k => [k % 2 ? 1 : -1, -ALA.z - (k >> 1) * ALA.passo];
  const ala = n => { if (ALAS[n]) return ALAS[n]; const l = [[-ALA.w, ALA.w, bracoE(n - 1)[1] - ALA.b, 0]]; for (let k = 0; k < n; k++) { const [s, z] = bracoE(k); l.push([s < 0 ? -ALA.x : ALA.w, s < 0 ? -ALA.w : ALA.x, z - ALA.b, z + ALA.b]); } return ALAS[n] = l; };
  const vagaP = (m, nv, p, i, K) => { const P = m.pier, n = bracos(m, nv); if (!n) { if (!i) return [K.vaga[0], P.z0 + K.vaga[1], K.vaga[2]]; const c = CAIS[nv].plat; return [-(c ? c[0] : P.w) - .45 - K.l, P.z0 + 2.5, Math.PI]; } const [s, z] = bracoE(min(max(0, p), n - 1)); return [s * (ALA.sai + K.c), P.z0 + z + (i ? -1 : 1) * (ALA.b + ALA.vao + K.l), s * Math.PI / 2]; };
  // o casco de um barco parado, pelo número dele (codigoB, em servidor/nau.js)
  const cascoCod = v => casco(v & 4096 ? v & 1 : v & 31);
  // vinte e cinco pontos espalhados pelo objeto, para conferir o chão embaixo dele
  const pontos = (k, [x, z, r = 0], e = 1, nv) => { const q = tamanho(k, nv), s = Math.sin(r), c = cos(r), l = []; for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const a = q.l * (i / 2 - 1) * e, b = (-q.t + (q.t + q.f) * j / 4) * e; l.push([x + a * c + b * s, z + b * c - a * s]); } return l; };
  // o ponto está dentro do retângulo do objeto? q: folga
  const noObjeto = (k, A, nv, x, z, q = 0) => { const s = tamanho(k, nv), [a, b] = praFarol(A, x, z); return abs(a) < s.l + q && b > -s.t - q && b < s.f + q; };
  // cerca: de (a0, b0) para (a, b), contados do meio dela. Segura na cerca e deixa passar pela porteira
  function paredeCerca(C, a0, b0, a, b, q = 0) {
    const r = .4, lado = (n0, n, u, meia, vao) => { if (abs(u) > meia + r || vao && abs(u) < PORTEIRA) return n; const s = n0 >= 0 ? 1 : -1; return n * s < r && n * s > -r - .5 || n * s < 0 && abs(n0) < 1 ? s * r : n; };
    if (!(q & 2)) a = C.l + lado(a0 - C.l, a - C.l, b, C.f, false); if (!(q & 8)) a = -C.l + lado(a0 + C.l, a + C.l, b, C.f, false); if (!(q & 1)) b = C.f + lado(b0 - C.f, b - C.f, a, C.l, true); if (!(q & 4)) b = -C.t + lado(b0 + C.t, b + C.t, a, C.l, false); return [a, b];
  }
  // dois objetos se encostam? (retângulos girados)
  function juntos(ka, A, kb, B, na, nb) {
    if ((A[3] | 0) !== (B[3] | 0)) return false;      // em andares diferentes não se tocam
    const P = cantos(ka, A, 1, na), Q = cantos(kb, B, 1, nb), faixa = (l, u, w) => { const v = l.map(([x, z]) => x * u + z * w); return [Math.min(...v), Math.max(...v)]; };
    for (const r of [A[2] || 0, B[2] || 0]) for (const [u, w] of [[cos(r), -Math.sin(r)], [Math.sin(r), cos(r)]]) { const [a, b] = faixa(P, u, w), [c, d] = faixa(Q, u, w); if (b < c || d < a) return false; }
    return true;
  }
  // distância de um ponto até a célula e até a borda
  const ateCelula = (x, z, i, j) => hypot(max(i * LADO - x, 0, x - (i + 1) * LADO), max(j * LADO - z, 0, z - (j + 1) * LADO));
  const ateBorda = (x, z, i, j, r) => { const a = i * LADO, b = j * LADO; return r ? hypot(x - a, z - clamp(z, b, b + LADO)) : hypot(x - clamp(x, a, a + LADO), z - b); };
  const raioDe = p => p.tipo == 'arbusto' ? .45 : p.r;
  const coberta = (mc, p) => { const i = floor(p.x / LADO), j = floor(p.z / LADO); for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (mc.has('p' + (i + a) + ',' + (j + b)) && ateCelula(p.x, p.z, i + a, j + b) < raioDe(p) + .1) return true; return false; };
  // a planta p nasceria dentro do piso ou de um objeto que saiu do lugar de fábrica?
  const ocupada = (mc, mv, f, p, co) => mc.size > 0 && coberta(mc, p) || !!co && co.some(o => !o.a && noObjeto(o.k, [o.x, o.z, o.r], 1, p.x, p.z, raioDe(p) + .1)) || presentes(mv, f).some(([k, [x, z, , an_], nv]) => !an_ && (nv > 1 || mv && mv[k]) && (k == 'cercado' ? noObjeto(k, lugarDe(mv, k), nv, p.x, p.z, raioDe(p) + .3) : hypot(p.x - x, p.z - z) < raioDe(p) + tamanho(k, nv).q));
  /* a casa encostada na muralha (dono, 30/12): dá para construir até ela. O que passa da linha de um trecho é cortado rente à face dele, no desenho e no que se pisa. Fica a parte de dentro da ilha; só o que está todo do lado de fora encosta por fora.
     corteDe(m, tem, casa): tem(s) diz se o trecho s existe (de pé ou caído, esperando conserto); casa(): o mapa das peças, porque a parede é cortada junto com o piso dela. Devolve f(cx, cz, folga): os cortes [nx, nz, d, lado, trecho] da peça com o meio ali, ou null. Vale no térreo, em mc.corte; as contas se refazem sozinhas a cada 1,5 s */
  const ENCOSTO = .30, meioPeca = p => naBorda(p[0]) ? p[3] ? [p[1] * LADO, (p[2] + .5) * LADO] : [(p[1] + .5) * LADO, p[2] * LADO] : [(p[1] + .5) * LADO, (p[2] + .5) * LADO], foraCorte = (C, x, z) => !!C && C.some(([a, b, d, s]) => s * (a * x + b * z - d) < ENCOSTO);
  const corteDe = (m, tem, casa) => {
    let C = new Map(), T0 = 0; const f = (cx, cz, fo = 0) => {
      const ag = Date.now(); if (ag - T0 > 1500) { C.clear(); T0 = ag; } const D = hypot(cx, cz), A = anel(m); if (D < A.r0 - 4 || D > A.r1 + 4) return null; const k = (cx * 1e3 + cz) * 4 + (fo ? 1 : 0); let r = C.get(k); if (r !== undefined) return r;
      const bx = !(cx % LADO), bz = !(cz % LADO), P = (bx || bz) && casa && casa(), F = P ? (bx ? [[cx - 1.5, cz], [cx + 1.5, cz]] : [[cx, cz - 1.5], [cx, cz + 1.5]]).filter(c => P.has('p' + floor(c[0] / LADO) + ',' + floor(c[1] / LADO))) : [];
      if (F.length) { const J = new Map(); for (const c of F) for (const q of f(c[0], c[1], fo) || []) if (!J.has(q[4]) || q[3] < 0) J.set(q[4], q); r = J.size ? [...J.values()] : null; C.set(k, r); return r; }
      // meio na linha da grade: a peça é uma parede, comprida para um lado só
      const N = MURO.N, i0 = Math.round((atan2(cz, cx) + PI / 2) / (2 * PI / N)), hx = (cx % LADO ? 1.5 : .16) + fo, hz = (cz % LADO ? 1.5 : .16) + fo; r = [];
      for (let q = -4; q < 5; q++) {
        const s = ((i0 + q) % N + N) % N; if (!tem(s)) continue; const T = trecho(m, s); if (ateSeg(cx, cz, T) > 2.35 + fo * 1.4) continue; const ux = T[2] - T[0], uz = T[3] - T[1], L = hypot(ux, uz) || 1; let a = uz / L, b = -ux / L; if (a * (T[0] + T[2]) + b * (T[1] + T[3]) < 0) { a = -a; b = -b; }
        const d = a * T[0] + b * T[1], e = a * cx + b * cz - d, l = e - (abs(a) + abs(b)) * 1.5 < -ENCOSTO - .15 ? -1 : 1; if (l * e - abs(a) * hx - abs(b) * hz < ENCOSTO) r.push([a, b, d, l, s]);
      }
      if (!r.length) r = null; C.set(k, r); return r;
    }; f.limpa = () => { C.clear(); }; return f;
  };
  // o pedaço de uma linha que sobra depois dos cortes: [x0, z0, x1, z1], ou null
  const restaSeg = (C, x0, z0, x1, z1) => { let u = 0, v = 1; for (const [a, b, d, s] of C || []) { const p = s * (a * x0 + b * z0 - d) - ENCOSTO, q = s * (a * x1 + b * z1 - d) - ENCOSTO; if (p < 0 && q < 0) return null; if (p < 0) u = Math.max(u, p / (p - q)); else if (q < 0) v = Math.min(v, p / (p - q)); } return u < v ? [x0 + (x1 - x0) * u, z0 + (z1 - z0) * u, x0 + (x1 - x0) * v, z0 + (z1 - z0) * v] : null; };
  // este lado (de bordasDe) ficou inteiro atrás da muralha? Então é ela que fecha a casa ali
  const sobraMuro = (mc, [i, j, r]) => { const C = mc.corte && mc.corte(...meioPeca(['w', i, j, r])), q = C ? restaSeg(C, i * LADO, j * LADO, (i + (r ? 0 : 1)) * LADO, (j + (r ? 1 : 0)) * LADO) : 1; return q === 1 ? LADO : q ? hypot(q[2] - q[0], q[3] - q[1]) : 0; }, fechaMuro = (mc, b) => sobraMuro(mc, b) < .05;
  // este ponto da parede p foi cortado pela muralha?
  const semParede = (mc, p, x, z) => !!mc.corte && !andarDe(p) && foraCorte(mc.corte(...meioPeca(p)), x, z);
  const pisoDe = (mc, x, z, a = 0) => { const i = floor(x / LADO), j = floor(z / LADO), p = mc.get('p' + i + ',' + j + suf(a)); return p && !(!a && mc.corte && foraCorte(mc.corte((i + .5) * LADO, (j + .5) * LADO), x, z)) ? p[4] : null; };      // a: o andar
  // em que andar fica o que estava no andar a, se o piso de lá saiu: o primeiro que ainda tem piso, descendo
  const andarFica = (mc, x, z, a) => { while (a > 0 && pisoDe(mc, x, z, a) === null) a--; return a; };
  /* a casa ficou meio metro mais alta por andar (24/12), para dar para pular lá dentro: sobe as peças de quem construiu antes, com paredes de 2,7 e andares de 2,72 */
  const subeCasa = l => { for (const p of l) { const a = andarDe(p) + (p[0] == 't' ? 1 : 0); if (a) p[4] = Math.round((p[4] + a * .5) * 100) / 100; } return l; };
  /* altura do telhado em (x, z), igual ao desenho (telhaPassos, em jogo.js): sobe 0,95 m a cada 1,5 m da beirada para dentro. Nulo onde não tem telhado */
  function alturaT(mc, x, z) {
    const tel = (i, j) => { for (let a = ANDARES - 1; a >= 0; a--) { const p = mc.get('t' + i + ',' + j + suf(a)); if (p) return p[4]; } return null; }, Y = tel(floor(x / LADO), floor(z / LADO)); if (Y === null) return null;
    const G = mc.tD || (mc.tD = new Map()), h = (u, v) => { const k = u + ',' + v + ',' + Y; let r = G.get(k); if (r === undefined) { r = 5; for (let d = 1; d < 6 && r == 5; d++) for (let a = -d; a < d && r == 5; a++) for (let b = -d; b < d; b++) if (max(a < 0 ? -a : a + 1, b < 0 ? -b : b + 1) == d && tel(floor((u + a) / 2), floor((v + b) / 2)) !== Y) { r = d - 1; break; } G.set(k, r); } return r * .95 + (r ? 0 : .03); };
    const U = x / 1.5, V = z / 1.5, u = floor(U), v = floor(V), p = U - u, q = V - v, A = h(u, v), B = h(u + 1, v), D = h(u, v + 1), E = h(u + 1, v + 1);
    return Y + (abs(A - E) >= abs(B - D) ? (q > p ? A + (D - A) * q + (E - D) * p : A + (B - A) * p + (E - B) * q) : p + q < 1 ? A + (B - A) * p + (D - A) * q : E + (D - E) * (1 - p) + (B - E) * (1 - q));
  }
  // altura da escada e no ponto (x, z), ou nulo fora dela. Ela tem 1,7 de largura, no meio da célula
  const MEIAE = .85, naEscada = (e, x, z) => { const a = x - (e[1] + .5) * LADO, b = z - (e[2] + .5) * LADO, r = e[3]; return r == 0 ? [a, b + LADO / 2] : r == 1 ? [-b, a + LADO / 2] : r == 2 ? [-a, LADO / 2 - b] : [b, LADO / 2 - a]; };      // [para o lado, quanto já subiu]
  const alturaE = (e, x, z) => { const [u, d] = naEscada(e, x, z); return abs(u) > MEIAE || d < 0 || d > LADO ? null : e[4] + ANDAR * clamp((d + .1) / (LADO - .1), 0, 1); };
  // o que se pisa na casa em (x, z), para quem está com os pés na altura y: o mais alto que dá para alcançar num passo. Sem y, o térreo
  function pisoAlto(mc, x, z, y) {
    const k = floor(x / LADO) + ',' + floor(z / LADO), p = mc.get('p' + k); let m = p ? p[4] : null; if (y === undefined) return m;
    for (let a = 1; a < ANDARES; a++) { const q = mc.get('p' + k + '^' + a); if (q && q[4] <= y + .8 && (m === null || q[4] > m)) m = q[4]; } for (let a = 0; a < ANDARES - 1; a++) { const e = mc.get('e' + k + suf(a)); if (e) { const h = alturaE(e, x, z); if (h !== null && h <= y + .8 && (m === null || h > m)) m = h; } } { const h = alturaT(mc, x, z); if (h !== null && h + .1 <= y + .8 && (m === null || h + .1 > m)) m = h + .1; } return m;
  }
  // tem telhado ou piso de outro andar em cima da célula?
  const temTeto = (mc, i, j, de = 0) => { for (let a = de; a < ANDARES; a++) if (mc.has('t' + i + ',' + j + suf(a)) || a > de && mc.has('p' + i + ',' + j + suf(a))) return true; return false; };
  // saindo da célula onde está o baú, dá para chegar ao lado de fora sem atravessar parede?
  // dá para ir de fora até o ponto (x, z) do andar an? Por cima da terra e do piso, pelas portas e pelas escadas
  function aberto(mc, x, z, an = 0) {
    const vi = new Set(), l = [], vai = (i, j, a) => { const k = i + ',' + j + suf(a); if (vi.has(k) || a && !mc.has('p' + k) && !mc.has('e' + i + ',' + j + suf(a - 1))) return; vi.add(k); l.push([i, j, a]); }; vai(floor(x / LADO), floor(z / LADO), an | 0);
    while (l.length) {
      const [i, j, a] = l.pop(), c = i + ',' + j; if (!a && (abs(i) > 17 || abs(j) > 17)) return true; if (a && mc.has('e' + c + suf(a - 1))) vai(i, j, a - 1); if (mc.has('e' + c + suf(a))) vai(i, j, a + 1);
      for (const [u, v, e] of [[i + 1, j, [i + 1, j, 1]], [i - 1, j, [i, j, 1]], [i, j + 1, [i, j + 1, 0]], [i, j - 1, [i, j, 0]]]) { const w = mc.get('w' + e.join() + suf(a)); if (!w || w[0] == 'd') vai(u, v, a); }
    }
    return false;
  }
  /* cômodos fechados: telhado em cima de todo o piso, parede em volta e porta. cel: os do celeiro; sem isso, os da casa. Cada um é { l: [[i, j, altura do piso]], p: [portas] } */
  function comodos(mc, cel = false) {
    const vi = new Set(), r = [];
    for (const p of mc.values()) {
      if (p[0] !== 'p' || p[6] || ehCel(p) !== cel || vi.has(p[1] + ',' + p[2])) continue; let ok = true; const l = [[p[1], p[2]]], c = [], po = []; vi.add(p[1] + ',' + p[2]);
      while (l.length) {
        const [i, j] = l.pop(); c.push([i, j, mc.get('p' + i + ',' + j)[4]]); if (!temTeto(mc, i, j)) ok = false;
        for (const [a, b, e] of [[i + 1, j, [i + 1, j, 1]], [i - 1, j, [i, j, 1]], [i, j + 1, [i, j + 1, 0]], [i, j - 1, [i, j, 0]]]) { const w = mc.get('w' + e.join()), k = a + ',' + b; if (w) { if (w[0] === 'd') po.push([w, i, j]); } else if (!mc.has('p' + k)) { if (!fechaMuro(mc, e)) ok = false; } else if (!vi.has(k)) { vi.add(k); l.push([a, b]); } }
      }
      if (ok && po.length) r.push({ l: c, p: po });
    }
    return r;
  }
  // tem uma casa fechada? Enquanto existir, a vida máxima é maior. O celeiro não conta
  const temLar = mc => comodos(mc).length > 0;
  /* até que altura a parede p vai: a de sempre (ALTURA), ou menos quando o piso de cima está mais baixo que o normal. Acontece em morro: o piso de baixo ficou mais alto que o do vizinho, e a parede furava o andar de cima.
     Vale o teto mais alto dos dois lados: o piso de cima (menos 2 cm) ou o telhado. A tela faz a mesma conta em larPassos (TET) */
  function topoPar(mc, p) {
    const a = andarDe(p); let t = -99; for (const c of ladosDe(p[1], p[2], p[3])) { const k = c.join(), q = mc.get('p' + k + suf(a + 1)), e = mc.get('t' + k + suf(a)); if (q) t = max(t, q[4] - .02); if (e) t = max(t, e[4]); }
    return t < -50 ? ALTURA : Math.min(ALTURA, max(.6, Math.round((t - p[4]) * 100) / 100));
  }
  // a linha reta de um ponto a outro bate em alguma parede? Pela porta e pela janela a flecha passa. y: a altura da linha (sem ela, só o térreo conta)
  function cruzaParede(mc, x0, z0, x1, z1, y) {
    for (const p_ of mc.values()) {
      const [t, i, j, r, h, , a_] = p_; if (!naBorda(t) || (y === undefined ? a_ : y < h - .3 || y > h + ALTURA || y > h + 2 && y > h + topoPar(mc, p_))) continue; const a = i * LADO, b = j * LADO, p = r ? x0 - a : z0 - b, q = r ? x1 - a : z1 - b; if (p * q >= 0) continue;
      const k = p / (p - q), u = r ? z0 + (z1 - z0) * k - b : x0 + (x1 - x0) * k - a; if (u >= 0 && u <= LADO && !(t != 'w' && u > .87 && u < 2.13) && !semParede(mc, p_, x0 + (x1 - x0) * k, z0 + (z1 - z0) * k)) return true;
    }
    return false;
  }
  // tem parede entre a pessoa e o baú (ou outra coisa que ela quer usar)? Aqui a janela conta como parede, e a porta também, enquanto estiver inteira. dn: as peças machucadas; porta: a pessoa pode abrir as portas desta casa, então o vão delas fica livre
  function tapado(mc, dn, x0, z0, x1, z1, y, porta) {
    for (const p_ of mc.values()) {
      const [t, i, j, r, h, , a_] = p_; if (!naBorda(t) || (y === undefined ? a_ : y < h - .3 || y > h + ALTURA || y > h + 2 && y > h + topoPar(mc, p_))) continue; const a = i * LADO, b = j * LADO, p = r ? x0 - a : z0 - b, q = r ? x1 - a : z1 - b; if (p * q > 0 || p === q) continue;
      const k = p / (p - q), u = r ? z0 + (z1 - z0) * k - b : x0 + (x1 - x0) * k - a; if (u >= 0 && u <= LADO && !(t == 'd' && u > .87 && u < 2.13 && (porta || estrago((dn || {})[chavePeca(...p_)] ?? 100))) && !semParede(mc, p_, x0 + (x1 - x0) * k, z0 + (z1 - z0) * k)) return true;
    }
    return false;
  }
  // o chão da ilha subiu um pouco perto da praia antiga: a casa (cada grupo de peças encostadas) sobe inteira o que faltar para o piso ficar acima da terra. Muda a altura das peças na própria lista e devolve quantas
  function assentaCasa(m, l) {
    const de = new Map(), celas = p => naBorda(p[0]) ? ladosDe(p[1], p[2], p[3]) : [[p[1], p[2]]]; for (const p of l) for (const c of celas(p)) { const k = c.join(); if (!de.has(k)) de.set(k, []); de.get(k).push(p); }
    const vi = new Set(); let n = 0;
    for (const k0 of de.keys()) {
      if (vi.has(k0)) continue; const g = new Set(), f = [k0]; vi.add(k0); let sobe = 0;
      while (f.length) { const k = f.pop(), [i, j] = k.split(',').map(Number); for (const p of de.get(k)) { if (!g.has(p)) { g.add(p); if (p[0] == 'p') { let hi = -99; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) hi = max(hi, altM(m, (i + a / 4) * LADO, (j + b / 4) * LADO)); sobe = max(sobe, hi + .03 - p[4]); } } for (const c of [...celas(p), ...vizinhas(i, j)]) { const q = c.join(); if (de.has(q) && !vi.has(q)) { vi.add(q); f.push(q); } } } }
      if (sobe > .001) for (const p of g) { p[4] = ceil((p[4] + sobe) * 100) / 100; n++; }
    }
    return n;
  }
  /* a ilha ficou plana (30/12): cada casa (grupo de peças encostadas) desce ou sobe inteira para um piso só, .45 acima do ponto mais alto do chão dela, como uma casa nova. Casa em degraus fica toda no mesmo nível.
     l: as peças; mais: as peças caídas que podem voltar (qb), na mesma conta. Devolve quantas mudaram de altura */
  function desceCasa(m, l, mais = []) {
    const todas = [...l, ...mais].filter(p => Array.isArray(p) && Number.isFinite(p[4])), de = new Map(), celas = p => naBorda(p[0]) ? ladosDe(p[1], p[2], p[3]) : [[p[1], p[2]]]; for (const p of todas) for (const c of celas(p)) { const k = c.join(); if (!de.has(k)) de.set(k, []); de.get(k).push(p); }
    const vi = new Set(); let n = 0;
    for (const k0 of de.keys()) {
      if (vi.has(k0)) continue; const g = new Set(), f = [k0]; vi.add(k0); let hi = .85;
      while (f.length) { const k = f.pop(), [i, j] = k.split(',').map(Number); for (const p of de.get(k)) { if (!g.has(p)) { g.add(p); if (p[0] == 'p' && !andarDe(p)) for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) hi = max(hi, altM(m, (i + a / 4) * LADO, (j + b / 4) * LADO)); } for (const c of [...celas(p), ...vizinhas(i, j)]) { const q = c.join(); if (de.has(q) && !vi.has(q)) { vi.add(q); f.push(q); } } } }
      for (const p of g) { const y = Math.round((hi + .45 + andarDe(p) * ANDAR + (p[0] == 't' ? ALTURA : 0)) * 100) / 100; if (abs(y - p[4]) > .005) { p[4] = y; n++; } }
    }
    return n;
  }
  /* o que não tem mais apoio. Parede: piso ao lado, no mesmo andar, ou outra parede embaixo. Piso de cima e telhado: parede embaixo, ou até 2 células de uma que tenha. Escada: piso embaixo.
     Só olha um passo: quem usa repete até não sobrar nada */
  function semApoio(mc) {
    const fora = [], cai = new Set(), poe = p => { if (!cai.has(p)) { cai.add(p); fora.push(p); } };
    for (const p of mc.values()) { const a = andarDe(p); if (naBorda(p[0]) ? !ladosDe(p[1], p[2], p[3]).some(c => mc.has('p' + c.join() + suf(a))) && !(a && mc.has('w' + p[1] + ',' + p[2] + ',' + p[3] + suf(a - 1))) : p[0] == 'e' && !mc.has('p' + p[1] + ',' + p[2] + suf(a))) poe(p); }
    for (const [t, d] of [['t', 0], ['p', 1]]) for (let a = d; a < ANDARES; a++) {      // telhado do andar a se apoia nas paredes de a; o piso de a, nas de a - 1
      const l = [...mc.values()].filter(p => p[0] == t && andarDe(p) == a); if (!l.length) continue; const firme = b => { const w = mc.get('w' + b.join() + suf(a - d)); return w && !cai.has(w); }, bom = new Set(); let f = l.filter(p => bordasDe(p[1], p[2]).some(firme)); for (const p of f) bom.add(p);
      for (let n = 0; n < 2; n++) { const g = []; for (const p of f) for (const c of vizinhas(p[1], p[2])) { const q = mc.get(t + c.join() + suf(a)); if (q && !bom.has(q)) { bom.add(q); g.push(q); } } f = g; }
      for (const p of l) if (!bom.has(p)) poe(p);
    }
    return fora;
  }
  // até quanto o piso fica acima do chão, em cima de estacas, e o maior degrau entre dois pisos
  const ESTACA = 7, DEGRAU = 1.3, falta = p => jovem(p, Date.now()) ? 'Tire a muda com a pá antes' : TIPOS[p.tipo].item == 'pedra' ? 'Quebre a pedra antes' : TIPOS[p.tipo].item == 'madeira' ? 'Corte a árvore antes' : 'Tire o arbusto antes';
  /* construção livre: só o dono do jogo (servidor/porta.js) usa. Dentro de livre(f), podePor, lugarMovel e podeCoisa deixam de lado água, morro, píer, árvore, móvel no caminho e céu aberto.
     Continua valendo o que segura a casa em pé (parede em piso, telhado em parede), o que é repetido no mesmo lugar, os limites de quantidade e não ficar embaixo d'água.
     fixaO: esta obra fica na ilha? São as que ele faz sem material */
  let LV = 0; const livre = f => { LV++; try { return f(); } finally { LV--; } }, fixaO = k => !!(MOVEL[NIV[k] ? NIV[k][0] : k] || NIV[k] || NVC[k] || Object.hasOwn(COISAS, k) && !COISAS[k].muda);
  /* estrada de enfeite: quadrados do mesmo caminho de areia do píer (servidor/estrada.js). es: os que já existem */
  const ESTRADA = { n: 'Estrada', c: { pedra: 2 }, max: 600 }, podeEstrada = (m, mc, viva, es, i, j) => {
    if (abs(i) > 30 || abs(j) > 30) return { e: 'Longe demais do meio da ilha' }; const x = (i + .5) * LADO, z = (j + .5) * LADO, k = quadPasto(x, z), y = altM(m, x, z); if (es.includes(k)) return { e: 'Já tem estrada aqui' }; if (mc.has('p' + i + ',' + j)) return { e: 'O piso já cobre este lugar' };
    if (y < .6) return { e: 'Perto demais da água' }; for (const a of [-1, 1]) for (const b of [-1, 1]) if (altM(m, x + a * 1.4, z + b * 1.4) < .25) return { e: 'Perto demais da água' };
    for (const p of m.plantas) if (!TIPOS[p.tipo].mao && viva(p.idx) && ateCelula(p.x, p.z, i, j) < p.r * .4) return { e: falta(p) }; if (es.length >= ESTRADA.max) return { e: `Cabem ${ESTRADA.max} pedaços de estrada` }; return { y };
  };
  // dá para pôr esta peça aqui? devolve {y} com a altura, ou {e} com o motivo. viva(n): a planta n está de pé. ob: o que já está construído (presentes)
  // a: o andar; nv: o nível do material. troca: a peça que sai do lugar (o material dela volta)
  function podePor(m, mc, viva, bau, t, i, j, r, ob = presentes(), a = 0, nv = 1) {
    if (abs(i) > 30 || abs(j) > 30) return { e: 'Longe demais do meio da ilha' }; const cel = i + ',' + j, S = suf(a);
    const velha = mc.get(chavePeca(t, i, j, r, 0, 0, a)); if (velha && velha[0] == t && !(t == 'e' && velha[3] != r)) { const n = nvPeca(velha); if (t == 'p' && !a && nv != 3 && ob.some(([k, A]) => ehFogueira(k) && ateCelula(A[0], A[1], i, j) < .85)) return { e: 'A fogueira está em cima: aqui, só piso de pedra' }; return n < nv ? { y: velha[4], troca: velha, sobe: 1 } : { e: n > nv ? 'Já tem uma peça melhor aqui' : 'Já tem uma peça aqui' }; }
    if (t == 'e') {      // escada: o buraco em cima fica aberto
      if (a >= ANDARES - 1) return { e: 'A casa vai até o 3º andar' }; const p = mc.get('p' + cel + S); if (!p) return { e: 'A escada precisa de um piso embaixo' }; if (mc.has('p' + cel + suf(a + 1))) return { e: 'Tire o piso de cima antes' };
      if (!LV && bau && (bau[3] | 0) === a && ateCelula(bau[0], bau[1], i, j) < .5) return { e: 'O baú está no caminho' }; if (!LV) for (const [k, A, n] of ob) if ((A[3] | 0) === a && (a || !COISAS[k]) && ateCelula(A[0], A[1], i, j) < Math.min(tamanho(k, n).l, 1.2)) return { e: nomeOb(k) + ' no caminho' };
      return { y: p[4], troca: velha || mc.get('t' + cel + S) };
    }
    if (a && t == 'p') {      // piso de cima: nas paredes do andar de baixo
      if (a >= ANDARES) return { e: 'A casa vai até o 3º andar' }; if (mc.has('e' + cel + suf(a - 1))) return { e: 'A escada sobe por aqui' };
      const k = new Map(mc), q = ['p', i, j, 0, 0, nv, a]; k.set(chavePeca(...q), q); if (semApoio(k).includes(q)) return { e: 'O piso de cima precisa de uma parede embaixo, por perto' };
      const b = mc.get('p' + cel + suf(a - 1)), ws = bordasDe(i, j).map(e => mc.get('w' + e.join() + suf(a - 1))).filter(Boolean).map(w => w[4]), vs = vizinhas(i, j).map(c => mc.get('p' + c.join() + S)).filter(Boolean).map(p => p[4]);
      const y = b ? b[4] + ANDAR : ws.length ? Math.max(...ws) + ANDAR : Math.max(...vs); if (vs.some(v => abs(v - y) > .05)) return { e: 'O piso do lado está em outra altura' }; return { y, troca: mc.get('t' + cel + suf(a - 1)) };
    }
    if (!a && mc.corte && (t == 'e' ? mc.corte(...meioPeca([t, i, j, r])) : (t == 'd' || t == 'j') && sobraMuro(mc, [i, j, r]) < LADO - .05)) return { e: 'A muralha passa aqui: só cabe piso, parede e telhado' };
    if (t == 'p') {
      const CT = mc.corte && mc.corte((i + .5) * LADO, (j + .5) * LADO); let hi = -99, lo = 99; for (let a = 0; a < 5; a++) for (let b = 0; b < 5; b++) { if (CT && foraCorte(CT, (i + a / 4) * LADO, (j + b / 4) * LADO)) continue; const h = altM(m, (i + a / 4) * LADO, (j + b / 4) * LADO); if (h > hi) hi = h; if (h < lo) lo = h; }
      if (LV) { const al = max(hi, .85), l = vizinhas(i, j).map(c => mc.get('p' + c.join())).filter(Boolean).map(p => p[4]).sort((a, b) => b - a), y = l.find(y => al < y - .03); return { y: y ?? al + .45 }; }
      if (hi < -50) return { e: 'A muralha ocupa este lugar' }; if (lo < .5) return { e: 'Perto demais da água' }; const cx = (i + .5) * LADO, cz = (j + .5) * LADO, P = m.pier;
      if (abs(cx) < P.w + LADO / 2 && cz < P.z1 + LADO / 2) return { e: 'O caminho do píer fica livre' };
      for (const [k, A, nv] of ob) { if (A[3]) continue; if (k == 'cercado' ? cantos(k, A, 1.04, nv).some(c => ateCelula(...c, i, j) < .1) || [0, .5, 1].some(u => [0, .5, 1].some(v => noObjeto(k, A, nv, (i + u) * LADO, (j + v) * LADO, .1))) : pisoDe(mc, A[0], A[1]) === null && ateCelula(A[0], A[1], i, j) < tamanho(k, nv).p) return { e: nomeOb(k) + ' no caminho' }; if (k == 'farol' && nv > 1 && ateCelula(...doFarol(A, 0, FAROL[nv].B + 1), i, j) < .9) return { e: 'A porta do farol fica livre' }; }
      for (const p of m.plantas) if (!TIPOS[p.tipo].mao && ateCelula(p.x, p.z, i, j) < raioDe(p) + .1 && viva(p.idx)) return { e: falta(p) };
      const vs = vizinhas(i, j).map(c => mc.get('p' + c.join())).filter(Boolean).map(p => p[4]).sort((a, b) => b - a), novo = hi + .45, up = mc.get('p' + cel + suf(1)), cabe = y => up && up[4] - y < 2.3 ? { e: 'O andar de cima fica baixo demais aqui' } : { y };      // up: já existe o piso de cima neste quadro
      if (!vs.length) return hi - lo > ESTACA - .5 ? { e: 'Muito inclinado aqui' } : up && hi < up[4] - ANDAR - .03 ? { y: up[4] - ANDAR } : cabe(novo);
      // no mesmo nível de um vizinho, se o chão deixar; morro acima, um degrau que dá para subir andando
      const y = vs.find(y => hi < y - .03 && y - lo < ESTACA); if (y !== undefined) return cabe(y);
      return hi < vs[0] - .03 ? { e: 'O chão fica baixo demais' } : novo - vs[0] <= DEGRAU ? cabe(novo) : { e: 'O morro sobe demais: comece pelo lado mais alto' };
    }
    if (naBorda(t)) {
      if (!a && fechaMuro(mc, [i, j, r])) return { e: 'A muralha já fecha este lado' };
      if (a >= ANDARES) return { e: 'A casa vai até o 3º andar' }; const ys = ladosDe(i, j, r).map(c => mc.get('p' + c.join() + S)).filter(Boolean).map(p => p[4]), w = a && mc.get('w' + i + ',' + j + ',' + r + suf(a - 1)); if (w) ys.push(w[4] + ANDAR); if (!ys.length) return { e: a ? 'Precisa de uma parede embaixo ou de um piso ao lado' : 'A parede precisa de um piso ao lado' };
      if (LV) return { y: Math.max(...ys), troca: velha };
      if (bau && (bau[3] | 0) === a && bateBau([t, i, j, r], bau[0], bau[1], bau[2])) return { e: 'O baú está no caminho' };
      for (const [k, p, nv] of ob) if ((p[3] | 0) === a && bateBau([t, i, j, r], p[0], p[1], p[2], tamanho(k, nv))) return { e: nomeOb(k) + ' no caminho' };
      if (!a) for (const p of m.plantas) if (!TIPOS[p.tipo].mao && ateBorda(p.x, p.z, i, j, r) < raioDe(p) + .1 && viva(p.idx)) return { e: 'Tem uma planta ou pedra no caminho' };
      if (t != 'd' && bau) { const k = new Map(mc); k.set(chavePeca(t, i, j, r, 0, 0, a), [t, i, j, r, 0, 1, a]); if (!aberto(k, bau[0], bau[1], bau[3])) return { e: 'Deixe uma porta: o baú não pode ficar trancado' }; }
      return { y: Math.max(...ys), troca: velha };
    }
    if (a >= ANDARES) return { e: 'A casa vai até o 3º andar' }; if (mc.has('p' + cel + suf(a + 1))) return { e: 'Tem um andar em cima' }; if (mc.has('e' + cel + S)) return { e: 'A escada sobe por aqui' };
    if (!LV) for (const [k, [x, z]] of ob) if (k == 'chuva' || k == 'tanque') { if (ateCelula(x, z, i, j) < 1.2) return { e: (k == 'chuva' ? 'O coletor' : 'O tanque') + ' de chuva precisa de céu aberto' }; }
    const k = new Map(mc), p = ['t', i, j, 0, 0, nv, a]; k.set(chavePeca(...p), p); if (semApoio(k).includes(p)) return { e: 'O telhado precisa de uma parede por perto' };
    const chao = mc.get('p' + cel + S); if (chao) return { y: chao[4] + ALTURA };      // cada nível da casa tem o telhado na altura dele
    const ys = bordasDe(i, j).map(b => mc.get('w' + b.join() + S)).filter(Boolean).map(w => w[4] + ALTURA).concat(vizinhas(i, j).map(c => mc.get('t' + c.join() + S)).filter(Boolean).map(q => q[4])); return { y: Math.max(...ys) };
  }
  const GROSSO = .13;      // grossura da parede para cada lado da linha
  // a parede (ou porta) p está em cima do objeto (q: tamanho, sem dizer é o baú)? Vale o giro dele. 1 = bate na parede, 2 = tapa a porta
  function bateBau([t, i, j, r], x, z, ry = BAU[2], q = MOVEL.bau) {
    const s = Math.sin(ry), c = cos(ry), lin = (r ? i : j) * LADO, ini = (r ? j : i) * LADO; let u0 = 9, u1 = -9, g = 9; const lado = (r ? x : z) >= lin ? 1 : -1;
    for (const a of [-q.l, q.l]) for (const b of [-q.t, q.f]) { const X = x + a * c + b * s, Z = z - a * s + b * c, u = (r ? Z : X) - ini; u0 = Math.min(u0, u); u1 = max(u1, u); g = Math.min(g, lado * ((r ? X : Z) - lin)); }
    return u1 > -.1 && u0 < LADO + .1 && g < GROSSO - .02 ? 1 : t == 'd' && u1 > .8 && u0 < 2.2 && g < .85 ? 2 : 0;
  }
  /* encosta na parede mais perto: costas nela, frente para dentro, e desliza alinhado. Prende no canto e no meio da parede.
     giro: quartos de volta que a pessoa pediu. Fora de parede, mas em cima do piso, fica reto com a casa. Devolve nulo longe da casa */
  function encosta(mc, x, z, giro = 0, vira = 0, q = MOVEL.bau) {
    const i = floor(x / LADO), j = floor(z / LADO), piso = mc.has('p' + i + ',' + j), arr = v => Math.round(v * 100) / 100, Q = Math.PI / 2; giro &= 3; let m = null, md = Math.max(piso ? 1.35 : 1, q.t + .75);
    for (const b of bordasDe(i, j)) { const w = mc.get('w' + b.join()); if (!w || w[0] == 'd') continue; const d = ateBorda(x, z, ...b); if (d < md) { md = d; m = b; } }
    if (!m) return piso ? { x: Math.round(x * 4) / 4, z: Math.round(z * 4) / 4, ry: arr((Math.round(vira / Q) + giro) * Q) } : null;
    const r = m[2], lin = (r ? m[0] : m[1]) * LADO, s = (r ? x : z) >= lin ? 1 : -1, ry = (r ? s * Q : s > 0 ? 0 : 2 * Q) + giro * Q, fora = giro & 1 ? q.l : giro ? q.f : q.t, meio = giro & 1 ? q.f : q.l;
    const ini = (r ? j : i) * LADO, pa = [mc.has('w' + (r ? [i, j, 0] : [i, j, 1]).join()), mc.has('w' + (r ? [i, j + 1, 0] : [i + 1, j, 1]).join())], viz = [mc.has('p' + (r ? [i, j - 1] : [i - 1, j]).join()), mc.has('p' + (r ? [i, j + 1] : [i + 1, j]).join())];
    const lo = pa[0] ? GROSSO + .02 + meio : viz[0] === piso ? -9 : meio, hi = LADO - (pa[1] ? GROSSO + .02 + meio : viz[1] === piso ? -9 : meio); let u = lo > hi ? (lo + hi) / 2 : clamp((r ? z : x) - ini, lo, hi); if (lo <= hi) for (const k of [lo, hi, LADO / 2]) if (abs(u - k) < .32) u = clamp(k, lo, hi);
    const n = lin + s * (GROSSO + .02 + fora); return { x: arr(r ? n : ini + u), z: arr(r ? ini + u : n), ry: arr(ry), par: true };
  }
  // dá para pôr o objeto k aqui? devolve {y} ou {e} com o motivo. ob: o que já está construído; bau: onde está o baú; nv: nível do farol
  /* o mesmo no 2º e no 3º andar (an: 1 ou 2). Só o que cabe dentro de casa sobe */
  const SOBE = new Set(['bau', 'bau2', 'carp', 'pedr', 'carp2', 'pedr2', 'cama', 'lampiao', 'tocha', 'bigorna']);
  function lugarAlto(mc, k, x, z, ry, ob, bau, an) {
    if (!SOBE.has(k)) return { e: nomeOb(k) + ': só no chão ou no térreo' }; const A = [x, z, ry, an], q = tamanho(k), C = pontos(k, A, .85), y = pisoDe(mc, x, z, an); if (y === null) return { e: 'Precisa de piso embaixo' }; if (LV) return { y };
    if (C.some(c => pisoDe(mc, ...c, an) !== y)) return { e: 'Não cabe inteiro no piso' }; if (C.some(c => mc.has('e' + floor(c[0] / LADO) + ',' + floor(c[1] / LADO) + suf(an)))) return { e: 'A escada está no caminho' };
    for (const [o, p, n] of ob) if (o != k && juntos(k, A, o, p, 1, n)) return { e: nomeOb(o) + ' no caminho' }; if (k != 'bau' && bau && juntos(k, A, 'bau', bau, 1)) return { e: 'O baú está no caminho' };
    for (const p of mc.values()) if (naBorda(p[0]) && andarDe(p) === an) { const b = bateBau(p, x, z, ry, q); if (b) return { e: b == 2 ? 'Deixe a porta livre' : 'A parede está no caminho' }; }
    if ((k == 'bau' || k == 'bau2') && !aberto(mc, x, z, an)) return { e: 'O baú precisa de escada e porta para chegar nele' }; return { y };
  }
  // a fogueira neste ponto (com a volta dela) encosta em piso que não é de pedra?
  const emMadeira = (mc, x, z) => pontos('fogueira', [x, z, 0], .85).concat([[x, z]]).some(c => { const p = mc.get('p' + floor(c[0] / LADO) + ',' + floor(c[1] / LADO)); return !!p && nvPeca(p) !== 3; });
  function lugarMovel(m, mc, viva, k, x, z, ry, ob = presentes(), bau, nv = 1, an = 0) {
    if (an) return lugarAlto(mc, k, x, z, ry, ob, bau, an); if (furado(mc, x, z, .9) && pisoDe(mc, x, z) === null) return FURADO;
    const P = m.pier, q = tamanho(k, nv), fa = k == 'farol', ce = k == 'cercado', h = altM(m, x, z), y = pisoDe(mc, x, z), A = [x, z, ry], C = pontos(k, A, .85, nv), F = fa && baseFarol(m, A, nv); if (hypot(x, z) > 48 + (m.g || 0) * MAIS_G * 1.25 || (fa ? h < .25 || F.lo < -1.4 : LV ? h < .15 && y === null : h < .7 || C.some(c => altM(m, ...c) < .5))) return { e: 'Perto demais da água' };
    if (k == 'cocho' && y !== null) return { e: 'O cocho fica na terra, fora da casa' };
    if (!LV && abs(x) < P.w + q.q + .2 && z < P.z1 + q.q + .2) return { e: 'O caminho do píer fica livre' };
    if ((fa || ce) && (y !== null || pontos(k, A, 1, nv).some(c => pisoDe(mc, ...c) !== null))) return { e: `O ${MOVEL[k].n.toLowerCase()} fica no chão, longe do piso` };      // a fogueira fica na terra (com telhado em cima ou não) ou em piso de pedra; nunca em cima de madeira
    if (ehFogueira(k) && emMadeira(mc, x, z)) return { e: 'A fogueira não fica em cima de madeira: ponha na terra ou em piso de pedra' };
    if (!LV && k == 'chuva' && [[x, z], ...cantos(k, A, .75)].some(c => temTeto(mc, floor(c[0] / LADO), floor(c[1] / LADO)))) return { e: 'O coletor precisa de céu aberto' };
    if (LV) return fa && F.deg > 14 ? { e: 'A porta ficaria alta demais: gire o farol' } : { y: fa ? F.y : y === null ? h : y };
    if (C.some(c => pisoDe(mc, ...c) !== y)) return { e: y === null ? 'O piso está no caminho' : 'Não cabe inteiro no piso' };
    if (fa && nv > 1) {                                                // a porta precisa dar para o chão
      const X = doFarol(A, 0, q.B + PISADA * (F.deg + 1)), g = altM(m, ...X); if (F.deg > 14) return { e: 'A porta ficaria alta demais: gire o farol' }; if (g < -.5) return { e: 'A porta daria para o mar: gire o farol' }; if (g - F.y > .6) return { e: 'O morro tapa a porta: gire o farol' };
      for (let i = 0; i <= F.deg + 2; i++) { const [a, b] = doFarol(A, 0, q.B + PISADA * i); if (pisoDe(mc, a, b) !== null) return { e: 'O piso tapa a porta: gire o farol' }; for (const p of m.plantas) if (!TIPOS[p.tipo].mao && hypot(p.x - a, p.z - b) < raioDe(p) + .8 && viva(p.idx)) return { e: falta(p) }; }
    }
    if (ce) {                                                         // a cerca acompanha o morro, mas não vai em barranco
      const T = pontos(k, A, 1, nv).map(c => altM(m, ...c)); if (Math.max(...T) - Math.min(...T) > 2.6) return { e: 'Muito inclinado aqui' };
      for (const p of m.plantas) if (!TIPOS[p.tipo].mao && viva(p.idx) && noObjeto(k, A, nv, p.x, p.z, raioDe(p) + .2)) return { e: falta(p) };
    } else if (fa ? F.hi - F.lo > (nv > 1 ? 6 : 3.4) : y === null && pontos(k, A, .7).some(c => abs(altM(m, ...c) - h) > .5)) return { e: 'Muito inclinado aqui' };
    for (const [o, p, n] of ob) if (o != k && juntos(k, A, o, p, nv, n)) return { e: nomeOb(o) + ' no caminho' };
    if (k != 'bau' && bau && juntos(k, A, 'bau', bau, nv)) return { e: 'O baú está no caminho' };
    if (!ce) for (const p of m.plantas) if (!TIPOS[p.tipo].mao && hypot(p.x - x, p.z - z) < raioDe(p) + q.q && viva(p.idx)) return { e: fa ? falta(p) : 'Tem uma planta ou pedra no caminho' };
    for (const p of mc.values()) if (naBorda(p[0]) && !p[6]) { const b = bateBau(p, x, z, ry, q); if (b) return { e: b == 2 ? 'Deixe a porta livre' : 'A parede está no caminho' }; }
    if (y !== null && C.some(c => mc.has('e' + floor(c[0] / LADO) + ',' + floor(c[1] / LADO)))) return { e: 'A escada está no caminho' };
    if (k == 'bau' && !aberto(mc, x, z)) return { e: 'Deixe uma porta: o baú não pode ficar trancado' };
    return { y: fa ? F.y : y === null ? h : y };
  }

  // dá para pôr a coisa k aqui? devolve { y } (o ponto mais alto do chão embaixo dela) ou { e }. ob: tudo que já está na ilha, com as coisas; co: só as coisas
  /* cercas. pontas: as duas pontas de uma peça. currais: os pedaços de terra que elas fecham, achados num quadriculado de meio metro: a água de fora entra por onde não tem cerca, e o que sobra seco está fechado.
     Devolve { s: [[x0, z0, x1, z1, é porteira]], em(x, z): o número do pedaço, ou 0, l: as células de cada um, p: as porteiras de cada um, [ponto de dentro, ponto de fora] } */
  const pontas = o => { const L = (o.g || COISAS[o.k].l * 2) / 2, s = Math.sin(o.r), c = cos(o.r); return [[o.x - c * L, o.z + s * L], [o.x + c * L, o.z - s * L]]; }, ehCerca = o => !!(COISAS[o.k] && COISAS[o.k].cerca);
  const cruza2 = (ax, az, bx, bz, [cx, cz, dx, dz]) => { const d = (bx - ax) * (dz - cz) - (bz - az) * (dx - cx); if (abs(d) < 1e-9) return false; const t = ((cx - ax) * (dz - cz) - (cz - az) * (dx - cx)) / d, u = ((cx - ax) * (bz - az) - (cz - az) * (bx - ax)) / d; return t >= 0 && t <= 1 && u >= 0 && u <= 1; };
  const ateSeg = (x, z, [ax, az, bx, bz]) => { const ux = bx - ax, uz = bz - az, k = clamp(((x - ax) * ux + (z - az) * uz) / (ux * ux + uz * uz || 1), 0, 1); return hypot(x - ax - ux * k, z - az - uz * k); };
  function currais(co) {
    const s = (co || []).filter(ehCerca).map(o => { const [a, b] = pontas(o), L = hypot(b[0] - a[0], b[1] - a[1]) || 1, u = (b[0] - a[0]) / L * .08, w = (b[1] - a[1]) / L * .08; return [a[0] - u, a[1] - w, b[0] + u, b[1] + w, COISAS[o.k].cerca === 2 ? 1 : 0]; }), r = { s, em: () => 0, rumo: () => () => null, l: [], p: [] }; if (s.length < 3) return r;
    const q = .5, R = 52, N = 208, B = new Uint8Array(N * N), V = new Int16Array(N * N), F = new Int32Array(N * N), ce = i => (i + .5) * q - R + .0037, id = v => floor((v + R) / q), lim = v => max(0, Math.min(N - 1, v));
    for (const g of s) for (let j = lim(id(Math.min(g[1], g[3])) - 1); j <= lim(id(max(g[1], g[3])) + 1); j++) for (let i = lim(id(Math.min(g[0], g[2])) - 1); i <= lim(id(max(g[0], g[2])) + 1); i++) { if (cruza2(ce(i), ce(j), ce(i + 1), ce(j), g)) B[j * N + i] |= 1; if (cruza2(ce(i), ce(j), ce(i), ce(j + 1), g)) B[j * N + i] |= 2; }
    const enche = (k0, n, l) => { let t = 0; F[t++] = k0; V[k0] = n; while (t) { const k = F[--t], i = k % N, j = (k - i) / N; if (l) l.push(k); if (i < N - 1 && !(B[k] & 1) && !V[k + 1]) { V[k + 1] = n; F[t++] = k + 1; } if (j < N - 1 && !(B[k] & 2) && !V[k + N]) { V[k + N] = n; F[t++] = k + N; } if (i && !(B[k - 1] & 1) && !V[k - 1]) { V[k - 1] = n; F[t++] = k - 1; } if (j && !(B[k - N] & 2) && !V[k - N]) { V[k - N] = n; F[t++] = k - N; } } };
    enche(0, -1); for (let k = 0; k < V.length; k++) if (!V[k]) { const l = []; enche(k, r.l.length + 1, l); if (l.length < 14) { for (const c of l) V[c] = -1; continue; } r.l.push(l.map(c => [ce(c % N), ce(floor(c / N))])); r.p.push([]); }      // menos de 3,5 m² não prende ninguém
    // o caminho até um ponto, rodeando as cercas: passo(x, z) devolve o próximo ponto a seguir, ou nada se não tem como chegar
    r.rumo = (px, pz, livre) => { const D = new Int32Array(N * N), O = new Uint8Array(N * N); let a = 0, b = 0; const ko = lim(id(pz)) * N + lim(id(px)), vai = (k, n, d) => { if (D[n] || O[n]) return; if (!O[n]) { const x = ce(n % N), z = ce(floor(n / N)); if (hypot(x - px, z - pz) > .8 && s.some(g => ateSeg(x, z, g) < .42) || !livre(x, z)) { O[n] = 1; return; } } D[n] = d; F[b++] = n; }; D[ko] = 1; F[b++] = ko;
      while (a < b) { const k = F[a++], i = k % N, d = D[k] + 1; if (i < N - 1 && !(B[k] & 1)) vai(k, k + 1, d); if (k < N * (N - 1) && !(B[k] & 2)) vai(k, k + N, d); if (i && !(B[k - 1] & 1)) vai(k, k - 1, d); if (k >= N && !(B[k - N] & 2)) vai(k, k - N, d); }
      return (x, z) => { let k = lim(id(z)) * N + lim(id(x)), n = 0; if (!D[k]) { let m = 0; for (let v = -2; v < 3; v++) for (let u = -2; u < 3; u++) { const c = k + v * N + u; if (D[c] > 0 && (!m || D[c] < D[m]) && !cruzaCerca(s, x, z, ce(c % N), ce(floor(c / N)))) m = c; } if (!m) return null; k = m; } let bom = k; while (D[k] > 1 && n++ < 14) { let m = k; for (const c of [k + 1, k - 1, k + N, k - N]) if (D[c] && D[c] < D[m]) m = c; if (m === k) break; k = m; const cx = ce(k % N), cz = ce(floor(k / N)), L = hypot(cx - x, cz - z); let da = true; for (let q = .3; q < L && da; q += .3) { const c = lim(id(z + (cz - z) * q / L)) * N + lim(id(x + (cx - x) * q / L)); da = D[c] > 0; } if (!da) break; bom = k; } return D[bom] < 3 ? [px, pz] : [ce(bom % N), ce(floor(bom / N))]; }; };
    r.em = (x, z) => { const i = id(x), j = id(z); return i < 0 || j < 0 || i >= N || j >= N ? 0 : max(0, V[j * N + i]); };
    for (const g of s) if (g[4]) { const L = hypot(g[2] - g[0], g[3] - g[1]), nx = (g[3] - g[1]) / L * 1.1, nz = -(g[2] - g[0]) / L * 1.1, mx = (g[0] + g[2]) / 2, mz = (g[1] + g[3]) / 2, a = [mx + nx, mz + nz], b = [mx - nx, mz - nz], ka = r.em(...a), kb = r.em(...b); if (ka !== kb) { if (ka) r.p[ka - 1].push([a, b]); if (kb) r.p[kb - 1].push([b, a]); } }
    return r;
  }
  /* o curral por nível (dono, 30/12): 1 a cerca solta, 2 reforçada, 3 telhado de palha num lado, 4 rede em postes de ferro, 5 domo de bordo com vitrais. Regras em servidor/curral.js, desenho em public/curral.js.
     Na conta do dono, c.cbt = [{ x, z (um ponto lá dentro), nv, u (para quantos pedaços de 10 m² foi pago), f: 1 se foi de graça }]. Vale para o pedaço fechado em que o ponto está; se a cerca abrir, fica parado até ela fechar de novo.
     c[nv]: o que o nível pede para cada 10 m², no mínimo MINU pedaços; fixo: a mais, uma vez só; vida: de cada peça da cerca; R: até quantos metros do meio à cerca dá para cobrir; min5: m² do domo; lugar: quantos animais a mais cabem na ilha com um domo; sombra: a partir de que nível o calor não pesa nos animais de dentro */
  const CUR = { NV: 5, n: ['', 'cerca', 'cerca reforçada', 'telhado de palha', 'rede', 'domo de bordo'], vida: [180, 180, 400, 700, 1200, 2500], R: 11, MINU: 4, min5: 40, lugar: 10, sombra: 3, fixo: { 5: { r_coracao: 3, r_meteoro: 2 } },
    c: [null, null, { tabua: 8, pedra: 8, barra: 2 }, { fibra: 25, madeira: 8, corda: 2 }, { corda: 8, barra: 4, aco: 1 }, { tbordo: 100, aco: 25, brilhante: 6, perola: 8 }] };
  // onde fica o telhado de palha do curral f (formaCur): encostado no lado, sem porteira, que forma a reta mais comprida (até 30 cm de barriga); de dois iguais, o mais longe da porteira. { A, B: as pontas; L; ux, uz: de A para B; nx, nz: para dentro; d: quanto ele avança }
  const ladoPalha = f => {
    const P = f.p, n = P.length, C = [f.cx, f.cz], pg = f.g.map((g, i) => g && P[i]).filter(Boolean)[0] || C; let mel = null, ml = 0;
    for (let i = 0; i < n; i++) { const a = P[i]; for (let k = 1; k < n && !f.g[(i + k - 1) % n]; k++) { const b = P[(i + k) % n], L = hypot(b[0] - a[0], b[1] - a[1]); let reto = L > .5; for (let e = 1; e < k && reto; e++) { const p = P[(i + e) % n]; if (abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0])) / L > .30) reto = false; } if (!reto) break; const s = L + .02 * hypot((a[0] + b[0]) / 2 - pg[0], (a[1] + b[1]) / 2 - pg[1]); if (s > ml && L < 14) { ml = s; mel = [a, b]; } } }
    if (!mel) return null; const [A, B] = mel, L = hypot(B[0] - A[0], B[1] - A[1]), ux = (B[0] - A[0]) / L, uz = (B[1] - A[1]) / L; let nx = uz, nz = -ux; if ((C[0] - A[0]) * nx + (C[1] - A[1]) * nz < 0) { nx = -nx; nz = -nz; }
    let m = 99; const x = (A[0] + B[0]) / 2, z = (A[1] + B[1]) / 2; for (let i = 0; i < n; i++) { const [ax, az] = P[i], [bx, bz] = P[(i + 1) % n], vx = bx - ax, vz = bz - az, D = nx * vz - nz * vx; if (abs(D) < 1e-6) continue; const t = ((ax - x) * vz - (az - z) * vx) / D, u = ((ax - x) * nz - (az - z) * nx) / D; if (t > .3 && u >= 0 && u <= 1) m = Math.min(m, t); }
    return { A, B, L, ux, uz, nx, nz, d: Math.min(2.7, max(1.2, m * .62)) };
  };
  // o que está valendo: { pedaço fechado: o registro dele }, da lista l de c.cbt. Se a cerca cresceu e a parte nova não foi paga, não vale
  const cobreCur = (Q, l) => { const o = {}; for (const e of l || []) { const k = Q.em(e.x, e.z); if (k && unidCur(Q.l[k - 1].length) <= e.u && !(o[k] && o[k].nv >= e.nv)) o[k] = e; } return o; };
  // quantos pedaços de 10 m² tem um curral de n células (de 0,25 m²); o preço de um nível; o que já foi gasto até ele; e o próximo passo: { nv, c, maior: 1 se é só para cobrir a parte nova da cerca; rasgo: 1 se é para consertar a rede (e.rg: quantos rasgos a águia fez) }, ou null se está no máximo
  const unidCur = n => max(CUR.MINU, Math.ceil(n / 40)), custoCur = (nv, u) => { const t = {}; for (const k in CUR.c[nv]) t[k] = CUR.c[nv][k] * u; return t; }, somaC = (a, b, s = 1) => { for (const k in b) { a[k] = (a[k] || 0) + b[k] * s; if (!a[k]) delete a[k]; } return a; };
  const custoAte = (nv, u) => { const t = {}; for (let n = 2; n <= nv; n++) { somaC(t, custoCur(n, u)); somaC(t, CUR.fixo[n]); } return t; };
  const mudaCur = (e, u) => { if (e && e.nv === 4 && e.rg) return { nv: 4, c: { corda: 2 * e.u }, rasgo: 1 }; if (e && u > e.u) { const t = {}; for (let n = 2; n <= e.nv; n++) somaC(t, custoCur(n, u - e.u)); return { nv: e.nv, c: t, maior: 1 }; } const nv = (e ? e.nv : 1) + 1; return nv > CUR.NV ? null : { nv, c: somaC(custoCur(nv, u), CUR.fixo[nv]) }; };
  /* a volta do pedaço fechado k, vista de cima: { cx, cz, p: os cantos em volta do meio, g: [1 se o lado é porteira], R, a: m² }, ou { e: por que não dá para cobrir }. Q: o que currais devolve */
  function formaCur(Q, k) {
    const l = Q.l[k - 1]; if (!l) return { e: 'Feche a cerca antes' }; let cx = 0, cz = 0; for (const [x, z] of l) { cx += x / l.length; cz += z / l.length; } const ruim = { e: 'A cerca tem ponta para dentro: deixe quadrada ou redonda' }, bo = [], pt = [];
    for (const g of Q.s) { const L = hypot(g[2] - g[0], g[3] - g[1]) || 1, nx = (g[3] - g[1]) / L * .45, nz = -(g[2] - g[0]) / L * .45; if ([.15, .5, .85].some(t => { const x = lerp(g[0], g[2], t), z = lerp(g[1], g[3], t); return Q.em(x + nx, z + nz) === k || Q.em(x - nx, z - nz) === k; })) bo.push(g); }
    for (const g of bo) { const L = hypot(g[2] - g[0], g[3] - g[1]) || 1, u = (g[2] - g[0]) / L * .08, w = (g[3] - g[1]) / L * .08; for (const [x, z] of [[g[0] + u, g[1] + w], [g[2] - u, g[3] - w]]) { let perto = false; for (let i = 0; i < 12 && !perto; i++) perto = Q.em(x + cos(i / 12 * 6.2832) * .75, z + Math.sin(i / 12 * 6.2832) * .75) === k; if (!perto) continue; const q = pt.find(q => hypot(q[0] / q[2] - x, q[1] / q[2] - z) < .5); if (q) { q[0] += x; q[1] += z; q[2]++; } else pt.push([x, z, 1]); } }
    const p = pt.map(q => [q[0] / q[2], q[1] / q[2]]).sort((a, b) => atan2(a[1] - cz, a[0] - cx) - atan2(b[1] - cz, b[0] - cx)), n = p.length, g = []; if (n < 3 || Q.em(cx, cz) !== k) return ruim; let R = 0;
    for (let i = 0; i < n; i++) { const a = p[i], b = p[(i + 1) % n], m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; R = max(R, hypot(a[0] - cx, a[1] - cz)); for (const q of [a, m]) if (bo.some(s => cruza2(cx, cz, lerp(cx, q[0], .92), lerp(cz, q[1], .92), s))) return ruim; const s = bo.reduce((m_, s) => { const d = ateSeg(m[0], m[1], s); return d < m_[0] ? [d, s] : m_; }, [9, null]); if (s[0] > .6) return ruim; g.push(s[1][4] ? 1 : 0); }
    return { cx, cz, p, g, R, a: l.length / 4 };
  }
  // dá para cobrir o pedaço k com o nível nv? Devolve o motivo ou ''. m: a ilha com as árvores plantadas; pc: a casa; viva(idx); mv: os móveis de presentes
  function podeCur(m, pc, viva, mv, Q, k, nv) {
    const f = formaCur(Q, k); if (f.e) return f.e; if (nv < 3) return ''; if (f.R > CUR.R) return `Cerca grande demais: para cobrir, até ${CUR.R} m do meio até a ponta`; if (nv > 4 && f.a < CUR.min5) return `Pequeno demais para o domo: precisa de ${CUR.min5} m²`; if (LV) return '';
    for (const p of m.plantas) if (!TIPOS[p.tipo].mao && /^(madeira|bordo)$/.test(TIPOS[p.tipo].item) && viva(p.idx) && Q.em(p.x, p.z) === k) return 'Tem árvore lá dentro: corte antes'; for (const [, p] of pc) if (p[0] === 'p' && Q.em((p[1] + .5) * LADO, (p[2] + .5) * LADO) === k) return 'Tem casa lá dentro'; for (const [o, A] of mv || []) if (o === 'farol' && A && Q.em(A[0], A[1]) === k) return 'O farol está lá dentro'; return '';
  }
  // as paredes, portas e janelas do térreo como linhas, para os animais: eles não abrem porta. Casa alta, em cima de estacas, deixa passar por baixo
  const muros = (m, mc) => { const l = []; for (const [t, i, j, r, h, , an] of mc.values()) { if (!naBorda(t) || an) continue; const a = i * LADO, b = j * LADO, c = a + (r ? 0 : LADO), d = b + (r ? LADO : 0); if (h - altM(m, (a + c) / 2, (b + d) / 2) < 1.7) { const C = mc.corte && mc.corte((a + c) / 2, (b + d) / 2), q = C ? restaSeg(C, a, b, c, d) : [a, b, c, d]; if (q) l.push([...q, 0]); } } return l; };
  const cruzaCerca = (s, x0, z0, x1, z1, abre) => s.some(g => !(abre && g[4]) && cruza2(x0, z0, x1, z1, g));
  function podeCerca(m, mc, viva, ob, bau, co, k, x, z, r, g, gt) {
    const T = COISAS[k], L = g || T.l * 2, P = m.pier; if ((co || []).filter(o => o.k == k).length >= maxDe(k, gt)) return { e: `Cabem ${maxDe(k, gt)} na ilha` }; if (!(L > T.vai[0] - .05 && L < T.vai[1] + .05)) return { e: 'As pontas estão longe demais' };
    const [A, B] = pontas({ k, x, z, r, g: L }), sg = [...A, ...B]; let an = null; for (let i = 0; i <= 8; i++) { const a = A[0] + (B[0] - A[0]) * i / 8, b = A[1] + (B[1] - A[1]) * i / 8, h = altM(m, a, b); if (hypot(a, b) > 50 + (m.g || 0) * MAIS_G * 1.25 || h < (LV ? .1 : .5)) return { e: 'Perto demais da água' }; if (!LV && abs(a) < P.w + .4 && b < P.z1 + .6) return { e: 'O caminho do píer fica livre' }; if (pisoDe(mc, a, b) !== null) return { e: 'Fica na terra, fora da casa' }; if (LV) continue; if (furado(mc, a, b, .4)) return FURADO; if (an !== null && abs(h - an) > L * .16) return { e: 'Muito inclinado aqui' }; an = h; for (const [o, p, n] of ob) if (!p[3] && !(COISAS[o] && COISAS[o].cerca) && noObjeto(o, p, n, a, b, .1)) return { e: nomeOb(o) + ' no caminho' }; if (bau && !bau[3] && noObjeto('bau', bau, 1, a, b, .1)) return { e: 'O baú está no caminho' }; }
    for (const o of co || []) if (ehCerca(o)) { const [C, D] = pontas(o), d = (p, q) => hypot(p[0] - q[0], p[1] - q[1]) < .35; if (d(A, C) && d(B, D) || d(A, D) && d(B, C)) return { e: 'Já tem uma cerca aqui' }; const s0 = [...C, ...D], pp = ((B[0] - A[0]) * (D[1] - C[1]) - (B[1] - A[1]) * (D[0] - C[0])) / (hypot(B[0] - A[0], B[1] - A[1]) * hypot(D[0] - C[0], D[1] - C[1]) || 1); if (abs(pp) < .45 && (ateSeg((C[0] + D[0]) / 2, (C[1] + D[1]) / 2, sg) < .45 || ateSeg((A[0] + B[0]) / 2, (A[1] + B[1]) / 2, s0) < .45)) return { e: 'Já tem uma cerca aqui' }; }
    if (!LV) for (const p of m.plantas) if (!TIPOS[p.tipo].mao && ateSeg(p.x, p.z, sg) < raioDe(p) * .8 && viva(p.idx)) return { e: falta(p) }; return { y: altM(m, x, z) };
  }
  function podeCama(mc, ob, bau, co, k, x, z, r, an = 0) {
    const T = COISAS[k], A = [x, z, r, an], y = pisoDe(mc, x, z, an); if (co.filter(o => o.k === k).length >= T.max) return { e: `Cabem ${T.max} na casa` }; if (y === null) return { e: 'A cama fica em cima do piso da casa' }; if (LV) return { y };
    for (const [a, b] of pontos(k, A, 1)) { const i = floor(a / LADO), j = floor(b / LADO), h = pisoDe(mc, a, b, an); if (h === null || abs(h - y) > .12) return { e: 'Não cabe inteira no piso' }; if (!temTeto(mc, i, j, an)) return { e: 'Precisa de telhado em cima' }; if (mc.has('e' + i + ',' + j + suf(an))) return { e: 'A escada está no caminho' }; if (cruzaParede(mc, x, z, a, b, y + .5)) return { e: 'A parede está no caminho' }; }
    for (const [o, p, n] of ob) if (juntos(k, A, o, p, 1, n)) return { e: nomeOb(o) + ' no caminho' }; if (bau && juntos(k, A, 'bau', bau, 1)) return { e: 'O baú está no caminho' }; return { y };
  }
  /* onde a pessoa acorda: em pé ao lado da cama, no piso, sem parede nem escada no meio. Devolve [x, z, altura, para onde olha] */
  function ladoCama(mc, o, m) {
    const A = [o.x, o.z, o.r], n = o.a | 0, y = pisoDe(mc, o.x, o.z, n), T = COISAS.cama; for (const [u, w] of [[1, .2], [-1, .2], [1, -.5], [-1, -.5], [0, 1], [1, .7], [-1, .7]]) { const [x, z] = doFarol(A, u * (T.l + .5), w === 1 ? T.f + .55 : w); if (y === null || pisoDe(mc, x, z, n) === y && !cruzaParede(mc, o.x, o.z, x, z, y + .5) && !mc.has('e' + floor(x / LADO) + ',' + floor(z / LADO) + suf(n))) return [x, z, y === null ? altM(m, x, z) : y, o.r]; }
    return [o.x, o.z, y + .5, o.r];
  }
  /* lampião de parede. paredeDe: a parede lisa em que ele está preso: { p, y (altura da chapa) }, ou nulo sem ela. o: { x, z, r, a }, com r para onde ele olha.
     miraPar: o lugar na parede mais perto de (x, z), do lado de quem está em (px, pz); vira troca o lado */
  const LAMP_H = 1.7, LAMP_D = .085, NORT = [[0, 1], [1, 0], [0, -1], [-1, 0]];
  function paredeDe(mc, o) {
    const g = o.r / (Math.PI / 2), q = Math.round(g); if (!mc || abs(g - q) > .03) return null; const [nx, nz] = NORT[(q % 4 + 4) % 4], v = nx ? 1 : 0, a = o.x - nx * LAMP_D, b = o.z - nz * LAMP_D, L = v ? a : b, U = v ? b : a, n = Math.round(L / LADO), k = floor(U / LADO), u = U - k * LADO;
    if (abs(L - n * LADO) > .05 || u < .35 || u > LADO - .35) return null; const p = mc.get(chavePeca('w', v ? n : k, v ? k : n, v, 0, 0, o.a | 0)); return p && p[0] === 'w' ? { p, y: p[4] + LAMP_H } : null;
  }
  function miraPar(mc, x, z, px, pz, vira, an = 0) {
    let m = null, d = 1.7; for (const p of mc.values()) if (p[0] === 'w' && andarDe(p) === an) { const e = ateBorda(x, z, p[1], p[2], p[3]); if (e < d) { d = e; m = p; } } if (!m) return null;
    const [, i, j, v] = m, lin = (v ? i : j) * LADO, ini = (v ? j : i) * LADO, s = ((v ? px : pz) >= lin ? 1 : -1) * (vira & 1 ? -1 : 1), u = clamp(Math.round(((v ? z : x) - ini) * 4) / 4, .5, LADO - .5), q = v ? s > 0 ? 1 : 3 : s > 0 ? 0 : 2, a = lin + s * LAMP_D;
    return { x: v ? a : ini + u, z: v ? ini + u : a, ry: q * Math.PI / 2 };
  }
  function podeCoisa(m, mc, viva, ob, bau, co, k, x, z, ry, g, an = 0, gt = 1) {
    if (an && !SOBE.has(k) && !COISAS[k].par) return { e: nomeOb(k) + ': só no chão' };
    if (COISAS[k].bau) { if (!bau) return { e: 'Ponha o primeiro baú antes' }; if (nBaus(co) >= limBaus(gt)) return { e: `Cabem ${limBaus(gt)} baús na ilha` }; const A = [x, z, ry, an]; if (ob.some(([o, p]) => o === k && juntos(k, A, k, p, 1, 1)) || juntos(k, A, 'bau', bau, 1)) return { e: 'Já tem um baú aqui' }; return lugarMovel(m, mc, viva, k, x, z, ry, ob, bau, 1, an); }
    if (COISAS[k].de) { if ((co || []).filter(o => o.k === k).length >= COISAS[k].max) return { e: `Cabem ${OFMAX} na ilha` }; const A = [x, z, ry, an]; if (ob.some(([o, p]) => (o === k || o === COISAS[k].de) && juntos(k, A, o, p, 1, 1))) return { e: 'Já tem uma aqui' }; return lugarMovel(m, mc, viva, k, x, z, ry, ob, bau, 1, an); }
    if (COISAS[k].par) { if ((co || []).filter(o => o.k === k).length >= maxDe(k, gt)) return { e: `Cabem ${maxDe(k, gt)} na ilha` }; const w = paredeDe(mc, { x, z, r: ry, a: an }); if (!w) return { e: 'Precisa de uma parede lisa, sem porta nem janela' }; if ((co || []).some(o => o.k === k && (o.a | 0) === (an | 0) && hypot(o.x - x, o.z - z) < .45 && cos(o.r - ry) > .5)) return { e: 'Já tem uma luz aqui' }; return { y: w.y }; }
    if (COISAS[k].chao && pisoDe(mc, x, z) !== null) return { e: 'Fica na terra, fora da casa' };
    if (COISAS[k].luz) { if ((co || []).filter(o => o.k === k).length >= maxDe(k, gt)) return { e: `Cabem ${maxDe(k, gt)} na ilha` }; const A = [x, z, ry, an]; if (ob.some(([o, p]) => o === k && juntos(k, A, k, p, 1, 1))) return { e: 'Já tem uma luz aqui' }; return lugarMovel(m, mc, viva, k, x, z, ry, ob, bau, 1, an); }
    if (COISAS[k].big) { if ((co || []).filter(o => o.k === k).length >= maxDe(k, gt)) return { e: `Cabem ${maxDe(k, gt)} na ilha` }; if (ob.some(([o, p]) => o === k && juntos(k, [x, z, ry, an], k, p, 1, 1))) return { e: 'Já tem uma aqui' }; return lugarMovel(m, mc, viva, k, x, z, ry, ob, bau, 1, an); }
    if (COISAS[k].cama) return podeCama(mc, ob, bau, co || [], k, x, z, ry, an); if (!COISAS[k].muda && !COISAS[k].cerca && furado(mc, x, z, COISAS[k].l || 1)) return FURADO;
    if (COISAS[k].cerca) return podeCerca(m, mc, viva, ob, bau, co, k, x, z, ry, g, gt);
    if (COISAS[k].muda) { if (m.plantas.length - (m.bs || m).plantas.length >= limDe(ARVS, gt)) return { e: `Cabem ${limDe(ARVS, gt)} árvores plantadas na ilha` }; const ag = Date.now(); if (m.plantas.filter(p => jovem(p, ag)).length >= limDe(NOVAS, gt)) return { e: `Já tem ${limDe(NOVAS, gt)} mudas crescendo: espere uma` }; for (const p of m.plantas) if (!TIPOS[p.tipo].mao && (viva(p.idx) || !MUDA[p.tipo]) && hypot(p.x - x, p.z - z) < (p.tipo == 'arbusto' ? 1.2 : p.r + 1.5)) return { e: TIPOS[p.tipo].item == 'pedra' ? 'Perto demais de uma pedra' : p.tipo == 'arbusto' ? 'Perto demais de um arbusto' : 'Perto demais de outra árvore' }; }
    const T = COISAS[k], P = m.pier, A = [x, z, ry], C = pontos(k, A, 1), hs = C.map(c => altM(m, ...c)), hi = Math.max(...hs), lo = Math.min(...hs); if ((co || []).filter(o => o.k == k).length >= maxDe(k, gt)) return { e: `Cabem ${maxDe(k, gt)} na ilha` };
    if (hypot(x, z) > 48 + (m.g || 0) * MAIS_G * 1.25 || lo < (LV ? .1 : .8)) return { e: 'Perto demais da água' }; if (!LV && abs(x) < P.w + T.q + .2 && z < P.z1 + T.q + .2) return { e: 'O caminho do píer fica livre' };
    if (C.some(c => pisoDe(mc, ...c) !== null)) return { e: 'Fica na terra, fora da casa' }; if (LV) return { y: hi }; if (T.ceu && [[x, z], ...C].some(c => temTeto(mc, floor(c[0] / LADO), floor(c[1] / LADO)))) return { e: 'Precisa de céu aberto' }; if (hi - lo > .75) return { e: 'Muito inclinado aqui' };
    for (const [o, p, n] of ob) if (juntos(k, A, o, p, 1, n)) return { e: nomeOb(o) + ' no caminho' }; if (bau && juntos(k, A, 'bau', bau, 1)) return { e: 'O baú está no caminho' };
    for (const p of m.plantas) if (!TIPOS[p.tipo].mao && viva(p.idx) && noObjeto(k, A, 1, p.x, p.z, raioDe(p) + .1)) return { e: falta(p) }; return { y: hi };
  }

  // o lugar livre mais perto do de fábrica, quando ele está ocupado. Devolve [x, z, giro] ou nulo
  function vagaPara(m, mc, viva, k, ob, bau, nv = 1, de = PADRAO[k]) {
    const [x, z, r] = de; for (let d = 0; d < 34; d += 1.5) for (let a = 0; a < (d ? 14 : 1); a++) for (let g = 0; g < (nv > 1 ? 8 : 1); g++) { const X = d ? Math.round((x + cos(a * .449) * d) * 4) / 4 : x, Z = d ? Math.round((z + Math.sin(a * .449) * d) * 4) / 4 : z, R = r + g * Math.PI / 4; if (!lugarMovel(m, mc, viva, k, X, Z, R, ob, bau, nv).e) return [X, Z, R]; } return null;
  }

  // voo da flecha: onde ela está na fração k do caminho de a até b, e onde para antes por causa de morro ou parede
  /* caminho da flecha, de a até b, k de 0 a 1. h: quanto ela sobe no meio (sem ele, o tiro reto de sempre). lancaF: o tiro livre, para onde a mira aponta (d, vetor de tamanho 1), até para o céu: a flecha sobe, perde força e cai. chao(x, z): a altura de onde ela para. Devolve { b (onde cai), T (segundos), h } */
  const lancaF = (a, d, chao) => { const V = ARCO.vel, G = ARCO.g, em = t => [a[0] + d[0] * V * t, a[1] + d[1] * V * t - G * t * t / 2, a[2] + d[2] * V * t], cai = t => { const q = em(t); return q[1] < chao(q[0], q[2]) - .05; }; let t = .06; while (t < 6 && !cai(t)) t += .05; let x = max(0, t - .05), y = t; for (let i = 0; i < 7; i++) { const m = (x + y) / 2; cai(m) ? y = m : x = m; } return { b: em(y), T: y, h: G * y * y / 8 }; };
  const voo = (a, b, k, h = Math.hypot(b[0] - a[0], b[2] - a[2]) * .035) => { return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k + h * 4 * k * (1 - k), a[2] + (b[2] - a[2]) * k]; };
  function paraVoo(a, b, chao, parede, h) { let u = a; for (let i = 1; i <= 30; i++) { const k = i / 30, q = voo(a, b, k, h); if (i > 1 && i < 30 && chao(q[0], q[2]) > q[1] + .12) return k; if (parede(u, q)) return (i - .5) / 30; u = q; } return 1; }

  /* a jangada dos piratas vencidos: onde ela entra na lista de barcos da pessoa. Um lugar vago (o segundo vale mesmo com o píer no começo), ou no lugar da jangada mais fraca, do nível 1 ao 4. Sem lugar (null), ela é desmontada (JAN_P). É uma balsa (nível 5) de vela preta, com um canhão na proa: o mesmo barco em que eles chegam */
  // desmontar um barco: metade do que ele custou volta (um quarto, se estava quebrado), a jangada dos piratas dá JAN_P, e o que já foi entregue na obra volta inteiro. Item raro de peça pronta não volta. b: um de c.barcos
  const sobraB = b => {
    const g = {}, f = b.q ? .25 : .5, poe = (c, q) => { for (const k in c) g[k] = (g[k] || 0) + c[k] * q; }; let n0 = 2; if (b.pi) { poe(JAN_P, 1); n0 = JAN_NV + 1; } else if (b.n >= 1) poe({ madeira: TRONCOS, fibra: AMARRA }, f);
    for (let n = n0; n <= b.n; n++) poe(custoBarco(n, PORTOS.obra), f); for (const k in b.p || {}) if (PECAS_N[k]) poe(PECAS_N[k].c, f); for (const k in b.e || {}) if (!k.startsWith('r_')) g[k] = (g[k] || 0) + b.e[k];
    for (const k in g) if (!(g[k] = floor(g[k]))) delete g[k]; return g;
  };
  const JAN_P = { madeira: 14, tabua: 10, pano: 4, fibra: 8, prego: 6 }, JAN_NV = 5, tomaEm = (B, cais) => {
    for (let i = 0; i < 2; i++) { const b = B[i]; if (!b || !(b.n >= 1) && !b.q) return { i, novo: 1 }; }
    let m = -1; B.forEach((b, i) => { if (b.n < JAN_NV && (m < 0 || b.n < B[m].n)) m = i; }); return m < 0 ? null : { i: m, novo: 0 };
  };
  /* para onde a onda anda em um lugar do mar: longe das ilhas é sempre TMP.dir; a menos de PRAIA_D metros de uma praia ela vai para a ilha. É a mesma troca que a página desenha (praiaS, em jogo.js). ilhas: [{ x, z, m }] */
  const PRAIA_D = 132, ondaDir = (ilhas, x, z) => { let s = PRAIA_D, s2 = 999, q = null; for (const I of ilhas) { if (!I.m) continue; const a = x - I.x, b = z - I.z, D = hypot(a, b); if (D > I.m.r * 1.6 + PRAIA_D + 40) continue; const v = D - costa(I.m, atan2(b, a)); if (v < s) { s2 = s; s = v; q = I; } else if (v < s2) s2 = v; } return q && s2 - s > 12 ? atan2(q.x - x, q.z - z) : TMP.dir; };

  /* ── a muralha da ilha ── (regras em servidor/muralha.js, desenho em public/muralha.js)
     A volta da ilha é dividida em MURO.N trechos, sempre nos mesmos lugares: um anel dentro da praia, que desvia das árvores e das pedras do molde (anel). O trecho 0 fica de frente para o píer, e os outros seguem em volta.
     Na conta do dono, c.mu = { trecho: [material (o nível, de 1 a NV: madeira, pedra, bloco de pedra, ferro, ferro reforçado), portão (0 ou 1), vida em %, 1 se foi de graça, altura (0 normal, 1 alta, 2 muito alta), 1 se pagou o preço de 30/12 em diante] } e c.mq = { trecho: [material, portão, de graça, altura] }, os que caíram.
     v: vida do trecho; P: quanto da vida tem o portão; VAO: a menor meia largura da passagem dele (vao(L) dá a do trecho); canhao: quanto tira cada bala; H: altura normal; SOBE: quanto cada altura soma, em metros; mais: quanto cada altura soma no custo; forte: e na vida; E: meia grossura. velho: os preços de antes de 30/12, que são o que volta de quem levantou naquela época */
  const MURO = { N: 60, H: 2.6, SOBE: 1, ALTO: 2, mais: .5, forte: .25, E: .34, VAO: 1.15, dob: .31, P: .8, canhao: 1000, NV: 5,
    nv: [null, { n: 'madeira', c: { madeira: 12 }, v: 800 }, { n: 'pedra', c: { pedra: 50, barra: 2 }, v: 2000 }, { n: 'bloco de pedra', c: { bloco: 30, barra: 6 }, v: 4500 }, { n: 'ferro', c: { bloco: 12, barra: 20 }, v: 8000 }, { n: 'ferro reforçado', c: { aco: 30, brilhante: 2 }, v: 14000 }],
    por: [null, { madeira: 9, tabua: 6 }, { pedra: 40, tabua: 8, barra: 3 }, { bloco: 24, tabua: 12, barra: 10 }, { bloco: 10, barra: 28 }, { aco: 40, brilhante: 3 }],
    velho: { nv: [null, { madeira: 8 }, { bloco: 6 }, { bloco: 10, barra: 2 }], por: [null, { madeira: 6, tabua: 4 }, { bloco: 5, tabua: 4, barra: 1 }, { bloco: 8, tabua: 6, barra: 4 }] } };
  // meia largura da passagem do portão em um trecho de L metros: nos trechos compridos o portão é maior. dob: quanto as folhas ficam para dentro da linha
  MURO.vao = L => min(1.7, max(MURO.VAO, L / 2 - .5));
  const custoMuro = (nv, g, a = 0, velho) => { const c = velho && MURO.velho.nv[nv] ? MURO.velho[g ? 'por' : 'nv'][nv] : g ? MURO.por[nv] : MURO.nv[nv].c, t = {}; for (const k in c) t[k] = Math.ceil(c[k] * (1 + a * MURO.mais)); return t; }, vidaMuro = p => MURO.nv[p[0]].v * (p[1] ? MURO.P : 1) * (1 + (p[4] | 0) * MURO.forte), altMuro = a => MURO.H + (a | 0) * MURO.SOBE;
  /* o que muda ao pedir material nv, portão g e altura a em um trecho que está como p (ou vazio): nunca piora, e portão continua portão. { nv, g, a, c: quanto custa, troca: é outra peça (o material da antiga volta) }, ou null se já está assim. Só subir a altura custa a diferença */
  const mudaMuro = (p, nv, g, a) => { if (!p) return { nv, g, a, c: custoMuro(nv, g, a), troca: false }; const n = max(p[0], nv), q = g || p[1] ? 1 : 0, h = max(p[4] | 0, a); if (n === p[0] && q === (p[1] ? 1 : 0) && h === (p[4] | 0)) return null; const c = custoMuro(n, q, h); if (n !== p[0] || q !== (p[1] ? 1 : 0)) return { nv: n, g: q, a: h, c, troca: true }; const e = custoMuro(n, q, p[4] | 0), d = {}; for (const k in c) if (c[k] > e[k]) d[k] = c[k] - e[k]; return { nv: n, g: q, a: h, c: d, troca: false }; };
  const ANEIS = new WeakMap();
  const anel = m => {
    let A = ANEIS.get(m); if (A) return A; const N = MURO.N, K = 11, pt = [], pl = m.plantas.filter(p => p.tipo !== 'arbusto' && !TIPOS[p.tipo].mao), cu = [];
    for (let i = 0; i < N; i++) { const a = -PI / 2 + (i - .5) * 2 * PI / N, c = costa(m, a), l = []; for (let k = 0; k < K; k++) { const r = c - 7 - k * .5; l.push([Math.round(cos(a) * r * 100) / 100, Math.round(sin(a) * r * 100) / 100]); } pt.push(l); }
    for (let i = 0; i < N; i++) { const q = []; for (let k = 0; k < K; k++) for (let l = 0; l < K; l++) { const s = [...pt[i][k], ...pt[(i + 1) % N][l]]; let v = (k - l) * (k - l) * .12 + (k - 3) * (k - 3) * .02; for (const p of pl) { if (abs(p.x - s[0]) > 9 || abs(p.z - s[1]) > 9) continue; const f = p.r * .85 + .55 - ateSeg(p.x, p.z, s); if (f > 0) v += 4 + f * 3; } q.push(v); } cu.push(q); }
    let bv = Infinity, br = null; for (let k0 = 0; k0 < K; k0++) { let D = new Array(K).fill(Infinity); D[k0] = 0; const de = []; for (let i = 0; i < N; i++) { const E = new Array(K).fill(Infinity), d = new Array(K).fill(0); for (let k = 0; k < K; k++) for (let l = 0; l < K; l++) { const v = D[k] + cu[i][k * K + l]; if (v < E[l]) { E[l] = v; d[l] = k; } } D = E; de.push(d); } if (D[k0] < bv) { bv = D[k0]; br = []; let k = k0; for (let i = N - 1; i >= 0; i--) { k = de[i][k]; br[i] = k; } } }
    A = br.map((k, i) => pt[i][k]); let r0 = Infinity, r1 = 0; for (const p of A) { const r = hypot(p[0], p[1]); r0 = min(r0, r); r1 = max(r1, r); } A.r0 = r0; A.r1 = r1; ANEIS.set(m, A); return A;
  };
  // o trecho s: [x0, z0, x1, z1], contados do meio da ilha
  const trecho = (m, s) => { const A = anel(m), p = A[s], q = A[(s + 1) % MURO.N]; return [p[0], p[1], q[0], q[1]]; };
  // o ponto está do lado de dentro do trecho T (do mesmo lado que o meio da ilha)?
  const dentroT = (T, x, z) => { const u = T[2] - T[0], w = T[3] - T[1]; return ((x - T[0]) * w - (z - T[1]) * u) * (T[1] * u - T[0] * w) > 0; };
  // o trecho mais perto de (x, z): [qual, distância]
  const trechoPerto = (m, x, z, tem) => { const N = MURO.N, i0 = Math.round((Math.atan2(z, x) + PI / 2) / (2 * PI / N)); let b = -1, bd = Infinity; for (let q = -3; q < 4; q++) { const s = ((i0 + q) % N + N) % N; if (tem && !tem(s)) continue; const d = ateSeg(x, z, trecho(m, s)); if (d < bd) { bd = d; b = s; } } return [b, bd]; };
  /* o caminho reto de (x0, z0) a (x1, z1) cruza que trecho de pé? Devolve [qual, em que parte do caminho (0 a 1)] ou null. abre(s): o portão s está aberto para quem passa (só vale na passagem) */
  const cruzaMuro = (m, mu, x0, z0, x1, z1, abre) => {
    if (!mu) return null; const A = anel(m), r = hypot(x0, z0), R = hypot(x1, z1); if (r > A.r1 && R > A.r1 && hypot(x1 - x0, z1 - z0) < A.r0) return null; if (r < A.r0 - 5 && R < A.r0 - 5) return null; let b = null;
    for (const k in mu) {
      const [a, c, d, e] = trecho(m, +k), ux = d - a, uz = e - c, vx = x1 - x0, vz = z1 - z0, D = vx * uz - vz * ux; if (abs(D) < 1e-9) continue; const t = ((a - x0) * uz - (c - z0) * ux) / D, w = ((a - x0) * vz - (c - z0) * vx) / D; if (t < 0 || t > 1 || w < 0 || w > 1 || b && t >= b[1]) continue;
      if (mu[k][1] && abs(w - .5) * hypot(ux, uz) < MURO.vao(hypot(ux, uz)) && abre && abre(+k)) continue; b = [+k, t];
    }
    return b;
  };
  // dá para levantar o trecho s? pc, viva, mv (os móveis de presentes) e co: como em podePor. Devolve { e: por que não } ou {}
  const podeMuro = (m, pc, viva, mv, co, s) => {
    const T = trecho(m, s), n = q => (q.n || '').toLowerCase(); for (const p of m.plantas) if (p.tipo !== 'arbusto' && !TIPOS[p.tipo].mao && viva(p.idx) && ateSeg(p.x, p.z, T) < p.r * .8 + .3) return { e: TIPOS[p.tipo].item === 'madeira' || TIPOS[p.tipo].item === 'bordo' ? 'Tem uma árvore no caminho: corte antes' : 'Tem uma pedra no caminho: tire antes' };
    for (const [, p] of pc) if (!andarDe(p) && (p[0] == 'd' || p[0] == 'j' || p[0] == 'e') && (p[0] == 'e' ? corteDe(m, q => q === s)(...meioPeca(p)) : sobraMuro({ corte: corteDe(m, q => q === s, () => pc) }, [p[1], p[2], p[3]]) < LADO - .05)) return { e: `No caminho: ${PECAS[p[0]].n.toLowerCase()} da casa. Troque por parede` };
    for (const o of co || []) { const d = ehCerca(o) ? Math.min(...pontas(o).map(p => ateSeg(p[0], p[1], T)), ateSeg(o.x, o.z, T)) : ateSeg(o.x, o.z, T); if (d < (ehCerca(o) ? .4 : COISAS[o.k].horta ? 1.1 : .8)) return { e: 'No caminho: ' + n(COISAS[o.k]) + '. Mude de lugar' }; }
    for (const [k, A] of mv || []) if (A && !COISAS[k] && ateSeg(A[0], A[1], T) < (k === 'farol' ? 3 : 1.3)) return { e: 'No caminho: ' + n(MOVEL[k] || { n: k }) + '. Mude de lugar' }; return {};
  };
  // quanto custa consertar o que está machucado e levantar de novo o que caiu. O diamante do nível 5 só é pago na primeira vez
  const consertoMuro = (mu, mq) => { const t = {}; for (const k in mu || {}) if (mu[k][2] < 100 && !mu[k][3]) { const c = custoMuro(mu[k][0], mu[k][1], mu[k][4] | 0); for (const i in c) if (i !== 'brilhante') t[i] = (t[i] || 0) + Math.ceil(c[i] * (1 - mu[k][2] / 100) * .6); } for (const k in mq || {}) if (!(mu && mu[k]) && !mq[k][2]) { const c = custoMuro(mq[k][0], mq[k][1], mq[k][3] | 0); for (const i in c) if (i !== 'brilhante') t[i] = (t[i] || 0) + c[i]; } return t; };
  const CRUS_ = ['carne', 'sardinha', 'robalo', 'baiacu', 'atum', 'dourado', 'ovo', 'trufa'], ehComida = k => !!COME[k] || CRUS_.includes(k);
  return { OVOS, CHOCA, NINHO, VOO, PET_N5, JUNTA_G, soltaDe, semCouro, ehComida, PET_RAR, PET_JUNTA, PET, PETK, PET_XP, PET_NV, PET_B, PET_COR, PETS, sorteiaPeso, petV, petG, petVida, ESPV, alcArco, COME_T, GAIVOTA, AGUIA, ladoPalha, dentroT, desceCasa, PLANA, CUR, cobreCur, unidCur, custoCur, custoAte, mudaCur, formaCur, podeCur, METAIS, pecasM, FORMA_R, mina, MINA, MINERIO, PARTE_B, fechaMuro, ESTRADA, podeEstrada, MAOF, ENCOSTO, restaSeg, semParede, corteDe, foraCorte, meioPeca, LENHA, BAU_NV, quadS, quadB, usaB, PASTO, quadPasto, celPasto, calorEm, sedeX, GASTA_CAL, MUDA_C, NUNCA, voltaDe, CONJUNTOS, LAVA_AG, conjunto, BONUS, sorteiaBonus, textoBonus, bonusV, bonusSoma, vidaMax, corrida, lida, esperaArco, MOVI, NA_MAO, MIN_FAM, TESOUROS, NV_CAVA, CAVAS, ABISMO, CAVERNAS, cavD, veCava, naCava, mistura, sorteiaIlha, famDe, ondaDir, MURO, custoMuro, vidaMuro, altMuro, mudaMuro, anel, trecho, trechoPerto, cruzaMuro, podeMuro, consertoMuro, TMP, tmpEm, tmpF, tmpMolha, ehFogueira, emMadeira, tapado, livre, fixaO, OFMAX, todasDe, ehRaro, paredeDe, miraPar, fogoMolha, molhou, sobraB, fogoAte, sobTeto, DIFS, difIlha, nvIlha, maisGente, grande, MAIS_G, AVISO, limDe, maxDe, pecasMax, limBaus, PXS, PXR, PXN, sorte1, peixeNo, FURTA, veFur, nasCostas, CAVA, VEIOS, SOLO, Solo, terraAte, perfil, furado, POLVO, polvoT, andarFica, SOBE, MUDA, ARVS, MUDA_V, MUDA_S, tempoM, arvoredo, jovem, MORA: 4, TUTOR, TU_1, TU_NV, TU_FIM, BAU_CABE, BAUS, nBaus, cabeBau, somaBau, DIA, diaEm, muros, ladoCama, JAN_P, JAN_NV, tomaEm, pontas, ehCerca, currais, cruzaCerca, ateSeg, subeCasa, alturaT, RACAO, COCHO, CELEIRO, ehCel, comodos, VIZINHO, ANDAR, ANDARES, MATERIAL, custoPeca, vidaPeca, andarDe, nvPeca, suf, MEIAE, naEscada, alturaE, pisoAlto, temTeto, PORTOS, NV_CAIS, porto, PORTO_J, custoBarco, NAUS, NAU_MAX, CHEFE, PECAS_N, CANHAO, DEFESA, VELN, VELJ, casco, ESCADA, MEIAP, pisoB, cascoDe, noCasco, temBarco, montado, VIDAJ, BATE_V, CONSERTAJ, FORNO, FILA_F, NOME_F, OFICINA, FOGO, HV, EQUIP, RARO_EQ, ROUPA, ROUPAF, roupa, PROT, LUVA, BOTA, NOMES_R, assentaCasa, DUR, chove, chuvaEm, durMax, consertoEq, melhoraEq, FUNDO, PEIXE, ACHADO, CRU, COISAS, PLANTA, COME, SEM_ARB, SEM_CX, podeCoisa, NAVIO, meiaN, pisoNavio, noNavio, doNavio, LOJA, TETO, LIM, MI, MISSOES, VALE, RAROS, EV_1, EV_ENTRE, EV_AVISO, EVENTO, EVENTOS, VENENO, LENTO, FERA_DE, feras, SOLTA, noite, ASSA, CURA, COLETE, VCERCA, furos, estCerca, consertoCerca, ANDA, LIDA, DANO, ESPEC, ESPK, tempoA, alcA, armaDe, danoDe, danoFle, erraArco, APRI, LAGRI, MEL_B, MELF, chanceM, melDe, nvPic, protege, VIDA, estrago, conserto, encosta, bateBau, temLar, DENTRO, topoPar, GOLES, TRONCOS, AMARRA, NIVEIS, podeNivel, FEITIO, PILHA, FERRA, quadrados, usados, cabeMais, JAN, GADO, MANSOS, LEITE, CASTRO, CRIA, CRESCE, CERCA, PORTEIRA, nvCerca, NIV, nvDe, noObjeto, paredeCerca, CONVES, BAUJ, voo, paraVoo, lancaF, CORPO, FLECHA, ARCO, cruzaParede, LADO, ALTURA, MAX_PECAS, DEVOLVE_BAU, PECAS, naBorda, chavePeca, mapaCasa, bordasDe, ladosDe, vizinhas, coberta, pisoDe, semApoio, podePor, lugarMovel, MOVEL, PADRAO, lugarDe, CAIS, NVC, nvCais, noDeque, ALA, ala, bracos, vagaP, cascoCod, presentes, vagaPara, ocupada, tamanho, FAROL, NV, ANTES, nvFarol, ESPELHO, PISADA, INI, PLAT, VAO, EIXO, ABRE, praFarol, doFarol, baseFarol, pisoFarol, tetoFarol, paredeFarol, juntos, ateBorda, MAR, NEBLINA, CEL, MOLDES, N_CASAS, TESOUROS, FIX, BAU, MESA, TIPOS, BICHOS, forca, extras, fartura, farturaC, ITENS, OBRAS, INICIANTE, PARTE, CASAS, LUGARES, tesouros, VAGAS, nivel, hash, ruido, fbm, costa, lavaM, lavaEm, altM, altI, afunda, lugarCaixa, dif, clamp, lerp, sorteio };
});
