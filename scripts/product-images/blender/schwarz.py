# Braunstich im schwarzen Handyrahmen der Ablaufbilder neutralisieren
import cv2,numpy as np,glob,sys
from concurrent.futures import ThreadPoolExecutor as T
def f(p):
    n=p.replace('\\','/').split('/')[-1]
    if n[0]=='f' and int(n[1:4])<44: return
    i=cv2.imread(p,-1); c=i[...,:3].astype(np.float32); m=c.max(2); s=c.max(2)-c.min(2)
    # nur dunkle, rot-betonte Pixel (R>B)
    w=np.clip((75-m)/30,0,1)*(c[...,2]>=c[...,0])*(s<45); g=c.min(2,keepdims=True)*.6+c.mean(2,keepdims=True)*.4
    i[...,:3]=np.clip(c*(1-w[...,None])+g*w[...,None],0,255); cv2.imwrite(p,i,[cv2.IMWRITE_PNG_COMPRESSION,2])
with T(6) as t: list(t.map(f,[p for d in sys.argv[1:] for p in glob.glob(d+'/*.png')]))
