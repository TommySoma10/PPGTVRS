/* ===== v130: una sola regola per il consenso (più sei cresciuto, più è difficile crescere) e una partita che si può perdere ===== */
(function(){
/* leg = quanto si può crescere al massimo in una legislatura, camp = in una campagna (quote di voto, per un partito grande) */
window.BR={leg:{arc:.14,easy:.10,norm:.07,hard:.05},camp:{arc:.135,easy:.10,norm:.07,hard:.045},min:.04,anchor:.5};
const D=()=>S.diff||'norm';
const share=()=>computeShares().nat[S.me]||0;
const live=()=>!!(S&&S.P&&S.P[S.me]&&(S.screen==='gov'||S.screen==='ai'||S.screen==='campaign')&&!S.preview);
/* un partito piccolo cresce di meno in punti, ma di più in proporzione; chi è già enorme trova pochi elettori nuovi */
const size=b=>clamp(.4+.6*b/.22,.4,1.15)*clamp((.62-b)/.3,.25,1);
function base(){if(S.br==null)S.br={b:share(),e:S.lastRes?S.lastRes.t:null};
 const r=S.lastRes;if(r&&r.nat&&S.br.e!==r.t&&S.screen!=='campaign'){const v=r.nat[S.me]||0;S.br.b=S.br.e==null&&S.stats.elections<1?v:S.br.b*(1-BR.anchor)+v*BR.anchor;S.br.e=r.t}
 return S.br.b}
window.brakeInfo=function(){if(!live())return null;const now=share();let b,soft;
 if(S.screen==='campaign'){const c=S.camp;if(!c)return null;if(c.start==null)c.start=now;b=c.start;soft=BR.camp[D()]*size(b)}
 else{b=base();soft=BR.leg[D()]*size(b)}
 return {b,soft,now,gain:now-b,f:clamp(1-(now-b)/soft,BR.min,1)}};
let deep=0;
function snap(){const P=S.P[S.me];return {gov:S.gov,me:S.me,scr:S.screen,gm:{...P.gm},camp:{...P.camp},ch:P.ch,sat:{...S.sat},role:S.gov?govRole(S.me):0}}
function limit(a,f){const P=S.P[S.me];const up=(o,k,w)=>{const d=o[k]-(w||0);if(d>0)o[k]=(w||0)+d*f};
 Object.keys(P.gm).forEach(k=>up(P.gm,k,a.gm[k]));Object.keys(P.camp).forEach(k=>up(P.camp,k,a.camp[k]));up(P,'ch',a.ch);
 if(a.role>0&&S.gov===a.gov)GROUPS.forEach(g=>up(S.sat,g.id,a.sat[g.id]))}
const brake=fn=>function(){
 if(deep||!live()||arguments[0]==='avanza113')return fn.apply(this,arguments);
 let a=null,i=null;try{i=brakeInfo();if(i)a=snap()}catch(e){}
 deep++;let r;try{r=fn.apply(this,arguments)}finally{deep--}
 try{if(a&&S&&S.me===a.me&&S.P[S.me]&&S.screen===a.scr&&(i.f<1||share()-i.b>i.soft*.5)){limit(a,i.f);
  /* un solo colpo non può superare il tetto */
  let g=0;while(g++<6&&share()-i.b>i.soft&&share()>i.now)limit(a,.6)}}catch(e){console.log('freno',e.message)}
 return r};
window.brake115=brake;
act=brake(act);campAction=brake(campAction);campAction2=brake(campAction2);endQuarter=brake(endQuarter);endWeek=brake(endWeek);closeWeek=window.closeWeek=brake(closeWeek);
if(typeof takeOpp==='function')takeOpp=brake(takeOpp);

/* ---------- i sondaggi ripartono dal risultato vero: nessuno guadagna 10 punti il giorno dopo aver perso il governo ---------- */
const nowT=()=>S.t+(S.wk||0)/13;
const pinF=()=>{const k=S.pin;if(!k)return 0;const d=1-(nowT()-k.t)/k.len;return d>0?d:0};
let raw=false;
const _ut=util;util=function(p,g,r){const u=_ut(p,g,r);if(raw||!S||!S.pin)return u;const o=S.pin.o[p.id];return o?u+o*pinF():u};
window.pinPolls=function(target,len){
 S.pin={t:nowT(),len:len||7,o:{}};const ids=PIDS().filter(p=>S.P[p]&&(target[p]||0)>.002);
 for(let i=0;i<14;i++){const m=computeShares().nat;let e=0;ids.forEach(p=>{const d=Math.log(Math.max(.002,target[p])/Math.max(.002,m[p]||0));e=Math.max(e,Math.abs(d));S.pin.o[p]=clamp((S.pin.o[p]||0)+d*.8,-3,3)});if(e<.01)break}};
/* v157: anche quando il governo cambia a metà legislatura i sondaggi partono da dov'erano */
const before=()=>{try{if(S.preview||(S.lastRes&&S.lastRes.t===S.t)||!S.hist||!S.hist.length)return null;return S.gov?computeShares().nat:{...S.hist[S.hist.length-1].sh}}catch(e){return null}};
const _fg=formGov;formGov=function(){const was=before(),r=_fg.apply(this,arguments);try{if(was&&S.gov)pinPolls(was,6)}catch(e){console.log('pin',e.message)}try{if(S.lastRes&&S.lastRes.nat&&S.lastRes.t===S.t&&S.pinE!==S.t){S.pinE=S.t;S.stats.out=govRole(S.me)>0?0:(S.stats.out||0)+1;pinPolls(S.lastRes.nat,7)}}catch(e){console.log('pin',e.message)}return r};

/* ---------- si può perdere: il partito chiede conto dei risultati ---------- */
const last=()=>S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:null;
const _qr=quarterRival;quarterRival=function(){
 try{initRival();const l=Math.max(last()||0,(S.startShare||0)*.85),v=share(),R=S.rival,k={arc:.5,easy:.7,norm:1,hard:1.25}[D()];
  if(l&&l>.01){const q=v/l;R.str=clamp(R.str+(q<.7?4.5:q<.85?2.5:q<.95?.8:q>1.08?-2:-.6)*(q<1?k:1),0,100)}
  if(S.stats.out>=1&&!govRole(S.me)&&((S.startShare||0)>=.12||S.stats.qPM>0))R.str=clamp(R.str+(.5+.7*Math.min(3,S.stats.out))*k,0,100);
  if(S.unity<45)R.str=clamp(R.str+1.2*k,0,100)}catch(e){}
 return _qr.apply(this,arguments)};
const _pl=postElectionLeaders;postElectionLeaders=function(prev,now){const r=_pl.apply(this,arguments);
 try{initRival();const m=now[S.me]||0,w=prev?prev[S.me]||m:m,q=w?m/w:1,R=S.rival,k={arc:.5,easy:.7,norm:1,hard:1.25}[D()];
  if(q<.75){R.str=clamp(R.str+24*k,0,100);S.unity=clamp(S.unity-8*k,0,100)}else if(q<.92){R.str=clamp(R.str+10*k,0,100);S.unity=clamp(S.unity-3*k,0,100)}
  const seats=S.seats?S.seats[S.me]||0:0;S.stats.noSeats=seats<=0?(S.stats.noSeats||0)+1:0;if(seats>0){S.stats.noSeatMsg=0;S.stats.hadSeats=1}}catch(e){}
 return r};
const _cg=checkGameOver;checkGameOver=function(){
 if(S.stats.hadSeats==null)S.stats.hadSeats=S.seats&&S.seats[S.me]>0?1:0;
 _cg.apply(this,arguments);if(S.over)return;
 const lim=(S.stats.hadSeats?2:3);
 if((S.stats.noSeats||0)>=lim){S.over={why:'Per '+(lim===2?'due':'tre')+' elezioni di fila il tuo partito resta senza seggi: la sede chiude e i dirigenti passano ad altre liste.'};S.screen='over';S.modal=null}
 else if((S.stats.noSeats||0)===lim-1&&!S.stats.noSeatMsg){S.stats.noSeatMsg=1;const m={kind:'msg',kick:'Il tuo partito',t:'Fuori dal Parlamento',tx:'Nessun seggio. Il partito vive solo di piazza e di amministratori locali: se resti fuori anche alle prossime elezioni, la partita finisce.'};S.queue.push(m)}};
/* la vicesegreteria si può offrire una volta sola per legislatura */
const leg=()=>S.lastRes?S.lastRes.t:-1;
const _sc=sfidaChoose;sfidaChoose=function(k){if(k==='vice'){if(S.viceT===leg())return;S.viceT=leg()}return _sc.apply(this,arguments)};
const _rm=renderModal;renderModal=function(){let h=_rm.apply(this,arguments);
 try{if(S&&S.modal&&S.modal.kind==='sfida'&&!S.modal.res&&S.viceT===leg())h=h.replace(/<button([^>]*data-v="vice"[^>]*)>[\s\S]*?<\/button>/,'<button$1 disabled><b>Offri la vicesegreteria</b><span>'+((S.contoFail||0)>=2?'Due impegni mancati di fila: non si fida più della tua parola':'L’hai già offerta in questa legislatura: stavolta vuole la guida')+'</span></button>')}catch(e){}
 return h};

/* ---------- lo si legge nella scheda Elettorato ---------- */
const _et=electTab;electTab=function(){let h=_et.apply(this,arguments);try{const i=brakeInfo();if(i){const room=Math.max(0,i.soft-Math.max(0,i.gain)),p=clamp(i.gain/i.soft*100,0,100);
 const c=`<div class="card" style="margin-bottom:12px"><h3>Quanto puoi ancora crescere</h3><div class="row sp"><span>Punto di partenza</span><b class="mono">${fmt1(i.b*100)}%</b></div><div class="row sp"><span>Adesso</span><b class="mono">${fmt1(i.now*100)}%</b></div><div class="meter" style="margin:8px 0"><i style="width:${p}%"></i></div><p class="note">${i.gain<=0?'Sei sotto il punto di partenza: ogni mossa giusta rende per intero.':p<50?'Hai ancora spazio: circa '+fmt1(room*100)+' punti da qui al voto.':p<85?'Stai arrivando agli elettori più lontani da te: le stesse mosse rendono meno.':'Hai convinto quasi tutti quelli che potevano ascoltarti: ora conta non perderli.'} Gli errori invece costano sempre per intero.</p></div>`;h=c+h}}catch(e){}return h};
})();
