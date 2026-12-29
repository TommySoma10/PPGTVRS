/* La storia lunga giocata tutta, da ogni partito di partenza: node bots/prova-saga.js index.html IT [semi] [modo] [solo,sigle]
   modo: caso (scelte a caso), prima, seconda, terza. Risponde davvero a ogni finestra. Esce con «FALLITE n». */
const [,,file,cid='IT',semi='1',modo='caso',solo='']=process.argv;
require('../th.js')(require('path').resolve(file),`
const SEMI=${+semi},MODO=${JSON.stringify(modo)},CID_=${JSON.stringify(cid)},SOLO=${JSON.stringify(solo)};let ko=0,ERR={};const no=(x,c)=>{ko++;ERR[x]=(ERR[x]||0)+1;if(ERR[x]<3)console.log('NO',c||'',x)};
const _l=console.log;console.log=function(...a){if(/^(1\\d\\d[a-z]*|mon135|\\d+w)$/.test(String(a[0]))||/171/.test(String(a[0])))no('errore interno '+a.join(' '));else _l.apply(console,a)};
const d=SAGA171.DATI[CID_],k0=d.cap[0][0];
function gioca(pid,seme){let s=seme*7919+13;RNG=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};
 Object.assign(SETUP,{cid:k0,pid,mode:'camp',diff:'norm',saga:CID_,tut:false});act('start');S.wkmode='q';S.tut=null;const R={pid,el:0,gov:0,f:[],kb:0,seggi:[],cap:{}};let n=0,fermo=0,ult='';const t0=Date.now();
 while(S.t<4&&n++<9000&&!S.over){const sig=S.t+S.screen+(S.modal?S.modal.kind+S.modal.id+!!S.modal.res:'')+S.queue.length+(S.camp?S.camp.week:'')+S.saga.st.length;fermo=sig===ult?fermo+1:0;ult=sig;if(fermo>25){no('fermo in '+S.screen+' '+(S.modal&&S.modal.kind+'/'+S.modal.id)+' '+(2026+S.t/4),pid);break}
  R.cap[S.cid]=1;try{
  if(S.modal){const m=S.modal;if(m.kind==='event'&&m.res==null){const e=evById(m.id),L=e.ch.length;let i=MODO==='prima'?0:MODO==='seconda'?Math.min(1,L-1):MODO==='terza'?L-1:Math.floor(RNG()*L);eventChoose(i);if(S.modal===m&&m.res==null)no('evento senza esito '+m.id,pid);if(/undefined|NaN|\\bnull\\b|\\{[A-Z]/.test(m.res+' '+e.t+' '+(typeof e.tx==='function'?e.tx(m.ctx):e.tx)))no('testo sporco '+m.id+' '+m.res,pid)}
   else{const h=typeof m.tx==='string'?m.t+m.tx:'';if(/undefined|NaN|\\{[A-Z]/.test(h))no('testo sporco '+h.slice(Math.max(0,h.search(/undefined|NaN|\{[A-Z]/)-60),h.search(/undefined|NaN|\{[A-Z]/)+50),pid);act('mclose');if(S.modal===m){S.modal=null;if(S.queue.length)popModal()}}continue}
  if(S.screen==='gov'||S.screen==='ai'){if(S.gov&&S.gov.pm===S.me){R.gov++;if(QT4(S.t)===3)S.budgetT=S.t}endQuarter();
   const nat=computeShares().nat,tot=Object.values(nat).reduce((a,b)=>a+b,0);if(!(Math.abs(tot-1)<.01))no('quote '+tot,pid+' '+S.t);if(!S.P[S.me]||!S.plist.includes(S.me))no('il tuo partito non c’è più',pid+' '+S.t);
   Object.keys(S.seats).forEach(p=>{if(S.seats[p]<0)no('seggi negativi '+p,pid);if(S.seats[p]>0&&!S.plist.includes(p)&&!S.P[p])no('seggi a chi non esiste '+p)});if(S.gov&&S.gov.pm!=='TEC'&&!S.plist.includes(S.gov.pm))no('governo di chi non esiste '+S.gov.pm,2026+S.t/4);
   ['g','u','i','debt','def'].forEach(k=>{if(!isFinite(E()[k]))no('economia '+k)})}
  else if(S.screen==='campaign')act('endweek');
  else if(S.screen==='results'){R.el++;const v=Object.values(S.seats).reduce((a,b)=>a+b,0);R.seggi.push(Math.round(2026+S.t/4)+':'+v+' '+S.plist.filter(p=>(S.lastRes.nat[p]||0)>.02).sort((a,b)=>S.lastRes.nat[b]-S.lastRes.nat[a]).map(p=>SAGA171.conc(p)+' '+Math.round(S.lastRes.nat[p]*100)).join(' '));startFormation()}
  else if(S.screen==='formation')act('giveup');else break}catch(e){no('eccezione '+e.message+' '+(e.stack||'').split('\\n')[1],pid+' '+(2026+S.t/4)+' '+S.screen);S.modal=null;if(ERR['x'+pid]>9)break;ERR['x'+pid]=(ERR['x'+pid]||0)+1}}
 R.fine=2026+S.t/4;R.over=S.over&&S.over.why;R.si=S.saga.st.filter(x=>x.ok).length;R.no=S.saga.st.length-R.si;R.st=S.saga.st;R.kb=Math.round(JSON.stringify(S).length/1024);R.ms=Date.now()-t0;R.me=S.P[S.me]&&S.P[S.me].name;R.ultimo=S.log.length;R.sig=S.cid;return R}
const TUTTI=[];C[k0].parties.filter(p=>!p.np&&!p.fixed&&(!SOLO||SOLO.split(',').includes(p.id))).forEach(p=>{for(let s=1;s<=SEMI;s++)TUTTI.push(gioca(p.id,s))});
TUTTI.forEach(r=>_l(r.pid,'fine',r.fine,'voti',r.el,'trim. al governo',r.gov,'fatti sì/no',r.si+'/'+r.no,'KB',r.kb,'ms',r.ms,'capitoli',Object.keys(r.cap).length,'ora',r.me,r.over||''));
if(process.env.DET){_l(TUTTI[0].seggi.join('\\n'));_l(TUTTI[0].st.map(x=>x.i+' '+(2026+x.t/4)+' '+(x.ok?'sì':'NO '+x.x)).join(' | '))}
/* dopo la partita lunga gli scenari devono essere come prima */
newGame(k0,C[k0].parties[0].id,'camp');if(S.saga)no('la storia lunga resta accesa in uno scenario');if(C[k0].seats!==C[k0].seats||SAGA171.tolti())no('capitolo non ripulito');
_l('partite',TUTTI.length,'FALLITE',ko,JSON.stringify(ERR));
`);
