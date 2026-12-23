# The app's tab bar would be cut by the lower screen edge: end the view after the button, with the home indicator.
from setz import *
im=cv2.imread(B+'scr/rival-1.png'); k=im.shape[1]/390
im[int(817*k):]=255
cv2.rectangle(im,(int(128*k),int(829*k)),(int(262*k),int(834*k)),(17,17,17),-1)
for x in(128,262): cv2.circle(im,(int(x*k),int(831.5*k)),int(2.5*k),(17,17,17),-1,cv2.LINE_AA)
cv2.imwrite(B+'scr/rival-1b.png',im)
EXACT['marmor']=[(.4063*4600,.141*2586),(.5931*4600,.1415*2586),(.5923*4600,.8676*2586),(.40345*4600,.8650*2586)]
q=compose('marmor',B+'scr/rival-1b.png',B+'v-rival.png',width=9999)
