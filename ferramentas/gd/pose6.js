// o arco (com a corda, as pontas e a flecha encaixada em cada quadro) e a fisgada: a vara sobe, a mão busca o peixe, mostra e guarda. Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);H.oN=1e9;H.oG=0;H.can=0;const no=k=>b.indexOf(H[k]);
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)];
const base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const firma=(e,n)=>{for(let i=0;i<n;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;poseia(H,{...base,...e},1/60)}},i=no('fA');
empunha(H,'fA');firma({},60);{const f=[],cd=[];for(let k=0;k<=40;k++){const t=min(.9999,k/40);H.gT=t;H.gU=uT.value;firma({golpe:t,tipo:'arco'},6);corda(H,{golpe:t,tipo:'arco'});f.push(pega());cd.push([...arr(H.fN.position),+H.fC.rotation.x.toFixed(4),+H.fB.rotation.x.toFixed(4),H.fF.scale.x>.5?1:0,...arr(H.fF.quaternion)])}
 out.arco={f,cd,fer:[i,f.map(([q])=>q.slice(i*4,i*4+4))]}}
empunha(H,null);firma({},60);{const f=[],N=48,T_=FIF-.02;H.fis={t:0,k:'px_robalo',e:1,vi:true,ag:0,L:.5,x:0,z:2};for(let k=0;k<N;k++){f.push(pega());for(let q=0;q<4;q++){H.oN=1e9;H.oG=H.oT=0;H.can=0;if(H.fis)H.fis.ag=.3;poseia(H,base,T_/N/4)}}H.fis=null;out.fisga={f,per:FIF}}
return JSON.stringify(out)})()
