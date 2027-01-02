'use strict';
/* cópia das ilhas para guardar fora do servidor (pedido do dono, 02/01/2027). No painel do dono (/admin, Mais), o botão pede { a: 'adm', o: 'cp' }; o servidor responde com um bilhete que vale uma vez e por 1 minuto, e a página busca /copia com ele no cabeçalho x-copia (nunca no endereço, que pode ficar gravado em registros).
   O arquivo traz todas as contas como vão para o disco (Contas.grava) e os arquivos do jogo em JUNTO. Não entram as conversas nem as medidas dos aparelhos.
   Para pôr de volta em um servidor novo: implantar/restaura.js */
const fs = require('fs'), path = require('path'), zlib = require('zlib'), crypto = require('crypto'), { limpa } = require('./morar.js');
const VALE = 60e3, JUNTO = ['dono.json', 'raros.log', 'atualizacoes.json'];
let bilhete = null;
const novo = id => { bilhete = { k: crypto.randomBytes(32).toString('hex'), id, ate: Date.now() + VALE }; return bilhete.k; };
function usa(k, dono) { const b = bilhete; if (!b || typeof k !== 'string' || k.length !== b.k.length || !crypto.timingSafeEqual(Buffer.from(k), Buffer.from(b.k))) return false; bilhete = null; return !!dono && b.id === dono && Date.now() < b.ate; }
function pacote(contas, dir, versao) {
  const arquivos = {}; for (const f of JUNTO) try { arquivos[f] = fs.readFileSync(path.join(dir, f), 'utf8'); } catch (e) { if (e.code !== 'ENOENT') throw e; }
  return zlib.gzipSync(JSON.stringify({ jogo: 'ilhas-a-deriva', formato: 1, em: new Date().toISOString(), versao, contas: [...contas.m.values()].map(limpa), arquivos }));
}
// confere e grava em uma pasta vazia. Devolve quantas ilhas voltaram
function restaura(gz, dir) {
  const d = JSON.parse(zlib.gunzipSync(gz).toString('utf8')); if (d.jogo !== 'ilhas-a-deriva' || d.formato !== 1 || !Array.isArray(d.contas) || !d.contas.length) throw new Error('este arquivo não é uma cópia das ilhas');
  for (const c of d.contas) if (!/^[A-Z2-9]{8}$/.test(c.id)) throw new Error('conta com número estranho'); fs.mkdirSync(dir, { recursive: true });
  if (fs.readdirSync(dir).some(f => /^[A-Z2-9]{8}\.json$/.test(f))) throw new Error('esta pasta já tem ilhas gravadas');
  for (const c of d.contas) fs.writeFileSync(path.join(dir, c.id + '.json'), JSON.stringify(c), { mode: 0o600 }); for (const f of JUNTO) if (typeof (d.arquivos || {})[f] === 'string') fs.writeFileSync(path.join(dir, f), d.arquivos[f], { mode: 0o600 });
  return d.contas.length;
}
module.exports = { novo, usa, pacote, restaura };
