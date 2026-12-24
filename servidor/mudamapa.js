'use strict';
/* 24/12: as ilhas foram afastadas. Converte a foto do servidor tirada no mapa antigo (v 3) para o novo, uma vez só: as ilhas dos jogadores e o que está no chão delas vão junto para o lugar novo;
   quem estava em alguma delas continua no mesmo ponto; quem estava no mar ou em ilha do tesouro entra em casa, com a mochila e com o barco no píer. Os tesouros nascem de novo. Pode ser apagado depois que esta versão estiver no ar */
const M = require('../public/mundo.js'), ANTES = [[330, 0], [235, 235], [0, 330], [-235, 235], [-330, 0], [-235, -235], [0, -330], [235, -235], [430, 385], [175, 510], [-70, 605], [-380, 425], [-515, 165], [-600, -70], [-430, -380], [-165, -510], [70, -610], [380, -430], [505, -175], [610, 65], [130, 55], [-55, 130], [-130, -55], [55, -130], [430, 175], [655, 320], [470, 575], [290, 690], [75, 750], [-180, 430], [-325, 665], [-590, 470], [-700, 290], [-750, 75], [-425, -180], [-665, -320], [-475, -580], [-290, -700], [-85, -745], [185, -435], [315, -660], [590, -475], [690, -280], [745, -75]];
const perto = (x, z, r, n) => { let k = -1, m = r; for (let i = 0; i < n; i++) { const d = Math.hypot(x - ANTES[i][0], z - ANTES[i][1]); if (d < m) { m = d; k = i; } } return k; };
const vai = (x, z, i) => i < 0 ? [x * 1.34, z * 1.34] : [x + M.LUGARES[i][0] - ANTES[i][0], z + M.LUGARES[i][1] - ANTES[i][1]];
module.exports = f => ({
  ...f, v: 4,
  mares: f.mares.map(m => ({ ...m, ev: null, gado: [], ils: m.ils.map((s, i) => i < M.CASAS ? s : null), bolsas: m.bolsas.map(b => { const [x, z] = vai(b.x, b.z, perto(b.x, b.z, 95, 44)); return { ...b, x, z }; }) })),
  vs: f.vs.map(p => {
    const i = perto(p.x, p.z, 85, M.CASAS); if (i < 0) return null; const [x, z] = vai(p.x, p.z, i), ju = { ...p.ju };
    if (ju.j) { const k = perto(ju.j[0], ju.j[1], 85, M.CASAS); if (k < 0) { delete ju.j; delete ju.em; if (p.b) return null; } else ju.j = [...vai(ju.j[0], ju.j[1], k), ...ju.j.slice(2)]; }
    return { ...p, x, z, ju };
  }).filter(Boolean),
});
