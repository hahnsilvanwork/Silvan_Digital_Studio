"""Gegenstaende von oben, freigestellt mit echtem Schatten und Glanz: Handy und Karten fuer die Fotos.
   python oben.py handy name=bild.png ... | karte name=kunst:round|sq:rand ...   CM = 150 px"""
import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from iphone import *
CM=150; OUT=B+'/out/oben/'; os.makedirs(OUT,exist_ok=True)
art=sys.argv[1]; jobs=[a.split('=',1) for a in sys.argv[2:]]
w,h=(12.6,20) if art.startswith('handy') else (12,12)
sc=reset(int(w*CM),int(h*CM),int(os.environ.get('Q','140')),film=True); world('photo_studio_loft_hall.hdr',.55,225)
area((-46,52,84),(0,0,0),34,118000,'#fffaf3')
z=-1.275 if art=='handy' else 0
if art!='handyfrei':
    bpy.ops.mesh.primitive_plane_add(size=300); g=bpy.context.object; g.is_shadow_catcher=True; g.location.z=z; g.data.materials.append(mat('g','#cdbfa8',.8))
D=95.; cam=camera((0,0,D),(0,0,0),100); cam.rotation_euler=(0,0,0); cam.data.sensor_fit='HORIZONTAL'; cam.data.sensor_width=36; cam.data.lens=36*D/w; cam.data.clip_end=500
def tafel(x,y,rz,k=1.0,w=110,h=60):
    m=mat('tafel','#000000'); b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); b.inputs['Emission Color'].default_value=(1,1,1,1); b.inputs['Emission Strength'].default_value=k
    bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(w,h,1); o.location=(x,y,18); o.rotation_euler=(math.radians(90),0,math.radians(rz)); o.data.materials.append(m); o.visible_camera=False; o.visible_diffuse=False; o.visible_shadow=False; return o
if art.startswith('handy'):
    for x,y,r,k in ((-60,0,90,1.5),(60,0,90,1.0),(0,60,0,1.6),(0,-60,0,1.0)): tafel(x,y,r,k)
    p=iphone(jobs[0][1],emit=.97,colour='#a6c1e8'); t=next(n for n in bpy.data.objects[p['screen']].data.materials[0].node_tree.nodes if n.type=='TEX_IMAGE')
    for n,f in jobs: t.image=bpy.data.images.load(f); render(OUT+n+'.png'); print('OK',n,flush=True)
else:
    # Druck unter einer klaren, leicht gewoelbten Schicht; ein Fenster spiegelt sich schraeg darin
    m=mat('fenster','#000000'); b=next(n for n in m.node_tree.nodes if n.type=='BSDF_PRINCIPLED'); nt=m.node_tree
    tc=nt.nodes.new('ShaderNodeTexCoord'); gr=nt.nodes.new('ShaderNodeTexGradient'); gr.gradient_type='QUADRATIC_SPHERE'; mp=nt.nodes.new('ShaderNodeMapping'); mp.inputs['Location'].default_value=(-.5,-.5,0); mp.vector_type='POINT'; nt.links.new(tc.outputs['UV'],mp.inputs[0]); sc2=nt.nodes.new('ShaderNodeVectorMath'); sc2.operation='SCALE'; sc2.inputs['Scale'].default_value=2.0; nt.links.new(mp.outputs[0],sc2.inputs[0]); nt.links.new(sc2.outputs[0],gr.inputs[0]); mu=nt.nodes.new('ShaderNodeMath'); mu.operation='MULTIPLY'; mu.inputs[1].default_value=4.2; nt.links.new(gr.outputs[1],mu.inputs[0]); b.inputs['Emission Color'].default_value=(1,1,1,1); nt.links.new(mu.outputs[0],b.inputs['Emission Strength'])
    for x,wd in ((-9.4,7.5),(-1.2,3.2)):
        bpy.ops.mesh.primitive_plane_add(size=1); o=bpy.context.object; o.scale=(wd,46,1); o.location=(x-3.2,x*-.62+3,D+6); o.rotation_euler[2]=math.radians(-32); o.data.materials.append(m); o.visible_camera=False; o.visible_diffuse=False; o.visible_shadow=False
    for x,y,r,k in ((-60,0,90,1.6),(60,0,90,.5),(0,60,0,1.8),(0,-60,0,.4)): tafel(x,y,r,k)
    for n,f in jobs:
        kunst,form,rand=f.split(':'); S=8.0; r=S*.075; sh='round' if form=='round' else 'sq'
        k=plate('kern',sh,S-.1,S-.1,.22,r,mat('druck',image=ART+kunst+'.png',rough=.5),mat('rand',rand,.35,coat=.4),.03)
        klar=mat('klar','#ffffff',.035,trans=1,ior=1.46); d=plate('harz',sh,S,S,.13,r+.02,klar,klar,.075); d.location.z=.205; d.visible_shadow=False
        render(OUT+n+'.png'); print('OK',n,flush=True)
        for o in (k,d): bpy.data.objects.remove(o)
