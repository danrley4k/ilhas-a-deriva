// todas as ilhas do jogo, uma em cada lugar: terreno, plantas (perto, meio e longe), enfeites e o fundo do mar em volta
(()=>{const LISTA=__LISTA__;montaMar(LISTA.map((q,i)=>({i,m:q[0],g:q[1],e:[0,0,0,0]})));

const B=[],GE=new Map(),LG=[];let off=0;
const poeA=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=off;B.push(u.slice());off+=u.length;const r=(4-off%4)%4;if(r){B.push(new Uint8Array(r));off+=r}return o};
const tp=a=>a.constructor.name;
const geo=g=>{if(GE.has(g))return GE.get(g);const id=LG.length,r={id,at:{},ix:null};LG.push(r);GE.set(g,id);for(const k in g.attributes){const a=g.attributes[k];if(a.isInstancedBufferAttribute)continue;r.at[k]={n:a.itemSize,t:tp(a.array),no:a.normalized?1:0,o:poeA(a.array),c:a.count}}
 if(g.index){let x=g.index.array;const F=g.userData.fila;if(F)x=x.slice(0,F.n1*3);r.ix={t:tp(x),o:poeA(x),c:x.length}}r.sb=g.userData.sb||null;return id};
const mat=m=>({t:m.type,k:m.customProgramCacheKey?m.customProgramCacheKey().slice(0,60):'',s:m.side,tr:m.transparent?1:0,op:m.opacity,c:m.color?m.color.toArray():null,em:m.emissive?m.emissive.toArray():null,dw:m.depthWrite?1:0,po:m.polygonOffset?[m.polygonOffsetFactor,m.polygonOffsetUnits]:null,b:m.blending});
const D={isl:[],geral:[],geos:LG,TX,W};
//const glob=new Map(Object.entries({mar,ceu,muro,mNuv,mMan,mCoc}).map(([a,b])=>[b,a]));
for(const I of ISL){enfeita(I);I.g.visible=true;I.g.updateMatrixWorld(true);const nm=new Map();for(const k in I){const v=I[k];if(v&&v.isObject3D)nm.set(v,k)}
 const o={x:I.x,z:I.z,i:I.m.i,b:I.m.b,id:I.m.id,r:I.m.r,topo:I.m.topo,base:I.m.base,g_:I.m.g,s:I.m.s,N:I.m.N,x0:I.m.x0,H:poeA(I.m.H),pier:I.m.pier||null,obst:I.m.obst,plantas:I.m.plantas.map(p=>[p.tipo,p.x,p.y,p.z,p.ry,p.s,p.r]),mo:(q=>({n:q.n,l:q.l,d:poeA(q.d)}))(moldeA(I.m)),vis:I.g.visible,sink:I.sink,longe:I.longe,l2:I.l2,fixos:[],pl:[],chao:null,forma:formaP(I.m)};D.isl.push(o);if(!I.g.visible)continue;
 const t=terreno(I.m);o.chao={g:geo(t.g),l:geo(t.l),ll:geo(t.ll),at:geo(I.chao.geometry),m:mat(I.chao.material)};
 for(const gr of['alta','med','peq'])for(const m of I[gr]){const V_=m.userData.V;if(!V_)continue;const ti=m.userData.tipo;const f=t=>{try{const g=modelo(t);return g?geo(g):-1}catch(e){return -1}};
  o.pl.push({ti,gr,n:V_.n,M:poeA(V_.M),C:poeA(V_.C),K:poeA(V_.K),perto:geo(m.geometry),L:V_.longe?geo(V_.longe.geometry):-1,Z:V_.fim?geo(V_.fim.geometry):-1,ml:V_.longe?mat(V_.longe.material):null,mz:V_.fim?mat(V_.fim.material):null,Ln:f(nomeP(I,ti)+'L'),X:ALTAS.includes(ti)?f(ti+'X'):-1,Y:ALTAS.includes(ti)?f(ti+'Y'):-1,S:V_.som?geo(V_.som.geometry):-1,m:mat(m.material),some:some(m)})}
 const pega=q=>{if(!q.visible)return;if(q.userData&&q.userData.V)return;if(q===I.chao)return;if(q.isMesh&&!q.isSkinnedMesh&&q.geometry.attributes.position){const e={n:nm.get(q)||q.name||'',g:geo(q.geometry),m:mat(q.material),W:q.matrixWorld.elements.slice(),cs:q.castShadow?1:0,rs:q.receiveShadow?1:0,ro:q.renderOrder};if(q.isInstancedMesh){e.n+='*';e.c=q.count;e.IM=poeA(q.instanceMatrix.array.slice(0,q.count*16));if(q.instanceColor)e.IC=poeA(q.instanceColor.array.slice(0,q.count*3))}o.fixos.push(e)}for(const c of q.children)pega(c)};pega(I.g)}
D.qual={QL,perto:QA.perto,gd:QA.gd};
const tot=new Uint8Array(off);let q=0;for(const b of B){tot.set(b,q);q+=b.length}window.__bin=tot;return JSON.stringify(D)})()
