# corta as músicas em pedaços e junta em musica.pac (formato em som.js). A tensa dá voltas: o ponto da volta é onde o som do fim mais se parece com o do começo. python3 musica.py [SAIDA]
import subprocess,numpy as np,json,struct,sys,hashlib
SR=32000;D='/home/claude/sons/';OUT=sys.argv[1] if len(sys.argv)>1 else '/home/claude/ilhas-a-deriva/public/musica.pac';M=.08
VOL={'calma':.34,'tensa':.52}
def le(k): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',D+f'bruto/m_{k}_1.mp3','-ac','2','-ar',str(SR),'-f','f32le','-'],capture_output=True).stdout,np.float32).reshape(-1,2).astype(np.float64)
def mp3(y): return subprocess.run(['ffmpeg','-v','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-c:a','libmp3lame','-b:a','96k','-write_xing','0','-id3v2_version','0','-f','mp3','-'],input=y.astype(np.float32).tobytes(),capture_output=True,check=True).stdout
def volta(x):
    m=x.mean(1);h=320;n=1024;F=np.lib.stride_tricks.sliding_window_view(m,n)[::h]*np.hanning(n);S=np.abs(np.fft.rfft(F,axis=1));B=np.unique(np.geomspace(2,500,40).astype(int));E=np.log(np.stack([S[:,a:b].sum(1) for a,b in zip(B[:-1],B[1:])],1)+1e-3);O=np.maximum(0,np.diff(E,axis=0));O-=O.mean(0);w=300;best=(-1,)
    A=lambda i:np.concatenate([O[i-w//2:i+w//2].ravel()/np.linalg.norm(O[i-w//2:i+w//2])*1.6,(E[i-w//2:i+w//2]-E.mean(0)).ravel()/np.linalg.norm(E[i-w//2:i+w//2]-E.mean(0))])
    fim=len(O)-w//2-600                                    # longe do final que some
    for s in range(200,1200,4):
        a=A(s)
        for e in range(4200,fim,4):
            c=float(a@A(e))
            if c>best[0]: best=(c,s,e)
    c,s,e=best
    for ds in (0,):
        for de in range(-4,5):
            c2=float(A(s)@A(e+de))
            if c2>best[0]: best=(c2,s,e+de)
    c,s,e=best;j=int(.12*SR);a,b=s*h,e*h;R=range(-500,501);z=[float((m[a-j:a+j]*m[b+r-j:b+r+j]).sum()) for r in R];b+=R[int(np.argmax(z))];print('volta de',round(a/SR,2),'a',round(b/SR,2),'s; parecença',round(c/3.56,2));return a,b
IDX={};DADOS=b''
for k in VOL:
    x=le(k);x*=10**(-20/20)/np.sqrt((x**2).mean());g=int(M*SR)
    if k=='tensa':
        a,b=volta(x);y=x[a:b].copy();n=int(.06*SR);f=np.linspace(0,1,n)[:,None];y[:n]=y[:n]*f+x[b:b+n]*(1-f)          # o começo da volta nasce do fim
        N=round(len(y)/SR/7.5);C=len(y)//N;y=y[:C*N];z=np.concatenate([y[-g:],y,y[:g]])
    else:
        r=np.sqrt((x**2).mean(1));fim=np.where(np.convolve(r,np.ones(1600)/1600,'same')>.0012)[0][-1];y=x[:fim];y[-SR:]*=np.linspace(1,0,SR)[:,None];C=int(7.5*SR);N=-(-len(y)//C);y=np.pad(y,((0,C*N-len(y)),(0,0)));z=np.pad(y,((g,g),(0,0)))
    p=np.abs(z);z=np.where(p>.8,np.sign(z)*(.8+.18*np.tanh((p-.8)/.18)),z);l=[]
    for i in range(N): d=mp3(z[i*C:(i+1)*C+2*g]);l.append([len(DADOS),len(d)]);DADOS+=d
    IDX[k]={'l':l,'C':C/SR,'M':M,'v':VOL[k],**({'volta':1} if k=='tensa' else {})};print(k,N,'pedaços de',round(C/SR,3),'s =',round(N*C/SR,1),'s')
j=json.dumps(IDX,separators=(',',':')).encode();T=struct.pack('<I',len(j))+j+DADOS;open(OUT,'wb').write(T);print(len(T)//1024,'KB',hashlib.sha1(T).hexdigest()[:8])
