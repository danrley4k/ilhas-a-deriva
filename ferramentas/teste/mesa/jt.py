import sys
from PIL import Image
p,cs,o,k=sys.argv[1:5];k=float(k);n=int(sys.argv[5]) if len(sys.argv)>5 else 99
l=[Image.open(f'/home/claude/fotos/{p}{c}.png').convert('RGB') for c in cs.split(',')];l=[i.resize((int(i.width*k),int(i.height*k))) for i in l]
r=[l[i:i+n] for i in range(0,len(l),n)];W=max(sum(i.width+6 for i in q) for q in r);H=sum(max(i.height for i in q)+6 for q in r);im=Image.new('RGB',(W,H));y=0
for q in r:
    x=0
    for i in q:im.paste(i,(x,y));x+=i.width+6
    y+=max(i.height for i in q)+6
im.save('/home/claude/fotos/'+o+'.png');print(im.size)
