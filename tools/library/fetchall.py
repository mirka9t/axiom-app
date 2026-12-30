import os,sys,time,urllib.request
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from books import B
os.chdir(os.path.dirname(os.path.abspath(__file__)))
os.makedirs("raw",exist_ok=True)
for slug,pg,cat,o in B:
    p="raw/%d.html"%pg
    if os.path.exists(p) and os.path.getsize(p)>1000: continue
    url="https://gutenberg.pglaf.org/cache/epub/%d/pg%d-images.html"%(pg,pg)
    for t in range(3):
        try:
            d=urllib.request.urlopen(urllib.request.Request(url,headers={"User-Agent":"axiom-library-builder/1.0"}),timeout=90).read()
            open(p,"wb").write(d); print("ok",pg,slug,len(d)//1024,"KB",flush=True); break
        except Exception as e:
            print("retry",pg,slug,e,flush=True); time.sleep(3+5*t)
    time.sleep(0.5)
print("DONE",flush=True)
