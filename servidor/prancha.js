/* prancha de desembarque do navio: parado perto da praia ou do píer, ela baixa sozinha do convés até a terra, e por ela sobem e descem pessoas e animais na corda. Quando o navio anda, ela sobe.
   j.pr = [u, w (de onde ela sai, no convés), X, Z, h (onde ela encosta, no mundo)], ou null; j.prN: o dono ou o grupo recolheu, e ela só volta a baixar sozinha depois que o navio sair dali.
   Vai no fim do poeTxt (1 quer dizer recolhida) e, para o dono, na mensagem 'pch' { p, n }. Chega 'pch' { v: 1 baixar, 0 recolher }. Estas funções entram na classe Mar. */
'use strict';
const M = require('../public/mundo.js'), { mascara } = require('./contas.js');
const { hypot, abs, sin, cos, max, min } = Math, r2 = v => Math.round(v * 100) / 100, NAGUA = .16, LMAX = 10, INCL = .62;      // NAGUA: quanto o casco fica acima do nível do mar; LMAX: comprimento máximo; INCL: a subida mais forte, metro por metro
const manda = (j, o) => { if (j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const fora = (p, y, u, w) => { const s = sin(y), c = cos(y); return [p[0] + u * c + w * s, p[1] - u * s + w * c]; };
const ANG = [0, .35, -.35, .7, -.7, 1.05, -1.05, 1.3];

module.exports = {
  // onde a prancha deste navio encosta, ou null. Escolhe a mais curta, longe dos canhões e da cabine
  achaPrancha(j) {
    const f = j.conta.feitos, K = M.cascoDe(f), [bx, bz] = j.jg, yaw = j.d[10], conv = K.a + NAGUA; if (!K.nau) return null;
    const ils = this.ils.filter(il => il.m && hypot(bx - il.x, bz - il.z) < il.m.r * 1.76 + K.c + LMAX); if (!ils.length) return null;
    const chao = (x, z) => { let h = -12; for (const il of ils) { h = max(h, M.altI(il, x, z) - il.sink); const p = il.m.pier; if (p && M.noDeque(il.m, il.conta ? M.nvCais(mascara(il.conta)) : 1, x - il.x, z - il.z, -.25)) h = max(h, p.y - il.sink); } return h; };
    let m = null, md = 1e9; const cans = K.can.slice(0, f.nc || 0).filter(c => c.length < 3);
    for (const t of [.62, .42, .22, 0, -.2]) { const w = t * K.c; if (w < (K.cab ? K.cab.w1 + .8 : -K.c + 1.7)) continue;
      for (const s of [1, -1]) { if (cans.some(c => c[0] * s > .5 && abs(c[1] - w) < 1.05)) continue; const u = s * (K.meia(w) - .12);
        for (const a of ANG) for (let L = 1.4; L <= LMAX; L += .4) {
          const du = cos(a) * s, dw = sin(a), X = u + du * L, W = w + dw * L, [x, z] = fora(j.jg, yaw, X, W), h = chao(x, z), i = (conv - h) / L, q = L + abs(a) * 1.2; if (q >= md) break; if (h < .3 || i > INCL || i < -.4) continue;
          const [x2, z2] = fora(j.jg, yaw, X + du * .7, W + dw * .7), h2 = chao(x2, z2); if (h2 < .05 || abs(h2 - h) > .55) continue; if ([.25, .5, .75, .9].some(e => { const [a1, b1] = fora(j.jg, yaw, u + du * L * e, w + dw * L * e); return chao(a1, b1) > conv + (h - conv) * e + .14; })) continue;
          m = [r2(u), r2(w), r2(x), r2(z), r2(h)]; md = q; break;
        } } }
    return m;
  },
  // duas vezes por segundo
  passoPranchas(ag) {
    for (const j of this.js.values()) {
      const nau = j.jg && j.d && j.d[11] > -90 && j.conta.feitos.nau; if (!nau) { if (j.pr || j.prN) { j.pr = null; j.prN = 0; j.prK = ''; this.avisaPr(j); } continue; }
      const v = abs(j.pil ? j.pb[4] : j.d[11]); if (v > .6) { j.prT = ag; j.prK = ''; if (v > 2) j.prN = 0; if (j.pr) { j.pr = null; this.avisaPr(j); } continue; }
      if (ag - (j.prT || 0) < 1100) continue; const k = j.prN ? 'n' : [Math.round(j.jg[0] * 2), Math.round(j.jg[1] * 2), Math.round(j.d[10] * 14), Math.floor(ag / 4000)].join(); if (k === j.prK) continue; j.prK = k;
      const p = j.prN ? null : this.achaPrancha(j); if (String(p) === String(j.pr || null) && !j.prM) continue; const era = j.pr; j.pr = p; j.prM = 0; this.avisaPr(j);
      if (p && !era && ag - (j.prA || 0) > 60000) { j.prA = ag; for (const o of this.js.values()) if (o === j || o.car === j.id) manda(o, { t: 'av', a: 'A prancha baixou', b: 'Desça andando. Animais na corda sobem e descem por ela.' }); }
    }
  },
  avisaPr(j) { this.poeTxt(j); j.mudou = true; manda(j, { t: 'pch', p: j.pr || 0, n: j.prN ? 1 : 0 }); },
  // recolher ou baixar: o dono e quem é do grupo dele, em cima do navio
  mexePrancha(j, v) { const R = this.jangadaDe(j); if (!R || !R.k.conta.feitos.nau || R.k !== j && !this.jogo.noGrupo(j.conta, R.k.conta)) return; const k = R.k, ag = Date.now(); if (ag - (k.prM_ || 0) < 700) return; k.prM_ = ag; k.prN = v ? 0 : 1; k.prK = ''; k.prT = 0; k.prM = 1; this.passoPranchas(ag); if (v && !k.pr) manda(j, { t: 'av', a: 'Não tem terra ao alcance', b: 'Pare o navio mais perto da praia ou do píer.' }); },
  // o ponto (x, z) em relação à prancha do navio de k: [fração do caminho, da terra (0) ao convés (1), distância até ela]
  naPrancha(k, x, z) { const p = k.pr, S = fora(k.jg, k.d[10], p[0], p[1]), dx = S[0] - p[2], dz = S[1] - p[3], l = dx * dx + dz * dz || 1, t = ((x - p[2]) * dx + (z - p[3]) * dz) / l, q = max(0, min(1, t)); return [t, hypot(p[2] + dx * q - x, p[3] + dz * q - z)]; }
};
