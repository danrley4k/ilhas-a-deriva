// as tarefas do dia: regar, encher o cantil, assar, pôr comida no cocho, amarrar, semear, plantar muda, tosquiar, ordenhar, pescar, atirar. Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);H.oN=1e9;H.oG=0;H.can=0;const F_=['fM','fP','fL','fH','fA'],no=k=>b.indexOf(H[k]);
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)];
const base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const firma=(e,n)=>{for(let i=0;i<n;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;poseia(H,{...base,...e},1/60)}};
const N=30,gesto_=(nome,fer,tipo,e_,v=0)=>{empunha(H,fer);firma({},40);const f=[];for(let k=0;k<=N;k++){const t=min(.9999,k/N);H.gT=t;H.gU=uT.value;H.gV=v;firma(e_=='pega'?{pega:t,tp:tipo}:{golpe:t,tipo},7);H.gV=v;f.push(pega())}
 const o=out[nome]={f};if(fer){const i=no(FOS[fer]||fer);o.fer=[i,f.map(([q])=>q.slice(i*4,i*4+4))]}};
for(const k of['chao','rega','enche','cuia','assa','racao','laco','lacob','semeia','muda','tosa','ordenha','pesca','pistola'])if(MAOS[k])gesto_(k,null,k,'pega');
return JSON.stringify(out)})()
