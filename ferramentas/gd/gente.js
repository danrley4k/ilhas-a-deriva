// o corpo de cada pessoa: o que é igual em todos os cortes e chapéus (base) e o que muda (cabeça), por homem/mulher e por qualidade (0,1,2 e L, a de longe)
(()=>{const B=[];let off=0;const poeA=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=off;B.push(u.slice());off+=u.length;const r=(4-off%4)%4;if(r){B.push(new Uint8Array(r));off+=r}return o};
const fora=new Set([...FER_,...ARC_,'fQ'].map(k=>iO[k])),R=[];let wm=0;
for(const q of[0,1,2,'L'])for(const f of[0,1]){const VR=[],n=new Map();
 for(let k=0;k<8;k++)for(let h=0;h<4;h++){const m=molde(f,k+32*h,q==='L','',q==='L'?0:q),a=m.ix.array,P=m.at.position.array,N=m.at.normal.array,si=m.at.skinIndex.array,sw=m.at.skinWeight.array,T_=m.at.aT.array,ky=[];
  for(let i=0;i<m.tag.length;i++){const c=m.tag[i]?m.cor[i*3]:0;if(m.tag[i])wm=max(wm,c);let s=m.tag[i]+';'+T_[i]+';';for(let j=0;j<3;j++)s+=round(P[i*3+j]*2000)+','+round(N[i*3+j]*100)+','+round(m.cor[i*3+j]*250)+',';ky.push(s+si[i*4]+','+si[i*4+1]+','+round(sw[i*4]*50))}
  const t=[];for(let i=0;i<a.length;i+=3){if(fora.has(si[a[i]*4]))continue;const s=ky[a[i]]+'|'+ky[a[i+1]]+'|'+ky[a[i+2]];t.push([a[i],a[i+1],a[i+2],s]);n.set(s,(n.get(s)||0)+1)}VR.push({m,t,k,h})}
 const sai=(m,t)=>{const mp=new Map(),ix=[],V_=[];for(const x of t)for(let j=0;j<3;j++){let q=mp.get(x[j]);if(q===undefined){mp.set(x[j],q=V_.length);V_.push(x[j])}ix.push(q)}
  const at=m.at,g=(A,t_)=>{const o=new Float32Array(V_.length*t_);V_.forEach((v,i)=>{for(let e=0;e<t_;e++)o[i*t_+e]=A[v*t_+e]});return o};
  return{v:V_.length,P:poeA(g(at.position.array,3)),N:poeA(g(at.normal.array,3)),S:poeA(Uint8Array.from(g(at.skinIndex.array,4))),W:poeA(g(at.skinWeight.array,4)),T:poeA(g(at.aT.array,1)),C:poeA(g(m.cor,3)),G:poeA(Uint8Array.from(V_.map(v=>m.tag[v]))),I:poeA(new Uint32Array(ix)),i:ix.length}};
 const base=VR[0].t.filter(x=>n.get(x[3])>=32),o={f,q:String(q),base:sai(VR[0].m,base),v:[]};for(const r of VR)o.v.push([r.k,r.h,sai(r.m,r.t.filter(x=>n.get(x[3])<32))]);R.push(o)}
const tot=new Uint8Array(off);let q=0;for(const b of B){tot.set(b,q);q+=b.length}window.__bin=tot;return JSON.stringify({R,wm,VCOR,CHAPEU,VLIM,VCORTE,VCHA,VNOME,VLIN,CORES:CORES.map(c=>c.h),dif:'#ef6f6a'})})()
