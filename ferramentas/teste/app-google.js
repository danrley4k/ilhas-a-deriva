// testa a entrada com o Google pelo aplicativo, com um Google de mentira
const http=require('http'),crypto=require('crypto'),{spawn}=require('child_process'),WS=require('/tmp/tsn/node_modules/ws'),fs=require('fs');
const {publicKey,privateKey}=crypto.generateKeyPairSync('rsa',{modulusLength:2048}),jwk={...publicKey.export({format:'jwk'}),kid:'k1',alg:'RS256'},b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const tok=(sub,m={})=>{const p=b({alg:'RS256',kid:'k1'})+'.'+b({aud:'teste',iss:'accounts.google.com',exp:Date.now()/1000+600,sub,...m});return p+'.'+crypto.sign('RSA-SHA256',Buffer.from(p),privateKey).toString('base64url')};
const P=3099,D='/tmp/estapp';fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);
const ks=http.createServer((q,r)=>r.end(JSON.stringify({keys:[jwk]}))).listen(3098);
const s=spawn('node',['server.js'],{cwd:'/home/claude/ilhas-a-deriva',env:{...process.env,PORT:P,STATE_DIRECTORY:D,GOOGLE_ID:'teste',GOOGLE_CHAVES:'http://127.0.0.1:3098/',NOVAS_POR_IP:'99'},stdio:['ignore','pipe','inherit']});
const V=74,U='http://127.0.0.1:'+P,seg=()=>crypto.randomBytes(32).toString('base64url'),im=x=>crypto.createHash('sha256').update(x).digest('hex');let ruim=0;const ok=(n,v)=>{console.log(v?'ok  ':'RUIM',n);if(!v)ruim++};
const liga=async(k,g,h={},ip='9.9.9.9')=>{const r=await fetch(U+'/app/liga',{method:'POST',headers:{'content-type':'application/json',origin:U,'x-forwarded-for':ip,...h},body:JSON.stringify({k,g})});return[r.status,await r.json().catch(()=>null)]};
const ver=async k=>(await(await fetch(U+'/app/ver?k='+k)).json()).ok;
const oi=(o,ip='9.9.9.9')=>new Promise(f=>{const w=new WS(U.replace('http','ws')+'/ws',{headers:{'x-forwarded-for':ip}}),R={};w.on('open',()=>w.send(JSON.stringify({a:'oi',v:V,...o})));const fim=()=>{f(R);w.close()};w.on('message',m=>{const d=JSON.parse(m);R[d.t]=d;if(['semnome','semgoogle','semconta','appcod'].includes(d.t))fim();if(d.t=='ver')setTimeout(fim,100)});setTimeout(fim,4000)});
(async()=>{for(let i=0;i<40;i++){try{await fetch(U+'/saude');break}catch(e){await new Promise(r=>setTimeout(r,150))}}
 let a=seg(),k=im(a),r;ok('antes: não está pronto',await ver(k)===0);ok('segredo sem o Google é recusado',(await oi({ga:a,n:'Zeca'})).semgoogle);
 ok('sem origem: 403',(await liga(k,tok('1'),{origin:'https://outro.com'}))[0]==403);ok('GET não vale',(await fetch(U+'/app/liga')).status==405);
 ok('bilhete falso: 401',(await liga(k,tok('1').slice(0,-4)+'AAAA'))[0]==401);ok('bilhete de outro site: 401',(await liga(k,tok('1',{aud:'x'})))[0]==401);ok('bilhete vencido: 401',(await liga(k,tok('1',{exp:1})))[0]==401);ok('chave torta: 400',(await liga('abc',tok('1')))[0]==400);
 r=await liga(k,tok('1'));ok('liga: 200 com código',r[0]==200&&/^[A-Z2-9]{6}$/.test(r[1].cod));ok('pronto',await ver(k)===1);ok('não dá para trocar a conta de um link usado',(await liga(k,tok('2')))[0]==409);
 r=await oi({ga:a});ok('conta nova pede o nome',r.semnome);r=await oi({ga:a,n:'Zeca',fn:0});ok('cria a ilha',r.mar&&r.conta);const c1=r.conta&&r.conta.c;
 r=await oi({ga:a,n:'Zeca'});ok('segredo só vale uma vez',r.semgoogle);ok('depois de usado não está pronto',await ver(k)===0);
 r=await oi({c:c1});ok('a chave da ilha abre de novo',r.mar&&!r.conta);
 a=seg();r=await liga(im(a),tok('1'));const cod=r[1].cod;r=await oi({ga:a},'8.8.8.8');ok('outra internet: pede o código',r.appcod&&!r.appcod.e);r=await oi({ga:a,gc:'XXXXXX'},'8.8.8.8');ok('código errado avisa',r.appcod&&r.appcod.e);r=await oi({ga:a,gc:cod.toLowerCase()},'8.8.8.8');ok('código certo abre a mesma ilha',r.mar&&r.eu&&r.eu.n=='Zeca');
 a=seg();await liga(im(a),tok('1'));for(let i=0;i<5;i++)r=await oi({ga:a,gc:'XXXXXX'},'8.8.8.8');ok('5 códigos errados: acabou',r.semgoogle);
 r=await oi({n:'Bia',fn:1});const c2=r.conta.c;a=seg();await liga(im(a),tok('3'));r=await oi({c:c2,ga:a,n:'Bia'});ok('ilha sem conta é ligada ao Google',r.mar&&!r.conta&&r.eu.n=='Bia');a=seg();await liga(im(a),tok('3'));r=await oi({ga:a});ok('e abre em outro aparelho',r.mar&&r.conta&&r.eu.n=='Bia');
 r=await oi({n:'Caio',fn:0});const c3=r.conta.c;a=seg();await liga(im(a),tok('1'));r=await oi({c:c3,ga:a});ok('quem já tem ilha no Google troca para ela',r.mar&&r.conta&&r.conta.o==1&&r.eu.n=='Zeca');console.log('   nome depois da troca:',r.eu&&r.eu.n);
 ok('corpo grande: 413',await fetch(U+'/app/liga',{method:'POST',headers:{'content-type':'application/json',origin:U},body:'x'.repeat(9000)}).then(r=>r.status==413,()=>true));let st;for(let i=0;i<25;i++)st=(await liga(im(seg()),tok('9'),{},'7.7.7.7'))[0];ok('muitas tentativas: 429',st==429);
 ok('página',/Entrar com o Google/.test(await(await fetch(U+'/app')).text()));ok('GET comum continua',(await fetch(U+'/')).status==200);ok('POST em outro lugar: 405',(await fetch(U+'/',{method:'POST'})).status==405);
 console.log(ruim?ruim+' falhas':'tudo certo');s.kill();ks.close();process.exit(0)})();
