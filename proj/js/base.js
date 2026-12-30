// o que o código do jogo espera do navegador e o motor não tem. Este arquivo é do aplicativo; os outros desta pasta saem do ramo main (ferramentas/js.sh)
var window=globalThis,self=globalThis,module=undefined,QL=1,SAI=[],MOVEL=false,JUNTA=false,PLACA='',AA=true;
var console={log(){},error(){},warn(){}};
if(typeof performance=='undefined')var performance={now:()=>Date.now()};
// materiais e cena não existem aqui: só a forma interessa
var G={},mS={},mTo={},mD={},mSI={},mClaro={uniforms:{uFk:{}}},ESPL={on:false},U={uF:{},uN:{},uBi:{value:0}},uT={value:0},uAce={value:1},soAqui=o=>o,$=()=>null,le=()=>null,cv=null,R=null;
