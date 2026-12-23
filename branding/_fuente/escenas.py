"""blender -b --factory-startup -P escenas.py -- <escena> <porcentaje> <muestras>"""
import bpy,sys,os,math
from mathutils import Vector
H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H)
from geometria import *
name,pct,smp=sys.argv[sys.argv.index('--')+1:][:3]
for o in list(bpy.data.objects): bpy.data.objects.remove(o)
sc=bpy.context.scene
def lin(h):
    c=[int(h[i:i+2],16)/255 for i in (1,3,5)]; return tuple(v/12.92 if v<.04045 else ((v+.055)/1.055)**2.4 for v in c)+(1,)
def mat(nm,col,rough=.5,metal=0,em=0,bump=0,coat=0,scale=30):
    m=bpy.data.materials.new(nm); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; N=m.node_tree
    b.inputs['Base Color'].default_value=lin(col); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat
    if em: b.inputs['Emission Color'].default_value=lin(col); b.inputs['Emission Strength'].default_value=em; b.inputs['Base Color'].default_value=(0,0,0,1)
    if bump:
        t=N.nodes.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value=scale; t.inputs['Detail'].default_value=8
        co=N.nodes.new('ShaderNodeTexCoord'); N.links.new(co.outputs['Object'],t.inputs['Vector'])
        k=N.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value=bump; k.inputs['Distance'].default_value=.02
        N.links.new(t.outputs['Fac'],k.inputs['Height']); N.links.new(k.outputs['Normal'],b.inputs['Normal'])
    return m
def imgmat(f,em=0,rough=.5,coat=0):
    m=mat(f,'#000000',rough,coat=coat); N=m.node_tree; b=N.nodes['Principled BSDF']; t=N.nodes.new('ShaderNodeTexImage')
    t.image=bpy.data.images.load(os.path.join(H,'piezas',f+'.png')); t.extension='EXTEND'
    if em: N.links.new(t.outputs['Color'],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=em
    else: N.links.new(t.outputs['Color'],b.inputs['Base Color'])
    return m
def add(o,m,loc=(0,0,0),rot=(0,0,0),par=None):
    sc.collection.objects.link(o); o.location=loc; o.rotation_euler=[math.radians(a) for a in rot]
    if m: o.data.materials.append(m)
    if par: o.parent=par
    return o
def empty(loc=(0,0,0),rot=(0,0,0),par=None):
    o=bpy.data.objects.new('e',None); return add(o,None,loc,rot,par)
def polys(ps,m,s=1,ex=.1,bev=.01,cx=0,cy=0,**k):
    """poligonos y-abajo -> curva 2D extruida, plano XY"""
    c=bpy.data.curves.new('p','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=ex; c.bevel_depth=bev; c.bevel_resolution=2
    for p in ps:
        sp=c.splines.new('POLY'); sp.points.add(len(p)-1); sp.use_cyclic_u=True
        for q,(x,y) in zip(sp.points,p): q.co=((x-cx)*s,-(y-cy)*s,0,1)
    return add(bpy.data.objects.new('p',c),m,**k)
def simb(m1,m2,size=1,ex=.1,bev=.008,**k):
    e=empty(**k); s=size/120
    polys([MARCO],m1,s,ex,bev,60,60,par=e); polys([MARCO2],m1,s,ex,bev,60,60,par=e); polys([NUCLEO],m2,s,ex,bev,60,60,par=e); return e
def logo_h(m1,m2,w=4,ex=.05,bev=.006,**k):
    e=empty(**k); s=w/797; T=140/120; cx,cy=398,70
    t=lambda p,sc_=1,x=0,y=0:[(a*sc_+x,b*sc_+y) for a,b in p]
    for p,m in ((MARCO,m1),(MARCO2,m1),(NUCLEO,m2)): polys([t(p,T)],m,s,ex,bev,cx,cy,par=e)
    x=170;pv=None
    for ch in 'SOFTiFY':
        x+=KERN.get((pv,ch),0); gw,f,h=G[ch]
        for i,p in enumerate(f): polys([t(p,1,x,20)]+([t(q,1,x,20) for q in h] if i==0 else []),m2 if ch=='i' and i==0 else m1,s,ex,bev,cx,cy,par=e)
        x+=gw+TRK; pv=ch
    return e
def rbox(w,h,t,r,m,bev=.02,seg=8,**k):
    c=bpy.data.curves.new('r','CURVE'); c.dimensions='2D'; c.fill_mode='BOTH'; c.extrude=t/2-bev; c.bevel_depth=bev; c.bevel_resolution=3
    pts=[]
    w-=2*bev; h-=2*bev; r=max(r-bev,.001)
    for qx,qy,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg); pts.append((qx*(w/2-r)+r*math.cos(a),qy*(h/2-r)+r*math.sin(a)))
    sp=c.splines.new('POLY'); sp.points.add(len(pts)-1); sp.use_cyclic_u=True
    for q,p in zip(sp.points,pts): q.co=(p[0],p[1],0,1)
    return add(bpy.data.objects.new('r',c),m,**k)
def rplane(w,h,r,m,seg=10,**k):
    pts=[]
    for qx,qy,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(seg+1):
            a=math.radians(a0+90*i/seg); pts.append((qx*(w/2-r)+r*math.cos(a),qy*(h/2-r)+r*math.sin(a),0))
    me=bpy.data.meshes.new('q'); me.from_pydata(pts,[],[list(range(len(pts)))]); uv=me.uv_layers.new()
    for l in me.loops: v=me.vertices[l.vertex_index].co; uv.data[l.index].uv=(v.x/w+.5,v.y/h+.5)
    return add(bpy.data.objects.new('q',me),m,**k)
def area(loc,tgt,size,p,col='#FFFFFF',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=p; l.color=lin(col)[:3]; l.size=size
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=add(bpy.data.objects.new('a',l),None,loc); o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); o.visible_camera=False; return o
def cam(loc,tgt,f=50,fs=0,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=f; o=add(bpy.data.objects.new('c',c),None,loc); o.rotation_euler=(Vector(tgt)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); sc.camera=o
    if fs: c.dof.use_dof=True; c.dof.aperture_fstop=fs; c.dof.focus_distance=(Vector(focus or tgt)-Vector(loc)).length
def floor(m,z=0,s=40): return rplane(s,s,.01,m,seg=1,loc=(0,0,z))
def world(v,col='#9FB0B5'):
    w=bpy.data.worlds.new('w'); sc.world=w; w.use_nodes=True; b=w.node_tree.nodes['Background']; b.inputs[0].default_value=lin(col); b.inputs[1].default_value=v
def phone(tex,**k):
    e=empty(**k); rbox(.80,1.67,.085,.12,METAL,.02,par=e); rplane(.775,1.645,.108,mat('n','#000000',.12),loc=(0,0,.0432),par=e)
    rplane(.74,1.61,.095,imgmat(tex,1.0,.15),loc=(0,0,.0438),par=e); rbox(.2,.052,.002,.026,mat('i','#000000',.2),.0005,loc=(0,.735,.0445),par=e)
    rbox(.02,.2,.03,.008,METAL,.004,loc=(.402,.3,0),par=e); return e
METAL=mat('metal','#3A4044',.32,1); NEGRO=mat('negro','#0B0D0F',.38); LIMA=mat('lima',VOLTIO,em=1); LIMAP=mat('limap',VOLTIO,.45); BLANCO=mat('bl',SENAL,.45); TITAN=mat('ti','#B9C2C2',.28,1)
PISO=mat('piso','#0A0C0D',.28,bump=.12,scale=6); world(.03)
def e_simbolo():
    floor(PISO); simb(TITAN,LIMA,2.4,.26,.02,loc=(0,0,1.24),rot=(90,0,0))
    l=area((0,-1.1,1.24),(0,-3,.3),.5,35,VOLTIO); l2=area((0,1.0,1.24),(0,3,.6),.6,90,VOLTIO)
    area((-4,-3,4),(0,0,1.2),2,260,'#DDE8FF'); area((2.6,2.6,3.6),(0,0,1.5),.8,45,'#FFFFFF',2); area((-1.5,-5,3.4),(0,0,1.2),3,150,'#E8F0FF'); area((0,5,1),(0,8,2),4,200,VOLTIO)
    rplane(40,20,.01,mat('pared','#0B0D0E',.7,bump=.1,scale=3),seg=1,loc=(0,8,5),rot=(90,0,0)); cam((-3.4,-7.0,1.75),(0,0,1.16),48)
def e_tarjetas():
    floor(mat('mesa','#15191B',.55,bump=.25,scale=40)); f,d=imgmat('tarjeta-frente',0,.62),imgmat('tarjeta-dorso',0,.62)
    def card(tex,edge,loc,rot,par=None):
        e=empty(loc,rot,par); rbox(1.75,1,.028,.012,edge,.003,par=e); rplane(1.742,.992,.012,tex,loc=(0,0,.0146),par=e)
    import random; random.seed(3)
    for i in range(13): card(f,LIMAP,(-1.0+random.uniform(-.012,.012),.1+random.uniform(-.012,.012),.015+i*.0285),(0,0,14+random.uniform(-.8,.8)))
    for i in range(6): card(d,NEGRO,(.95+random.uniform(-.01,.01),-.12+random.uniform(-.01,.01),.015+i*.0285),(0,0,14+random.uniform(-.8,.8)))
    card(f,LIMAP,(.62,1.02,.2),(0,-7,14)) if 0 else None
    area((-3,3.5,3.2),(0,0,0),1.2,150,'#FFFFFF',3); area((3,2.5,2.2),(.3,0,0),1,60,'#E8F0FF'); area((0,-4,3.4),(0,0,0),3,130)
    cam((-.4,-4.3,3.75),(-.02,.02,.1),48,5,(0,-.1,.2))
def e_laptop(tex='landing-hero',giro=-24,web=False):
    floor(PISO); e=empty((0,0,0),(0,0,giro)); rbox(3.2,2.2,.09,.12,METAL,.02,loc=(0,0,.06),par=e)
    kb=mat('kb','#050607',.5); ky=mat('ky','#121517',.45)
    rplane(2.86,1.08,.03,kb,loc=(0,.38,.1056),par=e); rplane(1.1,.68,.03,mat('tp','#2E3437',.3,.9),loc=(0,-.62,.1056),par=e)
    for r in range(6):
        n_=14; w=2.82/n_
        if r==5: L_=[(-1.41+w*i+w/2,w) for i in (0,1,2,3)]+[(0-.02,w*5)]+[(-1.41+w*i+w/2,w) for i in (10,11,12,13)]
        else: L_=[(-1.41+w*i+w/2,w) for i in range(n_)]
        for x,ww in L_: rbox(ww-.024,.15,.016,.018,ky,.003,3,loc=(x,.84-r*.176,.112),par=e)
    h=empty((0,1.08,.1),(104-0,0,0),e)  # tapa
    rbox(3.2,2.1,.05,.12,METAL,.012,loc=(0,1.05,-.03),par=h); rplane(3.15,2.05,.1,mat('bz','#000000',.15),loc=(0,1.05,-.0035),par=h); rplane(3.04,1.9,.05,imgmat(tex,1.0,.2),loc=(0,1.06,-.0025),par=h)
    area((.3,.4,1.6),(-.2,-1,.1),1.6,14,VOLTIO); area((-4,2,3.5),(0,0,.6),1.5,170,'#DDE8FF',3); area((4,-1,3),(0,0,.4),1.5,110); area((-1.5,-4,3.5),(0,-.6,0),2.5,45,'#E8F0FF'); area((0,5,.5),(0,9,2),4,130,VOLTIO)
    rplane(40,20,.01,mat('pared','#0B0D0E',.7,bump=.1,scale=3),seg=1,loc=(0,9,5),rot=(90,0,0)); cam((-1.0,-6.5,2.55),(.0,.3,.86),46)
    if web: cam((0,-6.6,2.0),(0,.35,1.02),50); area((-2.6,2.6,.9),(-1,6,1.6),1.4,150,VOLTIO); area((2.6,2.6,.9),(1,6,1.6),1.4,150,VOLTIO)
def e_hero(): e_laptop('panel-web',-9,True)
def e_telefonos():
    rplane(40,20,.01,mat('pared','#0D1011',.6,bump=.1,scale=3),seg=1,loc=(0,2.2,0),rot=(90,0,0))
    phone('movil-chat',loc=(-1.12,0,-.05),rot=(84,-12,22)); phone('movil-landing',loc=(.02,.25,.06),rot=(88,8,-6)); phone('movil-panel',loc=(1.16,0,-.1),rot=(86,14,-26))
    area((0,1.5,-.2),(0,3,-.2),.8,42,VOLTIO); area((-3,-2,3),(0,0,0),1.4,120,'#DDE8FF',2.5); area((3.2,-1,1),(0,0,0),.6,70,'#FFFFFF',3); cam((0,-6.5,.1),(0,0,-.03),62)
def e_letrero():
    rplane(30,16,.01,mat('horm','#3A3F41',.85,bump=.5,scale=5),seg=1,loc=(0,0,3),rot=(90,0,0)); floor(mat('suelo','#101314',.22,bump=.15,scale=4),z=-.4)
    logo_h(BLANCO,LIMA,4.6,.07,.006,loc=(0,-.24,2.15),rot=(90,0,0)); logo_h(mat('halo','#FFFFFF',em=5),mat('haloL',VOLTIO,em=9),4.56,.008,.0,loc=(0,-.1,2.15),rot=(90,0,0))
    area((-1.5,-5,5),(0,0,2.1),2,210,'#EEF3FF'); area((4,-2,.4),(1,0,1.5),1.5,18,VOLTIO); cam((-1.7,-6.9,1.6),(.02,0,1.98),44)
def e_valla():
    import random; random.seed(11); floor(mat('calle','#0B0D0E',.16,bump=.3,scale=3),s=80)
    rbox(7.5,3.4,.3,.03,NEGRO,.02,loc=(0,0,4.6),rot=(90,0,0)); rplane(7.2,3.2,.01,imgmat('valla',1.15),seg=1,loc=(0,-.16,4.6),rot=(90,0,0))
    for x in (-2.4,2.4): rbox(.28,3.2,.28,.02,METAL,.02,loc=(x,.1,1.5),rot=(90,0,0))
    ed=mat('ed','#14181A',.8); v1=mat('v','#FFD9A0',em=.55); v2=mat('v2','#BFD4FF',em=.3)
    for i in range(16):
        x=-24+i*3.2+random.uniform(-.6,.6); hh=random.uniform(3.5,11); y=13+random.uniform(0,7); rbox(2.7,hh,2.7,.02,ed,.01,2,loc=(x,y,hh/2),rot=(90,0,0))
        for _ in range(9): rplane(.26,.34,.01,random.choice((v1,v2)),seg=1,loc=(x+random.choice((-.9,-.45,0,.45,.9)),y-1.37,random.uniform(.8,hh-.6)//.62*.62+.4),rot=(90,0,0))
    area((0,-1.5,4.4),(0,-5,0),6,120,VOLTIO,2); area((-8,-6,8),(0,0,3),3,500,'#A9BEFF'); world(.05,'#5B77A8'); cam((-3.9,-11.2,1.35),(.1,0,3.55),38)
def e_kit():
    floor(mat('mesa','#171B1D',.6,bump=.25,scale=40)); 
    # cuaderno
    e=empty((-1.25,.35,0),(0,0,12)); rbox(1.75,2.4,.16,.06,NEGRO,.02,loc=(0,0,.08),par=e); simb(LIMAP,LIMAP,.95,.004,.001,loc=(0,.1,.162),par=e); rbox(.05,2.41,.166,.01,LIMAP,.003,loc=(.7,0,.0815),par=e)
    # membrete
    e2=empty((.62,.5,0),(0,0,-8)); rplane(1.75,2.475,.01,imgmat('membrete',0,.7),seg=1,loc=(0,0,.012),par=e2)
    # credencial
    e3=empty((2.35,-.05,.02),(0,0,10)); rbox(1.0,1.56,.03,.05,NEGRO,.008,loc=(0,0,.02),par=e3); rplane(.98,1.54,.045,imgmat('credencial',0,.6),loc=(0,0,.0365),par=e3)
    rbox(.14,2.2,.015,.005,LIMAP,.003,loc=(-.05,1.78,.045),rot=(0,0,4),par=e3); rbox(.1,.2,.04,.02,METAL,.01,loc=(0,.75,.05),par=e3)
    # taza
    def cil(prof,m,loc):
        me=bpy.data.meshes.new('t'); S_=72; vs=[(r*math.cos(2*math.pi*i/S_),r*math.sin(2*math.pi*i/S_),z) for r,z in prof for i in range(S_)]
        fs=[(a*S_+i,a*S_+(i+1)%S_,(a+1)*S_+(i+1)%S_,(a+1)*S_+i) for a in range(len(prof)-1) for i in range(S_)]; me.from_pydata(vs,[],fs); [setattr(q,'use_smooth',True) for q in me.polygons]; me.set_sharp_from_angle(angle=.7); return add(bpy.data.objects.new('t',me),m,loc)
    c=(.35,-1.35,0); cil([(0,0),(.36,0),(.38,.02),(.38,.86),(.37,.88)],NEGRO,c); cil([(.37,.88),(.35,.88),(.34,.86),(.34,.05),(0,.05)],LIMAP,c); cil([(0,.7),(.341,.7)],mat('cafe','#1A0D06',.08),c)
    bpy.ops.mesh.primitive_torus_add(major_radius=.22,minor_radius=.045,major_segments=48,location=(c[0]+.42,c[1]+.08,.45),rotation=(math.pi/2,0,.18)); bpy.context.object.data.materials.append(NEGRO); [setattr(q,'use_smooth',True) for q in bpy.context.object.data.polygons]
    phone('movil-chat',loc=(-1.0,-1.55,.05),rot=(0,0,78))
    area((-4,4,4.5),(0,0,0),1.6,330,'#FFFFFF',4); area((4,3,3),(.5,0,0),1.2,90,'#E8F0FF'); area((0,-5,5),(0,0,0),3,80); cam((.45,-4.6,6.1),(.45,-.12,.1),46)
globals()['e_'+name]()
r=sc.render; r.engine='CYCLES'; r.resolution_x,r.resolution_y,r.resolution_percentage=1920,1080,int(pct); c=sc.cycles; c.device='CPU'; c.samples=int(smp); c.use_adaptive_sampling=True; c.adaptive_threshold=.03; c.use_denoising=True; c.max_bounces=5; c.caustics_reflective=False; c.caustics_refractive=False; c.sample_clamp_indirect=4
r.threads_mode='FIXED'; r.threads=3
sc.view_settings.view_transform='Standard'; r.filepath=os.path.join(H,'render',name+'.png'); bpy.ops.render.render(write_still=True)
