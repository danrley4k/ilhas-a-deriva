// os inimigos (menos os piratas e fantasmas, que têm corpo de gente): js/feras_.js, tirado do jogo, anda com eles, faz os golpes, a queda, os tiros e o polvo, em um motor só deles, em outra linha. Entra o que o servidor mandou e a altura do chão embaixo de cada um; sai o lugar de cada corpo e as matrizes dos ossos
var window=globalThis,console={log(){},error(){},warn(){}};if(typeof performance=='undefined')var performance={now:()=>Date.now()};
//MONSTROS
{const cl=(v,a,b)=>v<a?a:v>b?b:v;var Mundo={...DADOS,lavaEm:I=>!!I.lv,lerp:(a,b,t)=>a+(b-a)*t,clamp:cl,dif:(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d}}}
class Ve{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}copy(v){this.x=v.x;this.y=v.y;this.z=v.z;return this}setScalar(v){this.x=this.y=this.z=v;return this}multiply(v){this.x*=v.x;this.y*=v.y;this.z*=v.z;return this}
 normalize(){const l=Math.hypot(this.x,this.y,this.z)||1;this.x/=l;this.y/=l;this.z/=l;return this}applyEuler(e){const q=qE.setFromEuler(e),{x,y,z}=this,a=q.w*x+q.y*z-q.z*y,b=q.w*y+q.z*x-q.x*z,c=q.w*z+q.x*y-q.y*x,d=-q.x*x-q.y*y-q.z*z;this.x=a*q.w+d*-q.x+b*-q.z-c*-q.y;this.y=b*q.w+d*-q.y+c*-q.x-a*-q.z;this.z=c*q.w+d*-q.z+a*-q.y-b*-q.x;return this}}
class Qu{constructor(){this.x=this.y=this.z=0;this.w=1;this.u=0}setFromAxisAngle(v,a){const s=Math.sin(a/2);this.x=v.x*s;this.y=v.y*s;this.z=v.z*s;this.w=Math.cos(a/2);this.u=1;return this}
 multiply(b){const{x,y,z,w}=this;this.x=x*b.w+w*b.x+y*b.z-z*b.y;this.y=y*b.w+w*b.y+z*b.x-x*b.z;this.z=z*b.w+w*b.z+x*b.y-y*b.x;this.w=w*b.w-x*b.x-y*b.y-z*b.z;return this}
 setFromEuler(e){const c=Math.cos,s=Math.sin,a=c(e.x/2),b=c(e.y/2),d=c(e.z/2),f=s(e.x/2),g=s(e.y/2),h=s(e.z/2);this.x=f*b*d+a*g*h;this.y=a*g*d-f*b*h;this.z=a*b*h+f*g*d;this.w=a*b*d-f*g*h;return this}
 setFromUnitVectors(a,b){let r=a.x*b.x+a.y*b.y+a.z*b.z+1;if(r<1e-6){r=0;if(Math.abs(a.x)>Math.abs(a.z)){this.x=-a.y;this.y=a.x;this.z=0}else{this.x=0;this.y=-a.z;this.z=a.y}}else{this.x=a.y*b.z-a.z*b.y;this.y=a.z*b.x-a.x*b.z;this.z=a.x*b.y-a.y*b.x}this.w=r;const l=Math.hypot(this.x,this.y,this.z,this.w)||1;this.x/=l;this.y/=l;this.z/=l;this.w/=l;this.u=1;return this}}
const qE=new Qu(),T={Vector3:Ve,Quaternion:Qu},V=(x=0,y=0,z=0)=>new Ve(x,y,z),LINS_=48,LARG=96;
var mordido_=0,QL=1,SAI=[],uT={value:0},U={uT,uLuz:{value:1}},PL={x:0,y:0,z:0,vel:0},cam={position:V(),f:[0,0,1],c:.5},meuId=0,estado='jogo',calmo=false,tremor=0,vP=0,QA={},ISL=[],TUB=[],PAR=new Map(),LUG=[],MOL={},EV=[],LIV=[],DD=15,uBra={value:.5},mS=0,mTo=0,mVoo='voo',mBi=0,mBiF=1,mB0=0,mB1=1,M4=null,G=null,P=null,carneP=null,miG=null,ico3=null,TBO=null,vPis=V(),LADO=[1,-1],vesteT=()=>{},H={g:{position:V(),rotation:V()}};
for(let i=LINS_-1;i>=0;i--)LIV.push(i);const GBI=[];GBI[700]=1;
const S={add(){},remove(){}},vaz=()=>{},navios=vaz,boiaParados=vaz,pirata=vaz,chegaNavios=vaz,criaPi=vaz,preparaB=vaz,noMarAv=vaz,mFanta=m=>m,temB=()=>true,moldeB=(k,nv=0)=>({...MOL[k],g:nv}),detD=()=>DD,emJogo=()=>true,
 solta=(x,y,z,c,n,o)=>{if(EV.length<60)EV.push(['p',+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),c,n,o||{}])},sonoro=(k,x,z,a,q)=>{EV.push(['s',k,+x.toFixed(1),+z.toFixed(1),a||40,q||''])},impacto=(x,y,z,t=.7,c=0)=>{EV.push(['i',+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),+t.toFixed(2),c])},ondinha=(x,z,r)=>{EV.push(['o',+x.toFixed(2),+z.toFixed(2),r])},aviso=(a,b,m)=>{EV.push(['a',a,b||'',m||2400])},
 avisoCh=(x,z,r,t)=>{if(Math.hypot(x-PL.x,z-PL.z)<45)EV.push(['c',+x.toFixed(2),+z.toFixed(2),r,+Math.max(.15,t).toFixed(2)])},
 sBar=()=>({visible:false,position:V(),scale:V(),center:{set(){}}}),SINAL=[...Array(8)].map(()=>({visible:false,position:V(),scale:{v:1,setScalar(v){this.v=v}},material:{color:{r:1,g:1,b:1,setRGB(r,g,b){this.r=r;this.g=g;this.b=b}}}})),mVul={visible:false,position:V(),scale:{v:1,setScalar(v){this.v=v}},rotation:{y:0},material:{uniforms:{uA:{value:0},uTi:{value:0}}}},
 tiroG=k=>k,tiroM=k=>k,umPj=()=>{let o=PJS.find(o=>!o.on);if(!o){o={m:{position:V(),rotation:V(),quaternion:new Qu(),scale:{v:1,setScalar(v){this.v=v}},visible:false},on:false};PJS.push(o)}o.m.rotation.set(0,0,0);o.m.quaternion.u=0;return o},
 naVista=(x,y,z,r)=>{const c=cam.position,a=x-c.x,b=y-c.y,d=z-c.z,l=Math.hypot(a,b,d);return l<r+1||(a*cam.f[0]+b*cam.f[1]+d*cam.f[2])>l*cam.c-r};
// a altura do chão e da onda vem de fora, por bicho: I é a ilha dele, com o que foi medido no último lugar em que ele esteve
const altI=(I,x,z)=>(I.h??0)+(x-(I.px??x))*(I.gx||0)+(z-(I.pz??z))*(I.gz||0),deQuem=(x,z)=>{let m=null,q=1e9;for(const e of BI.values()){const d=Math.hypot(e.x-x,e.z-z);if(d<q){q=d;m=e}}for(const e of TUB)if(e.on){const d=Math.hypot(e.x-x,e.z-z);if(d<q){q=d;m=e}}return m},ondaR=(x,z)=>deQuem(x,z)?.I.w||0,noConves=(x,z)=>{const e=deQuem(x,z);return e&&e.I.r>0&&Math.hypot(x-e.x,z-e.z)>=e.I.r-.01?e.I.hd:-99};
let CH=0;const chaoEm=()=>CH,AG=new Map(),alt=(x,z)=>AG.get(x.toFixed(1)+','+z.toFixed(1))??0;
function vive({O,N,g}){const r={},L=[],PA=[],B_=[];for(const k of N){const[x,y,z,p]=O[k],q=p?O[p]:[0,0,0],b=r[k]={isBone:true,position:V(x-q[0],y-q[1],z-q[2]),rotation:V(),quaternion:new Qu(),scale:V(1,1,1)};L.push(b);PA.push(p?N.indexOf(p):-1);B_.push(O[k])}
 const li=LIV.length?LIV.pop():-1;r.g={position:V(),rotation:V(),scale:{v:1,setScalar(v){this.v=v}},visible:true};r.m={material:0,geometry:g,skeleton:{dispose(){if(li>=0)LIV.push(li)}}};r.O=O;r.J={li,L,PA,B_,G:new Float64Array(N.length*12)};return r}
//POSE
const BUF=new Float32Array(LARG*4*LINS_),NE=22;
// as matrizes de um corpo: cada osso no lugar da pose vezes o contrário do lugar dele parado
function matriz(J){const{L,PA,B_,G}=J;let o=J.li*LARG*4;for(let i=0,e=0;i<L.length;i++,e+=12){const{position:p,rotation:r,quaternion:q,scale:s}=L[i];let m0,m1,m2,m4,m5,m6,m8,m9,m10;
  if(q.u){const{x,y,z,w}=q;m0=1-2*(y*y+z*z);m1=2*(x*y-z*w);m2=2*(x*z+y*w);m4=2*(x*y+z*w);m5=1-2*(x*x+z*z);m6=2*(y*z-x*w);m8=2*(x*z-y*w);m9=2*(y*z+x*w);m10=1-2*(x*x+y*y)}
  else{const a=cos(r.x),b=sin(r.x),c=cos(r.y),d=sin(r.y),h=cos(r.z),f=sin(r.z);m0=c*h;m1=-c*f;m2=d;m4=a*f+b*h*d;m5=a*h-b*f*d;m6=-b*c;m8=b*f-a*h*d;m9=b*h+a*f*d;m10=a*c}
  m0*=s.x;m4*=s.x;m8*=s.x;m1*=s.y;m5*=s.y;m9*=s.y;m2*=s.z;m6*=s.z;m10*=s.z;let tx=p.x,ty=p.y,tz=p.z;const pa=PA[i];if(pa>=0){const k=pa*12,g0=G[k],g1=G[k+1],g2=G[k+2],g3=G[k+3],g4=G[k+4],g5=G[k+5],g6=G[k+6],g7=G[k+7],g8=G[k+8],g9=G[k+9],g10=G[k+10],g11=G[k+11],
   a0=g0*m0+g1*m4+g2*m8,a1=g0*m1+g1*m5+g2*m9,a2=g0*m2+g1*m6+g2*m10,a4=g4*m0+g5*m4+g6*m8,a5=g4*m1+g5*m5+g6*m9,a6=g4*m2+g5*m6+g6*m10,a8=g8*m0+g9*m4+g10*m8,a9=g8*m1+g9*m5+g10*m9,a10=g8*m2+g9*m6+g10*m10,X=g0*tx+g1*ty+g2*tz+g3,Y=g4*tx+g5*ty+g6*tz+g7,Z=g8*tx+g9*ty+g10*tz+g11;m0=a0;m1=a1;m2=a2;m4=a4;m5=a5;m6=a6;m8=a8;m9=a9;m10=a10;tx=X;ty=Y;tz=Z}
  G[e]=m0;G[e+1]=m1;G[e+2]=m2;G[e+3]=tx;G[e+4]=m4;G[e+5]=m5;G[e+6]=m6;G[e+7]=ty;G[e+8]=m8;G[e+9]=m9;G[e+10]=m10;G[e+11]=tz;const B=B_[i],u=B[0],v=B[1],w=B[2];
  BUF[o]=m0;BUF[o+1]=m1;BUF[o+2]=m2;BUF[o+3]=tx-m0*u-m1*v-m2*w;BUF[o+4]=m4;BUF[o+5]=m5;BUF[o+6]=m6;BUF[o+7]=ty-m4*u-m5*v-m6*w;BUF[o+8]=m8;BUF[o+9]=m9;BUF[o+10]=m10;BUF[o+11]=tz-m8*u-m9*v-m10*w;o+=12}}
// {eu, l: [bioma de cada ilha]}
function app_ini(t){const d=JSON.parse(t);meuId=d.eu;LUG=d.l.map((b,i)=>({i,m:{b},sink:0}));MOLI.i=LUG.length;return''}
// os ossos de um molde, quando a malha dele fica pronta: {k, O}
function app_mol(t){const d=JSON.parse(t);MOL[d.k]={O:d.O,N:Object.keys(d.O)};
 // o tubarão (90): três corpos, como no jogo. Eles só tomam uma linha da imagem quando aparecem
 if(d.k==90&&!TUB.length)for(let i=0;i<3;i++)TUB.push({i,q:0,x:0,z:0,tx:0,tz:0,yaw:0,ty:0,on:false,f:i*2,inc:0,cu:0,v:4,mo:-1,fo:0,M:[0,0,0,0,0,0],px:0,pz:0,ay:0,pr:null,gv:null,es:0,fe:false,I:{w:0},b:null,m:{visible:false,position:V(),rotation:V()}});return''}
function corposT(){for(const s of TUB){if(s.on&&!s.b){if(!LIV.length)s.on=false;else{s.b=vive({...MOL[90],g:0});s.m=s.b.g;s.m.visible=true}}else if(!s.on&&s.b){s.b.m.skeleton.dispose();s.b=null;s.m={visible:false,position:V(),rotation:V()}}}}
function app_limpa(){for(const e of[...BI.values()])tiraB(e);PJS.length=0;return''}
/* {t, dt, q, D (até onde vai a versão de perto), p [x, y, z, vel da pessoa], c [câmera x, y, z, rumo x, y, z, cosseno da meia abertura],
   ms: [o que chegou: ['i', lista], ['em', d], ['ez', d], ['ef', d], ['pj', d], ['h', id]], h: [[id, x, z, chão, subida em x, em z, onda, lava, borda do convés, altura dele]]}
   volta {n: bichos, j: tiros, ev, si: avisos em cima da cabeça, vu: a sombra do polvo, tr: tremor}; SAI: matrizes, bichos (NE números cada), tiros */
function app_quadro(t){const d=JSON.parse(t),dt=d.dt;uT.value=d.t;QL=d.q;DD=d.D;EV=[];tremor=0;vP++;PL.x=d.p[0];PL.y=d.p[1];PL.z=d.p[2];PL.vel=d.p[3];cam.position.set(d.c[0],d.c[1],d.c[2]);cam.f=[d.c[3],d.c[4],d.c[5]];cam.c=d.c[6];
 for(const[k,v,u]of d.ms){if(k=='i'){fotoB({l:v,u:u||[]});for(const e of BI.values())if(!e.I.me)e.I={...e.I,me:1}}else if(k=='em')morreB(v);else if(k=='ez')chegaEz(v);else if(k=='ef')chegaEf(v);else if(k=='h'){const e=BI.get(v);if(e)e.dor=.22}else if(k=='tb')mordido_=1
  else if(k=='pj'){CH=v.cy;if(v.al!==undefined){if(AG.size>40)AG.clear();AG.set(v.X.toFixed(1)+','+v.Z.toFixed(1),v.al)}
   // quem atira é um pirata: o corpo dele não está aqui, só a altura e se é de pistola
   if(v.pi){const o={y:v.pi[0],fl:v.pi[1],f:FB[4],g:{visible:false}};BI.set(v.e,o);chegaPj(v);BI.delete(v.e)}else chegaPj(v)}}
 for(const h of d.h){const e=BI.get(h[0]);if(e)Object.assign(e.I,{px:h[1],pz:h[2],h:h[3],gx:h[4],gz:h[5],w:h[6],lv:h[7],r:h[8],hd:h[9]})}
 bichos(dt);vulto();
 // os tubarões: w a onda onde cada um está, n quem está nadando perto. g: o corpo de quem foi mordido sacode junto
 corposT();PL.nada=!!d.na;PL.bordo=false;PAR.clear();for(const q of d.nd||[])PAR.set(q[0],{on:1,nd:1,g:{position:V(q[1],0,q[2]),rotation:V()}});for(const w of d.tw||[])for(const s of TUB)if(s.on&&s.id===w[0])s.I.w=w[1];
 if(mordido_){mordidoT();mordido_=0}H.g.position.y=0;H.g.rotation.set(0,0,0);if(TUB.some(s=>s.on))tubaroes(dt);
 const tb=TUB.filter(s=>s.on&&s.b),n=BI.size+tb.length,ES=new Float32Array(max(1,n)*NE);let i=0;for(const s of tb){matriz(s.b.J);const p=s.m.position,r=s.m.rotation;ES.set([-1000-s.id,s.b.J.li,s.x,0,s.z,p.x,p.y,p.z,r.x,r.y,r.z,1.13,0,0,0,0,0,100,Math.hypot(cam.position.x-s.x,cam.position.z-s.z)<(s.q?52:46)?s.q=1:s.q=0,s.yaw,90,0],i);i+=NE}
for(const e of BI.values()){const g=e.g,p=g.position,r=g.rotation,b=e.b0;if(e.b.J.li>=0)matriz(e.b.J);
  ES.set([e.id,e.b.J.li,e.x,e.y??0,e.z,p.x,p.y,p.z,r.x,r.y,r.z,g.scale.v,(e.b.m.material?1:0)|(b.visible&&!e.cai?2:0)|(e.cai?4:0)|(e.esc?8:0)|(e.gx===undefined&&!e.f.mol?16:0),b.position.x,b.position.y,b.position.z,b.scale.x-.08,e.hp,e.det||0,e.yaw,e.km,e.nas||0],i);i+=NE}
 const J=[];for(const o of PJS)if(o.on){const m=o.m,q=ROLA[o.k]?qE.setFromEuler(m.rotation):m.quaternion;J.push(Object.keys(VOA).indexOf(o.k),m.position.x,m.position.y,m.position.z,q.x,q.y,q.z,q.w,m.scale.v)}
 SAI=[BUF,ES,Float32Array.from(J.length?J:[0])];const V_={n,j:J.length/9};if(EV.length)V_.ev=EV;
 // quem foi atingido por arma especial: [x, y, z, rumo, altura, raio, quatro patas, desenho, segundos que faltam, número, meio comprimento]
 {const ag=performance.now(),ef=[],EFB={fogo:0,agua:1,gelo:2,raio:3,fantasma:4,fumaca:5,veneno:6};for(const e of BI.values()){if(!e.efe)continue;if(e.efe.ate<ag||e.cai){e.efe=null;continue}if(ef.length>7||e.x===undefined)continue;const h=(e.f.ht||1)*(e.f.ht?1:e.f.e||1)*(e.k==8?.42:1),r=e.f.r||.6;ef.push([e.x,e.y??0,e.z,e.yaw||0,h,r,e.f.fera?1:0,EFB[e.efe.k]|0,(e.efe.ate-ag)/1000,e.id,e.f.fera?max(r*.75,h*(e.k==8?1.6:.52)):0])}if(ef.length)V_.ef=ef}const si=SINAL.filter(s=>s.visible).map(s=>[s.position.x,s.position.y,s.position.z,s.scale.v,s.material.color.g,s.material.color.b].map(v=>+v.toFixed(3)));if(si.length)V_.si=si;if(mVul.visible){const u=mVul.material.uniforms;V_.vu=[mVul.position.x,mVul.position.z,mVul.scale.v,mVul.rotation.y,u.uA.value,u.uTi.value]}if(tremor>0)V_.tr=tremor;{const r=H.g.rotation;if(r.y||r.z)V_.sa=[r.y,r.z,H.g.position.y]}return JSON.stringify(V_)}
''
