/* ===== v159: prima delle consultazioni scegli come presentarti — un partito piccolo non resta più ad aspettare ===== */
(function(){
const on=()=>{const r=S&&S.lastRes;return !!(r&&S.disp&&S.disp.e===r.t)};
const v=()=>on()?S.disp.v:'';
/* quanto è probabile che chi forma il governo accolga anche chi si è fatto avanti senza essere indispensabile */
const P0={arc:.9,easy:.75,norm:.55,hard:.35};
const can=()=>{if(!S||S.screen!=='results'||!S.lastRes||S.preview||S.direct||(window.collegial110&&collegial110())||(S.regime&&S.regime!=='dem'))return false;
 const m=S.seats[S.me]||0;if(m<=0)return false;const L=PIDS().filter(p=>!S.P[p].np&&!S.P[p].fixed);const top=L.reduce((a,p)=>(S.seats[p]||0)>(S.seats[a]||0)?p:a,L[0]);return top!==S.me&&(S.seats[top]||0)<majority()};
const _wi=willing;willing=function(p,f){const w=_wi.apply(this,arguments);return w&&p===S.me&&f!==S.me&&v()==='si'?clamp(w+10,0,100):w};
const _ai=aiCoalition;aiCoalition=function(f,ex){const d=v();if(!d||f===S.me)return _ai.apply(this,arguments);
 if(d==='no')return _ai.call(this,f,[...(ex||[]),S.me]);
 const co=_ai.apply(this,arguments);if(d!=='si'||!co||f==='TEC'||co.cab.includes(S.me)||(ex||[]).includes(S.me)||!(S.seats[S.me]>0)||S.disp.r>(window.ENTRA155?ENTRA155():P0[S.diff||'norm'])||(S.diff!=='arc'&&willing(S.me,f)<44)||[f,...co.cab].some(p=>vetoed(p,S.me)))return co;
 /* entri tu, ed esce chi non serve più ai numeri: prima il più lontano da chi guida */
 const sup=(co.sup||[]).filter(p=>p!==S.me);let cab=[...co.cab,S.me];co.cab.slice().sort((a,b)=>dist(b,f)-dist(a,f)).forEach(p=>{const c=cab.filter(x=>x!==p);if(dist(p,f)>=dist(S.me,f)&&confidence(f,c,sup).pass)cab=c});
 return confidence(f,cab,sup).pass?{...co,cab,sup}:co};
const O=[['si','Pronti a governare','Chi forma il governo ti cerca più facilmente, anche se non sei indispensabile. Hai però meno forza per chiedere la guida.'],['att','Valutiamo le offerte','Entri solo se servi. Se servi, puoi chiedere di più.'],['no','All’opposizione','Nessuno ti inviterà. Il partito apprezza la chiarezza: unità +3.']];
const _rr=renderResults;renderResults=function(){let h=_rr.apply(this,arguments);try{if(!can())return h;const c=v()||'att',o=O.find(x=>x[0]===c);
 const k=`<div class="card" id="disp152" style="margin-top:12px"><h3>Come ti presenti alle consultazioni</h3><div class="row wrapr" style="gap:6px;margin-top:6px">${O.map(x=>`<button class="btn sm ${x[0]===c?'on pri':''}" data-a="disp152" data-v="${x[0]}" aria-pressed="${x[0]===c}">${x[1]}</button>`).join('')}</div><p class="note" style="margin-top:8px">${o[2]}</p></div>`;
 const i=h.lastIndexOf('<div class="dock">');return i<0?h+k:h.slice(0,i)+k+h.slice(i)}catch(e){console.log('152',e.message);return h}};
const _fg=formGov;formGov=function(){const no=v()==='no'&&!S.disp.u,r=_fg.apply(this,arguments);if(no&&S.gov&&govRole(S.me)===0){S.disp.u=1;S.unity=clamp(S.unity+3,0,100);logm('Avevi scelto l’opposizione: il partito apprezza la chiarezza.')}return r};
const _a=act;act=function(a,x){if(a!=='disp152')return _a.apply(this,arguments);if(can()&&O.some(o=>o[0]===x))S.disp={e:S.lastRes.t,v:x,r:RNG()};render()};
/* nell'invito si legge perché la richiesta di guidare può riuscire */
const _rf=renderFormation;renderFormation=function(){let h=_rf.apply(this,arguments);try{const i=S.form&&S.form.invite;if(!i||i.tec||!window.PME137||!h.includes('inv:me'))return h;const w=PME137(i).w;if(!w.length)return h;const k='<button class="btn" data-a="pm137" data-v="inv:altro"';return h.replace(k,`<p class="note" style="flex-basis:100%;margin:0">Per chiedere la guida pesa a tuo favore: ${w.join('; ')}.</p>`+k)}catch(e){return h}};
window.DISP152={can,v,O};
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>[['Un partito piccolo al governo','Dopo il voto, se non sei il primo partito, scegli come presentarti: pronto a governare, in attesa di offerte oppure all’opposizione. Chi si dice pronto viene invitato più spesso, chi aspetta tratta meglio. Se ti invitano puoi chiedere la guida: riesce più facilmente quando senza di te i numeri non bastano e quando gli altri alleati non si fidano tra loro, perché un partito piccolo non fa ombra a nessuno.']]);
})();
