"""Original schematic illustrations for the repair guide (not teardown photos)."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
OUT = Path(__file__).resolve().parent.parent / "assets" / "img"
W,H=1200,800
NAVY=(24,42,61); BLUE=(31,98,172); INK=(27,45,66)
def canvas():
    im=Image.new("RGB",(W,H))
    pix=im.load()
    for y in range(H):
        for x in range(W):
            z=(x/W+y/H)/2
            pix[x,y]=(int(232-25*z),int(242-18*z),int(252-9*z))
    d=ImageDraw.Draw(im)
    for x in range(40,W,40): d.line((x,0,x,H),fill=(210,227,242),width=1)
    for y in range(40,H,40): d.line((0,y,W,y),fill=(210,227,242),width=1)
    return im
def shadow(im,box,r=48,offset=14):
    layer=Image.new("RGBA",im.size)
    ImageDraw.Draw(layer).rounded_rectangle((box[0]+offset,box[1]+offset,box[2]+offset,box[3]+offset),radius=r, fill=(18,42,66,64))
    im.paste(layer.filter(ImageFilter.GaussianBlur(16)),(0,0),layer.filter(ImageFilter.GaussianBlur(16)))
def mouse(im,box,opened=False):
    x,y,X,Y=box; w=X-x; h=Y-y
    shadow(im,box,round(w*.45))
    d=ImageDraw.Draw(im)
    d.rounded_rectangle(box,radius=round(w*.45),fill=(39,48,61),outline=(13,25,42),width=5)
    d.rounded_rectangle((x+9,y+9,X-9,Y-9),radius=round(w*.43),fill=(74,84,98))
    d.rounded_rectangle((x+17,y+17,X-17,Y-17),radius=round(w*.41),fill=(95,106,119))
    mid=(x+X)//2
    d.line((mid,y+16,mid,y+round(h*.47)),fill=(27,38,51),width=5)
    d.line((x+10,y+round(h*.47),X-10,y+round(h*.47)),fill=(27,38,51),width=4)
    d.rounded_rectangle((mid-34,y+round(h*.13),mid+34,y+round(h*.34)),radius=28,fill=(27,38,51))
    d.rounded_rectangle((mid-23,y+round(h*.145),mid+23,y+round(h*.325)),radius=19,fill=(184,190,198))
    for i in range(y+round(h*.16),y+round(h*.32),10):
        d.line((mid-19,i,mid+19,i),fill=(119,129,139),width=2)
    d.rounded_rectangle((mid-10,y+round(h*.38),mid+10,y+round(h*.42)),radius=8,fill=(45,55,67))
    d.arc((x+27,y+28,X-27,Y-27),30,100,fill=(129,138,151),width=3)
def switch(im,x,y,s=1):
    d=ImageDraw.Draw(im)
    def B(a,b,c,e): return tuple(round(v) for v in (x+a*s,y+b*s,x+c*s,y+e*s))
    for k in [28,88,148]:
        d.rounded_rectangle(B(k,100,k+12,155),radius=3,fill=(176,189,196),outline=(92,110,120),width=2)
    d.rounded_rectangle(B(0,0,194,110),radius=10,fill=(33,47,62),outline=(12,26,41),width=3)
    d.rounded_rectangle(B(8,6,186,86),radius=8,fill=(56,70,84))
    d.rounded_rectangle(B(22,-20,60,16),radius=5,fill=(244,244,235),outline=(190,191,184),width=2)
    d.line(B(22,85,169,85),fill=(100,112,124),width=2)
def screwdriver(im,x,y):
    d=ImageDraw.Draw(im)
    d.rounded_rectangle((x,y,x+52,y+260),radius=25,fill=BLUE,outline=NAVY,width=3)
    for yy in range(y+35,y+230,32): d.line((x+8,yy,x+44,yy),fill=(100,166,231),width=4)
    d.rounded_rectangle((x+21,y+260,x+31,y+424),radius=5,fill=(171,189,203))
    d.polygon([(x+21,y+420),(x+31,y+420),(x+26,y+445)], fill=(93,104,117))
def save(im,name):
    im.save(OUT/(name+".jpg"),quality=92,optimize=True)
im=canvas(); mouse(im,(170,80,555,710)); switch(im,700,274,1.35); screwdriver(im,1020,150)
d=ImageDraw.Draw(im); d.ellipse((650,185,1020,555),outline=(244,179,66),width=12)
# tool in a safely resting position, schematic (not operating)
d.rounded_rectangle((635,640,892,690),radius=23,fill=BLUE,outline=NAVY,width=4)
d.rounded_rectangle((882,657,1030,674),radius=8,fill=(181,193,206))
d.polygon([(1030,657),(1030,674),(1080,666)],fill=(107,124,138))
save(im,"repair-logitech-mx-anywhere-3-click-switch")
im=canvas(); mouse(im,(135,100,450,695))
d=ImageDraw.Draw(im)
shadow(im,(710,109,1045,695),120)
d=ImageDraw.Draw(im)
d.rounded_rectangle((710,109,1045,695),radius=150,fill=(37,48,60),outline=NAVY,width=5)
d.rounded_rectangle((731,135,1024,667),radius=134,fill=(65,80,96))
d.rounded_rectangle((766,196,989,575),radius=40,fill=(42,120,103),outline=(20,73,63),width=4)
for xx in (804,948):
    d.rounded_rectangle((xx-28,225,xx+28,298),radius=8,fill=NAVY)
    d.rounded_rectangle((xx-14,222,xx+14,237),radius=5,fill=(244,244,235))
d.rounded_rectangle((795,388,964,541),radius=15,fill=(179,189,204),outline=INK,width=3)
d.line([(430,334),(527,334),(527,420),(650,420),(650,348),(738,348)],fill=(181,132,65),width=42,joint="curve")
d.line([(430,334),(527,334),(527,420),(650,420),(650,348),(738,348)],fill=(237,194,117),width=34,joint="curve")
for i in range(8):
    d.line((450+i*7,321,450+i*7,346),fill=(209,155,70),width=2)
save(im,"mx-anywhere-3-shell")
im=canvas(); shadow(im,(165,430,1035,685),32)
d=ImageDraw.Draw(im)
d.rounded_rectangle((165,430,1035,685),radius=32,fill=(33,124,103),outline=(20,79,66),width=5)
for x in (425,600,775):
    d.line((x,545,x,635),fill=(170,188,119),width=13)
    d.ellipse((x-39,498,x+39,576),fill=(221,185,90),outline=(148,113,35),width=4)
    d.ellipse((x-15,522,x+15,552),fill=(37,65,68))
# Large example switch with three visible terminals aligned above three pads
switch(im,345,120,2.6)
d=ImageDraw.Draw(im)
for x in (425,600,775):
    d.line((x,460,x,482),fill=(235,181,63),width=5)
    d.polygon([(x-12,482),(x+12,482),(x,496)],fill=(235,181,63))
save(im,"mx-anywhere-3-switch")
