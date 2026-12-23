'use strict';
/* histórico de atualizações que o jogador vê em Menu, Ajustes: GET /atualizacoes devolve [{ em (ms), t: [frases] }], da mais nova para a mais antiga.
   A hora é a de quando a versão chegou neste servidor. Entra uma linha quando o id de novidades.json muda; se alguém publicou sem trocar o id, entra a frase do commit (junções não entram).
   Fica em atualizacoes.json, na pasta das contas; servidor/atualizacoes.json guarda o que veio antes de existir este histórico. */
const fs = require('fs'), path = require('path'), { execSync } = require('child_process'); const MAX = 80;
function historico(dados, nov, versao) {
  const arq = path.join(dados, 'atualizacoes.json'); let v = '', l = []; try { const d = JSON.parse(fs.readFileSync(arq, 'utf8')); v = d.v || ''; if (Array.isArray(d.l)) l = d.l; } catch (e) { }
  const novo = !l.length, tem = new Set(l.map(x => x.id)); let ant = []; try { ant = JSON.parse(fs.readFileSync(path.join(__dirname, 'atualizacoes.json'), 'utf8')); } catch (e) { } for (const x of ant) if (!tem.has(x.id)) { l.push(x); tem.add(x.id); }
  if (nov.id && nov.t.length && !tem.has(nov.id)) l.push({ id: nov.id, em: Date.now(), t: nov.t });
  else if (!novo && versao !== v && versao !== 'local') { let s = ''; try { s = execSync('git log -1 --format=%s', { cwd: __dirname, stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); } catch (e) { } if (s && !/^(merge|junta)\b/i.test(s) && !tem.has(versao)) l.push({ id: versao, em: Date.now(), t: [s.slice(0, 160)] }); }
  l = l.filter(x => x && Number.isFinite(x.em) && Array.isArray(x.t)).sort((a, b) => b.em - a.em).slice(0, MAX); try { fs.writeFileSync(arq + '.novo', JSON.stringify({ v: versao, l })); fs.renameSync(arq + '.novo', arq); } catch (e) { console.error('não guardou o histórico', e.code); }
  return JSON.stringify(l.map(({ em, t }) => ({ em, t })));
}
module.exports = { historico };
