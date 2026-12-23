"""iPhone 18 Pro in Glacier, 150.0 x 71.9 x 8.75 mm (Apple tech specs). Screen side z=0, facing +z."""
from lib import *
W,H,T=7.19,15.0,.875; R=1.36; BZ=.262
def squircle(w,h,r,n=2.45,seg=28):
    k=r*1.14; pts=[]
    for sx,sy,a0 in ((1,1,0),(-1,1,90),(-1,-1,180),(1,-1,270)):
        for i in range(seg+1):
            t=math.radians(a0+i*90/seg); c,s=math.cos(t),math.sin(t)
            pts.append((sx*(w/2-k)+math.copysign(abs(c)**(2/n),c)*k if abs(c)>1e-9 else sx*(w/2-k),sy*(h/2-k)+math.copysign(abs(s)**(2/n),s)*k if abs(s)>1e-9 else sy*(h/2-k)))
    return pts
def loft(name,rings,m,cap0=None,cap1=None,parent=None):
    bm=bmesh.new(); vs=[[bm.verts.new((x,y,z)) for x,y in p] for p,z in rings]; N=len(vs[0])
    for a,b in zip(vs,vs[1:]):
        for i in range(N): bm.faces.new((a[i],a[(i+1)%N],b[(i+1)%N],b[i])).smooth=True
    for c,v in ((cap0,vs[0]),(cap1,vs[-1])):
        if c: bm.faces.new(v)
    bmesh.ops.recalc_face_normals(bm,faces=bm.faces); me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m)
    o=bpy.data.objects.new(name,me); bpy.context.scene.collection.objects.link(o); o.parent=parent; return o
def flat(name,pts,z,m,parent,w=None,h=None):
    bm=bmesh.new(); f=bm.faces.new([bm.verts.new((x,y,0)) for x,y in pts]); bm.normal_update()
    if f.normal.z<0: f.normal_flip()
    if w:
        uv=bm.loops.layers.uv.new('UV')
        for lp in f.loops: lp[uv].uv=(lp.vert.co.x/w+.5,lp.vert.co.y/h+.5)
    me=bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); me.materials.append(m); o=bpy.data.objects.new(name,me); o.location.z=z; bpy.context.scene.collection.objects.link(o); o.parent=parent; return o
def off(d,extra=0): return squircle(W-2*d,H-2*d,R-d)
def alu(name,colour,rough=.36):
    m=mat(name,colour,rough,.82); nt=m.node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED')
    nz=nt.nodes.new('ShaderNodeTexNoise'); nz.inputs['Scale'].default_value=260; bp=nt.nodes.new('ShaderNodeBump'); bp.inputs['Strength'].default_value=.035; nt.links.new(nz.outputs[0],bp.inputs['Height']); nt.links.new(bp.outputs[0],b.inputs['Normal']); return m
def iphone(screen,emit=1.0,colour='#aec4e2',gloss=.05):
    e=bpy.data.objects.new('iphone',None); bpy.context.scene.collection.objects.link(e)
    al=alu('glacier',colour); black=mat('rand','#020203',.06,coat=1)
    prof=[(.105,.0),(.085,-.004)]+[(.085*(1-math.sin(a)),-.004-.10*(1-math.cos(a))) for a in [i/8*math.pi/2 for i in range(1,9)]]
    prof+=[(0,-T+.26)]+[(.26*(1-math.cos(a)),-T+.26-.26*math.sin(a)) for a in [i/10*math.pi/2 for i in range(1,11)]]
    loft('rahmen',[(off(d),z) for d,z in prof],al,cap1=True,parent=e)
    # front glass: black border, softly rounded edge just inside the frame
    loft('glas',[(off(.105),-.01),(off(.108),.004),(off(.118),.010),(off(.135),.012)],black,cap1=True,parent=e)
    s=flat('bild',squircle(W-2*BZ,H-2*BZ,R-BZ+.02),.0135,mat('scr',image=screen,emit=emit,rough=gloss),e,W-2*BZ,H-2*BZ)
    nt=s.data.materials[0].node_tree; b=next(n for n in nt.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Specular IOR Level'].default_value=.5
    isl=flat('insel',squircle(1.59,.6,.263,2.05),.0145,mat('isl','#000000',.12),e); isl.location.y=H/2-.76
    lens=flat('kamera',[(math.cos(a)*.15,math.sin(a)*.15) for a in [i/48*2*math.pi for i in range(48)]],.0150,mat('kam','#070a1c',.04,coat=1),e); lens.location.x=.5; lens.location.y=H/2-.76
    ear=flat('hoerer',squircle(1.5,.045,.02,2),.0130,mat('hor','#15171b',.5),e); ear.location.y=H/2-.150
    # buttons: left action + volume, right side button, flush camera control
    def key(side,y,l,d=.045,w=.27):
        k=plate('taste','sq',l,w,.12,w/2-.002,al,al,.03,parent=e); k.rotation_euler=(math.radians(90),0,math.radians(90 if side>0 else -90)); k.location=(side*(W/2-.12+d),y,-T/2); return k
    key(-1,H/2-3.55,.78); key(-1,H/2-5.05,1.18); key(-1,H/2-6.55,1.18); key(1,H/2-5.75,1.85); key(1,-H/2+4.9,1.75,.004,.3)
    for y in (H/2-1.62,-H/2+1.62): # antenna bands
        for sd in (-1,1):
            a=plate('band','sq',.075,T*.62,.02,.02,mat('ab','#9fb1cb',.6),mat('ab2','#9fb1cb',.6),0,parent=e); a.rotation_euler=(math.radians(90),0,math.radians(90 if sd>0 else -90)); a.location=(sd*(W/2-.0185),y,-T/2)
    # camera plateau on the back
    pw,ph=6.62,3.95; pl=loft('plateau',[([(x,y+H/2-ph/2-.29) for x,y in squircle(pw-2*d,ph-2*d,1.12-d)],z) for d,z in ((-.12,-T+.01),(0,-T-.05),(.03,-T-.13),(.1,-T-.17))],al,cap1=True,parent=e)
    gl=mat('linse','#05060a',.04,coat=1)
    for x,y in ((2.2,H/2-1.32),(2.2,H/2-3.2),(.35,H/2-2.26)):
        r=lathe([(.80,-T-.16),(.80,-T-.36),(.76,-T-.39),(.68,-T-.39)],al); r.location=(x,y,0); r.parent=e
        c=flat('l',[(math.cos(a)*.7,math.sin(a)*.7) for a in [i/64*2*math.pi for i in range(64)]],-T-.38,gl,e); c.location.x=x; c.location.y=y; c.rotation_euler[0]=math.pi
    e['screen']='bild'; return e
if __name__=='__main__':
    import sys
    sc=reset(1500,1500,120); world('photo_studio_loft_hall.hdr',.9,40); area((-16,10,30),(0,0,0),16,5200)
    bpy.ops.mesh.primitive_plane_add(size=300); bpy.context.object.data.materials.append(mat('g','#e6e3de',.8)); bpy.context.object.location.z=-1.27
    p=iphone(ART+'s-review-de.png'); q=iphone(ART+'s-lock-de.png'); p.location.x=-4.6; q.location.x=4.6; q.rotation_euler=(math.radians(28),math.radians(-24),math.radians(14)); q.location.z=5
    r=iphone(ART+'s-lock-de.png'); r.location=(12.5,0,3); r.rotation_euler=(math.radians(-14),math.radians(180+28),0)
    camera((2.6,-8,62),(3.2,0,0),78); render(os.path.dirname(os.path.abspath(__file__))+'/iphone-test.png')
