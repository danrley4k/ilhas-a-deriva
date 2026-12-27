'use strict';
/* jogo de teste do dono: ele começa do zero e depois volta ao progresso de antes (painel /admin, aba Mais).
   A conta dele nunca é mexida. O que existe é outra conta, nova, ligada a ela: D.testa = número da conta de teste, T.doDono = número da conta do dono. Enquanto D.testa existir, entrar com a conta do dono abre a de teste (server.js, oi).
   Enquanto ele testa, a ilha dele fica no mar como a de quem saiu do jogo, com escudo (D.esA guarda o escudo que havia). Ao voltar, a conta de teste é apagada.
   A conta de teste abre o /admin, mas não constrói de graça: joga como qualquer um. Não aparece no ranking e ninguém mora junto com ela */
const { hypot } = Math, manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); }, ESCUDO = 30 * 864e5;
const Contas = {
  // a conta que abre quando o dono entra: a de teste, se houver
  testeDe(c) { return (c && c.testa && this.m.get(c.testa)) || null; },
  criaTeste(D) {
    const n = D.n.slice(0, 8).trim() + ' teste', [t] = this.cria(this.livre(n) ? n : this.sugere(n)[0] || n); t.doDono = D.id; t.fem = D.fem || 0; if (D.vis) t.vis = [...D.vis]; D.testa = t.id; D.nt = t.n; this.suja(t); this.suja(D); return t;
  },
  // tira a conta de teste do jogo e do disco, e de tudo o que falava dela
  apagaTeste(t) {
    if (!t || !t.doDono) return; const D = this.m.get(t.doDono); if (D && D.testa === t.id) { delete D.testa; this.suja(D); }
    for (const a of this.m.values()) if (a !== t && (a.am[t.id] || a.nao[t.id] || a.ped.includes(t.id))) { delete a.am[t.id]; delete a.nao[t.id]; a.ped = a.ped.filter(i => i !== t.id); this.suja(a); }
    for (const [k, c] of this.porNome) if (c === t) this.porNome.delete(k); this.m.delete(t.id); this.sujas.delete(t); try { require('fs').unlinkSync(require('path').join(this.dir, t.id + '.json')); } catch (e) { if (e.code !== 'ENOENT') console.error('não apagou a conta de teste', e.code); }
  },
};
const Jogo = {
  // sai do jogo guardando tudo: a mochila vai com ele, e o barco fica na vaga. Depois a página entra de novo sozinha
  saiGuardado(j) { const c = j.conta; if (c.gr) this.deixa(c); this.sai(j); c.volta = null; const l = c.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); j.conta = null; j.mar = null; return () => manda(j, { t: 'rl' }); },
  podeTrocar(j) { if (!j.mar) return false; if (j.tom) { manda(j, { t: 'av', a: 'Espere se levantar', b: '' }); return false; } return true; },
  // a ilha de teste sai do mar; quem estiver nela fica na água, como quando uma ilha do tesouro afunda
  tiraTeste(t) { if (t.lugar) { const L = t.lugar; L.mar.salvaGado(t); L.mar.tiraCasa(L.i); } this.contas.apagaTeste(t); },
  doZero(j) {
    if (!this.podeTrocar(j)) return; const c = j.conta, D = c.doDono ? this.contas.m.get(c.doDono) : c; if (!D) return; const rl = this.saiGuardado(j), velho = this.contas.testeDe(D); if (velho) this.tiraTeste(velho);
    if (!D.mora && D.esA === undefined) { D.esA = D.escudo || 0; D.escudo = Date.now() + ESCUDO; const l = D.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } this.contas.criaTeste(D); this.contas.grava(); rl();
  },
  voltaDoTeste(j) {
    const t = j.conta, D = t.doDono && this.contas.m.get(t.doDono); if (!D || !this.podeTrocar(j)) return; const rl = this.saiGuardado(j); this.tiraTeste(t); if (D.esA !== undefined) { if (!D.mora) D.escudo = D.esA; delete D.esA; const l = D.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } this.contas.suja(D); this.contas.grava(); rl();
  },
};
module.exports = { Contas, Jogo };
