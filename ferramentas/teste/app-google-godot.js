// o aplicativo (Godot) entrando com um Google de mentira
const http=require('http'),crypto=require('crypto'),{spawn,execSync}=require('child_process'),fs=require('fs');
const {publicKey,privateKey}=crypto.generateKeyPairSync('rsa',{modulusLength:2048}),jwk={...publicKey.export({format:'jwk'}),kid:'k1',alg:'RS256'},b=o=>Buffer.from(JSON.stringify(o)).toString('base64url');
const tok=sub=>{const p=b({alg:'RS256',kid:'k1'})+'.'+b({aud:'teste',iss:'accounts.google.com',exp:Date.now()/1000+600,sub});return p+'.'+crypto.sign('RSA-SHA256',Buffer.from(p),privateKey).toString('base64url')};
const P=3097,D='/tmp/estapp2';fs.rmSync(D,{recursive:true,force:true});fs.mkdirSync(D);const ks=http.createServer((q,r)=>r.end(JSON.stringify({keys:[jwk]}))).listen(3098);
const s=spawn('node',['server.js'],{cwd:'/home/claude/ilhas-a-deriva',env:{...process.env,PORT:P,STATE_DIRECTORY:D,GOOGLE_ID:'teste',GOOGLE_CHAVES:'http://127.0.0.1:3098/',NOVAS_POR_IP:'99'},stdio:'ignore'}),U='http://127.0.0.1:'+P;
const liga=async(k,g,ip)=>{const r=await fetch(U+'/app/liga',{method:'POST',headers:{'content-type':'application/json',origin:U,...(ip?{'x-forwarded-for':ip}:{})},body:JSON.stringify({k,g})});return r.json()};
const roda=(nome,args,sub,ip)=>new Promise(f=>{console.log('== '+nome);const p=spawn('xvfb-run',['-a','-s','-screen 0 360x802x24','./godot','--path','proj','--rendering-driver','opengl3','--resolution','360x802','--audio-driver','Dummy','--windowed','--','serv=127.0.0.1:'+P,'toque','cel','q=0','gteste',...args],{cwd:'/home/claude/godot'});const m=setTimeout(()=>{console.log('   passou do tempo');p.kill()},60000);
 p.stdout.on('data',async d=>{for(const l of String(d).split('\n')){const x=/^GK ([0-9a-f]{64})/.exec(l);if(x&&sub)setTimeout(async()=>{const r=await liga(x[1],tok(sub),ip);console.log('   página:',r.ok?'ok':JSON.stringify(r));if(ip)fs.writeFileSync('/tmp/gcod.txt',r.cod)},1500);if(/^(GT|SCRIPT)/.test(l))console.log('  ',l)}});p.stderr.on('data',d=>{for(const l of String(d).split('\n'))if(/SCRIPT|res:\/\//.test(l))console.log('   ERRO',l)});p.on('exit',()=>{clearTimeout(m);f()})});
(async()=>{await new Promise(r=>setTimeout(r,1500));const A='/root/.local/share/godot/app_userdata/Ilhas à Deriva Teste/';for(const f of fs.readdirSync(A))if(/^contag[abc]\.|^google\.json/.test(f))fs.unlinkSync(A+f);
 await roda('sem conta, Google novo: cria personagem',['conta=ga','gnome=Zeca'],'1');await roda('outro aparelho, mesmo Google: abre a mesma ilha',['conta=gb'],'1');
 await roda('ilha local e depois Google que já tem ilha: troca e dá para voltar',['conta=gc','gantes=Caio'],'1');await roda('outra internet: pede o código',['conta=gb'],'1','8.8.8.8');
 await roda('fechou esperando',['conta=gb','gfecha'],null);await roda('abriu de novo: continua esperando e entra',['conta=gb','gretoma'],'1');s.kill();ks.close();process.exit(0)})();

/* cole em proj/main.gd só para testar, e chame em _ready com: if args.has("gteste"):gteste()
func gteste()->void:
	if args.has("gantes"):
		rd.nome=args.gantes;entra();while estado!="jogo" or carr:await get_tree().process_frame
		print("GT local ",rd.nome," casa ",minha);sair();await get_tree().create_timer(4).timeout
	while not rd.gOn:await get_tree().process_frame
	if not args.has("gretoma"):com_google()
	print("GK ",rd.gs.sha256_text())
	if args.has("gfecha"):await get_tree().create_timer(1).timeout;get_tree().quit();return
	while estado!="jogo" or carr:
		await get_tree().process_frame
		if ui.pn.modo=="criar" and args.has("gnome") and vis and vis.n!=args.gnome:vis.n=args.gnome;ui.pn.livre=null;fecha_visual(true)
		if ui.pn.modo=="cod":rd.gc=FileAccess.get_file_as_string("/tmp/gcod.txt");manda_codigo()
	await get_tree().create_timer(.6).timeout;print("GT entrou: ",J.get("n")," Google ",rd.gLig," antes ",rd.tem_antes());get_tree().quit()
*/
