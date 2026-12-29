const {sin,cos,PI,hypot,max,min,floor,abs,pow,atan2,round,ceil,random}=Math;
const {paredeDe,miraPar,PEIXE,CRU,COISAS,chuvaEm,PLANTA,COME,podeCoisa,LENTO,nvPic,FORNO,NOME_F,OFICINA,NAUS,NAU_MAX,PECAS_N,CANHAO,VELN,VELJ,PORTO_J,armaDe,estrago,conserto,chavePeca,GOLES,CASAS:NCASA,TRONCOS,AMARRA,NIVEIS,podeNivel,FEITIO,PILHA,FERRA,usados,cabeMais,quadrados,JAN,GADO,LEITE,voo,paraVoo,lancaF,cruzaParede,furos,estCerca,CORPO,ANDA,LIDA,FLECHA,ARCO,PECAS,DEVOLVE_BAU,naBorda,mapaCasa,bordasDe,pisoDe,podePor,ANDAR,ANDARES,MATERIAL,custoPeca,suf,naEscada,MEIAE,pisoAlto,temTeto:tetoCasa,lugarMovel,MOVEL:TAMO,lugarDe,CASTRO,CRIA:TCRIA,CERCA,PORTEIRA,nvCerca,NIV:NIVO,nvDe,noObjeto,paredeCerca,CAIS:CAISES,NVC,porto,PORTOS,custoBarco,nvCais,noDeque,presentes,ANTES,FAROL,NV,nvFarol,ESPELHO,PISADA,INI,PLAT,VAO,EIXO,ABRE,praFarol,doFarol,baseFarol,pisoFarol,tetoFarol,paredeFarol,encosta,ateBorda,MAR:W,NEBLINA,CEL,MOLDES,FIX,BAU,TIPOS,BICHOS,ITENS:KS,OBRAS,TUTOR,TU_1,TU_NV,INICIANTE,LUGARES,VAGAS,hash,ruido,fbm,costa,lavaM,lavaEm,altM,afunda,dif,clamp,lerp,sorteio}=Mundo;
const firme=(k,dt)=>k*dt/(1+k*dt);
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const LADO=[1,-1];
const TEG=[1.2,1.12,1.12,1.12,1.62,1.14,.66];
const FAMG=[0,1,2,2,2,0,2];
function cedeG(a,q){const b=a.b,t=a.m,u=Math.exp(-max(0,t-.3)*5)*q,v=(o,x,y,z)=>{const r=o.rotation;r.set(lerp(r.x,x,q),lerp(r.y,y,q),lerp(r.z,z,q))};
 pernasG(b).forEach((P,i)=>{const e=P.at?1:-1,tr=sin(t*38+i*1.7)*.16*u;v(P.o,(FAMG[a.k]?.30*e:.2)+tr,0,.06*(i%2?1:-1));v(P.p,FAMG[a.k]?-.22*e:-.35,0,0);v(P.q,.55+tr,0,0)});v(b.corpo,0,0,0);v(b.cab,FAMG[a.k]?.28:.5,.1,-.22);if(b.ros)v(b.ros,-.2,0,-.12);if(b.boc)v(b.boc,.26,0,0);if(b.tr)v(b.tr,-.08,0,0);
 if(!FAMG[a.k]){const s=u*(.7+.7*sin(t*42));v(b.aE,0,0,.12+s);v(b.aD,0,0,-.12-s)}}
const angG=(y,z)=>atan2(-z,-y);
function pernasG(b){if(b.pn)return b.pn;const O=b.O,r=[];for(const n of['f1','f2','t1','t2'])if(O[n+'b']){const[hx,hy,hz]=O[n],[,ky,kz]=O[n+'b'],[,fy,fz,,to]=O[n+'c'],a=hypot(ky-hy,kz-hz),l=hypot(fy-ky,fz-kz),k0=angG(ky-hy,kz-hz),l0=angG(fy-ky,fz-kz),f0=angG(fy-hy,fz-hz);r.push({n,o:b[n],p:b[n+'b'],q:b[n+'c'],hx,hy,hz,fy,fz,to,a,l,k0,l0,s:k0<f0?-1:1,at:n[0]=='t'})}return b.pn=r}
function pisaG(P,y,z,t,oy,oz,de,dq){let hy=P.hy+oy,hz=P.hz+oz,dy=y-hy,dz=z-hz,d=hypot(dy,dz)||.001;const m=(P.a+P.l)*.9985;if(d>m){const e=min(d-m,.07)/d;hy+=dy*e;hz+=dz*e;dy=y-hy;dz=z-hz;d=hypot(dy,dz)}d=clamp(d,abs(P.a-P.l)+.004,m);
 const g=angG(dy,dz),A=Math.acos(clamp((P.a*P.a+d*d-P.l*P.l)/(2*P.a*d),-1,1)),k=g+P.s*A,ky=-P.a*cos(k),kz=-P.a*sin(k),q1=k-P.k0,q2=angG(dy-ky,dz-kz)-P.l0;P.o.position.y=hy;P.o.position.z=hz;
 P.o.rotation.x=lerp(q1,dq[0],de);P.p.rotation.x=lerp(dif(0,q2-q1),dq[1],de);P.q.rotation.x=lerp(dif(0,t-q2),dq[2],de);P.o.rotation.z=dq[3]*de*(P.hx>0?1:-1)}
const PASG=[0,0,0];
function passoG(P,p,du,S,al,mo){const g=P.fz-P.to,h=P.fy;let t,y=0,z;p-=Math.floor(p);if(p<du){const s=p/du;z=P.to+S*(.5-s);t=ss(.68,1,s)*.62*mo}else{const s=(p-du)/(1-du),e=s*s*(3-2*s);z=P.to+S*(e-.5);y=al*pow(sin(PI*s),.8);t=(s<.3?lerp(.62,1.05,s/.3):lerp(1.05,-.16,ss(.3,.88,s))*(s>.88?1-(s-.88)/.12:1))*mo}
 // o casco gira na ponta: o tornozelo sobe junto
 const c=cos(t),n=sin(t);PASG[0]=y+h*c-g*n;PASG[1]=z+h*n+g*c;PASG[2]=t;return PASG}
function atentoG(a,dt){a.cs=max(0,(a.cs||0)-dt);a.vi=max(0,(a.vi||0)-dt);a.sus=max(0,(a.sus||0)-dt*1.6);if((a.tP=(a.tP??random()*.3)-dt)>0)return;a.tP=.25;let o=null,d=a.fi?5:6.4;for(const p of VIZ){const e=hypot(p.x-a.x,p.z-a.z);if(e<d&&abs((p.y||0)-a.y)<3){d=e;o=p}}if(!o){a.quem=a.alvo=null;return}
 const v=o===PL?PL.vel:o.buf&&o.buf.length?o.buf[o.buf.length-1].a[5]:0,cor=v>3.8&&d<4.4;a.alvo=o;if((a.quem!==o||cor)&&a.cs<=0){a.vi=2.4+random()*2.8;a.cs=7+random()*10;if(cor&&!a.K&&a.hum!=4)a.sus=1}a.quem=o}
function humorG(a,dt,w){atentoG(a,dt);if(w>.12||a.na||a.jp){a.par=0;a.tH=.6+random();a.hum=0;return}a.par+=dt;if((a.tH-=dt)>0)return;const r=random(),L=(a.K?9:20)*(U.uLuz.value<.4?.3:1),an=a.hum;
 if(an==4&&r<.75||an==7&&!FAMG[a.k]){a.hum=an==4?5:3;a.tH=a.hD=an==4?2.6:1.5;a.lad=random()<.5?1:0;return}
 if(!a.K&&a.par>3&&an!=4&&random()<(a.fi?.34:.17)){a.lad=random()<.5?1:0;a.hum=FAMG[a.k]?a.fi&&random()<.7||FAMG[a.k]==2&&random()<.12?7:random()<.72?6:5:random()<.32&&!a.fi?7:random()<.7?6:5;a.tH=a.hD=a.hum==5?2.6:a.hum==6?2.6+random()*2:FAMG[a.k]?1.4+random()*1.5:5+random()*4;return}
 a.hum=a.par>L&&r<(U.uLuz.value<.4?.6:.20)?4:a.hum==4&&r<.6?4:r<(a.K?.15:.62)?1:r<.9?2:3;if(a.hum==4&&an!=4)a.dl=FAMG[a.k]==1&&!a.fi&&random()<.6?random()<.5?1:-1:0;a.tH=a.hum==4?16+random()*22:a.hum==3?1.5:a.hum==2?2.4+random()*2.4:4+random()*5;if(a.hum==2){a.oy=(random()-.5)*1.7;a.ox=random()*.25-.18}}
const DEITA=[[[.54,-1.73,1.19,0]],[[-1.16,2.53,-.07,.14],[-1.50,3.05,-.10,.22]],[[-1.20,2.66,.02,.12],[-1.47,2.98,-.10,.20]]];
DEITA.push(DEITA[2],DEITA[2],[[.50,-1.45,.95,0]],[[-1.30,2.30,-1.00,.06],[-.50,.95,-.45,.16]]);
const PG_=[{cai:.185,bk:1},{pas:.80,pit:.15,cai:.185,ros:.34},{pas:1.72,pit:.20,cai:.40,ros:.34},{pas:1.66,pit:.16,cai:.40,ros:.20},{pas:1.58,pit:.13,cai:.40,ros:.10},{cai:.105,bk:.86},{pas:.70,pit:.08,cai:.105,ros:-.10}];
function poseG(a,dt){const b=a.b,k=a.k,g=!FAMG[k],cb=FAMG[k]==2,pt_=k==5,cu=k==6,G_=PG_[k],q=a.q,t=uT.value+a.id*1.3,w=ss(.05,.7,a.vs),tr=ss(1.35,2.0,a.vs)*(g||cu?0:1),r=g?ss(1.7,3.4,a.vs):cu?ss(.10,.45,a.vs):ss(2.9,3.8,a.vs);humorG(a,dt,ss(.12,.85,a.vs));
 const vai=(n,v,f)=>q[n]=lerp(q[n]||0,v,firme(f,dt));const at=a.vi>0&&a.alvo&&!a.jp&&w<.6&&a.hum<4;vai('com',a.hum==1&&!at?1:0,3.4);vai('at',at?1:0,6);vai('es',a.hum==5?1:0,3);vai('co',a.hum==6?1:0,5);vai('ba',a.hum==7?1:0,4);vai('de',a.hum==4?1:0,1.9);vai('ol',a.hum==2?1:0,3);vai('sac',a.hum==3?1:0,7);vai('na',a.na?1:0,5);
 a.hy=lerp(a.hy||0,at?clamp(dif(a.yaw,atan2(a.alvo.x-a.x,a.alvo.z-a.z)),-1.35,1.35):a.hum==6&&k?(a.lad?-.55:.55):a.hum==2?a.oy+(a.tH<1.3?-a.oy*1.5:0):0,firme(at?7:3.2,dt));
 // o ciclo anda na medida do chão percorrido, então o pé não escorrega
 const PN=pernasG(b),te=a.te||TEG[k],S0=g?lerp(pt_?.17:.24,pt_?.28:.40,r):cu?lerp(.44,.72,ss(1,4,a.vs)):cb?lerp(lerp(.46,.56,tr),.80,r):lerp(lerp(.34,.42,tr),.58,r),du=lerp(g?.62:lerp(.64,.50,tr),g?.42:.36,r),S=S0*(a.fi?.8:1)*w,na=q.na;a.fa+=dt*(a.na?6.5:2*PI*a.vs/te*du/(S0*(a.fi?.8:1)*max(w,.3)));if(a.fa>6283.1853)a.fa-=2000*PI;
 const f=a.fa,fi=f/(2*PI),mo=w,de=max(q.de,g?q.ba:0),ac=1-q.de,ld=a.lad?1:0,es=q.es,ct_=q.co,bn=q.ba,re=sin(t*(de>.5?1.3:2.1)),ro=a.K?a.K.rotation.z:0,rx=a.K?a.K.rotation.x:0,raiz=b.raiz,co=b.corpo,ca=b.cab,O=b.O,c=q.com,DE=DEITA[k];
 if(b.boc)b.boc.rotation.x=0;const su=min(1,(a.dor||0)/.22+ss(.3,1,a.sus||0)*.8);
 if(g){
  // ciscar: baixa a cabeça, raspa o chão com um pé e o outro, dá um passinho e bica
  const h=(t*.42)%1,ra=c>.6?ss(.0,.06,h)*ss(.4,.34,h)*(1-mo):0,pe=(t*.42|0)%2,bi=c>.6&&h>.44&&h<.92?pow(max(0,sin((h-.44)*2*PI*6.25)),2):0,ab=max(ra*.35,bi*.62,c*.12),cai=-(pt_?.028*(1-de)*(1-na):0)-(a.fi?.095:G_.cai)*de-(.018+.012*r)*mo;
  const pit=ab*.75*G_.bk+c*.1+.16*r-.1*q.sac-rx*.4-.20*su+.16*es-.08*q.at,lx=sin(f)*(pt_?.034:.02)*mo*(1-r);raiz.position.set(0,cai+re*.003,0);co.position.set(lx,O.corpo[1]+(.012*(1-r)*-cos(2*f)+.03*r*sin(2*f+.4))*mo-ab*.03+na*.02+q.sac*.03,0);co.rotation.set(pit,sin(f)*(pt_?.13:.07)*mo+bn*.20*sin(t*2.3),-sin(f)*(pt_?.15:.07)*mo*(1-.5*r)-ro*.7+bn*.26*sin(t*4.1)+(ld?-1:1)*.10*es);
  const cp=cos(pit),sp=sin(pit);PN.forEach((P,i)=>{const oy0=P.hy-O.corpo[1],oy=oy0*cp-P.hz*sp-oy0+co.position.y-O.corpo[1],oz=oy0*sp+P.hz*cp-P.hz;let v=passoG(P,fi+i*.5,du,S,lerp(.055,.10,r)*(a.fi?.7:1)*mo,mo),y=v[0]-cai,z=v[1],u=v[2];
   // pé que raspa: levanta, estica para a frente e puxa a terra para trás
   if(ra>.02&&i==pe){const x=(h*7.5)%1,s=x<.35?ss(0,.35,x):1-ss(.35,1,x);z+=ra*lerp(-.075,.085,s);y+=ra*(x<.35?.045*sin(x/.35*PI):0);u+=ra*(x<.35?.5*sin(x/.35*PI):.12);if(x>.86&&!a.rs&&!a.K&&QL&&hypot(a.x-PL.x,a.z-PL.z)<16){solta(a.x-sin(a.yaw)*.12,a.y+.04,a.z-cos(a.yaw)*.12,'#a98a5c',2,{f:.9,vy:.9,g:-5,s:.022,v:.5})}a.rs=x>.86}
   // espreguiça: estica para trás a perna do mesmo lado da asa
   if(es>.01&&i==ld){z-=.115*es;y+=.02*es;u+=.75*es}
   if(na>.01){const p=f*1.0+i*PI;y=lerp(y,P.fy-cai+.02+.03*sin(p),na);z=lerp(z,P.fz-.05+.07*cos(p),na);u=lerp(u,.5+.5*sin(p),na)}pisaG(P,y,z,u,oy,oz,de,DE[0])});
  // a cabeça fica parada no ar enquanto o corpo passa e avança de uma vez a cada passo
  const hp=(2*fi+.12)%1,pz=(hp<.62?.5-hp/.62:ss(.62,1,hp)-.5)*mo*(1-r);ca.position.z=O.cab[2]-O.corpo[2]+pz*.052+r*.03;ca.position.y=O.cab[1]-O.corpo[1]-de*.05-r*.02-abs(pz)*.008;const cx=ra*.7+bi*1.45*G_.bk+c*(1-bi)*.42*(ra>.1?0:1)+r*.42+de*.12+q.sac*-.3+(1-mo)*.05*sin(t*1.9)-na*.05;
  // olha com um olho e depois com o outro, em viradas curtas e secas
  a.tO=(a.tO??0)-dt;if(a.tO<0){a.tO=.35+random()*1.3;a.ov=(random()-.5)*(a.hum==1?.5:1.1);a.oz=(random()-.5)*.5}a.oq=lerp(a.oq||0,a.ov*(1-mo*.7)*ac,firme(16,dt));a.oi=lerp(a.oi||0,a.oz*(1-mo)*ac*(1-c*.6),firme(12,dt));{const l=ld?-1:1;ca.rotation.set(cx-.10*q.at+ct_*(.30+.10*sin(t*19)),a.hy*ac*.6+l*1.15*ct_,l*.25*ct_);}
  b.ros.rotation.set(-pit*.8-r*.34-c*.10*(1-bi)-pz*.10+bi*.15+de*.1+ct_*(.65+.22*sin(t*19)),a.hy*.4*ac+a.oq*(1-ct_)+(ld?-1:1)*.75*ct_,a.oi*(1-ct_));b.boc.rotation.x=max(a.fala*(.25+.25*sin(t*24)),bi>.5?.3:0,r*.18,ct_*.2*max(0,sin(t*19)));
  if(b.rb)b.rb.rotation.set(-.12*r+.06*sin(2*f)*mo+.16*q.sac*sin(t*34)-.1*c+de*.1,sin(f)*.06*mo+sin(t*.7)*.05*(1-mo)+(pt_?.32*sin(t*17)*pow(max(0,sin(t*.55+a.id)),8):0),0);
  // asas: batem na corrida, na água e quando ela se espreguiça
  const ba=max(r,na*(pt_?0:.45),q.sac),as=ba*(.55+.55*sin(t*(r>.3?27:19)))+de*.1+.02*re+.03*abs(sin(f))*mo;{const e=es*(1-ld),d=es*ld,p=ct_*.30,y=bn*(.30+.80*abs(sin(t*9.5))),z=bn*(.30+.80*abs(sin(t*9.5+1.3)));b.aE.rotation.set(-.12*ba+.55*e,0,as+1.05*e+(ld?0:p)+y);b.aD.rotation.set(-.12*ba+.55*d,0,-as-1.05*d-(ld?p:0)-z);}
  // banho de terra: a terra voa para os lados
  if(bn>.6&&QL&&random()<dt*13&&hypot(a.x-PL.x,a.z-PL.z)<18){const h=random()*6.28;solta(a.x+sin(h)*.2,a.y+.08,a.z+cos(h)*.2,a.y<1.25?'#e2cc92':'#a98a5c',random()<.4?1:2,{f:.8,vy:1.1,g:-4.5,s:.022,v:.55,vx:sin(h)*.8,vz:cos(h)*.8})}
  if(r>.6&&QL&&random()<dt*2.2&&hypot(a.x-PL.x,a.z-PL.z)<22)solta(a.x,a.y+.4,a.z,CG[0][a.id%3].a,1,{f:.7,vy:1.1,g:-1.1,s:.035,a:.4,v:1.1});return}
 /* porco e cabra: andando, um pé de cada vez (trás e frente do mesmo lado); trotando, em diagonal; fugindo, galope: os de trás juntam embaixo do corpo, empurram, e há um instante com os quatro no ar */
 const OF=[lerp(lerp(.75,.5,tr),.55,r),lerp(lerp(.25,1,tr),.42,r),lerp(lerp(0,0,tr),.10,r),lerp(.5,.5+.5*r,1)],pg=f-2*PI*.94,gal=cos(pg)*r*mo,emp=sin(f-.5)*r*mo,mor=sin(t*(cb?8.5:6.3)),cai=-(cu?.045*(1-de)*(1-.6*min(1,mo)):0)-G_.cai*de-c*ac*(cu?.030:.012)-(cu?.012:cb?.022:.016)*mo+max(0,gal)*(cu?.125*(1+.5*ss(1,4,a.vs)):cb?.085:.05)+(1-r)*tr*mo*.018*cos(2*f+1.2)-(cb?.05:.03)*es,pl=bn*pow(abs(sin(t*4.7)),.8)*(cu?.26:cb?.19:.12),gi=bn*sin(t*2.35),pu=cb?max(0,sin(t*1.7))**6*.16:0;
 const pit=-emp*(cu?.22:cb?.13:.10)+c*G_.pit-na*.14-rx*.45-.10*su+(1-r)*mo*.018*sin(2*f)+(cb?.24:.17)*es-.05*q.at-bn*.22*cos(t*4.7),fl=-gal*(cu?.30:cb?.26:.18)-de*.06,yaC=sin(f)*.045*mo*(1-r)+(cb?0:c*sin(t*.9)*.05),cy=O.corpo[1]+re*.004*(1+de)+(1-r)*mo*.008*cos(2*f);
 {const l=(a.dl||0)*ss(.55,1,q.de);raiz.position.set(-l*.10,cai+pl+abs(l)*.075,0);raiz.rotation.set(0,gi*.45,l*1.02);}co.position.set(sin(f)*.010*mo*(1-r),cy,0);co.rotation.set(pit,yaC,-sin(f+.6)*.035*mo*(1-r)-ro*.65+q.sac*sin(t*31)*.07+de*.07*(a.dl?0:1)+(ld?-1:1)*.13*ct_);b.tr.rotation.set(fl,-2*yaC,sin(f+.6)*.05*mo*(1-r)+q.sac*sin(t*31+.9)*.06);
 const cp=cos(pit),sp=sin(pit),ct=cos(fl),st=sin(fl),ty=O.tr[1]-O.corpo[1],tz=O.tr[2];
 PN.forEach((P,i)=>{let y0=P.hy-O.corpo[1],z0=P.hz;if(P.at){const y=y0-ty,z=z0-tz;y0=ty+y*ct-z*st;z0=tz+y*st+z*ct}const oy=y0*cp-z0*sp+cy-P.hy,oz=y0*sp+z0*cp-P.hz;let v=passoG(P,fi+OF[i],du,S,(cu?.075:cb?lerp(.085,.17,r):lerp(.05,.10,r))*(P.at?.9:1)*mo,mo*(cu?.55:1)),y=v[0]-cai,z=v[1],u=v[2];
  // espreguiça: mãos lá na frente, peito baixo. Coça: um pé de trás sobe até o pescoço. Pulo: encolhe as pernas
  if(es>.01){z+=(P.at?-.05:cb?.17:.09)*es}
  if(ct_>.01&&P.at&&(P.hx>0?0:1)==ld){const s=sin(t*34);y=lerp(y,P.hy*.72+.035*s,ct_);z=lerp(z,P.hz+(P.a+P.l)*.62+.045*s,ct_);u=lerp(u,-.9+.3*s,ct_)}
  if(pl>.01){y+=pl*.45;z+=(P.at?-.05:.05)*bn;u+=pl*2.2}
  if(na>.01){const p=f+(i==0||i==3?0:PI);y=lerp(y,P.fy-cai+.05+.05*sin(p),na);z=lerp(z,P.fz+.12*cos(p),na);u=lerp(u,.45+.5*sin(p),na)}pisaG(P,y,z,u,oy,oz,de,DE[P.at?1:0])});
 // pastar e fuçar: o pescoço desce, a cabeça fica paralela ao chão, puxa e mastiga
 const no=sin(2*f+.7)*mo*(1-r);ca.rotation.set(c*G_.pas-pit*.7+emp*.10+no*(cb?.055:.04)+a.ox*q.ol*ac*.5+de*(cb?.06:.26)-na*(cb?.3:.42)-r*(cb?-.18:.02)-a.fala*.14-.30*su-(cb?.42:.30)*es*sin(min(1,(a.hD||1)-a.tH)*1.57)-(cb?.10:.16)*q.at+ct_*.24,a.hy*(cb?.6:.7)-yaC*.8+(cb?0:c*sin(t*1.6)*.34)+sin(t*.37)*.06*(1-mo),q.sac*sin(t*31)*.2);
 ca.position.y=O.cab[1]-O.corpo[1];ca.position.z=O.cab[2]+(cb&&!cu?c*.03:0);const mas=max(c,de*(sin(t*.13+a.id)>.1?.8:0))*(cb?1:.6);
 if(b.ros)b.ros.rotation.set(-c*G_.ros-pu*c*1.3-no*.05-r*.20+a.ox*q.ol*ac*.6-a.fala*.2+c*mor*.03,a.hy*.4,a.hy*.10+q.sac*sin(t*31+.7)*.22+ct_*(ld?-1:1)*(.30+.05*sin(t*34)));b.boc.rotation.set(es*.42*ss(.5,1.1,(a.hD||0)-a.tH)*ss(.2,.8,a.tH)+mas*(.09+.09*mor)+a.fala*(.20+.12*sin(t*26))+r*.05,cb?mas*.07*cos(t*8.5):0,0);
 // orelhas: viram para o som, abanam de vez em quando e deitam na corrida
 for(const s of LADO){const o=s>0?b.oE:b.oD,h=(t*.31+(s>0?0:.37))%1,ab=h<.09?sin(h/.09*PI*3)*.5:0;if(cu)o.rotation.set(-.62*r*min(1,mo)-.95*de+.10*sin(t*.6+s*2)*(1-de)+ab*.25-.10*c+.10*q.at,s*(.30*sin(t*.37+s*1.7)*(1-mo)),s*(.06+.10*de));else if(cb)o.rotation.set(-.35*r+.1*no,s*(-.35*r+.12*sin(t*.5+s)),s*(.12*sin(t*.43+s*2)+ab*.7+.18*r-.12*c+.28*q.at));else o.rotation.set(-.40*r+.10*no+ab*.5+.08*c*mor-.30*q.at,0,s*(ab*.45-.10*r+.05*sin(t*.6+s)))}
 // rabo: abana sem parar, mais depressa quando come
 const rb=.12+.3*max(0,sin(t*.8+a.id))+c*.22+r*.2+q.at*.18;
 // o focinho do porco revira a terra
 if(!cb&&c>.75&&QL&&random()<dt*4&&hypot(a.x-PL.x,a.z-PL.z)<16){const l=a.fi?.32:.62;solta(a.x+sin(a.yaw)*l,a.y+.05,a.z+cos(a.yaw)*l,a.y<1.25?'#e2cc92':'#8a6a44',2,{f:.6,vy:.9,g:-5,s:.026,v:.45,vx:cos(a.yaw)*(random()-.5)*1.4,vz:-sin(a.yaw)*(random()-.5)*1.4})}
 if(k==3){const la_=a.la??(a.fi?.72:1);a.lv=a.lv===undefined||a.lv<=la_?la_:a.seg>0&&!a.cor?a.lv:max(la_,a.lv-dt*.42);const l=lerp(.50,1,pow(clamp(a.lv,0,1),.8));if(b.sl!==l){b.sl=l;b.lc.scale.setScalar(l);b.lt.scale.setScalar(l);b.ln.scale.setScalar(l);b.lh.scale.setScalar(lerp(.40,1,(l-.50)/.50))}}
 if(k==4)b.rb.rotation.set(.10*r+.05*sin(t*.9),0,sin(t*1.5+a.id)*.16+(sin(t*.23+a.id)>.72?sin(t*5.2)*.62:0));else if(k==3)b.rb.rotation.set(0,sin(t*8)*rb*.7,sin(t*6)*rb*.4);else b.rb.rotation.set(cb&&!cu?(r*.5-.1*de):0,sin(t*(cb?13:9))*rb,sin(t*(cb?9:7))*rb*.5);
 if(r>.5&&!a.K&&!a.na&&QL&&random()<dt*5&&hypot(a.x-PL.x,a.z-PL.z)<24)solta(a.x,a.y+.06,a.z,a.y<1.6?'#efd79b':'#8fae6a',1,{f:.7,vy:.8,g:-2,s:.06,c:1})}