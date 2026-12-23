# uso: contacto.py salida ancho columnas img...
import sys
from PIL import Image
o,w,c,*f=sys.argv[1:];w=int(w);c=int(c)
im=[Image.open(x).convert('RGB') for x in f]; im=[a.resize((w,int(a.height*w/a.width))) for a in im]; h=max(a.height for a in im)
S=Image.new('RGB',(w*c,h*-(-len(im)//c)),'#444')
for i,a in enumerate(im): S.paste(a,(i%c*w,i//c*h))
S.save(o)
