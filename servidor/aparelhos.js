'use strict';
/* como o jogo roda nos aparelhos. O gráfico vem em gr, e não em q: mensagem com q número é a medida da internet, em server.js. A página manda, de tempos em tempos, só três coisas: o modelo da placa de vídeo, o gráfico em uso (0 Leve, 1 Média, 2 Alta) e a média de quadros por segundo.
   Aqui elas são somadas por modelo e gráfico, em placas.json: { "modelo|gráfico": [quantas medidas, soma, pior, dia da última] }. Não entra apelido, conta, endereço nem hora: não dá para saber de quem é.
   Quedas: quando os quadros de alguém caem, vem também o que pesava naquela hora (tempo de cada parte, chamadas, triângulos, resolução, se era no mar ou em uma ilha, quantas pessoas perto), também sem dizer de quem é. Ficam as últimas MAXQ, em quedas.json, com o dia e a versão do jogo.
   Teclado: no celular, como a tela mudou de tamanho quando o teclado abriu e fechou (a tela piscava de preto em alguns aparelhos), com o navegador e o sistema. Ficam as últimas MAXT, em teclado.json, também sem dizer de quem é.
   Raio-x: em celular lento, quanto custa desenhar cada parte do mundo, medido pela própria página no carregamento (raioX, em jogo.js). Ficam os últimos MAXT, em raio.json.
   Só o dono vê a lista (Menu, Conta), e quem tem a chave de leitura (podeLer). MAXL: quantas linhas guarda; ESPERA: de quanto em quanto tempo aceita uma medida da mesma conexão */
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const MAXL = 300, ESPERA = 60e3, MAXQ = 150, ESPERAQ = 240e3, MAXT = 40, ESPERAT = 15e3;
/* a chave de leitura (26/12, pedida pelo dono): quem tem ela lê esta lista em GET /quedas, no cabeçalho x-chave, e mais nada. Aqui fica só a impressão (sha256) de 32 bytes sorteados: dela não se chega na chave. Para cancelar, apague a impressão; para trocar, ponha a de outra chave */
const LEITURA = '285ad4512ecbc8b313c882eb938c23e546206a3c86b29076ed976fa66d0e49be';
const podeLer = k => { if (!LEITURA || typeof k !== 'string' || k.length !== 64) return false; return crypto.timingSafeEqual(crypto.createHash('sha256').update(k).digest(), Buffer.from(LEITURA, 'hex')); };
const limpa = (s, n) => typeof s === 'string' ? s.replace(/[^\p{L}\p{N} ().,:;+/-]/gu, '').trim().slice(0, n) : '', le = (a, d) => { try { return JSON.parse(fs.readFileSync(a, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') console.error(path.basename(a), e.message); return d; } };
class Aparelhos {
  constructor(dir, versao = '') { this.arq = path.join(dir, 'placas.json'); this.arqQ = path.join(dir, 'quedas.json'); this.arqT = path.join(dir, 'teclado.json'); const tc = le(this.arqT, []); this.tc = Array.isArray(tc) ? tc.slice(-MAXT) : []; this.arqR = path.join(dir, 'raio.json'); const rx = le(this.arqR, []); this.rx = Array.isArray(rx) ? rx.slice(-MAXT) : []; this.versao = versao; this.sujo = false; const d = le(this.arq, {}), q = le(this.arqQ, []); this.q = Array.isArray(q) ? q.slice(-MAXQ) : []; this.l = new Map(Object.entries(d && typeof d === 'object' ? d : {}).filter(([, v]) => Array.isArray(v) && v.length === 4)); }
  recebe(j, d, ag = Date.now()) {
    if (ag - (j.apEm || 0) < ESPERA || typeof d.g !== 'string' || ![0, 1, 2].includes(d.gr) || !(d.f >= 1 && d.f <= 240)) return false; const g = d.g.replace(/[^\w ().+-]/g, '').trim().slice(0, 48); if (!g) return false; j.apEm = ag;
    const k = g + '|' + d.gr, f = Math.round(d.f), v = this.l.get(k) || [0, 0, 999, '']; if (!v[0] && this.l.size >= MAXL) return false;
    if (v[0] >= 5000) { v[1] = Math.round(v[1] / v[0] * 2500); v[0] = 2500; }      // as medidas novas continuam pesando
    v[0]++; v[1] += f; v[2] = Math.min(v[2], f); v[3] = new Date(ag).toISOString().slice(0, 10); this.l.set(k, v); this.sujo = true; return true;
  }
  // a versão da página que mediu: quem não recarregou continua na antiga. Página que não sabe a sua sai com ? depois da versão do servidor
  pag(d) { return limpa(d.v, 12) || this.versao + '?'; }
  // uma queda. n: os números, na ordem de quedaAp (jogo.js)
  queda(j, d, ag = Date.now()) {
    const g = limpa(d.g, 48); if (ag - (j.apQ || 0) < ESPERAQ || !g || ![0, 1, 2].includes(d.gr) || !Array.isArray(d.n) || d.n.length > 20 || !d.n.every(v => Number.isFinite(v) && Math.abs(v) < 1e5)) return false; j.apQ = ag;
    this.q.push([new Date(ag).toISOString().slice(0, 10), this.pag(d), g, d.gr, d.n.map(v => Math.round(v * 10) / 10), limpa(d.l, 24), limpa(d.c, 160), limpa(d.e, 260)]); if (this.q.length > MAXQ) this.q.shift(); this.sujo = true; return true;
  }
  // o que aconteceu com a tela em um abrir e fechar do teclado. x: linha do tempo, em milésimos; s: navegador e sistema
  teclado(j, d, ag = Date.now()) {
    const g = limpa(d.g, 48), x = limpa(d.x, 900); if (ag - (j.apT || 0) < ESPERAT || !g || !x || ![0, 1, 2].includes(d.gr)) return false; j.apT = ag;
    this.tc.push([new Date(ag).toISOString().slice(0, 10), this.versao, g, d.gr, limpa(d.s, 60), x]); if (this.tc.length > MAXT) this.tc.shift(); this.sujo = true; return true;
  }
  raio(j, d, ag = Date.now()) {
    const g = limpa(d.g, 48), x = limpa(d.x, 2200); if (ag - (j.apR || 0) < ESPERAT || !g || !x || ![0, 1, 2].includes(d.gr)) return false; j.apR = ag;
    this.rx.push([new Date(ag).toISOString().slice(0, 10), this.pag(d), g, d.gr, x]); if (this.rx.length > MAXT) this.rx.shift(); this.sujo = true; return true;
  }
  // [[modelo, gráfico, medidas, média, pior, dia], …], do mais lento para o mais rápido
  lista() { return [...this.l].map(([k, v]) => { const i = k.lastIndexOf('|'); return [k.slice(0, i), +k.slice(i + 1), v[0], Math.round(v[1] / v[0]), v[2], v[3]]; }).sort((a, b) => a[3] - b[3]); }
  grava() { if (!this.sujo) return; this.sujo = false; try { fs.writeFileSync(this.arq + '.novo', JSON.stringify(Object.fromEntries(this.l)), { mode: 0o600 }); fs.renameSync(this.arq + '.novo', this.arq); fs.writeFileSync(this.arqQ + '.novo', JSON.stringify(this.q), { mode: 0o600 }); fs.renameSync(this.arqQ + '.novo', this.arqQ); fs.writeFileSync(this.arqT + '.novo', JSON.stringify(this.tc), { mode: 0o600 }); fs.renameSync(this.arqT + '.novo', this.arqT); fs.writeFileSync(this.arqR + '.novo', JSON.stringify(this.rx), { mode: 0o600 }); fs.renameSync(this.arqR + '.novo', this.arqR); } catch (e) { console.error('não gravou placas.json', e.message); } }
}
module.exports = { Aparelhos, podeLer };
