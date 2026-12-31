# Legge i nomi reali dall'Excel (unica fonte) e scrive more77.js, il modulo «Nomi reali» del gioco.
# Uso: python3 mknomi.py   (poi build68.py e assemble.py)
import json,re
from collections import Counter
from openpyxl import load_workbook
wb=load_workbook('partiti-palazzo-e-piazza.xlsx',read_only=True)
def clean(v):
    if not v or v.startswith('Indipendenti'): return None
    assert 'nalogo' not in v,v
    return v.strip()
PART={'de','van','von','di','der','den','la','le','ap','du','dos','da','del','ter','al','ó'}
def lastname(n):
    w=n.split(); r=w[-1]; i=len(w)-2
    while i>=1 and w[i].lower() in PART: r=w[i]+' '+r; i-=1
    return r
def pairs(rows):
    seen=set();out=[]
    for f,r in rows:
        f=(f or '').strip();r=(r or '').strip()
        if f and r and f!='—' and f!=r and f not in seen: seen.add(f);out.append([f,r])
    return out
SOLO={'Aníbal Cavaco Silva':'Cavaco Silva','Marcelo Rebelo de Sousa':'Rebelo de Sousa','Eduardo Ferro Rodrigues':'Ferro Rodrigues','Francisco Rodrigues dos Santos':'Rodrigues dos Santos','Antonio Hernández Mancha':'Hernández Mancha','José Luis Rodríguez Zapatero':'Zapatero','Josep Antoni Duran i Lleida':'Duran i Lleida'}
def sur(lst):
    # cognomi usati da soli: solo se il cognome di fantasia e' unico in quel gioco e lungo almeno 5 lettere
    cnt=Counter(lastname(a) for a,b in lst if ' ' in a);ve={}
    for a,b in lst:
        if ' ' in a and ' ' in b: ve.setdefault(lastname(a),set()).add(lastname(b))
    # padri, figli e nipoti: stesso cognome inventato, stesso cognome vero
    ok={k for k,v in ve.items() if len(v)==1};lst=list({(lastname(a),lastname(b)):(a,b) for a,b in lst if ' ' in a and ' ' in b}.values());cnt={k:(1 if k in ok else 2) for k in cnt}
    return [[lastname(a),SOLO.get(b,lastname(b)),1] for a,b in lst if ' ' in a and ' ' in b and cnt[lastname(a)]==1 and len(lastname(a))>=5 and lastname(a)!=lastname(b)]
NAME={};base={};lead={};sig={};bench={}
for row in wb['Partiti'].iter_rows(min_row=2,values_only=True):
    NAME[row[0]]=1
import json as J
cc_of={r[1]:r[0] for r in J.load(open('pdata.json'))['P']}
for row in wb['Partiti'].iter_rows(min_row=2,values_only=True):
    k=cc_of[row[0]];base.setdefault(k,[]).append((row[2],clean(row[14])));lead.setdefault(k,[]).append((row[3],row[16]))
    if row[17]: sig.setdefault(k,{})[row[1]]=row[17]
for row in wb['Scenari - partiti e leader'].iter_rows(min_row=2,values_only=True):
    k=row[0];base.setdefault(k,[]).append((row[3],clean(row[5])));lead.setdefault(k,[]).append((row[4],row[6]))
    if row[7]: sig.setdefault(k,{})[row[2]]=row[7]
for row in wb['Altri esponenti'].iter_rows(min_row=2,values_only=True):
    lead.setdefault(row[0],[]).append((row[2],row[3]))
    if row[1]!='TEC': bench.setdefault(row[0],{}).setdefault(row[1],[]).append(row[2])
EP={}
for r in wb['Nomi per epoca'].iter_rows(min_row=2,values_only=True): EP.setdefault(r[0],[]).append(list(r[1:]))
D={k:pairs(base[k])+pairs(lead[k])+sur(pairs(lead[k])) for k in base}
js='''/* ===== nomi reali (acceso/spento) — GENERATO da mknomi.py a partire da partiti-palazzo-e-piazza.xlsx =====
   Interruttore in fondo alla schermata iniziale. Quando è acceso, in tutto ciò che appare sullo schermo i partiti, le sigle, i leader
   e i loro possibili successori di fantasia sono sostituiti da quelli reali (oggi: foglio «Partiti»; scenari storici: foglio
   «Scenari - partiti e leader»; successori: foglio «Altri esponenti»). Gli eventi restano inventati, e così ministri e figure minori.
   Vale solo sul dispositivo (localStorage). Per cambiare un nome: modificare l'Excel e rilanciare mknomi.py. */
(function(){
const KEY='pp_realnames_on';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const D=%s;
const SG=%s;
const BN=%s;
/* nomi veri per epoca: Paese -> [nome nel gioco, dal, al, nome vero, sigla] */
const EP=%s;
const epoca=()=>{let c=null,t=0;try{if(live()){if(S.saga){c=S.saga.c;t=S.t}}else if(SETUP.saga){c=SETUP.saga;t=SETUP.anno171!=null?SETUP.anno171:C[SETUP.cid].t0||0}}catch(e){}if(!c||!EP[c])return [];const y=2026+Math.floor(t/4),q=y+(t-4*Math.floor(t/4))/10;return EP[c].filter(x=>q>x[1]-.05&&(x[2]%%1||x[2]===1987&&x[4]==='leader'&&x[1]===1987?q<x[2]+.05:y<=x[2]))};
window.REALEP=p=>{if(!isOn())return null;const L=epoca();if(!L.length)return null;const n=live()?S.P&&S.P[p]&&S.P[p].name:((C[SETUP.cid]||{}).parties||[]).filter(x=>x.id===p).map(x=>x.name)[0],x=n&&L.find(z=>z[0]===n);return x?x[4]:null};
const live=()=>typeof S!=='undefined'&&S&&S.screen&&S.screen!=='setup'&&!S.preview&&S.cid;
const ctx=()=>{try{if(live())return S.cid;if(typeof SETUP!=='undefined'&&SETUP.cid)return SETUP.cid}catch(e){}return null};
/* il Paese della partita: uno scenario usa i nomi di allora, una città quelli del suo Paese */
const keys=c=>{const x=typeof C!=='undefined'&&c?C[c]:null,n=x?(x.cc||(typeof S!=='undefined'&&S&&S.cid===c?CID():x.id)):null;const an=!live()&&typeof SETUP!=='undefined'&&SETUP.saga&&SETUP.anno171!=null?SETUP.anno171:null,qt=an!=null?an:live()?S.t:0,sc=an!=null?SETUP.saga:live()&&S.saga?S.saga.c:null,s=sc&&window.SAGA171&&SAGA171.DATI[sc];/* storia lunga: prima il capitolo di oggi, poi i nomi nati in mezzo, poi gli altri capitoli dal più vicino */const L=s?s.cap.map(z=>z[0]).sort((a,b)=>Math.abs((C[a].t0||0)-qt)-Math.abs((C[b].t0||0)-qt)):[];return [c,...(s?[sc+'LUNGA',...L]:[]),n].filter((k,i,a)=>k&&D[k]&&a.indexOf(k)===i)};
const isOn=()=>ls.get(KEY)==='1';
const isL=c=>!!c&&c.toLowerCase()!==c.toUpperCase();
let _k=null,M=null,RX=null;
/* i nomi scritti da chi gioca non si toccano mai, nemmeno se somigliano a uno di fantasia */
const mine=c=>{const L=[];try{const cu=allCustoms()[c]||{};(cu.newp||[]).forEach(o=>L.push(o.name,o.leader));Object.keys(cu).forEach(p=>{if(cu[p]&&!Array.isArray(cu[p]))L.push(cu[p].name,cu[p].leader)});if(live())Object.values(S.P).forEach(P=>{if(P.mano)L.push(P.name,P.mano===2?P.leader:null)});if(live()&&S.car&&S.car.name)L.push(S.car.name)}catch(e){}return L.filter(Boolean)};
let NM=-1;window.REALRESET=()=>{_k=null};
function build(){const c=ctx(),nm=live()?Object.keys(S.P).length:0;const an=!live()&&typeof SETUP!=='undefined'&&SETUP.saga&&SETUP.anno171!=null,kk=c+(an?'|'+SETUP.anno171:'')+epoca().map(x=>'|'+x[3]).join('');if(kk===_k&&NM===nm&&M)return;_k=kk;NM=nm;M=new Map();const put=(a,b,w)=>{if(!M.has(a))M.set(a,[b,w]);const A=a.toUpperCase();if(A!==a&&!M.has(A))M.set(A,[b.toUpperCase(),w])};
 ['Partiti e leader sono di fantasia ma ricalcano le famiglie politiche reali','Partiti e leader sono di fantasia, ricalcati su quelli dell’epoca','Partiti e candidati sono di fantasia, ricalcati su quelli dell’epoca','Partiti e leader sono di fantasia'].forEach(s=>put(s,(s.includes('candidati')?'Partiti e candidati':'Partiti e leader')+' hanno nomi reali, la vicenda è inventata',0));
 epoca().forEach(x=>put(x[0],x[3],0));
 const own=keys(c),scen=own[0]&&own[0].length>2;/* nello scenario valgono solo i nomi di allora */
 (scen&&!an&&!(live()&&S.saga)?own.slice(0,1):own).forEach(k=>D[k].forEach(x=>put(x[0],x[1],x[2]||0)));
 /* i nomi veri di questo Paese restano come sono, anche se altrove sono nomi di fantasia */
 epoca().forEach(x=>put(x[3],x[3],0));own.forEach(k=>D[k].forEach(x=>{if(!x[2])put(x[1],x[1],0)}));
 const all=!live();Object.keys(D).forEach(k=>{if(!own.includes(k)&&(k.length===2||all))D[k].forEach(x=>{if(!x[2]&&x[0].length>=(scen?8:5))put(x[0],x[1],0)})});
 mine(c).forEach(n=>{const w=n.split(' ');[n,w[w.length-1]].forEach((x,i)=>{const h=M.get(x);if(h&&(!i||h[1])){M.delete(x);M.delete(x.toUpperCase())}})});
 /* un nome vero che ne contiene uno di fantasia («Partito Liberale Italiano») va riconosciuto intero */
 const rx=()=>new RegExp([...M.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')).join('|'));const r0=rx();[...new Set([...M.values()].filter(x=>!x[1]).map(x=>x[0]))].forEach(b=>{if(!M.has(b)&&r0.test(b))put(b,b,0)});
 RX=new RegExp([...M.keys()].sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^${}()|[\\]\\\\]/g,'\\\\$&')).join('|'),'g')}
window.realMap=()=>{if(!isOn())return [];build();return [...M].filter(([a,x])=>a!==x[0]).map(([a,x])=>[a,x[0],x[1]])};
/* cognomi inventati che sono anche parole comuni («Grandi opere», «Quaranta giorni», «Paesi Bassi»): da soli cambiano solo se si parla di una persona */
const COM=/^(Grandi|Bassi|Quaranta|Lunghi|Russo|Fortuna|Fiore|Sesti|Gallo|Volpi|Serra|Marittimi|Ferri)$/i,
 PRIMA=/(^|[^\\p{L}])(governo|presidente|premier|ministro|ministra|cancelliere|sindaco|sindaca|segretario|segretaria|leader|onorevole|senatore|senatrice|di|da|a|ad|con|per|su|contro|tra|e|ed|o|che|se|come)\\s$/iu,
 DOPO=/^\\s+(ha|è|non|si|vince|perde|guida|dice|resta|va|viene|propone|promette|attacca|risponde|chiede|lascia|sale|scende|parla|vuole|può|sarà|era|aveva|avrà|e i suoi)(?![\\p{L}])/u;
const persona=(a,i,t)=>{const p=t.slice(0,i),d=t.slice(i+a.length);if(/paesi\\s$/i.test(p))return false;return !p.trim()&&!d.trim()||PRIMA.test(p)||DOPO.test(d)};
/* una passata sola: un nome già sostituito non viene toccato di nuovo */
window.realText=function(s){if(!isOn()||!s)return s;build();return String(s).replace(RX,(a,i,t)=>{const x=M.get(a);if(isL(t[i-1])||isL(t[i+a.length]))return a;if(x[1]&&(COM.test(a)&&!persona(a,i,t)||t[i-1]==='-'&&isL(t[i-2])))return a;/* «Taft-Hartley» è una legge, non un leader */
  if(x[1]&&t[i-1]===' '){let k=i-1;while(k>0&&isL(t[k-1]))k--;const pw=t.slice(k,i-1);if(pw&&pw[0]!==pw[0].toLowerCase()&&!/^(Governo|Presidente|Premier|Ministro|Cancelliere|Sindaco|Con|Per|Da|Di|A|E|Il|La|GOVERNO)$/.test(pw)&&!/[.!?:]/.test(t[k-2]||'x'))return a}
  return x[0]})};
/* un testo già scritto con i nomi veri non si ripassa */
let fatti=new WeakMap();
window.realApply=function(root){if(!isOn()||typeof document==='undefined'||!root)return 0;let n=0;const one=x=>{const p=x.parentElement;if(p&&p.closest('script,style,textarea'))return;const s=x.nodeValue;if(!s||s.length<4||fatti.get(x)===s)return;const r=realText(s);fatti.set(x,r);if(r!==s){x.nodeValue=r;n++}};
 if(root.nodeType===3){one(root);return n}if(root.nodeType!==1)return 0;if(root.querySelectorAll)root.querySelectorAll('input[data-cus^="name:"],input[data-cus^="leader:"]').forEach(x=>{if(x===document.activeElement)return;const r=realText(x.value);if(r!==x.value)x.value=r});const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode())one(x);return n};
/* sigle: non si sostituiscono nel testo (PL, EL, SY sarebbero ambigue), le dà il gioco quando scrive un partito */
window.REALAB=p=>{if(!isOn())return null;const c=ctx(),K=c?keys(c):[];if(live()&&S.saga){const z=K.find(k=>SG[k]&&SG[k][p]);return z?SG[z][p]:null}const k=K[0];const m=k&&SG[k];if(!m||!m[p])return null;const q=C[c]&&(C[c].parties||[]).find(x=>x.id===p);return q||C[c]&&C[c].city?m[p]:null};
window.REALON=isOn;window.REALSG=(k,p)=>SG[k]&&SG[k][p]||null;
/* i possibili successori, sempre gli stessi: così ognuno ha la sua persona vera */
window.BENCH137={all:p=>{const k=keys(S.cid)[0],b=k&&BN[k];return b&&b[p]||[]},
 free:p=>{const u=S.used137||[],t=new Set(S.plist.map(q=>S.P[q].leader).concat(S.rival?[S.rival.name]:[],S.gov&&S.gov.pmn?[S.gov.pmn.n]:[]));const l=window.BENCH137.all(p).filter(n=>!t.has(n)),f=l.filter(n=>!u.includes(n));return f.length?f:l/* finiti i nomi nuovi, qualcuno torna */},
 use:n=>{(S.used137=S.used137||[]).push(n);return n}};
/* partite salvate prima della v147: chi era diventato leader aveva un nome pescato a caso, senza una persona vera dietro.
   Una volta sola prende il nome di un esponente del suo partito. Non tocca il giocatore né i nomi scritti a mano. */
const rnd=n=>{const c=CID();if(c==='GR')return GRNAMES.includes(n);return ['AUT',c].some(k=>{const P=NAMEPOOL[k==='AUT'?'DE':k]||NAMEPOOL.IT;return P[0].some(x=>n.startsWith(x+' ')&&P[1].includes(n.slice(x.length+1)))})};
window.BENCH137.fix=()=>{if(!live()||S.fix147||!S.P||!C[S.cid])return 0;S.fix147=1;let k=0;const o={};(C[S.cid].parties||[]).forEach(x=>o[x.id]=x.leader);
 const sw=(p,n)=>{const f=BENCH137.free(p);if(!f.length||BENCH137.all(p).includes(n)||!rnd(n))return n;k++;return BENCH137.use(f[0])};
 S.plist.forEach(p=>{const P=S.P[p];if(p===S.me||!P||P.np||P.custom||P.leader===o[p])return;P.leader=sw(p,P.leader)});if(S.rival&&S.rival.name)S.rival.name=sw(S.me,S.rival.name);return k};
const card=()=>{const on=isOn();return `<div class="card" id="realbox" style="margin-top:12px"><div class="row sp wrapr"><div><b>Nomi reali</b><div class="note" style="margin:2px 0 0">Partiti, sigle, leader e possibili successori veri al posto di quelli di fantasia, anche negli scenari storici, per tutta la partita. Ministri, figure minori ed eventi restano inventati.</div></div><button class="btn sm ${on?'on':''}" data-a="realtog" role="switch" aria-checked="${on}">${on?'Accesi':'Spenti'}</button></div></div>`};
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof SETUP!=='undefined'&&SETUP.ed)return h;const i=h.lastIndexOf('</div>');return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a="realtog"]');if(!b)return;ls.set(KEY,isOn()?'0':'1');_k=null;fatti=new WeakMap();render()},true);
/* qualunque cosa compaia (schermate, avvisi, aggiunte dei moduli) passa di qui prima di essere vista */
if(typeof MutationObserver!=='undefined'&&typeof document!=='undefined'&&document.body){const ob=new MutationObserver(L=>{if(!isOn())return;const seen=new Set();L.forEach(m=>{if(m.type==='characterData')seen.add(m.target);else m.addedNodes.forEach(n=>seen.add(n))});seen.forEach(n=>{if(n.isConnected!==false)try{realApply(n)}catch(e){}});ob.takeRecords()});ob.observe(document.body,{childList:true,subtree:true,characterData:true})}
const _r=render;
render=function(){try{BENCH137.fix()}catch(e){}const r=_r.apply(this,arguments);try{realApply(document.getElementById('app'))}catch(e){}return r};
})();
'''%(json.dumps(D,ensure_ascii=False,separators=(',',':')),json.dumps(sig,ensure_ascii=False,separators=(',',':')),json.dumps(bench,ensure_ascii=False,separators=(',',':')),json.dumps(EP,ensure_ascii=False,separators=(',',':')))
open('more77.js','w').write(js)
print('coppie',sum(map(len,D.values())),'paesi e scenari',len(D),'sigle',sum(map(len,sig.values())),'successori',sum(len(l) for b in bench.values() for l in b.values()))
