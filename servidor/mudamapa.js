'use strict';
/* 26/12: as ilhas foram afastadas de novo, um quarto a mais (a outra vez foi em 24/12). Converte a foto do servidor tirada no mapa antigo (v 4) para o novo, uma vez só: as ilhas dos jogadores e o que está no chão delas vão junto para o lugar novo;
   quem estava em alguma delas continua no mesmo ponto; quem estava no mar ou em ilha do tesouro entra em casa, com a mochila e com o barco no píer. Os tesouros nascem de novo. Pode ser apagado depois que esta versão estiver no ar */
const M = require('../public/mundo.js'), ANTES = [[510, 20], [300, 315], [-75, 420], [-410, 300], [-405, -60], [-310, -410], [40, -495], [335, -295], [820, 190], [640, 515], [290, 670], [-75, 815], [-420, 660], [-780, 290], [-780, -105], [-665, -480], [-275, -770], [90, -850], [400, -665], [700, -305], [275, 110], [-240, 170], [-245, -200], [140, -270], [395, 510], [545, -185], [700, 20], [565, 330], [825, 405], [-595, 380], [-5, 600], [125, 790], [-240, 545], [-610, 720], [-425, -580], [-530, 90], [-720, 85], [-730, -295], [-865, -555], [525, -395], [-115, -640], [-105, -855], [190, -655], [535, -810], [675, 715], [-965, 95], [-335, -1020], [875, -170]];
const perto = (x, z, r, n) => { let k = -1, m = r; for (let i = 0; i < n; i++) { const d = Math.hypot(x - ANTES[i][0], z - ANTES[i][1]); if (d < m) { m = d; k = i; } } return k; };
const vai = (x, z, i) => i < 0 ? [x * 1.25, z * 1.25] : [x + M.LUGARES[i][0] - ANTES[i][0], z + M.LUGARES[i][1] - ANTES[i][1]];
module.exports = f => ({
  ...f, v: 5,
  mares: f.mares.map(m => ({ ...m, ev: null, gado: [], ils: m.ils.map((s, i) => i < M.CASAS ? s : null), bolsas: m.bolsas.map(b => { const [x, z] = vai(b.x, b.z, perto(b.x, b.z, 95, 48)); return { ...b, x, z }; }) })),
  vs: f.vs.map(p => {
    const i = perto(p.x, p.z, 85, M.CASAS); if (i < 0) return null; const [x, z] = vai(p.x, p.z, i), ju = { ...p.ju };
    if (ju.j) { const k = perto(ju.j[0], ju.j[1], 85, M.CASAS); if (k < 0) { delete ju.j; delete ju.em; if (p.b) return null; } else ju.j = [...vai(ju.j[0], ju.j[1], k), ...ju.j.slice(2)]; }
    return { ...p, x, z, ju };
  }).filter(Boolean),
});
