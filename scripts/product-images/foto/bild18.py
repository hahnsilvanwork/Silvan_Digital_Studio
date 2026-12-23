"""Runde 4: iPhone 18 Pro (Glacier) und Karten aus dem 3D-Programm auf die echten Fotos legen.  python bild18.py [teil ...]"""
from karten import *
t=open(B+'fertig.py',encoding='utf8').read(); exec(t[t.index('R='):t.index('s=B+')])
O=B+'../blender/out/oben/'; OCM=150
def fl(im): return im.astype(np.float32)
def lade(name):
    s=fl(cv2.imread(O+name+'.png',-1)); h,w=s.shape[:2]
    if name.split('-')[0] in ('review','auto','menu','rival','google'):
        # Schwarz der Kamerainsel ist der Nullpunkt, helles Weiss bleibt knapp unter 255
        y=int(h/2-(15/2-.76)*OCM); sw=np.median(s[y-15:y+15,w//2-90:w//2+20,:3],axis=(0,1)); f=s[...,:3]; f=np.clip((f-sw*.92)/(242-sw*.92),0,None)*250; s[...,:3]=np.clip(f,0,255)
    yy,xx=np.mgrid[0:h,0:w].astype(np.float32); f=np.clip(np.minimum.reduce([xx,w-1-xx,yy,h-1-yy])/110,0,1); s[...,3]=np.where(s[...,3]>250,s[...,3],s[...,3]*f*f*(3-2*f)); return s
def auf(im,name,cx,cy,cm=1.0,rot=0,schatten=.62,ton=(1,1,1),k=CM):
    """Freigestelltes Bild auf ein von oben fotografiertes Bild; cx,cy als Anteil, cm=Groessenfaktor"""
    s=lade(name)
    f=k/OCM*cm; H,W=im.shape[:2]; h,w=s.shape[:2]
    M=cv2.getRotationMatrix2D((w/2,h/2),rot,f); M[0,2]+=cx*W-w/2; M[1,2]+=cy*H-h/2
    a=s[...,3:]/255; pm=np.dstack([s[...,:3]*a,a])
    n=1.0/f
    if n>1.05: pm=cv2.GaussianBlur(pm,(0,0),.35*n)
    d=cv2.warpAffine(pm,M,(W,H),flags=cv2.INTER_CUBIC); A=np.clip(d[...,3:],0,1); C=d[...,:3]
    # Schatten sind fast schwarz und halbdurchsichtig, das Ding selbst ist deckend
    fest=np.clip((A-.97)/.03,0,1); fest=np.where(A>.97,fest,0)
    kern=cv2.morphologyEx((A[...,0]>.985).astype(np.uint8),cv2.MORPH_OPEN,np.ones((9,9)));_,cc,st,_=cv2.connectedComponentsWithStats(kern); big=(cc==1+int(np.argmax(st[1:,4]))).astype(np.uint8)
    big=cv2.morphologyEx(big,cv2.MORPH_CLOSE,np.ones((15,15))); big=cv2.GaussianBlur(big.astype(np.float32),(0,0),.7)[...,None]
    sh=A*(1-big)*schatten*np.array([.93,.96,1.0],np.float32); out=fl(im)*(1-sh)
    out=out*(1-big*A)+C*np.array(ton[::-1],np.float32)*big
    return np.clip(out,0,255).astype(np.uint8)
def persp(im,name,ecken,ton=(1,1,1),weich=.6,maske=None):
    """Handy von vorne auf die vier Aussenecken (TL TR BR BL) eines gehaltenen Handys"""
    s=lade(name); h,w=s.shape[:2]; a=s[...,3]; ys,xs=np.where(a>250)
    x0,x1=w/2-7.19/2*OCM*1.007,w/2+7.19/2*OCM*1.007; y0,y1=ys.min(),ys.max()
    M=cv2.getPerspectiveTransform(np.float32([[x0,y0],[x1,y0],[x1,y1],[x0,y1]]),np.float32(ecken)); H,W=im.shape[:2]
    pm=np.dstack([s[...,:3]*a[...,None]/255,a/255]); f=np.linalg.norm(np.subtract(ecken[1],ecken[0]))/(x1-x0)
    if f<.95: pm=cv2.GaussianBlur(pm,(0,0),.35/f)
    d=cv2.warpPerspective(pm,M,(W,H),flags=cv2.INTER_CUBIC); A=np.clip(d[...,3:],0,1); C=d[...,:3]
    if maske is not None: A=A*(1-maske[...,None]); C=C*(1-maske[...,None])
    return np.clip(fl(im)*(1-A)+C*np.array(ton[::-1],np.float32),0,255).astype(np.uint8)
def save(n,im): cv2.imwrite(B+n+'.png',im,[cv2.IMWRITE_PNG_COMPRESSION,2])
MX,MY=.4995,.5075   # Mitte des alten Handys auf dem Holzfoto
def handy(raw,name): return auf(raw,name,MX,MY,1.02)
def nfc():
    raw=wood()
    for l in ('de','en'):
        for n in ('vogel','lumiere','spurwerk','holzrain','wlan','insta'): cut('',.0,.1,.394,4/3,f'nfc/beispiel-{n}-{l}',1812,90,auf(raw,f'{n}-{l}',.197,.328,.9))
        p=handy(raw,f'review-{l}')
        cut('',.075,.15,.705,4/3,f'home/service-reviews-{l}',2000,88,auf(p,f'logo-black-{l}',.262,.47))
        cut('',.061,.118,.691,1.25,f'nfc/titel-{l}',2600,90,auf(p,f'vogelg-{l}',.262,.505))
        a=handy(raw,'menu')
        for n,x,y in (('vogel',.262,.29),('spurwerk',.262,.735),('lumiere',.738,.29),('wlan',.738,.735)): a=auf(a,f'{n}-{l}',x,y)
        cut('',.0625,0,.9375,4/3,f'nfc/auswahl-{l}',2600,90,a)
def auto():
    im=cv2.imread(B+'akazie.src.jpg')
    for l in ('de','en'):
        a=auf(im,f'auto-{l}',.5831,.595,1.0,.2,.75,k=4600*.193/7.19); cut('',.33,.255,.93,4/3,f'home/service-automation-{l}',1700,88,a)
def rival():
    im=cv2.imread(B+'marmor.src.jpg'); s=4600/1500; e=[(600.4,110.4),(899.6,110.4),(898.9,739),(596.1,739)]
    a=persp(im,'rival',[(x*s,y*s) for x,y in e]); cut('',.16,.06,.9,1.5,'eigene/rival-geraete',3200,90,a)
def hand():
    im=cv2.imread(B+'pflanze.src.jpg'); s=5200/1500; e=[(683.3,197.6),(968,189),(966,812.4),(646.9,781.7)]
    f=fl(im); r=f[...,2]; m=((r>f[...,1]*1.22)&(r>95)).astype(np.uint8); z=np.zeros_like(m); z[int(545*s):int(735*s),int(956*s):int(1060*s)]=1; m=cv2.morphologyEx(m*z,cv2.MORPH_OPEN,np.ones((9,9))); m=cv2.morphologyEx(m,cv2.MORPH_CLOSE,np.ones((21,21))); m=cv2.GaussianBlur(m.astype(np.float32),(0,0),1.6)
    for l in ('de','en'): a=persp(im,'google-'+l,[(x*s,y*s) for x,y in e],maske=m); cut('',.2,.085,.9,1.25,f'home/google-{l}',2800,90,a); cut('',.235,.125,.885,4/3,f'home/service-presence-{l}',1800,88,a)
if __name__=='__main__':
    for t in sys.argv[1:] or ['nfc','auto','rival','hand']: globals()[t](); print(t)
