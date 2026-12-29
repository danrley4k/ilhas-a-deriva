// os movimentos dos barcos: no leme (roda e cana), remando e subindo pela borda. Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);H.oN=1e9;H.oG=0;H.can=0;
const pega=()=>[b.flatMap(o=>o.quaternion.toArray().map(v=>+v.toFixed(5))),H.quadril.position.toArray().map(v=>+v.toFixed(5))];
const base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,x:0,y:0,z:0};
const firma=(e,n=40)=>{for(let i=0;i<n;i++){H.oN=1e9;H.oG=H.oT=0;poseia(H,{...base,...e},1/60)}};
const leme=(K,gs)=>{const Q=lemeK(K),f=[];for(const g_ of gs){H.leme={K,Q,g:g_,gi:clamp(g_/(Q.roda?2.6:.17),-1,1),dx:Q.roda?0:.5,dz:Q.roda?0:-.17};firma({modo:0,leme:1},30);f.push(pega())}H.leme=null;return{f}};
// a roda dá uma volta de mãos a cada 1,25: de -2,6 a 2,6
out.roda=leme(Mundo.casco(14),Array.from({length:53},(_,i)=>-2.6+i*.1));
out.cana=leme(Mundo.casco(6),Array.from({length:13},(_,i)=>-.17+i*.34/12));out.canb=leme(Mundo.casco(9),Array.from({length:13},(_,i)=>-.17+i*.34/12));
for(const[n,e,fi,am]of[['remo',1.22,false,.28],['remoL',1.22,true,.12],['remo0',1,false,.28]]){const f=[];for(let i=0;i<24;i++){firma({modo:1,e,fixo:fi,rem:sin(i/24*2*PI)*am},16);f.push(pega())}out[n]={f,per:PI/2}}
[.9,1.7,2.7].forEach((h,j)=>{const D=1.1,s={t:0,a:[0,0,0],b:[0,h,D]},o=[],f=[];firma({modo:0,sb:[0,h,D-.5]},40);for(let i=0;i<=30;i++){s.t=i/30;camSb(s,o);firma({modo:0,sb:[min(1,s.t),o[3],o[4]]},4);f.push(pega())}out['sobe'+j]={f}});
return JSON.stringify(out)})()
