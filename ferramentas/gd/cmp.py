from PIL import Image
import sys
a=Image.open(sys.argv[1]).convert('RGB');b=Image.open(sys.argv[2]).convert('RGB')
for n,p in dict(ceu=(600,40),ceu2=(600,220),ceu3=(300,120),nuvem=(80,170),mar1=(100,320),mar2=(60,350),mar3=(200,390),mar4=(480,385),ilha=(420,307),grama=(150,1150),areia=(330,900),areia2=(400,640),pedra=(90,475),folha=(450,190)).items():
    f=lambda i:tuple(round(sum(c)/81) for c in zip(*[i.getpixel((p[0]+x,p[1]+y)) for x in range(-4,5) for y in range(-4,5)]))
    print(n,f(a),f(b))
