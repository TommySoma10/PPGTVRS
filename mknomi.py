# Legge i nomi reali dall'Excel (unica fonte) e scrive more77.js, il modulo «Nomi reali» del gioco.
# Uso: python3 mknomi.py   (poi build68.py e assemble.py)
import json,re
from openpyxl import load_workbook
wb=load_workbook('partiti-palazzo-e-piazza.xlsx',read_only=True)
def clean(v):
    if not v or 'analogo' in v or 'Forze regionali' in v or v.startswith('Indipendent'): return None
    v=v.split(', area')[0]
    return re.sub(r' \((Ciotti|destra sovranista radicale|SVP)\)','',v).strip()
def add(lst,seen,f,r):
    f=(f or '').strip();r=(r or '').strip()
    if f and r and f!='—' and f!=r and f not in seen: seen.add(f);lst.append([f,r])
base=[];sb=set();LB=[];sb2=set();SLB={}
for row in wb['Partiti'].iter_rows(min_row=2,values_only=True):
    add(base,sb,row[2],clean(row[14])); add(base,sb,row[3],row[16]); add(LB,sb2,row[3],row[16])
# colonne: 0 Paese,1 Sigla,2 Partito,3 Leader(fantasia),4 Famiglia,... 14 Equivalente reale, 15 Colore, 16 Leader reale
sc={}
for row in wb['Scenari - partiti e leader'].iter_rows(min_row=2,values_only=True):
    k=row[0];lst=sc.setdefault(k,[]);seen={a for a,b in lst}
    add(lst,seen,row[3],clean(row[5]) or row[5]);add(lst,seen,row[4],row[6]);add(SLB.setdefault(k,[]),set(),row[4],row[6])
PART={'de','van','von','di','der','den','la','le','ap','du','dos','da','del','ter','al'}
def lastname(n):
    w=n.split(); r=w[-1]; i=len(w)-2
    while i>=1 and w[i].lower() in PART: r=w[i]+' '+r; i-=1
    return r
def sur(lst):
    # cognomi usati da soli nelle notizie: solo se il cognome di fantasia e' univoco e lungo almeno 5 lettere
    from collections import Counter
    pairs=[(a,b) for a,b in lst if ' ' in a and ' ' in b ]
    cnt=Counter(lastname(a) for a,b in pairs); out=[]
    for a,b in pairs:
        fa=lastname(a); fb=lastname(b)
        if cnt[fa]==1 and len(fa)>=5 and ' ' not in fa and fa!=fb: out.append([fa,fb,1])
    return out
for k in sc: sc[k]=sorted(sc[k]+sur(SLB.get(k,[])),key=lambda x:-len(x[0]))
base=sorted(base+sur(LB),key=lambda x:-len(x[0]))
data=json.dumps({'base':base,'sc':sc},ensure_ascii=False)
js='''/* ===== nomi reali (acceso/spento) — GENERATO da mknomi.py a partire da partiti-palazzo-e-piazza.xlsx =====
   Interruttore in fondo alla schermata iniziale. Quando è acceso, nel testo mostrato i partiti e i leader di
   fantasia sono sostituiti dai corrispondenti reali (nel gioco di oggi: colonne «Equivalente reale» e «Leader reale»
   del foglio Partiti; negli scenari storici: foglio «Scenari - partiti e leader»). Gli eventi restano inventati.
   Vale solo sul dispositivo (localStorage). Per cambiare un nome: modificare l'Excel e rilanciare mknomi.py. */
(function(){
const KEY='pp_realnames_on';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const D=%s;
const ctx=()=>{try{if(typeof S!=='undefined'&&S&&S.screen&&S.screen!=='setup'&&!S.preview&&S.cid)return S.cid;if(typeof SETUP!=='undefined'&&SETUP.cid)return SETUP.cid}catch(e){}return null};
let _k=null,_m=[];
window.realMap=()=>{if(ls.get(KEY)!=='1')return [];const c=ctx();if(c===_k&&_m.length)return _m;_k=c;_m=(D.sc[c]||[]).concat(D.base);return _m};
const isL=c=>!!c&&c.toLowerCase()!==c.toUpperCase();const rw=(s,a,b)=>{let r='',i=0,j;while((j=s.indexOf(a,i))>=0){let ok=!isL(s[j-1])&&!isL(s[j+a.length]);if(ok&&s[j-1]===' '){let k=j-1;while(k>0&&isL(s[k-1]))k--;const pw=s.slice(k,j-1);if(pw&&pw[0]!==pw[0].toLowerCase()&&!/[.!?:]/.test(s[k-2]||'x'))ok=false}r+=s.slice(i,j)+(ok?b:a);i=j+a.length}return r+s.slice(i)};
window.realApply=function(root){const m=realMap();if(!m.length||typeof document==='undefined'||!root)return 0;let n=0;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const pe=x.parentElement;if(pe&&pe.closest('script,style,textarea'))continue;let s=x.nodeValue,o=s;for(const [a,b,w] of m){if(!s.includes(a))continue;s=w?rw(s,a,b):s.split(a).join(b)}if(s!==o){x.nodeValue=s;n++}}return n};
const card=()=>{const on=ls.get(KEY)==='1';return `<div class="card" id="realbox" style="margin-top:12px"><div class="row sp wrapr"><div><b>Nomi reali</b><div class="note" style="margin:2px 0 0">Partiti e politici veri al posto di quelli di fantasia, anche negli scenari storici. Gli eventi restano inventati.</div></div><button class="btn sm ${on?'on':''}" data-a="realtog" role="switch" aria-checked="${on}">${on?'Accesi':'Spenti'}</button></div></div>`};
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof SETUP!=='undefined'&&SETUP.ed)return h;const i=h.lastIndexOf('</div>');return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="realtog"]');if(!b)return;ls.set(KEY,ls.get(KEY)==='1'?'0':'1');_k=null;render()},true);
const _r=render;
render=function(){const r=_r.apply(this,arguments);try{realApply(document.getElementById('app'))}catch(e){}return r};
})();
'''%data
open('more77.js','w').write(js)
print('base',len(base),'scenari',len(sc),'coppie scenari',sum(len(v) for v in sc.values()))
