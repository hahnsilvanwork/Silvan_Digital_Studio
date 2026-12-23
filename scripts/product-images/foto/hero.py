from setz import *
# Startbild: Laptop im Foto, davor der Aufsteller aus dem 3D-Programm (massstaeblich, gleiche Blickhoehe)
compose('tisch',B+'scr/spurwerk.png',B+'h0.png',width=4600)
im=cv2.imread(B+'h0.png').astype(np.float32); s=cv2.imread(B+'../blender/out/steller.png',-1); print(s.shape)
a=s[...,3]; ys,xs=np.where(a>250); print(xs.min(),xs.max(),ys.min(),ys.max())
h=860; k=h/(ys.max()-ys.min()); s=cv2.resize(s.astype(np.float32),None,fx=k,fy=k,interpolation=cv2.INTER_AREA); cx=(xs.min()+xs.max())/2*k; by=ys.max()*k
X=int(.777*4600-cx); Y=int(.745*3066-by); H,W=s.shape[:2]; al=s[...,3:]/255
yy,xx=np.mgrid[0:H,0:W].astype(np.float32); f=np.clip(np.minimum.reduce([xx/(W*.16),(W-xx)/(W*.16),(H-yy)/(H*.13),(yy-H*.42)/(H*.3)]),0,1); f=f*f*(3-2*f); solid=(al[...,0]>.92).astype(np.float32); solid=cv2.GaussianBlur(cv2.dilate(solid,np.ones((3,3))),(0,0),1.2); al=al*np.maximum(f*1.0,np.clip(solid*1.6,0,1))[...,None]
g=s[...,:3]*np.array([1.03,1.02,1.05]); g=g*.93+14
gm=g.mean(2,keepdims=True); green=((g[...,1:2]-np.maximum(g[...,0:1],g[...,2:3]))>4)&(gm<75); g=np.where(green,gm*.75,g)
sh=np.zeros((3066,4600),np.float32); bx,byy=X+xs.min()*k,Y+by; cv2.fillPoly(sh,[np.int32([[bx-6,byy-52],[bx+(xs.max()-xs.min())*k*.80,byy-2],[bx+(xs.max()-xs.min())*k*1.08,byy-120],[bx+120,byy-150]])],1.0)
sh=np.maximum(cv2.GaussianBlur(sh,(0,0),9)*.42,cv2.GaussianBlur(cv2.warpAffine(sh,np.float32([[1,0,18],[0,1,10]]),(4600,3066)),(0,0),42)*.38); im*=1-sh[...,None]*np.array([.95,.88,.82],np.float32)
im[Y:Y+H,X:X+W]=im[Y:Y+H,X:X+W]*(1-al)+g*al*1.0
im=np.clip(im,0,255).astype(np.uint8)
c=im[int(.07*3066):int(.98*3066)]; print(c.shape); cv2.imwrite(B+'k-hero.png',c)
