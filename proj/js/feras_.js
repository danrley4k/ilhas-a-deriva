const {sin,cos,PI,hypot,max,min,floor,abs,pow,atan2,round,ceil,random}=Math;
const {paredeDe,miraPar,PEIXE,CRU,COISAS,chuvaEm,PLANTA,COME,podeCoisa,LENTO,nvPic,FORNO,NOME_F,OFICINA,NAUS,NAU_MAX,PECAS_N,CANHAO,VELN,VELJ,PORTO_J,armaDe,estrago,conserto,chavePeca,GOLES,CASAS:NCASA,TRONCOS,AMARRA,NIVEIS,podeNivel,FEITIO,PILHA,FERRA,usados,cabeMais,quadrados,JAN,GADO,LEITE,voo,paraVoo,lancaF,cruzaParede,furos,estCerca,CORPO,ANDA,LIDA,FLECHA,ARCO,PECAS,DEVOLVE_BAU,naBorda,mapaCasa,bordasDe,pisoDe,podePor,ANDAR,ANDARES,MATERIAL,custoPeca,suf,naEscada,MEIAE,pisoAlto,temTeto:tetoCasa,lugarMovel,MOVEL:TAMO,lugarDe,CASTRO,CRIA:TCRIA,CERCA,PORTEIRA,nvCerca,NIV:NIVO,nvDe,noObjeto,paredeCerca,CAIS:CAISES,NVC,porto,PORTOS,custoBarco,nvCais,noDeque,presentes,ANTES,FAROL,NV,nvFarol,ESPELHO,PISADA,INI,PLAT,VAO,EIXO,ABRE,praFarol,doFarol,baseFarol,pisoFarol,tetoFarol,paredeFarol,encosta,ateBorda,MAR:W,NEBLINA,CEL,MOLDES,FIX,BAU,TIPOS,BICHOS,ITENS:KS,OBRAS,TUTOR,TU_1,TU_NV,INICIANTE,LUGARES,VAGAS,hash,ruido,fbm,costa,lavaM,lavaEm,altM,afunda,dif,clamp,lerp,sorteio}=Mundo;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const FB=Object.entries(BICHOS).map(([tipo,f])=>({tipo,...f}));
const PATA=[[.24,.46],[.08,.12],[-.09,-.22],[-.25,-.58]];
const PJ=[.165,.36];
const PP=[-.425,.64];
let MMON=null;
const mMon=()=>MMON=MMON||MODELO_MONSTRO({carneP,miG,hash,ruido,P,ico3,PI,ss,lerp});
const BI=new Map();
function criaB(id,k,I,tam=1){const alfa=k==14;if(alfa)k=6;if(FB[k].gen){const e=criaPi(id,k,I);e.fan=e.p.fan=1;e.p.malha.material=mFanta(e.p.malha.material);e.p.malha.castShadow=false;return e}if(FB[k].pir)return criaPi(id,k,I);const km=alfa||tam>1.15&&(k==9||k==10)?k+60:k,b=vive(moldeB(km)),g=b.g,f=FB[alfa?14:k];if(QL)preparaB(km,QL);g.scale.setScalar(f.e);const e={id,k,km,alfa,f,I,g,b,b0:sBar(mB0),b1:sBar(mB1),x:null,hp:100,golpe:-1,dor:0,passo:random()*9,vs:0,yaw:0,cai:0,al:0,gi:0,qx:0,qz:0,n:id&7,la:id%2?1:-1};S.add(g,e.b0,e.b1);BI.set(id,e);return e}
const tiraB=e=>{S.remove(e.g,e.b0,e.b1);(e.p?e.p.malha:e.b.m).skeleton.dispose();BI.delete(e.id)};
function fotoB(d){
 const vi=new Set();for(const[i,l]of d.l){const I=i==MOLI.i?MOLI:LUG[i];if(!I||!I.m)continue;for(const[id,k,x,z,yaw,hp,golpe,vs,ay,fl,nb,nu,nw]of l){vi.add(id);let e=BI.get(id);if(!e){e=criaB(id,k,I,ay);if(k==10)sonoro('monstro',x,z,110);if(ay>1&&(k==9||k==10)){e.tam=ay;e.f={...e.f,r:e.f.r*ay,ht:e.f.ht*ay};e.g.scale.setScalar(ay)}e.x=x;e.z=z;e.yaw=yaw}if(e.cai)continue;if(hp<e.hp&&e.hp-hp>.5)e.dor=e.p?1:.22;if(e.p){if((nb||0)!==(e.nb||0)){e.nb=nb||0;e.lu=e.lw=undefined;if(e.y!=null){e.pu=0;e.px=e.x;e.py=e.y;e.pz=e.z}}e.nu=nu;e.nw=nw;e.ay=ay;e.fl=fl|0}else e.fu=fl|0;e.tx=x;e.tz=z;e.ty=yaw;e.hp=hp;e.v=vs;if(e.esc&&golpe>-2&&hypot(x-PL.x,z-PL.z)<30){sonoro('silva',x,z,34);solta(x,e.y+.1,z,'#e8d3a0',12,{e:.7,vy:2.6,f:2})}e.esc=golpe==-2;if(golpe>=0&&e.golpe<0){e.golpe=golpe;if(e.k>5&&hypot(x-PL.x,z-PL.z)<30)e.k>14?0:e.k==6?sonoro('rosna',x,z,34):e.k==7?sonoro('urra',x,z,60):e.k==8?sonoro('silva',x,z,30):0}}}
 for(const e of BI.values())if(!vi.has(e.id)&&!e.cai)tiraB(e);chegaNavios(d.n);
 const u=new Map(d.u.map(s=>[s[0],s]));for(const s of TUB)if(s.on&&!u.has(s.id))s.on=false;for(const q of d.u)if(!TUB.some(s=>s.on&&s.id===q[0])){const s=TUB.find(s=>!s.on);if(s){s.id=q[0];s.on=true;s.x=1e6}}TUB.forEach(s=>{const q=s.on&&u.get(s.id);if(!q){s.on=false;return}s.tx=q[1];s.tz=q[2];s.ty=q[3];if(!s.on||hypot(s.x-q[1],s.z-q[2])>25){s.x=q[1];s.z=q[2];s.yaw=q[3]}s.on=true})}
const qB1=new T.Quaternion();
const vB1=V();
const EIY=V(0,1,0);
const LPA=hypot(...PJ);
const LPB=hypot(PP[0]-PJ[0],PP[1]-PJ[1]);
const EL0=atan2(PJ[0],PJ[1]);
const EL1=atan2(PP[0]-PJ[0],PP[1]-PJ[1]);
function patasB(b){return b.pb||(b.pb=LADO.flatMap(s=>PATA.map(([z,g],i)=>{const l=(s>0?'E':'D')+i,q=i==3?.9:1,dx=s*cos(g),dz=sin(g);return{o:b['l'+l],p:b['m'+l],s,i,q,h:b.O['l'+l],n:V(-dz,0,dx),g:atan2(dx,dz),x:s*.48+dx*PP[1]*q,z:z+dz*PP[1]*q}})))}
const giraP=(P,yw,t1,t2)=>{P.o.quaternion.setFromAxisAngle(EIY,yw).multiply(qB1.setFromAxisAngle(P.n,t1));P.p.quaternion.setFromAxisAngle(P.n,t2)};
function pisaP(P,x,y,z,hx,hy,hz){const vx=x-hx,vy=y-hy,vz=z-hz,r=hypot(vx,vz),a=LPA*P.q,l=LPB*P.q,d=clamp(hypot(r,vy),abs(a-l)+.01,(a+l)*.998),e=atan2(vy,r)+Math.acos(clamp((a*a+d*d-l*l)/(2*a*d),-1,1)),t1=e-EL0;P.o.position.set(hx,hy,hz);giraP(P,dif(P.g,atan2(vx,vz)),t1,dif(0,atan2(vy-a*sin(e),r-a*cos(e))-EL1-t1))}
function poseB(e,dt,d){
 const b=e.b,v_=e.vs/e.f.e,w=ss(.08,1.1,e.vs),t=uT.value+e.id*1.7,g=e.golpe,h=e.dor>0?sin(min(1,e.dor/.22)*PI):0,r=e.k==3?.6:1,S0=clamp(.20+.075*v_,.2,.46),du=.58,W=nadaB(e,dt,v_);
 e.fp=((e.fp??e.n*.13)+dt*v_*du/S0)%1;const f=e.fp*2*PI;
 e.al=lerp(e.al,d<e.f.ag*1.15||e.hp<100&&d<22?1:0,1-Math.exp(-dt*6));
 const k1=g>=0?ss(0,.32,g)*(1-ss(.42,.5,g)):0,k2=g>=0?ss(.42,.5,g)*(1-ss(.58,.85,g)):0,c=b.corpo;
 c.position.set(sin(f)*.012*w,.45+sin(2*f)*.012*w+sin(t*2.1)*.010*(1-w)-.10*h+.11*k1-.07*k2-.03*e.al*(1-w),-.12*k1+.28*k2-.1*h);c.rotation.set(-.40*k1+.32*k2-.22*h-.07*e.al,sin(f)*.035*w,sin(f+.8)*.035*w);c.scale.set(1+.1*h,1-.16*h,1+.1*h);
 // os pés se alternam em dois grupos de quatro; ele corre de lado, então o passo segue o rumo do corpo no mundo
 const mx=sin(-e.gi||0)*S0*w,mz=cos(e.gi||0)*S0*w,inq=(e.n&3);for(const P of patasB(b)){let p=(e.fp+(P.i%2)*.5+(P.s>0?0:.5)+P.i*.03)%1,x=P.x,z=P.z,y=0;if(p<du){const s=.5-p/du;x+=mx*s;z+=mz*s}else{const s=(p-du)/(1-du),q=s*s*(3-2*s)-.5;x+=mx*q;z+=mz*q;y=.15*sin(PI*s)*w}
  // parado: de vez em quando troca uma pata de lugar; no preparo do bote as da frente saem do chão
  if(P.i==inq&&w<.9){const q=max(0,sin(t*.9+P.s)-.90)*10*(1-w);y+=.10*q;x+=P.s*.05*q}if(P.i==0){y+=k1*.34;z+=k1*.16+k2*.10;x-=P.s*.10*k1}x*=1+.05*h+.03*e.al;if(W){const q=e.nf*1.4+P.i*.85+(P.s>0?0:PI);x=lerp(x,P.x*1.06,W);z=lerp(z,P.z+.17*sin(q),W);y=lerp(y,.20+.13*cos(q),W)}
  vB1.set(P.h[0],P.h[1]-.45,P.h[2]).multiply(c.scale).applyEuler(c.rotation);pisaP(P,x,y,z,vB1.x+c.position.x,vB1.y+c.position.y,vB1.z+c.position.z)}
 for(const l of['E','D']){const s=l=='E'?1:-1,m=s>0?.8:1.05,o=.06+.07*sin(t*1.9+s)+e.al*(.16+.16*sin(t*6.5*r+s*1.4)),x=b['b'+l];x.rotation.set(sin(t*1.25+s)*.05-.5*e.al*m-.95*k1*m+.75*k2+sin(f+s)*.05*w,s*(.2*e.al+.38*k1-.5*k2)+sin(f+s)*.07*w,s*.10*e.al*sin(t*1.7+s));b['p'+l].rotation.x=-lerp(o+.50*k1,-.08,k2);
  const v=clamp(dif(e.g.rotation.y,atan2(PL.x-e.x,PL.z-e.z)),-.6,.6)*(d<16?1:0),y=b['o'+l];y.rotation.set(-.12*k1+.1*sin(t*1.1+s)*(1-e.al)+.5*h,lerp(y.rotation.y,v,1-Math.exp(-dt*7)),s*-.05+.06*sin(t*.8+s*2));y.scale.setScalar(1-.3*h)}}
function caiB(e,dt){
 const t0=e.cai,t=e.cai+=dt,s=e.f.e,k=min(1,t/.42),q=k*k*(3-2*k),b=e.b;if(t<.7)e.b.m.material=mBi;
 e.g.rotation.set(0,e.g.rotation.y,q*PI*e.la);e.g.position.y=e.y+(sin(PI*k)*.8+q*.83+(t>.42&&t<.68?sin((t-.42)/.26*PI)*.13:0)-max(0,t-1.7)*1.25)*s;
 if(t0<.42&&t>=.42&&hypot(PL.x-e.x,PL.z-e.z)<60)solta(e.x,e.y+.1,e.z,e.k==1?'#ffffff':e.k==0?'#e6d3a0':'#6b5f5c',round(7*s),{e:1.1*s,f:1.8,vy:1.6,g:-6,s:.09,c:.6});
 const u=Math.exp(-max(0,t-.4)*2.2),z=ss(.1,.6,t);for(const P of patasB(b)){P.o.position.set(...P.h);const tr=sin(t*26+P.i*1.9+P.s)*u;giraP(P,-P.s*(P.i-1.5)*.14*z,-z*.25+tr*.16,-z*1.15+tr*.22)}for(const l of['E','D']){const x=l=='E'?1:-1;b['b'+l].rotation.set(-z*.5+sin(t*17+x)*.15*u,-x*z*.45,0);b['p'+l].rotation.x=-.40*z}
 b.corpo.position.set(0,.45,0);b.corpo.rotation.set(0,0,0);b.corpo.scale.set(1,1,1)}
const nadaB=(e,dt,v)=>{e.sw=lerp(e.sw||0,e.na?1:0,1-Math.exp(-dt*5));if(e.sw<.004)e.sw=0;else e.nf=(e.nf||0)+dt*(5+min(v,5)*1.1)*(e.k==7?.72:1);return e.sw};
function remaF(e,b,W,livre){const f=e.nf,q=W*livre;for(const[n,s]of[['f1',0],['f2',PI],['t1',PI*.6],['t2',PI*1.6]]){const t=n[0]=='t',p=f+s,x=b[n].rotation,y=b[n+'b'].rotation,z=b[n+'c'].rotation;x.x=lerp(x.x,t?.42-.42*sin(p):-.62-.58*sin(p),q);y.x=lerp(y.x,t?-.45-.50*max(0,cos(p)):.30+.75*max(0,cos(p)),q);z.x=lerp(z.x,t?.55:.35+.3*sin(p),q)}
 b.raiz.rotation.x-=.15*q;b.raiz.position.y+=.022*sin(f*2)*W;b.corpo.rotation.z+=sin(f)*.055*W;b.corpo.rotation.y+=sin(f+.7)*.05*W;b.cab.rotation.x=lerp(b.cab.rotation.x,-.04+.05*sin(f*2+.6),q);b.rb.rotation.x=lerp(b.rb.rotation.x,-.12,W);b.rb.rotation.y+=sin(f*.5)*.25*W}
function poseF(e,dt,d){
 const b=e.b,t=uT.value+e.id*1.7,g=e.golpe,k=e.k,v_=e.vs/e.f.e,w=ss(.08,1,e.vs),h=e.dor>0?sin(min(1,e.dor/.22)*PI):0,k1=g>=0?ss(0,.32,g)*(1-ss(.42,.5,g)):0,k2=g>=0?ss(.42,.5,g)*(1-ss(.58,.85,g)):0;
 e.al=lerp(e.al,!e.esc&&(d<e.f.ag*1.25||e.hp<100&&d<22)?1:0,1-Math.exp(-dt*6));const A=e.al,W=nadaB(e,dt,v_);
 if(k==8){e.sob=lerp(e.sob??(e.esc?0:1),e.esc?0:1,1-Math.exp(-dt*(e.esc?3:14)));const s=e.sob;e.fp=(e.fp||0)+dt*(1.5+v_*3.2+1.6*W);e.g.position.y-=(1-s)*.125*e.f.e;
  const a=lerp(.55,.42,w)*lerp(1,.75,A)+.16*W,c=(1-s)*.55;['b1','b2','b3','b4','b5'].forEach((n,i)=>b[n].rotation.set(0,sin(e.fp-i*1.05-.6)*a+c,0));b.corpo.rotation.set(0,sin(e.fp)*.22*(1-A*.6),0);
  const er=(A*s*(1-k2*.85)+k1*.35)*(1-.55*W)+.14*W;b.a1.rotation.set(-.62*er+.10*k2,sin(e.fp+.9)*.3*(1-A),0);b.a2.rotation.set(-.55*er-.05*k2,sin(e.fp+1.7)*.3*(1-A)+sin(t*1.7)*.14*A,0);b.cab.rotation.set(1.05*er-.35*k1-.10*k2,sin(t*1.7+.6)*-.12*A-c*.5,sin(t*1.1)*.05);
  b.corpo.position.set(0,.07,-.16*k1+.34*k2);b.corpo.scale.set(1+.15*h,1-.2*h,1);const l=!e.esc&&(t*1.4%1)<.35?1:.02;b.lin.scale.set(1,1,l);b.lin.rotation.x=sin(t*34)*.25;b.boc.rotation.x=(.05*A*s*(.6+.4*sin(t*2.3))+.75*k1+1.05*k2)*(1-k2*.15);{const q=1-s,o=q>.03;b.mon.position.y=o?.125*q:-.4;b.mon.scale.set(o?.55+.45*q:.001,o?q:.001,o?.55+.45*q:.001);b.a2.rotation.x-=.13*q;b.cab.rotation.x-=.03*q}return}
 const u=k==7,co=u?ss(3,4.6,e.vs):ss(2.6,4,e.vs),pas=u?.95:.62;e.fp=((e.fp??e.n*.13)+dt*v_/(pas*(1.7+co*1.3)))%1;const f=e.fp*2*PI,am=(u?.42:.50)*w*(1+co*.35);
 // andando, as pernas em diagonal; correndo, as da frente juntas e as de trás juntas
 for(const[n,a,c]of[['f1',0,0],['f2',PI,.5],['t1',PI,PI],['t2',0,PI+.5]]){const p=f+lerp(a,c,co),q=n[0]=='t';b[n].rotation.x=-sin(p)*am+(q?.10*A:0);b[n+'b'].rotation.x=(q?-1:1)*-max(0,cos(p))*am*(q?1.25:-1.35)*1;b[n+'c'].rotation.x=max(0,cos(p))*am*.6}
 const R=b.raiz,er=u?k1*.85+(g>=0?ss(.42,.46,g)*0:0):0,zt=-.5;R.rotation.x=-er+k2*(u?.10:.06)-.05*h;R.position.set(0,zt*sin(-er)+abs(sin(f))*(.02+.05*co)*w-(u?0:.07*k1),zt-zt*cos(er)+(u?.35*k2:-.14*k1+.55*k2));
 if(u){for(const n of['t1','t2'])b[n].rotation.x+=er*.95;for(const n of['f1','f2']){b[n].rotation.x+=-1.35*k1-.35*k2;b[n+'b'].rotation.x+=-.5*k1}}else for(const n of['f1','f2']){b[n].rotation.x+=-.55*k2+.25*k1;b[n+'b'].rotation.x+=-.5*k1}
 const c=b.corpo;c.rotation.set(sin(f+.6)*.09*co*w,0,sin(f)*.03*w*(1-co));c.scale.set(1+.07*h,1-.10*h+(1-w)*.012*sin(t*2),1+.05*h);
 const ol=clamp(dif(e.g.rotation.y,atan2(PL.x-e.x,PL.z-e.z)),-.8,.8)*(d<18&&A>.3?1:0);e.ol=lerp(e.ol||0,ol,1-Math.exp(-dt*6));
 b.cab.rotation.set((u?.16:.10)-.16*A*(1-k2)-.30*k1*(u?0:1)+.22*k2+sin(t*.9)*.05*(1-A)+er*.6,e.ol+sin(t*.5)*.25*(1-A)*(1-w),0);if(e.uvT>0){const q=ss(0,.25,e.uvN-e.uvT)*ss(0,.25,e.uvT);b.cab.rotation.x=lerp(b.cab.rotation.x,-1.05,q);b.cab.rotation.y*=1-q;c.rotation.x-=.16*q}b.boca.rotation.x=(e.uvT>0?.32:0)+.004+A*(.14+.05*sin(t*7))+.50*k1+.12*k2*(1-k2);b.rb.rotation.set(u?0:.25-.55*A,sin(t*(A>.5?3:1.6))*.22,0);if(W)remaF(e,b,W,max(0,1-k1-k2))}
const CAMP=Array.from({length:10},()=>[0,0]);
const poeC=(i,x,y)=>{const p=CAMP[i];p[0]=x;p[1]=y};
const angP=new Float64Array(7);
function caminhoP(L,n,passo){let i=0,f=0,x=L[0][0],y=L[0][1],a0=0;for(let k=0;k<n;k++){let falta=passo,X=x,Y=y;while(falta>1e-6&&i<L.length-1){const A=L[i],B=L[i+1],l=hypot(B[0]-A[0],B[1]-A[1])||1e-6,r=l*(1-f);if(r>falta){f+=falta/l;falta=0}else{falta-=r;i++;f=0}const C=L[min(i,L.length-1)],D=L[min(i+1,L.length-1)];X=lerp(C[0],D[0],f);Y=lerp(C[1],D[1],f)}
  let a=falta>passo*.5?a0+.55:atan2(X-x,Y-y);while(a-a0>PI)a-=2*PI;while(a-a0<-PI)a+=2*PI;angP[k]=a-a0;a0=a;x=X;y=Y}return angP}
function abracaP(e,dt,t,Q_,b,g){const q=e.abr||(e.abr={w:0,r:-1,hd:-99,ts:0,s:(e.id*1.7)%6.28,ap:0,ta:2+random()*3}),s=sin(e.yaw),c=cos(e.yaw);
 // a borda só é procurada quando ele abraça ou vai abraçar; e, se a de antes ainda vale (convés aqui, água um passo antes), não procura de novo
 const vai=e.nas>.97&&g<0&&sin(t*.40+q.s)>-.60;if((q.ts-=dt)<=0&&(vai||q.w>.002)){q.ts=.25;const em=r=>noConves(e.x+s*r,e.z+c*r);if(!(q.r>0&&em(q.r)>-50&&(q.r<.16||em(q.r-.15)<-50))){q.r=-1;for(let r=.15;r<3.2*Q_&&q.r<0;r+=.15)if(em(r)>-50)q.r=r}if(q.r>0){q.hd=em(q.r+.45);if(q.hd<-50)q.hd=em(q.r)}}
 const quer=q.r>0&&vai;q.w=clamp(q.w+(quer?dt*1.25:-dt*(g>=0?7:1.5)),0,1);if(q.w<=.002)return;
 const alto=q.hd>.95,bo=alto?.86:.14,W=ss(0,1,q.w);if(q.w>.95&&(q.ta-=dt)<0){q.ta=2.6+random()*2.6;q.ap=1;if(hypot(PL.x-e.x,PL.z-e.z)<45){const x=e.x+s*(q.r+.1),z=e.z+c*(q.r+.1);solta(x,q.hd+bo+.1,z,'#c79458',[3,6,10][QL],{e:.5*Q_,vy:2.0,f:1.4});solta(e.x+s*q.r*.7,.2,e.z+c*q.r*.7,'#eafffb',[3,6,10][QL],{e:.5*Q_,vy:1.6,f:1})}}
 q.ap=max(0,q.ap-dt*1.25);const a=sin(PI*q.ap),R=q.r,H=q.hd+bo-e.y,D=q.hd-e.y,on=.05*Q_*sin(t*2.1+q.s),L=CAMP;
 poeC(0,0,0);poeC(1,R-(.44-.06*a)*Q_,H*.60);poeC(2,R-.10*Q_,H+(.26-.10*a)*Q_);poeC(3,R+.42*Q_,H+(.10-.14*a)*Q_);poeC(4,R+(.86-.10*a)*Q_,D+(alto?.42:.20)*Q_);poeC(5,R+(1.42-.22*a)*Q_,D+.17*Q_+on);poeC(6,R+(1.92-.34*a)*Q_,D+.36*Q_-on);poeC(7,R+(1.86-.40*a)*Q_,D+.80*Q_);poeC(8,R+(1.50-.34*a)*Q_,D+.86*Q_);poeC(9,R+(1.46-.3*a)*Q_,D+.60*Q_);
 const A=caminhoP(L,7,.62*Q_);for(let i=0;i<7;i++){const r=b['s'+i].rotation;r.x=lerp(r.x,A[i],W);r.z=lerp(r.z,.07*sin(t*1.15-i*.75+q.s)*(i>0?1:.4)+(i>3?.10*sin(t*.6+q.s):0),W)}}
function morreT(e,dt){const t0=e.cai,t=e.cai+=dt,b=e.b,Q_=e.tam||1,m=e.mo||(e.mo={y:e.y-ondaR(e.x,e.z),x:Array.from({length:7},(_,i)=>b['s'+i].rotation.x),z:Array.from({length:7},(_,i)=>b['s'+i].rotation.z)}),k=pow(ss(.30,1.45,t),1.5),pas=v=>t0<v&&t>=v,s=sin(e.yaw),c=cos(e.yaw),perto=hypot(PL.x-e.x,PL.z-e.z)<60;b.m.material=t<.10?mBiF:mBi;
 for(let i=0;i<7;i++){const r=b['s'+i].rotation,tr=sin(t*58+i*1.9)*.10*(1-ss(.15,.45,t)),mo=.11*sin(t*3.1-i*.85)*ss(1,1.5,t);r.x=lerp(m.x[i],i?-.17-.05*sin(i*2.1):-.62,k)+tr+mo;r.z=lerp(m.z[i],.10*e.la*sin(i*1.3+1),k)}
 e.y=ondaR(e.x,e.z)+m.y-.25*Q_*k-pow(max(0,t-1.9),1.5)*.62*Q_;e.g.position.y=e.y;if(!perto)return;
 if(pas(.02))solta(e.x,e.y+1.3*Q_,e.z,'#43204f',[6,12,20][QL],{e:.5*Q_,f:2,vy:1.8,g:-9,s:.055,v:.8});
 for(let j=0;j<4;j++)if(pas(1.16+j*.06)){const r=-(.6+j*.95)*Q_,x=e.x+s*r,z=e.z+c*r,y=ondaR(x,z);solta(x,y+.1,z,'#eafffb',[5,9,15][QL],{e:.6*Q_,vy:3.2-.4*j,f:1.8});if(QL)ondinha(x,z,.8)}
 if(t>1.4&&t<4&&random()<dt*[6,12,20][QL]){const r=-random()*2.6*Q_;solta(e.x+s*r,ondaR(e.x,e.z)+.05,e.z+c*r,'#e6fbff',1,{e:.4,vy:.7,f:.3,g:-2.4,s:.05,v:.5})}}
const TIN={on:false,t0:0,x:0,z:0,r:1};
function morreO(e,dt){const t0=e.cai,t=e.cai+=dt,b=e.b,Q_=e.tam||1,m=e.mo||(e.mo={y:e.y-ondaR(e.x,e.z),yaw:e.yaw}),pas=v=>t0<v&&t>=v,perto=hypot(PL.x-e.x,PL.z-e.z)<70,k=ss(.45,2.1,t),tr=1-ss(.2,.65,t);b.m.material=t<.14?mBiF:mBi;
 e.y=ondaR(e.x,e.z)+m.y+.10*sin(t*2.2)*Q_*(1-k)-.12*Q_*k-pow(max(0,t-2.5),1.5)*.60*Q_;e.g.position.y=e.y;e.g.rotation.set(-.30*k+sin(t*47)*.05*tr,m.yaw+.35*k*e.la,e.la*1.02*k+sin(t*39)*.10*tr);
 b.corpo.scale.set(1+.13*k+.06*sin(t*30)*tr,1-.27*k-.06*sin(t*30)*tr,1-.05*k);for(const s of LADO)b[s>0?'bE':'bD'].rotation.set(lerp(0,.75,k)+.10*sin(t*2.6+s),s*.25*k,-s*.45*k);
 if(pas(.05)){TIN.on=true;TIN.t0=uT.value;TIN.x=e.x;TIN.z=e.z;TIN.r=Q_}if(!perto)return;const s=sin(e.yaw),c=cos(e.yaw);
 if(t<.9&&random()<dt*[16,34,60][QL])solta(e.x+(.93*c-.03*s)*Q_,e.y+.45*Q_,e.z+(-.93*s-.03*c)*Q_,'#2a1436',1,{e:.15*Q_,f:.7,vy:3.4*(1-t*.6),vx:1.3*c,vz:-1.3*s,g:-9,s:.085,v:.9});
 if(pas(1.45)){const y=ondaR(e.x,e.z);solta(e.x,y+.1,e.z,'#eafffb',[10,18,30][QL],{e:1.2*Q_,vy:3,f:2.2});if(QL)ondinha(e.x,e.z,1)}
 if(t>1.8&&t<4.8&&random()<dt*[8,18,32][QL])solta(e.x,ondaR(e.x,e.z)+.05,e.z,'#e6fbff',1,{e:.8*Q_,vy:.9,f:.4,g:-2.4,s:.06,v:.6})}
function caiF(e,dt){if(e.f.mol){e.k==10?morreO(e,dt):morreT(e,dt);return}const t0=e.cai,t=e.cai+=dt,k=min(1,t/.5),q=k*k*(3-2*k),b=e.b,s=e.f.e;
 if(t<.7)e.b.m.material=mBi;e.g.rotation.set(0,e.g.rotation.y,q*(e.k==8?PI:PI*.5)*e.la);e.g.position.y=e.y+(e.k==8?.14*q:e.k==7?.34*q:.13*q)*s+sin(PI*k)*.22*s-max(0,t-1.7)*1.1*s;
 for(const n in b)if(b[n].isBone&&/^[ft]\db?$/.test(n))b[n].rotation.x=lerp(b[n].rotation.x,n[2]?.5:-.25+(n[0]=='t'?.4:0),1-Math.exp(-dt*5));if(b.cab)b.cab.rotation.x=lerp(b.cab.rotation.x,.35,1-Math.exp(-dt*4));if(b.boca)b.boca.rotation.x=.3;
 if(t0<.42&&t>=.42&&hypot(PL.x-e.x,PL.z-e.z)<60)solta(e.x,e.y+.1,e.z,e.k==7?'#ffffff':'#d9c8a0',round(8*s),{e:1.1*s,f:1.8,vy:1.6,g:-6,s:.09,c:.6})}
const MOLI={i:LUG.length,x:0,z:0,sink:0,m:{}};
const BATE1=[.05,.12,.22,.30,.28,.22,.12];
const BATE2=[.34,.32,.26,.18,.10,.02,-.06];
function bichoM(e,dt,q){
 const k=1-Math.exp(-dt*9);if(hypot(e.tx-e.x,e.tz-e.z)>8){e.x=e.tx;e.z=e.tz}else{e.x+=(e.tx-e.x)*k;e.z+=(e.tz-e.z)*k}e.yaw+=dif(e.yaw,e.ty)*k;e.dor=max(0,e.dor-dt);if(e.golpe>=0&&(e.golpe+=dt*LENTO)>.85)e.golpe=-1;e.nas=min(1,(e.nas||0)+dt*.55);
 const Q_=e.tam||1,t=uT.value*(Q_>1.15?.74:1)+e.id*2.1,b=e.b,g=e.golpe,n=ss(.20,1,e.nas),d=hypot(PL.x-e.x,PL.z-e.z),a=ondaR(e.x,e.z),h=e.dor>0?sin(min(1,e.dor/.22)*PI):0,g0=g-dt*LENTO;e.b.m.material=e.dor>.12?mBiF:mBi;
 if(e.k==10){e.y=a-(1.9*(1-n)+.24)*Q_+sin(t*1.1)*.07;e.g.position.set(e.x,e.y,e.z);e.g.rotation.set(sin(t*.9)*.05,e.yaw,sin(t*.7)*.05);b.corpo.scale.set(1+.04*sin(t*1.6)+.08*h,1-.05*sin(t*1.6)-.10*h,1);if(Q_>1.15&&n>.9&&d<70){e.ja=(e.ja??2+random()*3)-dt;if(e.ja<0)e.ja=4+random()*5;if(e.ja<.8&&random()<dt*(QL?46:22)){const c=cos(e.yaw),s=sin(e.yaw);solta(e.x+(.93*c-.03*s)*Q_,e.y+.52*Q_,e.z+(-.93*s-.03*c)*Q_,'#eafffb',1,{e:.12*Q_,f:.5,vy:4.6,vx:1.1*c,vz:-1.1*s,g:-9,s:.075,v:.95})}}for(const s of LADO)b[s>0?'bE':'bD'].rotation.set(sin(t*1.1+s)*.07,sin(t*.8+s*2)*.12,s*(sin(t*1.3+s)*.09-.03))}
 else{e.y=a-(4.4*(1-n)+.35)*Q_;e.g.position.set(e.x,e.y,e.z);e.g.rotation.set(0,e.yaw,0);const k1=g>=0?ss(0,.30,g)*(1-ss(.40,.5,g)):0,k2=g>=0?ss(.40,.5,g)*(1-ss(.62,.85,g)):0,D=clamp(((e.v||e.dg||3)/Q_-1)/3.6,0,1);if(e.v)e.dg=e.v;
  for(let i=0;i<7;i++){const s=b['s'+i],o=(1-k2)*(1-k1*.6);s.rotation.set((sin(t*1.35-i*.7)*.13+.045*i-.06)*o-.20*k1*(i<5?1:-.6)+lerp(BATE1[i],BATE2[i],D)*1.42*k2+h*.10*(i>2?-1:0),0,sin(t*1.05-i*.8+1)*.12*o)}
  abracaP(e,dt,t,Q_,b,g);
  if(g0<.5&&g>=.5){const x=e.x+sin(e.yaw)*(e.dg||3),z=e.z+cos(e.yaw)*(e.dg||3);if(d<40){const yb=max(.6,noConves(x,z,8)+.2);solta(x,yb,z,'#eafffb',Q_>1?20:12,{e:.8*Q_,vy:3.6,f:3});solta(x,yb,z,'#c79458',Q_>1?9:4,{e:.6,vy:2.4,f:2});sonoro('tentaculo',x,z,50);if(!calmo&&d<14)tremor=max(tremor,.30*(1-d/14))}}
  if(e.nas<.9&&random()<dt*26&&d<60)solta(e.x,a+.1,e.z,'#f2fffd',2,{e:.8,vy:3,f:1.6,g:-8,s:.07})}
 if(e.dor<=0)e.im=0;else if(!e.im){e.im=1;if(d<50){const y=e.y+(e.k==9?1.7:1)*Q_;impacto(e.x,y,e.z,.9,0);solta(e.x,y,e.z,'#5b2b6e',8,{f:3,vy:2.4,g:-9,s:.05,v:.5})}}
 {const n=QL>0&&d<detD()*2+(e.det?1:0)&&temB(e.km,QL)?QL:0;if(n!==(e.det||0)){e.det=n;e.b.m.geometry=moldeB(e.km,n).g}}
 const v=e.nas>.6;e.b0.visible=e.b1.visible=v;if(v){const y=a+(e.k==9?.8+2.7*Q_:1.35*Q_+(Q_>1?.5:0)),w=.95*min(1.5,Q_),q=max(.001,e.hp/100);e.b0.position.set(e.x,y,e.z);e.b0.scale.set(w+.08,.17,1);e.b1.position.copy(e.b0.position);e.b1.center.set(.5/q,.5);e.b1.scale.set(w*q,.1,1)}}
function vulto(){if(!GBI[700]&&PL.bordo&&KJ().nau){preparaB(69,0,-1);preparaB(70,0,-1)}let c=null,x=0,z=0,n=0;for(const e of BI.values())if(e.f.mol){if(e.k==10)c=e;else if(!e.cai){x+=e.x;z+=e.z;n++}}const u=mVul.material.uniforms.uA,q=c&&!c.cai?c.nas||0:0,ti=mVul.material.uniforms.uTi;ti.value=0;if(TIN.on&&!q){const v=(uT.value-TIN.t0)/9;if(v>1||v<0||hypot(TIN.x-PL.x,TIN.z-PL.z)>90){TIN.on=false;mVul.visible=false;return}ti.value=max(.001,v);u.value=ss(0,.05,v)*(1-ss(.45,1,v))*.92;mVul.position.set(TIN.x,0,TIN.z);mVul.scale.setScalar(6.5*TIN.r);mVul.rotation.y=TIN.t0%6;mVul.visible=true;return}if(!q||hypot(c.x-PL.x,c.z-PL.z)>70){mVul.visible=false;return}
 u.value=ss(0,.16,q)*(1-.45*ss(.45,1,q))*.78;if(n==4)mVul.position.set(x/4,0,z/4);else if(!mVul.visible)mVul.position.set(c.x,0,c.z);mVul.scale.setScalar((6.4+3.2*ss(0,.8,q))*(c.tam||1));mVul.rotation.y=c.yaw;mVul.visible=true}
let vsN=0;
function vivaQ(o,dt,x,y,z,D,r=2.4,minimo=1){const n=(D>10||!QL)&&!naVista(x,y,z,r,D)?4:D>30?2:minimo;o.dq=(o.dq||0)+dt;if(n>1&&(vP+(o.nq??(o.nq=vsN++)))%n)return 0;const d=min(.12,o.dq);o.dq=0;return d}
function caiMon(e,dt){const t0=e.cai,t=e.cai+=dt;if(t<.7)e.b.m.material=mBi;mMon().cai(e,t,e.y,e.g);if(t0<.5&&t>=.5&&hypot(PL.x-e.x,PL.z-e.z)<60)solta(e.x,e.y+.1,e.z,{15:'#8fe07a',21:'#8d877c'}[e.k]||'#d9cfb8',round(9*e.f.e),{e:1.1*e.f.e,f:1.8,vy:1.8,g:-6,s:.09,c:.6})}
function bichos(dt){
 navios(dt);boiaParados(dt);tirosB(dt);const q=1-Math.exp(-dt*9);uBra.value=.6+.22*sin(uT.value*2.6);
 for(const e of BI.values()){
  if(e.p){pirata(e,dt,q);continue}if(e.cai){e.f.mon?caiMon(e,dt):e.f.fera?caiF(e,dt):caiB(e,dt);if(e.cai>(e.f.mol?5.2:2.6))tiraB(e);continue}if(e.f.mol){bichoM(e,dt,q);continue}
  const mx=e.tx-e.x,mz=e.tz-e.z;if(hypot(mx,mz)>8){e.x=e.tx;e.z=e.tz}else{e.x+=mx*q;e.z+=mz*q}e.yaw+=dif(e.yaw,e.ty)*q;e.dor=max(0,e.dor-dt);
  let h=altI(e.I,e.x,e.z)-e.I.sink;const g0=e.golpe,bo_=h<.2?ondaR(e.x,e.z,1)-(e.f.fera?e.k==8?.12:.62:.34)*e.f.e:-99;e.na=bo_>h+.05;if(e.na){h=bo_;if(e.vs>.6&&random()<dt*e.vs*3.2&&hypot(e.x-PL.x,e.z-PL.z)<60)solta(e.x+(random()-.5)*.8,.1,e.z+(random()-.5)*.8,'#f2fffd',2,{f:1.3,vy:1.7,s:.05*e.f.e,v:.6})}if(e.saP>0){e.saP-=dt;h+=sin(PI*clamp(1-e.saP/e.saT,0,1))*(e.k==3?1.7:.95)}e.y=e.y==null?h:e.saP>0?h:lerp(e.y,h,1-Math.exp(-dt*14));e.vs=lerp(e.vs,e.v||0,1-Math.exp(-dt*10));e.passo+=dt*(2+e.vs*1.7);if(e.golpe>=0&&(e.golpe+=dt)>.85)e.golpe=-1;
  const d=hypot(PL.x-e.x,PL.z-e.z);if(d<32&&e.vs>.4&&e.I.m.b=='vulcao'&&random()<dt*9&&lavaEm(e.I,e.x,e.z))solta(e.x,e.y+.1,e.z,'#ff8a2a',2,{e:.9*e.f.e,f:1,vy:2.4,g:-5,s:.045,v:.7});      // atravessando a lava: fagulhas
  const v=!e.esc&&(e.hp<100||d<9),s=e.f.e,bote=e.golpe>=0?ss(.42,.5,e.golpe)*(1-ss(.58,.85,e.golpe))*.3*s:0;
  // passeia meio de lado, como caranguejo, e fica de frente para brigar; o corpo acompanha a ladeira
  e.gi=lerp(e.gi,!e.f.fera&&e.golpe<0&&e.vs>.6&&d>4.5?.75*e.la:0,1-Math.exp(-dt*5));const y=e.yaw+e.gi;if(d<35&&++e.n%6==0||e.gx===undefined){e.gx=e.na?0:(altI(e.I,e.x+.6*s,e.z)-altI(e.I,e.x-.6*s,e.z))/(1.2*s);e.gz=e.na?0:(altI(e.I,e.x,e.z+.6*s)-altI(e.I,e.x,e.z-.6*s))/(1.2*s)}
  const c=cos(y),n=sin(y),k=1-Math.exp(-dt*8);e.qx=lerp(e.qx,-clamp(e.gx*n+e.gz*c,-.7,.7),k);e.qz=lerp(e.qz,clamp(e.gx*c-e.gz*n,-.7,.7),k);
  // lobo em fúria: brasas saindo do pelo; o alfa uivando: um sopro branco
  if(e.fu==1&&d<45&&random()<dt*14)solta(e.x+(random()-.5)*.7*s,e.y+(.5+random()*.5)*s,e.z+(random()-.5)*.7*s,random()<.5?'#ff5a2a':'#ff9a3a',1,{e:.3,f:.4,vy:1.3,g:.6,s:.055,v:.7});if(e.uvT>0){e.uvT-=dt;if(d<60&&random()<dt*12)solta(e.x+sin(e.yaw)*.9*s,e.y+1.15*s,e.z+cos(e.yaw)*.9*s,'#ffffff',1,{e:.5,f:.3,vy:1.6,g:.4,s:.07,v:.8,c:1.2})}
  e.g.position.set(e.x+sin(e.yaw)*bote,e.y-(e.f.fera?e.k==7?.13:0:.26)*s*(e.sw||0),e.z+cos(e.yaw)*bote);e.g.rotation.set(e.qx,y,e.qz);e.b.m.material=e.dor>.12?mBiF:mBi;if(e.dor<=0)e.im=0;else if(!e.im){e.im=1;if(d<50){impacto(e.x,e.y+.62*s,e.z,.62*s+.2,e.k==1?2:0);solta(e.x,e.y+.65*s,e.z,'#fff3c4',6,{f:5,vy:2.6,g:-10,s:.032,v:.32})}}{const D=hypot(e.x-cam.position.x,e.z-cam.position.z),n=QL>0&&D<detD()*max(1,s*.75)+(e.det?1:0)&&temB(e.km,QL)?QL:0;if(n!==(e.det||0)){e.det=n;e.b.m.geometry=moldeB(e.km,n).g}}
  {const dq=d<80?vivaQ(e,dt,e.x,e.y+s*.6,e.z,hypot(e.x-cam.position.x,e.z-cam.position.z),2.4*max(1,s)):0;if(dq)e.f.mon?mMon().pose(e,dq,d,uT.value):e.f.fera?poseF(e,dq,d):poseB(e,dq,d)}
  if(g0>=0&&g0<.5&&e.golpe>=.5&&(e.k==3&&d<14||e.k==11&&d<30)&&!calmo)tremor=max(tremor,e.k==11?.5*(1-d/30):.24*(1-d/14));if(e.k==11&&g0>=0&&g0<.5&&e.golpe>=.5&&d<50){impacto(e.x,e.y+.4,e.z,6.2,0);solta(e.x,e.y+.2,e.z,'#e6d3a0',26,{e:4.6,f:5,vy:3.4,g:-8,s:.16,c:.7,v:.8});sonoro('pancada',e.x,e.z,85)}if(g0>=0&&g0<.5&&e.golpe>=.5&&d<45)solta(e.x+sin(e.yaw)*1.15*s,e.y+.12,e.z+cos(e.yaw)*1.15*s,e.k==1?'#ffffff':e.k==0?'#e6d3a0':'#8a7a74',round(5*s),{e:.5*s,f:1.6,vy:1.5,g:-6,s:.075,c:.5,v:.5});
  e.b0.visible=e.b1.visible=v;if(v){const y=e.y+(e.f.ht?e.f.ht+.35:1.5*e.f.e),w=e.k==11||e.k==22?4.4:e.k==3||e.k==21?1.7:e.k==7||e.alfa?1.35:.95,q=max(.001,e.hp/100);e.b0.position.set(e.x,y,e.z);e.b0.scale.set(w+.08,.17,1);e.b1.position.copy(e.b0.position);e.b1.center.set(.5/q,.5);e.b1.scale.set(w*q,.1,1)}}}
const VOA={bomba:['#26262a',.24,6,'estrondo'],pedra:['#9a9084',.17,2.2,'pedra'],rocha:['#7d746a',.46,5,'pancada'],gelo:['#bfeaff',.20,2,'quebra'],fogo:['#ff8a2a',.24,2.6,'fogo'],veneno:['#8fe04a',.17,2,'silva'],flecha:['#e9dfc4',1,.4,'golpe'],bala:['#2b2b30',.085,.05,'tiro']};
const PJS=[];
const AVS=[];
const EIZ=new T.Vector3(0,0,1);
const qPj=new T.Quaternion();
const vPj=new T.Vector3();
const ROLA={pedra:1,rocha:.55,bomba:.8};
function voaPj(o,k,x,y,z,dt){const{a,b,h,T:T_,m}=o,c=o.k,p=ROLA[c];if(p){m.rotation.x+=dt*7*p;m.rotation.y+=dt*4*p}else{vPj.set((b[0]-a[0])/T_,(b[1]-a[1]+h*4*(1-2*k))/T_,(b[2]-a[2])/T_).normalize();m.quaternion.setFromUnitVectors(EIZ,vPj);if(c=='gelo')m.quaternion.multiply(qPj.setFromAxisAngle(EIZ,uT.value*8))}
 const L=QL?1:.6,s=n=>random()<dt*n*L;
 if(c=='fogo'){if(s(46))solta(x,y,z,random()<.5?'#ff9a2a':'#ffd35c',1,{e:.3,f:.4,vy:.5,g:.8,s:.12,v:.5,c:.8});if(s(16))solta(x,y+.05,z,'#4d4648',1,{e:.2,f:.25,vy:.6,g:.4,s:.09,v:.9,c:1.8});if(s(18))solta(x,y,z,'#ffb347',1,{e:.2,f:1.3,vy:.6,g:-4,s:.028,v:.6})}
 else if(c=='gelo'){if(s(26))solta(x,y,z,'#eafaff',1,{e:.3,f:.3,vy:.1,g:-1.2,s:.05,v:.6,c:1.2});if(s(14))solta(x,y,z,'#bfeaff',1,{e:.3,f:.5,vy:.2,g:-4,s:.035,v:.5})}
 else if(c=='veneno'){if(s(34))solta(x,y,z,'#8fe04a',1,{e:.22,f:.4,vy:.1,g:-6,s:.05,v:.6,k:1})}
 else if(c=='rocha'){if(s(20))solta(x,y,z,'#8a8176',1,{e:.7,f:.6,vy:.3,g:-7,s:.055,v:.6});if(s(12))solta(x,y,z,'#cbbfae',1,{e:.6,f:.3,vy:.2,g:0,s:.12,v:.8,c:1.4})}
 else if(c=='pedra'){if(s(9))solta(x,y,z,'#cbbfae',1,{e:.15,f:.2,vy:.1,g:0,s:.05,v:.5,c:1.2})}
 else if(c=='bomba'){m.scale.setScalar(lerp(.10,VOA.bomba[1],min(1,o.t/.30)));if(s(40))solta(x,y,z,'#d6d1c9',1,{e:.12,f:.15,vy:.25,g:.2,s:.11,v:1.0,c:1.3})}}
function chegouPj(o){const[x,y,z]=o.b,c=o.k,r=o.r||1,n=QL?1:.6,q=(k,...a)=>solta(x,y+.1,z,a[0],max(1,round(k*n)),a[1]);
 if(c=='fogo'){q(14,'#ff9a2a',{e:r*1.1,f:1.2,vy:2.6,g:.5,s:.20,v:.65,c:1.1});q(12,'#ffd35c',{e:r*.6,f:3.2,vy:3.4,g:-7,s:.035,v:.7});q(6,'#4d4648',{e:r,f:.5,vy:1.3,g:.4,s:.20,v:1.5,c:1.6})}
 else if(c=='gelo'){q(12,'#c6eefc',{e:r*.7,f:2.6,vy:3.2,g:-9,s:.075,v:.7,k:4});q(8,'#f2fcff',{e:r,f:.8,vy:.6,g:-.4,s:.17,v:.9,c:1.4})}
 else if(c=='veneno'){q(16,'#7ed63a',{e:r*.6,f:2.2,vy:3.0,g:-9,s:.070,v:.65,k:1});q(6,'#b6ef7a',{e:r*.9,f:.4,vy:.8,g:.2,s:.13,v:1.0,c:1.3})}
 else if(c=='pedra'||c=='rocha'){const g=c=='rocha';q(g?14:6,g?'#7d746a':'#9a9084',{e:r*.5,f:g?3.4:2,vy:g?3.8:2.2,g:-9,s:g?.12:.05,v:.7,k:4});q(g?10:4,'#cbbfae',{e:r,f:.9,vy:.9,g:.1,s:g?.26:.11,v:1.1,c:1.3})}}
function chegaPj(d){const q=VOA[d.k];if(!q)return;const o=umPj(),e=BI.get(d.e),y0=(e&&e.y!=null?e.y:chaoEm(d.x,d.z))+(e?e.f.ht?e.f.ht*.8:.8*e.f.e:1),D=hypot(d.X-d.x,d.Z-d.z);Object.assign(o,{on:true,k:d.k,q,t:0,T:d.T,a:[d.x,y0,d.z],b:[d.X,max(chaoEm(d.X,d.Z),ondaR(d.X,d.Z))+(d.k=='bala'?1:.15),d.Z],h:d.k=='bala'?0:min(5.5,.8+D*.20),r:d.a});o.m.geometry=tiroG(d.k,QL);o.m.material=tiroM(d.k);o.m.renderOrder=o.m.material==mVoo?8:0;o.m.scale.setScalar(q[1]*({fogo:1.35,veneno:1.15}[d.k]||1));o.m.visible=true;if(d.k!='bala')avisoCh(d.X,d.Z,d.a,d.T);if(D<60||hypot(d.x-PL.x,d.z-PL.z)<40)sonoro(d.k=='bomba'||d.k=='bala'&&e&&e.fl&16?'estrondo':d.k=='bala'?'pancada':d.k=='veneno'?'silva':'golpe',d.x,d.z,d.k=='bomba'?170:46);if(d.k=='bala'&&e&&e.fl&16){const a=atan2(d.X-d.x,d.Z-d.z);let X=d.x+sin(a)*.75,Y=y0+.45,Z=d.z+cos(a)*.75;if(e.pt&&e.pt.visible&&e.g.visible){e.pt.updateWorldMatrix(true,false);vPis.set(0,.036,.43).applyMatrix4(e.pt.matrixWorld);if(hypot(vPis.x-d.x,vPis.z-d.z)<2.5){X=vPis.x;Y=vPis.y;Z=vPis.z}}o.a=[X,Y,Z];const S1=sin(a),C1=cos(a);for(let i=0;i<(QL?3:2);i++)solta(X+S1*(.10+.20*i),Y+.02,Z+C1*(.10+.20*i),i?'#d9d5cc':'#efe9dc',QL?4:3,{e:.10+.05*i,f:.45+.35*i,vy:.45,g:.25,s:.10+.02*i,v:1.0+.2*i,c:1.8});solta(X+S1*.12,Y,Z+C1*.12,'#ffcf6a',QL?6:4,{e:.05,f:2.2,vy:.5,s:.045,v:.16});if(D<60&&hypot(X-PL.x,Z-PL.z)<45)impacto(X+S1*.16,Y,Z+C1*.16,.42,1)}
 if(d.k=='bomba'){TBO=o;o.a[1]=2;o.h=2+D*.13}}
let avPr=-1e9;
let avAlfa=-1e9;
function sinais(dt){let n=0;for(const e of BI.values()){if(!(e.avT>0))continue;e.avT-=dt;if(e.cai||e.avT<=0||n>=SINAL.length)continue;const s=SINAL[n++],k=1-e.avT/e.avM,d=hypot(e.x-cam.position.x,e.z-cam.position.z),q=1+.16*sin(e.avT*(9+k*22))*(.4+k);s.visible=d<70;s.position.set(e.x,(e.y||0)+(e.f.ht||1.1*e.f.e)+.75,e.z);s.scale.setScalar(clamp(d*.055,.55,2.2)*q);s.material.color.setRGB(1,1-.62*k,1-.75*k)}for(;n<SINAL.length;n++)SINAL[n].visible=false}
function chegaEz(d){const e=BI.get(d.e);if(!e)return;const p=hypot(PL.x-e.x,PL.z-e.z);if(d.k=='avisa'){e.avT=e.avM=max(.2,d.T);if(p<60)sonoro(e.k<4?'patas':e.k==8?'silva':e.k==6?'rosna':'urra',e.x,e.z,48);if(d.j===meuId&&performance.now()-avPr>9000){avPr=performance.now();aviso(({6:'O lobo viu você',7:'O urso viu você',8:'Uma cobra!',11:'O colosso viu você',12:'Um fantasma viu você',13:'O almirante viu você',14:'O lobo alfa viu você'})[e.alfa?14:e.k]||'O caranguejo viu você','Recue agora para escapar.',1800)}}else if(d.k=='calma')e.avT=0;else if(d.k=='salto'){avisoCh(d.x,d.z,e.f.salto.r,d.T);e.saP=e.saT=d.T;if(p<50)sonoro('urra',e.x,e.z,50)}else if(d.k=='cai'){if(p<60){impacto(d.x,e.y+.3,d.z,4.2,0);solta(d.x,e.y+.2,d.z,'#e6d3a0',22,{e:3.6,f:4.4,vy:3,g:-8,s:.14,c:.7,v:.8});sonoro('pancada',d.x,d.z,70);if(!calmo)tremor=max(tremor,.34*(1-p/60))}}
 else if(d.k=='inv'){if(p<60){sonoro('urra',e.x,e.z,60);for(let i=1;i<5;i++){const k=i/4.4;avisoCh(lerp(e.x,d.x,k),lerp(e.z,d.z,k),1.35,d.T+.15*i)}}}else if(d.k=='bote'){e.saP=e.saT=d.T+.42;if(p<40)sonoro(e.k<4?'pancada':e.k==8?'silva':'rosna',e.x,e.z,36)}else if(d.k=='uivo'){e.uvT=e.uvN=d.T;avisoCh(d.x,d.z,2.2,d.T);if(p<50&&performance.now()-avAlfa>90000){avAlfa=performance.now();aviso('Lobo alfa','Bata nele antes de o uivo acabar, ou o bando fica em fúria.',3800)}}else if(d.k=='corta'){e.uvT=0;if(p<40)sonoro('rosna',e.x,e.z,40)}else if(d.k=='furia'){for(const o of BI.values())if(o.k==6&&!o.alfa&&hypot(o.x-e.x,o.z-e.z)<34)solta(o.x,o.y+.6,o.z,'#ff5a2a',8,{e:.8,f:1.4,vy:1.8,g:-1,s:.06,v:.7});if(p<50&&!calmo)tremor=max(tremor,.12)}else if(d.k=='tonto'){e.dor=.3;if(p<40){sonoro('pancada',e.x,e.z,40);solta(e.x,e.y+1.4*e.f.e,e.z,'#ffe27a',9,{f:1.4,vy:1.2,g:-1,s:.06,v:1})}}}
function tirosB(dt){sinais(dt);for(const o of PJS)if(o.on){o.t+=dt;const k=min(1,o.t/o.T),{a,b,h}=o,x=lerp(a[0],b[0],k),y=lerp(a[1],b[1],k)+h*4*k*(1-k),z=lerp(a[2],b[2],k);o.m.position.set(x,y,z);const c=o.k;voaPj(o,k,x,y,z,dt);
   if(k>=1){o.on=false;o.m.visible=false;if(hypot(x-PL.x,z-PL.z)<60){chegouPj(o);const n=c=='rocha'||c=='bomba'?18:c=='bala'?3:9;if(c=='bomba'&&alt(b[0],b[2])<-.4){solta(b[0],.2,b[2],'#f2fffd',34,{e:1.5,f:2,vy:7.5,g:-10,s:.10,v:1.1});solta(b[0],.2,b[2],'#dff6ff',14,{e:2.6,f:3.4,vy:3,g:-9,s:.09,v:.9})}else if(c=='bomba'){solta(b[0],b[1]+.3,b[2],'#ff9a3a',16,{e:1.4,f:3.2,vy:4,g:-5,s:.12,v:.5});solta(b[0],b[1]+.3,b[2],'#6d6a64',14,{e:1.6,f:1.8,vy:2.2,g:.4,s:.22,v:1.2,c:1.8});solta(b[0],b[1]+.2,b[2],'#8a6039',16,{e:2,f:3.4,vy:5,g:-9,s:.09,v:1})}impacto(b[0],b[1]+.1,b[2],min(2.2,o.r)*(c=='bala'?.3:.9),c=='gelo'?2:0);solta(b[0],b[1]+.1,b[2],c=='fogo'?'#ff8a2a':c=='gelo'?'#dff6ff':c=='veneno'?'#8fe04a':'#b9ad9c',n,{e:o.r,f:c=='rocha'?3.6:2.2,vy:2.6,g:-7,s:c=='rocha'?.11:.06,v:.6});sonoro(c=='fogo'?'chia':c=='gelo'?'quebra':c=='veneno'?'silva':c=='bomba'?alt(b[0],b[2])<-.4?'agua':'estrondo':'pancada',b[0],b[2],c=='rocha'||c=='bomba'?70:38);if(c=='rocha'&&!calmo)tremor=max(tremor,.16*max(0,1-hypot(x-PL.x,z-PL.z)/30))}}}
 for(const o of AVS)if(o.on){o.t+=dt;const k=o.t/o.T;if(o.ag)noMarAv(o);o.g.children[1].scale.setScalar(min(1,k));o.g.children[0].material.opacity=.75;o.g.children[1].material.opacity=.30+.14*sin(o.t*22);if(k>=1){o.on=false;o.g.visible=false}}}
function morreB(d){const e=BI.get(d.e);if(!e)return;const p=hypot(PL.x-e.x,PL.z-e.z)<60;if(d.a){if(p)solta(e.x,0,e.z,'#eafffb',14,{e:1});tiraB(e);return}e.cai=.001;e.b0.visible=e.b1.visible=false;if(p)sonoro('morreu',e.x,e.z,65,fimS(e));if(e.k==3&&p)aviso('Rei caranguejo derrotado');if(e.k==7&&p)aviso('Urso derrotado')}
const TAT=1.13;
const MOT=[[0,.70,.45,.70,.6,.55,0],[.12,1.06,.55,1,1,1,0],[.17,.52,1,.85,1,1,.1],[.22,.16,.95,.55,1,.95,.5],[.34,.24,.70,.42,1,.80,1],[.72,.18,.60,.36,1,.60,.9],[.90,.58,.55,.30,.8,.35,.2],[1.08,.22,.2,.12,.3,.12,0],[1.35,.02,0,0,0,0,0]];
const mot=t=>{let i=0;while(i<MOT.length-2&&t>MOT[i+1][0])i++;const a=MOT[i],b=MOT[i+1],k=ss(a[0],b[0],t);return a.slice(1).map((v,j)=>lerp(v,b[j+1],k))};
const presaT=s=>{let p=null,d=99,g=null;if(PL.nada&&!PL.bordo){p=PL;g=H.g;d=hypot(PL.x-s.x,PL.z-s.z)}for(const P of PAR.values())if(P.on&&P.nd){const q=P.g.position,e=hypot(q.x-s.x,q.z-s.z);if(e<d){d=e;p=q;g=P.g}}return[p,d,g]};
function mordeT(s,p,g){if(!s||s.mo>=0||s.fo>0)return;s.mo=0;s.fo=2.4;s.pr=p;s.gv=g;s.px=p.x;s.pz=p.z;s.ay=atan2(p.x-s.x,p.z-s.z);s.es=0;s.fe=false}
function mordidoT(){let b=null,d=9;for(const s of TUB)if(s.on){const e=hypot(s.x-PL.x,s.z-PL.z);if(e<d){d=e;b=s}}if(b&&(b.mo<0||b.pr!==PL)){b.mo=-1;b.fo=0;mordeT(b,PL,H.g)}else if(!b)solta(PL.x,.1,PL.z,'#eafffb',22,{e:1.4,vy:5})}
function tubaroes(dt){const q=1-Math.exp(-dt*8),t=uT.value;for(const s of TUB){if(s.m.visible!==s.on)s.m.visible=s.on;if(!s.on){s.mo=-1;continue}vesteT(s);const an=hypot(s.tx-s.x,s.tz-s.z)*8,gi=dif(s.yaw,s.ty)*q;s.x+=(s.tx-s.x)*q;s.z+=(s.tz-s.z)*q;s.yaw+=gi;
  const k=1-Math.exp(-dt*4),[p,d,gp]=presaT(s);s.v=lerp(s.v,min(12,an),k);s.inc=lerp(s.inc,clamp(gi/max(dt,.004)*.3,-.5,.5),k);s.cu=lerp(s.cu,clamp(gi/max(dt,.004)*.22,-.45,.45),k);s.f+=dt*(2.4+s.v*.75);s.fo-=dt;
  // chegando: abre a boca aos poucos e ergue a cabeça só de frente para quem nada
  const fr=p?ss(.1,.7,cos(atan2(p.x-s.x,p.z-s.z)-s.yaw)):0,pe=s.fo>0?0:fr*ss(8.5,3.2,d);let M=[.80*pe,.45*pe,.70*pe,ss(4.4,2.8,d)*pe,.55*pe,0],ho=0;
  if(s.mo<0&&p&&d<2.45&&fr>.3&&s.v>6)mordeT(s,p,gp);
  if(s.mo>=0){const a=s.mo;s.mo+=dt;const N=mot(s.mo),w=ss(0,.08,s.mo);M=M.map((v,j)=>j==5?N[5]:lerp(s.M[j],N[j],w));ho=ss(0,.12,s.mo)*(1-ss(.72,1.30,s.mo));if(s.mo<.75){s.px=s.pr.x;s.pz=s.pr.z}
   const X=s.px,Z=s.pz,Y=ondaR(X,Z);if(hypot(X-cam.position.x,Z-cam.position.z)<80){if(!s.fe&&s.mo>.14){s.fe=true;const n=QL?1:.6;solta(X,Y+.15,Z,'#eafffb',34*n|0,{e:1.0,f:3.8,vy:5.6,g:-12,s:.040,v:.95});solta(X,Y+.02,Z,'#f3fffc',8*n|0,{k:0,e:1.8,f:2.6,vy:1.3,g:-3.4,s:.11,c:1.3,v:.6})}
    if(s.fe&&s.mo<.85&&(s.es-=dt)<0){s.es=.085;const l=sin(t*21)>0?1:-1,c=cos(s.ay),n=-sin(s.ay);solta(X+c*l*.7,Y+.12,Z+n*l*.7,'#f2fffd',QL?6:3,{e:.6,f:2.4,vy:3.8,g:-12,s:.036,v:.7});solta(X+c*l*.8,Y+.02,Z+n*l*.8,'#f3fffc',1,{k:0,e:.5,f:1.1,vy:.8,g:-2.4,s:.10,c:1.2,v:.5})}}
   if(s.mo>=1.35)s.mo=-1}else s.M=M;
  const[ab,ge,er,ol,al,sa]=M,sc=sin(t*21)*sa,f=s.f,a=(.75+min(1,s.v/9)*.45)*(1-.45*ho),b=s.b,ca=ss(5,9,s.v),yw=s.yaw+(ho?dif(s.yaw,s.ay)*ho:0),R_=1.36*TAT,x=lerp(s.x,s.px-sin(s.ay)*R_,ho),z=lerp(s.z,s.pz-cos(s.ay)*R_,ho);
  if(sa>.02&&s.gv){const r=s.gv.rotation;r.z+=sc*.30;r.y+=sc*.22;s.gv.position.y-=.14*sa}
  s.m.position.set(x,ondaR(x,z)-.60+sin(t*.6+s.i*2)*.09*(1-ca)+.13*ca+.42*al,z);s.m.rotation.set(-.30*al,yw,-s.inc+sc*.16);
  b.raiz.rotation.y=sin(f+.9)*.05*a-sc*.12;b.cab.rotation.set(-.46*er,-sin(f+.4)*.11*a+s.cu*.7+sc*.34,sc*.10);b.boca.rotation.x=.012+.012*sin(t*1.7+s.i)+ab*1.18;b.gen.position.set(0,-.05+.068*(1-ss(0,.35,ab))-.060*ge,.60+.040*ge);b.gen.rotation.x=.12*ge;b.oE.rotation.z=2.1*ol;b.oD.rotation.z=-2.1*ol;
  b.meio.rotation.y=sin(f-.5)*.2*a-s.cu*.8-sc*.18;b.rabo.rotation.y=sin(f-1.35)*.46*a-s.cu*.9+sin(t*21-1.1)*.42*sa;b.nE.rotation.set(0,0,.1*sin(t*1.3)-s.inc*.5-.25*al);b.nD.rotation.set(0,0,-.1*sin(t*1.3)-s.inc*.5+.25*al);
  // a barbatana corta a água, e a cabeça abre espuma dos dois lados quando ele sobe
  if(s.v>2.5&&random()<dt*(3+s.v)&&hypot(PL.x-s.x,PL.z-s.z)<70)solta(x-sin(yw)*.25,ondaR(x,z)+.06,z-cos(yw)*.25,'#f2fffd',1,{f:.7,vy:.9,g:-5,s:.055,v:.5,e:.25});
  if(al>.25&&s.v>4&&s.mo<0&&random()<dt*26*al)for(const l of LADO){const c=cos(yw)*l,n=-sin(yw)*l;solta(x+sin(yw)*1.2+c*.42,ondaR(x,z)+.08,z+cos(yw)*1.2+n*.42,'#f2fffd',QL?2:1,{f:1.1,vy:2.1,g:-9,s:.034,v:.5,e:.25})}}}
const fimS=e=>e.k==3||e.k==11||e.k==13||e.k==22?'chefe':e.k>14?['cobra','lobo','fantasma','fantasma','cobra','fantasma','caranguejo'][e.k-15]:['caranguejo','caranguejo','caranguejo','','pirata','pirata','lobo','urso','cobra','polvo','polvo','','fantasma'][e.k];
function chegaEf(d){const e=BI.get(d.e);if(e)e.efe={k:d.k,ate:performance.now()+d.s*1000}}