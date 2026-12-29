'use strict';
/* móveis como itens (pedido do dono, 28/12): Criar faz o móvel e ele vai para a mochila ('m_' + a chave em COISAS; a lista é M.MOVI). Colocar é o 'pc' de sempre (servidor/horta.js) e o 'bm' do primeiro baú, que gastam o item antes do material.
   Remover uma parede ou um piso solta o que dependia dele: os móveis caem no chão como itens, no lugar em que estavam. O que tem coisa dentro (baú cheio, bancada trabalhando) e a primeira bancada, que é obra, descem inteiros para o andar de baixo (desceCoisas, em mar.js): nada se perde.
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { vazioB } = require('./baus.js'), { bauDe, cabe, vazio } = require('./contas.js');
const { hypot, abs, max } = Math, manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const nomeM = k => M.COISAS[k].n.toLowerCase(), lista = l => { const n = {}; for (const k of l) n[k] = (n[k] || 0) + 1; const t = Object.entries(n).map(([k, q]) => q > 1 ? q + ' x ' + k : k); return t.length > 1 ? t.slice(0, -1).join(', ') + ' e ' + t[t.length - 1] : t[0] || ''; };
module.exports = {
  fazMovel(j, k) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (typeof k !== 'string' || !M.MOVI.includes(k) || j.modo === 1) return; const T = M.COISAS[k], i = 'm_' + k;
    if (T.de && !c.feitos[T.de]) return nao('Faça a primeira antes', 'Na tela Criar.'); if (cabe(c, i) < 1) return nao('Mochila cheia', 'O móvel pronto vai para a mochila.');
    const l = c.lugar, casa = l && l.mar === this ? this.ils[l.i] : null, em = !!casa && hypot(j.x - casa.x, j.z - casa.z) < casa.m.r * 1.35; if (!this.eDono(c) && !this.paga(c, T.c, !em)) return nao('Falta material');
    this.da(j, { [i]: 1 }); this.mudou(j); nao(T.n + ' na mochila', em ? 'Toque nele na barra ou na mochila para colocar.' : 'Coloque na sua ilha.');
  },
  // o primeiro baú sai do lugar. Havendo outro, ele passa a ser o primeiro: devolve true
  tiraBau1(c) { const q = (c.co || []).findIndex(o => o.k === 'bau2'); if (q < 0) { c.bp = 0; return false; } this.viraPrimeiro(c, c.co[q].id); const [o] = c.co.splice(q, 1); c.bp = [o.x, o.z, o.r, ...(o.a ? [o.a] : [])]; return true; },
  /* o que perde o piso (nos andares de cima) ou a parede quando a casa fica como em K. [{ k, n nome, x, z, a andar, id (0: o primeiro baú), desce: não vira item, vai inteiro para baixo }] */
  semLugar(H, il, K) {
    const l = [], cai = (x, z, a) => !!a && M.pisoDe(il.pc, x, z, a) !== null && M.pisoDe(K, x, z, a) === null, preso = !!this.arrombado(il), bp = bauDe(H);
    if (bp && cai(bp[0], bp[1], bp[3])) l.push({ k: 'bau2', n: 'baú', x: bp[0], z: bp[1], a: bp[3], id: 0, desce: preso || !vazioB(H, 0) });
    for (const k in H.mv || {}) { const m = H.mv[k]; if (Array.isArray(m) && cai(m[0], m[1], m[3])) l.push({ k, n: ((M.OBRAS[k] || {}).n || k).toLowerCase(), x: m[0], z: m[1], a: m[3], desce: true }); }
    for (const o of H.co || []) {
      const T = M.COISAS[o.k]; if (!T || !(T.par ? M.paredeDe(il.pc, o) && !M.paredeDe(K, o) : cai(o.x, o.z, o.a))) continue;
      l.push({ k: o.k, n: nomeM(o.k), x: o.x, z: o.z, a: o.a | 0, id: o.id, desce: !M.MOVI.includes(o.k) || o.k === 'bau2' && (preso || !vazioB(H, o.id)) || !!T.of && (!this.ofVazia(H, o.id) || !this.fogoVazio(H, o.id)) });
    } return l;
  },
  avisaCai(l) { const s = l.filter(o => !o.desce).map(o => o.n), d = l.filter(o => o.desce).map(o => o.n); return [s.length ? 'Vai cair no chão: ' + lista(s) : 'Vai descer: ' + lista(d), (s.length && d.length ? 'Desce inteiro, com o que tem dentro: ' + lista(d) + '. ' : '') + 'Toque de novo para remover.']; },
  tiraMoveis(H, l) {
    const fora = new Set(l.filter(o => !o.desce && o.id).map(o => o.id)); if (fora.size) H.co = H.co.filter(o => !fora.has(o.id)); for (const id of fora) { if (H.of) delete H.of[id]; if (H.fgs) delete H.fgs[id]; }
    if (l.some(o => !o.desce && o.id === 0)) this.tiraBau1(H);
  },
  // depois de a casa mudar: cada móvel cai no andar que ainda tem piso, embaixo de onde estava. Os que caem juntos fazem um monte só
  caemNoChao(j, il, l) {
    for (const o of l) {
      if (o.desce) continue; const a = o.a ? M.andarFica(il.pc, o.x, o.z, o.a) : 0, x = il.x + o.x, z = il.z + o.z, h = (a ? M.pisoDe(il.pc, o.x, o.z, a) : max(M.altM(il.m, o.x, o.z), M.pisoDe(il.pc, o.x, o.z) ?? -99)) - (il.sink || 0);
      let b = this.bolsas.find(b => b.s && !b.cx && hypot(b.x - x, b.z - z) < 1.6 && abs((b.h ?? h) - h) < 1); if (!b) { b = { id: this.prox++, x, z, h, itens: vazio(), n: '', s: 1, de: j.conta.id, ate: 0 }; this.poeNoChao(b); }
      this.derruba(j, { ['m_' + o.k]: 1 }, b);
    } this.mandaCo(il); this.mudou(j, true); this.jogo.contas.suja(il.conta);
  }
};
