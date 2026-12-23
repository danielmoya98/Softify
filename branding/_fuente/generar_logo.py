import os
from geometria import *
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','02-logo','svg')
def w(p,s):
    p=os.path.join(R,p); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(s)
COL={'color':(SENAL,VOLTIO),'blanco':(SENAL,SENAL),'negro':(VACIO,VACIO),'voltio':(VOLTIO,VOLTIO)}
for i,(name,fn) in enumerate((('horizontal',horizontal),('vertical',vertical),('simbolo',solo_simbolo),('wordmark',solo_word),('con-eslogan',eslogan)),1):
    for c,(a,b) in COL.items():
        body,W,H=fn(a,b); w(f'0{i}-{name}/softify-{name}-{c}.svg',svg(W,H,body))
# lineal
ln=''.join(f'<path d="{d(p,1,4,4)}" fill="none" stroke="{c}" stroke-width="2" stroke-linejoin="miter"/>' for p,c in ((MARCO,SENAL),(MARCO2,SENAL),(NUCLEO,VOLTIO)))
w('03-simbolo/softify-simbolo-lineal.svg',svg(128,128,ln))
w('03-simbolo/softify-simbolo-lineal-negro.svg',svg(128,128,ln.replace(SENAL,VACIO).replace(VOLTIO,VACIO)))
# app icon
def app(bg,c1,c2,shape):
    s=512; r={'cuadrado':'','redondeado':' rx="116"'}[shape]
    return svg(s,s,f'<rect width="512" height="512"{r} fill="{bg}"/>'+simbolo(300/120,106,106,c1,c2))
for nme,a in {'vacio':(VACIO,SENAL,VOLTIO),'voltio':(VOLTIO,VACIO,VACIO),'claro':(SENAL,VACIO,VACIO)}.items():
    for sh in ('cuadrado','redondeado'): w(f'06-app-icon/softify-app-{nme}-{sh}.svg',app(*a,sh))
w('07-favicon/favicon.svg',svg(32,32,f'<rect width="32" height="32" rx="7" fill="{VACIO}"/>'+simbolo(22/120,5,5,SENAL,VOLTIO)))
w('07-favicon/favicon-adaptable.svg',svg(120,120,f'<style>.m{{fill:{VACIO}}}@media (prefers-color-scheme:dark){{.m{{fill:{SENAL}}}.n{{fill:{VOLTIO}}}}}</style><path class="m" d="{d(MARCO)}{d(MARCO2)}"/><path class="m n" d="{d(NUCLEO)}"/>'))
# sello octogonal
oc=[(75,2),(245,2),(318,75),(318,245),(245,318),(75,318),(2,245),(2,75)]
for c,(a,b) in COL.items():
    u=.15
    f=lambda t,yy: path(texto(t,u,160-texto(t,u,0,0,34)[2]/2,yy,34)[0],a)
    w(f'08-sello/softify-sello-{c}.svg',svg(320,320,f'<path d="{d(oc)}" fill="none" stroke="{a}" stroke-width="3"/>'+simbolo(1.2,88,88,a,b)+f("SOFTWARE QUE",38)+f("NO DUERME",267)))
# construccion
g=''.join(f'<path d="M{i*16} 0V480M0 {i*16}H480" stroke="{TITANIO}" stroke-width=".5" opacity="{.55 if i%5==0 else .2}"/>' for i in range(31))
gd=''.join(f'<path d="{x}" stroke="{ION}" stroke-width="1" stroke-dasharray="5 4" opacity=".9"/>' for x in ('M112 0L0 112','M480 0L368 112','M480 368L368 480','M112 368L0 480','M0 176L304 480','M176 0L480 304'))
cs=''.join(f'<path d="{d(p,4)}" fill="{c}" fill-opacity=".16" stroke="{c}" stroke-width="2.5"/>' for p,c in ((MARCO,SENAL),(MARCO2,SENAL),(NUCLEO,VOLTIO)))
w('09-construccion/softify-simbolo-construccion.svg',svg(480,480,g+gd+cs))
S=os.path.join(R,'..','..','03-sistema-de-diseno')
def w2(p,s):
    p=os.path.join(S,p); os.makedirs(os.path.dirname(p),exist_ok=True); open(p,'w',encoding='utf-8').write(s)
# iconos 24x24: trazo 2, chaflan 45, un unico nucleo relleno
IC={
'bot':('M4 9l3-3h13v11l-3 3H4zM12 6V2',[(8,11,3,3),(13,11,3,3)]),
'chat':('M3 7l4-4h14v11l-4 4h-6l-5 4v-4H3z',[(10,8,4,4)]),
'cobro-qr':('M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6M7 7h3v3H7zM14 14h3v3h-3zM7 14h3v3H7z',[(14,7,3,3)]),
'web':('M2 7l4-4h16v14l-4 4H2zM2 9h20',[(6,13,4,4)]),
'app-movil':('M6 5l3-3h9v17l-3 3H6zM11 18.5h2',[(10,8,4,4)]),
'pos':('M4 3h12l4 4v7H4zM2 18h20v3H2zM8 14v4M16 14v4',[(8,7,4,3)]),
'integracion':('M3 3h6v6H3zM15 15h6v6h-6zM9 6h6l3 3v6M15 18H9l-3-3V9',[(10,10,4,4)]),
'nube':('M6 19l-4-4v-3l4-4h1l4-4h4l4 4v2l3 3v3l-3 3z',[(10,11,4,4)]),
'codigo':('M8 5l-6 7 6 7M16 5l6 7-6 7',[(10,10,4,4)]),
'seguridad':('M4 5l8-3 8 3v9l-8 8-8-8z',[(10,9,4,4)]),
'panel':('M3 3v18h18M8 17v-5M13 17V8',[(16,4,4,13)]),
'agenda':('M3 7l3-3h15v14l-3 3H3zM3 10h18M8 2v4M16 2v4',[(13,13,4,4)]),
'despliegue':('M12 3l7 7M12 3l-7 7M12 3v11M3 16v5h18v-5',[(10,16,4,3)]),
'soporte':('M3 13V8l5-5h8l5 5v5M3 13h4v6H5l-2-2zM21 13h-4v6h2l2-2z',[(10,17,4,4)]),
'inventario':('M3 7l5-4h13v14l-5 4H3zM3 7h13v14M16 7l5-4',[(7,12,5,4)]),
'tiempo':('M8 2h8l6 6v8l-6 6H8l-6-6V8zM12 7v5h5',[(10,10,4,4)]),
}
for k,(p,cs_) in IC.items():
    for v,(a,b) in {'':( 'currentColor',VOLTIO),'-mono':('currentColor','currentColor')}.items():
        w2(f'iconos/{"mono" if v else "color"}/{k}.svg',f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none"><path d="{p}" stroke="{a}" stroke-width="2" stroke-linejoin="miter"/>'+''.join(f'<rect x="{x}" y="{y}" width="{W}" height="{H}" fill="{b}"/>' for x,y,W,H in cs_)+'</svg>\n')
# patrones
import random; random.seed(7)
b=''.join(simbolo(.4,16+80*(i%4),16+80*(i//4),BLINDAJE,VOLTIO if i in(6,) else BLINDAJE) for i in range(16))
w2('patrones/patron-simbolos.svg',svg(320,320,b,VACIO))
px=''.join(f'<rect x="{x*40}" y="{y*40}" width="40" height="40" fill="{SENAL}" opacity="{o}"/>' for x in range(16) for y in range(16) for o in [random.choice([0]*7+[.03,.05,.08])] if o)
w2('patrones/patron-pixeles-voltio.svg',svg(640,640,px+f'<rect x="440" y="200" width="40" height="40" fill="{VOLTIO}"/>',VACIO))
w2('patrones/patron-pixeles.svg',svg(640,640,px,VACIO))
br=''
for i in range(6):
    for j in range(6):
        x,y=20+i*60,20+j*60
        br+=f'<path d="M{x} {y+16}V{y+6}L{x+6} {y}H{x+16}M{x+32} {y+16}V{y+26}L{x+26} {y+32}H{x+16}" fill="none" stroke="{BLINDAJE}" stroke-width="3"/>'
        if (i,j) in((1,1),(4,2),(2,4)): br+=f'<rect x="{x+11}" y="{y+11}" width="10" height="10" fill="{VOLTIO}"/>'
w2('patrones/patron-marcos.svg',svg(364,364,br,VACIO))
dg=''.join(f'<path d="M{x} 0h28L{x-292} 320h-28z" fill="{VACIO}"/>' for x in range(0,720,80))
w2('patrones/patron-diagonal-voltio.svg',svg(320,320,dg,VOLTIO))
