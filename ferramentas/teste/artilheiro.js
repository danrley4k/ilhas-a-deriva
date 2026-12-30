// artilheiro.js PORTA X Z SEG [N]: um capitão no navio 14, parado em (X, Z), em pé atrás do canhão da proa, atirando sem parar para o lado do ponto de partida (para ver o canhão e o naufrágio dos outros)
const WS=require('/home/claude/ilhas-a-deriva/node_modules/ws'),M=require('/home/claude/ilhas-a-deriva/public/mundo.js'),[,,P,X,Z,S]=process.argv;
const w=new WS('ws://127.0.0.1:'+P+'/ws',{perMessageDeflate:false});let ep=0,x=0,z=0,ok=false,f=0;const m=o=>w.send(JSON.stringify(o)),K=M.casco(14),yb=0,fr=K.can[0];
w.on('open',()=>m({a:'oi',v:74,c:'BBBBBBBB-AAAA-AAAA-AAAA-AAAA'}));w.on('message',b=>{const d=JSON.parse(b);if(d.t=='mar'){ep=d.ep;x=d.pos.x;z=d.pos.z;ok=true}if(d.t=='tp')ep=d.ep;if(d.t=='av')console.log(d.a,d.b);if(d.t=='ct')console.log('ct',b.toString());if(d.t=='nf')console.log('nf')});
setInterval(()=>{if(!ok)return;const d=Math.hypot(X-x,Z-z);if(d>4){const k=Math.min(1,3/d);x+=(X-x)*k;z+=(Z-z)*k;m({p:[Math.round(performance.now()),x,.2,z,0,1,1,0,x,z,0,3],h:0,e:ep,w:5})}
 else{x=+X;z=+Z;f++;if(f<12)return m({p:[Math.round(performance.now()),x,.2,z,0,1,1,0,x,z,0,0],h:0,e:ep,w:5});const r=1.0,u=fr[0]-Math.sin(r)*1.12,v=fr[1]-Math.cos(r)*1.12;m({p:[Math.round(performance.now()),x+u,K.a,z+v,r,0,0,0,x,z,0,0],h:0,e:ep,w:5,b:K.a});if(f%90==40){const D=30;m({a:'ca',k:0,x:x+fr[0]+Math.sin(r)*D,z:z+fr[1]+Math.cos(r)*D})}}},83);
setTimeout(()=>process.exit(),S*1000);
