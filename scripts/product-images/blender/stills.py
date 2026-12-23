import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from iphone import *
OUT=B+'/out/'; Q=int(os.environ.get('Q','64')); K=float(os.environ.get('K','.5')); only=[]
def put(o,x,y,rz=0,z=.0): o.location=(x,y,z); o.rotation_euler[2]=math.radians(rz); return o
def base(w,h,tex='oak_veneer_01',tile=44,rot=90,bright=1.45,sat=.62,az=128,el=42,sun_s=3.3,env=.8,win=(2,2),gob=True,scale=34):
    reset(int(w*K),int(h*K),Q); world('photo_studio_loft_hall.hdr',env,40); table(tex,tile=tile,rot=rot,bright=bright,sat=sat)
    d=sun(az,el,sun_s,1.8)
    if gob: window_shadow(d,(*win,0),scale)
def karte(art,shape='round',edge='#141519',S=8.0):
    # bedruckter Kern unter klarer, gewoelbter Schicht
    e=bpy.data.objects.new('karte',None); bpy.context.scene.collection.objects.link(e); r=S*.075; sh='round' if shape=='round' else 'sq'
    plate('kern',sh,S-.1,S-.1,.22,r,mat('druck',image=ART+art+'.png',rough=.45),mat('rand',edge,.35,coat=.4),.03,parent=e)
    k=mat('klar','#ffffff',.1,trans=1,ior=1.3); d=plate('harz',sh,S,S,.12,r+.02,k,k,.07,parent=e); d.location.z=.205; d.visible_shadow=False; return e
def ph(screen,x,y,z,rx,rz,ry=0,em=1.0):
    p=iphone(ART+f's-{screen}.png',em,colour='#b0c7e8',gloss=.07); p.location=(x,y,z); p.rotation_euler=(math.radians(rx),math.radians(ry),math.radians(rz)); return p
def set_start(l): base(1600,1200); put(stand('white'),-4.6,2.2,13); put(karte(f'plain-black-{l}'),5.0,-1.2,-8); camera((0,-52,36),(-.1,1.0,4.7),79,2.8,(1,-2,3))
def set_logo(l): base(1600,1200); put(stand('black'),-6.6,2.6,14); put(karte(f'holzraing-{l}','sq','#1b2022'),2.4,-3.4,6); put(karte(f'holzraing-{l}','sq','#1b2022'),9.2,5.4,-10); camera((0,-52,36),(.7,1.2,4.3),76,2.8,(1,-2,2))
def set_plus(l): base(1600,1200); put(stand('white'),-10.2,3.4,16); put(karte(f'lumiereg-{l}',edge='#5a1b2a'),-2.0,-4.6,5); put(karte(f'lumiereg-{l}',edge='#5a1b2a'),1.2,6.2,-6); ph(f'lumiere-{l}',10.0,.4,1.29,0,-9); camera((0,-52,42),(0,1.2,2.6),71,3.2,(0,-3,1))
def range_(l): base(1600,1200); put(stand('black'),-9.6,4.2,16); put(card(f'vogel-{l}',edge='#f2f2f0'),-1.4,-3.8,4); put(card(f'spurwerk-{l}','sq',edge='#f5821f'),6.6,4.8,-10); put(card(f'lumiere-{l}',edge='#5a1b2a'),8.6,-5.4,8); camera((0,-52,42),(-.4,.8,2.4),72,3.4,(0,-2,1))
def tap(l): # service picture: phone held over a card, seen close
    base(1600,1200,win=(4,2)); put(card(f'logo-black-{l}'),-3.4,-.6,8); ph(f'review-{l}',5.4,.6,3.2,14,-16,-10); camera((-1,-40,34),(.9,-.2,1.2),72,2.4,(-2,-3,1))
def one(art,shape,edge,cam=(0,-26,37),t=(0,.1,.2),lens=122,**k):
    base(1200,1200,**k); put(card(art,shape,edge),0,0,k.get('turn',7) if False else 7); camera(cam,t,lens,2.0,(0,-2.5,.3))
def d_vogel(l): one(f'vogel-{l}','round','#f4f4f2',tex='oak_veneer_01'); cup(8.6,8.2,-140)
def d_lumiere(l): one(f'lumiere-{l}','round','#5a1b2a',tex='oak_veneer_01',bright=1.9,sat=.2,win=(4,-3))
def d_spurwerk(l): one(f'spurwerk-{l}','sq','#f5821f',tex='wood_table_001',tile=50,bright=1.1,sat=.8,win=(-4,3))
def d_holzrain(l): one(f'holzrain-{l}','sq','#22282a',tex='walnut_veneer',tile=50,bright=1.5,sat=.85)
def d_wlan(l): one(f'wlan-{l}','round','#cfdde5',tex='oak_veneer_01',win=(5,4))
def d_insta(l): one(f'insta-{l}','sq','#ecccc7',tex='walnut_veneer',tile=50,bright=2.3,sat=.5,win=(-3,-3))
if __name__=="__main__":
  jobs=dict(set_start=set_start,set_logo=set_logo,set_plus=set_plus,range=range_,tap=tap,d_vogel=d_vogel,d_lumiere=d_lumiere,d_spurwerk=d_spurwerk,d_holzrain=d_holzrain,d_wlan=d_wlan,d_insta=d_insta)
  only=sys.argv[1:]
  L=os.environ.get('L','de').split(',')
  for n,f in jobs.items():
      if only and n not in only: continue
      for l in L: f(l); render(OUT+f'{n}-{l}.png'); print('OK',n,l,flush=True)
