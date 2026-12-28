/* La storia lunga da un anno a scelta. Uso: node bots/prova-saga-anni.js index.html dati|gioca IT,ES [trimestri]
   dati: comincia davvero da OGNI anno proposto e confronta il Paese con i libri. gioca: da alcuni anni, e da ogni governo tecnico, gioca rispondendo a ogni finestra. */
const [,,file,cosa='dati',paesi='',trim='24']=process.argv;
require('../th.js')(require('path').resolve(file),`(function(){
const COSA=${JSON.stringify(cosa)},QUANTI=${+trim};let ko=0;const ERR={};const no=(x,c)=>{ko++;const k=x.replace(/[-\\d.]+/g,'#');ERR[k]=(ERR[k]||0)+1;if(ERR[k]<4)_l('NO',c||'',x)};
const _l=console.log;console.log=function(...a){if(/^(1\\d\\d[a-z]*|mon135|\\d+w)$/.test(String(a[0]).split(' ')[0])||/171|193/.test(String(a[0])))no('errore interno '+a.join(' '));else _l.apply(console,a)};
themeBtn=()=>'';const N=ANNO193,A=SAGA171,K=(${JSON.stringify(paesi)}||Object.keys(A.DATI).join(',')).split(',');
const foto=k=>{const c=C[k],o={};Object.keys(c).sort().forEach(x=>o[x]=c[x]);return JSON.stringify(o)};
let inizi=0,partite=0,elez=0,mx=0,dv=0,dn=0;const RI={};
const via=(c,x,i,seme)=>{let s=seme;RNG=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};act('saga171',c);act('anno171',String(x.v));const h=renderSetup();if(/undefined|NaN|\\[object/.test(h.slice(h.indexOf('a193'),h.indexOf('a193')+60000)))no('testo sporco nel menu',c+x.n);
 const P=C[SETUP.cid].parties.filter(p=>!p.np&&!p.fixed&&p.tgt>=.6);const p=P[i%P.length];act('setp',p.id);SETUP.tut=false;SETUP.diff='norm';SETUP.mode='camp';act('start');S.wkmode='q';S.tut=null;return p};
for(const c of K){const d=A.DATI[c],L=N.anni(c);
 if(COSA==='dati'){const prima={};d.cap.forEach(([k])=>{prima[k]=foto(k)});
 L.forEach((x,i)=>{const w=c+' '+x.n;let p;try{p=via(c,x,i,i*97+5)}catch(e){no('eccezione '+e.message+(e.stack||'').split('\\n')[1],w);return}inizi++;const Y=x.y;
  if(!S.saga||S.saga.c!==c)return no('la storia lunga non è accesa',w);if(S.me!==p.id)no('partito sbagliato',w);if(S.t!==S.elecT||S.screen!=='campaign')no('non comincia dalla campagna '+S.t+' '+S.elecT+' '+S.screen,w);
  const n=computeShares().nat,o=N.voti(c,x.v),tot=S.plist.filter(q=>!S.P[q].fixed).reduce((a,q)=>a+(o[A.conc(q)]||0),0);let peg=0;
  if(!x.primo){S.plist.forEach(q=>{const v=o[A.conc(q)];if(v==null||S.P[q].fixed)return;const e=Math.abs(n[q]*100-v*100/Math.max(tot,1));dv+=e;dn++;if(e>peg)peg=e});if(peg>2.5)no('voti lontani dai libri di '+peg.toFixed(1),w);mx=Math.max(mx,peg);
   const manca=Object.keys(o).filter(k=>o[k]>=4&&!A.loc(k));if(manca.length)_l('avviso',w,'nei voti ma non in campo',manca.join(),manca.map(k=>o[k]).join())}
  if(new Set(S.plist).size!==S.plist.length)no('partito doppio',w);S.plist.forEach(q=>{const P=S.P[q];if(!P||!P.name||!P.leader||!P.pos||P.pos.some(z=>!isFinite(z)))no('partito rotto '+q,w)});
  const nomi=S.plist.filter(q=>!S.P[q].np).map(q=>S.P[q].name);if(new Set(nomi).size!==nomi.length)no('due partiti con lo stesso nome',w+' '+nomi.join());
  if(S.gov.pm!=='TEC'&&!S.plist.includes(S.gov.pm))no('governo di chi non c’è '+S.gov.pm,w);[...S.gov.cab,...S.gov.sup].forEach(q=>{if(!S.plist.includes(q))no('alleato che non c’è '+q,w)});if(new Set([S.gov.pm,...S.gov.cab,...S.gov.sup]).size!==1+S.gov.cab.length+S.gov.sup.length)no('alleato doppio',w);
  const sg=Object.values(S.seats).reduce((a,b)=>a+b,0);if(sg<C[S.cid].seats*.66||sg>C[S.cid].seats*1.45)no('seggi '+sg+' su '+C[S.cid].seats,w);
  const flat=S.coal.flat();if(new Set(flat).size!==flat.length)no('partito in due liste',w);S.plist.filter(q=>!S.P[q].np&&!S.P[q].fixed).forEach(q=>{if(!flat.includes(q))no('fuori da ogni lista '+q,w)});
  if(isEuro()!==(!!(d.euro||c==='IT')&&S.t>=A.Q(d.euro||1999,0)))no('moneta sbagliata: euro '+isEuro(),w);const m=C[S.cid].mon;if(!isEuro()&&!(m&&m.k>0&&m.gdp>0))no('senza moneta',w);
  if(!x.primo){const at=LAWS.filter(l=>l.base&&l.cc===CID()&&l.y0<=Y&&(!l.y1||Y<=l.y1)).map(l=>l.id),in_=S.passed.filter(id=>(LAWS.find(l=>l.id===id)||{}).base);if(!at.length)no('nessuna legge in vigore',w);if(at.some(z=>!S.passed.includes(z))||in_.some(z=>!at.includes(z)))no('leggi in vigore sbagliate',w);
   d.fatti.forEach(f=>{if((f.t<=S.t)!==!!S.saga.f[f.id])no('fatto fuori posto '+f.id,w)})}
  const e=E();['g','u','i','debt','def','yld'].forEach(z=>{if(!isFinite(e[z]))no('economia '+z,w)});if(e.def<-9||e.def>16)no('deficit di partenza '+e.def.toFixed(1),w);if(e.yld>40||e.yld<-1)no('tassi '+e.yld.toFixed(1),w);
  if(S.sseats&&CO().bicam&&!Object.values(S.sseats).some(z=>z>0))no('Senato vuoto',w);if(CO().bicam&&!(S.pres&&S.pres.until>S.t))no('Quirinale scaduto',w);if(c==='FR'&&!(S.semi&&S.plist.includes(S.semi.party)&&(S.preFirst||S.semiT>S.t)))no('Eliseo '+JSON.stringify(S.semi)+S.semiT,w);
  try{render()}catch(z){no('schermo '+z.message,w)}
  if(N.su())no('la fotografia è rimasta montata',w);A.pulisci();d.cap.forEach(([k])=>{if(foto(k)!==prima[k]){no('capitolo cambiato '+k,w);prima[k]=foto(k)}})})}
 else{const M=L.slice(1),q=M.length;[...new Set([...[.12,.4,.66,.9].map(f=>M[Math.min(q-1,Math.floor(q*f))]),...M.filter(x=>N.foto(c,x.v).gov.pm==='TEC')])].forEach((x,i)=>{const w=c+' '+x.n,p=via(c,x,i,i*331+17),t0=S.t;partite++;let n=0,fermo=0,ult='';
  while(S.t<t0+QUANTI&&n++<3000&&!S.over){const sig=S.t+S.screen+(S.modal?S.modal.kind+S.modal.id+!!S.modal.res:'')+S.queue.length+(S.camp?S.camp.week:'')+S.saga.st.length;fermo=sig===ult?fermo+1:0;ult=sig;if(fermo>25){no('fermo in '+S.screen+' '+(S.modal&&S.modal.kind+'/'+S.modal.id),w);break}
   try{if(S.modal){const m=S.modal;if(m.kind==='event'&&m.res==null){const e=evById(m.id);eventChoose(Math.floor(RNG()*e.ch.length));if(/undefined|NaN|\\{[A-Z]/.test(m.res+' '+(typeof e.tx==='function'?e.tx(m.ctx):e.tx)))no('testo sporco '+m.id,w)}else{act('mclose');if(S.modal===m){S.modal=null;if(S.queue.length)popModal()}}continue}
    if(S.screen==='gov'||S.screen==='ai'){if(S.gov&&S.gov.pm===S.me&&QT4(S.t)===3)S.budgetT=S.t;endQuarter();const v=Object.values(computeShares().nat).reduce((a,b)=>a+b,0);if(Math.abs(v-1)>.01)no('quote '+v,w);if(!S.plist.includes(S.me))no('il tuo partito non c’è più',w);if(S.gov&&S.gov.pm!=='TEC'&&!S.plist.includes(S.gov.pm))no('governo di chi non esiste',w)}
    else if(S.screen==='campaign')act('endweek');else if(S.screen==='results'){elez++;startFormation()}else if(S.screen==='formation')act('giveup');else break;
    if(n%7===0)render()}catch(e){no('eccezione '+e.message+(e.stack||'').split('\\n')[1],w+' '+S.screen);S.modal=null;if(ERR[w]>6)break;ERR[w]=(ERR[w]||0)+1}}
  RI[w]=p.id+' → '+(2026+S.t/4)+(S.over?' '+S.over.why:'')})}}
if(COSA==='dati')_l('partenze',inizi,'· distanza media dai voti veri',(dv/dn).toFixed(2),'massima',mx.toFixed(2),'punti');else _l('partite',partite,'elezioni',elez,JSON.stringify(RI));
_l('anni a scelta ('+COSA+') FALLITE',ko,JSON.stringify(ERR))})()`);
