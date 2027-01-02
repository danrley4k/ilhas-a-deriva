'use strict';
/* painel do dono (/admin no chat). Só entra quem passa em eDono: a conta guardada pelo número em dono.json (servidor/porta.js). A página só mostra os botões; quem decide é sempre daqui.
   Pedido { a: 'adm', o }: l lista de quem joga · ir { id } vai até a pessoa · tz { id } traz a pessoa até o dono · il { id } vai à ilha dela · lv { id } põe e tira o LIVE em cima do nome dela · casa · it { k, n } item · eq { k, r } equipamento · mo { n } moedas · sm { k, n } semente · fl flechas · vi vida, fome e sede cheias · im liga e desliga não levar dano · bc conserta o barco · tp chama a tempestade neste mar, ou para a que está tendo · dl { c, em } exclui uma mensagem do chat · tx { x } aviso para todo mundo · ze começa um jogo do zero, para testar · vo volta ao progresso de antes (servidor/teste.js) */
const M = require('../public/mundo.js'), { novo, sorteia } = require('./eqbase.js'), raros = require('./raros.js'), { cabe, bauDe, maxV } = require('./contas.js');
const { hypot, sin, cos, atan2, min, max, abs, PI } = Math, r2 = v => Math.round(v * 100) / 100, manda = (j, o) => { if (j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };
const inteiro = (v, a, b) => Number.isInteger(v) ? min(b, max(a, v)) : a;
module.exports = {
  adm(j, d) {
    const c = j.conta, J = this.jogo, av = (a, b = '') => manda(j, { t: 'av', a, b }), quem = id => typeof id === 'string' && id !== c.id && J.contas.m.get(id); if (!this.ehDoDono(c)) return;
    switch (d.o) {
      case 'l': return this.admLista(j);
      case 'rr': return manda(j, { t: 'adr', l: raros.ultimos() });
      case 'ir': { const o = quem(d.id), k = o && o.j; if (!k || !k.mar) return av('Esta pessoa saiu do jogo'); this.admVai(j, k.mar, this.admLado(k), k); return av('Você está ao lado de ' + o.n); }
      case 'tz': {
        const o = quem(d.id), k = o && o.j; if (!k || !k.mar || !k.d) return av('Esta pessoa saiu do jogo'); if (j.tom || !j.d) return; if (k.tom) return av(o.n + ' caiu no chão', 'Espere a pessoa se levantar.');
        k.mar.admVai(k, this, this.admLado(j), j); manda(k, { t: 'av', a: c.n + ' trouxe você até ele', b: 'O seu barco ficou onde estava.' }); av(o.n + ' está ao seu lado'); return this.admLista(j);
      }
      case 'il': { const o = quem(d.id), l = o && o.dc.lugar, il = l && l.mar.ils[l.i]; if (!il || !il.m) return av('A ilha não está no mapa agora'); this.admVai(j, l.mar, [il.x, il.z + 2.5, PI]); return av('Ilha de ' + o.n); }
      case 'lv': { const o = quem(d.id); if (!o) return; if (o.live) delete o.live; else o.live = 1; J.contas.suja(o); const k = o.j; if (k && k.mar) { k.mar.marcou(k); } av(o.live ? 'LIVE no nome de ' + o.n : 'LIVE tirado de ' + o.n); return this.admLista(j); }
      case 'cp': return manda(j, { t: 'adc', k: require('./copia.js').novo(J.dono) });      // bilhete para baixar a cópia das ilhas (servidor/copia.js)
      case 'casa': return J.voltaPraCasa(j);
      case 'ze': return J.doZero(j);
      case 'vo': return J.voltaDoTeste(j);
      case 'it': {
        if (!M.ITENS.includes(d.k)) return; const n = inteiro(d.n, 1, 500), q = min(n, max(0, cabe(c, d.k))), bp = bauDe(c), b = bp ? min(n - q, require('./baus.js').cabeK(c, d.k)) : 0; c.inv[d.k] += q; c.bau[d.k] += b; if (!q && !b) return av('Não cabe', 'A mochila e o baú estão cheios.');
        this.mudou(j); return manda(j, { t: 'adk', k: d.k, q, b, f: n - q - b });
      }
      case 'eq': { if (typeof d.k !== 'string' || !Object.hasOwn(M.EQUIP, d.k) || c.eq.length >= 60) return; const F = M.FORNO[d.k], r = F && F.eq || inteiro(d.r, 0, 2); if (M.usados(c.inv, c.feitos) >= M.quadrados(c.feitos)) return av('Mochila cheia', 'Libere um lugar para o equipamento.'); const e = sorteia(novo(c, d.k, r)); this.ganhaEq(j, e); raros.eq(c, e, 'pegou no painel do dono'); return manda(j, { t: 'adk', e: d.k, r }); }
      case 'mo': c.moedas = min(1e6, (c.moedas | 0) + inteiro(d.n, 1, 1e4)); this.mudou(j); return manda(j, { t: 'adk', m: c.moedas });
      case 'sm': if (typeof d.k !== 'string' || !Object.hasOwn(M.PLANTA, d.k) && !Object.hasOwn(M.MUDA, d.k)) return; return this.daSemente(j, d.k, inteiro(d.n, 1, 99));
      case 'fl': c.fl = M.FLECHA.max; this.mudou(j); return av('Aljava cheia');
      case 'vi': j.ven = 0; Object.assign(c.corpo, { v: maxV(c), f: 100, s: 100 }); this.mostraCorpo(j); this.vidaMudou(j); return av('Vida, fome e sede cheias');
      case 'im': j.imo = !j.imo; manda(j, { t: 'adi', v: j.imo ? 1 : 0 }); return av(j.imo ? 'Você não leva mais dano' : 'Você voltou a levar dano', j.imo ? 'Vale até sair do jogo.' : '');
      case 'bc': delete c.jv; this.mudou(j); manda(j, { t: 'jv', v: M.VIDAJ(c.feitos), d: 0 }); return av('Barco consertado');
      case 'tp': return this.chamaTmp() ? av('Tempestade chamada', 'Começa em 1 minuto, para todo mundo deste mar.') : av('Tempestade parada');
      case 'dl': return void (Number.isFinite(d.em) && (J.apagaFala(j, d.c === 'g' ? 'g' : 'l', d.em) || av('Esta mensagem já saiu')));
      case 'tx': { const x = String(d.x ?? '').replace(/[\p{C}\p{Zl}\p{Zp}]/gu, ' ').replace(/\s+/g, ' ').trim().slice(0, 140); if (!x) return; let n = 0; for (const m of J.mares.values()) for (const o of m.js.values()) { manda(o, { t: 'avg', x }); n++; } return manda(j, { t: 'adk', x: n }); }
    }
  },
  admLista(j) {
    const l = []; for (const m of this.jogo.mares.values()) for (const o of m.js.values()) if (o !== j) { const il = m.ils.find(i => i.m && hypot(o.x - i.x, o.z - i.z) < i.m.r * 1.35), d = il && il.conta; l.push({ id: o.conta.id, n: o.conta.n, lv: o.conta.live ? 1 : undefined, v: M.nivel(o.conta.xp), h: Math.round(o.conta.corpo.v), on: o.modo === 1 ? 'No leme do barco' : d ? d === o.conta.dc ? 'Na própria ilha' : 'Na ilha de ' + d.n : il ? 'Em ' + ((il.m && il.m.n) || 'uma ilha do tesouro') : o.modo === 2 ? 'Nadando' : 'No mar', d: m === this ? Math.round(hypot(o.x - j.x, o.z - j.z)) : -1 }); }
    manda(j, { t: 'adm', l: l.sort((a, b) => a.n.localeCompare(b.n)), im: j.imo ? 1 : 0 });
  },
  // um lugar livre ao lado de alguém: em chão da mesma altura e sem parede no meio. Em cima de um barco ou na água, o próprio lugar dele
  admLado(k) {
    const m = k.mar, y = k.d && Number.isFinite(k.d[2]) ? k.d[2] : undefined, v = [k.x, k.z, k.yaw, y]; if (k.modo !== 0 || k.car || m.noConves(k.x, k.z)) return v; const il = m.ils.find(i => i.m && hypot(k.x - i.x, k.z - i.z) < i.m.r * 1.35), h0 = m.alt(k.x, k.z);
    for (let i = 0; i < 12; i++) { const a = k.yaw + PI + (i & 1 ? 1 : -1) * (i + 1 >> 1) * PI / 6, x = k.x + sin(a) * 1.5, z = k.z + cos(a) * 1.5; if (abs(m.alt(x, z) - h0) > .7) continue; if (il && (M.tapado(il.pc, {}, k.x - il.x, k.z - il.z, x - il.x, z - il.z, (y ?? h0) + 1) || M.pisoDe(il.pc, k.x - il.x, k.z - il.z) !== M.pisoDe(il.pc, x - il.x, z - il.z) || il.m.plantas.some(p => il.hp[p.idx] > 0 && hypot(il.x + p.x - x, il.z + p.z - z) < .9))) continue; return [x, z, atan2(k.x - x, k.z - z), y]; }
    return v;
  },
  // leva o dono, ou quem ele manda trazer (j): no mesmo mar, só a posição; em outro, entra nele. O barco fica onde estava. k: quem já está lá
  admVai(j, mar, [x, z, yaw, h], k) {
    const J = this.jogo, c = j.conta; if (j.mar !== mar) { j.mar.sai(j); mar.entra(j, { x, z, yaw, b: 0, h: h === undefined ? undefined : r2(h) }); J.avisaAmigos(c); J.avisaGrupo(c.gr); return; }
    this.soltaLeme(j); j.psc = null; this.paraArrombar(j); j.x = x; j.z = z; j.yaw = yaw; j.modo = 0; j.car = 0; j.cc = null; j.folga = 60; j.anda = Date.now(); j.imune = Date.now() + 3000; manda(j, { t: 'tp', ep: ++j.ep, x: r2(x), z: r2(z), y: r2(yaw), h: h === undefined ? undefined : r2(h), adm: 1, w: k ? k.id : undefined }); this.visao(j);
  },
  // a ilha de outro jogador em que o dono quer construir (o pedido traz o número dela)
  admIlha(j, d, casa) { if (d.il === undefined) return casa; const il = this.eDono(j.conta) && Number.isInteger(d.il) && d.il >= 0 && d.il < M.CASAS && this.ils[d.il]; return il && il.conta && il.m ? il : null; },
};
