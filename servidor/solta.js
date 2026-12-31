'use strict';
/* jangada montada em qualquer praia (pedido do dono, 26/12): 20 madeiras e 8 fibras, na beira do mar.
   Quem não tem barco pronto fica com ela salva, no lugar 1; com o cais PORTOS.barco2 e o 2º lugar vazio, ela é a 2ª salva. Fora disso é uma jangada solta: de quem pegar o leme.
   Solta: jogo.soltas = Map id -> S { id, so: 1, mar, x, z, y (rumo), k (cor), de (quem montou), t (último uso), uso (a conta que está com ela), bu: 0, barcos: [nada, { n, e, p, jv }] }. S tem o formato de um dono de barco: quem a usa está com um barco emprestado (c.emp = { d: id, i: 1, so: 1, n, bj }, em nau.js), e o próprio espera na vaga. O baú do barco próprio fica guardado em c.emp.bj.
   Quem sai de perto (LARGA metros, fora do convés) a deixa livre. Afundou: some. Sem uso, some depois de VIVE. Vai junto na foto do mar (Mar.foto). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { empresta, devolve, poeEb, codigoB } = require('./nau.js'), { vazio, corDe, mascara } = require('./contas.js');
const { hypot, sin, cos, abs, max, PI } = Math, r2 = v => Math.round(v * 100) / 100, manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const LARGA = 9, VIVE = 40 * 60e3, POR_MAR = 24, POR_GENTE = 2, CUSTO = { madeira: M.TRONCOS, fibra: M.AMARRA };
const reg = jogo => jogo.soltas || (jogo.soltas = new Map()); let nS = 0;
const nova = (jogo, o) => { const S = { id: o.id || 's' + Date.now().toString(36) + (++nS), so: 1, mar: o.mar, x: o.x, z: o.z, y: o.y, k: o.k | 0, de: o.de, t: o.t || Date.now(), av: o.av, uso: null, bu: 0, barcos: [null, o.b || { n: max(1, o.n | 0), e: {}, p: {} }] }; if (o.jv !== undefined) S.barcos[1].jv = o.jv; if (o.pi) S.barcos[1].pi = 1; reg(jogo).set(S.id, S); return S; };
// quem emprestou o barco que c está usando: outro morador, ou uma jangada solta
const donoE = (jogo, c) => c.emp ? c.emp.so ? reg(jogo).get(c.emp.d) : jogo.contas.m.get(c.emp.d) : null;
// o empréstimo acaba, sem mexer na tela de ninguém. A jangada solta fica livre onde estava
function fimE(jogo, c, quebrou) {
  const D = donoE(jogo, c), so = c.emp && c.emp.so; devolve(c, D, quebrou && !so); jogo.contas.suja(c); if (!D) return null; if (!so) { jogo.contas.suja(D); return D; }
  D.uso = null; D.t = Date.now(); if (quebrou) reg(jogo).delete(D.id); const m = jogo.mares && jogo.mares.get(D.mar); if (m && m.mandaSoltas) m.mandaSoltas(); return D;
}
const Mar = {
  donoE(c) { return donoE(this.jogo, c); },
  fimE(c, quebrou) { const D = fimE(this.jogo, c, quebrou); if (D && D.so && D.mar === this.id && !(this.jogo.mares && this.jogo.mares.get(this.id) === this)) this.mandaSoltas(); return D; },
  soltasAqui() { const l = []; for (const S of reg(this.jogo).values()) if (S.mar === this.id && !S.uso) l.push(S); return l; },
  // as livres deste mar, para uma pessoa ou para todas
  mandaSoltas(j) { const s = JSON.stringify({ t: 'sj', l: this.soltasAqui().map(S => [S.id, r2(S.x), r2(S.z), r2(S.y), S.k, codigoB({ ...S.barcos[1], q: 0 }) & 15]) }); if (j) manda(j, s); else for (const o of this.js.values()) manda(o, s); },
  fotoSoltas() { const l = []; for (const S of reg(this.jogo).values()) if (S.mar === this.id) { const b = S.barcos[1]; l.push({ id: S.id, x: r2(S.x), z: r2(S.z), y: r2(S.y), k: S.k, de: S.de, t: S.t, av: S.av, n: b.n, pi: b.pi, jv: S.uso ? undefined : b.jv, u: S.uso ? S.uso.id : undefined }); } return l; },
  restauraSoltas(l) { for (const s of l || []) { const c = s.u && this.jogo.contas.m.get(s.u), ok = c && c.emp && c.emp.so && c.emp.d === s.id && c._eb, S = nova(this.jogo, { ...s, mar: this.id, b: ok ? c._eb : undefined }); if (ok) S.uso = c; } },
  // onde a jangada boia, saindo do ponto [x, z]: [x, z, rumo para o mar aberto]. Nada se a água está longe
  aguaPerto(x, z) {
    const pier = (X, Z) => this.ils.some(il => il.m && il.m.pier && abs(X - il.x) < 5 && Z - il.z > il.m.pier.z0 - 3 && Z - il.z < il.m.pier.z1 + 3);
    for (let d = 2.5; d <= 15; d++) for (let k = 0; k < 16; k++) {
      const a = k * PI / 8, s = sin(a), c = cos(a), X = x + s * d, Z = z + c * d; if (this.alt(X, Z) > -.8 || this.alt(X - s * 2.2, Z - c * 2.2) > -.3 || this.alt(X + s * 5, Z + c * 5) > -.9 || this.alt(X + c * 2, Z - s * 2) > -.4 || this.alt(X - c * 2, Z + s * 2) > -.4) continue;
      if (pier(X, Z) || this.noConves(X, Z) || this.noConves(X + s * 2.5, Z + c * 2.5) || this.noConves(X - s * 2.5, Z - c * 2.5)) continue; return [X, Z, a];
    } return null;
  },
  // em que lugar da conta a jangada fica salva: { i, falta: 1 é a que ainda não foi montada, ou que quebrou }. Nada: os lugares estão ocupados
  lugarB(c) { const B = c.barcos, u = c.bu | 0; if (!c.emp && !M.montado(c) && !B[u].q) return { i: u, falta: 1 }; if (M.nvCais(mascara(c)) < M.PORTOS.barco2) return null; const i = B.findIndex((b, i) => i !== u && !(b.n >= 1)); return i >= 0 ? { i } : B.length < 2 ? { i: 1 } : null; },
  // a jangada (nova, ou a solta S) passa a ser a salva do lugar v, e já é a que está em uso. Devolve o motivo de não dar, ou nada
  salvaB(j, v, S) {
    const c = j.conta, B = c.barcos, s = S ? S.barcos[1] : { n: 1 }, k = s.k !== undefined ? s.k : S && S.k, mk = b => { if (k !== undefined && k !== corDe(c)) b.k = k; else delete b.k; if (s.pi) b.pi = 1; }; if (v.falta) { B[v.i].n = max(B[v.i].n | 0, s.n); mk(B[v.i]); c.troncos = M.TRONCOS; c.amarrada = true; if (s.jv === undefined) delete c.jv; else c.jv = s.jv; require('./nau.js').sincN(c); return null; }
    const era = B[v.i]; B[v.i] = { n: s.n, e: {}, p: {} }; mk(B[v.i]); if (s.jv !== undefined) B[v.i].jv = s.jv; const p = this.trocaB(c, v.i); if (p) { if (era) B[v.i] = era; else B.splice(v.i, 1); } return p;
  },
  // pega o leme dela já na água, em [x, z], com a proa em y
  zarpa(j, x, z, y) {
    const c = j.conta; this.jogo.contas.suja(c); this.mudou(j, true); this.jogo.conta(j); j.jg = [x, z]; if (j.d) { j.d = [...j.d]; j.d[8] = r2(x); j.d[9] = r2(z); j.d[10] = r2(y); j.d[11] = 0; } manda(j, { t: 'ub', x: r2(x), z: r2(z), y, n: 0, s: 1, l: 1 }); if (j.d) { this.poeTxt(j); j.mudou = true; }
  },
  sobeSolta(j, S) {
    const c = j.conta; if (c.emp) this.fimE(c); empresta(c, S, 1); Object.assign(c.emp, { so: 1, n: S.barcos[1].n, bj: c.bj }); c.bj = vazio(); S.uso = c; S.t = Date.now(); this.mandaSoltas(); this.zarpa(j, S.x, S.z, S.y);
  },
  montaPraia(j) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.modo !== 0 || j.car || j.pl || j.tom || !c.barcos) return; if (this.noConves(j.x, j.z)) return nao('Desça para a praia antes', 'A jangada é montada na areia, na beira do mar.');
    const p = this.aguaPerto(j.x, j.z); if (!p) return nao('Vá para a beira do mar', 'A jangada precisa de água perto para boiar.'); const oc = M.temBarco(c) && this.ocupadoB(j); if (oc) return nao(...oc);
    const l = c.lugar, casa = l && l.mar === this ? this.ils[l.i] : null, em = !!casa && hypot(j.x - casa.x, j.z - casa.z) < casa.m.r * 1.35; let v = this.lugarB(c); const q = v && v.falta ? { madeira: max(0, M.TRONCOS - (c.troncos | 0)), fibra: M.AMARRA } : CUSTO;
    if (!this.paga(c, q, !em)) return nao('Falta material', `Precisa de ${q.madeira ? q.madeira + ' madeiras e ' : ''}${q.fibra} fibras${em ? '' : ' na mochila'}.`);
    if (v) { const nv = v.falta; if (!this.salvaB(j, v)) { if (nv) this.xp(c, 20); this.zarpa(j, ...p); return nao('Jangada pronta!', nv ? 'Esta é a sua, e fica salva.' : 'É a sua 2ª jangada salva: ela tem uma vaga no seu píer.'); } }
    this.limpaSoltas(c);
    this.sobeSolta(j, nova(this.jogo, { mar: this.id, x: p[0], z: p[1], y: p[2], k: corDe(c), de: c.id })); nao('Jangada pronta!', 'Esta não fica salva: longe dela, qualquer um pode levar. Se afundar, acabou.');
  },
  // antes de mais uma: tira a mais velha que ninguém vê, se a pessoa já tem POR_GENTE largadas ou o mar está cheio
  limpaSoltas(c) { const L = this.soltasAqui(), tira = S => { if (S) reg(this.jogo).delete(S.id); }, vazias = l => l.filter(S => !this.naVista(S.x, S.z, 45)).sort((a, b) => a.t - b.t)[0], minhas = L.filter(S => S.de === c.id); if (minhas.length >= POR_GENTE) tira(vazias(minhas)); else if (L.length >= POR_MAR) tira(vazias(L)); },
  pegaSolta(j, id) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }), S = typeof id === 'string' ? reg(this.jogo).get(id) : null; if (j.modo === 1 || j.car || j.pl || j.tom || !S || S.mar !== this.id || hypot(j.x - S.x, j.z - S.z) > 8) return; if (S.uso) return nao(S.uso.n + ' já pegou esta jangada');
    const oc = M.temBarco(c) && this.ocupadoB(j); if (oc) return nao(...oc); const v = this.lugarB(c), dono = S.de !== c.id && this.jogo.contas.m.get(S.de), salva = v && !this.salvaB(j, v, S);
    if (salva) { reg(this.jogo).delete(S.id); this.mandaSoltas(); this.zarpa(j, S.x, S.z, S.y); nao('Esta jangada agora é sua', 'Você não tinha uma pronta: ela fica salva.'); } else this.sobeSolta(j, S);
    if (dono) { S.de = c.id; if (dono.j && dono.j.mar) manda(dono.j, { t: 'av', a: c.n + ' levou a jangada que você deixou', b: 'Só a que está salva não pode ser levada.', al: 1 }); }
  },
  // a pessoa saiu de perto dela (ou morreu, ou chamou o barco próprio): fica livre ali, e o barco próprio volta a ser o que está em uso, na vaga dele
  largaSolta(j) {
    const c = j.conta, S = this.donoE(c); if (!c.emp || !c.emp.so) return; if (S && j.jg && j.d) Object.assign(S, { mar: this.id, x: j.jg[0], z: j.jg[1], y: j.d[10] }); const av = S && !S.av; if (S) S.av = 1; this.largaLeme(j, 'A jangada ficou solta', ''); this.fimE(c);
    const l = c.lugar, il = l && l.mar === this ? this.ils[l.i] : null; this.mudou(j, true); if (il && il.m && il.m.pier) { this.jogo.conta(j); this.noLugar(j, il, 1); } else { j.jg = null; if (j.d) { j.d = [...j.d]; j.d[11] = -99; } this.jogo.conta(j); } if (j.d) { this.poeTxt(j); j.mudou = true; }
    if (av) manda(j, { t: 'av', a: 'A jangada ficou solta', b: 'Para usar de novo, chegue perto dela. Outra pessoa também pode levar.' });
  },
  // uma vez por segundo
  passoSoltas(ag) {
    const R = reg(this.jogo); for (const j of [...this.js.values()]) {
      const c = j.conta; if (!c.emp || !c.emp.so) continue; let S = R.get(c.emp.d); if (!j.jg || !j.d) continue; if (!S) { S = nova(this.jogo, { id: c.emp.d, mar: this.id, k: c.emp.k ?? corDe(c), de: c.id, b: c._eb }); S.uso = c; } Object.assign(S, { mar: this.id, x: j.jg[0], z: j.jg[1], y: j.d[10], t: ag });
      if (j.modo === 1 || j.pil || j.tom || ag - (j.chegou || 0) < 5000 || !c.lugar || c.lugar.mar !== this) continue; const e = this.jangadaDe(j); if (e && e.k === j || hypot(j.x - S.x, j.z - S.z) < LARGA || [...this.js.values()].some(o => o.car === j.id)) continue; this.largaSolta(j);
    }
    let mudou = false; for (const S of [...R.values()]) if (S.mar === this.id && !S.uso && ag - S.t > VIVE && !this.naVista(S.x, S.z, 45)) { R.delete(S.id); mudou = true; } if (mudou) this.mandaSoltas();
  }
};
// o mar fechou: as que estavam livres nele somem
const fechaMar = (jogo, id) => { for (const S of [...reg(jogo).values()]) if (S.mar === id && !S.uso) reg(jogo).delete(S.id); };
module.exports = { Mar, nova, fimE, donoE, fechaMar, poeEb, CUSTO, LARGA };
