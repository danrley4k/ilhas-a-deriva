'use strict';
/* papagaio, pelicano, coruja e fênix (31/12): nascem de ovo, na chocadeira (servidor/amigos.js). Aqui fica de onde vem cada ovo e o que cada ave faz. Os números estão em M.PET e M.NINHO.
   Ovo: cai do ninho quando a pessoa derruba uma árvore em ilha sem dono (de dia na mata, papagaio; coqueiro, pelicano; de noite, coruja). O de fênix só nas caixas da Cratera do Meteoro.
   papagaio: em casa, marca no mapa quem roubou a ilha (jogo.lads: ilha → conta → até quando; mensagem lad: [[nome, x, z, segundos, número da pessoa]…]); com a pessoa, avisa quem chega perto.
   coruja: em casa, de noite vigia como um farol (mar.vigia); com a pessoa, o mapinha mostra monstros de mais longe (só na tela).
   pelicano: em casa, tira a carga do barco sozinho; com a pessoa, pesca. fênix: em casa, a lenha dura mais; com a pessoa, salva equipamento na morte. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), baus = require('./baus.js'), raros = require('./raros.js');
const { hypot, min, max, random, round, floor, ceil, atan2, PI } = Math, NOMES = { ovopapagaio: 'Ovo de papagaio', ovopelicano: 'Ovo de pelicano', ovocoruja: 'Ovo de coruja', ovofenix: 'Ovo de fênix' };
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const RUMOS = ['norte', 'nordeste', 'leste', 'sudeste', 'sul', 'sudoeste', 'oeste', 'noroeste'], rumo = (x, z) => RUMOS[(round(atan2(x, -z) / (PI / 4)) + 8) % 8];
// o que o pelicano deixa no barco: munição e comida de quem está no mar
const FICA = new Set(['bala', 'polvora']), PESCA = ['sardinha', 'sardinha', 'robalo', 'baiacu', 'atum'];

module.exports = {
  achouOvo(j, k, onde) { this.da(j, { [k]: 1 }); this.mudou(j); raros.poe(j.conta, NOMES[k], onde); manda(j, { t: 'av', a: `${NOMES[k]}: item raro!`, b: 'Ponha na chocadeira da sua ilha.' }); },
  // derrubou uma árvore de ilha sem dono
  achaNinho(j, il, tipo, ag = Date.now()) {
    if (il.conta || random() >= (+process.env.NINHO || M.NINHO.chance)) return; const k = M.noite(ag) ? 'ovocoruja' : tipo === 'palma' ? 'ovopelicano' : tipo === 'arvore' || tipo === 'bordo' ? 'ovopapagaio' : null; if (k) this.achouOvo(j, k, 'ninho em uma árvore');
  },
  ovoFenix(j) { if (random() < (+process.env.NINHO || M.NINHO.fenix)) this.achouOvo(j, 'ovofenix', 'caixa da Cratera do Meteoro'); },

  /* ── papagaio ── */
  // c roubou alguma coisa da ilha de d
  marcaLadrao(d, c) {
    const v = this.petCasa(d, 'marca'); if (!v) return; const L = this.jogo.lads = this.jogo.lads || new Map(), l = L.get(d.id) || new Map(), ag = Date.now(), novo = !(l.get(c.id) > ag); l.set(c.id, ag + v * 1000); L.set(d.id, l);
    if (novo) for (const o of this.jogo.gente(d)) if (o.j) manda(o.j, { t: 'av', a: `Papagaio: ladrão! ${c.n}!`, b: `Ele aparece no seu mapa por ${round(v / 60)} minutos.`, al: 1 });
  },
  mandaLad(j, ag) {
    const l = this.jogo.lads && this.jogo.lads.get((j.conta.dc || j.conta).id), r = []; if (l) for (const [id, ate] of l) { if (ate <= ag) { l.delete(id); continue; } const o = this.jogo.contas.m.get(id); if (o && o.j && o.j.mar === this) r.push([o.n, round(o.j.x), round(o.j.z), ceil((ate - ag) / 1000), o.j.id]); }
    if (r.length || j.ladM) manda(j, { t: 'lad', l: r }); j.ladM = r.length > 0;
  },
  alarmePet(j, R, ag) {
    const V = j.papV = j.papV || new Map(), novo = k => { const u = V.get(k); V.set(k, ag); return !(ag - u < 90e3); }; if (V.size > 40) for (const [k, u] of V) if (ag - u > 90e3) V.delete(k);
    for (const o of this.js.values()) { if (o === j || !o.d || o.tom || this.jogo.noGrupo(j.conta, o.conta) || this.jogo.contas.saoAmigos(j.conta, o.conta)) continue; const x = o.x - j.x, z = o.z - j.z, d = hypot(x, z); if (d < R && novo(o.conta.id)) return manda(j, { t: 'av', a: `Papagaio: olha ${o.conta.n}!`, b: `Nível ${M.nivel(o.conta.xp)}, a ${round(d)} metros, ao ${rumo(x, z)}.`, al: 1, pap: 1 }); }
    for (const il of this.ils) { if (!il.m || !il.ini || hypot(il.x - j.x, il.z - j.z) > il.m.r + R + 40) continue; const e = il.ini.find(e => e.f.pir && hypot(e.x - j.x, e.z - j.z) < R); if (e && novo('p' + il.i)) return manda(j, { t: 'av', a: 'Papagaio: piratas!', b: `Estão ao ${rumo(e.x - j.x, e.z - j.z)}.`, al: 1, pap: 1 }); }
  },

  /* ── pelicano ── */
  tiraCarga(j, R) {
    const c = j.conta, casa = c.dc.lugar && c.dc.lugar.mar === this ? this.ils[c.dc.lugar.i] : null; if (!casa || !casa.m || !j.jg || c.emp || !c.bj || hypot(j.jg[0] - casa.x, j.jg[1] - casa.z - casa.m.pier.z0) > R) return;
    let n = 0; for (const k of M.ITENS) { if (!(c.bj[k] > 0) || FICA.has(k) || (c.cad || []).includes(k)) continue; const q = min(baus.cabeK(c, k), c.bj[k]); if (q > 0) { c.bau[k] += q; c.bj[k] -= q; n += q; } } if (!n) return;
    if (c.comSaque) { c.comSaque = false; c.saques = (c.saques || 0) + 1; this.xp(c, 15); } this.mudou(j, true); manda(j, { t: 'av', a: 'O pelicano descarregou o barco', b: `${n} ${n > 1 ? 'coisas foram' : 'coisa foi'} para o baú da ilha. Balas e pólvora ficaram.` });
  },
  // a cada 2 segundos
  passoAves(ag) {
    if (ag < (this.aveT || 0)) return; this.aveT = ag + 2000;
    for (const j of this.js.values()) {
      const c = j.conta; if (!j.d) continue; this.mandaLad(j, ag); if (!c.dc) continue; const de = this.petCasa(c, 'descarrega'); if (de) this.tiraCarga(j, de); if (j.tom) continue; const al = this.petCom(c, 'alarme'); if (al) this.alarmePet(j, al, ag);
      const pe = this.petCom(c, 'pescap'); if (pe && (j.modo === 1 || j.car || this.alt(j.x, j.z) < 1.6) && (c.petPp = (c.petPp || 0) + 2) > pe) { c.petPp = 0; const p = this.petU(c), k = PESCA[min(PESCA.length - 1, floor(random() * (1 + M.PET_NV(p.xp))))]; this.da(j, { [k]: 1 }); this.mudou(j); this.pertoDe(j, { t: 'pto', q: 'mergulha', id: j.id }); }
    }
  },

  /* ── fênix ── */
  // o que ia cair na morte: ela segura os melhores. Devolve o que cai mesmo
  salvaEq(j, cai) {
    const v = this.petCom(j.conta, 'salva'); if (!v || !cai.length) return cai; const l = [...cai].sort((a, b) => (b.r | 0) - (a.r | 0) || (M.EQUIP[b.k].mt | 0) - (M.EQUIP[a.k].mt | 0) || (b.m | 0) - (a.m | 0)).slice(0, floor(v + .5)); manda(j, { t: 'av', a: 'A fênix salvou o seu equipamento', b: l.map(e => M.OBRAS[e.k].n).join(' e ') + (l.length > 1 ? ' não caíram.' : ' não caiu.') }); return cai.filter(e => !l.includes(e));
  },
  // chamada de s em s segundos, com alguém da casa jogando: devolve uma parte da lenha que queimou
  poupaLenha(il, s, ag) { const c = il.conta, f = this.petCasa(c, 'lenha'); if (!f) return; this.devolveLenha(c, s, f, ag); const h = c.choc; if (h && h.o) { this.acertaChoc(h, ag); if (h.l > 0 && h.p < M.PET[M.OVOS[h.o]].T) h.l = min(M.CHOCA.max * M.CHOCA.lenha, h.l + s * f); } this.jogo.contas.suja(c); }
};
