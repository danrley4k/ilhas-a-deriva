const fs=require('fs');globalThis.window=globalThis;const Mundo=require('/home/claude/ilhas-a-deriva/public/mundo.js');globalThis.Mundo=Mundo;const c=JSON.parse(fs.readFileSync('/tmp/casa1.json'));
const m=Mundo.grande(c.molde,0);let l=c.casa.map(p=>[...p]);
// deixa irregular: tira algumas peças, sobe um canto, telhado em dois níveis
let s=7;const rnd=()=>(s=(s*16807)%2147483647)/2147483647;l=l.filter(p=>p[0]=='p'&&!p[6]||rnd()>.07);l=l.filter(p=>!(p[0]=='t'&&p[1]>1));for(const p of [...l])if(p[0]=='p'&&p[6]==1&&p[1]>1)l.push(['t',p[1],p[2],0,p[4]+.0,3,0]);
const mc=Mundo.mapaCasa(l);const I={x:0,z:0,sink:0,m,pl:l,pc:mc,nv:1,alto:true};
const ISL=[I],PL={x:0,y:0,z:0,chao:true},altM=Mundo.altM,noComodo=(I,x,z)=>false,abrePorta=()=>true,inteiraP=()=>true;
const {abs,floor,min,max,hypot}=Math;const src=fs.readFileSync('/tmp/regras.js','utf8');
const fn=new Function('Mundo','ISL','PL','noComodo','abrePorta','inteiraP','zonaN','T',src+';return{paredes,pisoEm,tetoEm}');const F=fn(Mundo,ISL,PL,noComodo,abrePorta,inteiraP);
const out={l,casos:[]};for(let i=0;i<4000;i++){const x=-9+rnd()*21,z=-9+rnd()*18,y=2+rnd()*10,yc=y-rnd()*.5;const t={x,z,y,yc,ter:altM(m,x,z)};t.p=F.pisoEm(x,z,yc,y);t.t=F.tetoEm(x,z,yc,y);
 PL.x=x+(rnd()-.5)*.3;PL.z=z+(rnd()-.5)*.3;PL.y=y;PL.chao=rnd()>.3;t.a=[PL.x,PL.z,PL.chao];F.paredes(x,z);t.b=[PL.x,PL.z];const x1=x+(rnd()-.5)*14,z1=z+(rnd()-.5)*14;t.c=[x1,z1,Mundo.cruzaParede(mc,x,z,x1,z1,y)];t.at=Mundo.alturaT(mc,x,z);out.casos.push(t)}
out.cmd=Mundo.comodos(mc).flatMap(k=>k.l.map(e=>e[0]+','+e[1]));fs.writeFileSync('/tmp/casos.json',JSON.stringify(out));console.log(out.casos.filter(t=>t.a[0]!=t.b[0]||t.a[1]!=t.b[1]).length,'empurrados',out.casos.filter(t=>t.c[2]).length,'cruzam',out.casos.filter(t=>t.p>-50).length,'pisos',out.casos.filter(t=>t.at!=null).length,'telhados',out.cmd.length,'em cômodos');
