import cv2, numpy as np, json, sys
S=sys.argv[1]; seed=int(sys.argv[2]); bx=list(map(int,sys.argv[3].split(','))); lo=int(sys.argv[4]); hi=int(sys.argv[5]); name=sys.argv[6]
rd=lambda i: cv2.imread(S+'/fr/%04d.png'%(i+1))
x,y,w,h=bx
track={seed:[x,y,w,h,1.0]}
for rng in (range(seed+1,hi+1),range(seed-1,lo-1,-1)):
    px,py=x,y; tpl=rd(seed)[y:y+h,x:x+w]
    for i in rng:
        im=rd(i); R=45
        sx,sy=max(px-R,0),max(py-R,0)
        win=im[sy:py+h+R,sx:px+w+R]
        res=cv2.matchTemplate(win,tpl,cv2.TM_CCOEFF_NORMED)
        _,mv,_,ml=cv2.minMaxLoc(res)
        nx,ny=sx+ml[0],sy+ml[1]
        track[i]=[nx,ny,w,h,round(float(mv),2)]
        if mv>0.6: tpl=im[ny:ny+h,nx:nx+w]   # follow appearance changes
        px,py=nx,ny
json.dump(track,open(S+f'/track_{name}.json','w'))
for i in sorted(track)[::5]: print(i,track[i])
