'use strict';
/* cair e esperar ajuda. Quem está em grupo (ou mora junto) e tem alguém dele jogando no mesmo mar não morre na hora: fica no chão TEMPO segundos. Quem chega perto levanta a pessoa em LEVANTA segundos.
   Sem ninguém para ajudar, na água, no leme ou na lava, morre direto. j.tom = { ate, q, n (do que caiu), f (quem derrubou), por (quem está levantando), lv (desde quando) }.
   No chão ninguém machuca a pessoa, bicho e pirata não olham para ela, e ela não faz nada além de conversar ou desistir. Sair do jogo caído é desistir.
   Mensagem tb: { id, s (segundos que faltam; 0 levantou ou acabou), l (número de quem está levantando) }. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js');
const { hypot, max, ceil } = Math, TEMPO = +process.env.TOMBO || 45, LEVANTA = 4, PERTO = 2.8, VIDA = .35;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(JSON.stringify(o)); };

module.exports = {
  // quem pode ajudar: gente do grupo ou da casa, neste mar e de pé
  socorro(j) { return [...this.js.values()].filter(o => o !== j && !o.tom && o.d && this.jogo.noGrupo(o.conta, j.conta)); },
  avisaTombo(j, para) { const T = j.tom, o = { t: 'tb', id: j.id, s: T ? max(1, ceil((T.ate - Date.now()) / 1000)) : 0, l: T && T.por || undefined }; if (para) manda(para, o); else this.todos(o); },
  // no lugar de morrer. Devolve se a pessoa ficou no chão
  tomba(j, q, n) {
    if (j.tom || j.modo !== 0 || q === 'lava' || !j.d) return false; const l = this.socorro(j), cao = this.caoLevanta(j.conta, Date.now()); if (!l.length && !cao) return false; const c = j.conta, ag = Date.now(), f = j.ferido;
    c.corpo.v = 1; j.ven = 0; j.tom = { ate: ag + TEMPO * 1000, q, n, f: f && ag - f.em < 8000 ? f.por : null, por: 0, lv: 0, cao: cao ? ag + 3500 : 0 }; j.ferido = null; if (j.pl) this.largaLeme(this.js.get(j.pl)); this.paraArrombar(j); j.ver = null; j.psc = null; for (const a of this.gado) if (a.jp === j.id) this.escapa(a);
    this.avisaTombo(j); this.mostraCorpo(j); this.vidaMudou(j); for (const o of l) manda(o, { t: 'av', al: 1, a: c.n + ' precisa de ajuda!', b: `Caiu no chão. Chegue perto e levante em até ${TEMPO} segundos.` }); return true;
  },
  passoTombo(j, ag) {
    const T = j.tom; if (j.modo !== 0) return this.desiste(j); j.mexeu = ag; if (T.cao) { if (ag >= T.cao) this.usaCao(j); return; }
    if (T.por) { const o = this.js.get(T.por); if (!o || o.tom || o.modo !== 0 || hypot(o.x - j.x, o.z - j.z) > PERTO + .6) { T.por = 0; T.ate += ag - T.lv; this.avisaTombo(j); if (o) manda(o, { t: 'av', a: 'Você se afastou', b: 'Fique perto até a pessoa levantar.' }); } else if (ag - T.lv >= LEVANTA * 1000) this.levanta(j, o); return; }
    if (ag > T.ate || !this.socorro(j).length) this.desiste(j);
  },
  // começar a levantar alguém (id: o número da pessoa no mar)
  ajuda(j, id) {
    const o = this.js.get(id), T = o && o.tom; if (!T || j.tom || j.modo !== 0 || T.por && this.js.has(T.por) || !this.jogo.noGrupo(j.conta, o.conta) || hypot(o.x - j.x, o.z - j.z) > PERTO) return; T.por = j.id; T.lv = Date.now(); this.avisaTombo(o);
  },
  levanta(j, o) {
    const c = j.conta, b = c.corpo; j.tom = null; b.v = max(1, M.vidaMax(c.feitos) * VIDA); b.f = max(b.f, 20); b.s = max(b.s, 20); j.imune = Date.now() + 3000; j.folga = max(j.folga || 0, 40); this.avisaTombo(j); this.mostraCorpo(j); this.vidaMudou(j); this.mudou(j);
    manda(j, { t: 'av', a: o.conta.n + ' levantou você', b: 'Coma alguma coisa para recuperar a vida.' }); this.xp(o.conta, 15); this.mudou(o); manda(o, { t: 'av', a: 'Você levantou ' + c.n, b: '' });
  },
  desiste(j) { const T = j.tom; if (!T) return; j.tom = null; this.avisaTombo(j); if (T.f && T.f.mar === this) j.ferido = { por: T.f, em: Date.now() }; this.morre(j, T.q, T.n, true); }
};
