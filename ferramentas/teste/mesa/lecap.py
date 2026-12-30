import re,os,sys,glob
tx=open(sys.argv[1]).read();T=[(int(m[1]),m[2]) for m in re.finditer(r'\[t\] (\d+) (.*)',tx)]
F=sorted((os.path.getmtime(f)*1000,f) for f in glob.glob('/tmp/cap/*.shader_test'))
if not T:print(tx[-800:]);sys.exit()
def desc(f):
    s=open(f,errors='ignore').read();a=re.search(r'm_arq_(\w+)',s);D=set(re.findall(r'^#define (\w+)',s,re.M));o=[a[1] if a else '?']
    o.append('muitos' if 'USE_INSTANCING' in D else 'um')
    if 'MODE_RENDER_DEPTH' in D:o.append('sombra')
    elif 'DISABLE_LIGHTMAP' not in D:o.append('padrao')
    elif 'USE_ADDITIVE_LIGHTING' in D:o.append('tela' if 'BASE_PASS' in D else 'tela2')
    else:o.append('reflexo')
    if 'MODE_RENDER_DEPTH' in D and 'DISABLE_LIGHTMAP' not in D:o.append('padrao')
    return ' '.join(o)
ant=T[0][0];print('ao todo',len(F),'antes',sum(1 for t,f in F if t<=ant))
if len(sys.argv)>2:print(sorted(desc(f) for t,f in F if t<=ant))
for t,n in T[1:]:
    l=[desc(f) for q,f in F if ant<q<=t];ant=t
    if l:print('---',n,l)
