'use strict';
/* canhão de defesa (dono, 31/12): entrou no lugar do escudo das ilhas. Fica na terra da ilha, virado para um lado, e atira sozinho em quem entra na frente dele, com o dono no jogo ou não. Cada tiro gasta 1 bala do estoque do próprio canhão (números em DEFESA, mundo.js).
   Na ilha: c.co = [{ k: 'canhaod', x, z, r (para onde aponta), b (balas), m (1: só em quem atacar), v (vida, %) }]. O m vale para a ilha inteira: basta um canhão ter.
   Em quem atira: quem atacou a ilha ou alguém dela há menos de marca segundos (até max metros), os piratas do ataque e o navio pirata (com alguém da ilha no jogo, até max metros), e qualquer estranho (até ve metros, depois do aviso). Nunca em iniciante, amigo, grupo, quem mora ali, quem está na própria ilha ou na área segura.
   A bala não estraga nada da ilha. Quem ataca pode quebrar o canhão, dentro dos 20% (servidor/invasao.js).
   Pedido { a: 'dfc', q: 'poe' (balas) | 'modo' | 'cons' (consertar), id }. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), D = M.DEFESA, { hypot, max, min, sin, cos, atan2, random, round, abs } = Math, r2 = v => round(v * 100) / 100;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const doTipo = c => (c.co || []).filter(o => o.k === 'canhaod');

module.exports = {
  canhoesD(c) { return doTipo(c); },
  soAtacante(c) { return doTipo(c).some(o => o.m); },
  // j atacou a conta de: os canhões da ilha dela marcam j (this.hos: conta da ilha → conta de quem atacou → até quando)
  hostil(j, de) { const c = de.dc || de, H = this.hos = this.hos || new Map(); if (j.conta.dc === c) return; let m = H.get(c.id); if (!m) H.set(c.id, m = new Map()); m.set(j.conta.id, Date.now() + D.marca * 1000); },
  // a ilha da conta c pode atirar na pessoa v?
  podeDef(c, v) { const b = v.conta; return b.dc !== c && c.xp >= M.INICIANTE && b.xp >= M.INICIANTE && !this.seguro(v.x, v.z) && !this.jogo.gente(c).some(o => this.jogo.noGrupo(o, b) || this.jogo.contas.saoAmigos(o, b)); },
  naCasaDela(v) { const l = v.conta.dc.lugar, il = l && l.mar === this && this.ils[l.i]; return !!(il && il.m && hypot(v.x - il.x, v.z - il.z) < il.m.r * 1.5 + 12); },
  daIlha(c) { for (const o of this.jogo.gente(c)) if (o.j && o.j.mar === this) return o.j; return null; },
  // tudo em que os canhões desta ilha podem atirar agora: [{ x, z, vx, vz, p (0 primeiro), ate (metros), n (nome) }]
  alvosDef(il, ag) {
    const c = il.conta, H = this.hos && this.hos.get(c.id), so = this.soAtacante(c), l = [], R = D.max + il.m.r, V = il.defV = il.defV || new Map(), A = il.atq;
    for (const v of this.js.values()) {
      if (!v.d || v.h || v.tom || v.imo || ag < (v.imune || 0) || ag < (v.calma || 0) || hypot(v.x - il.x, v.z - il.z) > R || !this.podeDef(c, v)) continue; const at = !!H && H.get(v.conta.id) > ag; if (!at && (so || v.conta.imu > ag || this.naCasaDela(v))) continue;
      const mar = v.modo === 1, s = mar ? max(-6, min(16, v.d[11])) : min(v.d[5] || 0, 6.5), y = mar ? v.d[10] : v.d[4], t = { x: v.x, z: v.z, vx: sin(y) * s || 0, vz: cos(y) * s || 0, p: at ? 0 : 4, ate: at ? D.max : D.ve, n: v.conta.n, v };
      if (!at) {      // estranho: primeiro o aviso, e só depois de um tempo o tiro
        if (!doTipo(c).some(o => o.b > 0 && this.naMiraD(il, o, t))) continue; let q = V.get(v.id); if (!q || ag - q.u > 30e3) { V.set(v.id, q = { t: ag, u: ag }); manda(v, { t: 'av', a: `Canhões de ${c.n} na sua frente`, b: `Saia de perto em ${D.aviso} segundos, ou eles atiram.`, al: 1 }); } q.u = ag; if (ag - q.t < D.aviso * 1000) continue;
      }
      l.push(t);
    }
    if (V.size > 40) for (const [k, q] of V) if (ag - q.u > 30e3) V.delete(k);
    if (this.daIlha(c)) {
      if (A && A.f < 5) { for (const e of il.ini) if (e.pir && !e.bordo) l.push({ x: e.x, z: e.z, vx: sin(e.yaw) * (e.vs || 0), vz: cos(e.yaw) * (e.vs || 0), p: 1, ate: D.max, n: 'piratas' }); if (il.ini.some(e => e.bordo)) { const u = A.defA, s = u && ag > u[2] && ag - u[2] < 1500 ? 1000 / (ag - u[2]) : 0; l.push({ x: A.x, z: A.z, vx: s ? (A.x - u[0]) * s : 0, vz: s ? (A.z - u[1]) * s : 0, p: 2, ate: D.max, n: 'piratas' }); A.defA = [A.x, A.z, ag]; } }
      for (const o of this.cors || []) if (o.f !== 5) l.push({ x: o.x, z: o.z, vx: sin(o.yaw) * (o.v || 0), vz: cos(o.yaw) * (o.v || 0), p: 3, ate: D.max, n: 'piratas' });
    }
    return l;
  },
  // o alvo t está na frente do canhão o e no alcance?
  naMiraD(il, o, t) { const dx = t.x - il.x - o.x, dz = t.z - il.z - o.z, L = hypot(dx, dz); return L >= D.min && L <= t.ate && abs(M.dif(o.r, atan2(dx, dz))) <= D.giro; },
  // quatro vezes por segundo. il.defT: quando cada canhão fica pronto; il.defU: entre um tiro e outro da mesma ilha
  passoDef(ag) {
    if (ag < (this.defP || 0) || this.jogo.recente(20e3)) return; this.defP = ag + 250;
    for (let i = 0; i < M.CASAS; i++) {
      const il = this.ils[i], c = il && il.conta; if (!c || !il.m || !c.co || ag < (il.defU || 0)) continue; const l = doTipo(c); if (!l.some(o => o.b > 0)) continue; const T = this.alvosDef(il, ag); if (!T.length) continue; il.defT = il.defT || {};
      for (const o of l) { if (!(o.b > 0) || ag < (il.defT[o.id] || 0)) continue; let a = null, m = 1e9; for (const t of T) if (this.naMiraD(il, o, t)) { const n = t.p * 200 + hypot(t.x - il.x - o.x, t.z - il.z - o.z); if (n < m) { m = n; a = t; } } if (!a) continue; this.atiraDef(il, o, a, ag); break; }
    }
  },
  atiraDef(il, o, t, ag) {
    const c = il.conta, x = il.x + o.x, z = il.z + o.z, L = hypot(t.x - x, t.z - z), T = max(.9, L / D.v), k = .55 + random() * .5, s = 1 + L * .028, X = t.x + t.vx * T * k + (random() - .5) * 2 * s, Z = t.z + t.vz * T * k + (random() - .5) * 2 * s;
    o.b--; il.defT[o.id] = ag + D.carga * 1000; il.defU = ag + 600; this.jogo.contas.suja(c); this.tiros.push({ x: X, z: Z, t: T, q: { a: D.raio }, d: D.d, jan: D.jan, tipo: 'canhaod', cd: il, dono: c, ex: x, ez: z });
    this.voaTiro('bomba', 0, x, z, X, Z, T, D.raio); const m = JSON.stringify({ t: 'cd', i: il.i, id: o.id, x: r2(X), z: r2(Z), b: o.b }); for (const w of this.js.values()) if (hypot(w.x - x, w.z - z) < 170) manda(w, m);
    const av = (a, b) => { for (const w of this.jogo.gente(c)) if (w.j) manda(w.j, { t: 'av', a, b, al: 1 }); }; if (!o.b) av('Um canhão da ilha ficou sem balas', 'Chegue perto dele para pôr mais.'); else if (t.v && ag - (il.defA || 0) > 60e3) { il.defA = ag; av('Os canhões estão defendendo a ilha', `Atirando em ${t.n}.`); }
  },
  // a bala caiu: fere quem é de fora, o barco dele e os piratas. Nada da ilha se estraga
  caiDefesa(p) {
    const c = p.dono, il = p.cd, a = p.q.a, J = this.daIlha(c); if (il.conta !== c) return;
    for (const v of [...this.js.values()]) if (v.jg && v.d && v.d[11] > -90 && this.podeDef(c, v) && !this.seguro(v.jg[0], v.jg[1]) && !this.naCasaDela(v) && hypot(v.jg[0] - p.x, v.jg[1] - p.z) < a + M.cascoDe(v.conta.feitos).rb * .8) this.gastaJ(v, p.jan * (v.conta.feitos.nh ? .66 : 1), 'canhão de ' + c.n);
    for (const v of [...this.js.values()]) if (v.mar === this && v.d && hypot(v.x - p.x, v.z - p.z) < a + .35 && this.podeDef(c, v) && this.podeTiro(v)) { if (v.arr) this.paraArrombar(v); this.fere(v, D.d, 'canhaod', { n: c.n, y: r2(atan2(v.x - p.ex, v.z - p.ez)), p: 1.2 }); }
    if (!J) return; const era = J.petA; J.mPet = 1; this.caiNosPiratas(J, p); if (il.atq && hypot(il.x - p.x, il.z - p.z) <= il.m.r * 1.9 + 6) for (const e of [...il.ini]) if (il.ini.includes(e) && e.pir && hypot(e.x - p.x, e.z - p.z) < a + (e.f.r || .5) + .4) this.fereBicho(J, il, e, round(p.d * 1.5));
    for (const o of [...(this.cors || [])]) if (o.f !== 5 && hypot(o.x - p.x, o.z - p.z) < a + 3.2) this.fereCasco(J, o, p.jan); J.mPet = 0; J.petA = era;
  },
  // alguém de fora bate no canhão. No zero ele quebra, e as balas que sobraram caem no chão
  fereCanhaoD(j, il, id, dano) {
    const c = il.conta, o = doTipo(c).find(o => o.id === id); if (!o) return; this.atacou(j, c); this.avisaQuebra(j, il, 'Estão quebrando um canhão da ilha!'); const h = (o.v ?? 100) - dano / D.vida * 100; this.barra(il, o.x, o.z, M.altM(il.m, o.x, o.z) + 2.1, h);
    if (h > 0) { o.v = r2(h); this.jogo.contas.suja(c); return void this.mandaCo(il); } c.co.splice(c.co.indexOf(o), 1); if (o.b > 0) this.soltaP(il.x + o.x, il.z + o.z, { bala: o.b }, j.conta); this.caiuCoisa(j, il, 'canhao', 1, D.peso); this.mandaCo(il); this.jogo.contas.suja(c);
  },
  acaoDef(j, d) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.modo !== 0 || j.tom) return; let il = null, o = null;
    for (const q of this.ils) { const C = q.conta; if (!C || !C.co || hypot(j.x - q.x, j.z - q.z) > 80 || C !== c.dc && !this.jogo.noGrupo(c, C)) continue; o = doTipo(C).find(o => o.id === d.id && hypot(j.x - q.x - o.x, j.z - q.z - o.z) < 4); if (o) { il = q; break; } } if (!o) return; const C = il.conta, casa = C === c.dc;
    if (d.q === 'poe') {
      const v = D.cabe - (o.b | 0); if (v <= 0) return nao('Este canhão está cheio', `Cabem ${D.cabe} balas.`); const n = min(v, c.inv.bala | 0), b = !n && casa ? min(v, D.leva, c.bau.bala | 0) : 0; if (!n && !b) return nao('Falta bala de canhão', 'Faça na forja, com barra de ferro e madeira.');
      if (n) c.inv.bala -= n; else this.paga(c, { bala: b }); o.b = (o.b | 0) + n + b; nao(`${n + b} ${n + b > 1 ? 'balas postas' : 'bala posta'}`, `O canhão está com ${o.b} de ${D.cabe}.` + (b ? ' Elas vieram do baú.' : '')); this.jogo.contas.suja(c); this.jogo.contas.suja(C); this.mudou(j, !!b); return this.mandaCo(il);
    }
    // as balas da mochila e do baú, divididas por todos os canhões da ilha: sempre no que tem menos
    if (d.q === 'todos') {
      const l = doTipo(C), falta = l.reduce((s, q) => s + max(0, D.cabe - (q.b | 0)), 0); if (!falta) return nao('Todos os canhões estão cheios'); const m = c.inv.bala | 0, b = casa ? c.bau.bala | 0 : 0, n = min(falta, m + b); if (!n) return nao('Falta bala de canhão', 'Faça na forja, com barra de ferro e madeira.');
      for (let i = 0; i < n; i++) { let q = l[0]; for (const e of l) if ((e.b | 0) < (q.b | 0)) q = e; q.b = (q.b | 0) + 1; } const dm = min(m, n); c.inv.bala -= dm; if (n > dm) this.paga(c, { bala: n - dm });
      nao(`${n} ${n > 1 ? 'balas divididas' : 'bala posta'}`, `${l.length} canhões, com ${min(...l.map(q => q.b | 0))} balas ou mais em cada um.`); this.jogo.contas.suja(c); this.jogo.contas.suja(C); this.mudou(j, n > dm); return this.mandaCo(il);
    }
    if (d.q === 'modo') { if (!casa) return nao('Só quem mora na ilha muda isto'); const m = this.soAtacante(C) ? 0 : 1; for (const q of doTipo(C)) if (m) q.m = 1; else delete q.m; nao(m ? 'Só em quem atacar' : 'Em todo estranho', m ? 'Os canhões da ilha esperam alguém atacar.' : 'Os canhões avisam e atiram em quem chegar perto. Amigos e grupo podem passar.'); this.jogo.contas.suja(C); return this.mandaCo(il); }
    if (d.q === 'cons') { if (!((o.v ?? 100) < 100)) return; for (const k in D.conserta) if ((c.inv[k] || 0) + (casa ? c.bau[k] || 0 : 0) < D.conserta[k]) return nao('Falta material', Object.entries(D.conserta).map(([k, n]) => n + ' ' + M.NOME_F[k][n > 1 ? 1 : 0]).join(' e ') + '.'); if (casa) this.paga(c, D.conserta); else for (const k in D.conserta) c.inv[k] -= D.conserta[k]; delete o.v; nao('Canhão consertado'); this.jogo.contas.suja(c); this.jogo.contas.suja(C); this.mudou(j, casa); return this.mandaCo(il); }
  }
};
