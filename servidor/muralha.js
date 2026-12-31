'use strict';
/* a muralha em volta da ilha de cada um. Os trechos, os custos e as contas de lugar estão em public/mundo.js (MURO, anel, trecho); o desenho, em public/muralha.js.
   Na conta do dono da ilha: c.mu = { trecho: [material, portão, vida em %, 1 se foi de graça, altura, 1 se pagou o preço novo (de 30/12)] }, os que estão de pé; c.mq = { trecho: [material, portão, de graça, altura] }, os que caíram e podem ser levantados de novo.
   Pedidos: mw levanta ou melhora um trecho { s, v: material, g: portão, h: altura } · mwt a volta toda, com o que der para pagar { v, h } · mwx tira { s } · mwc conserta tudo · mwb bate nele { i: ilha, s, w: arma }.
   Quem quebra: qualquer pessoa que poderia saquear a ilha (podeMurar), com qualquer arma, flecha ou canhão, com o dono no jogo ou não. Os piratas também (bateMuroP). Com escudo, ninguém.
   Portão: abre para o dono, quem mora junto e o grupo que chegam perto (passoPortoes), e para qualquer um que chega nele por dentro, para ninguém ficar preso. Mesmo aberto, quem é de fora não entra (barraMuro). Uma volta fechada tem sempre pelo menos um.
   Ninguém atravessa um trecho de pé: a tela segura, e o servidor confere (barraMuro, na posição). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { mascara } = require('./contas.js');
const { hypot, max, ceil, round } = Math, r2 = v => round(v * 100) / 100, N = M.MURO.N, CASAS = M.CASAS, ESPERA = 10e3;      // ESPERA: quanto tempo depois de um golpe o trecho pode ser consertado ou levantado
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const inteiro = (n, m) => Number.isInteger(n) && n >= 0 && n < m, nTr = n => n + (n === 1 ? ' trecho' : ' trechos');

module.exports = {
  // [[trecho, material, portão, vida, altura]…] e os caídos [[trecho, material, portão, de graça, altura]…]
  fotoMuro(c) { if (!c || !c.mu && !c.mq) return undefined; return { l: Object.entries(c.mu || {}).map(([s, p]) => [+s, p[0], p[1], ceil(p[2]), p[4] | 0]), q: c.mq ? Object.entries(c.mq).map(([s, p]) => [+s, p[0], p[1], p[2] || 0, p[3] | 0]) : undefined }; },
  mandaMuro(il) { const f = this.fotoMuro(il.conta) || { l: [] }; this.quemVe(il.i, { t: 'mw', i: il.i, ...f }); if (il.atq) il.atq.suja = true; il.muT = 0; },
  // o trecho s pode ser levantado agora? Devolve o motivo ou ''
  // onde a casa desta ilha encosta na muralha (corteDe, em mundo.js)
  corteC(il) { return M.corteDe(il.m, s => { const c = il.conta; return !!(c && (c.mu && c.mu[s] || c.mq && c.mq[s])); }, () => il.pc); },
  vagaMuro(il, s) {
    const c = il.conta, ag = Date.now(); if (il.mwG && ag - (il.mwG[s] || 0) < ESPERA) return 'Acabou de levar um golpe: espere alguns segundos'; const r = M.podeMuro(il.m, il.pc, n => il.hp[n] > 0, M.presentes(c.mv, mascara(c)), c.co, s); if (r.e) return r.e;
    const T = M.trecho(il.m, s); for (const o of this.js.values()) if (o.modo === 0 && hypot(o.x - il.x, o.z - il.z) < il.m.r * 1.4 && M.ateSeg(o.x - il.x, o.z - il.z, T) < .75) return 'Tem alguém em cima do lugar'; return '';
  },
  // põe um trecho e cobra. so: só diz se dá. Devolve o motivo ou ''
  poeMuro(j, il, s, nv, g, a = 0) {
    const c = il.conta, mu = c.mu || {}, p = mu[s]; if (!M.mudaMuro(p, nv, g, a)) return 'ja'; const e = p && p[2] >= 100 && !(il.mwG && Date.now() - (il.mwG[s] || 0) < ESPERA) ? '' : this.vagaMuro(il, s); if (e) return e;
    if (!g && !Object.values(mu).some((q, i) => q[1] && Object.keys(mu)[i] !== String(s)) && Object.keys(mu).filter(k => k !== String(s)).length === N - 1) g = 1;      // fechou a volta sem portão: este vira o portão
    const q = M.mudaMuro(p, nv, g, a), livre = this.eDono(j.conta); if (!livre && !this.paga(j.conta, q.c)) return 'falta'; if (p && q.troca) this.devolveMuro(j, p); c.mu = mu; mu[s] = [q.nv, q.g, p && !q.troca ? p[2] : 100, livre || p && !q.troca && p[3] ? 1 : 0, q.a, p && !q.troca ? p[5] | 0 : 1]; if (c.mq) { delete c.mq[s]; if (!Object.keys(c.mq).length) delete c.mq; } return '';
  },
  // o material volta conforme a vida que ele ainda tem, pelo preço que a pessoa pagou (p[5])
  devolveMuro(j, p) { if (p[3]) return; const c = M.custoMuro(p[0], p[1], p[4] | 0, !p[5]), v = {}; for (const k in c) { const n = Math.floor(c[k] * p[2] / 100); if (n) v[k] = n; } if (Object.keys(v).length) this.da(j, v); },
  acaoMuro(j, d, casa) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (d.a === 'mwb') return this.bateMuro(j, d); if (!casa || !casa.conta || j.modo !== 0 || hypot(j.x - casa.x, j.z - casa.z) > casa.m.r * 1.5) return; const H = casa.conta;
    if (casa.atq && (casa.atq.f === 2 || casa.atq.f === 3)) return nao('Os piratas estão na ilha', 'Mexa na muralha depois que eles forem embora.'); const nv = Number.isInteger(d.v) && d.v > 1 && d.v <= M.MURO.NV ? d.v : 1, a = d.h === 2 ? 2 : d.h === 1 ? 1 : 0;
    const longe = s => M.ateSeg(j.x - casa.x, j.z - casa.z, M.trecho(casa.m, s)) > 13;
    if (d.a === 'mw') { if (!inteiro(d.s, N) || longe(d.s)) return; const e = this.poeMuro(j, casa, d.s, nv, d.g ? 1 : 0, a); if (e === 'ja') return; if (e) return nao(e === 'falta' ? 'Falta material' : 'Não dá para levantar aqui', e === 'falta' ? '' : e); }
    else if (d.a === 'mwx') { if (!inteiro(d.s, N) || longe(d.s)) return; const p = H.mu && H.mu[d.s]; if (!p) { if (H.mq && H.mq[d.s]) { delete H.mq[d.s]; if (!Object.keys(H.mq).length) delete H.mq; } else return; } else { this.devolveMuro(j, p); delete H.mu[d.s]; if (!Object.keys(H.mu).length) delete H.mu; } }
    else if (d.a === 'mwt') {
      // a volta toda: começa no trecho mais perto da pessoa e vai para os dois lados. O portão nasce de frente para o píer
      const [s0] = M.trechoPerto(casa.m, j.x - casa.x, j.z - casa.z); let n = 0, falta = 0, pre = 0, porque = ''; const temG = () => H.mu && Object.values(H.mu).some(p => p[1]);
      for (let q = 0; q < N; q++) { const s = ((s0 + (q % 2 ? 1 : -1) * ceil(q / 2)) % N + N) % N, p = H.mu && H.mu[s]; if (p && p[0] >= nv && (p[4] | 0) >= a) continue; const e = this.poeMuro(j, casa, s, nv, p ? p[1] : s === 0 && !temG() ? 1 : 0, a); if (!e) n++; else if (e === 'falta') falta++; else if (e !== 'ja') { pre++; porque = e; } }
      if (!n && !falta && !pre) return nao('A volta já está assim', nv < M.MURO.NV ? 'Para reforçar, escolha outro material ou mais altura.' : a < 2 ? 'Para reforçar, escolha mais altura.' : ''); nao(n ? `Muralha: ${nTr(n)} ${n === 1 ? 'pronto' : 'prontos'}` : falta ? 'Falta material' : 'Não dá para levantar', [falta ? `Faltou material para ${nTr(falta)}.` : '', pre ? `${nTr(pre)} com algo no caminho: ${porque.toLowerCase()}.` : '', !falta && !pre ? 'A volta está completa.' : ''].filter(Boolean).join(' ')); if (!n) return;
    } else if (d.a === 'mwc') {
      let n = 0, falta = 0, pre = 0; const livre = this.eDono(c), ag = Date.now(); for (const s in H.mu || {}) { const p = H.mu[s]; if (p[2] >= 100) continue; if (casa.mwG && ag - (casa.mwG[s] || 0) < ESPERA) { pre++; continue; } if (livre || p[3] || this.paga(c, M.consertoMuro({ [s]: p }))) { p[2] = 100; n++; } else falta++; }
      for (const s in { ...(H.mq || {}) }) { const p = H.mq[s], e = this.vagaMuro(casa, +s); if (e) { pre++; continue; } if (!livre && !p[2] && !this.paga(c, M.consertoMuro(null, { [s]: p }))) { falta++; continue; } H.mu = H.mu || {}; H.mu[s] = [p[0], p[1], 100, p[2] || livre ? 1 : 0, p[3] | 0, 1]; delete H.mq[s]; n++; } if (H.mq && !Object.keys(H.mq).length) delete H.mq;
      nao(n ? falta || pre ? 'Consertou uma parte' : 'Muralha inteira de novo' : falta ? 'Falta material' : pre ? 'Espere um pouco' : 'A muralha está inteira', falta ? `Falta material para ${nTr(falta)}.` : pre ? `${nTr(pre)} acabou de levar golpe ou tem algo no caminho.` : ''); if (!n) return;
    } else return;
    this.mudou(j, true); this.jogo.contas.suja(H); this.mandaMuro(casa);
  },

  /* ── quebrar ── */
  // j pode bater na muralha de il? Devolve ['título', 'texto'] com o motivo, ou null se pode
  podeMurar(j, il) {
    const a = j.conta, b = il.conta, ag = Date.now(); if (!b || b === a.dc) return ['', '']; if (a.xp < M.INICIANTE) return ['Você ainda é iniciante', `Junte ${M.INICIANTE} de experiência para atacar uma ilha.`]; if (b.xp < M.INICIANTE) return [b.n + ' é iniciante', 'Ilhas de iniciantes são protegidas.'];
    if (this.jogo.noGrupo(a, b)) return [b.n + ' é do seu grupo', 'O portão abre para você.']; if (this.jogo.contas.saoAmigos(a, b)) return [b.n + ' é seu amigo', 'O portão abre se vocês estiverem no mesmo grupo.']; if (this.escudoPara(a, b, ag)) return ['Ilha com escudo', `Protegida por mais ${this.tempo(b.escudo - ag)}.`]; return null;
  },
  bateMuro(j, d) {
    const c = j.conta, ag = Date.now(); if (!inteiro(d.i, CASAS) || !inteiro(d.s, N) || j.modo !== 0 || j.tom) return; const il = this.ils[d.i]; if (!il.m || !il.conta || !il.conta.mu || !il.conta.mu[d.s] || ag - j.golpe < M.tempoA(c.feitos, d.w) * 700) return;
    if (M.ateSeg(j.x - il.x, j.z - il.z, M.trecho(il.m, d.s)) > 2.6 + M.alcA(c.feitos, d.w)) return; j.golpe = ag; const e = this.podeQuebrar(j, il); if (e) return this.negaQuebra(j, e);
    this.gastaArma(j, d.w); this.fereMuro(il, d.s, M.danoDe(c.feitos, d.w)[0], j);
  },
  // tira vida de um trecho. j: quem bateu (sem ele, foram os piratas)
  fereMuro(il, s, dano, j) {
    const c = il.conta, p = c.mu && c.mu[s], ag = Date.now(); if (!p) return; (il.mwG = il.mwG || {})[s] = ag; p[2] = r2(p[2] - dano / M.vidaMuro(p) * 100); const caiu = p[2] <= 0; if (j) this.atacou(j, c);
    if (caiu) { this.caiuCoisa(j, il, 'muro'); delete c.mu[s]; if (!Object.keys(c.mu).length) delete c.mu; (c.mq = c.mq || {})[s] = [p[0], p[1], p[3] ? 1 : 0, p[4] | 0]; if (il.mwA) il.mwA.delete(+s); il.muT = 0; if (il.atq) il.atq.suja = true; }
    this.quemVe(il.i, { t: 'mh', i: il.i, s: +s, h: caiu ? 0 : max(1, ceil(p[2])) }); this.jogo.contas.suja(c); const quem = j ? j.conta.n : 'Os piratas';
    if (caiu || ag - (il.avW || 0) > 15e3) { il.avW = ag; for (const o of this.jogo.gente(c)) if (o.j) manda(o.j, { t: 'av', a: caiu ? 'Abriram um buraco na sua muralha!' : 'Estão atacando a sua muralha!', b: j ? `${quem} está ${caiu ? 'entrando na' : 'batendo nela. Defenda a'} ilha.` : 'Os piratas querem entrar.', al: 1 }); }
    if (caiu && j) for (const o of this.jogo.gente(c)) if (!o.j) { const u = o.recados[o.recados.length - 1]; if (u && u.mu && u.q === quem && ag - u.em < 36e5) { u.mu++; u.em = ag; } else o.recados.push({ q: quem, mu: 1, g: {}, em: ag }); if (o.recados.length > 10) o.recados.shift(); this.jogo.contas.suja(o); }
  },
  bateMuroP(il, s, d) { this.fereMuro(il, s, d, null); },
  // a bala de canhão caiu em (X, Z), contados do meio da ilha: pega todo trecho ao alcance dela
  canhaoNoMuro(j, il, X, Z, a) { const c = il.conta; if (!c || !c.mu || this.podeQuebrar(j, il)) return; const r = hypot(X, Z), A = M.anel(il.m); if (r > A.r1 + a + 1 || r < A.r0 - a - 5) return; const [s0] = M.trechoPerto(il.m, X, Z, s => c.mu[s]); for (const s of Object.keys(c.mu)) if (c.mu && c.mu[s] && M.ateSeg(X, Z, M.trecho(il.m, +s)) < a + M.MURO.E) this.fereMuro(il, +s, M.MURO.canhao * (+s === s0 ? 1 : .3), j); },      // o do meio leva tudo; os do lado, menos de um terço
  // onde o caminho de A a B ([x, y, z] no mar) bate em uma muralha de pé: { il, s, t (0 a 1) } ou null
  noMuro(A, B) {
    let b = null; for (let i = 0; i < CASAS; i++) { const il = this.ils[i], c = il.conta; if (!il.m || !c || !c.mu || hypot(il.x - A[0], il.z - A[2]) > il.m.r * 1.5 + 60) continue; const q = M.cruzaMuro(il.m, c.mu, A[0] - il.x, A[2] - il.z, B[0] - il.x, B[2] - il.z, s => this.portaoAberto(il, s)); if (!q || b && q[1] >= b.t) continue;
      const x = A[0] + (B[0] - A[0]) * q[1], z = A[2] + (B[2] - A[2]) * q[1], y = A[1] + (B[1] - A[1]) * q[1]; if (y < this.alt(x, z) + M.altMuro(c.mu[q[0]][4])) b = { il, s: q[0], t: q[1] }; }
    return b;
  },

  /* ── portão e passagem ── */
  // quem passa: quem mora na ilha e o grupo (dono, 30/12: amigo fora do grupo também fica de fora)
  daCasaM(j, c) { return j.conta.dc === c || this.jogo.noGrupo(j.conta, c); },
  // quem já estava do lado de dentro atravessa, e por 5 segundos ainda pode voltar pelo mesmo portão (a tela dela usa 4)
  passaM(il, j, s) { if (this.daCasaM(j, il.conta)) return true; const ag = Date.now(), p = j.saiuM; if (this.dentroM(il, j, s)) { j.saiuM = [il.i, +s, ag]; return true; } return !!p && p[0] === il.i && p[1] === +s && ag - p[2] < 5000; },
  dentroM(il, j, s) { return M.dentroT(M.trecho(il.m, +s), j.x - il.x, j.z - il.z); },
  portaoAberto(il, s) { return !!il.mwA && il.mwA.has(+s); },
  passoPortoes(ag) {
    for (let i = 0; i < CASAS; i++) {
      const il = this.ils[i], c = il.conta; if (!il.m || !c || !c.mu) { if (il.mwA) il.mwA = null; continue; } const g = Object.keys(c.mu).filter(s => c.mu[s][1]); if (!g.length) continue; const l = [...this.js.values()].filter(j => (j.modo === 0 || j.modo === 2) && hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.5); if (!l.length && !(il.mwA && il.mwA.size)) continue;
      for (const s of g) { const T = M.trecho(il.m, +s), X = il.x + (T[0] + T[2]) / 2, Z = il.z + (T[1] + T[3]) / 2, ab = l.some(j => hypot(j.x - X, j.z - Z) < 3.6 && (this.dentroM(il, j, s) || this.daCasaM(j, c))), era = this.portaoAberto(il, s); if (ab === era) continue; il.mwA = il.mwA || new Set(); ab ? il.mwA.add(+s) : il.mwA.delete(+s); this.quemVe(il.i, { t: 'mg', i, s: +s, o: ab ? 1 : 0 }); }
    }
  },
  // andou de onde estava até (x, z) atravessando uma muralha de pé? y: a altura dos pés que a tela diz. De quem mora ali o portão está sempre livre
  barraMuro(j, x, z, y) {
    for (let i = 0; i < CASAS; i++) { const il = this.ils[i], c = il.conta; if (!il.m || !c || !c.mu || hypot(x - il.x, z - il.z) > il.m.r * 1.3) continue; const q = M.cruzaMuro(il.m, c.mu, j.x - il.x, j.z - il.z, x - il.x, z - il.z, s => this.passaM(il, j, s)); if (q && y < this.alt(x, z) + M.altMuro(c.mu[q[0]][4]) - .4) return true; } return false;
  },
  // as linhas que os animais não atravessam. O portão deixa a passagem livre
  linhasMuro(il) { const c = il.conta, l = []; if (c && c.mu) for (const s in c.mu) { const [a, b, d, e] = M.trecho(il.m, +s); if (!c.mu[s][1]) { l.push([a, b, d, e]); continue; } const L = hypot(d - a, e - b), k = (L / 2 - M.MURO.vao(L)) / L; l.push([a, b, a + (d - a) * k, b + (e - b) * k], [d - (d - a) * k, e - (e - b) * k, d, e]); } return l; }
};
