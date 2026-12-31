'use strict';
/* Sons do Ilhas à Deriva. Aqui só toca gravação: nenhum som é gerado por código.
   As gravações vêm todas em um arquivo (PACOTE). Enquanto PACOTE estiver vazio, ou para um nome sem gravação, o jogo fica mudo e nada é criado no aparelho.
   Caminho: cada som -> grupo (efeitos, animais, ambiente, música ou botões e avisos), cada um com o seu volume -> volume geral -> limitador -> alto-falante.
   Som.SOM.nome() toca no centro. Som.em('nome', x, z, alcance, ...args) toca vindo de um lugar: mais baixo e abafado de longe, do lado certo.
   Som.ambiente({...}) é chamado algumas vezes por segundo e só diz quanto de cada som contínuo (mar, vento, chuva, fogo...) deve estar tocando; os que ficam em zero são desligados de verdade. */
const Som = (() => {
  const PACOTE = 'sons.pac?v=ac559745', PACOTEM = 'musica.pac?v=f56a4656';
  let ac = null, mudo = false, G = {}, saida = null, vivos = 0, ult = -1e9, vol = { fx: 1, ani: 1, amb: 1, mus: 1, ui: 1 }, ouv = [0, 0, 0]; const rnd = Math.random, lim = (v, a, b) => Math.max(a, Math.min(b, v)), va = (k = .06) => 1 + (rnd() * 2 - 1) * k;
  const agora = () => ac.currentTime + (ac.length ? .4 : 0), pode = () => ac && !mudo && vivos < 60;
  function liga(ctx) {
    if (!PACOTE && !ctx) return; if (ac && !ctx) return acorda(); try { ac = ctx || new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); } catch (e) { ac = null; return; }
    const g = (v, p) => { const n = ac.createGain(); n.gain.value = v; n.connect(p); return n; }, c = ac.createDynamicsCompressor(); c.threshold.value = -13; c.knee.value = 10; c.ratio.value = 7; c.attack.value = .003; c.release.value = .18; c.connect(ac.destination);
    LA = {}; G = {}; G.tudo = g(mudo ? 0 : 1, c); G.fx = g(vol.fx, G.tudo); G.ui = g(.8 * vol.ui, G.tudo); G.ani = g(vol.ani, G.tudo); G.amb = g(vol.amb, G.tudo); G.mus = g(vol.mus, G.tudo); MU = null; saida = G.fx; vivos = 0; acorda(); carrega();
  }
  const acorda = () => { if (!ac) return; G.tudo.gain.value = mudo ? 0 : 1; if (!ac.suspend || ac.length) return; const p = mudo || document.hidden ? ac.suspend() : ac.resume(); p && p.catch && p.catch(() => { }); };

  /* ── gravações ──
     Pacote: 4 bytes com o tamanho do índice, o índice em JSON e os arquivos em seguida. Índice: nome -> { l: [[começo, tamanho], ...] variações, v: volume, L: segundos da volta (som contínuo), r: 1 só prepara quando precisar, h: pontos por segundo } */
  let IDX = null, DADOS = null, BUF = {}, fila = [], abrindo = false, pediu = false, espera = [];
  function carrega() {
    if (pediu || !PACOTE) return; pediu = true;
    fetch(PACOTE).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(poe).catch(() => { pediu = false; });
  }
  function poe(b) { const n = new DataView(b).getUint32(0, true); IDX = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); DADOS = b.slice(4 + n); BUF = {}; for (const k in IDX) if (!IDX[k].r) pede(k); }
  // ja: alguém pediu agora, então passa na frente da fila
  const pede = (k, ja) => { const r = IDX && IDX[k]; if (!r || ja && BUF[k]) return; if (r.p) { if (ja) fila.sort((a, b) => (b[0] === k) - (a[0] === k)); return; } r.p = 1; r.l.forEach((p, i) => ja ? fila.splice(i, 0, [k, i, p]) : fila.push([k, i, p])); abre(); };
  // abre um arquivo por vez, com folga entre eles, para não pesar no meio do jogo; a 32 mil pontos por segundo ocupa menos memória
  function abre() {
    if (abrindo || !fila.length) return; abrindo = true; const [k, i, [a, t]] = fila.shift(), d = DADOS.slice(a, a + t), fim = b => { if (b) { (BUF[k] = BUF[k] || [])[i] = b; const n = agora(); espera = espera.filter(e => { if (e.k !== k) return n - e.n < .7; if (n - e.n < .7) { const s = saida; saida = e.s; toca(k, e.o); saida = s; } return false; }); } abrindo = false; setTimeout(abre, espera.length ? 0 : 60); };
    try { new OfflineAudioContext(1, 1, IDX[k].h || 32000).decodeAudioData(d.slice(0), fim, () => ac.decodeAudioData(d, fim, () => fim())); } catch (e) { ac.decodeAudioData(d, fim, () => fim()); }
  }
  // vozes e passos de bicho: vão para o volume dos animais, venham de onde vierem
  const BICHO = new Set('cacareja grunhe bale muge grasna uivo rosna urra silva abocanha patas gaivota passarinho coruja tubarao aguia'.split(' '));
  // toca uma variação, nunca a mesma duas vezes seguidas. v: volume; at: atraso em segundos; t: velocidade (1 normal); d: quanto a velocidade varia
  function toca(k, o = {}) {
    const { v = 1, at = 0, t = 1, d = .05 } = o;
    const r = IDX && IDX[k]; if (!r || !pode() || v < .002) return false; const l = BUF[k]; if (!l) { if (espera.length < 12) espera.push({ k, o, s: saida, n: agora() }); pede(k, true); return true; }     // ainda não foi preparada: toca assim que ficar pronta, se não demorar
    const q = l.map((b, i) => b ? i : -1).filter(i => i >= 0 && (i !== r.u || l.length < 2)); if (!q.length) return false; const i = q[Math.floor(rnd() * q.length)]; r.u = i;
    const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = l[i]; s.playbackRate.value = t * va(d); g.gain.value = v * (r.v ?? 1); s.connect(g).connect(BICHO.has(k) && (saida === G.fx || saida === G.amb) ? G.ani : saida); vivos++; s.onended = () => { vivos--; g.disconnect(); }; s.start(agora() + at); ult = agora(); return true;
  }

  /* ── quando tocar o quê ── */
  const f = k => (v = 1) => toca(k, { v: typeof v === 'number' ? v : 1 }), ui = k => () => { if (!ac) return; const s = saida; saida = G.ui; toca(k, { d: 0 }); saida = s; }, SOM = {};
  for (const k of 'pula braca agua machada arvore pedra quebra ferro ouro obsidiana terra quebrou fibra estala corda pega tilinta brilho bau fechaBau caixa abre madeira obra martelo desfaz bigorna derrete bebe chia puxa solta crava coracao veneno barriga uivo rosna urra silva abocanha patas cacareja grunhe bale pirata corneta lamento tubarao monstro tentaculo pisao pancada meteoro estrondo surge onda nevoa gaivota passarinho coruja range pano'.split(' ')) SOM[k] = f(k);
  for (const k of 'clique abreJ fechaJ erro aviso msg chama alerta conta meta fisga sino moeda raro vence nivel'.split(' ')) SOM[k] = ui(k);
  Object.assign(SOM, {
    // tipo: areia, neve, cinza, grama, agua, madeira ou pedra. Passo não conta para o "quieto"
    passo(tipo = 'grama', k = 1) { const u = ult; toca('passo_' + tipo, { v: k, d: .07 }); ult = u; },
    cai(tipo = 'grama', k = 1) { toca('cai', { v: k }); SOM.passo(tipo, 1.3 * k); },
    golpe(a) { toca(a === 'espada' ? 'golpe_espada' : a === 'machado' || a === 'picareta' ? 'golpe_pesado' : 'golpe_leve'); },
    // q: casca (caranguejo), carne, mole (polvo), gente, fantasma; a: a arma
    acerto(q = 'carne', a = '') { toca(q === 'casca' ? 'acerto_casca' : q === 'mole' ? 'acerto_mole' : q === 'fantasma' ? 'acerto_fantasma' : a === 'espada' ? 'acerto_espada' : 'acerto_carne'); },
    morreu(q) { toca(IDX && IDX['morreu_' + q] ? 'morreu_' + q : 'morreu'); },
    porta(ab) { toca(ab ? 'porta_abre' : 'porta_fecha'); },
    come(k) { toca(k === 'coco' ? 'come_coco' : 'come', { t: k === 'assada' ? .8 : 1 }); if (k === 'coco') SOM.bebe(); },
    dano(m) { toca(m ? 'dano_m' : 'dano_h'); }, morte(m) { toca(m ? 'morte_m' : 'morte_h'); },
    caixa() { SOM.abre(); }, estala() { SOM.madeira(.6); }, fechaJ() { if (!ac) return; const s = saida; saida = G.ui; toca('abreJ', { t: .84, v: .8, d: 0 }); saida = s; },
    // o grito da águia: a gaivota bem mais grave, em dois tempos
    // o cachorro: o rosnado mais agudo e curto; o gato: a gaivota, baixinho e mais grave
    relincha(k = 1) { toca('gaivota', { v: k * .42, t: .62, d: .05 }); toca('bale', { v: k * .40, t: 1.32, d: .05, at: .10 }); }, zurra(k = 1) { toca('bale', { v: k * .55, t: .70, d: .04 }); toca('muge', { v: k * .45, t: 1.55, d: .05, at: .34 }); toca('bale', { v: k * .50, t: .66, d: .04, at: .62 }); }, macaqueia(k = 1) { for (let i = 0; i < 3; i++) toca('gaivota', { v: k * .30, t: 1.95 + i * .12, d: .06, at: i * .13 }); },
    late(k = 1) { toca('rosna', { v: k * .7, t: 1.75, d: .06 }); toca('rosna', { v: k * .6, t: 1.95, d: .06, at: .28 }); }, guincha(k = 1) { toca('gaivota', { v: k * .35, t: 1.5, d: .1 }); toca('gaivota', { v: k * .3, t: 1.7, d: .1, at: .16 }); }, mia(k = 1) { toca('gaivota', { v: k * .45, t: .78, d: .08 }); },
    // papagaio: dois gritos agudos e roucos; pelicano: um grunhido grave; fênix: a águia mais aguda e comprida, com um brilho
    papagaio(k = 1) { toca('gaivota', { v: k * .55, t: 1.42, d: .08 }); toca('gaivota', { v: k * .50, t: 1.18, d: .10, at: .17 }); }, pelicano(k = 1) { toca('grunhe', { v: k * .55, t: .82, d: .06 }); toca('grunhe', { v: k * .45, t: .72, d: .06, at: .24 }); }, fenix(k = 1) { toca('gaivota', { v: k * .8, t: .86, d: .03 }); toca('gaivota', { v: k * .6, t: 1.12, d: .03, at: .22 }); toca('brilho', { v: k * .35, t: .9, d: .05, at: .1 }); },
    aguia(k = 1) { toca('gaivota', { v: k, t: .62, d: .03 }); toca('gaivota', { v: k * .7, t: .54, d: .03, at: .32 }); },
    // cada animal da criação tem a sua voz: i muda o tom
    cacareja(k = 1, i = 0) { toca('cacareja', { v: k, t: .94 + (i % 5) * .03 }); }, grunhe(k = 1, i = 0) { toca('grunhe', { v: k, t: .92 + (i % 4) * .05 }); }, bale(k = 1, i = 0) { toca('bale', { v: k, t: .92 + (i % 4) * .05 }); }, muge(k = 1, i = 0) { toca('muge', { v: k, t: .92 + (i % 4) * .05 }); }, grasna(k = 1, i = 0) { toca('grasna', { v: k, t: .95 + (i % 5) * .03 }); },
    // a onda bate no casco. f: força; nau: 1 no navio (mais grave, e a madeira range)
    casco(f = 1, nau = 0) { toca('agua', { v: .22 + .5 * f, t: nau ? .6 : .82 }); if (nau) toca('madeira', { v: .3 * f, t: .62, at: .05 }); },
    trovao(k = 1, at = 0) { toca(k > .65 ? 'trovao' : 'trovao_longe', { v: k, at }); }
  });

  /* ── de onde vem o som ── */
  // quem escuta: posição e para onde a câmera olha
  const ouvido = (x, z, yaw) => { ouv = [x, z, yaw]; };
  function em(nome, x, z, alc = 40, ...ar) {
    if (!pode() || !IDX) return; const dx = x - ouv[0], dz = z - ouv[1], D = Math.hypot(dx, dz); if (D >= alc) return; const k = Math.pow(1 - D / alc, 1.5), g = ac.createGain(), f = ac.createBiquadFilter(), p = ac.createStereoPanner ? ac.createStereoPanner() : null; g.gain.value = k; f.type = 'lowpass'; f.frequency.value = 700 + 17000 * k; g.connect(f); const G_ = BICHO.has(nome) ? G.ani : G.fx;
    if (p) { const a = Math.atan2(dx, dz) - ouv[2]; p.pan.value = -Math.sin(a) * lim(D / 5, 0, .75); f.connect(p).connect(G_); } else f.connect(G_); const s = saida; saida = g; try { SOM[nome](...ar); } finally { saida = s; } if (!ac.length) setTimeout(() => { try { g.disconnect(); f.disconnect(); p && p.disconnect(); } catch (e) { } }, 8000);
  }

  /* ── sons contínuos ── */
  let LA = {};
  function laco(n, v) {
    const r = IDX && IDX[n]; if (!r) return; v *= r.v ?? 1; let l = LA[n]; if (!l) { if (v < .001) return; const b = BUF[n] && BUF[n][0]; if (!b) { pede(n, true); return; } const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.loop = true; if (r.L) { s.loopStart = .1; s.loopEnd = .1 + r.L; } g.gain.value = 0; s.connect(g).connect(G.amb); s.start(agora(), rnd() * (r.L || 1)); l = LA[n] = { s, g, v: 0, t: 0 }; }
    if (Math.abs(l.v - v) > .001 || v === 0 && l.v) { l.v = v; l.g.gain.setTargetAtTime(v, agora(), .5); } if (v < .001) { if (++l.t > 14) { l.s.stop(); l.g.disconnect(); delete LA[n]; if (r.r) { delete BUF[n]; r.p = 0; } } } else l.t = 0;
  }
  /* o: praia (0 a 1, perto da água), aberto (no mar), vento (0 a 1), alto (0 a 1, no topo do farol ou do morro), chuva (0 a 1), abrigo (0 ou 1), fogo e forja (0 a 1, perto), fritura, casco (0 a 1, jangada andando), vulcao, noite, mata, vivo (tem bicho cantando), vida (0 a 1) */
  let tG = 9, tP = 4, tC = 3, tR = 2;
  function ambiente(o, dt) {
    if (!ac || mudo || !IDX) return; const ab = o.abrigo ? .5 : 1, ch = o.chuva || 0;
    laco('l_praia', (.06 + .94 * o.praia) * (o.aberto ? .4 : 1) * ab); laco('l_mar', (o.aberto || 0) * ab); laco('l_vento', Math.min(1, .08 + .8 * o.vento + .5 * o.alto) * ab); laco('l_chuva', ch * (o.abrigo ? .2 : 1)); laco('l_teto', o.abrigo ? ch : 0);
    laco('l_fogo', Math.max(o.fogo || 0, (o.forja || 0) * .8)); laco('l_fritura', o.fritura || 0); laco('l_casco', o.casco || 0); laco('l_vulcao', o.vulcao || 0); laco('l_noite', o.noite && o.vivo && ch < .3 ? ab : 0);
    const s = saida, u = ult; saida = G.amb; if ((o.casco || 0) > .1 && (tR -= dt) <= 0) { tR = 1.4 + rnd() * 3.2; rnd() < .7 ? SOM.range() : SOM.pano(); } if (!o.noite && ch < .35) { if ((o.praia > .15 || o.aberto) && (tG -= dt) <= 0) { tG = 9 + rnd() * 22; SOM.gaivota(); } if (o.vivo && o.mata && (tP -= dt) <= 0) { tP = 2.5 + rnd() * (o.mata > 1 ? 4 : 9); SOM.passarinho(); } } else if (o.noite && o.vivo && ch < .3 && (tP -= dt) <= 0) { tP = 24 + rnd() * 45; SOM.coruja(); }
    saida = s; ult = u; if (o.vida < .28 && o.vida > 0) { if ((tC -= dt) <= 0) { tC = .75 + o.vida * 1.4; SOM.coracao(.5 + (.28 - o.vida) * 1.8); } } else tC = .2;
  }

  /* ── música ──
     Só a de perigo (tensa): entra com piratas ou chefe por perto e dá voltas enquanto durar. Sem perigo não há música, só o som da ilha (pedido do dono).
     Cada faixa vem em pedaços de poucos segundos (musica.pac, mesmo formato dos sons, com C: segundos de cada pedaço, M: sobra de cada lado). Só dois ou três pedaços ficam abertos: a faixa inteira ocuparia dezenas de megas. As sobras se cruzam, então não há emenda. */
  let MU = null, IM = null, DM = null, pediuM = false;
  function carregaM() {
    if (pediuM || !PACOTEM || !DADOS || abrindo) return; pediuM = true;
    fetch(PACOTEM).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => { const n = new DataView(b).getUint32(0, true); IM = JSON.parse(new TextDecoder().decode(new Uint8Array(b, 4, n))); DM = b.slice(4 + n); }).catch(() => { setTimeout(() => { pediuM = false; }, 60000); });
  }
  function comecaM(k) { const g = ac.createGain(), n = agora(); g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(1, n + 1.2); g.connect(G.mus); MU = { k, i: 0, t: n + .5, g, f: [], ab: false }; }
  function paraM(d) { const m = MU; if (!m) return; MU = null; const n = agora(); m.g.gain.cancelScheduledValues(n); m.g.gain.setTargetAtTime(0, n, d / 3); for (const s of m.f) try { s.stop(n + d * 1.6); } catch (e) { } }
  // q: 'tensa' ou '' (nada). Chamada algumas vezes por segundo
  function musica(q) {
    if (!ac || mudo) return; if (vol.mus < .01) q = ''; else carregaM(); if (!IM) return;
    if (MU && MU.k !== q) paraM(4); if (!MU) { if (!q) return; comecaM(q); }
    const m = MU, x = IM[m.k], n = agora(); if (m.ab || m.t - n > 4) return;
    if (m.i >= x.l.length) m.i = 0;
    m.ab = true; const [a, b] = x.l[m.i], d = DM.slice(a, a + b), fim = b => {
      m.ab = false; if (MU !== m) return; m.i++; if (!b) { m.t += x.C; return; } if (m.t < agora() + .15) m.t = agora() + .15;
      const s = ac.createBufferSource(), g = ac.createGain(), T = m.t - x.M, A = T + .05, Z = T + .13; s.buffer = b; g.gain.setValueAtTime(0, T); g.gain.setValueAtTime(0, A); g.gain.linearRampToValueAtTime(x.v, Z); g.gain.setValueAtTime(x.v, A + x.C); g.gain.linearRampToValueAtTime(0, Z + x.C); s.connect(g).connect(m.g); s.start(T); s.stop(Z + x.C + .02);
      // o mp3 começa com uns 35 ms de silêncio: a troca espera passar
      m.f.push(s); s.onended = () => { g.disconnect(); m.f.splice(m.f.indexOf(s), 1); }; m.t += x.C;
    };
    try { new OfflineAudioContext(2, 1, 32000).decodeAudioData(d.slice(0), fim, () => ac.decodeAudioData(d, fim, () => fim())); } catch (e) { ac.decodeAudioData(d, fim, () => fim()); }
  }
  const cala = () => { if (ac && MU) paraM(1.5); if (ac) for (const n in LA) { const l = LA[n]; l.v = 0; l.g.gain.setTargetAtTime(0, agora(), .3); } };
  const volume = (q, v) => { vol[q] = lim(v, 0, 1.5); if (!ac) return; G[q].gain.value = vol[q] * (q === 'ui' ? .8 : 1); };
  return { SOM, em, liga, acorda, ouvido, ambiente, musica, tocandoM: () => MU && MU.k, pedacosM: () => MU && [MU.f.length, MU.t - agora()], cala, volume, vol, poe, muda: v => { mudo = v; acorda(); }, ligado: () => !!ac && !mudo, quieto: ms => !ac || agora() - ult > ms / 1000, quantos: () => vivos, lacos: () => Object.keys(LA), prontos: () => Object.keys(BUF) };
})();
if (typeof window !== 'undefined') window.Som = Som;
