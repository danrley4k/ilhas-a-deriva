// sons.js NOME... : tira sons de public/sons.pac para proj/som (mp3) e anota em sons.json
const fs=require('fs'),J=process.env.JOGO_DIR||'/home/claude/ilhas-a-deriva',D=__dirname+'/../proj/som/',b=fs.readFileSync(J+'/public/sons.pac'),n=b.readUInt32LE(0),I=JSON.parse(b.slice(4,4+n)),S=JSON.parse(fs.readFileSync(D+'sons.json'));
for(const k of process.argv.slice(2)){const r=I[k];if(!r){console.log('não tem',k,'perto:',Object.keys(I).filter(x=>x[0]==k[0]).join(' '));continue}r.l.forEach(([a,t],i)=>fs.writeFileSync(D+k+'_'+i+'.mp3',b.slice(4+n+a,4+n+a+t)));S[k]={n:r.l.length,v:r.v??.5};console.log(k,r.l.length,JSON.stringify({...r,l:0}))}
fs.writeFileSync(D+'sons.json',JSON.stringify(S));
