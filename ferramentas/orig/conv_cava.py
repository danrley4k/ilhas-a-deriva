# as duas cavernas, tiradas por tira_cava.sh: os minérios viram cenas de ilha como as outras (res://g/il/20_.. e 21_..), com o mesmo caminho das ilhas (conv3.py) e nomes próprios de malha,
# para não bater com os das ilhas. -> dados/pac3c.{json,bin}, que o monta_cava.gd transforma em cenas
import sys;sys.argv=['x'];src=open('/home/claude/godot/orig/conv3.py').read();exec(src[:src.index("COC={};S={'il':{}}")])
import base64,json
COC={};S={'il':{}};malha('i_quad',{'position':np.array([[-1,0,-1],[1,0,-1],[-1,0,1],[1,0,1]],np.float32),'normal':np.array([[0,1,0]]*4,np.float32),'ix':np.array([0,2,1,1,2,3])})
Es=[Est(f'cava_moldes_{q}') for q in(0,1,2)]
for n in range(len(Es[0].d['isl'])):
    for Q in(0,1,2):
        I=Es[Q].d['isl'][n];P_,L_=faz(Es[Q],I,Q,Es[0],Es[0].d['isl'][n])
        for c,l in(('p',P_),('l',L_)):S['il'][f"{I['i']}_{Q}{c}"]=[e for e in l if not str(e.get('mat','')).startswith('chao')]
usadas={e['m'] for l in S['il'].values() for e in l}
S['mesh']=[dict(m,n='cv_'+m['n']) if m['n']!='i_quad' else m for m in MESH if m['n'] in usadas]
for l in S['il'].values():
    for e in l:
        if e['m']!='i_quad':e['m']='cv_'+e['m']
json.dump(S,open('/home/claude/godot/proj/dados/pac3c.json','w'));open('/home/claude/godot/proj/dados/pac3c.bin','wb').write(blob)
print(len(S['mesh']),'malhas',len(blob)//1024,'KB; objetos:',{k:len(v) for k,v in S['il'].items()})
