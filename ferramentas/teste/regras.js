const vm=require('vm'),fs=require('fs'),D='/home/claude/godot/proj/js/',b=JSON.parse(fs.readFileSync('/tmp/est3700/R4GYT3QW.json'));
const cx=vm.createContext({});vm.runInContext("var window=globalThis,self=globalThis,module=undefined,console={log(){},error(){},warn(){}};if(typeof performance=='undefined')var performance={now:()=>Date.now()};",cx);
let t=Date.now();vm.runInContext(fs.readFileSync(D+'mundo.js','utf8'),cx);vm.runInContext(fs.readFileSync(D+'regras.js','utf8').replace('//REGRAS',()=>fs.readFileSync(D+'regras_.js','utf8')),cx);
const go=(e,...a)=>{const r=JSON.parse(vm.runInContext('app_regra('+JSON.stringify(JSON.stringify({e,a:a.length?a:undefined}))+')',cx));return r};
const co=b.co.map(c=>[c.id,c.k,c.x,c.z,c.r,c.p||0,c.g||0,c.w||0,c.a||0]);
const J={n:b.n,inv:b.inv,bau:b.bau,f:b.feitos,eq:b.eq.map(e=>[e.id,e.k,e.r,e.u===undefined?-1:e.u,e.on,0]),bs:Object.entries(b.bs).map(([q,o])=>[+q,o.i,o.s]),tr:20,am:1,bc:b.barcos,bu:0,xp:800,moe:45};
const f=Object.keys(b.feitos).reduce((s,k)=>s|(cx.Mundo?0:0),0);
const F=vm.runInContext('('+JSON.stringify(b.feitos)+',Object.keys('+JSON.stringify(b.feitos)+').reduce((s,k)=>s|((Mundo.OBRAS[k]||{}).m||(Mundo.MOVEL[k]||{}).bit||0),0))',cx);console.log('f',F);
const m={i:0,x:0,z:0,sink:0,f:F,mm:b.molde,mg:0,d:{n:b.n,mv:b.mv},v:'1'.repeat(400),pl:b.casa,co};
const e0={J,m,pl:[5,2.6,-.9+1,0,0],cy:0,pr:[0,0],gd:3,tq:1,arma:'',L:[{i:0}]};
let r=go(e0,'abre','criar');console.log(JSON.stringify(r).slice(0,1500));
r=go(null,'ver','machado2');console.log(JSON.stringify(r).slice(0,1500));
r=go(null,'faz','machado2',0);console.log(JSON.stringify(r.ef));r=go(null,'nao','machado2',0);console.log(JSON.stringify(r.ef),r.v&&r.v.t);
r=go(null,'fecha');r=go({pl:[8,2.6,1.5,0,0]},'abre','f');console.log(JSON.stringify(r).slice(0,900));
r=go(null,'livro',1);console.log(JSON.stringify(r).slice(0,600));r=go(null,'rec','barra');console.log(JSON.stringify(r).slice(0,900));r=go(null,'aba','c');console.log(JSON.stringify(r).slice(0,900));r=go(null,'aba','a');console.log(JSON.stringify(r).slice(0,500));r=go(null,'aba','e');console.log(JSON.stringify(r).slice(0,500));
r=go(null,'fecha');r=go({pl:[-12,2.6,8,0,0],cy:2.4},'obra','cama');console.log(JSON.stringify(r));r=go(null,'esc','>casa');console.log(JSON.stringify(r));r=go({pl:[-14,2.6,2,0,0]},'esc','cerca');console.log(JSON.stringify(r).slice(-300));
for(const k of['p','w','x','>ce','cerca','>mr','mur1','>mv','tocha','>co','tanque','>mu']){r=go(null,'esc',k);console.log(k,JSON.stringify([r.ef,r.o&&[r.o.t,r.o.nao,r.o.ok,r.o.g,r.o.n,r.o.d,r.o.fan]]))}
r=go(null,'ok');console.log(JSON.stringify(r.ef));console.log(Date.now()-t,'ms');
