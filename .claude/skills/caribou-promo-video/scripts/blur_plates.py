import cv2, numpy as np, json, sys, glob, os
seg=sys.argv[1]; names=sys.argv[2].split(',')
tr={}
for n in names:
    for k,v in json.load(open(f'{seg}/track_{n}.json')).items(): tr.setdefault(int(k),[]).append(v)
# extra manual boxes: seg/extra.json {frame:[[x,y,w,h],...]}
if os.path.exists(f'{seg}/extra.json'):
    for k,v in json.load(open(f'{seg}/extra.json')).items():
        for b in v: tr.setdefault(int(k),[]).append(b+[1])
os.makedirs(f'{seg}/fb',exist_ok=True)
for f in sorted(glob.glob(f'{seg}/fr/*.png')):
    i=int(os.path.basename(f)[:-4])-1; im=cv2.imread(f)
    for x,y,w,h,_ in tr.get(i,[]):
        px,py=int(w*.6)+6,int(h*.7)+6
        x0,y0,x1,y1=max(x-px,0),max(y-py,0),min(x+w+px,im.shape[1]),min(y+h+py,im.shape[0])
        roi=im[y0:y1,x0:x1].astype(np.float32)
        bl=cv2.GaussianBlur(roi,(0,0),9)
        m=np.zeros(roi.shape[:2],np.float32); cv2.ellipse(m,((x1-x0)//2,(y1-y0)//2),(int((x1-x0)*0.42),int((y1-y0)*0.42)),0,0,360,1,-1)
        m=cv2.GaussianBlur(m,(0,0),max(3,(x1-x0)/10))[...,None]
        im[y0:y1,x0:x1]=(roi*(1-m)+bl*m).clip(0,255).astype(np.uint8)
    cv2.imwrite(f.replace('/fr/','/fb/'),im)
print(seg,'done')
