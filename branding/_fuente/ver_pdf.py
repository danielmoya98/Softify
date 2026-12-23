import pymupdf,sys
from PIL import Image
d=pymupdf.open('../05-brandbook/Softify-Manual-de-Marca.pdf'); print(len(d),d[0].rect)
a,b=int(sys.argv[1]),int(sys.argv[2]); w=int(sys.argv[4]) if len(sys.argv)>4 else 800; h=int(w*9/16); c=2
S=Image.new('RGB',(w*c+8,(h+8)*-(-(b-a+1)//c)),'#f0f')
for k,i in enumerate(range(a-1,min(b,len(d)))):
    p=d[i].get_pixmap(matrix=pymupdf.Matrix(w/d[i].rect.width,w/d[i].rect.width)); S.paste(Image.frombytes('RGB',(p.width,p.height),p.samples),(k%c*(w+8),k//c*(h+8)))
S.save(sys.argv[3])
