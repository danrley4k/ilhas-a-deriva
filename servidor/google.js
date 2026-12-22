'use strict';
// Entrada com Google: confere o bilhete que o botão do Google entrega ao navegador.
// Não guardamos nome, e-mail nem foto; só um resumo do número da conta, para achar a mesma ilha na próxima vez.
const crypto = require('crypto');
const CHAVES = process.env.GOOGLE_CHAVES || 'https://www.googleapis.com/oauth2/v3/certs';
const EMISSOR = ['accounts.google.com', 'https://accounts.google.com'];
const parte = s => JSON.parse(Buffer.from(s, 'base64url').toString('utf8'));

class Google {
  constructor(id) { this.id = id || ''; this.m = new Map(); this.ate = 0; this.tentou = 0; this.indo = null; }
  // as chaves públicas do Google mudam de tempos em tempos; a resposta diz por quanto tempo valem
  busca() {
    return this.indo ||= (async () => {
      this.tentou = Date.now();
      const r = await fetch(CHAVES, { signal: AbortSignal.timeout(6000) }); if (!r.ok) throw new Error('chaves do Google: ' + r.status);
      const { keys } = await r.json(), m = new Map(); for (const k of keys) if (k.kty === 'RSA' && k.kid) m.set(k.kid, crypto.createPublicKey({ key: k, format: 'jwk' }));
      this.m = m; this.ate = Date.now() + Math.min(86400, Math.max(300, +(/max-age=(\d+)/.exec(r.headers.get('cache-control') || '') || [])[1] || 3600)) * 1000;
    })().finally(() => { this.indo = null; });
  }
  async chave(kid) {
    if (this.indo) await this.indo; else if (Date.now() > this.ate || (!this.m.has(kid) && Date.now() - this.tentou > 60e3)) await this.busca();
    return this.m.get(kid);
  }
  // devolve o resumo da conta, ou null se o bilhete não for do Google, não for deste jogo ou já tiver vencido
  async confere(t) {
    if (!this.id || typeof t !== 'string' || t.length > 3500) return null; const p = t.split('.'); if (p.length !== 3) return null;
    try {
      const cab = parte(p[0]), d = parte(p[1]), ag = Date.now() / 1000;
      if (cab.alg !== 'RS256' || typeof cab.kid !== 'string' || d.aud !== this.id || !EMISSOR.includes(d.iss) || typeof d.exp !== 'number' || d.exp < ag - 30 || typeof d.sub !== 'string' || !d.sub || d.sub.length > 255) return null;
      const k = await this.chave(cab.kid); if (!k || !crypto.verify('RSA-SHA256', Buffer.from(p[0] + '.' + p[1]), k, Buffer.from(p[2], 'base64url'))) return null;
      return crypto.createHash('sha256').update('google:' + d.sub).digest('hex');
    } catch (e) { console.error('entrada com Google', e.message); return null; }
  }
}
module.exports = { Google };
