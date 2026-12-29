// sons.js: copia o pacote de sons do navegador (public/sons.pac) para proj/som/sons.bin. Quem lê é proj/sons.gd
const fs=require('fs'),J=process.env.JOGO_DIR||'/home/claude/ilhas-a-deriva';fs.copyFileSync(J+'/public/sons.pac',__dirname+'/../proj/som/sons.bin');console.log('ok')
