// a ponte: o aplicativo chama estas funções com um texto JSON; os números voltam em SAI (Float32Array), que ele busca com pega(i)
const CASA_={},LADO_B=9;      // lado de cada bloco da casa, em metros: só o bloco que aparece na tela vai para a placa
// três listas para o Godot: posição e lado da face (triângulos no sentido dele), e a cor já no formato dos materiais (raiz da cor linear / 1,3), com a luz do lampião / 2 no alfa.
// x: a ordem dos pontos. O mesmo ponto usado duas vezes (as duas metades de um quadrado) é guardado e calculado uma vez só
function solta_(p,n,c,l,s,ini,qt,o){for(let i=ini;i<ini+qt;i+=3)for(const j of[i,i+2,i+1]){const a=j*3,N=o.v.length;let k=-1;
  for(let e=N-1;e>=N-8&&e>=0;e--){const b=o.v[e]*3;if(p[a]==p[b]&&p[a+1]==p[b+1]&&p[a+2]==p[b+2]&&n[a]==n[b]&&n[a+1]==n[b+1]&&n[a+2]==n[b+2]&&c[a]==c[b]&&c[a+1]==c[b+1]&&c[a+2]==c[b+2]&&l[j]==l[o.v[e]]&&(!s||s[a]==s[b]&&s[a+1]==s[b+1]&&s[a+2]==s[b+2])){k=e;break}}
  if(k>=0){o.x.push(k);continue}
  o.x.push(N);o.v.push(j);o.p.push(p[a],p[a+1],p[a+2]);o.n.push(n[a],n[a+1],n[a+2]);for(let e=0;e<3;e++)o.c.push(Math.sqrt(Math.min(1,Math.max(0,c[a+e])/1.3)));o.c.push(Math.min(1,l[j]/2));if(s)o.s.push(s[a],s[a+1],s[a+2])}}
const novo_=()=>({p:[],n:[],c:[],s:[],x:[],v:[]});
function poe_(o,x){x.i=SAI.length;x.n=o.x.length/3;x.s=o.s.length?1:0;SAI.push(Float32Array.from(o.p),Float32Array.from(o.n),Float32Array.from(o.c),Float32Array.from(o.s),new Float32Array(Int32Array.from(o.x).buffer));return x}
// {i ilha, c guardar as peças prontas para a próxima mudança (só na ilha da pessoa), q qualidade, m molde, g tamanho, l peças, dn estragos}
function casa(t){const d=JSON.parse(t);QL=d.q;SAI=[];const m=d.m<0?null:Mundo.grande(d.m,d.g|0),l=d.l,S=[];let K=CASA_[d.i];if(!K||K.q!==QL)K={q:QL,k:[],t:new Map()};if(d.c)CASA_[d.i]=K;
 for(let a=0;a<Mundo.ANDARES;a++){const r=doAndar(l,a);if(!r.length)continue;const k=K.k[a]||(K.k[a]=novoK());k.alto=a;const g=larGeo(r,a?null:m,d.dn||{},k);if(!g)continue;const A=g.attributes,p=A.position.array,n=A.normal.array,c=A.color.array,u=A.aG.array,s=A.aS&&A.aS.array,G=new Map();
  for(const[o,q,x,y,z,,ate]of g.userData.ft){const h=Math.floor(x/LADO_B)+','+Math.floor(z/LADO_B)+','+ate;let e=G.get(h);if(!e)G.set(h,e=novo_());solta_(p,n,c,u,s,o,q,e)}
  for(const[h,e]of G)S.push(poe_(e,{a,ate:+h.split(',')[2]>1e6?0:+h.split(',')[2],t:0}))}
 const g=tudo(telhaPassos(l,K.t,QL));let te=null;if(g){te=g.userData.te;const A=g.attributes,p=A.position.array,n=A.normal.array,c=A.color.array,u=A.aG.array,s=A.aS&&A.aS.array,lg=g.userData.lg,R=lg?lg[0]:p.length/3,G=new Map();
  const X=lg?new Map():null,bl=(i,G)=>{const j=i*3,h=Math.floor((p[j]+p[j+3]+p[j+6])/3/LADO_B)+','+Math.floor((p[j+2]+p[j+5]+p[j+8])/3/LADO_B);let e=G.get(h);if(!e)G.set(h,e=novo_());solta_(p,n,c,u,s,i,3,e)};
  for(let i=0;i<R;i+=3)bl(i,G);if(lg)for(let i=lg[0];i<lg[0]+lg[1];i+=3)bl(i,X);
  // o de longe entra na distância em que o de perto do mesmo bloco sai: k junta os dois
  for(const[h,e]of G)S.push(poe_(e,{a:9,ate:X&&X.has(h)?60:0,t:1,k:h}));if(X)for(const[h,e]of X)S.push(poe_(e,{a:9,de:G.has(h)?60:0,ate:0,t:1,k:h}))}
 let so=-1;{const h=sombraCasa(l,te);if(h){const p=h.attributes.position.array,o=new Float32Array(p.length);for(let i=0;i<p.length;i+=9){o.set(p.subarray(i,i+3),i);o.set(p.subarray(i+6,i+9),i+3);o.set(p.subarray(i+3,i+6),i+6)}so=SAI.length;SAI.push(o)}}
 return JSON.stringify({p:S,so})}
function larga(t){delete CASA_[t];return''}
// a folha da porta, com a dobradiça em x 0. {q, nv}
function folha(t){const d=JSON.parse(t);QL=d.q;SAI=[];const g=folhaG(d.q,d.nv),A=g.attributes,e=novo_();solta_(A.position.array,A.normal.array,A.color.array,A.aG.array,A.aS&&A.aS.array,0,A.position.count,e);return JSON.stringify(poe_(e,{}))}
'pronto'
