import re,sys
TR=set('orat tv med duro tecn pop social scand camal fedele gaff stra terr navig stak debole'.split())
VA=set('eco lav soc dir sic amb inf ist eur sov fam leg lib aut'.split())
REG={'IT':'PIE VDA LOM TAA VEN FVG LIG EMR TOS UMB MAR LAZ ABR MOL CAM PUG BAS CAL SIC SAR','DE':'BY BW NW NO MI OS BE','ES':'AN CT MD VC GA CL PV CM CN AR RE','UK':'SC WA LO SE SW MI NO','GR':'ATT CMA EMT WMA EPI THE ION WGR CGR PEL NAE SAE CRE','PT':'LIS POR NOR CEN SET ALE ALG ISO EST','FR':'IDF HDF GES NOR BRE PDL CVL BFC NAQ ARA OCC PACA COR OM','NL':'GRO FRI DRE OVE FLE GEL UT NH ZH ZEE NB LIM','PL':'PM WM ZP KP MZ PD LB WP LD LU DS OP SK SL MP PK','AT':'WI NO OO ST KT SZ TV','SE':'ST UP VG SK OS NO','BE':'FL WA BR','IE':'DU LE MU CN','CA':'ON QC BC AB PR AT TR','JP':'HT TK KT CB KN CS KY','US':'NE MW SE SC CA WE'}
L={}
for l in open('/home/user/ppgtvrs/ldscen_src.txt'):
    f=l.rstrip('\n').split('|');L[f[0]]=f[1:]
out=[];miss=set();bad=[]
cur=None
for l in open('/home/user/ppgtvrs/ldwork.txt').read().split('\n'):
    if l.startswith('## '):cur=l[3:];out.append('## '+cur);continue
    if not l.strip():continue
    pid,party,ld=l.split('|');c=cur[:2];yr=int(cur[2:])
    if ld not in L:miss.add(ld);out.pop() if False else None;continue
    b,sty,tr,va,home,bio=L[ld]
    if sty not in('aggr','dial','pop','tec'):bad.append((ld,'sty',sty))
    for t in tr.split(','):
        if t not in TR:bad.append((ld,'tr',t))
    for v in va.split(','):
        if v not in VA:bad.append((ld,'val',v))
    if home not in REG[c].split():bad.append((ld,'home',home,c))
    out.append('|'.join([pid,str(yr-int(b)),sty,tr,va,home,bio]))
print('miss',miss);print('bad',bad[:20],len(bad))
open('/home/user/ppgtvrs/ldscen.txt','w').write('\n'.join(out)+'\n')
print(len([x for x in out if not x.startswith('##')]))
