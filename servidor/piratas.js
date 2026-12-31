'use strict';
/* piratas: bots que chegam de jangada na ilha de quem está jogando, quebram a casa até achar o baú, levam uma parte e fogem.
   il.atq = o ataque em andamento nesta ilha: { f (fase), x, z, yaw (a balsa deles), d (quanto falta até a praia), ... }
     f: 1 vindo pelo mar, 2 em terra, 3 fugindo, 4 indo embora, 5 a jangada afunda, 6 derrotados: a jangada fica GUARDA segundos na praia, para quem venceu tomar (tomaJangada, em nau.js)
   Cada pirata fica em il.ini, junto com o que seria um caranguejo: por isso golpe, flecha, vida e mira valem para eles sem código a mais.
     at: 1, o que atira de pistola (fica de longe e troca de lugar; a bala vai para onde a pessoa estava quando ele mirou); medo: segundos em que recua para se curar (uma vez só, fugiu); rc: segundos dando um passo para trás depois de bater
     caca: vai atrás dos animais, e só depois do baú; bi: o animal em que está batendo;
     pir: 1; bordo: está na jangada; y: altura dos pés; saco: leva o roubo; peca: a parede em que está batendo
     art: o artilheiro, que fica na balsa quando os outros desembarcam; dk: onde ele está no convés [lado, frente]
   A balsa deles é um barco de nível M.JAN_NV com um canhão na proa. No mar e na praia, quem está a bordo reage (reageP): o canhão atira em quem ataca ou chega perto, os de pistola também, e quem sobe no convés apanha. Bala de canhão acerta neles e afunda a balsa (A.vc) enquanto ela está no mar.
   Na conta: c.pt (segundos de jogo até o próximo ataque), c.dn (peças machucadas: chave -> % de vida), c.qb (peças quebradas, para consertar), c.cq (quanto resta de cada lado do cercado; sem isso, está inteiro), c.lp (roubo que ainda não saiu da ilha).
   Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { mascara, bauDe, vazio } = require('./contas.js');
const { hypot, atan2, sin, cos, PI, min, max, abs, floor, ceil, round, random } = Math, r2 = v => Math.round(v * 100) / 100, CASAS = M.CASAS;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const CADA = +process.env.PIRATAS || 0;                                          // só para teste: segundos entre um ataque e outro
const GUARDA = 240, BATE = 12, RITMO = 1.1, ABRE = 9, LEVA = .1, BATEG = 14, VMAR = 4.5, SOBE = .9;       // quanto cada pancada tira de uma peça, segundos entre pancadas, segundos para abrir o baú, parte que levam, dano em animal, velocidade da jangada, maior degrau
const AVISA = [90, 140, 200, 270, 380, 520];                                    // de que distância o farol de cada nível avisa
const VENTO = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'];
const NB = M.casco(M.JAN_NV), CONVES = [[0, 1.35], [-1.25, .75], [1.25, .75], [-1.25, -.75], [1.2, -.55], [0, -1.2], [-.75, -2.4], [.35, -2.6]];      // onde cada um vai na balsa
const TCAN = 62, PERTO = 24;      // alcance do canhão deles, e de que distância quem nunca mexeu com eles vira alvo

module.exports = {
  /* ── quando atacam: só com o dono jogando e perto de casa. O relógio para enquanto ele não está ── */
  chamaPiratas(ag) {
    if (this.jogo.recente(180e3)) return;      // acabou de atualizar: 3 minutos de paz
    for (let i = 0; i < CASAS; i++) {
      const il = this.ils[i], c = il.conta, j = c && c.j; if (!j || il.atq || j.mar !== this || ag - j.mexeu > 90e3) continue;
      if (c.xp < M.INICIANTE || !bauDe(c) || c.escudo > ag) continue; let n = 0; for (const k of M.ITENS) n += c.bau[k]; if (n < 10) continue;
      if (!(c.pt >= 0)) c.pt = CADA || 240 + random() * 180; if ((c.pt -= 1 - this.petCasa(c, 'medo')) > 0) { this.latePet(il, c); continue; } c.pt = 0;
      if (hypot(j.x - il.x, j.z - il.z) > il.m.r + 120) continue; if (!this.ataca(il)) c.pt = 45;
    }
  },
  /* por onde a jangada chega: uma linha reta de água funda até a praia, longe do cais */
  // Entre os lugares que servem, escolhem o que fica longe de quem está na ilha e perto do baú
  rota(il) {
    const j = il.conta && il.conta.j, b = il.conta && bauDe(il.conta), boas = [], nota = r => (j ? min(70, hypot(il.x + r.lx - j.x, il.z + r.lz - j.z)) * .6 : 0) - (b ? hypot(r.lx - b[0], r.lz - b[1]) * .5 : 0) + random() * 12, m = il.m, P = m.pier, l = []; for (let k = 0; k < 40; k++) l.push(k * PI / 20 + random() * .1); l.sort(() => random() - .5);
    for (const longe of [300, 230, 170]) { for (const a of l) {
      const u = cos(a), w = sin(a); let d = m.r * 1.5; while (d > 5 && M.altM(m, u * d, w * d) < -.75) d -= .5; if (d < 12) continue;
      const ab = M.bracos(m, M.nvCais(mascara(il.conta))), cais = q => P && abs(u * q) < (ab ? 21 : 9) && w * q < P.z1 + 4 && w * q > P.z0 - (ab > 2 ? 40 : ab ? 24 : 14); let ok = !cais(d);
      for (let q = d + 5; q < longe && ok; q += 5) if (this.alt(il.x + u * q, il.z + w * q) > -1.1 || cais(q) || hypot(il.x + u * q, il.z + w * q) > M.NEBLINA - 25) ok = false;
      if (ok) { const r = { u, w, fim: d + 3.1, d: longe, lx: u * (d - 1.5), lz: w * (d - 1.5) }; r.q = nota(r); boas.push(r); if (boas.length > 8) break; }
    } if (boas.length) break; }
    return boas.length ? boas.reduce((a, b) => b.q > a.q ? b : a) : null;
  },
  ataca(il) {
    const c = il.conta, r = this.rota(il); if (!r) return false; const nv = M.nivel(c.xp); let n = 2 + floor((nv - 2) / 3), gr = 0;
    for (const o of this.js.values()) if (o.conta !== c && this.jogo.noGrupo(c, o.conta) && hypot(o.x - il.x, o.z - il.z) < il.m.r + 150) gr++;      // com gente do grupo ajudando vêm mais
    const B = this.bandoDe(il); n = max(2, min(6, n)) + min(1, gr) + this.maisP(B); const art = nv > 3 ? 1 : 0; n += art; const A = il.atq = { B, cc: 4, vc: round((180 + nv * 22) * (1 + .08 * (B - 1))), raiva: new Map(), nv, ...r, f: 1, t: 0, x: 0, z: 0, yaw: atan2(-r.u, -r.w), n0: n, ab: 0, leva: null, av: false, suja: true, G: null, C: null, V: null, quebrou: 0, cap: nv > 4 || B > 3, para: 0, mortos: 0, mata: min(3, 1 + floor(nv / 4)) };
    A.temA = art; const cacam = this.gado.some(a => a.dono === c.id && a.i === il.i && !a.mas) ? n - art > 3 ? 2 : 1 : 0;      // um ou dois vão atrás dos animais
    il.ini = []; this.poeNavio(il);
    for (let k = 0; k < n; k++) {
      const dois = A.cap && k === 1 && B > 7, tipo = A.cap && !k || dois ? 'capitao' : 'pirata', b = M.BICHOS[tipo], ar = art && k === n - 1, at = !ar && !dois && n > 2 && nv > 2 && k < n - art - cacam && (k === 1 || k === 3 && nv > 9) ? 1 : 0, f = { ...b, hp: Math.round(min(420, 55 + nv * 10) * (dois ? 1.5 : k || !A.cap ? at ? .75 : 1 : 2) * this.vidaB(B)), d: Math.round(min(24, 4 + nv * .8)) + (dois ? 3 : k || !A.cap ? 0 : 5) + this.danoB(B) };
      il.ini.push({ id: this.prox++, tipo, f, hp: f.hp, x: A.x, z: A.z, y: -50, yaw: A.yaw, cd: random(), golpe: -1, bt: false, rec: 0, kx: 0, kz: 0, brabo: 0, alvo: null, vs: 0, pir: 1, bordo: true, saco: false, lug: k, dk: [...CONVES[ar ? 0 : (k + art) % CONVES.length]], art: ar, peca: null, mira: 0, preso: 0, bi: 0, caca: !ar && k >= n - art - cacam, at, medo: 0, rc: 0, alvoT: null });
    }
    this.armaBando(il, A); this.poeNavio(il); return true;
  },
  poeNavio(il) {
    const A = il.atq, s = sin(A.yaw), c = cos(A.yaw); A.x = il.x + A.u * A.d; A.z = il.z + A.w * A.d;
    for (const p of il.ini) if (p.bordo) { const [u, w] = p.dk || (p.dk = [...CONVES[p.lug % CONVES.length]]); p.x = A.x + u * c + w * s; p.z = A.z + w * c - u * s; if (p.olha === undefined) p.yaw = A.yaw; p.y = -50; }
  },
  // a altura de um bicho ou pirata, para a flecha
  altB(e) { return e.f.ave ? e.y : e.f.mol ? 0 : e.pir ? e.na ? e.na.hb : e.nvp ? e.nvp.K.a : e.bordo ? .75 : e.y : this.alt(e.x, e.z); },

  /* ── o mapa da ilha para eles: quadrados de 1 m, com a altura, o que não dá para atravessar e as paredes nas divisas ── */
  chaoP(il) {
    const m = il.m, c = il.conta, R = 54 + (m.g || 0) * M.MAIS_G, N = R * 2, f = mascara(c), G = { ce: new Map(), mu: new Map(), R, N, h: new Float32Array(N * N), cu: new Float32Array(N * N), vx: new Map(), vz: new Map() }, P = m.pier;
    const cq = M.furos(c.cq), ob = M.presentes(c.mv, f).filter(([, A]) => !A[3]).map(([k, A, nv]) => [k, A, nv, k === 'farol' ? (nv > 1 ? M.FAROL[nv].B : 1.9) + .35 : k === 'chuva' ? 1.6 : 1]); for (const o of c.co || []) if (M.COISAS[o.k].col) ob.push([o.k, [o.x, o.z, o.r], 1, M.COISAS[o.k].col + .5]);
    for (let b = 0; b < N; b++) for (let a = 0; a < N; a++) {
      const x = a - R + .5, z = b - R + .5, q = b * N + a, p = M.pisoDe(il.pc, x, z), h = p === null ? M.altM(m, x, z) : p; G.h[q] = h; let k = h < -1.7 ? Infinity : h < -.3 ? 3 : 0;
      if (P && abs(x) < P.w + .5 && z < P.z1 && h < .9) k = Infinity;
      for (const [n, A, nv, r] of ob) { if (n === 'cercado') { const [u, w] = M.praFarol(A, x, z), T = M.CERCA[nv]; const s = abs(w - T.f) < .6 && abs(u) < T.l + .6 && !(cq & 1) ? 0 : abs(u - T.l) < .6 && w > -T.t - .6 && w < T.f + .6 && !(cq & 2) ? 1 : abs(w + T.t) < .6 && abs(u) < T.l + .6 && !(cq & 4) ? 2 : abs(u + T.l) < .6 && w > -T.t - .6 && w < T.f + .6 && !(cq & 8) ? 3 : -1; if (s >= 0) { k += cq ? 60 : 12; G.ce.set(q, s); } } else { const d = hypot(x - A[0], z - A[1]); if (d < r) k = n === 'mesa' || n === 'fogueira' ? k + 14 : Infinity; } }
      G.cu[q] = k;
    }
    for (const p of m.plantas) if (il.hp[p.idx] > 0 && p.tipo !== 'arbusto' && !M.TIPOS[p.tipo].mao) { const r = p.r * .9 + .3; for (let b = floor(p.z - r + R); b <= p.z + r + R; b++) for (let a = floor(p.x - r + R); a <= p.x + r + R; a++) if (a >= 0 && b >= 0 && a < N && b < N && hypot(a - R + .5 - p.x, b - R + .5 - p.z) < r) G.cu[b * N + a] = Infinity; }
    for (const [k, [t, i, j, r, , , an]] of il.pc) if (M.naBorda(t) && !an) for (let q = 0; q < M.LADO; q++) if (!M.semParede(il.pc, [t, i, j, r], i * 3 + (r ? 0 : q + .5), j * 3 + (r ? q + .5 : 0))) r ? G.vx.set((j * 3 + q + R) * N + i * 3 + R, k) : G.vz.set((j * 3 + R) * N + i * 3 + q + R, k);
    // a muralha: os quadrados por onde cada trecho de pé passa
    for (const s in c.mu || {}) { const [x0, z0, x1, z1] = M.trecho(m, +s), n = ceil(hypot(x1 - x0, z1 - z0) / .2); let u = -1; for (let i = 0; i <= n; i++) { const v = this.cel(G, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n); if (v === u) continue; if (u >= 0 && !this.lado(G, u, v)) G.mu.set(floor(u / N) * N + v % N, +s); G.mu.set(v, +s); u = v; } }
    return G;
  },
  cel(G, x, z) { const a = max(0, min(G.N - 1, floor(x) + G.R)), b = max(0, min(G.N - 1, floor(z) + G.R)); return b * G.N + a; },
  // a parede entre dois quadrados vizinhos de lado
  divisa(G, p, q) { const d = q - p; return d === 1 ? G.vx.get(q) : d === -1 ? G.vx.get(p) : d === G.N ? G.vz.get(q) : G.vz.get(p); },
  // quanto custa andar de um quadrado qualquer até o alvo, e para onde ir a partir de cada um. Uma parede custa o tempo de quebrá-la: se dar a volta for mais rápido, eles dão a volta
  campo(il, G, x, z) {
    const { N, h, cu } = G, n = N * N, D = new Float32Array(n).fill(Infinity), prox = new Int32Array(n).fill(-1), dn = il.conta.dn, forca = max(1, il.ini.length), ini = this.cel(G, x, z), H = [], K = [];
    const poe = (k, v) => { let i = H.length; H.push(v); K.push(k); while (i) { const p = i - 1 >> 1; if (H[p] <= v) break; H[i] = H[p]; K[i] = K[p]; i = p; } H[i] = v; K[i] = k; };
    const tira = () => { const k = K[0], v = H.pop(), q = K.pop(), l = H.length; if (l) { let i = 0; for (;;) { let c = i * 2 + 1; if (c >= l) break; if (c + 1 < l && H[c + 1] < H[c]) c++; if (H[c] >= v) break; H[i] = H[c]; K[i] = K[c]; i = c; } H[i] = v; K[i] = q; } return k; };
    const { mu } = G, mur = s => { const p = (il.conta.mu || {})[s]; return p ? 1.5 + M.vidaMuro(p) * p[2] / 100 / BATE * RITMO * 3 / forca : 0; };
    const muro = k => { const p = il.pc.get(k); return p ? 1.5 + M.vidaPeca(p) * (dn[k] ?? 100) / 100 / BATE * RITMO * 3 / forca : 0; };
    D[ini] = 0; poe(ini, 0); const feito = new Uint8Array(n);
    while (H.length) {
      const u = tira(); if (feito[u]) continue; feito[u] = 1; const a = u % N, b = (u - a) / N;
      for (let q = -1; q < 2; q++) for (let p = -1; p < 2; p++) {
        if (!p && !q || a + p < 0 || b + q < 0 || a + p >= N || b + q >= N) continue; const v = u + q * N + p; if (feito[v] || cu[v] === Infinity) continue; const s = h[u] - h[v]; let k = 1 + cu[v];
        if (mu.size) { if (p && q && (mu.has(u) || mu.has(v) || mu.has(u + p) || mu.has(u + q * N))) continue; if (mu.has(u) && !mu.has(v)) k += mur(mu.get(u)); }      // o caminho é contado do fim para o começo: quem anda entra em u
        if (p && q) { const o = u + p, w = u + q * N; if (abs(s) > .7 || cu[o] === Infinity || cu[w] === Infinity || this.divisa(G, v, o) || this.divisa(G, v, w) || this.divisa(G, o, u) || this.divisa(G, w, u)) continue; k += .414; }
        else { const m = this.divisa(G, v, u); if (m) k += muro(m); if (s > SOBE) k += 4 + s * 4; else if (s < -1.4) k += 1.5 - s; }
        if (D[u] + k < D[v]) { D[v] = D[u] + k; prox[v] = u; poe(v, D[v]); }
      }
    }
    return { D, prox };
  },
  // tem cerca de pé no caminho reto?
  cercado_(G, x0, z0, x1, z1) { if (!G.ce.size) return false; const n = ceil(hypot(x1 - x0, z1 - z0) / .4) || 1, u = this.cel(G, x0, z0); let sai = G.ce.has(u); for (let i = 1; i <= n; i++) { const t = G.ce.has(this.cel(G, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n)); if (t && !sai) return true; if (!t) sai = false; } return false; },
  // tem parede no caminho reto?
  tapado(G, x0, z0, x1, z1) { const n = ceil(hypot(x1 - x0, z1 - z0) / .3) || 1; let u = this.cel(G, x0, z0); for (let i = 1; i <= n; i++) { const v = this.cel(G, x0 + (x1 - x0) * i / n, z0 + (z1 - z0) * i / n); if (v === u) continue; if (G.mu.has(v) && !G.mu.has(u)) return true; const d = v - u; if (abs(d) !== 1 && abs(d) !== G.N) { const o = u + (d > 0 ? d > G.N - 2 ? G.N : 1 : d < 2 - G.N ? -G.N : -1); if (this.divisa(G, u, o)) return true; const e = v - o; if ((abs(e) === 1 || abs(e) === G.N) && this.divisa(G, o, v)) return true; } else if (this.divisa(G, u, v)) return true; u = v; } return false; },
  // a pessoa está no vão de uma porta da casa ou de um portão da muralha? 0 não, 1 porta, 2 portão. Com ela ali, está aberto: não vale como parede (visto pelo dono, 30/12)
  noVao(il, o, t) {
    if (o.vaoT === t) return o.vao; o.vaoT = t; o.vao = 0; const x = o.x - il.x, z = o.z - il.z, c = il.conta;
    for (const p of il.pc.values()) { const [k, i, j, r] = p; if (k !== 'd' || p[6]) continue; const u = r ? z - j * 3 - 1.5 : x - i * 3 - 1.5, w = r ? x - i * 3 : z - j * 3; if (abs(u) < .9 && abs(w) < .8) return o.vao = 1; }
    for (const s in c && c.mu || {}) { if (!c.mu[s][1]) continue; const [x0, z0, x1, z1] = M.trecho(il.m, +s), l = hypot(x1 - x0, z1 - z0) || 1, a = (x1 - x0) / l, b = (z1 - z0) / l, u = (x - x0) * a + (z - z0) * b - l / 2, w = (x - x0) * b - (z - z0) * a; if (abs(u) < M.MURO.VAO + .25 && abs(w) < 1.3) return o.vao = 2; } return 0;
  },
  // o pirata em [x, z] (na ilha) tem caminho livre até a pessoa?
  veP(il, G, x, z, o) { const X = o.x - il.x, Z = o.z - il.z; if (!this.tapado(G, x, z, X, Z)) return true; const v = this.noVao(il, o, il.atq.t); if (!v) return false; const d = hypot(X - x, Z - z), q = v > 1 ? 2.1 : 1.1; return d <= q + .2 || !this.tapado(G, x, z, X + (x - X) / d * q, Z + (z - Z) / d * q); },
  // anda um pedacinho. sobe: pode escalar um degrau alto (só quem segue o caminho). Devolve falso se ficou preso
  andaP(il, G, e, mx, mz, sobe) {
    if (e.frio > Date.now()) { mx *= .45; mz *= .45; }      // adaga de gelo
    const x0 = e.x - il.x, z0 = e.z - il.z, u = this.cel(G, x0, z0), vai = (x, z) => {
      const v = this.cel(G, x, z); if (v !== u) {
        if (G.cu[v] === Infinity && G.cu[u] !== Infinity || G.ce.has(v) && !G.ce.has(u) || this.tapado(G, x0, z0, x, z)) return false; const s = G.h[v] - e.y;
        if (s > SOBE + .15) { if (!sobe) return false; e.sobe = G.h[v]; return true; } if (!sobe && s < -2.4) return false;
      }
      e.x = il.x + x; e.z = il.z + z; return true;
    };
    if (!(vai(x0 + mx, z0 + mz) || mx && vai(x0 + mx, z0) || mz && vai(x0, z0 + mz))) return false;
    const v = this.cel(G, e.x - il.x, e.z - il.z), a = v % G.N, b = (v - a) / G.N, X = il.x + a - G.R, Z = il.z + b - G.R, q = .36;      // o corpo não entra na parede
    if (G.vx.has(v)) e.x = max(e.x, X + q); if (G.vx.has(v + 1)) e.x = min(e.x, X + 1 - q); if (G.vz.has(v)) e.z = max(e.z, Z + q); if (G.vz.has(v + G.N)) e.z = min(e.z, Z + 1 - q); return true;
  },

  /* ── a cada passo do mar ── */
  passoPiratas(il, dt, ag) {
    const A = il.atq, c = il.conta, j = c && c.j; if (!j || j.mar !== this) return this.somePiratas(il); A.t += dt;
    if (A.f === 5) { if (A.t > 6) il.atq = null; return; } if (A.f < 5) { this.reageP(il, A, dt, ag); if (il.atq !== A || A.f > 4) return; }
    if (A.f === 6) {      // vencidos: se foi no mar, o vento traz a jangada até a praia
      if (A.d > A.fim) { A.d = max(A.fim, A.d - VMAR * .8 * dt); A.t = 0; this.poeNavio(il); if (A.d <= A.fim) manda(j, { t: 'av', a: 'A balsa dos piratas encalhou', b: 'Chegue perto dela para tomar.' }); } if (A.t > GUARDA) { A.f = 5; A.t = 0; manda(j, { t: 'av', a: 'A balsa dos piratas afundou', b: 'Ninguém tomou a tempo.' }); } return;
    }
    if (A.f === 1) {
      A.d -= VMAR * dt; if (!A.av && A.d < AVISA[M.nvFarol(mascara(c))]) this.avisaPiratas(il, j);
      if (A.d > A.fim) return this.poeNavio(il); A.d = A.fim; this.poeNavio(il); A.f = 2; A.t = 0; A.suja = true; this.prepara(il); if (!A.av) this.avisaPiratas(il, j);
      for (const e of il.ini) if (!e.art) this.desce(il, e); manda(j, { t: 'av', a: 'Os piratas desembarcaram!', b: 'Eles vão quebrar a casa até achar o baú.', al: 1 }); return;
    }
    if (A.f === 4) { A.d += VMAR * 1.7 * dt; this.poeNavio(il); if (A.d > 190) this.fugiram(il, j); return; }
    if (A.suja || !A.G) this.prepara(il);
    // com um menu aberto ninguém é atacado; quem acabou de acordar em casa tem uns segundos de sossego
    const js = []; for (const o of this.js.values()) { if (o.h) continue; if (o.caiu) { o.caiu = 0; o.calma = ag + 4000; } if (ag < (o.calma || 0)) continue; if (o.modo === 0 && o.d && !o.tom && ag > (o.imune || 0) && hypot(o.x - il.x, o.z - il.z) < il.m.r + 40) js.push(o); }
    if (A.f === 2 && A.t > 200) { A.f = 3; A.t = 0; }                              // demorou demais: desistem
    A.mexia = A.mexe; A.mexe = false; A.manda = il.ini.some(e => e.tipo === 'capitao'); this.passoBando(il, A, dt); if (il.atq !== A) return; for (const e of [...il.ini]) this.pirata(il, A, e, js, dt); if (il.atq !== A || !il.ini.length) return;
    if (A.f === 2 && !A.avA && il.ini.every(e => e.art)) { A.avA = 1; manda(j, { t: 'av', a: 'Falta o artilheiro', b: 'Ele ficou na balsa, com o canhão. Suba nela e derrube, ou ele vai embora.', al: 1 }); }
    if (A.f === 2 && A.ab >= ABRE) this.roubam(il, j); else if (!A.mexe) A.ab = max(0, A.ab - dt * .5);
    if (A.f === 3 && (A.t > 70 || il.ini.every(e => e.bordo))) { for (const e of il.ini) e.bordo = true; A.f = 4; A.t = 0; }
  },
  prepara(il) { const A = il.atq, b = bauDe(il.conta); A.suja = false; A.G = this.chaoP(il); A.C = b ? this.campo(il, A.G, b[0], b[1]) : null; A.V = this.campo(il, A.G, A.lx, A.lz); if (!A.C) { A.C = A.V; if (A.f === 2) { A.f = 3; A.t = 0; } } },
  // pula da jangada para o raso, cada um para um lado
  desce(il, e) { const A = il.atq, k = (e.lug % 5 - 2) * 1.1; e.bordo = false; e.x = il.x + A.lx - A.w * k; e.z = il.z + A.lz + A.u * k; e.y = max(-1, A.G.h[this.cel(A.G, e.x - il.x, e.z - il.z)]); e.cd = .4 + random() * .5; },
  avisaPiratas(il, j) { const A = il.atq, nv = M.nvFarol(mascara(il.conta)), s = Math.round((A.d - A.fim) / VMAR); A.av = true; manda(j, { t: 'av', a: 'Piratas à vista!', b: `${A.B > 1 ? `Bando nível ${A.B} de 10. ` : ''}${nv > 2 ? A.n0 + ' piratas' + (nv > 3 && A.cap ? A.B > 7 ? ', com dois capitães,' : A.B > 5 ? ' e o capitão lendário' : ' e um capitão' : '') + ' vindo' : 'Uma balsa vindo'} do ${VENTO[(Math.round(atan2(A.u, -A.w) / (PI / 4)) + 8) % 8]}${s > 4 ? `. Chegam em ${s} s` : ''}. Defenda o seu baú.`, al: 1 }); },

  pirata(il, A, e, js, dt) {
    const f = e.f, G = A.G; if (e.bordo) return; e.cd -= dt; e.brabo = max(0, e.brabo - dt); e.vs = 0; const abria = e.abre; e.abre = false;
    const gira = (y, q) => { e.yaw += M.dif(e.yaw, y) * (1 - Math.exp(-dt * q)); }, x = e.x - il.x, z = e.z - il.z, u = this.cel(G, x, z);
    // altura: acompanha o chão; em degrau alto escala antes de seguir
    if (e.sobe !== undefined) { e.y = min(e.sobe, e.y + 2.6 * dt); if (e.y < e.sobe - .3) { e.vs = .6; return; } e.sobe = undefined; }
    { const p = M.pisoDe(il.pc, x, z), h = max(-1, p === null ? M.altM(il.m, x, z) : p) + (il.conta.co && this.curral(il).s.some(g => M.ateSeg(x, z, g) < .5) ? 1 : 0); e.y += max(-9 * dt, min(6 * dt, h - e.y)); }
    if (e.rec > 0) { e.rec -= dt; this.andaP(il, G, e, e.kx * dt, e.kz * dt, false); return; }
    if (e.golpe >= 0) {
      e.golpe += dt; if (!e.bt && e.golpe > .5) { e.bt = true; if (e.peca) { const d = e.tipo === 'capitao' ? BATE * 1.7 : BATE; e.peca[0] === 'm' ? this.bateMuroP(il, +e.peca.slice(1), d) : e.peca[0] === 'c' ? this.bateCerca(il, +e.peca[1], d) : this.batePeca(il, e.peca, d); } else if (e.bi) { const a = this.gado.find(a => a.id === e.bi); if (a && hypot(a.x - e.x, a.z - e.z) < 2.3) this.fereGado(null, a, BATEG, e.x, e.z, il); } else if (e.alvoT) this.tiroP(il, e); else { const a = this.js.get(e.mira); if (a && a.d && !a.h && a.modo === 0 && hypot(a.x - e.x, a.z - e.z) < f.al + .7 && abs(a.d[2] - e.y) < 2.3) this.fere(a, A.gri > 0 ? Math.round(f.d * 1.2) : f.d, e.tipo); } }
      if (il.atq !== A) return; if (e.golpe > .85) { e.golpe = -1; e.cd = e.peca ? RITMO - .85 : e.alvoT ? 1.5 + random() * .9 : .55 + random() * .4; if (!e.peca && !e.bi && !e.alvoT && random() < .4) e.rc = .45; e.alvoT = null; } return;
    }
    /* quem luta: metade vai atrás de quem estiver perto, a outra metade só pensa no baú, a não ser que apanhe. Com o baú sendo aberto, todos os outros protegem quem abre; na fuga, quem não leva o saco segura quem vem atrás */
    if (e.medo > 0 && (e.medo -= dt) <= 0) e.hp = min(f.hp, e.hp + f.hp * .3);
    const foge = e.medo > 0, vf = f.v * (A.manda ? 1.1 : 1) * (A.gri > 0 ? 1.2 : 1); let a = null, da = foge ? f.al : e.brabo > 0 ? 16 : A.f === 3 ? A.leva && !e.saco && A.t < 16 ? 8 : 2.4 : abria ? 2.2 : e.at || e.bom ? 15 : A.mexia ? 11 : e.lug % 2 || e.caca ? 3 : 9; for (const o of js) { const k_ = this.vulto(e, o); if (!k_) continue; const d = hypot(o.x - e.x, o.z - e.z) / k_ - (e.brabo > 0 && e.alvo === o.id ? 5 : 0) - (A.B > 3 ? (100 - (o.hp ?? 100)) * .04 : 0); if (d < da && abs(o.d[2] - e.y) < 2.3 && this.veP(il, G, x, z, o)) { da = d; a = o; } }
    if (a) { e.per = 5; e.pv = a.id; } else if (e.per > 0) e.per -= dt;
    if (this.capitaoP(il, A, G, e, a, js, dt)) return;
    if (a && !(e.saco && !(e.brabo > 0))) {
      const dx = a.x - e.x, dz = a.z - e.z, d = hypot(dx, dz) || 1, anda = (mx, mz, v) => { const q = hypot(mx, mz) || 1; if (!this.andaP(il, G, e, mx / q * v * dt, mz / q * v * dt, false)) return false; e.vs = v; this.afasta(il, G, e, dt); return true; }, lado = sin(A.t * 1.3 + e.id * 1.9) > 0 ? 1 : -1; gira(atan2(dx, dz), 10);
      if (e.rc > 0) { e.rc -= dt; anda(-dx - dz * lado * .6, -dz + dx * lado * .6, vf * .8); return; }
      if (e.bom && d > 2.8) {      // bombardeiro: joga de longe e se afasta de quem chega perto
        if (d > 4.5 && d < 16 && this.bombaP(il, A, e, a.x + (a.d[5] > .5 ? sin(a.d[4]) * 1.6 : 0), a.z + (a.d[5] > .5 ? cos(a.d[4]) * 1.6 : 0), d)) return; const k = d < 6.5 ? -1 : d > 10 ? 1 : 0; anda(dx * k - dz * lado * (k ? .5 : d), dz * k + dx * lado * (k ? .5 : d), vf * (k ? .95 : .55)); return;
      }
      if (e.at && d > 2.8) {      // pistola: atira de longe, não deixa chegar perto e não fica parado
        if (e.cd <= 0 && d < 16) { const v = a.d[5] > .5 ? min(a.d[5], 6.5) * .3 : 0; e.golpe = 0; e.bt = false; e.peca = null; e.bi = 0; e.mira = a.id; e.alvoT = [a.x + sin(a.d[4]) * v, a.z + cos(a.d[4]) * v]; return; }
        const k = d < 6 ? -1 : d > 11 ? 1 : 0; anda(dx * k - dz * lado * (k ? .5 : d), dz * k + dx * lado * (k ? .5 : d), vf * (k ? .95 : .55)); return;
      }
      if (d < f.al) { if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.peca = null; e.bi = 0; e.alvoT = null; e.mira = a.id; return; } }
      // cercam: de perto, cada um que está batendo na mesma pessoa procura o seu lado em volta dela. Se a pessoa está com o arco na mão, vêm em zigue-zague
      e.cer = a.id; e.cerT = A.t; if (d < 4.5) {
        const l = il.ini.filter(o => o.cer === a.id && A.t - o.cerT < .6 && !o.at).sort((p, q) => p.id - q.id), eu = atan2(-dx, -dz), v = l.length > 1 ? M.dif(eu, atan2(l[0].x - a.x, l[0].z - a.z) + l.indexOf(e) * 2 * PI / l.length) : 0, r = max(-1, min(1, (d - 1.45) * 1.5)), g = max(-1, min(1, v * 2)); if (abs(g) < .12 && d < f.al) return;
        if (anda(dx / d * r + cos(eu) * g, dz / d * r - sin(eu) * g, vf * (d < f.al ? .75 : 1)) || d < f.al) return;
      }
      const zz = a.arc && d > 4 ? lado * d * .7 : 0; if (anda(dx - dz / d * zz, dz + dx / d * zz, vf) || anda(dx, dz, vf)) return;
    }
    let presa = null; if (e.caca && !foge && (A.f === 2 || A.t < 58)) {                                     // atrás de um animal
      presa = A.mortos < A.mata ? this.presaDe(il, e) : null; if (!presa) e.caca = false; else {
        const px = presa.x - il.x, pz = presa.z - il.z, dx = px - x, dz = pz - z, d = hypot(dx, dz) || 1;
        if (d < 6 && !this.tapado(G, x, z, px, pz) && !this.cercado_(G, x, z, px, pz)) {
          gira(atan2(dx, dz), 10); if (d < 1.5) { if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.peca = null; e.bi = presa.id; } return; }
          if (this.andaP(il, G, e, dx / d * f.v * dt, dz / d * f.v * dt, false)) { e.vs = f.v; this.afasta(il, G, e, dt); return; }
        }
        if (!e.C || e.G !== G || A.t > e.tC) { e.C = this.campo(il, G, px, pz); e.G = G; e.tC = A.t + 1.5 + random() * .5; }
      }
    }
    if (foge) { if (hypot(A.lx - x, A.lz - z) < 3) return; } else if (A.f === 2 && !presa) {                                                     // achou o baú?
      const b = bauDe(il.conta); if (b) { const d = hypot(b[0] - x, b[1] - z); if (d < 1.75 && !this.tapado(G, x, z, b[0], b[1])) { gira(atan2(b[0] - x, b[1] - z), 9); e.abre = true; if (!A.mexe) { A.mexe = true; if (!A.ab) manda(il.conta.j, { t: 'av', a: 'Estão abrindo o seu baú!', b: `Derrube os piratas em ${ABRE} segundos.`, al: 1 }); A.ab += dt; } return; } }
    } else if (A.f !== 2 && !presa && hypot(A.lx - x, A.lz - z) < 2.6) { e.bordo = true; this.poeNavio(il); return; }
    const C = foge ? A.V : presa ? e.C : A.f === 2 ? A.C : A.V, n = C.prox[u]; let tx, tz, v = vf * (foge ? 1.35 : A.f === 3 ? 1.25 : 1);
    if (n < 0) { if (C.D[u] === 0) { const b = foge ? [A.lx, A.lz] : presa ? [presa.x - il.x, presa.z - il.z] : A.f === 2 ? bauDe(il.conta) : [A.lx, A.lz]; tx = b[0]; tz = b[1]; } else { const q = this.livreP(G, C, u); if (q < 0) return; tx = q % G.N - G.R + .5; tz = floor(q / G.N) - G.R + .5; e.x += (tx - x) * min(1, dt * 3); e.z += (tz - z) * min(1, dt * 3); return; } }
    else {
      const m = this.lado(G, u, n) && this.divisa(G, u, n); if (m) {            // uma parede no caminho: bate nela
        const d = n - u; gira(d === 1 ? PI / 2 : d === -1 ? -PI / 2 : d === G.N ? 0 : PI, 12); if (this.bombaP(il, A, e, il.x + n % G.N - G.R + .5, il.z + floor(n / G.N) - G.R + .5, 2, m)) return; if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.peca = m; } e.preso = 0; return;
      }
      if (G.mu.has(n) && !G.mu.has(u)) {                                         // a muralha no caminho: bate nela até cair
        gira(atan2(n % G.N - G.R + .5 - x, floor(n / G.N) - G.R + .5 - z), 12); if (this.bombaP(il, A, e, il.x + n % G.N - G.R + .5, il.z + floor(n / G.N) - G.R + .5, 2, 'm' + G.mu.get(n))) return; if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.peca = 'm' + G.mu.get(n); } e.preso = 0; return;
      }
      if (G.ce.has(n) && !G.ce.has(u)) {                                         // a cerca no caminho: derruba este lado
        gira(atan2(n % G.N - G.R + .5 - x, floor(n / G.N) - G.R + .5 - z), 12); if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.peca = 'c' + G.ce.get(n); } e.preso = 0; return;
      }
      let q = n; const w = C.prox[n]; if (w >= 0 && !G.mu.has(w) && !(G.ce.has(w) && !G.ce.has(n)) && !(this.lado(G, n, w) && this.divisa(G, n, w)) && G.cu[w] !== Infinity && abs(G.h[w] - G.h[u]) < .6 && !this.tapado(G, x, z, w % G.N - G.R + .5, floor(w / G.N) - G.R + .5)) q = w; tx = q % G.N - G.R + .5; tz = floor(q / G.N) - G.R + .5;
    }
    const dx = tx - x, dz = tz - z, d = hypot(dx, dz) || 1, ax = e.x, az = e.z; gira(atan2(dx, dz), 8); v *= G.h[u] < -.3 ? .6 : 1; const ok = this.andaP(il, G, e, dx / d * min(d, v * dt), dz / d * min(d, v * dt), true); e.vs = ok ? v : 0; this.afasta(il, G, e, dt);
    // preso em algum canto: escorrega para o quadrado seguinte
    if (hypot(e.x - ax, e.z - az) < v * dt * .25 && e.sobe === undefined) { if ((e.preso += dt) > 1.2) { e.x = il.x + tx; e.z = il.z + tz; e.preso = 0; } } else e.preso = max(0, e.preso - dt);
  },
  /* ── a bordo da balsa: o que eles fazem no mar, na praia e com alguém em cima do convés ── */
  reageP(il, A, dt, ag) {
    const tr = il.ini.filter(e => e.bordo), K = A.K || NB, CV = A.CV || CONVES; A.em = 0; if (!tr.length) return; const c = il.conta, s = sin(A.yaw), q = cos(A.yaw), dentro = (x, z) => [(x - A.x) * q - (z - A.z) * s, (x - A.x) * s + (z - A.z) * q], pes = [], em = [];
    for (const o of this.js.values()) {
      if (!o.d || o.h || o.tom || o.imo || ag < (o.imune || 0) || ag < (o.calma || 0) || this.seguro(o.x, o.z)) continue; const D = hypot(o.x - A.x, o.z - A.z); if (D > TCAN) continue; const [u, w] = dentro(o.x, o.z);
      if (o.modo === 0 && !o.bh && M.noCasco(K, u, w, .3) && o.d[2] > K.a - .7 - (this.alt(o.x, o.z) < -1 ? 2.2 : 0)) {      // no mar aberto a onda baixa o convés até uns 2 m
        em.push({ o, D, u, w }); A.raiva.set(o.id, ag + 20e3); if (!A.avE) { A.avE = 1; manda(o, { t: 'av', a: A.nvp ? 'Você está no navio pirata!' : 'Você está na balsa dos piratas!', b: 'Todos a bordo vão para cima de você.', al: 1 }); } } else if (D < PERTO || A.raiva.get(o.id) > ag || c && (o.conta.dc === c || this.jogo.noGrupo(c, o.conta))) pes.push({ o, D });
    }
    A.em = em.length; this.canhaoP(il, A, tr, pes, em, dt);
    for (const e of tr) {
      const [u, w] = e.dk; e.cd -= dt; e.vs = 0; const olha = (x, z) => { e.olha = 1; e.yaw += M.dif(e.yaw, atan2(x - e.x, z - e.z)) * (1 - Math.exp(-dt * 9)); };
      if (e.golpe >= 0) {
        e.golpe += dt; if (!e.bt && e.golpe > .5) { e.bt = true; if (e.alvoT) this.tiroP(il, e); else { const a = this.js.get(e.mira); if (a && a.d && !a.h && a.modo === 0 && hypot(a.x - e.x, a.z - e.z) < e.f.al + .7) this.fere(a, e.f.d, e.tipo); } if (il.atq !== A) return; }
        if (e.golpe > .85) { e.golpe = -1; e.cd = e.alvoT ? 1.6 + random() * 1.2 : .55 + random() * .4; e.alvoT = null; } continue;
      }
      let a = null, m = 9; for (const p of em) { const d = hypot(p.u - u, p.w - w); if (d < m) { m = d; a = p; } } let tx, tw, v = 1.5;
      if (a) {      // alguém no convés: vão para cima, cada um pelo seu lado
        olha(a.o.x, a.o.z); if (m < e.f.al) { if (e.cd <= 0) { e.golpe = 0; e.bt = false; e.peca = null; e.bi = 0; e.alvoT = null; e.mira = a.o.id; } if (m > 1) continue; } const g = tr.indexOf(e) * 2.4; tx = a.u + sin(g) * 1.05; tw = a.w + cos(g) * 1.05; v = e.f.v * .85;
      } else {
        const p = pes.reduce((x, y) => !x || y.D < x.D ? y : x, null); if (p) { olha(p.o.x, p.o.z); if ((e.at || e.tipo === 'capitao') && e.cd <= 0 && p.D < 26 && !(A.nvp && A.g.some(i => i.na && hypot(i.x - p.o.x, i.z - p.o.z) < 2.4))) {      // não atira em quem está lutando com um deles
          const o = p.o, k = o.modo === 1 ? min(o.d[11], 14) * .35 : o.d[5] > .5 ? min(o.d[5], 6.5) * .3 : 0, y = o.modo === 1 ? o.d[10] : o.d[4]; e.golpe = 0; e.bt = false; e.peca = null; e.bi = 0; e.mira = o.id; e.alvoT = [o.x + sin(y) * k, o.z + cos(y) * k]; continue; } } else e.olha = undefined;
        [tx, tw] = CV[e.art ? 0 : (e.lug + (A.temA || 0)) % CV.length];
        // navio encostado: quem luta de espada vai para a borda do lado da pessoa e bate se alcançar
        if (p && A.nvp && !e.at && !e.art && e.tipo !== 'capitao' && p.D < 13) { const [pu, pw] = dentro(p.o.x, p.o.z); tx = pu; tw = pw + (e.lug % 3 - 1) * .9; v = e.f.v * .7; if (e.cd <= 0 && p.o.modo === 0 && hypot(p.o.x - e.x, p.o.z - e.z) < e.f.al) { e.golpe = 0; e.bt = false; e.peca = null; e.bi = 0; e.alvoT = null; e.mira = p.o.id; continue; } }
      }
      let dx = tx - u, dw = tw - w; const d = hypot(dx, dw); if (d > .08) { const k = min(d, v * dt) / d; dx *= k; dw *= k; e.vs = d > .3 ? v : 0; } for (const o of tr) if (o !== e) { const ax = u - o.dk[0], aw = w - o.dk[1], D = hypot(ax, aw); if (D < .7 && D > .01) { dx += ax / D * dt * 1.4; dw += aw / D * dt * 1.4; } }
      e.dk[1] = max(A.wm ?? .5 - K.c, min(K.c - .5, w + dw)); const L = K.meia(e.dk[1]) - .4; e.dk[0] = max(-L, min(L, u + dx));
    }
    if (A.f === 2 || A.f === 3) this.poeNavio(il);
  },
  // o canhão da proa: mira onde o alvo vai estar, e quem muda de rumo escapa. O círculo vermelho mostra onde a bala cai. Com alguém no convés, ninguém atira
  canhaoP(il, A, tr, pes, em, dt) {
    A.cc -= dt; const e = tr.find(e => e.art) || tr.find(e => !e.at && e.tipo !== 'capitao') || tr[0], l = pes.filter(p => p.D > 9 && p.D < TCAN), J = A.nvp && A.f === 1 && !em.length && pes.length && !A.g.some(e => e.na) && A.j.jg && A.j.d ? A.j : null, enc = J && hypot(J.jg[0] - A.x, J.jg[1] - A.z) < 13; if (!enc && !l.length || em.length) { A.cc = max(A.cc, 1.4); return; } if (A.cc > 0 || e.golpe >= 0) return; if (enc) return this.canhaoLado(il, A, e, J);
    const p = l.reduce((x, y) => y.D - (y.o.modo === 1 || y.o.car ? 14 : 0) < x.D - (x.o.modo === 1 || x.o.car ? 14 : 0) ? y : x), o = p.o, v = o.modo === 1 ? max(-6, min(16, o.d[11])) : min(o.d[5], 6.5), y = o.modo === 1 ? o.d[10] : o.d[4], T = min(2.5, max(1.15, p.D / 19)), k = .6 + random() * .45, s = 1.4 + p.D * .035;
    const K = A.K || NB, sn = sin(A.yaw), cs = cos(A.yaw), dx = o.x - A.x, dz = o.z - A.z, rl = M.dif(A.yaw, atan2(dx, dz)), q = (A.nc || 1) < 3 || abs(rl) < .6 ? 0 : dx * cs - dz * sn > 0 ? 1 : 2, [u, w] = K.can[q], x = A.x + u * cs + w * sn, z = A.z - u * sn + w * cs; A.cc = 6 - min(2, A.nv * .09) + random() * 1.6;      // q: qual canhão. Com três, o da proa ou o do lado em que o alvo está
    for (let b = 0; b < (A.nt || 1); b++) {
      const Tb = T + b * .4, X = o.x + sin(y) * v * Tb * k + (random() - .5) * s * (2 + b), Z = o.z + cos(y) * v * Tb * k + (random() - .5) * s * (2 + b);
      this.tiros.push({ x: X, z: Z, t: Tb, q: { a: 2.4 }, d: min(20, 5 + A.nv * .6), jan: min(28, 7 + A.nv * .7), tipo: 'canhaop', ex: x, ez: z }); this.voaTiro('bomba', e.id, x, z, X, Z, Tb, 2.4); if (b) continue; const m = JSON.stringify({ t: 'cp', i: il.i, k: q || undefined, x: r2(X), z: r2(Z) }); for (const o of this.js.values()) if (hypot(o.x - x, o.z - z) < 170) manda(o, m);
    }
  },
  // navio encostado de lado: o canhão daquele lado atira no casco, uma bala por vez, na metade virada para ele
  canhaoLado(il, A, e, j) {
    const Kj = M.cascoDe(j.conta.feitos), y = j.d[10], s = sin(y), c = cos(y), dx = A.x - j.jg[0], dz = A.z - j.jg[1], u = (dx * c - dz * s > 0 ? 1 : -1) * Kj.l * .7, w = (random() - .5) * Kj.c * .9, X = j.jg[0] + u * c + w * s, Z = j.jg[1] - u * s + w * c, sn = sin(A.yaw), cs = cos(A.yaw), q = -dx * cs + dz * sn > 0 ? 1 : 2, K = A.K, [a, b] = K.can[(A.nc || 1) < 3 ? 0 : q], x = A.x + a * cs + b * sn, z = A.z - a * sn + b * cs, T = 1.15; A.cc = 5.5 + random() * 2;
    this.tiros.push({ x: X, z: Z, t: T, q: { a: 2.4 }, d: min(20, 5 + A.nv * .6), jan: min(28, 7 + A.nv * .7), tipo: 'canhaop', ex: x, ez: z }); this.voaTiro('bomba', e.id, x, z, X, Z, T, 2.4); const m = JSON.stringify({ t: 'cp', i: il.i, k: (A.nc || 1) < 3 ? undefined : q, x: r2(X), z: r2(Z) }); for (const o of this.js.values()) if (hypot(o.x - x, o.z - z) < 170) manda(o, m);
  },
  // a bala de canhão de alguém caiu perto da balsa: fere quem está a bordo e, no mar, gasta o casco. No zero ela afunda com todos
  caiNosPiratas(j, p) {
    for (const il of this.ils) {
      const A = il.atq; if (!A || A.f > 4 || hypot(A.x - p.x, A.z - p.z) > p.q.a + NB.rb * .8) continue; A.raiva.set(j.id, Date.now() + 30e3); const longe = hypot(il.x - p.x, il.z - p.z) > il.m.r * 1.9 + 6;
      if (longe) for (const e of il.ini.filter(e => e.bordo)) if (il.ini.includes(e) && hypot(e.x - p.x, e.z - p.z) < p.q.a + .8) this.fereBicho(j, il, e, Math.round(p.d * 2)); if (il.atq !== A || A.f !== 1 && A.f !== 4) continue; A.vc -= p.jan; if (A.vc > 0) continue;
      A.afun = 1; for (const e of [...il.ini]) this.caiPirata(j, il, e);
    }
  },
  // apanhou: até dois que estão perto vêm ajudar, e quem está muito ferido recua uma vez para se curar
  chamaP(il, e, id) {
    if (il.atq) { il.atq.raiva.set(id, Date.now() + 30e3); if (il.atq.B > 3 && random() < .5) e.cd = min(e.cd, .1); }      // bando 4 em diante: devolve o golpe
    const l = il.ini.filter(o => o !== e && o.pir && !o.bordo && !o.saco && !(o.brabo > 1) && hypot(o.x - e.x, o.z - e.z) < 14).sort((a, b) => hypot(a.x - e.x, a.z - e.z) - hypot(b.x - e.x, b.z - e.z)); for (const o of l.slice(0, 2)) { o.brabo = 7; o.alvo = id; }
    if (e.tipo !== 'capitao' && !e.fugiu && !e.saco && !e.bordo && e.hp < e.f.hp * .35 && il.ini.length > 1) { e.fugiu = 1; e.medo = 3.4; }
  },
  // a bala da pistola: vai para onde a pessoa estava (ou ia) quando ele mirou. Parede no caminho segura
  tiroP(il, e) {
    const [X0, Z0] = e.alvoT, d = hypot(X0 - e.x, Z0 - e.z), G = il.atq.G, s = .25 + d * .03, X = X0 + (random() - .5) * s * 2, Z = Z0 + (random() - .5) * s * 2, T = max(.16, d / 34), na = this.js.get(e.mira); if (!e.bordo && this.tapado(G, e.x - il.x, e.z - il.z, X - il.x, Z - il.z) && !(na && hypot(na.x - X, na.z - Z) < 2 && this.noVao(il, na, il.atq.t) && this.veP(il, G, e.x - il.x, e.z - il.z, na))) return;
    this.tiros.push({ x: X, z: Z, t: T, q: { k: 'bala' }, d: e.f.d * .8, tipo: e.tipo, il, ex: e.x, ez: e.z }); this.voaTiro('bala', e.id, e.x, e.z, X, Z, T, 1.1);
  },
  lado(G, p, q) { const d = abs(q - p); return d === 1 || d === G.N; },
  livreP(G, C, u) { let m = -1, md = 1e9; const a = u % G.N, b = floor(u / G.N); for (let q = -4; q < 5; q++) for (let p = -4; p < 5; p++) { const v = (b + q) * G.N + a + p; if (a + p < 0 || a + p >= G.N || v < 0 || v >= G.N * G.N || C.D[v] === Infinity || G.cu[v] === Infinity) continue; const d = hypot(p, q); if (d < md) { md = d; m = v; } } return m; },
  afasta(il, G, e, dt) { for (const o of il.ini) if (o !== e && !o.bordo) { const ax = e.x - o.x, az = e.z - o.z, D = hypot(ax, az); if (D < .75 && D > .01) this.andaP(il, G, e, ax / D * dt * 1.6, az / D * dt * 1.6, false); } },

  // o animal mais perto deste pirata: do cercado ou solto na ilha. Filhote eles deixam em paz
  presaDe(il, e) { let m = null, md = 1e9; for (const a of this.gado) { if (a.mas || a.jan || !this.crescido(a) || hypot(a.x - il.x, a.z - il.z) > il.m.r * 1.25 || M.altI(il, a.x, a.z) < .1) continue; const d = hypot(a.x - e.x, a.z - e.z) - (a.id === e.pr ? 4 : 0); if (d < md) { md = d; m = a; } } e.pr = m ? m.id : 0; return m; },

  /* ── cercado: cada lado tem a sua vida ── */
  mandaCerca(il, s) { this.quemVe(il.i, { t: 'cq', i: il.i, l: il.conta.cq || 0, s }); },
  bateCerca(il, s, d) {
    const c = il.conta, nv = M.nvCerca(mascara(c)); if (!nv) return; const q = c.cq || [100, 100, 100, 100]; if (!(q[s] > 0)) return; q[s] = max(0, r2(q[s] - d / M.VCERCA[nv] * 100)); c.cq = q; this.jogo.contas.suja(c); this.mandaCerca(il, s);
    if (q[s] <= 0) { if (il.atq) il.atq.suja = true; if (c.j) manda(c.j, { t: 'av', a: nv > 1 ? 'Derrubaram o curral!' : 'Derrubaram a cerca!', b: 'Eles vão atacar os seus animais.', al: 1 }); }
  },

  /* ── paredes ── */
  batePeca(il, k, d) {
    const c = il.conta, p = il.pc.get(k); if (!p) return; const v = (c.dn[k] ?? 100) - d / M.vidaPeca(p) * 100; if (v > 0) { c.dn[k] = r2(v); this.quemVe(il.i, { t: 'pv', i: il.i, k, h: ceil(v) }); return this.jogo.contas.suja(c); }
    this.quemVe(il.i, { t: 'pv', i: il.i, k, h: 0 }); let fora = [p]; while (fora.length) { for (const q of fora) { const n = M.chavePeca(...q); il.pc.delete(n); delete c.dn[n]; c.qb.push(q); } fora = M.semApoio(il.pc); } if (c.qb.length > 80) c.qb.splice(0, c.qb.length - 80);
    c.casa = [...il.pc.values()]; const A = il.atq; if (A) { A.suja = true; if (!A.quebrou++ && c.j) manda(c.j, { t: 'av', a: `Quebraram uma ${M.PECAS[p[0]].n.toLowerCase()}!`, b: 'Eles estão entrando na casa.', al: 1 }); } this.casaMudou(c.j, il);
  },
  // conserta tudo o que der para pagar: primeiro o que está de pé e machucado, depois levanta o que caiu
  conserta(j, il) {
    const c = il.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (il.atq && (il.atq.f === 2 || il.atq.f === 3)) return nao('Os piratas estão na ilha', 'Conserte depois que eles forem embora.'); let n = 0, falta = false;
    if (c.cq) { const nv = M.nvCerca(mascara(c)); let q = 0; for (let s = 0; s < 4; s++) if (c.cq[s] < 100) { if (this.paga(c, M.consertoCerca(nv, c.cq[s]))) { c.cq[s] = 100; q++; } else falta = true; } if (!nv || c.cq.every(h => h >= 100)) c.cq = undefined; if (q || !nv) { n += q; this.mandaCerca(il); this.mudou(j); } }
    for (const k in c.dn) { const p = il.pc.get(k); if (!p) { delete c.dn[k]; continue; } if (this.paga(c, M.conserto({ [k]: c.dn[k] }, [], null, 0, il.pc))) { delete c.dn[k]; n++; } else falta = true; }
    const ordem = { p: 0, w: 1, d: 1, j: 1, e: 2, t: 3 }, fica = []; for (const q of [...c.qb].sort((a, b) => M.andarDe(a) - M.andarDe(b) || ordem[a[0]] - ordem[b[0]])) {
      if (il.pc.has(M.chavePeca(...q)) || c.casa.length >= M.pecasMax(this.jogo.gente(c).length)) continue; const r = M.podePor(il.m, il.pc, x => il.hp[x] > 0, bauDe(c), q[0], q[1], q[2], q[3], M.presentes(c.mv, mascara(c)), M.andarDe(q), M.nvPeca(q)); if (r.e) continue; if (!this.paga(c, M.custoPeca(q[0], M.nvPeca(q)))) { falta = true; fica.push(q); continue; }
      const p = [q[0], q[1], q[2], q[3], r2(r.y), ...q.slice(5)]; if (r.troca) { c.casa.splice(c.casa.indexOf(r.troca), 1); il.pc.delete(M.chavePeca(...r.troca)); } c.casa.push(p); il.pc.set(M.chavePeca(...p), p); n++;
    }
    c.qb = fica; if (!n && !falta) { this.casaMudou(j, il); return; } if (n) this.casaMudou(j, il); nao(n ? falta ? 'Consertou uma parte' : 'Tudo consertado' : 'Falta material', falta ? 'Traga mais troncos e fibra para terminar.' : '');
  },

  /* ── o fim ── */
  roubam(il, j) {
    const A = il.atq, c = il.conta, g = {}, gato = this.petCasa(c, 'guarda') > 0, urso = this.petCasa(c, 'protege'); let n = 0; for (const k of M.ITENS) { const q = c.bau[k] >= 3 && !M.ehRaro(k) && !(gato && M.ehComida(k)) ? max(1, floor(c.bau[k] * LEVA * (1 - urso))) : 0; if (q) { g[k] = q; c.bau[k] -= q; n += q; } }
    A.f = 3; A.t = 0; A.ab = 0; const e = il.ini.filter(e => e.abre)[0] || il.ini[0]; if (n) { A.leva = g; c.lp = g; e.saco = true; } this.mudou(j); manda(j, { t: 'pl', g });
  },
  devolve(il) { const A = il.atq, c = il.conta; if (A && A.leva && c) for (const k in A.leva) c.bau[k] += A.leva[k]; if (A) A.leva = null; if (c) { delete c.lp; this.jogo.contas.suja(c); if (c.j) c.j.sujo = true; } },
  // um pirata caiu
  caiPirata(j, il, e) {
    const A = il.atq, c = il.conta, cap = e.tipo === 'capitao'; il.ini.splice(il.ini.indexOf(e), 1); this.quemVe(il.i, { t: 'em', i: il.i, e: e.id }); const g = cap ? { ...(random() < .5 ? { perola: 1 } : {}), metal: 3, pano: 2, ...(A.B > 3 ? { barra: 2, ouro: A.B - 3 } : {}), ...(A.B > 4 && random() < (A.B - 4) * .12 ? { r_po: 1 } : {}) } : random() < .5 ? { metal: 1, pano: 1 } : { metal: 1, tabua: 1 }; if (!cap && A.B > 3 && random() < .3) g.barra = 1; this.da(j, g); this.colheu(j, g); this.derrubou(j, e.tipo); this.xp(j.conta, e.f.xp);
    if (e.saco && A.leva) { if (e.bordo) { this.devolve(il); if (c.j) manda(c.j, { t: 'av', a: 'Saque recuperado', b: 'Tudo voltou para o seu baú.' }); } else { this.soltaP(e.x, e.z, A.leva, c); A.leva = null; delete c.lp; if (c.j) manda(c.j, { t: 'av', a: 'O saco do roubo caiu', b: 'Pegue do chão e guarde no baú.' }); } }
    if (!il.ini.length) this.venceram(il);
  },
  soltaP(x, z, itens, c) { const b = { id: this.prox++, x, z, itens: { ...vazio(), ...itens }, n: '', s: 1, de: c.id, ate: 0, pi: 1 }; this.poeNoChao(b); this.todos({ t: 'bo', b: this.desenho(b) }); },
  venceram(il) {
    const A = il.atq, c = il.conta, j = c.j, praia = A.f === 2 || A.f === 3; this.devolve(il); A.f = A.afun ? 5 : 6; A.t = 0; c.pt = CADA || (2100 + random() * 900) * this.calma(c); c.def = (c.def || 0) + 1; this.fama(c, 1); this.xp(c, 40); const mo = this.premioB(A.B || 1); if (mo) c.moedas = (c.moedas | 0) + mo;
    for (const o of this.js.values()) if (o !== j && this.jogo.noGrupo(c, o.conta) && hypot(o.x - il.x, o.z - il.z) < il.m.r + 60) { this.xp(o.conta, 25); if (mo) { o.conta.moedas = (o.conta.moedas | 0) + mo; this.mudou(o); } manda(o, { t: 'av', a: 'Vocês defenderam a ilha!', b: (mo ? `Você ganhou ${mo} moedas. ` : '') + 'A balsa dos piratas ficou na praia, para quem tomar primeiro.' }); }
    if (praia) { const k = max(6, hypot(A.lx, A.lz) - 5) / (hypot(A.lx, A.lz) || 1); this.soltaP(il.x + A.lx * k, il.z + A.lz * k, { madeira: 8, tabua: 3, metal: 2, pano: 2, perola: A.cap ? 1 : 0 }, c); }
    if (A.afun) this.soltaP(A.x, A.z, { madeira: 6, tabua: 4, metal: 3, pano: 3, perola: A.cap ? 1 : 0 }, c);
    if (j) manda(j, { t: 'av', a: 'Ilha defendida!', b: (mo ? `Você ganhou ${mo} moedas. ` : '') + 'O próximo bando vem mais forte. ' + (A.afun ? 'A balsa dos piratas afundou. A carga dela está boiando no mar.' : praia ? 'A carga e a balsa deles ficaram na praia. Chegue perto dela para tomar.' : 'O vento está trazendo a balsa deles para a praia.') });
  },
  calma: c => M.nvCais(mascara(c)) >= M.PORTOS.forte ? 1.6 : 1,
  fugiram(il, j) { const A = il.atq, c = il.conta, levou = !!A.leva; il.atq = null; il.ini = []; delete c.lp; c.pt = CADA || ((levou ? 3600 : 2400) + random() * 600) * this.calma(c); if (levou) this.fama(c, -2); this.jogo.contas.suja(c); manda(j, { t: 'av', a: levou ? 'Os piratas fugiram com o saque' : 'Os piratas desistiram', b: Object.keys(c.dn).length || c.qb.length || c.cq ? 'Conserte o que quebraram antes do próximo ataque.' : '' }); },
  // o dono saiu: ninguém perde nada, e eles voltam outra hora
  somePiratas(il) { const c = il.conta; this.devolve(il); il.atq = null; il.ini = []; if (c) c.pt = max(300, CADA); },

  // o que cada jogador vê: a balsa deles e, de perto, cada pirata
  fotoPiratas(j, l, n, cache) {
    for (let i = 0; i < CASAS; i++) {
      const il = this.ils[i], A = il.atq; if (!A) continue; const dn = hypot(j.x - A.x, j.z - A.z), di = hypot(j.x - il.x, j.z - il.z); if (min(dn, di - il.m.r) > 560) continue;
      n.push([i, r2(A.x), r2(A.z), r2(A.yaw), A.f, il.ini.length, A.n0, A.leva ? 1 : 0, r2(A.ab / ABRE), A.av && il.conta === j.conta.dc ? max(0, Math.round((A.d - A.fim) / VMAR)) : -1, A.pego ? 1 : 0]);
      if (dn > 170 && di > il.m.r + 105) continue;
      if (!cache.has(i)) cache.set(i, JSON.stringify([i, il.ini.map(e => [e.id, e.f.k, r2(e.x), r2(e.z), r2(e.yaw), ceil(e.hp / e.f.hp * 100), e.golpe >= 0 ? r2(e.golpe) : -1, Math.round(e.vs * 10) / 10, r2(e.y), (e.bordo ? 1 : 0) + (e.saco ? 2 : 0) + (e.abre ? 4 : 0) + (e.golpe >= 0 && e.peca ? 8 : 0) + (e.at ? 16 : 0) + (e.esd ? 32 : 0) + (e.lend ? 64 : 0) + (e.bom ? 128 : 0)])])); l.push(cache.get(i));
    }
  }
};
