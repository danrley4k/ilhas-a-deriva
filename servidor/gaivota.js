'use strict';
/* gaivota ladra (dono, 30/12): de dia, quem está no barco parado ou na beira do mar com comida na mochila vira alvo. Ela chega gritando, ronda em cima da pessoa e desce para roubar até LEVA unidades da melhor comida. Quem sai do lugar na hora escapa; quem acerta espanta, e se ela já roubou, a comida volta.
   Quanto mais tempo parado, mais ela aparece: ficar no barco só esperando deixou de ser seguro. Barco andando rápido, telhado e chuva forte: ela não vem. Iniciante não perde nada. Os números estão em GAIVOTA (public/mundo.js).
   Fica em this.mol.ini, como a águia: e.f.ave, e.y e e.st iguais (0 voando, 1 mergulhando, 3 subindo com esforço); k 24 no desenho. e.gv = { j (de quem), fase, t, vez }; e.lev = { id: -1, k, n } é a comida no bico; j.gvt: segundos até a próxima. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, sin, cos, atan2, min, max, random, PI, abs } = Math, r2 = v => Math.round(v * 100) / 100, G = M.GAIVOTA, TESTE = +process.env.GAIVOTA || 0;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); }, suave = k => k * k * (3 - 2 * k);
const proxima = () => TESTE || G.cada[0] + random() * (G.cada[1] - G.cada[0]), vale = k => { const o = M.COME[k]; return o ? (o.f || 0) + (o.s || 0) + (o.v || 0) * 2 : 0; };

module.exports = {
  // a melhor comida da mochila, ou nada
  comidaDe(j) { let m = null, q = 0; for (const k in M.COME) if (j.conta.inv[k] > 0 && vale(k) > q) { q = vale(k); m = k; } return m; },
  // onde ela ataca: no barco (o dela ou de carona) que não corre, ou a pé na areia e no píer, a céu aberto. 0: não · 1: na beira do mar · 2: no barco
  alvoGv(j) {
    if (!j.d || j.tom || j.modo > 1 || j.pl || (j.imune || 0) > Date.now()) return 0; if (j.modo === 1 || j.car || this.jangadaDe(j)) { const k = j.car ? this.js.get(j.car) : j; return k && k.d && abs(k.d[11]) < 90 && abs(k.d[11]) > G.corre ? 0 : 2; }
    const il = this.ils.find(o => o.m && !o.m.cava && hypot(j.x - o.x, j.z - o.z) < o.m.r * 1.5 + (o.m.pier ? 40 : 0)); if (!il || il.conta && this.petCasa(il.conta, 'guarda') > 0) return 0; const x = j.x - il.x, z = j.z - il.z; if (M.naCava(j.x, j.z) >= 0 || this.naCobertaP(il, x, z)) return 0; return this.alt(j.x, j.z) < 1.5 ? 1 : 0;
  },
  passoGaivotas(dt, ag) {
    for (const e of [...this.mol.ini]) if (e.gv) this.passoGaivota(e, dt, ag); this.gvK = (this.gvK || 0) + dt; if (this.gvK < 1) return; const q = this.gvK; this.gvK = 0; if (M.noite(ag) || M.chuvaEm(ag / 1000) > .5) return;
    const n = this.mol.ini.filter(e => e.gv).length; for (const j of this.js.values()) {
      const c = j.conta; if (c.xp < M.INICIANTE || !this.comidaDe(j)) continue; const a = this.alvoGv(j); if (!a) continue; if (!(j.gvt >= 0)) j.gvt = proxima(); j.gvt -= q * (a > 1 ? 1 : .5) * (ag - (j.mexeu || 0) > 25e3 ? G.parado : 1);
      if (j.gvt > 0 || n >= G.max || this.mol.ini.some(e => e.gv && e.gv.j === j)) continue; j.gvt = proxima(); this.chegaGaivota(j);
    }
  },
  chegaGaivota(j) {
    const f = M.BICHOS.gaivota, q = random() * 2 * PI, e = { id: this.prox++, tipo: 'gaivota', f, hp: f.hp, x: j.x + cos(q) * 46, z: j.z + sin(q) * 46, y: j.d[2] + 17, hx: j.x, hz: j.z, dx: 0, dz: 0, yaw: atan2(-cos(q), -sin(q)), cd: 0, golpe: -1, bt: false, rec: 0, kx: 0, kz: 0, brabo: 0, alvo: null, vs: f.v, esc: 0, st: 0, lev: null, gv: { j, fase: 'chega', t: 0, vez: 0 } };
    this.mol.ini.push(e); return e;
  },
  tiraGaivota(e) { const l = this.mol.ini, k = l.indexOf(e); if (k >= 0) l.splice(k, 1); },
  vaiGv(e) { const g = e.gv; g.fase = 'foge'; g.t = 0; g.gi = random() * 2 * PI; if (g.j && g.j.d) g.gi = atan2(e.x - g.j.x, e.z - g.j.z) + (random() - .5); e.st = 3; },
  passoGaivota(e, dt, ag) {
    const g = e.gv, j = g.j, vivo = j && j.mar === this && this.js.get(j.id) === j && j.d; g.t += dt; const voa = (X, Z, Y, v, q) => this.voaA(e, X, Z, Y, v, dt, q);
    if (g.fase === 'foge') { voa(e.x + sin(g.gi) * 20, e.z + cos(g.gi) * 20, g.t < 3.2 ? e.y + 1.6 : e.y + 9, min(9.5, 4.2 + g.t * 1.3), 3); e.st = g.t < 5 ? 3 : 0; if (g.t > 14) this.tiraGaivota(e); return; }
    if (!vivo || M.noite(ag) || !this.alvoGv(j) && ++g.fora > 20) return this.vaiGv(e); if (this.alvoGv(j)) g.fora = 0; const pe = j.d[2];
    if (g.fase === 'chega' || g.fase === 'ronda') {
      const d = hypot(e.x - j.x, e.z - j.z), q = atan2(e.x - j.x, e.z - j.z) + .7; e.st = 0; if (g.fase === 'chega' && d < 11) { g.fase = 'ronda'; g.t = 0; if (!g.av) { g.av = 1; manda(j, { t: 'av', a: 'Uma gaivota quer a sua comida', b: 'Bata nela quando descer, ou saia do lugar na hora.', al: 1 }); } }
      voa(d > 14 ? j.x : j.x + sin(q) * 6.5, d > 14 ? j.z : j.z + cos(q) * 6.5, pe + 6.5 + sin(g.t * 1.3), e.f.v, 4); if (g.fase === 'ronda' && g.t > (g.vez ? 3 : 6.5) && d < 10) { Object.assign(g, { fase: 'desce', t: 0, T: 1.25, de: [e.x, e.y, e.z], pt: [j.x, j.z] }); e.st = 1; } return;
    }
    // desce: mira na pessoa até perto do fim, e depois não muda mais de rumo
    const k = min(1, g.t / g.T); if (k < .55) g.pt = [j.x, j.z]; const [X, Z] = g.pt, H = pe + 1.35, q = suave(k); e.yaw += M.dif(e.yaw, atan2(X - g.de[0], Z - g.de[2])) * min(1, dt * 8); e.x = g.de[0] + (X - g.de[0]) * q; e.z = g.de[2] + (Z - g.de[2]) * q; e.y = g.de[1] + (H - g.de[1]) * k * k; e.vs = 9; if (k < 1) return;
    const c = j.conta, f = hypot(j.x - X, j.z - Z) < 1.5 && this.comidaDe(j); e.st = 3; if (!f) { if (++g.vez > 2) return this.vaiGv(e); g.fase = 'ronda'; g.t = 0; return; }
    const n = min(G.leva, c.inv[f]); c.inv[f] -= n; e.lev = { id: -1, k: f, n }; this.mudou(j); manda(j, { t: 'gvr', k: f, n }); this.vaiGv(e);
  },
  // levou um golpe ou uma flecha: solta o que roubou, e quem acertou fica com a comida
  soltaGv(j, e) { const l = e.lev; if (!l) return; e.lev = null; this.da(j, { [l.k]: l.n }); manda(j, { t: 'av', a: 'Você pegou a comida de volta', b: '' }); },
  feriuGaivota(j, e) { this.soltaGv(j, e); this.vaiGv(e); }, caiGaivota(j, e) { this.soltaGv(j, e); this.sorteiaOvo(j, 'gaivota'); }
};
