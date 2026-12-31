'use strict';
/* golpes especiais dos bichos, tiros e bando. O que cada um sabe fazer está em BICHOS (mundo.js):
   tiro: { k (o que voa), min, max (de que distância atira), d (parte do dano do golpe), a (raio de onde cai), nv (a partir de que nível da ilha), ven (segundos de veneno), len (segundos de lentidão) }: mira onde a pessoa está; quem sai do lugar escapa.
   bote: { min, max }: agacha e pula em cima. inv: { min, max }: investida em linha reta; se bater em algo, fica tonto. salto: { r }: pula e cai com uma pancada em volta; pular na hora certa escapa.
   nd: com que parte da velocidade ele nada. Sem nd, não entra na água.
   No bicho: e.es (o especial em andamento), e.ce (segundos até poder usar outro), e.per (segundos que ainda persegue quem sumiu de perto), e.tonto. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, atan2, sin, cos, min, max, abs, random, exp, PI: PI_ } = Math, r2 = v => Math.round(v * 100) / 100;
const noTiro = (mar, j) => j.modo === 1 || !!j.cc || mar.noConves(j.x, j.z) || altura(mar, j) <= 2.4;
const LONGE_M = 46;      // quantos metros da beira da ilha o bicho ainda nada atrás de alguém
// acima do chão ou da água parada. Em um barco esse número sobe e desce com a onda, e o leme do navio grande fica a uns 4 m: para tiro, quem está em um barco não usa esta conta (noTiro)
const altura = (mar, j) => j.d ? j.d[2] - max(mar.alt(j.x, j.z), -.3) : 0;

module.exports = {
  // quem o bicho pode pegar: em pé, nadando ou na jangada, desde que ele alcance
  alvoDe(il, e, j) { if (il.m && il.m.cava && (hypot(j.x - e.x, j.z - e.z) > 45 || !M.veCava(il.m, e.x - il.x, e.z - il.z, j.x - il.x, j.z - il.z))) return false;      // na caverna, parede tapa a vista
    if (j.tom || this.seguro(j.x, j.z) || altura(this, j) > 2.6 || altura(this, j) < -1.5) return false; return j.modo === 0 && this.alt(j.x, j.z) > -.5 || !!e.f.nd && hypot(j.x - il.x, j.z - il.z) < il.m.r + LONGE_M; },
  /* quem não nada, com a pessoa no mar. e.fg: para que lado ir; e.lon: segundos em que ainda corre para longe, depois de apanhar de lá. Falso quando a pessoa já está longe */
  naBeira(il, e, dt) {
    const j = this.js.get(e.brabo > 0 ? e.alvo : e.pv), d = j ? hypot(j.x - e.x, j.z - e.z) : 99; if (e.lon > 0) e.lon -= dt; if (d > (e.lon > 0 ? 48 : 30)) return false; const y = atan2(j.x - e.x, j.z - e.z); if (!(e.lon > 0)) { e.fg = y; return true; }
    const livre = q => M.altI(il, e.x + sin(q) * 2.5, e.z + cos(q) * 2.5) - il.sink > .4; e.fg = [0, .6, -.6, 1.2, -1.2].map(q => y + PI_ + q).find(livre) ?? atan2(il.x - e.x, il.z - e.z); return true;
  },
  // agachado de verdade: em pé no chão e devagar
  furtivo(j) { return !!j.fur && j.modo === 0 && !(j.d && j.d[5] > M.FURTA.limite); },
  // quanto da visão de e vale para a pessoa j. Quem já foi visto, ou já bateu nele, não se esconde só de agachar
  vulto(e, j) { return !this.furtivo(j) || e.brabo > 0 && e.alvo === j.id || e.per > 0 && e.pv === j.id ? 1 : M.veFur(e.yaw, j.x - e.x, j.z - e.z) * (1 - this.petCom(j.conta, 'furtivo')); },
  // o golpe da espada nas costas de quem não esperava
  costas(j, e) { return !e.po && !e.esc && this.furtivo(j) && M.nasCostas(e.yaw, j.x - e.x, j.z - e.z) ? e.f.chefe ? M.FURTA.xc : M.FURTA.x : 1; },
  /* o aviso antes de avançar: quem vê alguém para, encara e rosna por T segundos ({ t: 'ez', k: 'avisa', T, j }). Quem recua nesse tempo escapa, e ele fica em paz por um instante; quem fica, ou chega mais perto, leva o ataque.
     Não avisa quem já apanhou, quem foi chamado pelo bando nem quem já está caçando. e.avi = { t, T, d0 }; e.paz: segundos em que só se importa com quem chega bem perto.
     Devolve 1 enquanto avisa, 2 se deixou para lá, 0 para seguir normal */
  avisa(il, e, a, d, R, vis, dt) {
    if (e.paz > 0) e.paz -= dt; if (e.esc || e.brabo > 0 || e.per > 0 || e.uv > 0 || e.medo > 0 || e.es || e.golpe >= 0 || e.tonto > 0) { e.avi = null; return 0; } let s = e.avi;
    if (!s) { if (!vis || !a) return 0; if (e.paz > 0 && d > R * .55) return 2; s = e.avi = { t: 0, T: (e.f.av || M.AVISO) * max(.65, 1 - .02 * (il.nv || 1)), d0: d }; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'avisa', T: r2(s.T), j: a.id, x: r2(e.x), z: r2(e.z) }); }
    s.t += dt; if (!a || d > R * 1.12 || d > s.d0 + 3) { e.avi = null; e.paz = 4; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'calma', T: 0, x: r2(e.x), z: r2(e.z) }); return 2; }
    if (s.t >= s.T || s.t > .7 && d < e.f.al + 1.4) { e.avi = null; return 0; } e.yaw += M.dif(e.yaw, atan2(a.x - e.x, a.z - e.z)) * (1 - exp(-dt * 8)); return 1;
  },
  // os da mesma ilha que estão perto vêm junto
  bando(il, e, id, R) { for (const o of il.ini) if (o !== e && !o.pir && !(o.brabo > 1) && hypot(o.x - e.x, o.z - e.z) < R) { o.brabo = 9; o.alvo = id; o.esc = 0; } },
  aviso_(e, il, k, T, X, Z) { this.quemVe(il.i, { t: 'ez', e: e.id, k, T: r2(T), x: r2(X), z: r2(Z) }); },
  // tenta começar um golpe especial. d: distância até o alvo. Devolve true se começou
  especial(il, e, a, d) {
    const f = e.f, ri = f.ritmo || 1, serve = q => q && d >= q.min && d <= q.max && (il.nv || 1) >= (q.nv || 0); if (e.ce > 0 || e.cd > .6 && !f.tiro) return false; const y = atan2(a.x - e.x, a.z - e.z);
    if (f.salto && d < f.salto.r + 2.5 && random() < .5) { e.es = { k: 'salto', t: 0, T: .95 / ri }; this.aviso_(e, il, 'salto', e.es.T, e.x, e.z); }
    else if (serve(f.bote)) { e.es = { k: 'bote', t: 0, T: .38 / ri, y, n: min(d + .8, 8) / 13, ja: new Set() }; this.aviso_(e, il, 'bote', e.es.T, a.x, a.z); }
    else if (serve(f.inv)) { e.es = { k: 'inv', t: 0, T: .8 / ri, y, n: 1.15, ja: new Set() }; this.aviso_(e, il, 'inv', e.es.T, e.x + sin(y) * 13, e.z + cos(y) * 13); }
    else if (serve(f.tiro) && !(f.mon && il.t - il.uT < .8 && il.t > il.uT)) { if (f.mon) il.uT = il.t;      // os monstros que atiram se revezam: dá tempo de desviar de um tiro antes do próximo
      e.golpe = 0; e.bt = false; e.mira = a.id; e.ce = (3.2 + random() * 2.6) / ri; e.yaw = y; return true; }
    else return false;
    e.golpe = -1; e.ce = (5.5 + random() * 3.5) / ri; e.yaw = y; return true;
  },
  // anda com o especial. Devolve a velocidade, para a animação
  passoEspecial(il, e, dt) {
    const s = e.es, f = e.f; s.t += dt; const acerta = (R, q) => { for (const j of [...this.js.values()]) if (!s.ja.has(j) && hypot(j.x - e.x, j.z - e.z) < R && this.alvoDe(il, e, j) && !(j.modo === 0 && altura(this, j) > 1.25)) { s.ja.add(j); this.fere(j, Math.round(f.d * q * (e.furia > 0 ? 1.35 : 1)), e.tipo, { y: r2(atan2(j.x - e.x, j.z - e.z)), p: s.k === 'inv' ? 4 : 1 }); } };
    if (s.k === 'salto') { if (s.t < s.T) return 0; s.ja = new Set(); acerta(f.salto.r, 1.1); this.quemVe(il.i, { t: 'ez', e: e.id, k: 'cai', T: 0, x: r2(e.x), z: r2(e.z), r: f.salto.r }); e.es = null; e.cd = 1.3; return 0; }
    if (s.t < s.T) return 0; const v = s.k === 'bote' ? 13 : 11.5; if (!this.anda(il, e, sin(s.y) * v * dt, cos(s.y) * v * dt)) { e.es = null; e.tonto = s.k === 'inv' ? 1.8 : .5; e.cd = max(e.cd, e.tonto); if (s.k === 'inv') this.quemVe(il.i, { t: 'ez', e: e.id, k: 'tonto', T: e.tonto, x: r2(e.x), z: r2(e.z) }); return 0; }
    acerta(s.k === 'bote' ? 1.5 : f.r + .9, s.k === 'bote' ? 1.25 : 1.2); if (s.t > s.T + s.n) { e.es = null; e.cd = s.k === 'inv' ? 1.1 : .7; } return v;
  },
  // o tiro sai no meio do golpe e cai onde a pessoa estava. A bala do almirante é quase na hora
  atira(il, e) {
    const j = this.js.get(e.mira), q = e.f.tiro; e.mira = 0; if (!j || !this.alvoDe(il, e, j)) return; const d = hypot(j.x - e.x, j.z - e.z), bala = q.k === 'bala', T = bala ? max(.18, d / 34) : q.k === 'flecha' ? max(.4, d / 19) : min(1.7, max(.55, d / 11)), l = bala ? 0 : min(1, (il.nv || 1) / 14) * .55 * T, v = j.d ? min(j.d[5], 6) : 0, s = bala ? .5 + d * .03 : .25;
    const X = j.x + (j.d ? sin(j.d[4]) * v * l : 0) + (random() - .5) * s * 2, Z = j.z + (j.d ? cos(j.d[4]) * v * l : 0) + (random() - .5) * s * 2; this.tiros.push({ x: X, z: Z, t: T, q, d: e.f.d * q.d, tipo: e.tipo, il, ex: e.x, ez: e.z });
    this.voaTiro(q.k, e.id, e.x, e.z, X, Z, T, q.a || 1.1);
  },
  voaTiro(k, e, x, z, X, Z, T, a) { const o = JSON.stringify({ t: 'pj', k, e, x: r2(x), z: r2(z), X: r2(X), Z: r2(Z), T: r2(T), a }); for (const w of this.js.values()) if (hypot(w.x - x, w.z - z) < 130 && w.ws.readyState === 1) w.ws.send(o); },
  podeTiro(j) { return noTiro(this, j); },
  passoTiros(dt) {
    for (let i = this.tiros.length - 1; i >= 0; i--) {
      const p = this.tiros[i]; if ((p.t -= dt) > 0) continue; this.tiros.splice(i, 1); if (p.de) { this.caiCanhao(p); continue; } if (p.cd) { this.caiDefesa(p); continue; } if (p.raio) { this.caiRaio(p); continue; }
      if (p.jan) for (const j of [...this.js.values()]) if (j.jg && j.d && j.d[11] > -90 && hypot(j.jg[0] - p.x, j.jg[1] - p.z) < p.q.a + max(2.1, M.cascoDe(j.conta.feitos).rb * .8) && !this.seguro(j.jg[0], j.jg[1])) this.gastaJ(j, p.jan * (j.conta.feitos.nh ? .66 : 1), 'canhão');
      for (const j of [...this.js.values()]) {
        if (hypot(j.x - p.x, j.z - p.z) > (p.q.a || 1.1) + .35 || this.seguro(j.x, j.z) || !noTiro(this, j)) continue; const antes = j.conta.corpo.v; this.fere(j, max(1, Math.round(p.d)), p.tipo, p.q.a ? { y: r2(atan2(j.x - p.ex, j.z - p.ez)), p: 1.2 } : undefined); if (j.mar !== this || !(j.conta.corpo.v < antes)) continue;
        if (p.q.ven) { const novo = !(j.ven > 0); j.ven = max(j.ven || 0, p.q.ven); if (novo) this.mostraCorpo(j); } if (p.q.len && j.ws.readyState === 1) j.ws.send(JSON.stringify({ t: 'lt', s: p.q.len }));
      }
    }
  }
};
