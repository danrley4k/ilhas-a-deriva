'use strict';
/* roubar a jangada dos outros e desconectar a sua do píer (dono, 30/12).
   Roubar: só jangada (nível 1 a 4; navio ainda não), parada no píer da ilha de alguém e sem ninguém em cima. A pessoa fica ROUBA milissegundos em cima dela, soltando a corda, e sai com o leme na mão. Não vale com iniciante, amigo, grupo, quem mora junto, ilha com escudo ou quem acabou de ser derrotado.
   Quem não tem barco pronto, ou tem o 2º lugar vazio no píer, fica com ela salva; fora disso ela é uma jangada solta (solta.js). O dono perde o barco e o nível dele; o que já estava entregue para o próximo nível volta para o baú da ilha, e o que estava no baú do barco continua com ele.
   Pedido { a: 'xj' } e: id (o jogador dono dela, com ele no jogo) · i, p e k (parada na ilha i, o k-ésimo barco do morador p). j.arr = { b: { rj: 1, onde() }, ate }, o mesmo andamento de arrombar (abordar.js).
   Desconectar: { a: 'bds', b: qual barco, v: 1 fora da água, 0 de volta }. O barco com ds: 1 fica guardado: não está na água, ninguém usa nem rouba (M.temBarco dá falso, M.montado continua verdadeiro). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { devolve, sincN } = require('./nau.js'), { nova } = require('./solta.js'), { corDe } = require('./contas.js');
const ROUBA = 8000, r2 = v => Math.round(v * 100) / 100, manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };

module.exports = {
  // a jangada pedida, se dá para levar: { D (de quem), i (qual barco), il, K, onde() -> [x, z, rumo], ou nada se ela saiu dali ou alguém subiu }
  alvoJ(j, d) {
    if (Number.isInteger(d.id)) {
      const k = this.js.get(d.id), D = k && k !== j && k.conta, l = D && D.lugar, il = l && l.mar === this ? this.ils[l.i] : null; if (!il || !il.m || !il.m.pier || D.emp) return null;
      const onde = () => { const R = this.jangadaDe(j); return !D.emp && !D.feitos.nau && M.temBarco(D) && R && R.k === k && k.jg && this.pertoP(k.jg, il) && k.modo !== 1 && !k.pil && (this.jangadaDe(k) || {}).k !== k ? [k.jg[0], k.jg[1], R.yaw] : null; }; return onde() ? { D, i: D.bu | 0, il, K: M.cascoDe(D.feitos), onde, k } : null;
    }
    const il = Number.isInteger(d.i) && d.i >= 0 && d.i < M.CASAS && this.ils[d.i]; if (!il || !il.conta || !il.m) return null; const acha = () => this.parados(il).find(b => b.p === d.p && b.i === (d.k | 0) && b.cod >= 4096), b = acha(); if (!b) return null;
    return { D: b.c, i: b.i, il, K: b.K, onde: () => { const q = acha(); return q && q.c === b.c ? [q.x, q.z, q.yaw] : null; } };
  },
  // continua em cima dela?
  emCimaJ(j, b) { const v = j.modo === 0 && b.onde(); if (!v) return false; const dx = j.x - v[0], dz = j.z - v[1], s = Math.sin(v[2]), q = Math.cos(v[2]); return M.noCasco(b.K, dx * q - dz * s, dx * s + dz * q, .5); },
  // por que não dá para levar: ['título', 'texto'], [] sem aviso, ou nada
  naoRouba(j, b) {
    const c = j.conta, D = b.D, il = b.il, ag = Date.now(); if (D.dc === c.dc) return []; if (this.seguro(j.x, j.z)) return ['Área segura', 'Perto do Navio Mercante ninguém rouba ninguém.'];
    if (c.xp < M.INICIANTE) return ['Você ainda é iniciante', `Junte ${M.INICIANTE} de experiência para poder roubar.`]; if (D.xp < M.INICIANTE || il.conta.xp < M.INICIANTE) return [D.n + ' é iniciante', 'Barcos de iniciantes são protegidos.'];
    if (this.jogo.noGrupo(c, D)) return [D.n + ' é do seu grupo', 'Quem está no grupo não se rouba.']; if (this.jogo.contas.saoAmigos(c, D)) return [D.n + ' é seu amigo', 'Amigos não se roubam.']; if (D.imu > ag) return [D.n + ' está protegido', `Foi derrotado há pouco. Falta ${this.tempo(D.imu - ag)}.`];
    if (this.escudoPara(c, il.conta, ag)) return ['Ilha com escudo', `Protegida por mais ${this.tempo(il.conta.escudo - ag)}.`]; if (b.k && [...this.js.values()].some(o => o !== j && o.car === b.k.id)) return ['Tem gente nesta jangada', 'Espere descerem.']; if (this.gado.some(a => a.mas === D.id)) return ['Tem animal amarrado nela'];
    return M.temBarco(c) && this.ocupadoB(j) || null;
  },
  soltaJ(j, d) {
    if (j.modo !== 0 || j.arr || j.tom || j.pl) return; const b = this.alvoJ(j, d); if (!b || !this.emCimaJ(j, b)) return; const nao = this.naoRouba(j, b); if (nao) return void (nao[0] && manda(j, { t: 'av', a: nao[0], b: nao[1] || '' }));
    const c = j.conta, D = b.D; this.atacou(j, D); for (const o of this.jogo.gente(D)) if (o.j) manda(o.j, { t: 'av', a: c.n + (o === D ? ' está roubando a sua jangada!' : ' está roubando a jangada de ' + D.n + '!'), b: o.j.mar === this ? 'Corra para o píer.' : 'Volte para a sua ilha.', al: 1 });
    b.rj = 1; j.arr = { b, ate: Date.now() + ROUBA }; manda(j, { t: 'arr', ms: ROUBA, r: 1 });
  },
  levaJ(j) {
    const b = j.arr.b, c = j.conta, D = b.D, i = b.i, v = b.onde(); j.arr = null; manda(j, { t: 'arr', ms: 0 }); const N = D.barcos[i], nao = this.naoRouba(j, b); if (!v || !N || nao) return void (nao && nao[0] && manda(j, { t: 'av', a: nao[0], b: nao[1] || '' }));
    const uso = i === (D.bu | 0) && !D.emp, jv = uso ? D.jv : N.jv, q = { n: N.q ? 2 : Math.max(1, Math.min(4, N.n | 0)), e: {}, p: {}, k: N.k !== undefined ? N.k : corDe(D) }; if (N.pi) q.pi = 1; if (jv !== undefined) q.jv = jv; const nv = q.n, cor = q.k, dj = D.j; this.voltaObra(D, N.e); this.perdeBarco(D, i, 1);
    if (dj) { this.jogo.conta(dj); if (uso && dj.mar === this) { this.noLugar(dj, b.il, 1); if (dj.d) { this.poeTxt(dj); dj.mudou = true; } } manda(dj, { t: 'av', a: c.n + ' roubou a sua jangada', b: 'No píer dá para desconectar a jangada: fora da água ninguém rouba.', al: 1 }); }
    else { D.recados.push({ q: c.n, jr: nv, em: Date.now() }); if (D.recados.length > 10) D.recados.shift(); }
    this.jogo.contas.suja(D); this.relata(D, c, R => { R.jn = (R.jn || 0) + 1; }); this.avisaIlha(b.il); if (c.escudo > Date.now()) { c.escudo = 0; const l = c.dc.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } this.xp(c, 30);
    const u = this.lugarB(c), salva = u && !this.salvaB(j, u, { barcos: [null, q] }); if (salva) this.zarpa(j, v[0], v[1], v[2]); else this.limpaSoltas(c), this.sobeSolta(j, nova(this.jogo, { mar: this.id, x: v[0], z: v[1], y: v[2], k: cor, de: c.id, b: q }));
    manda(j, { t: 'av', a: 'Você roubou a jangada de ' + D.n, b: salva ? 'Agora ela é sua e fica salva no seu píer.' : 'O seu píer não tem lugar livre: longe dela, qualquer um pode levar.' });
  },
  // o barco i sai da conta c, desmontado ou levado. vaga: a vaga dele fica vazia, e o outro não sai do lugar (antes o 2º pulava para cima de quem estava roubando o 1º). Se era o que estava na água, o outro entra no lugar. Quem chama guarda a conta e avisa a tela
  perdeBarco(c, i, vaga) {
    const B = c.barcos, j = c.j, uso = i === (c.bu | 0) && !c.emp; for (const o of this.jogo.gente(c)) if (o.emp && !o.emp.so && o.emp.d === c.id) { if (o.emp.i === i) { devolve(o, null); this.jogo.contas.suja(o); } else if (o.emp.i > i && !vaga) o.emp.i--; }
    if (vaga && i === 0 && B[1] && B[1].n >= 1) {
      B[0] = { n: 0, e: {}, p: {} }; if (uso) { const V = B[1]; c.bu = 1; delete c.jv; for (const k of M.NIVEIS) delete c.feitos[k]; if (!V.q && V.jv !== undefined) c.jv = V.jv; delete V.jv; c.troncos = M.TRONCOS; c.amarrada = true; } else if (!(c.bu | 0)) c.bu = 1; return sincN(c);
    }
    B.splice(i, 1); if (!B.length) B.push({ n: 0, e: {}, p: {} }); if (!uso) { if ((c.bu | 0) > i || (c.bu | 0) >= B.length) c.bu = Math.max(0, (c.bu | 0) - 1); }
    else {
      c.bu = 0; delete c.jv; const V = B[0]; for (const k of M.NIVEIS) delete c.feitos[k];
      if (V.n >= 1) { if (!V.q && V.jv !== undefined) c.jv = V.jv; delete V.jv; c.troncos = M.TRONCOS; c.amarrada = true; } else { c.troncos = 0; c.amarrada = false; if (j) { j.jg = null; if (j.d) { j.d = [...j.d]; j.d[11] = -99; } } }
    }
    sincN(c);
  },
  // tirar a jangada da água, no próprio píer, ou pôr de volta
  desconecta(j, il, i, v) {
    const c = j.conta, b = c.barcos[i], nao = (a, x = '') => manda(j, { t: 'av', a, b: x }), uso = i === (c.bu | 0) && !c.emp; if (!b || !(b.n >= 1) || !!b.ds === !!v) return; if (b.q) return nao('Conserte o barco antes');
    if (v) {
      if (b.n > 4) return nao('Só a jangada sai da água', 'Navio é grande demais, e ainda ninguém consegue roubar.'); if (uso && !M.montado(c)) return nao('Monte a jangada antes'); const u = this.emUsoPor(c, i); if (u) return nao(u.n + ' está usando esta jangada', 'Espere voltar para o píer.');
      if (uso) { const p = this.presoN(j, il); if (p) return nao(...p); this.largaLeme(j, 'A jangada saiu da água', ''); } b.ds = 1; if (uso) { j.jg = null; if (j.d) { j.d = [...j.d]; j.d[11] = -99; } }
      for (const o of this.js.values()) if (o.arr && o.arr.b && (o.arr.b.D || o.arr.b.dona) === c) this.paraArrombar(o); nao('Jangada desconectada', 'Fora da água ninguém rouba. Para usar, conecte de novo aqui no píer.');
    } else { delete b.ds; if (uso) this.noLugar(j, il, 1); nao('Jangada conectada', 'Ela está na água, na vaga dela.'); }
    this.jogo.contas.suja(c); this.mudou(j, true); this.jogo.conta(j); if (j.d) { this.poeTxt(j); j.mudou = true; }
  }
};
