import cv2,numpy as np,json,sys,os
B=os.path.dirname(os.path.abspath(__file__))+'/'
# rough corners TL TR BR BL as fractions; kind: laptop/phone; white = screen glows white in the photo
P={
'macair':[(.261,.363),(.661,.343),(.706,.675),(.2775,.713)],
'hecke':[(.234,.150),(.770,.150),(.7685,.7416),(.2367,.7416)],
'flur':[(.321,.300),(.684,.298),(.684,.638),(.322,.638)],
'blume':[(.291,.215),(.710,.215),(.710,.656),(.291,.656)],
'marmor':[(.406,.1445),(.594,.1445),(.594,.865),(.406,.865)],
'hand':[(.417,.168),(.6345,.168),(.6345,.846),(.417,.846)],
'weiss':[(.417,.293),(.55,.293),(.583,.728),(.447,.74)],
'holz':[(.415,.238),(.586,.238),(.585,.777),(.4176,.777)],
'nuss':[(.42,.2817),(.579,.2817),(.579,.737),(.42,.737)],
'akazie':[(.502,.337),(.663,.337),(.663,.857),(.502,.857)]}
WHITE={'macair','hand','weiss','holz','nuss','akazie'}; PHONE={'marmor','hand','weiss','holz','nuss','akazie'}
EXACT={'topf':[(1455,608),(3788,618),(3868,2053),(1434,2049)],'kuchen':[(543,1008),(2012,897),(2301,1900),(851,2187)]}
def inset(q,l,t,b):
    M=cv2.getPerspectiveTransform(np.float32([[0,0],[1,0],[1,1],[0,1]]),np.float32(q)); return cv2.perspectiveTransform(np.float32([[[l,t],[1-l,t],[1-l,1-b],[l,1-b]]]),M)[0].astype(np.float64)
EXACT['tisch']=inset([(1464,828),(3109,819),(3128,1936),(1454,1936)],.036,.062,.075)
def fit(im,q,phone,rng):
    g=cv2.GaussianBlur(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY).astype(np.float32),(0,0),1.6); L=[]
    c=q.mean(0)
    for i in range(4):
        a,b=q[i],q[(i+1)%4]; d=b-a; n=np.array([-d[1],d[0]])/np.linalg.norm(d)
        if np.dot(c-a,n)<0:n=-n   # n points inwards
        lo,hi=(.05,.95) if not phone else ((.12,.88) if i%2 else (.16,.84))
        if phone and i==0: ts=np.r_[np.linspace(.13,.2,30),np.linspace(.8,.87,30)]
        else: ts=np.linspace(lo,hi,160)
        o=np.arange(-rng,rng,.5); pts=[];w=[]
        for t in ts:
            p=a+d*t; xy=p+n*o[:,None]; pr=cv2.remap(g,xy[None,:,0].astype(np.float32),xy[None,:,1].astype(np.float32),cv2.INTER_LINEAR)[0]
            gr=np.diff(pr); k=int(np.argmax(gr))
            if gr[k]<1.2: continue
            if 0<k<len(gr)-1:
                den=gr[k-1]-2*gr[k]+gr[k+1]; s=.5*(gr[k-1]-gr[k+1])/den if den else 0
            else: s=0
            pts.append(p+n*(o[k]+.25+.5*s))
        pts=np.array(pts,np.float64); best=None; r=np.random.default_rng(1)
        for _ in range(400):
            u,v=pts[r.choice(len(pts),2,False)]; dd=v-u; ln=np.linalg.norm(dd)
            if ln<20: continue
            nn=np.array([-dd[1],dd[0]])/ln; e=abs((pts-u)@nn); ok=e<1.5
            if best is None or ok.sum()>best.sum(): best=ok
        vx,vy,x0,y0=cv2.fitLine(pts[best].astype(np.float32),cv2.DIST_L2,0,.01,.01).ravel(); L.append(((x0,y0),(vx,vy),best.mean()))
    def X(l,m):
        A=np.array([[l[1][0],-m[1][0]],[l[1][1],-m[1][1]]]); s=np.linalg.solve(A,np.array(m[0])-np.array(l[0])); return np.array(l[0])+s[0]*np.array(l[1])
    return np.array([X(L[3],L[0]),X(L[0],L[1]),X(L[1],L[2]),X(L[2],L[3])]),[round(float(l[2]),2) for l in L]
def compose(name,screen,out,crop=None,width=2000,radius=None,gain=1.0,sharpen=.35,grade=None,grow=0.0,blur=0,only=None):
    im=cv2.imread(B+name+'.src.jpg'); H,W=im.shape[:2]; ph=name in PHONE
    q,conf=(np.array(EXACT[name],np.float64),'exakt') if name in EXACT else fit(im,np.array(P[name],np.float64)*[W,H],ph,W*.012)
    s=cv2.imread(screen); sh,sw=s.shape[:2]
    if grow: # push the edge outwards so nothing of the old picture shines through
        c=q.mean(0); q=c+(q-c)*(1+grow/np.linalg.norm(q-c,axis=1,keepdims=True))
    x0,y0=np.floor(q.min(0)-6).astype(int); x1,y1=np.ceil(q.max(0)+6).astype(int); K=4
    dst=(q-[x0,y0]+.5)*K-.5; M=cv2.getPerspectiveTransform(np.float32([[0,0],[sw,0],[sw,sh],[0,sh]]),np.float32(dst)); size=((x1-x0)*K,(y1-y0)*K)
    ov=cv2.warpPerspective(s,M,size,flags=cv2.INTER_CUBIC,borderMode=cv2.BORDER_REPLICATE); r=int((radius if radius is not None else (.115*sw if ph else 0)))
    m=np.zeros((sh,sw),np.uint8)
    if r: cv2.rectangle(m,(r,0),(sw-r,sh),255,-1);cv2.rectangle(m,(0,r),(sw,sh-r),255,-1);[cv2.circle(m,p,r,255,-1,cv2.LINE_AA) for p in((r,r),(sw-r,r),(sw-r,sh-r),(r,sh-r))]
    else: m[:]=255
    mk=cv2.warpPerspective(m,M,size,flags=cv2.INTER_LINEAR)
    small=(x1-x0,y1-y0); ov=cv2.resize(ov,small,interpolation=cv2.INTER_AREA).astype(np.float32); mk=cv2.resize(mk,small,interpolation=cv2.INTER_AREA).astype(np.float32)/255
    roi=im[y0:y1,x0:x1].astype(np.float32); lum=roi.max(2)
    if name in WHITE:
        core=mk>.99; white=np.percentile(lum[core],60); bez=25.; a=np.clip((lum-bez-18)/(white-bez-45),0,1)
        lab=(a>.5).astype(np.uint8); n,cc,st,_=cv2.connectedComponentsWithStats(lab); big=(cc==1+int(np.argmax(st[1:,4]))).astype(np.uint8); near=cv2.dilate(big,np.ones((5,5)))
        a=a*near; full=cv2.resize(np.zeros(1),(1,1)); 
        # keep the notch, fingers and rounded corners of the photo
        wide=cv2.dilate((mk>.02).astype(np.uint8),np.ones((3,3))); a=a*wide; mk=a
        sm=cv2.GaussianBlur(np.where(big>0,lum,white),(0,0),40); shade=np.clip(sm/np.percentile(sm[core],90),.8,1.04)[...,None]
    else: shade=1.
    if sharpen: ov=np.clip(ov+(ov-cv2.GaussianBlur(ov,(0,0),1.1))*sharpen,0,255)
    ov=ov*gain*shade
    if blur: ov=cv2.GaussianBlur(ov,(0,0),blur)
    im[y0:y1,x0:x1]=np.clip(roi*(1-mk[...,None])+ov*mk[...,None],0,255)
    if grade is not None: im=np.clip(im.astype(np.float32)*np.array(grade[::-1],np.float32),0,255).astype(np.uint8)
    if crop: a,b,c,d=crop; im=im[int(b*H):int(d*H),int(a*W):int(c*W)]
    if width<im.shape[1]: im=cv2.resize(im,(width,round(im.shape[0]*width/im.shape[1])),interpolation=cv2.INTER_AREA)
    cv2.imwrite(out,im,[cv2.IMWRITE_PNG_COMPRESSION,3]); print(name,conf,im.shape[:2],(q/[W,H]).round(4).tolist()); return q
