# usage: python scripts/crop.py reference.png   (needs: pip install pillow opencv-python numpy)
import sys, cv2, numpy as np
from PIL import Image, ImageFilter
src=Image.open(sys.argv[1]).convert('RGB'); k=src.width/1100
def cut(n,x,y,X,Y,im=None):
    c=(im or src).crop([round(v*k) for v in (x,y,X,Y)])
    c=c.resize(((X-x)*2,(Y-y)*2),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.4,70,2))
    c.save(f'public/images/{n}.webp',quality=95)
cut('hero',555,145,1010,735); cut('about',575,1980,954,2662)
for i,x in enumerate([88,324,558,794]): cut(f'service{i}',x,2902,x+218,3112)
for i,b in enumerate([(588,3473,790,3675),(814,3505,986,3677),(589,3706,790,3906),(814,3705,986,3875)]): cut(f'club{i}',*b)
for i,(x,y) in enumerate([(195,4286),(664,4286),(195,4669),(664,4669)]): cut(f'trainer{i}',x,y,x+243,y+284)
for i,x in enumerate([238,549,862]): cut(f'avatar{i}',x-55,5323,x+55,5433)
for i,(x,y) in enumerate([(152,1193),(467,1218),(783,1241),(152,1585),(467,1609),(783,1634)]): cut(f'icon{i}',x-45,y-45,x+45,y+45)
cut('blog-main',88,5982,1012,6475); cut('blog-runner',561,6600,982,7032)
# erase the baked-in white caption from the pilates photo
a=np.array(src); y0,y1,x0,x1=[round(v*k) for v in (7325,7405,95,540)]
m=np.zeros(a.shape[:2],np.uint8); m[y0:y1,x0:x1]=(a[y0:y1,x0:x1].min(axis=2)>135)*255
a=cv2.inpaint(a,cv2.dilate(m,np.ones((5,5),np.uint8)),5,cv2.INPAINT_TELEA)
cut('blog-pilates',88,7042,546,7418,Image.fromarray(a))
