// os piratas: a luta com o facão deles (lutaP0 a 2), a queda de quem perde (queda0 de bruços, queda1 de costas, queda2d e queda2e de lado). Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);H.oN=1e9;H.oG=0;H.can=0;const no=k=>b.indexOf(H[k]);
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)];
const base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const firma=(e,n)=>{for(let i=0;i<n;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;poseia(H,{...base,...e},1/60)}},i=no('fL'),fer=f=>[i,f.map(([q])=>q.slice(i*4,i*4+4))];
empunha(H,'fL');for(const v of[0,1,2]){firma({},40);const f=[];for(let k=0;k<=30;k++){const t=min(.9999,k/30);H.gT=t;H.gU=uT.value;H.gV=v;firma({golpe:t,tipo:'luta',bravo:1},7);H.gV=v;f.push(pega())}out['lutaP'+v]={f,fer:fer(f)}}
for(const[n,k,d,T_]of[['queda0',0,1,1.6],['queda1',1,1,1.4],['queda2d',2,1,1.3],['queda2e',2,-1,1.3]]){empunha(H,'fL');firma({},60);const f=[pega()];caiPessoa(H);H.cai.k=k;H.cai.d=d;const N=26;for(let j=1;j<=N;j++){for(let q=0;q<4;q++){H.cai.t=T_*(j-1+(q+1)/4)/N;poseia(H,base,T_/N/4)}f.push(pega())}out[n]={f,per:T_,fer:fer(f)};H.cai=null}
return JSON.stringify(out)})()
