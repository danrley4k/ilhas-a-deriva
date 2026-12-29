'use strict';
/* entrada com o Google pelo aplicativo (o APK, ramo godot). O Google não aceita o login dentro de aplicativo, então ele passa pelo navegador do celular:
   1. o aplicativo sorteia um segredo de 32 bytes e abre /app#<impressão (sha256) do segredo>;
   2. a página mostra o botão do Google e manda o bilhete para cá (POST /app/liga);
   3. o aplicativo pergunta em /app/ver?k=<impressão> e, quando está pronto, entra com o segredo (mensagem 'oi', campo ga).
   Só quem tem o segredo usa a entrada, uma vez, em até 10 minutos. Se a internet do aplicativo não for a mesma do navegador, ele também tem de mandar o código que a página mostrou (gc): sem isso, alguém poderia mandar o próprio link para outra pessoa e abrir a ilha dela.
   Nada disto é gravado em disco */
const crypto = require('crypto');
const VALE = 10 * 60e3, MAXE = 1000, POR_IP = 20, LETRAS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
const impr = s => crypto.createHash('sha256').update(s).digest('hex'), eK = k => typeof k === 'string' && /^[0-9a-f]{64}$/.test(k);
const codigo = () => Array.from({ length: 6 }, () => LETRAS[crypto.randomInt(LETRAS.length)]).join('');

class Aplicativo {
  constructor(google) { this.google = google; this.m = new Map(); this.ips = new Map(); }
  limpa(ag = Date.now()) { for (const [k, e] of this.m) if (e.ate < ag) this.m.delete(k); for (const [i, v] of this.ips) if (v.ate < ag) this.ips.delete(i); }
  // quantas vezes este endereço pediu nos últimos 10 minutos
  demais(ip) { const ag = Date.now(); let v = this.ips.get(ip); if (!v || v.ate < ag) this.ips.set(ip, v = { n: 0, ate: ag + VALE }); return ++v.n > POR_IP; }
  // a página entregou o bilhete do Google. Devolve [estado http, resposta]
  async liga(d, ip) {
    this.limpa(); if (this.demais(ip)) return [429, { e: 'muitas' }]; if (!d || !eK(d.k)) return [400, { e: 'link' }];
    if (this.m.has(d.k)) return [409, { e: 'usado' }]; if (this.m.size >= MAXE) return [503, { e: 'cheio' }];
    const g = await this.google.confere(d.g); if (!g) return [401, { e: 'google' }]; if (this.m.has(d.k)) return [409, { e: 'usado' }];
    const cod = codigo(); this.m.set(d.k, { g, ip, cod, ate: Date.now() + VALE, erros: 0 }); return [200, { ok: 1, cod }];
  }
  pronto(k) { const e = eK(k) && this.m.get(k); return !!e && e.ate > Date.now(); }
  // o aplicativo veio com o segredo. { g }: a conta do Google; { cod: 1 }: falta o código, ou está errado; null: não existe ou venceu
  pega(s, cod, ip) {
    if (typeof s !== 'string' || s.length < 32 || s.length > 128) return null; const k = impr(s), e = this.m.get(k); if (!e || e.ate < Date.now()) return null;
    if (e.ip !== ip && !e.certo) {
      if (typeof cod !== 'string' || !cod) return { cod: 1 };
      if (cod.trim().toUpperCase() !== e.cod) { if (++e.erros >= 5) { this.m.delete(k); return null; } return { cod: 1, erro: 1 }; }
      e.certo = true;      // quem está criando o personagem volta com o mesmo segredo, e não precisa digitar outra vez
    }
    return { g: e.g };
  }
  usa(s) { if (typeof s === 'string') this.m.delete(impr(s)); }
}
module.exports = { Aplicativo };
