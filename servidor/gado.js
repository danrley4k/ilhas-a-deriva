'use strict';
/* animais mansos: aparecem nas ilhas do tesouro quando não há ninguém perto, seguem quem os puxa pela corda, viajam presos na vela e moram na ilha de quem os soltou lá.
   a = { id, k (qual animal), x, z, yaw, vs, i (ilha, ou -1), dono (conta, só em casa), jp (jogador que puxa a corda), mas (conta da jangada em que está preso), jan (jogador dono da jangada em que está), u, w (lugar dentro dela), p (desde quando junta comida), n (quando nasceu, só filhote) }
   Em casa ficam na conta (c.gado), na jangada em c.nav: assim não somem quando a pessoa sai. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { cabe, mascara } = require('./contas.js');
const { hypot, atan2, sin, cos, PI, min, max, abs, floor, random } = Math, r2 = v => Math.round(v * 100) / 100, CASAS = M.CASAS;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const CACA = 4, ESPERA = 3600e3;      // quantos animais de uma pessoa os outros conseguem matar até ela ter uma trégua, e de quanto tempo é a trégua com ela jogando (fora do jogo, 8 vezes mais)
const cascoJ = j => M.cascoDe(j.conta.feitos), nome = a => (M.GADO[a.k].o === 'a' ? 'a ' : 'o ') + M.GADO[a.k].n, Nome = a => { const n = nome(a); return n[0].toUpperCase() + n.slice(1); };
const dentro = (jg, yaw, x, z) => { const dx = x - jg[0], dz = z - jg[1], s = sin(yaw), c = cos(yaw); return [dx * c - dz * s, dx * s + dz * c]; }, fora = (jg, yaw, u, w) => { const s = sin(yaw), c = cos(yaw); return [jg[0] + u * c + w * s, jg[1] - u * s + w * c]; };
const FOCINHO = [.38, .92, 1, .95, 1.3, .4, .38];      // do meio do corpo até a ponta do focinho: galinha, porco, cabra, ovelha, vaca, pato e coelho
const TEMPO = a => M.LEITE * 1000 / (M.GADO[a.k].x || 1), CABE_L = a => max(1, M.JUNTA_G * (M.GADO[a.k].x || 1));      // quanto leva cada ovo, leite ou lã, e quantos o animal junta
/* animal no navio, nas contas de dentro dele (u para o lado, w para a proa). Andares (a.lv): -1 porão, 0 convés, 1 alto da cabine (do 18 em diante). a.esc: em que escada ele está (o andar de baixo dela); a.hb: altura dos pés, que a página usa para desenhar.
   Ele só muda de andar pela escada, e no convés dá a volta no buraco do porão, na cabine e na escada dela (caixas) */
const CX_N = new Map(), caixas = (K, lv) => { const ch = K.n * 3 + lv; let l = CX_N.get(ch); if (l) return l; const P = K.por, C = K.cab, E = K.esc; l = lv < 0 ? [[P.u - P.l - .3, P.u + P.l + .3, P.a - .6, P.b + .2]] : lv ? [] : [P && [P.u - P.l - .3, P.u + P.l + .3, P.a - .3, P.b + .3], C && [-C.l - .35, C.l + .35, C.w0 - .35, C.w1 + .35], E && [E.u0 - .2, E.u1 + .2, E.b - .2, E.a + .2]].filter(Boolean); CX_N.set(ch, l); return l; };
const naCx = (b, u, w, f = .01) => u > b[0] + f && u < b[1] - f && w > b[2] + f && w < b[3] - f;
// o segmento passa por dentro da caixa?
const cruzaCx = (b, u, w, x, z) => { let a = 0, e = 1; for (const [p, d, m, n] of [[u, x - u, b[0] + .01, b[1] - .01], [w, z - w, b[2] + .01, b[3] - .01]]) { if (abs(d) < 1e-9) { if (p <= m || p >= n) return false; continue; } const t0 = (m - p) / d, t1 = (n - p) / d; a = max(a, min(t0, t1)); e = min(e, max(t0, t1)); } return a < e; };
const cantos = b => [[b[0], b[2]], [b[1], b[2]], [b[1], b[3]], [b[0], b[3]]];
// o ponto permitido mais perto de (u, w), naquele andar
const noAndar = (K, lv, u, w) => {
  if (lv > 0) { const C = K.cab; return [max(-C.l + .35, min(C.l - .35, u)), max(C.w0 + .4, min(C.w1 - .3, w))]; }
  if (lv < 0) { const P = K.por; w = max(P.r + .5, min(P.v - .5, w)); } else { const c = K.c * .7 - .35; w = max(-c, min(c, w)); }
  const lim = () => max(.15, lv < 0 ? M.MEIAP(K, w) - .35 : K.meia(w) - .4); u = max(-lim(), min(lim(), u));
  for (let v = 0; v < 3; v++) for (const b of caixas(K, lv)) if (naCx(b, u, w)) { const q = [[b[0], w], [b[1], w], [u, b[2]], [u, b[3]]].filter(p => abs(p[0]) <= lim() + .15 || p[0] === u).sort((p, r) => hypot(p[0] - u, p[1] - w) - hypot(r[0] - u, r[1] - w))[0]; if (q) [u, w] = q; }
  return [u, w];
};
// as duas pontas de uma escada, [embaixo, em cima]. e: o andar de baixo
const pontas = (K, e) => { const P = K.por, E = K.esc; if (e < 0) return [[P.u, P.b + .4], [P.u, P.a - .4]]; const u = (E.u0 + E.u1) / 2; return [[u, E.a + .35], [u, E.b - .45]]; };
// na lista que vai para a página, o 17º número é a altura dos pés, só para quem está em um navio
const noNavio = (a, v) => { if (a.jan && a.hb !== undefined) { while (v.length < 16) v.push(null); v.push(r2(a.hb)); } return v; }, comEstado = (a, v, e) => { if (a.dono && !a.jan) { while (v.length < 17) v.push(null); v.push(...e); } return v; };      // o 18º: fome, sede e vida (estadoG, em pasto.js). O 19º é o mesmo de 1 em 1% (finoG)
const LUGARES = [[1.15, 1.35], [-1.15, 1.35], [0, 1.95], [1.3, .3], [-1.3, .3]];      // em volta do mastro
const PUXA = 4;      // quantos animais uma pessoa puxa ao mesmo tempo, um em cada corda
// a cor (0 a 2). naNav: tipo e cor em um número só, para c.nav (antes era só o tipo)
const corDe = a => a.id % 3, naNav = a => a.k + 10 * (corDe(a) + 1) + (a.cd ? 100 : 0);      // + 100: a corda que o prende foi gasta, e volta quando ele for solto
module.exports = {
  /* a cor sai do número do animal (id % 3, na página). O número muda quando o servidor reinicia, então a cor é guardada (v, corDe) e o animal volta com um número que dá a mesma */
  novoGado(k, x, z, mais = {}) { const { v, ...resto } = mais; if (v >= 0 && v < 3) while (this.prox % 3 !== v) this.prox++; const a = { id: this.prox++, k, x, z, yaw: random() * 6, vs: 0, i: -1, dono: null, jp: 0, mas: null, jan: 0, u: 0, w: 0, t: random() * 4, tx: x, tz: z, foge: 0, p: Date.now(), ...resto }; this.gado.push(a); return a; },
  // um lugar de terra firme na ilha, longe da água e da lava
  pastoEm(il) { for (let n = 0; n < 40; n++) { const a = random() * 2 * PI, d = Math.sqrt(random()) * il.m.r * .85, x = cos(a) * d, z = sin(a) * d; if (M.altM(il.m, x, z) > .9 && !M.lavaM(il.m, x, z)) return [il.x + x, il.z + z]; } return null; },
  mansosDe(il) { return il.m.ev ? [] : M.MANSOS[il.m.b] || []; },
  povoaGado(il) { this.gado = this.gado.filter(a => a.i !== il.i || a.jp); const l = this.mansosDe(il); for (const k of l) if (random() < .7) { const p = this.pastoEm(il); if (p) this.novoGado(k, p[0], p[1], { i: il.i }); } il.gt = 90 + random() * 120; },
  // de vez em quando nasce mais um, só com todo mundo longe da ilha
  nasceGado() {
    for (let i = CASAS; i < this.ils.length; i++) { const il = this.ils[i]; if (!il.m || il.est) continue; if (il.gt === undefined) il.gt = 5 + random() * 30; const l = this.mansosDe(il); if (!l.length || this.gado.filter(a => a.i === i && !a.jp && !a.mas).length >= l.length) continue;
      if ((il.gt -= 1) > 0) continue; if (this.naVista(il.x, il.z, il.m.r + 70)) continue; const p = this.pastoEm(il); if (p) this.novoGado(l[floor(random() * l.length)], p[0], p[1], { i }); il.gt = 150 + random() * 150; }
  },
  // as paredes da casa em linhas (M.muros), refeitas uma vez por segundo
  murosDe(il, ag = Date.now()) { if (!il.mur || !(ag < il.muT)) { il.muT = ag + 1000; il.mur = [...(il.pc && il.pc.size ? M.muros(il.m, il.pc) : []), ...this.linhasMuro(il)]; } return il.mur; },
  // o passo de (x0, z0) a (x, z) encosta o animal na parede? L: do meio do corpo até o focinho. Quem já está perto demais só pode se afastar
  naParede(s, x0, z0, x, z, ux, uz, L, vai) { if (M.cruzaCerca(s, x0, z0, x + ux * L, z + uz * L)) return true; const R = vai ? .4 : L * .75; return s.some(g => { const d = M.ateSeg(x, z, g); return d < R && d < M.ateSeg(x0, z0, g) - .001; }); },
  // o lugar de fora da casa mais perto de (x, z), sem mudar quem já está fora. Animal não mora dentro de casa
  foraDeCasa(il, x, z) {
    const s = this.murosDe(il, 0), livre = (a, b) => M.pisoDe(il.pc, a, b) === null && M.altM(il.m, a, b) > .7 && !s.some(g => M.ateSeg(a, b, g) < 1.3); if (!il.pc || !il.pc.size || livre(x, z)) return [x, z];
    for (let r = .7; r < 24; r += .7) for (let k = 0; k < 16; k++) { const a = x + cos(k * PI / 8) * r, b = z + sin(k * PI / 8) * r; if (livre(a, b)) return [a, b]; } return [x, z];
  },
  gadoDeCasa(il) { for (const g of il.conta.gado || []) if (M.GADO[g.k]) { const [gx, gz] = this.foraDeCasa(il, g.x, g.z); this.novoGado(g.k, il.x + gx, il.z + gz, { i: il.i, dono: il.conta.id, p: g.p || Date.now(), n: g.n, v: g.v, f: g.f ?? 100, s: g.s ?? 100, vd: g.vd ?? 100 }); } this.alcanca(il); },
  salvaGado(c) { if (!c) return; const il = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null; if (il) c.gado = this.gado.filter(a => a.dono === c.dc.id && a.i === il.i && !a.jp && !a.mas).map(a => ({ k: a.k, x: r2(a.x - il.x), z: r2(a.z - il.z), p: a.p, n: a.n, v: corDe(a), f: r2(a.f ?? 100), s: r2(a.s ?? 100), vd: r2(a.vd ?? 100) })); if (c.j && c.j.mar === this) c.nav = this.gado.filter(a => a.mas === c.id).map(naNav); this.jogo.contas.suja(c); },
  gadoEntra(j) { for (const e of j.conta.nav || []) { const k = e % 10; if (M.GADO[k]) this.novoGado(k, j.x, j.z, { mas: j.conta.id, jan: j.id, v: e > 9 ? floor(e % 100 / 10) - 1 : undefined, cd: e > 99 ? 1 : undefined }); } j.gUlt = ''; },
  gadoSai(j) { const c = j.conta; for (const a of [...this.gado]) if (a.jp === j.id) this.escapa(a, true); c.nav = this.gado.filter(a => a.mas === c.id).map(naNav); this.gado = this.gado.filter(a => a.mas !== c.id); this.jogo.contas.suja(c); },
  // a ilha em que está pisando
  terraDe(x, z) { for (const il of this.ils) if (il.m && hypot(x - il.x, z - il.z) < il.m.r * 1.45 && M.altI(il, x, z) - il.sink > .1) return il; return null; },
  // a jangada em que a pessoa está em cima: pilotando, de carona ou em pé na própria
  jangadaDe(j) {
    let k = null; if (j.modo === 1) k = j; else if (j.car) k = this.js.get(j.car); else if (j.jg && j.d && j.modo === 0) { const [u, w] = dentro(j.jg, j.d[10], j.x, j.z); if (M.noCasco(cascoJ(j), u, w, .25)) k = j; }
    return k && k.jg && k.d ? { k, jg: k.jg, yaw: k.d[10], K: cascoJ(k) } : null;
  },
  // o animal foi solto: a corda dele (a.cd) volta para quem soltou. Quem foi amarrado antes de 30/12 não gastou corda e não devolve
  voltaCorda(j, a) { if (!a.cd) return; delete a.cd; if (!j) return; const c = j.conta; if (cabe(c, 'corda') > 0) { c.inv.corda++; this.mudou(j); } else this.derruba(j, { corda: 1 }); },
  // a corda soltou sem a pessoa querer: na jangada fica preso nela, em terra fica onde está, na água se perde
  escapa(a, quieto) {
    const j = this.js.get(a.jp), antes = a.dono; a.jp = 0; const k = a.jan && this.js.get(a.jan); if (k) { a.mas = k.conta.id; if (antes && k.conta.dc.id !== antes) { a.dono = null; a.i = -1; this.levado(j, a, antes); } this.arruma(a, k); this.salvaGado(k.conta); return; }
    const il = this.terraDe(a.x, a.z); if (!il) { this.gado.splice(this.gado.indexOf(a), 1); this.levado(j, a, antes); if (!quieto && j) manda(j, { t: 'av', a: Nome(a) + ' escapou', b: 'A corda soltou no mar.' }); return; }
    this.voltaCorda(j, a); if (il.pc && il.pc.size) { const [x, z] = this.foraDeCasa(il, a.x - il.x, a.z - il.z); a.x = a.tx = il.x + x; a.z = a.tz = il.z + z; } a.jan = 0; a.i = il.i; a.dono = il.conta && j && il.conta === j.conta.dc ? il.conta.id : a.dono && il.conta && il.conta.id === a.dono ? a.dono : null; if (il.conta && a.dono === il.conta.id && this.gado.filter(o => o !== a && o.dono === a.dono && o.i === il.i && !o.jp && !o.mas).length >= M.CASTRO(this.jogo.gente(il.conta).length, il.conta.cbt)) a.dono = null; if (antes && a.dono !== antes) this.levado(j, a, antes); if (il.i < CASAS && !a.dono) { this.gado.splice(this.gado.indexOf(a), 1); return; } if (a.dono) this.salvaGado(il.conta); if (!quieto && j) manda(j, { t: 'av', a: 'A corda soltou', b: Nome(a) + ' ficou para trás.' });
  },
  // o que as cercas da ilha fecham (M.currais), guardado enquanto nenhuma muda
  curral(il) { const l = (il.conta && il.conta.co || []).filter(M.ehCerca), ch = l.map(o => o.id).join(); if (il.curS !== ch || !il.cur) { il.curS = ch; il.cur = M.currais(l); } return il.cur; },
  // um ponto lá dentro, com folga até a cerca
  // o caminho até o lado de fora de uma porteira, rodeando a cerca, a casa e a água. Fica guardado até a cerca ou a casa mudar
  rumoP(il, Q, ch, fo) { const s = this.murosDe(il), k = il.curS + '|' + il.pc.size + '|' + s.length; if (il.rumS !== k) { il.rumS = k; il.rum = new Map(); } if (!il.rum.has(ch)) il.rum.set(ch, Q.rumo(fo[0], fo[1], (x, z) => M.altM(il.m, x, z) > .5 && M.pisoDe(il.pc, x, z) === null && !s.some(g => x > min(g[0], g[2]) - .8 && x < max(g[0], g[2]) + .8 && z > min(g[1], g[3]) - .8 && z < max(g[1], g[3]) + .8 && M.ateSeg(x, z, g) < .75))); return il.rum.get(ch); },
  vagaCer(il, Q, k) { const l = Q.l[k - 1]; let c = l[0]; for (let i = 0; i < 12; i++) { c = l[floor(random() * l.length)]; if (Q.s.every(g => M.ateSeg(c[0], c[1], g) > .6)) break; } return [il.x + c[0], il.z + c[1]]; },
  // o número do cercado que tem o cocho com comida e água, ou 0
  temRacao(il, Q) { const c = il.conta, r = c && c.rac; if (!Q || !r || !c.feitos.cocho || r.c < 1 || r.a < 1) return 0; const l = M.lugarDe(c.mv, 'cocho'); return Q.em(l[0], l[1]); },
  // pôr comida (ra) no cocho; a água vai com o balde (jogaBalde, em pasto.js). O dono, os amigos e o grupo dele
  racao(j, qual) {
    const c = j.conta, nao = (a, b) => manda(j, { t: 'av', a, b: b || '' }), il = this.ils.find(o => o.conta && o.m && o.conta.feitos.cocho && (l => hypot(j.x - o.x - l[0], j.z - o.z - l[1]) < 4)(M.lugarDe(o.conta.mv, 'cocho'))); if (!il || j.modo !== 0) return; const o = il.conta; if (o !== c.dc && !this.jogo.contas.saoAmigos(c, o) && !this.jogo.noGrupo(c, o)) return;
    const r = o.rac || (o.rac = { c: 0, a: 0 }), K = M.COCHO;
    if (qual === 'rw') return nao('Agora é com o balde', 'Encha no tanque de chuva e traga até o cocho.');
    else { const k = Object.keys(M.RACAO).find(k => c.inv[k] > 0); if (!k) return nao('Nada para dar aos animais', 'Serve fibra, fruta, coco e tudo da horta.'); const n = min(c.inv[k], K.vez, Math.ceil((K.cabe - r.c) / M.RACAO[k])); if (n <= 0) return nao('O cocho está cheio de comida'); c.inv[k] -= n; r.c = min(K.cabe, r.c + n * M.RACAO[k]); }
    this.mudou(j); this.mandaPasto(il); if (o.j && o.j !== j) this.mudou(o.j); this.jogo.contas.suja(o); this.jogo.contas.suja(c);
  },
  crescido(a) { return !a.n || Date.now() - a.n > M.CRESCE * 1000; },
  // dois adultos do mesmo tipo na mesma cerca, com comida e água no cocho: um filhote a cada CRIA segundos, enquanto houver lugar
  criaGado(ag) {
    for (const il of this.ils) {
      const c = il.conta; if (!c) continue; const Q = this.curral(il), kc = this.temRacao(il, Q); if (!kc) { c.cria = {}; continue; } const l = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && !a.mas), j = (this.jogo.gente(c).find(o => o.j && o.j.mar === this) || {}).j || null, lota = l.length >= M.CASTRO(this.jogo.gente(c).length, c.cbt);
      M.GADO.forEach((g, k) => {
        if (lota || l.filter(a => a.k === k && this.crescido(a) && Q.em(a.x - il.x, a.z - il.z) === kc).length < 2) { delete c.cria[k]; return; }
        if (!c.cria[k]) { c.cria[k] = ag; this.jogo.contas.suja(c); if (j) manda(j, { t: 'av', a: `${g.o === 'a' ? 'Duas' : 'Dois'} ${g.n}s na cerca`, b: `Ficando aí, nasce um ${g.fi} em ${Math.round(M.CRIA * (g.cria || 1) / 60)} minutos.` }); return; }
        if (ag - c.cria[k] < M.CRIA * 1000 * (g.cria || 1) || l.length >= M.CASTRO(this.jogo.gente(c).length, c.cbt)) return;
        const [x, z] = this.vagaCer(il, Q, kc), pais = l.filter(a => a.k === k && this.crescido(a)), a = this.novoGado(k, x, z, { i: il.i, dono: c.id, n: ag, p: ag + M.CRESCE * 1000, v: corDe(pais[floor(random() * pais.length)]) });      // o filhote puxa a cor de um dos pais
         l.push(a); c.cria[k] = ag; this.salvaGado(c);
        if (j) { this.xp(c, 10); manda(j, { t: 'av', a: 'Nasceu um ' + g.fi, b: l.length >= M.CASTRO(this.jogo.gente(c).length, c.cbt) ? 'Não cabe mais nenhum.' : `${l.length} de ${M.CASTRO(this.jogo.gente(c).length, c.cbt)} animais na ilha.` }); }
      });
    }
  },
  arruma(a, k) { const usados = this.gado.filter(o => o !== a && o.mas === k.conta.id).map(o => o.lug), n = LUGARES.findIndex((_, i) => !usados.includes(i)); a.lug = n < 0 ? 0 : n; a.jan = k.id; },
  // um passo do animal dentro do navio, até ficar a para metros de (tu, tw), que está no andar po
  andaNau(a, K, po, tu, tw, dt, para) {
    a.lv = a.lv || 0; if (a.lv > 0 && !K.esc || a.lv < 0 && !K.por) { a.lv = 0; a.esc = undefined; } if (a.esc !== undefined && !(a.esc < 0 ? K.por : K.esc)) a.esc = undefined;
    const v = dt * 2.6; let x, z, d, livre = false;
    if (a.esc !== undefined) { const ci = po > a.esc; [x, z] = pontas(K, a.esc)[ci ? 1 : 0]; livre = true; if (hypot(x - a.u, z - a.w) < .08) { a.lv = a.esc + (ci ? 1 : 0); a.esc = undefined; livre = false; } }
    if (a.esc === undefined) {
      if (po !== a.lv) { const e = po > a.lv ? a.lv : a.lv - 1; [x, z] = pontas(K, e)[po > a.lv ? 0 : 1]; if (hypot(x - a.u, z - a.w) < .08) { a.esc = e; [x, z] = pontas(K, e)[po > a.lv ? 1 : 0]; livre = true; } para = 0; }
      else { [x, z] = noAndar(K, a.lv, tu, tw); if (hypot(tu - a.u, tw - a.w) < para + .1 || hypot(x - a.u, z - a.w) < .08) { x = a.u; z = a.w; } }
    }
    if (!livre) {      // no andar: dá a volta nas caixas
      const l = caixas(K, a.lv), b = l.find(b => naCx(b, a.u, a.w, .03)); if (b) [x, z] = [[b[0], a.w], [b[1], a.w], [a.u, b[2]], [a.u, b[3]]].filter(p => abs(p[0]) < K.meia(p[1]) - .2).sort((p, q) => hypot(p[0] - a.u, p[1] - a.w) - hypot(q[0] - a.u, q[1] - a.w))[0] || [x, z];
      else { const c = l.filter(b => cruzaCx(b, a.u, a.w, x, z)).sort((p, q) => hypot((p[0] + p[1]) / 2 - a.u, (p[2] + p[3]) / 2 - a.w) - hypot((q[0] + q[1]) / 2 - a.u, (q[2] + q[3]) / 2 - a.w))[0];
        if (c) { const Q = cantos(c), cabe = p => abs(p[0]) < K.meia(p[1]) - .15 && abs(p[1]) < K.c * .72, liv = (p, x, z) => !cruzaCx(c, p[0], p[1], x, z), D = (p, q) => hypot(p[0] - q[0], p[1] - q[1]), T = [x, z], fim = i => liv(Q[i], x, z) ? D(Q[i], T) : 99, resto = i => min(fim(i), ...[1, 3].map(k => (i + k) % 4).map(k => cabe(Q[k]) ? D(Q[i], Q[k]) + fim(k) : 99)); let m = 1e9, r = null;
          for (let i = 0; i < 4; i++) { const p = Q[i]; if (!cabe(p) || D(p, [a.u, a.w]) < .005 || !liv(p, a.u, a.w)) continue; const e = D(p, [a.u, a.w]) + resto(i); if (e < m) { m = e; r = p; } } if (r) [x, z] = r; } }
    }
    const du = x - a.u, dw = z - a.w; d = hypot(du, dw); if (d > .004) { const s = min(1, v / d); a.u += du * s; a.w += dw * s; a.vs = min(2.6, d / dt); a.yr = atan2(du, dw); }
    a.hb = M.pisoB(K, a.u, a.w, a.hb === undefined ? K.a : a.hb) ?? K.a;
  },
  passoGado(dt, ag) {
    for (const a of [...this.gado]) {
      const g = M.GADO[a.k]; a.vs = 0; if (a.agu) { if (!this.mol.ini.some(e => e.lev === a)) a.agu = 0; continue; }      // na garra da águia (servidor/aguia.js)
      if (a.mas) {      // preso na vela
        const k = this.js.get(a.jan); if (!k || !k.jg || !k.d) continue; if (a.lug === undefined) this.arruma(a, k); const K = cascoJ(k), [lu, lw] = LUGARES[a.lug], q = min(1, dt * 3); if (K.nau) { this.andaNau(a, K, 0, lu * .8, K.c * .1 + lw * .8, dt, .05); a.yaw = k.d[10] + (a.yr || 0); [a.x, a.z] = fora(k.jg, k.d[10], a.u, a.w); continue; } a.u += ((K.nau ? lu * .8 : lu * K.e) - a.u) * q; a.w += ((K.nau ? K.c * .1 + lw * .8 : lw * K.e) - a.w) * q; [a.x, a.z] = fora(k.jg, k.d[10], a.u, a.w); continue;
      }
      if (a.jp) {
        const j = this.js.get(a.jp); if (!j) { this.escapa(a, true); continue; } const R = this.jangadaDe(j);
        if (R) {
          const l = R.K.l - .35, c = R.K.c * (R.K.nau ? .7 : 1) - .35;
          if (a.jan !== R.k.id) {
            // chegou perto do barco com a pessoa em cima: sobe. O casco do navio é maior, então vale de um pouco mais longe da borda
            const nau = R.K.nau, [eu, ew] = nau ? dentro(R.jg, R.yaw, a.x, a.z) : [0, 0];
            if (nau ? M.noCasco(R.K, eu, ew, 4) : hypot(a.x - R.jg[0], a.z - R.jg[1]) < 7.5) { [a.u, a.w] = dentro(R.jg, R.yaw, a.x, a.z); a.jan = R.k.id; a.lv = 0; a.esc = a.hb = undefined; } }
          // entrando: vai da terra até dentro da borda andando, sem pular de um lugar para outro
          if (a.jan === R.k.id) { const nv = !!R.K.nau && (a.lv || a.esc !== undefined), gu = max(-l, min(l, a.u)) - a.u, gw = max(-c, min(c, a.w)) - a.w, g = hypot(gu, gw); if (g > .05 && !nv) { const s = min(1, dt * 7 / g); a.u += gu * s; a.w += gw * s; a.vs = 5; [a.x, a.z] = fora(R.jg, R.yaw, a.u, a.w); continue; } const [ju, jw] = dentro(R.jg, R.yaw, j.x, j.z); if (R.K.nau) { const K = R.K, le = j.modo === 1 || !!j.pil, h = le ? K.a + K.ass[2] : j.bh ? j.bh[0] : K.a, po = K.por && h < K.a - .7 ? -1 : K.esc && h > K.a + 1.2 ? 1 : 0, q = a.id * 2.4; this.andaNau(a, K, po, (le ? K.ass[0] : ju) + cos(q) * .6, (le ? K.ass[1] : jw) + sin(q) * .6, dt, 1.2); a.yaw = R.yaw + (a.yr || 0); [a.x, a.z] = fora(R.jg, R.yaw, a.u, a.w); continue; } const du = ju - a.u, dw = jw - a.w, d = hypot(du, dw); if (d > 1.3) { const v = min(d - 1.2, dt * 2.6); a.u = max(-l, min(l, a.u + du / d * v)); a.w = max(-c, min(c, a.w + dw / d * v)); a.vs = v / dt; a.yaw = atan2(du, dw); } [a.x, a.z] = fora(R.jg, R.yaw, a.u, a.w); continue; }
        } else if (a.jan) { const k = this.js.get(a.jan); if (k && k.jg && hypot(j.x - k.jg[0], j.z - k.jg[1]) > 18) { this.escapa(a); continue; } if (k && k.jg && k.d && (a.lv || a.esc !== undefined)) { const K = cascoJ(k); if (K.nau) { this.andaNau(a, K, 0, 0, K.c * .3, dt, .3); a.yaw = k.d[10] + (a.yr || 0); [a.x, a.z] = fora(k.jg, k.d[10], a.u, a.w); continue; } }      // estava no porão ou na cabine: primeiro volta para o convés
          a.yaw = atan2(j.x - a.x, j.z - a.z); a.jan = 0; }
        const dx = j.x - a.x, dz = j.z - a.z, d = hypot(dx, dz); if (d > 20) { this.escapa(a); continue; }
        if (d > 1.9) { const v = min(9, (d - 1.7) * 3.2), s = min(d - 1.7, v * dt); a.x += dx / d * s; a.z += dz / d * s; a.vs = v; a.yaw = atan2(dx, dz); }
        for (const o of this.gado) if (o !== a && o.jp === a.jp && o.id < a.id) { const ex = a.x - o.x, ez = a.z - o.z, e = hypot(ex, ez); if (e < 1.1) { const f = min(1.1 - e, 3 * dt), q = e > .05 ? 0 : a.id * 2.4; a.x += (e > .05 ? ex / e : sin(q)) * f; a.z += (e > .05 ? ez / e : cos(q)) * f; } }      // vários na corda: lado a lado, sem um entrar no outro
        continue;
      }
      // solto na ilha: pasta, passeia e foge de quem chega correndo
      const il = this.ils[a.i]; if (!il || !il.m) { this.gado.splice(this.gado.indexOf(a), 1); continue; } if (M.altI(il, a.x, a.z) - il.sink < -.6) { this.gado.splice(this.gado.indexOf(a), 1); continue; }
      let pj = null, pd = 70; for (const j of this.js.values()) { const d = hypot(j.x - a.x, j.z - a.z); if (d < pd) { pd = d; pj = j; } }
      if (a.hp !== undefined && ag - a.feriu > 15e3) { if (a.dono) a.vd = min(a.vd ?? 100, max(5, a.hp / g.hp / (this.crescido(a) ? 1 : .5) * 100)); a.hp = undefined; }      // passou a briga: o da ilha de alguém fica machucado, e sara comendo e bebendo (vd, em pasto.js); o solto sara na hora
      const A = il.atq, luta = !!A && (A.f === 2 || A.f === 3); if (luta && !(a.foge > 0) && ag > (a.susto || 0)) for (const p of il.ini) if (!p.bordo && hypot(p.x - a.x, p.z - a.z) < 3) { this.assusta(a, p.x, p.z, 1.1); a.susto = ag + 5000; break; }
      /* cercas: ninguém atravessa. Quem está num pedaço fechado (den) fica nele. Solto na ilha, só entra sozinho se o cocho lá dentro tiver comida e água: vai até a porteira mais perto e passa */
      const Q = il.conta && il.conta.co ? this.curral(il) : null, den = Q ? Q.em(a.x - il.x, a.z - il.z) : 0, kc = Q && !den && a.dono === il.conta.id && !luta ? this.temRacao(il, Q) : 0; let abre = false;
      if (den) { a.vai = 0; a.pt = ''; if (a.t > 20 || Q.em(a.tx - il.x, a.tz - il.z) !== den) { [a.tx, a.tz] = this.vagaCer(il, Q, den); a.t = 2 + random() * 5; } }
      else if (kc && Q.p[kc - 1].length) {
        if (!pj || (a.vai = (a.vai || 0) + dt) > 60 && pd > 25) { [a.x, a.z] = this.vagaCer(il, Q, kc); a.tx = a.x; a.tz = a.z; a.vai = 0; continue; }
        let m = null, md = 1e9; for (const v of Q.p[kc - 1]) { const d = hypot(v[1][0] + il.x - a.x, v[1][1] + il.z - a.z); if (d < md) { md = d; m = v; } } const [de, fo] = m, ch = de.join(); if (hypot(fo[0] + il.x - a.x, fo[1] + il.z - a.z) < .45) a.pt = ch; abre = a.pt === ch; const o = abre ? de : this.rumoP(il, Q, ch, fo)(a.x - il.x, a.z - il.z) || fo; a.tx = il.x + o[0]; a.tz = il.z + o[1]; a.t = 1;
      } else { a.vai = 0; a.pt = ''; }
      if (!pj) continue;
      if (pd < 5 && pj.d && pj.d[5] > M.ANDA.corre * .8 && !(a.foge > 0) && !a.dono) { const q = atan2(a.x - pj.x, a.z - pj.z) + (random() - .5); a.foge = 1.4; a.tx = a.x + sin(q) * 8; a.tz = a.z + cos(q) * 8; a.t = 1.4; }
      a.t -= dt; if (a.foge > 0) a.foge -= dt; const dx = a.tx - a.x, dz = a.tz - a.z, d = hypot(dx, dz);
      if (d > .3) { const mur = this.murosDe(il, ag), v = a.foge > 0 ? g.c : a.vai ? g.v * 2.4 : g.v, nx = a.x + dx / d * v * dt, nz = a.z + dz / d * v * dt; if (M.altI(il, nx, nz) < .5 || M.lavaM(il.m, nx - il.x, nz - il.z) || (mur.length && this.naParede(mur, a.x - il.x, a.z - il.z, nx - il.x, nz - il.z, dx / d, dz / d, FOCINHO[a.k] * (this.crescido(a) ? 1 : .6), a.vai)) || Q && Q.s.length && (M.cruzaCerca(Q.s, a.x - il.x, a.z - il.z, nx + dx / d * (a.vai ? .1 : .35) - il.x, nz + dz / d * (a.vai ? .1 : .35) - il.z, abre) || !abre && !a.vai && Q.s.some(g => M.ateSeg(nx - il.x, nz - il.z, g) < min(.4, M.ateSeg(a.x - il.x, a.z - il.z, g) - .001)))) { a.tx = a.x; a.tz = a.z; } else { a.x = nx; a.z = nz; a.vs = v; const q = atan2(dx, dz) - a.yaw; a.yaw += atan2(sin(q), cos(q)) * min(1, dt * 6); if (mur.length) { const L = FOCINHO[a.k], X = a.x - il.x, Z = a.z - il.z; if (M.cruzaCerca(mur, X, Z, X + sin(a.yaw) * L, Z + cos(a.yaw) * L)) a.yaw = atan2(dx, dz); } } }      // virando, a cabeça também não passa pela parede
      if (a.t <= 0) { a.t = 3 + random() * 6; if (den) { if (random() < .5) [a.tx, a.tz] = this.vagaCer(il, Q, den); else { a.tx = a.x; a.tz = a.z; } } else if (random() < .7) { const q = random() * 2 * PI, r = 2 + random() * 6; a.tx = a.x + sin(q) * r; a.tz = a.z + cos(q) * r; } else { a.tx = a.x; a.tz = a.z; } }
    }
  },
  // corre para longe de (x, z) por s segundos
  assusta(a, x, z, s) { const q = atan2(a.x - x, a.z - z) + (random() - .5) * .7; a.foge = s; a.tx = a.x + sin(q) * 9; a.tz = a.z + cos(q) * 9; a.t = s; a.vai = 0; },
  /* ── caça. a.hp: vida que resta (sem isso, está inteiro). De quem é o animal: do dono, de quem o prendeu na jangada ou de quem puxa a corda ── */
  donoG(a) { if (a.jp) { const j = this.js.get(a.jp); return j ? j.conta : null; } const id = a.mas || a.dono; return id ? this.jogo.contas.m.get(id) || null : null; },
  /* roubar (pedido do dono, 28/12): quem não é amigo nem do grupo amarra o animal com a corda e leva. Valem as regras da caça (podeCacar): sem iniciante, sem escudo, e até CACA animais por trégua. Enquanto é puxado ele continua do dono (a.dono): solto na mesma ilha, volta a ser dele.
     levado: o animal mudou de mãos. antes: de quem era (id) */
  avisaRoubo(j, a) { const V = this.jogo.contas.m.get(a.dono); if (!V) return; for (const o of this.jogo.gente(V)) if (o.j) manda(o.j, { t: 'av', a: `${j.conta.n} está levando ${nome(a)}!`, b: 'Derrube quem está com a corda para ele soltar.', al: 1 }); },
  levado(j, a, antes) {
    const V = antes && this.jogo.contas.m.get(antes), ag = Date.now(); if (!V || !j || V === j.conta.dc) return; if (!(V.abate && V.abate[1] > ag)) V.abate = [0, 0]; V.abate = [V.abate[0] + 1, ag + ESPERA * (V.j ? 1 : 8)]; const n = nome(a); this.relata(V, j.conta, R => { R.an[n] = (R.an[n] || 0) + 1; });
    for (const o of this.jogo.gente(V)) if (o.j) manda(o.j, { t: 'av', a: `${j.conta.n} roubou ${n}`, b: 'Ele saiu da sua ilha.', al: 1 }); else { o.recados.push({ q: j.conta.n, ro: n, em: ag }); if (o.recados.length > 10) o.recados.shift(); this.jogo.contas.suja(o); } this.salvaGado(V);
  },
  podeCacar(j, a) {
    const c = j.conta, o = this.donoG(a), ag = Date.now(), nao = (x, y) => { if (ag - (j.avG || 0) > 1500) { j.avG = ag; manda(j, { t: 'av', a: x, b: y }); } return false; }; if (!o || o === c.dc) return true; const n = nome(a);
    if (this.jogo.noGrupo(c, o)) return nao('É de ' + o.n, 'Vocês estão no mesmo grupo.'); if (this.jogo.contas.saoAmigos(c, o)) return nao('É de ' + o.n, 'Vocês são amigos.');
    if (c.xp < M.INICIANTE || o.xp < M.INICIANTE) return nao(c.xp < M.INICIANTE ? 'Você ainda é iniciante' : o.n + ' é iniciante', 'Cace nas ilhas sem dono.'); if (this.escudoPara(c, o, ag)) return nao('Ilha com escudo', `${n[0].toUpperCase() + n.slice(1)} está sob proteção.`);
    const jaL = this.gado.filter(q => q.jp && q.dono === o.id && q !== a && (this.js.get(q.jp) || {}).conta && this.js.get(q.jp).conta.dc !== o).length; if ((o.abate && o.abate[1] > ag ? o.abate[0] : 0) + jaL >= CACA) return nao('Os animais daqui estão protegidos', `${o.n} já perdeu ${CACA}. ${o.abate && o.abate[1] > ag ? `Volte em ${this.tempo(o.abate[1] - ag)}.` : ''}`); this.atacou(j, o); return true;
  },
  // dano em um animal. j: quem bateu (nulo se foi um pirata); x, z: de onde veio o golpe
  fereGado(j, a, dano, x, z, il) {
    const mx = M.GADO[a.k].hp * (this.crescido(a) ? 1 : .5); a.hp = (a.hp ?? mx * max(.1, (a.vd ?? 100) / 100)) - dano; a.feriu = Date.now(); if (a.hp <= 0) return this.morreGado(j, a, il); if (!a.jp && !a.mas) this.assusta(a, x, z, j ? 2.2 : 1.2);
  },
  morreGado(j, a, il) {
    const o = this.donoG(a), g = M.semCouro(this.crescido(a) ? M.GADO[a.k].ab : { carne: 1 }), ag = Date.now(), n = nome(a); this.gado.splice(this.gado.indexOf(a), 1); const s = JSON.stringify({ t: 'gm', id: a.id }); for (const q of this.js.values()) if (hypot(q.x - a.x, q.z - a.z) < 125) manda(q, s);
    if (a.jp) { const p = this.js.get(a.jp); if (p) p.sujo = true; } if (o) this.salvaGado(o);
    if (j) { this.da(j, g); if (!o || o !== j.conta.dc) { this.colheu(j, g); this.derrubou(j, 'animal'); } this.xp(j.conta, 3); if (o && o !== j.conta.dc) { if (!(o.abate && o.abate[1] > ag)) o.abate = [0, 0]; o.abate = [o.abate[0] + 1, ag + ESPERA * (o.j ? 1 : 8)]; this.relata(o, j.conta, R => { R.mt[n] = (R.mt[n] || 0) + 1; }); if (o.j) manda(o.j, { t: 'av', a: `${j.conta.n} matou ${n}`, b: 'Defenda a sua ilha.', al: 1 }); else { o.recados.push({ q: j.conta.n, bi: n, em: ag }); if (o.recados.length > 10) o.recados.shift(); } this.jogo.contas.suja(o); } return; }
    if (il) { il.atq.mortos++; this.soltaP(a.x, a.z, g, il.conta); if (il.conta.j) manda(il.conta.j, { t: 'av', a: `Os piratas mataram ${n}`, b: 'A carne ficou no chão.', al: 1 }); }
  },
  leiteDe(a) { const g = M.GADO[a.k]; if (!g.res || !a.dono || a.jp || a.mas) return 0; const n = max(0, min(CABE_L(a), floor((Date.now() - a.p) / TEMPO(a)))); return n < (g.min || 1) ? 0 : n; },
  // quanto a lã já cresceu, de 0 a 1. Ovelha sem dono está sempre cheia
  laDe(a) { return a.dono ? max(0, min(1, (Date.now() - a.p) / TEMPO(a) / CABE_L(a))) : 1; },
  /* ovo e trufa aparecem no chão, perto do animal. Ficam na conta do dono da ilha: c.chg = [[id, qual, x, z]], contados do meio da ilha, até 4 por animal daquele tipo. Quem ficou fora encontra o que juntou */
  bota(il, ag = Date.now()) {
    const c = il.conta, l = c.chg || (c.chg = []), meus = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && !a.mas && M.GADO[a.k].bota && this.crescido(a)); let n = 0;
    for (const a of meus) { const q = this.leiteDe(a), k = M.GADO[a.k].res; if (!q) continue; a.p = ag; const cabem = meus.filter(o => o.k === a.k).length * M.JUNTA_G - l.filter(o => o[1] === k).length; for (let i = 0; i < min(q, cabem); i++) { let x = 0, z = 0; for (let v = 0; v < 8; v++) { const g = random() * 2 * PI, r = .35 + random() * .8; x = a.x - il.x + cos(g) * r; z = a.z - il.z + sin(g) * r; if (M.altM(il.m, x, z) > .3 && M.pisoDe(il.pc, x, z) === null) break; } c.chgN = (c.chgN | 0) % 9999 + 1; l.push([c.chgN, k, r2(x), r2(z)]); n++; } }
    if (!n) return; this.salvaGado(c); this.jogo.contas.suja(c); this.quemVe(il.i, { t: 'cg', i: il.i, l });
  },
  // pega do chão o que está a até r metros (ou dentro da mesma cerca, kc). Quem pode: quem mora na ilha, os amigos e o grupo. Devolve quantos pegou
  catado(j, il, r, kc) {
    const c = j.conta, o = il.conta, Q = kc ? this.curral(il) : null, g = {}; let falta = 0; if (!o || !o.chg || !o.chg.length || o !== c.dc && !this.jogo.contas.saoAmigos(c, o) && !this.jogo.noGrupo(c, o)) return 0;
    o.chg = o.chg.filter(e => { const X = il.x + e[2], Z = il.z + e[3]; if (!(kc ? Q.em(e[2], e[3]) === kc : hypot(X - j.x, Z - j.z) < r)) return true; if ((g[e[1]] || 0) >= cabe(c, e[1])) { falta++; return true; } g[e[1]] = (g[e[1]] || 0) + 1; return false; });
    const n = Object.values(g).reduce((s, v) => s + v, 0); if (falta) manda(j, { t: 'av', a: 'Mochila cheia', b: '' }); if (!n) return falta ? -1 : 0; this.da(j, g); this.colheu(j, g); this.xp(c, n); this.jogo.contas.suja(o); this.quemVe(il.i, { t: 'cg', i: il.i, l: o.chg }); return n;
  },
  acaoGado(j, d) {
    const c = j.conta, dito = new Set(), nao = (a, b) => { if (!dito.has(a)) { dito.add(a); manda(j, { t: 'av', a, b: b || '' }); } }, meus = this.gado.filter(a => a.jp === j.id), meu = meus[0]; if (j.modo !== 0) return;
    if (d.a === 'gt') {      // colher tudo de quem está na mesma cerca que a pessoa
      const il = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null, Q = il && this.curral(il), kc = Q ? Q.em(j.x - il.x, j.z - il.z) : 0; if (!kc) return; const doChao = this.catado(j, il, 0, kc), g = {}; let s = 0, falta = 0;
      for (const a of this.gado) { if (a.dono !== c.dc.id || a.i !== il.i || Q.em(a.x - il.x, a.z - il.z) !== kc) continue; const t = this.leiteDe(a); if (!t) continue; const k = M.GADO[a.k].res, n = min(t, cabe(c, k) - (g[k] || 0)); if (n < t) falta += t - max(0, n); if (n <= 0) continue; s += n; g[k] = (g[k] || 0) + n; a.p = n < t ? a.p + n * TEMPO(a) : Date.now(); }
      if (!s) { if (doChao) this.mudou(j); else nao(falta ? 'Mochila cheia' : 'Nada para colher ainda'); return; } this.da(j, g); this.colheu(j, g); this.mudou(j); this.salvaGado(c); if (falta) nao('Mochila cheia', `Ficaram ${falta} com os animais.`); return;
    }
    if (d.a === 'go') { const il = this.ils.find(il => il.conta && il.m && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.5); if (il && this.catado(j, il, 2.8)) this.mudou(j); return; }      // do chão
    if (d.a === 'gp' || d.a === 'gl') {
      const a = this.gado.find(a => a.id === d.id); if (!a || a.jp || a.agu || hypot(a.x - j.x, a.z - j.z) > 5) return;
      if (d.a === 'gl') { const k = M.GADO[a.k].res, n = min(this.leiteDe(a), cabe(c, k)); if (a.dono !== c.dc.id || !this.leiteDe(a)) return; if (n <= 0) return nao('Mochila cheia'); a.p = n < this.leiteDe(a) ? a.p + n * TEMPO(a) : Date.now(); this.da(j, { [k]: n }); this.colheu(j, { [k]: n }); this.mudou(j); this.salvaGado(c); return; }
      if (!a.mas && !(c.inv.corda > 0)) return nao('Falta corda', 'Faça em Criar, com 8 fibras. Cada animal usa uma.'); if (meu && a.mas) return nao('Solte ou prenda o que você está levando'); if (meus.length >= PUXA) return nao(`Você já leva ${PUXA} animais`); if (!this.crescido(a)) return nao('Ainda é filhote', 'Espere crescer para levar.'); const roubo = a.dono && a.dono !== c.dc.id, lob = roubo && !a.mas && this.donoG(a); if (lob && !this.jogo.noGrupo(c, lob) && this.petCasa(lob, 'curral') > 0) return nao('O lobo de ' + lob.n + ' guarda os animais', 'Enquanto ele tiver comida, ninguém leva.'); if (roubo && (a.mas || !this.podeCacar(j, a))) return;
      if (a.mas) { const R = this.jangadaDe(j); if (!R || R.k.id !== a.jan) return; const k = this.js.get(a.jan); a.mas = null; a.lug = undefined; a.jp = j.id; if (k) this.salvaGado(k.conta); return; }
      a.jp = j.id; a.foge = 0; a.cd = 1; c.inv.corda--; this.mudou(j); if (roubo) { this.avisaRoubo(j, a); nao('Leve ' + nome(a) + ' embora', M.GADO[a.k].o === 'a' ? 'Presa no seu barco, ela passa a ser sua.' : 'Preso no seu barco, ele passa a ser seu.'); this.salvaGado(this.jogo.contas.m.get(a.dono)); } else if (a.dono) this.salvaGado(c); return;
    }
    // quem leva vários prende ou solta todos de uma vez; o aviso repetido não aparece duas vezes
    const R = this.jangadaDe(j); for (const a of meus) this.acaoCorda(j, d, a, R, nao);
  },
  acaoCorda(j, d, a, R, nao) {
    const c = j.conta;
    if (d.a === 'gm') {
      if (!R || a.jan !== R.k.id) return nao('Espere ' + nome(a) + ' subir'); if (!R.k.conta.feitos.vela && !R.K.nau) return nao('Precisa da vela', 'A corda é presa no mastro dela.'); if (this.gado.filter(o => o.mas === R.k.conta.id).length >= M.CONVES(R.k.conta.feitos)) return nao('Jangada cheia', `Cabem ${M.CONVES(R.k.conta.feitos)} animais.`);
      const de = a.dono; a.jp = 0; a.mas = R.k.conta.id; a.dono = null; a.i = -1; this.arruma(a, R.k); this.salvaGado(R.k.conta); if (de !== R.k.conta.dc.id) this.levado(j, a, de); return;
    }
    if (d.a === 'gs') {
      if (R || a.jan) return nao('Prenda na vela', 'Ou leve ' + nome(a) + ' para terra firme.'); const il = this.terraDe(a.x, a.z); if (!il) return nao('Leve para terra firme'); if (il.pc && il.pc.size && M.pisoDe(il.pc, a.x - il.x, a.z - il.z) !== null) return nao('Animal não fica dentro de casa', 'Solte no quintal ou na cerca.');
      if (il.conta && il.conta !== c.dc && !this.jogo.contas.saoAmigos(c, il.conta) && !this.jogo.noGrupo(c, il.conta)) if (a.dono !== il.conta.id) return nao('Esta ilha é de ' + il.conta.n, 'Só dá para soltar na sua ilha, na de um amigo ou nas do tesouro.');
      if (il.conta && this.gado.filter(o => o.dono === il.conta.id && o.i === il.i && o !== a).length >= M.CASTRO(this.jogo.gente(il.conta).length, il.conta.cbt)) return nao('Não cabe mais animal', `O limite é ${M.CASTRO(this.jogo.gente(il.conta).length, il.conta.cbt)} por ilha. Dê de presente a um amigo.`);
      this.voltaCorda(j, a); const antes = a.dono; a.jp = 0; a.i = il.i; a.tx = a.x; a.tz = a.z; a.dono = il.conta ? il.conta.id : null; const preso = il.conta === c.dc && this.curral(il).em(a.x - il.x, a.z - il.z) > 0; if (antes !== a.dono) a.p = Date.now() - (a.k === 3 ? M.LEITE * 4000 : 0);      // a ovelha chega com a lã que tinha
      if (il.conta) this.salvaGado(il.conta); if (antes && antes !== a.dono) { this.salvaGado(c); this.levado(j, a, antes); } if (antes && antes !== c.dc.id && antes === a.dono) return nao(Nome(a) + ' ficou na ilha', 'Continua de ' + il.conta.n + '.');
      if (preso) nao(Nome(a) + ' ficou na cerca', 'Com comida e água no cocho lá dentro, dois do mesmo tipo dão filhote.'); else if (il.conta === c.dc && antes !== c.dc.id) nao(Nome(a) + ' mora na sua ilha', c.feitos.curral ? 'Está solto. Leve para dentro da cerca com a corda, ou ponha comida e água no cocho.' : M.GADO[a.k].res ? `Volte de vez em quando para pegar ${M.GADO[a.k].da}.` : 'Dois juntos na cerca do cocho têm filhote bem depressa.'); else if (il.conta && il.conta !== c.dc) { nao('Presente para ' + il.conta.n); if (il.conta.j) manda(il.conta.j, { t: 'av', a: c.n + ' trouxe um presente', b: Nome(a) + ' agora mora na sua ilha.' }); }
    }
  },
  mostraGado() {
    for (const j of this.js.values()) { const l = []; for (const a of this.gado) if (hypot(a.x - j.x, a.z - j.z) < 125) l.push(comEstado(a, noNavio(a, [a.id, a.k, r2(a.x), r2(a.z), r2(a.yaw), Math.round(a.vs * 10) / 10, a.jp, a.jan, r2(a.u), r2(a.w), a.dono === j.conta.dc.id ? this.leiteDe(a) : 0, a.dono ? a.dono === j.conta.dc.id ? 1 : 2 : 0, a.mas ? 1 : 0, a.hp === undefined ? 100 : Math.ceil(a.hp / M.GADO[a.k].hp / (this.crescido(a) ? 1 : .5) * 100), ...(a.n && !this.crescido(a) ? [r2((Date.now() - a.n) / 1000 / M.CRESCE)] : a.k === 3 ? [null] : []), ...(a.k === 3 ? [Math.round(this.laDe(a) * 20) / 20] : [])]), [this.estadoG(a), this.finoG(a)])); const s = JSON.stringify(l); if (s === j.gUlt || (!l.length && !j.gUlt)) continue; const antes = j.gUlt ? j.gMap : null, m = j.gMap = new Map(), o = l.map(v => { const q = JSON.stringify(v); m.set(v[0], q); return antes && antes.get(v[0]) === q ? v[0] : q; }); j.gUlt = s; manda(j, `{"t":"gd","l":[${o.join()}]}`); }      // quem não mudou vai só com o número dele
  },
  // para continuar igual depois de uma atualização: os de casa e os presos na vela já estão nas contas
  fotoDoGado() { const l = []; for (const a of this.gado) { if (a.mas || (a.dono && !a.jp)) continue; if (a.jp) { const j = this.js.get(a.jp), k = a.jan && this.js.get(a.jan), il = this.terraDe(a.x, a.z); if (k) { k.conta.nav = [...this.gado.filter(o => o.mas === k.conta.id).map(naNav), naNav(a)]; this.jogo.contas.suja(k.conta); continue; } if (!il || (il.conta && il.conta !== (j && j.conta.dc) && il.conta.id !== a.dono)) continue; if (il.conta) { il.conta.gado = [...(il.conta.gado || []), { k: a.k, x: r2(a.x - il.x), z: r2(a.z - il.z), p: a.p, n: a.n, v: corDe(a), f: r2(a.f ?? 100), s: r2(a.s ?? 100), vd: r2(a.vd ?? 100) }]; this.jogo.contas.suja(il.conta); continue; } l.push([a.k, r2(a.x), r2(a.z), il.i, corDe(a)]); } else if (a.i >= CASAS) l.push([a.k, r2(a.x), r2(a.z), a.i, corDe(a)]); } return l; },
  restauraGado(l) { this.gado = this.gado.filter(a => a.dono); for (const [k, x, z, i, v] of l) if (M.GADO[k] && this.ils[i] && this.ils[i].m) this.novoGado(k, x, z, { i, v }); },
};
