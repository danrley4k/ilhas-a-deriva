// os gestos de quem está parado (ocio e ocioC, em jogo.js): 1 a 4 os de sempre; 5 esfrega os braços e 6 sopra as mãos (frio), 7 mão na testa contra a chuva, 8 abana o rosto (calor), 9 sacode a água.
// F no fim: com ferramenta na mão (só a esquerda trabalha). Rodar com grava.js e juntar em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)],base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const calmo=()=>{H.cl={m:0,h:0,f:0,c:0,q:0,tf:0,tc:0,ag:0,fo:0,ts:1e9,go:0,ci:0,sa:0,d:99,s:0,rj:0,rl:0};H.qA=null;H.oN=1e9;H.can=0;H.quer=0};
const faz=(n,G,fer)=>{empunha(H,null);H.esc=false;empunha(H,fer);const per=OCIO[G],N=Math.round(per*20)+1,f=[];
 for(let k=0;k<N;k++){const t=min(.999,max(.001,k/(N-1)));for(let i=0;i<3;i++){calmo();H.oG=G;H.oT=0;H.oA=t-2e-4/per;poseia(H,base,2e-4)}f.push(pega())}H.oG=0;out[n]={f,per}};
for(const G of[1,2,3,4,7,8])faz('ocio'+G,G,null);
for(const G of[5,6,9]){faz('ocio'+G,G,null);faz('ocio'+G+'F',G,'fM')}
empunha(H,null);H.qA=null;H.oG=0;return JSON.stringify(out)})()
