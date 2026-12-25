/* leme do barco do amigo: quem é do grupo (ou mora na mesma ilha) conduz o barco de outra pessoa.
   No dono k: k.pil quem está conduzindo; k.pb o último ponto [hora de quem conduz, x, z, rumo, m/s]; k.ab onde o dono está em pé no próprio barco [para o lado, para a frente, para onde olha], ou null se está em outro lugar.
   Em quem conduz j: j.pl o número do dono; j.fp a folga de distância.
   Enquanto alguém conduz, o lugar do barco é o que vem dele, conferido aqui. O navegador do dono só acompanha (mensagem 'lb'), e os outros recebem o ponto junto com a posição do dono (fim do poeTxt).
   Mensagens: chega 'lp' {id} pegar e 'ls' largar. Vai 'lp' {id, x, z, y, v, jv, mx, c} pegou (c: só corrige o lugar), 'lf' {a, b} acabou, 'lb' {i, p, f} para o dono, 'vb' {v, d} vida do barco para quem conduz.
   Estas funções entram na classe Mar. */
'use strict';
const M = require('../public/mundo.js');
const { hypot, min, max, sin, cos, abs } = Math, r2 = v => Math.round(v * 100) / 100, LIM = M.NEBLINA + 14;
const manda = (j, m) => { if (j.ws.readyState === 1) j.ws.send(typeof m === 'string' ? m : JSON.stringify(m)); };
const dentro = (p, y, x, z) => { const s = sin(y), c = cos(y), dx = x - p[0], dz = z - p[1]; return [dx * c - dz * s, dx * s + dz * c]; }, fora = (p, y, u, w) => { const s = sin(y), c = cos(y); return [p[0] + u * c + w * s, p[1] - u * s + w * c]; };
const vidaB = c => Math.max(0, Math.min(M.VIDAJ(c.feitos), c.jv ?? M.VIDAJ(c.feitos)));

module.exports = {
  pegaLeme(j, id) {
    const k = this.js.get(id), nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!k || k === j || j.modo !== 0 || j.car !== k.id || !k.jg || !k.d || !M.temBarco(k.conta) || j.pl) return;
    if (!this.jogo.noGrupo(j.conta, k.conta)) return nao('O leme é de ' + k.conta.n, 'Só quem está no grupo pode conduzir.'); if (k.modo === 1) return nao(k.conta.n + ' está no leme'); if (k.pil) return nao(k.pil.conta.n + ' está no leme');
    const K = M.cascoDe(k.conta.feitos); if (!j.cc || hypot(j.cc[1] - K.ass[0], j.cc[2] - K.ass[1]) > 5.5) return;
    const R = this.jangadaDe(k); k.ab = R && R.k === k && k.modo === 0 ? [...dentro(k.jg, k.d[10], k.x, k.z), k.yaw - k.d[10]] : null;
    k.pil = j; k.pb = [j.d ? j.d[0] : 0, r2(k.jg[0]), r2(k.jg[1]), k.d[10], k.d[11]]; j.pl = k.id; j.fp = 40; j.fpT = Date.now(); this.poeTxt(k); k.mudou = true;
    manda(j, { t: 'lp', id: k.id, x: k.pb[1], z: k.pb[2], y: k.pb[3], v: k.pb[4], jv: vidaB(k.conta), mx: M.VIDAJ(k.conta.feitos) }); manda(k, { t: 'lb', i: j.id, p: k.pb }); manda(k, { t: 'av', a: j.conta.n + ' pegou o leme', b: 'Para conduzir de novo, pegue o leme você.' });
  },
  // acabou: k é o dono do barco. a, b: o aviso para quem conduzia (sem aviso quando foi a pessoa que largou)
  largaLeme(k, a, b) {
    const j = k && k.pil; if (!j) return; const p = k.pb; k.pil = k.pb = k.ab = null; j.pl = 0; manda(j, { t: 'lf', a, b }); manda(k, { t: 'lb', f: 1, p }); if (k.d && k.conta) { this.poeTxt(k); k.mudou = true; }
  },
  // j saiu do leme, do barco ou do jogo
  soltaLeme(j) { if (j.pil) this.largaLeme(j, 'O dono do barco saiu', ''); if (j.pl) { const k = this.js.get(j.pl); if (k && k.pil === j) this.largaLeme(k); j.pl = 0; } },
  /* chegou o lugar do barco, junto com a posição de quem conduz. n: [x, z, rumo, m/s]; t: a hora dele; vmax: o máximo desse barco nesse lugar, em m/s */
  pilota(j, n, t, ag, ritmo) {
    const k = this.js.get(j.pl); if (!k || k.pil !== j || !k.jg || !k.d) { j.pl = 0; return; } if (!this.jogo.noGrupo(j.conta, k.conta)) return this.largaLeme(k, 'Vocês não estão mais no mesmo grupo', 'O leme voltou para ' + k.conta.n + '.');
    if (!Array.isArray(n) || n.length !== 4 || !n.every(Number.isFinite)) return; let [x, z, y, v] = n; const r = hypot(x, z); if (r > LIM + 2) { x *= LIM / r; z *= LIM / r; } y = max(-7, min(7, y)); v = max(-30, min(30, v));
    const vm = max(ritmo(k, 1, x, z), ritmo(k, 1, k.jg[0], k.jg[1])), D = hypot(x - k.jg[0], z - k.jg[1]); j.fp = min(max(40, vm * 6), j.fp + (ag - j.fpT) / 1000 * vm); j.fpT = ag;
    if (D > j.fp) { manda(j, { t: 'lp', id: k.id, x: r2(k.jg[0]), z: r2(k.jg[1]), y: k.d[10], v: 0, c: 1 }); return; } j.fp -= D;
    const va = k.pb[4], dt = t - k.pb[0]; k.pb = [t, r2(x), r2(z), r2(y), r2(v)]; k.jg = [x, z]; k.d = [...k.d]; k.d[8] = k.pb[1]; k.d[9] = k.pb[2]; k.d[10] = k.pb[3]; k.d[11] = k.pb[4]; if (D > .05) j.mexeu = ag;
    if (k.ab) this.poeDono(k); this.poeTxt(k); k.mudou = true; manda(k, { t: 'lb', i: j.id, p: k.pb }); if (dt > 0 && dt < 600) this.bateu(k, va, v, ag);
  },
  // o dono em pé no próprio barco vai junto com ele
  poeDono(k) { const [x, z] = fora(k.jg, k.d[10], k.ab[0], k.ab[1]); k.x = x; k.z = z; k.d[1] = r2(x); k.d[3] = r2(z); },
  /* a posição p que o dono mandou enquanto outra pessoa conduz: o barco que ele vê está um pouco atrasado, então vale o ponto do convés em que ele está. Devolve se ele continua em cima do barco */
  donoNoBarco(k, p, b) {
    const era = !!k.ab, K = M.cascoDe(k.conta.feitos), [u, w] = dentro([p[8], p[9]], p[10], p[1], p[3]), on = p[6] === 0 && Array.isArray(b) && M.noCasco(K, u, w, .25);
    if (on && !era && hypot(p[1] - k.x, p[3] - k.z) > 12) return false; k.ab = on ? [u, w, p[4] - p[10]] : null; p[8] = k.pb[1]; p[9] = k.pb[2]; p[10] = k.pb[3]; p[11] = k.pb[4]; if (on) { const q = fora(k.jg, p[10], u, w); p[1] = q[0]; p[3] = q[1]; p[4] = k.ab[2] + p[10]; } return on && era;
  },
  // o jogo do dono está parado (aba escondida): ele continua indo junto
  levaDono(k, ag) { if (ag - k.anda < 600 || ag - (k.tLev || 0) < 400) return; k.d = [...k.d]; k.d[0] += ag - max(k.anda, k.tLev || 0); k.tLev = ag; if (k.ab) this.poeDono(k); k.mudou = true; this.poeTxt(k); }
};
