'use strict';
/* bichos de companhia (dono, 30/12). Cachorro e gato aparecem soltos nas ilhas do tesouro e fogem de quem chega perto. A pessoa arma a armadilha com a comida dele e se afasta (ou agacha): ele desconfia, cheira, entra, e a porta cai.
   A caixa vai para casa arrastada pela corda; solto lá, ele precisa de M.PETS.refs refeições para confiar. Aí o bônus dele é sorteado (M.PET_B) e ele fica em casa ou anda com a pessoa (um por vez), e cada escolha vale uma coisa: M.PET (casa e com). Iguais não somam: vale o mais forte.
   Com a pessoa ele morde o que ela atacar, ganha experiência com ela e sente fome. Não morre: desmaia, volta para casa e precisa de remédio.
   conta.pets = [{ id, k, q (cor), xp, f (fome, 0 a 100), rf (refeições até confiar; some quando confia), rt (hora da última), b (bônus), hp, dm (desmaiado), cu (quando acorda), x, z (lugar em casa) }]; conta.petU: o que está com a pessoa; conta.pcx = { k, q }: a caixa que ela arrasta.
   mar.arms = [{ id, i (ilha), x, z, yaw, k (isca), de (conta), st: 0 armada, 1 fechada; p: { k, q } }].
   Mensagens: pet (a lista da pessoa), pth (os que estão em casa, por ilha), pto (o que está com alguém foi morder ou buscar), arm (as armadilhas). Na mensagem q de cada pessoa: pt = [tipo, nível, cor] e cx = [tipo, cor]. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, sin, cos, atan2, min, max, random, PI, abs, ceil } = Math, r2 = v => Math.round(v * 100) / 100, CASAS = M.CASAS, S = M.PETS, FARTO = 100;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const RENDE = new Set(['madeira', 'fibra', 'pedra', 'fruta', 'coco', ...Object.values(M.PLANTA).flatMap(p => Object.keys(p.da))]), MEIO = 20;
const PESCA_P = ['sardinha', 'sardinha', 'robalo', 'baiacu', 'robalo', 'atum', 'dourado'], F_COM = 3 * 3600, F_CASA = 12 * 3600, ALCANCE = 14, CAO_T = 10 * 60e3;      // segundos para a fome ir de 100 a 0, com a pessoa e em casa (só com ela jogando); de que distância ele vai morder; de quanto em quanto tempo o cachorro de nível 5 levanta a pessoa
const gen = (k, s) => M.PET[k].o === 'a' ? s.replace(/o$/, 'a') : s, ele = k => M.PET[k].o === 'a' ? 'ela' : 'ele', Ele = k => M.PET[k].o === 'a' ? 'Ela' : 'Ele', nomeP = k => (M.PET[k].o === 'a' ? 'a ' : 'o ') + M.PET[k].n.toLowerCase(), NomeP = k => { const n = nomeP(k); return n[0].toUpperCase() + n.slice(1); }, vivo = p => !p.dm && !(p.rf >= 0), cheio = p => vivo(p) && p.f > 0, corS = () => { const q = M.sorteiaPeso(M.PET_COR.map((e, i) => [i, e[1]]), random()); return q || (random() < .5 ? 0 : 4); };

module.exports = {
  /* ── quem está com quem ── */
  petU(c) { const p = c.petU && (c.pets || []).find(p => p.id === c.petU); return p && cheio(p) ? p : null; },
  // o efeito de quem anda com a pessoa: 0 se não é dele
  petCom(c, q) { const p = this.petU(c); return p && M.PET[p.k].com[0] === q ? M.petV(p, 'com') : 0; },
  // o efeito de quem ficou em casa: o melhor entre os de quem mora na ilha de c
  petCasa(c, q) { let m = 0; for (const o of this.jogo.gente(c)) for (const p of o.pets || []) if (p.id !== o.petU && cheio(p) && M.PET[p.k].casa[0] === q) m = max(m, M.petV(p, 'casa')); return m; },
  quemPet(c) { const p = this.petU(c); return { pt: p ? [M.PETK.indexOf(p.k), M.PET_NV(p.xp), p.q | 0] : undefined, cx: this.fotoCx(c.pcx) }; },
  // a caixa, para a tela: [tipo, cor, segundos que ainda aguenta (0: não quebra), reforçada]
  fotoCx(b) { return b ? [M.PETK.indexOf(b.k), b.q | 0, b.ate ? max(1, ceil((b.ate - Date.now()) / 1000)) : 0, b.r | 0] : undefined; },
  petBonus(c, b) { const p = this.petU(c); return !!p && p.b === b; },
  // quantos segundos antes o cachorro (ou um Vigia) avisa dos piratas
  avisoPet(c) { let v = 0; for (const o of this.jogo.gente(c)) for (const p of o.pets || []) if (cheio(p)) { const cao = p.id !== o.petU && M.PET[p.k].casa[0] === 'avisa'; v = max(v, cao ? M.petV(p, 'casa') * (p.b === 'vigia' ? 2 : 1) : p.b === 'vigia' ? 60 : 0); } return v; },
  latePet(il, c) {
    const v = this.avisoPet(c); if (!v || c.pt > v) { if (c.pt > 200) c.ptA = 0; return; } if (c.ptA || c.pt < 8) return; c.ptA = 1;
    for (const o of this.jogo.gente(c)) if (o.j && o.j.mar === this) manda(o.j, { t: 'av', a: 'Seu bicho está inquieto: piratas vêm aí!', b: c.pt > 80 ? `Chegam em uns ${Math.round(c.pt / 60)} minutos. Prepare a ilha.` : 'Chegam em menos de 1 minuto e meio.', al: 1 });
  },

  /* ── soltos nas ilhas do tesouro ── */
  povoaSelv(il) { if (il.i < CASAS || !il.m || il.m.ev || il.m.cava) return; for (const k of M.PETK) if (M.PET[k].c && random() < (+process.env.SELV || M.PET[k].c) && (!M.PET[k].onde || M.PET[k].onde.includes(il.m.b) && (il.df | 0) >= (M.PET[k].df || 0))) { let p = this.pastoEm(il); if (p && M.PET[k].beira) for (let n = 0; n < 60; n++) { const q = this.pastoEm(il); if (q && M.altM(il.m, q[0] - il.x, q[1] - il.z) < 1.5) { p = q; break; } } if (p) { const e = this.bicho(il, k, p[0], p[1]); e.q = corS(); if (il.m.b === 'gelo' && !e.q) e.q = 4; else if (k === 'lobom' && e.q === 4) e.q = 0; } } },
  // o jeito de verem a pessoa: agachada e devagar conta como bem mais longe
  longePet(j, e) { const d = hypot(j.x - e.x, j.z - e.z); return this.furtivo(j) ? d * 2.6 : d; },
  passoSelv(il, e, dt, k) {
    const f = e.f; let j = null, d = 1e9; for (const o of this.js.values()) if (!o.tom) { const q = this.longePet(o, e); if (q < d) { d = q; j = o; } }
    e.golpe = -1; let v = 0, tx = e.dx, tz = e.dz; e.esp -= dt; if (e.foge > 0) e.foge -= dt; if (e.naF > 0) e.naF -= dt;
    const A = !(e.foge > 0) && this.arms.find(a => a.i === il.i && !a.st && M.PET[e.tipo].come[a.k] && hypot(a.x - e.x, a.z - e.z) < S.dist);
    const br = M.PET[e.tipo].brabo; if (e.cd > 0) e.cd -= dt; if (e.raiva > 0 && (e.raiva -= dt) <= 0) e.cd = 5;
    if (br && j && !(e.foge > 0) && !(e.cd > 0) && !(e.raiva > 0) && d < f.ag * (A ? .7 : 1) && j.modo === 0) { e.raiva = 4.5; e.rj = j.id; this.pertoDe(j, { t: 'pto', q: 'bravo', e: e.id }); }
    if (e.raiva > 0) {      // o brabo investe em quem chegou perto; depois da pancada, corre
      const a = this.js.get(e.rj); if (!a || a.tom || a.modo !== 0 || hypot(a.x - e.x, a.z - e.z) > 16) { e.raiva = 0; e.cd = 4; } else { const D = hypot(a.x - e.x, a.z - e.z); e.yaw += M.dif(e.yaw, atan2(a.x - e.x, a.z - e.z)) * min(1, dt * 7); e.vs = f.v; e.dx = e.x; e.dz = e.z; if (D < 1.5) { this.pertoDe(a, { t: 'pto', q: 'bote', e: e.id }); this.fere(a, br, e.tipo, { y: r2(atan2(a.x - e.x, a.z - e.z)), p: .5 }); e.raiva = 0; e.cd = br > 20 ? 3.5 : 9; e.foge = br > 20 ? 1.4 : 3.5; e.fg = e.yaw + PI + (random() - .5); } else if (!this.anda(il, e, sin(e.yaw) * f.v * dt, cos(e.yaw) * f.v * dt)) { e.raiva = 0; e.cd = 3; } return; }
    }
    if (j && d < f.ag * (A ? .8 : 1) && !(br && !(e.foge > 0) && e.cd <= 0)) { if (!(e.foge > 0)) { e.fg = atan2(e.x - j.x, e.z - j.z) + (random() - .5) * .8; } e.foge = 1.6; }
    if (e.foge > 0) {      // corre para longe; na beira da água, dá a volta
      if (j && d < 12) e.fg += M.dif(e.fg, atan2(e.x - j.x, e.z - j.z)) * min(1, dt * 1.5); v = f.v; for (let n = 0; n < 9; n++) { const q = e.fg + (n + 1 >> 1) * .45 * (n & 1 ? 1 : -1); tx = e.x + sin(q) * 2.2; tz = e.z + cos(q) * 2.2; if (M.altI(il, tx, tz) - il.sink > .5 && !M.lavaEm(il, tx, tz)) { e.fg = q; break; } } e.dx = e.x; e.dz = e.z; e.esp = 1; e.chei = 0;
    } else if (A) {      // sentiu a comida: chega aos poucos, para no meio do caminho e cheira. Com alguém por perto, só espera
      const D = hypot(A.x - e.x, A.z - e.z), sx = A.x + sin(A.yaw) * 1.5, sz = A.z + cos(A.yaw) * 1.5; if (d < f.ag * 1.5) { e.yaw += M.dif(e.yaw, atan2(j.x - e.x, j.z - e.z)) * min(1, dt * 5); }
      else if ((e.chei = (e.chei || 0) - dt) > 0) e.yaw += M.dif(e.yaw, atan2(A.x - e.x, A.z - e.z)) * min(1, dt * 5);
      else { const fr = hypot(sx - e.x, sz - e.z), na = e.pe === A.id; if (!na && fr < .5) { e.pe = A.id; e.chei = 1.2 + random() * 1.6; } else { tx = na ? A.x : sx; tz = na ? A.z : sz; v = na ? 1.1 : D > 9 ? 2.6 : 1.5; if (!na && !(e.pr > 0) && D < 12) { e.pr = 1; e.chei = 1.5 + random() * 2; } } if (na && D < .4) { if (M.PET[e.tipo].reforca && !A.r) { this.arms.splice(this.arms.indexOf(A), 1); this.mandaArm(); this.pertoDe({ x: e.x, z: e.z }, { t: 'pto', q: 'porta', x: r2(e.x), z: r2(e.z) }); const o = this.jogo.contas.m.get(A.de); if (o && o.j && o.j.mar === this) manda(o.j, { t: 'av', a: `${NomeP(e.tipo)} quebrou a armadilha`, b: 'Ela é fraca demais. Faça a armadilha reforçada.' }); e.pe = 0; e.cd = 0; return; } return this.pegouArm(il, e, A, k); } }
    } else { e.pr = e.pe = 0; if (hypot(e.dx - e.x, e.dz - e.z) > .8 && e.esp < 6) v = f.v * .22; if (e.esp <= 0) { e.esp = 5 + random() * 8; const b = random() * 6.28, r = random() * 11; e.dx = e.x + cos(b) * r; e.dz = e.z + sin(b) * r; } }
    if (v) { const q = hypot(tx - e.x, tz - e.z) || 1; e.yaw += M.dif(e.yaw, atan2(tx - e.x, tz - e.z)) * (1 - Math.exp(-dt * 9)); if (!this.anda(il, e, (tx - e.x) / q * min(v * dt, q), (tz - e.z) / q * min(v * dt, q))) { v = 0; e.esp = min(e.esp, .4); if (e.foge > 0) e.fg += 1.1; }
      if (!e.pe) il.m.plantas.forEach((n, i) => { if (il.hp[i] <= 0 || n.tipo === 'arbusto' || M.TIPOS[n.tipo].mao) return; const ax = e.x - il.x - n.x, az = e.z - il.z - n.z; if (abs(ax) > 3 || abs(az) > 3) return; const D = hypot(ax, az), m = n.r * .8 + f.r * .7; if (D < m && D > .01) { e.x = il.x + n.x + ax / D * m; e.z = il.z + n.z + az / D * m; } }); }
    e.vs = v; if (M.altI(il, e.x, e.z) - il.sink < -.6) { il.ini.splice(k, 1); this.quemVe(il.i, { t: 'em', i: il.i, e: e.id, a: 1 }); }
  },
  // levou um golpe: não perde vida, só foge assustado
  assustaSelv(j, e) { if (M.PET[e.tipo].brabo && !(e.foge > 0)) { e.raiva = 4.5; e.rj = j.id; e.cd = 0; } else e.foge = 5; e.fg = atan2(e.x - j.x, e.z - j.z); if (Date.now() - (j.avSe || 0) > 12e3) { j.avSe = Date.now(); manda(j, { t: 'av', a: NomeP(e.tipo) + ' se assustou', b: `Bater não adianta. Arme uma armadilha com ${M.PET[e.tipo].gosta} e se afaste.` }); } },

  /* ── armadilha ── */
  donoArm(j, a) { if (a.de === j.conta.id) return true; const o = this.jogo.contas.m.get(a.de); return !!o && this.jogo.noGrupo(j.conta, o); },
  mandaArm(j) { const l = this.arms.map(a => [a.id, a.i, r2(a.x), r2(a.z), r2(a.yaw), a.st, a.k, a.p ? a.p.k : 0, a.p ? a.p.q : 0, 0, a.p && a.p.ate ? max(1, ceil((a.p.ate - Date.now()) / 1000)) : 0, a.r | 0]), um = o => { l.forEach((e, i) => e[9] = this.donoArm(o, this.arms[i]) ? 1 : 0); manda(o, { t: 'arm', l }); }; if (j) um(j); else for (const o of this.js.values()) um(o); },
  // o mar trocou a ilha: o que estava armado nela se perde
  levaArms(i) { const l = this.arms.filter(a => a.i === i); if (!l.length) return; this.arms = this.arms.filter(a => a.i !== i); this.mandaArm(); for (const id of new Set(l.map(a => a.de))) { const o = this.jogo.contas.m.get(id); if (o && o.j) manda(o.j, { t: 'av', a: 'O mar levou a sua armadilha', b: l.some(a => a.de === id && a.st) ? 'O bicho que estava nela escapou nadando.' : '' }); } },
  armaPet(j, tipo) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }), il = this.terraDe(j.x, j.z); if (j.modo !== 0 || !il || il.i < CASAS || il.m.cava || il.m.ev) return nao('Aqui não dá', 'Arme em uma ilha sem dono, de mata ou de praia, perto do bicho.');
    const temR = c.inv.armadilhar > 0; if (!(c.inv.armadilha > 0) && !temR) return nao('Você não tem armadilha', 'Faça na bancada, em Criar.'); if (this.arms.filter(a => a.de === c.id).length >= S.arms) return nao(`Já tem ${S.arms} armadilhas armadas`, 'Pegue uma de volta primeiro.');
    const ali = il.ini.filter(e => e.f.amg && (!tipo || e.tipo === tipo)).sort((a, b) => hypot(a.x - j.x, a.z - j.z) - hypot(b.x - j.x, b.z - j.z))[0]; if (!ali) return nao('Nenhum bicho para pegar aqui', 'Procure em outra ilha de mata ou de praia. O bicho é o ponto verde no mapa.'); if (hypot(ali.x - j.x, ali.z - j.z) > S.dist - 6) return nao('Longe demais do bicho', 'Siga o ponto verde no mapa e arme a uns 15 metros dele.');
    const P = M.PET[ali.tipo]; if (P.reforca && !temR) return nao('Esta armadilha é fraca demais', `Para ${nomeP(ali.tipo)}, faça a reforçada na bancada.`); const arm = P.reforca || !(c.inv.armadilha > 0) ? 'armadilhar' : 'armadilha', k = P.isca.find(k => c.inv[k] > 0); if (!k) return nao('Falta a isca', `${NomeP(ali.tipo)} gosta de ${P.gosta}.`);
    let x, z, ok = false; for (let n = 0; n < 9 && !ok; n++) { const q = j.yaw + (n + 1 >> 1) * .5 * (n & 1 ? 1 : -1); x = j.x + sin(q) * 1.7; z = j.z + cos(q) * 1.7; ok = M.altI(il, x, z) - il.sink > .55 && !M.lavaEm(il, x, z) && !il.m.obst.some(o => hypot(o.x + il.x - x, o.z + il.z - z) < o.r + .9) && !il.m.plantas.some((p, i) => il.hp[i] > 0 && !M.TIPOS[p.tipo].mao && hypot(p.x + il.x - x, p.z + il.z - z) < p.r + .8) && !this.arms.some(a => hypot(a.x - x, a.z - z) < 2); }
    if (!ok) return nao('Não cabe aqui', 'Procure um lugar mais aberto.'); c.inv[arm]--; c.inv[k]--; this.arms.push({ id: this.prox++, i: il.i, x, z, yaw: atan2(ali.x - x, ali.z - z), k, de: c.id, st: 0, r: arm === 'armadilhar' ? 1 : 0 }); this.mandaArm(); this.mudou(j);
    nao('Armadilha armada', 'Agora se afaste uns 15 metros, ou agache e espere. ' + (P.brabo ? 'Se chegar perto, ele ataca.' : `${Ele(ali.tipo)} é ${gen(ali.tipo, 'desconfiado')}.`));
  },
  pegouArm(il, e, a, k) {
    a.st = 1; a.p = { k: e.tipo, q: e.q | 0, r: a.r | 0, ate: M.PET[e.tipo].reforca ? Date.now() + S.caixa * 1000 : undefined }; il.ini.splice(k, 1); this.quemVe(il.i, { t: 'em', i: il.i, e: e.id, a: 1 }); this.mandaArm(); for (const o of this.js.values()) if (hypot(o.x - a.x, o.z - a.z) < 70) manda(o, { t: 'pto', q: 'porta', x: r2(a.x), z: r2(a.z) });
    const c = this.jogo.contas.m.get(a.de); if (c && c.j && c.j.mar === this) manda(c.j, { t: 'av', a: `Pegou! ${NomeP(e.tipo)} caiu na armadilha`, b: M.PET[e.tipo].reforca ? 'A caixa vai quebrando: seja rápido, e dê carne para acalmar.' : 'Leve a caixa para a sua ilha antes que a maré suba.', al: 0 });
  },
  tiraArm(j, id) {
    const a = this.arms.find(a => a.id === id), c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (!a || j.modo !== 0 || hypot(a.x - j.x, a.z - j.z) > 3.6) return; if (!this.donoArm(j, a)) return nao('Esta armadilha é de outra pessoa');
    if (a.st) { if (c.pcx) return nao('Leve uma caixa por vez', 'Solte a que está com você na sua ilha.'); if (!this.cabePet(c)) return nao('Não cabe mais bicho na sua ilha', `O limite é ${S.cabe}. Solte um no painel dele.`); c.pcx = a.p; this.arms.splice(this.arms.indexOf(a), 1); this.mandaArm(); this.marcaPet(j); return nao('A caixa vai com você', `Leve até a sua ilha e solte lá. Se você cair, ${ele(c.pcx.k)} foge.`); }
    this.arms.splice(this.arms.indexOf(a), 1); this.mandaArm(); this.da(j, { [a.r ? 'armadilhar' : 'armadilha']: 1, [a.k]: 1 }); this.mudou(j);
  },
  cabePet(c) { return (c.pets || []).length + (c.pcx ? 1 : 0) < S.cabe; },
  /* ── a caixa que quebra. acalmaPet: uma carne devolve um pouco do tempo. quebraCx: o bicho sai dela; perto de alguma ilha ele pula e foge, longe de todas ele ataca quem está no barco ── */
  acalmaPet(j, id) {
    const c = j.conta, a = id ? this.arms.find(a => a.id === id && a.st && hypot(a.x - j.x, a.z - j.z) < 4) : null, b = a ? a.p : c.pcx, ag = Date.now(); if (!b || !b.ate) return; const k = M.PET[b.k].isca.find(k => c.inv[k] > 0); if (!k) return manda(j, { t: 'av', a: 'Falta comida para acalmar', b: `${NomeP(b.k)} gosta de ${M.PET[b.k].gosta}.` });
    if (ag < (b.ac || 0)) return manda(j, { t: 'av', a: 'Ainda está comendo', b: `Espere ${ceil((b.ac - ag) / 1000)} segundos.` }); b.ac = ag + S.acalma_t * 1000; b.ate = min(ag + S.caixa * 1000, b.ate + S.acalma * 1000); b.avi = 0; c.inv[k]--; this.mudou(j); if (a) this.mandaArm(); else this.marcaPet(j); manda(j, { t: 'av', a: NomeP(b.k) + ' se acalmou um pouco', b: '' });
  },
  passoCxs(ag) {
    for (const a of [...this.arms]) if (a.p && a.p.ate) { const o = this.jogo.contas.m.get(a.de), j = o && o.j && o.j.mar === this ? o.j : null; if (ag >= a.p.ate) { this.arms.splice(this.arms.indexOf(a), 1); this.mandaArm(); const il = this.ils[a.i]; if (il.m && il.ini) { const e = this.bicho(il, a.p.k, a.x, a.z); e.q = a.p.q; e.cd = 0; } if (j) manda(j, { t: 'av', a: NomeP(a.p.k) + ' quebrou a caixa!', b: 'Ele está solto na ilha.', al: 1 }); } else if (j) this.avisaCx(j, a.p, ag); }
    for (const j of this.js.values()) { const b = j.conta.pcx; if (!b || !b.ate) continue; if (ag >= b.ate) this.quebraCx(j, b); else this.avisaCx(j, b, ag); }
  },
  avisaCx(j, b, ag) { const s = (b.ate - ag) / 1000, n = s < 30 ? 2 : s < 90 ? 1 : 0; if (n > (b.avi | 0)) { b.avi = n; manda(j, { t: 'av', a: n > 1 ? 'A caixa está quase quebrando!' : NomeP(b.k) + ' está quebrando a caixa', b: `Dê ${M.PET[b.k].gosta} para acalmar.`, al: 1 }); } },
  quebraCx(j, b) {
    const c = j.conta, bc = j.modo === 1 || !!this.jangadaDe(j), costa = this.ils.some(il => il.m && !il.m.cava && il.est !== 2 && hypot(il.x - j.x, il.z - j.z) < il.m.r + 45), foge = bc && costa, ataca = !foge && !!M.PET[b.k].brabo; c.pcx = null; this.marcaPet(j); this.soltaFuga(j, b.k, b.q, j.x - sin(j.yaw) * 2, j.z - cos(j.yaw) * 2, ataca ? 3 : 0);
    manda(j, { t: 'av', a: NomeP(b.k) + ' quebrou a caixa!', b: ataca ? 'Ele vai atacar. Corra para longe!' : !foge ? 'Ele fugiu.' : 'Ele pulou do barco e fugiu para a ilha.', al: 1 });
  },
  // solto e com raiva: morde n vezes quem estiver perto, e some
  soltaFuga(j, k, q, x, z, n) { const o = { t: 'pto', q: 'fuga', id: j.id, k: M.PETK.indexOf(k), c: q | 0, x: r2(x), z: r2(z), n }; this.pertoDe(j, o); if (n) (this.fugas = this.fugas || []).push({ j, k, x, z, n, em: Date.now() + 1300 }); },
  passoFugas(ag) { const L = this.fugas; if (!L || !L.length) return; for (const f of [...L]) { if (ag < f.em) continue; f.em = ag + 1500; const j = f.j; if (--f.n < 1) L.splice(L.indexOf(f), 1); if (j.mar === this && !j.tom && j.d && hypot(j.x - f.x, j.z - f.z) < 11) this.fere(j, 20, f.k, { y: r2(atan2(j.x - f.x, j.z - f.z)), p: .5 }); } },
  // caiu com a caixa: ele escapa
  perdePcx(c, j) { if (!c.pcx) return; const k = c.pcx.k; c.pcx = null; if (j) { this.marcaPet(j); manda(j, { t: 'av', a: 'A caixa abriu na queda', b: NomeP(k) + ' fugiu.' }); } },

  /* ── em casa ── */
  // está pisando na ilha em que mora?
  emTerraMinha(j) { const l = j.conta.dc && j.conta.dc.lugar; if (!l || l.mar !== this || j.modo !== 0) return null; const il = this.ils[l.i]; return hypot(j.x - il.x, j.z - il.z) < il.m.r * 1.4 && this.alt(j.x, j.z) > .3 ? il : null; },
  soltaPcx(j) {
    const c = j.conta, il = this.emTerraMinha(j); if (!c.pcx) return; if (!il) return manda(j, { t: 'av', a: 'Solte na sua ilha', b: 'Em terra firme.' }); const { k, q, r } = c.pcx, P = M.PET[k]; if (P.jaula && !(c.inv.jaula > 0)) return manda(j, { t: 'av', a: 'Precisa de uma jaula de ferro', b: `Sem ela ${nomeP(k)} foge. Faça na bancada: ${M.FEITIO.jaula.barra} barras e ${M.FEITIO.jaula.prego} pregos.` }); if (P.jaula) c.inv.jaula--; c.pcx = null; c.pets = c.pets || [];
    const p = { id: (c.petN = (c.petN | 0) + 1), k, q, xp: 0, f: 40, rf: 0, rt: 0, x: r2(j.x - il.x), z: r2(j.z - il.z) }; if (P.jaula) { p.ja = 1; p.x = r2(j.x + sin(j.yaw) * 1.8 - il.x); p.z = r2(j.z + cos(j.yaw) * 1.8 - il.z); } c.pets.push(p); this.da(j, { [r ? 'armadilhar' : 'armadilha']: 1 }); this.mudou(j); this.marcaPet(j, il); this.xp(c, 20);
    manda(j, { t: 'av', a: NomeP(k) + ' está na sua ilha', b: `Dê comida ${P.refs || S.refs} vezes para ${ele(k)} confiar em você. ${P.jaula ? 'Não deixe faltar, ou ele arromba a jaula.' : 'A armadilha voltou para a mochila.'}` });
  },
  // os que estão em casa, como todos veem: [id, dono (0: o da casa), tipo, nível, cor, x, z, estado (1 arisco, 2 desmaiado, 4 com fome)]
  fotoPets(il) { const c = il.conta; if (!c) return; const l = []; this.jogo.gente(c).forEach((o, n) => { for (const p of o.pets || []) if (p.id !== o.petU) l.push([p.id, n, M.PETK.indexOf(p.k), M.PET_NV(p.xp), p.q | 0, r2(p.x || 0), r2(p.z || 0), (p.rf >= 0 ? 1 : 0) | (p.dm ? 2 : 0) | (p.f <= 0 ? 4 : 0) | (p.ja ? 8 : 0)]); }); return l.length ? l : undefined; },
  // mudou alguma coisa: a lista da pessoa, o que os outros veem dela e a ilha
  marcaPet(j, il) {
    const c = j.conta; const cg = this.petCom(c, 'carga') + (this.petBonus(c, 'carregador') ? .25 : 0), cv = this.petCom(c, 'corre'); if (cg) c.feitos.amq = r2(cg); else delete c.feitos.amq; if (cv) c.feitos.cav = r2(cv); else delete c.feitos.cav; j.sujo = true; this.jogo.contas.suja(c); this.mandaPets(j); for (const o of this.js.values()) if (o !== j && o.ve.has(j.id)) manda(o, this.quem(j)); const l = c.dc && c.dc.lugar; if (l && l.mar) l.mar.quemVe(l.i, { t: 'pth', i: l.i, l: l.mar.fotoPets(l.mar.ils[l.i]) || [] });
  },
  mandaPets(j) { const c = j.conta, ag = Date.now(); manda(j, { t: 'pet', u: c.petU || 0, cx: this.fotoCx(c.pcx), l: (c.pets || []).map(p => ({ id: p.id, k: p.k, q: p.q | 0, xp: p.xp | 0, f: Math.round(p.f), rf: p.rf, rt: p.rf > 0 ? max(0, ceil((p.rt + (M.PET[p.k].ref_t || S.ref_t) * 1000 - ag) / 1000)) : 0, ja: p.ja, at: p.at > 0 ? max(1, ceil(S.forca - p.at)) : undefined, b: p.b, hp: Math.round((p.hp ?? 1) * 100), dm: p.dm ? 1 : undefined, cu: p.cu ? max(1, ceil((p.cu - ag) / 1000)) : undefined, pr: this.rendePet(p, c, ag) || undefined })) }); },
  acaoPet(j, d) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.tom) return; if (d.q === 'arma') return this.armaPet(j, typeof d.k === 'string' && Object.hasOwn(M.PET, d.k) ? d.k : null); if (d.q === 'tira') return this.tiraArm(j, d.id); if (d.q === 'solta') return this.soltaPcx(j); if (d.q === 'ver') return this.mandaPets(j); if (d.q === 'acalma') return this.acalmaPet(j, d.id); if (/^(choca|ovo|lenha|nasce|tirac)$/.test(d.q)) return this.acaoChoc(j, d);
    const p = (c.pets || []).find(p => p.id === d.id); if (!p) return; const il = this.emTerraMinha(j), com = c.petU === p.id, nm = NomeP(p.k), ag = Date.now();
    if (d.q === 'come') {
      if (!com && !il) return nao(nm + ' está em casa', 'Volte para a sua ilha para dar comida.'); if (p.dm) return nao(nm + gen(p.k, ' está desmaiado'), 'Precisa de remédio.'); const T = M.PET[p.k].come, k = typeof d.k === 'string' && T[d.k] && c.inv[d.k] > 0 ? d.k : Object.keys(T).filter(k => c.inv[k] > 0).sort((a, b) => T[a] - T[b])[0];
      if (!k) return nao('Falta a comida certa', `${nm} come ${M.PET[p.k].gosta}.`);
      if (p.rf >= 0) { const P_ = M.PET[p.k], fa = p.rt + (P_.ref_t || S.ref_t) * 1000 - ag; if (fa > 0) return nao(nm + gen(p.k, ' ainda está desconfiado'), `Espere ${ceil(fa / 1000)} segundos para a próxima refeição.`); c.inv[k]--; p.f = min(FARTO, p.f + T[k]); p.rf++; p.rt = ag; p.at = 0; this.mudou(j); manda(j, { t: 'pto', q: 'come', p: p.id });
        const Rf = P_.refs || S.refs; if (p.rf >= Rf) { if (p.ja) { delete p.ja; delete p.at; this.da(j, { jaula: 1 }); } delete p.rf; delete p.rt; p.pr = ag; p.b = M.sorteiaPeso(Object.entries(M.PET_B).map(([k, b]) => [k, b.p]), random()); p.hp = 1; this.xp(c, 40); nao(nm + ' confia em você!', `Bônus sorteado: ${M.PET_B[p.b].n}, ${M.PET_B[p.b].d}.`); } else nao(nm + ' comeu', Rf - p.rf > 1 ? `Faltam ${Rf - p.rf} refeições para ${ele(p.k)} confiar.` : `Falta só 1 refeição para ${ele(p.k)} confiar.`); return this.marcaPet(j); }
      if (p.f > 92) return nao(nm + ' está de barriga cheia'); c.inv[k]--; p.f = min(FARTO, p.f + T[k]); p.hp = min(1, (p.hp ?? 1) + .2); this.xpPet(j, p, 5); this.mudou(j); manda(j, { t: 'pto', q: 'come', p: p.id }); return this.marcaPet(j);
    }
    if (d.q === 'leva') { if (!il) return nao(nm + ' está em casa', 'Volte para a sua ilha para levar.'); if (p.rf >= 0 || p.ja) return nao(nm + ' ainda não confia em você', 'Termine as refeições primeiro.'); if (p.dm) return nao(nm + gen(p.k, ' está desmaiado')); if (c.petU) { const o = c.pets.find(o => o.id === c.petU); if (o) { o.x = r2(j.x - il.x); o.z = r2(j.z - il.z); o.pr = ag; } } p.ac = this.rendePet(p, c, ag); delete p.pr; c.petU = p.id; nao(nm + ' vai com você', ''); return this.marcaPet(j); }
    if (d.q === 'casa') { if (!com) return; if (!il) return nao('Só na sua ilha', 'Volte até lá para deixar em casa.'); p.x = r2(j.x - il.x); p.z = r2(j.z - il.z); p.pr = ag; c.petU = 0; nao(nm + ' ficou em casa', ''); return this.marcaPet(j); }
    if (d.q === 'cura') {
      if (!p.dm || p.cu) return; if (!il) return nao('Volte para a sua ilha', `${nm} está lá.`); const px = ['sardinha', 'baiacu', 'robalo', 'peixea', 'atum', 'dourado'], n = px.reduce((s, k) => s + c.inv[k], 0); if (n < S.cura || c.inv.coco < S.cura) return nao('Falta remédio', `São ${S.cura} peixes e ${S.cura} cocos.`);
      let q = S.cura; for (const k of px) { const m = min(q, c.inv[k]); c.inv[k] -= m; q -= m; } c.inv.coco -= S.cura; p.cu = ag + S.cura_t * 1000; this.mudou(j); nao('Remédio dado', `${nm} levanta em ${Math.round(S.cura_t / 60)} minutos.`); return this.marcaPet(j);
    }
    if (d.q === 'colhe') { if (!il || com) return; const n = this.rendePet(p, c, ag); if (!n) return nao('Ainda não juntou nada'); const g = {}; for (let i = 0; i < n; i++) { const ca = M.PET[p.k].casa[0], k = ca === 'trufa' ? 'trufa' : ca === 'fruta' ? random() < .75 ? 'fruta' : 'coco' : PESCA_P[min(PESCA_P.length - 1, Math.floor(random() * (2 + M.PET_NV(p.xp))))]; g[k] = (g[k] || 0) + 1; } p.ac = 0; p.pr = ag; this.da(j, g); this.colheu(j, g); this.xpPet(j, p, 5); this.mudou(j); return this.marcaPet(j); }
    if (d.q === 'livre') { if (com) c.petU = 0; c.pets.splice(c.pets.indexOf(p), 1); nao(nm + ' foi embora', ''); return this.marcaPet(j); }
  },

  // o que juntou em casa desde a última vez: peixe por hora ou trufa por dia, até M.PET_JUNTA
  rendePet(p, c, ag) { const f = M.PET[p.k].casa[0], T = M.PET_JUNTA[f]; if (!T) return 0; return min(T, (p.ac | 0) + (p.pr && cheio(p) && c.petU !== p.id ? Math.floor((ag - p.pr) / 3600e3 * M.petV(p, 'casa') / (f === 'trufa' ? 24 : 1)) : 0)); },

  /* ── ovos e chocadeira. dc.choc = { x, z, r (na ilha de casa), o (o ovo), de (de quem é), p (segundos chocados), l (segundos de lenha), t (até quando foi contado), av }. Só choca acesa; sem lenha, para e espera. Vale também com a pessoa fora do jogo ── */
  sorteiaOvo(j, tipo) { if (random() >= (+process.env.OVO || M.CHOCA.chance)) return; const k = tipo === 'gaivota' ? 'ovogaivota' : random() < M.CHOCA.dourado ? 'ovodourado' : 'ovoaguia'; this.da(j, { [k]: 1 }); this.mudou(j); manda(j, { t: 'av', a: k === 'ovodourado' ? 'Um ovo de águia dourada: item raro!' : `Um ovo de ${tipo === 'gaivota' ? 'gaivota' : 'águia'}: item raro!`, b: 'Ponha na chocadeira da sua ilha.' }); },
  acertaChoc(h, ag) { const T = h.o ? M.PET[M.OVOS[h.o]].T : 0, s = max(0, (ag - (h.t || ag)) / 1000); h.t = ag; if (!h.o || h.p >= T || !(h.l > 0)) return; const q = min(s, h.l, T - h.p); h.p += q; h.l -= q; },
  // [x, z, giro, ovo (número em OVOS, ou -1), segundos chocados, segundos que precisa, segundos de lenha, de quem é o ovo (número do morador)]
  fotoChoc(il) { const c = il.conta, h = c && c.choc; if (!h) return; this.acertaChoc(h, Date.now()); return [h.x, h.z, h.r, h.o ? Object.keys(M.OVOS).indexOf(h.o) : -1, Math.round(h.p || 0), h.o ? M.PET[M.OVOS[h.o]].T : 0, Math.round(h.l || 0), h.o ? max(0, this.jogo.gente(c).findIndex(o => o.id === h.de)) : 0]; },
  mandaChoc(il) { this.quemVe(il.i, { t: 'chc', i: il.i, c: this.fotoChoc(il) || null }); this.jogo.contas.suja(il.conta); },
  acaoChoc(j, d) {
    const c = j.conta, D = c.dc, il = this.emTerraMinha(j), nao = (a, b = '') => manda(j, { t: 'av', a, b }), ag = Date.now(); if (!il) return nao('Só na sua ilha'); const h = D.choc;
    if (d.q === 'choca') {
      if (h) return nao('Já tem uma chocadeira na ilha', 'Cabe só uma.'); if (!(c.inv.chocadeira > 0)) return; const x = r2(j.x + sin(j.yaw) * 1.7 - il.x), z = r2(j.z + cos(j.yaw) * 1.7 - il.z), { mascara, bauDe } = require('./contas.js');
      const e = this.regraO(D, () => M.podeCoisa(il.m, il.pc, n => il.hp[n] > 0, M.presentes(D.mv, mascara(D), D.co), bauDe(D), (D.co || []).filter(o => o.k !== 'bigorna'), 'bigorna', x, z, r2(j.yaw), undefined, 0, this.jogo.gente(D).length)).e; if (e) return nao(e); if (M.pisoDe(il.pc, x, z) !== null) return nao('Ponha do lado de fora da casa'); c.inv.chocadeira--; D.choc = { x, z, r: r2(j.yaw + PI), t: ag }; this.mudou(j); this.mandaChoc(il); return nao('Chocadeira pronta', 'Ponha um ovo e lenha.');
    }
    if (!h || hypot(j.x - il.x - h.x, j.z - il.z - h.z) > 4) return; this.acertaChoc(h, ag); const T = h.o ? M.PET[M.OVOS[h.o]].T : 0;
    if (d.q === 'tirac') { if (h.o) return nao('Tem um ovo nela'); const l = Math.floor((h.l || 0) / M.CHOCA.lenha); delete D.choc; this.da(j, { chocadeira: 1, ...(l ? { madeira: l } : {}) }); this.mudou(j); return this.mandaChoc(il); }
    if (d.q === 'ovo') { if (h.o) return nao('Já tem um ovo nela'); const k = typeof d.k === 'string' && M.OVOS[d.k] && c.inv[d.k] > 0 ? d.k : Object.keys(M.OVOS).find(k => c.inv[k] > 0); if (!k) return nao('Você não tem ovo para chocar', 'Águia e gaivota soltam um, com muita sorte.'); c.inv[k]--; Object.assign(h, { o: k, p: 0, de: c.id, av: 0 }); this.mudou(j); this.mandaChoc(il); return nao('Ovo na chocadeira', h.l > 0 ? '' : 'Agora ponha lenha.'); }
    if (d.q === 'lenha') { const n = min(M.CHOCA.vez, c.inv.madeira, Math.floor(M.CHOCA.max - (h.l || 0) / M.CHOCA.lenha)); if (n < 1) return nao(c.inv.madeira > 0 ? 'Já está cheia de lenha' : 'Falta madeira'); c.inv.madeira -= n; h.l = (h.l || 0) + n * M.CHOCA.lenha; h.av = 0; this.mudou(j); return this.mandaChoc(il); }
    if (d.q === 'nasce') {
      if (!h.o || h.p < T) return; if (h.de !== c.id && this.jogo.gente(D).some(o => o.id === h.de)) return nao('Este ovo é de quem mora com você'); if (!this.cabePet(c)) return nao('Não cabe mais bicho na sua ilha', `O limite é ${S.cabe}. Solte um no painel dele.`); const k = M.OVOS[h.o]; delete h.o; h.p = 0; c.pets = c.pets || [];
      const p = { id: (c.petN = (c.petN | 0) + 1), k, q: corS() % 4, xp: 0, f: 60, hp: 1, b: M.sorteiaPeso(Object.entries(M.PET_B).map(([k, b]) => [k, b.p]), random()), x: r2(h.x + sin(h.r) * 1.4), z: r2(h.z + cos(h.r) * 1.4), pr: ag }; c.pets.push(p); this.xp(c, 60); this.mudou(j); this.mandaChoc(il); this.marcaPet(j, il); manda(j, { t: 'pto', q: 'come', p: p.id }); return nao(`Nasceu! ${NomeP(k)} já confia em você`, `Bônus sorteado: ${M.PET_B[p.b].n}, ${M.PET_B[p.b].d}.`);
    }
  },
  // uma vez por segundo: avisa quando fica pronto e quando a lenha acaba. E a gaivota de casa, da tempestade
  passoChocs(ag) {
    for (let i = 0; i < CASAS; i++) { const il = this.ils[i], c = il.conta, h = c && il.m && c.choc; if (!h || !h.o) continue; this.acertaChoc(h, ag); const T = M.PET[M.OVOS[h.o]].T, n = h.p >= T ? 2 : h.l > 0 ? 0 : 1; if (n && n !== h.av) { h.av = n; this.mandaChoc(il); for (const o of this.jogo.gente(c)) if (o.j) manda(o.j, { t: 'av', a: n > 1 ? 'O ovo vai nascer!' : 'A chocadeira apagou', b: n > 1 ? 'Veja o filhote na chocadeira da sua ilha.' : 'O ovo parou de chocar. Ponha lenha.', al: n > 1 ? 0 : 1 }); } }
    if ((this.petT10 = (this.petT10 || 0) + 1) % 5) return; const pr = [M.tmpEm(ag, this.id), M.tmpEm(ag + M.TMP.c * 1000, this.id)].find(t => t > ag); if (!pr || pr - ag > 400e3) return;
    for (const j of this.js.values()) { if (j.tmpAv === pr) continue; const v = this.petCasa(j.conta, 'tempo') ; if (v && pr - ag < v * 1000) { j.tmpAv = pr; manda(j, { t: 'av', a: 'Sua gaivota está agitada: vem tempestade', b: `Em ${Math.round((pr - ag) / 60000) > 1 ? 'uns ' + Math.round((pr - ag) / 60000) + ' minutos' : 'menos de 2 minutos'}. Leve o barco para o píer.`, al: 1 }); } }
  },

  /* ── com a pessoa ── */
  xpPet(j, p, n) { const a = M.PET_NV(p.xp); p.xp = min(1e6, (p.xp || 0) + n); const b = M.PET_NV(p.xp); if (b > a) { manda(j, { t: 'av', a: `${NomeP(p.k)} subiu para o nível ${b}!`, b: b === 5 && M.PET_N5[M.PET[p.k].n5] || 'O bônus ficou mais forte.' }); this.marcaPet(j); } },
  // a pessoa acertou alguém: é isso que o bicho vai morder. il: a ilha do bicho; v: outra pessoa
  alvoPet(j, il, e, v) { if (j && j.conta && j.conta.petU) j.petA = { il, e, v, em: Date.now() }; },
  passoPets(dt, ag) {
    if (ag > (this.petK || 0)) { const q = this.petK ? min(5, (ag - this.petK + 1000) / 1000) : 1; this.petK = ag + 1000; for (const j of this.js.values()) if (j.conta.pets && j.conta.pets.length) this.segundoPet(j, q, ag); this.passoCxs(ag); this.passoChocs(ag); this.apressaPet(ag); } this.passoFugas(ag);
    for (const j of this.js.values()) {
      const c = j.conta; if (!c.petU || !j.d) continue; const p = this.petU(c); if (!p) continue;
      if (j.petB && ag >= j.petB.em) { const B = j.petB; j.petB = null; this.mordePet(j, p, B, ag); }
      const A = j.petA; if (!A || j.petB || ag < (j.petT || 0) || j.tom || j.modo === 2) continue; if (ag - A.em > 9000) { j.petA = null; continue; }
      const o = A.v || A.e, vale = A.v ? this.js.get(o.id) === o && !o.tom && o.modo === 0 : (A.il.ini || []).includes(o) && (!!M.PET[p.k].voa || !(o.f.ave && o.y > this.alt(o.x, o.z) + 2)) && !o.f.amg; if (!vale) { j.petA = null; continue; } const d = hypot(o.x - j.x, o.z - j.z); const bc = j.modo === 1 || !!this.jangadaDe(j), ag_ = !!M.PET[p.k].barco; const voa = !!M.PET[p.k].voa; if (ag_ && !bc || d > (voa ? this.petCom(c, 'alto') || ALCANCE : bc ? ag_ ? 10 : 6 : ALCANCE)) continue;
      const T = 1700 / (p.b === 'veloz' ? 1.2 : 1); j.petT = ag + T; j.petB = { ...A, em: ag + 520 }; this.pertoDe(j, { t: 'pto', q: 'morde', id: j.id, e: A.v ? 0 : o.id, v: A.v ? o.id : 0, x: r2(o.x), z: r2(o.z) });
    }
  },
  mordePet(j, p, B, ag) {
    const D = M.petG(p); if (B.v) { const v = B.v; if (this.js.get(v.id) !== v || v.tom) return; v.ferido = { por: j, em: ag }; return this.fere(v, Math.round(D * .5), 'jogador', { n: j.conta.n, y: r2(atan2(v.x - j.x, v.z - j.z)) }); }
    const { il, e } = B; if (!il.ini.includes(e) || hypot(e.x - j.x, e.z - j.z) > ALCANCE + 20) return; const { rec, kx, kz } = e, era = j.petA; j.mPet = 1; this.fereBicho(j, il, e, D); j.mPet = 0; if (il.ini.includes(e)) Object.assign(e, { rec, kx, kz }); j.petA = era;
    if (M.PET[p.k].n5 === 'derruba' && M.PET_NV(p.xp) > 4 && ag > (j.petD || 0) && il.ini.includes(e) && !e.f.chefe && !e.f.ave && !e.f.mol && !e.nvp) { j.petD = ag + 8000; e.tonto = 1.6; e.golpe = -1; this.quemVe(il.i, { t: 'ez', e: e.id, k: 'tonto', T: 1.6, x: r2(e.x), z: r2(e.z) }); }
    if (M.PET[p.k].n5 === 'assusta' && M.PET_NV(p.xp) > 4 && ag > (j.petD || 0) && il.ini.includes(e) && !e.f.chefe && !e.pir && !e.po && !e.nvp) { j.petD = ag + 9000; e.medo = 3; }
    // o bicho devolve: quanto mais forte ele é, mais o companheiro apanha
    if (il.ini.includes(e) && e.f.d && random() < .5) { p.hp = (p.hp ?? 1) - e.f.d * .35 / M.petVida(p); p.fu = ag; if (p.hp <= 0) this.desmaiaPet(j, p); }
  },
  // o que a pessoa colhe ou junta rende f a mais: a parte que não dá um inteiro vira chance. Minério e item raro ficam de fora
  maisPet(g, f) { if (f > 0) for (const k in g) if (RENDE.has(k)) { const n = g[k] * f; g[k] += Math.floor(n) + (random() < n % 1 ? 1 : 0); } return g; },
  // de MEIO em MEIO segundos, com alguém da casa jogando: o jabuti adianta a horta e o burro, as oficinas (a hora em que a planta ou a peça começou volta um pouco)
  apressaPet(ag) {
    if (ag < (this.petAp || 0)) return; const s = MEIO * 1000; this.petAp = ag + s;
    for (let i = 0; i < CASAS; i++) { const il = this.ils[i], c = il.conta; if (!c || !il.m || !this.jogo.gente(c).some(o => o.j)) continue; const h = this.petCasa(c, 'horta'), f = this.petCasa(c, 'forja'); let n = 0; if (h) for (const o of c.co || []) if (o.p && o.t > 0) { o.t -= s * h; n = 1; } if (n) { this.jogo.contas.suja(c); this.mandaCo(il); } if (f) this.apressaForno(il, s * f); this.poupaLenha(il, MEIO, ag); }
  },
  // o urso recebe uma parte do golpe no lugar da pessoa. Devolve o que sobra para ela
  aguentaPet(j, d, q) { if (q === 'lava' || q === 'raio' || q === 'queda') return d; const ca = this.petCom(j.conta, 'casco'); if (ca) return max(1, Math.round(d * (1 - ca))); const f = this.petCom(j.conta, 'aguenta'); if (!f) return d; const n = Math.round(d * f), p = this.petU(j.conta); if (!n) return d; p.hp = (p.hp ?? 1) - n * .6 / M.petVida(p); p.fu = Date.now(); if (p.hp <= 0) this.desmaiaPet(j, p); return max(1, d - n); },
  desmaiaPet(j, p) { const c = j.conta; p.hp = 0; p.dm = 1; delete p.cu; p.f = max(5, p.f); c.petU = 0; j.petA = j.petB = null; p.x = p.x || 0; p.z = p.z || 2; manda(j, { t: 'av', a: NomeP(p.k) + ' desmaiou', b: `Voltou para casa. Dê ${S.cura} peixes e ${S.cura} cocos para ${ele(p.k)} se recuperar.`, al: 1 }); this.marcaPet(j); },
  // uma vez por segundo: fome, vida, o que ele busca no chão e a cura
  segundoPet(j, q, ag) {
    const c = j.conta, u = c.petU; let muda = false;
    for (const p of [...c.pets]) {
      if (p.cu && ag >= p.cu) { delete p.cu; delete p.dm; p.hp = 1; muda = true; manda(j, { t: 'av', a: NomeP(p.k) + ' se recuperou', b: '' }); } if (p.ja) { this.jaulaPet(j, p, q); continue; } if (p.dm || p.rf >= 0) continue; const antes = p.f; p.f = max(0, p.f - 100 / (p.id === u ? F_COM : F_CASA) * q * (p.b === 'economico' ? .5 : 1)); if (antes > 0 && p.f <= 0) { muda = true; manda(j, { t: 'av', a: NomeP(p.k) + ' está com fome', b: `Sem comer, ${ele(p.k)} não ajuda.`, al: 1 }); } else if (antes > 20 && p.f <= 20 && p.id === u) manda(j, { t: 'av', a: NomeP(p.k) + ' quer comer', b: '' });
      if (p.f > 0 && (p.hp ?? 1) < 1 && ag - (p.fu || 0) > 6000) p.hp = min(1, (p.hp ?? 1) + .02 * q);
    }
    if (muda) this.marcaPet(j); else if ((j.petV = (j.petV || 0) + 1) % 10 === 0) this.mandaPets(j); const p = this.petU(c); if (!p || !j.d || j.tom) return;
    if (p.b === 'curandeiro' && j.petV % 3 === 0 && c.corpo.v > 0 && c.corpo.v < M.vidaMax(c.feitos)) { c.corpo.v = min(M.vidaMax(c.feitos), c.corpo.v + 1 + .4 * M.PET_NV(p.xp)); this.mostraCorpo(j); this.vidaMudou(j); }
    const pe = this.petCom(c, 'perola'); if (pe && (j.modo === 1 || j.car || this.alt(j.x, j.z) < 1.6) && (c.petPe = (c.petPe || 0) + q) > 3600 / pe) { c.petPe = 0; this.da(j, { perola: 1 }); this.mudou(j); this.pertoDe(j, { t: 'pto', q: 'mergulha', id: j.id }); manda(j, { t: 'av', a: NomeP(p.k) + ' trouxe uma pérola', b: 'Ela mergulhou e achou no fundo.' }); }
    const Rs = this.petCom(c, 'saque'); if (Rs && j.modo < 2 && !j.petB && ag - (j.petP || 0) > 2200) this.buscaPet(j, Rs, ag, true);
    const R = this.petCom(c, 'pega'); if (R && j.modo === 0 && !j.petB && !j.fur && ag - (j.petP || 0) > 2200) this.buscaPet(j, R, ag);
  },
  // na jaula ele sente fome rápido. Com a barriga vazia, força a grade: S.forca segundos e ele escapa
  jaulaPet(j, p, q) {
    p.f = max(0, p.f - 100 / S.jaula * q); if (p.f > 0) { p.at = 0; return; } const c = j.conta, era = p.at || 0; p.at = era + q; const av = (a, b) => manda(j, { t: 'av', a, b, al: 1 }); if (!era || p.at > S.forca - 60 && era <= S.forca - 60) { this.marcaPet(j); return av(NomeP(p.k) + ' está forçando a jaula!', 'Está com fome. Leve carne antes que escape.'); }
    if (p.at < S.forca) return; c.pets.splice(c.pets.indexOf(p), 1); const l = c.dc.lugar, il = l && l.mar.ils[l.i], x = il ? il.x + p.x : j.x, z = il ? il.z + p.z : j.z, perto = l && l.mar === this && hypot(j.x - x, j.z - z) < 14; if (perto) this.soltaFuga(j, p.k, p.q, x, z, 3); this.marcaPet(j); av(NomeP(p.k) + ' arrombou a jaula e fugiu', perto ? 'Corra para longe!' : 'A jaula se perdeu.');
  },
  // o cachorro traz o que está no chão: graveto, pedrinha, raiz do mato e o que os piratas largaram. O que a própria pessoa jogou fora, não
  buscaPet(j, R, ag, voa) {
    const c = j.conta, cab = k => (c.inv[k] || 0) < M.PILHA && M.cabeMais(c.inv, k, M.quadrados(c.feitos), c.feitos) > 0;      // para em um quadrado cheio, para não lotar a mochila
     let m = R, f = null;
    for (const b of this.bolsas) { if (!b.s || b.cx || b.de === c.id && !b.pi) continue; const d = hypot(b.x - j.x, b.z - j.z); if (d < m && (voa || abs((b.h ?? this.alt(b.x, b.z)) - j.d[2]) < 1.6) && M.ITENS.some(k => b.itens[k] > 0 && cab(k))) { m = d; f = { b, x: b.x, z: b.z }; } }
    if (!voa) for (const il of this.ils) { if (!il.m || il.conta && il.conta !== c.dc || hypot(il.x - j.x, il.z - j.z) > il.m.r * 1.5) continue; il.m.plantas.forEach((p, n) => { const t = M.TIPOS[p.tipo]; if (!t.mao || il.hp[n] <= 0) return; const x = il.x + p.x, z = il.z + p.z, d = hypot(x - j.x, z - j.z); if (d < m && abs(M.altI(il, x, z) - il.sink - j.d[2]) < 1.8 && cab(t.item)) { m = d; f = { il, n, x, z, t, p }; } }); }
    if (!f) return; j.petP = ag; this.pertoDe(j, { t: 'pto', q: 'busca', id: j.id, x: r2(f.x), z: r2(f.z) });
    if (f.b) { const g = this.quantoCabe(c, f.b.itens); if (Object.keys(g).length) this.pega(j, { o: f.b, it: f.b.itens }, g); return; }
    const { il, n, t, p } = f, g = { [t.item]: 1 }; il.hp[n] = 0; const v = M.voltaDe(t, !!il.conta); il.volta.set(n, v); this.marcaCorte(il, n, v); this.quemVe(il.i, { t: 'n', i: il.i, n, h: 0, y: 0, q: 0 }); this.da(j, g); this.colheu(j, g); if (t.mato && random() < .5) this.daSemente(j, t.mato, 1); this.mudou(j);
  },
  // o cachorro de nível 5 levanta quem caiu, mesmo sem ninguém por perto
  caoLevanta(c, ag) { const p = this.petU(c); return !!p && M.PET[p.k].n5 === 'levanta' && M.PET_NV(p.xp) > 4 && ag > (c.petL || 0); },
  usaCao(j) { const p = this.petU(j.conta); j.conta.petL = Date.now() + CAO_T; const c = j.conta, b = c.corpo; j.tom = null; b.v = max(1, M.vidaMax(c.feitos) * .35); b.f = max(b.f, 20); b.s = max(b.s, 20); j.imune = Date.now() + 3000; j.folga = max(j.folga || 0, 40); this.avisaTombo(j); this.mostraCorpo(j); this.vidaMudou(j); this.mudou(j); manda(j, { t: 'av', a: `${p ? NomeP(p.k) : 'O cachorro'} levantou você!`, b: 'Ele consegue de novo daqui a 10 minutos.' }); }
};
