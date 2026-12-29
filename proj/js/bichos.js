// as poses dos bichos (js/pose.js, tirado do jogo) em um motor só delas, que roda em outra linha durante a partida. Sai uma linha de matrizes por bicho, e quem dobra o corpo é a placa (sh/bicho*.gdshader)
var window=globalThis,QL=1,SAI=[],console={log(){},error(){},warn(){}},uT={value:0},U={uLuz:{value:1}},PL={x:0,y:0,z:0,vel:0},PAR=new Map(),VIZ=[],estado='jogo',EV=[],CG=[[{a:'#f4ead8'},{a:'#c8763a'},{a:'#4a4440'}]];
const LIN=32,LARG=96,BUF=new Float32Array(LARG*4*48),BX=new Map(),solta=(x,y,z,c,n,o)=>{if(EV.length<12)EV.push(['p',+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),c,n])};
{const cl=(v,a,b)=>v<a?a:v>b?b:v;var Mundo={lerp:(a,b,t)=>a+(b-a)*t,clamp:cl,dif:(a,b)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return d}}}
class Tr{constructor(x=0,y=0,z=0){this.x=x;this.y=y;this.z=z}set(x,y,z){this.x=x;this.y=y;this.z=z}}
class Es{constructor(){this.v=1}setScalar(v){this.v=v}}
//POSE
// {id, k, v, fi, te, O} o corpo é o que veio com a malha
function app_novo(t){const d=JSON.parse(t),N=Object.keys(d.O),b={O:d.O},PA=[],BI=[];for(const k of N){const[x,y,z,p]=d.O[k],q=p?d.O[p]:[0,0,0];b[k]={position:new Tr(x-q[0],y-q[1],z-q[2]),rotation:new Tr(),scale:new Es()};PA.push(p?N.indexOf(p):-1);BI.push(d.O[k])}
 BX.set(d.id,{id:d.id,k:d.k,b,N,L:N.map(k=>b[k]),PA,BI,G:new Float64Array(N.length*12),te:d.te,fi:!!d.fi,x:0,z:0,y:0,yaw:0,vs:0,fa:random()*6,par:random()*14,hum:1,tH:random()*3,q:{com:0,de:0,ol:0,sac:0,cis:0,na:0},oy:0,ox:0,ts:4+random()*22,fala:0});return''}
function app_tira(t){BX.delete(+t);return''}
// matrizes: osso no lugar dele na pose vezes o contrário do lugar dele no corpo parado (que é só um deslocamento)
function linha_(a,l){const{L,PA,BI,G}=a,n=L.length;let o=l*LARG*4;for(let i=0,e=0;i<n;i++,e+=12){const{position:p,rotation:r,scale:s}=L[i];let m0=1,m1=0,m2=0,m4=0,m5=1,m6=0,m8=0,m9=0,m10=1;const x=r.x,y=r.y,z=r.z;
  if(y||z){const a_=cos(x),b=sin(x),c=cos(y),d=sin(y),e_=cos(z),f=sin(z);m0=c*e_;m1=-c*f;m2=d;m4=a_*f+b*e_*d;m5=a_*e_-b*f*d;m6=-b*c;m8=b*f-a_*e_*d;m9=b*e_+a_*f*d;m10=a_*c}else if(x){m5=m10=cos(x);m9=sin(x);m6=-m9}
  if(s.v!==1){const v=s.v;m0*=v;m1*=v;m2*=v;m4*=v;m5*=v;m6*=v;m8*=v;m9*=v;m10*=v}
  let tx=p.x,ty=p.y,tz=p.z;const pa=PA[i];if(pa>=0){const q=pa*12,g0=G[q],g1=G[q+1],g2=G[q+2],g3=G[q+3],g4=G[q+4],g5=G[q+5],g6=G[q+6],g7=G[q+7],g8=G[q+8],g9=G[q+9],g10=G[q+10],g11=G[q+11];
   const a0=g0*m0+g1*m4+g2*m8,a1=g0*m1+g1*m5+g2*m9,a2=g0*m2+g1*m6+g2*m10,a4=g4*m0+g5*m4+g6*m8,a5=g4*m1+g5*m5+g6*m9,a6=g4*m2+g5*m6+g6*m10,a8=g8*m0+g9*m4+g10*m8,a9=g8*m1+g9*m5+g10*m9,a10=g8*m2+g9*m6+g10*m10,X=g0*tx+g1*ty+g2*tz+g3,Y=g4*tx+g5*ty+g6*tz+g7,Z=g8*tx+g9*ty+g10*tz+g11;m0=a0;m1=a1;m2=a2;m4=a4;m5=a5;m6=a6;m8=a8;m9=a9;m10=a10;tx=X;ty=Y;tz=Z}
  G[e]=m0;G[e+1]=m1;G[e+2]=m2;G[e+3]=tx;G[e+4]=m4;G[e+5]=m5;G[e+6]=m6;G[e+7]=ty;G[e+8]=m8;G[e+9]=m9;G[e+10]=m10;G[e+11]=tz;
  const B=BI[i],u=B[0],v=B[1],w=B[2];BUF[o]=m0;BUF[o+1]=m1;BUF[o+2]=m2;BUF[o+3]=tx-m0*u-m1*v-m2*w;BUF[o+4]=m4;BUF[o+5]=m5;BUF[o+6]=m6;BUF[o+7]=ty-m4*u-m5*v-m6*w;BUF[o+8]=m8;BUF[o+9]=m9;BUF[o+10]=m10;BUF[o+11]=tz-m8*u-m9*v-m10*w;o+=12}}
/* {t, u claridade, q, p [[x, y, z, vel]] quem está por perto (o primeiro é a pessoa), l [[linha, id, dt, x, y, z, yaw, vs, tv, na, jp, la, dor, morrendo, inclinação do barco x e z ou nada]]}
   devolve o que aconteceu: ['p', x, y, z, cor, quantos] poeira · ['v', animal, id, distância] voz */
let tVz=0;function app_quadro(t){const d=JSON.parse(t);uT.value=d.t;U.uLuz.value=d.u;QL=d.q;EV=[];VIZ.length=0;for(const[x,y,z,vel]of d.p)VIZ.push({x,y,z,vel,on:true});if(VIZ.length){PL=VIZ[0]}
 for(const v of d.l){const a=BX.get(v[1]);if(!a)continue;const dt=v[2];a.x=v[3];a.y=v[4];a.z=v[5];a.yaw=v[6];a.vs=v[7];a.tv=v[8];a.na=!!v[9];a.jp=v[10];a.la=v[11]??undefined;a.dor=v[12];a.K=v.length>14?{rotation:{x:v[14],y:0,z:v[15]}}:null;
  if(v[13]>0){a.m=v[13];const m=min(1,a.m/.45),e=m*m*(3-2*m);if(a.v0===undefined)a.v0=a.L.map(o=>[o.rotation.x,o.rotation.y,o.rotation.z]);cedeG(a,e)}else{poseG(a,min(.12,dt));fala_(a,dt,hypot(a.x-PL.x,a.z-PL.z))}
  linha_(a,v[0])}
 SAI=[BUF];return EV.length?JSON.stringify(EV):''}
// vozes: baixinhas, de vez em quando, um animal por vez
function fala_(a,dt,D){a.fala=max(0,a.fala-dt*1.6);if(D<20){if((a.ts-=dt*(a.tv>3?4:1))<=0){a.ts=13+random()*30;if(uT.value>tVz&&a.hum!=4){tVz=uT.value+1.6;a.fala=1;EV.push(['v',a.k,a.id,+D.toFixed(1)])}}}}
''
