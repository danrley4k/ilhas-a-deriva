'use strict';
// Um mar: até 8 ilhas de jogadores e 12 de tesouro. Tudo que acontece nele é decidido aqui e avisado a quem está por perto.
const M = require('../public/mundo.js');
const { codigoN, codigoB, sincN } = require('./nau.js');
const { vazio, mascara, carga, cabe, corDe, bauDe, maxV, nomeLimpo } = require('./contas.js'), baus = require('./baus.js'), cad = require('./cadeado.js');
const { hypot, atan2, sin, cos, PI, min, max, abs, floor, random, exp } = Math;
const r2 = v => Math.round(v * 100) / 100, ri = (a, b) => a + floor(random() * (b - a + 1));
const tutor = require('./tutor.js'), eqb = require('./eqbase.js');
const PERTO = 380, LONGE = 470, VISTA = 620;      // detalhes da ilha; quando esquece; até onde a neblina deixa ver
const COSTA_T = 72, costa = (x, z) => M.LUGARES.some(l => hypot(x - l[0], z - l[1]) < COSTA_T);      // tubarão não caça nem passeia a menos disto do meio de uma ilha: perto da praia dá para nadar
const NTUB = 108, TOCA = 60, FARO = 42, LONGE_T = 120, AVISO_T = 3;      // AVISO_T: segundos que o tubarão ronda de perto antes de atacar
const VALOR = [...M.ITENS.filter(M.ehRaro), 'ovofenix', 'ovodourado', 'ovopapagaio', 'ovocoruja', 'ovopelicano', 'ovoaguia', 'ovogaivota', ...M.MOVI.map(k => 'm_' + k), 'brilhante', 'diamante', 'aco', 'barrao', 'tbordo', 'bala', 'polvora', 'barra', 'barcobre', 'bordo', 'obsidiana', 'ouro', 'perola', 'metal', 'ferro', 'cobre', 'enxofre', 'bloco', 'tabua', 'pano', 'couro', 'la', 'pena', 'corda', 'prego', 'bolo', 'torta', 'jantar', 'queijo', 'omelete', 'sopa', 'ovof', 'trufa', 'chocadeira', 'jaula', 'armadilhar', 'armadilha', 'ovo', 'leite', 'assada', 'dourado', 'atum', 'peixea', 'baiacu', 'robalo', 'sardinha', 'batata', 'cenoura', 'abobora', 'melancia', 'mandioca', 'milho', 'carne', 'coco', 'fruta', 'fibra', 'pedra', 'madeira'], RESSACA = (+process.env.RESSACA || 600) * 1e3;      // o que entra primeiro na mochila; de quanto em quanto tempo o mar leva o que está solto no chão
const MARCA = (+process.env.MARCA || 600) * 1e3;      // quem derrota alguém fica este tempo de nome vermelho (c.rub), e quem foi derrotado, protegido dos outros jogadores (c.imu)
const temSem = o => !!(o && o.sem && Object.keys(o.sem).length);      // tem semente ou muda neste monte do chão
const falta = t => t > Date.now() ? Math.ceil((t - Date.now()) / 1000) : undefined;
const HORA = 3600e3, CASAS = M.CASAS, NILHAS = M.LUGARES.length, EVENTOS = M.EVENTOS, CAVAS = M.CAVAS;
const inteiro = (v, n) => Number.isInteger(v) && v >= 0 && v < n;
const SO_DONO = 60e3;      // a mochila de quem morreu: no primeiro minuto, só o dono pega
const manda = (j, o) => { if (j.ws.readyState === 1 && j.ws.bufferedAmount < 262144) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };

// o que a pessoa tem para pôr no fogo
const LONGE_IL = 140, ESP_CAR = 10e3;
class Mar {
  constructor(id, jogo) {
    this.id = id; this.jogo = jogo; this.js = new Map(); this.prox = 1; this.bolsas = []; this.res = 0; this.resA = false; this.voando = []; this.gado = []; this.tub = []; this.tiros = []; this.cors = []; this.tmp = null; this.tmpA = this.tmpN = 0; this.mol = { i: NILHAS, mol: 1, x: 0, z: 0, ini: [] }; this.arms = []; this.polvos = []; this.ev = null; this.evProx = Date.now() + M.EV_1; this.nv = { f: 0, ate: Date.now() + M.NAVIO.primeira * 1000, id: 0 }; this.vazioDesde = Date.now();
    this.ils = M.LUGARES.map(([x, z], i) => ({ i, x, z, m: null, conta: null, pc: new Map(), online: false, hp: [], volta: new Map(), cxs: [], ini: [], est: 0, t: 0, sink: 0, fora: 0, fim: 0 }));
    M.tesouros().forEach((k, i) => { const il = this.ils[CASAS + i]; il.m = M.mina(M.MOLDES[k], M.difIlha(il.i)); this.povoa(il); });
    this.povoaTubaroes();
  }

  /* ── ilhas ── */
  // a dificuldade da ilha do tesouro que está neste lugar agora: a sorteada (il.df), ou a de fábrica do lugar
  nvDe(il) { return (il.m && il.m.cava ? M.NV_CAVA : il.df === undefined ? M.nvIlha(il.i) : M.DIFS[il.df][1]) + (il.mais || 0); }
  receita(il) {
    if (!il.m) return { i: il.i, m: -1 }; const c = il.conta, ag = Date.now();
    return { i: il.i, m: il.m.base ?? il.m.i, df: il.df, g: il.m.g || undefined, pm: c ? this.fotoArv(c, ag) : undefined, e: [il.est, Math.round(il.t * 10) / 10, r2(il.sink), il.gente || 0], d: c ? { n: c.n, mo: c.mor.length ? this.jogo.gente(c).slice(1).map(o => o.n) : undefined, k: corDe(c), o: il.online ? 1 : 0, f: mascara(c), p: c.poder, v: M.nivel(c.xp), s: c.escudo > ag ? Math.ceil((c.escudo - ag) / 60000) : 0, be: this.bausFechados(c, ag), c: c.xp < M.INICIANTE ? 1 : 0, vb: this.fotoVagas(il), u: c.bp, mv: Object.keys(c.mv).length ? c.mv : undefined } : undefined };
  }
  // os barcos parados no píer: [morador, qual dos dois, o barco em um número, cor da vela]
  fotoVagas(il) { const l = this.parados(il).map(b => [b.p, b.i, b.cod, b.cor, b.bv ? 1 : undefined]); return l.length ? l : undefined; }
  detalhe(il) { const h = []; il.hp.forEach((v, k) => { if (v !== M.TIPOS[il.m.plantas[k].tipo].hp) h.push([k, v]); }); return { t: 'det', i: il.i, h, c: il.cxs.map(c => [r2(c.x), r2(c.z), r2(c.ry), c.ab ? 1 : 0, ...(c.tr ? [1] : [])]), p: il.conta && il.conta.casa.length ? il.conta.casa : undefined, dn: il.conta ? il.conta.dn : undefined, qb: il.conta && il.conta.qb.length ? il.conta.qb : undefined, mw: this.fotoMuro(il.conta), mwa: il.mwA && il.mwA.size ? [...il.mwA] : undefined, cq: il.conta ? il.conta.cq : undefined, cb: this.fotoCur(il.conta), pst: this.fotoPasto(il), es: il.conta && il.conta.es && il.conta.es.length ? il.conta.es : undefined, co: il.conta && il.conta.co && il.conta.co.length ? this.fotoCo(il.conta) : undefined, fg: il.conta ? this.fotoFogo(il.conta) : undefined, fs: il.conta ? this.fotoFogos(il.conta) : undefined, fn: il.conta ? this.fotoForno(il.conta) : undefined, cp: il.conta ? this.fotoForno(il.conta, 'cp') : undefined, pd: il.conta ? this.fotoForno(il.conta, 'pd') : undefined, cz: il.conta ? this.fotoForno(il.conta, 'cz') : undefined, of: il.conta ? this.fotoOf(il.conta) : undefined, cg: il.conta && il.conta.chg && il.conta.chg.length ? il.conta.chg : undefined, cv: this.fotoCav(il), bt: il.conta ? baus.topos(il.conta) : undefined, pt: this.fotoPets(il), ch: this.fotoChoc(il) }; }
  poeCasa(i, conta, online) {
    const il = this.ils[i], ag = Date.now(); il.m = null; il.mz = undefined; il.conta = conta; il.online = online; conta.lugar = { mar: this, i }; if (conta.lg !== i) { conta.lg = i; this.jogo.contas.suja(conta); } this.arvores(il);
    for (const k in conta.cortes) { const f = (conta.cortes[k] - ag) / 1000; if (f > 0) { il.hp[k] = 0; il.volta.set(+k, f); } else delete conta.cortes[k]; }
    il.ini = []; il.atq = null; il.pc = M.mapaCasa(conta.casa); il.pc.corte = this.corteC(il); this.poeSolo(il); for (const p of il.m.plantas) if (il.hp[p.idx] > 0 && M.ocupada(il.pc, conta.mv, mascara(conta), p, conta.co)) { il.hp[p.idx] = 0; il.volta.set(p.idx, 20); }      // nada nasce embaixo do piso
    // a fogueira que ficou em cima de madeira (valeu por uns minutos em 26/12) vai para o lugar livre mais perto
    { const f = M.lugarDe(conta.mv, 'fogueira'); if (conta.feitos.fogueira && M.emMadeira(il.pc, f[0], f[1])) { const l = M.vagaPara(il.m, il.pc, n => il.hp[n] > 0, 'fogueira', M.presentes(conta.mv, mascara(conta), conta.co), bauDe(conta), 1, f); if (l) { conta.mv = { ...conta.mv, fogueira: l }; this.jogo.contas.suja(conta); } } }
    this.gadoDeCasa(il); this.avisaIlha(il); return il;
  }
  // a ilha mudou de tamanho: o que já estava cortado continua igual, e a parte nova nasce inteira. Animal que ficou na água volta para o meio
  refazIlha(il) {
    const c = il.conta; this.arvores(il); il.pc.corte = this.corteC(il);
    for (const p of il.m.plantas) if (il.hp[p.idx] > 0 && M.ocupada(il.pc, c.mv, mascara(c), p, c.co)) { il.hp[p.idx] = 0; il.volta.set(p.idx, 20); } for (const a of this.gado) if (a.i === il.i && !a.jp && !a.mas && M.altM(il.m, a.x - il.x, a.z - il.z) < .5) { const [x, z] = this.foraDeCasa(il, 2, 5); a.x = a.tx = il.x + x; a.z = a.tz = il.z + z; }
  }
  tiraCasa(i) { const il = this.ils[i]; if (il.atq) this.somePiratas(il); this.gado = this.gado.filter(a => a.i !== i); if (il.conta) il.conta.lugar = null; il.m = null; il.conta = null; il.pc = new Map(); il.online = false; il.volta.clear(); if (this.pxs) for (const [id, p] of this.pxs) if (p.il === il) this.pxs.delete(id); for (const j of this.js.values()) { j.assin.delete(i); if (j.arr && j.arr.il === il) this.paraArrombar(j); } this.avisaIlha(il); }
  // ilha que ficou no mar sem ser mais a casa de ninguém: a antiga de quem foi morar com outra pessoa, ou a que mudou de lugar. Aparecia no mapa e não dava para fazer nada nela (dono, 30/12)
  semFantasma() { for (const il of this.ils.slice(0, CASAS)) { const c = il.conta, l = c && c.lugar; if (c && (c.mora || !l || l.mar !== this || l.i !== il.i)) { il.conta = null; this.tiraCasa(il.i); } } }
  avisaIlha(il) { this.todos({ t: 'ilha', r: this.receita(il) }); }
  povoa(il) {
    il.mz = undefined; this.poeSolo(il); il.hp = il.m.plantas.map(p => M.TIPOS[p.tipo].hp); il.volta.clear(); il.m.plantas.forEach(p => { if (M.TIPOS[p.tipo].mato && random() < .75) { il.hp[p.idx] = 0; il.volta.set(p.idx, 900 + random() * 2700); } }); il.cxs = []; il.ini = []; il.nv = il.gente = il.alf = il.nvF = il.mais = il.cp = il.nq = 0;
    for (let k = 0; k < il.m.cx; k++) { const [x, z] = M.lugarCaixa(il.m, il.cxs, random), loot = {}; for (const q in il.m.loot) loot[q] = max(0, ri(...il.m.loot[q])); if (loot.perola) loot.perola = random() < .3 ? 1 : 0; if (random() < .06) { const q = ['cenoura', 'batata', 'milho'][ri(0, 2)]; loot[q] = 1; } il.cxs.push({ x, z, ry: random() * 6, loot, ab: false }); }
    il.m.ini.forEach((tipo, k) => { const c = M.BICHOS[tipo].chefe ? { x: il.m.chefe[0], z: il.m.chefe[1] } : il.cxs[k % il.cxs.length], a = random() * 6.28; let x = c.x + cos(a) * 3, z = c.z + sin(a) * 3; if (M.altM(il.m, x, z) < .6 || M.lavaM(il.m, x, z)) { x = c.x + 1; z = c.z + 1; } this.bicho(il, tipo, il.x + x, il.z + z); });
    this.povoaGado(il); this.povoaSelv(il); this.levaArms(il.i); this.fortalece(il, this.nvDe(il)); this.poeBichos(il, M.mistura(il.m, il.nv).length, M.mistura(il.m, il.nv));
  }
  /* a ilha do tesouro tem a dificuldade dela (M.nvIlha), seja quem for que chegue: n é o nível dos bichos e das caixas. Quem já apanhou continua com a mesma parte da vida */
  fortalece(il, n) {
    const era = il.nv || 1; il.nv = n; for (const e of il.ini) { const f = this.fDe(il, e.tipo, e.camp); e.hp = e.hp / e.f.hp * f.hp; e.f = f; }
    this.poeBichos(il, M.extras(n) - M.extras(era)); this.poeFeras(il, M.feras(il.m.id, n) - (il.nvF ? M.feras(il.m.id, era) : 0)); il.nvF = 1; this.poeAlfa(il); this.enche(il);
  }
  // mais n bichos dos que já são da ilha, longe de quem está nela
  poeBichos(il, n, quais) {
    const tipos = quais || il.m.ini.filter(q => q !== 'rei' && !M.BICHOS[q].chefe), js = [...this.js.values()]; if (!tipos.length || !il.cxs.length) return;
    for (let k = 0; k < n; k++) for (let v = 0; v < 24; v++) { const c = il.cxs[(k + v) % il.cxs.length], a = random() * 6.28, r = 3 + random() * 8, x = c.x + cos(a) * r, z = c.z + sin(a) * r; if (M.altI(il, il.x + x, il.z + z) - il.sink < .6 || M.lavaM(il.m, x, z) || js.some(j => hypot(j.x - il.x - x, j.z - il.z - z) < 13)) continue; this.bicho(il, tipos[(k + v) % tipos.length], il.x + x, il.z + z); break; }
  }
  // o que as caixas rendem, pela dificuldade da ilha e por quantos estão nela. Caixa em que alguém já mexeu não muda
  enche(il) {
    const n = il.nv, q = M.farturaC(n) * (1 + .25 * (min(4, max(1, il.gente || 1)) - 1)); for (const k of il.cxs) { if (k.ab || k.u && k.u !== JSON.stringify(k.loot)) continue; k.b = k.b || { ...k.loot }; for (const i in k.b) if (k.b[i]) k.loot[i] = i === 'perola' ? k.b[i] : Math.floor(k.b[i] * q + random() * .99); if (n > 4 && !k.p && random() < min(.1, .01 * (n - 4))) { k.p = 1; k.b.perola = (k.b.perola || 0) + 1; k.loot.perola = (k.loot.perola || 0) + 1; } k.u = JSON.stringify(k.loot); }
  }
  // chegou mais gente na ilha (g pessoas ao mesmo tempo, conta até 4): aparecem mais bichos, o chefe aguenta mais e as caixas rendem mais. Não volta atrás até a maré levar tudo
  reune(il, g) {
    const era = il.gente || 1; il.gente = max(g, il.gente || 0); if (g <= era) return; const nb = il.m.ini.filter(q => q !== 'rei' && !M.BICHOS[q].chefe).length + M.extras(il.nv), nf = M.feras(il.m.id, il.nv), mais = n => M.maisGente(n, g) - M.maisGente(n, era);
    this.poeBichos(il, mais(nb)); this.poeFeras(il, mais(nf)); { const l = M.mistura(il.m, il.nv); if (l.length) this.poeBichos(il, mais(l.length), [...l].sort(() => random() - .5)); } this.enche(il); this.reforca(il);
  }
  // quantas pessoas estão em pé na ilha
  genteNa(il) { let n = 0; for (const j of this.js.values()) if (j.modo === 0 && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.2 && M.altI(il, j.x, j.z) - il.sink > 0) n++; return n; }
  bicho(il, tipo, x, z, camp) { const f = this.fDe(il, tipo, camp); il.ini.push({ id: this.prox++, tipo, f, hp: f.hp, x, z, hx: x, hz: z, dx: x, dz: z, yaw: random() * 6, cd: 0, golpe: -1, bt: false, rec: 0, kx: 0, kz: 0, brabo: 0, alvo: null, esp: random() * 3, vs: 0, esc: f.esc || 0 }); return il.ini[il.ini.length - 1]; }
  alt(x, z) { let m = -12; for (const il of this.ils) if (il.m && abs(x - il.x) < il.m.r * 1.76 && abs(z - il.z) < il.m.r * 1.76) { const h = M.altI(il, x, z) - il.sink; if (h > m) m = h; } return m; }

  /* ── o mar inteiro, para continuar igual depois de uma atualização do jogo ── */
  foto() {
    this.passoBur(); return { id: this.id, prox: this.prox, arms: this.arms.length ? this.arms : undefined, bolsas: this.bolsas, gado: this.fotoDoGado(), ils: this.ils.map(il => il.m ? { m: il.m.i, df: il.df, c: il.conta ? il.conta.id : undefined, hp: il.hp, v: [...il.volta], cxs: il.cxs, ini: il.ini.map(({ id, tipo, f, hp, x, z, hx, hz, yaw, camp, q }) => ({ id, tipo, camp, q: f.amg ? q : undefined, hp: f.chefe || tipo === 'rei' ? hp / f.hp * M.forca(tipo, il.nv).hp : hp, x, z, hx, hz, yaw })), est: il.est, t: il.t, sink: il.sink, fora: il.fora, fim: il.fim, pai: il.pai, nv: il.nv || 0, gente: il.gente || 0, mais: il.mais || undefined, cp: il.cp || undefined, vt: il.vt || undefined, cv: il.conta ? undefined : this.fotoSolo(il) } : null), ev: this.ev, evp: max(0, this.evProx - Date.now()), nv: { ...this.nv, ate: max(0, this.nv.ate - Date.now()) }, sol: this.fotoSoltas() };
  }
  restaura(f) {
    if (f.ev && f.ils[f.ev.i]) this.ev = f.ev; if (f.evp !== undefined) this.evProx = Date.now() + f.evp; if (f.nv) this.nv = { ...f.nv, ate: Date.now() + f.nv.ate };
    f.ils.forEach((s, i) => {
      const il = this.ils[i]; if (!s) return;
      if (i < CASAS) { const c = this.jogo.contas.m.get(s.c); if (!c || c.lugar) return; this.poeCasa(i, c, false); }
      else if (i >= CAVAS) { const m = M.MOLDES[s.m], p = this.ils[s.pai]; if (!m || !m.cava || !p || !p.m || !p.m.boca) return; il.pai = s.pai; il.df = 3; il.m = m; this.poeSolo(il); }
      else { if (i >= EVENTOS && !this.ev) return; if (i < EVENTOS) { const m = M.MOLDES[s.m]; if (!m || !m.T || m.ev) return; if (s.df >= 0) il.df = s.df; } il.m = i < EVENTOS ? M.mina(M.MOLDES[s.m], il.df ?? M.difIlha(i)) : M.MOLDES[s.m]; this.poeSolo(il); }      // a ilha sorteada continua a mesma depois de uma atualização
      if (s.hp.length !== il.m.plantas.length) { if (i >= CAVAS) { this.povoaCava(il); il.est = s.est; il.t = s.t; } else if (i >= CASAS) this.povoa(il); return; }      // a ilha mudou de forma na versão nova
      il.hp = s.hp.map((v, k) => min(v, M.TIPOS[il.m.plantas[k].tipo].hp)); il.volta = new Map(s.v); if (i < CASAS) return;
      il.cxs = s.cxs; il.nv = s.nv || 0; il.mais = s.mais || 0; il.cp = s.cp || 0; il.vt = s.vt || 0; il.ini = []; for (const e of s.ini) { if (!M.BICHOS[e.tipo]) e.tipo = 'sapo'; this.bicho(il, e.tipo, e.x, e.z, e.camp); Object.assign(il.ini[il.ini.length - 1], e); } for (const k of ['est', 't', 'sink', 'fora', 'fim']) il[k] = s[k]; il.gente = s.gente || 0; if (s.cv) { il.solo = new M.Solo(s.cv[0]); il.solo.raso(); }
      il.nvF = 1; if (!il.est && il.nv === this.nvDe(il)) this.poeFeras(il, M.feras(il.m.id, il.nv) - il.ini.filter(e => /^(lobo|urso|cobra)$/.test(e.tipo)).length);      // ilha em que ninguém pisou, guardada antes de uma mudança: ganha as feras que faltam
      if (il.nv !== this.nvDe(il)) { if (il.est) this.fortalece(il, this.nvDe(il)); else return this.povoa(il); } if (il.gente > 1) this.reforca(il);
    });
    this.bolsas = f.bolsas.map(b => ({ ...b, ...(b.ate ? { ate: max(b.ate, Date.now() + 300e3) } : {}), itens: { ...vazio(), ...b.itens } })); this.prox = f.prox; this.arms = f.arms || []; this.restauraGado(f.gado || []); this.restauraSoltas(f.sol);
  }

  /* ── corpo: vida, fome e sede são decididas aqui; o navegador só mostra ── */
  naAgua(x, z) { if (this.alt(x, z) > -1.8 || this.pisoN(x, z) !== null) return false; for (const il of this.ils) if (il.m && il.pc && il.pc.size && abs(x - il.x) < 60 && abs(z - il.z) < 60 && M.pisoDe(il.pc, x - il.x, z - il.z) !== null) return false;      // em cima de um piso construído sobre a água
    for (const il of this.ils) if (il.m && il.m.pier && abs(x - il.x) < 99 && abs(z - il.z) < 99 && M.noDeque(il.m, il.conta ? M.nvCais(mascara(il.conta)) : 1, x - il.x, z - il.z, .4)) return false; return true; }
  // carona: c = [de quem é a jangada, para o lado, para a frente, para onde olha], tudo visto de dentro dela
  carona(j, c) {
    if (c.length !== 4 || !c.every(Number.isFinite)) return null; const k = this.js.get(c[0]); if (!k || k === j || !k.jg || !k.d || k.d[11] <= -90) return null;
    const K = M.cascoDe(k.conta.feitos), w = max(-K.c - .1, min(K.c + .1, c[2])), lm = K.meia(w) + .12, u = max(-lm, min(lm, c[1])), s = Math.sin(k.d[10]), q = Math.cos(k.d[10]); return { id: k.id, k, x: k.jg[0] + u * q + w * s, z: k.jg[1] - u * s + w * q, u: r2(u), w: r2(w), l: r2(max(-7, min(7, c[3]))) };
  }
  // o que os outros recebem de cada um
  poeTxt(j) { const c = j.conta; j.txt = JSON.stringify([j.id, j.d, (c.feitos.vela ? 1 : 0) | (c.feitos.lanca ? 2 : 0) | (j.h ? 4 : 0) | (j.arc && c.feitos.arco ? 8 : 0) | (c.feitos.casco ? 16 : 0) | (c.feitos.leme ? 32 : 0) | (c.feitos.machado ? 64 : 0) | (c.feitos.colete ? 128 : 0) | (c.feitos.espada ? 256 : 0) | (c.feitos.espada2 ? 512 : 0) | (c.feitos.escudo ? 1024 : 0) | [0, 2048, 4096][M.FORMA_R[M.roupa(c.feitos, 2)]] | (j.lav === 2 && c.feitos.enxada ? 8192 : 0) | (j.lav === 3 && c.feitos.pa ? 16384 : 0) | (c.feitos.pj ? 32768 : 0) | (j.lav === 4 && c.feitos.especial ? M.ESPK.indexOf(c.feitos.especial) + 1 << 16 : 0) | (j.lav === 5 ? 1 << 24 : 0) | (j.bal ? 1 << 25 : 0) | (c.feitos.escudor ? 1 << 26 : 0) | (c.feitos.arcoal ? 1 << 27 : 0) | (c.feitos.picaretag ? 1 << 28 : 0) | (c.feitos.botasal ? 1 << 29 : 0), j.cc || 0, codigoN(c.feitos), j.bh || undefined, c.feitos.rp || undefined, c.feitos.ml || undefined, j.pil && j.pb ? [...j.pb, j.pil.id] : undefined, c.feitos.jk || undefined]); }
  /* de carona com o jogo parado (aba escondida, celular bloqueado): a jangada continua levando a pessoa, e é o servidor que diz onde ela está */
  levaParado(j, ag) {
    if (ag - j.anda < 600 || ag - (j.tLev || 0) < 400) return; const r = this.carona(j, j.cc); if (!r) return; const d = [...j.d]; d[0] += ag - max(j.anda, j.tLev || 0); d[1] = r2(r.x); d[3] = r2(r.z); j.tLev = ag; j.d = d; j.x = r.x; j.z = r.z; j.mudou = true; this.poeTxt(j);
  }
  /* onde a pessoa está em relação a uma jangada, para voltar igual se a conexão cair ou o jogo for atualizado.
     h: a altura (andar do farol ou da casa); j: a própria, no lugar onde ficou; em: em que ponto dela a pessoa está em pé; hb: a altura dos pés em relação ao barco (porão, convés ou o alto da cabine); dono, u, w: de carona na jangada de quem, e em que ponto do convés */
  lugarJ(j) {
    if (!j.d && j.veio) return j.veio;          // voltou agora e ainda não mandou onde está: continua valendo o lugar guardado
    const o = {}, k = j.cc && this.js.get(j.cc[0]); if (j.d) o.h = r2(j.d[2]); if (j.bh) o.hb = j.bh[0]; if (j.jg && j.d && j.d[11] > -90) o.j = [r2(j.jg[0]), r2(j.jg[1]), r2(j.d[10])]; if (k && j.modo === 0) { o.dono = k.conta.id; o.u = j.cc[1]; o.w = j.cc[2]; } else if (o.j && j.modo === 0) { const R = this.jangadaDe(j); if (R && R.k === j) { const dx = j.x - j.jg[0], dz = j.z - j.jg[1], s = sin(j.d[10]), c = cos(j.d[10]); o.em = [r2(dx * c - dz * s), r2(dx * s + dz * c)]; } } return o;
  }
  // na volta de uma atualização: a jangada que ficou no raso de uma ilha de jogador (a ilha pode ter crescido) vai para a água ao lado do píer. Na própria ilha, entra() ainda a leva para a vaga dela
  soltaRaso(v) {
    if (!v.j || this.alt(v.j[0], v.j[1]) < -1.4) return; const il = this.ils.find(o => o.m && o.m.pier && hypot(o.x - v.j[0], o.z - v.j[1]) < 80); if (!il) return;
    const s = v.j[0] < il.x ? -1 : 1; v.j = [r2(il.x + s * 23), r2(il.z + il.m.pier.z0 - 6), v.j[2]]; if (v.b || v.em) { v.x = v.j[0]; v.z = v.j[1]; if (v.em) { v.em = [0, 0]; delete v.hb; } }
  }
  // de volta: se o dono da jangada está no mar, a pessoa já volta em cima dela; senão, sobe assim que ele chegar (chamaCarona)
  posDe(j, v) {
    const p = { x: v.x, z: v.z, yaw: v.yaw, b: v.b, j: v.j, em: v.em, h: v.h, hb: v.hb, v: { j: v.j, em: v.em, h: v.h, hb: v.hb, dono: v.dono, u: v.u, w: v.w } }; if (!v.dono) return p; const c = this.jogo.contas.m.get(v.dono), k = c && c.j; j.espC = null;
    if (k && k.mar === this && k.jg) { const r = this.carona(j, [k.id, v.u, v.w, 0]); if (r) return { ...p, x: r.x, z: r.z, ca: [k.id, v.u, v.w] }; } j.espC = { dono: v.dono, u: v.u, w: v.w, hb: v.hb, ini: Date.now(), ate: Date.now() + 120e3 }; return p;
  }
  /* estava de carona e o dono do barco não voltou em ESP_CAR milissegundos (celular dormindo, por exemplo): em vez de ficar nadando no meio do mar, a pessoa vai para o leme do próprio barco, onde ele ficou. Sem barco no mar, para casa. Quem já saiu da água por conta própria fica onde está */
  salvaCarona(j, ag) {
    const e = j.espC, k = [...this.js.values()].find(o => o.conta.id === e.dono); if (k && k.jg || ag > e.ate) return; if (ag - e.ini < ESP_CAR) { if (j.modo === 2) j.imune = max(j.imune || 0, ag + 3000); return; }
    j.espC = null; if (j.modo !== 2 || !this.marFundo(j.x, j.z)) return; if (!j.jg || !j.d || !(j.d[11] > -90)) { this.jogo.voltaPraCasa(j); manda(j, { t: 'av', a: 'Você voltou para casa', b: 'O dono do barco em que você estava saiu do jogo.' }); return; }
    const [x, z] = j.jg, yaw = j.d[10]; j.x = x; j.z = z; j.yaw = yaw; j.modo = 1; j.cc = null; j.car = 0; j.folga = 60; j.anda = ag; j.imune = ag + 3000; manda(j, { t: 'tp', ep: ++j.ep, x: r2(x), z: r2(z), y: r2(yaw), b: 1, lm: 1 }); manda(j, { t: 'av', a: 'De volta ao seu barco', b: 'O dono do barco em que você estava saiu do jogo.' }); this.visao(j);
  }
  marFundo(x, z) { return this.alt(x, z) < -2; }
  chamaCarona(k) { for (const j of this.js.values()) { const e = j.espC; if (!e || e.dono !== k.conta.id) continue; if (e.ate < Date.now()) { j.espC = null; continue; } if (!k.jg || j.modo === 1 || j.cc || hypot(j.x - k.jg[0], j.z - k.jg[1]) > 60) continue; j.espC = null; manda(j, { t: 'ca', c: [k.id, e.u, e.w], hb: e.hb }); } }
  // em cima de alguma jangada: a da pessoa, a de outra ou a que ficou parada no píer
  noConves(x, z) {
    for (const il of this.ils) if (il.atq && il.atq.f !== 5 && hypot(x - il.atq.x, z - il.atq.z) < M.casco(M.JAN_NV).raio) return true;
    for (const p of this.cors) if (p.f !== 5 && hypot(x - p.x, z - p.z) < p.K.raio + 1.5) return true;
    for (const j of this.js.values()) if (j.jg && hypot(x - j.jg[0], z - j.jg[1]) < M.cascoDe(j.conta.feitos).raio) return true;
    for (const il of this.ils) if (il.conta && il.m && il.m.pier && this.pertoP([x, z], il)) for (const b of this.parados(il)) if (hypot(x - b.x, z - b.z) < b.K.raio + .3) return true; for (const S of this.soltasAqui()) if (hypot(x - S.x, z - S.z) < M.casco(0).raio) return true; return false;
  }
  corpo(j, dt, ag) {
    if (j.tom) return this.passoTombo(j, ag); const b = j.conta.corpo, mx = maxV(j.conta); if (b.v > mx) b.v = mx; if (j.imo) { b.v = mx; b.f = b.s = 100; j.ven = 0; return; } if (j.h && ag - j.mexeu > 1500) return;                  // menu aberto e parado: o tempo do corpo para
    b.f = max(0, b.f - dt * (100 / M.CORPO.fome + (j.d && (j.modo === 0 && j.d[5] > M.ANDA.corre * .8 || j.modo === 2 && j.d[5] > M.ANDA.nado * 1.3) ? M.CORPO.corre : 0)) * M.BOTA[M.roupa(j.conta.feitos, 4)]); b.s = max(0, b.s - dt * 100 / M.CORPO.sede * this.sedeCal(j, ag));
    if (j.ven > 0) { j.ven -= dt; b.v -= dt * M.VENENO; if (b.v <= 0) { j.ven = 0; return this.morre(j, 'veneno'); } if (j.ven <= 0) this.mostraCorpo(j); }
    if (b.f <= 0 || b.s <= 0) { b.v -= dt * 1.6; if (b.v <= 0) return this.morre(j, b.s <= 0 ? 'sede' : 'fome'); } else if (b.f > 45 && b.s > 45 && !(j.ven > 0)) b.v = min(mx, b.v + dt * 1.1);
    if (j.modo !== 0) return; if (this.aBordo(j)) b.v = min(mx, b.v + dt * 3); const il = this.ils.find(i => i.m && hypot(j.x - i.x, j.z - i.z) < i.m.r * 1.3); if (!il) return;
    if (this.noCalor(j, il, 5, ag)) b.v = min(mx, b.v + dt * 7);
    if (il.m.b === 'vulcao' && M.lavaEm(il, j.x, j.z)) { const h = (j.d ? j.d[2] : 0) - this.alt(j.x, j.z); if ((h < .25 || h > 1.7) && !this.aguentaLava(j, ag) && ag - (j.lava || 0) > 500) { j.lava = ag; this.fere(j, 14, 'lava'); } }
  }
  // conjunto de obsidiana: os primeiros segundos na lava não queimam. Depois de 10 s fora dela, vale de novo
  aguentaLava(j, ag) { if (M.conjunto(j.conta.feitos) !== 'obsidiana') return false; if (!j.lvIni || ag - j.lvFim > 10e3) j.lvIni = ag; j.lvFim = ag; return ag - j.lvIni < M.LAVA_AG; }
  // o calor onde a pessoa está (0 a 1): na Ilha Gelada e na caverna, nada. cal e tet ficam guardados por um segundo
  calorDe(j, ag) {
    if (ag > (j.calP || 0)) { j.calP = ag + 1000; const k = M.calorEm(ag / 1000), il = k > 0 && this.ils.find(i => i.m && hypot(j.x - i.x, j.z - i.z) < i.m.r * 1.3); j.cal = !(k > 0) || il && il.m.b === 'gelo' || M.naCava(j.x, j.z) >= 0 ? 0 : k; j.tet = j.cal > 0 && !!il && il.pc.size > 0 && M.temTeto(il.pc, floor((j.x - il.x) / 3), floor((j.z - il.z) / 3)); }
    return j.cal;
  }
  sedeCal(j, ag) { return M.sedeX(this.calorDe(j, ag), j.tet, j.modo === 2); }
  // bônus da arma: uma parte do dano que ela causa volta como vida
  curaDe(c, w) { return M.bonusV(c.feitos, M.armaDe(c.feitos, w), 'c'); }
  // a flecha também devolve vida (bônus do arco), só pelo que ela tirou mesmo
  curaFle(j, tirou) { this.cura(j, M.bonusV(j.conta.feitos, 'arco', 'c'), max(0, tirou)); }
  fleBicho(j, il, e, D) { const t = e.hp; this.fereBicho(j, il, e, D); this.curaFle(j, min(D, t)); }
  fleGado(j, a, D) { this.fereGado(j, a, D, j.x, j.z); this.curaFle(j, D); }
  fleGente(j, v, D) { const t = v.conta.corpo.v; this.fere(v, D, 'jogador', { n: j.conta.n, y: r2(atan2(v.x - j.x, v.z - j.z)) }); this.curaFle(j, min(D, t - v.conta.corpo.v)); }
  cura(j, pc, dano) { const c = j.conta, b = c.corpo; if (!pc || !(dano > 0) || !(b.v > 0) || b.v >= maxV(c)) return; b.v = min(maxV(c), b.v + dano * pc / 100); this.mostraCorpo(j); this.vidaMudou(j); }
  fere(j, d, q, mais) { const ag = Date.now(), b = j.conta.corpo; if (j.imo || ag < (j.imune || 0) || j.tom || j.mar !== this) return; if (q !== 'lava') { d = this.aguentaPet(j, max(1, Math.round(d * M.protege(j.conta.feitos))), q); this.gastaCorpo(j); } b.v -= d; const mo = b.v <= 0; manda(j, { t: 'd', d, q, h: max(0, Math.round(b.v)), ...mais }); if (mo) this.morre(j, q, mais && mais.n); else { this.mostraCorpo(j); this.vidaMudou(j); } }
  mostraCorpo(j) { const b = j.conta.corpo; j.co = [b.v, b.f, b.s]; manda(j, { t: 'co', v: r2(b.v), f: r2(b.f), s: r2(b.s), n: j.ven > 0 ? 1 : undefined }); }
  // a vida em % para quem está vendo a pessoa e para o grupo
  vidaMudou(j) {
    const c = j.conta, h = Math.round(max(0, min(1, c.corpo.v / maxV(c))) * 100); if (h === j.hp) return; j.hp = h; const s = JSON.stringify({ t: 'v', id: j.id, h }); for (const o of this.js.values()) if (o.ve.has(j.id)) manda(o, s);
    if (c.gr) for (const a of c.gr.m) if (a !== c && a.j) manda(a.j, { t: 'gv', id: c.id, h });
  }
  morre(j, q, n, ja) {                                              // a mochila fica no chão e a pessoa acorda em casa. Em grupo, antes disso, fica caída esperando ajuda (tombo.js)
    if (!ja && this.tomba(j, q, n)) return;
    const c = j.conta, ag = Date.now(), b = c.corpo; j.imune = ag + 4000; j.caiu = ag; j.ven = 0; if (j.pl) this.largaLeme(this.js.get(j.pl)); c.mortes = (c.mortes || 0) + 1; this.paraArrombar(j); j.ver = null; const cai = this.caiEq(j); manda(j, { t: 'mo', q, n, cai: cai.length ? cai.map(e => [e.k, e.r, e.bn]) : undefined }); this.larga(c, j.x, j.z, j.d ? j.d[2] : undefined, cai); this.perdePcx(c, j); j.petA = j.petB = null;
    const f = j.ferido; j.ferido = null; if (f && ag - f.em < 8000 && f.por.mar === this) { f.por.conta.du = (f.por.conta.du || 0) + 1; f.por.conta.rub = ag + MARCA; c.imu = ag + MARCA; this.xp(f.por.conta, 25); manda(f.por, { t: 'av', a: 'Você venceu ' + c.n, b: `A mochila ficou no chão. Seu nome fica vermelho por ${this.tempo(MARCA)}.` }); this.mudou(f.por); this.marcou(f.por); this.marcou(j); }
    b.v = maxV(c); b.f = max(b.f, 60); b.s = max(b.s, 60); this.mudou(j); this.jogo.voltaPraCasa(j); j.mar.mostraCorpo(j); j.mar.vidaMudou(j);
  }

  /* ── envio ── */
  todos(o) { const s = JSON.stringify(o); for (const j of this.js.values()) manda(j, s); }
  quemVe(i, o) { const s = JSON.stringify(o); for (const j of this.js.values()) if (j.assin.has(i)) manda(j, s); }
  naVista(x, z, r = VISTA) { for (const j of this.js.values()) if (hypot(j.x - x, j.z - z) < r) return true; return false; }

  // quem volta com o barco perto do próprio píer encontra ele na vaga; se estava em cima dele, vai junto
  entraVaga(j, pos, il) {
    if (j.conta.emp && j.conta.emp.so) return;      // a jangada solta fica onde está
    const em = hypot(pos.x - il.x, pos.z - il.z) < il.m.r * 1.35, p = pos.b ? [pos.x, pos.z] : pos.j; if (p ? !this.pertoP(p, il) : pos.b || !em) return; const v = this.vagaB(j, il).map(r2);
    if (pos.b) { pos.x = v[0]; pos.z = v[1]; pos.yaw = v[2]; return; } pos.j = v; if (pos.em) { const [u, w] = pos.em, s = sin(v[2]), q = cos(v[2]); pos.x = r2(v[0] + u * q + w * s); pos.z = r2(v[1] - u * s + w * q); }
  }
  entra(j, pos) {
    pos = this.veCavaPos(j, pos);
    if (M.temBarco(j.conta) && j.conta.lugar && j.conta.lugar.mar === this) this.entraVaga(j, pos, this.ils[j.conta.lugar.i]);
    j.mar = this; j.x = pos.x; j.z = pos.z; j.yaw = pos.yaw || 0; j.modo = pos.b ? 1 : 0; j.d = null; j.veio = pos.v || null; j.jg = pos.j ? [pos.j[0], pos.j[1]] : null; j.car = pos.ca ? pos.ca[0] : 0; j.cc = pos.ca ? [pos.ca[0], pos.ca[1], pos.ca[2], 0] : null; j.parado = false; j.mudou = false; j.ep++; j.folga = 60; j.anda = Date.now(); j.ve = new Set(); j.assin = new Set([NILHAS]); j.ven = 0; j.fundo = 0; j.arr = null; j.ver = null; j.chegou = Date.now(); j.imune = Date.now() + 3000; j.hp = Math.round(min(1, j.conta.corpo.v / maxV(j.conta)) * 100); this.js.set(j.id, j);
    const l = j.conta.lugar; manda(j, { t: 'mar', id: this.id, s: Date.now(), eu: j.id, cor: j.cor, fe: j.conta.fem || 0, vi: j.conta.vis, ep: j.ep, casa: l && l.mar === this ? l.i : null, pos: { x: r2(pos.x), z: r2(pos.z), y: r2(pos.yaw || 0), b: pos.b ? 1 : 0, ca: pos.ca, j: pos.j, em: pos.em, h: pos.h, hb: pos.hb }, ils: this.ils.filter(i => i.m).map(i => this.receita(i)), bo: this.bolsas.map(b => this.desenho(b)), ev: this.fotoEvento(), nv: this.fotoNavio(), tm: this.fotoTmp() });
    this.mandaSoltas(j); this.mandaPets(j); if (this.arms.length) this.mandaArm(j); this.gadoEntra(j); this.visao(j); for (const o of this.js.values()) if (o.tom) this.avisaTombo(o, j); this.mandaVin(j); if (this.jogo.historico) this.jogo.historico(j);      // as conversas das últimas 24 horas, daqui e do global
  }
  sai(j) { j.psc = null; this.soltaLeme(j); this.gadoSai(j); this.js.delete(j.id); j.arr = j.ver = null; const s = JSON.stringify({ t: 'x', id: j.id }); for (const o of this.js.values()) if (o.ve.delete(j.id)) manda(o, s); if (!this.js.size) this.vazioDesde = Date.now(); }
  visao(j) {
    for (const il of this.ils) { if (!il.m) continue; const d = hypot(j.x - il.x, j.z - il.z); if (d < PERTO) { if (!j.assin.has(il.i)) { j.assin.add(il.i); manda(j, this.detalhe(il)); } } else if (d > LONGE) j.assin.delete(il.i); }
  }

  /* ── ações dos jogadores ── */
  acao(j, d) {
    if (d.a === 'cvd') return this.desceCava(j, d.i); if (d.a === 'cvs') return this.saiCava(j); if ((d.a === 'cv' || d.a === 'jm' || d.a === 'pm') && M.naCava(j.x, j.z) >= 0) return;      // na caverna não se cava, não se planta e não se monta jangada
    if (j.tom) { if (d.a === 'dt') this.desiste(j); else if (d.a === 'fala') this.jogo.fala(j, d); return; } if (d.a === 'lv' && d.k === undefined) return this.ajuda(j, d.id);      // 'lv' com k é a venda no Navio Mercante, lá embaixo
    const c = j.conta, ag = Date.now(), casa = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null;
    const perto = (x, z, r) => hypot(j.x - x, j.z - z) < r, pe = j.modo === 0;
    const naOf = (il, k, r) => !!il.conta && !!il.m && perto(il.x, il.z, il.m.r * 1.5) && M.todasDe(il.conta.mv, il.conta.feitos[k], il.conta.co, k).some(l => perto(il.x + l[1], il.z + l[2], r)), naMesa = !!casa && naOf(casa, 'mesa', 3.8), emCasa = !!casa && perto(casa.x, casa.z, casa.m.r * 1.35),
      // qualquer bancada serve, a própria ou a dos outros. Longe da própria ilha só vale o que está na mochila
      emMesa = naMesa || this.ils.some(il => naOf(il, 'mesa', 3.8)), naForja = this.ils.some(il => naOf(il, 'forja', 4.4)), pertoBig = () => this.ils.some(il => il.conta && il.m && (il.conta.co || []).some(o => o.k === 'bigorna' && perto(il.x + o.x, il.z + o.z, 3.4))), paga = custo => this.paga(c, custo, !emCasa), bp = casa && bauDe(c), bq = this.qualBau(j, casa, d.b), noBau = bq >= 0, cheioB = () => nao('Baú cheio', `Suba o nível dele, ou ponha outro: até ${M.BAUS} por ilha.`), nao = (a, b = '') => manda(j, { t: 'av', a, b });
    const emAtaque = !!casa && !!casa.atq && (casa.atq.f === 2 || casa.atq.f === 3);
    switch (d.a) {
      case 'cs': { if (casa && pe && perto(casa.x, casa.z, casa.m.r * 1.35)) this.conserta(j, casa); return; }      // consertar a casa
      case 'b': {                                                   // bater em planta ou pedra
        if (!pe || !inteiro(d.i, NILHAS)) return; const il = this.ils[d.i]; if (!il.m || !inteiro(d.n, il.hp.length) || il.hp[d.n] <= 0) return;
        const p = il.m.plantas[d.n], x = il.x + p.x, z = il.z + p.z, tp = M.TIPOS[p.tipo], fe = tp.mao ? '' : tp.item === 'madeira' || tp.item === 'bordo' ? 'machado' : tp.item === 'pedra' || tp.pic ? 'picareta' : ''; if (ag - j.golpe < M.lida(c.feitos, fe) * 800 || !perto(x, z, p.r + 3.4)) return; const um = M.bonusV(c.feitos, fe, 'm'); j.golpe = ag; if (M.jovem(p, ag)) return nao(p.o.fa ? 'Ela parou de crescer' : 'Ainda está crescendo', p.o.fa === 1 ? 'Está sem água. Jogue um balde do tanque de chuva.' : p.o.fa === 2 ? 'De noite ela descansa. Volta com o sol.' : p.o.fa === 3 ? 'O solo está fraco. A chuva ou um balde de água recupera.' : `Falta ${M.tempoM(p.o.ate - ag)}.`);
        const t = M.TIPOS[p.tipo], g = {}; if (!t.mao && (t.item === 'madeira' && !c.feitos.machado || t.item === 'pedra' && !c.feitos.picareta)) return nao(t.item === 'pedra' ? 'Precisa de uma picareta' : 'Precisa de um machado', 'Faça em Criar.');
        if (t.mac && !c.feitos.machado2) return nao('Precisa do machado de ferro', 'O tronco de bordo é duro demais para o de pedra.'); if (t.pic > M.nvPic(c.feitos)) return nao(t.pic > 2 ? 'Precisa da picareta de ouro' : t.pic > 1 ? 'Precisa da picareta de ferro' : 'Precisa de uma picareta', 'Faça em Criar.');
        const lenha = t.item === 'madeira' || t.item === 'bordo', f2 = lenha ? c.feitos.machado2 : t.item === 'pedra' && M.nvPic(c.feitos) > 1, q = t.mao ? 1 : min(f2 ? 2 : 1, il.hp[d.n]), fim = (il.hp[d.n] -= q) <= 0;      // ferramenta de ferro: vale por duas batidas
        if (!t.mao && (lenha || t.item === 'pedra' || t.pic)) this.gasta(j, this.qualEq(c, lenha ? 'machado' : 'picareta'));
        if (t.mao) g[t.item] = 1; else
        if (t.item === 'madeira') { g.madeira = q + (fim ? 1 : 0); if (fim && p.tipo === 'palma') { g.fibra = 1; g.coco = 1; } else if (fim && p.tipo !== 'bordo') g.fibra = 1; }
        else if (t.item === 'bordo') g.bordo = 1;
        else if (t.item === 'pedra') { g.pedra = q + (fim ? 1 : 0); if (fim && p.tipo === 'negra') { if (random() < .4) g.metal = 1; if (random() < .6) g.enxofre = 1; } }
        else if (t.pic) { if (fim || random() < t.rende) g[t.item] = 1; else g.pedra = 1; }
        else { g.fibra = 2; g.fruta = 1; }
        if (fim) {
          const v = M.voltaDe(t, !!il.conta); il.volta.set(d.n, v); this.marcaCorte(il, d.n, v); if (p.o && v === M.NUNCA) il.tocos = ag + 8000;      // a plantada sai do lugar depois de cair
          if (lenha && M.MUDA[p.tipo] && random() < M.MUDA_C) this.daSemente(j, p.tipo); if (lenha && !t.mao) this.achaNinho(j, il, p.tipo, ag);
          if (v === M.NUNCA && !c.avArv) { c.avArv = 1; nao('Esta árvore não volta sozinha', 'Plante mudas na sua ilha. Às vezes a árvore deixa uma quando cai.'); }
        }
        if (um && random() * 100 < um) for (const k in g) { g[k]++; break; } if (t.pic && c.feitos.picaretag && random() < .25) for (const k in g) { g[k] *= 2; break; }      // bônus da ferramenta: um a mais
        this.quemVe(il.i, { t: 'n', i: il.i, n: d.n, h: il.hp[d.n], y: r2(atan2(x - j.x, z - j.z)), q: j.id }); this.maisPet(g, this.petCom(c, 'colhe')); this.da(j, g); this.colheu(j, g); if (t.item === 'fibra' && !t.mao) this.achaSemente(j, M.SEM_ARB, .08); if (t.mato && random() < .5) this.daSemente(j, t.mato, 1); if (fim && t.pic && il.m.id === 'meteoro') this.raro(j, 'meteoro'); this.xp(c, 1); return;
      }
      case 'e': {                                                   // bater em bicho
        if (!pe || ag - j.golpe < M.tempoA(c.feitos, d.w) * 700 || !inteiro(d.i, NILHAS + 1)) return; const il = this.ils[d.i] || this.mol, e = il.ini.find(e => e.id === d.e); if (!e || !perto(e.x, e.z, e.f.r + 4.4 + M.alcA(c.feitos, d.w)) || e.f.ave && e.y - (j.d ? j.d[2] : this.alt(e.x, e.z)) > 2.8) return; j.golpe = ag;
        const X = this.costas(j, e), D = this.poderEsp(j, il, e, d.w, M.danoDe(c.feitos, d.w)[0]) * X; if (X > 1) manda(j, { t: 'fc', x: X, e: e.id }); const cv = this.curaDe(c, d.w), tinha = e.hp; this.gastaArma(j, d.w); if (il.ini.includes(e)) { this.fereBicho(j, il, e, D); this.cura(j, cv, min(D, tinha)); } return;
      }
      case 'gb': {                                                  // bater em um animal
        if (!pe || ag - j.golpe < M.tempoA(c.feitos, d.w) * 700) return; const a = this.gado.find(a => a.id === d.id); if (!a || a.jp === j.id || !perto(a.x, a.z, 4.4)) return; j.golpe = ag;
        if (this.podeCacar(j, a)) { const D = M.danoDe(c.feitos, d.w)[0], cv = this.curaDe(c, d.w); this.gastaArma(j, d.w); this.fereGado(j, a, D, j.x, j.z); this.cura(j, cv, D); } return;
      }
      case 'jc': return this.consertaJ(j);
      case 'bp': return this.lemeParado(j, d.i === 1 ? 1 : 0, Number.isInteger(d.p) ? d.p : undefined);
      case 'lp': return this.pegaLeme(j, d.id);
      case 'ls': return this.soltaLeme(j);
      case 'ub': case 'ne': case 'np': case 'nr': case 'nd': case 'bds': if (pe) this.acaoNau(j, d); return;      // o navio, no píer (servidor/nau.js)
      case 'ca': this.tiroCanhao(j, d); return;
      case 'ra': case 'rw': return this.racao(j, d.a);                // pôr comida ou água no cocho dos animais
      case 'fn': case 'fp': if (pe) this.acaoForno(j, d); return;      // pôr na forja e pegar o que ficou pronto
      case 'as': case 'ap': case 'le': if (pe) this.acaoFogo(j, d); return;       // pôr para assar e pegar o que ficou pronto
      case 'p': {                                                   // bater em outro jogador
        if (!pe || ag - j.golpe < M.tempoA(c.feitos, d.w) * 700) return; const v = this.js.get(d.id); if (!v || v === j || v.modo === 1 || !perto(v.x, v.z, 4 + M.alcA(c.feitos, d.w))) return; j.golpe = ag;
        if (!this.podeFerir(j, v)) return;
        v.ferido = { por: j, em: ag }; if (v.arr) this.paraArrombar(v); const D = M.danoDe(c.feitos, d.w)[1], cv = this.curaDe(c, d.w), tinha = v.conta.corpo.v; this.fere(v, D, 'jogador', { n: c.n, y: r2(atan2(v.x - j.x, v.z - j.z)) }); this.alvoPet(j, null, null, v); this.cura(j, cv, max(0, min(D, tinha - v.conta.corpo.v))); this.gastaArma(j, d.w); this.pertoDe(j, { t: 'pf', id: v.id }); return;
      }
      case 'ar': {                                                  // atirar com o arco: em uma pessoa (v) ou em um bicho (i, e)
        if (!pe || !c.feitos.arco || ag - (j.tiro || 0) < M.esperaArco(c.feitos)) return; if (!(c.fl > 0)) return nao('Sem flechas', 'Faça mais em Criar.');
        const T = { j }; let ax, az, ay, dir = 0, vel = 0;
        if (Number.isInteger(d.v)) { const v = this.js.get(d.v), q = v && v.d; if (!q || v === j || !this.podeFerir(j, v)) return; T.v = v; ax = v.x; az = v.z; ay = v.modo === 2 ? .2 : q[2] + 1.05; dir = v.modo === 1 ? q[10] : q[4]; vel = v.modo === 1 ? max(0, q[11]) : q[5]; }
        else if (Number.isInteger(d.g)) { const a = this.gado.find(a => a.id === d.g); if (!a || a.jp === j.id || !this.podeCacar(j, a)) return; T.g = a; ax = a.x; az = a.z; ay = this.altG(a) + .4; dir = a.yaw; vel = a.vs; }
        else { if (!inteiro(d.i, NILHAS + 1)) return; const il = this.ils[d.i] || this.mol, e = il.ini.find(e => e.id === d.e); if (!e) return; T.il = il; T.e = e; ax = e.x; az = e.z; ay = this.altB(e) + (e.pir ? 1.05 : e.f.ht ? e.f.ht * .55 : .5 * e.f.e); dir = e.yaw; vel = e.vs; }
        const D = hypot(ax - j.x, az - j.z), y0 = (j.d ? j.d[2] : this.alt(j.x, j.z)) + 1.35; if (D > M.alcArco(c.feitos)) return nao('Longe demais', `O arco alcança ${M.alcArco(c.feitos)} metros.`);
        const ms = max(60, D / M.ARCO.vel * 1000); ax += sin(dir) * vel * ms / 1000; az += cos(dir) * vel * ms / 1000;      // mira onde o alvo vai estar: quem muda de direção escapa
        for (let k = 1; k < 12; k++) if (this.alt(j.x + (ax - j.x) * k / 12, j.z + (az - j.z) * k / 12) > y0 + (ay - y0) * k / 12 + .25) return nao('Tem um morro no caminho');
        for (const il of this.ils) if (il.pc.size && hypot(j.x - il.x, j.z - il.z) < 80 && M.cruzaParede(il.pc, j.x - il.x, j.z - il.z, ax - il.x, az - il.z, j.d ? j.d[2] + 1 : undefined)) return nao('Tem uma parede no caminho'); if (this.noMuro([j.x, y0, j.z], [ax, ay, az])) return nao('Tem uma muralha no caminho', 'Bata nela, ou mire e atire para quebrar.');
        c.fl--; j.tiro = j.golpe = ag; this.gasta(j, this.qualEq(c, 'arco')); this.mudou(j);
        // o tiro automático pode errar: quanto mais longe, mais fácil. A flecha passa do lado e cai no chão depois do alvo
        const er = random() < M.erraArco(D); if (er) { const X = (ax - j.x) / (D || 1), Z = (az - j.z) / (D || 1), l = (random() < .5 ? -1 : 1) * (1.2 + random() * 1.3 + (T.e ? T.e.f.r || .5 : .4)), q = 1.5 + random() * 4; ax += X * q - Z * l; az += Z * q + X * l; ay = max(0, this.alt(ax, az)) + .05; } else this.voando.push(Object.assign(T, { x: ax, z: az, ate: ag + ms }));
        const m = JSON.stringify({ t: 'fl', q: j.id, d: [r2(j.x), r2(y0), r2(j.z)], p: [r2(ax), r2(ay), r2(az)], ms: Math.round(er ? max(60, hypot(ax - j.x, az - j.z) / M.ARCO.vel * 1000) : ms), v: !er && T.v ? T.v.id : undefined, e: !er && T.e ? T.e.id : undefined, er: er ? 1 : undefined });
        for (const q of this.js.values()) if (hypot(q.x - j.x, q.z - j.z) < 160) manda(q, m); return;
      }
      case 'jt': return this.tomaJangada(j);
      case 'jm': return this.montaPraia(j);      // montar uma jangada na praia, e pegar o leme de uma solta (servidor/solta.js)
      case 'js': return this.pegaSolta(j, d.id);
      case 'gp': case 'gs': case 'gm': case 'gl': case 'gt': case 'go': return this.acaoGado(j, d);
      case 'at': {                                                  // atirar para onde a mira aponta: c = [x, y, z] de onde a flecha deve cair. Quem estiver no caminho na hora é atingido
        // d.v: tiro livre para uma direção, até para o céu (lancaF). ARCO.livre: até onde a mira alcança alguém ou o chão
        const tres = v => Array.isArray(v) && v.length === 3 && v.every(Number.isFinite); if (!pe || !c.feitos.arco || ag - (j.tiro || 0) < M.ARCO.espera || !tres(d.v) && !tres(d.c)) return; if (!(c.fl > 0)) return nao('Sem flechas', 'Faça mais em Criar.');
        const y0 = (j.d ? j.d[2] : this.alt(j.x, j.z)) + 1.35, dl = tres(d.v) ? hypot(...d.v) : 0; if (tres(d.v) && !(dl > .5 && dl < 2)) return; const lv = dl ? M.lancaF([j.x, y0, j.z], d.v.map(v => v / dl), (x, z) => max(0, this.alt(x, z))) : null; if (lv) d.c = lv.b;
        const D = hypot(d.c[0] - j.x, d.c[2] - j.z); if (!lv && (D < .5 || D > M.ARCO.livre + 3)) return; const h = lv ? lv.h : D > M.ARCO.alcance ? D * D * .00117 : undefined;
        const a = [j.x, y0, j.z].map(r2), b = [d.c[0], max(-6, min(y0 + 30, d.c[1])), d.c[2]].map(r2), casas = this.ils.filter(il => il.pc.size && hypot(j.x - il.x, j.z - il.z) < 80);
        const kf = M.paraVoo(a, b, (x, z) => this.alt(x, z), (u, q) => casas.some(il => M.cruzaParede(il.pc, u[0] - il.x, u[2] - il.z, q[0] - il.x, q[2] - il.z, (u[1] + q[1]) / 2)), h), T = lv ? lv.T * 1000 : max(60, D / M.ARCO.vel * 1000), n = this.nFle = (this.nFle || 0) % 1e6 + 1;
        c.fl--; j.tiro = j.golpe = ag; this.gasta(j, this.qualEq(c, 'arco')); this.mudou(j); this.voando.push({ livre: 1, ra: d.ra ? 1 : 0, j, a, b, kf, T, h, t0: ag, u: 0, n }); this.pertoDe(j, { t: 'fl', q: j.id, d: a, p: b, ms: Math.round(T), k: r2(kf), h: h && r2(h), n }, 160); return;
      }
      case 'fz': {                                                  // fazer um feixe de flechas
        if (!pe || !c.feitos.arco) return; if (c.fl >= M.FLECHA.max) return nao('Aljava cheia', `Cabem ${M.FLECHA.max} flechas.`); if (!paga(M.FLECHA.c)) return;
        const fn = M.FLECHA.n * (c.inv.pena > 0 ? 2 : 1); if (c.inv.pena > 0) c.inv.pena--; c.fl = min(M.FLECHA.max, c.fl + fn); this.mis(j, 'f', ['flecha'], fn); this.mudou(j); return;
      }
      case 'c': {                                                   // abrir caixa
        if (!pe || !inteiro(d.i, NILHAS)) return; const il = this.ils[d.i], k = il.cxs[d.c]; if (!k || k.ab || !perto(il.x + k.x, il.z + k.z, 3.4)) return; if (this.trancado(il, k)) return nao('Baú trancado', 'Vença o Guardião da caverna para abrir.');
        j.ver = { il, k, c: d.c }; return this.abreOuPega(j);
      }
      case 'm': {                                                   // pegar mochila caída
        const b = this.bolsas.find(b => b.id === d.id); if (!b || j.modo === 1 || !perto(b.x, b.z, 3.4) || Number.isFinite(b.h) && j.d && Number.isFinite(j.d[2]) && Math.abs(b.h - j.d[2]) > 2.8 && b.h > 1) return; if (b.so > ag && b.de !== c.id) return manda(j, { t: 'av', a: 'Espere um pouco', b: `No primeiro minuto só o dono pega. Faltam ${Math.ceil((b.so - ag) / 1000)} s.` }); j.ver = { b }; return this.abreOuPega(j);
      }
      case 'w': j.ver = { chao: 1, b: this.monte(j) }; return this.janela(j);          // abrir a mochila: do outro lado fica o chão
      case 'cf': { const q = j.ver && j.ver.sq; j.ver = null; if (q) this.fechaSq(j, q.il); return; }
      case 'rel': return this.mandaRel(j); case 'vg': return this.vingar(j, d); case 'qi': return this.bateIlha(j, d);      // relatório, vingança e quebrar (servidor/invasao.js)
      case 'pf': {                                                  // trocar de personagem
        const a = (d.v === 0 || d.v === 1) && this.jogo.contas.personagem(c, d.v), b = this.jogo.contas.visual(c, d.vi); if (!a && !b) return; for (const o of this.js.values()) if (o !== j && o.ve.has(j.id)) manda(o, this.quem(j)); return;
      }
      case 'cm': {                                                  // mover um item na janela aberta (d: 1 tira da mochila, 0 põe nela)
        const v = this.dentro(j); if (!v) return this.janela(j); if (!M.ITENS.includes(d.k) || !Number.isInteger(d.n) || d.n < 1) return; if (v.sq) return d.d ? nao('Este baú não é seu', 'Daqui só dá para levar.') : this.levaSaque(j, v, { [d.k]: d.n }); if (v.jan) return d.d && this.comCadeado(j, d.k) ? undefined : this.noBauJ(j, v.jan, { [d.k]: d.n }, d.d);
        const n = d.d ? min(d.n, c.inv[d.k]) : min(d.n, v.it[d.k] || 0, cabe(c, d.k)); if (n <= 0) return this.janela(j); if (!d.d) return this.pega(j, v, { [d.k]: n });
        c.inv[d.k] -= n; if (!carga(c)) c.comSaque = false; this.mudou(j); if (!v.o || v.o.s) { return this.derruba(j, { [d.k]: n }, v.o); }
        v.it[d.k] = (v.it[d.k] || 0) + n; const p = v.o.postos || (v.o.postos = {}); p[d.k] = (p[d.k] || 0) + n; this.mostra(v.o); return;
      }
      case 'gj': { const v = this.dentro(j); if (!v || !v.jan) return this.janela(j); return this.noBauJ(j, v.jan, Object.fromEntries(M.ITENS.filter(k => !cad.preso(c, k)).map(k => [k, c.inv[k]])), 1); }          // guardar tudo no baú da jangada
      case 'wj': { const R = this.jangadaDe(j); if (!R || j.modo !== 0 || !R.k.conta.feitos.casco && !R.k.conta.feitos.nau) return; if (R.k !== j && !this.jogo.noGrupo(c, R.k.conta)) return nao('Este baú é de ' + R.k.conta.n, 'Só quem está no grupo pode abrir.'); j.ver = { jan: R.k.conta }; return this.janela(j); }
      case 'ct': { const v = this.dentro(j); if (!v) return this.janela(j); if (v.sq) { const l = v.eq.map(e => e.id); if (Object.keys(v.it).length) this.levaSaque(j, v, v.it); for (const id of l) { const q = this.dentro(j); if (!q || !q.sq || !this.levaEq(j, q, id)) break; } return; } if (v.jan) return this.noBauJ(j, v.jan, v.it, 0); const g = this.quantoCabe(c, v.it), eq = v.o && v.o.eq ? v.o.eq.map(e => e.id) : []; if (Object.keys(g).length) this.pega(j, v, g); else if (!eq.length) this.janela(j); for (const id of eq) if (this.dentro(j) && !this.apanhaEq(j, id)) break; { const q = this.dentro(j); if (q && q.o === v.o) this.apanhaSems(j, q); } return; }
      case 'cd': {                                                  // arrastou para fora da janela: cai no chão
        if (!M.ITENS.includes(d.k) || !Number.isInteger(d.n) || d.n < 1) return; const n = min(d.n, c.inv[d.k]); if (n <= 0) return; c.inv[d.k] -= n; if (!carga(c)) c.comSaque = false; this.mudou(j); this.derruba(j, { [d.k]: n }); return;
      }
      case 'sfo': {                                                 // semente ou muda jogada fora: fica no chão com o resto
        const s = c.sem || {}, k = d.k; if (typeof k !== 'string' || !Object.hasOwn(s, k) || !(Object.hasOwn(M.PLANTA, k) || Object.hasOwn(M.MUDA, k)) || !Number.isInteger(d.n) || d.n < 1 || j.modo === 1) return; const n = min(d.n, s[k]); if (!(n > 0)) return; eqb.poeSem(c, k, -n); this.mudou(j); this.derruba(j, {}, undefined, undefined, { [k]: n }); return;
      }
      case 'sfp': { const v = this.dentro(j); if (!v || !v.o || typeof d.k !== 'string') return this.janela(j); return this.apanhaSem(j, v, d.k); }
      case 'eu': return this.usaEq(j, d.id);                         // equipamento: usar ou tirar, largar, pegar do chão, baú, bigorna
      case 'nm': { const e = d.id && c.eq.find(e => e.id === d.id), n = e && e.on && M.NA_MAO.includes(M.EQUIP[e.k].f) ? e.id : 0; if (n === (c.nmao | 0)) return; c.nmao = n; eqb.sinc(c); return this.mudou(j, true); }      // o que está na mão não ocupa a mochila (eqbase.js, sinc)
      case 'ed': return this.largaEq(j, d.id);
      case 'ep': { const v = this.dentro(j); return v && v.sq ? void this.levaEq(j, v, d.id) : void this.apanhaEq(j, d.id); }
      case 'em': return noBau && !(d.d && this.comCadeado(j, 'e' + d.id)) ? this.bauEq(j, d.id, !!d.d, bq) : undefined;
      case 'bz': return this.bigorna(j, d.id, naForja || pertoBig(), !!d.s);
      case 'esp': return this.forjaEsp(j, d.k);      // forjar uma arma especial
      case 'mel': return this.aprimora(j, d);        // de +1 a +5, com o Mestre Bigorna
      case 'az': return this.ara(j, d);                              // enxada e pá
      case 'fu': { const v = d.v ? 1 : 0; if (v === (j.fur | 0)) return; j.fur = v; this.pertoDe(j, { t: 'fu', id: j.id, v }); return; }      // agachou ou levantou
      case 'cv': return this.cava(j, d); case 'tb': return this.tapa(j, d); case 'pm': return this.plantaMuda(j, d);
      case 'ps': return this.lanca(j, d);                            // pescar: jogar a linha e puxar
      case 'pu': return this.puxa(j);
      case 'pp': return this.pegaPeixe(j, d);
      case 'mu': return this.tiraMuda(j, d);       // muda de árvore, com a pá
      case 'cn': case 'pc': case 'tc': case 'mc': case 'pl': case 'rg': case 'hc': case 'tq': case 'bj': return this.acaoHorta(j, d);      // canteiros: pôr, tirar, plantar, regar e colher
      case 'lc': return this.compra(j, d.k, d.b);                        // loja do Navio Mercante
      case 'lv': return this.vende(j, d.k);
      case 'mr': return this.recebe(j, d.d);                        // prêmio de uma missão completa
      case 'mt': return this.trocaMissao(j, d.d);
      case 'tu': return tutor.pula(this, j, d.v === 2);              // tutorial: pular o passo (1) ou tudo (2)
      case 'g': {                                                   // guardar tudo no baú. t: 1, o botão: leva também ferramentas, sementes… (servidor/cadeado.js)
        const td = d.t === 1 && noBau; if (!(noBau || bp && pe && c.feitos.cais2 && M.noDeque(casa.m, M.nvCais(mascara(c)), j.x - casa.x, j.z - casa.z, 1))) return; if (!(cad.solto(c) || this.descarrega(j, casa, 1) || td && (cad.eqSolto(c).length || cad.semSolto(c).length))) { if (d.t === 1 && c.cad) nao('Está tudo com cadeado', 'Tire o cadeado do que você quer guardar.'); return; }
        const tinha = cad.solto(c); if (c.comSaque && tinha) c.sg = 1; if (noBau) this.guardaTudo(c, bq); else for (const k of M.ITENS) { const n = c.inv[k] > 0 && !cad.preso(c, k) ? min(baus.cabeK(c, k), c.inv[k]) : 0; if (n > 0) { c.bau[k] += n; c.inv[k] -= n; } } const re = td ? this.guardaResto(j, bq, baus.vagos, baus.EQ_T, baus.livreS) : [0, false];
        this.descarrega(j, casa); if (cad.solto(c) || re[1]) cheioB(); else if (c.comSaque && tinha) { c.comSaque = false; c.saques = (c.saques || 0) + 1; this.xp(c, 15); } this.mudou(j, true); return;
      }
      case 'dfc': return this.acaoDef(j, d);      // canhão de defesa (servidor/defesa.js)
      case 'pt': return this.acaoPet(j, d);      // armadilha e bichos de companhia (servidor/amigos.js)
      case 'cad': return this.poeCadeado(j, d);                      // trancar ou destrancar um item da mochila
      case 'tj': {                                                  // chamar o barco de volta para a ponta do píer: do píer (nível 2) ou de qualquer praia da ilha (nível 3)
        if (c.emp && c.emp.so && pe && casa && c.feitos.cais2) { const e = this.jangadaDe(j); if (!(e && e.k === j)) this.largaSolta(j); }
        if (!casa || !pe || !c.feitos.cais2 || !j.jg || !M.noDeque(casa.m, M.nvCais(mascara(c)), j.x - casa.x, j.z - casa.z, 1.2) && !(c.feitos.cais3 && perto(casa.x, casa.z, casa.m.r * 1.5))) return; if ([...this.js.values()].some(o => o.car === j.id)) return nao(c.feitos.nau ? 'Tem gente no seu navio' : 'Tem gente na sua jangada', 'Espere descerem.');
        const [x, z] = this.vagaB(j, casa); j.jg = [x, z]; manda(j, { t: 'tj', x: r2(x), z: r2(z) }); return;
      }
      case 'mv': {                                                  // mover um item entre a mochila e o baú (d: 1 guarda, 0 pega)
        if (!noBau || !M.ITENS.includes(d.k) || !Number.isInteger(d.n) || d.n < 1 || d.d && this.comCadeado(j, d.k)) return;
        baus.acerta(c); const L = baus.livre(c, bq, d.k), n = d.d ? min(d.n, c.inv[d.k], L) : min(d.n, c.bs[bq].i[d.k] || 0, cabe(c, d.k)); if (d.d && !L) return cheioB(); if (n <= 0) return; c.inv[d.k] += d.d ? -n : n; this.noBauN(c, bq, d.k, d.d ? n : -n); if (d.d && c.comSaque) c.sg = 1;      // tutorial: já guardou parte do saque
        if (d.d && c.comSaque && !carga(c)) { c.comSaque = false; c.saques = (c.saques || 0) + 1; this.xp(c, 15); } this.mudou(j, !!d.d); return;
      }
      case 'adm': return this.adm(j, d);      // painel do dono do jogo (servidor/dono.js)
      case 'bnv': return noBau && !this.arrombado(casa) ? this.sobeBau(j, bq) : undefined;      // subir o nível do baú
      case 'og': return noBau ? this.organiza(j, d.v, bq) : undefined;      // organizar os baús (servidor/baus.js)
      case 'ms': return noBau && !(d.d && this.comCadeado(j, 's:' + d.k)) ? this.bauSem(j, bq, d.k, !!d.d, d.n) : undefined;      // sementes e mudas
      case 'r': { if (!noBau) return; baus.acerta(c); for (const k of ['assada', 'coco', 'fruta']) { const n = max(0, min(c.bs[bq].i[k] || 0, 4, cabe(c, k))); if (n) { this.noBauN(c, bq, k, -n); c.inv[k] += n; } } this.mudou(j); return; }
      case 'o': {                                                   // construir
        if (typeof d.k === 'string' && Object.hasOwn(M.EQUIP, d.k)) { if (M.OBRAS[d.k].fo && !naForja) return nao('Precisa de uma forja', 'Chegue perto de uma.'); return this.fazEq(j, d.k); }      // equipamento: em qualquer lugar
        const o = Object.hasOwn(M.OBRAS, d.k) && M.OBRAS[d.k], noCais = casa && M.NIVEIS.includes(d.k) && this.noCais(j, casa);      // melhorias da jangada também no cais, com ela lá
        const ni = casa && M.NIV[d.k], fa = ni && ni[1], ali = casa && (fa || M.MOVEL[d.k]) && Number.isFinite(d.x) && Number.isFinite(d.z) && Number.isFinite(d.r) && perto(casa.x + d.x, casa.z + d.z, 16);      // tudo que fica no chão da ilha: quem constrói escolhe onde
        // o básico (mao) se faz em qualquer lugar, menos nadando; o que fica na ilha, só na bancada de casa; o resto, em qualquer bancada
        const fixo = !!M.MOVEL[ni ? ni[0] : d.k] || !!M.NIV[d.k] || !!M.NVC[d.k]; if (o && fixo && !casa) return nao('Volte para o seu mar', 'Isto fica na sua ilha.');
        if (!o || o.fora || !(o.mao ? j.modo !== 2 : pe) || !(o.mao || noCais || (fixo ? naMesa || ali && emCasa : o.fo ? naForja : emMesa)) || c.feitos[d.k] || !M.podeNivel(d.k, c.feitos, c.troncos >= M.TRONCOS && c.amarrada)) return;
        if (M.NIVEIS.includes(d.k) && c.emp) return c.emp.so ? nao('Esta jangada não está salva', 'Só o seu barco, no píer, sobe de nível.') : nao('Este barco é emprestado', 'Volte para o seu antes de evoluir.'); if (M.NIVEIS.includes(d.k) && c.barcos[c.bu | 0].q) return nao('Conserte o seu barco antes', 'Esta é só a jangada de reserva.');
        const mv = { ...c.mv }, qual = ni ? ni[0] : d.k; if (M.MOVEL[qual] && Number.isFinite(d.x) && !ali) return nao('Longe demais', 'Chegue perto do lugar.');
        if (casa && M.MOVEL[qual]) {                                 // o lugar de fábrica pode estar com uma casa em cima
          const viva = n => casa.hp[n] > 0, ob = M.presentes(c.mv, mascara(c), c.co), na = d.n === 1 || d.n === 2 ? d.n : 0; let l = ali && [r2(d.x), r2(d.z), r2(d.r % (PI * 2))];
          if (l) { const q = this.regraO(c, () => M.lugarMovel(casa.m, casa.pc, viva, qual, ...l, ob, bp, fa, na)); if (q.e) return nao(q.e); if (na) l.push(na); } else l = M.vagaPara(casa.m, casa.pc, viva, qual, ob, bp, fa || 1, M.lugarDe(c.mv, qual));
          if (l && String(l) !== String(M.PADRAO[qual])) mv[qual] = l; else delete mv[qual]; if (!l && qual === 'cocho') return nao('Não cabe aqui', 'Precisa de mais espaço livre.'); if (!l && fa > 1) return nao('Não cabe aqui', 'Precisa de mais espaço livre.');
        }
        if (!(fixo && this.eDono(c)) && !paga(o.c)) return; c.mv = mv; c.feitos[d.k] = 1; if (M.NIVEIS.includes(d.k)) { sincN(c); delete c.jv; c.barcos[c.bu | 0].e = {}; } if (qual === 'cercado' && c.cq) { c.cq = undefined; this.mandaCerca(casa); } if (casa && M.MOVEL[qual]) this.limpaLugar(j, casa); this.xp(c, 25); this.mudou(j, true); manda(j, { t: 'ob', k: d.k }); return;
      }
      case 'fi': {                                                  // fazer panos na bancada, e corda (MAOF) em qualquer lugar, de 1 a 5 por vez. Vão para a mochila ou, se não couber, para o baú
        const f = Object.hasOwn(M.FEITIO, d.k) && M.FEITIO[d.k]; if (!f || !(M.MAOF[d.k] ? j.modo !== 2 : pe && emMesa)) return; let n = 0; for (let i = 0; i < max(1, min(5, d.n | 0)); i++) if ((bp && emCasa || cabe(c, d.k) > n) && paga(f)) n++; if (!n) return;
        const q = min(n, cabe(c, d.k)); c.inv[d.k] += q; c.bau[d.k] += n - q; this.mis(j, 'f', [d.k], n); this.mudou(j); return;
      }
      case 'fm': return this.fazMovel(j, d.k);                          // fazer um móvel: ele vai para a mochila (servidor/moveis.js)
      case 'cb': {                                                  // construir uma peça da casa. d.il: o dono do jogo construindo na ilha de outro jogador (servidor/dono.js)
        const il = this.admIlha(j, d, casa); if (!il || !pe || !Object.hasOwn(M.PECAS, d.t) || !Number.isInteger(d.i) || !Number.isInteger(d.j) || !(d.r === 0 || d.r === 1 || d.t === 'e' && (d.r === 2 || d.r === 3)) || !perto(il.x + (d.i + .5) * M.LADO, il.z + (d.j + .5) * M.LADO, 16)) return;
        const H = il === casa ? c : il.conta, D = il.conta, bH = bauDe(H), nH = this.jogo.gente(H).length, an = d.n === 1 || d.n === 2 ? d.n : 0, nv = d.v === 2 || d.v === 3 || d.v === 4 ? d.v : 1, dono = this.eDono(c), q = this.regraO(c, () => M.podePor(il.m, il.pc, n => il.hp[n] > 0, bH, d.t, d.i, d.j, d.r, M.presentes(H.mv, mascara(H), H.co), an, nv)); if (q.e) return nao(q.e); if (!q.troca && H.casa.length >= M.pecasMax(nH)) return nao('Casa no limite', `Cabem ${M.pecasMax(nH)} peças ${il === casa ? 'na sua' : 'nesta'} ilha.`);
        const velha = q.troca && M.chavePeca(...q.troca), livre = velha && D.ob && D.ob[velha]; if (velha && il !== casa && !livre) return nao('Aqui já tem uma peça de ' + D.n, 'A que o jogador fez fica como está.');
        if (!dono && !this.paga(c, M.custoPeca(d.t, nv))) return nao('Falta material'); if (velha) { H.casa.splice(H.casa.indexOf(q.troca), 1); delete H.dn[velha]; if (livre) delete D.ob[velha]; else this.da(j, M.custoPeca(q.troca[0], M.nvPeca(q.troca))); }
        const ch = M.chavePeca(d.t, d.i, d.j, d.r, 0, 0, an); delete H.dn[ch]; H.casa.push([d.t, d.i, d.j, M.naBorda(d.t) || d.t === 'e' ? d.r : 0, r2(q.y), ...(an ? [nv, an] : nv > 1 ? [nv] : [])]); if (dono) (D.ob = D.ob || {})[ch] = 1; else if (D.ob) delete D.ob[ch]; this.casaMudou(j, il);      // ob: as peças que saíram de graça para o dono do jogo. Quem remove uma delas não recebe material
        if (d.t === 'p' && !an && il === casa) this.cobreEstrada(j, il, d.i, d.j);
        if (d.t === 'p' && !an) for (const p of il.m.plantas) { const t = M.TIPOS[p.tipo]; if (t.mao && il.hp[p.idx] > 0 && M.coberta(il.pc, p)) { il.hp[p.idx] = 0; il.volta.set(p.idx, 20); this.quemVe(il.i, { t: 'n', i: il.i, n: p.idx, h: 0, y: 0, q: j.id }); if (il === casa) this.da(j, { [t.item]: 1 }); } }      // o que estava no chão embaixo do piso vai para a mochila
        return;
      }
      case 'cu': return this.acaoCur(j, d, casa);                    // o nível do curral (servidor/curral.js)
      case 'et': return this.acaoEstrada(j, d, casa);               // a estrada de enfeite (servidor/estrada.js)
      case 'cr': {                                                  // tirar uma peça: o material volta inteiro, e o que ficou sem apoio sai junto
        const il = this.admIlha(j, d, casa); if (!il || !pe || !Number.isInteger(d.i) || !Number.isInteger(d.j) || !Object.hasOwn(M.PECAS, d.t) || !perto(il.x + (d.i + .5) * M.LADO, il.z + (d.j + .5) * M.LADO, 16)) return; const H = il === casa ? c : il.conta, D = il.conta;
        const p = il.pc.get(M.chavePeca(d.t, d.i, d.j, d.r, 0, 0, d.n === 1 || d.n === 2 ? d.n : 0)); if (!p) return; let fora = [p]; const volta = {}, sai = [], K = new Map(il.pc);
        while (fora.length) { for (const q of fora) { const ch = M.chavePeca(...q); K.delete(ch); sai.push(ch); if (D.ob && D.ob[ch]) continue; if (il !== casa) return nao('Só dá para tirar o que você construiu', 'Esta peça, ou uma apoiada nela, é de ' + D.n + '.'); const v = M.custoPeca(q[0], M.nvPeca(q)); for (const k in v) volta[k] = (volta[k] || 0) + v[k]; } fora = M.semApoio(K); }
        // o que perde o piso ou a parede cai no chão como item (servidor/moveis.js). O primeiro toque diz o que vai cair, e o segundo remove
        const cai = this.semLugar(H, il, K), qual = il.i + '|' + sai[0]; if (cai.length && !(j.crT && j.crT[0] === qual && Date.now() - j.crT[1] < 9000)) { j.crT = [qual, Date.now()]; return nao(...this.avisaCai(cai)); } j.crT = null; if (cai.length) this.tiraMoveis(H, cai);
        H.casa = [...K.values()]; if (D.ob) for (const ch of sai) delete D.ob[ch]; if (Object.keys(volta).length) this.da(j, volta); this.casaMudou(j, il); if (cai.length) this.caemNoChao(j, il, cai); return;
      }
      case 'bm': {                                                  // levar o baú para outro lugar, ou pôr um novo
        if (!casa || !pe || !Number.isFinite(d.x) || !Number.isFinite(d.z) || !Number.isFinite(d.r) || !perto(casa.x + d.x, casa.z + d.z, 16)) return; if (this.arrombado(casa)) return nao('Estão arrombando seu baú!'); if (emAtaque) return nao('Os piratas estão na ilha!', 'Defenda o baú onde ele está.');
        if (bp && !baus.vazioB(c, 0)) return nao('O baú tem coisas dentro', 'Esvazie antes de mudar de lugar.'); const q = this.regraO(c, () => M.lugarMovel(casa.m, casa.pc, n => casa.hp[n] > 0, 'bau', d.x, d.z, d.r, M.presentes(c.mv, mascara(c), c.co), undefined, 1, d.n === 1 || d.n === 2 ? d.n : 0)); if (q.e) return nao(q.e); if (!bp && !this.paga(c, { m_bau2: 1 }) && !this.eDono(c) && !this.paga(c, M.DEVOLVE_BAU)) return nao('Falta material', 'Um baú novo leva 6 troncos.');
        if (!bp) this.voltaNivel(c, 0); c.bp = [r2(d.x), r2(d.z), r2(d.r % (PI * 2)), ...(d.n === 1 || d.n === 2 ? [d.n] : [])]; this.mudou(j, true); return;
      }
      case 'mo': {                                                  // mudar de lugar a bancada, a forja, a fogueira, o coletor de chuva, o farol ou o cercado
        if (!casa || !pe || !['mesa', 'forja', 'fogueira', 'chuva', 'carp', 'pedr', 'farol', 'cocho'].includes(d.k) || !c.feitos[d.k] || !Number.isFinite(d.x) || !Number.isFinite(d.z) || !Number.isFinite(d.r) || !perto(casa.x + d.x, casa.z + d.z, 16)) return;
        if (emAtaque) return nao('Os piratas estão na ilha!'); const q = this.regraO(c, () => M.lugarMovel(casa.m, casa.pc, n => casa.hp[n] > 0, d.k, d.x, d.z, d.r, M.presentes(c.mv, mascara(c), c.co), bp, M.nvDe(d.k, mascara(c)), d.n === 1 || d.n === 2 ? d.n : 0)); if (q.e) return nao(q.e);
        c.mv = { ...c.mv, [d.k]: [r2(d.x), r2(d.z), r2(d.r % (PI * 2)), ...(d.n === 1 || d.n === 2 ? [d.n] : [])] }; this.limpaLugar(j, casa); this.mudou(j, true); return;
      }
      case 'b-': {                                                  // guardar o baú: só vazio
        if (!noBau) return; if (this.arrombado(casa) || emAtaque) return nao('Estão atrás do seu baú!');
        if (!baus.vazioB(c, 0)) return nao('O baú tem coisas dentro', 'Esvazie antes de remover.'); this.guardaNivel(c, 0); const mais = this.tiraBau1(c); this.da(j, { m_bau2: 1 }); this.mudou(j, true); if (mais) this.mandaCo(casa); return;
      }
      case 't': { const n = min(5, M.TRONCOS - c.troncos, c.inv.madeira + c.bau.madeira); if (!casa || n <= 0 || !this.naVaga(j, casa) || !this.paga(c, { madeira: n })) return; c.troncos += n; this.mudou(j); return; }      // até 5 troncos por vez
      case 'a': { if (!casa || c.amarrada || c.troncos < M.TRONCOS || !this.naVaga(j, casa) || !this.paga(c, { fibra: M.AMARRA })) return; c.amarrada = true; sincN(c); this.xp(c, 20); this.mudou(j, true); return; }
      case 'k': {                                                   // comer: enche a fome e a sede e cura um pouco. A fruta também corta o veneno
        const H = typeof d.k === 'string' && Object.hasOwn(M.COME, d.k) && M.COME[d.k]; if (!H || !c.inv[d.k]) return; if (ag - (j.comeu || 0) < M.COME_T - 80) { this.mostraCorpo(j); return this.mudou(j); }      // uma comida por segundo (dono, 30/12): sem espera, ninguém morria na luta
        const b = c.corpo, mx = maxV(c), corta = d.k === 'fruta' && j.ven > 0;
        if (corta) j.ven = 0; else if ((H.s > H.f ? b.s : b.f) > 97 && !(H.v >= M.CURA && b.v < mx)) return this.mudou(j);
        j.comeu = ag; c.inv[d.k]--; b.f = min(100, b.f + H.f); b.s = min(100, b.s + H.s); if (b.v < mx) { b.v = min(mx, b.v + H.v); this.vidaMudou(j); } this.mostraCorpo(j); this.mudou(j); return;
      }
      case 'ag': {                                                  // beber no coletor de chuva de qualquer ilha
        if (!pe) return; for (const il of this.ils) if (il.conta && il.conta.feitos.chuva && perto(il.x + M.lugarDe(il.conta.mv, 'chuva')[0], il.z + M.lugarDe(il.conta.mv, 'chuva')[1], 3.8)) { c.corpo.s = 100; if (c.feitos.cantil && il === casa) { c.agua = M.GOLES * c.eq.filter(e => e.k === 'cantil').length; this.mudou(j); } return this.mostraCorpo(j); } return;
      }
      case 'bk': { const b = c.corpo; if (!c.feitos.cantil || !((c.agua | 0) > 0) || b.s > 97) return this.mudou(j); c.agua--; b.s = min(100, b.s + 35); this.mostraCorpo(j); this.mudou(j); return; }
      case 'x': return this.arromba(j, d.i, d.b);
      case 'mw': case 'mwt': case 'mwx': case 'mwc': case 'mwb': return this.acaoMuro(j, d, casa);      // a muralha da ilha (muralha.js)
      case 'xj': return this.soltaJ(j, d);                           // roubar a jangada parada no píer (pier.js)
      case 'xb': return this.arrombaB(j, d);                         // o baú de um barco (abordar.js)
      case '+': {                                                   // pedir amizade: pisando na ilha da pessoa, ou com ela visitando a minha
        if (!pe) return; const v = Number.isInteger(d.o) ? this.js.get(d.o) : null, o = v ? v.conta : inteiro(d.i, CASAS) ? this.ils[d.i].conta : null, cs = this.jogo.contas; if (!o || o === c) return;
        if (!this.naIlha(j, o) && !(v && this.naIlha(v, c) && perto(v.x, v.z, 40))) return;
        return this.pedeAmizade(j, o);
      }
      case '+n': {                                                  // pedir amizade pelo apelido, na aba de amigos
        if (ag - (j.pediu || 0) < 1500) return; j.pediu = ag; const o = this.jogo.contas.doNome(nomeLimpo(d.n)); if (!o) return nao('Não achei esse apelido', 'Confira se está escrito igual.'); if (o === c) return nao('Esse é você');
        return this.pedeAmizade(j, o);
      }
      case 'pe': {                                                  // perfil de alguém pelo apelido: só o que já se vê jogando, nada do que está no baú
        if (ag - (j.viu || 0) < 300) return; j.viu = ag; const o = this.jogo.contas.doNome(nomeLimpo(d.n)); if (!o) return nao('Não achei esse perfil', 'A pessoa pode ter trocado de apelido.'); const m = o.j && o.j.mar;
        return manda(j, { t: 'pe', n: o.n, s: corDe(o), fe: o.fem || 0, vi: o.vis, v: M.nivel(o.xp), po: o.poder, sq: o.saques || 0, mo: o.mortes || 0, em: o.criada, ini: o.xp < M.INICIANTE ? 1 : 0, ob: Object.keys(M.OBRAS).filter(k => o.feitos[k]).length, cs: o.casa.length,
          on: m ? m === this ? 2 : 1 : 0, i: m === this ? o.j.id : undefined, id: this.jogo.contas.saoAmigos(c, o) ? o.id : undefined, pd: o.ped.includes(c.id) ? 1 : 0, gr: this.jogo.noGrupo(c, o) ? 1 : 0, eu: o === c ? 1 : 0 });
      }
      case 'fala': return this.jogo.fala(j, d);
      case 'sb': if (Array.isArray(d.b) && d.b.length === 3 && d.b.every(Number.isFinite) && perto(d.b[0], d.b[2], 4) && ag - (j.sbEm || 0) > 400) { j.sbEm = ag; const s = JSON.stringify({ t: 'sb', id: j.id, b: d.b.map(r2), T: min(2, max(.4, +d.T || 1)) }); for (const o of this.js.values()) if (o !== j && hypot(o.x - j.x, o.z - j.z) < 130) manda(o, s); } return;      // subiu pela beirada: só para os outros verem
      case 'mm': return this.jogo.mudaMar(j, d.id);
      case '=': {                                                   // responder a um pedido
        const o = c.ped.includes(d.id) && this.jogo.contas.m.get(d.id); if (!o) return; if (d.s) return this.amizade(c, o);
        c.ped = c.ped.filter(i => i !== o.id); for (const k in c.nao) if (c.nao[k] < ag) delete c.nao[k]; c.nao[o.id] = ag + 24 * HORA; this.jogo.contas.suja(c); this.jogo.amigos(j); return;
      }
      case 'g+': { const v = Number.isInteger(d.o) ? this.js.get(d.o) : null; return this.jogo.chama(j, v ? v.conta : typeof d.c === 'string' && Object.hasOwn(c.am, d.c) ? this.jogo.contas.m.get(d.c) : null); }
      case 'g=': return this.jogo.responde(j, d.id, !!d.s);
      case 'g-': return this.jogo.deixa(c);
      case 'gx': return this.jogo.expulsa(c, d.c);                  // o líder remove alguém
      case 'mj': return this.jogo.chamaMorar(j, d.id);              // morar junto (servidor/morar.js): convidar, responder e sair (ou pedir para alguém sair)
      case 'mj=': return this.jogo.respondeMorar(j, d.id, !!d.s);
      case 'mj-': return this.jogo.saiDeCasa(j, d.id);
      case 'dt': { if (!inteiro(d.i, CASAS) || ag - (j.dtEm || 0) < 1500) return; j.dtEm = ag; const il = this.ils[d.i]; if (il.m && j.assin.has(d.i)) manda(j, this.detalhe(il)); return; }      // a tela acabou de montar a ilha em outro tamanho
      case '-': { const o = typeof d.id === 'string' && Object.hasOwn(c.am, d.id) && this.jogo.contas.m.get(d.id); if (!o) return; this.jogo.contas.desfaz(c, o); this.jogo.amigos(j); if (o.j) this.jogo.amigos(o.j); return; }
      case 'y': return this.paraArrombar(j);
      case 'f': { if (j.modo === 1 && hypot(j.x, j.z) > M.NEBLINA - 14 && ag - j.chegou > 4000) this.jogo.atravessa(j); return; }
    }
  }
  pedeAmizade(j, o) {
    const c = j.conta, cs = this.jogo.contas, ag = Date.now();
    const av = (a, b) => manda(j, { t: 'av', a, b }); if (cs.saoAmigos(c, o)) return av('Vocês já são amigos', ''); if (Object.keys(c.am).length >= 50) return av('Lista cheia', 'Você já tem 50 amigos.');
    if (c.ped.includes(o.id)) return this.amizade(c, o);      // a pessoa já tinha pedido antes
    if (!o.ped.includes(c.id) && !(o.nao[c.id] > ag)) { o.ped.push(c.id); if (o.ped.length > 20) o.ped.shift(); cs.suja(o); if (o.j) { this.jogo.amigos(o.j); manda(o.j, { t: 'pa', n: c.n }); } }
    return av('Pedido enviado para ' + o.n, o.j ? 'Espere a resposta.' : 'Está fora do jogo e vai ver quando entrar.');
  }
  naIlha(j, conta) { const l = conta.lugar; if (!l || l.mar !== this) return false; const il = this.ils[l.i]; return hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.25; }
  amizade(a, b) {
    this.jogo.contas.amiga(a, b); for (const [x, y] of [[a, b], [b, a]]) if (x.j) { this.jogo.amigos(x.j); manda(x.j, { t: 'av', a: `Você e ${y.n} são amigos`, b: 'Um aparece no minimapa do outro.' }); }
  }
  // o que estava no chão embaixo de um objeto que mudou de lugar vai para a mochila
  limpaLugar(j, il) { const c = j.conta, f = mascara(c); for (const p of il.m.plantas) { const t = M.TIPOS[p.tipo]; if (t.mao && il.hp[p.idx] > 0 && M.ocupada(il.pc, c.mv, f, p, c.co)) { il.hp[p.idx] = 0; il.volta.set(p.idx, 20); this.quemVe(il.i, { t: 'n', i: il.i, n: p.idx, h: 0, y: 0, q: j.id }); this.da(j, { [t.item]: 1 }); } } }
  noCais(j, il) { const p = il.m.pier; return (abs(j.x - il.x) < p.w + 1.6 && j.z - il.z > p.z0 - 7 && j.z - il.z < p.z0 + 9 || M.noDeque(il.m, M.nvCais(mascara(il.conta)), j.x - il.x, j.z - il.z, 1.6) && j.z - il.z < p.z0 + 9) && !!j.jg && hypot(j.jg[0] - il.x, j.jg[1] - il.z - p.z0) < this.raioP(j.conta) - 2; }      // no píer de casa, com a jangada encostada
  // na água, em cima de uma jangada ou com o mar a até 4 metros
  // cais de carga: o que está no baú do barco parado no píer vai para o baú da ilha. ver: só diz se tem o que levar
  descarrega(j, il, ver) { const c = j.conta; if (!il || !j.jg || M.nvCais(mascara(c)) < M.PORTOS.carga || hypot(j.jg[0] - il.x, j.jg[1] - il.z - il.m.pier.z0) > this.raioP(c)) return false; const l = M.ITENS.filter(k => c.bj && c.bj[k] > 0); if (ver || !l.length) return l.length > 0; for (const k of l) { const n = min(baus.cabeK(c, k), c.bj[k]); if (n > 0) { c.bau[k] += n; c.bj[k] -= n; } } return true; }
  naVaga(j, il) { const v = this.vagaB(j, il); return hypot(j.x - v[0], j.z - v[1]) < 9.5; }
  // so: gasta só da mochila, sem tocar no baú
  // o dono do jogo constrói na ilha em que mora em qualquer lugar e sem material. Vale pelo número da conta dele (dono.json), nunca pelo que a página diz. O que saiu de graça fica marcado (`ob` na casa, `gr` nas coisas) e não devolve material a quem remover, para não virar uma fonte de recurso
  eDono(c) { return !!this.jogo.dono && c.id === this.jogo.dono; }
  // quem abre o painel: o dono, e a conta de teste dele, que joga como qualquer um mas precisa do botão de voltar
  ehDoDono(c) { return this.eDono(c) || !!this.jogo.dono && c.doDono === this.jogo.dono; }
  regraO(c, f) { return this.eDono(c) ? M.livre(f) : f(); }
  paga(c, custo, so) { for (const k in custo) if (c.inv[k] + (so ? 0 : c.bau[k]) < custo[k]) return false; for (const k in custo) { const a = min(custo[k], c.inv[k]); c.inv[k] -= a; c.bau[k] -= custo[k] - a; } return true; }
  da(j, itens, caixa) {
    const c = j.conta, g = this.quantoCabe(c, itens), s = {}; for (const k in g) c.inv[k] += g[k]; for (const k in itens) if (itens[k] > (g[k] || 0)) s[k] = itens[k] - (g[k] || 0);
    if (Object.keys(s).length) { if (!caixa) this.derruba(j, s); manda(j, { t: 'cheia', g: caixa ? undefined : s }); }          // colhendo com a mochila cheia, o que sobra cai no chão
    if (!Object.keys(g).length) return null; manda(j, { t: 'g', g, c: caixa ? 1 : 0 }); this.mudou(j); return g;
  }
  xp(c, n) { if (n > 0 && M.conjunto(c.feitos) === 'ouro') { const x = (c.xpo || 0) + n * .1, i = Math.floor(x); c.xpo = r2(x - i); n += i; } const a = c.xp; c.xp = min(1e7, c.xp + n); if (c.j && a < M.INICIANTE && c.xp >= M.INICIANTE) manda(c.j, { t: 'av', a: 'Você não é mais iniciante', b: 'Agora outros jogadores podem visitar e saquear, e você também.' }); if (c.j) c.j.sujo = true; this.jogo.contas.suja(c); if (c.j && a < M.INICIANTE && c.xp >= M.INICIANTE && c.lugar) c.lugar.mar.avisaIlha(c.lugar.mar.ils[c.lugar.i]); }
  // como os outros veem uma pessoa
  quem(o) { return { t: 'q', id: o.id, n: o.conta.n, s: o.cor, fe: o.conta.fem || 0, vi: o.conta.vis, v: M.nivel(o.conta.xp), c: o.conta.xp < M.INICIANTE ? 1 : 0, h: o.hp ?? 100, fu: o.fur || undefined, rb: falta(o.conta.rub), im: falta(o.conta.imu), st: this.eDono(o.conta) ? 1 : undefined, lv: o.conta.live ? 1 : undefined, ...this.quemPet(o.conta) }; }
  mudou(j, ilha) { j.sujo = true; this.jogo.contas.suja(j.conta); const H = j.conta.dc; if (H && H.mor.length) for (const o of this.jogo.gente(H)) if (o.j) o.j.sujo = true; const l = j.conta.lugar; if (ilha && l) l.mar.avisaIlha(l.mar.ils[l.i]); }
  pertoDe(j, o) { const s = JSON.stringify(o); for (const q of this.js.values()) if (hypot(q.x - j.x, q.z - j.z) < 90) manda(q, s); }

  fereBicho(j, il, e, dano) {
    if (e.f.amg) return this.assustaSelv(j, e); this.alvoPet(j, il, e);
    if (!j.mPet) { const w = this.petCom(j.conta, 'dano'); if (w) dano = Math.round(dano * (1 + w)); }      // lobo de companhia
    if (e.nvp) return this.fereTrip(j, e, dano);      // tripulação do navio pirata (servidor/corsario.js)
    if (e.tipo === 'lobo') dano *= e.medo > 0 ? 1.35 : this.alfaVivo(il, e) ? .7 : 1; if (e.uv > 0) this.cortaUivo(il, e);      // lobo alfa (servidor/feras.js)
    if (e.esd) dano = this.defendeP(j, il, e, dano);      // pirata de escudo (servidor/bando.js)
    const c = j.conta; e.hp -= dano; const dx = e.x - j.x, dz = e.z - j.z, q = hypot(dx, dz) || 1; { const g = 1 - (e.f.firme || 0); e.rec = .18 * g; e.kx = dx / q * 5 * g; e.kz = dz / q * 5 * g; } e.brabo = 9; e.alvo = j.id; e.esc = 0; if (!e.f.nd && !e.pir && !this.alvoDe(il, e, j)) e.lon = 4; if (!e.pir && !e.po && !e.f.ave) this.bando(il, e, j.id, e.f.roda ? 26 : 15); if (e.es) e.rec = 0; if (e.pir) { e.kx *= .6; e.kz *= .6; e.golpe = -1; if (e.hp > 0) this.chamaP(il, e, j.id); }
    if (e.hp <= 0) { const p = this.petU(c); if (p) this.xpPet(j, p, e.f.xp || 4); } if (e.hp <= 0) { c.mt = (c.mt || 0) + 1; if (e.tipo === 'rei' || e.tipo === 'capitao') c.ch = (c.ch || 0) + 1; }      // para o ranking
    if (e.hp <= 0 && e.pir) return this.caiPirata(j, il, e);
    if (e.hp <= 0) { il.ini.splice(il.ini.indexOf(e), 1); this.quemVe(il.i, { t: 'em', i: il.i, e: e.id }); if (e.f.chefe) return this.caiChefe(j, il, e); if (e.tipo !== 'polvo') { const g = M.soltaDe(e.tipo); if (Object.keys(g).length) { this.da(j, g); this.colheu(j, g); } this.derrubou(j, e.tipo, il.m && il.m.T ? M.fartura(il.nv || 1) : 1); } this.xp(c, e.f.xp); if (e.camp) this.caiCampeao(j, il, e); if (e.tipo === 'alfa') this.caiAlfa(j, il, e); if (e.gv) this.caiGaivota(j, e); else if (e.f.ave) this.caiAguia(j, e); } else if (e.gv) this.feriuGaivota(j, e); else if (e.f.ave) this.feriuAguia(j, e); else if (e.f.chefe) this.feriuChefe(j, il, e);
    if (e.po) this.feriuPolvo(j, e);
  }
  // as regras da luta entre jogadores, iguais para golpe e flecha
  // mudou a cor do nome ou a proteção: quem está vendo a pessoa recebe de novo os dados dela
  marcou(j) { this.jogo.contas.suja(j.conta); j.sujo = true; for (const o of this.js.values()) if (o !== j && o.ve.has(j.id)) manda(o, this.quem(j)); }
  // quem está protegido e ataca alguém (de perto, com flecha, canhão, arrombando ou roubando) perde a proteção na hora
  atacou(j, de) { this.hostil(j, de); const c = j.conta; if (!(c.imu > Date.now())) return; c.imu = 0; this.marcou(j); manda(j, { t: 'av', a: 'Sua proteção acabou', b: `Você atacou ${de.n}. Agora podem atacar você.` }); }
  podeFerir(j, v) {
    const c = j.conta;
    if (this.seguro(j.x, j.z) || this.seguro(v.x, v.z)) { manda(j, { t: 'av', a: 'Área segura', b: 'Perto do Navio Mercante ninguém pode atacar ninguém.' }); return false; }
    if (c.xp < M.INICIANTE || v.conta.xp < M.INICIANTE) { manda(j, { t: 'av', a: c.xp < M.INICIANTE ? 'Você ainda é iniciante' : v.conta.n + ' é iniciante', b: `A luta entre jogadores começa com ${M.INICIANTE} de experiência.` }); return false; }
    if (this.jogo.noGrupo(c, v.conta)) { const m = c.dc === v.conta.dc; manda(j, { t: 'av', a: v.conta.n + (m ? ' mora com você' : ' é do seu grupo'), b: m ? 'Quem mora junto não se machuca.' : 'No grupo não há fogo amigo.' }); return false; }
    if (v.conta.imu > Date.now()) { manda(j, { t: 'av', a: v.conta.n + ' está protegido', b: `Foi derrotado há pouco. Falta ${this.tempo(v.conta.imu - Date.now())}.` }); return false; }
    this.atacou(j, v.conta); return true;
  }
  // flecha da mira livre, e a do toque rápido sem ninguém na frente (ra: fere como o toque rápido): a cada passo, vê quem está no pedaço que ela acabou de voar. Devolve true quando acabou
  flechaLivre(f, ag) {
    const { j } = f; if (j.mar !== this) return true; const k = min(f.kf, (ag - f.t0) / f.T), A = M.voo(f.a, f.b, f.u, f.h), B = M.voo(f.a, f.b, k, f.h), dx = B[0] - A[0], dz = B[2] - A[2], L = dx * dx + dz * dz || 1; f.u = k; let m = null, ms = 2;
    const onda = (x, z) => this.alt(x, z) < -1 ? .8 : 0;      // no mar, cada tela mostra a pessoa um pouco mais alta ou mais baixa: a onda não é igual em todas
    const passa = (x, y, z, r, alto, o) => { const s = max(0, min(1, ((x - A[0]) * dx + (z - A[2]) * dz) / L)), h = A[1] + (B[1] - A[1]) * s; if (s < ms && hypot(A[0] + dx * s - x, A[2] + dz * s - z) < r && h > y - .3 && h < y + alto) { ms = s; m = o; } };
    for (const v of this.js.values()) if (v !== j && v.d && ag > (v.imune || 0)) { const o = onda(v.x, v.z); passa(v.x, (v.modo === 2 ? -.7 : v.d[2]) - o, v.z, .7 + min(.6, abs(v.modo === 1 ? v.d[11] : v.d[5]) * .07) + (v.car ? .4 : 0), 2 + o * 2, { v }); }
    for (const il of [...this.ils, this.mol]) if (il.mol || il.m && il.ini && (il.atq || hypot(il.x - A[0], il.z - A[2]) < il.m.r + 40)) for (const e of il.ini) { const o = e.bordo || e.na ? onda(e.x, e.z) : 0; passa(e.x, this.altB(e) - o, e.z, e.f.r + .4 + min(.4, e.f.mol ? 0 : e.vs * .06), (e.f.ht || (e.pir ? 1.85 : 1.2) * e.f.e) + .3 + o * 2, { e, il }); }
    for (const a of this.gado) if (a.jp !== j.id && !(a.mas && a.jan === j.id)) passa(a.x, this.altG(a), a.z, .75 + min(.4, a.vs * .06), .95, { g: a });
    const W = this.noMuro(A, B); if (W && W.t <= ms) { const H = [A[0] + dx * W.t, A[1] + (B[1] - A[1]) * W.t, A[2] + dz * W.t]; this.pertoDe(j, { t: 'fh', n: f.n, c: H.map(r2) }, 160); if (!this.podeMurar(j, W.il)) this.fereMuro(W.il, W.s, M.danoFle(j.conta.feitos, !f.ra)[0], j); return true; }
    if (!m) return k >= f.kf; const H = [A[0] + dx * ms, A[1] + (B[1] - A[1]) * ms, A[2] + dz * ms]; this.pertoDe(j, { t: 'fh', n: f.n, c: H.map(r2) }, 160);
    const D = M.danoFle(j.conta.feitos, !f.ra);
    if (m.g) { if (this.podeCacar(j, m.g)) this.fleGado(j, m.g, D[0]); } else if (m.e) this.fleBicho(j, m.il, m.e, D[0]); else if (this.podeFerir(j, m.v)) { const v = m.v; v.ferido = { por: j, em: ag }; if (v.arr) this.paraArrombar(v); this.pertoDe(v, { t: 'pf', id: v.id }); this.fleGente(j, v, D[1]); }
    return true;
  }
  altG(a) { const h = this.alt(a.x, a.z); return a.jan || h < -.3 ? .3 : h; }
  // a flecha chegou: acerta se o alvo ainda está onde ela foi mirada
  flechas(ag) {
    for (let k = this.voando.length - 1; k >= 0; k--) {
      const f = this.voando[k]; if (f.livre) { if (this.flechaLivre(f, ag)) this.voando.splice(k, 1); continue; } if (f.ate > ag) continue; this.voando.splice(k, 1); const { j, v, e, il } = f; if (j.mar !== this) continue;
      if (v) { if (v.mar !== this || hypot(v.x - f.x, v.z - f.z) > (v.modo === 1 ? 3.4 : 1.9) || this.jogo.noGrupo(j.conta, v.conta) || v.conta.imu > ag) continue; v.ferido = { por: j, em: ag }; if (v.arr) this.paraArrombar(v); this.pertoDe(v, { t: 'pf', id: v.id }); this.fleGente(j, v, M.danoFle(j.conta.feitos)[1]); }
      else if (f.g) { if (this.gado.includes(f.g) && hypot(f.g.x - f.x, f.g.z - f.z) < 1.9) this.fleGado(j, f.g, M.danoFle(j.conta.feitos)[0]); }
      else if (il.ini.includes(e) && hypot(e.x - f.x, e.z - f.z) < e.f.r + 1.5) this.fleBicho(j, il, e, M.danoFle(j.conta.feitos)[0]);
    }
  }

  /* ── janela de itens: caixa, mochila caída ou o chão de um lado, a mochila do outro ── */
  quantoCabe(c, itens) { const g = {}, inv = { ...c.inv }; for (const k of VALOR) { const n = min(itens[k] || 0, M.cabeMais(inv, k, M.quadrados(c.feitos), c.feitos)); if (n > 0) { g[k] = n; inv[k] += n; } } return g; }
  // o que está aberto para este jogador, se ainda existe e está ao alcance
  dentro(j) {
    const v = j.ver, perto = (x, z) => hypot(j.x - x, j.z - z) < 4.2; if (!v) return null; if (v.sq) return this.dentroSq(j, v.sq); if (v.jan) { const R = this.jangadaDe(j); return R && R.k.conta === v.jan && j.modo === 0 ? { o: null, it: v.jan.bj, n: v.jan.feitos.nau ? 'Baú do navio' : 'Baú da jangada', jan: v.jan } : null; } if (v.k) return !v.k.ab && v.il.cxs[v.c] === v.k && perto(v.il.x + v.k.x, v.il.z + v.k.z) ? { o: v.k, it: v.k.loot, n: 'Caixa', caixa: v } : null;
    if (v.b && (!this.bolsas.includes(v.b) || !perto(v.b.x, v.b.z))) { if (!v.chao) return null; v.b = null; } if (v.b) return { o: v.b, it: v.b.itens, n: v.b.s ? 'Chão' : 'Mochila de ' + v.b.n }; return v.chao ? { o: null, it: {}, n: 'Chão' } : null;
  }
  janela(j) { const v = this.dentro(j); if (!v) { j.ver = null; manda(j, { t: 'cx', x: 1 }); } else manda(j, { t: 'cx', n: v.n, mo: j.ver.chao || undefined, it: v.it, eq: (v.o ? v.o.eq : v.eq) && (v.o ? v.o.eq : v.eq).length ? (v.o ? v.o.eq : v.eq).map(e => e.bn ? [e.id, e.k, e.r, e.u ?? -1, 0, e.m | 0, 0, 0, e.bn] : [e.id, e.k, e.r, e.u ?? -1, 0, e.m | 0]) : undefined, m: v.jan ? M.BAUJ(v.jan.feitos) : undefined, sq: v.sq ? 1 : undefined, sm: v.o && temSem(v.o) ? v.o.sem : undefined }); }
  mostra(o) { for (const j of this.js.values()) if (j.ver && (j.ver.k === o || j.ver.b === o)) this.janela(j); }
  // põe (guarda) ou tira do baú da jangada, até onde couber
  noBauJ(j, dona, itens, guarda) {
    const c = j.conta, b = dona.bj, de = guarda ? c.inv : b, para = guarda ? b : c.inv; let n = 0, quis = 0;
    for (const k of guarda ? M.ITENS : VALOR) { const q = min(itens[k] || 0, de[k]), p = min(q, guarda ? M.cabeMais(b, k, M.BAUJ(dona.feitos)) : cabe(c, k)); quis += q; if (p <= 0) continue; de[k] -= p; para[k] += p; n += p; } if (quis && !n) manda(j, { t: 'av', a: guarda ? 'Baú da jangada cheio' : 'Mochila cheia', b: '' });
    this.mudou(j); this.jogo.contas.suja(dona); for (const o of this.js.values()) if (o.ver && o.ver.jan === dona) this.janela(o);
  }
  // cabe tudo? pega na hora. Não cabe? abre a janela para escolher
  abreOuPega(j) { const v = this.dentro(j); if (!v) { j.ver = null; return; } if (v.o && v.o.eq && v.o.eq.length) return this.janela(j); const q = this.quantoCabe(j.conta, v.it); for (const k in v.it) if (v.it[k] > (q[k] || 0)) return this.janela(j); j.ver = null; const g = {}; for (const k in v.it) if (v.it[k] > 0) g[k] = v.it[k]; if (Object.keys(g).length || !temSem(v.o)) this.pega(j, v, g); this.apanhaSems(j, v); }
  // sementes e mudas do chão. Cabem 99 de cada com a pessoa; o que passar disso fica
  apanhaSem(j, v, k) { const o = v.o, s = o.sem; if (!s || !Object.hasOwn(s, k)) return; const n = min(s[k], eqb.cabeSem(j.conta, k)); if (n <= 0) return manda(j, { t: 'av', a: 'Mochila cheia', b: 'Sementes e mudas também ocupam lugar: 20 em cada quadrado.' }); s[k] -= n; if (!s[k]) delete s[k]; this.daSemente(j, k, n); this.vazioOuMostra(v); }
  apanhaSems(j, v) { if (temSem(v.o)) for (const k of Object.keys(v.o.sem)) this.apanhaSem(j, v, k); }
  pega(j, v, g) {
    const c = j.conta, o = v.o; let achou = false;                                       // o que alguém pôs ali não conta como saque
    for (const k in g) { const p = o.postos && o.postos[k] || 0; if (g[k] > p) { achou = true; if (v.caixa) this.mis(j, 'c', [k], g[k] - p); } if (p) o.postos[k] = max(0, p - g[k]); v.it[k] -= g[k]; c.inv[k] += g[k]; }
    if (achou && (v.caixa || (!o.s && o.de !== c.id))) c.comSaque = true; if (achou && v.caixa && !o.visto) { o.visto = 1; this.xp(c, 6); this.mis(j, 'c', ['caixa']); this.achaSemente(j, M.SEM_CX, .1); const fa = M.fartura(v.caixa.il.nv || 1) * (1 + this.petCom(c, 'tesouro')); if (random() < .025 * fa) this.achaEq(j); this.achaPeca(j, v.caixa.il); this.raro(j, 'negra', fa); if (v.caixa.il.m.id === 'meteoro') { this.raro(j, 'meteoro'); this.ovoFenix(j); } }
    manda(j, { t: 'g', g, c: 1 }); this.mudou(j); const vazia = !M.ITENS.some(k => v.it[k] > 0) && !(o.eq && o.eq.length) && !temSem(o);
    if (v.caixa) { if (vazia) { o.ab = true; this.quemVe(v.caixa.il.i, { t: 'c', i: v.caixa.il.i, c: v.caixa.c }); } } else if (vazia) this.tiraBolsa(o); else if (o.s) this.todos({ t: 'bo', b: this.desenho(o) });
    this.mostra(o);
  }

  /* ── coisas no chão: a mochila de quem caiu ou itens soltos (s) ── */
  desenho(b) { const l = [b.id, r2(b.x), r2(b.z), b.n, b.s ? temSem(b) ? { ...b.itens, ...Object.fromEntries(Object.entries(b.sem).map(([k, n]) => ['s:' + k, n])) } : b.itens : 0];      // 's:milho': o saquinho, no nome do modelo dele
    if (Number.isFinite(b.h)) l.push(r2(b.h)); if (b.s && b.eq && b.eq.length) { if (l.length < 6) l.push(null); l.push(b.eq.map(e => [e.k, e.r])); } if (b.cx) { while (l.length < 7) l.push(null); l.push(1); } return l; }      // no fim, 1: é uma caixa da tempestade
  monte(j) { let m = null, md = 3.5; for (const b of this.bolsas) { const d = hypot(b.x - j.x, b.z - j.z); if (b.s && d < md && !(j.d && abs((b.h ?? j.d[2]) - j.d[2]) > 2.4)) { md = d; m = b; } } return m; }
  derruba(j, itens, em, eq, sem) {
    let b = em || this.monte(j); if (!b) { b = { id: this.prox++, x: j.x + sin(j.yaw) * .9, z: j.z + cos(j.yaw) * .9, h: j.d ? j.d[2] : undefined, itens: vazio(), n: '', s: 1, de: j.conta.id, ate: 0 }; this.poeNoChao(b); } if (j.ver && j.ver.chao) j.ver.b = b;
    for (const k in itens) b.itens[k] += itens[k]; if (sem) { b.sem = b.sem || {}; for (const k in sem) b.sem[k] = (b.sem[k] || 0) + sem[k]; } if (eq) { b.eq = b.eq || []; eq.id = this.prox++; b.eq.push(eq); } this.todos({ t: 'bo', b: this.desenho(b) }); this.mostra(b);
  }
  /* ── ressaca: 10 minutos depois de alguém deixar algo no chão, o mar leva tudo o que está solto. Avisa 1 minuto antes e conta os últimos 10 segundos.
     A mochila de quem caiu não vai: ela tem os 5 minutos dela. res: quando a onda chega (0 = nada no chão); resA: já avisou ── */
  ressaca(ag) {
    const l = this.bolsas.filter(b => b.s && !b.tp); if (!l.length) { if (this.resA) this.todos({ t: 'rs', s: -1 }); this.res = 0; this.resA = false; return; }
    if (!this.res) this.res = ag + RESSACA; if (!this.resA && this.res - ag < 50e3 || ag - this.res > 5e3) { this.res = ag + 60e3; this.resA = false; }      // o mar ficou vazio e o tempo passou: avisa antes do mesmo jeito
    const s = Math.round((this.res - ag) / 1000); if (s <= 60 && !this.resA) { this.resA = true; this.todos({ t: 'rs', s: 60 }); return; }
    if (s > 0) { if (s <= 10) this.todos({ t: 'rs', s }); return; }
    let n = 0; for (const b of l) for (const k in b.itens) n += b.itens[k]; this.todos({ t: 'rs', s: 0, n }); for (const b of l) this.tiraBolsa(b); this.res = 0; this.resA = false;
  }
  poeNoChao(b) { this.bolsas.push(b); if (this.bolsas.length > 60) this.tiraBolsa(this.bolsas.find(b => b.s) || this.bolsas[0]); }
  larga(c, x, z, h, eq) { if (carga(c) || eq && eq.length) { const b = { id: this.prox++, x, z, h, itens: { ...c.inv }, n: c.n, de: c.id, ate: Date.now() + 300e3, so: Date.now() + SO_DONO }; if (eq && eq.length) b.eq = eq.map(e => Object.assign(e, { id: this.prox++ })); this.poeNoChao(b); this.todos({ t: 'bo', b: this.desenho(b) }); } c.inv = vazio(); c.comSaque = false; this.jogo.contas.suja(c); }
  tiraBolsa(b) { const i = this.bolsas.indexOf(b); if (i >= 0) { this.bolsas.splice(i, 1); this.todos({ t: 'bx', id: b.id }); this.mostra(b); } }

  // a pessoa está no mesmo andar que o ponto (x, z) do andar an? Vale a altura que a tela dela mandou
  mesmoAndar(j, il, x, z, an = 0) { const h = j.d && j.d[2]; if (!Number.isFinite(h)) return true; const y = an && M.pisoDe(il.pc, x, z, an); return abs(h - (y || max(M.altM(il.m, x, z), M.pisoDe(il.pc, x, z) ?? -99))) < 2.5; }
  // o piso de cima saiu (derrubado): o que estava nele desce para o andar que ainda tem piso
  desceCoisas(j, il) {
    const c = il.conta, f = (x, z, a) => M.andarFica(il.pc, x, z, a); let n = 0, m = 0; for (const l of [c.bp, ...Object.values(c.mv || {})]) if (Array.isArray(l) && l[3]) { const a = f(l[0], l[1], l[3]); if (a !== l[3]) { if (a) l[3] = a; else l.length = 3; m++; } }
    // lampião de parede: sem a parede, ele sai junto e volta como item
    const caiu = (c.co || []).filter(o => M.COISAS[o.k].par && !M.paredeDe(il.pc, o)); if (caiu.length) { c.co = c.co.filter(o => !caiu.includes(o)); for (const o of caiu) if (j && !il.atq) this.da(j, { ['m_' + o.k]: 1 }); else c.bau['m_' + o.k] = (c.bau['m_' + o.k] || 0) + 1; n++; }
    for (const o of c.co || []) if (o.a && !M.COISAS[o.k].par) { const a = f(o.x, o.z, o.a); if (a !== o.a) { if (a) o.a = a; else delete o.a; n++; } } if (n) this.mandaCo(il); if (m && j) this.mudou(j, true);
  }
  casaMudou(j, il) {
    const c = il.conta, tinha = !!c.feitos.lar; il.pc = M.mapaCasa(c.casa); il.pc.corte = this.corteC(il); il.pc.solo = il.solo; this.desceCoisas(j && j.conta.dc === c ? j : null, il);
    if (M.temLar(il.pc) !== tinha) {
      if (tinha) delete c.feitos.lar; else c.feitos.lar = 1; for (const o of this.jogo.gente(c)) { o.corpo.v = tinha ? min(maxV(o), o.corpo.v) : o.corpo.v + 40; if (o.j && o.j.mar) { this.jogo.conta(o.j); o.j.mar.mostraCorpo(o.j); o.j.mar.vidaMudou(o.j); } }
      if (j && j.conta.dc === c) manda(j, tinha ? { t: 'av', a: 'A casa ficou aberta', b: 'Feche o telhado, as paredes e a porta para ter 140 de vida de novo.' } : { t: 'av', a: 'Sua casa está pronta', b: 'Sua vida máxima subiu para 140.' });
    }
    if (c.ob) { const qb = new Set(c.qb.map(q => M.chavePeca(...q))); for (const k in c.ob) if (!il.pc.has(k) && !qb.has(k)) delete c.ob[k]; }
    for (const k in c.dn) if (!il.pc.has(k)) delete c.dn[k]; c.qb = c.qb.filter(q => !il.pc.has(M.chavePeca(...q))); if (il.atq) il.atq.suja = true;
    if (j) this.mudou(j); this.jogo.contas.suja(c); this.quemVe(il.i, { t: 'pc', i: il.i, l: c.casa, dn: c.dn, qb: c.qb.length ? c.qb : undefined }); }
  tempo(ms) { const m = Math.ceil(ms / 60000); return m >= 60 ? Math.ceil(m / 60) + ' h' : m + ' min'; }

  /* ── o tempo passando ── */
  passo(dt) {
    const ag = Date.now(); this.passoArde(ag);
    for (const j of this.js.values()) if (j.d) { if (j.cc) this.levaParado(j, ag); if (j.pil) this.levaDono(j, ag); }
    for (const j of [...this.js.values()]) { this.corpo(j, dt, ag); if (j.mar !== this) continue; if (j.modo === 2 && this.alt(j.x, j.z) < -2.6) j.fundo += dt; else j.fundo = max(0, j.fundo - dt * 2); if (j.arr) { if (j.modo !== 0 || !(j.arr.b ? this.noBauB(j, j.arr.b) : this.noBauDe(j, j.arr.il, j.arr.q))) this.paraArrombar(j); else if (ag >= j.arr.ate) this.conclui(j); } }
    for (const il of this.ils) {
      if (!il.m) continue; if (il.conta && ag > (il.boP || 0)) { il.boP = ag + 4000; this.bota(il, ag); } if (il.conta && il.conta.co && ag > (il.tqP || 0)) { il.tqP = ag + 1000; this.passoTanques(il, ag); } if (il.conta && (il.conta.fg || il.conta.fgs) && ag > (il.fgP || 0)) { il.fgP = ag + 1000; this.passoFogo(il, ag); } if (il.conta && (il.conta.fn || il.conta.cp || il.conta.pd || il.conta.cz || il.conta.of) && ag > (il.fnP || 0)) { il.fnP = ag + 1000; this.passoForno(il, ag); }
      if (il.tocos && Date.now() > il.tocos) { il.tocos = 0; if (il.conta) this.mudouArv(il); }
      for (const [n, f] of il.volta) { if (f > dt) { il.volta.set(n, f - dt); continue; } const p = il.m.plantas[n]; if (this.naVista(il.x + p.x, il.z + p.z, 3.5)) { il.volta.set(n, 3); continue; } if (il.conta && (M.ocupada(il.pc, il.conta.mv, mascara(il.conta), p, il.conta.co) || this.naEstrada(il.conta, p.x, p.z)) || il.solo && il.solo.perto(p.x, p.z, .6) || il.conta && il.conta.mu && M.trechoPerto(il.m, p.x, p.z, s => il.conta.mu[s])[1] < p.r + .5) { il.volta.set(n, 20); continue; } il.volta.delete(n); il.hp[n] = M.TIPOS[p.tipo].hp; this.marcaCorte(il, n, 0); this.quemVe(il.i, { t: 'n', i: il.i, n, h: il.hp[n], v: 1 }); }
      if (il.i >= CASAS) { if (il.i >= CAVAS) this.mareCava(il, dt); else if (il.i >= EVENTOS) this.mareEvento(il, dt); else this.mare(il, dt); if (!il.m) continue; if (il.ini.length) this.bichos(il, dt); } else if (il.atq) this.passoPiratas(il, dt, ag);
    }
    this.passoDef(ag); this.passoAves(ag); this.passoPesca(ag); this.passoPeixes(dt, ag); if (ag > (this.burA || 0)) { this.burA = ag + 1000; this.passoBur(); this.passoTopos(); } if (ag > (this.porA || 0)) { this.porA = ag + 200; this.passoPortoes(ag); } if (this.voando.length) this.flechas(ag); if (this.gado.length) this.passoGado(dt, ag); this.passoAguias(dt, ag); this.passoGaivotas(dt, ag); this.passoPets(dt, ag); this.tubaroes(dt); if (this.tiros.length) this.passoTiros(dt); if (this.polvos.length) this.passoPolvos(dt, ag); if (this.cors.length) this.passoCorsarios(dt);
  }
  lento() {      // uma vez por segundo
    for (const j of this.js.values()) { const c = j.conta; c.tp = (c.tp || 0) + 1; if (c.tp % 30 === 0) this.jogo.contas.suja(c); this.novaMissao(j, Date.now()); tutor.passo(this, j); }
    if ([...this.js.values()].some(j => j.espC)) { for (const k of this.js.values()) if (k.jg && k.d) this.chamaCarona(k); for (const j of [...this.js.values()]) if (j.espC && j.d) this.salvaCarona(j, Date.now()); }
    this.passoSoltas(Date.now()); this.passoSaque(Date.now()); this.cuidaBarcos(); this.nasceGado(); this.criaGado(Date.now()); this.passoPasto(Date.now()); this.passoTmp(Date.now()); this.tmpFogo(Date.now()); if (!this.tmp) { this.chamaPiratas(Date.now()); this.chamaPolvo(); this.chamaCorsario(); } this.eventos(Date.now()); this.cuidaAbismo(Date.now()); this.passaNavio(Date.now());
    const ag = Date.now(); for (const b of [...this.bolsas]) if (!b.s && b.ate < ag) this.tiraBolsa(b); this.ressaca(ag);
    for (const j of this.js.values()) { const b = j.conta.corpo, a = j.co; this.vidaMudou(j); if (!a || abs(a[0] - b.v) + abs(a[1] - b.f) + abs(a[2] - b.s) > 1.5) this.mostraCorpo(j); }
    const l = this.ils.filter(i => i.est).map(i => [i.i, i.est, Math.round(i.t * 10) / 10, r2(i.sink), i.gente || 0]); if (l.length) this.todos({ t: 'm', l }); for (const j of this.js.values()) this.visao(j); this.mapaCors();
    // onde estão os amigos e o grupo que estão neste mar, para o minimapa
    for (const j of this.js.values()) { const a = []; for (const o of this.js.values()) if (o !== j && (this.jogo.noGrupo(j.conta, o.conta) || this.jogo.contas.saoAmigos(j.conta, o.conta))) a.push([o.conta.id, ...this.vistaDe(o, j)]); if (a.length || j.comAm) manda(j, { t: 'amp', l: a }); j.comAm = a.length > 0; }
    this.vigia(ag);
  }
  /* o farol vigia em volta da ilha e conta ao dono, mesmo com ele longe. Só o servidor sabe onde os outros estão, então só recebe quem tem o farol.
     1 mostra quem pisa na ilha; 2 avisa quem chega perto; 3 alcança as vizinhas, tubarões e caranguejos; 4 diz o nome, o nível e quem leva saque; 5 vê o mar inteiro, a neblina e os outros mares */
  vigia(ag) {
    const nomes = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];
    for (const il of this.ils) {
      const c = il.conta, j = c && c.j; if (!j || !j.mar) continue; const nf = M.nvFarol(mascara(c)), nv = max(nf, M.noite(ag) ? Math.round(this.petCasa(c, 'noite')) : 0); if (!nv) continue; if (il.vc !== c) { il.vc = c; il.vi = new Map(); }
      const R = M.FAROL[nv].vigia, aqui = j.mar === this, volte = aqui ? '' : ' Volte para o seu mar para defender.', l = [], b = [], o1 = {}, novo = k => { const u = il.vi.get(k); il.vi.set(k, ag); return !(ag - u < 90e3); };
      for (const o of this.js.values()) {
        if (o === j || this.jogo.noGrupo(c, o.conta) || this.jogo.contas.saoAmigos(c, o.conta)) continue; const x = o.x - il.x, z = o.z - il.z, d = hypot(x, z); if (d > R) continue; const v = M.nivel(o.conta.xp);
        if (aqui) l.push(nv > 3 ? [o.id, Math.round(o.x), Math.round(o.z), o.conta.n, v, o.conta.comSaque ? 1 : 0] : [o.id, Math.round(o.x), Math.round(o.z)]);
        if (nv > 1 && d < il.m.r + 75) { if (novo('p' + o.conta.id)) manda(j, { t: 'av', a: o.conta.n + ' está chegando na sua ilha', b: `Nível ${v}, ${Math.round(d)} m ao ${nomes[(Math.round(atan2(x, -z) / (PI / 4)) + 8) % 8]} dela.${volte}`, al: 1 }); }
        else if (nv > 4 && o.conta.lugar && o.conta.lugar.mar !== this && novo('n' + o.conta.id)) manda(j, { t: 'av', a: o.conta.n + ' saiu da neblina', b: `Veio de outro mar. Nível ${v}.${volte}`, al: 1 });
      }
      if (il.vi.size > 60) for (const [k, u] of il.vi) if (ag - u > 90e3) il.vi.delete(k);
      if (!aqui) continue;
      if (nv > 2) { for (const s of this.tub) if (hypot(s.x - il.x, s.z - il.z) < R) b.push([9, Math.round(s.x), Math.round(s.z)]); for (let i = CASAS; i < NILHAS; i++) { const q = this.ils[i]; if (q.m && q.est !== 2 && hypot(q.x - il.x, q.z - il.z) < R + q.m.r) for (const e of q.ini) if (!e.esc) b.push([e.f.k, Math.round(e.x), Math.round(e.z)]); } }
      if (nv > 4) for (const m of this.jogo.mares.values()) if (m !== this && m.js.size) { let f = null; for (const o of m.js.values()) if (!f || o.conta.xp > f.xp) f = o.conta; (o1.m = o1.m || []).push([m.id, m.js.size, f.n, M.nivel(f.xp)]); }
      manda(j, { t: 'vg', nv, cj: nv > nf ? 1 : undefined, l, b: b.length ? b : undefined, ...o1 });
    }
  }
  // alguém pisou: a maré começa e vai até cobrir a ilha (quatro vezes mais rápido se todos foram embora). Ela só é trocada com todo mundo a mais de LONGE_IL metros da praia, por 14 segundos seguidos
  mare(il, dt) {
    const cv = il.m.boca ? this.cavaDe(il) : null;      // quem está na caverna conta como quem está na ilha
    let dm = cv && this.genteCava(cv).length ? 0 : 1e9; for (const j of this.js.values()) { const d = hypot(j.x - il.x, j.z - il.z); if (d < dm) dm = d; } const n = dm < il.m.r * 1.2 ? this.genteNa(il) : 0;
    if (il.est === 0) { if (n) { il.est = 1; il.t = 0; il.fora = 0; il.fim = 0; il.gente = 0; il.nq = n; this.reune(il, n); this.medeForca(il); this.todos({ t: 'm', l: [[il.i, 1, 0, 0, il.gente]] }); } return; }
    if (il.est === 1) { if (n !== il.nq) { il.nq = n; if (n) this.medeForca(il); } if (n > (il.gente || 0)) { this.reune(il, n); this.todos({ t: 'm', l: [[il.i, 1, Math.round(il.t * 10) / 10, r2(il.sink), il.gente]] }); } il.fora = dm > il.m.r + LONGE_IL ? il.fora + dt : 0; il.t = min(il.m.T, il.t + dt * (il.fora > 14 ? 4 : 1)); il.sink = M.afunda(il.m, il.t); if (il.fora > 14 && il.t >= il.m.T) { il.est = 2; this.todos({ t: 'm', l: [[il.i, 2, r2(il.t), r2(il.sink)]] }); } return; }
    // coberta e com todos longe por 14 segundos: outra ilha é sorteada e sobe no lugar (28/12, pedido do dono). Barco parado em cima também segura
    if (dm < il.m.r + LONGE_IL || [...this.js.values()].some(j => j.jg && j.d && j.d[11] > -90 && hypot(j.jg[0] - il.x, j.jg[1] - il.z) < 80)) { il.esp = 0; return; } if ((il.esp = (il.esp || 0) + dt) < 5) return; this.sorteia(il);
  }
  // troca a ilha do tesouro que afundou por outra, diferente, e avisa quem está por perto
  sorteia(il, quer) {
    this.contaVolta(il);
    const l = this.ils.slice(CASAS, EVENTOS).map(o => [o.m.i, o.df === undefined ? M.difIlha(o.i) : o.df]), [m, df] = quer || this.talvezAbismo(il, M.sorteiaIlha(l, il.i - CASAS)); this.gado = this.gado.filter(a => a.i !== il.i || a.jp || a.mas);
    il.m = M.mina(M.MOLDES[m], df); il.df = df; il.est = 0; il.t = il.sink = il.fora = il.fim = il.esp = 0; this.povoa(il); this.avisaIlha(il); this.quemVe(il.i, this.detalhe(il));
    if (il.m.boca) return this.contaAbismo(il); const VT = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste']; for (const j of this.js.values()) { const d = hypot(j.x - il.x, j.z - il.z); if (d < 650) manda(j, { t: 'av', a: 'Uma ilha surgiu: ' + il.m.n, b: `${M.DIFS[df][0][0].toUpperCase() + M.DIFS[df][0].slice(1)}${df && il.vt ? ' e mais forte que a última' : ''}, a ${Math.round(d)} m ao ${VT[(Math.round(atan2(il.x - j.x, -(il.z - j.z)) / (PI / 4)) + 8) % 8]}.` }); }
  }
  bichos(il, dt) {
    const js = []; for (const j of this.js.values()) if (hypot(j.x - il.x, j.z - il.z) < il.m.r + 85) js.push(j); if (!js.length) return; const escuro = M.noite(Date.now());
    for (let k = il.ini.length - 1; k >= 0; k--) {
      const e = il.ini[k], f = e.f; if (f.amg) { this.passoSelv(il, e, dt, k); continue; } if (e.medo > 0) e.medo -= dt; let a = null, da = 1e9, va = 1; for (const j of js) { if (!this.alvoDe(il, e, j)) continue; const k_ = this.vulto(e, j); if (!k_) continue; const d = hypot(j.x - e.x, j.z - e.z) / k_ - (e.brabo > 0 && e.alvo === j.id ? 6 : 0); if (d < da) { da = d; a = j; va = k_; } }
      const d = a ? hypot(a.x - e.x, a.z - e.z) : 1e9, ag_ = (f.nt && escuro ? f.ag * f.nt : f.ag) * va, vis_ = d < ag_ || (e.brabo > 0 && d < ag_ * 2.4), avi = this.avisa(il, e, a, d, ag_, vis_, dt); if (avi === 1) { e.vs = 0; e.cd -= dt; continue; } const vis = vis_ && avi !== 2, ve = vis || (e.per || 0) > 0 && d < ag_ * 1.8, naA = M.altI(il, e.x, e.z) - il.sink < -.1; if (vis && a && !e.esc) { if (!(e.per > 0) && (il.nv || 1) > 2 && !f.roda && !e.esc) this.bando(il, e, a.id, 8); e.per = 6; e.pv = a.id; } else e.per = max(0, (e.per || 0) - dt); e.ce = (e.ce === undefined ? .3 + random() * 1.2 : e.ce) - dt; if (e.esc ? !this.salta(e, d) : f.esc && !naA && this.enterra(e, ve, dt)) continue; if (f.roda) this.uiva(il, e, ve && a); let v = 0, tx = 0, tz = 0; e.cd -= dt; e.brabo = max(0, e.brabo - dt); const gira = (y, q) => { e.yaw += M.dif(e.yaw, y) * (1 - exp(-dt * q)); };
      if (e.rec > 0) { e.rec -= dt; this.anda(il, e, e.kx * dt, e.kz * dt); }
      else if (e.tipo === 'alfa' && this.passoAlfa(il, e, dt, ve && a)) { if (a) gira(atan2(a.x - e.x, a.z - e.z), 5); e.vs = 0; continue; }
      else if (e.medo > 0 && a && d < 34) { e.golpe = -1; const q = atan2(e.x - a.x, e.z - a.z) + sin(e.id) * .7; v = f.v * 1.1; tx = e.x + sin(q) * 5; tz = e.z + cos(q) * 5; if (!this.anda(il, e, sin(q) * .02, cos(q) * .02)) { tx = il.x; tz = il.z; } gira(atan2(tx - e.x, tz - e.z), 9); }      // o alfa caiu: foge
      else if (e.es) { e.vs = this.passoEspecial(il, e, dt); continue; }
      else if (e.tonto > 0) { e.tonto -= dt; e.vs = 0; continue; }
      else if (e.golpe >= 0) { e.golpe += dt * (f.ritmo || 1); if (!e.bt && e.golpe > .5) { e.bt = true; if (e.mira) this.atira(il, e); else if (f.area) this.pancada(il, e); else if (a && d < f.al + .7) this.pega_(a, e); } if (e.golpe > .85) { e.golpe = -1; e.cd = (.55 + random() * .5) * (f.espera || 1) / (f.ritmo || 1); } }
      else if (ve && !naA && this.especial(il, e, a, d)) { e.vs = 0; continue; }
      else if (ve) { gira(atan2(a.x - e.x, a.z - e.z), 9); if (!naA && f.roda && e.cd > .25 && d < 6) { const q = atan2(e.x - a.x, e.z - a.z) + (e.id & 1 ? .7 : -.7); v = f.v * .7; tx = a.x + sin(q) * 3.7; tz = a.z + cos(q) * 3.7; } else if (!naA && f.longe && d < f.longe * 1.7 && !(d < f.al && e.cd <= 0)) { const q = atan2(e.x - a.x, e.z - a.z), lado = e.id & 1 ? 1 : -1; v = f.v * (d < f.longe ? .8 : .3); tx = e.x + sin(q + (d < f.longe ? .5 : 1.57) * lado) * 4; tz = e.z + cos(q + (d < f.longe ? .5 : 1.57) * lado) * 4; } else if (d < f.al && e.cd <= 0) { e.golpe = 0; e.bt = false; } else if (d > f.al * .85) { v = f.v; tx = a.x; tz = a.z; } }
      else if (!a && (e.brabo > 0 || e.per > 0) && !f.nd && !naA && f.k < 15 && this.naBeira(il, e, dt)) { v = e.lon > 0 ? f.v * 1.1 : f.v * .8; tx = e.x + sin(e.fg) * 5; tz = e.z + cos(e.fg) * 5; e.golpe = -1; gira(e.fg, 9); }      // a pessoa entrou na água: ele não nada (dono, 31/12). Vem até a beira; se levar tiro de lá, corre para dentro da ilha
      else if (naA) { v = f.v; tx = f.nd ? e.hx : il.x; tz = f.nd ? e.hz : il.z; gira(atan2(tx - e.x, tz - e.z), 5); }      // desistiu no meio da água: volta para a ilha
      else { e.esp -= dt; const q = hypot(e.dx - e.x, e.dz - e.z); if (q > 1 && e.esp < 6) { v = f.v * .38; tx = e.dx; tz = e.dz; gira(atan2(tx - e.x, tz - e.z), 5); } if (e.esp <= 0) { e.esp = 4 + random() * 6; const b = random() * 6.28, r = random() * 7; e.dx = e.hx + cos(b) * r; e.dz = e.hz + sin(b) * r; } }
      if (e.furia > 0) { e.furia -= dt; v *= 1.2; } if (naA) v *= f.nd || .5; if (v) {
        const q = hypot(tx - e.x, tz - e.z) || 1; if (!this.anda(il, e, (tx - e.x) / q * v * dt, (tz - e.z) / q * v * dt)) { v = 0; e.esp = min(e.esp, .4); }
        il.m.plantas.forEach((n, i) => { if (il.hp[i] <= 0 || n.tipo === 'arbusto' || M.TIPOS[n.tipo].mao) return; const ax = e.x - il.x - n.x, az = e.z - il.z - n.z; if (abs(ax) > 3 || abs(az) > 3) return; const D = hypot(ax, az), m = n.r * .8 + f.r * .7; if (D < m && D > .01) { e.x = il.x + n.x + ax / D * m; e.z = il.z + n.z + az / D * m; } });
        for (const o of il.ini) if (o !== e) { const ax = e.x - o.x, az = e.z - o.z, D = hypot(ax, az), m = (f.r + o.f.r) * .8; if (D < m && D > .01) { e.x += ax / D * dt * 2; e.z += az / D * dt * 2; } }
      }
      e.vs = v; if (M.altI(il, e.x, e.z) - il.sink < -.9 && (!f.nd || il.est === 1 && M.altI(il, e.hx, e.hz) - il.sink < -.9)) { il.ini.splice(k, 1); this.quemVe(il.i, { t: 'em', i: il.i, e: e.id, a: 1 }); }
    }
  }
  // caranguejo e golem moram no vulcão: atravessam a lava. Só as feras (de carne) param na beira
  anda(il, e, mx, mz) { if (e.frio > Date.now()) { mx *= .45; mz *= .45; } const x = e.x + mx, z = e.z + mz; if (il.m.cava) { const d = M.cavD(il.m, x - il.x, z - il.z); if (d > -.35 - e.f.r * .5 && d > M.cavD(il.m, e.x - il.x, e.z - il.z)) return false; } const h = M.altI(il, x, z) - il.sink; if (h < .05 && (!e.f.nd ? h <= M.altI(il, e.x, e.z) - il.sink : hypot(x - il.x, z - il.z) > il.m.r + 50 && hypot(x - il.x, z - il.z) > hypot(e.x - il.x, e.z - il.z) || this.pisoN(x, z) !== null) || h - (M.altI(il, e.x, e.z) - il.sink) > .7 || e.f.fera && M.lavaEm(il, x, z) || il.m.obst.some(c => hypot(c.x + il.x - x, c.z + il.z - z) < c.r + .3)) return false; e.x = x; e.z = z; return true; }
  /* tubarões: NTUB por mar (eram 24, e com o mar maior quase ninguém via um), cada um no seu pedaço de mar fundo, longe das ilhas. O lugar sai do número do mar: é sempre o mesmo, para todo mundo, e onde não tem tubarão dá para nadar.
     hx, hz: a casa dele; ele ronda até TOCA metros dela. Só caça quem nada a menos de FARO metros, e desiste a LONGE_T da casa */
  povoaTubaroes() {
    let s = this.id * 7919 + 13; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let t = 0; t < 9000 && this.tub.length < NTUB; t++) { const x = (rnd() * 2 - 1) * (M.NEBLINA - 60), z = (rnd() * 2 - 1) * (M.NEBLINA - 60); if (hypot(x, z) > M.NEBLINA - 20 || hypot(x - M.NAVIO.x, z - M.NAVIO.z) < 190 || M.LUGARES.some(l => hypot(x - l[0], z - l[1]) < 105) || this.tub.some(o => hypot(o.hx - x, o.hz - z) < 140)) continue; this.tub.push({ x, z, hx: x, hz: z, yaw: rnd() * 6.28, fuga: 0, tx: x, tz: z }); }
  }
  tubaroes(dt) {
    const js = [...this.js.values()], nad = js.filter(j => j.modo === 2 && j.fundo > 1.5 && !this.seguro(j.x, j.z) && !costa(j.x, j.z));
    for (const s of this.tub) {
      if (!js.some(j => hypot(j.x - s.x, j.z - s.z) < 320)) continue; s.fuga = max(0, s.fuga - dt);
      let a = null, d = FARO; if (!s.fuga) for (const j of nad) { const e = hypot(j.x - s.x, j.z - s.z); if (e < d && hypot(j.x - s.hx, j.z - s.hz) < LONGE_T) { d = e; a = j; } }
      if (!a && hypot(s.tx - s.x, s.tz - s.z) < 6) { const q = random() * 6.28, r = Math.sqrt(random()) * TOCA; const x = s.hx + cos(q) * r, z = s.hz + sin(q) * r; if (!costa(x, z)) { s.tx = x; s.tz = z; } }
      // antes de atacar ele ronda a pessoa por uns segundos: dá tempo de sair da água
      if (a && s.pr !== a.id) { s.pr = a.id; s.av = AVISO_T; if (Date.now() - (a.avTu || 0) > 15000) { a.avTu = Date.now(); manda(a, { t: 'av', a: 'Tubarão rondando!', b: 'Saia da água antes que ele ataque.', al: 1 }); } } else if (!a) s.pr = 0; const ronda = a && s.av > 0; if (ronda && d < 15) s.av -= dt; const ro = ronda ? atan2(s.x - a.x, s.z - a.z) + .55 : 0;
      const X = ronda ? a.x + sin(ro) * 11 : a ? a.x : s.tx, Z = ronda ? a.z + cos(ro) * 11 : a ? a.z : s.tz, v = ronda ? 6.4 : a ? 8.6 : s.fuga ? 7 : 3.6; s.yaw += M.dif(s.yaw, atan2(X - s.x, Z - s.z)) * (1 - exp(-dt * (a ? 4 : 1.1)));
      const nx = s.x + sin(s.yaw) * v * dt, nz = s.z + cos(s.yaw) * v * dt;
      if (this.alt(nx + sin(s.yaw) * 3, nz + cos(s.yaw) * 3) > -2 || this.nv.f && hypot(nx - M.NAVIO.x, nz - M.NAVIO.z) < 42 && hypot(nx - M.NAVIO.x, nz - M.NAVIO.z) < hypot(s.x - M.NAVIO.x, s.z - M.NAVIO.z)) { s.yaw += dt * 3; if (!a) { s.tx = s.hx; s.tz = s.hz; } } else { s.x = nx; s.z = nz; }
      if (a && !ronda && d < 2.2) { s.fuga = 5; const q = atan2(s.x - a.x, s.z - a.z) + (random() - .5); s.tx = s.x + sin(q) * 40; s.tz = s.z + cos(q) * 40; this.fere(a, 26, 'tubarao'); }
    }
  }
  posicoes() {
    const comG = new Set(); for (const o of this.js.values()) if (o.car) comG.add(o.car);      // barcos com gente de carona: quem está perto do barco continua vendo, mesmo com o dono longe
    for (const j of this.js.values()) {
      const l = []; for (const o of this.js.values()) { if (o === j || !o.d) continue; const via = j.ve.has(o.id); let d = hypot(o.x - j.x, o.z - j.z); if (j.car === o.id) d = 0; else if (o.jg && (o.pil || comG.has(o.id))) d = min(d, hypot(o.jg[0] - j.x, o.jg[1] - j.z)); if (d < (via ? LONGE : PERTO + 40)) { if (!via) { j.ve.add(o.id); manda(j, this.quem(o)); } if (o.mudou || !via) l.push(o.txt); } else if (via) { j.ve.delete(o.id); manda(j, { t: 'x', id: o.id }); } }
      if (l.length) manda(j, '{"t":"s","l":[' + l.join(',') + ']}');
    }
    for (const j of this.js.values()) j.mudou = false;
  }
  bichosFoto() {
    const cache = new Map(), k = Date.now();
    for (const j of this.js.values()) {
      const l = [], fotoB = e => [e.id, e.f.k, r2(e.x), r2(e.z), r2(e.yaw), Math.ceil(e.hp / e.f.hp * 100), e.esc ? -2 : e.golpe >= 0 ? r2(e.golpe) : -1, Math.round(e.vs * 10) / 10, ...(e.f.amg ? [e.q | 0, 0] : e.f.gen ? [r2(this.alt(e.x, e.z)), 0] : e.furia > 0 || e.camp ? [0, (e.furia > 0 ? 1 : 0) | (e.camp ? 2 : 0)] : [])]; for (let i = CASAS; i < NILHAS; i++) { const il = this.ils[i]; if (!il.m || hypot(j.x - il.x, j.z - il.z) > il.m.r + 105) continue; if (il.m.cava) { l.push(JSON.stringify([i, il.ini.filter(e => hypot(e.x - j.x, e.z - j.z) < 46).map(fotoB)])); continue; } if (!cache.has(i)) cache.set(i, JSON.stringify([i, il.ini.map(fotoB)])); l.push(cache.get(i)); }
      this.fotoPolvos(j, l); const u = this.tub.map((s, i) => [i, r2(s.x), r2(s.z), r2(s.yaw)]).filter(s => hypot(s[1] - j.x, s[2] - j.z) < 190).sort((a, b) => hypot(a[1] - j.x, a[2] - j.z) - hypot(b[1] - j.x, b[2] - j.z)).slice(0, 3);
      const n = []; this.fotoPiratas(j, l, n, cache); if (this.cors.length) this.fotoCorsarios(j, n);
      if (l.length || u.length || n.length || j.tinha) manda(j, `{"t":"i","k":${k},"l":[${l.join(',')}],"u":${JSON.stringify(u)}${n.length ? ',"n":' + JSON.stringify(n) : ''}}`); j.tinha = l.length || u.length || n.length;
    }
    if (this.vezG = !this.vezG) this.mostraGado(); else this.fotoPeixes();
  }
}
for (const f of ['./gado.js', './pasto.js', './piratas.js', './feras.js', './eventos.js']) Object.defineProperties(Mar.prototype, Object.getOwnPropertyDescriptors(require(f)));
for (const m of [require('./desafio.js'), require('./caverna.js'), cad.Mar, require('./missoes.js').Mar, require('./navio.js'), require('./horta.js'), require('./moveis.js'), require('./arvores.js'), require('./pesca.js'), require('./peixes.js'), require('./cavar.js'), require('./equipo.js'), require('./especiais.js'), require('./fogo.js'), require('./forno.js'), require('./nau.js').Mar, require('./solta.js').Mar, require('./golpes.js'), require('./defesa.js'), require('./aves.js'), require('./corsario.js'), require('./tempestade.js'), require('./jangada.js'), require('./leme.js'), require('./abordar.js'), require('./pier.js'), require('./saque.js'), require('./muralha.js'), require('./invasao.js'), require('./estrada.js'), require('./curral.js'), require('./aguia.js'), require('./gaivota.js'), require('./bando.js'), require('./amigos.js'), require('./baus.js').Mar, require('./tombo.js'), require('./dono.js')]) Object.defineProperties(Mar.prototype, Object.getOwnPropertyDescriptors(m));
module.exports = { Mar, manda, VISTA };
