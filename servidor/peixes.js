'use strict';
/* peixes de verdade: os cardumes moram no servidor, como o tubarão. Todo mundo vê o mesmo cardume no mesmo lugar, ele foge de quem chega perto e cada peixe pode ser pego.
   Em volta de cada ilha moram CARD cardumes, no raso; no mar aberto, FUNDOS cardumes de atum e dourado. O servidor só mexe em quem tem gente por perto.
   s = { id, k espécie, x, z meio do cardume, y rumo, v velocidade, p susto (0 a 1), n quantos eram, viv máscara de quem ainda está lá, il a ilha (ou null), tx, tz para onde vai }.
   Cada peixe fica em M.peixeNo(s, i, hora): a mesma conta aqui e na tela, então basta mandar o meio. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, random, round, floor, min, max, sin, cos, atan2, PI, exp } = Math, r2 = v => round(v * 100) / 100;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const CARD = 3, FUNDOS = 40, VE_P = 62, ACORDA = 90, RAZO = -1.15, VOLTA_P = 75;      // VOLTA_P: segundos até um peixe novo entrar no cardume
const LUTA_P = { base: .52, lanca: .25, susto: .14 };      // chance de pegar: com a mão, a mais com a lança na mão, e a menos com o cardume assustado

module.exports = {
  // um lugar bom para o cardume: água de 1,3 a 4,5 m em volta da ilha
  lugarPeixe(il, a) { for (let r = il.m.r * .55; r < il.m.r * 1.7; r += 1) { const x = il.x + cos(a) * r, z = il.z + sin(a) * r, h = this.alt(x, z); if (h < -1.35) { const e = 1 + random() * 5, X = x + cos(a) * e, Z = z + sin(a) * e; return this.alt(X, Z) < -1.3 ? [X, Z] : [x, z]; } } return null; },
  novoCardume(id, il) {
    const s = { id, il, v: .5, p: 0, y: random() * 6.28, em: 0, volta: VOLTA_P }; if (il) { const q = id % 8; s.k = q === 0 ? 'sardinha' : q === 1 ? 'robalo' : random() < .45 ? 'baiacu' : 'sardinha'; const l = this.lugarPeixe(il, random() * 6.28); if (!l) return null; [s.x, s.z] = l; }
    else { s.k = random() < .8 ? 'atum' : 'dourado'; for (let t = 0; t < 60; t++) { s.x = (random() * 2 - 1) * (M.NEBLINA - 80); s.z = (random() * 2 - 1) * (M.NEBLINA - 80); if (hypot(s.x, s.z) < M.NEBLINA - 60 && this.alt(s.x, s.z) < -9 && !M.LUGARES.some(l => hypot(s.x - l[0], s.z - l[1]) < 90)) break; } }
    s.n = M.PXN[s.k]; s.viv = (1 << s.n) - 1; s.tx = s.x; s.tz = s.z; return s;
  },
  passoPeixes(dt, ag) {
    if (!this.pxs) this.pxs = new Map(); const js = [...this.js.values()]; if (!js.length) return; const na = js.filter(j => this.naAguaP(j));
    if (ag > (this.pxA || 0)) { this.pxA = ag + 1500;      // quem dorme e quem acorda: cardume longe de todo mundo não gasta nada
      const quer = (id, il, x, z, r) => { const t = this.pxs.has(id), perto = js.some(j => hypot(j.x - x, j.z - z) < r); if (perto && !t) { const s = this.novoCardume(id, il); if (s) this.pxs.set(id, s); } else if (t && !perto && !js.some(j => hypot(j.x - this.pxs.get(id).x, j.z - this.pxs.get(id).z) < ACORDA)) this.pxs.delete(id); };
      for (const il of this.ils) if (il.m && il.m.b !== 'vulcao' && !il.sink) for (let q = 0; q < CARD; q++) quer(il.i * 8 + q, il, il.x, il.z, il.m.r + ACORDA);
      for (const [id, s] of this.pxs) if (s.il && (!s.il.m || s.il.sink > .6)) this.pxs.delete(id);
      if (!this.pxF) this.pxF = Array.from({ length: FUNDOS }, (_, i) => this.novoCardume(4000 + i, null)); for (const s of this.pxF) if (js.some(j => hypot(j.x - s.x, j.z - s.z) < ACORDA)) this.pxs.set(s.id, s); else this.pxs.delete(s.id);
    }
    for (const s of this.pxs.values()) {
      // foge de quem está na água, e um pouco de barco que passa correndo
      let fx = 0, fz = 0, f = 0; const longe = s.il ? 5.2 : 7.5;
      for (const j of na) { const dx = s.x - j.x, dz = s.z - j.z, d = hypot(dx, dz); if (d < longe) { const q = 1 - d / longe, e = q * (.18 + min(1, Math.abs(j.d[5] || 0) / 3) * 1.1); fx += dx / (d || 1) * e; fz += dz / (d || 1) * e; f = max(f, e); } }
      for (const j of js) if (j.modo === 1 && (j.d ? Math.abs(j.d[11]) : 0) > 2.5 || j.pl && this.js.get(j.pl)?.pb && Math.abs(this.js.get(j.pl).pb[4]) > 2.5) { const dx = s.x - j.x, dz = s.z - j.z, d = hypot(dx, dz); if (d < 5) { const q = 1 - d / 5; fx += dx / (d || 1) * q; fz += dz / (d || 1) * q; f = max(f, q); } }
      s.p = f > .02 ? min(1, s.p + dt * f * 5) : max(0, s.p - dt * .22);
      if (hypot(s.tx - s.x, s.tz - s.z) < 1.2 || (s.em -= dt) < 0) { s.em = 6 + random() * 9; const a = s.il ? atan2(s.z - s.il.z, s.x - s.il.x) + (random() - .5) * .9 : random() * 6.28, l = s.il ? this.lugarPeixe(s.il, a) : [s.x + cos(a) * 26, s.z + sin(a) * 26]; if (l) { s.tx = l[0]; s.tz = l[1]; } }
      let dx = s.tx - s.x, dz = s.tz - s.z, l = hypot(dx, dz) || 1; dx = dx / l + fx * 3.2; dz = dz / l + fz * 3.2; l = hypot(dx, dz) || 1; const alvo = s.p > .12 ? 1.2 + 4.2 * s.p : s.il ? .55 : 1.5; s.v += (alvo - s.v) * (1 - exp(-dt * (alvo > s.v ? 5 : .9))); s.y += M.dif(s.y, atan2(dx, dz)) * (1 - exp(-dt * (s.p > .12 ? 6 : 1.4)));
      // nunca vai para a areia: no raso ele escorre de lado, pela praia
      const lim = s.il ? RAZO : -5; for (const g of [0, .5, -.5, 1, -1, 1.6, -1.6, 2.4, -2.4, PI]) { const y = s.y + g, x = s.x + sin(y) * s.v * dt, z = s.z + cos(y) * s.v * dt; if (this.alt(x + sin(y) * 1.1, z + cos(y) * 1.1) < lim && this.livrePx(x, z)) { if (g) s.y += g * min(1, dt * 7); s.x = x; s.z = z; break; } if (g === PI) { s.tx = s.x; s.tz = s.z; } }
      if (s.viv !== (1 << s.n) - 1 && (s.volta -= dt) < 0) { s.volta = VOLTA_P; for (let i = 0; i < s.n; i++) if (!(s.viv & 1 << i)) { s.viv |= 1 << i; break; } }
    }
  },
  naAguaP(j) { if (!j.d || j.modo === 1) return false; const y = j.d[2]; return j.modo === 2 || this.alt(j.x, j.z) < -.25 && y < -.1 && !this.noConves(j.x, j.z); },
  livrePx(x, z) { return !(this.nv.f && hypot(x - M.NAVIO.x, z - M.NAVIO.z) < 24); },
  fotoPeixes() {
    if (!this.pxs || !this.pxs.size) { for (const j of this.js.values()) if (j.pxN) { j.pxN = 0; manda(j, { t: 'px', l: [] }); } return; }
    for (const j of this.js.values()) { const l = []; for (const s of this.pxs.values()) { const d = hypot(s.x - j.x, s.z - j.z); if (d < VE_P) l.push([d, s]); } l.sort((a, b) => a[0] - b[0]); l.length = min(l.length, 3); if (l.length || j.pxN) manda(j, { t: 'px', l: l.map(([, s]) => [s.id, M.PXS.indexOf(s.k), r2(s.x), r2(s.z), r2(s.y), s.viv, r2(s.p), r2(s.v)]) }); j.pxN = l.length; }
  },
  // pegar um peixe com a mão ou com a lança: só quem está na água e perto dele
  pegaPeixe(j, d) {
    const ag = Date.now(), s = this.pxs && this.pxs.get(d.i | 0), i = d.f | 0, c = j.conta; if (!s || i < 0 || i >= s.n || !(s.viv & 1 << i) || ag < (j.pxT || 0) || !this.naAguaP(j)) return; j.pxT = ag + 1100;
    if (hypot(s.x - j.x, s.z - j.z) > 2.6 + 2.2 * M.PXR[s.k]) return manda(j, { t: 'pp', ok: 0 });      // conta do meio do cardume: o relógio de um aparelho lento atrasa, e o lugar exato do peixe não bateria
    const arma = c.feitos.lanca ? LUTA_P.lanca : 0; if (random() > LUTA_P.base + arma - LUTA_P.susto * s.p) { s.p = 1; return manda(j, { t: 'pp', ok: 0 }); }
    s.viv &= ~(1 << i); s.p = 1; const k = s.k, P = M.PEIXE[k], kg = max(.05, r2(P.kg[0] + (P.kg[1] - P.kg[0]) * random() ** 2.8)); c.pz = c.pz || {}; const q = c.pz[k] || [0, 0], rec = kg > q[1] && q[0] > 0; c.pz[k] = [q[0] + 1, max(q[1], kg)];
    manda(j, { t: 'pp', ok: 1, k, kg, rec: rec ? 1 : undefined, novo: q[0] ? undefined : 1 }); this.da(j, { [k]: 1 }); this.mis(j, 'c', [k, 'peixe']); this.xp(c, P.xp); this.mudou(j);
  }
};
