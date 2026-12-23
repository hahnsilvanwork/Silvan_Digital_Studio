import sys,os; sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from lib import *
import stills as st
Q=int(os.environ.get('Q','64')); K=float(os.environ.get('K','.5')); st.Q=Q; st.K=K
def hero(l):
    st.base(2000,1700,win=(8,6),scale=46,az=140,el=38); g=laptop(ART+'w-spurwerk-1440.png',112,1.05); g.location=(-1,6,0); g.rotation_euler[2]=math.radians(-13)
    c=card(f'spurwerk-{l}','sq','#f5821f'); c.location=(17.5,-8.5,0); c.rotation_euler[2]=math.radians(-20)
    camera((5,-74,40),(3.6,1.4,6.6),62,3.2,(3,-4,4))
def web(l):
    st.base(1600,1200,win=(6,4),scale=46); g=laptop(ART+'w-cafe-1440.png',110,1.05); g.location=(-3,6,0); g.rotation_euler[2]=math.radians(9)
    p=phone(ART+'w-cafe-390.png',1.05); p.location=(18.6,-7.5,.85); p.rotation_euler[2]=math.radians(-12)
    camera((0,-78,44),(2.4,2.4,7.4),62,3.2,(0,-3,4))
def google(l): 
    st.base(1600,1200,win=(3,1)); p=phone(ART+f's-profil-{l}.png',1.05); p.location=(0,0,.85); p.rotation_euler[2]=math.radians(14); cup(12.6,7.2,-150); camera((0,-34,40),(.6,.6,.4),86,2.8,(0,-1,1))
def top(l):
    st.base(1800,1500,win=(2,3),scale=30,tex='oak_veneer_01'); camera((0,-.01,80),(0,0,0),60)
def nfc(l):
    P=st.put; st.base(2000,1700,win=(4,4),scale=38)
    P(stand('black'),-7.4,5.2,15); P(card(f'vogel-{l}','round','#f2f2f0'),-3.6,-6.6,6); P(card(f'spurwerk-{l}','sq','#f5821f'),4.6,3.4,-9); P(card(f'lumiere-{l}','round','#5a1b2a'),6.2,-6.8,-5); P(card(f'wlan-{l}','round','#cfdde5'),12.8,11.6,-14)
    camera((0,-52,44),(.9,.4,2.6),66,3.4,(0,-3,1))
def dorf(l):
    st.base(1800,1200,win=(6,4),scale=46); g=laptop(ART+'w-dorf-1440.png',110,1.05); g.location=(-4,6,0); g.rotation_euler[2]=math.radians(7)
    p=phone(ART+'w-dorf-390.png',1.05); p.location=(18.4,-3.5,.85); p.rotation_euler[2]=math.radians(-10)
    camera((0,-82,46),(1.6,1.8,7),60,3.2,(0,-3,4))
def rival(l):
    st.base(1800,1200,win=(3,1),tex='walnut_veneer',tile=50,bright=1.3,sat=.7)
    for i,x,r in ((1,-4.6,9),(2,4.6,-3)): p=phone(ART+f'w-rival-{i}.png',1.05); p.location=(x,0 if i==1 else -1.2,.85); p.rotation_euler[2]=math.radians(r)
    camera((0,-32,44),(0,-.6,.4),84,2.8,(0,-1,1))
def auto(l):
    st.base(1600,1200,win=(3,1)); p=phone(ART+f's-auto-{l}.png',1.05); p.location=(0,-1.6,.85); p.rotation_euler[2]=math.radians(-12); cup(-12.8,7.6,30); camera((0,-34,40),(-.6,1.6,.4),86,2.8,(0,-1,1))
if __name__=='__main__':
    for n in sys.argv[1:]:
        for l in os.environ.get('L','de').split(','): globals()[n](l); render(B+f'/out/{n}-{l}.png'); print('OK',n,l,flush=True)
