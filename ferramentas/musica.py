# musica.py: junta os pedaços da música de perigo do navegador (public/musica.pac) numa volta só, sem emenda,
# e guarda em proj/som/tensa.bin (um OGG; a extensão é .bin para entrar no pacote como os outros sons). Precisa de ffmpeg e numpy
import json,os,struct,subprocess,numpy as np
J=os.environ.get('JOGO_DIR','/home/claude/ilhas-a-deriva');R=32000
b=open(J+'/public/musica.pac','rb').read();n=struct.unpack('<I',b[:4])[0];x=json.loads(b[4:4+n])['tensa'];D=b[4+n:]
C=x['C'];N=len(x['l']);T=round(N*C*R);out=np.zeros((T,2),np.float64)
for i,(a,l) in enumerate(x['l']):
    pcm=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','pipe:0','-f','f32le','-ac','2','-ar',str(R),'pipe:1'],input=D[a:a+l],capture_output=True,check=True).stdout,np.float32).reshape(-1,2)
    # a mesma janela do navegador: nada até 0,05 s, sobe até 0,13, segura C segundos e desce
    s=np.arange(len(pcm))/R;w=np.clip((s-.05)/.08,0,1)*np.clip((.13+C-s)/.08,0,1)
    k=np.nonzero(w>0)[0];np.add.at(out,(np.round(i*C*R).astype(int)+k-round(.05*R))%T,pcm[k]*w[k,None])
d=os.path.join(os.path.dirname(__file__),'..','proj','som','tensa.bin')
subprocess.run(['ffmpeg','-v','error','-y','-f','f32le','-ac','2','-ar',str(R),'-i','pipe:0','-c:a','libvorbis','-q:a','3','-f','ogg',d],input=out.astype(np.float32).tobytes(),check=True)
print('ok',round(T/R,2),'s',os.path.getsize(d),'bytes; pico %.2f'%np.abs(out).max())
