'use strict';
/* invadir a ilha de alguém (dono, 30/12): vale com o dono no jogo ou fora dele. O escudo saiu em 31/12: quem protege a ilha são os canhões de defesa (servidor/defesa.js). Iniciante, amigo e grupo continuam protegidos (podeMurar, em muralha.js).
   Quebrar: muralha, paredes da casa em qualquer andar, cercas, farol e canhões de defesa, com arma ou canhão (a muralha, com flecha também). No máximo QUEBRA (20%) da ilha a cada JANELA (8 horas): d.atk = { chave: { t: quando começou, n: quanto a ilha tinha, q: quanto caiu } }. A chave é '' para todo mundo, e 'v' + a conta para quem está se vingando.
   Relatório: d.rel = [{ id, em (última coisa), fim, vg (foi vingança), q: [[conta, nome]…], g: { item: quanto levou }, eq: [[equipamento, raridade, aprimoramento]…], an: { 'uma vaca': n }, mt (os que morreram, igual), qb: { casa, muro, cerca, farol }, jn: jangadas, vd: [contas de quem já se vingou] }…], os 10 últimos.
   Vingança: por VALE (24 horas) depois do roubo, quem mora na ilha pode apertar o botão. Aí a ilha de quem roubou fica marcada no mapa e aberta só para ele por ABERTA (2 horas), mesmo com os baús já arrombados: d.vin = { conta: até quando }. Se ela estiver em outro mar, a neblina leva até lá.
   rel, vin e atk são da ilha (ILHA, em morar.js). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { hypot, max, min, ceil, abs, floor } = Math, r2 = v => Math.round(v * 100) / 100;
const HORA = 3600e3, QUEBRA = .2, JANELA = 8 * HORA, VALE = 24 * HORA, ABERTA = 2 * HORA, MESMO = 30 * 60e3, CERCA = 180, PESO_F = 5;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cercas = d => (d.co || []).filter(o => M.ehCerca(o)), nivelF = d => { let n = 0; for (const k in M.NIV) if (M.NIV[k][0] === 'farol' && d.feitos[k]) n = max(n, M.NIV[k][1]); return n; };
const canh = d => (d.co || []).filter(o => o.k === 'canhaod'), conta_ = d => (d.casa || []).length + Object.keys(d.mu || {}).length + cercas(d).length + (nivelF(d) ? PESO_F : 0) + canh(d).length * M.DEFESA.peso;

module.exports = {
  /* ── quem pode ── */
  // c está se vingando da ilha da conta T?
  vinga(c, T) { const v = c.dc.vin; return !!(v && T && v[T.dc.id] > Date.now()); },
  // o escudo das ilhas saiu do jogo em 31/12, trocado pelo canhão de defesa (defesa.js). Só sobra o que guarda a ilha do dono enquanto ele usa a conta de teste (teste.js)
  escudoPara(c, T, ag = Date.now()) { return T.esA !== undefined && T.escudo > ag && !this.vinga(c, T); },
  ataqueDe(c, d, ag) { const k = this.vinga(c, d) ? 'v' + c.dc.id : '', l = d.atk = d.atk || {}; for (const q in l) if (ag - l[q].t > JANELA) delete l[q]; return l[k] || (l[k] = { t: ag, n: conta_(d), q: 0 }); },
  // j pode quebrar alguma coisa nesta ilha? Devolve ['título', 'texto'] com o motivo, ou null
  podeQuebrar(j, il) {
    const e = this.podeMurar(j, il); if (e) return e; const ag = Date.now(), A = this.ataqueDe(j.conta, il.conta, ag); if (A.q < max(3, ceil(A.n * QUEBRA))) return null;
    return ['Já quebraram 20% desta ilha', `Daqui não cai mais nada por ${this.tempo(A.t + JANELA - ag)}.`];
  },
  negaQuebra(j, e) { const ag = Date.now(); if (e[0] && ag - (j.avM || 0) > 3000) { j.avM = ag; manda(j, { t: 'av', a: e[0], b: e[1] }); } },
  // caiu alguma coisa: entra na conta dos 20% e no relatório. peso: quanto conta
  caiuCoisa(j, il, tipo, n = 1, peso = n) { if (!j || !il.conta || n <= 0) return; const d = il.conta; this.ataqueDe(j.conta, d, Date.now()).q += peso; this.relata(d, j.conta, R => { R.qb[tipo] = (R.qb[tipo] || 0) + n; }); },

  /* ── relatório ── */
  relata(d, c, f) {
    d = d.dc || d; if (d === c.dc) return; const ag = Date.now(), L = d.rel = d.rel || []; let R = L[L.length - 1]; if (!R || R.fim || ag - R.em > MESMO) { R = { id: ag, em: ag, q: [], g: {}, an: {}, mt: {}, qb: {} }; L.push(R); if (L.length > 10) L.shift(); }
    if (!R.q.some(q => q[0] === c.id)) R.q.push([c.id, c.n]); R.em = ag; if (this.vinga(c, d)) R.vg = 1; else this.marcaLadrao(d, c); f(R); this.jogo.contas.suja(d);
  },
  fimRel(d) { const L = d.rel, R = L && L[L.length - 1]; if (R && !R.fim) { R.fim = 1; this.jogo.contas.suja(d); } },
  // o que vai para a tela: [[id, há quantos minutos, nomes, levou, animais, mortos, quebrou, vingança: [[conta, nome, estado]…], foi vingança?, equipamentos, jangadas]…]. Estado: 0 dá para se vingar, 1 já está valendo, 2 não dá mais
  fotoRel(c) {
    const d = c.dc, ag = Date.now(); return [...(d.rel || [])].reverse().map(R => [R.id, floor((ag - R.em) / 60000), R.q.map(q => q[1]), R.g, R.an, R.mt || {}, R.qb, R.q.map(([id, n]) => { const A = this.jogo.contas.m.get(id), T = A && A.dc, vale = d.vin && T && d.vin[T.id] > ag; return [id, A ? A.n : n, vale ? 1 : R.vg || !T || T === d || ag - R.em > VALE || (R.vd || []).includes(id) || T.xp < M.INICIANTE || this.jogo.contas.saoAmigos(c, T) || this.jogo.noGrupo(c, T) ? 2 : 0]; }), R.vg ? 1 : 0, R.eq || [], R.jn || 0]);
  },
  mandaRel(j) { manda(j, { t: 'rel', l: this.fotoRel(j.conta) }); },
  // quem está marcado como inimigo: [[nome, ilha neste mar ou -1, minutos que faltam]…]
  mandaVin(j) {
    const d = j.conta.dc, ag = Date.now(), l = []; for (const id in d.vin || {}) { const T = this.jogo.contas.m.get(id); if (!(d.vin[id] > ag) || !T) { delete d.vin[id]; continue; } const L = T.dc.lugar; l.push([T.n, L && L.mar === this ? L.i : -1, ceil((d.vin[id] - ag) / 60000)]); }
    if (l.length || j.vinM) manda(j, { t: 'vin', l }); j.vinM = l.length > 0;
  },
  // o mar em que está a ilha de quem c quer se vingar, se não for o dele
  marVinga(c) { const v = c.dc.vin; for (const id in v || {}) { const T = v[id] > Date.now() && this.jogo.contas.m.get(id), L = T && T.dc.lugar; if (L && c.dc.lugar && L.mar !== c.dc.lugar.mar) return L.mar; } return null; },
  // o botão do relatório. d: { r: qual relatório, k: a conta de quem roubou }
  vingar(j, d) {
    const c = j.conta, D = c.dc, ag = Date.now(), nao = (a, b = '') => { manda(j, { t: 'av', a, b }); this.mandaRel(j); }, R = (D.rel || []).find(R => R.id === d.r), q = R && R.q.find(q => q[0] === d.k); if (!q) return;
    const A = this.jogo.contas.m.get(d.k), T = A && A.dc; if (!T || T === D) return nao('Não achamos mais essa pessoa'); if (R.vg) return nao('Isto já foi uma vingança', 'Uma não dá direito a outra.'); if (ag - R.em > VALE) return nao('Passou do tempo', 'A vingança vale por 24 horas depois do roubo.'); if ((R.vd || []).includes(d.k)) return nao('Você já usou esta vingança');
    if (T.xp < M.INICIANTE) return nao(T.n + ' é iniciante', 'Ilhas de iniciantes são protegidas.'); if (this.jogo.contas.saoAmigos(c, T) || this.jogo.noGrupo(c, T)) return nao('Vocês são amigos ou do mesmo grupo', 'Desfaça antes de se vingar.');
    (R.vd = R.vd || []).push(d.k); (D.vin = D.vin || {})[T.id] = ag + ABERTA; this.jogo.contas.suja(D); const L = T.lugar, fora = !L || L.mar !== (D.lugar && D.lugar.mar);
    for (const o of this.jogo.gente(D)) if (o.j && o.j.mar) { manda(o.j, { t: 'av', a: `Vingança contra ${A.n}`, b: fora ? 'A ilha dele fica em outro mar: entre na neblina, que ela leva você até lá. Vale por 2 horas.' : 'A ilha dele está marcada no mapa por 2 horas, com todos os baús liberados para você.' }); o.j.mar.mandaVin(o.j); o.j.mar.mandaRel(o.j); }
    for (const o of this.jogo.gente(T)) if (o.j) manda(o.j, { t: 'av', a: `${c.n} quer vingança!`, b: 'Por 2 horas ele pode abrir todos os seus baús, até os já arrombados.', al: 1 }); else { o.recados.push({ vin: c.n, em: ag }); if (o.recados.length > 10) o.recados.shift(); this.jogo.contas.suja(o); }
  },
  // a invasão terminou: a vingança de quem a fez acaba junto
  gastaVin(ids, T) { for (const id of ids) { const A = this.jogo.contas.m.get(id), D = A && A.dc; if (!D || !D.vin || !D.vin[T.id]) continue; delete D.vin[T.id]; if (!Object.keys(D.vin).length) delete D.vin; this.jogo.contas.suja(D); for (const o of this.jogo.gente(D)) if (o.j && o.j.mar) { o.j.mar.mandaVin(o.j); manda(o.j, { t: 'av', a: 'Vingança feita', b: `A ilha de ${T.n} não está mais aberta.` }); } } },

  /* ── quebrar a casa, a cerca e o farol ── */
  barra(il, x, z, y, h) { this.quemVe(il.i, { t: 'vb', i: il.i, x: r2(x), z: r2(z), y: r2(y), h: max(0, ceil(h)) }); },
  avisaQuebra(j, il, a) { const ag = Date.now(); if (ag - (il.avW || 0) < 15e3) return; il.avW = ag; for (const o of this.jogo.gente(il.conta)) if (o.j) manda(o.j, { t: 'av', a, b: `${j.conta.n} está na sua ilha. Defenda.`, al: 1 }); },
  // uma peça da casa leva dano de um jogador
  ferePeca(j, il, k, dano) {
    const d = il.conta, p = il.pc.get(k); if (!p || !M.naBorda(p[0])) return; const n = il.pc.size, [x, z] = M.meioPeca(p); this.atacou(j, d); this.avisaQuebra(j, il, 'Estão quebrando a sua casa!'); this.batePeca(il, k, dano); const foi = n - il.pc.size; this.barra(il, x, z, p[4] + 2.2, foi ? 0 : d.dn[k] ?? 100); if (foi) this.caiuCoisa(j, il, 'casa', foi);
  },
  fereCerca(j, il, id, dano) {
    const d = il.conta, o = (d.co || []).find(o => o.id === id); if (!o || !M.ehCerca(o)) return; this.atacou(j, d); this.avisaQuebra(j, il, 'Estão quebrando a sua cerca!'); const h = (o.v ?? 100) - dano / (M.CUR.vida[this.nvCercaO(il, o)] || CERCA) * 100; this.barra(il, o.x, o.z, M.altM(il.m, o.x, o.z) + 1.5, h);
    if (h > 0) { o.v = r2(h); return void this.jogo.contas.suja(d); } d.co.splice(d.co.indexOf(o), 1); this.caiuCoisa(j, il, 'cerca'); if (d.j) this.fechou(d.j, il); this.mandaCo(il); this.jogo.contas.suja(d);
  },
  // o farol derrubado volta um nível; no nível 1 ele sai da ilha
  fereFarol(j, il, dano) {
    const d = il.conta, nv = nivelF(d); if (!nv) return; const [x, z] = M.lugarDe(d.mv, 'farol'); this.atacou(j, d); this.avisaQuebra(j, il, 'Estão quebrando o seu farol!'); const h = (d.fv ?? 100) - dano / (1500 * nv) * 100; this.barra(il, x, z, M.altM(il.m, x, z) + 3, h);
    if (h > 0) { d.fv = r2(h); return void this.jogo.contas.suja(d); } delete d.fv; const k = Object.keys(M.NIV).find(k => M.NIV[k][0] === 'farol' && M.NIV[k][1] === nv); delete d.feitos[k]; this.caiuCoisa(j, il, 'farol', 1, PESO_F); this.jogo.contas.suja(d); this.avisaIlha(il); for (const o of this.jogo.gente(d)) if (o.j) { this.jogo.conta(o.j); o.j.sujo = true; }
  },
  // golpe de arma. d: { i: ilha, k: a peça · c: a cerca · f: 1 o farol, w: a arma }
  bateIlha(j, d) {
    const c = j.conta, ag = Date.now(); if (!Number.isInteger(d.i) || d.i < 0 || d.i >= M.CASAS || j.modo !== 0 || j.tom) return; const il = this.ils[d.i], D = il.m && il.conta; if (!D || ag - j.golpe < M.tempoA(c.feitos, d.w) * 700) return;
    const X = j.x - il.x, Z = j.z - il.z, al = 2.6 + M.alcA(c.feitos, d.w), h = j.d && Number.isFinite(j.d[2]) ? j.d[2] : null; let alvo = null;
    if (typeof d.k === 'string') { const p = il.pc.get(d.k); if (p && M.naBorda(p[0]) && M.ateBorda(X, Z, p[1], p[2], p[3]) < al && (h === null || abs(h - p[4]) < 2.6)) alvo = n => this.ferePeca(j, il, d.k, n); }
    else if (Number.isInteger(d.c)) { const o = (D.co || []).find(o => o.id === d.c); if (o && o.k === 'canhaod' && hypot(o.x - X, o.z - Z) < 1.1 + al) alvo = n => this.fereCanhaoD(j, il, d.c, n); else if (o && M.ehCerca(o) && M.ateSeg(X, Z, M.pontas(o).flat()) < al) alvo = n => this.fereCerca(j, il, d.c, n); }
    else if (d.f) { const nv = nivelF(D), l = nv && M.lugarDe(D.mv, 'farol'); if (l && hypot(l[0] - X, l[1] - Z) < (nv > 1 ? M.FAROL[nv].B : 1.9) + al) alvo = n => this.fereFarol(j, il, n); }
    if (!alvo) return; j.golpe = ag; const e = this.podeQuebrar(j, il); if (e) return this.negaQuebra(j, e); this.gastaArma(j, d.w); alvo(M.danoDe(c.feitos, d.w)[0]);
  },
  // a bala de canhão caiu em (X, Z), contados do meio da ilha
  canhaoNaIlha(j, il, X, Z, a, dano) {
    const D = il.conta; if (!D || this.podeQuebrar(j, il)) return; const pode = () => !this.podeQuebrar(j, il); if (il.pc && il.pc.size) for (const [k, q] of [...il.pc]) if (M.naBorda(q[0]) && il.pc.has(k) && M.ateBorda(X, Z, q[1], q[2], q[3]) < a && pode()) this.ferePeca(j, il, k, dano);
    for (const o of [...cercas(D)]) if (M.ateSeg(X, Z, M.pontas(o).flat()) < a && pode()) this.fereCerca(j, il, o.id, dano); for (const o of canh(D)) if (hypot(o.x - X, o.z - Z) < a + 1.1 && pode()) this.fereCanhaoD(j, il, o.id, dano); const nv = nivelF(D), l = nv && M.lugarDe(D.mv, 'farol'); if (l && hypot(l[0] - X, l[1] - Z) < (nv > 1 ? M.FAROL[nv].B : 1.9) + a && pode()) this.fereFarol(j, il, dano * 2);
  }
};
