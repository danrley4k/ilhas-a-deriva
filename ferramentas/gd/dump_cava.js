// o interior das cavernas, como o navegador o monta (public/caverna.js): a pedra nas três qualidades, as chamas, o facho da saída, o vão e as chamas da boca, o mapinha e os dados do chão
(()=>{const B=[];let off=0;const poeA=a=>{const u=new Uint8Array(a.buffer,a.byteOffset,a.byteLength),o=off;B.push(u.slice());off+=u.length;const r=(4-off%4)%4;if(r){B.push(new Uint8Array(r));off+=r}return[o,u.length]};
const malha=(o,k)=>{const g=o.geometry,r={k,pc:o.userData.pc||null};for(const n in g.attributes)r[n]=poeA(Float32Array.from(g.attributes[n].array));r.ix=poeA(Uint32Array.from(g.index.array));return r};
montaMar(Mundo.CAVERNAS.map((m,i)=>({i,m,g:0,e:[0,0,0,0]})));const D={cavas:[],boca:[],bocas:Mundo.MOLDES.filter(m=>m.boca).map(m=>[m.i,m.boca])};
for(const i of Mundo.CAVERNAS){const m=Mundo.MOLDES[i],c={i,id:m.id,r:m.r,T:m.T,N:m.N,x0:m.x0,topo:m.topo,H:poeA(m.H),D:poeA(m.D),Y:poeA(m.Y),sala:m.sala.map(s=>[s.x,s.z,s.r,s.y,s.d,s.c]),fundo:m.fundo,tocha:m.tocha,saida:m.saida,ini0:m.ini0,pl:m.plantas.map(p=>[p.tipo,p.x,p.y,p.z,p.ry,p.s,p.r]),planta:mCv().planta(m).toDataURL(),q:[]};
 for(let q=0;q<3;q++){const it=mCv().faz(m,q);let v;while(!(v=it.next()).done);const G=v.value,M=mCv().mats(q);c.q.push(G.children.map(o=>malha(o,M.indexOf(o.material))))}D.cavas.push(c)}
{const G=mCv().boca(2),M=mCv().mats(2);for(const o of G.children){const k=M.indexOf(o.material);if(k>0)D.boca.push(malha(o,k))}}
const tot=new Uint8Array(off);let q=0;for(const b of B){tot.set(b,q);q+=b.length}window.__bin=tot;return JSON.stringify(D)})()
