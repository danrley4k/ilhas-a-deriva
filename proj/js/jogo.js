const {sin,cos,PI,hypot,max,min,floor,abs,pow,atan2,round,ceil,random}=Math;
const {paredeDe,miraPar,PEIXE,CRU,COISAS,chuvaEm,PLANTA,COME,podeCoisa,LENTO,nvPic,FORNO,NOME_F,OFICINA,NAUS,NAU_MAX,PECAS_N,CANHAO,VELN,VELJ,PORTO_J,armaDe,estrago,conserto,chavePeca,GOLES,CASAS:NCASA,TRONCOS,AMARRA,NIVEIS,podeNivel,FEITIO,PILHA,FERRA,usados,cabeMais,quadrados,JAN,GADO,LEITE,voo,paraVoo,lancaF,cruzaParede,furos,estCerca,CORPO,ANDA,LIDA,FLECHA,ARCO,PECAS,DEVOLVE_BAU,naBorda,mapaCasa,bordasDe,pisoDe,podePor,ANDAR,ANDARES,MATERIAL,custoPeca,suf,naEscada,MEIAE,pisoAlto,temTeto:tetoCasa,lugarMovel,MOVEL:TAMO,lugarDe,CASTRO,CRIA:TCRIA,CERCA,PORTEIRA,nvCerca,NIV:NIVO,nvDe,noObjeto,paredeCerca,CAIS:CAISES,NVC,porto,PORTOS,custoBarco,nvCais,noDeque,presentes,ANTES,FAROL,NV,nvFarol,ESPELHO,PISADA,INI,PLAT,VAO,EIXO,ABRE,praFarol,doFarol,baseFarol,pisoFarol,tetoFarol,paredeFarol,encosta,ateBorda,MAR:W,NEBLINA,CEL,MOLDES,FIX,BAU,TIPOS,BICHOS,ITENS:KS,OBRAS,TUTOR,TU_1,TU_NV,INICIANTE,LUGARES,VAGAS,hash,ruido,fbm,costa,lavaM,lavaEm,altM,afunda,dif,clamp,lerp,sorteio}=Mundo;
const ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
let sem=7;
const rr=()=>{sem=(sem*1664525+1013904223)>>>0;return sem/4294967296};
const M4=new T.Matrix4();
const QT=new T.Quaternion();
const EU=new T.Euler();
const P=(geo,cor,p=[0,0,0],r=[0,0,0],s=1,j=.08,o=null)=>({geo,cor,p,r,s,j,o});
function junta(ps){
 const pos=[],nor=[],col=[],bri=[],c=new T.Color(),c2=new T.Color();
 for(const q of ps){
  const g=q.geo.index?q.geo.toNonIndexed():q.geo.clone(), s=Array.isArray(q.s)?q.s:[q.s,q.s,q.s];
  M4.compose(V(...q.p),QT.setFromEuler(EU.set(...q.r)),V(...s));g.applyMatrix4(M4);g.computeVertexNormals();c.set(q.cor);
  const a=g.attributes.position.array,n=g.attributes.normal.array,o=q.o||{},b=o.b,bn=o.n;if(b)c2.set(b[2]);
  for(let i=0;i<a.length;i+=9){const v=1+(rr()-.5)*2*q.j,gg=o.g||0;bri.push(gg,gg,gg);for(let k=i;k<i+9;k+=3){const x=a[k],y=a[k+1],z=a[k+2];let nx=n[k],ny=n[k+1],nz=n[k+2];if(o.c&&ny<0){nx=-nx;ny=-ny;nz=-nz}
   if(bn){const dx=x-bn[0],dy=y-bn[1],dz=z-bn[2],l=hypot(dx,dy,dz)||1,w=bn[3];nx=lerp(nx,dx/l,w);ny=lerp(ny,dy/l,w);nz=lerp(nz,dz/l,w);const m=hypot(nx,ny,nz)||1;nx/=m;ny/=m;nz/=m}
   const e=b?(o.f?clamp(o.f(x,y,z),0,1):ss(b[0],b[1],y)):1;pos.push(x,y,z);nor.push(nx,ny,nz);col.push(min(1,lerp(c2.r,c.r,e)*v),min(1,lerp(c2.g,c.g,e)*v),min(1,lerp(c2.b,c.b,e)*v))}}}
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('aG',new T.Float32BufferAttribute(bri,1));return g}
const ico3=(r,d=0)=>new T.IcosahedronGeometry(r,d);
function amassa(g,q){const a=g.attributes.position;const m={};for(let i=0;i<a.count;i++){const k=[a.getX(i),a.getY(i),a.getZ(i)].map(v=>v.toFixed(2)).join();const f=m[k]??(m[k]=1+(rr()-.5)*q);a.setXYZ(i,a.getX(i)*f,a.getY(i)*f,a.getZ(i)*f)}return g}
function maciaG(g,{co=.2,w=.88,wc=.75,se=null}={}){const p=g.attributes.position.array,n=g.attributes.normal.array,c=g.attributes.color.array,N=p.length/3,M=new Map(),FA=[],n0=n.slice(),c0=c.slice(),ch=i=>(round((p[i*3]+20)*500)*2e4+round((p[i*3+1]+20)*500))*2e4+round((p[i*3+2]+20)*500);
 for(let i=0;i<N;i+=3){const a=i*3,u=[p[a+3]-p[a],p[a+4]-p[a+1],p[a+5]-p[a+2]],v=[p[a+6]-p[a],p[a+7]-p[a+1],p[a+8]-p[a+2]],q=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]],f=se&&!se(c[a],c[a+1],c[a+2],p[a+1])?null:{q,l:hypot(...q)||1e-9};FA.push(f);if(f)for(let j=0;j<3;j++){const k=ch(i+j);(M.get(k)||(M.set(k,[]),M.get(k))).push([f,i+j])}}
 for(let i=0;i<N;i++){const f=FA[i/3|0];if(!f)continue;const m=[0,0,0],k=[0,0,0];let s=0;for(const[o,j]of M.get(ch(i))){const d=(o.q[0]*f.q[0]+o.q[1]*f.q[1]+o.q[2]*f.q[2])/(o.l*f.l);if(d<co)continue;for(let e=0;e<3;e++){m[e]+=n0[j*3+e]*o.l;k[e]+=c0[j*3+e]*o.l}s+=o.l}
  const l=hypot(...m);if(l<1e-9)continue;for(let e=0;e<3;e++){m[e]=lerp(n0[i*3+e],m[e]/l,w);c[i*3+e]=lerp(c0[i*3+e],k[e]/s,wc)}const r=hypot(...m)||1;for(let e=0;e<3;e++)n[i*3+e]=m[e]/r}
 return g}
function forja(alta,sem,rel=alta){
 const p=[],n=[],c=[],g=[],u=[],k=sorteio(sem),cA=new T.Color(),F={alta,k,so:null},sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],som=(a,b,q=1)=>[a[0]+b[0]*q,a[1]+b[1]*q,a[2]+b[2]*q],cruz=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],un=a=>{const l=hypot(...a)||1;return[a[0]/l,a[1]/l,a[2]/l]};
 const cor=F.cor=(h,j=0,m=1)=>{const q=m*(1+(k()-.5)*2*j);if(Array.isArray(h))cA.fromArray(h);else cA.set(h);return[min(1,cA.r*q),min(1,cA.g*q),min(1,cA.b*q)]};
 // ponto: [lugar, normal, cor, [u, v], tipo, luz]
 const tri=F.tri=(A,B,C)=>{const N=cruz(sub(B[0],A[0]),sub(C[0],A[0])),s=dot(N,A[1])+dot(N,B[1])+dot(N,C[1]);if(dot(N,N)<1e-12)return;if(s<0)[B,C]=[C,B];if(F.so&&!F.so(som(som(A[0],B[0]),C[0]).map(v=>v/3),un(s<0?N.map(v=>-v):N)))return;for(const v of[A,B,C]){p.push(...v[0]);n.push(...v[1]);c.push(...v[2]);u.push(v[3][0],v[3][1],v[4]);g.push(v[5]||0)}};
 const quad=F.quad=(A,B,C,D)=>{tri(A,B,C);tri(A,C,D)};
 F.roda=(pf,N,h,tipo,o={})=>{const{a0=0,a1=2*PI,j=.03,dentro,esc,chao}=o,gz=o.g||0,sg=dentro?-1:1,R0=esc||max(...pf.map(q=>q[0]));let v=o.v||0;for(let i=0;i<pf.length-1;i++){const[r0,y0,h0]=pf[i],[r1,y1,h1]=pf[i+1],l=hypot(r1-r0,y1-y0)||1,nr=(y1-y0)/l*sg,ny=-(r1-r0)/l*sg,ca=h0||h,cb=h1||h0||h;
   for(let q=0;q<N;q++){const a=lerp(a0,a1,q/N),b=lerp(a0,a1,(q+1)/N),m=(a+b)/2,J=1+(k()-.5)*2*j,f=(r,y,t,e,hh,w)=>{const x=sin(t)*r,z=cos(t)*r,s=o.faceta?m:t;return[[x,y,z],[sin(s)*nr,ny,cos(s)*nr],cor(hh,0,J*(o.m?o.m(y,r):1)),chao?[x,z]:[t*R0,w],tipo,gz]};
    quad(f(r0,y0,a,0,ca,v),f(r0,y0,b,0,ca,v),f(r1,y1,b,1,cb,v+l),f(r1,y1,a,1,cb,v+l))}v+=l}};
 // oito cantos: quatro da frente e os quatro de trás, na mesma ordem. tira: lados que não aparecem (f frente, b trás, 0 a 3 as beiradas)
 F.hexa=(A,B,h,tipo,o={})=>{const L={f:A,b:B,0:[A[0],A[1],B[1],B[0]],1:[A[1],A[2],B[2],B[1]],2:[A[2],A[3],B[3],B[2]],3:[A[3],A[0],B[0],B[3]]},m=[...A,...B].reduce((s,q)=>som(s,q),[0,0,0]).map(v=>v/8),J=1+(k()-.5)*2*(o.j??.07),du=k()*7,dv=k()*7;for(const t in L){if(o.tira&&o.tira.includes(t))continue;const q=L[t],e1=hypot(...sub(q[1],q[0])),e2=hypot(...sub(q[3],q[0]));let N=un(cruz(sub(q[1],q[0]),sub(q[2],q[0])));if(!dot(N,N))N=un(cruz(sub(q[2],q[0]),sub(q[3],q[0])));if(dot(N,sub(q[0],m))<0)N=N.map(v=>-v);const uv=(tipo==1?abs(q[3][1]-q[0][1])>=abs(q[1][1]-q[0][1]):e2>=e1)?[[0,0],[e1,0],[e1,e2],[0,e2]]:[[0,0],[0,e1],[e2,e1],[e2,0]];const mo=o.vivo?0:.30,k1=mo*min(1,2.5*e2/(e1||1)),k2=mo*min(1,2.5*e1/(e2||1)),a1=un(sub(q[1],q[0])),a2=un(sub(q[3],q[0]));quad(...q.map((w,i)=>{const s1=i==1||i==2?k1:-k1,s2=i>1?k2:-k2;return[w,un([0,1,2].map(e=>N[e]+a1[e]*s1+a2[e]*s2)),cor(h,0,J*(o.m?o.m(w):1)*(N[1]<-.5?.72:1)),[uv[i][0]+du,uv[i][1]+dv],tipo,o.g||0]}))}};
 /* malha lisa: f(u, v), com u e v de 0 a 1, dá o ponto. A luz sai da própria forma, sem quina. nu, nv: divisões (número ou lista de lugares); meio: ponto de dentro, para saber qual é o lado de fora; h: cor ou conta (u, v, ponto, normal) */
 F.malha=(f,nu,nv,h,tipo,o={})=>{const lis=n=>n.length?n:Array.from({length:n+1},(_,i)=>i/n),U_=lis(nu),V_=lis(nv),E=o.e||.01,J=1+(k()-.5)*2*(o.j??.05),du=k()*5,dv=k()*5,lu=o.lu||1,lv=o.lv||1,nm=(u,v)=>{const a=f(o.volta?u-E:max(0,u-E),v),b=f(o.volta?u+E:min(1,u+E),v),c=f(u,max(0,v-E)),d=f(u,min(1,v+E));return cruz(sub(b,a),sub(d,c))},am=o.am||[.37,.5],pm=f(...am),n0=nm(...am),sg=(dot(n0,sub(pm,o.meio||[0,0,0]))<0?-1:1)*(o.dentro?-1:1),
   P_=U_.map(u=>V_.map(v=>{const p=f(u,v);let n=nm(u,v);if(dot(n,n)<1e-16)n=nm(clamp(u,.02,.98),clamp(v,.02,.98));n=un(n).map(q=>q*sg);return[p,n,h.call?h(u,v,p,n):cor(h,0,J*(o.m?o.m(p,n):1)),[u*lu+du,v*lv+dv],tipo,o.g?o.g.call?o.g(u,v):o.g:0]}));
  for(let i=0;i<U_.length-1;i++)for(let q=0;q<V_.length-1;q++)quad(P_[i][q],P_[i+1][q],P_[i+1][q+1],P_[i][q+1])};
 // almofada: pedra de face cheia e beirada redonda. b(u, v), de -1 a 1, dá [ponto, para fora] da parede em que ela assenta; d: quanto ela salta
 const AU=[[[0,.5,1],[0,.5,1]],[[0,.13,.87,1],[0,.17,.83,1]],[[0,.07,.27,.7,.93,1],[0,.12,.5,.88,1]]];
 F.almo=(b,d,h,tipo,q,o={})=>{const s=k()*40,c=o.c??.12,[pc,nc]=b(0,0);F.malha((U,V)=>{const u=U*2-1,v=V*2-1,u4=u*u*u*u,v4=v*v*v*v,z=q>1?ruido(u*1.7+s,v*1.7+s*.7)-.5:0,[p,n]=b(u*(1-c*v4)+z*.05*v*v,v*(1-c*u4)+z*.10*u*u),e=d*(pow(max(0,(1-u4)*(1-v4)),.42)*(1+z*.55))-.004;return[p[0]+n[0]*e,p[1]+n[1]*e,p[2]+n[2]*e]},AU[q][0],AU[q][1],h,tipo,{e:.02,j:.09,...o,meio:som(pc,nc,-1),m:o.m||(p=>1)})};
 // caixa: meio e três meios-lados
 F.caixa=(q,X,Y,Z,h,tipo,o)=>{const f=(a,b,d)=>[q[0]+X[0]*a+Y[0]*b+Z[0]*d,q[1]+X[1]*a+Y[1]*b+Z[1]*d,q[2]+X[2]*a+Y[2]*b+Z[2]*d];F.hexa([f(-1,-1,1),f(1,-1,1),f(1,1,1),f(-1,1,1)],[f(-1,-1,-1),f(1,-1,-1),f(1,1,-1),f(-1,1,-1)],h,tipo,o)};
 // caixa encostada numa parede redonda: ângulo, raio, altura, desvio para o lado e meios-tamanhos (lado, altura, fundo)
 F.cx=(a,r,y,x,hx,hy,hz,h,tipo,o={})=>{const R=[sin(a),0,cos(a)],X=[cos(a),0,-sin(a)],t=o.t||0,q=[R[0]*r+X[0]*x,y,R[2]*r+X[2]*x];F.caixa(q,[X[0]*cos(t)*hx,sin(t)*hx,X[2]*cos(t)*hx],[-X[0]*sin(t)*hy,cos(t)*hy,-X[2]*sin(t)*hy],[R[0]*hz,0,R[2]*hz],h,tipo,o)};
 F.haste=(A,B,r,N,h,tipo,o={})=>{const d=un(sub(B,A)),l=hypot(...sub(B,A)),r2=o.r2??r,e=un(cruz(d,abs(d[1])>.9?[1,0,0]:[0,1,0])),w=cruz(d,e),J=1+(k()-.5)*2*(o.j??.05),du=k()*3,pt=(C,q,t,v)=>{const a=t/N*2*PI,s=o.faceta?(t+(o.meio||0))/N*2*PI:a,nn=[e[0]*cos(s)+w[0]*sin(s),e[1]*cos(s)+w[1]*sin(s),e[2]*cos(s)+w[2]*sin(s)],x=[e[0]*cos(a)+w[0]*sin(a),e[1]*cos(a)+w[1]*sin(a),e[2]*cos(a)+w[2]*sin(a)];return[som(C,x,q),nn,cor(h,0,J*(o.m?o.m(som(C,x,q)):1)),[a*r+du,v+du],tipo,o.g||0]};for(let t=0;t<N;t++)quad(pt(A,r,t,0),pt(A,r,t+1,0),pt(B,r2,t+1,l),pt(B,r2,t,l));if(o.topo)for(let t=0;t<N;t++){const f=(C,q,a,nn)=>[som(C,[e[0]*cos(a)+w[0]*sin(a),e[1]*cos(a)+w[1]*sin(a),e[2]*cos(a)+w[2]*sin(a)],q),nn,cor(o.topo,0,J),[cos(a)*q,sin(a)*q],tipo,o.g||0],a=t/N*2*PI,b=(t+1)/N*2*PI;tri(f(B,0,a,d),f(B,r2,a,d),f(B,r2,b,d))}};
 /* parede redonda. raio: em função da altura; ys: alturas das fiadas; bur: buracos [ângulo, y0, y1, meia largura]; hs: cor de cada fiada. solta: pedras desencontradas, uma cor para cada (Média) */
 F.parede=(raio,ys,bur,N,hs,tipo,o={})=>{const sg=o.dentro?-1:1,R0=raio(ys[0]);
  // pedras desencontradas deixam fresta: uma parede lisa logo atrás fecha e faz a junta de massa
  if(o.solta){const q=ys[0],w=ys[ys.length-1],f=R0*(1-cos(PI/N))+.02;F.parede(y=>raio(y)-sg*f,[q,w],bur,N,['#6f695c'],tipo,{dentro:o.dentro,g:o.g})}
 for(let i=0;i<ys.length-1;i++){const lim=[ys[i],ys[i+1]];for(const b of bur)for(const q of[b[1],b[2]])if(q>ys[i]+.01&&q<ys[i+1]-.01)lim.push(q);lim.sort((a,b)=>a-b);const pd=o.solta?Array.from({length:N},()=>.86+k()*.24):null,des=o.solta&&i%2?.5:0;
   for(let e=0;e<lim.length-1;e++){const y0=lim[e],y1=lim[e+1],ym=(y0+y1)/2,bs=bur.filter(b=>b[1]<ym&&b[2]>ym).map(b=>{const m=Math.asin(b[3]/raio(ym));return[b[0]-m,b[0]+m]}),as=[];for(let q=0;q<=N;q++)as.push(-PI+(q+(q&&q<N?des:0))/N*2*PI);for(const b of bs)as.push(...b);as.sort((a,b)=>a-b);const nr=raio(y1)-raio(y0),ln=hypot(nr,y1-y0),cr=(y1-y0)/ln*sg,cy_=-nr/ln*sg;
    for(let q=0;q<as.length-1;q++){const a=as[q],b=as[q+1],m=(a+b)/2;if(b-a<1e-4||bs.some(b=>m>b[0]&&m<b[1]))continue;const J=pd?pd[floor(clamp((m+PI)/(2*PI)*N-des+N,0,2*N))%N]:1+(k()-.5)*.03,f=(t,y)=>{const r=raio(y),s=alta?t:m;return[[sin(t)*r,y,cos(t)*r],[sin(s)*cr,cy_,cos(s)*cr],cor(hs[i%hs.length],0,J*(o.m?o.m(y):1)),[t*R0,y],tipo,o.g||0]};quad(f(a,y0),f(b,y0),f(b,y1),f(a,y1))}}}};
 // junta uma lista de peças do jeito antigo (lanterna, viga...)
 F.poe=(l,tipo=4,liso)=>{const q=(liso?maciaG(junta(l)):junta(l)).attributes,P_=q.position.array,N_=q.normal.array,C_=q.color.array;for(let i=0;i<P_.length;i+=3){if(i%9==0&&F.so){const m=[0,1,2].map(e=>(P_[i+e]+P_[i+3+e]+P_[i+6+e])/3);if(!F.so(m,[N_[i],N_[i+1],N_[i+2]])){i+=6;continue}}for(let e=0;e<3;e++){p.push(P_[i+e]);n.push(N_[i+e]);c.push(C_[i+e])}u.push(P_[i]+P_[i+2],P_[i+1],tipo);g.push(q.aG.array[i/3])}};
 F.conta=()=>p.length/3;
 F.fechaP=function*(){const q=new T.BufferGeometry();for(const[a,v,t]of[['position',p,3],['normal',n,3],['color',c,3],['aG',g,1],...(rel?[['aS',u,3]]:[])]){q.setAttribute(a,new T.Float32BufferAttribute(v,t));yield}q.computeBoundingSphere();return q};F.fecha=()=>tudo(F.fechaP());
 // monta uma parte em volta do meio e depois leva para o lugar, com giro
 F.em=(x,y,z,r,f)=>{const i=p.length,C=cos(r),S_=sin(r);f();for(let q=i;q<p.length;q+=3){let a=p[q],b=p[q+2];p[q]=x+a*C+b*S_;p[q+1]+=y;p[q+2]=z+b*C-a*S_;a=n[q];b=n[q+2];n[q]=a*C+b*S_;n[q+2]=b*C-a*S_}};
 F.L={p,n,c,g,u};
 // acrescenta uma peça pronta no fim, só para fazer sombra
 F.junta=o=>{const a=o.attributes;for(const[d,v]of[[p,a.position],[n,a.normal],[c,a.color],[g,a.aG]])for(const x of v.array)d.push(x);for(let i=0;i<a.position.count;i++)u.push(0,0,0)};return F}
function lacoF(F,x,y,z,r,v=4){F.em(x,y,z,0,()=>{if(!F.alta){F.roda([[r+.012,-.09],[r+.012,.09]],6,'#dccb98',3);return}for(let i=0;i<v;i++){const h=(i-v/2+.5)*.05;F.roda([[r,h-.026],[r+.026,h],[r,h+.026]],8,i%2?'#dccb98':'#cbb87f',3)}})}
function*estacasF(C,L,par){const alta=QL>1,md=QL>0,F=forja(alta,77),N=alta?9:md?6:5,CO=['#7a5333','#845c3b','#70492d'];
 for(let i=0;i<L.length;i++){yield;const[x,z,c,y]=L[i],h=y-.16-c,cr=CO[i%3],m=v=>lerp(.55,1.02,ss(c-.1,c+.9,v[1]));if(alta){const q=(F.k()-.5)*.07,w=(F.k()-.5)*.07,a=[x,c-.3,z],b=[x+q,lerp(c,y,.5),z+w],d=[x,y-.16,z];F.haste(a,b,.165,N,cr,3,{r2:.145,m,j:.02});F.haste(b,d,.145,N,cr,3,{r2:.128,m,j:.02})}else F.haste([x,c-.3,z],[x,y-.16,z],.15,N,cr,3,{r2:.12,m});if(!md)continue;
  const n=alta?4:1;for(let e=0;e<n;e++){const a=i*1.7+e*1.6,r=alta?.13+F.k()*.08:.24;F.poe([P(amassa(ico3(r,alta?1:0),.34),e%2?'#9b9586':'#b0a999',[x+sin(a)*(alta?.2:.04),c+r*.25,z+cos(a)*(alta?.2:.04)],[a,a*2,e],[1.15,.75,1],.05,{b:[c-.05,c+r,'#6f7358']})],7)}
  if(h>.7)lacoF(F,x,y-.34,z,.13,alta?5:4)}
 for(const[i,j]of par){yield;const A=L[i],B=L[j],y=A[3],hA=y-A[2],hB=y-B[2];if(min(hA,hB)<1.05)continue;const n=max(1,round(min(hA,hB)/2.8)),dx=B[0]-A[0],dz=B[1]-A[1],l=hypot(dx,dz)||1,nx=-dz/l*.09,nz=dx/l*.09,pA=(t,s)=>[A[0]+nx*s,lerp(A[2]+.28,y-.30,t),A[1]+nz*s],pB=(t,s)=>[B[0]+nx*s,lerp(B[2]+.28,y-.30,t),B[1]+nz*s],r=md?.062:.05,q=alta?7:md?5:3;
  for(let t=0;t<n;t++){F.haste(pA(t/n,1),pB((t+1)/n,1),r,q,'#8a6341',3);F.haste(pB(t/n,-1),pA((t+1)/n,-1),r,q,'#7d5838',3);if(t){F.haste(pA(t/n,0),pB(t/n,0),r*1.15,q,'#74502f',3);if(md){lacoF(F,A[0],pA(t/n,0)[1],A[1],.15,3);lacoF(F,B[0],pB(t/n,0)[1],B[1],.15,3)}}
   if(alta){const m=pA(t/n,0).map((v,e)=>(v+pB((t+1)/n,0)[e]+pB(t/n,0)[e]+pA((t+1)/n,0)[e])/4);for(let e=0;e<3;e++)F.caixa([m[0],m[1]+(e-1)*.05,m[2]],[dx/l*.10,0,dz/l*.10],[0,.022,0],[nx*1.75,0,nz*1.75],e%2?'#dccb98':'#cbb87f',3)}}}
 // lenha empilhada na parte baixa, encostada numa estaca
 yield;if(md){let q=0;for(const[i,j]of par){const A=L[i],B=L[j],hA=A[3]-A[2],hB=B[3]-B[2],m=min(hA,hB);if(q>1||m<.7||max(hA,hB)>1.75)continue;q++;const dx=(B[0]-A[0])/3,dz=(B[1]-A[1])/3,x=(A[0]+B[0])/2,z=(A[1]+B[1])/2,g=max(A[2],B[2]);for(let e=0;e<3;e++)for(let u=0;u<4-e;u++){const s=(u-(3-e)/2)*.25,r=.10+F.k()*.025,c=[x,g+.1+e*.2,z],a=[c[0]+dx*.42-dz*s,c[1],c[2]+dz*.42+dx*s],b=[c[0]-dx*.42-dz*s,c[1],c[2]-dz*.42+dx*s];F.haste(a,b,r,alta?8:5,'#7b5a3c',3,{topo:'#c79a68'});F.haste(b,a,r*.99,alta?8:5,'#7b5a3c',3,{topo:'#c79a68'})}}}
 for(const[d,o]of[['pos','p'],['nor','n'],['col','c'],['bri','g'],['sup','u']]){yield;for(const v of F.L[o])C[d].push(v)}yield}
const ALT=Mundo.ALTURA/2.7;
const MADC=['#cb965e','#b9834d','#d5a469','#c28d56'];
const PISC=['#c9a071','#b88f60','#d2ad80','#c0976a'];
const PALC=['#e0bc6c','#d3ab58','#e9ca80','#cfa552'];
const tomDe=(l,a,b)=>l[floor(hash(a*1.7+3,b*2.3+11)*l.length)%l.length];
const MADN=[null,['#a9794c','#94663f','#b98856','#9d6c44'],['#e3bf8c','#d9b27c','#ecca9b','#cfa56d'],MADC,['#b5523a','#a64733','#c05f45','#9b3f2d'],['#a5352b','#982d25','#b23e33','#8c2821']];
const PISN=[null,PISC,['#dcb886','#d0a973','#e4c494','#c89f69'],['#a8a396','#9a9588','#b3ae9f','#8f8a7d'],['#ab6a4c','#9c5d41','#b87759','#8f5339'],['#d9b968','#cda951','#e3c77c','#c39c48']];
const TELN=[null,PALC,['#a86f42','#9a6238','#b57c4d','#8d5832'],['#5f4a3c','#54402f','#6b5546','#4a382b'],['#4a5763','#3f4b56','#56646f','#37424c'],['#6f625c','#625650','#7c6e67','#564b46']];
const PEDC=['#a9a294','#9a9486','#b5afa1','#8f897c','#a39b8b'];
const VIGN=[null,'#70492b','#8a5a36','#6a4932','#7c4129','#e6dcc8'];
const ESCN=[null,'#5b3920','#7a4c2c','#573c2a','#5e3021','#5b3920'];
const FOLN=[null,['#93663b','#7f5631','#583a21'],['#a0683a','#8d5930','#5f3b20'],['#7b5436','#6b472d','#432c1c'],['#74402a','#643523','#3a1f16'],['#8f2a22','#7f241d','#6d1e18']];
const TRAN=[null,'#c39a63','#c48d56','#4d575f','#59646d','#e9d9b4'];
const FORN=[null,['#c79f62','#b98f54','#d3ad70'],['#cf9f6a','#c08f5a','#d9ad79'],['#a98362','#997455','#b58f6d'],['#b5684c','#a65b41','#c17558'],['#cbb693','#bca684','#d7c4a3']];
const CORM=new Map();
const corM=h=>{let c=CORM.get(h);if(!c)CORM.set(h,c=new T.Color(h));return c};
function canteiro(tp=3){
 const pos=[],nor=[],col=[],bri=[],sup=[],e2_=(a,b)=>hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
 const tri=(a,b,c,k,x=1,y=1,z=1,g=0,n=null)=>{let p,q,r;if(!n){const d=b[0]-a[0],e=b[1]-a[1],f=b[2]-a[2],D=c[0]-a[0],E=c[1]-a[1],F=c[2]-a[2];p=e*F-f*E;q=f*D-d*F;r=d*E-e*D;const l=hypot(p,q,r)||1;p/=l;q/=l;r/=l}
  pos.push(a[0],a[1],a[2],b[0],b[1],b[2],c[0],c[1],c[2]);n?nor.push(...n[0],...n[1],...n[2]):nor.push(p,q,r,p,q,r,p,q,r);{if(n)[p,q,r]=n[0];const l=hypot(p,r);for(const v of[a,b,c])l<.05?sup.push(v[0],v[2],tp):sup.push((v[0]*r-v[2]*p)/l,(v[1]*l-(v[0]*p+v[2]*r)/l*q),tp)}col.push(min(1,k.r*x),min(1,k.g*x),min(1,k.b*x),min(1,k.r*y),min(1,k.g*y),min(1,k.b*y),min(1,k.r*z),min(1,k.g*z),min(1,k.b*z));bri.push(g,g,g)};
 // face de quatro cantos; f: claridade de cada canto
 const face=(a,b,c,d,h,f=null,g=0)=>{const k=corM(h);if(f){tri(a,b,c,k,f[0],f[1],f[2],g);tri(a,c,d,k,f[0],f[2],f[3],g)}else{tri(a,b,c,k,1,1,1,g);tri(a,c,d,k,1,1,1,g)}
  // madeira: o veio corre no lado mais comprido, e cada tábua começa num ponto diferente
  if(tp==3){const u=e2_(a,b),v=e2_(a,d),o=hash(a[0]*3.1+a[1]*7.7,a[2]*5.3+u)*9,q=sup.length-18,m=v>=u?[[0,0],[u,0],[u,v],[0,v]]:[[0,0],[0,u],[v,u],[v,0]];[0,1,2,0,2,3].forEach((w,i)=>{sup[q+i*3]=m[w][0]+o;sup[q+i*3+1]=m[w][1]+o})}};
 // bloco: só as faces pedidas (f frente +z, b trás, t cima, u baixo, l e r lados); em leva o canto para o lugar certo
 const bloco=(em,x0,x1,h0,h1,z0,z1,h,q,g=0)=>{const P=(x,y,z)=>em(x,y,z);for(const c of q)c=='f'?face(P(x0,h0,z1),P(x1,h0,z1),P(x1,h1,z1),P(x0,h1,z1),h,[.84,.84,1,1],g):c=='b'?face(P(x1,h0,z0),P(x0,h0,z0),P(x0,h1,z0),P(x1,h1,z0),h,[.84,.84,1,1],g):c=='t'?face(P(x0,h1,z1),P(x1,h1,z1),P(x1,h1,z0),P(x0,h1,z0),h,[1.1,1.1,1.1,1.1],g):c=='u'?face(P(x0,h0,z0),P(x1,h0,z0),P(x1,h0,z1),P(x0,h0,z1),h,[.6,.6,.6,.6],g):c=='r'?face(P(x1,h0,z1),P(x1,h0,z0),P(x1,h1,z0),P(x1,h1,z1),h,[.78,.78,.92,.92],g):face(P(x0,h0,z0),P(x0,h0,z1),P(x0,h1,z1),P(x0,h1,z0),h,[.78,.78,.92,.92],g)};
 // tronco redondo em pé, com a luz contornando
 const tronco=(x,z,y0,y1,r0,r1,n,h,s0=.7,topo=null)=>{const k=corM(h);for(let i=0;i<n;i++){const a=i/n*2*PI+.3,b=(i+1)/n*2*PI+.3,A=[cos(a),0,sin(a)],B=[cos(b),0,sin(b)],p=[x+A[0]*r0,y0,z+A[2]*r0],q=[x+B[0]*r0,y0,z+B[2]*r0],r=[x+B[0]*r1,y1,z+B[2]*r1],s=[x+A[0]*r1,y1,z+A[2]*r1];tri(p,s,r,k,s0,1,1,0,[A,A,B]);tri(p,r,q,k,s0,1,s0,0,[A,B,B]);if(topo)tri([x,y1,z],r,s,corM(topo))}};
 const geo=()=>{if(!pos.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.setAttribute('aG',new T.Float32BufferAttribute(bri,1));if(QL>1)g.setAttribute('aS',new T.Float32BufferAttribute(sup,3));g.computeBoundingSphere();return g};
 return{pos,nor,col,bri,sup,tri,face,bloco,tronco,geo,set tipo(v){tp=v}}}
function forroC(C,X,Z,y,nv,q){const{face,bloco}=C,n=[4,7,10][q],g=q?.006:0,em=(x,h,z)=>[X+x,y+h,Z+z],F_=FORN[nv];if(q)face(em(0,.004,0),em(3,.004,0),em(3,.004,3),em(0,.004,3),'#2e1c10');for(let k=0;k<n;k++){const x0=k*3/n+g,x1=(k+1)*3/n-g,c=tomDe(F_,X+k*3,Z+k*2),e=.94+.12*hash(k+X,Z*1.3);face(em(x0,0,0),em(x1,0,0),em(x1,0,3),em(x0,0,3),c,[e,e,e,e],.15)}
 if(!q)return;const V=VIGN[nv];for(const z of q>1?[.375,1.125,1.875,2.625]:[.75,2.25])bloco(em,0,3,-.13,0,z-.055,z+.055,V,"ufb",.12)}
function escadaF(C,i,j,r,y,nv){const cx=(i+.5)*3,cz=(j+.5)*3,em=(u,h,d)=>{const e=d-1.5;return r==0?[cx+u,y+h,cz+e]:r==1?[cx+e,y+h,cz-u]:r==2?[cx-u,y+h,cz-e]:[cx-e,y+h,cz+u]},{face,bloco}=C,P_=PISN[nv],M_=MEIAE,n=9,h=ANDAR/n,p=3/n;
 for(let k=0;k<n;k++){const c=tomDe(P_,k*3+i,j+k),t=(k+1)*h-.005;if(nv==3){C.tipo=7;bloco(em,-M_,M_,k?k*h-.2:0,t,k*p,k*p+p+.01,c,'btlr');C.tipo=3}else bloco(em,-M_+.05,M_-.05,t-.07,t,k*p-.03,k*p+p+.02,c,'fbtu')}
 const V=VIGN[nv],viga_=(u0,u1,a,b,w,c)=>{const A=(u,s,q)=>em(u,s[1]+q*w,s[0]);for(const[x,s]of[[u0,-1],[u1,1]]){const q=[A(x,a,0),A(x,b,0),A(x,b,1),A(x,a,1)];s>0?face(q[1],q[0],q[3],q[2],c,[.8,.8,.95,.95]):face(...q,c,[.8,.8,.95,.95])}face(A(u0,a,1),A(u0,b,1),A(u1,b,1),A(u1,a,1),c,[1.08,1.08,1.08,1.08]);face(A(u1,a,0),A(u1,b,0),A(u0,b,0),A(u0,a,0),c,[.6,.6,.6,.6])};
 for(const s of[1,-1]){const u=s*(M_-.0);if(nv!=3)viga_(u-.035,u+.035,[0,-.06],[3,ANDAR-.2],.24,V);viga_(u-.03,u+.03,[.1,.98],[2.95,ANDAR+.90],.06,V);for(const d of[.12,1.5,2.9]){const b=ANDAR*d/3;bloco(em,u-.03,u+.03,b,b+.95,d-.03,d+.03,V,'fblr')}}}
const novoK=()=>Object.assign(new Map(),{pv:true});
const larGeo=(l,m,dn,K)=>tudo(larPassos(l,m,dn,K));
function miudoFim(p){const P_=p.pos,n=P_.length/9,f=[],g=[],s=[],b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let i=0;i<n;i++){const j=i*9,x=P_[j+3]-P_[j],y=P_[j+4]-P_[j+1],z=P_[j+5]-P_[j+2],u=P_[j+6]-P_[j],w=P_[j+7]-P_[j+1],q=P_[j+8]-P_[j+2];const A2=hypot(y*q-z*w,z*u-x*q,x*w-y*u);(A2<.024?s:A2>=.04&&A2/max(hypot(x,y,z),hypot(u,w,q),hypot(u-x,w-y,q-z))>=.07?f:g).push(i);for(let k=0;k<9;k++){const v=P_[j+k],e=k%3;if(v<b[e])b[e]=v;if(v>b[e+3])b[e+3]=v}}
 p.f=f.length*3;p.g=p.f+g.length*3;p.b=n?[(b[0]+b[3])/2,(b[1]+b[4])/2,(b[2]+b[5])/2,hypot(b[3]-b[0],b[4]-b[1],b[5]-b[2])/2]:[0,0,0,0];if(!!f.length+!!g.length+!!s.length<2)return;const o=f.concat(g,s);for(const k of['pos','nor','col','bri','sup']){const a=p[k],t=a.length/n;if(!t)continue;const r=new Float32Array(a.length);for(let i=0;i<n;i++){const c=o[i]*t,d=i*t;for(let e=0;e<t;e++)r[d+e]=a[c+e]}p[k]=r}}
function*larPassos(l,m,dn,K=new Map()){
 if(K.q!==QL||K.m!==m){K.clear();K.q=QL;K.m=m}const FAT=[],usa=new Set(),TA=['pos','nor','col','bri','sup'],fecha=ch=>{let p=K.get(ch);if(!p){p={L:L.splice(0)};for(const k of TA){p[k]=Float32Array.from(C[k]);C[k].length=0}miudoFim(p);K.set(ch,p)}FAT.push(p);usa.add(ch)};
 const C=canteiro(),{tri,face,bloco,tronco,nor:nor_}=C,ja=new Map(),EST=[],PAR_=[],L=[],tem=new Map(),COB=new Set(l.cob||[]),TET=new Map(l.tet||[]);let VIG='#70492b';for(const p of l)if(p[0]=='t'){const c=p[1]+','+p[2];COB.add(c);TET.set(c,min(TET.get(c)??99,p[4]))}else if(p[0]=='p')tem.set(p[1]+','+p[2],p[4]);const ha=(i,j)=>tem.has(i+','+j),
  topoP=(i,j,r,y)=>{let t=-99;for(const c of Mundo.ladosDe(i,j,r))t=max(t,TET.get(c.join())??-99);return t<-50?Mundo.ALTURA:min(Mundo.ALTURA,max(.6,r2(t-y)))},QT=new Map();
 for(const[t,i,j,r,y]of l)if(Mundo.naBorda(t))for(const[u,v]of r?[[i,j],[i,j+1]]:[[i,j],[i+1,j]]){const k=u+','+v+','+y;QT.set(k,max(QT.get(k)??0,topoP(i,j,r,y)))}
 for(const[t,i,j,r,y,nq=1]of l){const a=i*3,b=j*3,cel=nq==5;VIG=cel&&t=='p'?'#70492b':VIGN[nq];const ESC=ESCN[nq];if(t=='t')continue;
  if(t=='e'){const ch=['e',i,j,r,y,nq].join();if(!K.has(ch)){yield;escadaF(C,i,j,r,y,nq)}fecha(ch);continue}
  if(t=='p'){
   const em=(x,h,z)=>[a+x,y+h,b+z];
   const O_=v=>v?1:0,cai=(a,b)=>{const v=tem.get(a+','+b);return v===undefined?1:v<y-.02?y-v:0},N=cai(i,j-1),S=cai(i,j+1),O=cai(i-1,j),E=cai(i+1,j);
   const PN=PISN[nq],ch=['p',nq,i,j,y,N,S,O,E,ha(i,j-1),ha(i,j+1),ha(i-1,j),ha(i+1,j)].join();if(!K.has(ch)){yield;
   // no nível 3, lajes de pedra desencontradas, com a beirada gasta
   if(nq==3){C.tipo=7;if(QL)face(em(0,-.016,3),em(3,-.016,3),em(3,-.016,0),em(0,-.016,0),'#5d584e');for(let k=0;k<4;k++){const X_=(k+j*4+i)%2?[0,.95,1.95,3]:[0,.60,1.55,2.42,3],g=QL?.014:0,z0=k*.75+g,z1=(k+1)*.75-g;for(let e=0;e<X_.length-1;e++){const x0=X_[e]+g,x1=X_[e+1]-g,f=.90+.16*hash(k*3.1+i,e*2.3+j);face(em(x0,0,z1),em(x1,0,z1),em(x1,0,z0),em(x0,0,z0),tomDe(PN,i*4+e*5+k,j*3+k*2),[f,f,f*.96,f*.96]);const n=nor_.length-18,q=.20;if(QL)[[-q,q],[q,q],[q,-q],[-q,q],[q,-q],[-q,-q]].forEach(([a,b],w)=>{nor_[n+w*3]=a;nor_[n+w*3+1]=.96;nor_[n+w*3+2]=b})}}C.tipo=3}
   // cinco fiadas de tábuas, com a emenda em lugar diferente em cada uma
   else if(QL){const al=QL>1,n=al?12:10,w=3/n,g=al?.008:.011,q=al?.016:0;face(em(0,-.014,3),em(3,-.014,3),em(3,-.014,0),em(0,-.014,0),'#4b301b');
    for(let k=0;k<n;k++){const z0=k*w+g,z1=(k+1)*w-g,f=k+j*n,e=.35+2.3*hash(f*1.7,i*3.1+5),ce=(a,b)=>tomDe(PN,floor(a)+f*3,b);
     for(const[x0,x1,m]of[[0,e-g*.7,0],[e+g*.7,3,1]]){const c=m?ce(i+1+hash(f,i+1)*9,f):ce(i+hash(f,i)*9,f),h=.90+.18*hash(f*2.3+m,i*1.9+m*7),y0=al?-.0045*hash(f*3.7,i+m*2.9):0,F_=(a,b,u,v,l,r)=>face(em(x0,a,b),em(x1,a,b),em(x1,u,v),em(x0,u,v),c,[l*h,l*h,r*h,r*h]);
      if(al){F_(y0-.007,z1,y0,z1-q,.72,.98);F_(y0,z1-q,y0,z0+q,1.0,.96);F_(y0,z0+q,y0-.007,z0,.94,.66);
       // um par de pregos em cada emenda
       const px=m?x0+.055:x1-.055;for(const pz of[z0+.055,z1-.055])face(em(px-.008,y0+.002,pz+.008),em(px+.008,y0+.002,pz+.008),em(px+.008,y0+.002,pz-.008),em(px-.008,y0+.002,pz-.008),'#4a4038')}
      else F_(0,z1,0,z0,1.0,.90)}}}
   else for(let k=0;k<5;k++){const z0=k*.6,z1=z0+.6,e=1+floor(hash(i*5+k,j*3+k*2)*3)*.5;for(const[x0,x1,n]of[[0,e,0],[e,3,1]])face(em(x0,0,z1),em(x1,0,z1),em(x1,0,z0),em(x0,0,z0),tomDe(PN,i*4+n*9+k,j*2+k),[1.04,1.04,.84,.84])}
   // beirada, vigas e estacas só onde o piso termina
   // degrau entre dois pisos: fechado de tábuas até o piso de baixo
   for(const[q,a,b,d]of[[S,i,j+1,'f'],[N,i,j-1,'b'],[E,i+1,j,'r'],[O,i-1,j,'l']])if(q&&ha(a,b)){const u=d=='f'||d=='r'?2.94:.02;d=='f'||d=='b'?bloco(em,0,3,-q,-.16,u,u+.04,'#8a5f3a',d):bloco(em,u,u+.04,-q,-.16,0,3,'#8a5f3a',d)}
   if(S)bloco(em,0,3,-.18,0,3,3.02,VIG,'ft');if(N)bloco(em,0,3,-.18,0,-.02,0,VIG,'bt');if(E)bloco(em,3,3.02,-.18,0,0,3,VIG,'rt');if(O)bloco(em,-.02,0,-.18,0,0,3,VIG,'lt');
   // testeira clara por cima da viga, e a ponta dos barrotes
   if(QL){const TS='#a9794a';if(S)bloco(em,-.05*O_(O),3+.05*O_(E),-.045,.004,3.02,3.06,TS,'ftu');if(N)bloco(em,-.05*O_(O),3+.05*O_(E),-.045,.004,-.06,-.02,TS,'btu');if(E)bloco(em,3.02,3.06,-.045,.004,-.05*O_(N),3+.05*O_(S),TS,'rtu');if(O)bloco(em,-.06,-.02,-.045,.004,-.05*O_(N),3+.05*O_(S),TS,'ltu');
    for(const p of QL>1?[.4,1.15,1.9,2.65]:[.75,2.25]){const a=p-.055,b=p+.055,B='#8f6236';if(S)bloco(em,a,b,-.165,-.055,3.02,3.055,B,'flru');if(N)bloco(em,a,b,-.165,-.055,-.055,-.02,B,'blru');if(E)bloco(em,3.02,3.055,-.165,-.055,a,b,B,'rfbu');if(O)bloco(em,-.055,-.02,-.165,-.055,a,b,B,'lfbu')}}
   if(K.alto)forroC(C,a,b,y-.18,nq,QL);else if(N||S||O||E)face(em(0,-.18,0),em(3,-.18,0),em(3,-.18,3),em(0,-.18,3),'#4a2f1b')}
   fecha(ch);
   if(m)for(const[u,v,q]of[[0,0,N||O],[1,0,N||E],[0,1,S||O],[1,1,S||E]]){const k='e'+(i+u)+','+(j+v)+','+y;if(!q||ja.has(k))continue;const x=a+u*3+(u?-.12:.12),z=b+v*3+(v?-.12:.12),c=altM(m,x,z);if(y-.18-c<.1)continue;ja.set(k,EST.length);EST.push([x,z,c,y])}
   if(m)for(const[q,u,v,w,h]of[[N,0,0,1,0],[S,0,1,1,1],[O,0,0,0,1],[E,1,0,1,1]])if(q)PAR_.push(['e'+(i+u)+','+(j+v)+','+y,'e'+(i+w)+','+(j+h)+','+y])
   continue}
  // TP: a altura desta parede. Menor quando o piso de cima é mais baixo que o normal (topoPar, em mundo.js)
  const TP=topoP(i,j,r,y),cx=r?a:a+1.5,cz=r?b+1.5:b,HA=TP<Mundo.ALTURA?t=='w'||TP<2.3?h=>h*TP/2.7:h=>h<2.2?h:2.2+(h-2.2)*(TP-2.2)/.5:t=='w'?h=>h*ALT:h=>h<2.2?h:h<2.56?2.2+(h-2.2)*(2.56*ALT-2.2)/.36:h*ALT,em=(x,h,z)=>r?[cx+z,y+HA(h),cz-x]:[cx+x,y+HA(h),cz+z],mais=ha(i,j),menos=r?ha(i-1,j):ha(i,j-1),fora=mais&&!menos?-1:1,PO=[];for(const[u,v]of r?[[i,j],[i,j+1]]:[[i,j],[i+1,j]]){const k='q'+u+','+v+','+y;if(!ja.has(k)){ja.set(k,0);PO.push([u,v])}}
  const vd=dn?estrago(dn[chavePeca(t,i,j,r)+suf(K.alto)]??100):0,ch=[t,nq,i,j,r,y,vd,fora,PO.map(([u,v])=>u+','+v+','+QT.get(u+','+v+','+y)).join(';'),TP].join();if(K.has(ch)){fecha(ch);continue}yield;
  /* tábuas em pé dos dois lados: a borda de cada uma mais escura já faz a fresta. Na Alta a quina é arredondada na luz e há pregos.
     E: estágio do estrago (0 a 3). O golpe tem um centro (gx, gy): perto dele as tábuas quebram, em volta soltam e racham */
  const E=vd,al=QL>1,H=(p,q=0)=>hash(i*3.17+p*1.93+r*5.3,j*2.89+q*2.41+p*.7),gx=(H(1)-.5)*1.5,gy=1.05+H(2)*.55,LASCA='#e3b67c',FENDA='#26170c',DE_=[2,4,7][QL],
   gira=(g,X,Y,so=0)=>(x,h,z)=>{const c=cos(g),s=sin(g),u=x-X,v=h-Y,q=Y+u*s+v*c;return em(X+u*c-v*s,q,z+so*(Y-q))},
   normais=(em_,s,A_,B_)=>{const n=nor.length-18,O=em_(0,1,0),f=q=>{const v=em_(q*s,1,s);v[0]-=O[0];v[1]-=O[1];v[2]-=O[2];const l=hypot(...v)||1;return v.map(w=>w/l)},na=f(A_),nb=f(B_);[na,nb,nb,na,nb,na].forEach((w,k)=>{nor[n+k*3]=w[0];nor[n+k*3+1]=w[1];nor[n+k*3+2]=w[2]})},
   // borda lascada: alturas ao longo da largura
   lasca=(h,a,sd)=>{const in_=(H(sd,20)-.5)*2.2*a,pk=floor(H(sd,21)*DE_);return Array.from({length:DE_+1},(_,k)=>h+in_*(k/DE_-.5)+a*(H(sd,k+30)*1.5-.75)*(k%2?1:.6)+(k==pk?a*1.1:0))},
   // uma tábua entre p e u, de h0 a h1. te e ba: pontas quebradas em cima e embaixo
   tab=(p,u,h0,h1,c,e,{te=null,ba=null,E_=em,dz=0,lados=false}={})=>{const ro=nq==1?.042:0,n=te||ba||ro?DE_:1,w=u-p,T_=k=>te?te[k]:h1,B_=k=>ba?ba[k]:h0,z=.05+dz,arc=s=>Math.sqrt(max(0,1-(2*s-1)**2)),zs=s=>z+ro*arc(s),zk=k=>zs(k/n),br=ro?s=>.66+.40*arc(s):s=>lerp(.62,1,s);
    for(let k=0;k<n;k++){const s0=k/n,s1=(k+1)/n,x0=p+w*s0,x1=p+w*s1,cor=[e*br(s0),e*br(s1),1.02*br(s1),1.02*br(s0)],par=(m0,m1,y0,y1,z0,z1,A_,B2_)=>{const l0=(m0-x0)/(x1-x0),l1=(m1-x0)/(x1-x0),q=[lerp(cor[0],cor[1],l0),lerp(cor[0],cor[1],l1),lerp(cor[3],cor[2],l1),lerp(cor[3],cor[2],l0)],yb=l=>lerp(B_(k),B_(k+1),l),yt=l=>lerp(T_(k),T_(k+1),l);
      const za=zs(lerp(s0,s1,l0)),zb_=zs(lerp(s0,s1,l1));if(ro){A_=(lerp(s0,s1,l0)*2-1)*1.15;B2_=(lerp(s0,s1,l1)*2-1)*1.15}
      face(E_(m0,yb(l0),za),E_(m1,yb(l1),zb_),E_(m1,yt(l1),zb_),E_(m0,yt(l0),za),c,q);if(A_||B2_)normais(E_,1,A_,B2_);face(E_(m1,yb(l1),-zb_),E_(m0,yb(l0),-za),E_(m0,yt(l0),-za),E_(m1,yt(l1),-zb_),c,[q[1],q[0],q[3],q[2]]);if(A_||B2_)normais(E_,-1,-B2_,-A_)};
     if(al&&n<2){const q=min(.03,w*.2);par(x0,x0+q,0,0,0,0,-.75,0);par(x0+q,x1-q,0,0,0,0,0,0);par(x1-q,x1,0,0,0,0,0,.75)}else par(x0,x1,0,0,0,0,al&&!k?-.6:0,al&&k==n-1?.6:0);
     // a madeira clara da quebra
     const z0_=zk(k),z1_=zk(k+1);if(te)face(E_(x0,T_(k),z0_),E_(x1,T_(k+1),z1_),E_(x1,T_(k+1),-z1_),E_(x0,T_(k),-z0_),LASCA,[1.05,1.05,.85,.85]);if(ba)face(E_(x0,B_(k),-z0_),E_(x1,B_(k+1),-z1_),E_(x1,B_(k+1),z1_),E_(x0,B_(k),z0_),LASCA,[.8,.8,.95,.95]);
     if(QL&&!ro&&(te||ba))for(const s of[1,-1]){const q=.035;if(te){const A=E_(x0,T_(k)-q,s*(z+.002)),B=E_(x1,T_(k+1)-q,s*(z+.002)),D=E_(x1,T_(k+1),s*(z+.002)),G_=E_(x0,T_(k),s*(z+.002));s>0?face(A,B,D,G_,LASCA,[.8,.8,1.05,1.05]):face(B,A,G_,D,LASCA,[.8,.8,1.05,1.05])}if(ba){const A=E_(x0,B_(k),s*(z+.002)),B=E_(x1,B_(k+1),s*(z+.002)),D=E_(x1,B_(k+1)+q,s*(z+.002)),G_=E_(x0,B_(k)+q,s*(z+.002));s>0?face(A,B,D,G_,LASCA,[1.05,1.05,.8,.8]):face(B,A,G_,D,LASCA,[1.05,1.05,.8,.8])}}}
    if(lados)for(const[x,s]of[[p,-1],[u,1]]){const k=s>0?n:0,A=E_(x,B_(k),z),B=E_(x,B_(k),-z),D=E_(x,T_(k),-z),G_=E_(x,T_(k),z);s>0?face(A,B,D,G_,c,[.6,.6,.75,.75]):face(B,A,G_,D,c,[.6,.6,.75,.75])}
    if(al&&!ro&&h1-h0>.5)for(const hh of[h0+.07,h1-.07]){const xm=(p+u)/2;if(te&&hh>h1-.2&&min(...te)<h1-.03||ba&&hh<h0+.2&&max(...ba)>h0+.03)continue;for(const s of[1,-1])for(const x of[xm-w*.22,xm+w*.22]){const q=.0075,Z_=s*(z+.003);s>0?face(E_(x-q,hh-q,Z_),E_(x+q,hh-q,Z_),E_(x+q,hh+q,Z_),E_(x-q,hh+q,Z_),'#3b3f42'):face(E_(x+q,hh-q,Z_),E_(x-q,hh-q,Z_),E_(x-q,hh+q,Z_),E_(x+q,hh+q,Z_),'#3b3f42')}}},
   // racha: risco escuro que desce em zigue-zague, dos dois lados
   racho=(x,h,l,sd,E_=em,dz=0)=>{const n=[2,4,6][QL];let X=x,Y=h;for(let k=0;k<n;k++){const u=X+(k%2?1:-1)*(.018+.03*H(sd,k)),v=Y-l/n,w0=.011*(1-k/n)+.002,w1=.011*(1-(k+1)/n)+.0015;for(const s of[1,-1]){const z=s*(.0525+dz);s>0?face(E_(u-w1,v,z),E_(u+w1,v,z),E_(X+w0,Y,z),E_(X-w0,Y,z),FENDA):face(E_(u+w1,v,z),E_(u-w1,v,z),E_(X-w0,Y,z),E_(X+w0,Y,z),FENDA)}X=u;Y=v}},
   // corte de machado: talho claro com o fundo escuro
   talho=(x,h,l,g)=>{const c=cos(g)*l,s=sin(g)*l,z=.0535*fora,q=.016;for(const[k,w]of[[LASCA,1],[FENDA,.45]]){const A=em(x-c,h-s,z*(w<1?1.02:1)),B=em(x+q*w*s/l,h-q*w*c/l,z*(w<1?1.02:1)),D=em(x+c,h+s,z*(w<1?1.02:1)),G_=em(x-q*w*s/l,h+q*w*c/l,z*(w<1?1.02:1));(fora>0)==(r?true:true)?face(A,B,D,G_,k):face(D,B,A,G_,k)}};
  const {nor}=C;
  // tabuas: fileira de n tábuas. forca: quanto o estrago pega aqui
  // parede de pedra: fiadas de blocos desencontrados, com a massa escura por trás. No estrago, os blocos em volta do golpe caem
  /* parede de pedra: fiadas de blocos desencontrados, com a massa escura por trás. Cada bloco é uma almofada: na Leve e na Média só na luz, na Alta com a quina chanfrada de verdade. No estrago, os blocos em volta do golpe caem */
  const normQ=(...ns)=>{const n=nor.length-18,O=em(0,1,0),q=ns.map(([x,h,z])=>{const v=em(x,1+h,z);v[0]-=O[0];v[1]-=O[1];v[2]-=O[2];const l=hypot(...v)||1;return v.map(w=>w/l)});[0,1,2,0,2,3].forEach((w,k)=>{for(let e=0;e<3;e++)nor[n+k*3+e]=q[w][e]})},
   almof=(x0,x1,h0,h1,z,c,q=1)=>{for(const s of[1,-1]){const P=(x,h,d)=>em(x*s+(s<0?x0+x1:0),h,d*s),f=[.86*q,.86*q,1.04*q,1.04*q];if(!al){face(P(x0,h0,z),P(x1,h0,z),P(x1,h1,z),P(x0,h1,z),c,f);const o=.42;normQ([-o*s,-o,s],[o*s,-o,s],[o*s,o,s],[-o*s,o,s]);continue}
    const b=min(.040,(x1-x0)*.2),d=.020,I_=[[x0+b,h0+b],[x1-b,h0+b],[x1-b,h1-b],[x0+b,h1-b]],O_=[[x0,h0],[x1,h0],[x1,h1],[x0,h1]],sg=[[-1,-1],[1,-1],[1,1],[-1,1]],nI=sg.map(([a,e])=>[a*.16*s,e*.16,s]),nO=sg.map(([a,e])=>[a*.95*s,e*.95,s]);face(...I_.map(([x,h])=>P(x,h,z)),c,f);normQ(...nI);for(let k=0;k<4;k++){const e=(k+1)%4;face(P(...O_[k],z-d),P(...O_[e],z-d),P(...I_[e],z),P(...I_[k],z),c,[.74*q,.74*q,f[e],f[k]]);normQ(nO[k],nO[e],nI[e],nI[k])}}},
   pedras=(x0,x1,h0,h1,gr=0)=>{C.tipo=7;const nl=max(1,round((h1-h0)/.35)),hl=(h1-h0)/nl;if(E<2)for(const z of[.07+gr,-.07-gr])z>0?face(em(x0,h0,z),em(x1,h0,z),em(x1,h1,z),em(x0,h1,z),'#6b665b'):face(em(x1,h0,z),em(x0,h0,z),em(x0,h1,z),em(x1,h1,z),'#6b665b');
   for(let q=0;q<nl;q++){let x=x0,k=0;const a=h0+q*hl;while(x<x1-.01){let u=x+(.40+.26*H(q*7+k,3))*(q%2&&!k?.55:1);if(x1-u<.2)u=x1;const d=hypot((x+u)/2-gx,a+hl/2-gy),z=.090+gr+.016*H(q+k*3,4),g=al?.004:.010;if(!(E&&d<[0,.24,.55,.95][E]*(.7+.6*H(q*5+k,9)))){const c=tomDe(PEDC,i*7+q*3+k+r*5,j*5+q),m=h0<.3&&q<2&&H(q+k,13)<.3?'#8d9078':c;almof(x+g,u-g,a+g,a+hl-g,z,m);if(E>1)bloco(em,x+g,u-g,a+g,a+hl-g,-z+.02,z-.02,c,'tulr')}x=u;k++}}C.tipo=3},
   /* tábuas deitadas, uma por cima da outra (níveis 2 e 4). No estrago, as que estão perto do golpe partem no meio, com a ponta lascada */
   ripa=(p,u,a,b,c,e,l0,l1,sd)=>{for(const s of[1,-1]){const P=(x,h,d)=>em(x*s+(s<0?p+u:0),h,d*s),zb=.080,zt=.058;face(P(p,a,zb),P(u,a,zb),P(u,b,zt),P(p,b,zt),c,[1.03*e,1.03*e,.76*e,.76*e]);if(QL)face(P(p,a,.045),P(u,a,.045),P(u,a,zb),P(p,a,zb),c,[.5,.5,.62,.62]);
     if(al)for(const x of[p+.055,u-.055])for(const h of[a+.06,b-.06]){const q=.0075,z=lerp(zb,zt,(h-a)/(b-a))+.003;face(P(x-q,h-q,z),P(x+q,h-q,z),P(x+q,h+q,z),P(x-q,h+q,z),'#3b3f42')}
     const n=[2,3,4][QL];for(const[lf,x,o]of[[l0,p,-1],[l1,u,1]])if(lf)for(let k=0;k<n;k++){const h0=lerp(a,b,k/n),h1=lerp(a,b,(k+1)/n),x_=s>0?x:p+u-x,o_=o*s,A=P(x_,h0,.07),B=P(x_,h1,.066),D=P(x_+o_*(.05+.11*H(sd+k,o+50)),(h0+h1)/2,.068),K=corM(LASCA);o_>0?tri(A,D,B,K,.9,1.06,.9):tri(A,B,D,K,.9,.9,1.06)}}},
   deitadas=(x0,x1,h0,h1)=>{const nl=max(1,round((h1-h0)/(QL?.235:.29))),hl=(h1-h0)/nl;for(let q=0;q<nl;q++){const a=h0+q*hl,b=a+hl,sd=q*5.3+x0*2.1+h0*3,ym=(a+b)/2,js=[x0];if(x1-x0>1.6)js.push(lerp(x0,x1,.25+.5*H(sd,61)));js.push(x1);
     for(let k=0;k<js.length-1;k++){let P_=[[js[k],js[k+1],0,0]];const c=tomDe(MADN[nq],i*5+q*3+k*7+r,j*3+q),e=.93+.13*H(sd+k,62);if(E>1){const d=abs(ym-gy),R=[0,0,.42,.90][E];if(d<R*(.75+.5*H(sd,63))){const v=[0,0,.30,.62][E]*(1-.5*d/R)*(.7+.6*H(sd,64)),A=gx-v,B=gx+v;P_=P_.flatMap(([p,u])=>{const o=[];if(A>p+.06)o.push([p,min(u,A),0,A<u?1:0]);if(B<u-.06)o.push([max(p,B),u,B>p?1:0,0]);return o})}}
      for(const[p,u,l0,l1]of P_)ripa(p,u,a,b,c,e,l0,l1,sd);if(QL&&k&&!(E>1))for(const s of[1,-1]){const x=js[k],z=s*.082;s>0?face(em(x-.005,a,z),em(x+.005,a,z),em(x+.005,b,z-.022),em(x-.005,b,z-.022),FENDA):face(em(x+.005,a,z),em(x-.005,a,z),em(x-.005,b,z+.022),em(x+.005,b,z+.022),FENDA)}}}
    if(E&&gx>x0&&gx<x1&&h1-h0>1){const v=E>1?.80:0;for(const[x,h,l,e]of[[gx+.12+v,gy+.55,.5,0],[gx-.3-v*.8,gy+.2,.55,5]])if(x>x0+.05&&x<x1-.05)racho(x,h,l,h0*3+e,em,.032)}};
  const tabuas=(x0,x1,h0,h1,n)=>{if(nq==3)return pedras(x0,x1,h0,h1);if(nq==2)return deitadas(x0,x1,h0,h1);if(nq==4){if(h0<.9&&!K.alto){const t=min(h1,.95);pedras(x0,x1,h0,t,.045);bloco(em,x0,x1,t-.01,t+.055,-.165,.165,'#bdb6a6','fbt');if(h1>1.1)deitadas(x0,x1,t+.055,h1)}else deitadas(x0,x1,h0,h1);return}tabuasM(x0,x1,h0,h1,n)},tabuasM=(x0,x1,h0,h1,n)=>{if(nq==1)n=n*2;const w=(x1-x0)/n,e=h0<.3?.74:.93;for(let q=0;q<n;q++){const p=x0+q*w,u=p+w,xm=(p+u)/2,c=tomDe(MADN[nq],i*11+floor((p+1.6)*4)+r*3,j*7+r),sd=q*3.1+x0*2.3+h0*7,k=H(sd,1),dz=QL?(H(sd,2)-.5)*.008:0,L_=h1-h0;
   if(!E){tab(p,u,h0,h1,c,e,{dz});continue}
   const d=abs(xm-gx)/w,alto=L_>1,ordem=d+(k-.5)*.8,lim=alto?[0,.35,1.25,2.35][E]:[0,0,.7,1.5][E];
   if(ordem<lim){// quebrada: o toco de cima e o de baixo, com um vão
    const v=alto?[0,.05,.34,.62][E]*(.75+.5*H(sd,3))*(1-.35*d/(lim+.01)):L_*[0,.1,.22,.34][E],g=alto?clamp(gy+(H(sd,4)-.5)*.5,h0+v+.12,h1-v-.10):h0+L_*(.4+.25*k),z=(alto?.10:.05)*(.7+.6*k);
    if(!(alto&&E>2&&H(sd,5)<.22))tab(p,u,h0,g-v,c,e*.92,{te:lasca(g-v,z,sd),dz,lados:true});if(!(alto&&E>2&&H(sd,6)<.18))tab(p,u,g+v,h1,c,e*.92,{ba:lasca(g+v,z*.8,sd+9),dz,lados:true});if(QL&&k<.6)racho(xm+.03,g-v-z,L_*.22,sd);continue}
   if(alto&&ordem<lim+[0,1,1.1,1.2][E]&&k<[0,.5,.6,.8][E]){// solta: presa por um prego só
    const s=xm<gx?1:-1,g=s*[0,.022,.085,.15][E]*(.7+.6*H(sd,7)),E_=gira(g,xm-s*w*.3,h1-.06,[0,.02,.05,.09][E]*fora*-1);tab(p+.004,u-.004,h0+(E>1?.02:0),h1-.02,c,e*.95,{E_,dz:.006,lados:true,te:null});if(H(sd,8)<.6)racho(xm,h1-.2,.7,sd,E_,.006);continue}
   tab(p,u,h0,h1,c,e*(1-.03*E),{dz,lados:E>1});
   if(ordem<lim+1.6&&k<.75)racho(p+w*(.3+.4*k),alto?gy+.35+.3*k:h1-.02,alto?.45+.5*H(sd,9):L_*.7,sd);if(alto&&QL&&H(sd,10)<.18*E)talho(xm,gy-.2+.7*H(sd,11),.10,.5+H(sd,12))}};
  // cantos. 1: tora amarrada com corda; 2 e 3: esteio quadrado com pé e topo; 4: o mesmo, com pé de pedra e braçadeiras de ferro
  if(!K.so)for(const[u,v]of PO){const T_=QT.get(u+','+v+','+y)-.01,X=u*3,Z=v*3,e0=(x,h,z)=>[X+x,y+h,Z+z],q=(w,h0,h1,c,f='fblr')=>bloco(e0,-w,w,h0,h1,-w,w,c,f);if(nq==1||cel){tronco(X,Z,y-.04,y+T_,.145,.125,[6,8,12][QL],cel?'#e2d8c4':VIG,.66,'#c79a68');if(QL&&!cel)for(const h of[.30,1.38,2.62])if(h<T_-.08)for(const o of al?[-.045,0,.045]:[0])tronco(X,Z,y+h+o-(al?.02:.06),y+h+o+(al?.02:.06),.158,.158,[6,8,12][QL],'#d2b87e',.8);continue}
   const pe=nq==4&&!K.alto;if(pe){C.tipo=7;for(let k=0;k<3;k++)q(.215-.012*k,-.04+k*.335,.295+k*.335,PEDC[(k*2+u+v&3)],'fblrt');C.tipo=3}q(.125,pe?.9:-.04,T_,VIG);if(!QL)continue;if(nq<4){q(.155,-.04,.17,ESC,'fblrt');q(.150,T_-.20,T_-.06,ESC,'fblrtu')}else for(const h of pe?[1.02,T_-.42]:[.06,T_-.42]){C.tipo=11;q(.140,h,h+.17,'#59646d','fblrtu');if(al)for(const s of[1,-1])for(const o of[-.075,.075]){bloco(e0,o-.016,o+.016,h+.07,h+.10,s>0?.14:-.156,s>0?.156:-.14,'#8d99a2',s>0?'flrt':'blrt');bloco(e0,s>0?.14:-.156,s>0?.156:-.14,h+.07,h+.10,o-.016,o+.016,'#8d99a2',s>0?'rfbt':'lfbt')}C.tipo=3}}
  if(!K.so){const w=nq==1?.11:nq==4?.115:.095;bloco(em,-1.5,1.5,2.56,2.7,-w,w,VIG,'fbtu')}
  // travessa quebrada: pedaço de viga com a ponta lascada
  const toco=(x0,x1,h0,h1,z0,z1,c,q,E_=em)=>{bloco(E_,x0,x1,h0,h1,z0,z1,c,q);const s=x1>x0?1:-1,n=QL?3:2;for(let k=0;k<n;k++){const a=lerp(h0,h1,k/n),b=lerp(h0,h1,(k+1)/n),l=.05+.13*H(x1*3+k,h0),A=E_(x1,a,z1),B=E_(x1,b,z1),A2=E_(x1,a,z0),B2=E_(x1,b,z0),D=E_(x1+s*l,(a+b)/2,(z0+z1)/2),K=corM(LASCA);if(s>0){tri(A,D,B,K,.9,1.05,.9);tri(D,A2,B2,K,1.05,.8,.8);tri(B,D,B2,K);tri(A,A2,D,K,.7,.7,.9)}else{tri(A,B,D,K,.9,.9,1.05);tri(D,B2,A2,K,1.05,.8,.8);tri(B,B2,D,K);tri(A,D,A2,K,.7,.9,.7)}}},
   // tábua caída, encostada na parede do lado de fora
   caida=(x,l,g,sd)=>{if(!m)return;const Q=em(x,0,fora*(.55+.3*H(sd,1))),h=altM(m,Q[0],Q[2])-y+.03;if(h>.4||h<-1.6)return;const zb=fora*(.55+.3*H(sd,1)),c=tomDe(MADC,sd*3,j),w=.20,al_=min(1.35,l),dy=al_*.80,X=(k,v)=>x+k*w*.5+g*v,P_=(k,v,z)=>em(X(k,v),h+dy*v,lerp(zb,fora*.12,v)+z),n=DE_;for(let k=0;k<n;k++){const a=-1+2*k/n,b=-1+2*(k+1)/n,ta=1+(k%2?.12:-.05)*(.6+H(sd,k+4)),tb=1+((k+1)%2?.12:-.05)*(.6+H(sd,k+5)),F=[P_(a,0,.02),P_(b,0,.02),P_(b,tb,.02),P_(a,ta,.02)],G_=[P_(a,0,-.02),P_(b,0,-.02),P_(b,tb,-.02),P_(a,ta,-.02)];face(...F,c,[.7,.75,1.05,1]);face(G_[1],G_[0],G_[3],G_[2],c,[.75,.7,1,1.05]);face(F[3],F[2],G_[2],G_[3],LASCA)}for(const[k,s]of[[-1,-1],[1,1]]){const A=P_(k,0,.02),B=P_(k,0,-.02),D=P_(k,.98,-.02),G_=P_(k,.98,.02);s>0?face(A,B,D,G_,c,[.6,.6,.8,.8]):face(B,A,G_,D,c,[.6,.6,.8,.8])}};
  /* folha pintada (porta e veneziana): moldura, tábuas ou ripas, travessas e dobradiças. E_: já girada quando está pendurada */
  const[TI,TI2,TI3]=FOLN[nq],FER='#3a4146',ESCU=cel?'#4d1511':nq==4?'#2a150e':'#3a2514',folhaP=(x0,x1,h0,h1,porta,s,E_)=>{const z=fora,ZZ=z>0?[.05,.13]:[-.13,-.05],A=(a0,a1,b0,b1,d,c,q=[.82,.82,1,1])=>{const n=z*d;z>0?face(E_(a0,b0,n),E_(a1,b0,n),E_(a1,b1,n),E_(a0,b1,n),c,q):face(E_(a1,b0,n),E_(a0,b0,n),E_(a0,b1,n),E_(a1,b1,n),c,q)};
   if(porta&&cel){const w=.045,n=z*.15,X=(a0,b0,a1,b1)=>{const l=hypot(a1-a0,b1-b0),u=-(b1-b0)/l*w,v=(a1-a0)/l*w,q=[E_(a0-u,b0-v,n),E_(a1-u,b1-v,n),E_(a1+u,b1+v,n),E_(a0+u,b0+v,n)];(z>0)==((a1>a0)==(b1>b0)||a1>a0)?face(...q,'#efe6d3'):face(q[1],q[0],q[3],q[2],'#efe6d3')};X(x0+.03,h0+.16,x1-.03,h1-.14);X(x0+.03,h1-.14,x1-.03,h0+.16)}
   if(porta){const n=[2,3,4][QL],w=(x1-x0)/n;for(let k=0;k<n;k++)A(x0+k*w+(QL?.003:0),x0+(k+1)*w-(QL?.003:0),h0,h1,.13,k%2?TI2:TI,[.66,.86,1.04,.84]);if(QL)A(x0,x1,h0,h1,.126,ESCU);const TR=TRAN[nq],fe=nq==3||nq==4,di=(a0,b0,a1,b1,w,d,c)=>{const n=z*d,l=hypot(a1-a0,b1-b0),u=-(b1-b0)/l*w,v=(a1-a0)/l*w,q=[E_(a0-u,b0-v,n),E_(a1-u,b1-v,n),E_(a1+u,b1+v,n),E_(a0+u,b0+v,n)];(z>0)==((a1>a0)==(b1>b0)||a1>a0)?face(...q,c):face(q[1],q[0],q[3],q[2],c)};if(nq==2)di(x0+.06,.44,x1-.06,1.60,.05,.140,'#b57f4b');
    for(const b of[.32,1.58]){const h=nq==4?.15:fe?.085:.12;if(fe)C.tipo=11;A(x0,x1,b,b+h,.146,TR);if(QL){const n=z*.146,q=z*.13;for(const[v,e]of[[b+h,1.1],[b,.55]])z>0==(v>b)?face(E_(x0,v,n),E_(x1,v,n),E_(x1,v,q),E_(x0,v,q),TR,[e,e,e,e]):face(E_(x1,v,n),E_(x0,v,n),E_(x0,v,q),E_(x1,v,q),TR,[e,e,e,e]);if(fe)for(const f of nq==4?[.12,.38,.62,.88]:[.2,.5,.8]){const x=lerp(x0,x1,f);A(x-.014,x+.014,b+h/2-.014,b+h/2+.014,.156,'#98a4ad')}
      // corda amarrando a travessa, no nível 1
      else if(nq==1)for(const f of[.16,.5,.84]){const x=lerp(x0,x1,f);A(x-.030,x+.030,b-.025,b+h+.025,.154,'#d6bd84',[.8,.8,1.05,1.05])}
      const xo=s<0?x1:x0;if(!fe)A(s<0?xo-.34:xo,s<0?xo:xo+.34,b+.045,b+.078,.152,FER)}C.tipo=3}
    if(nq==4)for(const x of[x0,x1-.045]){C.tipo=11;A(x,x+.045,h0,h1,.143,'#4d575f');C.tipo=3}
    if(QL){const xm=s<0?x0+.09:x1-.09;A(xm-.022,xm+.022,1.0,1.12,.142,FER);if(al)for(let k=0;k<8;k++){const a=k/8*2*PI,c=(k+1)/8*2*PI,R=.045,R2=.030,p=(t,q)=>[xm+sin(t)*q,1.015+cos(t)*q-.035];const[u,v]=p(a,R),[u1,v1]=p(c,R),[u2,v2]=p(c,R2),[u3,v3]=p(a,R2),n=z*.158;z>0?face(E_(u3,v3,n),E_(u2,v2,n),E_(u1,v1,n),E_(u,v,n),'#6b757c'):face(E_(u,v,n),E_(u1,v1,n),E_(u2,v2,n),E_(u3,v3,n),'#6b757c')}}}
   else{const n=[4,6,10][QL],b0=h0+(QL?.07:0),b1=h1-(QL?.07:0),m0=x0+(QL?.055:0),m1=x1-(QL?.055:0),w=(b1-b0)/n;if(QL)A(x0,x1,h0,h1,.095,ESCU);for(let k=0;k<n;k++){const a=b0+k*w,c=k%2?TI2:TI;if(!QL){A(m0,m1,a,a+w,.12,c,[1.08,1.08,.7,.7]);continue}const n0=z*.122,n1=z*.098;z>0?face(E_(m0,a,n0),E_(m1,a,n0),E_(m1,a+w*1.12,n1),E_(m0,a+w*1.12,n1),c,[1.12,1.12,.62,.62]):face(E_(m1,a,n0),E_(m0,a,n0),E_(m0,a+w*1.12,n1),E_(m1,a+w*1.12,n1),c,[1.12,1.12,.62,.62])}
    if(QL){A(x0,m0,h0,h1,.13,TI);A(m1,x1,h0,h1,.13,TI);A(m0,m1,h0,b0,.13,TI2);A(m0,m1,b1,h1,.13,TI2);const xo=s<0?x1:x0;for(const b of[h0+.17,h1-.20])A(s<0?xo-.2:xo,s<0?xo:xo+.2,b,b+.028,.136,FER)}}
   bloco(E_,x0,x1,h0,h1,ZZ[0],ZZ[1],TI3,s<0?'lt':'rt');if(E>1)bloco(E_,x0,x1,h0,h1,ZZ[0],ZZ[1],TI3,(s<0?'ru':'lu')+(z>0?'b':'f'))},
   // como cada folha está: inteira, torta, pendurada pela dobradiça de cima ou caída
   solta=(s,x0,x1,h0,h1,porta)=>{const pior=(H(20)<.5?-1:1)==s,xo=s<0?x1:x0;if(!E||E==1&&!pior){folhaP(x0,x1,h0,h1,porta,s,em);return}if(pior&&E>2){// arrancada: só as dobradiças ficam, e a folha está no chão
     if(m){const Q=em(s*1.1,0,fora*1.0),h=altM(m,Q[0],Q[2])-y+.06;if(h>-1.6&&h<.4){const w=x1-x0,L_=h1-h0,g=.35*s,E_=(x,b,z)=>{const u=x-(x0+x1)/2,v=(h1-b)*.985-L_*.2,q=(abs(z)-.05);const[px,pz]=[s*1.0+u*cos(g)-v*sin(g)*.6,fora*(.62+v*cos(g)+u*sin(g)*.6)],W_=em(px,0,pz);return[W_[0],altM(m,W_[0],W_[2])+.03+q,W_[2]]};folhaP(x0,x1,h0,h1,porta,s,E_)}}return}
    const g=-s*(pior?(E>1?(porta?.13:.30):.035):.05*(E-1)),E_=gira(g,xo,h1-.18,(pior&&E>1?.06:.01)*-fora);folhaP(x0,x1,h0,h1,porta,s,E_)};
  // só a folha (portaCasa): a dobradiça em x 0, pintada dos dois lados
  if(K.so){const z0=fora*.09,L_=.645;folhaP(0,L_,.08,2.12,true,1,(x,b,z)=>[x,b,z-z0]);folhaP(0,L_,.08,2.12,true,-1,(x,b,z)=>[L_-x,b,z0-z]);fecha(ch);continue}
  if(t=='w'){tabuas(-1.5,1.5,.15,2.56,6);bloco(em,-1.5,1.5,0,.15,-.085,.085,VIG,'fbt');for(const s of[-1,1]){const z0=s>0?.05:-.08,z1=s>0?.08:-.05,q=s>0?'ftu':'btu';if(nq>1&&!cel);else if(E<2){const d=cel?0:.055;bloco(em,-1.5,1.5,1.32,1.43,z0+(s>0?0:-d),z1+(s>0?d:0),'#8a5f3a',s>0?'ftu':'btu');if(QL&&!cel)for(const x of[-1.12,-.38,.38,1.12])for(const o of al?[-.028,.028]:[0])bloco(em,x+o-(al?.018:.034),x+o+(al?.018:.034),1.295,1.455,z0-.012-(s>0?0:d),z1+.012+(s>0?d:0),'#d2b87e',s>0?'ftulr':'btulr')}else{const v=E>2?.75:.38,a=max(-1.42,gx-v),b=min(1.42,gx+v);if(a>-1.3)toco(-1.5,a,1.32,1.43,z0,z1,'#8a5f3a',q,E>2?gira(-.10,-1.5,1.38):em);if(b<1.3&&!(E>2&&s>0))toco(1.5,b,1.32,1.43,z0,z1,'#8a5f3a',q,em)}}
   if(E>2){caida(gx+.35,1.25,.10,31);caida(gx-.45,.95,-.16,37)}else if(E>1)caida(gx+.2,.9,.12,33)}
  else if(t=='d'){
   for(const s of[-1,1]){tabuas(s<0?-1.5:.74,s<0?-.74:1.5,.15,2.56,2);bloco(em,s<0?-1.5:.74,s<0?-.74:1.5,0,.15,-.085,.085,VIG,'fbt');bloco(em,s<0?-.76:.63,s<0?-.63:.76,0,2.2,-.11,.11,ESC,s<0?'fbr':'fbl')}
   tabuas(-.74,.74,2.24,2.56,3);bloco(em,-.86,.86,2.17,2.3,-.12,.12,ESC,'fbtu');
   // porta inteira de uma casa de verdade: as folhas são outra malha e se mexem (portasCasa). Machucada, ou no molde, ficam abertas e encostadas na parede do lado de fora
   if(!K.pv||E)for(const s of[-1,1]){const x0=s<0?-1.38:.78;solta(s,x0,x0+.6,.08,2.12,true)}if(E>1)caida(gx>0?1.0:-1.0,.9,.1,41);
   for(const z of[-1,1]){const d=z*.2,E=(x,h,w)=>em(x,h,w+d);bloco(E,-.065,.065,2.352,2.426,-.065,.065,'#ffdf9c','fblr',1.9);bloco(E,-.09,.09,2.5,2.55,-.09,.09,'#2f383e','fblrtu');L.push([...em(0,2.42,z*.32),4.6])}}
  else{
   for(const s of[-1,1]){tabuas(s<0?-1.5:.74,s<0?-.74:1.5,.15,2.56,2);bloco(em,s<0?-.76:.65,s<0?-.65:.76,1.1,2.14,-.1,.1,ESC,s<0?'fbr':'fbl')}
   tabuas(-.74,.74,.15,1.04,3);tabuas(-.74,.74,2.2,2.56,3);bloco(em,-1.5,1.5,0,.15,-.085,.085,VIG,'fbt');bloco(em,-.9,.9,1.02,1.1,-.16,.16,'#8a5f3a','fbtu');bloco(em,-.82,.82,2.14,2.24,-.12,.12,ESC,'fbtu');
   // caixilho: no estrago, primeiro a travessa parte, depois só sobram os tocos
   const CX='#8a5f3a';if(E<2)bloco(em,-.022,.022,1.1,2.14,-.03,.03,CX,'fb');else{toco(-.0001,0,1.1,1.1,-.03,.03,CX,'');bloco(em,-.022,.022,E>2?1.86:1.72,2.14,-.03,.03,CX,'fblru');if(E<3)bloco(em,-.022,.022,1.1,1.42,-.03,.03,CX,'fblrt')}
   if(E<1)bloco(em,-.65,.65,1.6,1.645,-.03,.03,CX,'fb');else{toco(-.65,E>2?-.48:-.24,1.6,1.645,-.03,.03,CX,'fbtu',E>1?gira(-.12,-.65,1.62):em);if(E<3)toco(.65,E>1?.36:.02,1.6,1.645,-.03,.03,CX,'fbtu')}
   // venezianas abertas do lado de fora
   for(const s of[-1,1]){const x0=s<0?-1.4:.8;solta(s,x0,x0+.6,1.1,2.14,false)}if(E>1)caida(gx*.7,.8,.14,43)}
  fecha(ch)}
 /* lampião pendurado no teto: um no meio de cada cômodo coberto, sem ficar dois lado a lado. Ilumina parede e piso de noite.
    A altura é a do teto que está mesmo em cima dele (TET): piso mais alto que o do vizinho tem o teto mais baixo, e o lampião atravessava o andar de cima. Sem 2,3 m livres, não há lampião */
 if(K.pv){const ce=l.filter(p=>p[0]=='p'&&COB.has(p[1]+','+p[2])).map(p=>[p,l.reduce((s,q)=>s+(q[0]=='p'&&COB.has(q[1]+','+q[2])&&abs(q[1]-p[1])<2&&abs(q[2]-p[2])<2?1:0),0)]).sort((a,b)=>b[1]-a[1]||a[0][1]-b[0][1]||a[0][2]-b[0][2]),po=[];for(const[p]of ce){if(po.some(q=>abs(q[1]-p[1])<3&&abs(q[2]-p[2])<3))continue;po.push(p)}
  for(const[,i,j,,y]of po){const T_=r2(min(Mundo.ALTURA,(TET.get(i+','+j)??99)-y)),sh=min(0,T_-2.74);if(T_<2.3)continue;const ch=['L',i,j,y,T_].join();if(!K.has(ch)){yield;const X=i*3+1.5,Z=j*3+1.5,yl=y+sh,e=(x,h,z)=>[X+x,yl+h,Z+z],n=[5,6,8][QL],FE='#39434a',an=(h0,h1,r0,r1,c)=>tronco(X,Z,yl+h0,yl+h1,r0,r1,n,c,.8,c);C.tipo=11;bloco(e,-.012,.012,2.66,T_-sh,-.012,.012,FE,'fblr');an(2.28,2.33,.12,.125,FE);an(2.57,2.60,.135,.13,FE);an(2.60,2.68,.13,.03,FE);if(QL)for(let k=0;k<n;k++){const a=k/n*2*PI+.3,x=cos(a)*.105,z=sin(a)*.105;bloco((u,h,w)=>[X+x+u,yl+h,Z+z+w],-.008,.008,2.33,2.57,-.008,.008,FE,'fblr')}
    C.tipo=5;{const k=corM('#ffdf9c');for(let q=0;q<n;q++){const a=q/n*2*PI+.3,b=(q+1)/n*2*PI+.3,A=[X+cos(a)*.092,yl+2.33,Z+sin(a)*.092],B=[X+cos(b)*.092,yl+2.33,Z+sin(b)*.092],D=[B[0],yl+2.57,B[2]],G_=[A[0],yl+2.57,A[2]];tri(A,G_,D,k,1,1,1,1.9);tri(A,D,B,k,1,1,1,1.9)}}C.tipo=3;L.push([X,yl+2.40,Z,6.2])}fecha(ch)}}
 if(EST.length){const par=PAR_.map(q=>q.map(k=>ja.get(k))).filter(([a,b])=>a!==undefined&&b!==undefined),ch='e'+JSON.stringify([EST,par]);if(!K.has(ch))yield*estacasF(C,EST,par);fecha(ch)}
 for(const c of K.keys())if(!usa.has(c))K.delete(c);yield;
 // luz das lanternas das portas: também fica guardada em cada peça
 const LA=FAT.flatMap(p=>p.L),cl=LA.join();for(const P_ of FAT)if(P_.cl!==cl){yield;P_.cl=cl;const{pos:p,nor:n}=P_,q=P_.luz=P_.bri.slice();for(let i=0,k=0;LA.length&&i<q.length;i++,k+=3){if(q[i]>1)continue;let e=0;for(const[x,y,z,Q]of LA){const a=x-p[k],b=y-p[k+1],c=z-p[k+2];if(a>Q||a<-Q||c>Q||c<-Q)continue;const d=hypot(a,b,c);if(d<Q){const f=1-d/Q,u=(a*n[k]+b*n[k+1]+c*n[k+2])/(d||1);if(u>-.05)e+=f*f*(.3+.7*max(0,u))*1.4}}q[i]=min(1,e)}}
 const A={};for(const k of['pos','nor','col','luz',...(QL>1?['sup']:[])]){A[k]=new Float32Array(FAT.reduce((s,p)=>s+p[k].length,0));let o=0;for(const v of[0,1,2])for(const p of FAT){const c=k=='luz'?1:3,a=p[k].subarray([0,p.f,p.g][v]*c,v>1?undefined:[p.f,p.g][v]*c);A[k].set(a,o);o+=a.length}yield}if(!A.pos.length)return null;
 const g=new T.BufferGeometry();for(const[a,k,n]of[['position','pos',3],['normal','nor',3],['color','col',3],['aG','luz',1],...(QL>1?[['aS','sup',3]]:[])])g.setAttribute(a,new T.BufferAttribute(A[k],n));{const F=g.userData.ft=[];let o=0;for(const v of[0,1,2]){for(const p of FAT){const n=[p.f,p.g-p.f,p.pos.length/3-p.g][v];if(n)F.push([o,n,...p.b,[1e9,110,60][v]]);o+=n}if(v==1)g.userData.gr=o}}g.computeBoundingSphere();return g}
function*telhaPassos(l,K=new Map(),nq=QL,raso=false){const TE=[];if(K.q!==nq){K.clear();K.q=nq}
 const Q=new Map();const NT=new Map();let PL_=PALC;/* duas partes da casa com uns centímetros de diferença têm um telhado só: sem isto ficava uma fresta no encontro delas */
 const hs=[...new Set(l.filter(p=>p[0]=='t').map(p=>p[4]))].sort((a,b)=>a-b),hU=new Map();{let b=-9;for(const h of hs){if(h-b>.08)b=h;hU.set(h,b)}}const igual=h=>{for(const[a,b]of hU)if(abs(a-h)<.015)return b;return h};
 for(const p of l)if(p[0]=='t'){Q.set(p[1]+','+p[2],hU.get(p[4]));NT.set(p[1]+','+p[2],p[5]||1)}if(!Q.size)return null;let Y=0;const cel=(a,b)=>Q.get(floor(a/2)+','+floor(b/2)),ha=(a,b)=>cel(a,b)===Y,
 // um telhado mais baixo do lado não conta como vizinho: o beiral do mais alto passa por cima dele inteiro
 tem=(a,b)=>cel(a,b)>=Y,muro=new Set(l.filter(p=>naBorda(p[0])).map(p=>p[1]+','+p[2]+','+p[3]+','+r2(igual(r2(p[4]+Mundo.ALTURA))))),me=new Map(),C=canteiro(10),{tri,face}=C,TA=['pos','nor','col','bri','sup'],FAT=[],usa=new Set();
 const dist=(u,v)=>{const c=u+','+v;if(me.has(c))return me.get(c);let r=5;for(let d=1;d<6&&r==5;d++)for(let a=-d;a<d&&r==5;a++)for(let b=-d;b<d;b++)if(max(a<0?-a:a+1,b<0?-b:b+1)==d&&!ha(u+a,v+b)){r=d-1;break}me.set(c,r);return r};
 const pt=(u,v,y)=>{const d=dist(u,v);let x=u*1.5,z=v*1.5,h=y+d*.95;if(!d){let p=0,q=0;for(const a of[-1,0])for(const b of[-1,0]){const s=tem(u+a,v+b)?-1:1;p+=s*(a?-1:1);q+=s*(b?-1:1)}x+=Math.sign(p)*.35;z+=Math.sign(q)*.35;h-=.18}return[x,h,z]};
 const mix=(a,b,k)=>[a[0]+(b[0]-a[0])*k,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k],SOBE=.075,mais=(p,v,k)=>[p[0]+v[0]*k,p[1]+v[1]*k,p[2]+v[2]*k];
 // triângulo virado para o lado N
 const tv=(a,b,c,k,x,y,z,N)=>{const n=crG(suG(b,a,-1),suG(c,a,-1));n[0]*N[0]+n[1]*N[1]+n[2]*N[2]<0?tri(a,c,b,k,x,z,y):tri(a,b,c,k,x,y,z)},qv=(a,b,c,d,k,f,N)=>{tv(a,b,c,k,f[0],f[1],f[2],N);tv(a,c,d,k,f[0],f[2],f[3],N)};
 // vara de A até B, de n lados
 const vara=(A,B,r,n,h,q=1)=>{C.tipo=3;const d=unG(suG(B,A,-1)),e=unG(crG(d,abs(d[1])>.9?[1,0,0]:[0,1,0])),w=crG(d,e),k=corM(h),p=(P,a)=>[P[0]+(e[0]*cos(a)+w[0]*sin(a))*r,P[1]+(e[1]*cos(a)+w[1]*sin(a))*r,P[2]+(e[2]*cos(a)+w[2]*sin(a))*r];for(let i=0;i<n;i++){const a=i/n*2*PI+.4,b=(i+1)/n*2*PI+.4,m=(a+b)/2,N=[e[0]*cos(m)+w[0]*sin(m),e[1]*cos(m)+w[1]*sin(m),e[2]*cos(m)+w[2]*sin(m)],s=q*lerp(.72,1,N[1]*.5+.5);qv(p(A,a),p(A,b),p(B,b),p(B,a),k,[s,s,s,s],N)}C.tipo=10};
 // corta um triângulo nas duas camadas de palha do seu degrau e levanta a ponta de baixo de cada uma; por baixo vai uma folha lisa e escura, que fecha as frestas (Leve, e de longe em todas)
 const palha=(P,y0,n)=>{const ys=P.map(p=>p[1]),lo=min(...ys),hi=max(...ys),al=hi-lo,cor=c=>corM(PL_[(round((c-y0)/.475)*3%4+4)%4]),z=.965+(n%5)*.018;if(al<.12){tri(P[0],P[1],P[2],cor(lo),z,z,z);return}
  tri(...P.map(p=>[p[0],p[1]-.02,p[2]]),corM(PL_===PALC?'#8d6a35':PL_[3]),.8,.8,.8);const m=lo+al*.5;
  for(const cima of[false,true]){const a=cima?m:lo,b=cima?hi:m,S=[];for(let i=0;i<3;i++){const p=P[i],q=P[(i+1)%3];if(p[1]>=a-1e-6&&p[1]<=b+1e-6)S.push(p);if((p[1]-m)*(q[1]-m)<-1e-9)S.push(mix(p,q,(m-p[1])/(q[1]-p[1])))}
   const k=cor(a),w=S.map(p=>{const t=(p[1]-a)/(b-a);return[[p[0],p[1]+SOBE*(1-t),p[2]],lerp(1.1,.64,t)*z]});for(let i=1;i<w.length-1;i++)tri(w[0][0],w[i][0],w[i+1][0],k,w[0][1],w[i][1],w[i+1][1])}};
 /* palha da Média e da Alta. Cada fiada é uma faixa do triângulo, com a beirada de baixo grossa e desfiada */
 const PAL=['#dcb768','#cfa653','#e6c67c','#c79c4a','#d8b064','#bf9550','#cbb07a'],tomP=(x,z,s)=>{const n=ruido(x*.42+7,z*.42+3),h=hash(x*5.3+s,z*4.1+s*2.7);return corM(n>.62&&h<.5?PAL[6]:n<.36&&h<.35?PAL[5]:PAL[floor(h*4.99)])},NF=[2,3,4][nq],PS=[0,.20,.118][nq],al2=nq>1;
 const corta=(P,a,b)=>{let S=P;for(const[l,s]of[[a,1],[b,-1]]){const R=[];for(let i=0;i<S.length;i++){const p=S[i],q=S[(i+1)%S.length],u=(p[1]-l)*s,v=(q[1]-l)*s;if(u>=-1e-7)R.push(p);if(u*v<-1e-12)R.push(mix(p,q,u/(u-v)))}S=R}return S};
 // mechas ao longo de uma beirada: saem de A–B e descem na direção D; c0 a c1: comprimento
 const mechas=(A,B,D,N,passo,c0,c1,s0,sb=1)=>{const L=hypot(B[0]-A[0],B[1]-A[1],B[2]-A[2]),n=max(1,round(L/passo)),X=[(B[0]-A[0])/L,(B[1]-A[1])/L,(B[2]-A[2])/L];for(let j=0;j<n;j++){const h=hash(A[0]*7.1+j*1.7+s0,A[2]*5.9+j*.9),h2=hash(j*3.3+s0,A[0]+A[2]*2.1),w=L/n*(.50+.26*h2),m=mix(A,B,(j+.5)/n),c=lerp(c0,c1,h*h),k=tomP(m[0]+h*3,m[2]+h2*3,s0+j),e=(h2-.5)*L/n*1.3;tv(mais(m,X,-w),mais(m,X,w),mais(mais(m,D,c),X,e),k,1.04*sb,1.04*sb,lerp(.70,.98,h2)*sb,N)}};
 const palhaR=(P,y,beira)=>{const ys=P.map(p=>p[1]),lo=min(...ys),hi=max(...ys),al=hi-lo;let N=unG(crG(suG(P[1],P[0],-1),suG(P[2],P[0],-1)));if(N[1]<0)N=N.map(v=>-v);if(al<.12){tv(...P,tomP(P[0][0],P[0][2],1),1,1,1,N);return}
  const D=unG([N[0]*N[1],-(N[0]*N[0]+N[2]*N[2]),N[2]*N[1]]);
  for(let k=0;k<NF;k++){const a=lo+al*k/NF,b=lo+al*(k+1)/NF,S=corta(P,a,b);if(S.length<3)continue;const x=S.reduce((s,p)=>s+p[0],0)/S.length,z=S.reduce((s,p)=>s+p[2],0)/S.length,c=tomP(floor(x/.75),floor(z/.75),k*1.3),w=S.map(p=>{const t=(p[1]-a)/(b-a);return[mais(p,N,.012+(al2?.062:.072)*(1-t)),lerp(1.05,.70,t)]});for(let i=1;i<w.length-1;i++)tv(w[0][0],w[i][0],w[i+1][0],c,w[0][1],w[i][1],w[i+1][1],N);
   // a beirada desta fiada
   if(k||!beira)for(let i=0;i<S.length;i++){const e=(i+1)%S.length;if(S[i][1]>a+1e-4||S[e][1]>a+1e-4)continue;const A=w[i][0],B=w[e][0],G_=[D[0],D[1]*.3,D[2]];if(hypot(B[0]-A[0],B[2]-A[2])<.02)continue;qv(A,B,mais(S[e],N,-.01),mais(S[i],N,-.01),corM('#a47c3a'),[.98,.98,.66,.66],G_);mechas(mais(A,D,-.02),mais(B,D,-.02),unG(mais(D,N,-.22)),N,PS,.05,.15,k*3.7+y);if(al2)mechas(mais(mais(A,D,-.05),N,.006),mais(mais(B,D,-.05),N,.006),unG(mais(D,N,-.10)),N,PS*2.8,.04,.11,k*5.1+y+9,1.06)}}};
 // capa de palha enrolada numa quina, de a até b: feixes amarrados com corda e a ponta caindo dos dois lados
 const capaR=(a,b,cruz)=>{const L=hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),T_=unG(suG(b,a,-1)),X=unG([T_[2],0,-T_[0]]),U=unG(crG(T_,X)),up=U[1]<0?U.map(v=>-v):U,g=max(1,round(L/(al2?.38:.75))),na=al2?4:3,rn=al2?2:1,cai=cruz?.62:.50,r_0=.155,P=(t,q,r)=>{const f=(q-.5)*2*1.25,p=mix(a,b,t);return[0,1,2].map(i=>p[i]+X[i]*sin(f)*r*1.22+up[i]*(cos(f)*r-.045))};
  for(let s=0;s<g;s++){const k=tomP(a[0]+s*2.1,a[2]+s*1.3,s+4);for(let e=0;e<rn;e++){const t0=(s+e/rn)/g,t1=(s+(e+1)/rn)/g,r=t=>.155+.022*sin(PI*((t*g)%1||(t>=1?1:0)));for(let i=0;i<na;i++){const q0=i/na,q1=(i+1)/na,m=(q0+q1-1)*1.25,Nn=[0,1,2].map(j=>X[j]*sin(m)+up[j]*cos(m)),z=lerp(.80,1.08,cos(m));qv(P(t0,q0,r(t0)),P(t0,q1,r(t0)),P(t1,q1,r(t1+(e==rn-1?-1e-6:0))),P(t1,q0,r(t1+(e==rn-1?-1e-6:0))),k,[z,z,z,z],Nn)}}
   // a ponta de baixo é fechada
   if(!s&&!cruz)for(let i=0;i<na;i++)tv(mais(a,up,-.05),P(0,i/na,r_0),P(0,(i+1)/na,r_0),corM('#a47c3a'),.7,.95,.95,T_.map(v=>-v));
   // corda
   {const t=(s+.5)/g,h=.016/L*1.6;C.tipo=3;for(let i=0;i<na;i++){const m=((i*2+1)/na-1)*1.25,Nn=[0,1,2].map(j=>X[j]*sin(m)+up[j]*cos(m));qv(P(t-h,i/na,.176),P(t-h,(i+1)/na,.176),P(t+h,(i+1)/na,.176),P(t+h,i/na,.176),corM('#6d4a26'),[1,1,.8,.8],Nn)}C.tipo=10}}
  for(const s of[1,-1]){const D=unG([0,1,2].map(i=>X[i]*s-up[i]*cai)),A=mais(mais(a,X,s*.155),up,.012),B=mais(mais(b,X,s*.155),up,.012);mechas(A,B,D,up,al2?.10:.19,.06,.15,s*3+L)}
  // varas cruzadas em cima da cumeeira
  if(cruz){const c=max(1,round(L/.75));for(let i=0;i<c;i++){const p=mix(a,b,(i+.5)/c);for(const s of[1,-1]){const o=mais(p,T_,s*.022);vara(mais(mais(o,X,s*.50),up,-.20),mais(mais(o,X,-s*.20),up,.33),.021,al2?6:4,s>0?'#8a6038':'#7a5230')}}}};
 // pico: feixe amarrado em volta de um pau, no ponto mais alto
 const pico=p=>{const n=[4,7,11][nq],F=[[.36,-.20],[.25,.02],[.11,.34],[.125,.40],[.07,.47]].slice(0,nq?5:3),c0=corM('#c99f4d');for(let i=0;i<F.length-1;i++)for(let j=0;j<n;j++){const a=j/n*2*PI,b=(j+1)/n*2*PI,m=(a+b)/2,q=(e,t)=>[p[0]+cos(t)*F[e][0],p[1]+F[e][1],p[2]+sin(t)*F[e][0]],z=(j%2?.93:1.04)*(i==2?.9:1);qv(q(i,a),q(i,b),q(i+1,b),q(i+1,a),nq?tomP(j,i,p[0]):c0,[z*.86,z*.86,z,z],[cos(m),.5,sin(m)])}
  if(nq){vara([p[0],p[1]+.40,p[2]],[p[0],p[1]+.72,p[2]],.028,al2?7:4,'#7a5230');C.tipo=3;const o=[p[0],p[1]+.76,p[2]],R=.062,h=al2?8:5,v=al2?5:3;for(let i=0;i<v;i++)for(let j=0;j<h;j++){const f=(e,t)=>{const a=e/v*PI,b=t/h*2*PI;return[o[0]+sin(a)*cos(b)*R,o[1]+cos(a)*R,o[2]+sin(a)*sin(b)*R]},N=suG(f(i+.5,j+.5),o,-1);qv(f(i,j),f(i,j+1),f(i+1,j+1),f(i+1,j),corM('#b5803f'),[1,1,.85,.85],N)}const n2=al2?10:6;for(let j=0;j<n2;j++){const a=j/n2*2*PI,b=(j+1)/n2*2*PI,q=(t,e)=>[p[0]+cos(t)*.135,p[1]+.335+e,p[2]+sin(t)*.135];qv(q(a,0),q(b,0),q(b,.04),q(a,.04),corM('#6d4a26'),[1,1,1,1],[cos(a),0,sin(a)])}C.tipo=10;
   for(let j=0;j<(al2?22:10);j++){const a=j/(al2?22:10)*2*PI+.1,h=hash(j,p[0]),D=unG([cos(a),-.62,sin(a)]),A=[p[0]+cos(a)*.33,p[1]-.165,p[2]+sin(a)*.33],X=[-sin(a),0,cos(a)];tv(mais(A,X,-.06),mais(A,X,.06),mais(A,D,.10+.10*h),tomP(j*1.7,p[2],3),1.02,1.02,.8,[cos(a),1,sin(a)])}}};
 const junta_=()=>{const p={};for(const k of TA){p[k]=Float32Array.from(C[k]);C[k].length=0}return p};
 // cada altura de telhado é um telhado próprio; o vão entre um mais alto e um mais baixo é fechado de tábuas
 for(const[c,y]of[...Q].sort((a,b)=>a[1]-b[1])){if(y!==Y){Y=y;me.clear()}const[i,j]=c.split(',').map(Number),X=i*3,Z=j*3,L4=[[i,j+1,X,Z+3,X+3,Z+3,[i,j+1,0]],[i,j-1,X+3,Z,X,Z,[i,j,0]],[i+1,j,X+3,Z+3,X+3,Z,[i+1,j,1]],[i-1,j,X,Z,X,Z+3,[i,j,1]]];
  // o que decide a forma deste quadro: as distâncias em volta e os vizinhos
  const D9=[];for(let u=-1;u<4;u++)for(let v=-1;v<4;v++)D9.push(dist(i*2+u,j*2+v));for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)D9.push(Q.get((i+a)+','+(j+b))??'');for(const q of L4)D9.push(muro.has(q[6].join()+','+r2(y))?1:0);const nt=NT.get(c),ch=[i,j,y,nt].join()+'|'+D9.join(),MC=[];PL_=TELN[nt];
  for(let u=i*2;u<i*2+2;u++)for(let v=j*2;v<j*2+2;v++){const A=pt(u,v,y),B=pt(u+1,v,y),D=pt(u,v+1,y),E=pt(u+1,v+1,y),t=abs(A[1]-E[1])>=abs(B[1]-D[1])?[[A,D,E],[A,E,B]]:[[A,D,B],[D,E,B]];for(const q of t)for(const w of q)TE.push(w[0],w[1],w[2]);MC.push([u,v,A,B,D,E,t])}
  usa.add(ch);let p=K.get(ch);if(p&&(p.R||!nq)){FAT.push(p);continue}yield;
  const base=(r_=0)=>{for(const[a,b,x0,z0,x1,z1,w]of L4){const q=Q.get(a+','+b);if(q===undefined||q>y-.02||muro.has(w.join()+','+r2(y)))continue;C.tipo=3;face([x0,q,z0],[x1,q,z1],[x1,y,z1],[x0,y,z0],'#8a5f3a');face([x1,q,z1],[x0,q,z0],[x0,y,z0],[x1,y,z1],'#6b4528');C.tipo=10}
   // forro: de baixo o telhado aparece fechado
   C.tipo=3;forroC(C,X,Z,y+.005,nt,r_?nq:0);C.tipo=10},
   fora=(u,v,a,b)=>!ha(a,b)&&!(cel(a,b)>y),lados=(u,v,A,B,D,E)=>[[u,v-1,A,B,[u,v],[u+1,v],[0,0,-1]],[u,v+1,E,D,[u+1,v+1],[u,v+1],[0,0,1]],[u-1,v,D,A,[u,v+1],[u,v],[-1,0,0]],[u+1,v,B,E,[u+1,v],[u+1,v+1],[1,0,0]]],bx=(s,h)=>[s[0],s[1]-h,s[2]],
   // quinas: cumeeira (reta) e espigão (na diagonal). f recebe os dois pontos e se é cumeeira
   quinas=(u,v,A,B,D,E,f)=>{const d=dist(u,v);if(d>0){if(dist(u+1,v)==d&&max(dist(u,v-1),dist(u+1,v-1),dist(u,v+1),dist(u+1,v+1))<d)f(A,B,1);if(dist(u,v+1)==d&&max(dist(u-1,v),dist(u-1,v+1),dist(u+1,v),dist(u+1,v+1))<d)f(A,D,1)}const s=A[1]+E[1]-B[1]-D[1];if(abs(s)>.3){if(abs(A[1]-E[1])>=abs(B[1]-D[1])){if(s>0)f(...(A[1]<E[1]?[A,E]:[E,A]),0)}else if(s<0)f(...(B[1]<D[1]?[B,D]:[D,B]),0)}},
   cume=(u,v)=>{const d=dist(u,v);if(d<1||d>4)return false;let ig=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(a||b){const e=dist(u+a,v+b);if(e>d)return false;if(e==d)ig++}return ig<2},
   simples=()=>{base();if(nt>1&&nt<5){duro(0);C.tipo=10;return}if(nt>1)C.tipo=nt>3?7:3;for(const[u,v,A,B,D,E,t]of MC){const n=floor(hash(u*1.3+5,v*2.1+2)*9);t.forEach(q=>palha(q,y-.18,n));
     // beirada desfiada e o fundo do beiral
     for(const[a,b,p,q,w0,w1]of lados(u,v,A,B,D,E))if(fora(u,v,a,b)){const P=[p[0],p[1]+SOBE,p[2]],R=[q[0],q[1]+SOBE,q[2]];face(P,R,bx(R,.12),bx(P,.12),nt>1?PL_[1]:'#c79b4c',[1,1,.8,.8]);if(nt<2)
      for(let k=0;k<3;k++){const s=bx(mix(P,R,k/3),.12),e=bx(mix(P,R,(k+1)/3),.12),o=bx(mix(P,R,(k+.5+(hash(u+k,v)-.5)*.4)/3),.24+hash(u*3+k,v+a)*.07);tri(s,e,o,corM(k%2?'#b98d43':'#c79b4c'),.86,.86,.7)}
      face([w0[0]*1.5,y,w0[1]*1.5],[w1[0]*1.5,y,w1[1]*1.5],bx(R,.12),bx(P,.12),'#7c5c31')}
     quinas(u,v,A,B,D,E,(a,b)=>{const T_=unG(suG(b,a,-1)),X_=unG([T_[2],0,-T_[0]]),s=.25,k=corM(nt>1?PL_[3]:'#b5893f'),P=(p,q,e)=>[p[0]+X_[0]*q,p[1]+e,p[2]+X_[2]*q];for(const m of[1,-1])qv(P(a,s*m,-.05),P(b,s*m,-.05),P(b,0,.14),P(a,0,.14),k,[.82,.82,1.1,1.1],[X_[0]*m,.8,X_[2]*m])});if(nt<2&&cume(u,v))pico0(A)}C.tipo=10},
   /* telhado duro. 2: telhas de madeira; 3: tábuas compridas e escuras; 4: ardósia, com cantoneiras de ferro. q 0 é o simples, que também aparece de longe. As telhas são recortadas numa grade presa ao mundo, então passam de um triângulo para o outro sem emenda */
   duro=q=>{const al=q>1,NF_=[2,3,4][q],W_=[[1.5,.46,.36],[3,1.5,1.2],[1.5,.44,.34]][nt-2][q],TP=nt>3?7:3,es=nt>3?.034:.046,V=VIGN[nt],V2=ESCN[nt],
     cX=(S,f,a,b)=>{for(const[l,s]of[[a,1],[b,-1]]){const R=[];for(let i=0;i<S.length;i++){const p=S[i],r=S[(i+1)%S.length],u=(f(p)-l)*s,v=(f(r)-l)*s;if(u>=-1e-7)R.push(p);if(u*v<-1e-12)R.push(mix(p,r,u/(u-v)))}S=R}return S},
     telha=P=>{const ys=P.map(p=>p[1]),lo=min(...ys),hi=max(...ys),al_=hi-lo;let N=unG(crG(suG(P[1],P[0],-1),suG(P[2],P[0],-1)));if(N[1]<0)N=N.map(v=>-v);C.tipo=TP;if(al_<.12){tv(...P,corM(PL_[0]),1,1,1,N);return}if(q)tv(...P.map(p=>mais(p,N,.004)),corM('#1f1611'),1,1,1,N);
      const D=unG([N[0]*N[1],-(N[0]*N[0]+N[2]*N[2]),N[2]*N[1]]),X_=unG([N[2],0,-N[0]]),f=p=>p[0]*X_[0]+p[2]*X_[2];for(let k=0;k<NF_;k++){const a=lo+al_*k/NF_,b=lo+al_*(k+1)/NF_,S=corta(P,a,b);if(S.length<3)continue;const fi=round((a-y+.4)*NF_/.95),of=(fi%2?.5:0)*W_+(nt==3?hash(fi,3)*W_:0),us=S.map(f),c0=floor((min(...us)+of)/W_+1e-6),c1=floor((max(...us)+of)/W_-1e-6);
       for(let c=c0;c<=c1;c++){const g=q?.007:0,R=cX(S,f,c*W_-of+g,(c+1)*W_-of-g);if(R.length<3)continue;const h=hash(c*1.7+fi*3.3,fi*2.1+X_[0]*5),K=corM(PL_[floor(h*3.99)]),j=q&&nt!=3?.05*hash(c*2.9,fi+7):0,e=.93+.14*hash(c+3,fi*1.9),w=R.map(p=>{const t=(p[1]-a)/(b-a);return[mais(mais(p,N,.012+es*(1-t)),D,j*(1-t)),lerp(1.06,.74,t)*e]});for(let i=1;i<w.length-1;i++)tv(w[0][0],w[i][0],w[i+1][0],K,w[0][1],w[i][1],w[i+1][1],N);
        // a grossura da telha, na beirada de baixo
        for(let i=0;i<R.length;i++){const m=(i+1)%R.length;if(R[i][1]>a+1e-4||R[m][1]>a+1e-4)continue;const A=w[i][0],B=w[m][0];if(hypot(B[0]-A[0],B[2]-A[2])<.02)continue;qv(A,B,mais(mais(R[m],D,j),N,-.004),mais(mais(R[i],D,j),N,-.004),K,[.62,.62,.42,.42],[D[0],D[1]*.3,D[2]])}}}},
     // viga de topo chato em cima de cada quina; no 4, braçadeiras de ferro
     PF=al?[[-.20,-.09],[-.20,-.02],[-.15,.045],[-.05,.085],[.05,.085],[.15,.045],[.20,-.02],[.20,-.09]]:q?[[-.20,-.08],[-.17,.02],[0,.085],[.17,.02],[.20,-.08]]:[[-.22,-.06],[0,.10],[.22,-.06]],
     capa=(a,b,cu)=>{const T_=unG(suG(b,a,-1)),X_=unG([T_[2],0,-T_[0]]);let U=unG(crG(T_,X_));if(U[1]<0)U=U.map(v=>-v);const L_=hypot(...suG(b,a,-1)),a_=cu?a:mais(a,T_,-.10),pf=(o,k,m=1)=>mais(mais(o,X_,PF[k][0]*m),U,PF[k][1]*m+(m>1?.012:0)),fa=(o,r,m,c,tp)=>{C.tipo=tp;const K=corM(c);for(let k=0;k<PF.length-1;k++){const x=(PF[k][0]+PF[k+1][0])/2,h=(PF[k][1]+PF[k+1][1])/2,z=lerp(.76,1.08,clamp(h*6+.5,0,1));qv(pf(o,k,m),pf(o,k+1,m),pf(r,k+1,m),pf(r,k,m),K,[z,z,z,z],mais([X_[0]*x*4,.0,X_[2]*x*4],U,.5))}for(const[p,s]of[[o,-1],[r,1]])for(let k=1;k<PF.length-1;k++)tv(pf(p,0,m),pf(p,k,m),pf(p,k+1,m),K,.7,.8,.8,T_.map(v=>v*s))};
      fa(a_,b,1,V,3);if(nt>3){const m=(o,l)=>fa(mais(o,T_,-l),mais(o,T_,l),1.10,'#59646d',11);if(!cu)m(mais(a,T_,.06),.10);if(q&&L_>1.2)m(mix(a,b,.52),.06)}else if(q&&!cu)fa(mais(a,T_,-.02),mais(a,T_,.10),1.08,V2,3)},
     // remate no ponto mais alto
     topo=p=>{const n=4,F=nt>3?[[.17,-.12],[.17,.16],[.21,.18],[.21,.24],[.05,.36]]:[[.15,-.12],[.15,.20],[.19,.22],[.19,.28],[.0,.36]];C.tipo=nt>3?11:3;for(let i=0;i<F.length-1;i++)for(let j=0;j<n;j++){const a=j/n*2*PI+PI/4,b=a+PI/2,m=(a+b)/2,q_=(e,t)=>[p[0]+cos(t)*F[e][0]*1.3,p[1]+F[e][1],p[2]+sin(t)*F[e][0]*1.3];qv(q_(i,a),q_(i,b),q_(i+1,b),q_(i+1,a),corM(nt>3?(i==1||i==2?'#6d7982':'#4d575f'):i==0?V:'#b98552'),[.9,.9,1.04,1.04],[cos(m),i==1?-.6:i>2?1:.1,sin(m)])}
      if(nt>3&&q){C.tipo=4;const o=[p[0],p[1]+.43,p[2]],h=al?10:6,v=al?6:4,R=.085;for(let i=0;i<v;i++)for(let j=0;j<h;j++){const f=(e,t)=>{const a=e/v*PI,b=t/h*2*PI;return[o[0]+sin(a)*cos(b)*R,o[1]+cos(a)*R,o[2]+sin(a)*sin(b)*R]};qv(f(i,j),f(i,j+1),f(i+1,j+1),f(i+1,j),corM('#e2a92f'),[1,1,.85,.85],suG(f(i+.5,j+.5),o,-1))}}};
    for(const[u,v,A,B,D,E,t]of MC){t.forEach(telha);
     // testeira, fundo do beiral e as pontas dos caibros
     for(const[a,b,p,r,w0,w1,O]of lados(u,v,A,B,D,E))if(fora(u,v,a,b)){C.tipo=3;const N=unG([O[0]*.55,1,O[2]*.55]),P=mais(mais(p,N,.03),O,.012),R=mais(mais(r,N,.03),O,.012),h=.17,P2=bx(P,h),R2=bx(R,h),W0=[w0[0]*1.5,y,w0[1]*1.5],W1=[w1[0]*1.5,y,w1[1]*1.5];qv(P,R,R2,P2,corM(V),[1.12,1.12,.86,.86],O);if(q){const i_=(z,e)=>mais(z,O,-e);qv(P2,R2,i_(R2,.05),i_(P2,.05),corM(V),[.55,.55,.55,.55],[0,-1,0]);qv(i_(P2,.05),i_(R2,.05),i_(bx(R,.05),.05),i_(bx(P,.05),.05),corM(V),[.6,.6,.6,.6],O.map(e=>-e))}
      qv(W0,W1,mais(R2,O,-.03),mais(P2,O,-.03),corM(FORN[nt][1]),[.85,.85,1,1],[0,-1,0]);if(q)for(const s of al?[.17,.5,.83]:[.25,.75]){const o=mix(W0,W1,s),e=mix(p,r,s),c=unG(suG(w1.length?W1:W1,W0,-1)),k=.042,z0=o[1]-.03,z1=e[1]-.10;const Q_=(m,z,l)=>[lerp(o[0],e[0],m)+c[0]*l,lerp(z0,z1,m)+z,lerp(o[2],e[2],m)+c[2]*l],K=corM(V2);for(const l of[-k,k])qv(Q_(0,0,l),Q_(1,0,l),Q_(1,-.08,l),Q_(0,-.08,l),K,[.8,.9,.9,.8],c.map(e=>e*Math.sign(l)));qv(Q_(0,-.08,-k),Q_(1,-.08,-k),Q_(1,-.08,k),Q_(0,-.08,k),K,[.6,.7,.7,.6],[0,-1,0])}}
     quinas(u,v,A,B,D,E,capa);if(cume(u,v))topo(A)}},
   pico0=p=>{const c=corM('#c39a48');for(let j=0;j<4;j++){const a=j/4*2*PI+.78,b=a+PI/2,m=(a+b)/2,z=j%2?.88:1.05,r=(t,e,h)=>[p[0]+cos(t)*e,p[1]+h,p[2]+sin(t)*e];qv(r(a,.32,-.14),r(b,.32,-.14),r(b,.07,.42),r(a,.07,.42),c,[z*.85,z*.85,z,z],[cos(m),.6,sin(m)])}},
   rico=function*(){base(1);
    for(const[u,v,A,B,D,E,t]of MC){yield;const eb=lados(u,v,A,B,D,E).filter(([a,b])=>fora(u,v,a,b));t.forEach(q=>palhaR(q,y,min(...q.map(p=>p[1]))<y-.1));
     for(const[,,p,q,w0,w1,O]of eb){const N=unG([O[0]*.55,1,O[2]*.55]),P=mais(p,N,.072),R=mais(q,N,.072),P2=mais(bx(p,.085),O,-.03),R2=mais(bx(q,.085),O,-.03),W0=[w0[0]*1.5,y,w0[1]*1.5],W1=[w1[0]*1.5,y,w1[1]*1.5];
      // topo cortado dos feixes, o fundo do beiral e as mechas que caem
      qv(P,R,R2,P2,corM('#c0954a'),[1.05,1.05,.62,.62],O);C.tipo=3;qv(W0,W1,mais(R2,O,-.02),mais(P2,O,-.02),corM('#7c5c31'),[.8,.8,.95,.95],[0,-1,0]);C.tipo=10;
      const G_=unG([O[0]*.42,-1,O[2]*.42]);mechas(mais(P2,O,.028),mais(R2,O,.028),G_,O,PS*.95,.08,.19,u*3.1+v,.88);mechas(mais(mais(P,O,.012),N,-.03),mais(mais(R,O,.012),N,-.03),unG([O[0]*.62,-1,O[2]*.62]),O,PS*.72,.09,.22,u*1.9+v*2.3+5);
      // caibros: a ponta aparece embaixo da palha
      for(const s of al2?[.17,.5,.83]:[.25,.75]){const a=mix(W0,W1,s),b=mix(p,q,s);a[1]=y-.045;vara(a,mais([b[0],b[1]-.075,b[2]],O,.075),al2?.038:.042,al2?6:4,'#80583a')}}
     quinas(u,v,A,B,D,E,(a,b,c)=>capaR(a,b,c));if(cume(u,v))pico(A)}};
  if(!p){if(raso)yield;simples();K.set(ch,p={S:junta_(),R:null})}if(nq&&nt>4)p.R=p.S;else if(nq&&!raso){yield;if(nt>1){base(1);yield;duro(nq);C.tipo=10}else yield*rico();p.R=junta_()}FAT.push(p)}
 for(const c of K.keys())if(!usa.has(c))K.delete(c);yield;
 const parte=FAT.some(p=>p.R),lista=[...FAT.map(p=>p.R||p.S),...(parte?FAT.map(p=>p.S):[])],nR=FAT.reduce((s,p)=>s+(p.R||p.S).pos.length/3,0),g=new T.BufferGeometry();for(const[a,k,n]of[['position','pos',3],['normal','nor',3],['color','col',3],['aG','bri',1],...(QL>1?[['aS','sup',3]]:[])]){const r=new Float32Array(lista.reduce((s,p)=>s+p[k].length,0));let o=0;for(const p of lista){r.set(p[k],o);o+=p[k].length}g.setAttribute(a,new T.BufferAttribute(r,n));yield}
 g.computeBoundingSphere();if(parte)g.userData.lg=[nR,g.attributes.position.count-nR];g.userData.te=TE;g.userData.falta=nq>0&&FAT.some(p=>!p.R);return g}
function sombraCasa(l,te){const mc=mapaCasa(l),p=[],q=(a,b,c,d)=>p.push(...a,...b,...c,...a,...c,...d);for(const p_ of l){const[t,i,j,r,y]=p_,AT_=naBorda(t)?Mundo.topoPar(mc,p_)-.05:0,x=i*3,z=j*3,ret=(a,b,h,k)=>{const e=(u,v)=>r?[x,y+v,z+u]:[x+u,y+v,z];q(e(a,h),e(b,h),e(b,k),e(a,k))};
  if(t=='p')q([x,y-.04,z],[x+3,y-.04,z],[x+3,y-.04,z+3],[x,y-.04,z+3]);else if(t=='d'){ret(0,.87,0,AT_);ret(2.13,3,0,AT_);ret(.87,2.13,2.2,AT_)}else if(t=='j'){ret(0,3,0,1.08);ret(0,.85,1.08,2.16);ret(2.15,3,1.08,2.16);ret(0,3,2.16,AT_)}else if(t=='w')ret(0,3,0,AT_)}
 const n=p.length/3,P_=new Float32Array(p.length+(te?te.length:0));P_.set(p);if(te)P_.set(te,p.length);if(!P_.length)return null;const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P_,3));g.computeBoundingSphere();g.userData.n=n;return g}
const doAndar=(l,a)=>{const r=l.filter(p=>(p[6]|0)==a);r.cob=l.filter(p=>p[0]=='p'&&(p[6]|0)==a+1).map(p=>p[1]+','+p[2]);r.tet=l.filter(p=>p[0]=='p'&&(p[6]|0)==a+1).map(p=>[p[1]+','+p[2],p[4]-.02]);return r};
const FOLG={};
const folhaG=(q,nv=1)=>FOLG[q+'.'+nv]||(FOLG[q+'.'+nv]=larGeo([['d',0,0,0,0,nv,0]],null,{},Object.assign(new Map(),{so:true})));
const unG=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)};
const crG=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const suG=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k];
function tudo(g){for(;;){const r=g.next();if(r.done)return r.value}}
const r2=v=>round(v*100)/100;