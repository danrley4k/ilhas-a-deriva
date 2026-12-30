'use strict';
/* os barcos da pessoa. É uma linha só, do nível 1 ao 20: a jangada (1 a 4) vai crescendo e vira navio (5 a 20). Com o cais no nível PORTOS.barco2 cada morador pode ter dois, e escolhe na ponta do píer qual fica na água.
   Níveis, peças (canhões, lanternas, proa de ferro, chapas) e números estão em mundo.js: NAUS, PECAS_N, CANHAO, VELN, custoBarco e casco().
   Na conta: c.barcos = [{ n (nível, 0 antes de montar), e (entregue para o próximo nível), p (peças), q (1: afundou, precisa de conserto), jv (vida de quem está guardado), pi (1: era dos piratas; enquanto é jangada, tem a vela preta) }], c.bu = qual está na água (0 ou 1). A vida do que está na água fica em c.jv.
   Só o que está na água conta para o resto do jogo: sincN copia para c.feitos (vela, casco, leme, nau, nc, nl, na, nh), do mesmo jeito que o equipamento. Quem quer o tamanho ou os lugares pergunta M.cascoDe(c.feitos).
   Quem afunda o único barco usa uma jangada simples de reserva (nível 2) até consertar. Estas funções entram na classe Mar. */
const M = require('../public/mundo.js'), mascara = c => { let f = 0; for (const k in M.OBRAS) if (M.OBRAS[k].m && c.feitos[k]) f |= M.OBRAS[k].m; return f; };
const { hypot, abs, max, min, atan2, sin, cos } = Math, r2 = v => Math.round(v * 100) / 100;
const manda = (j, o) => { if (j && j.ws && j.ws.readyState === 1) j.ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };
const canhoes = p => p.can4 ? 4 : p.can3 ? 3 : p.can2 ? 2 : p.can1 ? 1 : 0, num = v => Math.max(0, v | 0);
const RESERVA = 2, doF = f => f.leme ? 4 : f.casco ? 3 : f.vela ? 2 : 0;
const ativo = c => c._eb || c.barcos[c.bu | 0];
/* barco emprestado: quem mora junto usa o barco parado de outro morador, mesmo com o dono fora do jogo. c.emp = { d (conta do dono), i (qual barco dele) }; c._eb é o barco em si, só na memória.
   Enquanto dura, ele é o barco em uso de quem pegou: vida em c.jv, baú em c.bj (o de quem pegou). O barco próprio espera na vaga. Na volta, a vida vai para o dono. Quem chama confere as regras (Mar.lemeParado, Mar.fimEmp) */
const poeEb = (c, b) => Object.defineProperty(c, '_eb', { value: b, writable: true, configurable: true, enumerable: false }), vidaEm = (D, i) => i === (D.bu | 0) && !D.emp ? D : D.barcos[i], poeJv = (o, v) => { if (v === undefined) delete o.jv; else o.jv = v; }, inteiro_ = c => { c.troncos = M.TRONCOS; c.amarrada = true; for (const k of M.NIVEIS) delete c.feitos[k]; sincN(c); };
function empresta(c, D, i) { const V = c.barcos[c.bu | 0], o = vidaEm(D, i); if (!V.q) { if (!M.temBarco(c)) { V.q = 1; delete V.jv; } else poeJv(V, c.jv); } poeJv(c, o.jv); delete o.jv; c.emp = { d: D.id, i }; poeEb(c, D.barcos[i]); inteiro_(c); }
// e.bj: o baú do barco próprio, guardado enquanto a pessoa usa uma jangada solta (servidor/solta.js)
function devolve(c, D, quebrou) { const e = c.emp, b = c._eb; if (e.bj) c.bj = e.bj; if (b && D) { const o = vidaEm(D, e.i); if (quebrou) { b.q = 1; delete o.jv; if (o === D) sincN(D); } else poeJv(o, c.jv); } delete c.emp; poeEb(c, undefined); const V = c.barcos[c.bu | 0]; poeJv(c, V.jv); delete V.jv; inteiro_(c); }
// depois de ler as contas do disco: refaz a ligação com o barco emprestado
function religaEmp(m) { for (const c of m.values()) if (c.emp && c.emp.so) { poeEb(c, { n: c.emp.n || 1, e: {}, p: {} }); for (const k of M.NIVEIS) delete c.feitos[k]; sincN(c); } else if (c.emp) { const D = m.get(c.emp.d); if (D && D !== c && D.dc === c.dc && D.barcos[c.emp.i]) { poeEb(c, D.barcos[c.emp.i]); for (const k of M.NIVEIS) delete c.feitos[k]; sincN(c); } else devolve(c, null); } }
const cabeBj = (c, b) => { const cabem = M.BAUJ(poeF({}, b)), usa = M.ITENS.reduce((s, k) => s + Math.ceil((c.bj && c.bj[k] || 0) / M.PILHA), 0); return usa > cabem ? ['O baú não cabe no outro', `Deixe até ${cabem} quadrados ocupados nele.`] : null; };
// o que um barco b vale para o resto do jogo
function poeF(f, b) {
  const n = b.q ? RESERVA : b.n, p = b.p || {}, q = canhoes(p); for (const k of ['nau', 'nc', 'nl', 'na', 'nh', 'pj', ...M.NIVEIS]) delete f[k]; if (b.pi && !b.q && n <= M.JAN_NV) f.pj = 1; M.NIVEIS.forEach((k, i) => { if (n >= i + 2) f[k] = 1; });
  if (n >= 5) { f.nau = min(M.NAU_MAX, n); if (q) f.nc = q; if (p.luz) f.nl = 1; if (p.ari) f.na = 1; if (p.cha) f.nh = 1; } return f;
}
// deixa a conta no formato de hoje (as antigas tinham a jangada em c.feitos e o navio em c.nau) e copia para c.feitos
function sincN(c) {
  const f = c.feitos, inteira = c.troncos >= M.TRONCOS && !!c.amarrada;
  if (!Array.isArray(c.barcos)) {
    const N = c.nau, j = { n: max(doF(f), inteira ? 1 : 0), e: {}, p: {} }; c.bu = 0; c.barcos = [j];
    if (N && N.n >= 5) { const b = { n: N.n, e: N.e || {}, p: N.p || {} }; if (N.q) b.q = 1; c.barcos = [b, j]; if (N.uso) { if (N.jv !== undefined) j.jv = N.jv; } else { c.bu = 1; if (N.jv !== undefined) b.jv = N.jv; } } else if (N) j.e = N.e || {};
    delete c.nau;
  }
  if (c.emp && !c._eb) return; const b = ativo(c); if (!b.q && b.n < 5) b.n = max(b.n, doF(f), inteira ? 1 : 0); poeF(f, b);
}
// o navio em um número, para a tela dos outros
const codigoN = f => f.nau ? f.nau | (f.nc || 0) << 5 | (f.nl ? 256 : 0) | (f.na ? 512 : 0) | (f.nh ? 1024 : 0) | (f.pj ? 2048 : 0) : 0;      // 2048: vela preta
const CONSERTO_N = (n, meio) => { const c = n < 5 ? { madeira: 10, fibra: 8 } : { tabua: 12 + n * 2, barra: 4 + n }; if (meio) for (const k in c) c[k] = Math.ceil(c[k] / 2); return c; };
const nvC = c => M.nvCais(mascara(c)), codigoB = b => !b || b.q || !(b.n > 0) ? 0 : b.n >= 5 ? codigoN(poeF({}, b)) : 4096 + (b.n > 3 ? 7 : b.n > 2 ? 3 : b.n > 1 ? 1 : 0) + (b.pi ? 8 : 0);

const Mar = {
  // perto da ponta do próprio píer, a pé
  noPierN(j) { const l = j.conta.lugar, il = l && l.mar === this ? this.ils[l.i] : null; return il && il.m && il.m.pier && j.modo === 0 && (hypot(j.x - il.x, j.z - il.z - il.m.pier.z0) < 11 || M.noDeque(il.m, nvC(il.conta), j.x - il.x, j.z - il.z, 1)) ? il : null; },
  // tira da mochila e do baú de casa, até n. Devolve quanto tirou
  tiraN(c, k, n) { let q = 0; for (const de of [c.inv, c.bau]) { const v = min(n - q, de[k] || 0); if (v > 0) { de[k] -= v; q += v; } } return q; },
  // raros: na mochila e no baú de casa. so: só na mochila (no Navio Mercante)
  temRaro(c, k, so) { return (k === 'chefe' ? M.CHEFE : [k]).reduce((s, q) => s + num(c.inv['r_' + q]) + (so ? 0 : num(c.bau['r_' + q])), 0); },
  tiraRaro(c, k, n, so) { let q = 0; for (const x of k === 'chefe' ? M.CHEFE : [k]) for (const de of so ? [c.inv] : [c.inv, c.bau]) { const v = min(n - q, num(de['r_' + x])); if (v > 0) { de['r_' + x] -= v; q += v; } } return q; },
  // o que já foi entregue na obra de um barco volta para o baú
  voltaObra(c, e) { for (const k in e || {}) { const i = k === 'r_chefe' ? 'r_' + M.CHEFE[0] : k; if (c.bau[i] !== undefined) c.bau[i] += e[k]; } },
  // onde o barco da pessoa para no píer da ilha dela: [x, z, rumo]. Cada barco de cada morador tem a sua vaga (vagaP, em mundo.js). i: qual barco; sem ele, o que está em uso
  vagaB(j, il, i) { const c = j.conta; if (i === undefined && c.emp && !c.emp.so) { const v = M.vagaP(il.m, il.conta ? nvC(il.conta) : 1, this.jogo.gente(c).findIndex(o => o.id === c.emp.d), c.emp.i, M.cascoDe(c.feitos)); return [il.x + v[0], il.z + v[1], v[2]]; } const u = c.bu | 0, k = i === undefined ? u : i, v = M.vagaP(il.m, il.conta ? nvC(il.conta) : 1, this.jogo.gente(c).indexOf(c), k, k === u && !c.emp ? M.cascoDe(c.feitos) : M.cascoCod(codigoB(c.barcos[k]))); return [il.x + v[0], il.z + v[1], v[2]]; },
  /* os barcos parados no píer, que ninguém está usando: o 2º de cada morador, e o 1º de quem está fora do jogo. { c (de quem), p, i, cod (codigoB), bv (é o que tem o baú com as coisas da pessoa), cor, K, x, z, yaw } */
  parados(il) {
    const l = []; if (!il.conta || !il.m || !il.m.pier) return l; const nv = nvC(il.conta);
    this.jogo.gente(il.conta).forEach((c, p) => (c.barcos || []).forEach((b, i) => { const u = i === (c.bu | 0) && !c.emp; if (u && (c.j || !M.temBarco(c)) || this.emUsoPor(c, i)) return; const cod = u ? codigoN(c.feitos) || 4096 + (c.feitos.vela ? 1 : 0) + (c.feitos.casco ? 2 : 0) + (c.feitos.leme ? 4 : 0) + (c.feitos.pj ? 8 : 0) : codigoB(b); if (!cod) return; const K = M.cascoCod(cod), v = M.vagaP(il.m, nv, p, i, K); l.push({ c, p, i, cod, bv: u && !!(c.feitos.nau || c.feitos.casco), cor: require('./contas.js').corDe(c), K, x: il.x + v[0], z: il.z + v[1], yaw: v[2] }); })); return l;
  },
  // quem da casa está com o barco i de c emprestado agora. Quem saiu do jogo e não volta mais a tempo não conta
  emUsoPor(c, i) { return this.jogo.gente(c).find(o => o.emp && o.emp.d === c.id && o.emp.i === i && (o.j || o.volta && o.volta.ate > Date.now())); },
  // mudou quem mora na ilha: as vagas mudam, e cada barco parado no píer vai para a sua
  arrumaPier(il) { for (const j of this.js.values()) { const l = j.conta.lugar; if (!l || l.mar !== this || l.i !== il.i || !j.jg || !j.d || j.modo === 1 || j.pil || j.conta.emp && j.conta.emp.so || !this.pertoP(j.jg, il) || this.jangadaDe(j) || [...this.js.values()].some(o => o.car === j.id)) continue; const v = this.vagaB(j, il); if (hypot(v[0] - j.jg[0], v[1] - j.jg[1]) > .5) this.noLugar(j, il, 1); } },
  // o ponto está na água das vagas, em volta do píer?
  pertoP(p, il) { const z = p[1] - il.z - il.m.pier.z0; return abs(p[0] - il.x) < 24 && z < 9 && z > -44; },
  // até que distância do píer o barco ainda conta como parado nele
  raioP(c) { return this.jogo.gente(c).length > 1 ? 52 : 26; },
  // põe o barco que está em uso no lugar dele, na ponta do píer
  noLugar(j, il, x, leme) { this.largaLeme(j, 'O barco voltou para o píer do dono', ''); const c = j.conta, v = this.vagaB(j, il), X = v[0], Z = v[1]; j.jg = M.temBarco(c) ? [X, Z] : null; if (j.d) { j.d = [...j.d]; j.d[8] = r2(X); j.d[9] = r2(Z); j.d[10] = r2(v[2]); j.d[11] = j.jg ? 0 : -99; } manda(j, { t: 'ub', x: r2(X), z: r2(Z), y: v[2], n: c.feitos.nau ? 1 : 0, s: x ? 1 : undefined, l: leme ? 1 : undefined }); },
  // dá para mexer no barco que está na água? Devolve o motivo, ou nada
  presoN(j, il) { const c = j.conta, nm = c.feitos.nau ? 'o navio' : 'a jangada'; if (!M.temBarco(c)) return null; if (!j.jg || hypot(j.jg[0] - il.x, j.jg[1] - il.z - il.m.pier.z0) > this.raioP(c)) return [`Traga ${nm} para o píer antes`]; if ([...this.js.values()].some(o => o.car === j.id)) return [`Tem gente ${c.feitos.nau ? 'no navio' : 'na jangada'}`, 'Espere descerem.']; if (this.jangadaDe(j)) return ['Desça para o píer antes']; if (this.gado.some(a => a.mas === c.id || a.jan === j.id)) return ['Leve os animais para a ilha antes']; return null; },
  acaoNau(j, d) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }), il = this.noPierN(j); if (!il) return nao('Vá até a ponta do seu píer'); if (c.emp && c.emp.so) this.largaSolta(j); const i = d.b === 1 ? 1 : 0, B = c.barcos, cais = nvC(c), uso = i === (c.bu | 0) && !c.emp, N = B[i] || { n: 0, e: {}, p: {} };
    const muda = () => { sincN(c); this.jogo.contas.suja(c); this.mudou(j, true); if (j.d) { this.poeTxt(j); j.mudou = true; } };
    if (i && !B[1] && cais < M.PORTOS.barco2) return nao('O 2º barco pede o píer no nível ' + M.PORTOS.barco2);
    if ((d.a === 'ne' || d.a === 'np' || d.a === 'nr') && this.emUsoPor(c, i)) return nao(this.emUsoPor(c, i).n + ' está usando este barco', 'Espere ele voltar para o píer.');
    if (d.a === 'ne') {      // entregar o que tem para o próximo nível
      if (N.q) return nao('Conserte o barco antes'); if (uso && !M.temBarco(c)) return nao('Monte a jangada antes'); const pr = N.n + 1; if (pr > M.NAU_MAX) return nao('O barco já está no nível máximo'); const o = { c: M.custoBarco(pr, cais), r: M.NAUS[pr].r || {} }; let q = 0;
      for (const k in o.c) { const v = this.tiraN(c, k, o.c[k] - num(N.e[k])); if (v) { N.e[k] = num(N.e[k]) + v; q += v; } } for (const k in o.r) { const v = this.tiraRaro(c, k, o.r[k] - num(N.e['r_' + k])); if (v) { N.e['r_' + k] = num(N.e['r_' + k]) + v; q += v; } }
      const falta = Object.keys(o.c).some(k => num(N.e[k]) < o.c[k]) || Object.keys(o.r).some(k => num(N.e['r_' + k]) < o.r[k]); if (!q && falta) return nao('Você não tem nada do que falta', 'Vale o que está na mochila e no baú da sua ilha.'); B[i] = N;
      if (!falta) { const livre = uso && !this.presoN(j, il); N.n = pr; N.e = {}; if (uso) { delete c.jv; if (pr < 5) { c.feitos[M.NIVEIS[pr - 2]] = 1; } } else delete N.jv; this.xp(c, pr < 5 ? 25 : 40 + pr * 10); muda(); if (livre) this.noLugar(j, il, 1); manda(j, { t: 'nn', n: pr, b: i }); return; } muda(); return;
    }
    if (d.a === 'np') {      // construir uma peça
      const o = typeof d.k === 'string' && Object.hasOwn(M.PECAS_N, d.k) && M.PECAS_N[d.k]; if (!o || !(N.n >= 5) || N.p[d.k]) return; if (N.q) return nao('Conserte o barco antes'); if (N.n < o.nv) return nao('Precisa do barco no nível ' + o.nv); if (o.de && !N.p[o.de]) return nao('Faça antes: ' + M.PECAS_N[o.de].n);
      for (const k in o.r || {}) if (this.temRaro(c, k) < o.r[k]) return nao('Falta ' + M.RAROS[k].n, M.RAROS[k].o + '.'); if (!this.paga(c, o.c)) return nao('Falta material'); for (const k in o.r || {}) this.tiraRaro(c, k, o.r[k]);
      N.p[d.k] = 1; this.xp(c, 60); muda(); manda(j, { t: 'nn', k: d.k, b: i }); return;
    }
    if (d.a === 'nr') {      // consertar o que afundou. Se era o único, a jangada de reserva sai e ele volta para a água
      if (!N.q) return; const p = uso && this.presoN(j, il); if (p) return nao(...p); if (!this.paga(c, CONSERTO_N(N.n, cais >= M.PORTOS.doca))) return nao('Falta material'); delete N.q; delete N.jv; if (uso) { delete c.jv; c.troncos = M.TRONCOS; c.amarrada = true; } muda(); if (uso) this.noLugar(j, il, 1); manda(j, { t: 'nn', q: 1, b: i }); return;
    }
    if (d.a === 'nd') {      // desmontar: metade do material volta para o baú. Se é o que está na água e ficou longe do píer, é abandonado, e não volta nada
      if (!(N.n >= 1) || !B[i]) return; const g_ = this.jogo.gente(c), u = this.emUsoPor(c, i); if (u) return nao(u.n + ' está usando este barco', 'Espere ele voltar para o píer.'); let longe = false;
      if (uso) {
        const p = this.ocupadoB(j) || this.jangadaDe(j) && ['Desça para o píer antes']; if (p) return nao(...p); longe = M.temBarco(c) && (!j.jg || hypot(j.jg[0] - il.x, j.jg[1] - il.z - il.m.pier.z0) > this.raioP(c)); if (longe && !d.l) return nao('Ele está longe do píer', 'Traga para cá, ou abandone na janela do barco.');
        if (!longe && Object.values(c.bj || {}).some(v => v > 0)) return nao('Esvazie o baú dele antes', 'O que está lá dentro não vai junto.');
      }
      const inteiro = !uso || M.temBarco(c), g = longe ? {} : M.sobraB(N); if (!inteiro && !N.q && !N.pi) { g.madeira = max(0, (g.madeira || 0) - (M.TRONCOS >> 1)) + num(c.troncos); } for (const k in g) c.bau[k] = num(c.bau[k]) + g[k]; for (const k of Object.keys(N.e)) if (!k.startsWith('r_')) delete N.e[k]; this.voltaObra(c, N.e);
      if (uso) { this.largaLeme(j, 'O barco foi desmontado', ''); if (longe && j.jg) this.boiaBj(c, j.jg[0], j.jg[1]); }
      for (const o of g_) if (o.emp && o.emp.d === c.id) { if (o.emp.i === i) { devolve(o, null); this.jogo.contas.suja(o); } else if (o.emp.i > i) o.emp.i--; }
      B.splice(i, 1); if (!B.length) B.push({ n: 0, e: {}, p: {} }); if (!uso) { if ((c.bu | 0) > i) c.bu--; }
      else {
        c.bu = 0; delete c.jv; const V = B[0]; for (const k of M.NIVEIS) delete c.feitos[k]; if (V.n >= 1) { if (!V.q) poeJv(c, V.jv); delete V.jv; c.troncos = M.TRONCOS; c.amarrada = true; } else { c.troncos = 0; c.amarrada = false; j.jg = null; if (j.d) { j.d = [...j.d]; j.d[11] = -99; } }
      }
      muda(); this.jogo.conta(j); if (uso && B[0].n >= 1) this.noLugar(j, il, 1); manda(j, { t: 'nd', g, l: longe ? 1 : undefined }); return;
    }
    if (d.a === 'ub') {      // escolher qual usar
      if (uso) return; const p = N.n >= 1 && !N.q && this.presoN(j, il) || this.trocaB(c, i); if (p) return p[0] && nao(...p); this.noLugar(j, il); muda(); return;
    }
  },
  // o barco i passa a ser o que está em uso. Devolve o motivo de não dar ([] sem aviso), ou nada
  trocaB(c, i) {
    const B = c.barcos, N = B[i]; if (i === (c.bu | 0) && !c.emp || !N || !(N.n >= 1)) return []; if (N.q) return ['Este barco está quebrado', 'Conserte antes de usar.']; const u = this.emUsoPor(c, i); if (u) return [u.n + ' está usando este barco']; const q = cabeBj(c, N); if (q) return q;
    if (c.emp) { this.fimE(c); if (i === (c.bu | 0)) return null; } const V = ativo(c); if (!(V.n >= 1)) return ['Monte a jangada antes'];
    if (!V.q) { if (!M.temBarco(c)) { V.q = 1; delete V.jv; } else poeJv(V, c.jv); } poeJv(c, N.jv); delete N.jv; c.bu = i; inteiro_(c); return null;
  },
  // por que o barco em uso não pode ficar para trás agora: tem gente ou animal nele. Ou nada
  ocupadoB(j) { const nm = j.conta.feitos.nau ? 'navio' : 'jangada'; if (j.jg && [...this.js.values()].some(o => o.car === j.id)) return ['Tem gente ' + (nm === 'navio' ? 'no seu navio' : 'na sua jangada'), 'Espere descerem.']; if (this.gado.some(a => a.mas === j.conta.id || a.jan === j.id)) return ['Seus animais estão no outro barco', 'Leve eles para a ilha antes.']; return null; },
  // pegar o leme de um barco parado no píer, seu ou de quem mora junto (p: qual morador): ele passa a ser o que está em uso, e o outro volta para a vaga
  lemeParado(j, i, p_) {
    const c = j.conta, l = c.lugar, il = l && l.mar === this ? this.ils[l.i] : null; if (!il || !il.m || j.modo !== 0 || j.car) return; const b = this.parados(il).find(b => (p_ === undefined ? b.c === c : b.p === p_) && b.i === i); if (!b) return; const dx = j.x - b.x, dz = j.z - b.z, s = sin(b.yaw), q = cos(b.yaw); if (!M.noCasco(b.K, dx * q - dz * s, dx * s + dz * q, .4)) return;
    const p = this.ocupadoB(j) || (b.c === c ? this.trocaB(c, i) : this.pegaEmp(c, b.c, i)); if (p) return p[0] && manda(j, { t: 'av', a: p[0], b: p[1] || '' }); this.jogo.contas.suja(c); this.mudou(j, true); this.jogo.conta(j); this.noLugar(j, il, 0, 1); if (j.d) { this.poeTxt(j); j.mudou = true; }
  },
  // c passa a usar o barco i de D, que mora na mesma ilha
  pegaEmp(c, D, i) {
    const b = D.barcos[i]; if (b && b.q) return ['Este barco está quebrado', 'Conserte antes de usar.']; if (!b || !(b.n >= 1) || c.dc !== D.dc) return ['Este barco não pode ser usado agora']; if (!(c.barcos[c.bu | 0].n >= 1)) return ['Monte a sua jangada antes', 'Depois você pode usar os barcos de quem mora com você.']; const q = cabeBj(c, b); if (q) return q;
    if (c.emp) this.fimE(c); empresta(c, D, i); this.jogo.contas.suja(D); return null;
  },
  /* o empréstimo acaba: o barco volta para a vaga do dono, e a pessoa fica com o dela. Se estava em cima dele, o dela aparece no mesmo lugar, com ela no leme se era o caso */
  fimEmp(c, a, b) {
    if (c.emp.so) { if (c.j && c.j.mar === this) this.largaSolta(c.j); else this.fimE(c); return; }
    const D = this.jogo.contas.m.get(c.emp.d), j = c.j && c.j.mar === this ? c.j : null, R = j && (j.modo === 1 || (this.jangadaDe(j) || {}).k === j), leme = j && j.modo === 1; if (j) this.largaLeme(j, 'O barco voltou para o dono', ''); devolve(c, D); this.jogo.contas.suja(c); if (D) this.jogo.contas.suja(D); if (!j) return;
    this.mudou(j, true); this.jogo.conta(j); const l = c.lugar, il = l && l.mar === this ? this.ils[l.i] : null; if (R || !il) manda(j, { t: 'ub', x: r2(j.jg[0]), z: r2(j.jg[1]), y: j.d ? j.d[10] : 0, n: c.feitos.nau ? 1 : 0, s: 1, l: leme ? 1 : undefined }); else this.noLugar(j, il, 1); if (j.d) { this.poeTxt(j); j.mudou = true; } if (a) manda(j, { t: 'av', a, b: b || '' });
  },
  // a jangada que os piratas vencidos deixaram: é de quem pegar o leme primeiro, seja quem for. A pessoa já sai com ela dali, e o barco que ela usava volta para a vaga no píer; quando ela trocar, a jangada fica guardada no píer. As regras de onde ela entra estão em mundo.js (tomaEm)
  tomaJangada(j) {
    const c = j.conta, nao = (a, b = '') => manda(j, { t: 'av', a, b }); if (j.modo === 1) return; const il = this.ils.find(il => il.atq && il.atq.f === 6 && il.conta && hypot(j.x - il.atq.x, j.z - il.atq.z) < 8); if (!il) return; const A = il.atq;
    const v = M.tomaEm(c.barcos, nvC(c)); il.atq = null; this.xp(c, 40);
    if (!v) { this.da(j, M.JAN_P); this.mudou(j); return nao('Jangada desmontada', 'Os seus dois lugares no píer já estão ocupados por barcos melhores.'); }
    const V = c.barcos[v.i], uso = v.i === (c.bu | 0) && !c.emp, casa = c.lugar && c.lugar.mar === this ? this.ils[c.lugar.i] : null; this.voltaObra(c, V && V.e);
    c.barcos[v.i] = { n: M.JAN_NV, e: {}, p: { can1: 1 }, pi: 1 }; const oc = this.ocupadoB(j); let ja = uso && !oc; if (uso) { if (v.novo) c.bau.madeira += c.troncos | 0; delete c.jv; c.troncos = M.TRONCOS; c.amarrada = true; } else if (!oc && !this.trocaB(c, v.i)) ja = true; sincN(c);
    this.jogo.contas.suja(c); this.mudou(j, true); this.jogo.conta(j);
    if (ja) {      // sai do raso, com a proa para o mar, e a pessoa já está no leme
      const K = M.cascoDe(c.feitos); let d = A.d; const X = () => il.x + A.u * d, Z = () => il.z + A.w * d; while (d < A.d + 14 && this.alt(il.x + A.u * (d - K.c), il.z + A.w * (d - K.c)) > -.75) d += .5; const x = X(), z = Z(), y = atan2(A.u, A.w); j.jg = [x, z]; if (j.d) { j.d = [...j.d]; j.d[8] = r2(x); j.d[9] = r2(z); j.d[10] = r2(y); j.d[11] = 0; } manda(j, { t: 'ub', x: r2(x), z: r2(z), y, n: c.feitos.nau ? 1 : 0, s: 1, l: 1 });
    } else if (uso && casa && casa.m && casa.m.pier && !oc) this.noLugar(j, casa, 1);
    if (j.d) { this.poeTxt(j); j.mudou = true; } manda(j, { t: 'nn', n: M.JAN_NV, b: v.i, pi: 1 }); nao('A balsa dos piratas é sua!', uso && !v.novo ? 'Ela entrou no lugar da sua, que era mais fraca.' : ja ? 'Ela tem uma vaga guardada no seu píer.' : 'Ela está guardada no seu píer.' + (oc ? ' ' + oc[0] + '.' : ''));
  },
  // o navio que está na água afundou: ele espera conserto, e vai para a água o outro barco ou a jangada de reserva. Entra em naufraga (jangada.js)
  quebraN(c) { if (c.emp && c.emp.so) return void this.fimE(c, true); if (c.emp) { const D = this.jogo.contas.m.get(c.emp.d); devolve(c, D, true); if (D) { this.jogo.contas.suja(D); D.recados && !D.j && D.recados.push({ afundou: c.n, em: Date.now() }); } return; } const o = c.barcos[1 - (c.bu | 0)]; ativo(c).q = 1; delete c.jv; if (o && o.n >= 1 && !o.q) { c.bu = 1 - (c.bu | 0); if (o.jv !== undefined) c.jv = o.jv; delete o.jv; } c.troncos = M.TRONCOS; c.amarrada = true; for (const k of M.NIVEIS) delete c.feitos[k]; sincN(c); },
  // cais dos mestres: uma vez por segundo, o barco parado no píer ganha um pouco de vida
  cuidaBarcos() { for (const j of this.js.values()) { const c = j.conta; if (!(c.jv >= 0) || j.modo === 1 || !j.jg || c.tp % 4 || nvC(c) < M.PORTOS.mestre) continue; const l = c.lugar, il = l && l.mar === this && this.ils[l.i], mx = M.VIDAJ(c.feitos); if (!il || !il.m || hypot(j.jg[0] - il.x, j.jg[1] - il.z - il.m.pier.z0) > this.raioP(c)) continue; c.jv = min(mx, c.jv + Math.ceil(mx * .01)); if (c.jv >= mx) delete c.jv; manda(j, { t: 'jv', v: c.jv === undefined ? mx : c.jv, d: 0 }); } },
  /* tiro de canhão: a pessoa está em pé ao lado dele, no próprio navio ou no de quem é do grupo ou amigo. Gasta uma bala e uma pólvora da mochila dela ou do baú do navio. Cai no mar ou na terra (caiCanhao) */
  tiroCanhao(j, d) {
    const c = j.conta, ag = Date.now(), nao = (a, b = '') => manda(j, { t: 'av', a, b }), R = j.modo === 0 ? this.jangadaDe(j) : null, X = +d.x, Z = +d.z, i = d.k | 0; if (!R || !Number.isFinite(X) || !Number.isFinite(Z)) return; const D = R.k.conta, f = D.feitos, K = M.cascoDe(f); if (!K.nau || i < 0 || i >= (f.nc || 0)) return;
    if (R.k !== j && !this.jogo.noGrupo(c, D) && !this.jogo.contas.saoAmigos(c, D)) return nao('Este canhão é de ' + D.n, 'Só amigos e o grupo dele usam.');
    const [u, w] = K.can[i], s = sin(R.yaw), q = cos(R.yaw), x = R.jg[0] + u * q + w * s, z = R.jg[1] - u * s + w * q; if (hypot(j.x - x, j.z - z) > 3.4) return; const T_ = R.k.canT || (R.k.canT = []); if (ag < (T_[i] || 0)) return;
    if (this.seguro(j.x, j.z) || this.seguro(X, Z)) return nao('Área segura', 'Perto do Navio Mercante ninguém pode atacar ninguém.'); const L = hypot(X - x, Z - z); if (L < M.CANHAO.min - 1 || L > M.CANHAO.max + 3) return;
    if (K.can[i].length > 2) { const e = atan2(X - x, Z - z) - R.yaw - (u < 0 ? -1 : 1) * Math.PI / 2; if (Math.abs(atan2(sin(e), Math.cos(e))) > M.CANHAO.giro + .15) return; }      // o do porão só atira para o lado dele
    const G = M.CANHAO.gasta, bj = (R.k === j || this.jogo.noGrupo(c, D)) && D.bj || {};      // a munição do baú do barco é do dono e do grupo dele
    for (const k in G) if ((c.inv[k] || 0) + (bj[k] || 0) < G[k]) return nao('Falta ' + M.NOME_F[k][0], k === 'bala' ? 'Faça na forja, com barra de ferro.' : 'Faça na forja, com enxofre do Vulcão Negro.'); for (const k in G) { const v = min(G[k], c.inv[k] || 0); c.inv[k] -= v; if (v < G[k]) bj[k] -= G[k] - v; }
    T_[i] = ag + M.CANHAO.carga(f.nau) * 1000 - 150; const T = max(.75, L / M.CANHAO.v), fo = M.CANHAO.forca(f.nau); this.tiros.push({ x: X, z: Z, t: T, q: { a: M.CANHAO.raio }, d: M.CANHAO.d * fo, jan: M.CANHAO.jan * fo, tipo: 'canhao', de: j, dono: R.k, ex: x, ez: z });
    this.voaTiro('bomba', 0, x, z, X, Z, T, M.CANHAO.raio); const m = JSON.stringify({ t: 'ct', id: R.k.id, k: i, x: r2(X), z: r2(Z), q: j.id }); for (const o of this.js.values()) if (hypot(o.x - x, o.z - z) < 170) manda(o, m); this.jogo.contas.suja(c); this.jogo.contas.suja(D); this.mudou(j); if (R.k !== j) this.mudou(R.k);
  },
  podeCanhao(j, v) { const a = j.conta, b = v.conta; return v !== j && !this.seguro(v.x, v.z) && a.xp >= M.INICIANTE && b.xp >= M.INICIANTE && !(b.imu > Date.now()) && !this.jogo.noGrupo(a, b) && !this.jogo.contas.saoAmigos(a, b); },
  /* a casa de il pode levar tiro de j? De quem não é amigo nem do grupo, sem escudo, os dois fora da proteção de iniciante, e só com o dono no jogo: ninguém perde a casa dormindo */
  podeDerrubar(j, il) { const a = j.conta, b = il.conta; return !!b && b !== a && !!b.j && a.xp >= M.INICIANTE && b.xp >= M.INICIANTE && !(b.escudo > Date.now()) && !this.jogo.noGrupo(a, b) && !this.jogo.contas.saoAmigos(a, b); },
  // o que a bala pega em terra: bichos e piratas, animais, árvores e pedras, paredes. O que cai da árvore e da pedra fica no chão
  caiNaTerra(j, p) {
    const a = p.q.a, ag = Date.now(); for (const g of [...this.gado]) if (!g.jp && hypot(g.x - p.x, g.z - p.z) < a + .5 && this.podeCacar(j, g)) this.fereGado(j, g, Math.round(p.d * 1.5), p.x, p.z);
    for (const il of this.ils) {
      if (!il.m || hypot(il.x - p.x, il.z - p.z) > il.m.r * 1.9 + 6) continue; const X = p.x - il.x, Z = p.z - il.z; for (const e of [...il.ini]) if (il.ini.includes(e) && hypot(e.x - p.x, e.z - p.z) < a + (e.f.r || .5) + .4) this.fereBicho(j, il, e, Math.round(p.d * 2));
      const g = {}; for (const q of il.m.plantas) { const t = M.TIPOS[q.tipo], n = q.idx; if (t.mao || !(il.hp[n] > 0) || hypot(q.x - X, q.z - Z) > a + q.r || M.jovem(q, ag)) continue; il.hp[n] = max(0, il.hp[n] - 3); if (!il.hp[n]) { const v = M.voltaDe(t, !!il.conta); il.volta.set(n, v); this.marcaCorte(il, n, v); if (q.o && v === M.NUNCA) il.tocos = ag + 8000; const k = t.item === 'fibra' ? 'fibra' : t.item; g[k] = (g[k] || 0) + (t.pic ? 1 : 2); } this.quemVe(il.i, { t: 'n', i: il.i, n, h: il.hp[n], y: r2(atan2(q.x - X, q.z - Z)), q: j.id }); } if (Object.keys(g).length) this.soltaP(p.x, p.z, g, j.conta);
      this.canhaoNoMuro(j, il, X, Z, a);
      if (il.pc && il.pc.size && this.podeDerrubar(j, il)) { let bateu = false; for (const [k, q] of [...il.pc]) if (M.naBorda(q[0]) && !q[6] && il.pc.has(k) && M.ateBorda(X, Z, q[1], q[2], q[3]) < a) { bateu = true; this.batePeca(il, k, p.jan * 2); } if (bateu) this.atacou(j, il.conta); if (bateu && ag - (il.avC || 0) > 12000) { il.avC = ag; manda(il.conta.j, { t: 'av', a: 'Tiro de canhão na sua casa!', b: `${j.conta.n} está atirando. Defenda a ilha.`, al: 1 }); } }
    }
  },
  // a bala de canhão de um jogador caiu
  caiCanhao(p) {
    const j = p.de, ag = Date.now(), a = p.q.a; if (j.mar !== this) return;
    for (const v of [...this.js.values()]) { if (v.jg && v.d && v.d[11] > -90 && v !== p.dono && this.podeCanhao(j, v)) { const K = M.cascoDe(v.conta.feitos); if (hypot(v.jg[0] - p.x, v.jg[1] - p.z) < a + K.rb * .8) { this.atacou(j, v.conta); v.ferido = { por: j, em: ag }; this.gastaJ(v, p.jan * (v.conta.feitos.nh ? .66 : 1), j.conta.n); } } }
    for (const v of [...this.js.values()]) if (v.mar === this && hypot(v.x - p.x, v.z - p.z) < a + .35 && this.podeCanhao(j, v)) { this.atacou(j, v.conta); v.ferido = { por: j, em: ag }; if (v.arr) this.paraArrombar(v); this.fere(v, Math.round(p.d), 'jogador', { n: j.conta.n, y: r2(atan2(v.x - p.ex, v.z - p.ez)), p: 1.2 }); }
    this.caiNosPiratas(j, p); this.caiNaTerra(j, p); for (const e of [...this.mol.ini]) if (this.mol.ini.includes(e) && hypot(e.x - p.x, e.z - p.z) < a + (e.f.r || .5) + .4) this.fereBicho(j, this.mol, e, Math.round(p.d));
    if (this.cors) for (const o of [...this.cors]) if (o.f !== 5 && hypot(o.x - p.x, o.z - p.z) < a + 3.2) this.fereCasco(j, o, p.jan); for (const s of this.tub) if (hypot(s.x - p.x, s.z - p.z) < 9) { s.fuga = 9; const y = atan2(s.x - p.x, s.z - p.z); s.tx = s.x + sin(y) * 60; s.tz = s.z + cos(y) * 60; }
  }
};
module.exports = { Mar, sincN, poeF, codigoN, codigoB, CONSERTO_N, empresta, devolve, poeEb, religaEmp };
