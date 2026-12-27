'use strict';
/* tempestade no mar aberto: uma a cada 1 a 2 horas, na mesma hora para todos do mar. A hora sai do relógio (M.tmpEm), então reiniciar o servidor não muda nada.
   1 minuto de aviso (o vento sobe e o céu fecha), M.TMP.ch segundos com o mar bravo e M.TMP.fim para acalmar. A força de cada instante é M.tmpF(segundos desde o aviso), a mesma conta da página, que desenha as ondas com ela.
   Só pega quem está no mar aberto (marAberto, em feras.js). Perto das ilhas, no píer, na zona do Navio Mercante e em barco sem ninguém a bordo não acontece nada.
   Onda: uma a cada M.TMP.onda segundos, no rumo que ela tem naquele lugar (M.ondaDir: perto de uma ilha ela anda para a ilha). De frente ou de costas para ela o barco não perde nada; de lado, perde uma parte da vida do casco (perde()). Os barcos grandes perdem menos.
   Raio: o lugar aparece marcado RAIO_T segundos antes, um pouco à frente de quem navega; dá para virar ou frear.
   Caixas: restos de naufrágio boiando (b.cx na bolsa, b.tp é quando ela some), espalhadas perto de quem está no mar.
   Enquanto ela dura não aparece navio pirata nem polvo, e os piratas não atacam as casas.
   this.tmp = { i (começo do aviso, ms), cx (já pôs caixas), o (última onda) }; this.tmpA: uma chamada pelo dono no /admin; this.tmpN: a que o dono mandou parar.
   TEMPESTADE=segundos, no ambiente: a primeira começa esse tempo depois de o mar existir. É para testar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), { vazio } = require('./contas.js');
const { hypot, sin, cos, PI, min, max, abs, random, round, floor } = Math, r2 = v => round(v * 100) / 100, T_ = M.TMP, FIM = T_.av + T_.ch, TUDO = (FIM + T_.fim) * 1000;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const TESTE = +process.env.TEMPESTADE || 0, RAIO_T = 2.4, RAIO_R = 3.2, CAIXAS = 4, CAIXAS_MAX = 9;
// a parte da vida do casco que uma onda de lado tira: jangada 10%, navio do 5 ao 20 de 3,5% a 1,5%
const perde = f => f.nau ? max(.015, .035 - (f.nau - 5) * .00134) : .1;

// quem ainda é iniciante perde a metade
const novato = j => j.conta.xp < M.INICIANTE ? .5 : 1;

module.exports = {
  tmpAg(ag) {
    const A = this.tmpA; if (A && ag >= A && ag - A < TUDO) return A === this.tmpN ? 0 : A;
    const i = M.tmpEm(ag, this.id); return ag >= i && ag - i < TUDO && i !== this.tmpN && !(A && abs(i - A) < TUDO * 2) ? i : 0;
  },
  // está chovendo por causa dela, nas ilhas também?
  tmpMolha(ag = Date.now()) { return !!this.tmp && M.tmpMolha((ag - this.tmp.i) / 1000); },
  fotoTmp() { return this.tmp ? { s: r2((Date.now() - this.tmp.i) / 1000) } : undefined; },
  // uma vez por segundo
  passoTmp(ag) {
    for (const b of [...this.bolsas]) if (b.tp && b.tp < ag) this.tiraBolsa(b);
    if (TESTE && !this.tmpA) this.tmpA = ag + TESTE * 1000;
    const i = this.tmpAg(ag); let T = this.tmp; if (!i) { if (T) { this.tmp = null; this.todos({ t: 'tm' }); } return; }
    if (!T || T.i !== i) { T = this.tmp = { i, cx: this.bolsas.some(b => b.tp) ? 1 : 0, o: 0 }; this.todos({ t: 'tm', ...this.fotoTmp() }); }
    const s = (ag - i) / 1000; if (s < T_.av || s > FIM) return;
    if (T.cx < 1) { T.cx = 1; this.caixasTmp(CAIXAS); } else if (T.cx < 2 && s > T_.av + T_.ch * .45) { T.cx = 2; this.caixasTmp(CAIXAS >> 1); }
    for (const p of this.cors) if (p.f === 1 && !p.em) { this.vaiEmbora(p); for (const o of new Set([p.j, ...this.naJangadaDe(p.j, 6)])) if (o.mar === this) manda(o, { t: 'av', a: 'Os piratas foram embora', b: 'Eles têm medo da tempestade.' }); }
    if (ag - T.o >= T_.onda * 1000 - 500 && s > T_.av + 5) { T.o = ag; this.ondaTmp(); }
    this.raiosTmp();
  },
  ondaTmp() {
    for (const j of [...this.js.values()]) {
      if (!j.jg || !j.d || !(j.d[11] > -90) || !this.marAberto(j.jg[0], j.jg[1])) continue; const g = this.naJangadaDe(j); if (!g.length) continue;
      const k = max(0, (abs(sin(j.d[10] - M.ondaDir(this.ils, j.jg[0], j.jg[1]))) - .2) / .8), d = round(M.VIDAJ(j.conta.feitos) * perde(j.conta.feitos) * novato(j) * k * (.85 + random() * .3)); for (const o of g) manda(o, { t: 'on', k: r2(k), d }); if (d > 0) this.gastaJ(j, d);
    }
  },
  raiosTmp() {
    const ja = []; for (const j of [...this.js.values()].sort((a, b) => (b.modo === 1) - (a.modo === 1))) {
      if (!j.d || !this.marAberto(j.x, j.z)) continue; if (j.tRa === undefined) j.tRa = 4 + random() * 6; if ((j.tRa -= 1) > 0) continue; j.tRa = 9 + random() * 5; if (ja.some(p => hypot(p[0] - j.x, p[1] - j.z) < 14)) continue; ja.push([j.x, j.z]);
      const v = j.modo === 1 ? j.d[11] : 0, a = random() * 2 * PI, e = random() < .6 ? random() * 1.5 : 5 + random() * 6, x = r2(j.x + sin(j.d[10]) * v * RAIO_T * .95 + cos(a) * e), z = r2(j.z + cos(j.d[10]) * v * RAIO_T * .95 + sin(a) * e);
      this.tiros.push({ raio: 1, x, z, t: RAIO_T }); const m = JSON.stringify({ t: 'rz', x, z, T: RAIO_T, r: RAIO_R }); for (const o of this.js.values()) if (hypot(o.x - x, o.z - z) < 330) manda(o, m);
    }
  },
  caiRaio(p) {
    for (const j of [...this.js.values()]) if (j.jg && j.d && j.d[11] > -90 && hypot(j.jg[0] - p.x, j.jg[1] - p.z) < RAIO_R + max(2.1, M.cascoDe(j.conta.feitos).rb * .8) && !this.seguro(j.jg[0], j.jg[1]) && this.naJangadaDe(j).length) this.gastaJ(j, min(45, M.VIDAJ(j.conta.feitos) * .13) * novato(j));
    for (const j of [...this.js.values()]) if (hypot(j.x - p.x, j.z - p.z) < RAIO_R + .35 && !this.seguro(j.x, j.z)) this.fere(j, 18 * novato(j), 'raio');
  },
  caixasTmp(n) {
    const mar = [...this.js.values()].filter(j => j.d && this.marAberto(j.x, j.z)); n = min(CAIXAS_MAX, n + mar.length); const fim = this.tmp.i + TUDO + 180e3;
    for (let k = 0; k < n; k++) for (let v = 0; v < 40; v++) {
      const o = mar.length && v < 25 ? mar[k % mar.length] : null, a = random() * 2 * PI, r = o ? 60 + random() * 130 : 200 + random() * (M.NEBLINA - 260), x = r2((o ? o.x : 0) + sin(a) * r), z = r2((o ? o.z : 0) + cos(a) * r);
      if (hypot(x, z) > M.NEBLINA - 40 || !this.marAberto(x, z) || this.bolsas.some(b => b.tp && hypot(b.x - x, b.z - z) < 40)) continue;
      const b = { id: this.prox++, x, z, h: .1, itens: { ...vazio(), metal: 2 + floor(random() * 3), tabua: 3 + floor(random() * 3), pano: 1 + floor(random() * 2), perola: random() < .35 ? 1 : 0, barra: random() < .25 ? 1 : 0 }, n: '', s: 1, ate: 0, tp: fim, cx: 1 }; this.poeNoChao(b); this.todos({ t: 'bo', b: this.desenho(b) }); break;
    }
  },
  // o dono chama ou para uma, pelo /admin
  chamaTmp() { const ag = Date.now(); if (this.tmp) { this.tmpN = this.tmp.i; this.passoTmp(ag); return false; } this.tmpA = ag; this.passoTmp(ag); return true; }
};
