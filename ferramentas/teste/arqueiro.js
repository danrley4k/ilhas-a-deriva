// arqueiro.js PORTA X Y Z RUMO SEG: outro jogador parado em (X, Y, Z): atira com o arco e depois pesca, sem parar (para ver o que o aplicativo mostra dos outros)
const WS=require('/home/claude/ilhas-a-deriva/node_modules/ws'),[,,P,X,Y,Z,R,S]=process.argv,r=+R;
const w=new WS('ws://127.0.0.1:'+P+'/ws',{perMessageDeflate:false});let ep=0,x=0,z=0,ok=false,arma=1,n=0;const m=o=>w.send(JSON.stringify(o));
w.on('open',()=>m({a:'oi',v:74,c:'BBBBBBBA-AAAA-AAAA-AAAA-AAAA'}));
w.on('message',b=>{const d=JSON.parse(b);if(d.t=='mar'){ep=d.ep;x=d.pos.x;z=d.pos.z;ok=true}if(d.t=='tp')ep=d.ep;if(d.t=='av')console.log(d.a,d.b);if(d.t=='ps'){console.log('ps',d.f,d.k||'');if(d.f==2)setTimeout(()=>m({a:'pu'}),700)}});
setInterval(()=>{if(!ok)return;const d=Math.hypot(X-x,Z-z);if(d>3){const k=Math.min(1,3/d);x+=(X-x)*k;z+=(Z-z)*k}else{x=+X;z=+Z}m({p:[Math.round(performance.now()),x,+Y,z,r,0,0,n,x,z,0,-99],h:0,e:ep,w:arma})},83);
const laco=()=>{arma=1;for(let i=0;i<3;i++)setTimeout(()=>m({a:'at',v:[Math.sin(r)*.99,.12,Math.cos(r)*.99],ra:1}),900+i*1500);setTimeout(()=>{arma=0;m({a:'ps',x:+X+Math.sin(r-.2)*5,z:+Z+Math.cos(r-.2)*5})},6000)};setTimeout(laco,4000);setInterval(laco,16000);
setTimeout(()=>process.exit(),S*1000);
