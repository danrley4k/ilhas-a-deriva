// andar furtivo (furtivo, em jogo.js): parado olhando em volta e andando agachado. furtP e furtA: de mãos vazias; furtPD e furtAD: o braço direito com a arma baixa; furtPE e furtAE: o braço do escudo; furtPA e furtAA: os braços com o arco.
// Junta em proj/g/pose.json com junta_pose.js. furtP dá uma volta inteira em 20,3 s (o fim é misturado com o começo)
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);
const no=k=>b.indexOf(H[k]),arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)],base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const poe=(e,re,dt)=>{H.oN=1e9;H.oG=H.oT=0;H.can=0;H.re=re-dt;poseia(H,{...base,...e},dt)};
const assenta=(e,re)=>{H.quer=1;for(let i=0;i<90;i++)poe(e,re,1/60)};
const slerp=(a,c,w)=>{const q=a[0].slice(),h=a[1].map((v,i)=>v+(c[1][i]-v)*w);for(let i=0;i<b.length;i++){const A=new T.Quaternion().fromArray(a[0],i*4),C=new T.Quaternion().fromArray(c[0],i*4);A.slerp(C,w).toArray(q,i*4)}return[q,h]};
const TP=4*PI/.62,parado=()=>{assenta({},0);const N=60,f=[],at=re=>{for(let i=0;i<3;i++)poe({},re,1/60);return pega()};for(let k=0;k<N;k++){const t=TP*k/N;let q=at(t);const w=(k-(N-9))/9;if(w>0)q=slerp(q,at(t-TP),w*w*(3-2*w));f.push(q)}return{f,per:+TP.toFixed(3)}};
const andando=()=>{const v=1.9,c=cadencia(v,1),dt=1/60;let ps=0;assenta({vel:v},0);for(let i=0;i<300;i++){ps+=c*dt;poe({vel:v,passo:ps},0,dt)}const per=2*PI/c,n=32,sub=6,ddt=per/n/sub,f=[];for(let k=0;k<n;k++){f.push(pega());for(let j=0;j<sub;j++){ps+=c*ddt;poe({vel:v,passo:ps},0,ddt)}}return{f,per:+per.toFixed(3)}};
const faz=(suf,fer,esc,so,osso)=>{empunha(H,null);H.esc&&(H.esc=false);empunha(H,fer);if(esc!==undefined)H.esc=esc;for(const[n,fn]of[['furtP',parado],['furtA',andando]]){const c=fn();if(so)c.so=so.map(no);if(osso){const i=no(osso);c.fer=[i,c.f.map(([q])=>q.slice(i*4,i*4+4))]}out[n+suf]=c}};
faz('',null,false);
faz('D','fM',false,['bD','aD','gD'],'fM');
faz('E',null,true,['bE','aE','gE']);
faz('A','fA',false,['bE','aE','gE','bD','aD','gD']);
H.esc=false;empunha(H,null);H.quer=0;return JSON.stringify(out)})()
