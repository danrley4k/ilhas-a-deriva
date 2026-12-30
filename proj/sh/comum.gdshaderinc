// contas de cor e de luz iguais às do jogo no navegador (three.js r160)
global uniform float g_t;
// o tempo (clima.gd). g_mol: x quanto está molhado, y o brilho de água (só na Alta), z os pingos na água, w o céu fechado. g_tmp: x a força da tempestade, y o arco-íris, z a chuva no chão
global uniform vec4 g_mol;global uniform vec4 g_tmp;
// a luz da hora do dia (dia.gd põe os valores; antes eram números fixos). As cores já vêm em luz linear
global uniform vec3 g_sol;      // de onde vem a luz: o sol ou a lua
global uniform vec3 g_solc;     // cor da luz x força
global uniform vec3 g_solu;     // cor do sol no céu e na água (uSolC)
global uniform vec3 g_ceuc;     // luz que vem do céu
global uniform vec3 g_chaoc;    // luz que volta do chão
global uniform vec3 g_hor;      // horizonte e neblina
global uniform vec3 g_top;      // alto do céu
global uniform vec3 g_ast;      // onde o sol ou a lua aparece
global uniform vec4 g_luz;      // x claridade (uLuz), y nascente ou poente (uPo), z neblina de manhã (uNb), w exposição
global uniform vec4 g_poe;      // xy lado do poente (uPoe), z lua (uLua), w 1 de dia (uDi)
global uniform vec4 g_nev;      // x e y começo e fim da neblina, z brilho da pessoa (uPe), w quanto de contorno
#define SOL g_sol
#define SOLC g_solc
#define SOLU g_solu
#define CEUC g_ceuc
#define CHAOC g_chaoc
#define HOR g_hor
#define TOP g_top
#define FOGD g_nev
const float RPI=0.31830988618;
global uniform vec4 g_bra;      // a luz viva do fogo mais perto: lugar e força (0: não há). obras.gd
const vec3 CBRA=vec3(1.0,0.2051,0.0331);
// a luz de ponto do navegador (brasa, #ff7d33, 24 m), feita por ponto da malha: n não precisa vir com tamanho 1
float fogo_(vec3 p,vec3 n){vec3 v=g_bra.xyz-p;float d=length(v)+0.01;if(d>24.0)return 0.0;float k=d/24.0;k*=k;k=1.0-k*k;return g_bra.w*RPI*k*k/(d*sqrt(d))*max(dot(n,v),0.0)/(d*max(length(n),0.0001));}
// mediump: conta de cor não precisa de 32 bits. No Mali e no Adreno ela roda até duas vezes mais rápido em 16. Posição, distância, hora e direção continuam em 32
mediump vec3 paraS(mediump vec3 c){return mix(pow(max(c,vec3(0.0)),vec3(0.41666))*1.055-vec3(0.055),c*12.92,vec3(lessThanEqual(c,vec3(0.0031308))));}
mediump vec3 paraL(mediump vec3 c){return mix(pow(c*0.9478672986+vec3(0.0521327014),vec3(2.4)),c*0.0773993808,vec3(lessThanEqual(c,vec3(0.04045))));}
mediump vec3 aces(mediump vec3 c){
	// de noite o verde e o vermelho no escuro perdem cor e puxam para o azul; o que é quente fica como está (CustomToneMapping do navegador)
	mediump float noi=clamp((g_luz.w*0.6-1.12)*8.0,0.0,1.0);
	if(noi>0.001)c=mix(c,dot(c,vec3(0.3,0.59,0.11))*vec3(0.62,0.95,1.75),noi*0.5*(1.0-smoothstep(-0.02,0.3,c.r-c.b)));
	c*=g_luz.w;
	c=mat3(vec3(0.59719,0.07600,0.02840),vec3(0.35458,0.90834,0.13383),vec3(0.04823,0.01566,0.83777))*c;
	c=(c*(c+0.0245786)-0.000090537)/(c*(0.983729*c+0.4329510)+0.238081);
	c=mat3(vec3(1.60475,-0.10208,-0.00327),vec3(-0.53108,1.10813,-0.07276),vec3(-0.07367,-0.00605,1.07602))*c;
	return clamp(c,0.0,1.0);
}
// ───── Ultra: a sombra das nuvens, em tudo. g_som: o quanto a nuvem tapa o sol em volta da pessoa (somN). g_nu: xy o meio dele, z a força (0: não há), w a escala
#ifdef SEM_NUVEM
#define VARNU
#define PONU(p)
#define VNU 0.0
#define SOLN SOLC
#else
global uniform sampler2D g_som:repeat_disable,filter_linear;global uniform vec4 g_nu;
float nuvem_(vec2 p){if(g_nu.z<=0.0)return 0.0;vec2 q=p-g_nu.xy;return textureLod(g_som,0.5+0.5*q/(g_nu.w+length(q)),0.0).r*g_nu.z;}
#define VARNU varying mediump float vNu;
#define PONU(p) vNu=nuvem_((MODEL_MATRIX*vec4(p,1.0)).xz);
#define VNU vNu
// a luz do sol já com a nuvem na frente: para os brilhos e para a luz que atravessa a folha
#define SOLN (SOLC*(1.0-vNu))
#endif
// nu: quanto a nuvem tapa o sol ali. A luz do sol some, e a do céu fica: tudo fica mais igual, e a sombra das coisas quase desaparece
// alb: cor; emi: luz própria; n: para onde a face olha; l: sol (os dois na câmera); so: 1 no sol e 0 na sombra; h: o quanto olha para cima; d: distância
// mo: o quanto está molhado; bm: a beirada vista de lado, onde a água brilha. O chão (SECO) cuida do molhado dele
#ifdef SECO
#define fecha(a,e,nl,so,h,d,nu) fechaM(a,e,nl,so,h,d,nu,0.0,0.0)
#else
#define fecha(a,e,nl,so,h,d,nu) fechaM(a,e,nl,so,h,d,nu,g_mol.x,1.0-min(abs(dot(NORMAL,VIEW))*1.25,1.0))
#endif
mediump vec3 fechaM(mediump vec3 alb,mediump vec3 emi,mediump float nl,mediump float so,mediump float h,float d,mediump float nu,mediump float mo,mediump float bm){
	// molhado: o que olha para cima escurece mais, e na Alta reflete um pouco do céu
	if(mo>0.004){mediump float cm=clamp(h*0.75+0.45,0.0,1.0)*mo;alb*=1.0-0.26*cm;if(g_mol.y>0.004){bm*=bm;emi+=mix(HOR,TOP,0.35)*cm*(0.010+0.16*bm*bm);}}
	// na sombra a luz do céu também cai, como no jogo
	mediump vec3 lc=CHAOC,lu=CEUC,ls=SOLC;mediump vec3 am=mix(lc,lu,0.5*h+0.5)*mix(mix(vec3(0.47,0.53,0.63),vec3(1.0),so*smoothstep(-0.45,0.40,nl)),vec3(0.86,0.89,0.93)*(0.82+0.18*so),nu*0.75);
	mediump vec3 c=aces(alb*RPI*(ls*(max(nl,0.0)*so*(1.0-nu))+am)+emi);
	mediump float f=smoothstep(FOGD.x,FOGD.y,d);
	if(f>0.0)c=paraL(mix(paraS(c),paraS(HOR),f));
	return c;
}
// troca suave entre dois modelos (troca.gd): só a cópia com TROCA corta. troca de 0 a 1: este modelo aparece; de 0 a -1: este some. Os dois usam o mesmo desenho de pontos, um fica com o que o outro larga
#ifdef TROCA
uniform float troca=1.0;
#define TROCA_CORTE {float nt_=fract(52.9829189*fract(dot(FRAGCOORD.xy,vec2(0.06711056,0.00583715))));if(troca>=0.0?nt_>troca:nt_<=-troca)discard;}
#else
#define TROCA_CORTE
#endif
