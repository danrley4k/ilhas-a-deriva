// recortes da tela de carregamento, em 3 vezes o tamanho
const {chromium}=require('/opt/npm-tools/node_modules/playwright'),fs=require('fs');const R='/home/claude/ilhas-a-deriva/public/',O='/home/claude/godot/proj/ui/';
(async()=>{const h=fs.readFileSync(R+'index.html','utf8');const il=h.match(/<svg class="il"[\s\S]*?<\/svg>/)[0],ja=h.match(/<div id="crX">(<svg[\s\S]*?<\/svg>)/)[1];
const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']}),p=await b.newPage({deviceScaleFactor:1,viewport:{width:1500,height:1400}});
const faz=async(svg,w,h,n)=>{await p.setContent(`<body style="margin:0;background:transparent"><div id=a style="width:${w}px;height:${h}px">${svg.replace('<svg',`<svg width=${w} height=${h}`)}</div>`);await p.waitForTimeout(300);await (await p.$('#a')).screenshot({path:O+n,omitBackground:true});};
await faz(il,690,518,'c_ilha.png');await faz(ja,372,348,'c_jangada.png');
for(const[f,w,h,n]of[['logo.svg',900,452,'c_logo.png'],['logo-linha.svg',1240,198,'c_logo2.png']]){const s=fs.readFileSync(R+f,'base64');await p.setContent(`<body style="margin:0;background:transparent"><img id=a width=${w} height=${h} style="display:block" src="data:image/svg+xml;base64,${s}">`);await p.waitForTimeout(500);await (await p.$('#a')).screenshot({path:O+n,omitBackground:true})}
await b.close()})();
