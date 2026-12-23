from setz import *
from concurrent.futures import ThreadPoolExecutor as T
R='C:/Users/StartKlar/Documents/Personal Website/public/images/'
def cut(src,x0,y0,x1,ratio,to,width,q=88,im=None,sharp=.25):
    im=cv2.imread(B+src) if im is None else im; H,W=im.shape[:2]; w=int((x1-x0)*W); h=int(w/ratio) if ratio else H-int(y0*H); y=int(y0*H); x=int(x0*W)
    if y+h>H: y=H-h
    assert y>=0 and x+w<=W,(to,w,h,W,H)
    c=im[y:y+h,x:x+w]; width=min(width,w); c=cv2.resize(c,(width,round(width*h/w)),interpolation=cv2.INTER_AREA)
    c=np.clip(c+(c.astype(np.float32)-cv2.GaussianBlur(c,(0,0),.9))*sharp,0,255).astype(np.uint8)
    cv2.imencode('.webp',c,[cv2.IMWRITE_WEBP_QUALITY,q])[1].tofile(R+to+'.webp'); print(to,c.shape[1],c.shape[0])
s=B+'scr/'; f=lambda n:B+'v-'+n+'.png'
J=[('topf','schreinerei','web',2),('kuchen','cafe-notch','websites',2),('hecke','w-dorf-1440','dorf',2),('marmor','rival-1b','rival',7)]
for l in('de','en'): J+=[('hand','s-google-'+l,'google-'+l,0),('weiss','s-google-'+l,'presence-'+l,0),('akazie','s-auto-'+l,'auto-'+l,0)]
import sys
if 'neu' in sys.argv:
    with T(4) as t: list(t.map(lambda j:compose(j[0],s+j[1]+'.png',f(j[2]),width=9999,grow=j[3]),J))
h=cv2.imread(B+'k-hero.png')
jobs=[lambda:cut('v-web.png',.235,.07,1,4/3,'home/service-website',1600),lambda:cut('v-websites.png',.075,0,.935,None,'home/websites',2200),
 lambda:cut('v-dorf.png',.055,0,.955,None,'eigene/dorfkarte-geraete',2200,90),lambda:cut('v-rival.png',.19,.105,.87,1.5,'eigene/rival-geraete',2200,90),
 lambda:cut('',.19,0,.93,1.25,'home/start-de',2400,90,h),lambda:cut('',.19,0,.93,1.25,'home/start-en',2400,90,h),
 lambda:cut('k-tisch.png',0,0,1,4/3,'nfc/tisch',1800,84)]
for l in('de','en'): 
    jobs+=[lambda l=l:cut(f'v-google-{l}.png',.1,.06,.92,None,f'home/google-{l}',2400,90),lambda l=l:cut(f'v-presence-{l}.png',.335,.255,.655,4/3,f'home/service-presence-{l}',1500),
     lambda l=l:cut(f'v-auto-{l}.png',.405,.295,.74,4/3,f'home/service-automation-{l}',1500),lambda l=l:cut(f'k-reviews-{l}.png',0,0,1,4/3,f'home/service-reviews-{l}',1600),
     lambda l=l:cut(f'k-titel-{l}.png',0,0,1,None,f'nfc/titel-{l}',2200,90),lambda l=l:cut(f'k-auswahl-{l}.png',0,0,1,4/3,f'nfc/auswahl-{l}',2200,90)]
    for n in('vogel','lumiere','spurwerk','holzrain','wlan','insta'): jobs.append(lambda l=l,n=n:cut(f'k-{n}-{l}.png',0,0,1,4/3,f'nfc/beispiel-{n}-{l}',1500,86))
with T(6) as t: list(t.map(lambda j:j(),jobs))
