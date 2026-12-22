/* ===== v128: equilibrio — ripetere rende meno, le leggi saturano, governare logora, il deficit presenta il conto ===== */
(function(){
window.BAL={opp:2.2,soft:{easy:.45,norm:.36,hard:.3},rep:.55,pool:.3,law:.22,hurt:1.6,wear:.014,wearMax:.24,defTol:2,prem:3,sat:.12};
const t_=()=>Math.floor(S.t);
const B=()=>{if(!S.bal)S.bal={use:{},q:{},law:0,def0:E().def,t:t_()};return S.bal};
window.balState=B;
const inGov=()=>!!(S.gov&&govRole(S.me)>0);
function snap(){const who=[S.me,S.gov&&S.gov.pm!==S.me?S.gov.pm:null].filter(p=>p&&S.P[p]);
 return {sat:{...S.sat},who,P:who.map(p=>({gm:{...S.P[p].gm},camp:{...S.P[p].camp},ch:S.P[p].ch}))}}
/* scala ciò che l'azione ha cambiato: fg per i vantaggi del giocatore, fb per gli svantaggi */
function scale(pre,fg,fb){
 const adj=(o,k,was,sign)=>{const d=o[k]-was;if(d)o[k]=was+d*(d*sign>0?fg:fb)};
 if(inGov())GROUPS.forEach(g=>{adj(S.sat,g.id,pre.sat[g.id],1);S.sat[g.id]=clamp(S.sat[g.id],0,100)});
 pre.who.forEach((p,i)=>{const sign=p===S.me?1:-1,a=pre.P[i],P=S.P[p];
  Object.keys(P.gm).forEach(k=>adj(P.gm,k,a.gm[k]||0,sign));Object.keys(P.camp).forEach(k=>adj(P.camp,k,a.camp[k]||0,sign));adj(P,'ch',a.ch,sign)})}
/* --- azioni ripetibili: una a trimestre per tipo, poi sempre meno --- */
const usedNow=k=>B().q[k]===t_();
function factor(k){const b=B();const n=b.use[k]||0;const all=Object.values(b.q).filter(t=>t===t_()).length;return Math.pow(BAL.rep,n)/(1+BAL.pool*all)}
function limited(k,fn){
 if(!S||S.screen==='campaign'||S.screen==='setup')return fn();
 const b=B();if(usedNow(k)){logm('Questa iniziativa è già stata fatta in questo trimestre.');return}
 const pre=snap(),cap=S.cap,f=factor(k)*(k[0]==='o'?BAL.opp:1);const r=fn();
 if(S.cap<cap){scale(pre,f,1);b.q[k]=t_();b.use[k]=(b.use[k]||0)+1}
 return r}
const GK=['media','tavolo','summit'],OK=['attack','tour','bill','inchiesta','piazza','talk','demand'];
const _ga=govAction;govAction=function(k,arg){const a=arguments,me_=this;return GK.includes(k)?limited('g:'+k,()=>_ga.apply(me_,a)):_ga.apply(this,a)};
const _oa=oppAction;oppAction=function(k,arg){const a=arguments,me_=this;return OK.includes(k)?limited('o:'+k,()=>_oa.apply(me_,a)):_oa.apply(this,a)};
const _act=act;act=function(a,v){const args=arguments,me_=this;
 if(a==='media')return limited('m:'+v,()=>_act.apply(me_,args));
 if(a==='intv')return limited('i:'+v,()=>_act.apply(me_,args));
 return _act.apply(this,args)};
/* --- leggi: il consenso satura, i danni pesano --- */
const lawF=()=>1/(1+BAL.law*B().law);
let inLaw=0;
const wrapLaw=fn=>function(){
 if(!S||!inGov()||inLaw)return fn.apply(this,arguments);
 const pre=snap();inLaw++;let r;try{r=fn.apply(this,arguments)}finally{inLaw--}
 scale(pre,lawF(),BAL.hurt);return r};
const _al=applyLaw;applyLaw=function(l,byPlayer){const r=wrapLaw(_al).apply(this,arguments);try{if(S&&inGov()&&l&&l.g&&!l.ct&&Object.values(l.g).some(v=>v>0))B().law+=1}catch(e){}return r};
afterPass=wrapLaw(afterPass);
/* --- logoramento di chi governa --- */
const _ut=util;util=function(p,g,r){let u=_ut(p,g,r);if(S&&S.gov&&govRole(p.id)>0)u-=Math.min(BAL.wearMax,BAL.wear*Math.max(0,S.t-S.gov.since))*(govRole(p.id)>1?1:.6);return u};
/* --- ogni trimestre --- */
const _eq=endQuarter;endQuarter=function(){
 if(S&&S.gov)B();const r=_eq.apply(this,arguments);
 try{if(S&&S.gov&&S.bal){const b=S.bal;if(b.since==null)b.since=S.gov.since;Object.keys(b.use).forEach(k=>{b.use[k]*=.6;if(b.use[k]<.05)delete b.use[k]});b.law*=.82;
  if(b.since!==S.gov.since){b.since=S.gov.since;b.def0=E().def;b.warned=0}
  const ex=Math.max(0,E().def-b.def0-BAL.defTol);
  if(ex>0&&S.screen!=='over'){const x=Math.min(4,ex);M().prem+=BAL.prem*x;satAll(-BAL.sat*x);if(S.gov.pm===S.me&&!b.warned){b.warned=1;logm('Il deficit è molto più alto di quando sei arrivato: i mercati chiedono rendimenti maggiori e cresce il timore di nuove tasse.')}}
  else b.warned=0}}catch(e){console.log('bal',e.message)}
 return r};
/* --- campagna: più hai già guadagnato, meno rende ogni nuova mossa --- */
const campF=()=>{const c=S.camp;if(c.start==null)c.start=computeShares().nat[S.me];const gain=computeShares().nat[S.me]-c.start;return clamp(1-gain/(BAL.soft[S.diff||'norm']||.095),.12,1)};
let inCamp=0;
const wrapCamp=fn=>function(){
 if(!S||!S.camp||S.screen!=='campaign'||inCamp)return fn.apply(this,arguments);
 const f=campF(),pre=snap();inCamp++;let r;try{r=fn.apply(this,arguments)}finally{inCamp--}
 const P=S.P[S.me],a=pre.P[0];
 ['gm','camp'].forEach(x=>Object.keys(P[x]).forEach(k=>{const d=P[x][k]-(a[x][k]||0);if(d>0)P[x][k]=(a[x][k]||0)+d*f}));
 return r};
campAction=wrapCamp(campAction);campAction2=wrapCamp(campAction2);if(typeof takeOpp==='function')takeOpp=wrapCamp(takeOpp);
/* --- campagna social dal governo: un rischio che conviene correre, non una trappola --- */
const _ma=mediaAction;mediaAction=function(k,x){
 if(k!=='social')return _ma.apply(this,arguments);
 if(S.cap<1)return;S.cap--;
 if(RNG()<.68){gm(S.me,'gio',.08);gm(S.me,'stu',.05);gm(S.me,'cet',.03);ch(S.me,.04);logm('La tua campagna social diventa virale.')}else{ch(S.me,-.07);logm('Un tuo video sui social viene deriso: boomerang.')}};
/* i pulsanti già usati si vedono spenti */
const _r=render;render=function(){const r=_r.apply(this,arguments);
 try{if(S&&S.bal&&(S.screen==='gov'||S.screen==='ai'))document.querySelectorAll('#app [data-a="gact"],#app [data-a="oact"],#app [data-a="media"],#app [data-a="intv"]').forEach(e=>{const a=e.dataset.a,v=e.dataset.v;const k=(a==='gact'?'g:':a==='oact'?'o:':a==='media'?'m:':'i:')+v;if(usedNow(k)){e.disabled=true;e.title='Già fatto in questo trimestre';if(!e.querySelector('.used'))e.insertAdjacentHTML('beforeend',' <span class="used muted">· fatto</span>')}})}catch(e){}
 return r};
})();
