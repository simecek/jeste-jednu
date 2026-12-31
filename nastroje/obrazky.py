"""Nakreslí dva „utkané“ obrázky. Každý bod je jeden steh."""
from PIL import Image, ImageDraw
import pathlib
OUT = pathlib.Path(__file__).resolve().parent.parent/'obrazky'
PL=(236,228,208)
def tkej(im, jmeno, c=16):
    w,h=im.size; o=Image.new('RGB',(w*c,h*c),(205,194,168)); d=ImageDraw.Draw(o)
    for y in range(h):
        for x in range(w):
            r,g,b=im.getpixel((x,y)); X,Y=x*c,y*c
            t=lambda k:tuple(max(0,min(255,int(v*k))) for v in (r,g,b))
            if (x+y)%2: d.rounded_rectangle([X+1,Y+2,X+c-1,Y+c-3],4,fill=t(1)); d.line([X+3,Y+5,X+c-4,Y+5],fill=t(1.1),width=2); d.line([X+3,Y+c-5,X+c-4,Y+c-5],fill=t(.86),width=2)
            else: d.rounded_rectangle([X+2,Y+1,X+c-3,Y+c-1],4,fill=t(.95)); d.line([X+5,Y+3,X+5,Y+c-4],fill=t(1.06),width=2); d.line([X+c-5,Y+3,X+c-5,Y+c-4],fill=t(.82),width=2)
    o.save(OUT/jmeno, optimize=True)
# --- ruka s pavím perem, z rukávu visí knoflík
im=Image.new('RGB',(64,48),PL); d=ImageDraw.Draw(im)
KAB=(44,62,92); SVE=(66,88,124); KUZ=(224,170,132); STI=(196,136,100); ZL=(240,186,30); CER=(178,32,42); BI=(250,248,240)
d.polygon([(0,14),(20,16),(20,37),(0,40)],fill=KAB); d.line([(0,17),(19,19)],fill=SVE)
d.rectangle([20,17,25,36],fill=BI); d.line([(20,17),(20,36)],fill=(190,190,190))
d.polygon([(26,19),(36,17),(43,20),(44,30),(38,35),(26,34)],fill=KUZ)              # hřbet
for i,(x,y) in enumerate([(50,22),(49,26),(47,30)]): d.line([(40,20+i*4),(x,y)],fill=KUZ,width=3)
for y in (24,28): d.line([(40,y),(47,y+1)],fill=STI)
# paví pero: zlatá násadka, brk a oko
for x,y in [(45,4),(49,1),(54,0),(59,1),(63,5),(63,10),(62,15),(43,9),(44,14)]: d.line([(52,18),(x,y)],fill=(62,124,58),width=2)
d.ellipse([46,2,61,16],fill=(120,160,60)); d.ellipse([48,4,59,15],fill=(170,108,66)); d.ellipse([50,6,57,14],fill=(30,150,140)); d.ellipse([51,8,56,13],fill=(36,40,130))
d.line([(52,16),(48,25)],fill=(150,96,52),width=2)
d.line([(48,25),(41,37)],fill=(224,178,60),width=2); d.line([(49,25),(42,37)],fill=(178,132,30)); d.point([(40,38),(40,39)],fill=(40,40,40))
d.line([(33,18),(45,17)],fill=KUZ,width=4); d.line([(34,20),(45,19)],fill=STI)         # palec
d.line([(23,37),(23,41)],fill=(60,60,60)); d.ellipse([20,41,26,46],fill=BI,outline=(90,90,90)); d.point([(22,43),(24,43)],fill=(60,60,60))
for x in range(64):
    if x%4<2: d.point([(x,1),(x,2)],fill=CER)
tkej(im,'ruka.png')
# --- vrata: vlevo uvnitř Růžena v záři, vpravo venku Josef
im=Image.new('RGB',(84,64),PL); d=ImageDraw.Draw(im)
d.rectangle([0,0,61,63],fill=(170,34,30)); 
for pts,c in [([(0,63),(0,22),(6,34),(10,12),(16,30),(21,6),(27,28),(33,10),(38,30),(44,16),(49,34),(49,63)],(204,52,26)),
              ([(0,63),(0,38),(6,46),(11,26),(17,44),(22,22),(28,42),(34,28),(40,46),(45,34),(49,46),(49,63)],(236,120,24)),
              ([(0,63),(3,52),(10,44),(15,54),(22,40),(28,54),(34,46),(42,56),(46,50),(49,63)],(250,196,60))]: d.polygon(pts,fill=c)
d.rectangle([62,0,83,63],fill=(28,42,74)); 
for p in [(66,4),(64,11),(74,5),(80,14),(70,19),(80,8)]: d.point(p,fill=(240,236,210))
d.rectangle([62,57,83,63],fill=(226,230,236))
# Růžena
V=(92,48,24)
d.polygon([(19,38),(31,38),(35,61),(15,61)],fill=(238,234,224)); d.rectangle([20,38,30,47],fill=(70,96,140))
d.ellipse([19,22,31,37],fill=KUZ); d.pieslice([18,20,32,36],180,360,fill=V); d.rectangle([18,27,19,42],fill=V); d.rectangle([31,27,32,42],fill=V)
d.point([(18,43),(19,43),(31,43),(32,43)],fill=CER)
d.point([(23,30),(27,30)],fill=(40,30,30)); d.line([(24,34),(26,34)],fill=(170,50,50))
d.line([(20,40),(24,38)],fill=KUZ,width=2); d.line([(30,40),(26,38)],fill=KUZ,width=2); d.rectangle([22,36,28,39],fill=BI); d.point([(23,38),(25,38),(27,38)],fill=CER)
# Josef
d.polygon([(63,37),(77,37),(79,58),(62,58)],fill=(96,104,112)); d.ellipse([63,21,75,36],fill=KUZ)
d.pieslice([62,18,76,32],180,360,fill=(64,70,80)); d.rectangle([60,24,70,25],fill=(64,70,80)); d.rectangle([73,26,75,31],fill=(196,160,90))
d.point([(65,29),(69,29)],fill=(30,40,60)); d.line([(65,33),(68,32)],fill=(150,60,50))
# mříž, třetí prut je křivý
ZE=(20,20,24)
d.rectangle([40,3,60,5],fill=ZE); d.rectangle([40,56,60,58],fill=ZE)
for x in (41,46,59): d.rectangle([x,5,x+1,57],fill=ZE)
d.line([(51,5),(51,17),(55,24),(55,30),(51,37),(51,57)],fill=ZE,width=2)
d.arc([40,-6,60,12],180,360,fill=ZE,width=2)
for y in (34,44): d.line([(66,40),(61,y)],fill=(96,104,112),width=3); d.rectangle([57,y-1,62,y+2],fill=KUZ)
tkej(im,'vrata.png',14)
# --- vzorek se třemi stehy
im=Image.new('RGB',(28,20),(246,243,234)); d=ImageDraw.Draw(im)
for x in (7,12): d.line([(x,5),(x,14)],fill=CER,width=1)
d.line([(17,5),(17,14)],fill=CER); d.point([(18,14),(19,13),(19,12),(18,11)],fill=CER)
tkej(im,'stehy.png',24)
