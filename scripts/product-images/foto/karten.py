# Kartenentwuerfe massstaeblich auf das echte Holzfoto legen (von oben fotografiert).
from setz import *
import sys
ART=B+'../blender/art/'; CM=4600*.1955/7.15  # Handybreite 7.15 cm
def rot(img,a,size):
    M=cv2.getRotationMatrix2D((img.shape[1]/2,img.shape[0]/2),a,size/img.shape[1]); n=int(size*1.5); M[0,2]+=n/2-img.shape[1]/2; M[1,2]+=n/2-img.shape[0]/2
    return cv2.warpAffine(img,M,(n,n),flags=cv2.INTER_AREA)
def lay(im,art,cx,cy,a=0,kind='round',cm=8.0,edge=(236,238,238)):
    K=2; s=int(cm*CM*K); src=cv2.resize(cv2.imread(ART+art+'.png'),(s,s),interpolation=cv2.INTER_AREA)
    m=np.zeros((s,s),np.uint8)
    if kind=='round': cv2.circle(m,(s//2,s//2),s//2-2,255,-1,cv2.LINE_AA)
    else:
        r=int(s*.075); cv2.rectangle(m,(r,1),(s-r,s-2),255,-1); cv2.rectangle(m,(1,r),(s-2,s-r),255,-1); [cv2.circle(m,p,r-1,255,-1,cv2.LINE_AA) for p in ((r,r),(s-r,r),(r,s-r),(s-r,s-r))]
    # feine Kante: 3 mm dick, Licht von links oben
    yy,xx=np.mgrid[0:s,0:s].astype(np.float32)/s-.5
    d=cv2.distanceTransform((m>127).astype(np.uint8),cv2.DIST_L2,5); w=.05*CM*K
    gx=cv2.Sobel(cv2.GaussianBlur(d,(0,0),3),cv2.CV_32F,1,0);gy=cv2.Sobel(cv2.GaussianBlur(d,(0,0),3),cv2.CV_32F,0,1); n=np.hypot(gx,gy)+1e-3
    lit=(-(-gx/n)*.6-(-gy/n)*.8); e=np.clip(1-d/w,0,1)[...,None]
    f=src.astype(np.float32); base=f.mean(); f=f*(.965-.05*(xx+yy)[...,None]) + (9 if base<70 else 0)
    f=f*(1-e*.55)+(f*(1+.35*lit[...,None])+22*lit[...,None])*e*.55
    # zurueckhaltender Glanz des Laminats
    gl=np.exp(-((xx*.75+yy*.66+.27)/.16)**2)*7; f=np.clip(f+gl[...,None],0,250).astype(np.uint8)
    n0=int(s/K*1.5); F=rot(f,a,s); A=rot(m,a,s); F=cv2.resize(F,(n0,n0),interpolation=cv2.INTER_AREA).astype(np.float32); A=cv2.resize(A,(n0,n0),interpolation=cv2.INTER_AREA).astype(np.float32)/255
    H,W=im.shape[:2]; x=int(cx*W-n0/2); y=int(cy*H-n0/2)
    big=np.zeros((H,W),np.float32); fa=np.zeros((H,W,3),np.float32); X0,Y0,X1,Y1=max(x,0),max(y,0),min(x+n0,W),min(y+n0,H)
    big[Y0:Y1,X0:X1]=A[Y0-y:Y1-y,X0-x:X1-x]; fa[Y0:Y1,X0:X1]=F[Y0-y:Y1-y,X0-x:X1-x]
    def sh(dx,dy,b,o): return cv2.GaussianBlur(cv2.warpAffine(big,np.float32([[1,0,dx],[0,1,dy]]),(W,H)),(0,0),b)*o
    k=CM/10; S=1-(1-sh(1.2*k,1.6*k,1.2*k,.5))*(1-sh(2.6*k,3.6*k,4.5*k,.34)); col=np.array([.62,.72,.8],np.float32)
    out=im.astype(np.float32)*(1-S[...,None]*(1-col*.35)); blur=cv2.GaussianBlur(fa,(0,0),.5); out=out*(1-big[...,None])+blur*big[...,None]
    return np.clip(out,0,255).astype(np.uint8)
def bright(im): # Foto ist etwas dunkel: heller, neutraler
    f=im.astype(np.float32)/255; f=np.clip(f*np.array([1.17,1.12,1.10]),0,None); return (np.clip(1-(1-np.clip(f,0,1))**1.12,0,1)*255).astype(np.uint8)
def crop(im,x,y,w,ratio,out,width):
    H,W=im.shape[:2]; X,Y=int(x*W),int(y*H); w=int(w*W); h=int(w/ratio); assert X>=0 and Y>=0 and X+w<=W and Y+h<=H,(out,X,Y,w,h,W,H)
    c=im[Y:Y+h,X:X+w]; c=cv2.resize(c,(width,round(width/ratio)),interpolation=cv2.INTER_AREA if width<w else cv2.INTER_LANCZOS4); cv2.imwrite(B+out+'.png',c,[cv2.IMWRITE_PNG_COMPRESSION,3])
def wood():
    return bright(cv2.imread(B+'holz.src.jpg'))
if __name__=='__main__':
    raw=wood()
    crop(raw,.0,.1,.394,4/3,'k-tisch',1840)
    for l in ('de','en'):
        for n,kind in (('vogel','round'),('lumiere','round'),('spurwerk','sq'),('holzrain','sq'),('wlan','round'),('insta','sq')):
            crop(lay(raw,f'{n}-{l}',.197,.328,0,kind,7.2),.0,.1,.394,4/3,f'k-{n}-{l}',1840)
        for scr,name in ((f's-review-{l}','review'),(f'../../blender/art/s-review-{l}','vogel'),('s-vogelkarte','menu')):
            compose('holz',B+'scr/'+scr+'.png',B+f'k-ph-{name}-{l}.png',width=4600) if not os.path.exists(B+f'k-ph-{name}-{l}.png') else None
        p=bright(cv2.imread(B+f'k-ph-review-{l}.png')); q=bright(cv2.imread(B+f'k-ph-menu-{l}.png'))
        crop(lay(p,f'logo-black-{l}',.262,.47,0,'round'),.095,.19,.56,4/3,f'k-reviews-{l}',2000)
        crop(lay(bright(cv2.imread(B+f'k-ph-vogel-{l}.png')),f'vogelg-{l}',.262,.505,0,'round'),.061,.118,.63,1.25,f'k-titel-{l}',2300)
        a=q
        for n,kind,x,y in (('vogel','round',.262,.29),('spurwerk','sq',.262,.735),('lumiere','round',.738,.29),('wlan','round',.738,.735)): a=lay(a,f'{n}-{l}',x,y,0,kind)
        crop(a,.0625,0,.875,4/3,f'k-auswahl-{l}',2400)
