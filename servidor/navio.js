'use strict';
/* Navio Mercante: de tempos em tempos ele chega, ancora no meio do mar (M.NAVIO) e fica alguns minutos. É um lugar seguro: em volta dele ninguém ataca ninguém e os tubarões não chegam.
   this.nv = { f (0 longe, 1 chegando, 2 ancorado, 3 indo embora), ate (quando a fase acaba, em ms), id (a visita) }. Na conta, c.loj = { v (visita), s (moedas que já recebeu vendendo), p (Pós que já comprou) }.
   A tripulação só existe na tela (navio.js, em public). NAVIO=segundos, no ambiente, é para testar: ele chega depois desse tempo e viaja em 6 segundos.
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, max, min, round, abs } = Math, N = M.NAVIO, TESTE = +process.env.NAVIO || 0;
const { cabe, maxV } = require('./contas.js'), { cabeSem } = require('./eqbase.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const dura = f => 1000 * (TESTE ? [TESTE, 6, +process.env.NAVIO_FICA || N.T.fica, 6][f] : [N.T.fora, N.T.chega, N.T.fica, N.T.sai][f]);

module.exports = {
  fotoNavio() { const n = this.nv; return { f: n.f, r: max(0, round((n.ate - Date.now()) / 100) / 10), T: dura(n.f) / 1000 }; },
  // uma vez por segundo
  passaNavio(ag) {
    const n = this.nv; if (TESTE && !n.f && n.ate - ag > TESTE * 1000) n.ate = ag + TESTE * 1000; if (ag < n.ate) return; if (!n.f && !this.js.size) { n.ate = ag + 20e3; return; }      // sem ninguém no mar, ele espera
    n.f = (n.f + 1) % 4; n.ate = ag + dura(n.f); if (n.f === 1) n.id = ag; this.todos({ t: 'nv', ...this.fotoNavio() }); for (const j of this.js.values()) j.sujo = true;
  },
  // altura do convés ou do cais dele, ou null. Só com ele ancorado
  pisoN(x, z) { if (this.nv.f !== 2 || abs(x - N.x) > 40 || abs(z - N.z) > 40) return null; return M.pisoNavio(...M.noNavio(x, z)); },
  seguro(x, z) { return this.nv.f > 0 && hypot(x - N.x, z - N.z) < N.zona; },
  aBordo(j) { return j.modo === 0 && this.pisoN(j.x, j.z) !== null; },
  /* ── loja ── */
  daVisita(c) { if (!c.loj || c.loj.v !== this.nv.id) c.loj = { v: this.nv.id, s: 0, p: 0 }; return c.loj; },
  fotoLoja(c) { const l = c.loj && c.loj.v === this.nv.id ? c.loj : null; return l ? [l.s, l.p] : [0, 0]; },
  compra(j, k, aba) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!this.aBordo(j)) return; let q = null; const sem = aba === 'sem'; for (const a of sem ? ['sem'] : ['mat', 'com', 'rar']) q = q || M.LOJA[a].l.find(o => o[0] === k); if (!q) return; const [, n, preco] = q, l = this.daVisita(c);
    if ((c.moedas | 0) < preco) return nao('Faltam moedas', 'Faça missões ou venda alguma coisa.');
    if (sem) { if (cabeSem(c, k) < n) return nao('Mochila cheia', 'Libere espaço e tente de novo.'); this.daSemente(j, k, n); }
    else if (k === 'banquete') { const b = c.corpo; if (b.v >= maxV(c) && b.f > 97 && b.s > 97) return nao('Você já está satisfeito'); b.v = maxV(c); b.f = b.s = 100; j.ven = 0; this.mostraCorpo(j); this.vidaMudou(j); }
    else if (k === 'flecha') { if (!c.feitos.arco) return nao('Você não tem arco'); if (c.fl + n > M.FLECHA.max) return nao('Aljava cheia', `Cabem ${M.FLECHA.max} flechas.`); c.fl += n; }
    else if (k === 'po') { if (l.p >= M.LIM) return nao('Acabou o Pó de Estrela', 'Chega mais na próxima visita.'); l.p++; this.acha(j, 'po', n); }
    else { if (cabe(c, k) < n) return nao('Mochila cheia', 'Libere espaço e tente de novo.'); c.inv[k] += n; }
    c.moedas -= preco; manda(j, { t: 'lj', k, n, p: preco, s: sem ? 1 : undefined }); this.mudou(j);
  },
  vende(j, k) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!this.aBordo(j)) return; const q = M.LOJA.ven.l.find(o => o[0] === k); if (!q) return; const [, n, paga] = q, l = this.daVisita(c);
    if (c.inv[k] < n) return nao('Não dá para vender', 'Só vale o que está na mochila.'); if (l.s + paga > M.TETO) return nao('Seu Anzol já comprou bastante de você', 'Ele compra mais na próxima visita.');
    c.inv[k] -= n; c.moedas = (c.moedas | 0) + paga; l.s += paga; if (!M.ITENS.some(i => c.inv[i] > 0)) c.comSaque = false; manda(j, { t: 'lj', k, n: -n, p: paga }); this.mudou(j);
  }
};
