// frota.js PORTA X Z SEG [RAIO1 RAIO2]: um remador na jangada 4 e um capitão no navio 14 dando voltas
const WS=require('/home/claude/ilhas-a-deriva/node_modules/ws'),[,,P,X,Z,S,R1=12,R2=26,PAR]=process.argv,t0=Date.now();
['BBBBBBBA','BBBBBBBB'].forEach((id,i)=>{const w=new WS('ws://127.0.0.1:'+P+'/ws',{perMessageDeflate:false});let ep=0,x=0,z=0,ok=false,mar=null,a=i*2;const R=+[R1,R2][i],v=PAR?0:[2.2,3][i];
 w.on('open',()=>w.send(JSON.stringify({a:'oi',v:74,c:id+'-AAAA-AAAA-AAAA-AAAA'})));w.on('close',c=>console.log(i,'fechou',c));
 w.on('message',b=>{const d=JSON.parse(b);if(d.t=='mar'){ep=d.ep;mar=d;x=d.pos.x;z=d.pos.z;ok=true;console.log(i,'mar',d.casa,x,z)}if(d.t=='tp'){ep=d.ep;console.log(i,'tp',d.x,d.z,d.b)}if(d.t=='av')console.log(i,d.a,d.b)});
 let bx,bz,fase=0;setInterval(()=>{if(!ok)return;const T=(Date.now()-t0)/1000;a+=v/R/12;const tx=+X+Math.sin(a)*R,tz=+Z+Math.cos(a)*R;let d=Math.hypot(tx-x,tz-z);if(d>4){const k=Math.min(1,40/12/d);x+=(tx-x)*k;z+=(tz-z)*k}else{x=tx;z=tz}const y=a+Math.PI/2;w.send(JSON.stringify({p:[Math.round(performance.now()),x,.2,z,y%6.283,1,1,0,x,z,y%6.283,v],h:0,e:ep,w:5}))},83)});
setTimeout(()=>process.exit(),S*1000);
