/* ===== v103: riforme costituzionali autoritarie ===== */
(function(){
const A=[
 {id:'emerg',n:'Poteri speciali di emergenza',lv:10,need:.5,d:'Il governo può agire per decreto nelle crisi: ogni trimestre un punto di capitale in più.',fx(){S.authCap=(S.authCap||0)+1}},
 {id:'media',n:'Controllo dei media pubblici e delle licenze',lv:12,need:.5,d:'Telegiornali e licenze nelle mani del governo: più consenso a chi governa, ma stampa libera e giovani si ribellano.',fx(){satG({cet:-3,stu:-4,gio:-3})}},
 {id:'mag',n:'Controllo politico della magistratura',lv:14,need:.55,d:'Meno rischio di inchieste e bocciature della Corte costituzionale; l’Europa protesta.',fx(){S.authMag=1;satG({cet:-3,imp:-2})}},
 {id:'term',n:'Mandato esteso e niente limiti',lv:12,need:.6,d:'La legislatura si allunga di due anni: elezioni rinviate.',fx(){S.elecT+=8}},
 {id:'ban',n:'Messa al bando dei partiti radicali di opposizione',lv:20,need:.6,d:'I due maggiori partiti di opposizione sono sciolti: crollano nei voti.',fx(){const opp=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&govRole(p)===0&&p!==S.me).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0)).slice(0,2);opp.forEach(p=>{S.P[p].base-=2.5;S.P[p].banned=1;logm(pn(p)+' viene messo fuori legge.')});S.unrest=Math.min(100,(S.unrest||0)+14)}},
 {id:'sen',n:'Abolizione della seconda camera',lv:8,need:.5,only:'bicam',d:'Una sola Camera: leggi più rapide, meno controlli.',fx(){if(S.const)S.const.sen='none'}},
 {id:'abs',n:'Poteri assoluti al capo del governo',lv:30,need:.67,min:50,d:'Elezioni sospese e potere concentrato in una persona: regime autoritario.',fx(){S.elecT+=80;S.regime=S.regime==='junta'?'junta':'autoritario';S.unrest=Math.min(100,(S.unrest||0)+12)}}];
const lab=a=>a<15?'Libero':a<35?'Parzialmente libero':a<65?'Illiberale':'Autoritario';
const pm=()=>S.gov&&S.gov.pm===S.me;
function coalShare(){const tot=Object.values(S.seats).reduce((x,y)=>x+y,0)||1;const ids=[S.gov.pm,...S.gov.cab,...S.gov.sup];return ids.reduce((a,p)=>a+(S.seats[p]||0),0)/tot}
function done(id){return (S.authDone||[]).includes(id)}
function propose(id){
 const a=A.find(x=>x.id===id);if(!a||S.cap<2||done(id)||!pm())return;S.cap-=2;
 const sh=coalShare();const au=S.auth||0;
 if(sh>=a.need||S.regime==='junta'){
  S.authDone=(S.authDone||[]).concat(id);S.auth=Math.min(100,au+a.lv);a.fx();
  S.unrest=Math.min(100,(S.unrest||0)+a.lv*.6);
  if(S.eu&&window.intlIn&&intlIn('eu')){S.eu.rel=clamp(S.eu.rel-a.lv*.6,0,100);M().prem+=a.lv*3}
  if(S.fp)S.fp.us=clamp(S.fp.us-a.lv*.4,0,100);
  logm('Riforma costituzionale approvata: '+a.n.toLowerCase()+'.');
  const au2=S.auth;
  if(au<50&&au2>=50&&window.intlIn&&intlIn('eu')){M().prem+=60;E().dem-=.8;openModal({kind:'msg',kick:'Bruxelles',t:'Sanzioni europee',tx:'L’Unione europea attiva le procedure per violazione dello Stato di diritto: fondi congelati e spread in rialzo.'})}
  if(au<70&&au2>=70){M().prem+=80;try{S.rating.i+=1}catch(e){}openModal({kind:'msg',kick:'Mercati',t:'Declassamento',tx:'Le agenzie di rating declassano il Paese: il potere concentrato spaventa gli investitori.'})}
  S.ui.authMsg='Riforma approvata con il '+Math.round(sh*100)+'% dei seggi. Libertà: '+lab(S.auth)+'.'}
 else{ch(S.me,-.2);S.unity=clamp(S.unity-2,0,100);logm('La riforma costituzionale «'+a.n.toLowerCase()+'» non raggiunge la maggioranza richiesta.');S.ui.authMsg='Respinta: serviva il '+Math.round(a.need*100)+'% dei seggi, ne hai il '+Math.round(sh*100)+'%.'}}
function card(){
 const au=Math.round(S.auth||0);const p=pm();
 const rows=A.filter(a=>!a.only||CO().bicam||S.const&&S.const.sen&&S.const.sen!=='none'&&a.only==='bicam').map(a=>{const d=done(a.id);const lock=a.min&&au<a.min;
  return `<div class="law"><div><b>${a.n}</b> <span class="chip ${d?'up':''}">${d?'In vigore':'serve '+Math.round(a.need*100)+'% dei seggi'}</span><div class="note">${a.d}</div></div>${p&&!d?`<button class="btn sm" data-a="authgo" data-v="${a.id}" ${S.cap<2||lock?'disabled':''}>${lock?'Prima serve «'+lab(a.min)+'»':'Proponi · 2'}</button>`:''}</div>`}).join('');
 return `<div class="card span"><h3>Riforme autoritarie</h3><div class="row sp"><span class="note">Indice di libertà: <b>${lab(au)}</b></span><b class="mono ${au>=50?'ko':''}">${au}/100</b></div><div class="meter"><i style="width:${au}%;background:${au>=50?'var(--bad)':au>=15?'var(--warn)':'var(--accent)'}"></i></div><p class="note" style="margin:6px 0">Concentrare il potere aiuta chi governa a vincere le elezioni e a legiferare, ma l’Europa, i mercati e i giovani reagiscono e la tensione sociale sale.</p><div class="stack">${rows}</div>${S.ui.authMsg?`<p class="note" style="margin-top:6px">${esc(S.ui.authMsg)}</p>`:''}</div>`}
const _ct=constTab;constTab=function(){const h=_ct.apply(this,arguments);if(!S.gov)return h;const i=h.lastIndexOf('</div>');return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
const _ut=util;util=function(p,g,r){let v=_ut(p,g,r);const au=S.auth;if(au>0&&S.gov){const role=govRole(p.id);v+=(role>0?1:-.6)*au*.005;if(p.banned)v-=3}return v};
const _eq=endQuarter;endQuarter=function(){if(S&&S.authCap&&S.gov&&S.gov.pm===S.me){const r=_eq.apply(this,arguments);S.cap=Math.min(9,S.cap+S.authCap);return r}return _eq.apply(this,arguments)};
if(typeof ccRisk==='function'){const _cc=ccRisk;ccRisk=function(){const r=_cc.apply(this,arguments);if(S&&S.authMag&&r&&typeof r.r==='number')return {...r,r:r.r*.25};return r}}
const _act=act;act=function(a,v){if(a==='authgo'){propose(v);render();return}return _act.apply(this,arguments)};
})();
