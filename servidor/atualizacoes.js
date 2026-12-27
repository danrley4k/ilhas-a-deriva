'use strict';
/* histórico de atualizações que o jogador vê em Menu, Ajustes: GET /atualizacoes devolve [{ em (ms), t: [frases] }], da mais nova para a mais antiga.
   A hora é a de quando a versão chegou neste servidor. Entra uma linha quando o id de novidades.json muda; se alguém publicou sem trocar o id, entra a frase do commit (junções não entram).
   Fica em atualizacoes.json, na pasta das contas; servidor/atualizacoes.json guarda o que veio antes de existir este histórico. */
const fs = require('fs'), path = require('path'), { execSync } = require('child_process'); const MAX = 80;
/* cada frase aparece uma vez só, na versão em que chegou. Quem publica costuma repetir as frases de antes, às vezes com uma palavra trocada: conta como repetida a que tem quase as mesmas palavras.
   Recado de quem programa ("falta ligar as regras") também não entra. O arquivo guarda tudo como veio; o corte é na saída */
const VAZIAS = new Set('com sem que dos das nos nas uma uns umas para por mais agora sao foi ficou tem seu sua seus suas quando como'.split(' '));
const palavras = f => new Set(String(f).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().split(/[^a-z0-9]+/).filter(p => p.length > 2 && !VAZIAS.has(p)));
const igual = (a, b) => { let n = 0; for (const p of a) if (b.has(p)) n++; return n > 0 && n / (a.size + b.size - n) >= .6; };
// o que é só do dono do jogo também não: SO_DONO sai da lista e do arquivo guardado. Publicação cujo título começa com "Interno:" não entra
const FORA = /falta ligar|respingo e fogo macios, com folhas|^A fogueira pode ficar dentro de casa, no piso, e/i, SO_DONO = /\/admin|painel do dono|^dono (constroi|constrói)|^interno:/i;
let ANTES = [];
function semRepetir(l) { const vi = [], o = []; for (const x of [...l].reverse()) { const t = []; for (const f of x.t) { if (FORA.test(f)) continue; const p = palavras(f); if (vi.some(q => igual(p, q))) continue; vi.push(p); t.push(f); } if (t.length) o.push({ em: x.em, t }); } return o.reverse(); }
// das frases de uma versão, só as que ainda não tinham saído. Se nenhuma é nova, vão todas
function soNovas(t) { const n = t.filter(f => { const p = palavras(f); return !ANTES.some(q => igual(p, q)); }); return n.length ? n : t; }
function historico(dados, nov, versao) {
  const arq = path.join(dados, 'atualizacoes.json'); let v = '', l = []; try { const d = JSON.parse(fs.readFileSync(arq, 'utf8')); v = d.v || ''; if (Array.isArray(d.l)) l = d.l; } catch (e) { }
  const novo = !l.length, tem = new Set(l.map(x => x.id)); let ant = []; try { ant = JSON.parse(fs.readFileSync(path.join(__dirname, 'atualizacoes.json'), 'utf8')); } catch (e) { } for (const x of ant) if (!tem.has(x.id)) { l.push(x); tem.add(x.id); }
  if (nov.id && nov.t.length && !tem.has(nov.id)) l.push({ id: nov.id, em: Date.now(), t: nov.t });
  else if (!novo && versao !== v && versao !== 'local') { let s = ''; try { s = execSync('git log -1 --format=%s', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { } if (s && !/^(merge|junta)\b/i.test(s) && !SO_DONO.test(s) && !tem.has(versao)) l.push({ id: versao, em: Date.now(), t: [s.slice(0, 160)] }); }
  l = l.filter(x => x && Number.isFinite(x.em) && Array.isArray(x.t) && !x.t.some(f => SO_DONO.test(f))).sort((a, b) => b.em - a.em).slice(0, MAX); try { fs.writeFileSync(arq + '.novo', JSON.stringify({ v: versao, l })); fs.renameSync(arq + '.novo', arq); } catch (e) { console.error('não guardou o histórico', e.code); }
  ANTES = l.filter(x => x.id !== nov.id).flatMap(x => x.t.map(palavras)); return JSON.stringify(semRepetir(l));
}
module.exports = { historico, soNovas, semRepetir };
