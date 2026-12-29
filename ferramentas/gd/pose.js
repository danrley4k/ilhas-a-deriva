(()=>{const sk=H.malha.skeleton,b=sk.bones,out={};const g=gDe(H);
const pega=()=>{const r=[];for(const o of b)r.push(...o.quaternion.toArray().map(v=>+v.toFixed(5)));const p=[];for(const o of b)p.push(...o.position.toArray().map(v=>+v.toFixed(5)));return[r,p,b.map(o=>+o.scale.x.toFixed(4))]};
const base=[ENT.x,ENT.y,ENT.z];
const passos=(n,e,dt=1/60)=>{for(let i=0;i<n;i++)poseia(H,{modo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,passo:0,vel:0,...e(i)},dt)};
H.oN=1e9;H.oG=0;g.rotation.set(0,0,0);H.can=0;
passos(120,()=>({}));
// parado: 17 s
{const f=[];for(let k=0;k<204;k++){H.oN=1e9;H.oG=H.oT=0;passos(5,()=>({}));f.push(pega())}out.parado={f,fps:12}}
const cic=(v,n)=>{const c=cadencia(v,0),dt=1/60;let ps=0;for(let i=0;i<400;i++){ps+=c*dt;poseia(H,{modo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,passo:ps,vel:v},dt)}const per=2*PI/c,f=[];const sub=8,ddt=per/n/sub;H.can=0;for(let k=0;k<n;k++){f.push(pega());for(let j=0;j<sub;j++){ps+=c*ddt;H.can=0;poseia(H,{modo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,passo:ps,vel:v},ddt)}}return{f,per,fase0:0,cad:c}};
out.anda=cic(4,32);out.corre=cic(6.3,32);out.devagar=cic(2,32);
passos(60,()=>({}));
{const f=[];let vy=6.6;for(let k=0;k<30;k++){f.push(pega());for(let j=0;j<3;j++){vy-=17/60;poseia(H,{modo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:true,vy:max(vy,-9),passo:0,vel:3},1/60)}}out.salto={f,fps:20};}
// golpe de luta (soco)
passos(120,()=>({}));
{const f=[];H.gU=-99;for(let k=0;k<=20;k++){const a=k/20;for(let j=0;j<2;j++)poseia(H,{modo:0,golpe:min(.999,a+j*.025),tipo:'luta',mart:-1,pega:-1,dor:0,ar:false,vy:0,passo:0,vel:0},1/60);f.push(pega())}out.soco={f}}
passos(120,()=>({}));
{const f=[];for(let k=0;k<=24;k++){const a=k/24;for(let j=0;j<2;j++)poseia(H,{modo:0,golpe:-1,mart:-1,pega:min(.999,a+j*.02),tp:'chao',dor:0,ar:false,vy:0,passo:0,vel:0},1/60);f.push(pega())}out.pega={f}}
// nado: parado e nadando
for(const[n,v]of[['boia',0],['nada',2.6],['crawl',4.3]]){for(let i=0;i<300;i++)poseia(H,{modo:2,vel:v},1/60);const f=[],fr=lerp(.52,lerp(.60,.86,H.nc),H.nk),dt=1/fr/32/4;while((H.nf%1)>dt*fr*1.01)poseia(H,{modo:2,vel:v},dt);for(let k=0;k<32;k++){f.push(pega());for(let j=0;j<4;j++)poseia(H,{modo:2,vel:v},dt)}out[n]={f,per:1/fr,nk:H.nk,nc:H.nc}}
out.pais=b.map(o=>b.indexOf(o.parent));out.inv=sk.boneInverses.map(m=>m.elements.slice());out.cad=[0,1,2,3,4,5,6,6.3,7].map(v=>[v,cadencia(v,0)]);return JSON.stringify(out)})()
