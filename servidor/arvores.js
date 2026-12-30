'use strict';
/* árvores plantadas pela pessoa. Com a pá, cada árvore dá uma muda de tempos em tempos; a muda fica em c.sem (junto das sementes, não se perde na morte) e é plantada em um buraco raso na própria ilha (plantaMuda, em cavar.js).
   c.pm = [{ k (qual árvore, em M.MUDA), x, z, r, s (tamanho), ate (quando fica do tamanho certo), w (1: já regada), c (cortada: não volta mais, some do lugar) }]. É da ilha: quem mora junto usa a mesma.
   Elas entram no fim de il.m.plantas (M.arvoredo), então cortar, crescer de novo, bater e desviar funcionam como nas outras. A posição delas na lista muda quando a ilha cresce ou uma é tirada: arvores() refaz tudo e guarda o estado de cada uma.
   HORTA=vezes mais rápido, no ambiente, é para testar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { hypot, random, max, ceil, round } = Math, r2 = v => round(v * 100) / 100, RAPIDO = +process.env.HORTA || 1;
const { mascara, bauDe } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };

module.exports = {
  // o que vai na receita da ilha: [qual, x, z, giro, tamanho, segundos que faltam, já regada]
  fotoArv(c, ag = Date.now()) { const N = Object.keys(M.MUDA); return c.pm && c.pm.length ? c.pm.map(o => [N.indexOf(o.k), o.x, o.z, o.r, o.s, max(0, ceil((o.ate - ag) / 1000)), o.w ? 1 : 0]) : undefined; },
  // monta (ou refaz) as plantas da ilha de alguém, sem perder o que já estava cortado
  arvores(il) {
    const c = il.conta, ag = Date.now(), st = new Map(), hp = il.hp || []; if (il.m && il.volta) il.m.plantas.forEach((p, n) => st.set(p.o || n, [hp[n], il.volta.get(n)]));
    c.pm = (c.pm || []).filter(o => o && M.MUDA[o.k] && !(o.c > ag + 1e10)); const b = M.grande(c.molde, c.tam | 0); il.m = c.pm.length ? M.arvoredo(b, c.pm) : b; il.hp = []; il.volta = new Map();
    il.m.plantas.forEach((p, n) => { const s = st.get(p.o || n), T = M.TIPOS[p.tipo].hp; il.hp[n] = s && s[0] !== undefined ? s[0] : T; if (s && s[1] !== undefined) il.volta.set(n, s[1]); else if (!s && p.o && p.o.c > ag) { il.hp[n] = 0; il.volta.set(n, (p.o.c - ag) / 1000); } });
    for (const k in c.cortes) if (!(k < b.plantas.length)) delete c.cortes[k];
  },
  // a planta n foi cortada e volta em seg segundos (0: já voltou). Fica guardado na conta
  marcaCorte(il, n, seg) { const c = il.conta; if (!c) return; const o = il.m.plantas[n].o; if (o) { if (seg) o.c = Date.now() + seg * 1000; else delete o.c; } else if (seg) c.cortes[n] = Date.now() + seg * 1000; else delete c.cortes[n]; if (seg) this.jogo.contas.suja(c); },
  mudouArv(il) { this.arvores(il); this.jogo.contas.suja(il.conta); this.avisaIlha(il); },
  // planta a muda k em (x, z) da ilha, contado do meio dela. Devolve true se deu
  poeMuda(j, il, k, x, z) {
    const c = j.conta, nao = (a, b = '') => { manda(j, { t: 'av', a, b }); return false; }; if (!(c.sem && c.sem[k] > 0)) return nao('Você não tem esta muda', 'Use a pá em uma árvore.'); const T = Object.keys(M.COISAS).find(n => M.COISAS[n].muda === k), ag = Date.now();
    const e = this.regraO(c, () => M.podeCoisa(il.m, il.pc, n => il.hp[n] > 0, M.presentes(c.mv, mascara(c), c.co), bauDe(c), c.co, T, x, z, 0, undefined, 0, this.jogo.gente(c).length)).e; if (e) return nao(e);
    const [a, b] = M.MUDA[k].e; c.sem[k]--; c.pm = c.pm || []; c.pm.push({ k, x: r2(x), z: r2(z), r: r2(random() * 6.28), s: r2(a + random() * (b - a)), ate: ag + M.MUDA[k].T * 1000 / RAPIDO }); this.mudouArv(il); this.xp(c, 2); this.mudou(j); manda(j, { t: 'cv', k: 'plantou', x: r2(il.x + x), z: r2(il.z + z) }); return true;
  },
  // rega as mudas que ainda crescem perto da pessoa: o que falta passa na metade do tempo. Uma vez por muda. Devolve quantas
  regaMudas(j, il) { const ag = Date.now(); let n = 0; for (const o of il.conta.pm || []) if (!o.w && o.ate > ag && hypot(j.x - il.x - o.x, j.z - il.z - o.z) < 4.5) { o.w = 1; o.ate = ag + (o.ate - ag) / 2; n++; } if (n) { this.jogo.contas.suja(il.conta); this.avisaIlha(il); } return n; },
  // a pá em uma árvore: { i: ilha, n: planta }. A árvore dá uma muda e continua em pé, também a plantada. Só a plantada que ainda cresce sai do lugar e volta a ser muda
  tiraMuda(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), il = Number.isInteger(d.i) && this.ils[d.i]; if (j.modo !== 0 || !c.feitos.pa || ag - j.golpe < 900 || !il || !il.m || !Number.isInteger(d.n) || !il.m.plantas[d.n]) return;
    const p = il.m.plantas[d.n], T = M.MUDA[p.tipo], dona = il.conta; if (hypot(j.x - il.x - p.x, j.z - il.z - p.z) > p.r + 3.4) return; if (!T) return nao('Desta árvore não sai muda');
    if (dona && dona !== c.dc && (p.o || !this.jogo.noGrupo(c, dona))) return nao('Esta árvore é de ' + dona.n); if (!p.o && il.hp[d.n] <= 0) return; j.golpe = ag;
    if (p.o && il.hp[d.n] <= 0) return nao('Só sobrou o toco', 'Ele some sozinho.');
    if (p.o && p.o.ate > ag) { this.gasta(j, 'pa'); dona.pm.splice(p.pm, 1); this.mudouArv(il); this.daSemente(j, p.tipo); return manda(j, { t: 'cv', k: 'muda', n: 1, x: il.x + p.x, z: il.z + p.z }); }
    il.mz = il.mz || new Map(); const ch = p.o || d.n, f = il.mz.get(ch); if (f > ag) { nao('Você já mexeu nesta árvore', `Tente outra, ou volte em ${M.tempoM(f - ag)}.`); j.golpe = 0; return this.cava(j, d); }      // cava a terra do lado, como em qualquer lugar
    il.mz.set(ch, ag + M.MUDA_V * 1000 / RAPIDO); this.gasta(j, 'pa');
    if (c.jm && random() >= M.MUDA_S[p.tipo]) { manda(j, { t: 'cv', x: il.x + p.x, z: il.z + p.z }); return nao('Não saiu muda desta vez', 'Tente em outra árvore.'); }      // a primeira muda da pessoa sai sempre
    this.daSemente(j, p.tipo); manda(j, { t: 'cv', k: 'muda', n: 1, x: il.x + p.x, z: il.z + p.z }); if (!c.jm) { c.jm = 1; nao('Muda de ' + T.o, 'Ela está na mochila: toque nela para escolher onde plantar na sua ilha.'); }
  }
};
