'use strict';
/* abrir e fechar o jogo. Com ele fechado, só o dono entra; ninguém perde nada, as ilhas ficam guardadas.
   O dono é uma conta só: é achada pelo apelido uma única vez e guardada pelo número dela em dono.json. Depois disso, trocar de apelido não muda nada.
   Só vale conta criada antes de ATE, para ninguém virar dono criando uma ilha com o mesmo nome. */
const fs = require('fs'), path = require('path');
const APELIDO = process.env.DONO || 'CR7', ATE = +process.env.DONO_ATE || Date.UTC(2026, 11, 23, 14, 15), AVISO = (+process.env.FECHA_EM || 30) * 1e3;
class Porta {
  constructor(dir, contas) {
    this.arq = path.join(dir, 'dono.json'); let d = {}; try { d = JSON.parse(fs.readFileSync(this.arq, 'utf8')); } catch (e) { if (e.code !== 'ENOENT') console.error('dono.json', e.message); }
    this.dono = d.dono || ''; this.fechado = !!d.fechado; this.hora = null;
    if (!this.dono) { const c = contas.doNome(APELIDO); if (c && c.criada < ATE) { this.dono = c.id; this.grava(); } }
  }
  grava() { try { fs.writeFileSync(this.arq + '.novo', JSON.stringify({ dono: this.dono, fechado: this.fechado }), { mode: 0o600 }); fs.renameSync(this.arq + '.novo', this.arq); } catch (e) { console.error('não gravou dono.json', e.message); } }
  eDono(c) { return !!c && !!this.dono && (c.id === this.dono || c.doDono === this.dono); }      // a conta de teste dele também (servidor/teste.js)
  deixa(c) { return !this.fechado || this.eDono(c); }
  // fecha: avisa todo mundo e, meio minuto depois, tira quem não é o dono. todos(): as conexões abertas; manda e sai: como falar e como tirar
  muda(fecha, todos, manda, sai) {
    this.fechado = !!fecha; this.grava(); clearTimeout(this.hora); this.hora = null; const outros = () => todos().filter(j => !this.eDono(j.conta));
    if (!fecha) { for (const j of outros()) if (j.conta) manda(j, { t: 'av', a: 'O jogo continua aberto', b: '' }); return; }
    for (const j of outros()) if (j.conta) manda(j, { t: 'av', a: `O jogo vai fechar em ${Math.round(AVISO / 1000)} segundos`, b: 'Sua ilha e seus itens ficam guardados. Volte mais tarde.', al: 1 });
    this.hora = setTimeout(() => { if (this.fechado) for (const j of outros()) sai(j); }, AVISO);
  }
}
module.exports = { Porta };
