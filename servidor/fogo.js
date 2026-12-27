'use strict';
/* fogueira que assa sozinha. Quem está perto põe carne e peixe crus; o fogo assa um de cada vez, M.ASSA segundos cada, mesmo com a pessoa longe ou fora do jogo.
   O que ficou pronto espera na fogueira até alguém pegar. Qualquer um que chegue perto pode pegar: quem demora corre o risco.
   Podem ser até M.OFMAX por ilha, cada uma com o seu fogo e a sua fila: a primeira (id 0) guarda em c.fg; as outras (coisas fogueira2), em c.fgs[id].
   Na conta do dono da ilha: c.fg = { l: [[cru, quantos], …] na ordem em que assam, t: quando começou o que está no fogo, p: { pronto: quantos } }. Estas funções entram na classe Mar.
   A chuva apaga o fogo a céu aberto: ele para e continua de onde estava quando ela passa. Telhado por cima protege (coberto). A conta sai do relógio (M.fogoAte), então vale também com todo mundo fora.
   FOGO=vezes mais rápido, no ambiente, é para testar */
const M = require('../public/mundo.js');
const { hypot, min, max } = Math, RAPIDO = +process.env.FOGO || 1, PASSO = M.ASSA * 1000 / RAPIDO;
const { cabe } = require('./contas.js');
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const soma = o => Object.values(o).reduce((s, n) => s + n, 0), crusNo = f => f.l.reduce((s, e) => s + e[1], 0);
const fogoDe = (c, id) => id ? c.fgs && c.fgs[id] : c.fg, poeFogo = (c, id, f) => { if (id) (c.fgs = c.fgs || {})[id] = f; else c.fg = f; return f; };
// todas as fogueiras da ilha: [[id, x, z, giro], …]
const fogueiras = c => M.todasDe(c.mv, c.feitos.fogueira, c.co, 'fogueira');
// esta fogueira está embaixo de um telhado?
const coberto = (c, id = 0) => { const o = id && (c.co || []).find(o => o.id === id), l = o ? [o.x, o.z] : M.lugarDe(c.mv, 'fogueira'), L = c.lugar, il = L && L.mar.ils[L.i]; return M.sobTeto(il && il.conta === c.dc ? il.pc : M.mapaCasa(c.casa || []), l[0], l[1]); };
// quando termina uma coisa que leva ms milésimos no fogo e começou em t
const fimFogo = (c, t, ms, id) => coberto(c, id) ? t + ms : M.fogoAte(t / 1000, ms / 1000) * 1000;
// passa para "pronto" tudo o que já deu tempo de assar
function acerta(c, ag, id = 0) { const f = fogoDe(c, id); let mudou = false; if (!f) return false; for (let fim; f.l.length && ag >= (fim = fimFogo(c, f.t, PASSO, id));) { const e = f.l[0], [sai, n] = M.CRU[e[0]]; f.t = fim; f.p[sai] = (f.p[sai] || 0) + n; if (--e[1] <= 0) f.l.shift(); mudou = true; } return mudou; }

module.exports = {
  // [quantos crus, quantos prontos, qual está no fogo, segundos até ficar pronto]
  fotoFogo(c, id = 0, ag = Date.now()) { const f = fogoDe(c, id); if (!f) return undefined; acerta(c, ag, id); const n = crusNo(f), p = soma(f.p); return n || p ? [n, p, n ? f.l[0][0] : Object.keys(f.p).find(k => f.p[k] > 0) || 0, n ? Math.ceil((fimFogo(c, f.t, PASSO, id) - ag) / 1000) : 0] : undefined; },
  // as fogueiras a mais: [[id, foto], …]
  fotoFogos(c) { const l = c.fgs ? fogueiras(c).filter(e => e[0]).map(([id]) => [id, this.fotoFogo(c, id)]).filter(e => e[1]) : []; return l.length ? l : undefined; },
  // tem uma fogueira acesa a menos de r desta pessoa? A chuva apaga as que estão a céu aberto
  noCalor(j, il, r, ag = Date.now()) { return !!il.conta && fogueiras(il.conta).some(([id, x, z]) => hypot(j.x - il.x - x, j.z - il.z - z) < r && !((M.fogoMolha(ag / 1000) || this.tmpMolha(ag)) && !coberto(il.conta, id))); },
  /* uma vez por segundo: a tempestade (tempestade.js) também apaga o fogo sem teto e enche o tanque. Ela não está na conta do relógio (o dono pode chamar ou parar uma), então o tempo dela é empurrado para a frente em cada fila, de segundo em segundo */
  tmpFogo(ag) {
    const m = this.tmpMolha(ag), dt = min(3000, ag - (this.tfA || ag)), virou = m !== !!this.tfM; this.tfA = ag; this.tfM = m; if (!m && !virou) return; const so = m && !M.fogoMolha(ag / 1000);
    for (const il of this.ils) {
      const c = il.conta; if (!c || !il.m) continue; if (so) for (const o of c.co || []) if (o.k === 'tanque') o.g = min(1, (o.g || 0) + dt / 1000 / M.COISAS.tanque.enche);
      for (const [id] of fogueiras(c)) { const f = fogoDe(c, id), z = id ? c.of && c.of[id] : c.cz, a = !!f && f.l.length > 0, b = !!z && z.l.length > 0; if (!a && !b || coberto(c, id)) continue; if (so) { if (a) f.t += dt; if (b) z.t += dt; this.jogo.contas.suja(c); } if (virou) { if (a) this.mandaFogo(il, id); if (b) this.mandaForno(il, 'cz', id); } }
    }
  },
  mandaFogo(il, id = 0) { this.quemVe(il.i, { t: 'fg', i: il.i, c: id || undefined, f: this.fotoFogo(il.conta, id) || 0 }); },
  passoFogo(il, ag) { const c = il.conta; if (c) for (const [id] of fogueiras(c)) { const f = fogoDe(c, id); if (f && f.l.length && acerta(c, ag, id)) { this.jogo.contas.suja(c); this.mandaFogo(il, id); } } },
  // a fogueira ao alcance: { il, id }. id: a que a pessoa escolheu, se der para chegar; senão, a mais perto
  fogoPerto(j, r, id) { let m = null; for (const il of this.ils) { if (!il.conta || !il.m || hypot(j.x - il.x, j.z - il.z) > il.m.r * 1.5 + r) continue; for (const [n, x, z] of fogueiras(il.conta)) { const d = hypot(j.x - il.x - x, j.z - il.z - z); if (d >= r) continue; if (n === id) return { il, id: n }; if (!m || d < m.d) m = { il, id: n, d }; } } return m; },
  // dá para tirar esta fogueira? Só sem comida nela
  fogoVazio(c, id) { const f = fogoDe(c, id); return !f || !f.l.length && !soma(f.p); },
  acaoFogo(j, d) {
    const c = j.conta, ag = Date.now(), P = this.fogoPerto(j, 4.6, d.c | 0); if (!P) return; const { il, id } = P, D = il.conta, f = fogoDe(D, id) || poeFogo(D, id, { l: [], t: ag, p: {} }); acerta(D, ag, id);
    if (d.a === 'as') {
      let livre = M.FOGO - crusNo(f) - soma(f.p), pos = 0; if (livre <= 0) return manda(j, { t: 'av', a: 'Fogueira cheia', b: 'Pegue o que já está pronto.' });
      for (const k in M.CRU) { const n = min(livre, c.inv[k] || 0); if (!n) continue; if (!f.l.length) f.t = ag; c.inv[k] -= n; livre -= n; pos += n; const e = f.l.find(e => e[0] === k); if (e) e[1] += n; else f.l.push([k, n]); }
      if (!pos) return;
    } else {
      let tot = 0; for (const k in f.p) { const n = min(f.p[k], cabe(c, k)); if (n <= 0) continue; f.p[k] -= n; if (!f.p[k]) delete f.p[k]; c.inv[k] += n; tot += n; this.mis(j, 'f', ['assada'], n); }
      if (!tot) return soma(f.p) ? manda(j, { t: 'av', a: 'Mochila cheia', b: '' }) : undefined;
      if (D !== c && D.j && D.j !== j && !this.amigos_(D, c)) manda(D.j, { t: 'av', a: c.n + ' pegou comida da sua fogueira', b: '' });
    }
    this.jogo.contas.suja(D); this.mudou(j); this.mandaFogo(il, id);
  },
  // amigo ou do mesmo grupo
  amigos_(a, b) { return this.jogo.contas.saoAmigos(a, b) || this.jogo.noGrupo(a, b); }
};
module.exports.fimFogo = fimFogo;
