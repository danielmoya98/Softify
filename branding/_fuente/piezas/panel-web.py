# Pantalla del panel de ejemplo que se ve en la laptop del hero (escena "hero").
import sys,os; os.chdir(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,'..')
from geometria import *
def L(fn,h):
    b,W,H=fn(SENAL,VOLTIO); return f'<svg viewBox="0 0 {n(W)} {n(H)}" style="height:{h}px;width:{h*W/H:.1f}px">{b}</svg>'
bar=[22,18,30,26,41,38,52,47,60,55,78,100]
ch=[('Carla M.','Envío porfa','00:47',1),('Luis Q.','¿Atienden el domingo?','00:31',0),('Ana R.','Pago confirmado','00:12',1),('Marco T.','Quiero 2 docenas','23:58',0),('Rosa V.','¿Tienen de vainilla?','23:40',0)]
h=f'''<!doctype html><meta charset="utf-8"><link rel="stylesheet" href="../../03-sistema-de-diseno/componentes.css"><style>
*{{box-sizing:border-box;margin:0}}body{{width:1600px;height:1000px;background:#07090a;color:#f2f5f0;display:grid;grid-template-columns:430px 1fr;font-size:23px;overflow:hidden}}
aside{{border-right:2px solid #1b2124;padding:38px 0}}.lo{{padding:0 36px 34px}}.c{{padding:23px 36px;display:grid;grid-template-columns:1fr auto;gap:4px;border-top:2px solid #14191c}}.c.on{{background:#1b2124;border-left:7px solid #cf0}}.c span{{color:#8e9a9b}}
main{{padding:40px 46px;display:grid;grid-template-rows:auto auto 1fr;gap:28px;background:radial-gradient(900px 600px at 80% 20%,rgb(204 255 0/.16),transparent)}}
.top{{display:flex;justify-content:space-between;align-items:end}}.d{{font-family:"Softify Display";font-size:92px;line-height:1}}.k{{display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:22px}}.k div{{background:#12171a;padding:26px 28px;border:2px solid #1f272b}}.k .l{{background:#cf0;color:#07090a;border-color:#cf0}}.k b{{display:block;font:400 56px/1.1 "Softify Display";margin-top:10px}}
.g{{background:#0d1113;border:2px solid #1f272b;padding:28px;display:flex;flex-direction:column}}.b{{flex:1;display:flex;align-items:flex-end;gap:18px;margin-top:20px}}.b i{{flex:1;background:#343d41}}.b i:last-child{{background:#cf0}}</style>
<aside><div class="lo">{L(horizontal,40)}</div>{"".join(f'<div class="c {"on" if i==0 else ""}"><b>{a}</b><span>{t}</span><span style="{"color:#cf0" if v else ""}">{m}</span></div>' for i,(a,m,t,v) in enumerate(ch))}</aside>
<main><div class="top"><div><span style="color:#8e9a9b">Tienda cerrada, bot atendiendo</span><div class="d">00:47</div></div><span style="color:#8e9a9b">Datos de ejemplo</span></div>
<div class="k"><div class="l">Cobrado con QR hoy<b><span style="font:600 34px 'Archivo Softify'">Bs</span> 9.640</b></div><div>Pedidos<b>128</b></div><div>Sin responder<b>0</b></div></div>
<div class="g">Pedidos por hora<div class="b">{"".join(f'<i style="height:{x}%"></i>' for x in bar)}</div></div></main>'''
open('panel-web.html','w',encoding='utf-8').write(h)
