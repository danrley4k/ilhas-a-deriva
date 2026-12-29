// fala.js PORTA NOME X Z "texto|canal" ... : robô que fica parado e fala
const W=require('/tmp/tsn/node_modules/ws'),[,,P,N,X,Z,...T]=process.argv,w=new W('ws://127.0.0.1:'+P+'/ws');let ep=0;w.on('open',()=>w.send(JSON.stringify({a:'oi',v:74,n:N,fn:1})));
w.on('message',b=>{const d=JSON.parse(b);if(d.t=='mar'||d.t=='tp')ep=d.ep;if(d.t=='ch')console.log(N,'ouviu',d.c,d.n,d.x);if(d.t=='semnome')console.log('semnome')});
setInterval(()=>w.readyState==1&&ep&&w.send(JSON.stringify({p:[Date.now(),+X,2.4,+Z,0,0,0,0,+X,+Z,0,-99],e:ep,h:0,w:5})),100);
T.forEach((t,i)=>setTimeout(()=>{const[x,c]=t.split('|');w.send(JSON.stringify({a:'fala',c:c||'l',x}))},4000+i*2500));setTimeout(()=>process.exit(),60000);
