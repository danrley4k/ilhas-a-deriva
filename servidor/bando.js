'use strict';
/* o bando dos piratas cresce com quem defende (dono, 30/12: sem trava, o servidor é que dificulta). A.B, de 1 a 10, sai do equipamento de quem mora na ilha e do grupo que está nela (forcaEq: a armadura e a melhor arma), do nível da pessoa, um pouco da muralha e de gente a mais, e da fama: cada ataque vencido deixa o próximo mais forte (c.fm; perder o saque tira 2). Quem está mal equipado enfrenta o bando de sempre.
   O que muda: 2 um deles traz escudo · 3 mais um pirata e um bombardeiro · 4 sempre com capitão, vão em quem está com menos vida e devolvem o golpe · 5 mais gente, e o capitão avança em linha reta · 6 o capitão lendário · 7 o grito do capitão também cura o bando · 8 dois capitães · 10 os dois lendários. A vida e o dano sobem junto, e as moedas da vitória também.
   No pirata: esd (1: tem escudo), esb (quantos golpes ele segurou seguidos), esq (segundos com a guarda aberta) · bom (1: joga bomba), cdb (segundos até a próxima) · lend (1: capitão lendário) · inv (a investida do capitão: { t, T, y, n, ja }), ci (segundos até a próxima), tonto · gr (quantas vezes já gritou).
   No ataque: A.gri (segundos em que o bando está em fúria), A.bb (bombas a caminho de uma parede: [{ t, k, d }]). Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, sin, cos, atan2, min, max, floor, abs, random, round } = Math, r2 = v => Math.round(v * 100) / 100, manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const VIDA = [0, 1, 1.08, 1.16, 1.25, 1.35, 1.45, 1.56, 1.68, 1.82, 2], DANO = [0, 0, 1, 2, 3, 5, 6, 8, 10, 12, 14], MAIS = [0, 0, 0, 0, 1, 1, 1, 2, 2, 2, 3], ESC = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5], BOM = [0, 0, 0, 1, 1, 2, 2, 3, 3, 3, 4], MOEDAS = [0, 0, 8, 18, 30, 45, 70, 95, 125, 160, 200], BMAX = 10, FAMA = 12, TESTE = +process.env.BANDO || 0;

module.exports = {
  // de 0 (sem nada) a 6 (o melhor de tudo): metade pela armadura, metade pela arma
  forcaEq(c) { const f = c.feitos, a = 1 - M.protege(f), w = max(M.danoDe(f)[0], f.arco ? M.danoFle(f, 1)[0] * .8 : 0); return 3 * min(1, a / .62) + 3 * min(1, (w - 12) / 150); },
  // só pelo equipamento, de 1 a 6: o navio pirata do mar aberto usa este
  nivelBando(l, mais = 0) { if (!l.length) return 1; return max(1, min(6, 1 + floor((max(...l.map(c => this.forcaEq(c))) + min(.7, (l.length - 1) * .35) + mais) * .9))); },
  bandoDe(il) {
    const c = il.conta, l = []; for (const o of this.js.values()) if ((o.conta.dc === c || this.jogo.noGrupo(c, o.conta)) && hypot(o.x - il.x, o.z - il.z) < il.m.r + 150) l.push(o.conta); if (!l.length && c.j) l.push(c);
    if (TESTE) return min(BMAX, TESTE); if (!l.length) return 1; const mu = Object.values(c.mu || {}), muro = mu.length ? mu.reduce((s, p) => s + p[0], 0) / M.MURO.N * .12 : 0;
    const nv = max(...l.map(c => M.nivel(c.xp))), x = max(...l.map(c => this.forcaEq(c))) + min(.7, (l.length - 1) * .35) + muro + max(0, nv - 6) * .08 + min(FAMA, c.fm | 0) * .1; return max(1, min(BMAX, 1 + floor(nv / 3), 1 + floor(x * .75)));      // 31/12, o dono achou forte demais: o nível da pessoa é o teto
  },
  // a fama de quem defende: v 1 venceu, -2 levaram o saque. qual: 'fm' a ilha, 'fmc' o navio do mar aberto
  fama(c, v, qual = 'fm') { c[qual] = max(0, min(FAMA, (c[qual] | 0) + v)); if (!c[qual]) delete c[qual]; this.jogo.contas.suja(c); },
  maisP: B => MAIS[B], premioB: B => MOEDAS[B], vidaB: B => VIDA[B], danoB: B => DANO[B],
  // quem traz o quê, depois de o bando estar montado
  armaBando(il, A) {
    const l = il.ini.filter(e => e.tipo !== 'capitao' && !e.art && !e.at && !e.caca); l.slice(0, ESC[A.B]).forEach(e => { e.esd = 1; e.esb = 0; }); const r = il.ini.filter(e => e.tipo !== 'capitao' && !e.art && !e.esd); r.slice(-BOM[A.B] || r.length).forEach(e => { e.bom = 1; e.at = 0; e.caca = false; e.cdb = 2 + random() * 2; });
    for (const [k, cap] of il.ini.filter(e => e.tipo === 'capitao').entries()) { cap.ci = 3 + k * 4; cap.gr = 0; if (A.B > (k ? 9 : 5)) { cap.lend = 1; cap.f = { ...cap.f, hp: round(cap.f.hp * 1.5), d: cap.f.d + 4 }; cap.hp = cap.f.hp; } }
  },
  // o escudo segura quase tudo o que vem pela frente. Abre a guarda quando ele ataca, depois de 4 golpes seguidos, ou pelas costas
  defendeP(j, il, e, dano) {
    if (!e.esd || e.golpe >= 0 || e.esq > 0 || e.tonto > 0 || abs(M.dif(e.yaw, atan2(j.x - e.x, j.z - e.z))) > 1.1) return dano; if (++e.esb >= 4) { e.esb = 0; e.esq = 2.6; }
    this.quemVe(il.i, { t: 'ez', e: e.id, k: e.esq > 0 ? 'abre' : 'blq', T: 0, x: r2(e.x), z: r2(e.z) }); return max(1, round(dano * .28));
  },
  // uma vez por passo do ataque: bombas que chegaram na parede, fúria e relógios
  passoBando(il, A, dt) {
    if (A.gri > 0) A.gri -= dt; for (const e of il.ini) { if (e.esq > 0) e.esq -= dt; if (e.cdb > 0) e.cdb -= dt; if (e.ci > 0) e.ci -= dt; if (e.tonto > 0) e.tonto -= dt; }
    const l = A.bb; if (!l || !l.length) return; for (let i = l.length - 1; i >= 0; i--) { const b = l[i]; if ((b.t -= dt) > 0) continue; l.splice(i, 1); b.k[0] === 'm' ? this.bateMuroP(il, +b.k.slice(1), b.d) : this.batePeca(il, b.k, b.d); if (il.atq !== A) return; }
  },
  // o bombardeiro: joga onde a pessoa está, e quem sai do círculo escapa. Devolve true se jogou
  bombaP(il, A, e, X, Z, d, k) {
    if (!e.bom || e.cdb > 0 || e.cd > 0) return false; const T = k ? .9 : min(1.5, max(.9, d / 9)); e.cdb = max(3.2, 6.2 - A.B * .35) + random(); e.golpe = 0; e.bt = true; e.peca = null; e.bi = 0; e.alvoT = null; e.mira = 0;
    this.voaTiro('bomba', e.id, e.x, e.z, X, Z, T, k ? 1.4 : 2.1); if (k) (A.bb = A.bb || []).push({ t: T, k, d: 70 + min(6, A.B) * 22 + max(0, A.B - 6) * 12 }); else this.tiros.push({ x: X, z: Z, t: T, q: { a: 2.1 }, d: round(e.f.d * 1.25), tipo: 'pirata', ex: e.x, ez: e.z }); return true;
  },
  // o capitão: grita quando está perdendo, e do bando 5 em diante avança em linha reta. Devolve true se está ocupado com isso
  capitaoP(il, A, G, e, a, js, dt) {
    if (e.tipo !== 'capitao' || A.B < 4) return false; const q = e.hp / e.f.hp;
    if (e.gr < 2 && q < (e.gr ? .3 : .62)) { e.gr++; A.gri = 7; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'grito', T: 7, x: r2(e.x), z: r2(e.z) }); if (A.B > 6) for (const o of il.ini) o.hp = min(o.f.hp, o.hp + o.f.hp * .15); for (const o of il.ini) if (!o.bordo && !o.saco && a) { o.brabo = max(o.brabo, 6); o.alvo = a.id; } }
    if (e.tonto > 0) return true; let s = e.inv;
    if (!s) {
      if (A.B < 5 || !a || e.ci > 0 || e.golpe >= 0 || e.saco) return false; const dx = a.x - e.x, dz = a.z - e.z, d = hypot(dx, dz); if (d < 3.6 || d > 12 || abs(a.d[2] - e.y) > 1.3 || !this.veP(il, G, e.x - il.x, e.z - il.z, a)) return false;
      s = e.inv = { t: 0, T: .85, y: atan2(dx, dz), n: .95, ja: new Set() }; e.yaw = s.y; e.ci = 9 - (A.B > 5 ? 2 : 0) + random() * 3; this.aviso_(e, il, 'inv', s.T, e.x + sin(s.y) * 11, e.z + cos(s.y) * 11);
    }
    s.t += dt; e.vs = 0; if (s.t < s.T) return true; if (!this.andaP(il, G, e, sin(s.y) * 11.5 * dt, cos(s.y) * 11.5 * dt, false)) { e.inv = null; e.tonto = 1.9; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'tonto', T: 1.9, x: r2(e.x), z: r2(e.z) }); return true; }
    e.vs = 8; for (const o of js) if (!s.ja.has(o) && hypot(o.x - e.x, o.z - e.z) < 1.6 && abs(o.d[2] - e.y) < 1.4) { s.ja.add(o); this.fere(o, round(e.f.d * 1.35), 'capitao', { y: r2(atan2(o.x - e.x, o.z - e.z)), p: 4 }); if (il.atq !== A) return true; } if (s.t > s.T + s.n) { e.inv = null; e.cd = .6; } return true;
  }
};
