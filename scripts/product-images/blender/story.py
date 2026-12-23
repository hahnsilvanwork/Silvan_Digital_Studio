import sys,os,json; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from iphone import *
from bpy_extras.object_utils import world_to_camera_view as wcv
l=sys.argv[1]; frames=sys.argv[2]; size=int(sys.argv[3]); q=int(sys.argv[4]); out=sys.argv[5]; os.makedirs(out,exist_ok=True)
N=36
sc=reset(size,size,q,film=True); world('photo_studio_loft_hall.hdr',.75,40)
area((-16,10,30),(0,0,0),16,5200,'#ffffff'); area((20,-14,24),(0,0,2),14,1500,'#e8f0ff').data.use_shadow=False
bpy.ops.mesh.primitive_plane_add(size=400); g=bpy.context.object; g.is_shadow_catcher=True; g.data.materials.append(mat('g','#e9eef5',.9))
def grp(n): e=bpy.data.objects.new(n,None); bpy.context.scene.collection.objects.link(e); return e
root=grp('root'); L={k:grp(k) for k in ('back','inlay','print','cover')}
for o in L.values(): o.parent=root
dark=mat('back','#1c1d22',.35,coat=.3)
plate('b','round',8,8,.1,1,dark,dark,.03,parent=L['back'])
film=mat('film','#dfe9f4',.12,trans=.86); plate('f','round',7.8,7.8,.03,1,film,film,0,parent=L['inlay'])
cop=mat('cop','#e08a4a',.2,1)
def tube(pts,r,flat=1):
    cv=bpy.data.curves.new('t','CURVE'); cv.dimensions='3D'; cv.bevel_depth=r; cv.bevel_resolution=3; sp=cv.splines.new('POLY'); sp.points.add(len(pts)-1)
    for p,c in zip(sp.points,pts): p.co=(*c,1)
    o=bpy.data.objects.new('t',cv); bpy.context.scene.collection.objects.link(o); cv.materials.append(cop); o.parent=L['inlay']; o.scale.z=flat; o.location.z=.045; return o
T=7; st=T*120; pts=[]
for i in range(st+1):
    t=i/st; a=t*T*2*math.pi-math.pi/2; r=3.55*(1-t)+2.2*t; pts.append((math.cos(a)*r,math.sin(a)*r,0))
tube(pts,.052,.6); tube([pts[-1],(0,-1.55,0)],.052,.6); tube([(pts[0][0]+.28,pts[0][1],.09),(.28,-1.55,.09)],.05,.6)
c=plate('chip','sq',.8,.8,.12,.06,mat('ch','#15171c',.25,coat=.4),mat('ch2','#15171c',.3),.02,parent=L['inlay']); c.location=(.1,-1.3,.05)
pd=plate('pad','sq',1.15,1.05,.04,.08,cop,cop,0,parent=L['inlay']); pd.location=(.1,-1.3,.032)
plate('p','round',8,8,.1,1,mat('print',image=ART+f'vogelg-{l}.png',rough=.4,coat=.35),mat('pe','#f0f0ee',.3,coat=.4),.03,parent=L['print'])
gl=mat('cover','#bcd6f3',.05,coat=1); next(n for n in gl.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs['Alpha'].default_value=.3; cov=plate('c','round',8,8,.05,1,gl,gl,.015,parent=L['cover'])
ph=iphone(ART+f'sl-{l}-0.png',colour='#b7cbe8',gloss=.09); scr=bpy.data.objects[ph['screen']].data.materials[0].node_tree; tex=next(n for n in scr.nodes if n.type=='TEX_IMAGE')
imgs=[bpy.data.images.load(ART+f'sl-{l}-{i}.png') for i in range(25)]
cam=camera((0,-46,34),(0,0,0),70)
# x y rz spread | phone x y z rx ry rz | screen | camera distance, target x y z
K=[dict(x=0,y=0,rz=10,o=0, px=26,py=-16,pz=12,prx=20,pry=0,prz=52, s=0, d=27,tx=0,ty=0,tz=.1),
   dict(x=-1.6,y=0,rz=-6,o=1, px=26,py=-16,pz=12,prx=20,pry=0,prz=52, s=0, d=39,tx=.2,ty=0,tz=5.6),
   dict(x=-3.2,y=2.6,rz=8,o=0, px=3.9,py=-2.9,pz=3.1,prx=9,pry=-4,prz=36, s=0, d=42,tx=1.7,ty=-1.1,tz=1.4),
   dict(x=-5.6,y=1.4,rz=4,o=0, px=2.0,py=-.5,pz=8.4,prx=52,pry=0,prz=-10, s=24, d=46,tx=-1.0,ty=0,tz=6.9)]
sm=lambda t:t*t*t*(t*(t*6-15)+10)
dirv=Vector((0,-46,34)).normalized(); lab={}; clear=99
lab_o={}
def pose(f):
    global clear
    i=min(2,f//N); t=(f-i*N)/N; k=sm(t); v={a:K[i][a]*(1-k)+K[i+1][a]*k for a in K[0]}
    if i==1: # card closes first, then the phone comes in from above
        c=sm(min(1,t/.62)); v['o']=1-c; pk=sm(max(0,(t-.22)/.78))
        for a in ('px','py','pz','prx','pry','prz'): v[a]=K[1][a]*(1-pk)+K[2][a]*pk
        v['pz']+=3.2*math.sin(math.pi*pk)
    if i==2: v['pz']+=1.6*math.sin(math.pi*k); v['s']=24*sm(max(0,min(1,(t-.12)/.6)))
    root.location=(v['x'],v['y'],0.012); root.rotation_euler[2]=math.radians(v['rz'])
    o=v['o']; L['back'].location.z=0; L['inlay'].location.z=.07+o*3.9; L['print'].location.z=.105+o*7.7; L['cover'].location.z=.2+o*11.0
    for ob in L['inlay'].children_recursive: ob.hide_render=o<.004
    cov.hide_render=o<.004; next(n for n in gl.node_tree.nodes if n.type=='BSDF_PRINCIPLED').inputs['Alpha'].default_value=.3*sm(min(1,o/.42)); lab_o[f]=o
    ph.location=(v['px'],v['py'],v['pz']); ph.rotation_euler=[math.radians(v[a]) for a in ('prx','pry','prz')]
    tex.image=imgs[round(v['s'])]
    for ob in ph.children_recursive: ob.hide_render=v['px']>24
    tg=Vector((v['tx'],v['ty'],v['tz'])); cam.location=tg+dirv*v['d']; cam.rotation_euler=(-dirv).to_track_quat('-Z','Y').to_euler()
    bpy.context.view_layer.update()
    low=min((ph.matrix_world@Vector((x,y,-1.3))).z for x in (-3.6,3.6) for y in (-7.45,7.45)); top=L['cover'].matrix_world.translation.z+.07
    # overlap in plan view only matters where phone and card share x/y
    near=min(math.hypot(p.x-v['x'],p.y-v['y']) for p in [ph.matrix_world@Vector((a*.36,b*.745,0)) for a in range(-10,11,2) for b in range(-10,11)])
    if near<4.1:
        gap=min(p.z for p in [ph.matrix_world@Vector((a*.36,b*.75,-1.3)) for a in range(-10,11,2) for b in range(-10,11)] if math.hypot(p.x-v['x'],p.y-v['y'])<4.1)-top; clear=min(clear,gap)
        if gap<.25: print('NAH',f,round(gap,2))
    if o>.6:
        r=[]
        for n in ('cover','print','inlay','back'):
            m=L[n].matrix_world; best=max(((wcv(sc,cam,m@Vector((math.cos(a/36*math.pi)*4,math.sin(a/36*math.pi)*4,.05)))) for a in range(72)),key=lambda p:p.x); r.append([round(best.x,4),round(1-best.y,4)])
        lab[f]=r
rng=None if frames=='soft' else range(0,3*N+1) if frames=='all' else [int(x) for x in frames.split(',')]
for f in range(0,3*N+1): pose(f)
print('kleinster Abstand Handy-Karte',round(clear,2),'cm'); json.dump(lab,open(out+'/labels.json','w'))
if rng is None: rng=[f for f,o in lab_o.items() if .003<o<.43]; print('weich',rng)
for f in rng: pose(f); render(f'{out}/f{f:03d}.png')
if frames=='all':
    pt=next(n for n in bpy.data.materials['print'].node_tree.nodes if n.type=='TEX_IMAGE')
    for n in ('menu','book'):
        pt.image=bpy.data.images.load(ART+('vogel' if n=='menu' else 'lumiere')+f'-{l}.png')
        pose(3*N); tex.image=bpy.data.images.load(ART+f's-{n}.png'); render(f'{out}/e-{n}.png')
