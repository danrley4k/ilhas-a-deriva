// olho.js PORTA SEG X Z: entra e conta o que vê
const W=require('/tmp/tsn/node_modules/ws'),[,,P,S,X,Z]=process.argv,w=new W('ws://127.0.0.1:'+P+'/ws'),c={},q={};let ep=0,u={};
w.on('open',()=>w.send(JSON.stringify({a:'oi',v:73,n:'Olho'+(Math.random()*9999|0),fn:0})));
w.on('message',b=>{const d=JSON.parse(b);c[d.t]=(c[d.t]||0)+1;if(d.t=='mar'||d.t=='tp'){ep=d.ep;if(d.t=='tp')console.log('tp',d.x,d.z)}if(d.t=='q')q[d.id]=d.n;if(d.t=='s')for(const e of d.l)u[e[0]]=e[1]});
setInterval(()=>w.readyState==1&&ep&&w.send(JSON.stringify({p:[Date.now(),+X,2,+Z,0,0,0,0,+X,+Z,0,-99],e:ep,h:0,w:5})),100);
setTimeout(()=>{console.log(JSON.stringify(c));for(const i in q)console.log(i,q[i],JSON.stringify(u[i]));process.exit()},S*1000)
