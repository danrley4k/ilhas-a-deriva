'use strict';
/* a águia (dono, 30/12): de dia, com alguém da casa na ilha, ela chega voando, ronda por uns segundos (a sombra passa no chão) e mergulha num filhote sem cobertura. Os números estão em AGUIA (public/mundo.js); o desenho, em public/monstros.js (k 23) e aguiaV (jogo.js).
   Cobertura: piso de casa e domo seguram sempre; debaixo do telhado de palha também (os filhotes correm para lá); a rede segura, mas cada mergulho faz um rasgo (e.rg no curral), e com RASGA rasgos não segura mais.
   Quem fica do lado do filhote espanta a águia, mas de costas para ela leva um golpe. Acertada enquanto carrega, ela solta o filhote. Sem filhote para pegar, ela pousa e dá para chegar por trás, agachado. Cada encontro deixa a próxima mais esperta (conta.agn, 0 a max): mais vida, vê de mais longe e ronda por menos tempo.
   Ela fica em this.mol.ini, como o polvo, então golpe e flecha valem sem código a mais. e.ag = { il, fase, t, n, … }; il.agu = ela; e.lev = o animal que ela carrega (a.agu = o número dela). conta.agt: segundos até a próxima.
   e.st, para a tela: 0 voando, 1 mergulhando, 2 pousada, 3 subindo com esforço. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, sin, cos, atan2, min, max, random, PI } = Math, r2 = v => Math.round(v * 100) / 100, A = M.AGUIA, TESTE = +process.env.AGUIA || 0;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const filho = a => 'o ' + M.GADO[a.k].fi, Filho = a => 'O ' + M.GADO[a.k].fi, proxima = () => TESTE || A.cada[0] + random() * (A.cada[1] - A.cada[0]), suave = k => k * k * (3 - 2 * k);

module.exports = {
  avisaCasa(il, a, b, al) { for (const o of this.jogo.gente(il.conta)) if (o.j && o.j.mar === this) manda(o.j, { t: 'av', a, b, al: al ? 1 : undefined }); },
  naIlhaDe(il) { return this.jogo.gente(il.conta).filter(o => o.j && o.j.mar === this && hypot(o.j.x - il.x, o.j.z - il.z) < il.m.r + 60).map(o => o.j); },
  // o que protege o animal a: 0 nada, 1 seguro, 2 só a rede (r: o registro dela)
  cobreG(il, a) {
    const x = a.x - il.x, z = a.z - il.z; if (this.naCobertaP(il, x, z)) return { c: 1 }; const k = this.curral(il).em(x, z), r = k && this.cobertos(il)[k]; if (!r || r.nv < 3) return { c: 0 }; if (r.nv > 4) return { c: 1 };
    if (r.nv === 4 && (r.rg | 0) < A.rasga) return { c: 2, r }; const p = this.palhaDe(il, k, r); if (!p) return { c: 0 }; const u = (x - p.A[0]) * p.ux + (z - p.A[1]) * p.uz, w = (x - p.A[0]) * p.nx + (z - p.A[1]) * p.nz; return { c: u > -.4 && u < p.L + .4 && w > -.4 && w < p.d + .4 ? 1 : 0, p };
  },
  palhaDe(il, k, r) { const ch = il.curS + '|' + r.x + ',' + r.z; if (il.palS !== ch) { il.palS = ch; const f = M.formaCur(this.curral(il), k); il.pal = f.e ? null : M.ladoPalha(f); } return il.pal; },
  // os filhotes da ilha: [[animal, cobertura]…]
  filhotesDe(il) { const id = il.conta.id; return this.gado.filter(a => a.dono === id && a.i === il.i && !a.jp && !a.mas && !a.agu && !this.crescido(a)).map(a => [a, this.cobreG(il, a)]); },

  passoAguias(dt, ag) {
    this.agK = (this.agK || 0) + dt; const q = this.agK, um = q >= 1; if (um) this.agK = 0;
    for (let i = 0; i < M.CASAS; i++) {
      const il = this.ils[i], c = il.conta; if (il.agu) { this.passoAguia(il, il.agu, dt, ag); continue; } if (!um || !c || !il.m || il.atq || c.xp < M.INICIANTE || M.noite(ag)) continue; const js = this.naIlhaDe(il); if (!js.length) continue;
      if (!(c.agt >= 0)) c.agt = proxima(); const l = this.filhotesDe(il); c.agt -= q * (l.some(e => e[1].c !== 1) ? A.filhote : 1); if (c.agt > 0) continue; c.agt = 0; if (this.petCasa(c, 'espanta')) { c.agt = proxima(); this.avisaCasa(il, 'Sua águia espantou outra águia', 'Os filhotes estão a salvo.'); continue; } this.chegaAguia(il);
    }
  },
  chegaAguia(il) {
    const n = min(A.max, il.conta.agn | 0), f0 = M.BICHOS.aguia, f = { ...f0, hp: f0.hp + 12 * n, d: f0.d + 2 * n, ag: f0.ag + 1.2 * n }, q = random() * 2 * PI, R = il.m.r + 90;
    const e = { id: this.prox++, tipo: 'aguia', f, hp: f.hp, x: il.x + cos(q) * R, z: il.z + sin(q) * R, y: 26, hx: il.x, hz: il.z, dx: 0, dz: 0, yaw: atan2(-cos(q), -sin(q)), cd: 0, golpe: -1, bt: false, rec: 0, kx: 0, kz: 0, brabo: 0, alvo: null, vs: f.v, esc: 0, st: 0, lev: null, ag: { il, fase: 'chega', t: 0, n, vez: 0, gi: q, ctr: [0, 0] } };
    this.mol.ini.push(e); il.agu = e; const l = this.filhotesDe(il); this.avisaCasa(il, 'Uma águia ronda a sua ilha', l.some(e => !e[1].c) ? 'Tem filhote sem cobertura. Fique do lado dele, ou acerte a águia com o arco.' : l.length ? 'Os filhotes estão cobertos.' : 'Se ela pousar, chegue por trás, agachado.', true); return e;
  },
  // acabou a visita: solta o que carrega, some e marca a próxima
  tiraAguia(il, e) { if (e.lev) this.soltaDaAguia(il, e); const l = this.mol.ini, k = l.indexOf(e); if (k >= 0) l.splice(k, 1); if (il.agu === e) il.agu = null; const c = il.conta; if (c) { c.agt = proxima(); if (!e.ag.toq && c.agn > 0 && random() < .4) c.agn--; this.jogo.contas.suja(c); } },
  esperta(il, e) { if (e.ag.toq) return; e.ag.toq = 1; const c = il.conta; if (c) { c.agn = min(A.max, (c.agn | 0) + 1); this.jogo.contas.suja(c); } },
  // o filhote cai em terra firme, um pouco machucado
  soltaDaAguia(il, e) {
    const a = e.lev; e.lev = null; if (!a) return; a.agu = 0; if (!this.gado.includes(a) || !il.m) return; let x = e.x - il.x, z = e.z - il.z; for (let k = 0; k < 80 && M.altM(il.m, x, z) < 1.2; k++) { x *= .96; z *= .96; }
    a.x = a.tx = il.x + x; a.z = a.tz = il.z + z; a.t = 1; a.vd = max(5, (a.vd ?? 100) - 25); if (il.conta) { this.salvaGado(il.conta); this.avisaCasa(il, 'A águia soltou ' + filho(a), 'Está machucado, mas vivo. Com comida e água ele sara.'); }
  },
  voaA(e, X, Z, Y, v, dt, q = 2.4) { e.yaw += M.dif(e.yaw, atan2(X - e.x, Z - e.z)) * (1 - Math.exp(-dt * q)); e.x += sin(e.yaw) * v * dt; e.z += cos(e.yaw) * v * dt; e.y += max(-v * .55 * dt, min(v * .42 * dt, Y - e.y)); e.vs = v; },
  fogeA(e) { const g = e.ag; g.fase = 'foge'; g.t = 0; g.gi = atan2(e.x - g.il.x, e.z - g.il.z); e.st = 3; },
  // quem dá para atacar: a pé na ilha, a céu aberto
  noAberto(il, j) { if (j.modo !== 0 || j.tom || j.car || (j.imune || 0) > Date.now()) return false; const x = j.x - il.x, z = j.z - il.z; if (hypot(x, z) > il.m.r * 1.1 || this.naCobertaP(il, x, z)) return false; const k = this.curral(il).em(x, z); return !(k && this.nvCurral(il, k) > 3); },
  mergulhaA(e, alvo, T) { const g = e.ag; Object.assign(g, { fase: 'mergulha', t: 0, T, de: [e.x, e.y, e.z], alv: null, rede: null, gente: null, ...alvo }); e.st = 1; },
  decideA(il, e) {
    const g = e.ag, l = this.filhotesDe(il), perto = v => v.sort((a, b) => hypot(a[0].x - e.x, a[0].z - e.z) - hypot(b[0].x - e.x, b[0].z - e.z))[0], livre = perto(l.filter(q => q[1].c === 0)), rede = perto(l.filter(q => q[1].c === 2)); if (livre) return this.mergulhaA(e, { alv: livre[0] }, 1.5); if (rede && random() < .7) return this.mergulhaA(e, { alv: rede[0], rede: rede[1].r }, 1.4);
    if (g.n > 1 && random() < .1 * g.n) { const js = this.naIlhaDe(il).filter(j => this.noAberto(il, j)); if (js.length) return this.boteA(e, js[Math.floor(random() * js.length)]); }
    // pousa: na areia ou no meio da base, longe de quem está perto
    let p = null; for (let v = 0; v < 40 && !p; v++) { const q = random() * 2 * PI, r = v % 5 < 3 ? M.costa(il.m, q) - 3 - random() * 3.5 : random() * il.m.r * .55, x = cos(q) * r, z = sin(q) * r, h = M.altM(il.m, x, z); if (h < .5 || h > 4 || this.naCobertaP(il, x, z) || M.pisoDe(il.pc, x, z) !== null || this.curral(il).em(x, z) || [...this.js.values()].some(j => hypot(j.x - il.x - x, j.z - il.z - z) < 13)) continue; p = [x, z]; }
    if (!p) return this.fogeA(e); Object.assign(g, { fase: 'pousa', t: 0, T: 3.4, de: [e.x, e.y, e.z], pou: p }); e.st = 0;
  },
  // ataca uma pessoa: sobe, marca o lugar onde ela está e desce ali. Quem sai do círculo escapa
  boteA(e, j) { Object.assign(e.ag, { fase: 'sobe', t: 0, quem: j.id }); e.st = 3; },
  passoAguia(il, e, dt, ag) {
    const g = e.ag, c = il.conta; if (!c || !il.m || !this.mol.ini.includes(e)) return this.tiraAguia(il, e); g.t += dt; const chao = this.alt(e.x, e.z);
    if (g.fase === 'chega' || g.fase === 'ronda') {
      if ((g.ol = (g.ol || 0) - dt) <= 0) {      // de segundo em segundo escolhe em volta de quem rondar, e os filhotes correm para debaixo da palha
        g.ol = 1; const l = this.filhotesDe(il), v = l.filter(q => q[1].c !== 1), m = v.find(q => q[1].c === 0) || v[0]; g.ctr = m ? [m[0].x - il.x, m[0].z - il.z] : g.ctr; for (const [a, q] of v) if (q.p) { const p = q.p, u = p.L * (.15 + .7 * ((a.id * .37) % 1)), w = p.d * .5; a.tx = il.x + p.A[0] + p.ux * u + p.nx * w; a.tz = il.z + p.A[1] + p.uz * u + p.nz * w; a.t = 3; a.foge = 1.1; }
        if (M.noite(ag) || il.atq || !this.naIlhaDe(il).length) return this.fogeA(e);
      }
      const X = il.x + g.ctr[0], Z = il.z + g.ctr[1], d = hypot(e.x - X, e.z - Z), q = atan2(e.x - X, e.z - Z) + .55, r = A.raio; e.st = 0; if (g.fase === 'chega' && d < r + 8) { g.fase = 'ronda'; g.t = 0; }
      this.voaA(e, d > r + 9 ? X : X + sin(q) * r, d > r + 9 ? Z : Z + cos(q) * r, max(0, chao) + A.alto + 2 * sin(g.t * .5), e.f.v, dt, 3); if (g.fase === 'ronda' && g.t > max(16, A.ronda - 4 * g.n) - (g.vez ? 12 : 0)) this.decideA(il, e); return;
    }
    if (g.fase === 'mergulha') {
      const k = min(1, g.t / g.T), a = g.alv, j = g.gente ? this.js.get(g.gente) : null; if (a && (!this.gado.includes(a) || a.jp)) return this.voltaA(e); if (a && k < .8) g.pt = [a.x, a.z]; const [X, Z] = g.pt, H = max(0, this.alt(X, Z)) + (g.rede ? 3.3 : a ? .55 : .9), q = suave(k); e.yaw += M.dif(e.yaw, atan2(X - g.de[0], Z - g.de[2])) * min(1, dt * 7);
      e.x = g.de[0] + (X - g.de[0]) * q; e.z = g.de[2] + (Z - g.de[2]) * q; e.y = g.de[1] + (H - g.de[1]) * k * k; e.vs = 14; if (k < 1) return; e.st = 3;
      if (g.rede) return this.rasgaRede(il, e, g.rede); if (a) return this.agarraA(il, e, a); if (j && j.mar === this && this.noAberto(il, j) && hypot(j.x - X, j.z - Z) < 1.8) this.fere(j, e.f.d, 'aguia', { y: r2(atan2(j.x - g.de[0], j.z - g.de[2])), p: 1.4 }); return this.fogeA(e);
    }
    if (g.fase === 'leva') {
      const a = e.lev; if (!a) return this.fogeA(e); const v = min(7.2, 2.6 + g.t * 1.5); this.voaA(e, e.x + sin(g.gi) * 20, e.z + cos(g.gi) * 20, max(0, chao) + min(15, 1.5 + g.t * 1.9), v, dt, 2); e.st = 3; a.x = a.tx = e.x; a.z = a.tz = e.z;
      if (hypot(e.x - il.x, e.z - il.z) > il.m.r + 62) { e.lev = null; const k = this.gado.indexOf(a); if (k >= 0) this.gado.splice(k, 1); this.salvaGado(c); this.avisaCasa(il, 'A águia levou ' + filho(a), 'Filhote fica seguro debaixo do telhado de palha, da rede ou do domo.', true); this.fogeA(e); } return;
    }
    if (g.fase === 'pousa') {
      const k = min(1, g.t / g.T), X = il.x + g.pou[0], Z = il.z + g.pou[1], H = this.alt(X, Z), q = suave(k); e.yaw += M.dif(e.yaw, atan2(X - g.de[0], Z - g.de[2])) * min(1, dt * 4); e.x = g.de[0] + (X - g.de[0]) * q; e.z = g.de[2] + (Z - g.de[2]) * q; e.y = g.de[1] + (H - g.de[1]) * suave(k); e.vs = 6 * (1 - k); e.st = k > .75 ? 3 : 0;
      if (k >= 1) { g.fase = 'chao'; g.t = 0; g.T = A.chao[0] + random() * (A.chao[1] - A.chao[0]); g.vira = 2; e.st = 2; e.vs = 0; } return;
    }
    if (g.fase === 'chao') {
      e.y = chao; e.vs = 0; if ((g.vira -= dt) <= 0) { g.vira = 2.5 + random() * 4; g.yaw = e.yaw + (random() - .5) * 3.4; } if (g.yaw !== undefined) e.yaw += M.dif(e.yaw, g.yaw) * (1 - Math.exp(-dt * 3));
      for (const j of this.js.values()) { if (j.modo !== 0 && j.modo !== 2 || j.tom) continue; const d = hypot(j.x - e.x, j.z - e.z), k = d < 24 && this.vulto(e, j); if (k && d / k < e.f.ag) { if (g.n > 2 && random() < .35 && this.noAberto(il, j)) return this.boteA(e, j); return this.fogeA(e); } }
      if (g.t > g.T || M.noite(ag)) this.fogeA(e); return;
    }
    if (g.fase === 'sobe') {
      const j = this.js.get(g.quem), q = g.gi + g.t; if (!j || j.mar !== this || !this.noAberto(il, j)) return this.fogeA(e); this.voaA(e, j.x + sin(q) * 7, j.z + cos(q) * 7, max(0, chao) + 11, 8, dt, 4); if (g.t < 1.7) return;
      this.mergulhaA(e, { gente: j.id, pt: [j.x, j.z] }, 1.05); this.pertoDe(j, { t: 'ez', e: e.id, k: 'aguia', x: r2(j.x), z: r2(j.z), T: 1.05 }); return;
    }
    // foge: sai de cima da ilha e some no mar
    this.voaA(e, e.x + sin(g.gi) * 20, e.z + cos(g.gi) * 20, 24, 9.5, dt, 2.4); e.st = e.y < 20 ? 3 : 0; if (hypot(e.x - il.x, e.z - il.z) > il.m.r + 95 || g.t > 40) this.tiraAguia(il, e);
  },
  // não deu: volta a rondar; na segunda vez, vai embora
  voltaA(e) { const g = e.ag; if (++g.vez > 1) return this.fogeA(e); g.fase = 'ronda'; g.t = 0; g.ol = 0; e.st = 3; },
  agarraA(il, e, a) {
    const g = e.ag; if (this.cobreG(il, a).c) return this.voltaA(e);
    for (const j of this.js.values()) if (j.modo === 0 && !j.tom && hypot(j.x - a.x, j.z - a.z) < A.guarda) {      // alguém tomando conta
      const costas = this.noAberto(il, j) && M.nasCostas(j.yaw, g.de[0] - j.x, g.de[2] - j.z); if (costas) this.fere(j, e.f.d, 'aguia', { y: r2(atan2(j.x - g.de[0], j.z - g.de[2])), p: 1.2 }); manda(j, { t: 'av', a: costas ? 'A águia pegou você de costas' : 'Você espantou a águia', b: costas ? 'Fique de frente para ela.' : Filho(a) + ' está salvo.' }); return this.voltaA(e);
    }
    a.agu = e.id; e.lev = a; Object.assign(g, { fase: 'leva', t: 0, gi: atan2(e.x - il.x, e.z - il.z) }); this.avisaCasa(il, `A águia pegou ${filho(a)}!`, 'Acerte a águia antes que ela vá embora, e ela solta.', true);
  },
  rasgaRede(il, e, r) {
    if (!il.conta.cbt || !il.conta.cbt.includes(r)) return this.voltaA(e); r.rg = min(A.rasga, (r.rg | 0) + 1); this.jogo.contas.suja(il.conta); this.mandaCur(il); const n = A.rasga - r.rg;
    this.avisaCasa(il, n ? 'A águia rasgou a rede do curral' : 'A rede do curral não segura mais a águia', n ? `Ainda segura ${n} ${n > 1 ? 'mergulhos' : 'mergulho'}. Conserte em Construir, Curral.` : 'Conserte em Construir, Curral.', true); this.voltaA(e);
  },
  // levou dano e continua viva
  feriuAguia(j, e) {
    const g = e.ag, il = g.il; this.esperta(il, e); if (e.lev) { this.soltaDaAguia(il, e); return this.fogeA(e); } if (g.fase === 'foge') return; if (g.n > 0 && e.hp > e.f.hp * .45 && g.fase !== 'mergulha' && g.fase !== 'sobe' && !g.rev && random() < .5 && this.noAberto(il, j)) { g.rev = 1; return this.boteA(e, j); } this.fogeA(e);
  },
  caiAguia(j, e) { this.sorteiaOvo(j, 'aguia'); const il = e.ag.il; this.esperta(il, e); if (il.agu === e) this.tiraAguia(il, e); if (il.conta) { for (const o of this.jogo.gente(il.conta)) if (o.j && o.j !== j && o.j.mar === this) manda(o.j, { t: 'av', a: j.conta.n + ' derrubou a águia', b: 'A próxima vem mais esperta.' }); } manda(j, { t: 'av', a: 'Você derrubou a águia', b: 'A próxima vem mais esperta.' }); }
};
