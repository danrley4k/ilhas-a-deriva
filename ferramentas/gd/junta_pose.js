// node junta_pose.js saida-de-pose2.json: põe os movimentos novos em proj/g/pose.json
// de cada um: q as juntas de D.mex; h o quadril; per a duração; so: só esses ossos (o braço de quem leva algo); fer: o osso da ferramenta e o giro dela; it: onde está o que a pessoa segura
const fs=require('fs'),p=__dirname+'/../../proj/g/pose.json',D=JSON.parse(fs.readFileSync(p)),N=JSON.parse(fs.readFileSync(process.argv[2])),r=v=>v.map(x=>+x.toFixed(4));
for(const n in N){if(n=='F_'){D.fer=N[n];continue}const c=N[n];D.clipes[n]={q:c.f.map(([q])=>(c.so||D.mex).flatMap(i=>r(q.slice(i*4,i*4+4)))),h:c.f.map(([,h])=>r(h)),per:c.per||0};for(const k of['so','it','cd','mv'])if(c[k])D.clipes[n][k]=c[k];if(c.fer)D.clipes[n].fer=[c.fer[0],c.fer[1].map(r)]}
fs.writeFileSync(p,JSON.stringify(D));console.log(Object.keys(D.clipes).join(' '),fs.statSync(p).size)
