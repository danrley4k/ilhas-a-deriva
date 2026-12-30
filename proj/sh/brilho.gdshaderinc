// o brilho das armas aprimoradas (BRILHO, em jogo.js): +1 branco, +2 azul, +3 verde-água, +4 roxo, +5 dourado, com uma onda de luz que respira pela lâmina.
// vBr: o nível no metal da arma; -1 na brasa das armas de fogo, que pulsa sempre. vW: onde o ponto está ao longo da arma
uniform float mel=0.0;
varying mediump float vBr;varying mediump float vW;
vec3 cor_mel(float n){return n<1.5?vec3(.62,.74,.82):n<2.5?vec3(.12,.42,1.):n<3.5?vec3(.08,.85,.62):n<4.5?vec3(.58,.16,1.):vec3(1.,.50,.07);}
vec3 tinge_mel(vec3 c,float n){return n>.4?c*mix(vec3(1.),cor_mel(n)*1.25+.08,.14+.10*n):c;}
vec3 luz_mel(vec3 c,float n,float w,float b,float t){
	if(n<-.5)return c*(1.05+.40*sin(t*3.1+w*19.));
	if(n<=.4)return vec3(0.);
	float s=.5+.5*sin(w*4.2-t*1.5+1.1*sin(t*.63+w*1.7));s=s*s*s*(.55+.45*sin(t*.9+w*2.3));
	return cor_mel(n)*((.05+.075*n)*(.40+1.9*b*b)+s*(.14+.15*n));
}
