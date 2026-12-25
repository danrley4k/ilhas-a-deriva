'use strict';
/* animais mansos: aparecem nas ilhas do tesouro quando não há ninguém perto, seguem quem os puxa pela corda, viajam presos na vela e moram na ilha de quem os soltou lá.
   a = { id, k (qual animal), x, z, yaw, vs, i (ilha, ou -1), dono (conta, só em casa), jp (jogador que puxa a corda), mas (conta da jangada em que está preso), jan (jogador dono da jangada em que está), u, w (lugar dentro dela), p (desde quando junta comida), n (quando nasceu, só filhote) }
   Em casa ficam na conta (c.gado), na jangada em c.nav: assim não somem quando a pessoa sai. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { cabe, mascara } = require('./contas.js');
const { hypot, atan2, sin, cos, PI, min, max, abs, floor, random } = Math, r2 = v => Math.round(v * 100) / 100, CASAS = M.CASAS;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const CACA = 2, ESPERA = 3600e3;      // quantos animais de uma pessoa os outros conseguem matar até ela ter uma trégua, e de quanto tempo é a trégua com ela jogando (fora do jogo, 8 vezes mais)
const cascoJ = j => M.cascoDe(j.conta.feitos), nome = a => (M.GADO[a.k].o === 'a' ? 'a ' : 'o ') + M.GADO[a.k].n, Nome = a => { const n = nome(a); return n[0].toUpperCase() + n.slice(1); };
const dentro = (jg, yaw, x, z) => { const dx = x - jg[0], dz = z - jg[1], s = sin(yaw), c = cos(yaw); return [dx * c - dz * s, dx * s + dz * c]; }, fora = (jg, yaw, u, w) => { const s = sin(yaw), c = cos(yaw); return [jg[0] + u * c + w * s, jg[1] - u * s + w * c]; };
const FOCINHO = [.38, .92, 1, .95, 1.3, .4, .38];      // do meio do corpo até a ponta do focinho: galinha, porco, cabra, ovelha, vaca, pato e coelho
const TEMPO = a => M.LEITE * 1000 / (M.GADO[a.k].x || 1), CABE_L = a => 4 * (M.GADO[a.k].x || 1);      // quanto leva cada ovo, leite ou lã, e quantos o animal junta
const LUGARES = [[1.15, 1.35], [-1.15, 1.35], [0, 1.95], [1.3, .3], [-1.3, .3]];      // em volta do mastro
module.exports = {
  novoGado(k, x, z, mais) { const a = { id: this.prox++, k, x, z, yaw: random() * 6, vs: 0, i: -1, dono: null, jp: 0, mas: null, jan: 0, u: 0, w: 0, t: random() * 4, tx: x, tz: z, foge: 0, p: Date.now(), ...mais }; this.gado.push(a); return a; },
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
  murosDe(il, ag = Date.now()) { if (!il.mur || !(ag < il.muT)) { il.muT = ag + 1000; il.mur = il.pc && il.pc.size ? M.muros(il.m, il.pc) : []; } return il.mur; },
  // o passo de (x0, z0) a (x, z) encosta o animal na parede? L: do meio do corpo até o focinho. Quem já está perto demais só pode se afastar
  naParede(s, x0, z0, x, z, ux, uz, L, vai) { if (M.cruzaCerca(s, x0, z0, x + ux * L, z + uz * L)) return true; const R = vai ? .4 : L * .75; return s.some(g => { const d = M.ateSeg(x, z, g); return d < R && d < M.ateSeg(x0, z0, g) - .001; }); },
  // o lugar de fora da casa mais perto de (x, z), sem mudar quem já está fora. Animal não mora dentro de casa
  foraDeCasa(il, x, z) {
    const s = this.murosDe(il, 0), livre = (a, b) => M.pisoDe(il.pc, a, b) === null && M.altM(il.m, a, b) > .7 && !s.some(g => M.ateSeg(a, b, g) < 1.3); if (!il.pc || !il.pc.size || livre(x, z)) return [x, z];
    for (let r = .7; r < 24; r += .7) for (let k = 0; k < 16; k++) { const a = x + cos(k * PI / 8) * r, b = z + sin(k * PI / 8) * r; if (livre(a, b)) return [a, b]; } return [x, z];
  },
  gadoDeCasa(il) { for (const g of il.conta.gado || []) if (M.GADO[g.k]) { const [gx, gz] = this.foraDeCasa(il, g.x, g.z); this.novoGado(g.k, il.x + gx, il.z + gz, { i: il.i, dono: il.conta.id, p: g.p || Date.now(), n: g.n }); } },
  salvaGado(c) { if (!c) return; const il = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null; if (il) c.gado = this.gado.filter(a => a.dono === c.dc.id && a.i === il.i && !a.jp && !a.mas).map(a => ({ k: a.k, x: r2(a.x - il.x), z: r2(a.z - il.z), p: a.p, n: a.n })); if (c.j && c.j.mar === this) c.nav = this.gado.filter(a => a.mas === c.id).map(a => a.k); this.jogo.contas.suja(c); },
  gadoEntra(j) { for (const k of j.conta.nav || []) if (M.GADO[k]) this.novoGado(k, j.x, j.z, { mas: j.conta.id, jan: j.id }); j.gUlt = ''; },
  gadoSai(j) { const c = j.conta; for (const a of [...this.gado]) if (a.jp === j.id) this.escapa(a, true); c.nav = this.gado.filter(a => a.mas === c.id).map(a => a.k); this.gado = this.gado.filter(a => a.mas !== c.id); this.jogo.contas.suja(c); },
  // a ilha em que está pisando
  terraDe(x, z) { for (const il of this.ils) if (il.m && hypot(x - il.x, z - il.z) < il.m.r * 1.45 && M.altI(il, x, z) - il.sink > .1) return il; return null; },
  // a jangada em que a pessoa está em cima: pilotando, de carona ou em pé na própria
  jangadaDe(j) {
    let k = null; if (j.modo === 1) k = j; else if (j.car) k = this.js.get(j.car); else if (j.jg && j.d && j.modo === 0) { const [u, w] = dentro(j.jg, j.d[10], j.x, j.z); if (M.noCasco(cascoJ(j), u, w, .25)) k = j; }
    return k && k.jg && k.d ? { k, jg: k.jg, yaw: k.d[10], K: cascoJ(k) } : null;
  },
  // a corda soltou sem a pessoa querer: na jangada fica preso nela, em terra fica onde está, na água se perde
  escapa(a, quieto) {
    const j = this.js.get(a.jp); a.jp = 0; const k = a.jan && this.js.get(a.jan); if (k) { a.mas = k.conta.id; this.arruma(a, k); this.salvaGado(k.conta); return; }
    const il = this.terraDe(a.x, a.z); if (!il) { this.gado.splice(this.gado.indexOf(a), 1); if (!quieto && j) manda(j, { t: 'av', a: Nome(a) + ' escapou', b: 'A corda soltou no mar.' }); return; }
    if (il.pc && il.pc.size) { const [x, z] = this.foraDeCasa(il, a.x - il.x, a.z - il.z); a.x = a.tx = il.x + x; a.z = a.tz = il.z + z; } a.jan = 0; a.i = il.i; a.dono = il.conta && j && il.conta === j.conta.dc ? il.conta.id : a.dono && il.conta && il.conta.id === a.dono ? a.dono : null; if (il.conta && a.dono === il.conta.id && this.gado.filter(o => o !== a && o.dono === a.dono && o.i === il.i && !o.jp && !o.mas).length >= M.CASTRO(this.jogo.gente(il.conta).length)) a.dono = null; if (il.i < CASAS && !a.dono) { this.gado.splice(this.gado.indexOf(a), 1); return; } if (a.dono) this.salvaGado(il.conta); if (!quieto && j) manda(j, { t: 'av', a: 'A corda soltou', b: Nome(a) + ' ficou para trás.' });
  },
  // o que as cercas da ilha fecham (M.currais), guardado enquanto nenhuma muda
  curral(il) { const l = (il.conta && il.conta.co || []).filter(M.ehCerca), ch = l.map(o => o.id).join(); if (il.curS !== ch || !il.cur) { il.curS = ch; il.cur = M.currais(l); } return il.cur; },
  // um ponto lá dentro, com folga até a cerca
  // o caminho até o lado de fora de uma porteira, rodeando a cerca, a casa e a água. Fica guardado até a cerca ou a casa mudar
  rumoP(il, Q, ch, fo) { const s = this.murosDe(il), k = il.curS + '|' + il.pc.size + '|' + s.length; if (il.rumS !== k) { il.rumS = k; il.rum = new Map(); } if (!il.rum.has(ch)) il.rum.set(ch, Q.rumo(fo[0], fo[1], (x, z) => M.altM(il.m, x, z) > .5 && M.pisoDe(il.pc, x, z) === null && !s.some(g => x > min(g[0], g[2]) - .8 && x < max(g[0], g[2]) + .8 && z > min(g[1], g[3]) - .8 && z < max(g[1], g[3]) + .8 && M.ateSeg(x, z, g) < .75))); return il.rum.get(ch); },
  vagaCer(il, Q, k) { const l = Q.l[k - 1]; let c = l[0]; for (let i = 0; i < 12; i++) { c = l[floor(random() * l.length)]; if (Q.s.every(g => M.ateSeg(c[0], c[1], g) > .6)) break; } return [il.x + c[0], il.z + c[1]]; },
  // o número do cercado que tem o cocho com comida e água, ou 0
  temRacao(il, Q) { const c = il.conta, r = c && c.rac; if (!Q || !r || !c.feitos.cocho || r.c < 1 || r.a < 1) return 0; const l = M.lugarDe(c.mv, 'cocho'); return Q.em(l[0], l[1]); },
  // pôr comida (ra) ou a água do cantil (rw) no cocho. O dono, os amigos e o grupo dele
  racao(j, qual) {
    const c = j.conta, nao = (a, b) => manda(j, { t: 'av', a, b: b || '' }), il = this.ils.find(o => o.conta && o.m && o.conta.feitos.cocho && (l => hypot(j.x - o.x - l[0], j.z - o.z - l[1]) < 4)(M.lugarDe(o.conta.mv, 'cocho'))); if (!il || j.modo !== 0) return; const o = il.conta; if (o !== c.dc && !this.jogo.contas.saoAmigos(c, o) && !this.jogo.noGrupo(c, o)) return;
    const r = o.rac || (o.rac = { c: 0, a: 0 }), K = M.COCHO;
    if (qual === 'rw') { const g = min(c.agua | 0, Math.ceil((K.cabe - r.a) / K.gole)); if (!(c.agua > 0)) return nao('O cantil está vazio', 'Encha no coletor de chuva da sua ilha.'); if (g <= 0) return nao('O cocho está cheio de água'); c.agua -= g; r.a = min(K.cabe, r.a + g * K.gole); }
    else { const k = Object.keys(M.RACAO).find(k => c.inv[k] > 0); if (!k) return nao('Nada para dar aos animais', 'Serve fibra, fruta, coco e tudo da horta.'); const n = min(c.inv[k], K.vez, Math.ceil((K.cabe - r.c) / M.RACAO[k])); if (n <= 0) return nao('O cocho está cheio de comida'); c.inv[k] -= n; r.c = min(K.cabe, r.c + n * M.RACAO[k]); }
    this.mudou(j); if (o.j && o.j !== j) this.mudou(o.j); this.jogo.contas.suja(o); this.jogo.contas.suja(c);
  },
  // os animais do cercado do cocho comem e bebem, com o dono no jogo
  come(il, ag, Q, k) {
    const c = il.conta, r = c.rac, dt = min(5, (ag - (il.comeu || ag)) / 1000); il.comeu = ag; const quem = this.jogo.gente(c).find(o => o.j); if (!r || !quem) return; const n = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && Q.em(a.x - il.x, a.z - il.z) === k).length * dt / M.COCHO.T; if (!n) return; const v = [floor(r.c), floor(r.a)];
    r.c = max(0, r.c - n); r.a = max(0, r.a - n); if (floor(r.c) === v[0] && floor(r.a) === v[1]) return; this.jogo.contas.suja(c); this.mudou(quem.j); if (v[0] >= 1 && r.c < 1 || v[1] >= 1 && r.a < 1) manda(quem.j, { t: 'av', a: r.c < 1 ? 'Acabou a comida do cocho' : 'Acabou a água do cocho', b: 'Sem ela, os animais não dão filhotes.' });
  },
  crescido(a) { return !a.n || Date.now() - a.n > M.CRESCE * 1000; },
  // dois adultos do mesmo tipo na mesma cerca, com comida e água no cocho: um filhote a cada CRIA segundos, enquanto houver lugar
  criaGado(ag) {
    for (const il of this.ils) {
      const c = il.conta; if (!c) continue; const Q = this.curral(il), kc = this.temRacao(il, Q); if (!kc) { c.cria = {}; continue; } this.come(il, ag, Q, kc); const l = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && !a.mas), j = (this.jogo.gente(c).find(o => o.j && o.j.mar === this) || {}).j || null, lota = l.length >= M.CASTRO(this.jogo.gente(c).length);
      M.GADO.forEach((g, k) => {
        if (lota || l.filter(a => a.k === k && this.crescido(a) && Q.em(a.x - il.x, a.z - il.z) === kc).length < 2) { delete c.cria[k]; return; }
        if (!c.cria[k]) { c.cria[k] = ag; this.jogo.contas.suja(c); if (j) manda(j, { t: 'av', a: `${g.o === 'a' ? 'Duas' : 'Dois'} ${g.n}s na cerca`, b: `Ficando aí, nasce um ${g.fi} em ${Math.round(M.CRIA * (g.cria || 1) / 60)} minutos.` }); return; }
        if (ag - c.cria[k] < M.CRIA * 1000 * (g.cria || 1) || l.length >= M.CASTRO(this.jogo.gente(c).length)) return;
        const [x, z] = this.vagaCer(il, Q, kc), a = this.novoGado(k, x, z, { i: il.i, dono: c.id, n: ag, p: ag + M.CRESCE * 1000 }); l.push(a); c.cria[k] = ag; this.salvaGado(c);
        if (j) { this.xp(c, 10); manda(j, { t: 'av', a: 'Nasceu um ' + g.fi, b: l.length >= M.CASTRO(this.jogo.gente(c).length) ? 'Não cabe mais nenhum.' : `${l.length} de ${M.CASTRO(this.jogo.gente(c).length)} animais na ilha.` }); }
      });
    }
  },
  arruma(a, k) { const usados = this.gado.filter(o => o !== a && o.mas === k.conta.id).map(o => o.lug), n = LUGARES.findIndex((_, i) => !usados.includes(i)); a.lug = n < 0 ? 0 : n; a.jan = k.id; },
  passoGado(dt, ag) {
    for (const a of [...this.gado]) {
      const g = M.GADO[a.k]; a.vs = 0;
      if (a.mas) {      // preso na vela
        const k = this.js.get(a.jan); if (!k || !k.jg || !k.d) continue; if (a.lug === undefined) this.arruma(a, k); const K = cascoJ(k), [lu, lw] = LUGARES[a.lug], q = min(1, dt * 3); a.u += ((K.nau ? lu * .8 : lu * K.e) - a.u) * q; a.w += ((K.nau ? K.c * .1 + lw * .8 : lw * K.e) - a.w) * q; [a.x, a.z] = fora(k.jg, k.d[10], a.u, a.w); continue;
      }
      if (a.jp) {
        const j = this.js.get(a.jp); if (!j) { this.escapa(a, true); continue; } const R = this.jangadaDe(j);
        if (R) {
          const l = R.K.l - .35, c = R.K.c * (R.K.nau ? .7 : 1) - .35;
          if (a.jan !== R.k.id) {
            // no navio o animal sobe pela prancha; sem ela, só de bem perto do casco (do píer ou da água)
            const nau = R.K.nau, [eu, ew] = nau ? dentro(R.jg, R.yaw, a.x, a.z) : [0, 0], pr = nau && R.k.pr; if (pr && !M.noCasco(R.K, eu, ew, .25)) { const [t, D] = this.naPrancha(R.k, a.x, a.z), S = fora(R.jg, R.yaw, pr[0] * .8, pr[1]), [X, Z] = D < .7 ? S : [pr[2], pr[3]], ax = X - a.x, az = Z - a.z, d = hypot(ax, az); if (d > 26) { this.escapa(a); continue; } const v = D < .7 ? 2.6 : 5, s = min(d, v * dt); if (d > .01) { a.x += ax / d * s; a.z += az / d * s; a.vs = v; a.yaw = atan2(ax, az); } continue; }
            if (nau ? M.noCasco(R.K, eu, ew, pr ? .25 : 2.2) : hypot(a.x - R.jg[0], a.z - R.jg[1]) < 7.5) { [a.u, a.w] = dentro(R.jg, R.yaw, a.x, a.z); a.u = max(-l, min(l, a.u)); a.w = max(-c, min(c, a.w)); a.jan = R.k.id; } }
          if (a.jan === R.k.id) { const [ju, jw] = dentro(R.jg, R.yaw, j.x, j.z), du = ju - a.u, dw = jw - a.w, d = hypot(du, dw); if (d > 1.3) { const v = min(d - 1.2, dt * 2.6); a.u = max(-l, min(l, a.u + du / d * v)); a.w = max(-c, min(c, a.w + dw / d * v)); a.vs = v / dt; a.yaw = atan2(du, dw); } [a.x, a.z] = fora(R.jg, R.yaw, a.u, a.w); continue; }
        } else if (a.jan) { const k = this.js.get(a.jan), p = k && k.jg && k.d && k.pr; if (k && k.jg && hypot(j.x - k.jg[0], j.z - k.jg[1]) > (p ? 24 : 16)) { this.escapa(a); continue; }
          // descendo do navio: vai até a prancha, por dentro do convés, e desce por ela
          if (p) { const du = p[0] - a.u, dw = p[1] - a.w, d = hypot(du, dw); if (d > .3) { const s = min(d, dt * 3); a.u += du / d * s; a.w += dw / d * s; a.vs = 3; a.yaw = atan2(du, dw); [a.x, a.z] = fora(k.jg, k.d[10], a.u, a.w); continue; } a.desce = k.id; } a.yaw = atan2(j.x - a.x, j.z - a.z); a.jan = 0; }
        if (a.desce) { const k = this.js.get(a.desce), p = k && k.jg && k.pr, ax = p ? p[2] - a.x : 0, az = p ? p[3] - a.z : 0, d = hypot(ax, az); if (d > .3) { const s = min(d, dt * 3); a.x += ax / d * s; a.z += az / d * s; a.vs = 3; a.yaw = atan2(ax, az); continue; } a.desce = 0; }
        const dx = j.x - a.x, dz = j.z - a.z, d = hypot(dx, dz); if (d > 20) { this.escapa(a); continue; }
        if (d > 1.9) { const v = min(9, (d - 1.7) * 3.2), s = min(d - 1.7, v * dt); a.x += dx / d * s; a.z += dz / d * s; a.vs = v; a.yaw = atan2(dx, dz); } continue;
      }
      // solto na ilha: pasta, passeia e foge de quem chega correndo
      const il = this.ils[a.i]; if (!il || !il.m) { this.gado.splice(this.gado.indexOf(a), 1); continue; } if (M.altI(il, a.x, a.z) - il.sink < -.6) { this.gado.splice(this.gado.indexOf(a), 1); continue; }
      let pj = null, pd = 70; for (const j of this.js.values()) { const d = hypot(j.x - a.x, j.z - a.z); if (d < pd) { pd = d; pj = j; } }
      if (a.hp !== undefined && ag - a.feriu > 15e3) a.hp = undefined;      // sarou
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
  podeCacar(j, a) {
    const c = j.conta, o = this.donoG(a), ag = Date.now(), nao = (x, y) => { if (ag - (j.avG || 0) > 1500) { j.avG = ag; manda(j, { t: 'av', a: x, b: y }); } return false; }; if (!o || o === c.dc) return true; const n = nome(a);
    if (this.jogo.noGrupo(c, o)) return nao('É de ' + o.n, 'Vocês estão no mesmo grupo.'); if (this.jogo.contas.saoAmigos(c, o)) return nao('É de ' + o.n, 'Vocês são amigos.');
    if (c.xp < M.INICIANTE || o.xp < M.INICIANTE) return nao(c.xp < M.INICIANTE ? 'Você ainda é iniciante' : o.n + ' é iniciante', 'Cace nas ilhas do tesouro.'); if (o.escudo > ag) return nao('Ilha com escudo', `${n[0].toUpperCase() + n.slice(1)} está sob proteção.`);
    if (o.abate && o.abate[1] > ag && o.abate[0] >= CACA) return nao('Os animais daqui estão protegidos', `${o.n} já perdeu ${CACA}. Volte em ${this.tempo(o.abate[1] - ag)}.`); return true;
  },
  // dano em um animal. j: quem bateu (nulo se foi um pirata); x, z: de onde veio o golpe
  fereGado(j, a, dano, x, z, il) {
    const mx = M.GADO[a.k].hp * (this.crescido(a) ? 1 : .5); a.hp = (a.hp ?? mx) - dano; a.feriu = Date.now(); if (a.hp <= 0) return this.morreGado(j, a, il); if (!a.jp && !a.mas) this.assusta(a, x, z, j ? 2.2 : 1.2);
  },
  morreGado(j, a, il) {
    const o = this.donoG(a), g = this.crescido(a) ? M.GADO[a.k].ab : { carne: 1 }, ag = Date.now(), n = nome(a); this.gado.splice(this.gado.indexOf(a), 1); const s = JSON.stringify({ t: 'gm', id: a.id }); for (const q of this.js.values()) if (hypot(q.x - a.x, q.z - a.z) < 125) manda(q, s);
    if (a.jp) { const p = this.js.get(a.jp); if (p) p.sujo = true; } if (o) this.salvaGado(o);
    if (j) { this.da(j, g); if (!o || o !== j.conta.dc) { this.colheu(j, g); this.derrubou(j, 'animal'); } this.xp(j.conta, 3); if (o && o !== j.conta.dc) { if (!(o.abate && o.abate[1] > ag)) o.abate = [0, 0]; o.abate = [o.abate[0] + 1, ag + ESPERA * (o.j ? 1 : 8)]; if (o.j) manda(o.j, { t: 'av', a: `${j.conta.n} matou ${n}`, b: 'Defenda a sua ilha.', al: 1 }); else { o.recados.push({ q: j.conta.n, bi: n, em: ag }); if (o.recados.length > 10) o.recados.shift(); } this.jogo.contas.suja(o); } return; }
    if (il) { il.atq.mortos++; this.soltaP(a.x, a.z, g, il.conta); if (il.conta.j) manda(il.conta.j, { t: 'av', a: `Os piratas mataram ${n}`, b: 'A carne ficou no chão.', al: 1 }); }
  },
  leiteDe(a) { const g = M.GADO[a.k]; if (!g.res || !a.dono || a.jp || a.mas) return 0; const n = max(0, min(CABE_L(a), floor((Date.now() - a.p) / TEMPO(a)))); return n < (g.min || 1) ? 0 : n; },
  // quanto a lã já cresceu, de 0 a 1. Ovelha sem dono está sempre cheia
  laDe(a) { return a.dono ? max(0, min(1, (Date.now() - a.p) / TEMPO(a) / CABE_L(a))) : 1; },
  /* ovo e trufa aparecem no chão, perto do animal. Ficam na conta do dono da ilha: c.chg = [[id, qual, x, z]], contados do meio da ilha, até 4 por animal daquele tipo. Quem ficou fora encontra o que juntou */
  bota(il, ag = Date.now()) {
    const c = il.conta, l = c.chg || (c.chg = []), meus = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && !a.mas && M.GADO[a.k].bota && this.crescido(a)); let n = 0;
    for (const a of meus) { const q = this.leiteDe(a), k = M.GADO[a.k].res; if (!q) continue; a.p = ag; const cabem = meus.filter(o => o.k === a.k).length * 4 - l.filter(o => o[1] === k).length; for (let i = 0; i < min(q, cabem); i++) { let x = 0, z = 0; for (let v = 0; v < 8; v++) { const g = random() * 2 * PI, r = .35 + random() * .8; x = a.x - il.x + cos(g) * r; z = a.z - il.z + sin(g) * r; if (M.altM(il.m, x, z) > .3 && M.pisoDe(il.pc, x, z) === null) break; } c.chgN = (c.chgN | 0) % 9999 + 1; l.push([c.chgN, k, r2(x), r2(z)]); n++; } }
    if (!n) return; this.salvaGado(c); this.jogo.contas.suja(c); this.quemVe(il.i, { t: 'cg', i: il.i, l });
  },
  // pega do chão o que está a até r metros (ou dentro da mesma cerca, kc). Quem pode: quem mora na ilha, os amigos e o grupo. Devolve quantos pegou
  catado(j, il, r, kc) {
    const c = j.conta, o = il.conta, Q = kc ? this.curral(il) : null, g = {}; let falta = 0; if (!o || !o.chg || !o.chg.length || o !== c.dc && !this.jogo.contas.saoAmigos(c, o) && !this.jogo.noGrupo(c, o)) return 0;
    o.chg = o.chg.filter(e => { const X = il.x + e[2], Z = il.z + e[3]; if (!(kc ? Q.em(e[2], e[3]) === kc : hypot(X - j.x, Z - j.z) < r)) return true; if ((g[e[1]] || 0) >= cabe(c, e[1])) { falta++; return true; } g[e[1]] = (g[e[1]] || 0) + 1; return false; });
    const n = Object.values(g).reduce((s, v) => s + v, 0); if (falta) manda(j, { t: 'av', a: 'Mochila cheia', b: '' }); if (!n) return falta ? -1 : 0; this.da(j, g); this.colheu(j, g); this.xp(c, n); this.jogo.contas.suja(o); this.quemVe(il.i, { t: 'cg', i: il.i, l: o.chg }); return n;
  },
  acaoGado(j, d) {
    const c = j.conta, nao = (a, b) => manda(j, { t: 'av', a, b: b || '' }), meu = this.gado.find(a => a.jp === j.id); if (j.modo !== 0) return;
    if (d.a === 'gt') {      // colher tudo de quem está na mesma cerca que a pessoa
      const il = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null, Q = il && this.curral(il), kc = Q ? Q.em(j.x - il.x, j.z - il.z) : 0; if (!kc) return; const doChao = this.catado(j, il, 0, kc), g = {}; let s = 0, falta = 0;
      for (const a of this.gado) { if (a.dono !== c.dc.id || a.i !== il.i || Q.em(a.x - il.x, a.z - il.z) !== kc) continue; const t = this.leiteDe(a); if (!t) continue; const k = M.GADO[a.k].res, n = min(t, cabe(c, k) - (g[k] || 0)); if (n < t) falta += t - max(0, n); if (n <= 0) continue; s += n; g[k] = (g[k] || 0) + n; a.p = n < t ? a.p + n * TEMPO(a) : Date.now(); }
      if (!s) { if (doChao) this.mudou(j); else nao(falta ? 'Mochila cheia' : 'Nada para colher ainda'); return; } this.da(j, g); this.colheu(j, g); this.mudou(j); this.salvaGado(c); if (falta) nao('Mochila cheia', `Ficaram ${falta} com os animais.`); return;
    }
    if (d.a === 'go') { const il = this.ils.find(il => il.conta && il.m && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.5); if (il && this.catado(j, il, 2.8)) this.mudou(j); return; }      // do chão
    if (d.a === 'gp' || d.a === 'gl') {
      const a = this.gado.find(a => a.id === d.id); if (!a || a.jp || hypot(a.x - j.x, a.z - j.z) > 5) return;
      if (d.a === 'gl') { const k = M.GADO[a.k].res, n = min(this.leiteDe(a), cabe(c, k)); if (a.dono !== c.dc.id || !this.leiteDe(a)) return; if (n <= 0) return nao('Mochila cheia'); a.p = n < this.leiteDe(a) ? a.p + n * TEMPO(a) : Date.now(); this.da(j, { [k]: n }); this.colheu(j, { [k]: n }); this.mudou(j); this.salvaGado(c); return; }
      if (!c.feitos.corda) return nao('Falta a corda', 'Faça na mesa de trabalho, com 8 fibras.'); if (meu) return nao('A corda já está ocupada'); if (a.dono && a.dono !== c.dc.id) return nao('Este animal tem dono'); if (!this.crescido(a)) return nao('Ainda é filhote', 'Espere crescer para levar.');
      if (a.mas) { const R = this.jangadaDe(j); if (!R || R.k.id !== a.jan) return; const k = this.js.get(a.jan); a.mas = null; a.lug = undefined; a.jp = j.id; if (k) this.salvaGado(k.conta); return; }
      a.jp = j.id; a.foge = 0; if (a.dono) this.salvaGado(c); return;
    }
    if (!meu) return; const R = this.jangadaDe(j), a = meu;
    if (d.a === 'gm') {
      if (!R || a.jan !== R.k.id) return nao('Espere ' + nome(a) + ' subir'); if (!R.k.conta.feitos.vela && !R.K.nau) return nao('Precisa da vela', 'A corda é presa no mastro dela.'); if (this.gado.filter(o => o.mas === R.k.conta.id).length >= M.CONVES(R.k.conta.feitos)) return nao('Jangada cheia', `Cabem ${M.CONVES(R.k.conta.feitos)} animais.`);
      a.jp = 0; a.mas = R.k.conta.id; a.dono = null; a.i = -1; this.arruma(a, R.k); this.salvaGado(R.k.conta); return;
    }
    if (d.a === 'gs') {
      if (R || a.jan) return nao('Prenda na vela', 'Ou leve ' + nome(a) + ' para terra firme.'); const il = this.terraDe(a.x, a.z); if (!il) return nao('Leve para terra firme'); if (il.pc && il.pc.size && M.pisoDe(il.pc, a.x - il.x, a.z - il.z) !== null) return nao('Animal não fica dentro de casa', 'Solte no quintal ou na cerca.');
      if (il.conta && il.conta !== c.dc && !this.jogo.contas.saoAmigos(c, il.conta) && !this.jogo.noGrupo(c, il.conta)) return nao('Esta ilha é de ' + il.conta.n, 'Só dá para soltar na sua ilha, na de um amigo ou nas do tesouro.');
      if (il.conta && this.gado.filter(o => o.dono === il.conta.id && o.i === il.i && o !== a).length >= M.CASTRO(this.jogo.gente(il.conta).length)) return nao('Não cabe mais animal', `O limite é ${M.CASTRO(this.jogo.gente(il.conta).length)} por ilha. Dê de presente a um amigo.`);
      const antes = a.dono; a.jp = 0; a.i = il.i; a.tx = a.x; a.tz = a.z; a.dono = il.conta ? il.conta.id : null; const preso = il.conta === c.dc && this.curral(il).em(a.x - il.x, a.z - il.z) > 0; if (antes !== a.dono) a.p = Date.now() - (a.k === 3 ? M.LEITE * 4000 : 0);      // a ovelha chega com a lã que tinha
      if (il.conta) this.salvaGado(il.conta); if (antes && antes !== a.dono) this.salvaGado(c);
      if (preso) nao(Nome(a) + ' ficou na cerca', 'Com comida e água no cocho lá dentro, dois do mesmo tipo dão filhote.'); else if (il.conta === c.dc && antes !== c.dc.id) nao(Nome(a) + ' mora na sua ilha', c.feitos.curral ? 'Está solto. Leve para dentro da cerca com a corda, ou ponha comida e água no cocho.' : M.GADO[a.k].res ? `Volte de vez em quando para pegar ${M.GADO[a.k].da}.` : 'Dois juntos na cerca do cocho têm filhote bem depressa.'); else if (il.conta && il.conta !== c.dc) { nao('Presente para ' + il.conta.n); if (il.conta.j) manda(il.conta.j, { t: 'av', a: c.n + ' trouxe um presente', b: Nome(a) + ' agora mora na sua ilha.' }); }
    }
  },
  mostraGado() {
    for (const j of this.js.values()) { const l = []; for (const a of this.gado) if (hypot(a.x - j.x, a.z - j.z) < 125) l.push([a.id, a.k, r2(a.x), r2(a.z), r2(a.yaw), Math.round(a.vs * 10) / 10, a.jp, a.jan, r2(a.u), r2(a.w), a.dono === j.conta.dc.id ? this.leiteDe(a) : 0, a.dono ? a.dono === j.conta.dc.id ? 1 : 2 : 0, a.mas ? 1 : 0, a.hp === undefined ? 100 : Math.ceil(a.hp / M.GADO[a.k].hp / (this.crescido(a) ? 1 : .5) * 100), ...(a.n && !this.crescido(a) ? [r2((Date.now() - a.n) / 1000 / M.CRESCE)] : a.k === 3 ? [null] : []), ...(a.k === 3 ? [Math.round(this.laDe(a) * 20) / 20] : [])]); const s = JSON.stringify(l); if (s === j.gUlt || (!l.length && !j.gUlt)) continue; const antes = j.gUlt ? j.gMap : null, m = j.gMap = new Map(), o = l.map(v => { const q = JSON.stringify(v); m.set(v[0], q); return antes && antes.get(v[0]) === q ? v[0] : q; }); j.gUlt = s; manda(j, `{"t":"gd","l":[${o.join()}]}`); }      // quem não mudou vai só com o número dele
  },
  // para continuar igual depois de uma atualização: os de casa e os presos na vela já estão nas contas
  fotoDoGado() { const l = []; for (const a of this.gado) { if (a.mas || (a.dono && !a.jp)) continue; if (a.jp) { const j = this.js.get(a.jp), k = a.jan && this.js.get(a.jan), il = this.terraDe(a.x, a.z); if (k) { k.conta.nav = [...this.gado.filter(o => o.mas === k.conta.id).map(o => o.k), a.k]; this.jogo.contas.suja(k.conta); continue; } if (!il || (il.conta && il.conta !== (j && j.conta.dc))) continue; if (il.conta) { il.conta.gado = [...(il.conta.gado || []), { k: a.k, x: r2(a.x - il.x), z: r2(a.z - il.z), p: a.p, n: a.n }]; this.jogo.contas.suja(il.conta); continue; } l.push([a.k, r2(a.x), r2(a.z), il.i]); } else if (a.i >= CASAS) l.push([a.k, r2(a.x), r2(a.z), a.i]); } return l; },
  restauraGado(l) { this.gado = this.gado.filter(a => a.dono); for (const [k, x, z, i] of l) if (M.GADO[k] && this.ils[i] && this.ils[i].m) this.novoGado(k, x, z, { i }); },
};
