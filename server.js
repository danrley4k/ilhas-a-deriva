'use strict';
// Servidor do Ilhas à Deriva: entrega a página do jogo e repassa a posição de cada jogador para quem está no mesmo mar.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto');
const { execSync } = require('child_process');
const { WebSocketServer } = require('ws');

const PORTA = +process.env.PORT || 3000, HOST = process.env.HOST || '127.0.0.1';
const VAGAS = 8;            // jogadores por mar
const MARES = 25;           // mares ao mesmo tempo
const POR_IP = 24;          // conexões por endereço
const TICK = 1000 / 15;     // envios por segundo para cada jogador
const ILHAS = ['mata', 'naufragio', 'gelo', 'vulcao'];
let versao = 'local'; try { versao = execSync('git rev-parse --short HEAD', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) {}

/* ── arquivos ── */
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png' };
const arquivos = new Map();
for (const f of fs.readdirSync(path.join(__dirname, 'public'))) {
  const b = fs.readFileSync(path.join(__dirname, 'public', f)), ext = path.extname(f);
  if (!TIPOS[ext]) continue;
  arquivos.set('/' + f, { b, gz: ext === '.png' ? null : zlib.gzipSync(b, { level: 9 }), tipo: TIPOS[ext], tag: '"' + crypto.createHash('sha1').update(b).digest('hex').slice(0, 16) + '"', fixo: ext !== '.html' });
}
arquivos.set('/', arquivos.get('/index.html'));

const servidor = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  if (url === '/saude') {
    const c = JSON.stringify({ ok: true, versao, jogadores: total, mares: mares.size, memoriaMB: Math.round(process.memoryUsage().rss / 1048576), ligadoMin: Math.round(process.uptime() / 60) });
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(c); return;
  }
  const a = arquivos.get(url);
  if (!a) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Não encontrado'); return; }
  const h = { 'content-type': a.tipo, etag: a.tag, 'cache-control': a.fixo ? 'public, max-age=86400' : 'no-cache', 'x-content-type-options': 'nosniff', 'referrer-policy': 'no-referrer', vary: 'accept-encoding' };
  if (req.headers['if-none-match'] === a.tag) { res.writeHead(304, h).end(); return; }
  const gz = a.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (gz) h['content-encoding'] = 'gzip';
  const c = gz ? a.gz : a.b; h['content-length'] = c.length;
  res.writeHead(200, h).end(req.method === 'HEAD' ? undefined : c);
});

/* ── mares e jogadores ── */
const mares = new Map(), porIp = new Map();
let total = 0, prox = 1;
const num = (v, a, b) => { v = Number(v); return Number.isFinite(v) ? Math.min(b, Math.max(a, v)) : null; };
const LIM = [[0, 1e13], [-500, 500], [-20, 80], [-500, 500], [-7, 7], [0, 20], [0, 2], [0, 1e9], [-500, 500], [-500, 500], [-7, 7], [-99, 30]];
// nada do que um jogador manda é repassado sem conferir
function confere(d) {
  if (!d || d.j !== 1 || !Array.isArray(d.p) || d.p.length !== 12) return null;
  const p = []; for (let i = 0; i < 12; i++) { const v = num(d.p[i], LIM[i][0], LIM[i][1]); if (v === null) return null; p.push(v); }
  const m = {}; if (d.m && typeof d.m === 'object') for (const k of ILHAS) { const v = num(d.m[k], 0, 600); if (v !== null && d.m[k] !== undefined && d.m[k] !== null) m[k] = v; }
  return { j: 1, p, n: String(d.n ?? '').replace(/[^\p{L}\p{N} _.-]/gu, '').trim().slice(0, 14), s: num(d.s, 0, 3) ?? 0, v: d.v ? 1 : 0, h: d.h ? 1 : 0, m };
}
function achaMar() {
  for (const m of mares.values()) if (m.js.size < VAGAS) return m;
  if (mares.size >= MARES) return null;
  let i = 1; while (mares.has(i)) i++;
  const m = { id: i, js: new Map() }; mares.set(i, m); return m;
}
const manda = (ws, o) => { if (ws.readyState === 1 && ws.bufferedAmount < 65536) ws.send(typeof o === 'string' ? o : JSON.stringify(o)); };

const wss = new WebSocketServer({ noServer: true, maxPayload: 2048, perMessageDeflate: false });
servidor.on('upgrade', (req, soq, cab) => {
  const nega = c => { soq.write(`HTTP/1.1 ${c}\r\nConnection: close\r\n\r\n`); soq.destroy(); };
  if ((req.url || '').split('?')[0] !== '/ws') return nega('404 Not Found');
  const o = req.headers.origin; try { if (o && new URL(o).host !== req.headers.host) return nega('403 Forbidden'); } catch (e) { return nega('403 Forbidden'); }
  const ip = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',').pop().trim();
  if ((porIp.get(ip) || 0) >= POR_IP) return nega('429 Too Many Requests');
  wss.handleUpgrade(req, soq, cab, ws => entra(ws, ip));
});
function entra(ws, ip) {
  const mar = achaMar(); if (!mar) { manda(ws, { t: 'cheio' }); ws.close(1013); return; }
  porIp.set(ip, (porIp.get(ip) || 0) + 1); total++;
  const us = new Set([...mar.js.values()].map(j => j.n)); let n = 0; while (us.has(n)) n++;
  const j = { id: 'j' + (prox++), n, ws, d: null, mudou: false, vivo: true, ficha: 40, visto: Date.now() };
  mar.js.set(j.id, j);
  manda(ws, { t: 'ola', id: j.id, n, mar: mar.id, l: [...mar.js.values()].filter(o => o !== j && o.d).map(o => [o.id, o.d]) });
  ws.on('pong', () => { j.vivo = true; });
  ws.on('message', (b, bin) => {
    const ag = Date.now(); j.ficha = Math.min(40, j.ficha + (ag - j.visto) * .03); j.visto = ag;      // até 30 mensagens por segundo
    if (--j.ficha < 0) { if (j.ficha < -300) ws.close(1008); return; }
    if (bin) return; let d; try { d = JSON.parse(b); } catch (e) { return; }
    if (d && Number.isFinite(d.q)) { manda(ws, { t: 'q', q: d.q }); return; }
    const c = confere(d); if (c) { j.d = c; j.mudou = true; }
  });
  ws.on('error', () => {});
  ws.on('close', () => {
    mar.js.delete(j.id); total--; const k = porIp.get(ip) - 1; if (k > 0) porIp.set(ip, k); else porIp.delete(ip);
    if (!mar.js.size) mares.delete(mar.id); else for (const o of mar.js.values()) manda(o.ws, { t: 'x', id: j.id });
  });
}
setInterval(() => {
  for (const mar of mares.values()) {
    const mud = []; for (const j of mar.js.values()) if (j.mudou) { mud.push([j.id, JSON.stringify([j.id, j.d])]); j.mudou = false; }
    if (!mud.length) continue;
    for (const j of mar.js.values()) { const l = mud.filter(x => x[0] !== j.id); if (l.length) manda(j.ws, '{"t":"s","l":[' + l.map(x => x[1]).join(',') + ']}'); }
  }
}, TICK);
setInterval(() => { for (const mar of mares.values()) for (const j of mar.js.values()) { if (!j.vivo) { j.ws.terminate(); continue; } j.vivo = false; try { j.ws.ping(); } catch (e) {} } }, 15000);

servidor.listen(PORTA, HOST, () => console.log(`Ilhas à Deriva ${versao} em http://${HOST}:${PORTA}`));
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => { for (const m of mares.values()) for (const j of m.js.values()) j.ws.close(1012); servidor.close(); setTimeout(() => process.exit(0), 400); });
