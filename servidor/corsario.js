'use strict';
/* navio pirata do mar aberto: aparece atrás de quem navega longe das ilhas, persegue o barco e atira de canhão. Quem leva saque chama mais atenção.
   this.cors = [{ id (na tela ele é -id), j (quem ele persegue), n (nível), x, z, yaw, v, f (1 perseguindo, 4 indo embora, 5 afundando), t, vc (vida do casco), g [tripulação], q (quem bateu neles), em (quantos inimigos no convés) }].
   Ele também serve de "ataque" para reageP e canhaoP (servidor/piratas.js): K é o casco, CV os postos no convés, nc quantos canhões, raiva em quem atiram, il uma ilha de mentira com a tripulação dentro.
   Por isso o canhão, a pistola e a luta no convés são os mesmos da balsa que ataca as casas.
   A tripulação fica em this.mol.ini, como o polvo: golpe, flecha e vida valem sem código a mais. Sem ninguém vivo a bordo, o navio afunda e o saque fica boiando.
   Encostado por alguns segundos, quem luta de espada pula para o barco da pessoa (abordagem): e.na é o lugar dele lá dentro.
   Para escapar: chegar a uma ilha ou ao Navio Mercante, ou abrir distância. Com o barco da pessoa parado, ele encosta de lado, e dá para pular de um convés para o outro. Com um inimigo no convés, ele para.
   CORSARIO=segundos de mar aberto até ele vir, no ambiente, é para testar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { carga, vazio } = require('./contas.js');
const { hypot, atan2, sin, cos, PI, min, max, abs, random, round, floor, exp } = Math, r2 = v => round(v * 100) / 100, NILHAS = M.LUGARES.length;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const TESTE = +process.env.CORSARIO || 0, NIVEL = 5, NV = 12, NC = 3, K = M.casco(NV), COD = NV | NC << 5 | 256 | 2048;      // COD: o mesmo código do navio de um jogador (3 canhões, lanternas e a vela preta dos piratas)
const POSTO = [[0, 2.05], [.85, -1.35], [-1.2, 1.35], [1.2, 1.35], [-1.35, -.75], [1.45, -.45], [-.6, .95]];      // onde cada um fica: o artilheiro na proa, o capitão perto do timão
const TERRA = 22, RUMO = 24;      // a quantos metros de uma ilha eles desistem, e de quanto o navio passa longe dela
const VENTO = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];

module.exports = {
  // uma vez por segundo
  chamaCorsario() {
    if (this.jogo.recente(180e3)) return;
    const escuro = M.noite(Date.now()); for (const j of this.js.values()) {
      const c = j.conta; if (j.modo !== 1 || !j.jg || !j.d || !c.feitos.vela && !c.feitos.nau || M.nivel(c.xp) < NIVEL || !this.marAberto(j.x, j.z)) continue;
      j.mCo = (j.mCo || 0) + 1 + min(1.5, carga(c) / 60) + (escuro ? .4 : 0); if (!j.mCoL) j.mCoL = TESTE || 80 + random() * 90;
      if (j.mCo < j.mCoL || this.cors.some(p => hypot(p.x - j.x, p.z - j.z) < 420) || this.polvos.some(p => hypot(p.x - j.x, p.z - j.z) < 120)) continue; if (this.nasceCorsario(j)) j.mCo = j.mCoL = 0;
    }
  },
  // vem de trás, ou de longe pela frente
  nasceCorsario(j) {
    const n = M.nivel(j.conta.xp), fr = random() < .5; let X = 0, Z = 0, ok = false; for (let k = 0; k < 40 && !ok; k++) { const f = k < 14 ? fr : !fr, a = j.d[10] + (f ? 0 : PI) + (random() - .5) * (1 + k * .16), r = f ? 200 + random() * 50 : 105 + random() * 35; X = j.jg[0] + sin(a) * r; Z = j.jg[1] + cos(a) * r; ok = this.marAberto(X, Z) && hypot(X, Z) < M.NEBLINA - 20; } if (!ok) return false;
    const p = { id: this.prox++, j, n, nv: n, x: X, z: Z, yaw: atan2(j.jg[0] - X, j.jg[1] - Z), v: 8, f: 1, t: 0, cc: 5, vc: 170 + n * 30, bat: 0, longe: 0, g: [], q: new Set(), n0: min(6, 3 + floor((n - 2) / 5)) + 1, raiva: new Map(), temA: 1, K, CV: POSTO, nc: NC, nt: n > 9 ? 2 : 1, wm: K.cab.w1 + .45, em: 0, lado: random() < .5 ? 1 : -1, nvp: 1 };
    p.il = { i: -p.id, ini: p.g, atq: p, conta: j.conta };
    for (let k = 0; k < p.n0; k++) {
      const cap = !k, art = k === p.n0 - 1 ? 1 : 0, at = !cap && !art && (k === 1 || k === 3 && n > 9) ? 1 : 0, e = this.bicho(this.mol, cap ? 'capitao' : 'pirata', X, Z), b = M.BICHOS[e.tipo];
      e.f = { ...b, hp: round(min(260, 55 + n * 9) * (cap ? 1.8 : at ? .75 : 1)), d: round(min(20, 4 + n * .9)) + (cap ? 3 : 0) }; e.hp = e.f.hp; Object.assign(e, { nvp: p, pir: 1, bordo: true, lug: k, dk: [...POSTO[art ? 0 : (k + 1) % POSTO.length]], art, at, alvoT: null, mira: 0, y: 0, cd: 1 + random() }); p.g.push(e);
    }
    this.cors.push(p); this.poeTrip(p); for (const o of this.naJangadaDe(j, 6)) manda(o, { t: 'av', a: 'Navio pirata!', b: `Vem do ${VENTO[(round(atan2(X - j.x, -(Z - j.z)) / (PI / 4)) + 8) % 8]} atrás de você. Fuja para uma ilha ou derrube a tripulação.`, al: 1 }); return true;
  },
  poeTrip(p) { const s = sin(p.yaw), c = cos(p.yaw); for (const e of p.g) { if (e.na) continue; const [u, w] = e.dk; e.x = p.x + u * c + w * s; e.z = p.z - u * s + w * c; if (e.olha === undefined) e.yaw = p.yaw; } },
  passoCorsarios(dt) {
    const ag = Date.now(); for (const p of [...this.cors]) {
      p.t += dt; if (p.f === 5) { if (p.t > 6) this.cors.splice(this.cors.indexOf(p), 1); continue; } const j = p.j; let alvo = null;
      if (p.f === 1) {
        const J = j.mar === this && j.jg && (p.em || hypot(j.x - j.jg[0], j.z - j.jg[1]) < 70) ? j.jg : null, av = (a, b) => { for (const o of new Set([j, ...this.naJangadaDe(j, 6)])) if (o.mar === this) manda(o, { t: 'av', a, b }); };
        if (!J) this.vaiEmbora(p); else if (!p.em && (this.seguro(J[0], J[1]) || this.ils.some(il => il.m && il.est !== 2 && hypot(J[0] - il.x, J[1] - il.z) < il.m.r + TERRA))) { this.vaiEmbora(p); av('Os piratas desistiram', 'Eles não chegam perto da terra.'); }
        else { const D = hypot(J[0] - p.x, J[1] - p.z); p.longe = D > 260 ? p.longe + dt : 0; if (!p.em && (p.longe > 6 || p.t > 240 && !p.g.some(e => e.na))) { this.vaiEmbora(p); av('Você despistou o navio pirata', ''); this.xp(j.conta, 10); } else alvo = J; }
      }
      let mira = p.yaw, vm = 11, ac = .7; if (alvo) {
        const Kj = M.cascoDe(j.conta.feitos), jv = j.modo === 1 && j.d ? j.d[11] : 0, jy = j.d ? j.d[10] : 0, vx = sin(jy) * jv, vz = cos(jy) * jv, D = hypot(alvo[0] - p.x, alvo[1] - p.z), q = min(3.5, D / 13), s = sin(jy), c = cos(jy); p.jx = alvo[0]; p.jz = alvo[1]; p.raiva.set(j.id, ag + 4e3);
        if (abs(jv) < 2 && D < 38) {      // o barco da pessoa está parado: encosta de lado, devagar
          const l = p.lado * (K.l + Kj.l + .7), X = alvo[0] + c * l, Z = alvo[1] - s * l, e = hypot(X - p.x, Z - p.z), k = min(e, 1.6 * dt) / (e || 1); ac = 1.4; if (e > 9) { mira = atan2(X - p.x, Z - p.z); vm = min(8, max(2.5, e * .4)); } else { mira = abs(M.dif(p.yaw, jy)) > PI / 2 ? jy + PI : jy; vm = 0; p.x += (X - p.x) * k; p.z += (Z - p.z) * k; }
        } else {
          let X = alvo[0] + vx * q, Z = alvo[1] + vz * q; if (D < 34) { const l = p.lado * 17; X = alvo[0] + c * l + s * 9 + vx; Z = alvo[1] - s * l + c * 9 + vz; } mira = atan2(X - p.x, Z - p.z); vm = min(12.5, max(9 + p.n * .15, jv * .97)) * (D > 110 ? 1.35 : D > 60 ? 1.17 : D < 24 ? .8 : 1);
        }
        // abalroou
        p.bat -= dt; const enc = K.rb + Kj.rb; if (D < enc + 1.2 && p.bat <= 0) { const rel = hypot(sin(p.yaw) * p.v - vx, cos(p.yaw) * p.v - vz); if (rel > 3) { p.bat = 3; const ari = j.conta.feitos.na; this.gastaJ(j, min(45, (rel - 2) * 2.4) * (ari ? .35 : 1), 'navio pirata'); if (ari) { this.fereCasco(j, p, 30 + rel * 6); if (p.f !== 1) continue; } p.v *= -.25; if (j.mar !== this || !j.jg) { this.vaiEmbora(p); alvo = null; } } }
        if (alvo && D < K.l + Kj.l + .35 && D > .01) { p.x -= (alvo[0] - p.x) / D * dt * 4; p.z -= (alvo[1] - p.z) / D * dt * 4; }
      } else if (p.f === 4) { mira = p.sai; vm = 13; if (!p.em && (p.t > (p.g.some(e => e.na) ? 90 : 26) || ![...this.js.values()].some(o => hypot(o.x - p.x, o.z - p.z) < 300))) { this.tiraTrip(p); this.cors.splice(this.cors.indexOf(p), 1); continue; } }
      if (p.em) { vm = 0; ac = 1.6; mira = p.yaw; }      // lutando no convés: o navio para
      else for (const il of this.ils) if (il.m) { const dx = p.x - il.x, dz = p.z - il.z, d = hypot(dx, dz), R = il.m.r + RUMO; if (d < R + 20) { const y = atan2(dx, dz), lado = M.dif(y, mira) > 0 ? 1 : -1; mira = d < R ? y : y + lado * 1.35; } }      // dá a volta nas ilhas
      p.yaw += max(-1, min(1, M.dif(p.yaw, mira))) * (1 - exp(-dt * 1.3)); p.v += (vm * (abs(M.dif(p.yaw, mira)) > 1.4 ? .6 : 1) - p.v) * (1 - exp(-dt * ac)); p.x += sin(p.yaw) * p.v * dt; p.z += cos(p.yaw) * p.v * dt; this.poeTrip(p); this.reageP(p.il, p, dt, ag); this.poeTrip(p); this.abordagem(p, dt, ag);
    }
  },
  /* a abordagem: e.na = { k (dono do barco), u, w, lv, esc, hb }, as contas de dentro do navio que os animais usam (andaNau, em servidor/gado.js): eles sobem na cabine e descem ao porão pela escada.
     Só vai quem luta de espada: até 3 em navio, 1 em jangada. O capitão, o artilheiro e os da pistola ficam no navio deles. Com gente deles a bordo, o canhão não atira */
  abordagem(p, dt, ag) {
    const k = p.j, J = k.mar === this && k.jg && k.d && k.d[11] > -90 ? k.jg : null, la = p.g.filter(e => e.na), foi = J && p.uJ && hypot(J[0] - p.uJ[0], J[1] - p.uJ[1]) > 25; p.uJ = J ? [J[0], J[1]] : null; if (!J || foi) {      // o barco afundou, ou foi parar em outro lugar
      for (const e of la) this.voltaTrip(p, e); p.tA = 0; return; }
    const K = M.cascoDe(k.conta.feitos), Y = k.d[10], s = sin(Y), c = cos(Y), perto = hypot(J[0] - p.x, J[1] - p.z) < p.K.l + K.l + 1.7, no = (x, z) => [(x - J[0]) * c - (z - J[1]) * s, (x - J[0]) * s + (z - J[1]) * c], gente = [];
    for (const o of this.js.values()) {      // quem está no barco: no leme, no convés, no porão ou no alto da cabine
      if (!o.d || o.modo === 2 || hypot(o.x - J[0], o.z - J[1]) > K.raio + 1) continue; const le = o === k && o.modo === 1 || o.pl === k.id, [u, w] = le ? K.ass : no(o.x, o.z); if (!le && !M.noCasco(K, u, w, .3)) continue;
      const h = le ? K.a + K.ass[2] : o.bh ? o.bh[0] : K.a; gente.push({ o, u, w, h, po: K.por && h < K.a - .7 ? -1 : K.esc && h > K.a + 1.2 ? 1 : 0, vale: !o.tom && !o.imo && !o.h && ag >= (o.imune || 0) && ag >= (o.calma || 0) && !this.seguro(o.x, o.z) });
    }
    const alvos = gente.filter(g => g.vale);
    if (p.f === 1 && perto && !p.em && abs(k.d[11]) < 2 && alvos.length) {
      p.tA = (p.tA || 0) + dt; const l = p.g.filter(e => e.bordo && !e.at && !e.art && e.tipo !== 'capitao' && e.golpe < 0);
      if (p.tA > 5 && l.length && la.length < (K.nau ? 3 : 1)) {
        const [pu, pw] = no(p.x, p.z), e = l.sort((a, b) => hypot(a.x - J[0], a.z - J[1]) - hypot(b.x - J[0], b.z - J[1]))[0], w = max(-K.c * .55, min(K.c * .45, no(e.x, e.z)[1])); e.na = { k, u: (pu > 0 ? 1 : -1) * (K.meia(w) - .5), w, lv: 0, hb: K.a, vs: 0 }; e.bordo = false; e.cd = 1; e.sem = 0; la.push(e); p.tA = 5 - 2.4;
        if (!p.avA) { p.avA = 1; for (const g of gente) manda(g.o, { t: 'av', a: 'Piratas no seu barco!', b: 'Eles pularam no convés. Solte o leme e lute.', al: 1 }); }
      }
    } else p.tA = 0;
    for (const e of la) {
      const a = e.na; e.cd -= dt; e.vs = 0; let m = 1e9, g = null; for (const q of alvos) { const d = hypot(q.u - a.u, q.w - a.w) + (q.po !== (a.lv || 0) ? 6 : 0); if (d < m) { m = d; g = q; } }
      const junto = g && hypot(g.u - a.u, g.w - a.w) < e.f.al && abs(g.h - a.hb) < 1.3;
      if (e.golpe >= 0) {
        e.golpe += dt; if (!e.bt && e.golpe > .5) { e.bt = true; if (e.mira) { const q = alvos.find(q => q.o.id === e.mira); if (q && hypot(q.u - a.u, q.w - a.w) < e.f.al + .5 && abs(q.h - a.hb) < 1.5) this.fere(q.o, max(1, round(e.f.d * .7)), e.tipo, { y: r2(atan2(q.o.x - e.x, q.o.z - e.z)) }); } else if (!gente.length) this.gastaJ(k, 4, 'navio pirata'); if (!k.jg || !p.g.includes(e)) return; }
        if (e.golpe > .85) { e.golpe = -1; e.cd = .8 + random() * .6; }
      } else if (g) { e.sem = 0; if (junto && a.esc === undefined) { if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.mira = g.o.id; } } else { const q = e.id * 2.4; this.andaNau(a, K, g.po, g.u + cos(q) * .5, g.w + sin(q) * .5, dt, .5); e.vs = a.vs; a.vs = 0; } }
      else {      // ninguém para bater: quebra o barco, e depois volta
        e.sem += dt; if (!gente.length && e.cd <= 0) { e.golpe = 0; e.bt = false; e.mira = 0; e.cd = 1.4; } if (e.sem > (p.em && perto ? 1.5 : gente.length ? 1e9 : 12)) { this.voltaTrip(p, e); continue; }
      }
      const n = la.find(o => o !== e && o.na && (o.na.lv || 0) === (a.lv || 0) && hypot(o.na.u - a.u, o.na.w - a.w) < .75); if (n && a.esc === undefined) { const x = a.u - n.na.u, z = a.w - n.na.w, d = hypot(x, z) || 1, l = max(.2, K.meia(a.w) - .5); a.u = max(-l, min(l, a.u + (x / d || .5) * dt)); a.w += z / d * dt; }
      e.x = J[0] + a.u * c + a.w * s; e.z = J[1] - a.u * s + a.w * c; const y = g && (junto || e.golpe >= 0) ? atan2(g.o.x - e.x, g.o.z - e.z) : e.vs > .2 ? Y + a.yr : e.yaw; e.yaw += M.dif(e.yaw, y) * (1 - exp(-dt * 9));
    }
  },
  voltaTrip(p, e) { e.na = null; e.bordo = true; e.golpe = -1; e.dk = [...POSTO[(e.lug + 1) % POSTO.length]]; this.poeTrip(p); },
  vaiEmbora(p) { if (p.f !== 1) return; p.f = 4; p.t = 0; p.sai = p.jx === undefined ? p.yaw : atan2(p.x - p.jx, p.z - p.jz); },
  // bala de canhão ou proa de ferro no casco. No zero, afunda com quem estiver a bordo
  fereCasco(j, p, d) { p.q.add(j); p.raiva.set(j.id, Date.now() + 30e3); p.vc -= d; if (p.vc > 0 || p.f === 5) return; for (const e of p.g) { j.conta.mt = (j.conta.mt || 0) + 1; this.xp(j.conta, e.f.xp); } this.tiraTrip(p); this.afunda(p); },
  tiraTrip(p) { const l = this.mol.ini; for (const e of p.g) { const k = l.indexOf(e); if (k >= 0) { l.splice(k, 1); this.quemVe(NILHAS, { t: 'em', i: NILHAS, e: e.id }); } } p.g.length = 0; },
  // levou um golpe; dano já conta
  fereTrip(j, e, dano) {
    const p = e.nvp, l = this.mol.ini; e.hp -= dano; e.golpe = -1; e.brabo = 9; e.alvo = j.id; p.q.add(j); p.raiva.set(j.id, Date.now() + 30e3); if (e.hp > 0) return; j.conta.mt = (j.conta.mt || 0) + 1; const k = l.indexOf(e), g = p.g.indexOf(e); if (k >= 0) l.splice(k, 1); if (g >= 0) p.g.splice(g, 1); this.quemVe(NILHAS, { t: 'em', i: NILHAS, e: e.id }); this.derrubou(j, e.tipo); this.xp(j.conta, e.f.xp); if (!p.g.length) this.afunda(p);
  },
  afunda(p) {
    if (p.f === 5) return; p.f = 5; p.t = 0; const n = p.n, itens = { ...vazio(), metal: 5 + (n >> 1), barra: 2 + floor(n / 5), tabua: 6, pano: 4, perola: 1 + (n > 10 ? 1 : 0), ouro: n > 7 ? 2 : 0 }, b = { id: this.prox++, x: r2(p.x), z: r2(p.z), h: .1, itens, n: '', s: 1, de: p.j.conta.id, ate: 0 }; this.poeNoChao(b); this.todos({ t: 'bo', b: this.desenho(b) }); const mo = 15 + n * 3;
    for (const o of p.q) if (o.mar === this) { o.conta.ch = (o.conta.ch || 0) + 1; o.conta.moedas = (o.conta.moedas | 0) + mo; this.xp(o.conta, 30); this.mudou(o); manda(o, { t: 'av', a: 'Navio pirata afundado!', b: `O saque ficou boiando no mar. Você ganhou ${mo} moedas.` }); }
  },
  // o que vai para a tela, na mesma lista da balsa: [-id, x, z, yaw, fase, vivos, eram, 0, 0, 0, 0, código do navio]
  fotoCorsarios(j, n) { for (const p of this.cors) if (hypot(p.x - j.x, p.z - j.z) < 380) n.push([-p.id, r2(p.x), r2(p.z), r2(p.yaw), p.f, p.g.length, p.n0, 0, 0, 0, 0, COD]); }
};
