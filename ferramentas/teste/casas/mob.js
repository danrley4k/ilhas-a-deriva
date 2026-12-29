// mob.js ARQ : enche a ilha de teste (casa1) de coisas, obras e muralha
const fs=require('fs'),M=require('/home/claude/ilhas-a-deriva/public/mundo.js');const arq=process.argv[2],c=JSON.parse(fs.readFileSync(arq)),ag=Date.now();const y=0;let id=1;
const p=(k,x,z,r=0,o={})=>({id:id++,k,x,z,r,...o});c.co=[p('cama',-4.6,-4.4,0),p('bau2',7.4,-4.9,0),p('bau2',5.6,-4.9,0),p('lampiao',2.5,-4.9),p('cama',7.5,4.4,Math.PI,{a:1}),p('bau2',4,4.9,Math.PI,{a:1}),p('lampiao',-4,4.5,0,{a:1}),p('mesa2',5,1.8,0,{a:1}),
 p('tocha',-1.6,8),p('tocha',4.6,8),p('poste',-9,10),p('moradores',10.5,9,0),p('bigorna',-9,2),p('fogueira2',-10,-4),p('tanque',14,-3,0,{g:.6,t:ag}),
 ...[0,1,2,3,4,5].map(i=>p('arado',13+(i%3)*2.4,4+(i/3|0)*1.8,0,{p:['milho','abobora','cenoura','batata','algodao','melancia'][i],g:i%2?200:9e5,t:ag,w:1})),
 p('cerca',12,1.8,0,{g:3}),p('cerca',15,1.8,0,{g:3}),p('porteira',17.6,1.8,0,{g:2.2}),p('cerca',10.5,3.3,Math.PI/2,{g:3}),p('lampPar',-4.5,6.08,0),p('lampPar',7.5,6.08,0)];
Object.assign(c.feitos,{mesa:1,forja:1,fogueira:1,chuva:1,carp:1,pedr:1,cais2:1,cais3:1});if(process.env.FAROL)c.feitos.farol=c.feitos.farol2=c.feitos.farol3=1;
if(process.env.MURO!=='0'){c.mu={};for(let i=0;i<60;i++)c.mu[i]=[1+(i/20|0),i%15==0?1:0,99999,0,i%3]}
fs.writeFileSync(arq,JSON.stringify(c));console.log(c.co.length,'coisas');
{const c2=JSON.parse(fs.readFileSync(arq)),ag2=Date.now();c2.gado=[];const P=[[0,3,10],[0,5,11],[0,4,13],[1,-3,11],[2,8,12],[3,-6,13],[4,1,16],[5,-1,14],[6,6,9],[6,7,10]];P.forEach(([k,x,z],i)=>c2.gado.push({k,x,z,p:ag2-8e5,...(i==2||i==9?{n:ag2-1e5}:{})}));c2.chg=[[1,'ovo',2,12],[2,'ovo',2.5,12.4],[3,'trufa',-2,12]];if(process.env.GADO!=='0')fs.writeFileSync(arq,JSON.stringify(c2));}
