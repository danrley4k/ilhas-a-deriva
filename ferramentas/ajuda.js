// ajuda.js: os passos com foto da tela Ajuda, tirados do navegador (public/ajuda.js e public/ajuda/*.webp) para proj/g/ajuda.json (t: textos; f: onde está cada foto) e proj/g/ajuda.bin (as fotos, uma atrás da outra). Quem lê é proj/oficio.gd
const fs=require('fs'),J=(process.env.JOGO_DIR||'/home/claude/ilhas-a-deriva')+'/public';global.window={};require(J+'/ajuda.js');const f={},b=[];let o=0;
for(const l of Object.values(window.Ajuda))for(const[k]of l)if(k&&!f[k]){const d=fs.readFileSync(J+'/ajuda/'+k+'.webp');f[k]=[o,d.length];b.push(d);o+=d.length}
fs.writeFileSync(__dirname+'/../proj/g/ajuda.bin',Buffer.concat(b));fs.writeFileSync(__dirname+'/../proj/g/ajuda.json',JSON.stringify({t:window.Ajuda,f}));console.log('ajuda',Object.keys(window.Ajuda).length,Object.keys(f).length,o)
