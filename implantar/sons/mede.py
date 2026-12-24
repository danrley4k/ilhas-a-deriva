import subprocess,numpy as np,glob,os
SR=32000
def le(f,sr=SR): return np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar',str(sr),'-f','f32le','-'],capture_output=True).stdout,np.float32).astype(np.float64)
def env(x,ms=5): n=int(SR*ms/1000);m=len(x)//n;return np.sqrt((x[:m*n].reshape(m,n)**2).mean(1)+1e-12)
def db(v): return 20*np.log10(max(v,1e-9))
if __name__=='__main__':
    for f in sorted(glob.glob('bruto/*.mp3')):
        x=le(f);e=env(x);p=e.max();on=np.where(e>p*.1)[0];act=(e>p*.05).mean();k=np.fft.rfftfreq(4096,1/SR);S=np.abs(np.fft.rfft(np.pad(x,(0,max(0,4096-len(x))))[:len(x)//4096*4096 or 4096].reshape(-1,4096)*np.hanning(4096),axis=1)).mean(0)
        # picos: quantos golpes
        g=np.convolve(e,np.ones(5)/5,'same');pk=0;last=-99
        for i in range(2,len(g)-2):
            if g[i]>p*.3 and g[i]==g[max(0,i-20):i+21].max() and i-last>24: pk+=1;last=i
        print(f'{os.path.basename(f)[:-4]:22s} {len(x)/SR:5.2f}s começa {on[0]*5:4d}ms acaba {on[-1]*5:5d}ms pico {db(np.abs(x).max()):6.1f} rms {db(np.sqrt((x**2).mean())):6.1f} batidas {pk} centro {int((k*S).sum()/S.sum())}Hz')
