// amigo.js PORTA NOME X Y Z SEG: outro jogador parado em (X, Y, Z), que pede amizade a NOME, chama para o grupo, conversa e aceita tudo o que pedirem (para ver amigos, grupo e perfil). T1 e T2: quanto tempo depois de ver NOME manda cada pedido, em ms
const WS=require('/home/claude/ilhas-a-deriva/node_modules/ws'),[,,P,NOME,X,Y,Z,S]=process.argv;
const w=new WS('ws://127.0.0.1:'+P+'/ws',{perMessageDeflate:false});let ep=0,x=0,z=0,ok=false,alvo=-1;const m=o=>w.send(JSON.stringify(o));
w.on('open',()=>m({a:'oi',v:74,c:'BBBBBBBA-AAAA-AAAA-AAAA-AAAA'}));
w.on('message',b=>{const d=JSON.parse(b);if(d.t=='mar'){ep=d.ep;x=d.pos.x;z=d.pos.z;ok=true}if(d.t=='tp')ep=d.ep;if(d.t=='av')console.log('av',d.a,d.b);if(d.t=='q'&&d.n==NOME){alvo=d.id;console.log('vi',d.id,d.n)}
 if(d.t=='ams'){console.log('ams',d.l.length,d.p.length);for(const p of d.p)m({a:'=',id:p.id,s:1})}if(d.t=='gr')console.log('gr',d.l.length);if(d.t=='chg'){console.log('chg');m({a:'g=',id:d.id,s:1})}});
setInterval(()=>{if(!ok)return;const d=Math.hypot(X-x,Z-z);if(d>3){const k=Math.min(1,3/d);x+=(X-x)*k;z+=(Z-z)*k}else{x=+X;z=+Z}m({p:[Math.round(performance.now()),x,+Y,z,3,0,0,0,x,z,0,-99],h:0,e:ep,w:0})},83);
const T1=+(process.env.T1||2000),T2=+(process.env.T2||9000);let v0=0;setInterval(()=>{if(alvo>=0&&!v0){v0=1;setTimeout(()=>m({a:'+n',n:NOME}),T1);setTimeout(()=>m({a:'g+',o:alvo}),T2)}},300);setTimeout(()=>m({a:'fala',c:'l',x:'Bora para o vulcao?'}),6000);setTimeout(()=>process.exit(),S*1000);
