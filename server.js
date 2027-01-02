'use strict';
// Servidor do Ilhas à Deriva: entrega a página, guarda a ilha de cada jogador e decide tudo que acontece nos mares.
const http = require('http'), fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto');
const { execSync } = require('child_process');
const { WebSocketServer } = require('ws');
const M = require('./public/mundo.js');
const { ranking } = require('./servidor/ranking.js'), { historico, soNovas } = require('./servidor/atualizacoes.js');
const { Contas, chaveNome, nomeLimpo, nomeVale, corDe, mascara } = require('./servidor/contas.js'), { Jogo } = require('./servidor/jogo.js'), { manda } = require('./servidor/mar.js'), { Google } = require('./servidor/google.js'), { Aplicativo } = require('./servidor/aplicativo.js'), { Porta } = require('./servidor/porta.js'), { Aparelhos, podeLer } = require('./servidor/aparelhos.js');

const PORTA = +process.env.PORT || 3000, HOST = process.env.HOST || '127.0.0.1';
// onde as ilhas ficam gravadas; /dev/shm resiste a atualizações do jogo, mas não a desligar a máquina
const PROVISORIO = '/dev/shm/ilhas', gravavel = d => { try { fs.mkdirSync(d, { recursive: true, mode: 0o700 }); fs.accessSync(d, fs.constants.W_OK); return true; } catch (e) { return false; } };
const DADOS = process.env.DADOS || process.env.STATE_DIRECTORY || [path.join(__dirname, 'dados'), PROVISORIO].find(gravavel) || PROVISORIO;
const PROTOCOLO = 74;                                  // muda quando a página antiga deixa de funcionar com o servidor novo
const POR_IP = +process.env.POR_IP || 24;             // conexões por endereço
const NOVAS_POR_IP = +process.env.NOVAS_POR_IP || 12; // ilhas novas por endereço, por hora
// número do jogo no Google; é público (aparece na página), não é senha. Vazio = botão do Google desligado
const GOOGLE_ID = process.env.GOOGLE_ID ?? require('./servidor/config.json').googleId;
const PARADO = 8 * 60e3;                              // sai do mar quem fica este tempo sem se mexer
let versao = 'local'; try { versao = execSync('git rev-parse --short HEAD', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) {}

/* ── arquivos ── */
const TIPOS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.pac': 'application/octet-stream', '.webp': 'image/webp' };
const arquivos = new Map();
for (const f of fs.readdirSync(path.join(__dirname, 'public'))) {
  const ext = path.extname(f); if (TIPOS[ext]) guarda(f, fs.readFileSync(path.join(__dirname, 'public', f)));
}
// as fotos da Ajuda (public/ajuda, feitas por ajudafotos.js)
const FOTOS = path.join(__dirname, 'public', 'ajuda'); if (fs.existsSync(FOTOS)) for (const f of fs.readdirSync(FOTOS)) if (f.endsWith('.webp')) guarda('ajuda/' + f, fs.readFileSync(path.join(FOTOS, f)));
function guarda(f, b) {
  const ext = path.extname(f);
  // só o motor 3D fica guardado no navegador sem perguntar; o resto é conferido a cada visita
  arquivos.set('/' + f, { b, gz: ext === '.png' || ext === '.woff2' || ext === '.pac' || ext === '.webp' ? null : zlib.gzipSync(b, { level: 9 }), tipo: TIPOS[ext], tag: '"' + crypto.createHash('sha1').update(b).digest('hex').slice(0, 16) + '"', fixo: f === 'three.min.js' || ext === '.png' || ext === '.pac' });
}
arquivos.set('/', arquivos.get('/index.html')); arquivos.set('/privacidade', arquivos.get('/privacidade.html')); arquivos.set('/app', arquivos.get('/app.html'));
// PAGINA: muda quando a página muda; quem ficou com a antiga aberta é convidado a recarregar
const PAGINA = crypto.createHash('sha1').update(['/index.html', '/jogo.js', '/navio.js', '/horta.js', '/muralha.js', '/curral.js', '/monstros.js', '/caverna.js', '/amigos.js', '/aves.js', '/som.js', '/mundo.js', '/ajuda.js'].map(f => arquivos.get(f).tag).join()).digest('hex').slice(0, 10);
guarda('config.js', Buffer.from('window.GOOGLE_ID=' + JSON.stringify(GOOGLE_ID || '') + ';window.PAGINA=' + JSON.stringify(PAGINA) + ';'));
/* novidades.json: { id, t: [frases curtas] }. Quem publica troca o id e as frases; cada jogador vê uma vez. É lido do disco também na hora de desligar, quando os arquivos novos já chegaram */
const leNovidades = () => { try { const n = JSON.parse(fs.readFileSync(path.join(__dirname, 'novidades.json'), 'utf8')); return { id: String(n.id || ''), t: (Array.isArray(n.t) ? n.t : []).slice(0, 6).map(v => String(v).slice(0, 90)), r: n.r ? 1 : undefined }; } catch (e) { return { id: '', t: [] }; } }, NOV = leNovidades();

// proximas.json: o que vem por aí, na ordem. [{ n: nome, d: o que é, f: 1 se já está sendo feito }]. Quem publica tira da lista o que acabou de chegar
const PROX = (() => { try { const l = JSON.parse(fs.readFileSync(path.join(__dirname, 'proximas.json'), 'utf8')); return JSON.stringify(l.slice(0, 20).map(p => ({ n: String(p.n).slice(0, 60), d: String(p.d || '').slice(0, 160), f: p.f ? 1 : 0 }))); } catch (e) { return '[]'; } })();
const HIST = historico(DADOS, NOV, versao); NOV.t = soNovas(NOV.t);
require('./servidor/raros.js').abre(DADOS);
const contas = new Contas(DADOS), jogo = new Jogo(contas), google = new Google(GOOGLE_ID), aplicativo = new Aplicativo(google), porta = new Porta(DADOS, contas), porIp = new Map(), novas = new Map(); jogo.dono = porta.dono;
require('./servidor/pedidos.js').pedidos(contas, porta.dono); const aparelhos = new Aparelhos(DADOS, versao);
let total = 0, prox = 1, gastoMs = 0, desde = Date.now();

const servidor = http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/app/liga') { ligaApp(req, res); return; }
  if (req.method !== 'GET' && req.method !== 'HEAD') { res.writeHead(405).end(); return; }
  if (url === '/saude') {
    const c = JSON.stringify({ ok: true, versao, jogadores: jogo.jogadores, mares: jogo.mares.size, ilhas: contas.m.size, grava: contas.falhou ? 'com erro' : DADOS === PROVISORIO ? 'provisório' : 'ok', google: GOOGLE_ID ? 'ligado' : 'desligado', app: GOOGLE_ID ? 1 : 0, aberto: !porta.fechado, ajuste: ((contas.m.get(porta.dono) || {}).ord || []).slice(-1)[0], barcoDono: ((contas.m.get(porta.dono) || {}).barcos || []).map(b => b.n).join('+') || undefined, dono: porta.dono ? 'ok' : 'não achado', memoriaMB: Math.round(process.memoryUsage().rss / 1048576), usoCpu: Math.round(gastoMs / Math.max(1, Date.now() - desde) * 1000) / 10 + '%', ligadoMin: Math.round(process.uptime() / 60) });
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(c); return;
  }
  if (url === '/proximas') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }).end(PROX); return; }
  if (url === '/atualizacoes') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }).end(HIST); return; }
  if (url === '/quedas') { const pode = req.method === 'GET' && podeLer(req.headers['x-chave']); res.writeHead(pode ? 200 : 404, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }).end(pode ? JSON.stringify({ medidas: aparelhos.lista(), quedas: aparelhos.q, teclado: aparelhos.tc, raio: aparelhos.rx }) : '{}'); return; }      // só com a chave de leitura
  if (url === '/copia') {                               // a cópia das ilhas: só com o bilhete que o painel do dono acabou de pedir (servidor/copia.js)
    const cp = require('./servidor/copia.js'); if (req.method !== 'GET' || !cp.usa(req.headers['x-copia'], porta.dono)) { res.writeHead(404, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end('{}'); return; }
    let b; try { b = cp.pacote(contas, DADOS, versao); } catch (e) { console.error('cópia', e.message); res.writeHead(500, { 'cache-control': 'no-store' }).end(); return; }
    res.writeHead(200, { 'content-type': 'application/gzip', 'content-length': b.length, 'cache-control': 'no-store', 'x-content-type-options': 'nosniff', 'x-ilhas': contas.m.size }).end(b); return;
  }
  if (url === '/ranking') { res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' }).end(ranking(contas, jogo)); return; }
  if (url === '/nome') {                                // o apelido está livre?
    let n = ''; try { n = nomeLimpo(new URL(req.url, 'http://x').searchParams.get('n')); } catch (e) {} const vale = nomeVale(n), livre = vale && contas.livre(n);
    res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ n, vale, livre, s: vale && !livre ? contas.sugere(n) : [] })); return;
  }
  if (url === '/app/ver') { let k = ''; try { k = new URL(req.url, 'http://x').searchParams.get('k'); } catch (e) {} res.writeHead(200, { 'content-type': 'application/json', 'cache-control': 'no-store' }).end(JSON.stringify({ ok: aplicativo.pronto(k) ? 1 : 0 })); return; }
  const a = arquivos.get(url);
  if (!a) { res.writeHead(404, { 'content-type': 'text/plain; charset=utf-8' }).end('Não encontrado'); return; }
  const h = { 'content-type': a.tipo, etag: a.tag, 'cache-control': a.fixo ? 'public, max-age=86400' : 'no-cache', 'x-content-type-options': 'nosniff', 'referrer-policy': 'strict-origin-when-cross-origin', vary: 'accept-encoding' };
  const pf = a.tipo.startsWith('text/html') && /(?:^|;\s*)ilhas_perfil=1/.test(req.headers.cookie || ''); if (pf) h['document-policy'] = 'js-profiling';      // celular lento: deixa a página ver quais funções dela mais gastam (perfilX, em jogo.js)
  if (!pf && req.headers['if-none-match'] === a.tag) { res.writeHead(304, h).end(); return; }
  const gz = a.gz && /\bgzip\b/.test(req.headers['accept-encoding'] || '');
  if (gz) h['content-encoding'] = 'gzip';
  const c = gz ? a.gz : a.b; h['content-length'] = c.length;
  res.writeHead(200, h).end(req.method === 'HEAD' ? undefined : c);
});

/* ── posição: nada do que um jogador manda é repassado sem conferir ── */
// p: [relógio, x, y, z, direção, velocidade, modo (0 a pé, 1 jangada, 2 nadando), golpes, jangada x, z, direção, velocidade (-99 = não tem)]
const LIM = [[0, 1e13], [-M.MAR, M.MAR], [-20, 80], [-M.MAR, M.MAR], [-7, 7], [0, 20], [0, 3], [0, 1e9], [-M.MAR, M.MAR], [-M.MAR, M.MAR], [-7, 7], [-99, 30]];
// quantos metros por segundo dá para andar em cada modo, com folga para a internet oscilar. TESTE_VEL só serve para os robôs de teste
const VEL = +process.env.TESTE_VEL || 1;
const ritmo = (j, modo, x, z) => { const f = j.conta.feitos; const l = j.conta.lugar, il = f.cais4 && l && l.mar === j.mar && l.mar.ils[l.i], pt = il && il.m && M.porto(M.nvCais(mascara(j.conta))), porto = pt && Math.hypot(x - il.x, z - il.z - il.m.pier.z0) < pt[0] + 30 ? f.nau ? pt[1] : M.PORTO_J : 1; if (modo === 3) return VEL * M.VOO.v * 1.3; return VEL * (modo === 1 && j.mar.alt(x, z) < .5 ? porto * (f.nau ? M.VELN(f.nau) * (f.ve ? M.ESPV : 1) * 1.12 : M.VELJ(f, 1)) * 1.2 : modo === 2 ? M.ANDA.nadaR * 1.3 : M.ANDA.corre * 1.35 * M.corrida(f)); };
function posicao(j, d) {
  if (j.graca && d.e === j.ep) { j.graca = 0; j.imune = Math.max(j.imune || 0, Date.now() + 8000); }      // voltou de uma atualização: 8 segundos sem levar dano, contados de quando a tela dela abriu
  if (d.e !== j.ep || !Array.isArray(d.p) || d.p.length !== 12) return;
  const p = []; for (let i = 0; i < 12; i++) { const v = d.p[i]; if (typeof v !== 'number' || !Number.isFinite(v)) return; p.push(Math.min(LIM[i][1], Math.max(LIM[i][0], v))); }
  const ag = Date.now(), c = j.conta, tem = M.temBarco(c);
  if (j.pl) j.mar.pilota(j, d.n, p[0], ag, ritmo); if (j.pil && p[6] === 1) j.mar.largaLeme(j, c.n + ' pegou o leme', '');      // conduzindo o barco de alguém do grupo (servidor/leme.js)
  const car = Array.isArray(d.c) && Math.round(p[6]) !== 1 ? j.mar.carona(j, d.c) : null; if (car) { p[1] = car.x; p[3] = car.z; p[6] = 0; }      // de carona, quem diz onde a pessoa está é a jangada
  if (j.pl && (!car || car.id !== j.pl)) j.mar.soltaLeme(j); const junto = j.pil ? j.mar.donoNoBarco(j, p, car ? null : d.b) : false;      // junto: o dono em pé no próprio barco, que outra pessoa conduz
  const dist = Math.hypot(p[1] - j.x, p[3] - j.z), passa = (j.car || 0) !== (car ? car.id : 0);
  if (j.tom && !car && dist > 2) return;      // caído no chão, só o barco leva a pessoa
  p[6] = Math.round(p[6]); if (p[6] === 3 && (!c.mont || M.naCava(p[1], p[3]) >= 0)) p[6] = 0; if (!tem) { p[11] = -99; if (p[6] === 1) p[6] = 2; }
  if (p[6] === 0 && !car && j.mar.naAgua(p[1], p[3]) && !j.mar.noConves(p[1], p[3])) p[6] = 2;      // ninguém anda em cima da água, só em cima de uma jangada
  const v = Math.max(ritmo(j, j.modo, j.x, j.z), ritmo(j, p[6], p[1], p[3])); j.folga = Math.min(Math.max(40, v * 6), j.folga + (ag - j.anda) / 1000 * v); j.anda = ag;
  const troca = ((j.modo === 1) !== (p[6] === 1) || passa) && ag - (j.troca || 0) > 1500, salto = troca ? 15 : 0; if (troca) j.troca = ag;       // subir na jangada e descer dela são um pulo só
  if (!(car && !passa) && !junto && dist > j.folga + salto) { manda(j, { t: 'tp', ep: ++j.ep, x: j.x, z: j.z, y: j.yaw, b: j.modo === 1 ? 1 : 0 }); return; }   // andou mais do que dá: volta
  if (!car && !junto && !troca && p[6] !== 1 && j.modo !== 1 && dist > .01 && j.mar.barraMuro(j, p[1], p[3], p[2])) { manda(j, { t: 'tp', ep: ++j.ep, x: j.x, z: j.z, y: j.yaw, b: 0 }); return; }      // ninguém atravessa a muralha de uma ilha (servidor/muralha.js)
  if (dist > .01 && j.mar.foraDaCava(p[1], p[3])) { manda(j, { t: 'tp', ep: ++j.ep, x: j.x, z: j.z, y: j.yaw, b: 0 }); return; }      // parede da caverna (servidor/caverna.js)
  if ((!car || passa) && !junto) j.folga = Math.max(0, j.folga - dist);
  if (tem && p[11] > -90 && (p[6] === 1 || !j.jg || Math.hypot(p[8] - j.jg[0], p[9] - j.jg[1]) < 6 || Math.hypot(p[8] - p[1], p[9] - p[3]) < 15)) { j.jg = [p[8], p[9]]; j.jgE = 0; }      // onde está a jangada da pessoa. A que está ao lado dela vale sempre, senão sumia na hora de pegar o leme
  else if (tem && p[11] > -90 && !j.pil) { if (!j.jgE) j.jgE = ag; else if (ag - j.jgE > 2500) { j.jgE = ag; manda(j, { t: 'ub', x: Math.round(j.jg[0] * 100) / 100, z: Math.round(j.jg[1] * 100) / 100, y: p[10], s: 1 }); } }      // a tela mostra o barco em um lugar e aqui ele está em outro: a tela passa a mostrar o certo
  if (passa) { j.car = car ? car.id : 0; if (car && ag - (j.avCar || 0) > 30000) { j.avCar = ag; manda(car.k, { t: 'av', a: c.n + ' subiu na sua jangada', b: '' }); } }
  if (tem && j.modo === 1 && p[6] === 1 && j.d && p[0] - j.d[0] < 600) j.mar.bateu(j, j.d[11], p[11], ag);
  if (dist > .05 || p[7] !== j.ng) j.mexeu = ag; j.ng = p[7];
  j.x = p[1]; j.z = p[3]; j.yaw = p[4]; j.modo = p[6]; j.h = d.h ? 1 : 0; j.d = p; j.mudou = true;
  j.cc = car ? [car.id, car.u, car.w, car.l] : null; j.arc = d.w === 1 ? 1 : 0; j.lav = d.w;      // w: 1 arco, 2 enxada, 3 pá, 4 arma especial, 5 mãos livres
  j.bh = Array.isArray(d.b) && Number.isFinite(d.b[0]) ? [Math.round(Math.max(-4, Math.min(9, d.b[0])) * 100) / 100, d.b[1] ? 1 : 0] : 0;      // em cima de um barco: altura dos pés em relação a ele, e se está no ar
  j.mar.poeTxt(j);
}

/* ── conexões ── */
const ipDe = req => String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '').split(',').pop().trim();
// a página /app entrega o bilhete do Google para o aplicativo (servidor/aplicativo.js). É o único POST do jogo, e só vale vindo da própria página
function ligaApp(req, res) {
  const fim = (c, o) => { if (!res.headersSent) res.writeHead(c, { 'content-type': 'application/json', 'cache-control': 'no-store', connection: 'close' }).end(JSON.stringify(o)); };
  let mesma = false; try { mesma = new URL(req.headers.origin).host === req.headers.host; } catch (e) {}
  if (req.method !== 'POST') return fim(405, {}); if (!mesma || !/^application\/json/.test(req.headers['content-type'] || '')) return fim(403, {});
  const l = []; let n = 0; req.setTimeout(10000, () => req.destroy()); req.on('error', () => {});
  req.on('data', b => { n += b.length; if (n > 5000) { fim(413, {}); req.destroy(); } else l.push(b); });
  req.on('end', () => { let d = null; try { d = JSON.parse(Buffer.concat(l).toString('utf8')); } catch (e) {} aplicativo.liga(d, ipDe(req)).then(([c, o]) => fim(c, o)).catch(e => { console.error('entrada pelo aplicativo', e.message); fim(500, {}); }); });
}
const wss = new WebSocketServer({ noServer: true, maxPayload: 4096, perMessageDeflate: false });
servidor.on('upgrade', (req, soq, cab) => {
  const nega = c => { soq.write(`HTTP/1.1 ${c}\r\nConnection: close\r\n\r\n`); soq.destroy(); };
  if ((req.url || '').split('?')[0] !== '/ws') return nega('404 Not Found');
  const o = req.headers.origin; try { if (o && new URL(o).host !== req.headers.host) return nega('403 Forbidden'); } catch (e) { return nega('403 Forbidden'); }
  const ip = ipDe(req);
  if ((porIp.get(ip) || 0) >= POR_IP) return nega('429 Too Many Requests');
  wss.handleUpgrade(req, soq, cab, ws => chega(ws, ip));
});
function chega(ws, ip) {
  porIp.set(ip, (porIp.get(ip) || 0) + 1); total++;
  const ag = Date.now(), j = { id: prox++, ws, ip, conta: null, mar: null, d: null, txt: '', x: 0, z: 0, yaw: 0, modo: 0, ep: 0, folga: 60, anda: ag, mexeu: ag, golpe: 0, ng: 0, cor: 0, h: 0, vivo: true, desde: ag, ficha: 50, visto: ag, sujo: false, indo: false };
  ws.j = j; const espera = setTimeout(() => { if (!j.conta) ws.close(1008); }, 10000);
  ws.on('pong', () => { j.vivo = true; });
  ws.on('message', (b, bin) => {
    const ag = Date.now(); j.ficha = Math.min(50, j.ficha + (ag - j.visto) * .035); j.visto = ag;     // até 35 mensagens por segundo
    if (--j.ficha < 0) { if (j.ficha < -300) ws.close(1008); return; }
    if (bin) return; let d; try { d = JSON.parse(b); } catch (e) { return; } if (!d || typeof d !== 'object') return;
    try { if (Array.isArray(d.p)) { if (j.mar) posicao(j, d); } else if (Number.isFinite(d.q)) manda(j, { t: 'pg', q: d.q }); else if (d.a === 'oi') { if (!j.conta && !j.indo) { j.indo = true; oi(j, d).catch(e => console.error('erro na entrada', e)).finally(() => { j.indo = false; }); } } else if (d.a === 'google') { if (j.conta && !j.indo) { j.indo = true; ligaGoogle(j, d).catch(e => console.error('erro ao ligar', e)).finally(() => { j.indo = false; }); } } else if (d.a === 'porta') { if (j.conta) abreOuFecha(j, !!d.v); } else if (d.a === 'ds') { if (j.conta) aparelhos.recebe(j, d); } else if (d.a === 'dq') { if (j.conta) aparelhos.queda(j, d); } else if (d.a === 'dk') { if (j.conta) aparelhos.teclado(j, d); } else if (d.a === 'rx') { if (j.conta) aparelhos.raio(j, d); } else if (d.a === 'dsv') { if (porta.eDono(j.conta)) manda(j, { t: 'ds', l: aparelhos.lista(), q: aparelhos.q }); } else if (j.mar && typeof d.a === 'string') j.mar.acao(j, d); } catch (e) { console.error('erro em mensagem', d.a || 'posição', e); }
  });
  ws.on('error', () => {});
  ws.on('close', () => { clearTimeout(espera); total--; const k = porIp.get(ip) - 1; if (k > 0) porIp.set(ip, k); else porIp.delete(ip); if (j.conta) jogo.sai(j); });
}
async function oi(j, d) {
  if (d.v !== PROTOCOLO) { manda(j, { t: 'versao' }); j.ws.close(4003); return; }
  const nome = nomeLimpo(d.n), daqui = d.c ? contas.acha(d.c) : null; let c = daqui, g = null;
  if (d.g || d.ga) {
    if (d.ga) { const r = aplicativo.pega(d.ga, d.gc, j.ip); if (r && r.cod) { manda(j, { t: 'appcod', e: r.erro }); return; } g = r && r.g; } else g = await google.confere(d.g);      // ga: veio do aplicativo
    if (j.ws.readyState !== 1 || j.conta) return; if (!g) { manda(j, { t: 'semgoogle' }); return; }
    // a ilha já ligada a esta conta do Google; se não houver, a que está aberta neste navegador; se não houver, uma nova
    c = contas.porG.get(g) || (daqui && !daqui.g ? daqui : null);
  } else if (d.c && !c) { manda(j, { t: 'semconta' }); return; }
  if (!porta.deixa(c)) { manda(j, { t: 'fechado' }); j.ws.close(4005); return; }
  if (g && d.ve) { if (c) { manda(j, { t: 'eis', n: c.n, f: c.fem || 0, vi: c.vis, s: corDe(c), nv: M.nivel(c.xp) }); return; } manda(j, { t: 'semnome', m: 'falta' }); return; }      // a tela do personagem vem antes de entrar
  // o dono em jogo de teste (servidor/teste.js): entra na conta de teste. O nome dela fica guardado na página, e não pode virar o nome da conta de verdade
  const te = contas.testeDe(c), quer = c && (te || c.nt && chaveNome(nome) === chaveNome(c.nt)) ? c.n : nomeVale(nome) ? nome : c && nomeVale(c.n) ? c.n : '';
  if (!quer) { manda(j, { t: 'semnome', m: 'falta' }); return; }
  if (!contas.livre(quer, c)) { manda(j, { t: 'semnome', m: 'existe', n: quer, s: contas.sugere(quer) }); return; }
  let com = null; if (d.am) { com = jogo.marDe(nomeLimpo(d.am), String(d.ak || ''), te || c); if (com.m) { manda(j, { t: 'amigo', m: com.m, n: nomeLimpo(d.am) }); return; } }
  if (c) {
    if (c.n !== quer) contas.nomeia(c, quer); if (g && !c.g) contas.liga(c, g);
    if (d.f === 0 || d.f === 1) contas.personagem(te || c, d.f); contas.visual(te || c, d.vi);                                             // só vem quando a pessoa trocou na tela inicial
    if (c !== daqui) manda(j, { t: 'conta', c: contas.novaChave(c), o: daqui ? 1 : 0 });
  } else {
    const h = Math.floor(Date.now() / 3600e3), k = novas.get(j.ip), n = k && k.h === h ? k.n : 0; if (n >= NOVAS_POR_IP) { manda(j, { t: 'espera' }); j.ws.close(4004); return; }
    novas.set(j.ip, { h, n: n + 1 }); if (novas.size > 5000) for (const [i, v] of novas) if (v.h !== h) novas.delete(i);
    const [nova, cred] = contas.cria(quer); c = nova; contas.personagem(c, (d.f ?? d.fn) === 1); contas.visual(c, d.vi); if (g) contas.liga(c, g); manda(j, { t: 'conta', c: cred, o: daqui ? 1 : 0 });
  }
  if (d.ga) aplicativo.usa(d.ga);
  if (te) c = te;
  if (c.j) { const v = c.j; jogo.sai(v); v.conta = null; v.mar = null; v.ws.close(4002); }              // a mesma ilha aberta em outro aparelho
  j.conta = c; j.cor = corDe(c);
  if (!jogo.entra(j, com)) { j.conta = null; c.j = null; manda(j, { t: 'cheio' }); j.ws.close(1013); return; }
  if (porta.eDono(c)) manda(j, { t: 'dono', f: porta.fechado ? 1 : 0, te: te ? 1 : undefined });
  manda(j, { t: 'ver', v: PAGINA, n: NOV }); if (fecha_) manda(j, avisoFim());
}
// o dono abre ou fecha o jogo para os outros
function abreOuFecha(j, fecha) {
  if (!porta.eDono(j.conta)) return; porta.muda(fecha, () => [...wss.clients].map(w => w.j).filter(Boolean), manda, o => { manda(o, { t: 'fechado' }); o.ws.close(4005); }); manda(j, { t: 'dono', f: porta.fechado ? 1 : 0, te: j.conta.doDono ? 1 : undefined });
  manda(j, { t: 'av', a: fecha ? 'Jogo fechado' : 'Jogo aberto', b: fecha ? 'Quem está jogando sai em 30 segundos. Só você entra.' : 'Todo mundo pode entrar de novo.' });
}
// quem já está jogando liga a ilha aberta a uma conta do Google
async function ligaGoogle(j, d) {
  const c = j.conta, g = await google.confere(d.g), av = (a, b) => manda(j, { t: 'av', a, b }); if (!c || j.conta !== c) return; if (c.doDono) return av('Este é um jogo de teste', 'Volte ao seu progresso no painel antes.');
  if (!g) return av('O Google não confirmou', 'Tente de novo em instantes.');
  if (c.g && c.g !== g) return av('Esta ilha já está ligada', 'Ela usa outra conta do Google.');
  if (contas.porG.has(g) && contas.porG.get(g) !== c) return av('Essa conta já tem uma ilha', 'Cada conta do Google abre uma ilha só.');
  if (!c.g) contas.liga(c, g); jogo.conta(j); av('Ilha ligada ao Google', 'Em outro aparelho, toque no botão do Google para abrir esta ilha.');
}

/* ── continua de onde parou depois de uma atualização ── */
const RETOMAR = path.join(DADOS, 'mares.json');
try { const f = JSON.parse(fs.readFileSync(RETOMAR, 'utf8')); jogo.restaura(f); } catch (e) { if (e.code !== 'ENOENT') console.error('mares.json', e.message); }
try { fs.unlinkSync(RETOMAR); } catch (e) {}
const guardaMares = () => { try { fs.writeFileSync(RETOMAR + '.novo', JSON.stringify(jogo.foto())); fs.renameSync(RETOMAR + '.novo', RETOMAR); } catch (e) { console.error('não guardou os mares', e.message); } };

// as conversas das últimas 24 horas
const CONVERSAS = path.join(DADOS, 'conversas.json');
try { jogo.leConversas(JSON.parse(fs.readFileSync(CONVERSAS, 'utf8'))); } catch (e) { if (e.code !== 'ENOENT') console.error('conversas.json', e.message); }
const guardaConversas = () => { if (!jogo.falou) return; jogo.falou = false; try { fs.writeFileSync(CONVERSAS + '.novo', JSON.stringify(jogo.conversas()), { mode: 0o600 }); fs.renameSync(CONVERSAS + '.novo', CONVERSAS); } catch (e) { console.error('não guardou as conversas', e.message); } };

/* ── relógios ── */
const mede = f => { const t = process.hrtime.bigint(); try { f(); } catch (e) { console.error(e); } gastoMs += Number(process.hrtime.bigint() - t) / 1e6; };
let antes = Date.now();
setInterval(() => mede(() => { const ag = Date.now(), dt = Math.min(.25, (ag - antes) / 1000); antes = ag; jogo.passo(dt); }), 50);
setInterval(() => mede(() => jogo.posicoes()), 80);
setInterval(() => mede(() => jogo.bichos()), 100);
setInterval(() => mede(() => jogo.lento()), 1000);
setInterval(() => mede(() => { contas.grava(); guardaConversas(); aparelhos.grava(); }), 4000);
setInterval(() => { try { contas.copia(); } catch (e) { console.error('cópia', e.code); } }, 3600e3);
setInterval(() => { const ag = Date.now(); for (const ws of wss.clients) { const j = ws.j; if (!j) continue; if (!j.vivo) { ws.terminate(); continue; } if (j.mar && ag - j.mexeu > PARADO) { j.parado = true; ws.close(4001); continue; } j.vivo = false; try { ws.ping(); } catch (e) {} } if (ag - desde > 300e3) { desde = ag; gastoMs = 0; } }, 15000);

servidor.listen(PORTA, HOST, () => console.log(`Ilhas à Deriva ${versao} em http://${HOST}:${PORTA}, ${contas.m.size} ilhas em ${DADOS}`));
/* atualização: quem está jogando recebe um aviso com contagem curta e só depois o servidor desliga. A página pausa, espera o servidor novo (1 a 2 s) e continua do mesmo lugar. O systemd espera (até 90 s) */
const AVISO = process.env.AVISO !== undefined ? +process.env.AVISO : process.env.NODE_ENV === 'production' ? 5 : 0; let fecha_ = 0, novas_ = null;
const avisoFim = () => ({ t: 'atu', s: Math.max(1, Math.round((fecha_ - Date.now()) / 1000)), l: novas_ && novas_.id !== NOV.id ? novas_.t : undefined });
const desliga = () => { jogo.fechando = true; guardaMares(); guardaConversas(); aparelhos.grava(); for (const c of contas.m.values()) if (c.j) contas.suja(c); contas.grava(); for (const ws of wss.clients) ws.close(1012); servidor.close(); setTimeout(() => process.exit(0), 300); };
for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => {
  if (fecha_) return; const l = [...wss.clients].map(w => w.j).filter(j => j && j.mar); fecha_ = Date.now() + AVISO * 1e3; if (!AVISO || !l.length) return desliga();
  novas_ = leNovidades(); novas_.t = soNovas(novas_.t); for (const j of l) manda(j, avisoFim()); setTimeout(desliga, AVISO * 1e3);
});
