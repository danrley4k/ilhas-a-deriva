import glob,os,re
for f in glob.glob('/tmp/labb/sh/*.gdshader'):
    s=open(f).read()
    if 'shader_type spatial' not in s:continue
    n=os.path.basename(f)[:-9];i=s.index('render_mode') if 'render_mode' in s else s.index('shader_type');j=s.index(';',i)+1;open(f,'w').write(s[:j]+'\nuniform float arq_%s;\n'%n+s[j:])
