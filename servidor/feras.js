'use strict';
/* feras: lobos (Ilha da Mata), urso (Ilha Gelada), cobras (Praia do Naufrágio) e o polvo gigante do mar aberto.
   As das ilhas ficam em il.ini, junto com os caranguejos, e usam o mesmo bichos() do mar.js; aqui está só o que cada uma tem de diferente.
   O polvo: this.polvos = [{ id, j (quem comanda a jangada), n (nível), x, z, yaw, t, f (0 subindo, 1 lutando), cd, cab, br: [tentáculos], q (quem bateu nele) }].
   A cabeça e os tentáculos ficam em this.mol.ini, uma "ilha" que é o próprio mar (número NILHAS): por isso golpe, flecha e vida valem para eles sem código a mais.
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, atan2, sin, cos, max, min, ceil, random, round } = Math, r2 = v => Math.round(v * 100) / 100, NILHAS = M.LUGARES.length;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const ESPERA = +process.env.POLVO || 0;      // para testar: segundos no mar aberto até o polvo vir

module.exports = {
  // n feras a mais, longe de quem está na ilha. Os lobos nascem juntos; as cobras, perto das caixas
  poeFeras(il, n) {
    const tipo = M.FERA_DE[il.m.id]; if (!tipo || n <= 0) return; const js = [...this.js.values()], serve = (x, z, longe) => M.altI(il, il.x + x, il.z + z) - il.sink > .7 && !M.lavaM(il.m, x, z) && !js.some(j => hypot(j.x - il.x - x, j.z - il.z - z) < longe) && !il.m.obst.some(c => hypot(c.x - x, c.z - z) < c.r + 1);
    let toca = il.ini.find(e => e.tipo === 'lobo'); toca = tipo === 'lobo' && toca ? [toca.x - il.x, toca.z - il.z] : null;
    for (let k = 0; k < n; k++) for (let v = 0; v < 60; v++) {
      const a = random() * 6.28, cx = il.cxs[(k + v) % il.cxs.length], c = tipo === 'cobra' ? [cx.x, cx.z] : toca || [0, 0], r = tipo === 'cobra' ? 1.6 + random() * 2.4 : toca ? 1.5 + random() * 3 : random() * il.m.r * .75, x = c[0] + cos(a) * r, z = c[1] + sin(a) * r;
      if (!serve(x, z, v < 40 ? tipo === 'cobra' ? 9 : 18 : 7)) continue; this.bicho(il, tipo, il.x + x, il.z + z); if (tipo === 'lobo' && !toca) toca = [x, z]; break;
    }
  },
  // cobra: fica enterrada até alguém chegar perto, e o primeiro bote é rápido. Sem ninguém por uns segundos, se enterra de novo
  salta(e, d) { if (d > e.f.ag) { e.vs = 0; return false; } e.esc = 0; e.cal = 0; e.golpe = .16; e.bt = false; return true; },
  enterra(e, ve, dt) { e.cal = ve || e.golpe >= 0 ? 0 : (e.cal || 0) + dt; if (e.cal < 5) return false; e.esc = 1; e.vs = 0; return true; },
  // lobo: quem vê alguém chama o bando
  uiva(il, e, a) {
    if (!a) { e.viu = 0; return; } if (e.viu) return; e.viu = 1; const ag = Date.now(); let n = 0; for (const o of il.ini) if (o !== e && o.f.roda && hypot(o.x - e.x, o.z - e.z) < 26) { n++; if (!(o.brabo > 0)) { o.brabo = 9; o.alvo = a.id; o.viu = 1; } }
    if (n && ag - (il.uiv || 0) > 12000) { il.uiv = ag; this.quemVe(il.i, { t: 'ui', x: r2(e.x), z: r2(e.z) }); }
  },
  // o golpe de um bicho em alguém: o urso empurra, a cobra envenena
  pega_(a, e) {
    const f = e.f, antes = a.conta.corpo.v; this.fere(a, f.d, e.tipo, f.emp ? { y: r2(atan2(a.x - e.x, a.z - e.z)), p: f.emp } : undefined);
    if (f.ven && a.mar === this && a.conta.corpo.v < antes) { const novo = !(a.ven > 0); a.ven = f.ven; if (novo) { this.mostraCorpo(a); manda(a, { t: 'av', a: 'Você foi envenenado', b: 'Coma uma fruta para cortar o veneno.' }); } }
  },

  /* ── polvo ── */
  // uma vez por segundo: conta o tempo de cada jangada no mar aberto. Longe das ilhas e do nível 4 em diante, uma hora ele aparece; de noite, mais cedo
  chamaPolvo() {
    const esc = M.noite(Date.now()) ? 1.7 : 1; for (const j of this.js.values()) {
      if (j.modo !== 1 || !j.jg || !j.d || M.nivel(j.conta.xp) < 4 || !this.marAberto(j.x, j.z)) continue; j.mAb = (j.mAb || 0) + esc; if (!j.mLim) j.mLim = ESPERA || 150 + random() * 170;
      if (j.mAb < j.mLim || this.polvos.some(p => hypot(p.x - j.x, p.z - j.z) < 90)) continue; j.mAb = 0; j.mLim = 0; this.nascePolvo(j);
    }
  },
  marAberto(x, z) { if (this.alt(x, z) > -10 || this.seguro(x, z)) return false; for (const il of this.ils) if (il.m && hypot(x - il.x, z - il.z) < il.m.r + 45) return false; return true; },
  nascePolvo(j) {
    const p = { id: this.prox++, j, n: M.nivel(j.conta.xp), x: j.jg[0], z: j.jg[1], yaw: j.d[10], t: 0, f: 0, cd: 1.4, longe: 0, br: [], q: new Set() }, novo = tipo => { const e = this.bicho(this.mol, tipo, p.x, p.z); e.f = M.forca(tipo, p.n); e.hp = e.f.hp; e.po = p; return e; };
    p.cab = novo('polvo'); for (let k = 0; k < 4; k++) p.br.push(novo('tentaculo')); this.polvos.push(p); this.poePolvo(p); for (const o of this.naJangadaDe(j, 5)) manda(o, { t: 'av', a: 'Algo enorme está subindo!', b: 'Solte o leme e corte os tentáculos.', al: 1 });
  },
  // gente em cima da jangada (ou no leme dela)
  naJangadaDe(j, r = 4.4) { return j.jg ? [...this.js.values()].filter(o => o.modo !== 2 && hypot(o.x - j.jg[0], o.z - j.jg[1]) < r) : []; },
  // cada um no seu lugar em volta da jangada: dois tentáculos de cada lado, a cabeça atrás
  poePolvo(p) {
    const e = p.j.conta.feitos.vela ? M.JAN.vela : 1, s = sin(p.yaw), c = cos(p.yaw), em = (o, u, w) => { o.x = p.x + u * c + w * s; o.z = p.z - u * s + w * c; }; em(p.cab, 0, -(M.JAN.c * e + 2.1)); p.cab.yaw = p.yaw;
    p.br.forEach((b, k) => { em(b, (k & 1 ? -1 : 1) * (M.JAN.l * e + .75), (k < 2 ? 1 : -1) * 1.55 * e); if (b.golpe < 0) { b.yaw = atan2(p.x - b.x, p.z - b.z); b.vs = 0; } else if (b.lu) { em(b.lu, b.lu.u, b.lu.w); b.yaw = atan2(b.lu.x - b.x, b.lu.z - b.z); b.vs = hypot(b.lu.x - b.x, b.lu.z - b.z); } });
  },
  passoPolvos(dt) {
    for (const p of [...this.polvos]) {
      const j = p.j; p.t += dt; if (j.mar !== this || !j.jg || !j.d || p.t > 90) { this.somePolvo(p, p.t > 90 ? ['O polvo cansou', 'Ele voltou para o fundo.'] : null); continue; }
      const dx = j.jg[0] - p.x, dz = j.jg[1] - p.z, D = hypot(dx, dz), v = min(D, 6 * dt); if (D > .01) { p.x += dx / D * v; p.z += dz / D * v; } p.yaw += M.dif(p.yaw, j.d[10]) * min(1, dt * 4); p.longe = D > 11 ? p.longe + dt : 0; if (p.longe > 3 || !this.marAberto(p.x, p.z) && p.t > 3) { this.somePolvo(p, ['Vocês escaparam do polvo', '']); continue; }
      if (p.f === 0) { if (p.t > 2.2) p.f = 1; this.poePolvo(p); continue; }
      const gente = this.naJangadaDe(j).filter(o => o.modo === 0 || o === j), ri = p.cab.f.ritmo || 1; p.cd -= dt;
      if (p.cd <= 0 && gente.length) {      // o tentáculo mais perto de alguém levanta e bate onde a pessoa está agora: quem sair dali escapa
        const o = gente[Math.floor(random() * gente.length)]; let b = null, m = 6.5; for (const q of p.br) if (q.hp > 0 && q.golpe < 0) { const d = hypot(q.x - o.x, q.z - o.z) + random() * 1.5; if (d < m) { m = d; b = q; } }
        if (b) { const s = sin(p.yaw), c = cos(p.yaw), X = o.x - p.x, Z = o.z - p.z; b.lu = { u: X * c - Z * s, w: X * s + Z * c, x: o.x, z: o.z }; b.golpe = 0; b.bt = false; } p.cd = (gente.length > 1 ? 1.9 : 2.7) / ri + random() * .8;
      }
      this.poePolvo(p);
      for (const b of p.br) if (b.golpe >= 0) {
        b.golpe += dt * M.LENTO; if (!b.bt && b.golpe > .5) { b.bt = true; for (const o of [...this.js.values()]) if (o.modo !== 2 && b.lu && hypot(o.x - b.lu.x, o.z - b.lu.z) < 1.2) this.fere(o, b.f.d, 'polvo'); this.gastaJ(j, 5 + p.n * .4); if (j.mar !== this || !j.jg) break; } if (b.golpe > .85) { b.golpe = -1; b.lu = null; }
      }
    }
  },
  // levou um golpe. Sem tentáculos ou sem a cabeça, ele foge e quem bateu nele divide o prêmio
  feriuPolvo(j, e) {
    const p = e.po; p.q.add(j); p.br = p.br.filter(b => b.hp > 0); if (p.br.length && p.cab.hp > 0) return; const n = p.n;
    for (const o of p.q) if (o.mar === this) { o.conta.ch = (o.conta.ch || 0) + 1; const g = { perola: 2, carne: 2, ...(n > 6 ? { ouro: 1 } : {}), ...(n > 11 ? { obsidiana: 1 } : {}) }; this.da(o, g); this.colheu(o, g); this.derrubou(o, 'polvo'); this.xp(o.conta, 25); }
    this.somePolvo(p, ['O polvo fugiu!', 'Ele deixou pérolas para trás.']);
  },
  somePolvo(p, av) {
    const l = this.mol.ini, js = new Set([...p.q, ...this.naJangadaDe(p.j, 12)]); for (const e of [p.cab, ...p.br]) { const k = l.indexOf(e); if (k >= 0) { l.splice(k, 1); this.quemVe(NILHAS, { t: 'em', i: NILHAS, e: e.id }); } } this.polvos.splice(this.polvos.indexOf(p), 1); if (av) for (const o of js) if (o.mar === this) manda(o, { t: 'av', a: av[0], b: av[1] });
  },
  fotoPolvos(j, l) {
    const e = this.mol.ini.filter(e => hypot(e.x - j.x, e.z - j.z) < 170); if (e.length) l.push(JSON.stringify([NILHAS, e.map(e => [e.id, e.f.k, r2(e.x), r2(e.z), r2(e.yaw), max(0, ceil(e.hp / e.f.hp * 100)), e.golpe >= 0 ? r2(e.golpe) : -1, round(e.vs * 10) / 10])]));
  }
};
