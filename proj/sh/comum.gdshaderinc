// contas de cor e de luz iguais às do jogo no navegador (three.js r160)
global uniform float g_t;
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
vec3 paraS(vec3 c){return mix(pow(max(c,vec3(0.0)),vec3(0.41666))*1.055-vec3(0.055),c*12.92,vec3(lessThanEqual(c,vec3(0.0031308))));}
vec3 paraL(vec3 c){return mix(pow(c*0.9478672986+vec3(0.0521327014),vec3(2.4)),c*0.0773993808,vec3(lessThanEqual(c,vec3(0.04045))));}
vec3 aces(vec3 c){
	c*=g_luz.w;
	c=mat3(vec3(0.59719,0.07600,0.02840),vec3(0.35458,0.90834,0.13383),vec3(0.04823,0.01566,0.83777))*c;
	c=(c*(c+0.0245786)-0.000090537)/(c*(0.983729*c+0.4329510)+0.238081);
	c=mat3(vec3(1.60475,-0.10208,-0.00327),vec3(-0.53108,1.10813,-0.07276),vec3(-0.07367,-0.00605,1.07602))*c;
	return clamp(c,0.0,1.0);
}
// alb: cor; emi: luz própria; n: para onde a face olha; l: sol (os dois na câmera); so: 1 no sol e 0 na sombra; h: o quanto olha para cima; d: distância
vec3 fecha(vec3 alb,vec3 emi,float nl,float so,float h,float d){
	// na sombra a luz do céu também cai, como no jogo
	vec3 am=mix(CHAOC,CEUC,0.5*h+0.5)*mix(vec3(0.47,0.53,0.63),vec3(1.0),so*smoothstep(-0.45,0.40,nl));
	vec3 c=aces(alb*RPI*(SOLC*(max(nl,0.0)*so)+am)+emi);
	float f=smoothstep(FOGD.x,FOGD.y,d);
	if(f>0.0)c=paraL(mix(paraS(c),paraS(HOR),f));
	return c;
}
