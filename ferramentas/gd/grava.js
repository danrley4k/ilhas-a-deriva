// node grava.js roteiro.js saida.json [porta]: abre o navegador (o jogo da main, sem mexer em nada dele) e roda o roteiro por dentro da função jogo(), para gravar movimentos
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),{spawn}=require('child_process'),fs=require('fs');
const [,,rot,sai,porta='7400']=process.argv,R='/home/claude/ilhas-a-deriva',DIR=fs.mkdtempSync('/tmp/estado-grava'),dorme=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{const srv=spawn('node',['server.js'],{cwd:R,env:{...process.env,PORT:porta,STATE_DIRECTORY:DIR,GOOGLE_ID:''},stdio:'ignore'});await dorme(1200);let nav;
try{nav=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox']});
const p=await(await nav.newContext({viewport:{width:640,height:360}})).newPage();p.on('pageerror',e=>console.log('erro na página:',e.message));
await p.route('**/jogo.js*',r=>{const s=fs.readFileSync(R+'/public/jogo.js','utf8'),m='window.ilhas={';if(!s.includes(m))throw new Error('não achei o gancho');r.fulfill({contentType:'application/javascript',body:s.replace(m,()=>'window.__ev=c=>eval(c);\n'+m)})});
await p.goto('http://127.0.0.1:'+porta+'/');await p.waitForFunction(()=>!!window.__ev,null,{timeout:240000});
const s=await p.evaluate(c=>window.__ev(c),fs.readFileSync(rot,'utf8'));fs.writeFileSync(sai,s);const bin=await p.evaluate(()=>{const u=window.__bin;if(!u)return null;let t='';for(let i=0;i<u.length;i+=32768)t+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(t)});if(bin)fs.writeFileSync(sai.replace(/\.json$/,'.bin'),Buffer.from(bin,'base64'));console.log('gravado',sai,(s.length/1e3|0)+' mil letras')}
finally{if(nav)await nav.close();srv.kill();fs.rmSync(DIR,{recursive:true,force:true})}})();
