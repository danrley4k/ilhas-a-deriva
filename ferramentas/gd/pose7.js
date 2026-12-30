// quem atira com o canhão (ARTI, em jogo.js): 0 é na mira, com o pavio aceso (-0,30 s), e daí até a bala nova estar posta (3,5 s). mv: quanto o corpo sai do lugar, para o lado e para a frente. Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);H.oN=1e9;H.oG=0;H.can=0;
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)];
const base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};empunha(H,null);
const f=[],mv=[],N=76;for(let k=0;k<N;k++){const t=-.30+3.8*k/(N-1);for(let i=0;i<8;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;H.art={t:min(3.49,t),w:1};poseia(H,base,1/60)}f.push(pega());const q=quadroG(ARTI,clamp(t,-.30,3.5));mv.push([+q[10].toFixed(4),+q[11].toFixed(4)])}
H.art=null;out.art={f,mv,per:3.8};return JSON.stringify(out)})()
