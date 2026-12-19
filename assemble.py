# Costruisce index.html e le versioni per dispositivo a partire da palazzo_v68.html.
# Uso: python3 assemble.py [versione]  (default 68)
import sys,re
ver=sys.argv[1] if len(sys.argv)>1 else '68'
b=open('palazzo_v%s.html'%ver).read();old=open('index.html').read()
k=old.find('<title>Palazzo e Piazza</title>');assert k>0
tail='<script>if(\'serviceWorker\' in navigator&&location.protocol.startsWith(\'http\')){navigator.serviceWorker.register(\'sw.js\').catch(()=>{})}</script></body></html>'
assert old.endswith(tail)
out=old[:k]+b+tail
open('index.html','w').write(out)
for d,n in [('iphone','iPhone'),('ipad','iPad'),('mac','Mac')]:
    open('palazzo-%s.html'%d,'w').write(b.replace('<title>Palazzo e Piazza</title>','<title>Palazzo e Piazza · %s</title>'%n,1))
sw=open('sw.js').read();open('sw.js','w').write(re.sub(r'palazzo-v\d+','palazzo-v'+ver,sw))
print('assemblato v'+ver,len(out))
