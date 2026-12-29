// os gestos com ferramenta (cortar, minerar, colher, lutar, estocar, cavar), comer e beber, e o braço de quem anda com algo na mão. Junta em proj/g/pose.json com junta_pose.js
(()=>{const sk=H.malha.skeleton,b=sk.bones,out={},g=gDe(H);g.rotation.set(0,0,0);H.oN=1e9;H.oG=0;H.can=0;const F_=['fM','fP','fL','fH','fA'],no=k=>b.indexOf(H[k]);
const arr=v=>v.toArray().map(x=>+x.toFixed(5)),pega=()=>[b.flatMap(o=>arr(o.quaternion)),arr(H.quadril.position)];
const base={vel:0,passo:0,golpe:-1,mart:-1,pega:-1,dor:0,ar:false,vy:0,modo:0};
const firma=(e,n)=>{for(let i=0;i<n;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;poseia(H,{...base,...e},1/60)}};
const N=30,gesto_=(nome,fer,tipo,e_,v=0)=>{empunha(H,fer);firma({},40);const f=[];for(let k=0;k<=N;k++){const t=min(.9999,k/N);H.gT=t;H.gU=uT.value;H.gV=v;firma(e_=='pega'?{pega:t,tp:tipo}:{golpe:t,tipo},7);H.gV=v;f.push(pega())}
 const o=out[nome]={f};if(fer){const i=no(FOS[fer]||fer);o.fer=[i,f.map(([q])=>q.slice(i*4,i*4+4))]}};
gesto_('lenha','fM','lenha');gesto_('pedra','fP','pedra');gesto_('cava','fPa','cava');gesto_('estoca','fL','estoca');gesto_('fruta',null,'fruta');gesto_('martelo','fH','martelo');
for(const v of[0,1,2]){gesto_('lutaM'+v,'fM','luta',0,v);gesto_('lutaE'+v,'fE','luta',0,v);if(v)gesto_('soco'+v,null,'luta',0,v)}
gesto_('bau',null,'bau','pega');gesto_('tampa',null,'tampa','pega');
// comer e beber: a pose e onde está o que ele segura: [x y z, giro, tamanho], no espaço de quem está de pé no zero
for(const[n,k]of[['come','fruta'],['bebe','cantil']]){tudo(itemP(k,QL));empunha(H,null);firma({},60);H.boca={k,t:0,T:n=='bebe'?1.75:1.7,mo:0};const f=[],it=[],P0=H.boca.T/60;for(let i=0;i<60;i++){H.oN=1e9;H.oG=H.oT=0;H.can=0;poseia(H,base,P0);const B=H.boca;if(i%2==0){f.push(pega());if(B&&B.C){g.updateWorldMatrix(true,true);const w=B.w,A=V().copy(B.C).applyMatrix4(H.corpo.matrixWorld),D_=V().set(0,-.315,.012).applyMatrix4(H.aD.matrixWorld);A.lerp(D_,1-w);const q=H.corpo.getWorldQuaternion(new T.Quaternion()),e=new T.Quaternion().setFromEuler(new T.Euler(n=='bebe'?-1.72*B.g-.25:-.3,0,n=='bebe'?0:.25));q.multiply(e);const o=new T.Vector3().setFromMatrixPosition(g.matrixWorld);A.sub(o);it.push([...arr(A),...arr(q),+(w*(n=='bebe'?1:[1,.8,.6,0][B.n||0])).toFixed(4)])}else it.push([0,0,0,0,0,0,1,0])}}
 out[n]={f,it,per:H.boca?H.boca.T:n=='bebe'?1.75:1.7}}
H.boca=null;
// andar com algo na mão: só o braço direito
const cic=(v,n)=>{const c=cadencia(v,0),dt=1/60;let ps=0;for(let i=0;i<400;i++){ps+=c*dt;poseia(H,{...base,passo:ps,vel:v},dt)}const per=2*PI/c,f=[],sub=8,ddt=per/n/sub;for(let k=0;k<n;k++){f.push(pega());for(let j=0;j<sub;j++){ps+=c*ddt;H.can=0;poseia(H,{...base,passo:ps,vel:v},ddt)}}return{f,per,so:[5,6]}};
empunha(H,'fM');out.andaF=cic(4,32);out.correF=cic(6.3,32);out.devagarF=cic(2,32);
// parado: quanto o braço muda quando segura algo, e como cada ferramenta descansa na mão
const par=f=>{empunha(H,f);H.re=0;firma({},90);H.re=0;firma({},1);return pega()[0]},a=par(null),c=par('fM'),q=(l,i)=>new T.Quaternion(...l.slice(i*4,i*4+4));
out.F_={dp:[5,6].map(i=>arr(q(a,i).invert().multiply(q(c,i)))),maos:[no('gE'),no('gD')],fD:arr(q(c,no('gD'))),desc:Object.fromEntries(F_.map(k=>{const l=par(k),i=no(k);return[i,l.slice(i*4,i*4+4)]})),osso:Object.fromEntries(F_.map(k=>[k,no(k)]))};
// o arco na mão: a mão que segura é a esquerda
{const l=par('fA');out.F_.arco=[3,4,no('gE')].map(i=>[i,l.slice(i*4,i*4+4)])}
return JSON.stringify(out)})()
