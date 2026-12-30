// a terra e a pedra dentro dos buracos (mCava, no navegador). Entra no meio de chao.gdshaderinc, depois da cor do chão e antes do relevo
// c0: a camada de cima · c1: o meio · c3: perto da rocha · c2: a rocha · c4: as pedrinhas
if(vCa.x>0.003){float dp=vCa.x,gra_=smoothstep(0.15,0.65,vV.a);vec3 nw=normalize((INV_VIEW_MATRIX*vec4(NORMAL,0.0)).xyz),an=abs(nw),vx=dFdx(VERTEX),vy=dFdy(VERTEX);vec4 r1=texture(uN,vG*0.085+vAl*vec2(0.061,0.047)+0.13);
#if BIO==1
	vec3 c0=vec3(0.66,0.77,0.88),c1=vec3(0.24,0.19,0.155),c2=vec3(0.24,0.27,0.31),c3=vec3(0.29,0.25,0.22),c4=vec3(0.34,0.37,0.41);
#elif BIO==2
	vec3 c0=vec3(0.062,0.050,0.050),c1=vec3(0.112,0.056,0.042),c2=vec3(0.090,0.075,0.080),c3=vec3(0.090,0.055,0.050),c4=vec3(0.13,0.11,0.115);
#else
	vec3 c0=mix(vec3(0.46,0.33,0.19),vec3(0.072,0.040,0.020),gra_),c1=mix(vec3(0.36,0.235,0.125),vec3(0.185,0.098,0.046),gra_),c2=vec3(0.225,0.21,0.19),c3=mix(vec3(0.31,0.20,0.115),vec3(0.265,0.155,0.078),gra_),c4=vec3(0.30,0.275,0.24);
#endif
	// de que lado a parede olha escolhe o desenho; a troca é torta, para não aparecer uma linha. O nível da textura vem do tamanho do ponto na tela
	float tr=(tC.a-0.5)*0.42+(r1.a-0.5)*0.5;float e1=an.y+tr*0.4-0.78,e2=an.x+tr*0.5-an.z,pe_=smoothstep(0.02,0.15,abs(e1))*(e1>0.0?1.0:smoothstep(0.02,0.18,abs(e2)));vec2 pq=e1>0.0?vG:e2>0.0?vec2(vG.y,vAl):vec2(vG.x+0.31,vAl);float lo=7.05+0.25*log2(max(1e-14,dot(vx,vx)*dot(vy,vy)));vec4 te=textureLod(uTe,pq*0.625,lo);
#if QL==2
	vec4 t2=textureLod(uTe,vec2(pq.x*0.8+pq.y*0.24,pq.y*0.83-pq.x*0.2)*0.27+0.37,lo-1.2);te.r*=0.72+0.56*t2.r+0.10*t2.b;te.g*=0.70+0.60*t2.g;
#endif
	float on=(r1.a-0.5)*0.40+(te.r-0.5)*0.12,t=(dp+on*min(1.0,dp*2.5))/vCa.z;
	vec3 bc=mix(c0,c1,smoothstep(0.12,0.24,dp+on*0.45));bc=mix(bc,c3,smoothstep(0.40,0.66,t));
	bc*=1.0-0.16*smoothstep(0.16,0.02,abs(fract(dp*1.25+on*2.2)-0.5))*smoothstep(0.25,0.5,dp);bc=mix(bc,c4,pe_*smoothstep(0.0,0.10,te.b+(r1.a-0.5)*0.45-mix(0.74,0.34,smoothstep(0.45,0.80,t))));bc*=te.r*2.15;
	// a rocha, em camadas de tom diferente
	float pz=smoothstep(0.985,1.015,t+(te.g-0.45)*0.05);vec3 pe=c2*mix(vec3(0.80,0.84,0.92),vec3(1.24,1.08,0.88),smoothstep(0.25,0.75,r1.a*0.55+0.45*(0.5+0.5*sin(vAl*5.2+r1.a*7.0))))*te.g*2.25;bc=mix(bc,pe,pz);
	bc=mix(bc,vec3(0.040,0.037,0.044)*te.g*2.3,smoothstep(0.18,0.40,dp+(te.g-0.45)*0.2));
	// minério e tudo que tem cor própria (vCa.w acima de 1: a peça inteira)
	float am=vCa.w;if(am>0.02){vec3 oc=vOr/am;float th=am>1.2?-1.0:0.80-0.38*am,vn=smoothstep(th,th+0.05,te.a),gl=oc.r>0.9?0.8:oc.r+oc.g+oc.b<0.25?1.0:oc.b<0.1&&oc.g>0.5?0.45:0.06;vec3 oo=oc*(0.34+1.45*te.g);
#if QL>0
		float sp=pow(max(0.0,dot(normalize(NORMAL+vec3(te.g-0.45,te.r-0.45,0.0)*1.3),normalize(VIEW+normalize((VIEW_MATRIX*vec4(0.25,1.0,0.2,0.0)).xyz)))),18.0);oo+=(oc*0.7+0.3)*sp*gl*1.5;
#else
		oo+=oc*gl*0.35*smoothstep(0.55,0.9,te.g);
#endif
		bc=mix(bc,oo,vn);}
	// a beirada segue as folhas do capim
	float cv_=smoothstep(0.030,0.050,dp+(tC.a-0.5)*0.055);dc=mix(dc,bc,cv_)*mix(1.0,vCa.y,smoothstep(0.0,0.10,dp));wG*=1.0-cv_;mo*=1.0-cv_;lam*=1.0-cv_;
#if QL>0
	{vec3 a1=cross(vy,NORMAL),a2=cross(NORMAL,vx);float dt_=dot(vx,a1),hh=mix(te.r,te.g,max(pz,step(1.2,am)));vec3 gd=sign(dt_)*(dFdx(hh)*a1+dFdy(hh)*a2);float lg=length(gd)/max(abs(dt_),1e-12);gd*=min(1.0,5.5/max(lg,0.01));
		NORMAL=normalize(max(abs(dt_),1e-12)*NORMAL-
#if QL==2
		0.020
#else
		0.015
#endif
		*(1.0-0.45*pz)*cv_*smoothstep(4.5,2.0,lo)*gd);}
#endif
}
