// a ponte das regras de criar e construir (regras.gd): as funções do jogo do navegador (js/regras_.js, tirado por ferramentas/js.sh) decidem tudo, com os mesmos textos; aqui fica só o que elas esperam da página.
// Entra o que a pessoa fez, sai { ef: o que aconteceu (pedidos ao servidor, avisos, sons), v: o que a janela mostra, o: o que o modo construir mostra }
const T={BoxGeometry:class{translate(){return['muro',0]}},Vector3:class{}},ICO={},QL=1,DONO=null,NVM={f:0},NAU={x:0,z:0},pisoN=()=>null,ARMA=null,VARA=null,TERRA_B={},CHAO_B=()=>0,H=null,rato={x:0,y:0},joy={x:0,y:0};
const vazio_=()=>Object.fromEntries(Mundo.ITENS.map(k=>[k,0]));
const J={n:'',inv:vazio_(),bau:vazio_(),feitos:{},eq:[],be:[],bs:new Map(),bc:[],bu:0,troncos:0,amarrada:false,sem:{},ra:{},moe:0,fl:0,so:0,mr:null,xp:0};
const PL={x:0,y:0,z:0,yaw:0,bordo:false,nada:false};let MINHA=null,ISL=[],GD=new Map(),CAR=null,morto=false,estado='jogo',cy=0,area=null,EF=[],PRAIA=false,BEIRA=false,TOQUE=true,ARMA_='';
const ef=(...a)=>{if(EF.length<40)EF.push(a)},SOM=new Proxy({},{get:(_,k)=>()=>ef('s',k)}),aviso=(a,b='',t=2600)=>ef('a',a,b,t/1000),manda=o=>ef('m',o),solta=(x,y,z,c,n,o)=>ef('p',+x.toFixed(2),+y.toFixed(2),+z.toFixed(2),c,n,o||{}),martela=()=>ef('g'),abre=e=>{estado=e||'jogo';if(!e)TELA=''},abreNau=()=>ef('nau'),irAte=(p,r,f)=>{IDA=f;ef('ir',p.x,p.y,p.z,r)},ferramenta=()=>0,janela=(t,p)=>ef('j',t,p),pegaFer=k=>ef('fer',k),arma=()=>ARMA_,empunha=()=>0,comeco=()=>null,naPraia=()=>PRAIA,naBeira=()=>BEIRA;
const PREF={},le=k=>PREF[k]??null,grava=(k,v)=>{v===null?delete PREF[k]:PREF[k]=v;ef('grava',k,v)},pintaSem=()=>0,comecaTarefa=(tp,o)=>ef('tar',tp,o&&o.p?[o.p.x,o.p.z]:null,o&&o.k||'');let CAVI=[];
let IDA=null,TELA='',bgA='f',MLV=false;
const pintaMesa=()=>0,pintaBig=()=>0,pintaB=()=>0,ico=k=>'§'+k+'§';
const abreMesa=(c,livro)=>{CAIS=c|0;MLV=!!livro;AJ_=[];const b=bcDe('mesa');b.lv=MLV;if(c){OG='jang';b.s=[];b.r='';const q=NIVEIS.find(k=>fichaDe(k).da)||NIVEIS.find(k=>!fichaDe(k).f);if(q)receita_('mesa',q)}estado=TELA='mesa'};
function serveB(st){const b=bcDe(st);b.lv=false;if(b.s.length)return;const l=[...new Set(recsB(st).flatMap(o=>Object.keys(o.c)))].filter(k=>temA(k)>0&&!(temLenha(st)&&k=='madeira'));if(l.length==1)b.s=temLenha(st)&&temA('madeira')>0?[l[0],'madeira']:l}
const abreBig=(q,e)=>{bgE=e||null;serveB(OFICINA[q]?q:'fn');AJ_=[];bgR='';if(q=='cp'||q=='pd'||q=='cz'){if(!temFrn(q)){aviso('Chegue perto da '+(q=='cz'?'fogueira':OFTX[q][1].toLowerCase()),'',2400);return}bgO=q;bgA='f';estado=TELA='big';return}bgO='fn';if(q=='f'&&temFrn())bgA='f';else if(temBig())bgA='c';if(!temBig()&&!temFrn()){aviso('Chegue perto de uma bigorna','Crie uma em Criar, Bancadas, ou use a da forja.',2800);return}estado=TELA='big'};
// a página de mentira: guarda os textos que o modo construir escreve
const ELS={},el_=()=>{const f={textContent:'',innerHTML:'',hidden:false,dataset:{},children:[],cl:{},classList:{toggle(k,v){f.cl[k]=v===undefined?!f.cl[k]:!!v},add(k){f.cl[k]=true},remove(k){f.cl[k]=false},contains:k=>!!f.cl[k]},setAttribute(){},querySelector:s=>f.q||(f.q=el_())};return f},$=k=>ELS[k]||(ELS[k]=el_()),hud=el_(),document={body:{classList:{contains:()=>TOQUE}}},innerWidth=2,innerHeight=2;
// o ponto do chão embaixo do mouse: a câmera vem do aplicativo (posição e os três eixos já com a abertura da lente)
class V3{constructor(){this.x=this.y=this.z=0}set(x,y,z){this.x=x;this.y=y;this.z=z;return this}clone(){return new V3().set(this.x,this.y,this.z)}copy(v){return this.set(v.x,v.y,v.z)}distanceTo(v){return hypot(this.x-v.x,this.y-v.y,this.z-v.z)}sub(v){return this.set(this.x-v.x,this.y-v.y,this.z-v.z)}lerp(){return this}normalize(){const l=hypot(this.x,this.y,this.z)||1;return this.set(this.x/l,this.y/l,this.z/l)}
 unproject(c){const{x,y}=this,p=c.position,e=c.e;return this.set(p.x+e[0]*x+e[3]*y+e[6],p.y+e[1]*x+e[4]*y+e[7],p.z+e[2]*x+e[5]*y+e[8])}}
const rv=new V3(),cam={position:new V3(),e:[1,0,0,0,1,0,0,0,-1]},fanO={position:new V3(),rotation:{y:0},scale:{x:1,y:1,z:1,setScalar(k){this.x=this.y=this.z=k},set(x,y,z){this.x=x;this.y=y;this.z=z}},visible:false,geometry:null,fk:''},mFan={color:{c:'',set(c){this.c=c}}},fanGeo=(t,r)=>[t,r];
const MOVC=Object.fromEntries([...Mundo.MOVI,...Object.keys(Mundo.COISAS).filter(k=>Mundo.COISAS[k].muda)].map(k=>[k,1]));
const altoCo=(m,o)=>{let h=-9;const T_=COISAS[o.k];for(const a of[-1,-.5,0,.5,1])for(const b of[-1,-.5,0,.5,1]){const[x,z]=doFarol([o.x,o.z,o.r],a*T_.l,b*T_.f);h=max(h,altM(m,x,z))}return h},
 yCo=(I,o)=>{if(!I.m.H)return 0;if(COISAS[o.k].par)return(paredeDe(I.pc,o)||{y:-60}).y;const y=altoCo(I.m,o);return MOVC[o.k]?max(y,(I.pc&&(pisoDe(I.pc,o.x,o.z,o.a)??pisoDe(I.pc,o.x,o.z)))??-99):y+.06},
 chaoEm=(x,z,y0,y1)=>{const I=MINHA;if(!I)return 0;const u=x-I.x,v=z-I.z;let h=altM(I.m,u,v)-I.sink;const i=floor(u/3),j=floor(v/3);if(I.pc)for(let a=0;a<ANDARES;a++){const p=I.pc.get('p'+i+','+j+suf(a));if(p&&p[4]-I.sink>h&&(y0===undefined?!a:p[4]-I.sink<=y0+.6))h=p[4]-I.sink}return h},
 ilhaEm=(x,z)=>MINHA&&hypot(x-MINHA.x,z-MINHA.z)<MINHA.m.r*1.15?MINHA:null;
//REGRAS
let AJ_=[];
/* ───────── o que o aplicativo conta ───────── */
const fila_=f=>f?{l:f[0],p:f[1],a:performance.now()+f[2],z:performance.now()+f[3]}:null;
let chM='';function estado_(e){
 if(e.J){const d=e.J;Object.assign(J,{mr:d.mr||null,agua:d.ag??-1,fl:d.fl|0,n:d.n,inv:{...vazio_(),...d.inv},bau:{...vazio_(),...d.bau},feitos:d.f||{},eq:eqs(d.eq),be:eqs((d.be||[]).map((e,i)=>[...e.slice(0,5),e[5]|0,e[6]|0,d.beb?d.beb[i]:0])),bs:new Map((d.bs||[]).map(([q,i,s])=>[q,{i,s:s||{}}])),troncos:d.tr|0,amarrada:!!d.am,bc:d.bc||[],bu:d.bu|0,so:d.so|0,xp:d.xp,moe:d.moe|0,rc:d.rc||null,sem:d.se||{}});for(const k of Object.keys(Mundo.RAROS))J.ra[k]=(J.inv['r_'+k]|0)}
 if(e.pl){const[x,y,z,b,n,w]=e.pl;Object.assign(PL,{x,y,z,bordo:!!b,nada:!!n,yaw:w||0})}
 if(e.cy!==undefined)cy=e.cy;if(e.pr){PRAIA=!!e.pr[0];BEIRA=!!e.pr[1]}if(e.gd!==undefined)GD=new Map(Array.from({length:e.gd},(_,i)=>[i,{dn:1}]));if(e.tq!==undefined)TOQUE=!!e.tq;if(e.arma!==undefined)ARMA_=e.arma;
 if(e.cam){const c=e.cam;cam.position.set(c[0],c[1],c[2]);cam.e=c.slice(3)}if(e.rato){rato.x=e.rato[0]+1;rato.y=1-e.rato[1]}
 if(e.m!==undefined){const m=e.m;if(!m)MINHA=null;else{const I=MINHA&&MINHA.i===m.i?MINHA:{i:m.i,g:{position:{y:0}}};Object.assign(I,{x:m.x,z:m.z,sink:m.sink,f:m.f|0,d:m.d,nos:m.v?Array.from(m.v,c=>({vivo:c=='1'})):I.nos||[]});I.g.position.y=-m.sink;const k=m.mm+'.'+m.mg+JSON.stringify(m.pm||0);if(I.mk!==k){I.mk=k;const b=Mundo.grande(m.mm,m.mg|0);I.m=m.pm?Mundo.arvoredo(b,m.pm.map(([k,x,z,r,s,j])=>({k,x,z,r,s,ate:j?9e15:0}))):b}
   I.pl=m.pl||[];I.pc=mapaCasa(I.pl);I.alto=I.pl.some(p=>p[6]||p[0]=='e'||p[0]=='t');I.andA=andarPe({...I,alto:true});I.nv=Mundo.nvFarol(I.f);I.nc=nvCerca(I.f);I.cv=nvCais(I.f);I.lg=lugares(I.m,m.d&&m.d.mv||undefined,I.pc,I.nv||1,I.nc);const em=performance.now();if(m.sl){I.sl=new Mundo.Solo();I.sl.muda(m.sl)}else I.sl=null;I.pc.solo=I.sl;CAVI=I.sl?[I]:[];
   I.co=(m.co||[]).map(([id,k,x,z,r,p,g,w,a])=>({id,k,x,z,r,p:p||0,g,w:!!w,a:a|0,em:em-(m.em||0)})).filter(o=>COISAS[o.k]);const u=m.u,b=u===0?null:u||BAU;I.bau=null;I.bauG={rotation:{y:0}};if(b){I.bauG.rotation.y=b[2];I.bau={x:I.x+b[0],z:I.z+b[1],y:max(altM(I.m,b[0],b[1]),pisoDe(I.pc,b[0],b[1],b[3])??pisoDe(I.pc,b[0],b[1])??-99),a:b[3]|0}}
   I.mu=new Map((m.mu||[]).map(([s,nv,g,h,a])=>[s,{nv,g,h,a:a|0}]));I.mq=new Map((m.mq||[]).map(([s,nv,g,o,a])=>[s,[nv,g,o,a|0]]));MINHA=I}}
 if(e.am){AM.clear();e.am.forEach((n,i)=>AM.set(i,{n}))}
 if(e.L)ISL=e.L.map(d=>{let I;if(MINHA&&d.i===MINHA.i)I=MINHA;else I={i:d.i,x:d.x,z:d.z,sink:d.sink,m:{r:d.r},f:d.f|0,d:d.d||null,lg:d.lg||null,co:(d.co||[]).map(([id,k,x,z,r,p,g,w,a])=>({id,k,x,z,r,a:a|0})).filter(o=>COISAS[o.k])};for(const o of['fn','cp','pd','cz'])I[o]=fila_((d.fl||{})[o]);I.of=new Map((d.of||[]).map(([id,f])=>[id,fila_(f)]));return I});
 area=ilhaEm(PL.x,PL.z)||ISL.find(I=>hypot(PL.x-I.x,PL.z-I.z)<I.m.r*1.15)||null}
/* ───────── o que a janela mostra ───────── */
const cu_=c=>Object.entries(c||{}).map(([i,n])=>[i,n,temA(i)<n?1:0]),qt_=q=>q>9999?floor(q/1000)+'k':''+q,ped_=(k,c)=>{const n=c&&c[k],q=temA(k);return[k,n?min(q,n)+'/'+n:qt_(q),n&&q<n?1:0,q?0:1,c&&!n?1:0]};
function itens_(st,R){const b=bcDe(st),us=new Set(R.flatMap(o=>Object.keys(o.c))),l=KS.filter(k=>us.has(k)&&temA(k)>0&&!b.s.includes(k)),co=b.s.length&&!(vagasB(st)<2)?new Set(R.filter(o=>b.s.every(i=>o.c[i])).flatMap(o=>Object.keys(o.c))):null;return{l:l.map(k=>[k,qt_(temA(k)),co&&!co.has(k)?1:0]),limpa:b.s.length?1:0,vz:l.length?'':b.s.length?'Tudo o que serve aqui já está na mesa.':'Você não tem nada que sirva aqui. Em Receitas você vê o que juntar.'}}
const chips_=(op,r)=>op.length>1?op.map(o=>[o.k,o.i,o.da?1:0,o.k==r?1:0]):[];
function telaAj(){const k=AJ_[AJ_.length-1],tem_=GOF.some(g=>g[3].includes(k)),o=tem_?fichaDe(k):{n:ITENS[k]?ITENS[k][0].toUpperCase()+ITENS[k].slice(1):OBRAS[k]?OBRAS[k].n:k,i:k,d:ONDE[k]||''},c=o.c||(COISAS[k=='cerca'?'porteira':k]||{}).c||null;
 return{tela:'aj',t:o.n,k,volta:1,tem:tem_?1:0,d:o.d||'',c:c?Object.entries(c).map(([i,n])=>[i,nomeN(i,n),ONDE[i]||'',min(temA(i),n)+'/'+n,temA(i)<n?1:0]):[]}}
function telaMesa(){const b=bcDe('mesa'),e=CAIS?null:pertoOf('mesa',3.7),cab={mv:e&&e.I===MINHA?1:0,volta:b.lv!==MLV?1:0,t:b.lv?MLV?'Criar':'Receitas':CAIS?'Melhorar a jangada':naBancada()?'Bancada':'Criar'};
 if(b.lv){const G=GOF.find(g=>g[0]==(CAIS?'jang':OG));return{tela:'livro',...cab,ab:CAIS?[]:GOF.map(([g,n,i,l])=>[g,i,n,l.some(k=>fichaDe(k).da&&!temIgual(k))?1:0,g==OG?1:0]),sec:(CAIS?G[4].slice(1,2):G[4]).map(([t,l])=>[t,l.map(k=>{const o=fichaDe(k);return[k,o.i,NOMC[k]||o.n,nivK(k),o.f?2:o.da?1:0]})])}}
 const R=recsB('mesa'),op=combinaB('mesa',R),r=qualB('mesa',op),o=r?fichaDe(r):null,c=o&&o.c;OK1=r;if(!b.r)b.s=b.s.filter(k=>temA(k)>0);
 const bt=!o?[]:o.f&&r!='lar'&&r!='cerca'&&r!='muralha'?TAMO[r]||NIVO[r]?[['Mudar de lugar','mudar',0,2]]:[['Pronto','',0,0]]:o.b.map(([n,x,ok,q,leve])=>[x,q||r,n,ok?leve?2:3:1]),b0=o&&!o.f&&o.b.find(e=>e[2]&&!e[4]),
  ot=b.s.length&&!r?b.s.length==1&&Object.values(OFICINA).find(T_=>Object.values(T_.R).some(R=>R.c[b.s[0]]&&!(b.s[0]=='madeira')))||0:0;
 return{tela:'mesa',...cab,grade:o&&!c?0:1,q:b.s.map(k=>ped_(k,c)),vg:9,res:o?[o.i,r=='flecha'?''+FLECHA.n:'',b0?1:0,b0?b0[3]||r:'',b0?b0[0]:0]:null,ch:chips_(op,r),aj:o?r:'',tit:o?o.n:b.s.length?'Falta alguma coisa':'Ponha os itens aqui',
  d:o?o.d:b.s.length?(ot?`${ITENS[b.s[0]][0].toUpperCase()+ITENS[b.s[0]].slice(1)} também se usa na ${ot.n.toLowerCase()}. `:'')+(R.some(o=>b.s.every(i=>o.c[i]))?'Junte com um dos itens acesos aqui embaixo.':'Isso junto não vira nada. Tire um item e tente outro.'):'Toque em um item, ou arraste para os quadrados. O que dá para fazer aparece do lado da seta. Em Receitas você vê como fazer cada coisa.',
  nota:o&&!o.f?o.nota||'':'',bt,it:itens_('mesa',R)}}
function telaFo(){const o=bgO,T_=OFICINA[o],E_=aberta_(o),I=E_&&E_.I,ab=o=='fn'?abas_():[],cab={tela:'forno',o,t:o=='cp'?'Carpinteiro':OFTX[o][1],ab,mv:E_&&I===MINHA?1:0};if(!I)return{...cab,longe:`Chegue perto da ${o=='cz'?'fogueira':OFTX[o][1].toLowerCase()}.`};
 const F=filaOf(I,o,E_.id),n=F?F.l.reduce((s,e)=>s+e[1],0):0,pr=F?somaP(F.p):0,liv=T_.fila-n-pr,nossa=nossaF(I),mu=o=='fn'?20:o=='cz'?10:60,b=bcDe(o),lista=Object.entries(F&&F.p||{}).map(([k,q])=>q+' '+NOME_F[k][q>1?1:0]).join(' e '),g=performance.now(),rel=n?[(F.a-g)/1000,(F.z-g)/1000,T_.R[F.l[0][0]].T]:null;
 if(!nossa)return{...cab,roubo:1,ob:T_.ob,on:n?1:0,pr:pr?[Object.keys(F.p)[0],pr]:null,l:`${OFTX[o][1]} de ${I.d.n}. ${pr?'Pronto: '+lista+'.':'Não tem nada pronto aqui.'}`,bt:pr?[[`Roubar ${pr==1?'o que está pronto':'os '+pr+' prontos'}`,'pega',0,3]]:[]};
 const R=recsB(o);if(b.lv)return{...cab,tela:'recs',l:R.map(e=>[e.k,e.i,e.n+(T_.R[e.k].q?' (faz '+T_.R[e.k].q+')':''),cu_(e.c),e.da?1:0])};
 const op=combinaB(o,R),r=qualB(o,op),Q=r?T_.R[r]:null,c=Q&&Q.c;if(!b.r)b.s=b.s.filter(k=>temA(k)>0);const le=temLenha(o),pe=b.s.filter(k=>!(le&&k=='madeira')),tq=Q?min(liv,...Object.entries(c).map(([i,m])=>floor(temA(i)/m))):0,mx=min(mu,tq),pq=liv<=0?'Não cabe mais nada aqui. Pegue o que está pronto ou espere terminar':Q?faltaT(c):'';
 return{...cab,ob:le?'fogueira':T_.ob,on:n?1:0,q:pe.map(k=>ped_(k,c)),vg:vagasB(o),le:le?b.s.includes('madeira')?ped_('madeira',c):[]:null,pr:pr?[Object.keys(F.p)[0],pr]:null,res:Q?[Q.da||r,tq?1:0,r]:null,rel,
  l:(n?`${nomeR(F.l[0][0])} ${OFTX[o][2]}. §${n>1?` Na fila: ${n-1}.`:''}`:pr?'':OFTX[o][0])+(pr?` Pronto: ${lista}.`:''),ch:chips_(op,r),tit:Q?nomeR(r):b.s.length?'Falta alguma coisa':'Ponha os itens aqui',
  d:Q?`${Q.q?`Cada vez faz ${Q.q}. `:''}${COME[r]?efeC(r)+'. ':''}Leva ${tempoO(Q.T)} cada. Você tem ${tem(Q.da||r)}.`:b.s.length?'Junte com um dos itens acesos, ou veja em Receitas.':`Toque em um item, ou arraste para o quadrado${le?'. A lenha vai junto.':'.'}`,nota:Q&&!tq?pq:'',
  bt:[...(pr?[['Pegar','pega',0,3]]:[]),...(Q?[1,5,mx>5?mx:0].filter(Boolean).map(v=>['Criar '+v,'faz:'+r,v,tq>=v?pr?2:3:1,pq||'Só dá para fazer '+tq+' com o que você tem']):[])],it:itens_(o,R)}}
const abas_=()=>{const fr=temFrn();return[...(fr?[['f','Forja']]:[]),['c','Consertar'],['a','Aprimorar'],['e','Especiais']].map(([a,t])=>[a,t,a==bgA?1:0])};
const{APRI,MELF,MEL_B}=Mundo,corU=p=>p>.5?0:p>.2?1:2;
function telaBig(){const fr=temFrn();if(!fr&&bgA=='f')bgA='c';else if(fr&&bgA!='a'&&bgA!='e'&&!nossaF(fr)&&!temBig())bgA='f';if(bgO!='fn'||bgA=='f')return telaFo();const na=temBig()==1,nav=temBig()==2,m=J.moe||0,E_=aberta_('fn'),cab={tela:'big',t:'Bigorna',ab:abas_(),a:bgA,moe:m,mv:E_&&E_.I===MINHA?1:0},mo_=v=>v?[['moeda',v,m<v?1:0]]:[],ra=J.ra;
 if(bgA=='c'){const l=J.eq.filter(e=>e.u>=0).sort((a,b)=>a.u/Mundo.durMax(a.k,a.r)-b.u/Mundo.durMax(b.k,b.r));return{...cab,f:bgR||(na?'O comum quebra de vez quando acaba. Melhore para incomum: dura mais e tem conserto. O material sai da mochila, ou do baú se for a sua ilha.':'“Conserto por moedas, na hora. Para melhorar, traga o material na mochila.”'),vz:l.length?'':'Você não tem ferramenta, arma ou armadura com você.',
  l:l.map(e=>{const mx=Mundo.durMax(e.k,e.r),p=inteiroE(e)?e.u/mx:0,ch=e.u>=mx,q=ch?null:Mundo.consertoEq(e.k,e.r,e.u),s=e.r<2?Mundo.melhoraEq(e.k,e.r):null,okC=q&&(na?pagaA(q.c):m>=q.m),okM=s&&m>=s.m&&pagaA(s.c);return{e:[e.k,e.r],r:e.r,qb:p?0:1,n:nomeE(e),s:p?usosE(e):quebR(OBRAS[e.k].n).slice(1).replace('q','Q')+`: dura ${mx} usos`,p:[p,corU(p)],
   bt:[[ch?FEMI.test(OBRAS[e.k].n)?'Inteira':'Inteiro':'Consertar',okC?'con:'+e.id:'',okC?3:ch?0:1,q?na?cu_(q.c):mo_(q.m):[],ch||okC?'':na?faltaT(q.c):'Faltam '+(q.m-m)+' moedas'],s?[`Melhorar: ${rarN(e.k,e.r+1)}, ${Mundo.durMax(e.k,e.r+1)} usos`,okM?'mel:'+e.id:'',okM?3:1,[...mo_(s.m),...cu_(s.c)],okM?'':m<s.m?'Faltam '+(s.m-m)+' moedas':faltaT(s.c)]:['Raridade máxima','',0,[],'']]}})}}
 if(bgA=='a'){const l=J.eq.filter(e=>MELF.includes(EQ[e.k].f)).sort((a,b)=>b.m-a.m||b.r-a.r||b.on-a.on);return{...cab,po:ra.po|0,f:'Só o Mestre Bigorna aprimora armas. Leve a arma até ele, no Navio Mercante.',vz:l.length?'':'Você não tem arma com você. Vale espada, lança, machado e arco.',
  l:l.map(e=>{const A=APRI[e.m+1],ch=A?round(Mundo.chanceM(e,false)*100):0,b=e.m?`+${round(MEL_B[e.m]*100)}% de dano`:'Sem aprimoramento';return{e:[e.k,e.r],r:e.r,qb:inteiroE(e)?0:1,n:nomeE(e),s:b+(A?`, vai para +${round(MEL_B[e.m+1]*100)}%`:''),bt:[!A?['Nível máximo','',0,[],'']:!e.r?['Precisa ser incomum: a comum quebra de vez','',0,[],'']:[`Aprimorar para +${e.m+1}: ${ch}% de chance`,'',0,[...mo_(A.m),...Object.entries(A.r).map(([k,n])=>['r_'+k,n,(ra[k]|0)<n?1:0])],'']]}})}}
 return{...cab,f:'Só o Mestre Bigorna forja estas armas, no Navio Mercante.',vz:'',l:Mundo.ESPK.map(k=>{const O=OBRAS[k],Q=Mundo.ESPEC[k],falta=Object.entries(Q.r).find(([r,n])=>(ra[r]|0)<n);return{i:k,r:2,n:O.n+(J.eq.some(e=>e.k==k)?' (você tem)':''),s:`Dano ${Q.d[0]}. ${O.d}`,bt:[[falta?Mundo.RAROS[falta[0]].o:'Forjar','',0,[...Object.entries(Q.r).map(([r,n])=>['r_'+r,n,(ra[r]|0)<n?1:0]),...mo_(Q.m),...Object.entries(O.c).map(([i,n])=>[i,n,(J.inv[i]|0)<n?1:0])],'']]}})}}
// que semente (ou muda) plantar
function telaSem(){const cv=SEMO.cv,n=cv?0:vaziosPerto(SEMO).length,l=cv?TMU.map(k=>{const q=qMuda(k)|0,P=MUDA[k];return[k,'m'+k,P.n,q?`Pronta em ${tempoT(P.T)}. Com água, na metade do tempo`:P.onde,q]}):Object.entries(PLANTA).map(([k,P])=>{const q=(J.sem||{})[k]|0,[i,m]=Object.entries(P.da)[0];return[k,k,P.n,q?`Dá ${nomeN(i,m)} em ${tempoT(P.T)} com água`:P.onde,q]});return{tela:'sem',t:'O que plantar?',l,todos:n>1?semTodos()?1:0:-1,n:n>1?`Plantar nas ${n} terras vazias daqui de perto`:''}}
const tela_=()=>TELA?AJ_.length?telaAj():TELA=='mesa'?telaMesa():TELA=='sem'?telaSem():telaBig():null;
/* ───────── o modo construir ───────── */
const tx_=k=>{const e=$(k),m=/§([^§]*)§(?:<span>([^<]*)<\/span>)?/.exec(e.innerHTML)||[];return[e.hidden?0:1,m[1]||'',(e.q&&e.q.textContent)||m[2]||'']};
function obra_(){if(!OBR)return null;const o=OBR,a=o.at||{},f=o.fa||fanO.position,s=fanO.scale;return{b:o.l.map(([k,i,n])=>[k,i,n+(COISAS[k]&&COISAS[k].muda?' ('+qMuda(COISAS[k].muda)+')':''),k[0]=='>'?1:0,k==(o.mudo&&!o.mudo.fim?'x':o.t=='bau2'?'bau':o.t)?1:0]),t:$('obT').textContent,nao:$('obT').cl.nao?1:0,ok:tx_('obOk').slice(1),g:$('obG').hidden?0:1,n:tx_('obN'),d:tx_('obD'),
 fan:fanO.visible&&fanO.geometry?[...fanO.geometry,+f.x.toFixed(3),+f.y.toFixed(3),+f.z.toFixed(3),+(fanO.rotation.y||0).toFixed(4),+s.x.toFixed(4),+s.y.toFixed(4),+s.z.toFixed(4),mFan.color.c]:null}}
/* ───────── a entrada ───────── */
const AC={
 abre(q){if(q=='criar'){if(PL.nada){aviso('Saia da água para criar','',1800);return}abreMesa(0,true);tCria=performance.now()}else if(q=='mesa')abreMesa(0);else abreBig(q)},
 fecha(){TELA='';AJ_=[];estado='jogo'},
 aba(g){SOM.clique();if(TELA=='mesa')OG=g;else{bgA=g;bgR=''}},
 // tocou em uma coisa do livro: se é de outra oficina e ela está perto, abre lá, com a receita na mesa
 ver(k){const o=foraM(k);if(o&&temFrn(o)){receita_(o,k);bcDe('mesa').lv=false;abreBig(o=='fn'?'f':o);return}receita_('mesa',k);SOM.clique()},
 volta(){SOM.clique();if(AJ_.length)AJ_.pop();else bcDe('mesa').lv=MLV},aj(k){if(AJ_[AJ_.length-1]!==k){AJ_.push(k);if(AJ_.length>12)AJ_.shift();SOM.clique()}},
 it(k){poeIt(st_(),k)},tira(k){if(temA(k)>0)tiraIt(st_(),k);else if(st_()=='mesa')AC.aj(k);else aviso('Falta '+ITENS[k],ONDE[k]||'')},
 chip(k){bcDe(st_()).r=k;SOM.clique()},limpa(){const b=bcDe(st_());b.s=[];b.r='';SOM.fibra()},livro(v){bcDe(st_()).lv=!!v;SOM.clique()},rec(k){receita_(st_(),k);SOM.clique()},
 // criar: q é o que o botão pede (a própria coisa, 'cp', 'forno', 'sobe'…). nao: apertou mesmo sem dar, para saber o que falta
 faz(q,n){const k=OK1;if(!constroi(q,n)){SOM.erro()}},nao(q,n){naoDa(OK1,q,n)},
 pega(){manda({a:'fp',o:bgO,c:(aberta_()||{}).id||undefined});SOM.pega()},
 frn(k,n){manda({a:'fn',o:bgO,c:(aberta_()||{}).id||undefined,k,n});bgO=='fn'?SOM.derrete():bgO=='cp'?SOM.madeira():bgO=='cz'?SOM.chia():SOM.pedra()},
 con(id){bgR='';manda({a:'bz',id:+id,s:0})},mel(id){bgR='';manda({a:'bz',id:+id,s:1})},
 mudar(){SOM.clique();if(TELA=='mesa'){const e=pertoOf('mesa',3.7);if(e){abre(null);e.id?mudaCoisa(e.id):abreObra('mesa')}}else{const e=aberta_(),ob=OFICINA[bgO].ob;if(e&&e.I===MINHA){abre(null);e.id?mudaCoisa(e.id):abreObra(ob)}}},
 chegou(){const f=IDA;IDA=null;if(f)f()},pronto(k,r){if(OBRAS[k])construiu(k,r|0)},
 // onde passa cada trecho da muralha, para o aplicativo achar o que está quebrado perto da pessoa
 trechos(){if(MINHA)ef('tr',MINHA.i,Array.from({length:MURO.N},(_,s)=>trecho(MINHA.m,s).slice(0,4).map(v=>+v.toFixed(2))))},
 po(k){poeMovel(k)},
 obra(t){abreObra(t||'p')},
 // o modo construir
 esc(k){SOM.clique();escolheObra(k)},ok(){colocaObra()},gira(){if(OBR)OBR.r=(OBR.r+1)%voltaO();miraObra()},sai(){OBR&&OBR.mudo?voltaEdita():fechaObra()},mat(){mudaMat()},andar(){mudaAndar()},solto(){if(OBR)OBR.al=null},toca(x,y){if(!OBR)return;rato.x=x+1;rato.y=1-y;OBR.al=(naMaoO(OBR)?pertoP:pontoEm)(rato.x,rato.y);miraObra()},
 // plantar: na terra arada (o número dela) ou onde a pá passou ([x, z])
 sem(id,cv){const o=cv?{cv:{x:cv[0],z:cv[1]}}:area&&area.co&&area.co.find(o=>o.id===id);if(!o)return;abreSem(o);if(estado=='sem')TELA='sem';ef('yaw',PL.yaw)},planta(k){planta_(k);ef('yaw',PL.yaw)},todos(){grava('ilhas-sem',semTodos()?'0':null)},pref(o){Object.assign(PREF,o)},
 // os pedaços de terra que as cercas fecham: os quadradinhos de meio metro de cada um
 curral(){const r=MINHA?Mundo.currais(MINHA.co):null;ef('cur',r?r.l.map(l=>l.map(([x,z])=>Math.floor((z+52)/.5)*208+Math.floor((x+52)/.5))):[])},
 // onde a enxada vai arar
 ara(){const q=miraAra();ef('ara',q?[q.x,q.y??altM(MINHA.m,q.x,q.z),q.z,q.r,q.e||'']:null)},
 para(){OBR=null;fanO.visible=false},
 passo(){if(!OBR)return;if(PL.bordo||PL.nada||area!==OBR.I){fechaObra();return}miraObra()}};
const st_=()=>TELA=='mesa'?'mesa':bgO;
// {e: o que mudou, a: [ação, …]}
function app_regra(t){const d=JSON.parse(t);EF=[];if(d.e)estado_(d.e);try{if(d.a)AC[d.a[0]](...d.a.slice(1))}catch(x){ef('erro',d.a[0]+': '+x.message+' '+String(x.stack).slice(0,300))}const so=d.a&&(d.a[0]=='passo'||d.a[0]=='ara');if(OBR&&!so)miraObra();const r={ef:EF,o:obra_()};if(!so)r.v=tela_();return JSON.stringify(r)}
