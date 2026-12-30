// aceno de quem cumprimenta (com a mão livre: aceno, de mãos vazias; acenoE, com algo na mão) e a festa de quem subiu de nível (comecaAceno e comecaFesta, em jogo.js). Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)],base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const faz=(n,campo,per,fer)=>{empunha(H,fer);const f=[],N=Math.round(per*30)+1;for(let k=0;k<N;k++){const t=per*k/(N-1);for(let i=0;i<8;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;H[campo]={t:max(1e-4,min(per-.002,t))-1e-5};poseia(H,base,1e-5)}f.push(pega())}H[campo]=null;out[n]={f,per}};
faz('aceno','ace',1.55,null);faz('acenoE','ace',1.55,'fM');faz('festa','fes',1.9,null);empunha(H,null);return JSON.stringify(out)})()
