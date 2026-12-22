/* ===== v93: un turno a settimana (13 settimane = 1 trimestre) ===== */
(function(){
const W=1/13,EPS=1e-9;
const GE=(a,b)=>a+EPS>=b;
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const wmode=()=>typeof S!=='undefined'&&S&&S.wkmode==='w';
let WKRUN=false;
window.WK_isWeekly=wmode;
/* date con frazioni di trimestre */
const _sl=seasonLabel;seasonLabel=function(t){return _sl(Math.floor(t+EPS))};
/* tempo "adesso" in trimestri frazionari */
const nowT=()=>S.t+(S.wk||0)/13;
const wlabel=n=>n+(n===1?' settimana':' settimane');

/* 1) pipeline legislativa a settimane */
function norm(base,now){const ch=[];
 (S.pipe||[]).forEach(it=>{if(it.dw===it.due)return;const dq=it.due-base;const old=it.due;let w;
  if(it.stage==='conv')w=Math.round(Math.max(1,dq)*4.5);else if(it.stage==='comm')w=Math.max(2,Math.round(dq*4));else{it.dw=it.due;return}
  it.due=now+w*W;it.dw=it.due;ch.push({it,old,w})});return ch}
const _pipeStep=pipeStep;
pipeStep=function(){
 if(!(wmode()&&WKRUN))return _pipeStep.apply(this,arguments);
 if(!S.pipe||!S.pipe.length)return;
 const t0=S.t;S.t=t0+(S.wk||0)/13;const tt=S.t;
 try{
  norm(tt,tt);
  if(!S.gov||S.gov.pm!==S.me){S.t=t0;return _pipeStep.apply(this,arguments)}
  S.pipe.slice().forEach(it=>{
   if(it.stage==='comm'){
    if(GE(S.t,it.due)){it.ready=true;
     if(!pipeNeedsMe(it))pipeClose(it,true);
     else{if(!it.alert){it.alert=1;logm('Commissione conclusa su «'+lawName(it.l0)+'»: servono le tue scelte (scheda Leggi).')}
      else if(GE(S.t,it.due+2*W))pipeClose(it,true)}}
   }else if(it.stage==='rinvio'&&GE(S.t,it.since+6*W)){it.sc*=.85;it.l=pScale(it.l,.85);it.final=true;it.stage='wait';logm('Il testo di «'+lawName(it.l)+'» viene modificato d’ufficio per recepire il rinvio.')}
   else if(it.stage==='conv'&&GE(S.t,it.due))pipeConvert(it)});
  let slots=1+((S.unity>=70&&(S.wk||0)%2===0)?1:0);
  const wait=S.pipe.filter(it=>it.stage==='wait').sort((a,b)=>(b.prio?1:0)-(a.prio?1:0)||(a.waitSince||0)-(b.waitSince||0));
  wait.forEach(it=>{
   if(it.final){pipeFinish(it);return}
   if(!GE(S.t,(it.waitSince||0)+W))return;
   if(slots<=0){if(!it.msgFull){it.msgFull=1;logm('Calendario dell’aula pieno: «'+lawName(it.l)+'» aspetta la prossima settimana.')}return}
   slots--;it.msgFull=0;pipeVote(it);
   if(S.pipe.includes(it)&&it.stage==='wait'&&it.rd===2&&!it.ob&&!((it.l.cost||0)>=.006)&&slots>0){slots--;logm('Il Senato esamina subito «'+lawName(it.l)+'» (calendario rapido).');pipeVote(it)}});
  norm(tt,tt);
 }finally{S.t=t0}};
function fixTexts(ch){ch.forEach(({it,old,w})=>{const o=_sl(Math.floor(old+EPS));const n=wlabel(w);
  const rp=s=>typeof s==='string'?s.split('entro '+o).join('entro '+n+' ('+seasonLabel(it.due)+')'):s;
  if(S.modal&&S.modal.tx)S.modal.tx=rp(S.modal.tx);if(S.log&&S.log[0])S.log[0].s=rp(S.log[0].s);
  if(S.modal&&S.modal.tx)S.modal.tx=S.modal.tx.replace(/Esame in \d trimestr[eio]/,'Esame in '+n);
  if(S.log&&S.log[0])S.log[0].s=S.log[0].s.replace(/esame in \d trimestr[eio]/,'esame in '+n)})}
pipeNow=(function(o){return function(it){
 if(!wmode())return o(it);
 const wl=Math.max(0,Math.ceil((it.due-nowT())*13-EPS));
 if(it.stage==='conv')return 'Il decreto è già in vigore. Entro '+wlabel(wl)+' il Parlamento deve convertirlo in legge, altrimenti decade e gli effetti vengono annullati.';
 if(it.stage==='comm'){
  if(!it.ready)return 'La commissione esamina il testo: mancano '+wlabel(wl)+'. Poi, se servono tue scelte, te lo segnalo; altrimenti il testo va da solo in aula.';
  return 'La commissione ha finito. Decidi gli emendamenti e i pareri qui sotto, poi «Vai in aula». Se non decidi tu, entro due settimane si chiude da sola senza concessioni.'}
 if(it.stage==='wait')return it.final?'Testo modificato: sarà promulgato la prossima settimana.':'Il testo è in calendario: sarà votato in aula la prossima seduta'+(it.rd>1?' (voto al Senato)':'')+'. L’aula vota un provvedimento a settimana.';
 return o(it)}})(pipeNow);
const _pe=pipeEnter;
pipeEnter=function(){const r=_pe.apply(this,arguments);if(wmode())fixTexts(norm(S.t,nowT()));return r};
/* decreti: creati dentro act() (non passano da pipeEnter) */

/* eventi, sondaggio flash e scadenze della settimana */
const _evr=evRoll;evRoll=function(){return (wmode()&&WKRUN)?false:_evr.apply(this,arguments)};
function weeklyNews(){
 try{
  const sh=pollNow();const me=S.me;const prev=S.wkSh&&S.wkSh[me]!=null?S.wkSh[me]:null;S.wkSh=sh;
  if(prev!=null&&Math.abs(sh[me]-prev)>=.003)logm('Sondaggio della settimana: '+S.P[me].name+' '+fmt1(sh[me]*100)+'% ('+(sh[me]>prev?'+':'−')+fmt1(Math.abs(sh[me]-prev)*100)+').');
  const pm=S.gov&&S.gov.pm===S.me;
  if(S.modal)return;
  if(RNG()<.12*Math.min(OPT('evFreq'),1.4)){
   if(pm){const pool=GEV.filter(e=>!e.cond||e.cond());const ev=pickEv(pool,8);if(ev)openEvent(ev,'g')}
   else if(S.gov){const ev=pickEv(OEV,6);if(ev)openEvent(ev,'o')}}
  const wl=S.wk;
  if(S.t%4===3&&S.budgetT!==S.t&&pm&&[4,8,11].includes(wl)){const left=13-wl;logm('Legge di bilancio: mancano '+left+' settimane al 31 dicembre'+(left<=2?'. Se non è approvata scatta l’esercizio provvisorio.':'.'))}
  (S.refs||[]).filter(r=>r.t===S.t+1&&wl===9).forEach(()=>logm('Il referendum è fra quattro settimane.'));
 }catch(e){}}
/* 2) turno settimanale */
function closeWeek(){
 if(S.screen!=='gov'&&S.screen!=='ai'){render();return}
 S.wk=(S.wk||0)+1;
 WKRUN=true;
 try{
  if(S.wk>=13){S.wk=0;const left=S.cap;endQuarter();if(S.screen==='gov'||S.screen==='ai')S.cap=Math.max(0,Math.min(7,left+OPT('cap',3)-2+(approval()>=55?1:0)-(S.unity<35?1:0)));render();return}
  S.wkLog=[];
  pipeStep();
  if(S.wk%2===0)S.cap=Math.min(7,S.cap+1);
  weeklyNews();try{if(window.INTL_TICK&&S.gov)INTL_TICK()}catch(e){}
  if(S.gov&&S.gov.pm===S.me&&S.wk===6)logm('Metà trimestre: '+seasonLabel(S.t)+', settimana 7. Il calendario dell’aula resta di un provvedimento a settimana.');
 }finally{WKRUN=false}
 render()}
window.closeWeek=closeWeek;
const _act=act;
act=function(a,v){
 if(a==='rhythm'){if(S&&!(S.wk>0)){S.wkmode=S.wkmode==='w'?'q':'w';ls.set('pp_rhythm',S.wkmode)}render();return}
 if(a==='endq'&&wmode()&&S.screen!=='setup'){closeWeek();return}
 const r=_act.apply(this,arguments);
 if(a==='start'&&S&&S.screen!=='setup'&&S.wkmode==null){S.wkmode=ls.get('pp_rhythm')==='q'?'q':'w';S.wk=0}
 if(wmode()&&S.pipe&&S.pipe.some(it=>it.dw!==it.due)){const ch=norm(S.t,nowT());fixTexts(ch);render()}
 return r};
if(typeof document!=='undefined'&&document.addEventListener){/* nessun listener: usa act */}

/* 3) interfaccia: dock e date */
function dockFix(h){if(!wmode()||typeof h!=='string')return h;
 const k=(S.wk||0)+1;const left=S.elecT!=null?Math.max(0,Math.round((S.elecT-S.t)*13-(S.wk||0))):null;
 h=h.replace(/<span class="note">[^<]*?(\d+) (punti di capitale|azioni)<\/span><button class="btn pri" data-a="endq">Chiudi il trimestre<\/button>/,(m,n,u)=>`<span class="note">Settimana ${k} di 13 · ${seasonLabel(S.t)} · ${n} ${u}${left!=null?' · '+(left>52?'voto: '+seasonLabel(S.elecT).toLowerCase():'al voto tra '+wlabel(left)):''}${(S.t%4===3&&S.budgetT!==S.t&&S.gov&&S.gov.pm===S.me)?' · bilancio entro '+wlabel(13-(S.wk||0)):''}</span><button class="btn pri" data-a="endq">${k>=13?'Chiudi la settimana · fine trimestre':'Chiudi la settimana'}</button>`);
 return h}
const _rg=renderGov;renderGov=function(){return dockFix(_rg.apply(this,arguments))};
const _ra=renderAI;renderAI=function(){return dockFix(_ra.apply(this,arguments))};
/* interruttore ritmo (solo a inizio trimestre) */
const _rr=render;
render=function(){const r=_rr.apply(this,arguments);try{
 const d=document.querySelector('.dock .in');
 if(d&&S&&S.screen!=='setup'&&!S.preview&&S.wkmode&&!d.querySelector('[data-a=rhythm]')){const b=document.createElement('button');b.className='btn sm';b.setAttribute('data-a','rhythm');b.textContent=S.wkmode==='w'?'Ritmo: settimanale':'Ritmo: trimestrale';if(S.wk>0){b.disabled=true;b.title='Cambia a inizio trimestre'}d.insertBefore(b,d.querySelector('[data-a=endq]'))}
}catch(e){}return r};
})();
