'use strict';
/* morar junto: até M.MORA pessoas na mesma ilha, uma por cama.
   A ilha é sempre de uma conta só, a do dono (H). Quem mora com ele (G) tem G.mora = id do dono, e o dono tem H.mor = [ids]. Enquanto mora lá, tudo que é da ilha (ILHA e FEITOS_I: baú, casa, animais, bancadas, píer…) é lido e gravado direto na conta do dono: por isso o resto do jogo continua usando c.bau, c.casa e c.feitos.mesa sem saber de nada. O que é da pessoa (mochila, roupa, nível, moedas, barcos, cama) continua dela.
   A ilha antiga de G fica guardada em G.meu e volta inteira quando ele sai. No disco, a conta de G é sempre gravada como se ele estivesse sozinho (limpa), com o campo mora a mais.
   c.dc: a conta dona da ilha em que a pessoa mora (ela mesma, se for a dela). Compare sempre il.conta e a.dono com c.dc.
   Ninguém é teletransportado: para mudar, a pessoa precisa estar em pé na ilha do dono; ao sair, a ilha dela aparece no mar e ela vai de barco. */
const M = require('../public/mundo.js'), { hypot, max, min, abs } = Math;
const ILHA = ['bau', 'bs', 'bl', 'blg', 'be', 'bp', 'mv', 'casa', 'co', 'coN', 'gado', 'cria', 'cortes', 'pm', 'cav', 'cds', 'cvs', 'dn', 'qb', 'fg', 'lh', 'fn', 'cp', 'pd', 'cz', 'of', 'chg', 'cq', 'rac', 'so', 'es', 'cbt', 'rel', 'vin', 'atk', 'fv', 'escudo', 'bsE', 'rou', 'mu', 'mq', 'molde', 'tam', 'lugar'];
const FEITOS_I = new Set(['mesa', 'bau', 'lar', 'cama', 'forja', 'tranca', 'carp', 'pedr', 'fogueira', 'chuva', 'cocho', 'cercado', 'cercado2', 'curral', 'farol', 'farol2', 'farol3', 'farol4', 'farol5', ...Object.keys(M.NVC)]);
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const camas = c => (c.co || []).filter(o => o.k === 'cama').length;

// toda conta tem c.dc e c.mor
function prepara(c) { if (!Object.getOwnPropertyDescriptor(c, 'dc')) Object.defineProperty(c, 'dc', { get() { return this._h || this; }, enumerable: false }); Object.defineProperty(c, 'cm', { value: null, writable: true, enumerable: false, configurable: true }); if (!Array.isArray(c.mor)) c.mor = []; c.tam = c.tam | 0; return c; }
// os feitos de quem mora na ilha de outro: os da ilha são os do dono
const mistura = (meus, H) => new Proxy(meus, {
  get: (t, k) => FEITOS_I.has(k) ? H.feitos[k] : t[k], set: (t, k, v) => { if (FEITOS_I.has(k)) H.feitos[k] = v; else t[k] = v; return true; }, deleteProperty: (t, k) => { if (FEITOS_I.has(k)) delete H.feitos[k]; else delete t[k]; return true; }, has: (t, k) => FEITOS_I.has(k) ? k in H.feitos : k in t,
  ownKeys: t => [...Object.keys(t).filter(k => !FEITOS_I.has(k)), ...Object.keys(H.feitos).filter(k => FEITOS_I.has(k))], getOwnPropertyDescriptor: (t, k) => { const o = FEITOS_I.has(k) ? H.feitos : t; return k in o ? { value: o[k], writable: true, enumerable: true, configurable: true } : undefined; } });
// G passa a usar a ilha de H. Só mexe nas contas
function liga(G, H) {
  const v = {}, f = {}, meus = {}; for (const k of ILHA) if (k in G) { if (k !== 'lugar') v[k] = G[k]; delete G[k]; } for (const k in G.feitos) (FEITOS_I.has(k) ? f : meus)[k] = G.feitos[k];
  G.meu = { v, f }; G.feitos = mistura(meus, H); Object.defineProperty(G, '_h', { value: H, configurable: true, enumerable: false, writable: true }); Object.defineProperty(G, '_f', { value: meus, configurable: true, enumerable: false, writable: true });
  for (const k of ILHA) Object.defineProperty(G, k, { get: () => H[k], set: x => { H[k] = x; }, enumerable: false, configurable: true });
  G.mora = H.id; if (!H.mor.includes(G.id)) H.mor.push(G.id);
}
// G volta a ter a própria ilha, igual a quando saiu dela
function solta(G) {
  const H = G._h; if (!H) return; for (const k of ILHA) delete G[k]; const { v, f } = G.meu; Object.assign(G, v); G.feitos = { ...G._f, ...f }; delete G._h; delete G._f; delete G.meu; delete G.mora; delete G.cama; G.lugar = null; G.escudo = max(G.escudo || 0, Date.now() + 1800e3); H.mor = H.mor.filter(i => i !== G.id);
}
// a conta como vai para o disco
function limpa(c) { const { lugar, volta, j, poder, gr, cg, meu, ...d } = c; if (meu) { Object.assign(d, meu.v); d.feitos = { ...c._f, ...meu.f }; } return d; }
// depois de ler todas as contas: refaz as ligações
function religa(m) { for (const c of m.values()) prepara(c); for (const H of m.values()) for (const id of [...H.mor]) { const G = m.get(id); if (!G || G.mora !== H.id || H.mora || G === H) { H.mor = H.mor.filter(i => i !== id); continue; } liga(G, H); } for (const G of m.values()) if (G.mora && !G._h) delete G.mora; }

const Jogo = {
  // todo mundo que mora na mesma ilha que c, com o dono primeiro
  gente(c) { const H = c.dc; return H.mor && H.mor.length ? [H, ...H.mor.map(i => this.contas.m.get(i)).filter(Boolean)] : [H]; },
  // para a tela: quem mora na ilha, e quantas camas sobram
  fotoMora(c) { const l = this.gente(c); return l.length > 1 || c.mora ? { d: c.mora ? c.dc.n : undefined, l: l.map(o => [o.id, o.n, o.j ? 1 : 0]), v: this.sobra(c.dc) } : undefined; },
  sobra(H) { return max(0, min(M.MORA, camas(H)) - 1 - H.mor.length); },
  // convite: o dono chama um amigo que está em pé na ilha dele
  chamaMorar(j, id) {
    const c = j.conta, H = c, av = (a, b = '') => manda(j, { t: 'av', a, b }), G = typeof id === 'string' && Object.hasOwn(c.am, id) && this.contas.m.get(id); if (!G) return; if (c.mora) return av('Só o dono da ilha convida', 'A ilha é de ' + c.dc.n + '.');
    if (this.sobra(H) < 1) return av(1 + H.mor.length >= M.MORA ? 'A ilha está cheia' : 'Falta uma cama', 1 + H.mor.length >= M.MORA ? `Moram até ${M.MORA} pessoas.` : 'Cada pessoa precisa de uma cama. Faça outra em Construir, Móveis.'); const n = this.naoPode(G, H); if (n) return av(...n);
    H.cm = { id: G.id, ate: Date.now() + 90e3 }; manda(G.j, { t: 'mjc', id: H.id, n: H.n }); av('Convite enviado para ' + G.n, 'Vale por 1 minuto e meio.');
  },
  // o que impede G de ir morar com H agora
  naoPode(G, H) {
    const l = H.lugar, g = G.j, L = G.lugar; if (!l) return ['A ilha não está no mar']; if (!g || !g.mar) return [G.n + ' está fora do jogo']; if (G.doDono || H.doDono) return ['Esta é uma conta de teste']; if (G.mora) return [G.n + ' já mora com outra pessoa']; if (G.mor.length) return ['Mora gente na ilha de ' + G.n, 'Quem tem morador não pode se mudar.'];
    if (g.mar !== l.mar || !l.mar.naIlha(g, H) || g.modo !== 0) return [G.n + ' precisa estar na ilha', 'Para se mudar, a pessoa vem de barco e fica em pé na ilha.'];
    if (L) { const il = L.mar.ils[L.i]; if (il.atq) return ['A ilha de ' + G.n + ' está sendo atacada']; if (L.mar.arrombado(il)) return ['Estão arrombando o baú de ' + G.n]; for (const q of L.mar.js.values()) if (q !== g && hypot(q.x - il.x, q.z - il.z) < 120) return ['Tem gente na ilha de ' + G.n, 'Espere a visita ir embora.']; }
    return null;
  },
  respondeMorar(j, id, sim) {
    const G = j.conta, H = typeof id === 'string' && this.contas.m.get(id), av = (a, b = '') => manda(j, { t: 'av', a, b }); if (!H || !H.cm || H.cm.id !== G.id) return; const vale = H.cm.ate > Date.now(); H.cm = null;
    if (!sim) return manda(H.j, { t: 'av', a: G.n + ' não quis se mudar', b: '' }); if (!vale) return av('O convite venceu', 'Peça para chamar de novo.'); if (this.sobra(H) < 1) return av('Falta uma cama na ilha'); const n = this.naoPode(G, H); if (n) return av(...n);
    const L = G.lugar; if (L) { L.mar.salvaGado(G); L.mar.tiraCasa(L.i); } this.contas.suja(G); liga(G, H); const l = (H.co || []).filter(o => o.k === 'cama'), uso = new Set(this.gente(H).filter(o => o !== G).map(o => l.some(q => q.id === o.cama) ? o.cama : l[0] && l[0].id)), livre = l.find(o => !uso.has(o.id)); if (livre) G.cama = livre.id;
    this.contas.suja(G); this.mudouGente(H, G.n + ' agora mora aqui', 'O baú, a casa e os animais são de todos.'); manda(j, { t: 'mc', i: H.lugar.i }); this.avisaAmigos(G);
  },
  /* alguém saiu: os limites voltam ao de quem ficou, e o que passou deles sai da ilha, do mais novo para o mais velho. O material, as sementes e as mudas voltam para o baú; os animais a mais vão embora. A casa e as camas não são desmontadas. Devolve o que saiu, em palavras */
  cortaExtra(H) {
    const gt = this.gente(H).length, l = H.lugar, mar = l && l.mar, il = mar && mar.ils[l.i], saiu = {}, sem = H.sem = H.sem || {}, mais = (k, n = 1) => { saiu[k] = (saiu[k] || 0) + n; }, volta = c => { for (const k in c) if (H.bau[k] !== undefined) H.bau[k] += c[k]; };
    if (H.co) for (const k in M.COISAS) { const T = M.COISAS[k]; if (T.cama || T.muda) continue; let n = H.co.filter(o => o.k === k).length - (T.bau ? M.limBaus(gt) - 1 : M.maxDe(k, gt)); for (let i = H.co.length - 1; i >= 0 && n > 0; i--) if (H.co[i].k === k) { const [o] = H.co.splice(i, 1); n--; volta(T.c); if (o.p) sem[o.p] = (sem[o.p] || 0) + 1; mais(T.n.toLowerCase()); } }
    const t = M.limDe(M.ARVS, gt); if (H.pm && H.pm.length > t) { for (const o of H.pm.splice(t)) { sem[o.k] = (sem[o.k] || 0) + 1; mais('árvore'); } if (il && il.m) mar.arvores(il); }
    const q = M.CASTRO(gt, H.cbt); if (il && il.m) { const g = mar.gado.filter(a => a.dono === H.id && a.i === il.i && !a.jp && !a.mas); for (const a of g.slice(q)) { mar.gado.splice(mar.gado.indexOf(a), 1); mais('animal'); } if (g.length > q) mar.salvaGado(H); } else if (H.gado && H.gado.length > q) mais('animal', H.gado.splice(q).length);
    const P = { animal: 'animais', árvore: 'árvores', baú: 'baús', cerca: 'cercas', porteira: 'porteiras', tocha: 'tochas', 'terra arada': 'terras aradas', lampião: 'lampiões', 'lampião de parede': 'lampiões de parede', 'poste de luz': 'postes de luz', 'tanque de chuva': 'tanques de chuva' }; return Object.entries(saiu).map(([k, n]) => `${n} ${n > 1 ? P[k] || k : k}`).join(', ');
  },
  // o tamanho da ilha segue quantos moram nela; só diminui se não tiver nada nem ninguém em cima da parte que some. Se tiver, tenta de novo mais tarde (Jogo.lento)
  mudouGente(H, a, b, fora) {
    const l = H.lugar, mar = l && l.mar; H.tam = H.tam | 0; const quer = H.mor.length, era = H.tam; if (quer > H.tam) H.tam = quer; else for (let g = quer; g < H.tam; g++) if (this.cabeEm(H, g)) { H.tam = g; break; }
    if (mar) { const il = mar.ils[l.i]; if (era !== H.tam) mar.refazIlha(il); il.online = this.gente(H).some(o => o.j); mar.avisaIlha(il); if (era !== H.tam) mar.quemVe(il.i, mar.detalhe(il)); mar.arrumaPier(il); }
    for (const o of [...this.gente(H), ...(fora ? [fora] : [])]) if (o.j && o.j.mar) { this.conta(o.j); if (a) manda(o.j, { t: 'av', a, b: typeof b === 'function' ? b() : b }); o.j.mar.mostraCorpo(o.j); o.j.mar.vidaMudou(o.j); } this.contas.suja(H);
  },
  // sobrou ilha de quando morava mais gente: diminui assim que a parte nova ficar vazia
  encolhe(H) { if (H.mora || !((H.tam | 0) > H.mor.length)) return; for (let g = H.mor.length; g < H.tam; g++) if (this.cabeEm(H, g)) return this.mudouGente(H, 'A ilha diminuiu', 'Agora mora menos gente nela.'); },
  cabeEm(H, g) {
    const de = M.grande(H.molde, H.tam), m = M.grande(H.molde, g), igual = (x, z) => abs(M.altM(m, x, z) - M.altM(de, x, z)) < .12, L = M.LADO;
    // o píer muda de lugar com a praia: ninguém pode estar nele, nem em barco encostado
    const l = H.lugar, mar = l && l.mar, il = mar && mar.ils[l.i]; if (il && il.m) for (const j of mar.js.values()) { const x = j.x - il.x, z = j.z - il.z; if (hypot(x, z) < il.m.r * 1.5 + 20 && (!igual(x, z) || il.m.pier && mar.pertoP([j.x, j.z], il))) return false; }
    for (const p of [...H.casa, ...H.qb]) for (const [a, b] of [[0, 0], [1, 0], [0, 1], [1, 1], [.5, .5]]) if (!igual((p[1] + a) * L, (p[2] + b) * L)) return false;
    for (const o of [...(H.co || []), ...(H.pm || [])]) if (!igual(o.x, o.z)) return false; for (const k in H.mv || {}) if (Array.isArray(H.mv[k]) && !igual(H.mv[k][0], H.mv[k][1])) return false; return !(H.bp && H.bp !== 0 && !igual(H.bp[0], H.bp[1]));
  },
  // sair (quem), por vontade própria ou porque o dono pediu. A ilha da pessoa aparece no mesmo mar; se ela está fora do jogo, aparece quando ela entrar
  saiDeCasa(j, id) {
    const c = j.conta, av = (a, b = '') => manda(j, { t: 'av', a, b }), tira = id && id !== c.id, G = tira ? c.mor.includes(id) && this.contas.m.get(id) : c; if (!G || !G._h) return; const H = G._h; for (const o of this.gente(H)) if (o.emp && (o === G || o.emp.d === G.id)) { if (o.j && o.j.mar) o.j.mar.fimEmp(o, 'O barco emprestado voltou para o dono', ''); else require('./solta.js').fimE(this, o); } const g = G.j, mar = g && g.mar ? H.lugar && H.lugar.mar : null; if (g && g.mar && !mar) return;
    if (mar && mar.ils[H.lugar.i].atq) return av('A ilha está sendo atacada', 'Espere os piratas irem embora.'); const l = mar && this.lugarLivre(mar, G, G.lg); if (mar && !l) return av('O mar está cheio', 'Não tem lugar para a outra ilha agora. Tente mais tarde.');
    solta(G); G.volta = null; if (l) { if (l.conta) mar.tiraCasa(l.i); mar.poeCasa(l.i, G, true); manda(g, { t: 'mc', i: g.mar === mar ? l.i : null }); }
    const ex = this.cortaExtra(H); if (ex && H.lugar && H.lugar.mar) H.lugar.mar.mandaCo(H.lugar.mar.ils[H.lugar.i]); this.contas.suja(G); this.mudouGente(H, G.n + ' foi embora', () => ex ? `O limite da ilha voltou, e saiu: ${ex}. O material foi para o baú.` : H.tam > H.mor.length ? 'A ilha só diminui quando a parte nova estiver vazia.' : 'A ilha diminuiu.');
    if (g) { this.conta(g); g.mar.mostraCorpo(g); g.mar.vidaMudou(g); manda(g, { t: 'av', a: tira ? H.n + ' pediu para você sair' : 'Você saiu da ilha', b: 'A sua ilha voltou ao mar, com tudo o que tinha. Siga o mapa e vá de barco.' }); this.avisaAmigos(G); } else { G.recados.push({ mor: H.n, em: Date.now() }); this.contas.suja(G); }
  },
  // esperando alguém voltar para esta ilha, ou alguém saiu dela há pouco
  parada(H, ms = 300e3) { const ag = Date.now(); return this.gente(H).every(o => !o.j && !o.volta && ag - o.visto > ms); },
};
module.exports = { prepara, liga, solta, limpa, religa, camas, Jogo, ILHA, FEITOS_I };
