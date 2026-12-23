import bpy, bmesh, math, os
from mathutils import Vector, Euler
B=os.path.dirname(os.path.abspath(__file__)); TEX=B+'/tex/'; ART=B+'/art/'
def reset(w,h,samples=256,film=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    sc=bpy.context.scene; sc.render.engine='CYCLES'
    p=bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type='OPTIX'; p.get_devices()
    for d in p.devices: d.use=d.type=='OPTIX'
    c=sc.cycles; c.device='GPU'; c.samples=samples; c.use_adaptive_sampling=True; c.adaptive_threshold=.012; c.use_denoising=True; c.denoiser='OPENIMAGEDENOISE'
    try: c.denoising_use_gpu=True
    except Exception: pass
    c.max_bounces=8; c.sample_clamp_indirect=6; c.caustics_reflective=False; c.caustics_refractive=False
    sc.render.resolution_x=w; sc.render.resolution_y=h; sc.render.film_transparent=film
    sc.render.use_persistent_data=True
    sc.view_settings.view_transform='Khronos PBR Neutral'
    sc.render.image_settings.file_format='PNG'
    return sc
def world(hdr,strength=.6,rot=0,colour=None):
    w=bpy.data.worlds.new('w'); bpy.context.scene.world=w; w.use_nodes=True; n=w.node_tree.nodes; l=w.node_tree.links
    bg=n.get('Background') or n.new('ShaderNodeBackground')
    out=n.get('World Output') or n.new('ShaderNodeOutputWorld'); l.new(bg.outputs[0],out.inputs[0])
    if colour: bg.inputs[0].default_value=(*colour,1)
    else:
        e=n.new('ShaderNodeTexEnvironment'); e.image=bpy.data.images.load(TEX+hdr); m=n.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value[2]=math.radians(rot); t=n.new('ShaderNodeTexCoord')
        l.new(t.outputs['Generated'],m.inputs[0]); l.new(m.outputs[0],e.inputs[0]); l.new(e.outputs[0],bg.inputs[0])
    bg.inputs[1].default_value=strength
def lin(h):
    h=h.lstrip('#'); f=lambda v:(v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4)
    return tuple(f(int(h[i:i+2],16)/255) for i in (0,2,4))
def mat(name,colour='#888888',rough=.4,metal=0,coat=0,trans=0,ior=1.5,image=None,emit=0,bump=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value=(*lin(colour),1); b.inputs['Roughness'].default_value=rough; b.inputs['Metallic'].default_value=metal
    b.inputs['Coat Weight'].default_value=coat; b.inputs['Coat Roughness'].default_value=.06; b.inputs['Transmission Weight'].default_value=trans; b.inputs['IOR'].default_value=ior
    if image:
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(image,check_existing=True); t.extension='EXTEND'; t.interpolation='Cubic'
        uv=nt.nodes.new('ShaderNodeUVMap'); uv.uv_map='UV'; nt.links.new(uv.outputs[0],t.inputs[0])
        if emit:
            b.inputs['Base Color'].default_value=(0,0,0,1); nt.links.new(t.outputs[0],b.inputs['Emission Color']); b.inputs['Emission Strength'].default_value=emit
        else: nt.links.new(t.outputs[0],b.inputs['Base Color'])
    if bump:
        nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=bump; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.05; nt.links.new(nz.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal'])
    return m
def outline(shape,w,h,r,seg=96):
    if shape=='round': return [(math.cos(a)*w/2,math.sin(a)*w/2) for a in [i/ (seg*2)*2*math.pi for i in range(seg*2)]]
    pts=[]
    for cx,cy,a0 in ((w/2-r,h/2-r,0),(-w/2+r,h/2-r,90),(-w/2+r,-h/2+r,180),(w/2-r,-h/2+r,270)):
        for i in range(17):
            a=math.radians(a0+i*90/16); pts.append((cx+math.cos(a)*r,cy+math.sin(a)*r))
    return pts
def plate(name,shape,w,h,t,r,top,side,bevel=.04,cuts=None,warp=None,parent=None):
    """Flat body: z 0..t, printed side up, UV over the whole face."""
    bm=bmesh.new(); vs=[bm.verts.new((x,y,0)) for x,y in outline(shape,w,h,r)]; f=bm.faces.new(vs)
    ex=bmesh.ops.extrude_face_region(bm,geom=[f]); bmesh.ops.translate(bm,verts=[v for v in ex['geom'] if isinstance(v,bmesh.types.BMVert)],vec=(0,0,t))
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    if bevel:
        e=[e for e in bm.edges if abs(e.verts[0].co.z-e.verts[1].co.z)<1e-6]
        bmesh.ops.bevel(bm,geom=e,offset=bevel,segments=4,profile=.5,affect='EDGES')
    for y in cuts or []: bmesh.ops.bisect_plane(bm,geom=bm.verts[:]+bm.edges[:]+bm.faces[:],plane_co=(0,y,0),plane_no=(0,1,0))
    uv=bm.loops.layers.uv.new('UV'); bm.normal_update()
    for fc in bm.faces:
        fc.material_index=0 if fc.normal.z>.95 and (warp is None or fc.calc_center_median().y>warp['from']) else 1; fc.smooth=True
        for lp in fc.loops:
            c=lp.vert.co; lp[uv].uv=((c.x/w+.5),((c.y-(warp['uv0'] if warp else -h/2))/(warp['uvh'] if warp else h)))
    if warp:
        for v in bm.verts: v.co=warp['f'](v.co)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(top); me.materials.append(side)
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o)
    if not warp:
        for p in me.polygons: p.use_smooth=True
    try: me.set_sharp_from_angle(angle=math.radians(32))
    except Exception: pass
    if parent: o.parent=parent
    return o
def card(art,shape='round',edge='#141519',size=8,t=.3,rough=.42):
    return plate('card','round' if shape=='round' else 'sq',size,size,t,size*.09,mat('print',image=ART+art+'.png',rough=rough,coat=.35),mat('edge',edge,.3,coat=.4))
def stand(colour):
    W,H,FT,T=7.6,12.75,4.9,.3; r=.42; th=math.radians(104); L=r*th
    def f(c):
        s,wd=c.y,T-c.z  # printed side is the outside of the bend
        if s<0: P,tg=(-s,0),(-1,0)
        elif s<L: a=s/r; P,tg=(-r*math.sin(a),r-r*math.cos(a)),(-math.cos(a),math.sin(a))
        else:
            a=th; q=s-L; tg=(-math.cos(a),math.sin(a)); P=(-r*math.sin(a)+tg[0]*q,r-r*math.cos(a)+tg[1]*q)
        n=(-tg[1],tg[0]); k=T-wd
        return Vector((c.x,P[0]+n[0]*k,P[1]+n[1]*k+T))
    full=FT+H; shift=(H-FT)/2
    edge='#f2f2f2' if colour=='white' else '#17161a'
    top=mat('stand-'+colour,image=ART+f'stand-{colour}.png',rough=.25,coat=.5); side=mat('standside',edge,.2,coat=.5)
    w={'from':L*.8,'uv0':0,'uvh':H,'f':f}
    bmcuts=[0]+[L*i/12 for i in range(1,13)]
    o=plate_shift('stand',W,full,T,.55,top,side,shift,bmcuts,w); return o
def plate_shift(name,w,h,t,r,top,side,shift,cuts,warp):
    global outline; base=outline
    def moved(*a,**k): return [(x,y+shift) for x,y in base('sq',w,h,r)]
    outline=moved
    try: return plate(name,'sq',w,h,t,r,top,side,.04,cuts,warp)
    finally: outline=base
def phone(screen,emit=1.0):
    e=bpy.data.objects.new('phone',None); bpy.context.scene.collection.objects.link(e)
    W,H,T,r=7.2,14.9,.8,1.25
    metal=mat('titan','#3b3d42',.28,1); glass=mat('glass','#030405',.04,coat=1)
    b=plate('body','sq',W,H,T,r,glass,metal,.13,parent=e); b.location.z=-T
    s=plate('screen','sq',W-.42,H-.42,.012,r-.2,mat('scr',image=screen,emit=emit,rough=.08,coat=0),glass,0,parent=e); s.location.z=.002
    i=plate('island','sq',2.0,.56,.006,.279,mat('isl','#000000',.1),glass,0,parent=e); i.location=(0,H/2-.75,.018)
    e['screen']=s.name; return e
def lathe(profile,m,seg=96):
    bm=bmesh.new(); rings=[]
    for r,z in profile: rings.append([bm.verts.new((math.cos(i/seg*2*math.pi)*r,math.sin(i/seg*2*math.pi)*r,z)) for i in range(seg)])
    for a,b in zip(rings,rings[1:]):
        for i in range(seg): bm.faces.new((a[i],a[(i+1)%seg],b[(i+1)%seg],b[i])).smooth=True
    bmesh.ops.remove_doubles(bm,verts=bm.verts,dist=1e-4); bmesh.ops.recalc_face_normals(bm,faces=bm.faces)
    me=bpy.data.meshes.new('l'); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new('l',me); bpy.context.scene.collection.objects.link(o)
    sm=o.modifiers.new('s','SUBSURF'); sm.levels=sm.render_levels=2; return o
def cup(x,y,rot=0,colour='#f4f2ee'):
    c=mat('ceramic',colour,.18,coat=.6); g=bpy.data.objects.new('cup',None); bpy.context.scene.collection.objects.link(g)
    sa=lathe([(0,.12),(2.4,.12),(2.6,.1),(2.7,0),(3.1,0),(3.4,.1),(6.0,.75),(7.1,1.0),(7.15,1.1),(7.0,1.14),(5.8,.92),(3.4,.36),(0,.34)],c)
    cu=lathe([(0,.42),(2.2,.42),(2.4,.5),(3.3,1.5),(4.0,3.2),(4.3,5.2),(4.32,5.45),(4.2,5.5),(4.06,5.4),(3.8,3.4),(3.1,1.8),(2.0,.95),(0,.9)],c)
    co=lathe([(0,4.62),(3.0,4.62),(3.9,4.62),(4.02,4.7)],mat('coffee','#4a2410',.12,coat=.5))
    cv=bpy.data.curves.new('h','CURVE'); cv.dimensions='3D'; cv.bevel_depth=.36; cv.bevel_resolution=8; sp=cv.splines.new('BEZIER'); sp.bezier_points.add(3)
    for p,(px,pz) in zip(sp.bezier_points,((4.0,4.5),(6.0,4.55),(6.1,2.6),(3.5,1.95))): p.co=(px,0,pz); p.handle_left_type=p.handle_right_type='AUTO'
    h=bpy.data.objects.new('h',cv); bpy.context.scene.collection.objects.link(h); cv.materials.append(c)
    for o in (sa,cu,co,h): o.parent=g
    g.location=(x,y,0); g.rotation_euler[2]=math.radians(rot); return g
def table(tex,size=1400,tile=62,rot=0,bright=1.0,sat=1.0):
    bpy.ops.mesh.primitive_plane_add(size=size); o=bpy.context.object; m=bpy.data.materials.new('table'); m.use_nodes=True; nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    tc=nt.nodes.new('ShaderNodeTexCoord'); mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(1/tile,)*3; mp.inputs['Rotation'].default_value[2]=math.radians(rot); nt.links.new(tc.outputs['Object'],mp.inputs[0])
    def img(s,nc):
        t=nt.nodes.new('ShaderNodeTexImage'); t.image=bpy.data.images.load(TEX+tex+'_'+s+'.jpg'); t.interpolation='Cubic'
        if nc: t.image.colorspace_settings.name='Non-Color'
        nt.links.new(mp.outputs[0],t.inputs[0]); return t
    hs=nt.nodes.new('ShaderNodeHueSaturation'); hs.inputs['Saturation'].default_value=sat; hs.inputs['Value'].default_value=bright
    nt.links.new(img('diff',0).outputs[0],hs.inputs['Color']); nt.links.new(hs.outputs[0],b.inputs['Base Color'])
    nt.links.new(img('rough',1).outputs[0],b.inputs['Roughness'])
    nm=nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value=.6; nt.links.new(img('nor',1).outputs[0],nm.inputs['Color']); nt.links.new(nm.outputs[0],b.inputs['Normal'])
    o.data.materials.append(m); return o
def area(loc,target,size,power,colour='#ffffff',sy=None):
    l=bpy.data.lights.new('a','AREA'); l.energy=power; l.size=size; l.color=lin(colour)
    if sy: l.shape='RECTANGLE'; l.size_y=sy
    o=bpy.data.objects.new('a',l); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); return o
def sun(az,el,strength,angle=2.0,colour='#fff1de'):
    l=bpy.data.lights.new('s','SUN'); l.energy=strength; l.angle=math.radians(angle); l.color=lin(colour); o=bpy.data.objects.new('s',l)
    d=Vector((math.cos(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(az))*math.cos(math.radians(el)),math.sin(math.radians(el)))); o.rotation_euler=(-d).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); return d
def camera(loc,target,lens=70,fstop=None,focus=None):
    c=bpy.data.cameras.new('c'); c.lens=lens; c.clip_end=2000; o=bpy.data.objects.new('c',c); o.location=loc; o.rotation_euler=(Vector(target)-Vector(loc)).to_track_quat('-Z','Y').to_euler(); bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera=o
    if fstop: c.dof.use_dof=True; c.dof.aperture_fstop=fstop; c.dof.focus_distance=(Vector(focus or target)-Vector(loc)).length
    return o
def window_shadow(d,centre,scale=26,dist=140,w=2,h=2,bar=.09):
    """Window frame between sun and table: soft bars of shade on the wood."""
    m=mat('g','#000000'); q=d.to_track_quat('Z','Y'); g=bpy.data.objects.new('gobo',None); bpy.context.scene.collection.objects.link(g); g.location=Vector(centre)+d*dist; g.rotation_mode='QUATERNION'; g.rotation_quaternion=q
    def bx(x,y,sx,sy):
        bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(sx,sy,1); o.location=(x,y,0); o.parent=g; o.data.materials.append(m); o.visible_camera=False; o.visible_glossy=False; o.visible_diffuse=False
    W,H=w*scale,h*scale
    for i in range(w+1): bx(-W/2+i*scale,0,scale*bar,H)
    for i in range(h+1): bx(0,-H/2+i*scale,W,scale*bar)
    for s in (-1,1): bx(s*(W/2+300),0,600,1400); bx(0,s*(H/2+300),W+40,600)
    return g
def render(path): bpy.context.scene.render.filepath=path; bpy.ops.render.render(write_still=True)
def laptop(screen,open_deg=108,emit=1.0,body='#b9bcc1'):
    """14-inch notebook: base with keys and trackpad, thin lid with a real page on the display."""
    g=bpy.data.objects.new('laptop',None); bpy.context.scene.collection.objects.link(g)
    alu=mat('alu',body,.34,1,bump=900); dark=mat('well','#1b1c1f',.5); key=mat('key','#17181a',.42)
    W,D,T=31.2,21.8,1.0
    b=plate('base','sq',W,D,T,1.0,alu,alu,.16,parent=g)
    w=plate('well','sq',27.2,10.6,.02,.35,dark,dark,0,parent=g); w.location=(0,3.9,T-.012)
    kh=.14; rows=[(14,1.62,.95),(14,1.62,1.62),(13,1.62,1.62),(12,1.62,1.62),(11,1.62,1.62)]
    y=8.55
    for r,(n,kw,kd) in enumerate(rows):
        y-=kd/2+(.14 if r else 0); tot=26.7; edge=(tot-(n*kw+(n-1)*.2))/2
        xs=[]
        if r==0 or r==1: kw=(tot-(n-1)*.2)/n; xs=[(-tot/2+kw/2+i*(kw+.2),kw) for i in range(n)]
        else:
            inner=n-2; side=(tot-inner*kw-(n-1)*.2)/2; x=-tot/2
            for i in range(n):
                ww=side if i in (0,n-1) else kw; xs.append((x+ww/2,ww)); x+=ww+.2
        for x,ww in xs: k=plate('k','sq',ww,kd,kh,.16,key,key,.03,parent=g); k.location=(x,y,T-.01)
        y-=kd/2
    y-=.14+.81; x=-13.35
    for ww in (1.62,1.62,1.62,2.1,9.0,2.1,1.62,1.62,1.62,1.6): k=plate('k','sq',ww,1.62,kh,.16,key,key,.03,parent=g); k.location=(x+ww/2,y,T-.01); x+=ww+.2
    pad=plate('pad','sq',12.4,7.4,.012,.4,mat('padm','#adb0b5',.3,1),alu,0,parent=g); pad.location=(0,-6.2,T-.004)
    lid=bpy.data.objects.new('lid',None); bpy.context.scene.collection.objects.link(lid); lid.parent=g; lid.location=(0,D/2-.25,T+.05); lid.rotation_euler[0]=math.radians(180-open_deg)*-1+math.radians(180)
    LH=21.0
    p=plate('lidp','sq',W,LH,.5,1.0,mat('bez','#060708',.12,coat=.6),alu,.1,parent=lid); p.location=(0,LH/2,-.5)
    s=plate('disp','sq',30.2,18.875,.012,.45,mat('disp',image=screen,emit=emit,rough=.12),mat('x','#000000'),0,parent=lid); s.location=(0,LH/2+.35,.002)
    lid.rotation_euler[0]=math.radians(open_deg)
    return g
