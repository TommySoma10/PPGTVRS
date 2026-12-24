/* ===== v157: realismo — il freno alla crescita vale per ogni comando, chi lascia il governo non recupera voti in un giorno ===== */
(function(){
/* dalla v130 i moduli nuovi avevano aggiunto comandi (voto del gruppo, scandali, trame, scene) che saltavano il freno: qui si rimette attorno a tutti */
const B=window.brake115;
act=B(act);campAction=B(campAction);campAction2=B(campAction2);endQuarter=B(endQuarter);endWeek=B(endWeek);closeWeek=window.closeWeek=B(closeWeek);
/* la scelta del leader vale così com'è: in Svizzera e negli Stati Uniti un'astensione veniva contata come un no */
const _su=support;support=function(p,l){const o=S&&l&&p===S.me&&S.vover&&S.vover[l.id];return o?{y:6,n:-6,a:0}[o]:_su.apply(this,arguments)};
/* un leader nuovo negli altri partiti: la spinta arriva in un anno, non in un giorno */
const _lc=leaderChanges;leaderChanges=function(){let w=null,n=null;try{w=computeShares().nat;n=Object.fromEntries(S.plist.map(p=>[p,S.P[p].leader]))}catch(e){}
 const r=_lc.apply(this,arguments);try{if(w&&S.gov&&S.plist.some(p=>n[p]&&p!==S.me&&n[p]!==S.P[p].leader)){const z=computeShares().nat,d=Math.max(...S.plist.map(p=>Math.abs((z[p]||0)-(w[p]||0))));if(d>.025){const k=.025/d;pinPolls(Object.fromEntries(S.plist.map(p=>[p,(w[p]||0)+((z[p]||0)-(w[p]||0))*k])),4)}}}catch(e){console.log('149l',e.message)}return r};

/* il ciclo mondiale: ogni tanto arriva una recessione che nessun governo nazionale ha provocato, e poi la ripresa */
const W=()=>S.mond||(S.mond={q:0,last:S.t});
const live=()=>!!(S&&S.P&&S.gov&&S.econ&&!S.preview&&!CO().city&&!S.hot);
const TX='Le economie più grandi si fermano insieme. Per circa un anno la crescita cala e la disoccupazione sale, poi arriva la ripresa. Non dipende da te, ma chi governa ne risponde lo stesso: aiuti e investimenti costano deficit, i tagli peggiorano la caduta.';
const _es=econStep;econStep=function(){const m=live()?W():null,e=E();if(m){
  if(!m.q&&S.t-m.last>=8&&S.t-(S.t00||0)>=4&&!(S.screen==='campaign')&&S.elecT-S.t>1&&RNG()<.035){m.q=8;m.f=.8+RNG()*.6;m.last=S.t;m.n=(m.n||0)+1;logm('Recessione mondiale: gli ordini crollano in tutti i Paesi.');newsAdd('event',{t:'Recessione mondiale',c:'Crolla il commercio, tremano le Borse'},2.4);bumpIssue(0,1.4);bumpIssue(1,1.2);openModal({kind:'msg',kick:'Economia mondiale',t:'Recessione mondiale',tx:TX})}
  if(m.q>0){const f=m.f||1;if(m.q>5){e.dem-=1.15*f}else if(m.q===4){logm('L’economia mondiale riparte.')}if(m.q<=4)e.dem+=.35*f;m.q--;if(!m.q)m.last=S.t}}
 const u0=e.u,r=_es.apply(this,arguments);/* i prezzi scendono malvolentieri: la deflazione resta rara */if(m&&e.i<.7)e.i=.7-(.7-e.i)*.45;if(m&&e.g<0)e.u=Math.min(30,e.u+Math.min(.35,-e.g*.12));return r};
window.MONDO149={W,avvia(){const m=W();m.q=8;m.f=1}};
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>[['Chi vota contro la linea','In ogni voto qualche parlamentare può disobbedire, anche nel tuo gruppo e anche se sei all’opposizione. Succede di più quando l’unità del partito è bassa, quando i tuoi eletti sono poco fedeli e quando imponi una linea che non condividono. Dopo il voto vedi i nomi: puoi espellerli o lasciar correre.'],['Quando cambia il governo','Chi lascia la guida del governo non recupera subito i voti persi: gli elettori ci mettono circa un anno e mezzo. Lo stesso vale per chi arriva: né premi né colpe immediate. Se il capo del governo resta dello stesso partito, il gradimento riparte quasi da dov’era.'],['Recessione mondiale','Circa una volta ogni dieci anni l’economia di tutto il mondo si ferma. Per un anno la crescita cala e la disoccupazione sale, poi arriva la ripresa. Puoi attutirla con la spesa, ma il deficit cresce.']]);
})();
