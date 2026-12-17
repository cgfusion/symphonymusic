import fitz, re, zipfile, collections, json
from PIL import Image
D='D:/Symphony Music Centre/Website/Docs/'; O='D:/Symphony Music Centre/Website/site/assets/img/'
# logo: original, only the phone-screenshot "scan" overlay (bottom-right) painted white
lg=Image.open(D+'Symphony Music Logo.png').convert('RGB'); print('logo',lg.size)
w,h=lg.size
from PIL import ImageDraw
ImageDraw.Draw(lg).rectangle([int(w*.875),int(h*.865),w,h],fill=(255,255,255))
lg.save(O+'logo.png',optimize=True); lg.resize((300,int(300*h/w))).save(O+'logo-small.webp',quality=90)
lg.resize((512,512*h//w)).save(O+'logo-512.webp',quality=90)
# artwork
p=Image.open(D+'Symphony Music Centre Recital Poster.png').convert('RGB'); print('poster',p.size)
p.resize((1600,int(1600*p.height/p.width))).save(O+'banner.webp',quality=82)
pw,ph=p.size
p.crop((0,int(ph*.36),int(pw*.36),int(ph*.76))).save(O+'students-performing.webp',quality=88)
b=Image.open(D+'RecitalBackDrop.png').convert('RGB'); print('backdrop',b.size)
b.resize((1920,int(1920*b.height/b.width))).save(O+'recital-2026.webp',quality=82)
b.resize((1200,int(1200*b.height/b.width))).save(O+'recital-2026-1200.webp',quality=80)
# sample certificate with recipient name removed
d=fitz.open(D+'Recital_Certificates_125_Performers_AutoFont_Print.pdf'); pg=d[0]
for r in pg.search_for('ALYSSA ELORRA JULIAN RAJATIN'): pg.add_redact_annot(r,fill=(1,0.98,0.93))
pg.apply_redactions(images=fitz.PDF_REDACT_IMAGE_NONE)
pm=pg.get_pixmap(dpi=110); pm.save('C:/Users/Raizal/AppData/Local/Temp/c.png')
Image.open('C:/Users/Raizal/AppData/Local/Temp/c.png').convert('RGB').save(O+'certificate-sample.webp',quality=85)
# aggregate stats only (no personal names published)
x=zipfile.ZipFile(D+'RECITAL_2026 terkini.docx').read('word/document.xml').decode('utf8')
rows=re.findall(r'<w:tr[ >].*?</w:tr>',x,flags=re.S)
cnt=collections.Counter(); lv=collections.Counter(); n=0
for r in rows:
    cells=[re.sub(r'<[^>]+>','',c).strip() for c in re.findall(r'<w:tc>.*?</w:tc>',r,flags=re.S)]
    if len(cells)>=4 and re.match(r'(LEVEL|GRADE|BEGINER)',cells[1]):
        n+=1; cnt[cells[2].split()[0] if cells[2] else '?']+=1; lv[cells[1].split()[0]]+=1
print(n,cnt,lv)
