'use strict';
// Quem entra em qual mar. Prioridade: o mar dos amigos e do grupo; depois o que tem mais gente, com poder parecido. O que sobra é completado com ilhas de quem está offline.
const M = require('../public/mundo.js');
const { Mar, manda, VISTA } = require('./mar.js'), { foto } = require('./missoes.js'), { fotoEq, fotoBe } = require('./equipo.js'), { devolve, sincN } = require('./nau.js'), { fimE, fechaMar } = require('./solta.js'), { fotoBs } = require('./baus.js'), { carga, nomeLimpo } = require('./contas.js');
const { hypot, random, abs, floor, PI, sin, cos, atan2 } = Math;
const ONLINE = 20, JOGOU = 50, MARES = 12, POR_MAR = 26, VOLTA = 90e3, DESCANSO = 600e3, RETOMA = 180e3, GRUPO = 4, DIAS = 30 * 864e5, DELE = 7 * 864e5, NOVA = 600e3;
const r2 = v => Math.round(v * 100) / 100;
const CASAS = M.CASAS, DENTRO = M.DENTRO, COLADO = 160;                // uma ilha não surge nem some com alguém a menos de 160 m dela
const conta = (mar, on) => mar.ils.reduce((s, i) => s + (i.conta && i.online === on ? 1 : 0), 0);

const lugarNaJangada = q => { try { const c = JSON.parse(q.txt)[3]; return c ? [c[1], c[2], c[3]] : [.9, .7, 0]; } catch { return [.9, .7, 0]; } };
const GUARDA = 300;      // mensagens guardadas em cada canal
class Jogo {
  constructor(contas) { this.ligou = Date.now(); this.retomou = this.fechando = false; this.contas = contas; this.mares = new Map(); this.grupos = new Set(); this.geral = []; this.locais = new Map(); this.falou = false; }
  get jogadores() { let n = 0; for (const m of this.mares.values()) n += m.js.size; return n; }
  novoMar() { if (this.mares.size >= MARES) return null; let i = 1; while (this.mares.has(i)) i++; const m = new Mar(i, this); this.mares.set(i, m); return m; }
  // 70% das vezes procura gente parecida, 20% mais forte, 10% mais fraca
  alvo(c) { const r = random(); return r < .7 ? c.poder : r < .9 ? c.poder * 1.3 + 8 : c.poder * .7; }
  media(mar) { const on = mar.ils.filter(i => i.conta && i.online), l = on.length ? on : mar.ils.filter(i => i.conta); return l.length ? l.reduce((s, i) => s + i.conta.poder, 0) / l.length : null; }
  // ilhas, neste mar, de quem é do grupo da pessoa; se não tiver nenhuma, dos amigos dela que estão jogando
  queridos(mar, c) { if (!c) return []; const on = mar.ils.slice(0, CASAS).filter(i => i.conta && i.online && i.conta !== c.dc), g = on.filter(i => this.noGrupo(c, i.conta)); return g.length ? g : on.filter(i => this.contas.saoAmigos(c, i.conta)); }
  // O lugar de cada ilha é sempre o mesmo (c.lg), em qualquer mar. Quem ainda não tem ganha um que não seja de ninguém, perto de quem está jogando; com o mar cheio, fica com o de quem está há mais tempo sem entrar
  // lg: o lugar que ela tinha, para quem está saindo da ilha de outro
  lugarLivre(mar, c, lg) {
    const H = c && c.dc, casas = mar.ils.slice(0, CASAS), meu = H && casas[lg === undefined ? H.lg : lg]; if (meu && !meu.conta) return meu;
    const ag = Date.now(), dono = this.donos(H), v = this.vizinhanca(mar, c), longe = i => mar.naVista(i.x, i.z, COLADO), vale = casas.filter(i => !i.conta || i.conta !== H && !i.online && this.parada(i.conta) && !longe(i));
    const nota = new Map(vale.map(i => [i, v(i) + (!i.conta && longe(i) ? 3000 : 0) + (dono.has(i.i) ? 1e5 - Math.min(30, (ag - dono.get(i.i)) / 864e5) * 2000 : 0) + (i.conta ? 6000 : 0)])); return vale.sort((x, y) => nota.get(x) - nota.get(y))[0] || null;
  }
  // de quem é cada lugar: lugar → quando o dono jogou pela última vez (só conta quem jogou no último mês). Quem mora com outra pessoa continua dono do lugar dela
  donos(menos) { const m = new Map(), ag = Date.now(); for (const c of this.contas.m.values()) if (c !== menos && Number.isInteger(c.lg) && (c.j || ag - c.visto < DIAS)) m.set(c.lg, c.j ? ag : Math.max(m.get(c.lg) || 0, c.visto)); return m; }
  // quanto menor, melhor o lugar: distância até a ilha do amigo (ou, sem amigo, até a ilha online mais perto), com desconto para cada vizinho.
  // O mar enche de dentro para fora: o anel de fora só é usado quando o de dentro acaba, ou para ficar ao lado de um amigo
  vizinhanca(mar, c) {
    const casas = mar.ils.slice(0, CASAS), am = this.queridos(mar, c), alvo = am.length ? am : casas.filter(i => i.conta && i.online && !(c && i.conta === c.dc)), dist = i => alvo.length ? Math.min(...alvo.map(o => hypot(o.x - i.x, o.z - i.z))) : 0;
    return i => dist(i) - 40 * Math.min(3, casas.filter(o => o !== i && o.conta && hypot(o.x - i.x, o.z - i.z) < M.VIZINHO).length) + (i.i >= DENTRO ? am.length ? 30 : 400 : 0);
  }
  sorteiaCasa(c) {
    // o que importa é juntar todo mundo, e mais ainda os amigos; com muita gente, pesa mais a diferença de poder
    const n = this.jogadores, junta = n < 40 ? 14 : n < 100 ? 9 : 5, alvo = this.alvo(c), novato = c.xp < M.INICIANTE; let melhor = null, custo = 1e9, dist = 0;
    for (const mar of this.mares.values()) {
      const on = conta(mar, true); if (on >= ONLINE || mar.js.size >= POR_MAR || !this.lugarLivre(mar, c)) continue; const m = this.media(mar), ini = mar.ils.filter(i => i.conta && i.online && i.conta.xp < M.INICIANTE).length, am = this.queridos(mar, c);
      const df = m === null ? 0 : abs(m - alvo), q = df - on * junta + (on && (ini > on / 2) !== novato ? 45 : 0) - (am.length ? this.noGrupo(c, am[0].conta) ? 2000 : 400 + 40 * am.length : 0); if (q < custo) { custo = q; melhor = mar; dist = am.length ? 0 : df; }
    }
    if (!melhor || (n > 60 && dist > 60)) { const n = this.novoMar(); if (n) { melhor = n; this.completa(n, true); } } return melhor;
  }
  completa(mar, ja) {
    const ag = Date.now(), casas = mar.ils.slice(0, CASAS), cs = [...this.contas.m.values()].filter(c => !c.j && !c.lugar && !c.volta && !c.mora && c.xp >= JOGOU && ag - c.visto < DIAS).sort((a, b) => b.visto - a.visto); if (!cs.length) return;
    const serve = i => i && !i.conta && (ja || !mar.naVista(i.x, i.z, COLADO)), dono = this.donos(null);
    // primeiro quem já tem o seu lugar (se dois têm o mesmo, vale o que jogou por último, e quem está entrando agora vem antes de todos); depois, quem ainda não tem ou perdeu o seu, em um que não seja de ninguém
    for (const c of cs) if (serve(casas[c.lg]) && !((dono.get(c.lg) || 0) > c.visto)) { mar.poeCasa(c.lg, c, false); if (!ja) return; }
    for (const c of cs) { if (c.lugar || casas[c.lg] && !casas[c.lg].conta) continue; const v = this.vizinhanca(mar), l = casas.filter(i => serve(i) && !dono.has(i.i)).sort((a, b) => v(a) - v(b))[0]; if (!l) return; mar.poeCasa(l.i, c, false); if (!ja) return; }
  }
  // dá para entrar no mar deste amigo? devolve o mar ou o motivo de não dar (c é nulo para quem ainda não tem ilha)
  marDe(nome, cod, c) {
    const a = this.contas.doNome(nome); if (!a) return { m: 'nao' }; if (a === c) return { m: 'voce' };
    if (!(c && this.contas.saoAmigos(a, c)) && !(cod && a.cv && a.cv.k === cod && a.cv.ate > Date.now())) return { m: cod ? 'vencido' : 'naoamigo' }; if (!a.j || !a.lugar) return { m: 'fora' };
    const mar = a.lugar.mar; if (c && c.lugar && c.lugar.mar === mar) return { mar, a };
    if (c && this.gente(c).length > 1 && (c.mora || this.gente(c).some(o => o !== c && o.j))) return { m: 'mora' }; if (c && c.volta && !c.volta.livre) return { m: 'volta' };                                            // saiu longe de casa: primeiro busca a mochila
    if (conta(mar, true) >= ONLINE || mar.js.size >= POR_MAR || !this.lugarLivre(mar, c)) return { m: 'cheio' };
    if (c && c.lugar) { const il = c.lugar.mar.ils[c.lugar.i]; for (const j of c.lugar.mar.js.values()) if (j.conta !== c && hypot(j.x - il.x, j.z - il.z) < 120) return { m: 'visita' }; }
    return { mar, a };
  }
  entra(j, com) {
    const c = j.conta, fora = Date.now() - c.visto; c.j = j; c.visto = Date.now(); let mar, pos = null;
    if (com) {
      // ninguém aparece ao lado do amigo: só a ilha vai para o mesmo mar, e a pessoa começa em casa
      if (!c.lugar || c.lugar.mar !== com.mar || com.i !== undefined) { c.volta = null; const l = com.i !== undefined ? com.mar.ils[com.i] : this.lugarLivre(com.mar, c); const era = c.lugar && c.lugar.mar === com.mar ? c.lugar.i : -1, sai = l.conta; if (c.lugar) c.lugar.mar.tiraCasa(c.lugar.i); if (sai) com.mar.tiraCasa(l.i); com.mar.poeCasa(l.i, c.dc, true); if (sai && era >= 0) com.mar.poeCasa(era, sai, false); }      // as duas ilhas trocam de lugar
    }
    // ficou fora mais de 5 minutos e os amigos estão jogando em outro mar: a ilha vai para lá, se não tiver ninguém perto dela
    if (!com && c.lugar && !c.volta && fora > 300e3) { const o = c.lugar.mar, il = o.ils[c.lugar.i]; if (!il.online && !this.queridos(o, c).length && !o.naVista(il.x, il.z, 300) && [...this.mares.values()].some(m => m !== o && this.queridos(m, c).length && conta(m, true) < ONLINE && m.js.size < POR_MAR && this.lugarLivre(m, c))) o.tiraCasa(il.i); }
    if (c.lugar) mar = c.lugar.mar; else { mar = this.sorteiaCasa(c); if (!mar) return false; const l = this.lugarLivre(mar, c); if (l.conta) mar.tiraCasa(l.i); mar.poeCasa(l.i, c.dc, true); }
    const il = mar.ils[c.lugar.i]; if (!il.online || c.dc.mor.length) { il.online = true; mar.avisaIlha(il); }      // com mais gente na ilha, avisa também que o barco dela já não está só parado no píer
    if (c.volta) { const v = c.volta; c.volta = null; if (v.ate > Date.now() && this.mares.get(v.mar.id) === v.mar) { mar = v.mar; pos = mar.posDe(j, this.segueCasa(c, v)); } else if (!v.livre) this.perdeu(c, v); }
    if (c.emp && !pos) { fimE(this, c); mar.avisaIlha(il); } this.pegoEmp(c, mar, j);
    this.conta(j); { const b = c.corpo; manda(j, { t: 'co', v: r2(b.v), f: r2(b.f), s: r2(b.s) }); } if (c.recados.length) { manda(j, { t: 'rec', l: c.recados }); c.recados = []; } this.contas.suja(c); mar.entra(j, pos || this.emCasa(c)); if (this.recente()) j.graca = 1; if (c.dc.mor.length) mar.avisaIlha(il);
    this.contas.convite(c); this.amigos(j); this.avisaAmigos(c); if (c.gr) this.avisaGrupo(c.gr);
    if (com && com.i === undefined) { const ja = this.contas.saoAmigos(c, com.a); manda(j, { t: 'av', a: 'Mar de ' + com.a.n, b: ja ? 'Siga o minimapa e vá de jangada até lá.' : `Vá de jangada até a ilha de ${com.a.n} e toque em Adicionar.` }); if (com.a.j) manda(com.a.j, { t: 'av', a: c.n + ' entrou no seu mar', b: ja ? 'Seu amigo aparece no minimapa.' : 'Veio pelo seu convite.' }); }
    return true;
  }
  /* ── grupo de até 4: dentro dele ninguém se machuca nem se saqueia. O líder é o primeiro da lista (quem chamou); se ele sai, passa para o seguinte. Só o líder remove alguém ── */
  // do mesmo grupo, ou moram na mesma ilha. Quem mora com alguém do grupo também vale: a casa é a mesma
  noGrupo(a, b) { return !!a.gr && a.gr === b.gr || a.dc === b.dc || !!a.gr && this.moraCom(b, a.gr) || !!b.gr && this.moraCom(a, b.gr); }
  moraCom(c, g) { const H = c.dc; return !!(H && H.mor && H.mor.length) && this.gente(H).some(o => o.gr === g); }
  grupo(j) { const c = j.conta; manda(j, { t: 'gr', li: c.gr && c.gr.m[0] === c ? 1 : 0, l: c.gr ? c.gr.m.filter(a => a !== c).map(a => ({ id: a.id, n: a.n, li: c.gr.m[0] === a ? 1 : 0, m: a.j && a.j.mar ? a.j.mar.id : 0, h: a.j ? a.j.hp ?? 100 : 0 })) : [] }); }
  avisaGrupo(g, a, b) { if (g) for (const c of g.m) if (c.j && c.j.mar) { this.grupo(c.j); if (a) manda(c.j, { t: 'av', a, b: b || '' }); } }
  chama(j, o) {
    const c = j.conta, ag = Date.now(), av = (a, b) => manda(j, { t: 'av', a, b: b || '' }); if (!o || o === c) return; if (c.gr && c.gr === o.gr) return av(o.n + ' já está no seu grupo');
    if (!o.j || !o.j.mar) return av(o.n + ' está fora do jogo'); if (o.gr) return av(o.n + ' já está em outro grupo'); if (c.gr && c.gr.m.length >= GRUPO) return av('Grupo cheio', 'Cabem até ' + GRUPO + ' pessoas.');
    if (c.cg.some(x => x.id === o.id && x.ate > ag)) return this.junta(o, c);                              // os dois se chamaram
    o.cg = o.cg.filter(x => x.ate > ag); if (!o.cg.some(x => x.id === c.id)) { o.cg.push({ id: c.id, ate: ag + 60e3 }); if (o.cg.length > 8) o.cg.shift(); manda(o.j, { t: 'chg', id: c.id, n: c.n }); } av('Convite enviado para ' + o.n, 'Vale por 1 minuto.');
  }
  responde(j, id, sim) {
    const c = j.conta, x = c.cg.find(x => x.id === id && x.ate > Date.now()), o = x && this.contas.m.get(id); c.cg = c.cg.filter(y => y.id !== id); if (!sim) { if (o && o.j) manda(o.j, { t: 'av', a: c.n + ' não quis entrar no grupo', b: '' }); return; }
    if (!o || !o.j) return manda(j, { t: 'av', a: 'O convite venceu', b: 'Peça para chamar de novo.' }); this.junta(c, o);
  }
  junta(c, o) {   // c entra no grupo de o
    const av = (a, b) => c.j && manda(c.j, { t: 'av', a, b: b || '' }); c.cg = c.cg.filter(x => x.id !== o.id); if (c.gr) return av('Você já está em um grupo', 'Saia dele no menu antes.'); if (o.gr && o.gr.m.length >= GRUPO) return av('Grupo cheio', 'Cabem até ' + GRUPO + ' pessoas.');
    if (!o.gr) { o.gr = { m: [o] }; this.grupos.add(o.gr); } o.gr.m.push(c); c.gr = o.gr; this.avisaGrupo(c.gr, c.n + ' entrou no grupo', 'Ninguém do grupo se machuca.');
  }
  // fora: quem removeu, quando não foi a própria pessoa que saiu
  deixa(c, fora) {
    const g = c.gr; if (!g) return; const era = g.m[0]; g.m = g.m.filter(a => a !== c); c.gr = null; if (c.j && c.j.mar) { this.grupo(c.j); if (fora) manda(c.j, { t: 'av', a: 'Você saiu do grupo', b: `${fora.n}, o líder, removeu você.` }); }
    if (g.m.length < 2) { for (const a of g.m) { a.gr = null; if (a.j && a.j.mar) { this.grupo(a.j); manda(a.j, { t: 'av', a: c.n + (fora ? ' foi removido' : ' saiu') + ' do grupo', b: 'O grupo acabou.' }); } } this.grupos.delete(g); return; }
    this.avisaGrupo(g, c.n + (fora ? ' foi removido' : ' saiu') + ' do grupo', era === c ? g.m[0].n + ' agora é o líder.' : '');
  }
  expulsa(c, id) { const g = c.gr; if (!g || g.m[0] !== c || typeof id !== 'string') return; const o = g.m.find(a => a.id === id); if (o && o !== c) this.deixa(o, c); }
  // lista de amigos e pedidos de quem está jogando
  amigos(j) {
    const c = j.conta, l = [], p = []; for (const id in c.am) { const a = this.contas.m.get(id); if (a) l.push({ id, n: a.n, m: a.j && a.j.mar ? a.j.mar.id : 0 }); }
    for (const id of c.ped) { const a = this.contas.m.get(id); if (a) p.push({ id, n: a.n }); } manda(j, { t: 'ams', l, p, k: c.cv ? c.cv.k : '' });
  }
  avisaAmigos(c) { for (const id in c.am) { const a = this.contas.m.get(id); if (a && a.j && a.j.mar) this.amigos(a.j); } }
  /* conversa: l local (o mesmo mar), g global (todos os mares), a um amigo. O local e o global ficam guardados por 24 horas (conversas.json, ao lado das contas), e quem chega vê as últimas. O que um amigo diz ao outro não é guardado */
  conversas() { this.poda(); return { g: this.geral, l: [...this.locais] }; }
  leConversas(o) { const vale = l => (Array.isArray(l) ? l : []).filter(m => m && typeof m.n === 'string' && typeof m.x === 'string' && Number.isFinite(m.em)).slice(-GUARDA); this.geral = vale(o.g); for (const [k, l] of o.l || []) this.locais.set(k, vale(l)); this.poda(); }
  poda() { const de = Date.now() - 864e5; while (this.geral.length && (this.geral[0].em < de || this.geral.length > GUARDA)) this.geral.shift(); for (const [k, l] of this.locais) { while (l.length && (l[0].em < de || l.length > GUARDA)) l.shift(); if (!l.length) this.locais.delete(k); } }
  // devolve a hora da mensagem, que é também o número dela: nunca duas iguais na mesma conversa
  guardaFala(l, c, x, ag) { const u = l[l.length - 1], em = u && u.em >= ag ? u.em + 1 : ag; l.push({ n: c.n, x, em }); this.falou = true; if (l.length > GUARDA) l.shift(); return em; }
  // o dono do jogo exclui uma mensagem do local ou do global: sai do que está guardado e da tela de todo mundo (servidor/dono.js confere quem pediu)
  apagaFala(j, c, em) { const l = c === 'g' ? this.geral : this.locais.get(j.mar.id), i = l ? l.findIndex(m => m.em === em) : -1; if (i < 0) return false; l.splice(i, 1); this.falou = true; const s = JSON.stringify({ t: 'chd', c: c === 'g' ? 'g' : 'l', em }); for (const m of c === 'g' ? this.mares.values() : [j.mar]) for (const q of m.js.values()) manda(q, s); return true; }
  historico(j) { this.poda(); const f = l => (l || []).slice(-80).map(m => [m.n, m.x, m.em]); manda(j, { t: 'chh', g: f(this.geral), l: f(j.mar && this.locais.get(j.mar.id)) }); }
  fala(j, d) {
    const c = j.conta, ag = Date.now(), av = (a, b) => manda(j, { t: 'av', a, b: b || '' }), x = String(d.x ?? '').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 120); if (!x || /^\/admin\b/i.test(x)) return;      // o comando do dono nunca vira mensagem
    j.falas = (j.falas || []).filter(t => ag - t < 10e3); if (j.falas.length >= 5) return av('Calma', 'Espere alguns segundos para falar de novo.'); j.falas.push(ag);
    if (d.c === 'a') {
      const o = typeof d.o === 'string' && Object.hasOwn(c.am, d.o) && this.contas.m.get(d.o); if (!o || !this.contas.saoAmigos(c, o)) return; if (!o.j || !o.j.mar) return av(o.n + ' está fora do jogo', 'A mensagem não foi enviada.');
      manda(o.j, { t: 'ch', c: 'a', o: c.id, n: c.n, x }); manda(j, { t: 'ch', c: 'a', o: o.id, n: c.n, x, eu: 1 }); return;
    }
    if (/https?:|www\.|\.(com|net|org|gg|io|br|me|ly)\b/i.test(x)) return av('Links não são permitidos', 'No chat local e no global.');
    if (d.c === 'l') { let l = this.locais.get(j.mar.id); if (!l) this.locais.set(j.mar.id, l = []); const em = this.guardaFala(l, c, x, ag), s = JSON.stringify({ t: 'ch', c: 'l', i: j.id, n: c.n, x, em }); for (const q of j.mar.js.values()) manda(q, s); }
    else if (d.c === 'g') { const em = this.guardaFala(this.geral, c, x, ag), s = JSON.stringify({ t: 'ch', c: 'g', i: j.id, n: c.n, x, em }); for (const m of this.mares.values()) for (const q of m.js.values()) manda(q, s); }
  }
  // leva a ilha para o mar do amigo. A pessoa começa em casa: até o amigo, é de jangada
  mudaMar(j, id) {
    const c = j.conta, av = (a, b) => manda(j, { t: 'av', a, b: b || '' }), o = typeof id === 'string' && Object.hasOwn(c.am, id) && this.contas.m.get(id), l = c.lugar; if (!o || !l) return; const il = l.mar.ils[l.i]; if (this.gente(c).length > 1 && (c.mora || this.gente(c).some(q => q !== c && q.j))) return av('A ilha é compartilhada', c.mora ? 'Só o dono pode mudar a ilha de lugar.' : 'Espere os outros moradores saírem do jogo.');
    if (j.mar !== l.mar || hypot(j.x - il.x, j.z - il.z) > il.m.r * 1.35) return av('Volte para a sua ilha antes', 'A mudança leva a sua ilha inteira.'); if (l.mar.arrombado(il)) return av('Estão arrombando seu baú!');
    const q = this.marDe(o.n, '', c); if (q.m) return av({ fora: o.n + ' está fora do jogo', cheio: 'O mar de ' + o.n + ' está cheio', visita: 'Tem gente na sua ilha' }[q.m] || 'Não deu para mudar agora', q.m === 'cheio' ? 'Tente de novo em alguns minutos.' : ''); if (q.mar === l.mar) return this.vizinho(j, o);
    j.mar.sai(j); if (!this.entra(j, q)) { j.ws.close(1013); return; } av('Sua ilha chegou ao mar de ' + o.n, 'Ele aparece no mapa. Vá de jangada até lá.');
  }
  // os dois já estão no mesmo mar: a ilha muda para um lugar livre mais perto da ilha do amigo, e a pessoa vai junto, dentro de casa
  vizinho(j, o) {
    const c = j.conta, mar = c.lugar.mar, il = mar.ils[c.lugar.i], a = mar.ils[o.lugar.i], d = i => hypot(i.x - a.x, i.z - a.z), av = (a, b) => manda(j, { t: 'av', a, b: b || '' }); if (d(il) < M.VIZINHO) return av('Vocês já são vizinhos', 'A ilha dele é a mais perto da sua.');
    for (const q of mar.js.values()) if (q !== j && hypot(q.x - il.x, q.z - il.z) < 120) return av('Tem gente na sua ilha', 'Espere a visita ir embora.');
    const dono = this.donos(c.dc), dele = i => Date.now() - (dono.get(i.i) || 0) < DELE;      // o lugar de quem jogou há pouco continua dele, mesmo com a pessoa fora do jogo
    const l = mar.ils.slice(0, CASAS).filter(i => (!i.conta || !i.online && this.parada(i.conta)) && !dele(i) && !mar.naVista(i.x, i.z, COLADO)).sort((x, y) => d(x) - d(y))[0];
    if (!l || d(l) > d(il) - 60) return av('Não tem lugar livre mais perto', 'Tente de novo quando alguém sair do mar.');
    mar.sai(j); if (!this.entra(j, { mar, a: o, i: l.i })) { j.ws.close(1013); return; } av(d(l) < M.VIZINHO ? 'Agora você é vizinho de ' + o.n : 'Sua ilha ficou mais perto de ' + o.n, 'Ele aparece no mapa. Vá de jangada até lá.');
  }
  // acorda ao lado da cama escolhida (c.cama), da primeira que houver, ou no meio da ilha
  emCasa(c) { const il = c.lugar.mar.ils[c.lugar.i], l = (c.co || []).filter(o => o.k === 'cama'), o = l.find(o => o.id === c.cama) || l[0]; if (o && il.pc && il.m) { const [x, z, h, y] = M.ladoCama(il.pc, o, il.m); return { x: il.x + x, z: il.z + z, yaw: y, b: 0, h: r2(h) }; } return { x: il.x, z: il.z + 2.5, yaw: PI, b: 0 }; }
  // o que estava na ilha da pessoa (ela e o barco) é guardado também em relação à ilha. Se a ilha estiver em outro lugar na volta, os dois vão junto com ela
  naCasa(c, mar, x, z, J) { const l = c.lugar, il = l && l.mar === mar && mar.ils[l.i], d = (a, b) => hypot(a - il.x, b - il.z) < il.m.r * 1.35 + 40 ? 1 : 0; return il && il.m ? { i: l.i, p: d(x, z), j: J ? d(J[0], J[1]) : 0 } : undefined; }
  segueCasa(c, v) { const r = v.r, l = c.lugar; if (!r || !l || l.mar !== v.mar || l.i === r.i || !v.mar.ils[r.i]) return v; const a = v.mar.ils[r.i], b = v.mar.ils[l.i], X = b.x - a.x, Z = b.z - a.z; if (r.p) { v.x += X; v.z += Z; } if (r.j && v.j) v.j = [r2(v.j[0] + X), r2(v.j[1] + Z), v.j[2]]; v.r = { ...r, i: l.i }; return v; }
  /* a atualização não pode custar nada a ninguém. Nos NOVA milissegundos depois de o servidor voltar: quem recarrega a página ou cai fora de casa não perde a mochila e tem mais tempo para voltar; pirata e corsário esperam; quem estava caído no chão volta de pé; e a mochila de quem morreu fica no chão por mais 5 minutos (Mar.restaura) */
  recente(ms = NOVA) { return this.retomou && Date.now() - this.ligou < ms; }
  sai(j) {
    if (this.fechando) return;      // o servidor está desligando: tudo já foi guardado, e cair agora não conta como sair
    if (j.mar && j.tom) j.mar.desiste(j);      // saiu do jogo caído: não espera ajuda
    const c = j.conta, mar = j.mar, ju = mar ? mar.lugarJ(j) : {}; if (mar) mar.sai(j); if (!c || c.j !== j) return; c.j = null; c.visto = Date.now(); const l = c.lugar; if (l) { const il = l.mar.ils[l.i]; il.online = this.gente(c).some(o => o.j); l.mar.avisaIlha(il);
      // fora de casa, a pessoa tem 90 segundos para reconectar; depois a mochila fica no mar. Quem saiu por ficar parado tem 10 minutos, e a mochila vai com ele para casa
      // em casa também volta para onde estava (recarregou a página), só que sem mochila em risco
      const casa = mar === l.mar && hypot(j.x - il.x, j.z - il.z) <= il.m.r * 1.35; if (mar) c.volta = { mar, x: j.x, z: j.z, yaw: j.yaw || 0, b: j.modo === 1, ...ju, r: this.naCasa(c, mar, j.x, j.z, ju.j), livre: j.parado || casa || this.recente() || undefined, ate: Date.now() + (j.parado ? DESCANSO : this.recente() ? VOLTA * 3 : VOLTA) }; }
    this.contas.suja(c); this.avisaAmigos(c); this.avisaGrupo(c.gr);
  }
  /* c entrou, e alguém da casa está com o barco que ele usava: ele fica com o 2º barco. Se não tem outro, o barco volta para ele na hora, e a pessoa segue no dela */
  pegoEmp(c, mar, j) {
    const u = this.gente(c).find(o => o !== c && o.emp && o.emp.d === c.id && o.emp.i === (c.bu | 0)); if (!u || c.emp) return; const nm = c.barcos[c.bu | 0].n >= 5 ? 'navio' : 'jangada', o = c.barcos[1 - (c.bu | 0)], ok = o && o.n >= 1 && !o.q && !this.gente(c).some(q => q.emp && q.emp.d === c.id && q.emp.i === 1 - (c.bu | 0));
    if (!u.j && !(u.volta && u.volta.ate > Date.now())) { devolve(u, c); this.contas.suja(u); return; }
    if (ok) { c.bu = 1 - (c.bu | 0); if (o.jv === undefined) delete c.jv; else c.jv = o.jv; delete o.jv; c.troncos = M.TRONCOS; c.amarrada = true; for (const k of M.NIVEIS) delete c.feitos[k]; sincN(c); setTimeout(() => { if (c.j === j) manda(j, { t: 'av', a: `${u.n} está com ${nm === 'navio' ? 'o seu navio' : 'a sua jangada'}`, b: 'Você está com o outro barco. O seu volta para a vaga quando ele trocar.' }); }, 4000).unref?.(); return; }
    if (u.j && u.j.mar) u.j.mar.fimEmp(u, `${c.n} voltou e pegou ${nm === 'navio' ? 'o navio dele' : 'a jangada dele'}`, 'Você continua no seu barco.'); else { devolve(u, c); this.contas.suja(u); }
  }
  perdeu(c, v) { if (carga(c)) { if (this.mares.get(v.mar.id) === v.mar) v.mar.larga(c, v.x, v.z, v.h); else { for (const k in c.inv) c.inv[k] = 0; c.comSaque = false; } c.recados.push({ caiu: 1, em: Date.now() }); } this.contas.suja(c); }
  voltaPraCasa(j) { j.ab = null; const c = j.conta, l = c.lugar; if (c.emp && c.emp.so && j.mar) j.mar.largaSolta(j); if (j.mar !== l.mar) { j.mar.sai(j); l.mar.entra(j, this.emCasa(c)); this.avisaAmigos(c); this.avisaGrupo(c.gr); } else { const p = this.emCasa(c); j.x = p.x; j.z = p.z; j.modo = 0; j.folga = 60; manda(j, { t: 'tp', ep: ++j.ep, x: p.x, z: p.z, y: r2(p.yaw), h: p.h, casa: 1 }); if (j.jg && M.temBarco(c)) { if (!j.pil && !j.mar.ocupadoB(j)) j.mar.noLugar(j, j.mar.ils[l.i], 1); else manda(j, { t: 'ub', x: r2(j.jg[0]), z: r2(j.jg[1]), y: j.d ? j.d[10] : 0, s: 1 }); } j.mar.visao(j); } }
  atravessa(j) {
    const c = j.conta, de = j.mar, casa = c.lugar.mar, b = M.NEBLINA - 40, livre = a => Math.min(...M.LUGARES.map(([x, z]) => hypot(cos(a) * b - x, sin(a) * b - z))), a = [...Array(24).keys()].map(k => atan2(j.z, j.x) + PI + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * .035).find(a => livre(a) > 135) ?? PI / 18, pos = { x: cos(a) * b, z: sin(a) * b, yaw: atan2(-cos(a), -sin(a)), b: 1 }; let para = casa;
    if (de === casa) {
      const alvo = this.alvo(c), vm = de.marVinga(c); let q = 1e9; para = vm && this.mares.get(vm.id) === vm && vm.js.size < POR_MAR ? vm : null; if (!para) for (const m of this.mares.values()) { if (m === casa || m.js.size >= POR_MAR) continue; const v = abs((this.media(m) ?? alvo) - alvo) - conta(m, true) * 14 + random() * 20; if (v < q) { q = v; para = m; } }
      if (!para) { para = this.novoMar(); if (!para) { manda(j, { t: 'av', a: 'Neblina fechada', b: 'Nenhum outro mar disponível agora.' }); return; } this.completa(para, true); }
    }
    const vao = [...de.js.values()].filter(q => q.car === j.id).map(q => [q, de.carona(q, [j.id, ...lugarNaJangada(q)])]);      // quem está de carona atravessa junto
    de.sai(j); para.entra(j, pos); this.avisaAmigos(c); this.avisaGrupo(c.gr);
    for (const [q, r] of vao) { if (para.js.size >= POR_MAR) { manda(q, { t: 'av', a: 'O outro mar está cheio', b: 'A jangada foi sem você.' }); continue; } de.sai(q); para.entra(q, { x: pos.x, z: pos.z, yaw: pos.yaw, b: 0, ca: [j.id, r ? r.u : .9, r ? r.w : .7] }); this.avisaAmigos(q.conta); this.avisaGrupo(q.conta.gr); manda(q, { t: 'av', a: para === q.conta.lugar.mar ? 'De volta ao seu mar' : 'Outro mar', b: 'Você veio na jangada de ' + c.n + '.' }); }
    manda(j, { t: 'av', a: para === casa ? 'De volta ao seu mar' : 'Outro mar', b: para === casa ? 'Guarde o saque no baú.' : 'Para voltar, atravesse a neblina de novo.' });
  }
  conta(j) { const c = j.conta; j.sujo = false; if (c.inv.corda > 0) c.feitos.corda = 1; else delete c.feitos.corda; { const mx = M.GOLES * (c.eq || []).filter(e => e.k === 'cantil').length; if (c.agua > mx) c.agua = mx; }      // corda: a página só pergunta se tem
    manda(j, { t: 'eu', mt: c.mont ? 1 : undefined, lv: c.live ? 1 : undefined, tu: c.tu, cs: c.comSaque ? 1 : undefined, cm: c.cama, bc: c.barcos, bu: c.bu | 0, vp: this.gente(c).indexOf(c) || undefined, ve: c.emp ? c.emp.so ? [this.gente(c).indexOf(c), c.bu | 0] : [this.gente(c).findIndex(o => o.id === c.emp.d), c.emp.i] : undefined, so: c.emp && c.emp.so ? 1 : undefined, bx: Object.values(c.bj || {}).some(n => n > 0) ? 1 : 0, ag: c.agua ?? -1, fl: c.fl, n: c.n, inv: c.inv, bs: fotoBs(c), bau: c.bau, f: c.feitos, tr: c.troncos, am: c.amarrada ? 1 : 0, jv: c.jv, xp: c.xp, p: c.poder, s: c.saques || 0, mo: c.mortes || 0, gg: c.g ? 1 : 0, es: Math.max(0, c.escudo - Date.now()), rb: Math.max(0, (c.rub || 0) - Date.now()) || undefined, im: Math.max(0, (c.imu || 0) - Date.now()) || undefined, mi: foto(c), moe: c.moedas | 0, az: c.az, se: c.sem, cad: c.cad, pz: c.pz, eq: fotoEq(c), be: fotoBe(c), beb: (c.be || []).some(e => e.b) ? c.be.map(e => e.b | 0) : undefined, rc: c.rac ? [floor(c.rac.c), floor(c.rac.a)] : undefined, mr: this.fotoMora(c), lj: j.mar ? j.mar.fotoLoja(c) : undefined }); }
  /* ── atualização do jogo: guarda onde cada um está e continua dali ── */
  foto() {
    const vs = []; for (const m of this.mares.values()) for (const j of m.js.values()) vs.push({ c: j.conta.id, m: m.id, x: j.x, z: j.z, y: j.yaw, b: j.modo === 1, tom: j.tom ? 1 : undefined, ju: m.lugarJ(j), r: this.naCasa(j.conta, m, j.x, j.z, m.lugarJ(j).j), livre: true });
    for (const c of this.contas.m.values()) if (c.volta) vs.push({ c: c.id, m: c.volta.mar.id, x: c.volta.x, z: c.volta.z, y: c.volta.yaw, b: c.volta.b, ju: (({ j, em, dono, u, w, h, hb }) => ({ j, em, dono, u, w, h, hb }))(c.volta), r: c.volta.r, livre: c.volta.livre, ate: c.volta.ate });
    return { v: 5, em: Date.now(), mares: [...this.mares.values()].map(m => m.foto()), vs, gs: [...this.grupos].map(g => g.m.map(c => c.id)) };
  }
  // quem estava jogando tem 3 minutos para voltar ao mesmo lugar; depois disso entra em casa, sem perder a mochila
  restaura(f) {
    const ag = Date.now(); if (f.v === 4) f = require('./mudamapa.js')(f); if (f.v !== 5 || ag - f.em > RETOMA) return;      // a versão muda quando o desenho do mar muda: aí todos entram em casa
    try {
      for (const s of f.mares) { const m = new Mar(s.id, this); this.mares.set(s.id, m); m.restaura(s); m.vazioDesde = ag + RETOMA - 60e3; }
      for (const l of f.gs || []) { const g = { m: l.map(id => this.contas.m.get(id)).filter(c => c && !c.gr) }; if (g.m.length > 1) { for (const c of g.m) { c.gr = g; c.visto = ag; } this.grupos.add(g); } }
      for (const p of f.vs) { const c = this.contas.m.get(p.c), mar = this.mares.get(p.m); if (c && c.lugar && mar) { c.volta = { mar, x: p.x, z: p.z, yaw: p.y, b: p.b, ...p.ju, r: p.r, livre: p.livre, ate: p.ate || ag + RETOMA }; mar.soltaRaso(c.volta); } if (c && p.tom) c.corpo.v = Math.max(c.corpo.v, 35); } this.retomou = true;
    } catch (e) { console.error('não deu para retomar os mares', e); this.mares.clear(); this.grupos.clear(); for (const c of this.contas.m.values()) c.lugar = c.volta = c.gr = null; }
  }
  passo(dt) { for (const m of this.mares.values()) if (m.js.size) m.passo(dt); }
  posicoes() { for (const m of this.mares.values()) if (m.js.size) { m.posicoes(); for (const j of m.js.values()) if (j.sujo) this.conta(j); } }
  bichos() { for (const m of this.mares.values()) if (m.js.size) m.bichosFoto(); }
  lento() {
    for (const m of this.mares.values()) m.semFantasma();
    const ag = Date.now(); for (const g of this.grupos) for (const c of g.m) if (!c.j && ag - c.visto > 300e3) { this.deixa(c); break; }      // 5 minutos fora: sai do grupo
    for (const c of this.contas.m.values()) { if (c.volta && c.volta.ate < ag) { const v = c.volta; c.volta = null; if (!v.livre) this.perdeu(c, v); } if (c.emp && !c.j && !c.volta) { fimE(this, c); const l = c.dc.lugar; if (l) l.mar.avisaIlha(l.mar.ils[l.i]); } }      // quem saiu com um barco emprestado e não voltou: ele vai para a vaga do dono
    for (const m of [...this.mares.values()]) {
      if (m.js.size) m.lento(); else if (!conta(m, true) && ag - m.vazioDesde > 60e3 && ![...this.contas.m.values()].some(c => c.volta && c.volta.mar === m && c.volta.ate > ag)) {      // e ninguém que ainda possa voltar para onde estava, com o barco onde deixou
        for (const i of m.ils) if (i.conta) i.conta.lugar = null; this.mares.delete(m.id); fechaMar(this, m.id); continue; }
      if (m.js.size && random() < .25) this.completa(m, false); if (m.js.size && random() < .05) for (const i of m.ils) if (i.conta && (i.conta.tam | 0) > i.conta.mor.length) this.encolhe(i.conta);
    }
  }
}
Object.assign(Jogo.prototype, require('./morar.js').Jogo, require('./teste.js').Jogo);
module.exports = { Jogo, nomeLimpo };
