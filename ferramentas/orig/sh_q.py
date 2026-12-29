# os materiais nas três qualidades (0 Leve, 1 Média, 2 Alta). O que é só da Alta sai direto do GLSL do jogo
import re,os
S=open('/home/claude/ilhas-a-deriva/public/jogo.js').read();O='/home/claude/godot/proj/sh/'
def corte(a,b,de=0,inc=True):
    i=S.index(a,de);j=S.index(b,i);return S[i:j+(len(b) if inc else 0)]
def num(t):
    t=re.sub(r'(?<![\w.])\.(\d)',r'0.\1',t);return re.sub(r'(\d)\.(?![\d\w])',r'\1.0',t)
def g(t):
    t=t.replace('texture2D','texture').replace('viewMatrix','VIEW_MATRIX').replace('gl_FrontFacing','FRONT_FACING').replace('LR_','lr_')
    t=re.sub(r'\buT\b','g_t',t);t=re.sub(r'(?<!\w)E(?!\w)','EX',t);t=re.sub(r'\buHor\b','HOR',t);t=re.sub(r'\buTop\b','TOP',t);t=re.sub(r'\buLuz\b','1.0',t)
    t=t.replace('diffuseColor.rgb','dc').replace('diffuseColor','dc').replace('-vViewPosition','VERTEX').replace('length(vViewPosition)','length(VERTEX)').replace('normalize(vViewPosition)','VIEW').replace('vViewPosition','(-VERTEX)')
    return num(t)
def grava(n,t):open(O+n,'w').write(t)
RM='shader_type spatial;\nrender_mode ambient_light_disabled,fog_disabled,specular_disabled%s;\n'
for f in os.listdir(O):
    if f.endswith('.uid') or f.split('.')[0] in('lambert','alta','alta0','baixa','moita','pessoa','chao0','chao1','chao2'):os.remove(O+f)
# grão da Alta: o grao() do jogo. q força, k tamanho, folha 1 para plantas
def grao(q,k,folha):return f'''	{{float lg=1.0-smoothstep(12.0,60.0,length(VERTEX));if(lg>0.01){{vec2 u=vec2(vGr.x+vGr.z*0.73,vGr.y+vGr.z*0.41-vGr.x*0.22)*{k};vec4 g1=texture(uN,u),g2=texture(uN,u*3.3+0.4);float g=(g1.a-0.5)*0.9+(g2.r-0.5)*0.5{'+(0.2-g2.b)*0.55' if folha else '-g1.b*g2.b*0.35'};vA*=1.0+g*{q}*lg;}}}}
'''
# ── lambert: casa, pedra e madeira
for q in(0,1,2):
    al=q==2;grava(f'lambert_{q}.gdshader',RM%''+'#include "comum.gdshaderinc"\n'+('uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vGr;varying vec3 vA;\n' if al else '')+'varying vec3 vC;varying float vH;varying float vD;\nvoid vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;'+('vGr=VERTEX;' if al else '')+'}\nvoid fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;\n'+('	vA=vC;\n'+grao(.42,.21,0) if al else '')+'}\nvoid light(){DIFFUSE_LIGHT=fecha('+('vA' if al else 'vC')+',vec3(0.0),dot(NORMAL,LIGHT),ATTENUATION,vH,vD);}\n')
# ── plantas
V=open('/home/claude/godot/orig/veg.inc').read()
for q in(0,1,2):
    for n,df,cull in(('alta','DUPLA',1),('alta0','',0),('baixa','DUPLA BAIXA',1),('moita','DUPLA MOITA',1)):
        grava(f'{n}_{q}.gdshader',RM%(',skip_vertex_transform'+(',cull_disabled' if cull else ''))+f'#define QL {q}\n'+''.join(f'#define {d}\n' for d in df.split())+'#include "veg.gdshaderinc"\n')
mo=corte(' if(vFo.x>0.){float w=abs(vFo.y)','pz*max(me,la*.5));}')
grava('veg.gdshaderinc',V.replace('//GRAO',grao(.55,.16,1)).replace('//MOITA2','	{vec3 dc=vA;\n'+g(mo)+'\nvA=dc;}'))
# ── pedra, tijolo, telha, ferro e vidro da Alta (superf)
i0=S.index('const superf=s=>');fun=corte(' float hs(vec2 q)','return vec4(.10*texture2D(uN,u*.8).r,0.,0.,0.);}',i0)
fun=fun.replace(' // desvio que entorta juntas e veios, lido uma vez só por ponto da tela\n vec2 des_;\n','').replace('vec3 cant(vec2 u,vec2 m)','vec3 cant(vec2 des_,vec2 u,vec2 m)').replace('vec3 c=cant(','vec3 c=cant(des_,').replace('vec4 relevo(int t,vec2 u)','vec4 relevo(vec2 des_,int t,vec2 u)')
cor=corte(' int tS=int(vSu.z+.5);','diffuseColor.rgb=mix(diffuseColor.rgb,a3,pS);}',i0).replace('relevo(','relevo(des_,').replace('int tS','vec2 des_=vec2(0.);int tS',1)
nor=corte(' if(tS!=5&&tS>0&&tS!=9&&dS<LR_)','*(.012/e));}}',i0).replace('relevo(','relevo(des_,')
grava('pedra_2.gdshader',RM%''+'#include "comum.gdshaderinc"\nuniform sampler2D uN:repeat_enable,filter_linear_mipmap;uniform float lr_=24.0;varying vec3 vSu;varying vec3 vC;varying vec3 vA;varying float vH;varying float vD;varying float vBr;\n'+g(fun)+'\nvoid vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vSu=CUSTOM0.xyz;}\nvoid fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vec3 dc=vC,normal=NORMAL;\n'+g(cor)+'\n'+g(nor)+'''
	NORMAL=normal;vA=dc;vBr=brS;vH=dot(normal,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;
}
void light(){int tS=int(vSu.z+0.5);vec3 e=vec3(0.0);float n=dot(NORMAL,LIGHT);
	if(tS==4||tS==5||tS==6||(tS>10&&tS<14)){float b=max(dot(NORMAL,normalize(LIGHT+VIEW)),0.0),so=ATTENUATION*step(0.0,n);
		if(tS==5){float fr=0.12+0.75*pow(1.0-max(dot(NORMAL,VIEW),0.0),3.0);vec3 rf=reflect(-VIEW,NORMAL),up=VIEW_MATRIX[1].xyz;e=mix(HOR,TOP,clamp(dot(rf,up)*1.4,0.0,1.0))*fr*0.75+SOLC*pow(b,90.0)*0.5*so;}
		else e=SOLC*vec3(1.0,0.97,0.9)*pow(b,tS==4?26.0:tS==13?46.0:tS==11?20.0:14.0)*vBr*0.16*so;}
	DIFFUSE_LIGHT=fecha(vA,e,n,ATTENUATION,vH,vD);}
''')
# ── árvores da Alta: folhas desenhadas e casca com relevo
i0=S.index('const realista=(fura');alt=corte('float altC(int t,vec2 u)','.38*texture2D(uN,vec2(u.x*9.,u.y*.35)).r;}',i0)
cor=corte(' int tF=int(vFl.z+.5);','*(.6+.8*hF),mu*.75);}}',i0);nor=corte(' if(tF>2&&tF<5&&dF<22.)','*1.5);}',i0)
F='''varying vec3 vFl;uniform sampler2D uFo:source_color,repeat_disable,filter_linear_mipmap_anisotropic;uniform sampler2D uFb:source_color,repeat_disable,filter_linear_mipmap_anisotropic;
vec4 lS(vec4 c){return vec4(paraL(c.rgb),c.a);}
'''+g(alt)
grava('folha_2.gdshader',RM%',skip_vertex_transform,cull_disabled'+'#define QL 2\n#define DUPLA\n#define FOLHA\n#include "veg.gdshaderinc"\n')
t=open(O+'veg.gdshaderinc').read()
co=re.sub(r'\b(texture|textureGrad)\((uF[ob])',r'lS(\1(\2',g(cor))
# fecha o parêntese de lS( no fim de cada leitura
def fe(t):
    o='';i=0
    while i<len(t):
        if t.startswith('lS(',i):
            j=t.index('(',i+3)+1;n=1
            while n:n+={'(':1,')':-1}.get(t[j],0);j+=1
            o+=t[i:j]+')';i=j
        else:o+=t[i];i+=1
    return o
co=fe(co).replace('if(aF_<0.04)discard;','if(aF_<0.5)discard;')
t=t.replace('//FOLHAF',F).replace('//FOLHAC','	vec3 dc=vA,normal=NORMAL;float aF_=1.0;\n'+co+'\n'+g(nor)+'\n	vA=dc;NORMAL=normal;')
grava('veg.gdshaderinc',t)
# ── pessoa
i0=S.index('const peBase=mPe');cor=corte(' float dP=length(vViewPosition)','vGr.y)*2.2).a-.5)*.3;}',i0)
PB='#include "comum.gdshaderinc"\nvarying vec3 vC;varying float vH;varying float vD;varying vec3 vE;\n'
FIM='	float b=1.0-max(dot(NORMAL,VIEW),0.0);b*=b*b;vE=%s*0.05+vec3(0.0798753208,0.1242990622,0.1384706371)*b*(0.35+0.65*max(NORMAL.y,0.0));}\n'
for q in(0,1):grava(f'pessoa_{q}.gdshader',RM%''+PB+'void vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;}\nvoid fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;\n'+FIM%'vC'+'void light(){DIFFUSE_LIGHT=fecha(vC,vE,dot(NORMAL,LIGHT),ATTENUATION,vH,vD);}\n')
grava('pessoa_2.gdshader',RM%''+PB+'uniform sampler2D uN:repeat_enable,filter_linear_mipmap;varying vec3 vGr;varying float vTp;varying vec3 vA;\nvoid vertex(){vC=COLOR.rgb*COLOR.rgb*1.3;vGr=CUSTOM0.xyz;vTp=CUSTOM0.w;}\nvoid fragment(){ALBEDO=vec3(1.0);ROUGHNESS=1.0;SPECULAR=0.0;vH=dot(NORMAL,VIEW_MATRIX[1].xyz);vD=-VERTEX.z;vec3 dc=vC;\n'+g(cor)+'\n	vA=dc;\n'+FIM%'vA'+'''void light(){int tP=int(vTp+0.5);vec3 e=vE;float nl=dot(NORMAL,LIGHT);
	if(tP==1||tP==7||tP==8)e+=vA*vec3(0.046,0.022,0.013)*SOLC*smoothstep(-0.35,0.02,nl)*smoothstep(0.42,0.04,nl);
	else if(tP==9){vec3 h=normalize(LIGHT+VIEW);float s=max(dot(NORMAL,h),0.0),f=1.0-max(dot(NORMAL,VIEW),0.0);e+=SOLC*(pow(s,46.0)*0.85+pow(s,9.0)*0.10)*smoothstep(0.0,0.2,nl)*vA+SOLC*vec3(0.10,0.14,0.17)*(f*f*f+0.12*max(NORMAL.y,0.0));}
	else if(tP==2){vec3 h=normalize(LIGHT+VIEW),t=normalize(VIEW_MATRIX[1].xyz+NORMAL*(texture(uN,vec2(atan(vGr.x,vGr.z)*2.1,0.3)).r-0.5)*0.7);float th=dot(t,h);e+=(vA*0.5+0.04)*SOLC*pow(max(0.0,1.0-th*th),26.0)*0.22*smoothstep(-0.1,0.4,nl)*(1.0-smoothstep(7.0,30.0,vD));}
	DIFFUSE_LIGHT=fecha(vA,e,nl,ATTENUATION,vH,vD);}
''')
for q in(0,1,2):
    for b in(0,1,2):grava(f'chao{b}_{q}.gdshader',RM%''+f'#define BIO {b}\n#define QL {q}\n#include "chao.gdshaderinc"\n')
