// a ponte: o aplicativo chama estas funções com um texto JSON; os números voltam em SAI (Float32Array), que ele busca com pega(i)
const CASA_={},LADO_B=9;      // lado de cada bloco da casa, em metros: só o bloco que aparece na tela vai para a placa
// três listas para o Godot: posição e lado da face (triângulos no sentido dele), e a cor já no formato dos materiais (raiz da cor linear / 1,3), com a luz do lampião / 2 no alfa.
// x: a ordem dos pontos. O mesmo ponto usado duas vezes (as duas metades de um quadrado) é guardado e calculado uma vez só
function solta_(p,n,c,l,s,ini,qt,o,ix){for(let i=ini;i<ini+qt;i+=3)for(const e_ of[i,i+2,i+1]){const j=ix?ix[e_]:e_,a=j*3,N=o.v.length;let k=-1;
  for(let e=N-1;e>=N-8&&e>=0;e--){const b=o.v[e]*3;if(p[a]==p[b]&&p[a+1]==p[b+1]&&p[a+2]==p[b+2]&&n[a]==n[b]&&n[a+1]==n[b+1]&&n[a+2]==n[b+2]&&c[a]==c[b]&&c[a+1]==c[b+1]&&c[a+2]==c[b+2]&&l[j]==l[o.v[e]]&&(!s||s[a]==s[b]&&s[a+1]==s[b+1]&&s[a+2]==s[b+2])){k=e;break}}
  if(k>=0){o.x.push(k);continue}
  o.x.push(N);o.v.push(j);o.p.push(p[a],p[a+1],p[a+2]);o.n.push(n[a],n[a+1],n[a+2]);for(let e=0;e<3;e++)o.c.push(Math.sqrt(Math.min(1,Math.max(0,c[a+e])/1.3)));o.c.push(Math.min(1,l[j]/2));if(s)o.s.push(s[a],s[a+1],s[a+2])}}
const novo_=()=>({p:[],n:[],c:[],s:[],x:[],v:[]});
function poe_(o,x){x.i=SAI.length;x.n=o.x.length/3;x.s=o.s.length?1:0;SAI.push(Float32Array.from(o.p),Float32Array.from(o.n),Float32Array.from(o.c),Float32Array.from(o.s),new Float32Array(Int32Array.from(o.x).buffer));if(o.w){x.w=SAI.length;SAI.push(Float32Array.from(o.w))}return x}
// {i ilha, c guardar as peças prontas para a próxima mudança (só na ilha da pessoa), q qualidade, m molde, g tamanho, l peças, dn estragos}
function app_casa(t){const d=JSON.parse(t);QL=d.q;SAI=[];const m=d.m<0?null:Mundo.grande(d.m,d.g|0),l=d.l,S=[];let K=CASA_[d.i];if(!K||K.q!==QL)K={q:QL,k:[],t:new Map()};if(d.c)CASA_[d.i]=K;
 for(let a=0;a<Mundo.ANDARES;a++){const r=doAndar(l,a);if(!r.length)continue;const k=K.k[a]||(K.k[a]=novoK());k.alto=a;const g=larGeo(r,a?null:m,d.dn||{},k);if(!g)continue;const A=g.attributes,p=A.position.array,n=A.normal.array,c=A.color.array,u=A.aG.array,s=A.aS&&A.aS.array,G=new Map();
  for(const[o,q,x,y,z,,ate]of g.userData.ft){const h=Math.floor(x/LADO_B)+','+Math.floor(z/LADO_B)+','+ate;let e=G.get(h);if(!e)G.set(h,e=novo_());solta_(p,n,c,u,s,o,q,e)}
  for(const[h,e]of G)S.push(poe_(e,{a,ate:+h.split(',')[2]>1e6?0:+h.split(',')[2],t:0}))}
 const g=tudo(telhaPassos(l,K.t,QL));let te=null;if(g){te=g.userData.te;const A=g.attributes,p=A.position.array,n=A.normal.array,c=A.color.array,u=A.aG.array,s=A.aS&&A.aS.array,lg=g.userData.lg,R=lg?lg[0]:p.length/3,G=new Map();
  const X=lg?new Map():null,bl=(i,G)=>{const j=i*3,h=Math.floor((p[j]+p[j+3]+p[j+6])/3/LADO_B)+','+Math.floor((p[j+2]+p[j+5]+p[j+8])/3/LADO_B);let e=G.get(h);if(!e)G.set(h,e=novo_());solta_(p,n,c,u,s,i,3,e)};
  for(let i=0;i<R;i+=3)bl(i,G);if(lg)for(let i=lg[0];i<lg[0]+lg[1];i+=3)bl(i,X);
  // o de longe entra na distância em que o de perto do mesmo bloco sai: k junta os dois
  for(const[h,e]of G)S.push(poe_(e,{a:9,ate:X&&X.has(h)?60:0,t:1,k:h}));if(X)for(const[h,e]of X)S.push(poe_(e,{a:9,de:G.has(h)?60:0,ate:0,t:1,k:h}))}
 let so=-1;{const h=sombraCasa(l,te);if(h){// fecha a fresta de 10 cm entre a parede de um andar e a do outro: aqui a luz da lua passava por ela e fazia uma mancha clara na sombra da casa
  const p=Array.from(h.attributes.position.array),mc=Mundo.mapaCasa(l);for(const q of l)if('wdj'.includes(q[0])){const x=q[1]*3,z=q[2]*3,y=q[4]+Mundo.topoPar(mc,q),A=[x,y-.08,z],B=q[3]?[x,y-.08,z+3]:[x+3,y-.08,z],C=[B[0],y+.10,B[2]],D=[x,y+.10,z];p.push(...A,...B,...C,...A,...C,...D)}
  const o=new Float32Array(p.length);for(let i=0;i<p.length;i+=9)for(let e=0;e<3;e++){o[i+e]=p[i+e];o[i+3+e]=p[i+6+e];o[i+6+e]=p[i+3+e]}so=SAI.length;SAI.push(o)}}
 return JSON.stringify({p:S,so})}
function app_larga(t){delete CASA_[t];return''}
// a folha da porta, com a dobradiça em x 0. {q, nv}
function app_folha(t){const d=JSON.parse(t);QL=d.q;SAI=[];const g=folhaG(d.q,d.nv),A=g.attributes,e=novo_();solta_(A.position.array,A.normal.array,A.color.array,A.aG.array,A.aS&&A.aS.array,0,A.position.count,e);return JSON.stringify(poe_(e,{}))}
/* ───────── obras (píer por nível, bancada, forja, fogueira, farol…) e coisas (baús, camas, luzes, plantação, cercas) de uma ilha ─────────
   {i, q, cel, pt (1 as obras, 2 as coisas, sem: tudo), m, g, f (o que está feito), mv (o que saiu do lugar), l peças da casa, co coisas, u baú da ilha}
   volta: p blocos { t: 1 obra · 2 coisa (material da horta) · 3 cerca · 4 folha de porteira, a andar, v versão, de, ate }, so e sc sombras, re reflexo, cl clarões, fo chamas, col o que segura [x, z, raio, de que altura, até que altura], seg cercas, deq o que se pisa no píer, po porteiras, cap onde o capim some, bau */
const gira_=(g,x,y,z,r)=>{const A=g.attributes,p=A.position.array,n=A.normal.array,P=new Float32Array(p.length),N=new Float32Array(p.length),C=Math.cos(r),S=Math.sin(r);for(let i=0;i<p.length;i+=3){P[i]=x+p[i]*C+p[i+2]*S;P[i+1]=y+p[i+1];P[i+2]=z+p[i+2]*C-p[i]*S;N[i]=n[i]*C+n[i+2]*S;N[i+1]=n[i+1];N[i+2]=n[i+2]*C-n[i]*S}return{p:P,n:N,c:A.color.array,u:A.aG.array,s:A.aS&&A.aS.array,x:g.index&&g.index.array}};
const so_=(p,ix,ini,qt)=>{const o=new Float32Array(qt*3);for(let i=0;i<qt;i++){const j=(ix?ix[ini+i]:ini+i)*3;o[i*3]=p[j];o[i*3+1]=p[j+1];o[i*3+2]=p[j+2]}SAI.push(o);return SAI.length-1};
const grade_=(x,z,l)=>Math.floor(x/l)+','+Math.floor(z/l);
function app_obra(t){const d=JSON.parse(t);QL=d.q;MOVEL=!!d.cel;SAI=[];const m=Mundo.grande(d.m,d.g|0),pc=Mundo.mapaCasa(d.l||[]),O_=d.pt!=2,f=O_?Math.max(0,d.f|0):0,nv=Mundo.nvFarol(f),nc=Mundo.nvCerca(f),lg=lugares(m,d.mv||undefined,pc,nv,nc),C_=Mundo.COISAS,T0=performance.now();
 const co=(d.co||[]).map(([id,k,x,z,r,p,g,w,a])=>({id,k,x,z,r,p:p||0,g,w:!!w,a:a|0,em:T0-(d.dt||0)*1000})).filter(o=>C_[o.k]),I={i:d.i,m,f,lg,pc,co,x:0,z:0,g:{add(){},remove(){}}},V={p:[],so:[],fo:[],col:[],seg:[],deq:[],po:[],cap:[],troca:0};
 if(O_&&(f||lg.ch)){V.troca=1;const g=casaGeo(m,f,false,lg),D=gira_(g,0,0,0,0),mg=g.userData.mg,sb=g.userData.sb,G=new Map(),L=new Map(),bl=(M,h)=>{let e=M.get(h);if(!e)M.set(h,e=novo_());return e};
  for(const q of g.userData.ft||fatiaG(g)){const h=grade_(q[2],q[4],LADO_B);solta_(D.p,D.n,D.c,D.u,D.s,q[0],q[1],bl(G,h),D.x);if(mg&&q[9])solta_(D.p,D.n,D.c,D.u,D.s,q[8],q[9],bl(L,h),D.x)}
  for(const[h,e]of G)V.p.push(poe_(e,{t:1,k:'o'+h,ate:L.has(h)?mg[2]:0}));for(const[h,e]of L)V.p.push(poe_(e,{t:1,k:'o'+h,de:mg[2]}));
  if(sb){V.so.push(so_(D.p,D.x,sb[0],sb[1]));const e=novo_();solta_(D.p,D.n,D.c,D.u,D.s,sb[0],sb[1],e,D.x);V.p.push(poe_(e,{t:1,re:1}))}
  if(nv>1){const[x,z,r,y]=lg.farol,F=gira_(torre(nv,QL).fora,x,y,z,r),e=novo_(),s=gira_(torre(nv,0).fora,x,y,z,r);solta_(F.p,F.n,F.c,F.u,F.s,0,F.x?F.x.length:F.p.length/3,e,F.x);V.p.push(poe_(e,{t:1}));V.so.push(so_(s.p,s.x,0,s.x?s.x.length:s.p.length/3));V.col.push([x,z,Mundo.FAROL[nv].Re,-99,99])}
  const R={forja:[16384,.55],fogueira:[1,.8],chuva:[4,1.1],farol:[8,2.6],carp:[32768,.95],pedr:[65536,.95],cocho:[33554432,.8],mesa:[16,.85]},cp={fogueira:1,chuva:.75,carp:1.1,pedr:1.1,forja:.8,mesa:1};
  for(const k in R)if(f&R[k][0]&&!(k=='farol'&&nv>1)){const v=lg[k],h=k=='carp'||k=='pedr';V.col.push([v[0],v[1],R[k][1],h?v[3]-1.6:-99,h?v[3]+1.3:99]);if(cp[k])V.cap.push([v[0],v[1],cp[k]])}
  V.lg={};for(const k in R)if(f&R[k][0]&&lg[k])V.lg[k]=lg[k].slice(0,4);if(f&1)V.fo.push([lg.fogueira[0],lg.fogueira[3],lg.fogueira[1]]);
  for(const k in CASAS)delete CASAS[k]}
 {const nC=Mundo.nvCais(f),P=O_&&m.pier;if(P){const c=Mundo.CAIS[nC].plat;V.deq.push([-P.w,P.w,P.z0,P.z1,P.y]);if(c)V.deq.push([-c[0],c[0],P.z0+c[1],P.z0+c[2],P.y]);for(const r of Mundo.ala(Mundo.bracos(m,nC)))V.deq.push([r[0],r[1],P.z0+r[2],P.z0+r[3],P.y]);
  // o que é duro no píer: postes, estacas, caixas e grades de corda. A folga do corpo aqui é .30, e a de quem segura é .38
  DUROC.length=0;const D=duroCais(nC),C=(x,z,r,a,b)=>V.col.push([x,P.z0+z,r-.08,P.y+a-1.6,P.y+b]);for(const q of D.r)C(...q);const nA=Mundo.bracos(m,nC);if(nA)for(const[x,z,l]of ALAPO(nA))C(x,z,.12,-5,l?2.4:.6);
  V.qd=D.q.map(([a,b,c,d,e,f])=>[a-.28,P.z0+b-.28,c+.28,P.z0+d+.28,P.y+e-1.6,P.y+f]);V.gr=D.g.map(([a,b,c,d])=>[a,P.z0+b,c,P.z0+d,P.y])}}
 // as coisas, em blocos de 6 m por andar
 const B=new Map();for(const o of co){if(Mundo.ehCerca(o))continue;const y=yCo(I,o),K=C_[o.k];let ex=0;if(K.par){const w=Mundo.paredeDe(pc,o);if(!w)continue;ex=[.085,.08,.1,.08][(w.p[5]||1)-1]-.085}const de_=Mundo.pisoDe(pc,o.x,o.z,o.a)!==null?1:0,h=grade_(o.x,o.z,6)+','+o.a+','+de_;let e=B.get(h);if(!e)B.set(h,e=[]);const X=o.x+Math.sin(o.r)*ex,Z=o.z+Math.cos(o.r)*ex;
  e.push([MOVC[o.k]?'m.'+o.k:(o.k=='arado'?'a.':o.k=='cova'?'v.':'c.')+(o.w?1:0),X,y,Z,o.r]);if(o.p&&Mundo.PLANTA[o.p])e.push([o.p+'.'+faseC(o),o.x,y,o.z,o.r]);
  const q=(r,a,b,x=o.x,z=o.z)=>V.col.push([x,z,r,a,b]);if(K.col)q(K.col,-99,99);else if(o.k=='bau2'||K.de||K.big||K.luz&&!K.par)q(o.k=='bau2'?.68:K.big?.36:K.de?RAIO_[K.de]||.85:.24,y-1.5,y+.9);else if(o.k=='moradores')for(const w of[-.74,0,.74])q(.2,-99,y+1.9,o.x+Math.cos(o.r)*w,o.z-Math.sin(o.r)*w);else if(o.k=='cama')for(const w of[-.62,0,.62])q(.5,y-1,y+.5,o.x+Math.sin(o.r)*w,o.z+Math.cos(o.r)*w);
  if(!K.par&&!o.a)V.cap.push([o.x,o.z,Math.hypot(K.l,Math.max(K.f,K.t))*(K.horta?.95:.8)+.1]);if(o.k=='fogueira2')V.fo.push([o.x,y,o.z])}
 for(const[h,l]of B){const[,,a,dn]=h.split(',').map(Number);for(let v=QL;v>=0;v--){const o=novo_();o.w=[];for(const[k,x,y,z,r]of l){const g=tudo(hortaP(k,v)),i0=o.p.length/3,C=Math.cos(r),S=Math.sin(r);for(let i=0;i<g.n;i++){const j=i*3;o.p.push(x+g.p[j]*C+g.p[j+2]*S,y+g.p[j+1],z+g.p[j+2]*C-g.p[j]*S);o.n.push(g.o[j]*C+g.o[j+2]*S,g.o[j+1],g.o[j+2]*C-g.o[j]*S);for(let e=0;e<3;e++)o.c.push(Math.sqrt(Math.min(1,Math.max(0,g.c[j+e])/1.3)));o.c.push(1);o.w.push(g.w[i],0);if(QL>1)g.s.length?o.s.push(g.s[j],g.s[j+1],g.s[j+2]):o.s.push(0,0,0)}for(let i=0;i<g.x.length;i+=3)o.x.push(i0+g.x[i],i0+g.x[i+2],i0+g.x[i+1])}
   if(o.x.length)V.p.push(poe_(o,{t:2,a,v,dn}))}
  let n=0;const J=l.map(([k,x,y,z,r])=>{const g=tudo(hortaP(k,0)),X=meiosH(g);n+=X.length;return[g,X,x,y,z,r]}),P=new Float32Array(n*3);let j=0;for(const[g,X,x,y,z,r]of J){const C=Math.cos(r),S=Math.sin(r);for(const i of X){const e=i*3;P[j++]=x+g.p[e]*C+g.p[e+2]*S;P[j++]=y+g.p[e+1];P[j++]=z+g.p[e+2]*C-g.p[e]*S}}SAI.push(P);V.p.push({t:5,i:SAI.length-1,a,dn})}
 // cercas e porteiras
 {const l=co.filter(Mundo.ehCerca);if(l.length){const g=tudo(cercaP3(m,l,QL)),D=gira_(g,0,0,0,0),c=g.userData.cer;for(const[a,b,ate]of[[0,c[0],0],[c[0],c[1]-c[0],85]]){const G=new Map();for(let i=a;i<a+b;i+=3){const j=(D.x?D.x[i]:i)*3,h=grade_(D.p[j],D.p[j+2],LADO_B);let e=G.get(h);if(!e)G.set(h,e=novo_());solta_(D.p,D.n,D.c,D.u,D.s,i,3,e,D.x)}for(const e of G.values())V.p.push(poe_(e,{t:3,ate}))}
   if(c[3])V.so.push(so_(D.p,D.x,c[2],c[3]));const W=new Map();for(const o of l)if(C_[o.k].cerca>1){const[A,Z]=Mundo.pontas(o),L=Math.hypot(Z[0]-A[0],Z[1]-A[1]),x=A[0]+(Z[0]-A[0])*.15/L,z=A[1]+(Z[1]-A[1])*.15/L,w=Math.round((L-.3)*20)/20;let n=W.get(w);if(n===undefined){const F=gira_(porteiraN(QL,w),0,0,0,0),e=novo_();solta_(F.p,F.n,F.c,F.u,F.s,0,F.x?F.x.length:F.p.length/3,e,F.x);W.set(w,n=V.p.length);V.p.push(poe_(e,{t:4}))}V.po.push([o.id,x,Mundo.altM(m,x,z),z,o.r,n,o.x,o.z])}
   V.seg=Mundo.currais(l).s}}
 // clarões das lâmpadas e das luzes
 {const G=O_?[clarao(m,f,lg)]:[];luzCo(I);if(I.luzC)G.push(I.luzC.geometry);const p=[],c=[],x=[];for(const g of G){const n=p.length/3,P=g.attributes.position.array,A=g.attributes.aC.array;for(const v of P)p.push(v);for(const v of A)c.push(v);for(const v of g.index.array)x.push(n+v)}for(const k in CLAROS)delete CLAROS[k];if(x.length){V.cl=SAI.length;SAI.push(Float32Array.from(p),Float32Array.from(c),new Float32Array(Int32Array.from(x).buffer))}}
 {const b=!O_||d.u===0?null:Array.isArray(d.u)?d.u:Mundo.BAU;if(b){const y=Math.max(Mundo.altM(m,b[0],b[1]),Mundo.pisoDe(pc,b[0],b[1],b[3])??Mundo.pisoDe(pc,b[0],b[1])??-99);V.bau=[b[0],y,b[1],b[2],b[3]|0];V.col.push([b[0],b[1],.75,y-1.6,y+.95])}}
 // o cercado antigo: a porteira, e o que segura (paredeCerca). O lado que os piratas derrubaram (cq) deixa passar
 if(O_&&nc){const L=lg.cercado,C=Mundo.CERCA[nc],q=(d.cq||[]).map(h=>!(h>0)),e=Mundo.PORTEIRA,s=(a,b,c,f,p)=>{const[x,z]=Mundo.doFarol(L,a,b),[u,w]=Mundo.doFarol(L,c,f);V.seg.push([x,z,u,w,p?1:0])};if(!q[0]){s(-C.l,C.f,-e,C.f);s(e,C.f,C.l,C.f);s(-e,C.f,e,C.f,1);const D=gira_(portaG(),0,0,0,0),n=novo_();solta_(D.p,D.n,D.c,D.u,D.s,0,D.x?D.x.length:D.p.length/3,n,D.x);const[x,z]=Mundo.doFarol(L,-e+.13,C.f),[u,w]=Mundo.doFarol(L,0,C.f);V.po.push([-1,x,Mundo.altM(m,x,z),z,L[2],V.p.length,u,w]);V.p.push(poe_(n,{t:4}))}if(!q[1])s(C.l,C.f,C.l,-C.t);if(!q[2])s(C.l,-C.t,-C.l,-C.t);if(!q[3])s(-C.l,-C.t,-C.l,C.f)}
 if(O_&&lg.cocho)V.coc=[lg.cocho[0],lg.cocho[3]+.385,lg.cocho[1],lg.cocho[2]];
 // daqui a quantos segundos alguma planta muda de tamanho
 V.prox=0;for(const o of co)if(o.p&&Mundo.PLANTA[o.p]){const T_=Mundo.PLANTA[o.p].T,v=(o.w?1:.5)*C_[o.k].rap,g=Math.min(T_,o.g+(d.dt||0)*v);for(const k of[.12,.5,1])if(g<T_*k){const s=(T_*k-g)/v+1;if(!V.prox||s<V.prox)V.prox=s;break}}
 return JSON.stringify(V)}
const RAIO_={forja:.55,chuva:1.1,fogueira:.8,carp:.95,pedr:.95,cocho:.8};
// a muralha: {i, q, m, g, l: [trecho, nível, portão, estrago (0 a 2), altura]}. Volta p blocos de 5 trechos (perto e longe), po folhas dos portões, mur os trechos para segurar a pessoa
let MMU_=null;function app_muro(t){const d=JSON.parse(t);QL=d.q;SAI=[];const m=Mundo.grande(d.m,d.g|0),W=Mundo.MURO,M=MMU_||(MMU_=MODELO_MURALHA({forja,qN,MURO:W,ruido})),mu=new Map(d.l.map(p=>[p[0],p])),y=(x,z)=>Mundo.altM(m,x,z),V={p:[],so:[],po:[],mur:[]},fl=new Map();
 for(let k=0;k<W.N/5;k++){const S=[];for(let i=k*5;i<k*5+5;i++)if(mu.has(i))S.push(i);if(!S.length)continue;for(const v of QL?[QL,0]:[0]){const F=forja(v>1,1300+k);for(const i of S){const[,nv,g,st,a]=mu.get(i),q=mu.get((i+W.N-1)%W.N);M.trecho(F,v,Mundo.trecho(m,i),y,nv,g,st,i,!mu.has((i+1)%W.N),a,q?q[4]:0)}const D=gira_(F.fecha(),0,0,0,0),e=novo_(),n=D.x?D.x.length:D.p.length/3;solta_(D.p,D.n,D.c,D.u,D.s,0,n,e,D.x);V.p.push(poe_(e,{t:1,k:'m'+k,[v==QL?'ate':'de']:QL?40:0,...(v<QL?{q0:1}:{})}));if(!v)V.so.push(so_(D.p,D.x,0,n))}
  for(const i of S){const[,nv,g,,a]=mu.get(i),t=Mundo.trecho(m,i),L=Math.hypot(t[2]-t[0],t[3]-t[1]),ux=(t[2]-t[0])/L,uz=(t[3]-t[1])/L,X=(t[0]+t[2])/2,Z=(t[1]+t[3])/2;V.mur.push({s:i,t,nv,g,a,x:X,z:Z});if(!g)continue;let n=fl.get(nv);if(n===undefined){const D=gira_(M.folha(QL,nv),0,0,0,0),e=novo_();solta_(D.p,D.n,D.c,D.u,D.s,0,D.x?D.x.length:D.p.length/3,e,D.x);fl.set(nv,n=V.p.length);V.p.push(poe_(e,{t:4}))}
   const h=Math.max(y(X-ux*W.VAO,Z-uz*W.VAO),y(X+ux*W.VAO,Z+uz*W.VAO)),ry=Math.atan2(-uz,ux);LADO.forEach((e,j)=>V.po.push([i,X-ux*W.VAO*e,h,Z-uz*W.VAO*e,ry,n,X,Z,j?1:-1]))}}
 return JSON.stringify(V)}
// uma coisa solta no chão, na mão ou no baú: {k qual, nv 0 a 2}. Ou o que tem dentro do cocho: {k:'cocho0' palha, 'cocho1' água}
function app_item(t){const d=JSON.parse(t);QL=d.nv;SAI=[];const g=d.k.startsWith('cocho')?dentroCN(+d.k[5],d.nv):tudo(itemP(d.k,d.nv)),D=gira_(g,0,0,0,0),e=novo_();solta_(D.p,D.n,D.c,D.u,D.s,0,D.x?D.x.length:D.p.length/3,e,D.x);return JSON.stringify(poe_(e,{}))}
/* corpo de um animal com ossos: {k, v cor, fi filhote, nv 0 a 2, co 1 com coleira}. Volta O (ossos, para js/bichos.js) e SAI: posição, lado, cor (raiz; o brilho / 2 no alfa), [osso, osso, peso do segundo, tipo da pele], volta e comprimento do desenho, ordem */
function app_bicho(t){const d=JSON.parse(t);QL=d.nv;SAI=[];const{k,v,nv}=d,M=peleB(tudo((d.fi?filhoteP:moldeGP)(k,v,nv,0)),!k&&d.fi?4:k+1),g=M.g,A=g.attributes,N=A.position.count,P=Array.from(A.position.array),Nn=Array.from(A.normal.array),C=[],X=[],W=[],I=A.skinIndex.array,Q=A.skinWeight.array,c=A.color.array,ix=[],x=g.index?g.index.array:null,q=x?x.length:N;
 for(let i=0;i<N;i++){for(let e=0;e<3;e++)C.push(Math.sqrt(Math.min(1,Math.max(0,c[i*3+e])/1.3)));C.push(A.aG?Math.min(1,A.aG.array[i]/2):0);let a=I[i*4],b=I[i*4+1],w=Q[i*4+1];if(w<.001)b=a;X.push(a,b,w,A.aPl.array[i]);W.push(A.aU?A.aU.array[i*2]:0,A.aU?A.aU.array[i*2+1]:0)}
 for(let i=0;i<q;i+=3)for(const e of[i,i+2,i+1])ix.push(x?x[e]:e);
 // a coleira: a volta de corda no pescoço, presa ao osso da cabeça
 if(d.co){const K=COLEIRA[k],O=M.O.cab,te=TEG[k],n=FAMG[k]?9:7,b=M.N.indexOf('cab'),r=.021*K.e/te,cor=new T.Color('#b0482e'),A_=new T.Vector3(),q_=new T.Quaternion(),y=new T.Vector3(0,1,0),v_=new T.Vector3(),pt=i=>{const a=i/n*2*Math.PI,u=Math.cos(a),w=Math.sin(a);return[0,1,2].map(e=>O[e]+K.c[e]+K.u[e]*u+K.v[e]*w)};
  for(let i=0;i<n;i++){const a=pt(i),e=pt(i+1);A_.set(e[0]-a[0],e[1]-a[1],e[2]-a[2]);const L=A_.length();q_.setFromUnitVectors(y,A_.divideScalar(L));const j0=P.length/3;for(let j=0;j<=6;j++)for(const h of[-.5,.5]){const w=j/6*2*Math.PI;v_.set(Math.sin(w),0,Math.cos(w)).applyQuaternion(q_);Nn.push(v_.x,v_.y,v_.z);v_.set(Math.sin(w)*r,h*L*1.05,Math.cos(w)*r).applyQuaternion(q_);P.push((a[0]+e[0])/2+v_.x,(a[1]+e[1])/2+v_.y,(a[2]+e[2])/2+v_.z);C.push(Math.sqrt(cor.r/1.3),Math.sqrt(cor.g/1.3),Math.sqrt(cor.b/1.3),0);X.push(b,b,0,13);W.push(j/6,(h+.5)*L*te)}
   for(let j=0;j<6;j++){const a=j0+j*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}}}
 SAI.push(Float32Array.from(P),Float32Array.from(Nn),Float32Array.from(C),Float32Array.from(X),Float32Array.from(W),new Float32Array(Int32Array.from(ix).buffer));return JSON.stringify({O:M.O,te:TEG[k],n:ix.length/3,b:1})}
/* ───────── barcos ─────────
   um trecho [a, a+n) da lista de triângulos de um modelo, como malha do Godot. so: 1 só a posição (sombra). O osso da peça (aOs: o número e, na fração, o quanto ela mexe) vai na coluna x do desenho */
function trecho_(g,a,n,x={},so=0){const A=g.attributes,I=g.index&&g.index.array,P=A.position.array,N=A.normal&&A.normal.array,C=A.color&&A.color.array,G=A.aG&&A.aG.array,S=A.aS&&A.aS.array,O=A.aOs&&A.aOs.array,M=new Map(),o={p:[],n:[],c:[],s:[],w:[],x:[]};
 for(let i=a;i<a+n;i+=3)for(const e of[i,i+2,i+1]){const v=I?I[e]:e;let k=M.get(v);if(k===undefined){M.set(v,k=M.size);const j=v*3;o.p.push(P[j],P[j+1],P[j+2]);if(!so){o.n.push(N[j],N[j+1],N[j+2]);for(let q=0;q<3;q++)o.c.push(Math.sqrt(Math.min(1,Math.max(0,C[j+q])/1.3)));o.c.push(G?Math.min(1,G[v]/2):0);if(S)o.s.push(S[j],S[j+1],S[j+2])}if(O)o.w.push(O[v],0)}o.x.push(k)}
 x.i=SAI.length;x.n=o.x.length/3;x.s=o.s.length?1:0;x.so=so;SAI.push(Float32Array.from(o.p),Float32Array.from(o.n),Float32Array.from(o.c),Float32Array.from(o.s),new Float32Array(Int32Array.from(o.x).buffer));if(O){x.w=SAI.length;SAI.push(Float32Array.from(o.w))}return x}
/* {t:'j', s cor da vela, v melhorias, q}: jangada. q 0 traz também a de bem longe e a sombra; as outras, só a de perto
   {t:'n', code, s, q}: navio do 5 ao 20: casco, roda ou cana do leme e velas. q 0 traz também a sombra
   {t:'c', q, po}: canhão (po: o do porão) · {t:'t', n, q}: a tampa do porão e a porta fechada · {t:'i', n, q}: porão e cabine por dentro, e o que esconde o mar lá dentro · {t:'l', n}: clarão das lanternas */
function app_barco(t){const d=JSON.parse(t);QL=d.q|0;SAI=[];const V={p:[]},bota=(g,a,n,k,so,x)=>{if(g&&n>0)V.p.push(trecho_(g,a,n,{k,...x},so))},tudo_=g=>g.index?g.index.count:g.attributes.position.count,larga=o=>{for(const k in o)delete o[k]};
 if(d.t=='j'){const g=tudo(moldeJP(d.s,d.v,QL)),sb=g.userData.sb;V.NO=g.userData.NO;bota(g,0,sb?sb[0]:tudo_(g),'perto');if(!QL){const l=enxugaJ(g,.007);bota(l,0,tudo_(l),'fim');bota(g,0,tudo_(g),'sombra',1)}larga(GJ);larga(MJ)}
 else if(d.t=='n'){const[a,b]=tudo(nauP(d.code,d.s,QL)),va=a.userData.sb?a.userData.sb[0]:tudo_(a),vb=b.userData.sb?b.userData.sb[0]:tudo_(b),R=a.userData.nb||va;bota(a,0,R,'casco');bota(a,R,va-R,'leme');bota(b,0,vb,'vela');if(!QL){bota(a,0,va,'cascoS',1);bota(b,0,vb,'velaS',1)}larga(GNAU);larga(GCAN);larga(GTAM)}
 else if(d.t=='c'){const g=tudo(canP(QL,d.po?1:0)),nb=g.userData.nb||0,sb=g.userData.sb,v=sb?sb[0]:tudo_(g),k=g.userData.nb;bota(g,0,v,'can');if(sb)bota(g,sb[0],sb[1],'canS',1);else bota(g,0,v,'canS',1);V.nb=nb;larga(GCAN)}
 else if(d.t=='t'){const[a,b]=tampaG(d.n,QL);if(a)bota(a,0,a.userData.sb?a.userData.sb[0]:tudo_(a),'poco');if(b)bota(b,0,b.userData.sb?b.userData.sb[0]:tudo_(b),'porta');larga(GTAM)}
 else if(d.t=='i'){const K=Mundo.casco(d.n);if(K.cab){const g=tudo(cabinaP(d.n,QL));bota(g,0,g.userData.sb?g.userData.sb[0]:tudo_(g),'cabina')}if(K.por){const[g,h]=tudo(poraoP(d.n,QL));bota(g,0,g.userData.sb?g.userData.sb[0]:tudo_(g),'porao');bota(h,0,tudo_(h),'chaoP',1)}larga(GCAB);larga(GPOR)}
 else if(d.t=='l'){const g=nauLuz(Mundo.casco(d.n)),x=g.index.array;V.cl=SAI.length;SAI.push(Float32Array.from(g.attributes.position.array),Float32Array.from(g.attributes.aC.array),new Float32Array(Int32Array.from(x).buffer))}
 return JSON.stringify(V)}
'pronto'
// a sombra colorida de uma peça no modo construir: só os lugares
function app_fan(t){const d=JSON.parse(t);QL=0;SAI=[];let g=fanGeo(d.t,d.r|0);if(g.index)g=g.toNonIndexed();SAI.push(Float32Array.from(g.attributes.position.array));return JSON.stringify({so:0})}
