/* v145: seconde camere che contano davvero, doppia maggioranza, presidenza a turno, riforme costituzionali con la procedura del Paese */
(function(){
const sum=o=>Object.values(o||{}).reduce((a,b)=>a+(b||0),0);
/* composizioni: Svizzera dopo il voto del 2023, Paesi Bassi aprile 2026, Giappone inizio 2026; scenari alla data d'inizio */
const D={
CH:{v:'stati',n:'Consiglio degli Stati',tot:46,mem:'consiglieri agli Stati',a:'Il',da:'dal',al:'al',seats:{CEN:15,PLR:11,PSS:9,UDC:6,VER:3,VLB:1,ALT:1},sc:{},
 full:'Consiglio degli Stati, 46 seggi: ogni legge deve passare anche da qui',
 how:'Ogni legge deve passare anche da qui. I seggi sono due per Cantone (uno per i sei semicantoni), eletti quasi ovunque con il maggioritario: vincono i partiti moderati.'},
NL:{v:'eerste',n:'Eerste Kamer',tot:75,mem:'senatori',a:'La',da:'dalla',al:'alla',seats:{GLA:14,BBP:11,LVP:9,DP:7,CDV:6,CP:5,PVN:4,SVP:3,FN:3,RV:2,PDN:2,SV:0,ALT:9},
 sc:{NL2012:{LVP:16,GLA:19,CDV:11,PVN:10,SVP:8,DP:5,CP:3,ALT:3},NL2017:{LVP:13,CDV:12,DP:10,PVN:9,SVP:9,PVA:8,GLA:4,CP:5,PDN:2,ALT:3}},m0:5,m:16,half:0,pw:1,gov:.95,
 full:'Eerste Kamer, 75 seggi: ogni legge deve passare anche da qui',
 how:'Ogni legge deve passare anche da qui. La scelgono i consigli provinciali, non i cittadini, e non si rinnova insieme alla Tweede Kamer.'},
JP:{v:'consiglieri',n:'Camera dei consiglieri',tot:248,mem:'consiglieri',a:'La',da:'dalla',al:'alla',seats:{LDP:101,CDP:61,DPP:25,ISH:19,SAN:15,JCP:7,REW:6,MIR:1,ALT:13},
 sc:{JP2009:{CDP:109,LDP:83,KMT:20,JCP:7,REW:5,MIN:0,ALT:18},JP2012:{CDP:86,LDP:84,KMT:19,MIN:13,JCP:6,ISH:3,ALT:31}},m0:10,m:12,half:1,pw:1.3,gov:.96,
 full:'Camera dei consiglieri, 248 seggi: se respinge una legge servono i due terzi della Camera dei rappresentanti',
 how:'Può respingere le leggi: la Camera dei rappresentanti le riapprova solo con i due terzi. Metà dei seggi si rinnova ogni tre anni.'}};
Object.keys(D).forEach(k=>{if(CONST_DEF[k])CONST_DEF[k].sen=D[k].v});
/* dove la seconda camera esiste ma non decide, lo diciamo */
const TX={FR:'Senato, 348 seggi: può rallentare una legge, ma l’ultima parola è dell’Assemblée. Il gioco conta solo i voti dell’Assemblée',
PL:'Senat, 100 seggi: può respingere una legge, ma il Sejm lo supera a maggioranza assoluta. Il gioco conta solo i voti del Sejm',
AT:'Bundesrat dei Länder: può solo rinviare quasi tutte le leggi. Il gioco conta solo i voti del Nationalrat',
BE:'Senato, 60 seggi: si occupa quasi solo di riforme istituzionali. Il gioco conta solo i voti della Camera',
IE:'Seanad, 60 seggi: può rallentare una legge, non fermarla. Il gioco conta solo i voti del Dáil',
CA:'Senato, 105 membri nominati: di rado ferma una legge dei Comuni. Il gioco conta solo i voti dei Comuni',
US:'Senato, 100 seggi, due per Stato: per le leggi che non toccano la spesa servono 60 voti',
LU:'Nessuna: la Camera dei deputati è l’unica. Un Consiglio di Stato di ventidue saggi dà pareri sulle leggi, ma non vota',
BR:'Senato federale, 81 seggi, tre per Stato: vota tutte le leggi e giudica il Presidente. Il gioco conta solo i voti della Camera',KR:'Nessuna: l’Assemblea nazionale è l’unica camera dal 1961',AR:'Senato, 72 seggi, tre per provincia: vota tutte le leggi e giudica il Presidente. Il gioco conta solo i voti della Camera dei deputati',AU:'Il Senato approva le leggi con gli stessi poteri della Camera: 76 senatori, dodici per Stato',NZ:'Nessuna: il Consiglio legislativo è stato abolito nel 1951',AL:'Nessuna: l’Assemblea è l’unica camera',SM:'Nessuna: il Consiglio Grande e Generale è l’unica camera',IS:'Nessuna: l’Althing ha una sola camera dal 1991',AD:'Nessuna: il Consiglio Generale è l’unica camera',MT:'Nessuna: la Camera dei rappresentanti è l’unica',
SE:'Nessuna: il Riksdag ha una sola camera dal 1971',RO:'Senato, 134 seggi, eletto lo stesso giorno: secondo il tema decide per ultimo il Senato o la Camera dei deputati. Il gioco conta solo i voti della Camera dei deputati',CZ:'Senato, 81 seggi: può respingere una legge, ma la Camera lo supera con 101 voti. Il gioco conta solo i voti della Camera',NO:'Nessuna: lo Storting ha una sola camera dal 2009',DK:'Nessuna: il Folketing ha una sola camera dal 1953',FI:'Nessuna: l’Eduskunta ha una sola camera'};
const kk=()=>{if(!S||!S.const)return null;const k=CID();return D[k]&&CO().regions.length>2?k:null};
const live=p=>!S.P[p].fixed&&!S.P[p].noseat;
function pr(sh,n,pw,k){const v={};S.plist.forEach(p=>{if(live(p)){const x=Math.pow(Math.max(0,sh[p]||0),pw||1)*(k?k(p):1);if(x>0)v[p]=x}});const t=sum(v)||1;Object.keys(v).forEach(p=>{if(v[p]/t<.5/n)delete v[p]});const o={};S.plist.forEach(p=>o[p]=0);Object.assign(o,largestRem(v,n));return o}
function init(k){const d=D[k],s=S.cid===k?d.seats:d.sc[S.cid];const o={};S.plist.forEach(p=>o[p]=0);
 if(s&&Object.keys(s).filter(p=>s[p]>0).every(p=>S.P[p])){Object.keys(s).forEach(p=>o[p]=s[p]);return o}
 return pr(computeShares().nat,d.tot,1)}
/* la seconda camera di oggi, o null; i vecchi salvataggi la ricevono qui */
function sec(){const k=kk();if(!k)return null;if(!S.c2){S.c2={t:S.t};if(S.const.sen==='none')S.const.sen=D[k].v;S.sseats=init(k)}
 if(S.const.sen==='none')return null;if(!S.sseats||!sum(S.sseats))S.sseats=k==='CH'?states(computeShares(),null):init(k);return D[k]}
const _cl=chambersList;chambersList=function(){const L=_cl.apply(this,arguments),d=sec();if(d)L.push({k:'S',name:d.n,seats:S.sseats,tot:CS2()});return L};
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{sec();const c=pres();if(c)c.y=year()}catch(e){console.log('133n',e.message)}return r};

/* ---------- il voto nelle due camere ---------- */
/* in Svizzera i quattro partiti di governo non sono una coalizione: ognuno vota secondo le sue idee, e chi è fuori non vota contro per principio */
const _sp=support;support=function(pid,l){const s=_sp.apply(this,arguments);if(!S.gov||!l||l.id==='_budget'||pid===S.gov.pm||kk()!=='CH'||!window.collegial110||!collegial110())return s;
 if(S.gov.cab.includes(pid))return s-2.5*clamp((S.gov.psat[pid]||0)/60,0,1.4)+CO133.cab;return S.gov.sup.includes(pid)?s:s+CO133.out};
const CO133={cab:.5,out:1.6,abs:.7};
const _vl=voteLaw;voteLaw=function(l,prop,opts){const r=_vl.apply(this,arguments);const d=r&&r.ch&&sec();if(!d)return r;const s=r.ch.find(x=>x.k==='S'),c=r.ch.find(x=>x.k==='C');if(!s||!c)return r;
 const k=CID();opts=opts||{};
 /* in Svizzera ci si astiene di rado: chi non è convinto vota contro */
 if(k==='CH'&&window.collegial110&&collegial110()&&l.id!=='_budget'){S.plist.forEach(p=>{if(r.by[p]!=='a'||(p===S.me&&S.vover&&S.vover[l.id]==='a')||S.P[p].np||S.P[p].abst||support(p,l,prop,opts)>=CO133.abs)return;r.by[p]='n';[[c,S.seats],[s,S.sseats]].forEach(([x,m])=>{const n=m[p]||0;x.abs-=n;x.no+=n;if(x.pv&&n)x.pv[p]=[0,n,0]})});
  [c,s].forEach(x=>x.pass=opts.absMaj?x.yes>=Math.floor(x.tot/2)+1:x.yes>x.no);r.pass=c.pass&&s.pass;r.yes=c.yes;r.no=c.no;r.abs=c.abs}
 /* sul bilancio la seconda camera non ferma il governo: vale la cifra più bassa (CH), decide la prima (JP), per prassi non si oppone (NL) */
 if(l.id==='_budget'){s.pass=true;s.adv=1;r.pass=c.pass;return r}
 if(opts.absMaj){r.pass=c.pass&&s.pass;return r}
 if(c.pass&&!s.pass){const two=k==='JP'&&c.yes>=Math.ceil(c.tot*2/3);
  if(two){r.pass=true;r.note=d.a+' '+d.n+' la respinge ('+s.yes+' sì, '+s.no+' no), ma la Camera dei rappresentanti la riapprova con i due terzi.'}
  else{r.pass=false;const need=s.no-s.yes+1;r.note=d.a+' '+d.n+' la respinge: '+s.yes+' sì e '+s.no+' no. '+(k==='CH'?'Dopo tre letture e la conferenza di conciliazione la legge cade':k==='NL'?'Senza il suo sì la legge non passa':'Per superarla servivano i due terzi della Camera dei rappresentanti')+'. '+who(r,need)}}
 else if(!c.pass)r.pass=false;
 return r};
/* chi potrebbe cambiare il voto nella seconda camera */
function who(r,need){const L=S.plist.filter(p=>r.by[p]&&r.by[p]!=='y'&&p!==S.me&&(S.sseats[p]||0)>0&&!S.P[p].np).map(p=>({p,n:S.sseats[p]*(r.by[p]==='n'?2:1)})).filter(x=>x.n>=need).sort((a,b)=>(r.by[a.p]==='a'?0:1)-(r.by[b.p]==='a'?0:1)||(S.rel[b.p]||0)-(S.rel[a.p]||0)).slice(0,2);
 return L.length?'Basterebbe il sì di '+L.map(x=>pn(x.p)).join(' o di ')+'.':'Servirebbe il sì di più partiti.'}

/* ---------- come si rinnova ---------- */
/* i 26 Cantoni: voto cantonale (i semicantoni valgono mezzo) e quanto sono più conservatori della loro regione */
const K=[['Zurigo','ZH',1,-.3],['Berna','ML',1,0],['Lucerna','CS',1,.3],['Uri','CS',1,.8],['Svitto','CS',1,1],['Obvaldo','CS',.5,.8],['Nidvaldo','CS',.5,.7],['Glarona','OS',1,.5],['Zugo','CS',1,.3],['Friburgo','ML',1,0],['Soletta','ML',1,.3],['Basilea Città','NW',.5,-1],['Basilea Campagna','NW',.5,0],['Sciaffusa','OS',1,.3],['Appenzello Esterno','OS',.5,.6],['Appenzello Interno','OS',.5,1],['San Gallo','OS',1,.5],['Grigioni','OS',1,.1],['Argovia','NW',1,.4],['Turgovia','OS',1,.7],['Ticino','TI',1,.2],['Vaud','LE',1,-.6],['Vallese','LE',1,.3],['Neuchâtel','ML',1,-.7],['Ginevra','LE',1,-.8],['Giura','ML',1,-.7]];
const far=p=>{const q=S.P[p].pos;return (Math.abs(q[0])+Math.abs(q[1])+Math.abs(q[2]))/3};
/* maggioritario a due turni: chi è lontano dal centro perde i ballottaggi; metà degli uscenti resta */
function states(sh,old){const out={};S.plist.forEach(p=>out[p]=0);const R={};K.forEach(c=>R[c[1]]=(R[c[1]]||0)+c[2]*2);let tot=0;
 CO().regions.forEach(r=>{const n=Math.round(R[r.id]||0);if(!n)return;tot+=n;const v={};S.plist.forEach(p=>{if(live(p)&&!S.P[p].np){const x=Math.pow((sh.reg[r.id]||{})[p]||0,1.15)*Math.exp(-.25*far(p));if(x>0)v[p]=x}});addTo(out,largestRem(v,n))});
 if(old&&sum(old)>0){const f=tot/sum(old),m={};S.plist.forEach(p=>{const x=.5*(old[p]||0)*f+.5*out[p];if(x>.6)m[p]=x});const o={};S.plist.forEach(p=>o[p]=0);return Object.assign(o,largestRem(m,tot))}
 return out}
const _al=allocate;allocate=function(sh){const o=_al.apply(this,arguments);if(o&&o.seats&&kk()==='CH'&&S.const.sen!=='none')o.sseats=states(sh,S.sseats);return o};
const nextR=()=>{const d=D[kk()||''];if(!d||!d.m)return null;let t=d.m0;while(t>S.t)t-=d.m;while(t<=S.t)t+=d.m;return t};
const govN=()=>S.gov?[...new Set([S.gov.pm,...S.gov.cab,...S.gov.sup])].reduce((a,p)=>a+(S.sseats[p]||0),0):0;
function renew(){const k=kk(),d=sec();if(!d||!d.m||S.c2.t===S.t)return;S.c2.t=S.t;const sh=computeShares().nat,old={...S.sseats},tot=sum(old)||d.tot,G=S.gov?govParties():[];
 const f=p=>(G.includes(p)?d.gov:1)*Math.exp(gauss()*.05);
 if(d.half){const h=Math.floor(tot/2),stay=largestRem(old,tot-h),nw=pr(sh,h,d.pw,f),o={};S.plist.forEach(p=>o[p]=(stay[p]||0)+(nw[p]||0));S.sseats=o}else S.sseats=pr(sh,tot,d.pw,f);
 const ch_=S.plist.map(p=>({p,d:(S.sseats[p]||0)-(old[p]||0)})).filter(x=>x.d).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,5);
 const g=govN(),mj=Math.floor(tot/2)+1,me_=S.sseats[S.me]||0;
 const t=g>=mj?'Il governo ha la maggioranza anche qui':'Il governo è in minoranza '+d.al+' '+d.n;
 logm((k==='NL'?'I consigli provinciali eleggono la Eerste Kamer':'Si rinnova metà della Camera dei consiglieri')+': il governo ha '+g+' seggi su '+tot+'.');newsAdd('event',{t:'Rinnovo: '+d.n,c:'Governo a '+g+' seggi su '+tot},2);
 openModal({kind:'msg',kick:k==='NL'?'Elezione della Eerste Kamer':'Rinnovo di metà della Camera dei consiglieri',t,tx:(k==='NL'?'I nuovi consigli provinciali hanno scelto i 75 senatori. ':'Si è votato per metà dei seggi. ')+ch_.map(x=>pn(x.p)+' '+(old[x.p]||0)+' → '+(S.sseats[x.p]||0)).join(', ')+'. Governo: '+g+' seggi su '+tot+', la maggioranza è '+mj+'. '+(g>=mj?'Le leggi del governo hanno la strada libera.':'Ogni legge del governo dovrà trovare voti fuori dalla maggioranza.')+(me_&&!G.includes(S.me)?' Il tuo partito ne ha '+me_+': qui i tuoi voti pesano.':'')})}
const _qp=quarterPendLaws;quarterPendLaws=function(){const r=_qp.apply(this,arguments);try{const d=D[kk()||''];if(d&&d.m&&S.t>-900&&(S.t-d.m0)%d.m===0&&S.t<S.elecT&&S.const.sen!=='none')renew()}catch(e){console.log('133q',e.message)}return r};

/* ---------- schermate ---------- */
const collegio=()=>!!(CID()==='CH'&&window.collegial110&&collegial110());
const US_=()=>CID()==='US'&&S.sseats&&sum(S.sseats)>0?{n:'Senato',how:'Due senatori per Stato. Le leggi che non toccano la spesa hanno bisogno di 60 voti su 100.'}:null;
function card(cls){const d=sec()||US_();if(!d)return '';const g=govN(),tot=CS2(),mj=Math.floor(tot/2)+1,nx=nextR();
 return `<div class="card ${cls||''}" style="margin-top:10px"><h3>${esc(d.n)} · ${tot} seggi, maggioranza a ${mj}</h3>${hemi(S.sseats,order(),tot)}<div class="legend" style="justify-content:center">${order().filter(p=>S.sseats[p]).map(p=>`<span>${sym(p)}${lab(p)} ${S.sseats[p]}</span>`).join('')}</div><p class="note">${!S.gov?'':collegio()?'I quattro partiti di governo hanno '+g+' seggi, ma ognuno vota per conto proprio. ':'Governo e alleati: '+g+' seggi'+(g>=mj?', maggioranza':', in minoranza')+'. '}${esc(d.how)}${nx?' Prossimo rinnovo: '+seasonLabel(nx).toLowerCase()+'.':''}</p></div>`}
const _at=window.aulaTab;if(_at)window.aulaTab=function(){let h=_at.apply(this,arguments);if(collegio())h=h.replace('Il governo ha da solo la maggioranza.','I partiti di governo votano ognuno per conto proprio: la maggioranza si trova legge per legge.');const c=card();if(!c)return h;const i=h.indexOf('<h3 style="margin:16px 0 8px">');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
if(typeof aulaTab==='function'&&window.aulaTab!==aulaTab)try{aulaTab=window.aulaTab}catch(e){}
const _cc=chambersCard;chambersCard=function(){return _cc.apply(this,arguments)+card('span')};
const _st=senText;senText=function(v){const k=CID();if(D[k]&&v===D[k].v)return D[k].full;if(v==='none'&&TX[k]&&CO().regions.length>2)return TX[k];if(v==='none'&&D[k])return 'Abolita';return _st.apply(this,arguments)};
const _hd=headText;headText=function(){const h=_hd.apply(this,arguments);return window.collegial110&&collegial110()&&typeof h==='string'?h.replace('Parlamentare: il governo dipende dalla fiducia','Direttoriale: sette membri dei quattro partiti maggiori, eletti dal Parlamento per tutta la legislatura'):h};
const _ct=constTab;constTab=function(){let h=_ct.apply(this,arguments);if(window.collegial110&&collegial110())h=h.replace(/(<td>Sfiducia<\/td><td>)[^<]*/,'$1Non prevista');if(S.const.dd)h=h.replace(/(<td>Referendum<\/td><td>)[^<]*/,'$1Obbligatorio per la Costituzione, contro le leggi con la raccolta di firme, e iniziative dei cittadini');return h};
/* abolirla o ripristinarla: una riforma costituzionale come le altre */
const _cf=cReforms;cReforms=function(){const L=_cf.apply(this,arguments),k=kk();if(k){const c=S.const,v=(c.pend&&c.pend.sen)||c.sen;L.push('C:sen='+(v==='none'?D[k].v:'none'))}return L};
const _cw=constLaw;constLaw=function(key){const k=kk(),v=/^sen=/.test(key)?key.slice(4):null;if(!k||!v)return _cw.apply(this,arguments);const L=_cw(v==='none'?'sen=none':'sen=senado'),d=D[k];L.id='C:'+key;L.inst={sen:v};L.fund=v==='none';
 L.name=(v==='none'?'Abolizione: ':'Ripristino: ')+d.n;L.d=v==='none'?'Dalle prossime elezioni ogni legge passa da una sola camera.':d.a+' '+d.n+' torna con i poteri di prima, dalle prossime elezioni.';
 if(v==='none'&&k==='CH'){L.g={cet:1,imp:1,rur:-4};['CEN','UDC'].forEach(p=>L.party[p]=(L.party[p]||0)-3)}return L};
const _rr=renderResults;renderResults=function(){const h=_rr.apply(this,arguments);try{const d=sec()||US_(),R=S.lastRes;if(!d||!R||!R.sseats||!sum(R.sseats)||typeof h!=='string')return h;const tot=sum(R.sseats),o=R.prevS||{};
 const c=`<div class="card" style="margin-top:12px"><h3>${esc(d.n)}</h3>${hemi(R.sseats,order(),tot)}<p>${order().filter(p=>R.sseats[p]||o[p]).map(p=>{const x=(R.sseats[p]||0)-(o[p]||0);return esc(pn(p))+' <b>'+(R.sseats[p]||0)+'</b>'+(x?' ('+(x>0?'+':'−')+Math.abs(x)+')':'')}).join(' · ')}</p><p class="note">${esc(d.how)}</p></div>`;return h+c}catch(e){console.log('133r',e.message);return h}};
const _ci=calItems;calItems=function(){const L=_ci.apply(this,arguments);try{const n=ccN();if(CID()!=='IT')L.forEach(x=>Object.keys(x).forEach(f=>{if(typeof x[f]==='string')x[f]=x[f].replace('La Consulta',n.a+' '+n.n)}));
 const nx=sec()&&nextR();if(nx&&nx-S.t<=8){L.push(mk(nx));L.sort((a,b)=>a.t-b.t)}}catch(e){console.log('133c',e.message)}return L};
const mk=t=>{const d=sec();return {t,k:'Elezioni',txt:'Rinnovo: '+d.n,u:t-S.t<=1}};

/* ---------- riforme costituzionali con la procedura del Paese ---------- */
Object.assign(CPROC_TXT,{
CH:'Servono il sì delle due Camere e poi il voto popolare, con la doppia maggioranza: la maggioranza dei votanti e almeno 12 dei 23 voti cantonali.',
IE:'Basta la maggioranza del Dáil, ma poi decide sempre un referendum popolare.',
SE:'Servono due decisioni identiche del Riksdag, a maggioranza semplice, con le elezioni nel mezzo.',
DK:'Il Folketing approva, si va alle elezioni e il nuovo Folketing conferma. Poi serve un referendum: vince il Sì solo se ha la maggioranza e almeno il 40% di tutti gli elettori.',
LU:'Servono due voti della Camera con i due terzi, a tre mesi di distanza. Il gioco li conta insieme.',
BR:'Servono i tre quinti della Camera, 308 su 513, e del Senato.',KR:'Servono i due terzi dell’Assemblea, 200 su 300, e poi il referendum.',AR:'Servono i due terzi del Congresso, e poi un’assemblea costituente eletta apposta.',
AU:'Il Parlamento approva, poi il referendum: servono metà degli elettori e la maggioranza in quattro Stati su sei.',NZ:'Basta una legge. Per durata del mandato, età del voto e sistema elettorale servono i tre quarti della Camera.',AL:'Servono i due terzi dell’Assemblea, 94 su 140.',SM:'Servono i due terzi del Consiglio, 40 su 60.',
IS:'L’Althing approva a maggioranza, poi si vota. Se il nuovo Althing approva lo stesso testo, la riforma entra in vigore.',
AD:'Servono i due terzi del Consiglio Generale, 19 su 28, e poi il referendum.',
MT:'Servono i due terzi della Camera dei rappresentanti, 53 su 79, e nessun referendum per la maggior parte degli articoli.',
RO:'Servono i due terzi dei deputati, 221 su 331, e poi un referendum, valido solo se vota almeno il 30% degli elettori. Nella realtà servono anche i due terzi del Senato: il gioco conta solo la Camera.',
CZ:'Servono i tre quinti dei deputati, 120 su 200, e nessun referendum. Nella realtà servono anche i tre quinti del Senato: il gioco conta solo la Camera.',
NO:'La proposta va depositata prima delle elezioni, con il sì della maggioranza nel gioco; poi il nuovo Storting decide con i due terzi.',
FI:'Prima approvazione a maggioranza semplice, poi le elezioni, poi i due terzi della nuova Eduskunta. Con i cinque sesti si può fare subito.',
BE:'Articolo 195: la Camera dichiara a maggioranza che c’è motivo di rivedere la Costituzione, poi si vota e la nuova Camera decide con i due terzi.',
AT:'Articolo 44: servono i due terzi del Nationalrat. Una revisione totale della Costituzione richiede anche un referendum.',
NL:'Articolo 137: Tweede Kamer ed Eerste Kamer approvano la proposta a maggioranza semplice, poi si vota. La nuova Tweede Kamer e la Eerste Kamer devono confermarla con i due terzi.',
JP:'Servono i due terzi di entrambe le Camere e poi un referendum popolare.',
CA:'Formula 7/50: servono i Comuni e almeno sette province su dieci con metà della popolazione.'});
const both=()=>sec()?['C','S']:['C'];
const mark=(vt,f)=>{vt.ch.forEach(c=>{c.need=Math.ceil(c.tot*cfx(f)-1e-9);c.pass=c.yes>=c.need});vt.pass=vt.ch.every(c=>c.pass);return vt};
const simple=l=>{const vt=voteLaw(l,null,{only:both()});vt.ch.forEach(c=>c.pass=c.yes>c.no);vt.pass=vt.ch.every(c=>c.pass);vt.note=null;return vt};
const two=l=>mark(voteLaw(l,null,{only:both()}),2/3);
const FAM={BR:1,KR:1,AR:1,AU:1,NZ:1,AL:1,SM:1,LU:1,IS:1,AD:1,MT:1,RO:1,CZ:1,NO:1,CH:1,IE:1,SE:1,DK:1,FI:1,BE:1,AT:1,NL:1,JP:1};
const fams=()=>FAM[CID()]&&CO().regions.length>2&&!(S.const&&S.const.cfrac)?CID():null;
const _pv=cVotePreview;cVotePreview=function(l){const k=fams();if(!k)return _pv.apply(this,arguments);if(k==='CZ')return mark(voteLaw(l,null,{only:both()}),.6);const st=S.costit[l.id]||{stage:1};
 if(k==='AT'||k==='JP'||k==='RO'||k==='LU'||k==='AD'||k==='MT'||k==='AL'||k==='SM'||k==='KR'||k==='AR')return two(l);if(k==='BR')return mark(voteLaw(l,null,{only:both()}),.6);if(k==='NZ')return mark(voteLaw(l,null,{only:both()}),.75);if(st.stage==='next2'&&['FI','BE','NL','NO'].includes(k))return two(l);return simple(l)};
const _cs=costitStep;costitStep=function(id){const k=fams();if(!k)return _cs.apply(this,arguments);
 const l=getLaw(id);if(!l)return;const st=S.costit[id]||{stage:1,done:[]},cost=l.cap||2;
 if(S.cap<cost||!S.gov||S.gov.pm!==S.me||['ref','refc','wait','next','ratify'].includes(st.stage))return;S.cap-=cost;
 const show=(vt,note)=>S.modal={kind:'vote',l:id,vt,note};
 const done=(vt,note)=>{delete S.costit[id];applyLaw(l,true);unlock('const');newsAdd('const',{n:lawName(l),ok:true},2.4);logm('Riforma costituzionale approvata: '+lawName(l)+'.');show(vt,note)};
 const fail=(vt,note)=>{delete S.costit[id];ch(S.me,-.3);logm('Riforma costituzionale respinta: '+lawName(l)+'.');const s=vt.ch.find(c=>!c.pass);show(vt,note+(vt.ch.length>1&&s?' A dire no è '+(s.k==='S'?D[k].a.toLowerCase()+' '+D[k].n:({CH:'il ',NL:'la ',JP:'la '}[k]||'')+CO().short)+'.':''))};
 const ref=(vt,note)=>{S.costit[id]={stage:'ref',t:S.t+1};logm(lawName(l)+': si terrà il referendum.');show(vt,note)};
 const next=(vt,note)=>{S.costit[id]={stage:'next'};logm('Primo sì alla riforma: '+lawName(l)+'.');show(vt,note)};
 const again=st.stage==='next2';let vt;
 if(k==='IE'){vt=simple(l);return vt.pass?ref(vt,'Approvata dal Dáil. Ora decidono i cittadini, il prossimo trimestre.'):fail(vt,'Il Dáil vota contro.')}
 if(k==='CH'){vt=simple(l);return vt.pass?ref(vt,vt.ch.length>1?'Approvata dalle due Camere. Il prossimo trimestre decidono il popolo e i Cantoni: servono tutte e due le maggioranze.':'Approvata dal Consiglio nazionale. Il prossimo trimestre decidono il popolo e i Cantoni.'):fail(vt,'Manca la maggioranza.')}
 if(k==='JP'){vt=two(l);return vt.pass?ref(vt,'Approvata con i due terzi. Il prossimo trimestre decide il referendum.'):fail(vt,vt.ch.length>1?'Servivano i due terzi di entrambe le Camere.':'Servivano i due terzi della Camera.')}
 if(k==='AU'){vt=simple(l);return vt.pass?ref(vt,'Approvata dal Parlamento. Il prossimo trimestre decide il referendum: serve il sì degli elettori e di quattro Stati su sei. Finora ne sono passati otto su quarantacinque.'):fail(vt,'Manca la maggioranza.')}
 if(k==='BR'){vt=mark(voteLaw(l,null,{only:both()}),.6);return vt.pass?done(vt,'Approvata con i tre quinti.'):fail(vt,'Servivano i tre quinti.')}
 if(k==='KR'){vt=two(l);return vt.pass?ref(vt,'Approvata con i due terzi. Il prossimo trimestre decide il referendum, e deve votare più di metà degli elettori.'):fail(vt,'Servivano i due terzi.')}
 if(k==='AR'){vt=two(l);return vt.pass?done(vt,'Il Congresso dichiara necessaria la riforma con i due terzi, e la costituente la scrive.'):fail(vt,'Servivano i due terzi.')}
 if(k==='NZ'){vt=mark(voteLaw(l,null,{only:both()}),.75);return vt.pass?done(vt,'Approvata con i tre quarti della Camera.'):fail(vt,'Servivano i tre quarti della Camera.')}
 if(k==='AL'||k==='SM'){vt=two(l);return vt.pass?done(vt,'Approvata con i due terzi.'):fail(vt,'Servivano i due terzi.')}
 if(k==='LU'||k==='MT'){vt=two(l);return vt.pass?done(vt,'Approvata con i due terzi della Camera.'):fail(vt,'Servivano i due terzi della Camera.')}
 if(k==='AD'){vt=two(l);return vt.pass?ref(vt,'Approvata con i due terzi del Consiglio Generale. Il prossimo trimestre decide il referendum.'):fail(vt,'Servivano i due terzi del Consiglio Generale.')}
 if(k==='RO'){vt=two(l);return vt.pass?ref(vt,'Approvata con i due terzi. Il prossimo trimestre decide il referendum: vale solo se vota almeno il 30% degli elettori.'):fail(vt,'Servivano i due terzi dei deputati.')}
 if(k==='AT'){vt=two(l);if(!vt.pass)return fail(vt,'Servivano i due terzi del Nationalrat.');return l.fund?ref(vt,'Approvata con i due terzi. È una revisione totale: il prossimo trimestre decide il referendum.'):done(vt,'Approvata con i due terzi del Nationalrat.')}
 if(k==='CZ'){vt=mark(voteLaw(l,null,{only:both()}),.6);return vt.pass?done(vt,'Approvata con i tre quinti dei deputati.'):fail(vt,'Servivano i tre quinti dei deputati.')}
 if(!again){vt=simple(l);if(!vt.pass)return fail(vt,'Manca la maggioranza per la prima approvazione.');
  if(k==='FI'&&vt.ch[0].yes>=Math.ceil(vt.ch[0].tot*5/6))return done(vt,'Approvata con i cinque sesti: è dichiarata urgente ed entra in vigore senza aspettare le elezioni.');
  return next(vt,k==='IS'?'Primo sì dell’Althing. Dopo le elezioni il nuovo Althing dovrà approvare lo stesso testo.':k==='SE'?'Primo sì del Riksdag. Dopo le elezioni il nuovo Riksdag dovrà votare lo stesso testo.':k==='DK'?'Primo sì del Folketing. Dopo le elezioni il nuovo Folketing dovrà confermarlo, poi si terrà il referendum.':k==='BE'?'La Camera dichiara aperta la revisione. Dopo le elezioni la nuova Camera deciderà con i due terzi.':k==='NL'?'Prima lettura approvata. Dopo le elezioni serviranno i due terzi.':k==='NO'?'La proposta è depositata. Dopo le elezioni il nuovo Storting deciderà con i due terzi.':'Primo sì dell’Eduskunta. Dopo le elezioni serviranno i due terzi.')}
 if(k==='IS'){vt=simple(l);return vt.pass?done(vt,'Il nuovo Althing approva lo stesso testo: la riforma è in vigore.'):fail(vt,'Il nuovo Althing non conferma il testo.')}
 if(k==='SE'){vt=simple(l);return vt.pass?done(vt,'Il nuovo Riksdag conferma lo stesso testo: la riforma è in vigore.'):fail(vt,'Il nuovo Riksdag non conferma il testo.')}
 if(k==='DK'){vt=simple(l);return vt.pass?ref(vt,'Il nuovo Folketing conferma. Il prossimo trimestre c’è il referendum: serve anche il sì del 40% di tutti gli elettori.'):fail(vt,'Il nuovo Folketing non conferma il testo.')}
 vt=two(l);return vt.pass?done(vt,'Confermata con i due terzi: la riforma è in vigore.'):fail(vt,'Dopo le elezioni servivano i due terzi.')};

/* ---------- doppia maggioranza ---------- */
function cant(l,y,rnd){const sh=computeShares(),ids=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed),v={};ids.forEach(p=>{const s=idea(p,l);v[p]=s>1?.8:s<-1?.2:.5});
 const m=w=>{let a=0,b=0;ids.forEach(p=>{a+=(w[p]||0)*v[p];b+=w[p]||0});return b?a/b:.5};const n=m(sh.nat);
 let dir=0,t=0;ids.forEach(p=>{const q=(S.P[p].pos[1]+S.P[p].pos[2])/14;dir+=(sh.nat[p]||0)*(v[p]-.5)*q*4;t+=sh.nat[p]||0});dir=clamp(dir/(t||1)*2,-1,1);
 /* i Cantoni piccoli non rinunciano alla camera dove pesano quanto Zurigo */
 const own=l.id==='C:sen=none',tour=S.ch_&&S.ch_.tour>S.t?.02:0,L=K.filter(c=>sh.reg[c[1]]).map(c=>({n:c[0],w:c[2],y:clamp(y+(m(sh.reg[c[1]])-n)+.07*c[3]*dir+tour-(own?.06+.12*Math.max(0,c[3]+.2):0)+(rnd?gauss()*.015:0),.03,.97)}));
 const tot=L.reduce((a,c)=>a+c.w,0),yes=L.reduce((a,c)=>a+(c.y>.5?c.w:0),0);return {L,tot,yes,need:Math.floor(tot/2)+1,ok:yes>tot/2}}
/* nel voto popolare un partito dà l’indicazione che viene dalle sue idee: chi guida il governo non difende ogni testo */
function idea(p,l){return support(p,l)-(CID()==='CH'&&S.gov&&p===S.gov.pm?5.5:0)}
const _lss=lawSupportShare;lawSupportShare=function(l){if(CID()!=='CH')return _lss.apply(this,arguments);const sh=computeShares().nat;let y=0;PIDS().forEach(p=>{const s=idea(p,l);y+=(sh[p]||0)*(s>1?.8:s<-1?.2:.5)});return y};
/* gli svizzeri diffidano delle novità: passa circa il 73% dei referendum obbligatori e l'11% delle iniziative */
const wary=l=>CID()!=='CH'?0:l.id==='C:sen=none'?.25:l.fund?.155:.125;
const cn=x=>String(x).replace('.5',',5').replace(/^0,5$/,'mezzo');
window.cant133=(l,y,rnd)=>CID()==='CH'&&CO().regions.length>2?cant(l,y,rnd):null;
window.cantTx133=c=>'Cantoni a favore: '+cn(c.yes)+' su '+cn(c.tot)+', ne servono '+c.need;
const _rc=runConfRef;runConfRef=function(id,st){const k=fams();if(k!=='CH'&&k!=='DK'&&k!=='RO')return _rc.apply(this,arguments);const l=getLaw(id),sh=computeShares().nat;let y=0;
 PIDS().forEach(p=>{const s=idea(p,l);y+=(sh[p]||0)*(s>1?.8:s<-1?.2:.5)});const pm=S.gov?S.gov.pm:null;y=clamp(y-wary(l)+(approval()-50)*.005+gauss()*.03,.2,.85);let turn=k==='RO'?.23+RNG()*.32:k==='DK'?.55+RNG()*.17:.4+RNG()*.15;[y,turn]=refEffect(st,y,turn);delete S.costit[id];
 const c=k==='CH'?cant(l,y,1):null,all=y*turn,pop=y>.5,pass=pop&&(c?c.ok:k==='RO'?turn>=.3:all>=.4);refOutcome(st,pass?'y':'n');
 if(pass){applyLaw(l,pm===S.me);if(pm)ch(pm,.3)}else{S.blocked[id]='Respinta dal voto popolare di '+seasonLabel(S.t).toLowerCase()+'.';if(pm){ch(pm,-.6);partnersSat(-4)}if(pm===S.me)S.unity-=5}
 const why=c?(pop&&!c.ok?'Il popolo dice sì, i Cantoni no':pass?'Popolo e Cantoni dicono sì':!pop&&c.ok?'I Cantoni dicono sì, il popolo no':'Popolo e Cantoni dicono no'):k==='RO'?(pass?'Il Sì vince e il voto è valido':pop?'Il Sì vince, ma vota meno del 30%: referendum nullo':'Vince il No'):pass?'Il Sì vince e supera il 40% degli elettori':pop?'Il Sì vince, ma non arriva al 40% degli elettori':'Vince il No';
 newsAdd('ref',{t:why+': «'+lawName(l)+'»',x:'Affluenza al '+pct(turn)},2.3);logm('Voto popolare su «'+lawName(l)+'»: '+pct(y)+' di sì'+(c?', '+cn(c.yes)+' Cantoni su '+cn(c.tot):k==='RO'?', affluenza '+pct(turn):', pari al '+pct(all)+' di tutti gli elettori')+'. '+(pass?'Approvata.':'Respinta.'));
 openModal({kind:'cant133',t:why,n:lawName(l),y,turn,pass,all,c:c&&{yes:c.yes,tot:c.tot,need:c.need,L:c.L.map(x=>[x.n,x.w,Math.round(x.y*100)])}})};
function cantModal(m){const c=m.c;return `<div class="kick">Voto popolare</div><h2>${esc(m.t)}</h2><p class="lead" style="margin:8px 0">«${esc(m.n)}» è ${m.pass?'approvata':'respinta'}.</p>
 <div class="row sp"><span>Sì dei votanti</span><b class="${m.y>.5?'ok':'ko'}">${pct(m.y)}</b></div>${c?`<div class="row sp" style="margin-top:6px"><span>Voti cantonali a favore (ne servono ${c.need})</span><b class="${c.yes>c.tot/2?'ok':'ko'}">${cn(c.yes)} su ${cn(c.tot)}</b></div><div class="ct133">${c.L.slice().sort((a,b)=>b[2]-a[2]).map(x=>`<span class="${x[2]>50?'y':'n'}">${esc(x[0])}${x[1]<1?' ½':''} <b>${x[2]}%</b></span>`).join('')}</div>`:CID()==='RO'?`<div class="row sp" style="margin-top:6px"><span>Affluenza (serve almeno il 30%)</span><b class="${m.turn>=.3?'ok':'ko'}">${pct(m.turn)}</b></div>`:`<div class="row sp" style="margin-top:6px"><span>Sì su tutti gli elettori (ne serve il 40%)</span><b class="${m.all>=.4?'ok':'ko'}">${pct(m.all)}</b></div>`}
 ${CID()==='RO'?'':`<p class="note" style="margin-top:8px">Affluenza ${pct(m.turn)}.</p>`}<button class="btn pri" data-a="mclose" style="width:100%;margin-top:10px">Continua</button>`}
/* prima del voto: dove siamo con i Cantoni e con il 40% */
const _rf=refcampModal;refcampModal=function(m){let h=_rf.apply(this,arguments);try{const k=fams();if(m.rt==='conf'&&k==='RO')h=h.replace('Non serve il quorum: decide chi va a votare.','Il voto è valido solo se partecipa almeno il 30% degli elettori: chi è contrario può anche invitare a restare a casa.');if(m.rt==='conf'&&(k==='CH'||k==='DK')){const l=getLaw(m.id),sh=computeShares().nat;let y=0;PIDS().forEach(p=>{const s=idea(p,l);y+=(sh[p]||0)*(s>1?.8:s<-1?.2:.5)});y=clamp(y-wary(l)+(approval()-50)*.005,.2,.85);
 h=h.replace('Non serve il quorum: decide chi va a votare.',k==='CH'?'Doppia maggioranza: servono la maggioranza dei votanti e quella dei Cantoni. '+cantTx133(cant(l,y))+'.':'Il Sì deve avere la maggioranza e almeno il 40% di tutti gli elettori: oggi sarebbe circa al '+Math.round(y*.635*100)+'%.').replace('Referendum costituzionale',k==='CH'?'Voto popolare e dei Cantoni':'Referendum costituzionale')}}catch(e){console.log('133f',e.message)}return h};

/* ---------- la presidenza della Confederazione gira ogni anno ---------- */
const year=()=>2026+Math.floor(S.t/4);
function pres(){if(!S||!S.gov||!S.const||CID()!=='CH'||!window.collegial110||!collegial110()||CO().regions.length<3)return null;const h=S.ch_||(S.ch_={log:[],pending:[],next:Math.floor(S.t)+2});
 if(!h.pr)h.pr={y:year(),p:S.gov.pm==='UDC'||(S.chF||[]).includes('UDC')?'UDC':S.gov.pm,q:['PLR','UDC','PSS','PSS','CEN','PLR']};
 const F=(S.chF&&S.chF.length?S.chF:[S.gov.pm,...S.gov.cab]).filter(p=>S.P[p]);h.pr.q=h.pr.q.filter(p=>F.includes(p));F.forEach(p=>{if(!h.pr.q.includes(p)&&h.pr.p!==p)h.pr.q.push(p)});
 while(h.pr.q.length<3&&F.length>1){const o=F.filter(p=>p!==h.pr.q[h.pr.q.length-1]);h.pr.q.push(...o)}return h.pr}
function turn(){const r=pres();if(!r||r.y>=year())return;r.y=year();let i=r.q.findIndex(p=>p!==r.p);if(i<0)i=0;r.p=r.q.splice(i,1)[0]||r.p;pres();const mine=r.p===S.me&&[S.gov.pm,...S.gov.cab].includes(S.me);
 logm('Dal 1° gennaio '+r.y+' la presidenza della Confederazione tocca a '+pn(r.p)+'.');newsAdd('event',{t:'Presidenza della Confederazione '+r.y,c:'Tocca a '+pn(r.p)},1.6);
 if(mine){ch(S.me,.1);openModal({kind:'pres133',y:r.y})}else ch(r.p,.05)}
const O={cant:['Il giro dei 26 Cantoni','Per un anno ogni voto popolare parte due punti più in alto nei Cantoni, e il partito cresce un po’ nelle zone rurali',()=>{S.ch_.tour=S.t+4;S.sat.rur=clamp(S.sat.rur+2,0,100);return 'Incontri sindaci, consorzi e scuole dal Lemano ai Grigioni. Fino a '+seasonLabel(S.t+4).toLowerCase()+' i Cantoni ascoltano di più il Consiglio federale.'}],
eur:['Il dossier con l’Unione europea','Imprese più contente e un po’ di crescita; le zone rurali non gradiscono',()=>{S.sat.imp=clamp(S.sat.imp+3,0,100);S.sat.rur=clamp(S.sat.rur-2,0,100);S.econ.dem=(S.econ.dem||0)+.12;return 'Riapri i negoziati sull’accesso al mercato unico. Le imprese applaudono, nelle campagne si teme per la sovranità.'}],
soc:['Il tavolo tra imprese e sindacati','Lavoratori e pensionati più contenti',()=>{S.sat.lav=clamp(S.sat.lav+3,0,100);S.sat.pen=clamp(S.sat.pen+2,0,100);return 'Porti le parti sociali a un’intesa su salari e contratti collettivi.'}]};
function presModal(m){return `<div class="kick">Presidenza della Confederazione</div><h2>Il ${m.y} tocca al tuo partito</h2>`+(m.res?`<p class="lead" style="margin:10px 0">${esc(m.res)}</p><button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`:`<p class="lead" style="margin:10px 0">Chi presiede guida le riunioni e rappresenta il Paese per un anno, senza più poteri degli altri sei. A che cosa dedichi l’anno?</p><div class="stack">${Object.keys(O).map(k=>`<button class="btn" data-a="pres133" data-v="${k}"><b>${O[k][0]}</b><span>${O[k][1]}</span></button>`).join('')}</div>`)}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&S.gov&&!S.over&&S.screen!=='over'&&kk()==='CH')turn()}catch(e){console.log('133p',e.message)}return r};
const _a=act;act=function(a,v){if(a==='pres133'){const m=S.modal;if(m&&m.kind==='pres133'&&!m.res&&O[v]){m.res=O[v][2]();logm('Anno presidenziale: '+O[v][0].toLowerCase()+'.')}render();return}return _a.apply(this,arguments)};
window.presTx133=()=>{const r=pres();return r?'Presidenza '+r.y+': '+pn(r.p)+' · '+(r.y+1)+': '+pn(r.q.find(p=>p!==r.p)||r.q[0]||r.p):''};

GUIDE131.push(()=>{const n=[],k=CID();
 n.push(['La seconda camera','In Italia, Stati Uniti, Svizzera, Paesi Bassi e Giappone una legge può passare in una camera e cadere nell’altra. '+(D[k]?D[k].how+' ':'')+'I Paesi Bassi rinnovano la Eerste Kamer nella primavera del 2027 e poi ogni quattro anni, il Giappone metà dei consiglieri nell’estate del 2028 e poi ogni tre: dopo quel voto il governo può trovarsi in minoranza. Sul bilancio la seconda camera non ti ferma. Trovi i seggi in Parlamento, scheda Aula.']);
 n.push(['Cambiare la Costituzione','Ogni Paese ha la sua procedura, scritta nella scheda Costituzione. In Danimarca, Svezia, Norvegia, Finlandia, Belgio e Paesi Bassi servono due approvazioni con le elezioni nel mezzo: la seconda la voterà il Parlamento nuovo. In Irlanda, Danimarca, Giappone e Svizzera decide poi un referendum.']);
 if(k==='CH')n.push(['Popolo e Cantoni','In Svizzera i partiti di governo non sono una coalizione: ognuno vota secondo le sue idee, legge per legge. Riforme costituzionali e iniziative popolari richiedono la maggioranza dei votanti e quella dei Cantoni, 12 voti su 23: i Cantoni piccoli e rurali pesano quanto Zurigo. Contro una legge ordinaria basta la maggioranza dei votanti. La presidenza della Confederazione gira ogni anno: quando tocca a te scegli a che cosa dedicarla.']);
 return n});

/* emiciclo leggibile anche per le camere piccole (e per i consigli comunali) */
const _he=hemi;hemi=function(seats,ord,total){if(!(total>0&&total<=130))return _he.apply(this,arguments);const R=total<=24?2:total<=60?3:total<=95?4:5,r0=R<4?.55:.45,rows=[];let q=0;for(let i=0;i<R;i++){const r=r0+(1-r0)*i/(R-1);rows.push(r);q+=r}
 const n=rows.map(r=>Math.round(total*r/q));n[R-1]+=total-n.reduce((a,b)=>a+b,0);const P=[];rows.forEach((r,i)=>{for(let j=0;j<n[i];j++)P.push({a:Math.PI*(1-(n[i]===1?.5:j/(n[i]-1))),r})});P.sort((x,y)=>y.a-x.a||x.r-y.r);
 const L=[];ord.forEach(p=>{for(let k=0;k<(seats[p]||0);k++)L.push(p)});const T=182,rd=Math.min(T*(1-r0)/(R-1)*.42,T*Math.PI/Math.max(8,n[R-1])*.42,13);
 return `<svg class="hemi" viewBox="0 0 400 212" role="img" aria-label="Emiciclo">`+P.map((p,i)=>`<circle cx="${(200+Math.cos(p.a)*T*p.r).toFixed(1)}" cy="${(196-Math.sin(p.a)*T*p.r).toFixed(1)}" r="${rd.toFixed(2)}" fill="${L[i]?col(L[i]):'var(--line)'}"/>`).join('')+`<text x="200" y="196" text-anchor="middle" font-family="Big Shoulders Display, sans-serif" font-weight="800" font-size="34" fill="var(--ink)">${total}</text></svg>`};

/* ---------- finestre e stile ---------- */
const _rm=renderModal;renderModal=function(){const m=S&&S.modal;if(m&&(m.kind==='cant133'||m.kind==='pres133'))return '<div class="modal" role="dialog" aria-modal="true"><div class="box">'+(m.kind==='cant133'?cantModal(m):presModal(m))+'</div></div>';return _rm.apply(this,arguments)};
if(typeof document!=='undefined'&&document.createElement&&document.head){const st=document.createElement('style');st.id='st133';st.textContent='.ct133{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}.ct133 span{font-size:13px;padding:3px 9px;border-radius:999px;border:1px solid var(--line)}.ct133 .y{background:color-mix(in srgb,var(--good) 16%,transparent)}.ct133 .n{background:color-mix(in srgb,var(--bad) 14%,transparent)}';document.head.appendChild(st)}
window.CAM133={wary,idea,D,CO133,TX,sec,states,renew,nextR,cant,pres,turn,K,init};
})();
