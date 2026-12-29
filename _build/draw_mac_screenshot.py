"""Original explanatory Mac screenshot illustrations (not Apple UI screenshots)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
OUT=Path(__file__).resolve().parent.parent/"assets"/"img"
W,H=1200,800
BLUE="#1558b0"; NAVY="#172d49"; PALE="#eaf3fa"; GREY="#b7c9dd"; WHITE="#fbfdff"; GOLD="#f7bb4c"
FONT="/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
def font(n): return ImageFont.truetype(FONT,n)
def key(d,box,label,selected=False):
    x,y,X,Y=box
    d.rounded_rectangle((x+2,y+7,X+2,Y+7),radius=13,fill="#b9cede")
    d.rounded_rectangle(box,radius=13,fill=BLUE if selected else WHITE,outline="#9bacbe" if not selected else "#0c3877",width=2)
    d.text(((x+X)/2,(y+Y)/2),label,font=font(31 if len(label)>2 else 37),fill=WHITE if selected else NAVY,anchor="mm")
def window(d,x,y,w,h,accent=False):
    d.rounded_rectangle((x+9,y+12,x+w+9,y+h+12),18,fill="#365e87")
    d.rounded_rectangle((x,y,x+w,y+h),18,fill="#f7fafc",outline=GOLD if accent else "#97b0c8",width=6 if accent else 2)
    d.rounded_rectangle((x+3,y+3,x+w-3,y+48),14,fill="#dce7f1")
    for i,color in enumerate(["#e4777b","#eac27c","#75b6a1"]): d.ellipse((x+18+26*i,y+16,x+32+26*i,y+30),fill=color)
    d.rounded_rectangle((x+22,y+73,x+int(w*.37),y+h-25),12,fill="#c5dbed")
    for yy in range(y+88,y+h-24,35): d.rounded_rectangle((x+int(w*.43),yy,x+w-28,yy+9),5,fill="#91abc1")
def dashed(d,box):
    x,y,X,Y=box
    for xx in range(x,X,27):
        d.line((xx,y,min(xx+15,X),y),fill=GOLD,width=7)
        d.line((xx,Y,min(xx+15,X),Y),fill=GOLD,width=7)
    for yy in range(y,Y,27):
        d.line((x,yy,x,min(yy+15,Y)),fill=GOLD,width=7)
        d.line((X,yy,X,min(yy+15,Y)),fill=GOLD,width=7)
def camera(d,x,y):
    d.rounded_rectangle((x-35,y-24,x+35,y+24),7,fill=NAVY,outline=WHITE,width=3)
    d.rectangle((x-13,y-30,x+13,y-23),fill=NAVY)
    d.ellipse((x-16,y-16,x+16,y+16),outline=WHITE,width=4)
def capture(mode,name,labels):
    im=Image.new("RGB",(W,H),PALE);d=ImageDraw.Draw(im)
    d.ellipse((40,25,1160,760),fill="#d6e7f3")
    d.rounded_rectangle((168,63,1032,587),radius=37,fill="#bac9d8")
    d.rounded_rectangle((180,50,1020,570),radius=29,fill=NAVY)
    d.rounded_rectangle((199,72,1001,550),radius=15,fill="#5586b8")
    # simplified desktop gradients and bars
    for y in range(82,540):
        k=(y-82)/458
        d.line((205,y,995,y),fill=(int(61+28*k),int(113+33*k),int(175+25*k)))
    d.rectangle((205,83,995,109),fill="#d6e6f3")
    d.rounded_rectangle((440,510,760,536),8,fill="#a7c5e3")
    for x in range(455,750,35): d.rounded_rectangle((x,516,x+17,530),4,fill="#eff5fc")
    window(d,270,158,390,300)
    window(d,552,238,386,245,accent=mode=="window")
    if mode=="full": d.rounded_rectangle((202,80,998,544),14,outline=GOLD,width=8)
    if mode in ("area","hero"):
        dashed(d,(325,202,685,390));x,y=684,390
        d.line((x-23,y,x+23,y),fill=WHITE,width=4);d.line((x,y-23,x,y+23),fill=WHITE,width=4)
        d.ellipse((x-3,y-3,x+3,y+3),fill=NAVY)
    if mode=="window": camera(d,755,335)
    if mode=="toolbar":
        d.rounded_rectangle((292,424,908,512),20,fill="#f3f7fa",outline=NAVY,width=3)
        for i in range(3):
            x=310+i*82
            d.rounded_rectangle((x,440,x+57,496),8,fill="#bdd7ef" if i==2 else WHITE,outline=BLUE,width=3)
            d.rectangle((x+13,453,x+43,481),outline=NAVY,width=3)
            if i==2: dashed(d,(x+7,447,x+50,489))
        d.text((625,468),"Options",font=font(24),fill=NAVY,anchor="mm")
        d.rounded_rectangle((727,441,892,496),10,fill=BLUE)
        d.text((810,468),"Capture",font=font(24),fill=WHITE,anchor="mm")
    # laptop keyboard/base silhouette
    d.polygon([(175,570),(1025,570),(1125,612),(75,612)],fill="#8298ad")
    d.rounded_rectangle((103,610,1097,630),8,fill="#b4c5d5")
    widths=[150 if len(l)>2 else 106 for l in labels]; gap=24; x=(W-sum(widths)-gap*(len(widths)-1))//2
    for label,w in zip(labels,widths):
        key(d,(x,667,x+w,753),label,mode!="hero" or label in ("Shift","⌘")); x+=w+gap
    im.save(OUT/(name+".jpg"),quality=89,optimize=True)
    im.save(OUT/(name+"-1200.webp"),quality=80,method=6)
    im.resize((480,320),Image.Resampling.LANCZOS).save(OUT/(name+"-480.webp"),quality=81,method=6)
capture("hero","mac-screenshot-shortcuts",["Shift","⌘","3","4","5"])
capture("full","mac-screenshot-full-screen",["Shift","⌘","3"])
capture("area","mac-screenshot-selected-area",["Shift","⌘","4"])
capture("window","mac-screenshot-window",["Shift","⌘","4","Space"])
capture("toolbar","mac-screenshot-toolbar",["Shift","⌘","5"])
