import zipfile,re,sys
new,old,ver=sys.argv[1:4]
o=open(new).read();oldt=open(old).read()
open('offline/palazzo-e-piazza.html','w').write(o)
for d,n in [('iphone','iPhone'),('ipad','iPad'),('mac','Mac')]:
    open(f'out/palazzo-{d}.html','w').write(o.replace('<title>Palazzo e Piazza</title>',f'<title>Palazzo e Piazza · {n}</title>',1))
p=open('pwa/index.html').read();i=p.find('<title>Palazzo e Piazza</title>');suf=p[i+len(oldt):]
assert 'serviceWorker' in suf[:200]
open('pwa/index.html','w').write(p[:i]+o+suf)
sw=open('pwa/sw.js').read();assert len(sw)>500
open('pwa/sw.js','w').write(re.sub(r'palazzo-v\d+','palazzo-v'+ver,sw))
with zipfile.ZipFile('palazzo-iphone.zip','w',zipfile.ZIP_DEFLATED) as z:
    for f in ['sw.js','index.html','icon-192.png','apple-touch-icon.png','manifest.webmanifest','icon-512.png']:z.write('pwa/'+f,f)
print('packed',ver)
