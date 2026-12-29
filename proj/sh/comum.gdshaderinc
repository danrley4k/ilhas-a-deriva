// contas de cor e de luz iguais às do jogo no navegador (three.js r160)
global uniform float g_t;
const vec3 SOL=vec3(-0.2058135257,0.8949894607,-0.3957709664);
const vec3 SOLC=vec3(1.0,0.8654265649,0.6703631564)*3.1317595963;
const vec3 SOLU=vec3(1.0,0.8654265649,0.6703631564);
const vec3 CEUC=vec3(0.6739578352,0.7425905466,0.8983522526)*1.2745278779;
const vec3 CHAOC=vec3(0.6104955708,0.4851499400,0.2622506575)*1.2745278779;
const vec3 HOR=vec3(0.5325021387,0.8286604145,0.9231375807);
const vec3 TOP=vec3(0.0119934400,0.2199713533,0.6919765230);
const vec2 FOGD=vec2(90.0,560.0);
const float RPI=0.31830988618;
vec3 paraS(vec3 c){return mix(pow(max(c,vec3(0.0)),vec3(0.41666))*1.055-vec3(0.055),c*12.92,vec3(lessThanEqual(c,vec3(0.0031308))));}
vec3 paraL(vec3 c){return mix(pow(c*0.9478672986+vec3(0.0521327014),vec3(2.4)),c*0.0773993808,vec3(lessThanEqual(c,vec3(0.04045))));}
vec3 aces(vec3 c){
	c*=1.12/0.6;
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
