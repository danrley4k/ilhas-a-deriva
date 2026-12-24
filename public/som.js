'use strict';
/* Sons do Ilhas à Deriva. Tudo é gerado aqui, na hora, sem arquivo de áudio: ruído filtrado, notas e batidas (várias notas curtas juntas, como madeira, metal e pedra fazem).
   Caminho: cada som -> grupo (efeitos, ambiente ou botões) -> volume geral -> limitador -> alto-falante.
   Som.SOM.nome() toca no centro. Som.em('nome', x, z, alcance, ...args) toca vindo de um lugar: mais baixo e abafado de longe, do lado certo.
   Som.ambiente({...}) é chamado algumas vezes por segundo e só diz quanto de cada som contínuo (mar, vento, chuva, fogo...) deve estar tocando; os que ficam em zero são desligados de verdade.
   Para criar um som novo: escreva em SOM usando ru (ruído), bate (batida), nota (nota que desliza) e voz (boca). `at` é o atraso em segundos; não use setTimeout, senão ele perde o lugar no espaço. */
const Som = (() => {
  let ac = null, mudo = false, G = {}, BUF = {}, saida = null, vivos = 0, ult = -1e9, vol = { fx: 1, amb: 1 }, ouv = [0, 0, 0]; const rnd = Math.random, PI = Math.PI, lim = (v, a, b) => Math.max(a, Math.min(b, v)), va = (k = .06) => 1 + (rnd() * 2 - 1) * k;
  const agora = () => ac.currentTime + (ac.length ? .4 : 0), pode = () => ac && !mudo && vivos < 110;
  // ctx: outro contexto de áudio, para os testes gravarem o som em vez de tocar
  function liga(ctx) {
    if (ac && !ctx) return acorda(); try { ac = ctx || new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); } catch (e) { ac = null; return; }
    const g = (v, p) => { const n = ac.createGain(); n.gain.value = v; n.connect(p); return n; }, c = ac.createDynamicsCompressor(); c.threshold.value = -13; c.knee.value = 10; c.ratio.value = 7; c.attack.value = .003; c.release.value = .18; c.connect(ac.destination);
    G = {}; LA = {}; G.tudo = g(mudo ? 0 : 1, c); G.fx = g(vol.fx, G.tudo); G.ui = g(.8 * vol.fx, G.tudo); G.amb = g(vol.amb, G.tudo); saida = G.fx; vivos = 0;
    const faz = (s, f) => { const b = ac.createBuffer(1, Math.round(ac.sampleRate * s), ac.sampleRate); f(b.getChannelData(0), ac.sampleRate); return b; };
    BUF.b = faz(2, d => { for (let i = 0; i < d.length; i++) d[i] = rnd() * 2 - 1; });                                                                              // branco: chiado
    BUF.r = faz(3, d => { let a = 0, b = 0, c = 0; for (let i = 0; i < d.length; i++) { const w = rnd() * 2 - 1; a = .99765 * a + w * .099; b = .963 * b + w * .2965; c = .57 * c + w * 1.0527; d[i] = (a + b + c + w * .1848) * .16; } emenda(d); });      // rosa: vento, folhas
    BUF.m = faz(3, d => { let u = 0; for (let i = 0; i < d.length; i++) { u = u * .985 + (rnd() * 2 - 1) * .09; d[i] = u * 1.6; } emenda(d); });                    // marrom: mar, trovão
    BUF.g = faz(3, (d, sr) => { for (const [f, t0, n, p, v] of [[4350, .1, 5, .034, .5], [4350, 1.35, 5, .034, .5], [3900, .7, 3, .05, .25], [4700, 2.1, 7, .026, .3]]) for (let k = 0; k < n; k++) { const i0 = Math.round((t0 + k * p) * sr), l = Math.round(p * .62 * sr); for (let i = 0; i < l; i++) d[i0 + i] += Math.sin(2 * PI * f * i / sr) * Math.sin(PI * i / l) * v; } });      // grilos
    const e = ac.createConvolver(); e.buffer = faz(1.6, (d, sr) => { for (let i = 0; i < d.length; i++) d[i] = (rnd() * 2 - 1) * Math.exp(-i / sr * 3.2) * (i / sr > .02 ? 1 : i / sr / .02); }); e.connect(g(.5, G.tudo)); G.eco = g(1, e); acorda();
  }
  // o fim do ruído encosta no começo, para repetir sem estalo
  const emenda = d => { const n = Math.min(4000, d.length >> 3); for (let i = 0; i < n; i++) { const k = i / n; d[d.length - n + i] = d[d.length - n + i] * (1 - k) + d[i] * k * 1; } for (let i = 0; i < n; i++) { const k = i / n; d[i] = d[i] * k + d[i] * (1 - k); } };
  const acorda = () => { if (!ac) return; G.tudo.gain.value = mudo ? 0 : 1; if (!ac.suspend || ac.length) return; const p = mudo || document.hidden ? ac.suspend() : ac.resume(); p && p.catch && p.catch(() => { }); };
  const conta = (s, fim) => { vivos++; s.onended = () => { vivos--; }; s.stop(fim); ult = agora(); };
  const sai = (g, eco) => { g.connect(saida); if (eco) { const e = ac.createGain(); e.gain.value = eco; g.connect(e).connect(G.eco); } };
  // envelope: sobe em a segundos e some em d
  const env = (g, n, v, a, d) => { g.gain.setValueAtTime(.0001, n); g.gain.linearRampToValueAtTime(v, n + a); g.gain.exponentialRampToValueAtTime(.0004, n + Math.max(d, a + .01)); };

  /* ── peças ── */
  // ruído filtrado. f: tom do ruído, ou lista por onde ele passa; b: b branco, r rosa, m marrom
  function ru({ d = .1, f = 1000, q = .8, v = .2, a = .002, b = 'b', tp = 'bandpass', at = 0, eco = 0 }) {
    if (!pode()) return; const s = ac.createBufferSource(), k = ac.createBiquadFilter(), g = ac.createGain(), n = agora() + at, l = Array.isArray(f) ? f : [f]; s.buffer = BUF[b]; s.loop = true; k.type = tp; k.Q.value = q; l.forEach((x, i) => i ? k.frequency.exponentialRampToValueAtTime(x, n + d * i / (l.length - 1)) : k.frequency.setValueAtTime(x, n)); env(g, n, v, a, d); s.connect(k).connect(g); sai(g, eco); s.start(n, rnd() * 1.5); conta(s, n + d + .03);
  }
  // batida: notas que somem cada uma no seu tempo. l: [[tom, duração, força], ...]
  function bate(l, { at = 0, v = 1, t = 'sine', eco = 0, da = .05 } = {}) {
    if (!pode()) return; const x = va(da), n = agora() + at; for (const [f, d, w] of l) { const o = ac.createOscillator(), g = ac.createGain(); o.type = t; o.frequency.setValueAtTime(f * x * 1.02, n); o.frequency.exponentialRampToValueAtTime(f * x * .97, n + d); g.gain.setValueAtTime(w * v, n); g.gain.exponentialRampToValueAtTime(.0004, n + d); o.connect(g); sai(g, eco); o.start(n); conta(o, n + d + .02); }
  }
  // nota que passa pelos tons de f
  function nota(f, d, { v = .1, t = 'sine', a = .006, at = 0, eco = 0, vib = 0, vf = 5.5, da = 0 } = {}) {
    if (!pode()) return; const o = ac.createOscillator(), g = ac.createGain(), n = agora() + at, x = da ? va(da) : 1, l = Array.isArray(f) ? f : [f]; o.type = t; l.forEach((y, i) => i ? o.frequency.linearRampToValueAtTime(y * x, n + d * i / (l.length - 1)) : o.frequency.setValueAtTime(y * x, n)); env(g, n, v, a, d); if (vib) { const w = ac.createOscillator(), k = ac.createGain(); w.frequency.value = vf; k.gain.value = vib; w.connect(k).connect(o.frequency); w.start(n); w.stop(n + d); } o.connect(g); sai(g, eco); o.start(n); conta(o, n + d + .02);
  }
  // boca: nota rica com tremor e um filtro que abre e fecha. f: os tons; q, q2: a boca no começo e no fim
  function voz(f, d, { t = 'sawtooth', v = .05, tr = 0, tf = 9, q = 900, q2 = q, Q = 3, at = 0, eco = 0 } = {}) {
    if (!pode() || v < .002) return; const o = ac.createOscillator(), g = ac.createGain(), b = ac.createBiquadFilter(), n = agora() + at; o.type = t; f.forEach((x, i) => i ? o.frequency.linearRampToValueAtTime(x, n + d * i / (f.length - 1)) : o.frequency.setValueAtTime(x, n)); b.type = 'bandpass'; b.Q.value = Q; b.frequency.setValueAtTime(q, n); b.frequency.linearRampToValueAtTime(q2, n + d);
    g.gain.setValueAtTime(.0001, n); g.gain.linearRampToValueAtTime(v, n + Math.min(.03, d * .25)); g.gain.setValueAtTime(v, n + d * .6); g.gain.exponentialRampToValueAtTime(.0005, n + d); if (tr) { const l = ac.createOscillator(), k = ac.createGain(); l.frequency.value = tf; k.gain.value = tr; l.connect(k).connect(o.frequency); l.start(n); l.stop(n + d); } o.connect(b).connect(g); sai(g, eco); o.start(n); conta(o, n + d + .02);
  }
  const tom = (a, b, d, t = 'sine', v = .12, at = 0) => nota([a, b], d, { t, v, at, a: .002 }), chiado = (d, f, v = .3) => ru({ d, f, v, b: 'm', q: .8 });
  const estalos = (n, de, f, v, d = .025, at = 0) => { for (let i = 0; i < n; i++) ru({ d: d * va(.4), f: f * va(.35), q: 1.3, v: v * va(.4), at: at + de * i * va(.35) }); };

  /* ── os sons ── */
  function passo(tipo, k) {
    if (tipo === 'areia') { ru({ b: 'r', f: [950 * va(.12), 480], d: .11, v: .30 * k, a: .008 }); ru({ f: 3200, d: .05, v: .025 * k, at: .01 }); }
    else if (tipo === 'neve') { ru({ b: 'r', f: 700 * va(.1), d: .13, v: .20 * k, a: .01 }); estalos(4, .017, 2300, .075 * k, .022); }
    else if (tipo === 'cinza') { ru({ b: 'r', f: 600 * va(.1), d: .09, v: .22 * k }); estalos(3, .02, 1500, .10 * k, .024); }
    else if (tipo === 'agua') { ru({ b: 'r', f: [500, 1500 * va(.2)], d: .18, v: .30 * k, a: .012 }); nota([700 * va(.3), 1300], .05, { v: .02 * k, at: .05 }); }
    else if (tipo === 'madeira') { bate(TA.madeira, { v: k * .5, da: .1 }); ru({ f: 1300, d: .03, v: .10 * k }); }
    else if (tipo === 'pedra') { bate(TA.pedra, { v: k, da: .1 }); ru({ f: 2600 * va(.2), d: .035, v: .10 * k }); }
    else { ru({ b: 'r', f: [2100 * va(.15), 1200], d: .09, v: .19 * k, a: .006 }); ru({ f: 3600 * va(.2), d: .05, v: .028 * k, at: .035 }); bate([[92, .06, .07]], { v: k }); }
  }
  const TA = { madeira: [[178, .07, .15], [322, .05, .07], [96, .08, .11]], pedra: [[430, .03, .045], [140, .05, .07]] };
  const SOM = {
    // passos. tipo: areia, neve, cinza, grama, agua, madeira ou pedra
    passo(tipo = 'grama', k = 1) { const u = ult; passo(tipo, k); ult = u; },
    pula() { ru({ b: 'r', f: [500, 1100], d: .13, v: .12, a: .03 }); }, cai(tipo, k = 1) { bate([[78, .13, .30], [130, .07, .14]], { v: k }); SOM.passo(tipo, 1.5 * k); },
    braca() { ru({ b: 'r', f: [420, 1100, 600], d: .42, v: .22, a: .09 }); nota([520 * va(.2), 900], .06, { v: .02, at: .2 }); }, agua(k = 1) { ru({ b: 'r', f: [1500, 420], d: .5, v: .5 * k, a: .006 }); ru({ b: 'm', f: 260, d: .3, v: .35 * k }); for (const i of [0, 1, 2]) nota([600 * va(.4), 1300 * va(.2)], .05, { v: .025 * k, at: .14 + i * .07 }); },
    // golpe no ar, conforme a arma
    golpe(a) {
      if (a === 'espada') { ru({ f: [1500, 4600, 2600], d: .19, q: 1.7, v: .16, a: .05 }); nota([2900, 3500], .13, { v: .008, at: .03 }); } else if (a === 'lanca') ru({ f: [1100, 2300], d: .15, q: 1.3, v: .15, a: .05 }); else if (a === 'machado' || a === 'picareta') ru({ b: 'r', f: [420, 1100, 500], d: .21, q: 1.2, v: .40, a: .07 }); else ru({ b: 'r', f: [600, 1300], d: .13, q: 1.1, v: .25, a: .04 });
    },
    // golpe que pegou. q: casca (caranguejo), carne, mole (polvo), gente, fantasma; a: a arma
    acerto(q = 'carne', a = '') {
      if (q === 'casca') { bate([[610, .06, .12], [1130, .045, .08], [240, .07, .16]], { da: .12 }); ru({ f: 2800, d: .035, v: .28 }); }
      else if (q === 'mole') { ru({ b: 'r', f: [340, 1000], d: .16, v: .55, a: .004 }); bate([[84, .14, .24]]); }
      else if (q === 'fantasma') { nota([720, 480, 610], .42, { v: .06, vib: 22, eco: .5, da: .1 }); ru({ f: 2400, d: .2, v: .07, a: .03 }); }
      else { bate([[112, .11, .30], [70, .13, .22]], { da: .1 }); ru({ b: 'r', f: 620, d: .08, v: .45 }); }
      if (a === 'espada') bate([[2350, .16, .035], [3710, .12, .022]], { da: .08 }); else if (a === 'machado') ru({ f: 1600, d: .03, v: .16 });
    },
    // quem caiu
    morreu(q) {
      if (q === 'caranguejo') { estalos(5, .045, 1900, .20, .03); voz([880, 620, 360], .28, { t: 'square', v: .035, q: 1500, q2: 800, at: .05 }); }
      else if (q === 'lobo') voz([430, 610, 470, 260], .62, { v: .10, tr: 18, tf: 9, q: 900, q2: 600, Q: 1.8 });
      else if (q === 'urso') { voz([130, 158, 96, 58], 1.2, { v: .26, tr: 22, tf: 22, q: 420, q2: 260, Q: 1 }); bate([[52, .4, .5]], { at: 1 }); }
      else if (q === 'cobra') { ru({ f: [6500, 2600], d: .6, v: .14, a: .02 }); bate([[95, .08, .12]], { at: .42 }); }
      else if (q === 'polvo') { voz([92, 74, 46], 1.3, { v: .30, tr: 9, tf: 6, q: 300, q2: 160, Q: 1.2, eco: .3 }); SOM.agua(1.3); }
      else if (q === 'pirata') { voz([172, 226, 150, 92], .5, { v: .17, tr: 12, tf: 24, q: 820, q2: 420, Q: 1.8 }); bate([[74, .2, .32]], { at: .42 }); }
      else if (q === 'fantasma') { nota([620, 780, 300, 150], 1.3, { v: .08, vib: 26, eco: .8 }); ru({ f: [3400, 700], d: 1.1, v: .09, a: .1, eco: .4 }); }
      else if (q === 'chefe') { bate([[46, 1.3, .7], [71, .8, .4]], { eco: .5 }); ru({ b: 'm', f: [420, 90], d: 1.6, v: .9, tp: 'lowpass', eco: .4 }); estalos(9, .09, 900, .24, .05, .1); voz([160, 120, 58], 1.3, { v: .22, tr: 26, tf: 20, q: 360, q2: 180, Q: 1 }); }
      else { bate([[100, .16, .24]]); ru({ b: 'r', f: 500, d: .14, v: .3 }); }
    },

    /* colher e minerar */
    machada() { bate([[148, .11, .24], [292, .07, .14], [515, .045, .08]], { da: .09 }); ru({ f: 1700 * va(.15), d: .04, v: .30 }); estalos(2, .05, 2600, .05, .02, .05); }, arvore() { voz([62, 96, 70, 50], .95, { v: .13, tr: 20, tf: 27, q: 330, q2: 520, Q: 2 }); estalos(5, .13, 1500, .16, .03); ru({ b: 'r', f: [1400, 3000], d: 1.25, v: .38, a: .7, q: .6 }); bate([[58, .4, .6], [96, .25, .3]], { at: 1.08 }); ru({ b: 'r', f: 700, d: .35, v: .5, at: 1.08 }); },
    pedra() { bate([[1240, .07, .10], [2110, .05, .065], [455, .06, .15]], { da: .12 }); ru({ f: 4300, d: .03, v: .20 }); ru({ b: 'r', f: 900, d: .05, v: .25 }); }, quebra() { bate([[110, .22, .36], [390, .08, .16]], { da: .1 }); estalos(8, .035, 1500, .22, .04); ru({ b: 'r', f: [1200, 350], d: .38, v: .5 }); },
    ferro() { SOM.pedra(); bate([[1870, .28, .055], [2790, .20, .035]]); }, ouro() { SOM.pedra(); bate([[2640, .45, .05], [3950, .34, .03], [5270, .2, .014]], { eco: .15 }); }, obsidiana() { SOM.pedra(); bate([[3120, .24, .05], [4430, .19, .034], [5240, .14, .02]], { eco: .2 }); },
    terra() { ru({ b: 'r', f: [900 * va(.15), 340], d: .17, v: .5, a: .004 }); bate([[96, .10, .30], [61, .12, .2]], { da: .1 }); estalos(4, .06, 1500, .06, .03, .07); }, quebrou() { bate([[1480, .09, .12], [760, .12, .16], [210, .14, .24]], { da: .1 }); ru({ f: 2600, d: .09, v: .3 }); estalos(5, .05, 1900, .1, .03, .08); },
    fibra() { ru({ b: 'r', f: [1700 * va(.15), 3000], d: .15, v: .34, a: .015 }); ru({ f: 3300, d: .1, v: .07, at: .08, a: .01 }); }, estala() { bate([[1500, .03, .10], [820, .035, .10]], { da: .15 }); ru({ f: 3300, d: .018, v: .22 }); }, corda() { ru({ f: 1900, d: .1, v: .10, a: .02 }); ru({ f: 1500, d: .13, v: .11, a: .02, at: .12 }); ru({ b: 'r', f: 900, d: .08, v: .2, at: .27 }); bate([[148, .09, .13]], { at: .27 }); },

    /* objetos */
    pega() { nota([430 * va(.05), 800], .075, { v: .10, a: .003 }); }, tilinta() { bate([[2050, .16, .055], [3130, .12, .035]], { da: .1 }); bate([[2430, .13, .035]], { at: .06 }); }, brilho() { [1318, 1760, 2349].forEach((f, i) => bate([[f, .42, .055], [f * 2, .25, .018]], { at: i * .07, eco: .25, da: .005 })); },
    bau() { voz([150, 205, 175, 240], .42, { v: .055, tr: 9, tf: 23, q: 900, q2: 1500, Q: 5 }); bate([[118, .11, .22]], { at: .02 }); bate([[180, .09, .16]], { at: .4 }); }, fechaBau() { bate([[98, .15, .34], [210, .08, .16]]); ru({ b: 'r', f: 700, d: .06, v: .3 }); bate([[1480, .05, .03]], { at: .07 }); }, caixa() { voz([190, 260, 150], .2, { v: .05, tr: 12, tf: 31, q: 1100, q2: 1500, Q: 5 }); estalos(3, .05, 1300, .22, .035, .12); bate([[160, .1, .22]], { at: .2 }); }, abre() { SOM.caixa(); },
    porta(ab) { voz(ab ? [140, 190, 165, 215] : [205, 160, 175, 130], .5, { v: .13, tr: 14, tf: 26, q: 850, q2: 1300, Q: 6 }); if (!ab) bate([[92, .16, .3], [240, .06, .12]], { at: .46 }); bate([[1250, .03, .05]], { at: ab ? 0 : .5 }); },
    madeira() { bate([[188, .10, .24], [345, .06, .10], [94, .11, .16]], { da: .1 }); ru({ f: 1500, d: .035, v: .14 }); }, obra() { for (const i of [0, 1, 2]) { bate([[232, .09, .22], [470, .05, .10], [118, .1, .18]], { at: i * .15, da: .05 }); ru({ f: 2400, d: .02, v: .16, at: i * .15 }); } }, martelo() { bate([[232, .09, .26], [470, .05, .12], [118, .1, .2]], { da: .07 }); ru({ f: 2400, d: .02, v: .2 }); }, desfaz() { estalos(5, .04, 1200, .24, .04); bate([[120, .16, .24]]); },
    bigorna() { for (const [i, k] of [[0, 1], [.24, .7], [.42, 1]]) { bate([[836, .5, .10], [2190, .42, .07], [3470, .3, .04], [5200, .18, .02]], { at: i, v: k, da: .015, eco: .12 }); ru({ f: 3800, d: .02, v: .2 * k, at: i }); } ru({ f: [5200, 7400], d: .75, v: .12, a: .06, at: .72 }); }, derrete() { ru({ b: 'm', f: [180, 520], d: .9, v: .8, a: .25, tp: 'lowpass' }); for (let i = 0; i < 5; i++) nota([170 * va(.3), 320 * va(.2)], .07, { v: .06, at: .25 + i * .12 }); bate([[1870, .3, .05], [2790, .2, .03]], { at: .92 }); },
    come(k) { const m = k === 'assada' ? 900 : k === 'coco' ? 1500 : 2100; if (k === 'coco') bate([[420, .06, .2], [210, .08, .2]]); for (const i of [0, 1, 2]) { ru({ f: m * va(.15), d: .07, v: .20, q: 1, at: .05 + i * .2, a: .008 }); estalos(3, .015, m * 1.4, .08, .015, .06 + i * .2); } if (k === 'coco') SOM.bebe(.7); }, bebe(at = 0) { for (const i of [0, 1, 2]) nota([310, 170, 430], .12, { v: .12, at: at + i * .24, a: .02, da: .08 }); }, chia() { ru({ f: 6200, d: .7, v: .10, a: .03 }); estalos(5, .11, 4200, .07, .015); },

    /* arco */
    puxa() { voz([95, 140], .32, { v: .15, tr: 9, tf: 33, q: 600, q2: 1100, Q: 4 }); }, solta() { nota([196, 128], .24, { t: 'triangle', v: .22, a: .002 }); nota([392, 262], .12, { t: 'triangle', v: .07, a: .002 }); ru({ f: [2600, 1300], d: .16, v: .14, a: .01 }); }, crava() { bate([[205, .07, .24], [410, .05, .1]], { da: .1 }); ru({ f: 1900, d: .025, v: .2 }); },

    /* a própria pessoa. m: 1 mulher */
    dano(m) { voz(m ? [310, 352, 236] : [172, 196, 128], .19, { v: .20, q: m ? 1150 : 780, q2: m ? 850 : 520, Q: 1.8, tr: 6, tf: 26 }); bate([[84, .13, .36]]); ru({ b: 'r', f: 520, d: .09, v: .4 }); }, morte(m) { voz(m ? [330, 380, 250, 150] : [180, 214, 138, 76], .75, { v: .22, q: m ? 1100 : 760, q2: 380, Q: 1.6, tr: 9, tf: 17 }); bate([[56, .5, .6]], { at: .62 }); for (const [f, a] of [[294, .9], [277, 1.25], [220, 1.65]]) nota(f, .8, { v: .07, t: 'triangle', at: a, eco: .4 }); }, coracao(k = 1) { bate([[62, .16, .40], [124, .09, .10]], { v: k, da: 0 }); bate([[52, .2, .32], [104, .09, .07]], { v: k, at: .19, da: 0 }); }, veneno() { for (let i = 0; i < 4; i++) nota([210 * va(.3), 420 * va(.2)], .08, { v: .08, at: i * .09 }); ru({ f: 5200, d: .3, v: .05 }); }, barriga() { voz([58, 92, 66, 104, 54], .95, { v: .12, tr: 14, tf: 11, q: 260, q2: 420, Q: 2 }); },

    /* bichos e gente */
    uivo(k = 1) { for (const [a, t] of [[1, 0], [1.19, .75], [.89, 1.3]]) nota([250 * a, 430 * a, 520 * a, 505 * a, 470 * a, 300 * a], 2.1, { v: .11 * k, vib: 9, a: .2, at: t, eco: .7 }); }, rosna() { voz([92, 122, 84], .42, { v: .19, tr: 24, tf: 38, q: 460, q2: 720, Q: 1.2 }); ru({ b: 'r', f: 1300, d: .1, v: .18, at: .26 }); }, urra() { voz([105, 152, 130, 74], 1.05, { v: .34, tr: 30, tf: 27, q: 380, q2: 640, Q: 1, eco: .2 }); ru({ b: 'r', f: 480, d: .7, v: .4, a: .06 }); }, silva() { ru({ f: [7200, 5200], d: .5, v: .16, a: .03, q: 1.2 }); }, abocanha() { bate([[1300, .025, .13], [640, .03, .13]]); ru({ f: 2600, d: .02, v: .24 }); bate([[1050, .025, .08]], { at: .06 }); },
    patas(k = 1) { estalos(3, .028, 2600, .11 * k, .014); }, cacareja(k = 1, i = 0) { const a = 1 + (i % 5) * .05, n = 2 + Math.floor(rnd() * 3); let t = 0; for (let j = 0; j < n; j++) { voz([430 * a, 560 * a, 380 * a], .085, { t: 'square', v: .075 * k, q: 1250, q2: 900, Q: 2.2, at: t }); t += .15 + rnd() * .09; } if (rnd() < .55) voz([470 * a, 760 * a, 690 * a, 420 * a], .34, { t: 'square', v: .08 * k, q: 1300, q2: 1500, Q: 2.2, at: t }); },
    grunhe(k = 1, i = 0) { const a = 1 + (i % 4) * .07; for (let j = 0, t = 0; j < 1 + Math.floor(rnd() * 3); j++) { voz([96 * a, 128 * a, 82 * a], .17, { v: .16 * k, tr: 16, tf: 31, q: 420, q2: 300, Q: 1.4, at: t }); t += .23 + rnd() * .14; } }, bale(k = 1, i = 0) { const a = 1 + (i % 4) * .06; voz([365 * a, 455 * a, 440 * a, 385 * a], .62 + rnd() * .25, { v: .1 * k, tr: 26, tf: 8.5, q: 950, q2: 1500, Q: 1.6 }); },
    pirata() { const a = va(.12); voz([128 * a, 172 * a, 150 * a, 118 * a], .55, { v: .18, tr: 20, tf: 27, q: 620, q2: 980, Q: 1.7 }); }, corneta() { for (const [f, t, d] of [[147, 0, .5], [147, .55, .25], [196, .85, 1.1]]) { voz([f * .97, f, f], d, { v: .16, q: 620, q2: 900, Q: 1, at: t, eco: .5 }); voz([f * 1.5, f * 1.505], d, { v: .06, q: 900, Q: 1, at: t, eco: .4 }); } }, lamento() { nota([310, 430, 390, 270], 1.7, { v: .06, vib: 11, a: .3, eco: 1 }); nota([465, 640, 580, 400], 1.7, { v: .025, vib: 14, a: .4, eco: 1 }); },
    tubarao() { for (const [f, t] of [[82, 0], [87, .32], [82, .9], [87, 1.16]]) voz([f, f], .27, { v: .22, q: 300, q2: 240, Q: 1, at: t }); }, monstro() { voz([44, 62, 50, 38], 1.9, { v: .42, tr: 9, tf: 8, q: 170, q2: 300, Q: 1, eco: .5 }); SOM.agua(1.2); }, tentaculo() { SOM.madeira(); bate([[60, .34, .6]]); SOM.agua(.9); },
    pisao(k = 1) { bate([[47, .34, .55], [74, .2, .25]], { v: k }); ru({ b: 'm', f: 190, d: .22, v: .6 * k, tp: 'lowpass' }); }, pancada() { bate([[41, .9, .9], [66, .5, .5]], { eco: .3 }); ru({ b: 'm', f: [600, 90], d: .9, v: 1, tp: 'lowpass' }); estalos(7, .05, 1100, .24, .05, .03); },

    /* céu, mar e acontecimentos */
    trovao(k = 1, at = 0) { if (k > .55) ru({ f: [3200, 700], d: .22, v: .5 * k, at, eco: .4 }); ru({ b: 'm', f: [260, 60], d: 3.4, v: 1.3 * k, a: .05 + .25 * (1 - k), tp: 'lowpass', at, eco: .5 }); for (const i of [.45, .95, 1.6]) ru({ b: 'm', f: 110 * va(.3), d: 1.1, v: .7 * k * va(.4), a: .12, tp: 'lowpass', at: at + i }); }, meteoro() { voz([980, 620, 240, 90], 3.6, { v: .11, q: 1600, q2: 300, Q: .8, eco: .3 }); ru({ b: 'r', f: [2600, 300], d: 3.6, v: .5, a: 2.6 }); }, estrondo(k = 1) { nota([64, 25], 2.6, { v: .9 * k, a: .004 }); ru({ b: 'm', f: [900, 70], d: 3, v: 1.4 * k, a: .004, tp: 'lowpass', eco: .6 }); ru({ f: 1800, d: .16, v: .4 * k }); }, surge(k = 1) { ru({ b: 'm', f: [70, 150, 80], d: 6, v: 1.2 * k, a: 1.4, tp: 'lowpass' }); ru({ b: 'r', f: [300, 900, 400], d: 6, v: .4 * k, a: 2.4 }); }, onda() { ru({ b: 'r', f: [220, 1900, 380], d: 3.4, v: .8, a: 1.3, q: .5 }); ru({ b: 'm', f: [120, 300, 90], d: 3.4, v: .8, a: 1.1, tp: 'lowpass' }); }, nevoa() { ru({ b: 'r', f: [260, 1100, 300], d: 2.2, v: .5, a: .9, q: .7 }); nota([196, 294], 2.2, { v: .04, a: .9, vib: 3, eco: .8 }); },
    gaivota() { const a = va(.1); for (let i = 0, n = 2 + Math.floor(rnd() * 3); i < n; i++) voz([880 * a, 1420 * a, 1180 * a, 820 * a], .24, { v: .05, q: 1700, q2: 1300, Q: 1.8, at: i * .33 * va(.1), eco: .15 }); }, passarinho() { const a = va(.18), t = Math.floor(rnd() * 3); if (t === 0) for (let i = 0; i < 4; i++) nota([3100 * a, 4300 * a, 3500 * a], .09, { v: .03, at: i * .13 }); else if (t === 1) { nota([2500 * a, 3300 * a], .16, { v: .035 }); nota([3300 * a, 2400 * a, 2900 * a], .24, { v: .035, at: .22 }); } else for (let i = 0; i < 7; i++) nota([4600 * a, 3700 * a], .045, { v: .025, at: i * .062 }); }, coruja() { for (const [t, d] of [[0, .3], [.45, .18], [.68, .5]]) nota([370, 392, 350], d, { v: .055, a: .05, at: t, eco: .5 }); }, range() { voz([88 * va(.3), 124 * va(.2), 96], .5 * va(.3), { v: .13, tr: 8, tf: 24, q: 480, q2: 820, Q: 7 }); }, pano() { ru({ b: 'r', f: [300, 1000, 420], d: .3, v: .26, a: .05 }); },

    /* botões e avisos (grupo ui) */
    clique: ui(() => { bate([[1750, .018, .035], [880, .024, .04]], { da: .03 }); }), abreJ: ui(() => { ru({ b: 'r', f: [500, 1700], d: .14, v: .12, a: .03 }); nota([392, 587], .12, { v: .035 }); }), fechaJ: ui(() => { ru({ b: 'r', f: [1500, 480], d: .13, v: .10, a: .02 }); nota([523, 349], .11, { v: .03 }); }), erro: ui(() => { nota([233, 220], .12, { t: 'triangle', v: .13 }); nota([185, 174], .2, { t: 'triangle', v: .13, at: .12 }); }),
    aviso: ui(() => { bate([[659, .4, .06], [1318, .2, .018]], { da: 0 }); bate([[880, .55, .06], [1760, .25, .018]], { at: .11, da: 0 }); }), msg: ui(() => { nota([740, 990], .07, { v: .06 }); nota([990, 1240], .08, { v: .045, at: .08 }); }), chama: ui(() => { [587, 784, 587, 988].forEach((f, i) => bate([[f, .3, .07], [f * 2, .15, .02]], { at: i * .11, da: 0 })); }), alerta: ui(() => { for (const [f, t, d] of [[440, 0, .2], [349, .22, .32]]) { nota(f, d, { t: 'square', v: .035, at: t, a: .01 }); nota(f, d, { t: 'triangle', v: .12, at: t, a: .01 }); } }), conta: ui(() => bate([[620, .1, .10], [1240, .05, .03]], { da: 0 })),
    meta: ui(() => { [523, 659, 880].forEach((f, i) => bate([[f, .4, .075], [f * 2, .2, .022]], { at: i * .1, da: 0, eco: .15 })); }), fisga: ui(() => { [880, 1175, 880, 1319].forEach((f, i) => nota(f, .11, { t: 'square', v: .05, at: i * .085, a: .003, eco: .1 })); }), sino: ui(() => { for (const i of [0, 1, 2]) bate([[392, 1.7, .085], [786, 1.2, .05], [1180, .8, .03], [1571, .5, .015]], { at: i * .75, da: 0, eco: .3 }); }), moeda: ui(() => { [1568, 2093, 1760, 2349].forEach((f, i) => bate([[f, .17, .05], [f * 2.01, .1, .018]], { at: i * .075, da: 0, eco: .1 })); }), raro: ui(() => { [523, 659, 784, 988, 1175, 1568].forEach((f, i) => { nota(f, .55, { t: 'triangle', v: .1, at: i * .1, a: .006, eco: .3 }); bate([[f * 2, .5, .03]], { at: i * .1 + .03, da: 0, eco: .3 }); }); }), vence: ui(() => { [523, 659, 784, 1047].forEach((f, i) => { nota(f, .42, { t: 'triangle', v: .13, at: i * .13, a: .005, eco: .2 }); }); }), nivel: ui(() => { [392, 523, 659, 784, 1047].forEach((f, i) => nota(f, i === 4 ? .95 : .22, { t: 'triangle', v: .13, at: i * .1, a: .005, eco: .3 })); for (const f of [523, 659, 784]) nota(f, 1, { v: .045, at: .42, a: .05, eco: .3 }); })
  };
  function ui(f) { return () => { if (!ac) return; const s = saida; saida = G.ui; f(); saida = s; }; }

  /* ── de onde vem o som ── */
  // quem escuta: posição e para onde a câmera olha
  const ouvido = (x, z, yaw) => { ouv = [x, z, yaw]; };
  function em(nome, x, z, alc = 40, ...ar) {
    if (!pode()) return; const dx = x - ouv[0], dz = z - ouv[1], D = Math.hypot(dx, dz); if (D >= alc) return; const k = Math.pow(1 - D / alc, 1.5), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; g.gain.value = k; f.type = 'lowpass'; f.frequency.value = 700 + 17000 * k * k; g.connect(f);
    if (p) { const a = Math.atan2(dx, dz) - ouv[2]; p.pan.value = -Math.sin(a) * lim(D / 5, 0, .75); f.connect(p).connect(G.fx); } else f.connect(G.fx); const s = saida; saida = g; try { SOM[nome](...ar); } finally { saida = s; } if (!ac.length) setTimeout(() => { try { g.disconnect(); f.disconnect(); p && p.disconnect(); } catch (e) { } }, 7000);
  }

  /* ── sons contínuos ── */
  let LA = {}; const LACO = {
    //       ruído  filtro       tom  Q    ondula: [vezes por segundo, quanto do volume]
    fundo: ['m', 'lowpass', 480, .5, .11, .35], onda: ['r', 'bandpass', 850, .45, .085, .75], vento: ['r', 'bandpass', 420, .8, .17, .45], assobio: ['r', 'bandpass', 1150, 6, .23, .6], chuva: ['b', 'highpass', 2100, .4, .31, .12], goteira: ['r', 'lowpass', 900, .5, .4, .1], fogo: ['m', 'bandpass', 260, .7, 1.7, .3], casco: ['r', 'bandpass', 620, .6, .43, .4], vulcao: ['m', 'lowpass', 95, .7, .19, .4], grilo: ['g', 'highpass', 1500, .3, .07, .4], fritura: ['b', 'highpass', 5200, .4, 2.3, .3] };
  function laco(n, v, f) {
    v *= { m: .17, r: .24, b: .55, g: 1 }[LACO[n][0]]; let l = LA[n]; if (!l) { if (v < .001) return; const [b, tp, fr, q, w, am] = LACO[n], s = ac.createBufferSource(), k = ac.createBiquadFilter(), o = ac.createGain(), g = ac.createGain(), y = ac.createOscillator(), yg = ac.createGain(); s.buffer = BUF[b]; s.loop = true; k.type = tp; k.frequency.value = fr; k.Q.value = q; o.gain.value = 1 - am / 2; y.frequency.value = w * va(.15); yg.gain.value = am / 2; y.connect(yg).connect(o.gain); g.gain.value = 0; s.connect(k).connect(o).connect(g).connect(G.amb); s.start(0, rnd() * 2); y.start(); l = LA[n] = { s, y, g, k, v: 0, t: 0 }; }
    if (Math.abs(l.v - v) > .001 || v === 0 && l.v) { l.v = v; l.g.gain.setTargetAtTime(v, agora(), .5); } if (f) l.k.frequency.setTargetAtTime(f, agora(), .6); if (v < .001) { if (++l.t > 14) { l.s.stop(); l.y.stop(); l.g.disconnect(); delete LA[n]; } } else l.t = 0;
  }
  /* o: praia (0 a 1, perto da água), aberto (no mar), vento (0 a 1), alto (0 a 1, no topo do farol ou do morro), chuva (0 a 1), abrigo (0 ou 1), fogo e forja (0 a 1, perto), fritura, casco (0 a 1, jangada andando), vulcao, noite, mata, vivo (tem bicho cantando), vida (0 a 1) */
  let tG = 9, tP = 4, tC = 3, tR = 2, tF = 0;
  function ambiente(o, dt) {
    if (!ac || mudo) return; const ab = o.abrigo ? .5 : 1, ch = o.chuva || 0;
    laco('fundo', (.10 + .20 * o.praia + .12 * o.aberto) * ab); laco('onda', (.05 + .34 * o.praia + .06 * o.aberto) * ab); laco('vento', (.05 + .30 * o.vento + .14 * o.alto + .10 * o.aberto) * ab, 340 + 260 * o.vento + 160 * o.alto); laco('assobio', Math.max(0, o.vento * .10 + o.alto * .10 - .05) * ab);
    laco('chuva', ch * (o.abrigo ? .025 : .12)); laco('goteira', ch * (o.abrigo ? .40 : .12)); laco('fogo', Math.max(o.fogo || 0, (o.forja || 0) * .8) * .6); laco('fritura', (o.fritura || 0) * .07); laco('casco', (o.casco || 0) * .55, 420 + 520 * (o.casco || 0)); laco('vulcao', (o.vulcao || 0) * .6); laco('grilo', o.noite && o.vivo && ch < .3 ? .085 * ab : 0);
    const s = saida, u = ult; saida = G.amb; const fg = Math.max(o.fogo || 0, o.forja || 0); if (fg > .05 && (tF -= dt) <= 0) { tF = .05 + rnd() * .28; estalos(1 + Math.floor(rnd() * 3), .012, 3000, .22 * fg, .012); }
    if ((o.casco || 0) > .1 && (tR -= dt) <= 0) { tR = 1.4 + rnd() * 3.2; rnd() < .7 ? SOM.range() : SOM.pano(); } if (!o.noite && ch < .35) { if ((o.praia > .15 || o.aberto) && (tG -= dt) <= 0) { tG = 9 + rnd() * 22; SOM.gaivota(); } if (o.vivo && o.mata && (tP -= dt) <= 0) { tP = 2.5 + rnd() * (o.mata > 1 ? 4 : 9); SOM.passarinho(); } } else if (o.noite && o.vivo && ch < .3 && (tP -= dt) <= 0) { tP = 24 + rnd() * 45; SOM.coruja(); }
    saida = s; ult = u; if (o.vida < .28 && o.vida > 0) { if ((tC -= dt) <= 0) { tC = .75 + o.vida * 1.4; SOM.coracao(.5 + (.28 - o.vida) * 1.8); } } else tC = .2;
  }
  const cala = () => { if (ac) for (const n in LA) { const l = LA[n]; l.v = 0; l.g.gain.setTargetAtTime(0, agora(), .3); } };
  const volume = (q, v) => { vol[q] = lim(v, 0, 1.5); if (!ac) return; if (q === 'fx') { G.fx.gain.value = vol.fx; G.ui.gain.value = .8 * vol.fx; } else G.amb.gain.value = vol.amb; };
  return { SOM, em, tom, chiado, voz, liga, acorda, ouvido, ambiente, cala, volume, vol, muda: v => { mudo = v; acorda(); }, ligado: () => !!ac && !mudo, quieto: ms => !ac || agora() - ult > ms / 1000, quantos: () => vivos, lacos: () => Object.keys(LA) };
})();
if (typeof window !== 'undefined') window.Som = Som;
