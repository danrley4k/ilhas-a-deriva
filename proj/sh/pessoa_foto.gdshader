// a foto da pessoa no painel Equipado (retrato.gd): as mesmas cores, com uma luz fixa, igual de dia e de noite
shader_type spatial;
render_mode unshaded;
uniform vec3 pal[9];
varying mediump vec3 vC;varying mediump vec3 vN;
void vertex(){int tg_=int(COLOR.a*15.9375+0.5);vC=tg_>0&&tg_<9?min(pal[tg_]*(COLOR.r*1.5),vec3(1.0)):COLOR.rgb*COLOR.rgb*1.3;vN=(MODEL_MATRIX*vec4(NORMAL,0.0)).xyz;}
void fragment(){float d=max(dot(normalize(vN),vec3(0.52,0.62,0.59)),0.0);ALBEDO=vC*(0.42+0.78*d);}
