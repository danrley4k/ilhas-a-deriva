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
  /* ── lobo alfa ── um por povoada, nas ilhas de nível 5 para cima (as difíceis), no meio do bando */
  poeAlfa(il) {
    if (il.m.id !== 'mata' || (il.nv || 0) < 5 || il.alf) return; const l = il.ini.filter(e => e.tipo === 'lobo'); if (l.length < 2) return; const js = [...this.js.values()];
    for (let v = 0; v < 40; v++) { const o = l[v % l.length], a = random() * 6.28, x = o.x + cos(a) * 2.6, z = o.z + sin(a) * 2.6; if (M.altI(il, x, z) - il.sink < .7 || js.some(j => hypot(j.x - x, j.z - z) < 14) || il.m.obst.some(c => hypot(c.x + il.x - x, c.z + il.z - z) < c.r + 1)) continue; il.alf = 1; this.bicho(il, 'alfa', x, z); return; }
  },
  alfaVivo(il, e) { return il.ini.some(o => o.tipo === 'alfa' && hypot(o.x - e.x, o.z - e.z) < 32); },
  // devolve true enquanto uiva. No fim do uivo, os lobos por perto ficam em fúria
  passoAlfa(il, e, dt, a) {
    if (e.uv > 0) { e.uv -= dt; if (e.uv <= 0) { let n = 0; for (const o of il.ini) if (o.tipo === 'lobo' && hypot(o.x - e.x, o.z - e.z) < 34) { o.furia = 10; o.medo = 0; o.hp = min(o.f.hp, o.hp + o.f.hp * .15); if (a) { o.brabo = 12; o.alvo = a.id; } n++; } if (n) this.quemVe(il.i, { t: 'ez', e: e.id, k: 'furia', T: 10, x: r2(e.x), z: r2(e.z) }); } return true; }
    e.ui = (e.ui === undefined ? 1.2 : e.ui) - dt; if (!a || e.ui > 0 || e.es || e.golpe >= 0 || !il.ini.some(o => o.tipo === 'lobo')) return false; e.ui = 15; e.uv = e.f.uivo; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'uivo', T: e.f.uivo, x: r2(e.x), z: r2(e.z) }); this.quemVe(il.i, { t: 'ui', x: r2(e.x), z: r2(e.z) }); return true;
  },
  cortaUivo(il, e) { e.uv = 0; e.ui = 8; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'corta', T: 0, x: r2(e.x), z: r2(e.z) }); },
  caiAlfa(j, il, e) { let n = 0; for (const o of il.ini) if (o.tipo === 'lobo' && hypot(o.x - e.x, o.z - e.z) < 60) { o.medo = 9; o.furia = 0; o.es = o.avi = null; o.golpe = -1; n++; } for (const o of this.js.values()) if (hypot(o.x - e.x, o.z - e.z) < 60) manda(o, { t: 'av', a: 'Lobo alfa derrotado', b: n ? 'O bando fugiu com medo. Agora ele apanha mais.' : '' }); this.raro(j, 'presa', 8); },
  // cobra: fica enterrada até alguém chegar perto, e o primeiro bote é rápido. Sem ninguém por uns segundos, se enterra de novo
  salta(e, d) { if (d > e.f.ag) { e.vs = 0; return false; } e.esc = 0; e.cal = 0; e.cd = min(e.cd, .1); e.vs = 0; return true; },      // sai da terra e avisa antes de morder (avisa, em golpes.js)
  enterra(e, ve, dt) { e.cal = ve || e.golpe >= 0 ? 0 : (e.cal || 0) + dt; if (e.cal < 5) return false; e.esc = 1; e.vs = 0; return true; },
  // lobo: quem vê alguém chama o bando
  uiva(il, e, a) {
    if (!a) { e.viu = 0; return; } if (e.viu) return; e.viu = 1; const ag = Date.now(); let n = 0; for (const o of il.ini) if (o !== e && o.f.roda && hypot(o.x - e.x, o.z - e.z) < 26) { n++; if (!(o.brabo > 0)) { o.brabo = 9; o.alvo = a.id; o.viu = 1; } }
    if (n && ag - (il.uiv || 0) > 12000) { il.uiv = ag; this.quemVe(il.i, { t: 'ui', x: r2(e.x), z: r2(e.z) }); }
  },
  // o golpe de um bicho em alguém: o urso empurra, a cobra envenena
  pega_(a, e) {
    const f = e.f, antes = a.conta.corpo.v; this.fere(a, round(f.d * (e.furia > 0 ? 1.35 : 1)), e.tipo, f.emp ? { y: r2(atan2(a.x - e.x, a.z - e.z)), p: f.emp } : undefined);
    if (f.ven && a.mar === this && a.conta.corpo.v < antes) { const novo = !(a.ven > 0); a.ven = f.ven; if (novo) { this.mostraCorpo(a); manda(a, { t: 'av', a: 'Você foi envenenado', b: 'Coma uma fruta para cortar o veneno.' }); } }
  },

  /* ── polvo ── */
  // uma vez por segundo: conta o tempo de cada jangada no mar aberto. Longe das ilhas e do nível 4 em diante, uma hora ele aparece; de noite, mais cedo
  chamaPolvo() {
    const esc = M.noite(Date.now()) ? 1.7 : 1; for (const j of this.js.values()) {
      if (j.modo !== 1 && !j.pil || !j.jg || !j.d || M.nivel(j.conta.xp) < 4 || !this.marAberto(j.jg[0], j.jg[1])) continue; j.mAb = (j.mAb || 0) + esc; if (!j.mLim) j.mLim = ESPERA || 150 + random() * 170;
      if (j.mAb < j.mLim || this.polvos.some(p => hypot(p.x - j.jg[0], p.z - j.jg[1]) < 90) || this.cors.some(p => p.f === 1 && hypot(p.x - j.jg[0], p.z - j.jg[1]) < 260)) continue; j.mAb = 0; j.mLim = 0; this.nascePolvo(j);
    }
  },
  marAberto(x, z) { if (this.alt(x, z) > -10 || this.seguro(x, z)) return false; for (const il of this.ils) if (il.m && hypot(x - il.x, z - il.z) < il.m.r + 45) return false; return true; },
  nascePolvo(j) {
    const p = { id: this.prox++, j, n: M.nivel(j.conta.xp), x: j.jg[0], z: j.jg[1], yaw: j.d[10], t: 0, f: 0, cd: 1.4, longe: 0, br: [], q: new Set() }, S = M.polvoT(M.cascoDe(j.conta.feitos)), novo = tipo => { const e = this.bicho(this.mol, tipo, p.x, p.z), f = M.forca(tipo, p.n); e.f = S > 1 ? { ...f, r: f.r * S, ht: f.ht * S } : f; e.hp = e.f.hp; e.po = p; e.tam = S; return e; };      // S: ele cresce junto com o barco
    p.cab = novo('polvo'); for (let k = 0; k < 4; k++) p.br.push(novo('tentaculo')); this.polvos.push(p); this.poePolvo(p); for (const o of this.naJangadaDe(j)) manda(o, { t: 'av', a: 'Algo enorme está subindo!', b: M.cascoDe(j.conta.feitos).nau ? 'Os tentáculos agarram os lados e a cabeça fica na frente.' : 'Solte o leme e corte os tentáculos.', al: 1 });
  },
  // gente em cima da jangada (ou no leme dela)
  naJangadaDe(j, r = 0) { const K = M.cascoDe(j.conta.feitos); r = max(r, K.nau ? K.raio + .8 : 4.4); return j.jg ? [...this.js.values()].filter(o => o.modo !== 2 && hypot(o.x - j.jg[0], o.z - j.jg[1]) < r) : []; },
  // cada um no seu lugar em volta do barco: dois tentáculos de cada lado; a cabeça fica atrás da jangada, ou na frente do navio, onde dá para chegar perto dela pela proa
  poePolvo(p) {
    const K = M.cascoDe(p.j.conta.feitos), S = p.cab.tam || 1, s = sin(p.yaw), c = cos(p.yaw), em = (o, u, w) => { o.x = p.x + u * c + w * s; o.z = p.z - u * s + w * c; }; em(p.cab, 0, K.nau ? K.c + .35 + 1.05 * S : -(K.c + 2.1)); p.cab.yaw = K.nau ? p.yaw + Math.PI : p.yaw;
    p.br.forEach((b, k) => { { const w = (k < 2 ? 1 : -1) * (K.nau ? K.c * (k < 2 ? .40 : .34) : 1.55 * K.e); em(b, (k & 1 ? -1 : 1) * (K.nau ? K.meia(w) + .2 + .5 * S : K.l + .75), w); } if (b.golpe < 0) { b.yaw = atan2(p.x - b.x, p.z - b.z); b.vs = 0; } else if (b.lu) { em(b.lu, b.lu.u, b.lu.w); b.yaw = atan2(b.lu.x - b.x, b.lu.z - b.z); b.vs = hypot(b.lu.x - b.x, b.lu.z - b.z); } });
  },
  passoPolvos(dt) {
    for (const p of [...this.polvos]) {
      const j = p.j; p.t += dt; if (j.mar !== this || !j.jg || !j.d || p.t > 90) { this.somePolvo(p, p.t > 90 ? ['O polvo cansou', 'Ele voltou para o fundo.'] : null); continue; }
      const dx = j.jg[0] - p.x, dz = j.jg[1] - p.z, D = hypot(dx, dz), v = min(D, 6 * dt); if (D > .01) { p.x += dx / D * v; p.z += dz / D * v; } p.yaw += M.dif(p.yaw, j.d[10]) * min(1, dt * 4); p.longe = D > 11 ? p.longe + dt : 0; if (p.longe > 3 || !this.marAberto(p.x, p.z) && p.t > 3) { this.somePolvo(p, ['Vocês escaparam do polvo', '']); continue; }
      if (p.f === 0) {
        this.poePolvo(p); if (p.t <= 2.2) continue; p.f = 1;      // agarrou: arranca uma parte da vida do barco (M.POLVO.pega), mas nunca afunda só com isso
        const mx = M.VIDAJ(j.conta.feitos), vi = min(mx, j.conta.jv === undefined ? mx : j.conta.jv), q = min(vi - 1, round(mx * M.POLVO.pega)); if (q >= 1) { this.gastaJ(j, q); for (const o of this.naJangadaDe(j)) manda(o, { t: 'av', a: 'O polvo agarrou o barco!', b: `Tirou ${q} de vida. Corte os tentáculos antes que ele quebre tudo.`, al: 1 }); } continue;
      }
      // quem está no leme ou no porão está protegido: aí o tentáculo desce no próprio barco, e só ele gasta
      const K = M.cascoDe(j.conta.feitos), S = p.cab.tam || 1, solto = o => o.modo === 0 && !(K.por && o.d && (o.bh ? o.bh[0] : o.d[2]) < K.a - .8), gente = this.naJangadaDe(j).filter(solto), ri = p.cab.f.ritmo || 1; p.cd -= dt;
      if (p.cd <= 0) {      // o tentáculo mais perto de alguém levanta e bate onde a pessoa está agora: quem sair dali escapa
        const o = gente.length ? gente[Math.floor(random() * gente.length)] : null, s = sin(p.yaw), c = cos(p.yaw); let b = null, m = o ? 6.5 * S : 99; for (const q of p.br) if (q.hp > 0 && q.golpe < 0) { const d = o ? hypot(q.x - o.x, q.z - o.z) + random() * 1.5 : random(); if (d < m) { m = d; b = q; } }
        if (b) { let u, w; if (o) { const X = o.x - p.x, Z = o.z - p.z; u = X * c - Z * s; w = X * s + Z * c; } else { const X = b.x - p.x, Z = b.z - p.z; u = (X * c - Z * s) * .3; w = (X * s + Z * c) * (.7 + random() * .5); } b.lu = { u, w, x: p.x + u * c + w * s, z: p.z - u * s + w * c }; b.golpe = 0; b.bt = false; } p.cd = (gente.length > 1 ? 1.9 : 2.7) / ri + random() * .8;
      }
      this.poePolvo(p);
      for (const b of p.br) if (b.golpe >= 0) {
        b.golpe += dt * M.LENTO; if (!b.bt && b.golpe > .5) { b.bt = true; for (const o of [...this.js.values()]) if (b.lu && solto(o) && hypot(o.x - b.lu.x, o.z - b.lu.z) < 1.2 * min(1.35, S)) this.fere(o, b.f.d, 'polvo'); this.gastaJ(j, max(5 + p.n * .4, M.VIDAJ(j.conta.feitos) * M.POLVO.bate)); if (j.mar !== this || !j.jg) break; } if (b.golpe > .85) { b.golpe = -1; b.lu = null; }
      }
    }
  },
  // levou um golpe. Sem tentáculos ou sem a cabeça, ele morre, e cada um que bateu nele ganha o prêmio inteiro
  feriuPolvo(j, e) {
    const p = e.po; p.q.add(j); p.br = p.br.filter(b => b.hp > 0); if (p.br.length && p.cab.hp > 0) return; const n = p.n;
    for (const o of p.q) if (o.mar === this) { o.conta.ch = (o.conta.ch || 0) + 1; const g = { perola: 1, carne: 2, ...(n > 6 ? { ouro: 1 } : {}), ...(n > 11 ? { obsidiana: 1 } : {}) }; this.da(o, g); this.colheu(o, g); this.derrubou(o, 'polvo'); this.xp(o.conta, 25); }
    this.somePolvo(p, ['Polvo derrotado!', 'O prêmio foi para a mochila de quem bateu nele.']);
  },
  somePolvo(p, av) {
    const l = this.mol.ini, js = new Set([...p.q, ...this.naJangadaDe(p.j, 12)]); for (const e of [p.cab, ...p.br]) { const k = l.indexOf(e); if (k >= 0) { l.splice(k, 1); this.quemVe(NILHAS, { t: 'em', i: NILHAS, e: e.id }); } } this.polvos.splice(this.polvos.indexOf(p), 1); if (av) for (const o of js) if (o.mar === this) manda(o, { t: 'av', a: av[0], b: av[1] });
  },
  fotoPolvos(j, l) {
    const e = this.mol.ini.filter(e => hypot(e.x - j.x, e.z - j.z) < 170); if (e.length) l.push(JSON.stringify([NILHAS, e.map(e => [e.id, e.f.k, r2(e.x), r2(e.z), r2(e.yaw), max(0, ceil(e.hp / e.f.hp * 100)), e.golpe >= 0 ? r2(e.golpe) : -1, round(e.vs * 10) / 10, ...(e.f.ave ? [r2(e.y), e.st, e.lev ? e.lev.id : 0] : e.na ? [r2(e.na.hb), 0, e.na.k.id, r2(e.na.u), r2(e.na.w)] : e.nvp ? [-e.nvp.id, 1 + (e.at ? 16 : 0)] : e.tam > 1 ? [e.tam] : [])])]));
  }
};
