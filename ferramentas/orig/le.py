import json,numpy as np
D='/home/claude/godot/dados/'
TI={'Float32Array':np.float32,'Uint8Array':np.uint8,'Uint16Array':np.uint16,'Uint32Array':np.uint32,'Int16Array':np.int16,'Int8Array':np.int8}
class Est:
    def __init__(s,f):
        s.d=json.load(open(D+f+'.json'));s.b=open(D+f+'.bin','rb').read()
    def arr(s,o,t,n):return np.frombuffer(s.b,TI[t],n,o)
    def geo(s,i):
        g=s.d['geos'][i];r={}
        for k,a in g['at'].items():
            v=s.arr(a['o'],a['t'],a['n']*a['c']).reshape(-1,a['n']);r[k]=v
            if a['no'] and a['t']!='Float32Array':r[k]=v
        n=len(r['position']);r['ix']=s.arr(g['ix']['o'],g['ix']['t'],g['ix']['c']).astype(np.int64) if g['ix'] else np.arange(n);r['sb']=g['sb'];return r
