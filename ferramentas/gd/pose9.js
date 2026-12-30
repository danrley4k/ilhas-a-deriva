// caído e socorro (poseCai, poseFerido e poseAju, em jogo.js): a queda, ferido no chão, levantando (1 ajuda de um lado, 2 do outro) e quem ajuda. mv: onde quem ajuda fica, contado de quem caiu [x, z, rumo]. Junta em proj/g/pose.json com junta_pose.js
(()=>{const out={},arr=v=>v.toArray().map(x=>+x.toFixed(5)),base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const zera=p=>{p.oN=1e9;p.oG=p.oT=0;p.can=0;p.fg=p.fes=p.ace=p.art=p.fis=p.emp=p.ton=p.con=p.ouv=p.boca=p.leme=p.aco=null};
const pega=p=>[p.malha.skeleton.bones.flatMap(o=>arr(o.quaternion)),arr(p.quadril.position)];
const g=gDe(H);g.position.set(0,0,0);g.rotation.order='YXZ';g.rotation.set(0,0,0);empunha(H,null);H.aju=null;
const poe=(p,c,aju)=>{for(let i=0;i<8;i++){zera(p);p.cai=c;p.aju=aju;poseia(p,base,1e-5)}};
const faz=(n,N,per,f)=>{const q=[];for(let k=0;k<N;k++)q.push(f(k/(N-1)));out[n]={f:q,per}};
faz('cai',40,1.3,k=>{poe(H,{t:1.3*k},null);return pega(H)});
faz('ferido',113,7.5,k=>{poe(H,{t:7.5+7.5*k,fe:1,u:0,s:1},null);return pega(H)});
for(const[i,s]of[[1,1],[2,-1]])faz('levanta'+i,41,2,u=>{poe(H,{t:7.5,fe:1,u,s},null);return pega(H)});
const R=boneco(H.malha.geometry);S.add(R.g);empunha(R,null);
for(const[i,s]of[[1,1],[2,-1]]){const mv=[];faz('ajuda'+i,41,2,u=>{const c={t:7.5,fe:1,u,s};H.cai=c;g.position.set(0,0,0);g.rotation.set(0,0,0);H.g.updateWorldMatrix(true,true);const G=gDe(R);G.position.set(s,0,1);G.rotation.set(0,0,0);
 poe(R,null,{q:H,c,w:1,t:1.2});const h=gDe(R);mv.push([+h.position.x.toFixed(4),+h.position.z.toFixed(4),+h.rotation.y.toFixed(4)]);return pega(R)});out['ajuda'+i].mv=mv}
H.cai=null;S.remove(R.g);return JSON.stringify(out)})()
