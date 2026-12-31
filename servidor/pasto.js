'use strict';
/* pasto (30/12, pedido do dono): cada animal da ilha de alguém tem a sua fome (a.f), a sua sede (a.s) e a sua vida (a.vd), de 0 a 100. Comem a grama em volta, e o chão vira terra; bebem das poças da chuva (as que o chão já desenhava) e do cocho.
   Conta também com o dono fora do jogo: ao pôr a ilha no mar, gadoDeCasa refaz o tempo que passou (alcanca). Sem comer ou beber, 3 h até zerar e mais 3 h até morrer (M.PASTO); com muitos animais, ou no calor, mais rápido.
   c.so = { t (até quando foi contado), g: { quadrado: quanto resta de grama, de 0 a 1; quem está cheio não aparece }, l: quanto as poças da chuva estão cheias, de 0 a 1, m: [[x, z, quando]…] a terra molhada com o balde }. É da ilha (ILHA, em morar.js).
   A grama só volta com água: a da chuva, ou a do balde (jogaBalde), que se enche no tanque de chuva. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { hypot, floor, max, min, random, round, ceil, sin, cos } = Math, r2 = v => round(v * 100) / 100, P = M.PASTO, RAPIDO = +process.env.PASTO || 1;      // PASTO=vezes mais rápido, no ambiente, é para testar
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const cheio_ = (n, [a, k, m]) => min(m, 1 + max(0, n - a) * k);
const VIGOR = Date.parse('2026-12-30T17:10:00-03:00');      // o que passou antes desta hora, quando a fome ficou mais rápida (12 h viraram 6 h), conta no ritmo antigo: ninguém perde bicho pelo tempo de antes
const PASSO = 240, LIMITE = 3 * 864e5;      // de fora do jogo, a conta anda de 4 em 4 minutos, e no máximo 3 dias

module.exports = {
  soloDe(c, ag = Date.now()) { const s = c.so || (c.so = { t: ag, g: {} }); if (!(s.t > 0)) s.t = ag; s.g = s.g || {}; if (s.p) { s.l = max(0, ...s.p); delete s.p; } if (!(s.l >= 0)) s.l = 0; s.m = s.m || []; return s; },
  // o que vai para a página: c: [[quadrado, grama]…], l: o nível das poças, m: [[x, z, quanto está molhada]…], r: [comida, água] do cocho
  fotoPasto(il) { const s = il.conta && il.conta.so; if (!s) return undefined; const ag = Date.now(); return { c: Object.entries(s.g).filter(([, v]) => v < .95).map(([k, v]) => [+k, round(v * 20) / 20]), l: round((s.l || 0) * 20) / 20, m: (s.m || []).map(([x, z, t]) => [x, z, round(max(0, 1 - (ag - t) * RAPIDO / 1000 / P.secaA) * 10) / 10]).filter(q => q[2] > 0), r: il.conta.feitos.cocho && il.conta.rac ? [floor(il.conta.rac.c), floor(il.conta.rac.a)] : undefined }; },
  // todo mundo que vê a ilha recebe o pasto e o que tem no cocho, se mudou
  mandaPasto(il) { this.soloDe(il.conta); const f = JSON.stringify(this.fotoPasto(il)); if (f !== il.paS) { il.paS = f; this.quemVe(il.i, { t: 'pst', i: il.i, s: JSON.parse(f) }); } },
  naCobertaP(il, x, z) { return !!(il.pc && il.pc.size && M.pisoDe(il.pc, x, z) !== null); },
  // o quadrado serve de pasto? Em terra firme e fora da casa
  temGrama(il, k) { const [x, z] = M.celPasto(k); return M.altM(il.m, x, z) > .8 && !this.naEstrada(il.conta, x, z) && !(il.pc && il.pc.size && M.pisoDe(il.pc, x, z) !== null); },
  // passa dt segundos para os animais l (posições no mar) da ilha il. em: a hora (ms) do meio do pedaço. Devolve quem morreu
  pasta(il, l, dt, em, vivo) {
    const c = il.conta, s = this.soloDe(c), g = s.g, chu = M.chuvaEm(em / 1000), cal_ = M.calorEm(em / 1000), q = dt * RAPIDO, Q = c.co ? this.curral(il) : null, em_ = (x, z) => Q ? Q.em(x, z) : 0, tq = (c.co || []).filter(o => M.COISAS[o.k] && M.COISAS[o.k].beb), r = c.feitos.cocho ? c.rac || (c.rac = { c: 0, a: 0 }) : null, lc = r && M.lugarDe(c.mv, 'cocho'), dc = lc ? em_(lc[0], lc[1]) : 0, morreu = [];
    const mt = em < VIGOR ? .5 : cheio_(l.length, P.muitos);      // muitos animais juntos: a fome e a sede baixam mais rápido
    // a água: a chuva enche as poças e o lado da água do cocho e faz a grama crescer; sem chuva, as poças secam
    s.l = max(0, min(1, s.l + (chu > .05 ? q * chu / P.enche : -q * (1 + 2 * cal_) / P.seca))); if (r && chu > .05) r.a = min(M.COCHO.cabe, r.a + q * chu / P.cocho * M.COCHO.cabe);
    for (const k in g) { let v = g[k]; if (chu > .05) v += q * chu / P.volta; if (tq.length) { const [x, z] = M.celPasto(k), o = tq.find(o => o.g > .08 && hypot(o.x - x, o.z - z) < (M.COISAS[o.k].rg || 0) + 1.5); if (o) { const n = min(1 - v, q / P.rega); if (n > 0) { v += n; o.g = max(0, o.g - n / 30); } } } if (v >= .995) delete g[k]; else g[k] = v; }
    for (const a of l) {
      const x = a.x - il.x, z = a.z - il.z, den = em_(x, z), cal = den && this.nvCurral(il, den) >= M.CUR.sombra ? 0 : cal_; a.f = max(0, a.f - q / P.fome * 100 * mt * (1 + .5 * cal)); a.s = max(0, a.s - q / P.fome * 100 * mt * (1 + cal));
      if (a.f < 80) {
        const falta = 100 - a.f; if (r && r.c >= 1 && dc === den && (den || hypot(lc[0] - x, lc[1] - z) < 30)) { const n = min(falta / P.racao, r.c, vivo ? 1 : 99); a.f += n * P.racao; r.c -= n; }
        else { let m = -1, mv = .12; for (let i = 0; i < 6; i++) { const R = vivo ? i ? 2.6 : 0 : 10, X = x + (random() * 2 - 1) * R, Z = z + (random() * 2 - 1) * R; if (den && em_(X, Z) !== den || !den && em_(X, Z)) continue; const k = M.quadPasto(X, Z), v = g[k] ?? 1; if (v > mv && this.temGrama(il, k)) { mv = v; m = k; } } if (m >= 0) { const n = min(mv - .1, falta / P.cheia, vivo ? .1 : 1); g[m] = mv - n; a.f += n * P.cheia; } }
      }
      if (a.s < 80) {
        const falta = 100 - a.s, n = min(falta / P.racao, vivo ? 1 : 99); let o; if (r && r.a >= 1 && dc === den && (den || hypot(lc[0] - x, lc[1] - z) < 30)) { const b = min(n, r.a); r.a -= b; a.s += b * P.racao; }
        else if (o = tq.find(o => o.g > .04 && em_(o.x, o.z) === den && hypot(o.x - x, o.z - z) < 25)) { const b = min(n, o.g * P.tanque); o.g -= b / P.tanque; a.s += b * P.racao; }
        else if (s.l > .05 && !this.naCobertaP(il, x, z)) { const b = min(n, s.l * P.poca); s.l -= b / P.poca; a.s += b * P.racao; }
      }
      a.f = min(100, a.f); a.s = min(100, a.s); if (a.f <= 0 || a.s <= 0) { a.vd -= q / P.vida * 100 * mt * (1 + .5 * cal); a.p = min(Date.now(), a.p + dt * 1000); if (a.vd <= 0) morreu.push(a); } else if (a.f > 25 && a.s > 25) a.vd = min(100, a.vd + q / P.sara * 100);
    }
    return morreu;
  },
  /* a árvore plantada (c.pm): enquanto cresce precisa de sol, de água (o.h: quanto a terra dela está molhada, de 0 a 1) e de solo bom (o quadrado de grama em que está, que ela mesma gasta). Faltou algo, o tempo dela para (o.ate anda junto).
     A terra molha com a chuva e com o balde. Seca de vez por M.PASTO.morreA segundos, a árvore morre, também a crescida. Devolve quantas morreram; il.pmM: algo mudou para quem vê */
  cresceArv(il, dt, em) {
    const c = il.conta, l = c.pm || []; if (!l.length) return 0; const s = this.soloDe(c), q = dt * RAPIDO, chu = M.chuvaEm(em / 1000), cal = M.calorEm(em / 1000), sol = !M.noite(em), tq = (c.co || []).filter(o => M.COISAS[o.k] && M.COISAS[o.k].beb); let mortas = 0; const mt = em < VIGOR ? .5 : cheio_(l.length, P.mata);
    for (const o of l) {
      if (o.c > em) continue; if (!(o.h >= 0)) o.h = 1; const era = o.h > .3, t = tq.find(t => t.g > .08 && hypot(t.x - o.x, t.z - o.z) < M.COISAS[t.k].rg + 1.5); if (chu > .05) o.h = min(1, o.h + q * chu / P.molha); else if (t) { if (o.h < .6) { o.h = 1; t.g = max(0, t.g - 1 / 60); } } else o.h = max(0, o.h - q * (1 + cal) * mt / P.secaA);
      const k = M.quadPasto(o.x, o.z), v = s.g[k] ?? 1; let falta = 0; if (o.ate > em) { falta = o.h <= 0 ? 1 : !sol ? 2 : v < .12 ? 3 : 0; if (falta) o.ate += dt * 1000; else s.g[k] = max(.02, v - q / P.arvore); } if ((o.fa | 0) !== falta || era !== o.h > .3) il.pmM = true; o.fa = falta;
      if (o.h <= 0) { o.sc = (o.sc || 0) + q * (1 + cal) * mt; if (o.sc > P.morreA) { o.c = em + M.NUNCA * 1000; mortas++; } } else o.sc = 0;
    }
    if (mortas) il.tocos = Date.now(); return mortas;
  },
  // o balde cheio, jogado onde a pessoa está: perto do cocho enche o lado da água; senão molha a grama, a horta e as árvores em volta. Na ilha dela, de amigo ou do grupo; fora disso a água só cai no chão
  jogaBalde(j) {
    if (!j.bal || j.modo !== 0) return; j.bal = 0; if (j.d) { this.poeTxt(j); j.mudou = true; } const c = j.conta, il = this.ils.find(o => o.conta && o.m && hypot(j.x - o.x, j.z - o.z) < o.m.r * 1.3), o = il && il.conta, meu = o && (o === c.dc || this.jogo.contas.saoAmigos(c, o) || this.jogo.noGrupo(c, o)); let co = 0;
    if (meu) {
      const yw = Number.isFinite(j.yaw) ? j.yaw : 0, x = j.x - il.x + sin(yw) * .9, z = j.z - il.z + cos(yw) * .9, l = o.feitos.cocho && M.lugarDe(o.mv, 'cocho'), s = this.soloDe(o), ag = Date.now();
      if (l && hypot(l[0] - x, l[1] - z) < 4) { const r = o.rac || (o.rac = { c: 0, a: 0 }); r.a = min(M.COCHO.cabe, r.a + P.balde); co = 1; for (const q of this.jogo.gente(o)) if (q.j) this.mudou(q.j); this.mudou(j); this.mandaPasto(il); }
      else { s.m = s.m.filter(q => (ag - q[2]) * RAPIDO < P.secaA * 1000 && hypot(q[0] - x, q[1] - z) > 1.2); s.m.push([round(x * 10) / 10, round(z * 10) / 10, ag]); if (s.m.length > 40) s.m.shift(); for (const k in s.g) { const [X, Z] = M.celPasto(k); if (hypot(X - x, Z - z) < P.raio + 1) { s.g[k] += .5; if (s.g[k] >= .995) delete s.g[k]; } } let n = 0; for (const q of o.pm || []) if (hypot(q.x - x, q.z - z) < P.raio + 1.3 && !(q.c > ag)) { q.h = 1; q.sc = 0; n++; } if (n) this.avisaIlha(il); if (this.regaTerra(j, il)) this.mandaCo(il); il.paP = 0; }
      this.jogo.contas.suja(o);
    }
    manda(j, { t: 'bal', v: 0, co });
  },
  comNecessidade(a) { for (const k of ['f', 's', 'vd']) if (!(a[k] >= 0)) a[k] = 100; return a; },
  // a ilha acabou de voltar ao mar: passa o tempo em que ela ficou guardada
  alcanca(il) {
    const c = il.conta, ag = Date.now(), s = this.soloDe(c, ag); let l = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && !a.mas).map(a => this.comNecessidade(a)); const mortos = {}; let t = max(s.t, ag - LIMITE);
    let secas = 0; for (; t < ag - 1000; t += PASSO * 1000) { const dt = min(PASSO, (ag - t) / 1000); secas += this.cresceArv(il, dt, t + dt * 500); for (const a of this.pasta(il, l, dt, t + dt * 500, false)) { l = l.filter(o => o !== a); this.gado.splice(this.gado.indexOf(a), 1); mortos[a.k] = (mortos[a.k] || 0) + 1; } }
    s.t = ag; const n = Object.values(mortos).reduce((a, b) => a + b, 0); il.pmM = false; if (!n && !secas) return; this.salvaGado(c); for (const o of this.jogo.gente(c)) { o.recados.push({ fm: Object.entries(mortos).map(([k, n]) => [+k, n]), sa: secas || undefined, em: ag }); if (o.recados.length > 10) o.recados.shift(); } this.jogo.contas.suja(c);
  },
  // com a ilha no mar, de 10 em 10 segundos (Mar.lento)
  passoPasto(ag) {
    for (const il of this.ils) {
      const c = il.conta; if (!c || !il.m || ag < (il.paP || 0)) continue; il.paP = ag + 10e3; const s = this.soloDe(c, ag), dt = min(60, (ag - s.t) / 1000); s.t = ag; const l = this.gado.filter(a => a.dono === c.id && a.i === il.i && !a.jp && !a.mas).map(a => this.comNecessidade(a)), r = c.rac && [ceil(c.rac.c), ceil(c.rac.a)];
      if (!l.length && !Object.keys(s.g).length && !(s.l > 0) && !s.m.length && !(M.chuvaEm(ag / 1000) > 0) && !(c.pm || []).length) continue; const quem = this.jogo.gente(c).filter(o => o.j), secas = this.cresceArv(il, dt, ag); if (secas) for (const o of quem) manda(o.j, { t: 'av', a: secas > 1 ? secas + ' árvores secaram' : 'Uma árvore secou', b: 'Encha o balde no tanque de chuva e jogue nelas.', al: 1 });
      if (il.pmM && ag > (il.pmA || 0)) { il.pmM = false; il.pmA = ag + 20e3; this.avisaIlha(il); }
      for (const a of this.pasta(il, l, dt, ag, true)) { const g = M.GADO[a.k], de = a.s <= 0 ? 'sede' : 'fome'; this.gado.splice(this.gado.indexOf(a), 1); const m = JSON.stringify({ t: 'gm', id: a.id }); for (const j of this.js.values()) if (hypot(j.x - a.x, j.z - a.z) < 125) manda(j, m); this.salvaGado(c); for (const o of quem) manda(o.j, { t: 'av', a: `${g.o === 'a' ? 'Uma' : 'Um'} ${g.n} morreu de ${de}`, b: 'Ponha comida e água no cocho, ou deixe mais espaço de grama.', al: 1 }); if (!quem.length) { c.recados.push({ fm: [[a.k, 1]], em: ag }); if (c.recados.length > 10) c.recados.shift(); } }
      this.jogo.contas.suja(c); if (r && (ceil(c.rac.c) !== r[0] || ceil(c.rac.a) !== r[1])) for (const o of quem) this.mudou(o.j);
      const fo = l.filter(a => a.f < 20).length, se = l.filter(a => a.s < 20).length; if ((fo || se) && ag > (il.avF || 0) && quem.length) { il.avF = ag + 900e3; for (const o of quem) manda(o.j, { t: 'av', a: 'Seus animais precisam de você', b: [fo && `${fo} com fome`, se && `${se} com sede`].filter(Boolean).join(' e ') + '. Olhe o cocho e a grama.', al: 1 }); }
      this.mandaPasto(il);
    }
  },
  // fome, sede e vida em um número só, de 5 em 5: vai no fim da linha do animal
  // o mesmo, de 1 em 1%: f + 101 s + 10201 vd
  finoG(a) { const v = k => ceil(max(0, min(100, a[k] ?? 100))); return v('f') + 101 * v('s') + 10201 * v('vd'); },
  estadoG(a) { const v = k => ceil(max(0, min(100, a[k] ?? 100)) / 5); return v('f') + 21 * v('s') + 441 * v('vd'); }
};
