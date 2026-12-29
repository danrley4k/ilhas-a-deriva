class_name Carregando extends Control
# a tela de carregamento do jogo: o mar, a ilha e a jangada que anda conforme o quanto já foi feito
var ui:Interface;var k:=0.0;var alvo:=0.0;var txt:="Abrindo o jogo";var dica:="";var t:=0.0;var sai:=-1.0
var il:Texture2D=load("res://ui/c_ilha.png");var ja:Texture2D=load("res://ui/c_jangada.png");var lg:Texture2D=load("res://ui/c_logo.png");var ll:Texture2D=load("res://ui/c_logo2.png")
var gr:=GradientTexture2D.new();var br:=GradientTexture2D.new()
const DICAS=["Tudo é preparado aqui, para a câmera não travar depois.","Arraste a tela para olhar em volta.","A engrenagem abre as qualidades, o personagem e o teste de FPS.","Tubarões só atacam quem está nadando longe da praia.","Quando escurece, a lua ilumina o caminho. A noite dura uns 15 minutos.","Sua ilha fica guardada no servidor, mesmo com o jogo fechado."]
func _init()->void:
	var g=Gradient.new();g.offsets=PackedFloat32Array([0,.32,.53]);g.colors=PackedColorArray([Color("22809e"),Color("7ccfd6"),Color("ffe3ae")]);gr.gradient=g;gr.fill_to=Vector2(0,1);gr.width=4;gr.height=512
	g=Gradient.new();g.offsets=PackedFloat32Array([0,.45,1]);g.colors=PackedColorArray([Color("fff2c9",.62),Color("fff2c9",.30),Color("fff2c9",0)]);br.gradient=g;br.fill=GradientTexture2D.FILL_RADIAL;br.fill_from=Vector2(.5,.5);br.fill_to=Vector2(.5,0);br.width=128;br.height=128
	mouse_filter=Control.MOUSE_FILTER_IGNORE;texture_filter=CanvasItem.TEXTURE_FILTER_LINEAR_WITH_MIPMAPS;visible=false
func abre(s:String)->void:
	txt=s;k=.03;alvo=.03;sai=-1;modulate.a=1;visible=true;dica=DICAS[randi()%DICAS.size()];queue_redraw()
func diz(s:String,d:="")->void:
	txt=s;if d!="":dica=d
func fecha()->void:sai=.45
func poe(v:float)->void:alvo=maxf(alvo,v)
func _process(dt:float)->void:
	if not visible:return
	dt=minf(dt,.05);t+=dt;k=lerpf(k,alvo,1.0-exp(-dt*9.0));queue_redraw()
	if sai>=0:sai-=dt;modulate.a=clampf(sai/.45,0,1);if sai<=0:visible=false;sai=-1
func onda(top:float,y0:float,amp:float,des:float,cor:Color)->void:
	var W=ui.LW;var H=ui.LH;var e=ui.esc;var p=PackedVector2Array();var x=-10.0
	while x<=W+10:p.append(Vector2(x,top+y0-amp*sin((x+240-des)*TAU/240.0))*e);x+=8
	p.append(Vector2(W+20,H+10)*e);p.append(Vector2(-10,H+10)*e);draw_colored_polygon(p,cor)
func _draw()->void:
	var W=ui.LW;var H=ui.LH;var e=ui.esc;var b=H<=480;var S=Vector2(W,H)*e;draw_texture_rect(gr,Rect2(Vector2.ZERO,S),false)
	var c=Vector2(W*.58,H*.40)*e;var r=(30.0 if b else 46.0)*e;draw_texture_rect(br,Rect2(c-Vector2.ONE*r*3.4,Vector2.ONE*r*6.8),false);draw_circle(c,r+22*e*(.7 if b else 1.0),Color("fff2c9",.25));draw_circle(c,r,Color("fff2c9"))
	var pe=W<H*1.05;var w=minf(W*.78,H*.52) if pe else minf(minf(W*.84,H*1.2),760);var h=w*(780.0/1552 if pe else 399.0/2495);draw_texture_rect(lg if pe else ll,Rect2(Vector2(W/2-w/2,H*(.06 if b else .09))*e,Vector2(w,h)*e),false)
	var m=H*.54;var bd=maxf(8,W*.05);w=140.0 if b else clampf(W*.26,120,230);h=w*.75;draw_texture_rect(il,Rect2(Vector2(W-bd-w,m-.86*h)*e,Vector2(w,h)*e),false)
	onda(m-20,20,13,fposmod(t/9.0,1)*240,Color("2b9fb0"))
	var x0=maxf(10,W*.05);var lx=W-x0-bd-clampf(W*.34,170,320);w=78.0 if b else clampf(W*.15,74,124);h=w*116.0/124;var a=.5-.5*cos(t/2.6*PI);var an=deg_to_rad(lerpf(-3,3,a));var pv=Vector2(x0+lx*k+w*.5,m-w*.83+h*.9+lerpf(-2,4,a))*e
	draw_set_transform(pv,an);draw_texture_rect(ja,Rect2(Vector2(-w*.5,-h*.9)*e,Vector2(w,h)*e),false);draw_set_transform(Vector2.ZERO)
	onda(m-2,14,10,fposmod(t/6.5,1)*240,Color("17849b"));onda(m+26,14,9,240-fposmod(t/12.0,1)*240,Color("0f6379"))
	w=minf(520,W*.86);var x=W/2-w/2;var y=m+(34.0 if b else 46.0);var s1=15.0 if b else 17.0;var s2=20.0 if b else 24.0
	draw_string(ui.fb,Vector2(x,y+s2*.85)*e,txt,0,-1,int(s1*e),Color("fdf3e0"));var n="%d%%"%roundi(k*100);draw_string(ui.ft,Vector2(x+w-ui.ft.get_string_size(n,0,-1,int(s2*e)).x/e,y+s2*.85)*e,n,0,-1,int(s2*e),Color("ffe3ae"))
	y+=s2+(6 if b else 9);h=9.0 if b else 12.0;ui.caixa(self,Rect2(x,y,w,h),Color("062835",.4),h/2);ui.caixa(self,Rect2(x,y,maxf(h,w*k),h),Color("f5b861"),h/2)
	y+=h+(9 if b else 16);var sz=int((14.0 if b else 15.5)*e);for l in ui.quebra(ui.fr,dica,sz/e,w):draw_string(ui.fr,Vector2(x,y+13)*e,l,HORIZONTAL_ALIGNMENT_CENTER,w*e,sz,Color("fdf3e0"));y+=sz/e*1.4
