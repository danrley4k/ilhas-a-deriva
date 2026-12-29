import sys
from PIL import Image
a=[Image.open(f).convert('RGB') for f in sys.argv[2:]];h=min(i.height for i in a);a=[i.resize((i.width*h//i.height,h)) for i in a]
w=Image.new('RGB',(sum(i.width for i in a),h));x=0
for i in a:w.paste(i,(x,0));x+=i.width
w.save(sys.argv[1])
