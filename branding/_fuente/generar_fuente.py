import os,shutil
from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from geometria import *
O=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','04-tipografia'); os.makedirs(O,exist_ok=True)
K=7; SB=TRK*K/2   # altura de mayuscula 700
def area(p): return sum(p[i][0]*p[(i+1)%len(p)][1]-p[(i+1)%len(p)][0]*p[i][1] for i in range(len(p)))
def draw(g):
    pen=TTGlyphPen(None); w,f,h=g
    for ps,sg in ((f,-1),(h,1)):
        for p in ps:
            q=[(round(x*K+SB),round((100-y)*K)) for x,y in p]
            if area(q)*sg<0: q=q[::-1]
            pen.moveTo(q[0]); [pen.lineTo(a) for a in q[1:]]; pen.closePath()
    return pen.glyph(),round(w*K+2*SB)
names={};cmap={};gl={'.notdef':draw((60,[box(0,0,60,100)],[box(14,14,32,72)])),'space':(TTGlyphPen(None).glyph(),44*K)}
cmap[32]=cmap[160]='space'
for ch,g in G.items():
    nm=f'uni{ord(ch):04X}'; gl[nm]=draw(g); cmap[ord(ch)]=nm
for ch in 'ABCDEFGHJKLMNOPQRSTUVWXYZÁÉÍÓÚÑÜ': cmap[ord(ch.lower())]=cmap[ord(ch)]
cmap[0x2019]=cmap[39]; cmap[0x2013]=f'uni{ord("–"):04X}'
fb=FontBuilder(1000,isTTF=True); fb.setupGlyphOrder(list(gl)); fb.setupCharacterMap(cmap)
fb.setupGlyf({k:v[0] for k,v in gl.items()})
gt=fb.font['glyf']; fb.setupHorizontalMetrics({k:(v[1],getattr(gt[k],'xMin',0) or 0) for k,v in gl.items()})
fb.setupHorizontalHeader(ascent=950,descent=-250)
fb.setupNameTable({'familyName':'Softify Display','styleName':'Regular','uniqueFontIdentifier':'SoftifyDisplay-1.0','fullName':'Softify Display','psName':'SoftifyDisplay-Regular','version':'Version 1.000','copyright':'Softify'})
fb.setupOS2(sTypoAscender=950,sTypoDescender=-250,usWinAscent=950,usWinDescent=250,sCapHeight=700,sxHeight=700,usWeightClass=700,fsType=0); fb.setupPost()
fea="feature kern {\n"+"".join(f"pos uni{ord(a):04X} uni{ord(b):04X} {v*K};\n" for (a,b),v in KERN.items())+"} kern;"
fb.addOpenTypeFeatures(fea)
fb.save(f'{O}/SoftifyDisplay-Regular.ttf'); fb.font.flavor='woff'; fb.font.save(f'{O}/SoftifyDisplay-Regular.woff')
A='../../node_modules/@fontsource-variable/archivo'
A=os.path.join(os.path.dirname(os.path.abspath(__file__)),A)
shutil.copy(A+'/files/archivo-latin-wdth-normal.woff2',O+'/Archivo-Variable-latin.woff2'); shutil.copy(A+'/LICENSE',O+'/Archivo-LICENCIA-OFL.txt')
shutil.copy('C:/Windows/Fonts/CascadiaMono.ttf',O+'/CascadiaMono-Variable.ttf')
