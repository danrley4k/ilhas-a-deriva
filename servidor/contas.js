'use strict';
// Contas: a ilha, o baú e o progresso de cada jogador, gravados em disco (um arquivo por pessoa).
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const M = require('../public/mundo.js');
const { migra } = require('./eqbase.js'), morar = require('./morar.js');
const LIMV = [8, 8, 1024, 8, 8, 8];      // o terceiro junta corte (32) e chapéu (32): corte + 32 × chapéu
const LETRAS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codigo = n => Array.from(crypto.randomBytes(n), b => LETRAS[b & 31]).join('');
const resumo = s => crypto.createHash('sha256').update(s).digest('hex');
const vazio = () => Object.fromEntries(M.ITENS.map(k => [k, 0]));
const nomeLimpo = v => String(v ?? '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 14);

class Contas {
  constructor(dir) {
    this.dir = dir; this.m = new Map(); this.porG = new Map(); this.porNome = new Map(); this.sujas = new Set(); this.falhou = false;
    try { fs.mkdirSync(dir, { recursive: true }); fs.accessSync(dir, fs.constants.W_OK); } catch (e) { this.falhou = true; console.error('sem lugar para gravar em', dir, e.code, '- as ilhas só duram enquanto o servidor estiver ligado'); return; }
    for (const f of fs.readdirSync(dir)) if (/^[A-Z2-9]{8}\.json$/.test(f)) try { const c = JSON.parse(fs.readFileSync(path.join(dir, f), 'utf8')); this.m.set(c.id, this.completa(c)); if (c.g) this.porG.set(c.g, c); } catch (e) { console.error('conta ilegível', f); }
    morar.religa(this.m);      // quem mora na ilha de outro
    require('./nau.js').religaEmp(this.m);      // quem está com o barco de outro morador
    // se dois já usavam o mesmo apelido, fica com quem chegou primeiro; o outro escolhe um novo ao entrar
    for (const c of [...this.m.values()].sort((a, b) => a.criada - b.criada)) { const k = chaveNome(c.n); if (nomeVale(c.n) && !this.porNome.has(k)) this.porNome.set(k, c); }
  }
  completa(c) {
    if (c.esA === undefined) c.escudo = 0; else c.esA = 0;      // o escudo das ilhas saiu do jogo em 31/12 (servidor/defesa.js)
    c.inv = { ...vazio(), ...c.inv }; c.bau = { ...vazio(), ...c.bau }; c.feitos = c.feitos || {}; c.cortes = c.cortes || {}; c.recados = c.recados || []; c.cria = c.cria || {}; c.dn = c.dn || {}; c.qb = c.qb || []; if (c.lp) { for (const k in c.lp) if (c.bau && c.bau[k] !== undefined) c.bau[k] += c.lp[k]; delete c.lp; } c.hs = c.hs || []; c.am = c.am || {}; c.ped = c.ped || []; c.nao = c.nao || {}; c.casa = Array.isArray(c.casa) ? c.casa : []; c.gado = Array.isArray(c.gado) ? c.gado : []; c.nav = Array.isArray(c.nav) ? c.nav : []; c.bj = { ...vazio(), ...c.bj }; if (c.amarrada) c.troncos = M.TRONCOS; c.fl = Math.max(0, Math.min(M.FLECHA.max, c.fl | 0)); c.corpo = c.corpo || { v: maxV(c), f: 90, s: 90 };      // casa: peças; bp: lugar do baú (sem = o de fábrica, 0 = guardado)
    // o jogo agora começa do zero: sem ferramentas, sem bancada e sem baú. Quem já tinha jogado antes disso continua com tudo o que vinha de fábrica
    if (!c.zero) { c.zero = 1; if (c.xp > 0 || c.troncos > 0 || M.ITENS.some(k => c.inv[k] + c.bau[k] > 0) || Object.keys(c.feitos).length) c.feitos.machado = c.feitos.picareta = c.feitos.mesa = 1; else c.bp = 0; }
    // a cabana pronta saiu do jogo: o material volta para o baú, e a vida extra agora vem da casa construída por peças
    // 26/12: os raros saíram de c.raros e viraram itens. Vão para o baú de quem mora sozinho; de quem divide a ilha, para a mochila, porque o baú é de todos
    if (c.raros) { const l = Object.keys(c.raros).filter(k => M.RAROS[k] && c.raros[k] > 0), so = !c.mora && !(c.mor && c.mor.length), de = so ? c.bau : c.inv; for (const k of l) de['r_' + k] = (de['r_' + k] || 0) + c.raros[k]; if (l.length) c.recados.push({ rar: so ? 1 : 2, em: Date.now() }); delete c.raros; }
    if (c.feitos.cabana) { delete c.feitos.cabana; c.bau.madeira += 14; c.bau.fibra += 8; c.recados.push({ cab: 1, em: Date.now() }); }
    // o cercado saiu do jogo (24/12): o material volta para o baú e os animais ficam soltos na ilha
    if (c.feitos.cercado) { for (const k of ['cercado', 'cercado2']) if (c.feitos[k]) { delete c.feitos[k]; const q = M.OBRAS[k].c; for (const i in q) c.bau[i] += q[i]; } delete c.cq; if (c.mv) delete c.mv.cercado; c.recados.push({ cer: 1, em: Date.now() }); }
    // o celeiro de peças saiu do jogo (24/12): tudo o que foi gasto nele volta para o baú
    { const l = c.casa.filter(M.ehCel), q = c.qb.filter(M.ehCel), v = {}; if (l.length || q.length) { for (const p of [...l, ...q]) { const o = M.custoPeca(p[0], M.CELEIRO); for (const i in o) { c.bau[i] += o[i]; v[i] = (v[i] || 0) + o[i]; } } c.casa = c.casa.filter(p => !M.ehCel(p)); c.qb = c.qb.filter(p => !M.ehCel(p)); c.dn = {}; c.recados.push({ cel: v, em: Date.now() }); } delete c.feitos.celeiro; }
    require('./tutor.js').comeca(c);
    // a corda deixou de ser equipamento e virou item (30/12)
    { const tira = l => { if (!Array.isArray(l)) return 0; let n = 0; for (let i = l.length - 1; i >= 0; i--) if (l[i] && l[i].k === 'corda') { l.splice(i, 1); n++; } return n; }, e = tira(c.eq), b = tira(c.be); if (e) c.inv.corda += e; else if (!Array.isArray(c.eq) && c.feitos.corda) c.inv.corda++; if (b) c.bau.corda += b; }
    migra(c);      // equipamento: c.eq e c.be
    require('./nau.js').sincN(c);
    c.mv = c.mv && typeof c.mv === 'object' ? c.mv : {};
    // bancadas e forjas acima do limite (por uns minutos, em 26/12, ele foi 5): saem, e o material, o que estava na fila e o que ficou pronto voltam para o baú
    if (Array.isArray(c.co) && c.bau) { const n = {}, da = (o, q = 1) => { for (const k in o) c.bau[k] = (c.bau[k] || 0) + o[k] * q; }; c.co = c.co.filter(o => { const T = M.COISAS[o.k]; if (!T || !T.de || (n[o.k] = (n[o.k] || 0) + 1) < M.OFMAX) return true; da(T.c); const f = c.of && c.of[o.id]; if (f) { da(f.p); for (const [k, q] of f.l) da(M.OFICINA[T.of].R[k].c, q); delete c.of[o.id]; } const g = c.fgs && c.fgs[o.id]; if (g) { da(g.p); for (const [k, q] of g.l) da({ [k]: q }); delete c.fgs[o.id]; } return false; }); }
    // a forja ganhou lugar próprio (25/12): a que já existe continua onde estava, encostada na bancada
    if (c.feitos.forja && !c.mv.forja) { const [x, z, r] = M.lugarDe(c.mv, 'mesa'); c.mv.forja = [Math.round((x + 1.62 * Math.cos(r)) * 100) / 100, Math.round((z - 1.62 * Math.sin(r)) * 100) / 100, r]; }
    if (c.alt !== 2) { M.subeCasa(c.casa); M.subeCasa(c.qb); c.alt = 2; }      // paredes mais altas
    if (!c.pln) { if (c.casa.length && M.MOLDES[c.molde]) M.desceCasa(M.grande(c.molde, c.tam | 0), c.casa, c.qb); c.pln = 1; }      // a ilha ficou plana (30/12)
    if (c.casa.length && M.MOLDES[c.molde]) M.assentaCasa(M.grande(c.molde, c.tam | 0), c.casa);      // a ilha cresceu: o chão perto da praia antiga subiu
    if (c.hv !== M.HV) { const antes = { cenoura: 420, batata: 600, milho: 480, mandioca: 900, melancia: 780, algodao: 1200, abobora: 1800 }, ag = Date.now(); for (const o of c.co || []) if (o.p && antes[o.p]) { const T = antes[o.p]; o.g = Math.min(T, o.g + (ag - o.t) / 1000 * (o.w ? 1 : .5) * (M.COISAS[o.k] && M.COISAS[o.k].rap || 1)) / T * M.PLANTA[o.p].T; o.t = ag; } c.hv = M.HV; }
    // o canteiro de madeira saiu do jogo (25/12): vira terra arada no mesmo lugar, com a planta que estava nele, e a madeira e a fibra voltam para o baú
    { const l = (c.co || []).filter(o => o.k === 'canteiro'), ag = Date.now(); if (l.length) { for (const o of l) { if (o.p && M.PLANTA[o.p]) { o.g = Math.min(M.PLANTA[o.p].T, (o.g || 0) + (ag - o.t) / 1000 * (o.w ? 1 : .5) * 1.2); o.t = ag; } o.k = 'arado'; } const v = { madeira: 4 * l.length, fibra: 3 * l.length }; for (const k in v) c.bau[k] += v[k]; c.recados.push({ hor: v, em: ag }); } }
    for (const d in c.mi || {}) { const q = c.mi[d]; if (q && q.t === 'f' && q.a === 'metal') { q.a = 'barra'; q.m = d === 'd' ? 20 : 6; q.n = Math.min(q.m, q.n || 0); } }      // o minério agora vira barra
    { const mc = M.mapaCasa(c.casa); if (M.temLar(mc)) c.feitos.lar = 1; else delete c.feitos.lar; } if (M.currais(c.co).l.length) c.feitos.curral = 1; else delete c.feitos.curral;
    morar.prepara(c); c.lugar = null; c.volta = null; c.j = null; c.gr = null; c.cg = []; c.poder = this.poder(c); return c;
  }
  cria(nome) {
    let id; do id = codigo(8); while (this.m.has(id)); const ch = codigo(16), ag = Date.now();
    const c = this.completa({ id, h: resumo(ch), n: '', criada: ag, visto: ag, molde: crypto.randomInt(M.N_CASAS), troncos: 0, amarrada: false, xp: 0, saques: 0, mortes: 0, escudo: 0, zero: 1, bp: 0 });
    this.m.set(id, c); this.nomeia(c, nomeLimpo(nome)); return [c, this.escreve(id, ch)];
  }
  // visual: [pele, cabelo, corte, camisa, calça, lenço], cada um até o tamanho da lista de cores do jogo (VLIM, em jogo.js)
  visual(c, v) { if (!Array.isArray(v) || v.length !== LIMV.length || !v.every((x, i) => Number.isInteger(x) && x >= 0 && x < LIMV[i])) return false; if (c.vis && c.vis.every((x, i) => x === v[i])) return false; c.vis = [...v]; this.suja(c); return true; }
  // personagem: 0 homem, 1 mulher
  personagem(c, v) { v = v ? 1 : 0; if ((c.fem || 0) === v) return false; c.fem = v; this.suja(c); return true; }
  escreve(id, ch) { return id + '-' + ch.match(/.{4}/g).join('-'); }
  // quem entra pelo Google em outro aparelho recebe um código próprio para ele; valem os 8 últimos e o original
  novaChave(c) { const ch = codigo(16); c.hs.push(resumo(ch)); if (c.hs.length > 8) c.hs.shift(); this.suja(c); return this.escreve(c.id, ch); }
  livre(n, c) { const d = this.porNome.get(chaveNome(n)); return !d || d === c; }
  nomeia(c, n) { const v = chaveNome(c.n); if (this.porNome.get(v) === c) this.porNome.delete(v); c.n = n; this.porNome.set(chaveNome(n), c); this.suja(c); }
  doNome(n) { return this.porNome.get(chaveNome(n)) || null; }
  // amizade vale para os dois lados: só existe depois que um pede na ilha do outro e o outro aceita
  saoAmigos(a, b) { return !!(a.am[b.id] && b.am[a.id]); }
  amiga(a, b) { const ag = Date.now(); a.am[b.id] = ag; b.am[a.id] = ag; for (const [x, y] of [[a, b], [b, a]]) { x.ped = x.ped.filter(i => i !== y.id); delete x.nao[y.id]; this.suja(x); } }
  desfaz(a, b) { delete a.am[b.id]; delete b.am[a.id]; this.suja(a); this.suja(b); }
  // código do link de convite: vale 7 dias e serve só para entrar no mesmo mar
  convite(c) { const ag = Date.now(); if (!c.cv || c.cv.ate < ag + 864e5) { c.cv = { k: codigo(8), ate: ag + 7 * 864e5 }; this.suja(c); } return c.cv.k; }
  // até 3 apelidos parecidos que ainda estão livres
  sugere(n) { const b = nomeLimpo(n).slice(0, 11), l = []; if (chaveNome(b).length < 2) return l; for (const s of ['BR', '2', 'Pro', ...Array.from({ length: 20 }, () => String(crypto.randomInt(10, 999)))]) { const v = (b + (/^\D/.test(s) || /\d$/.test(b) ? '_' : '') + s).slice(0, 14); if (this.livre(v) && !l.includes(v)) l.push(v); if (l.length === 3) break; } return l; }
  liga(c, g) { c.g = g; this.porG.set(g, c); this.suja(c); }
  acha(cred) {
    const t = String(cred || '').toUpperCase().replace(/[^A-Z0-9]/g, ''); if (t.length !== 24) return null;
    const c = this.m.get(t.slice(0, 8)); if (!c) return null; const a = Buffer.from(resumo(t.slice(8))); return [c.h, ...c.hs].some(h => { const b = Buffer.from(h); return a.length === b.length && crypto.timingSafeEqual(a, b); }) ? c : null;
  }
  // uma cópia por dia de todas as contas, guardando as 7 últimas
  copia() {
    const d = path.join(this.dir, 'copias'), f = path.join(d, new Date().toISOString().slice(0, 10) + '.json.gz'); fs.mkdirSync(d, { recursive: true }); if (fs.existsSync(f)) return;
    fs.writeFileSync(f + '.novo', require('zlib').gzipSync(JSON.stringify([...this.m.values()].map(morar.limpa)))); fs.renameSync(f + '.novo', f);
    const l = fs.readdirSync(d).filter(n => n.endsWith('.json.gz')).sort(); for (const n of l.slice(0, -7)) fs.unlinkSync(path.join(d, n));
  }
  poder(c) { let p = (c.troncos >= M.TRONCOS && c.amarrada ? 5 : 0) ; const B = c.barcos || [], mj = Math.max(0, ...B.map(b => b.n)); for (const b of B) p += Math.max(0, b.n - 4) * 6 + Object.keys(b.p || {}).length * 8; for (const k in M.OBRAS) { const i = M.NIVEIS.indexOf(k); if (i < 0 ? c.feitos[k] : c.feitos[k] || mj >= i + 2) p += M.OBRAS[k].p; } if (c.feitos.lar) p += 15; return p + Math.min(40, (c.saques || 0) * 2); }
  suja(c) { c.poder = this.poder(c); this.sujas.add(c); if (c._h) this.sujas.add(c._h); }      // quem mora na ilha de outro mexe nas duas contas
  grava() {
    for (const c of this.sujas) {
      const d = morar.limpa(c), f = path.join(this.dir, c.id + '.json');
      try { fs.writeFileSync(f + '.novo', JSON.stringify(d)); fs.renameSync(f + '.novo', f); } catch (e) { this.falhou = true; console.error('não gravou', c.id, e.code); continue; }
      this.falhou = false;
      this.sujas.delete(c);
    }
  }
}
Object.assign(Contas.prototype, require('./teste.js').Contas);
// "CR7", "cr7" e "C.R 7" contam como o mesmo apelido
const chaveNome = n => String(n || '').normalize('NFKD').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
// apelido é obrigatório; "Náufrago 12" era dado sozinho a quem deixava em branco
const nomeVale = n => chaveNome(n).length >= 2 && !/^Náufrago \d+$/.test(n);
const maxV = c => M.vidaMax(c.feitos);        // corpo: v vida, f fome, s sede
const bauDe = c => c.bp === 0 ? null : c.bp || M.BAU;
const mascara = c => { let f = 0; for (const k in M.OBRAS) if (M.OBRAS[k].m && c.feitos[k]) f |= M.OBRAS[k].m; return f; };
const carga = c => M.ITENS.reduce((s, k) => s + c.inv[k], 0), cabe = (c, k) => M.cabeMais(c.inv, k, M.quadrados(c.feitos), c.feitos);      // cabe: quantos deste item ainda entram na mochila
const corDe = c => [...c.id].reduce((s, l) => s + l.charCodeAt(0), 0) % 4;   // cor da roupa e da vela
module.exports = { Contas, chaveNome, corDe, vazio, nomeLimpo, nomeVale, mascara, carga, cabe, bauDe, maxV };
