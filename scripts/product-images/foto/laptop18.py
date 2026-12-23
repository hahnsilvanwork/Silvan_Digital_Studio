from setz import *
import subprocess,sys
t=open(B+'fertig.py',encoding='utf8').read(); exec(t[t.index('R='):t.index('s=B+')])
from concurrent.futures import ThreadPoolExecutor as T
# Notch-Leiste ueber der Aufnahme
c=cv2.imread(B+'s18/cafe.png'); cv2.imwrite(B+'s18/cafe-notch.png',np.vstack([np.full((72,3200,3),12,np.uint8),cv2.resize(c,(3200,1960),interpolation=cv2.INTER_AREA)]))
with T(3) as p: list(p.map(lambda j:compose(j[0],B+'s18/'+j[1]+'.png',B+'v-'+j[2]+'.png',width=9999,grow=2,sharpen=j[3]),[('topf','cafe','web',.35),('kuchen','cafe-notch','websites',.35),('hecke','dorf','dorf',.55)]))
subprocess.run([sys.executable,B+'hero.py'],check=True)
h=cv2.imread(B+'k-hero.png')
cut('v-web.png',.235,.07,1,4/3,'home/service-website',1700); cut('v-websites.png',.075,0,.935,None,'home/websites',2600,90)
cut('v-dorf.png',.07,.02,.93,1.55,'eigene/dorfkarte-geraete',3300,90)
for l in('de','en'): cut('',.19,0,.93,1.25,'home/start-'+l,2800,90,h)
