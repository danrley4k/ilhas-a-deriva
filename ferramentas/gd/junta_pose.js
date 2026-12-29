// node junta_pose.js saida-de-pose2.json: põe os movimentos novos em proj/g/pose.json
const fs=require('fs'),p=__dirname+'/../../proj/g/pose.json',D=JSON.parse(fs.readFileSync(p)),N=JSON.parse(fs.readFileSync(process.argv[2]));
for(const n in N){const c=N[n];D.clipes[n]={q:c.f.map(([q])=>D.mex.flatMap(i=>q.slice(i*4,i*4+4))),h:c.f.map(([,h])=>h),per:c.per||0}}fs.writeFileSync(p,JSON.stringify(D));console.log(Object.keys(D.clipes).join(' '),fs.statSync(p).size)
