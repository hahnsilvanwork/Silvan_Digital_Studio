import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
sc=reset(1400,1700,200,film=True); world('photo_studio_loft_hall.hdr',.95,40)
area((-26,-16,34),(0,0,5),26,9000,'#fffaf2')
bpy.ops.mesh.primitive_plane_add(size=400); g=bpy.context.object; g.is_shadow_catcher=True; g.data.materials.append(mat('g','#d8c9b4',.8))
o=stand('black'); o.location=(0,0,0); o.rotation_euler[2]=math.radians(-16)
e=math.radians(15); d=95; camera((0,-d*math.cos(e),5.4+d*math.sin(e)),(0,0,5.4),190); render(B+'/out/steller.png')
