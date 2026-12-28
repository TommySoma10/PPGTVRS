/* more70 — riepilogo di fine trimestre, consultazioni al Quirinale, scheda ministri, eventi a catena,
   elezioni europee/regionali giocabili, sondaggi per fasce */
(function(){
const sgn=v=>{const r=Math.round(v*10)/10;return (r>0?'+':'')+fmt1(r===0?0:r)};
const arr=(d,th)=>d>th?'▲':d<-th?'▼':'•';
const cls=(d,th)=>d>th?'ok':d<-th?'ko':'muted';
const wrapModal=h=>`<div class="modal" role="dialog" aria-modal="true"><div class="box">${h}</div></div>`;
const qsOff=()=>{try{return localStorage.getItem('palazzo-qs')==='0'}catch(e){return false}};

/* ================= 1. RIEPILOGO DI FINE TRIMESTRE ================= */
function qsSnap(){
 const E_=E();
 return {t:S.t,sh:{...computeShares().nat},ap:S.gov?Math.round(approval()):null,ps:S.gov?{...S.gov.psat}:null,sat:{...S.sat},
  def:E_.def,g:E_.g,u:E_.u,i:E_.i,unity:S.unity,log0:S.log[0]||null,pm:S.gov?S.gov.pm:null}
}
const _eq0=endQuarter;
endQuarter=function(){
 let pre=null;try{if(S&&S.gov&&(S.screen==='gov'||S.screen==='ai'))pre=qsSnap()}catch(e){}
 _eq0.apply(this,arguments);
 try{
  if(S&&S.gov&&(S.screen==='gov'||S.screen==='ai')&&!S.over){chainStep();if(pre&&!qsOff())qsBuild(pre)}
 }catch(e){console.log('qs',e&&e.message)}
};
function qsBuild(pre){
 const now=qsSnap();const lines=[];
 for(const x of S.log){if(x===pre.log0)break;lines.push(x.s);if(lines.length>=7)break}
 const gr=GROUPS.map(g=>({id:g.id,n:g.name,d:now.sat[g.id]-pre.sat[g.id]})).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,3);
 const myd=(now.sh[S.me]||0)-(pre.sh[S.me]||0);
 openModal({kind:'qsum',t0:pre.t,t1:now.t,pre:{sh:pre.sh,ap:pre.ap,ps:pre.ps,def:pre.def,g:pre.g,u:pre.u,i:pre.i,unity:pre.unity},now:{sh:now.sh,ap:now.ap,ps:now.ps,def:now.def,g:now.g,u:now.u,i:now.i,unity:now.unity},gr,all:GROUPS.map(g=>({id:g.id,n:g.name,d:now.sat[g.id]-pre.sat[g.id]})),gov:!!(S.gov&&govRole(S.me)>0),lines,myd});
}
function qsumHtml(m){
 const ids=Object.keys(m.now.sh).filter(p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>m.now.sh[b]-m.now.sh[a]);
 const top=ids.slice(0,6);if(!top.includes(S.me)&&S.P[S.me])top.push(S.me);
 let h=`<div class="kick">Riepilogo del trimestre</div><h2>${esc(seasonLabel(m.t0))} → ${esc(seasonLabel(m.t1))}</h2>`;
 h+=`<p class="lead" style="margin:8px 0 12px">${esc(me().name)} ${Math.abs(m.myd)<.0005?'resta stabile':m.myd>0?'sale':'scende'} nei sondaggi: ${pct(m.now.sh[S.me]||0)} (${sgn(m.myd*100)} punti).${window.qsCause?esc(qsCause(m)):''}</p>`;
 h+='<table class="tbl"><thead><tr><th>Partito</th><th class="r">Ora</th><th class="r">Δ punti</th></tr></thead><tbody>'+top.map(p=>{const d=(m.now.sh[p]||0)-(m.pre.sh[p]||0);return `<tr><td>${sym(p)} ${p===S.me?'<b>':''}${esc(S.P[p].name)}${p===S.me?'</b>':''}</td><td class="r">${pct(m.now.sh[p]||0)}</td><td class="r ${cls(d,.0005)}">${arr(d,.0005)} ${sgn(d*100)}</td></tr>`}).join('')+'</tbody></table>';
 const kp=[];
 if(m.now.ap!=null&&m.pre.ap!=null)kp.push(['Gradimento del governo',m.now.ap,m.now.ap-m.pre.ap,0.5,0]);
 kp.push(['Unità del tuo partito',Math.round(m.now.unity),m.now.unity-m.pre.unity,1,0]);
 if(m.now.u!=null)kp.push(['Disoccupazione',fmt1(m.now.u)+'%',m.now.u-m.pre.u,.05,1]);
 if(m.now.i!=null)kp.push(['Inflazione',fmt1(m.now.i)+'%',m.now.i-m.pre.i,.05,1]);
 if(m.now.def!=null)kp.push(['Deficit',fmt1(m.now.def)+'%',m.now.def-m.pre.def,.05,1]);
 h+='<div class="kpis" style="margin-top:12px">'+kp.map(([n,v,d,th,inv])=>{const good=inv?-d:d;return `<div class="kpi"><div class="lbl">${n}</div><div class="n" style="font-size:24px">${v}</div><div class="mono ${cls(good,th)}" style="font-size:12px">${arr(good,th)} ${sgn(d)}</div></div>`}).join('')+'</div>';
 if(m.now.ps){const L=Object.keys(m.now.ps).filter(p=>p!==S.me);if(L.length)h+='<div class="lbl" style="margin-top:12px">Fiducia degli alleati</div><div class="stack" style="gap:4px;margin-top:4px">'+L.map(p=>{const d=m.now.ps[p]-((m.pre.ps||{})[p]??m.now.ps[p]);return `<div class="row sp" style="font-size:14px"><span>${sym(p)} ${esc(S.P[p].name)}</span><span class="mono ${cls(d,.5)}">${Math.round(m.now.ps[p])} ${arr(d,.5)} ${sgn(d)}</span></div>`}).join('')+'</div>'}
 h+='<div class="lbl" style="margin-top:12px">Gruppi che si sono mossi di più</div><div class="stack" style="gap:4px;margin-top:4px">'+m.gr.map(g=>`<div class="row sp" style="font-size:14px"><span>${esc(g.n)}</span><span class="mono ${cls(g.d,.3)}">${arr(g.d,.3)} ${sgn(g.d)}</span></div>`).join('')+'</div>';
 if(m.lines.length)h+='<div class="lbl" style="margin-top:12px">Cosa è successo</div><div class="log" style="max-height:none;margin-top:4px">'+m.lines.map(x=>`<div>${esc(x)}</div>`).join('')+'</div>';
 h+='<button class="btn pri" data-a="mclose" style="width:100%;margin-top:14px">Continua</button><button class="btn sm" data-a="qsoff" style="margin-top:8px">Non mostrare più il riepilogo</button>';
 return h;
}

/* ================= 2. CONSULTAZIONI AL QUIRINALE ================= */
const _acr=aiCrisisResolve;
aiCrisisResolve=function(){
 try{
  if(S&&S.gov&&!S.consSeen&&S.gov.pm!==S.me&&!S.P[S.me].np){
   const tot=totalSeats()||1;const sh=(S.seats[S.me]||0)/tot;
   if(sh>=.05||S.gov.cab.includes(S.me)||S.gov.sup.includes(S.me)){S.consSeen=true;openModal({kind:'cons'});return}
  }
 }catch(e){}
 S.consSeen=false;return _acr.apply(this,arguments);
};
const _fo0=formateurOrder;
formateurOrder=function(ex){const o=_fo0.apply(this,arguments);
 if(S&&S.consHint){const h=S.consHint;S.consHint=null;if(h==='TEC')return [];return [h,...o.filter(x=>x!==h)].slice(0,3)}
 return o};
function consOptions(){
 const fell=S.gov.pm;
 const big=PIDS().filter(p=>!S.P[p].np&&!S.P[p].fixed&&p!==fell&&(S.seats[p]||0)>0).sort((a,b)=>S.seats[b]-S.seats[a]).slice(0,3);
 const o=big.map(p=>[ 'ind:'+p,p===S.me?'Chiedi l’incarico per il tuo partito':'Indica '+S.P[p].leader+' ('+S.P[p].name+')',(S.seats[p]||0)+' seggi']);
 if(CO().bicam)o.push(['tec','Proponi un governo tecnico','Il Presidente può accoglierlo se i partiti non trovano un’intesa']);
 if(S.elecT-S.t>2)o.push(['urne','Chiedi le elezioni anticipate','Funziona se pesi abbastanza in Parlamento']);
 o.push(['nop','Nessuna indicazione','Lasci fare al Presidente']);
 return o;
}
function consHtml(){
 const tot=totalSeats()||1;const sh=(S.seats[S.me]||0)/tot;
 return `<div class="kick">Quirinale</div><h2>Salita al Colle</h2><p class="lead" style="margin:8px 0 12px">Il governo di ${esc(S.P[S.gov.pm].leader)} è caduto. Il Presidente della Repubblica riceve le delegazioni. Il tuo partito ha il ${pct(sh)} dei seggi: più pesi, più la tua indicazione conta. Cosa chiedi?</p><div class="stack">${consOptions().map(([k,t,s])=>`<button class="btn" data-a="cons" data-v="${k}"><b>${esc(t)}</b><span>${esc(s)}</span></button>`).join('')}</div>`;
}
function consAct(v){
 /* fuori dall'Italia non c'è il Quirinale: le parole le mette a posto more197 */
 const G=window.DOVE197||(x=>x),_om=openModal,_lg=logm;openModal=function(m){return _om.call(this,m&&m.kind==='msg'?{...m,kick:G(m.kick),tx:G(m.tx)}:m)};logm=function(x){return _lg.call(this,G(x))};
 try{return consAct0(v)}finally{openModal=_om;logm=_lg}
}
function consAct0(v){
 const tot=totalSeats()||1;const share=(S.seats[S.me]||0)/tot;let msg='';popModal();
 if(v==='urne'){
  const p=clamp(.12+share*1.1,.1,.65);
  if(RNG()<p){logm('Il Presidente accoglie la richiesta di '+me().leader+': si scioglie il Parlamento.');const ok=(computeShares().nat[S.me]||0)>=share;S.unity=clamp(S.unity+(ok?2:-2),0,100);S.consSeen=false;
   openModal({kind:'msg',kick:'Quirinale',t:'Si torna al voto',tx:'Dopo le consultazioni il Presidente scioglie le Camere. '+(ok?'Nei sondaggi sei più forte che in Parlamento: il partito apprezza.':'Nei sondaggi sei sotto il tuo peso parlamentare: nel partito c’è chi storce il naso.'),after:'snap'});return}
  msg='Il Presidente non scioglie le Camere: prima vuole verificare se esiste un’altra maggioranza.';
 }
 else if(v==='tec'){if(RNG()<.55){S.consHint='TEC';msg='Il Presidente raccoglie l’idea: tenterà prima un governo tecnico.';logm('Su tua indicazione il Colle tenta un governo tecnico.')}else msg='Il Presidente preferisce partire dai partiti.'}
 else if(v.startsWith('ind:')){const x=v.slice(4);const p=clamp(.25+share*1.4+(x===S.me?0:.08),.2,.8);
  if(RNG()<p){S.consHint=x;msg='Il Presidente tiene conto della tua indicazione: il primo incarico va a '+S.P[x].leader+'.';logm('Dopo le consultazioni il primo incarico va a '+S.P[x].leader+', come da tua indicazione.');S.rel[x]=(S.rel[x]||0)+(x===S.me?0:6)}
  else msg='Il Presidente ascolta ma decide diversamente.'}
 else msg='Non dai indicazioni: il Presidente decide da solo.';
 if(msg)openModal({kind:'msg',kick:'Quirinale',t:'Esito delle consultazioni',tx:msg});
 S.consSeen=true;_acr.call(window);S.consSeen=false;
}

/* ================= 3. SCHEDA MINISTRI ================= */
window.minTab=function(){
 if(!S.gov||!S.gov.team)return '<div class="card"><p class="note">Nessun governo in carica.</p></div>';
 const mine=S.gov.pm===S.me;const t=S.gov.team;const parts=govPartners().concat([S.gov.pm]).filter((p,i,a)=>a.indexOf(p)===i);
 let h='<div class="card"><h3>I ministri</h3><p class="note" style="margin-bottom:10px">'+(mine?'Sostituire un ministro costa 1 punto di capitale. Se il nuovo ministro è dello stesso partito, il malumore è minimo; se togli un ministero a un alleato, lui se la lega al dito.':'Il governo non è tuo: puoi solo seguire le vicende dei ministri. Un ministro a rischio è un bersaglio per le tue inchieste.')+'</p><div class="stack" style="gap:10px">';
 h+=MINS.map(([k,nm])=>{const x=t[k];if(!x)return '';const rk=Math.round(x.risk*100);
  return `<div class="card" style="padding:10px;background:var(--raised)"><div class="row sp wrapr"><div style="min-width:0"><b>${esc(nm)}</b><br><span class="note">${sym(x.p)} ${esc(x.nm)} · ${esc(lab(x.p))}</span></div><div class="mono" style="font-size:12px;text-align:right">Competenza ${stars(x.comp)}<br>Lealtà ${x.loy}/5</div></div><div class="row" style="gap:8px;margin-top:6px"><span class="lbl" style="width:92px">Rischio scandali</span><div class="meter" style="flex:1"><i style="width:${Math.min(100,rk*2)}%;background:${rk>35?'var(--bad)':rk>15?'var(--warn)':'var(--good)'}"></i></div><span class="mono" style="font-size:12px">${rk}%</span></div>${mine?`<div class="row wrapr" style="gap:6px;margin-top:8px"><button class="btn sm" data-a="minrep" data-v="${k}:${x.p}" ${S.cap<1?'disabled':''}>Sostituisci · stesso partito</button>${parts.filter(p=>p!==x.p).map(p=>`<button class="btn sm" data-a="minrep" data-v="${k}:${p}" ${S.cap<1?'disabled':''}>→ ${esc(lab(p))}</button>`).join('')}</div>`:''}</div>`}).join('');
 return h+'</div></div>';
};
function minRep(v){
 const [k,p]=v.split(':');if(!S.gov||S.gov.pm!==S.me||S.cap<1||!S.gov.team||!S.gov.team[k])return;
 const old=S.gov.team[k];S.cap--;const n=genMin(p,k);S.gov.team[k]=n;
 if(p===old.p){if(old.risk>.3){ch(S.me,.05);logm('Cambi il ministro '+old.nm+' ('+MINN[k]+'): il caso si chiude, al suo posto '+n.nm+'.')}else{if(S.gov.psat[old.p]!=null&&old.p!==S.me)S.gov.psat[old.p]=clamp(S.gov.psat[old.p]-1.5,0,100);logm('Avvicendamento al ministero '+MINN[k]+': esce '+old.nm+', entra '+n.nm+'.')}}
 else{
  if(S.gov.psat[old.p]!=null&&old.p!==S.me)S.gov.psat[old.p]=clamp(S.gov.psat[old.p]-7,0,100);
  if(S.gov.psat[p]!=null&&p!==S.me)S.gov.psat[p]=clamp(S.gov.psat[p]+5,0,100);
  if(p===S.me)partnersSat(-2);
  S.unity=clamp(S.unity+(p===S.me?1:-1),0,100);
  logm('Il ministero '+MINN[k]+' passa da '+pn(old.p)+' a '+pn(p)+': '+n.nm+' sostituisce '+old.nm+'.');
 }
 newsAdd('event',{t:'Cambio al ministero '+MINN[k],c:n.nm},1.2);
}

/* ================= 4. EVENTI A CATENA ================= */
function fl(k){return (S.chf||(S.chf={}))[k]}
function sf(k,v){(S.chf||(S.chf={}))[k]=v}
function sched(id,dq){S.chq=S.chq||[];S.chq.push({t:S.t+dq,id})}
function endCh(){S.chActive=null;S.lastChain=S.t}
const W=(id,t,tx,ch)=>{const o={id,tx:typeof tx==='function'?tx:()=>tx,ch};if(typeof t==='function')Object.defineProperty(o,'t',{get:t,enumerable:true});else o.t=t;GEV.push(o)};
const prot=()=>{const L=PIDS().filter(p=>!S.P[p].np&&!S.P[p].fixed&&p!==S.me&&!(S.gov&&(S.gov.pm===p||govPartners().includes(p)))).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0));return L[1]||L[0]||null};
/* energia */
W('en1','Rincari dell’energia','Gas ed elettricità salgono del 40% in pochi mesi. Famiglie e imprese chiedono aiuti, i giornali parlano di emergenza bollette.',[
 ['Bonus bollette per le famiglie',()=>{tempCost(.4,3);satAll(1);sf('en','bonus');sched('en2',2);return 'Il bonus arriva nelle case, ma pesa sul bilancio. Le imprese chiedono lo stesso trattamento.'}],
 ['Tetto al prezzo dell’energia',()=>{satAll(.5);M().prem+=4;sf('en','cap');sched('en2',2);return 'Il tetto calma i prezzi, ma i fornitori protestano e i mercati restano guardinghi.'}],
 ['Lasciar fare al mercato',()=>{satAll(-3);partnersSat(-2);sf('en','none');sched('en2',1);return 'Le bollette volano. Si prepara un autunno di piazze.'}]]);
W('en2','Camionisti e agricoltori in piazza',()=>fl('en')==='none'?'Blocchi stradali e trattori davanti ai palazzi: senza aiuti, i settori più esposti scendono in piazza.':'Camionisti e agricoltori denunciano che il pacchetto energia non basta e minacciano i blocchi.',[
 ['Apri la trattativa e dai un contributo',()=>{tempCost(.15,2);satAll(.5);endCh();return 'Si chiude con un accordo in tre giorni. Ognuno rivendica la vittoria.'}],
 ['Linea dura: ordine pubblico',()=>{satAll(-2);ch(S.me,-.05);sf('hard',1);sched('en3',1);return 'I blocchi si sciolgono, ma il clima si avvelena.'}],
 ['Convoca le parti sociali',()=>{partnersSat(2);satAll(.5);endCh();return 'Il tavolo riduce la tensione e rafforza la maggioranza.'}]]);
W('en3','Nasce una lista di protesta',()=>'Dalla piazza dei blocchi nasce una lista civica anti-governativa: nei sondaggi ruba voti a chi sta al governo e al centro.',[
 ['Ne prendi atto',()=>{const p=prot();if(p)['rur','imp','agr','lav'].forEach(g=>gm(p,g,.02));ch(S.gov.pm,-.1);endCh();return 'Per qualche settimana la protesta occupa i telegiornali.'}],
 ['Apri il dialogo con i leader della protesta',()=>{satAll(1);const p=prot();if(p)['rur','agr'].forEach(g=>gm(p,g,.01));endCh();return 'Il dialogo ne ammorbidisce i toni e ne limita la crescita.'}]]);
/* banca */
W('bk1','Crac di una banca regionale','Una banca regionale è in dissesto. Migliaia di risparmiatori rischiano di perdere i soldi e la politica locale è coinvolta.',[
 ['Salvataggio con denaro pubblico',()=>{tempCost(.5,4);M().prem+=6;sf('bk','bail');sched('bk2',2);return 'I correntisti sono salvi, i contribuenti pagano il conto: le opposizioni gridano allo scandalo.'}],
 ['Bail-in: pagano azionisti e obbligazionisti',()=>{satAll(-2);sf('bk','bailin');sched('bk2',1);return 'Lo Stato non spende, ma migliaia di piccoli risparmiatori perdono i risparmi.'}],
 ['Intervento del fondo interbancario',()=>{partnersSat(-2);M().prem+=2;sf('bk','fund');sched('bk2',3);return 'Le banche si fanno carico del salvataggio, a malincuore. Nessun costo diretto per lo Stato.'}]]);
W('bk2','Commissione d’inchiesta sulla banca','Si chiede una commissione d’inchiesta sui vertici della banca e sulla vigilanza. Dentro ci sono nomi vicini alla politica.',[
 ['Sostieni la commissione',()=>{ch(S.me,.1);partnersSat(-3);sched('bk3',2);return 'La commissione indaga senza sconti. Qualche alleato ne esce ammaccato.'}],
 ['Frena e rinvia',()=>{partnersSat(1);ch(S.me,-.1);satAll(-.5);sched('bk3',1);return 'Il rinvio protegge i nomi ma alimenta il sospetto di insabbiamento.'}]]);
W('bk3',()=>'Risparmiatori in piazza',()=>fl('bk')==='bailin'?'I risparmiatori coinvolti nel bail-in manifestano sotto i palazzi chiedendo un indennizzo.':'I risparmiatori chiedono chiarezza sui responsabili e un rimborso per i danni residui.',[
 ['Fondo di indennizzo',()=>{tempCost(.2,3);satAll(1);endCh();return 'Il fondo calma la protesta. Resta il peso dei conti.'}],
 ['Nessun indennizzo',()=>{satAll(-1.5);ch(S.gov.pm,-.15);endCh();return 'La protesta si spegne lentamente, lasciando un lungo strascico di rancore.'}]]);
/* epidemia */
W('ep1','Epidemia influenzale grave','Un’influenza insolitamente aggressiva riempie gli ospedali. Gli esperti chiedono misure straordinarie.',[
 ['Restrizioni mirate',()=>{E().dem-=.4;satAll(-1);sf('ep','restr');sched('ep2',1);return 'I contagi rallentano, ma negozi e ristoranti pagano il prezzo.'}],
 ['Campagna vaccinale straordinaria',()=>{tempCost(.15,2);satAll(.5);sf('ep','vacc');sched('ep2',2);return 'Le dosi arrivano presto e la curva si piega, senza chiusure.'}],
 ['Nessuna misura: appello alla responsabilità',()=>{satAll(-2);['pen'].forEach(g=>S.sat[g]=clamp(S.sat[g]-3,0,100));sf('ep','none');sched('ep2',1);return 'I reparti sono al limite. Gli anziani, in particolare, ti chiedono conto.'}]]);
W('ep2','Scuole e lavoro','Le famiglie chiedono chiarezza su scuole, lavoro e ristori per i settori chiusi.',[
 ['Ristori e smart working',()=>{tempCost(.25,3);satAll(1);sf('ep2','help');sched('ep3',1);return 'I ristori arrivano in fretta, il deficit un po’ meno.'}],
 ['Riaperture subito',()=>{E().dem+=.2;satAll(-.5);sf('ep2','open');sched('ep3',1);return 'L’economia respira, i dubbi sulla salute pubblica restano.'}]]);
W('ep3','Ripresa o ricaduta?',()=>fl('ep')==='none'&&fl('ep2')==='open'?'I contagi risalgono. L’opinione pubblica ricorda le scelte fatte.':'I dati migliorano: il Paese guarda avanti.',[
 ['Rivendichi la gestione dell’emergenza',()=>{const bad=fl('ep')==='none'&&fl('ep2')==='open';if(bad){satAll(-1.5);ch(S.gov.pm,-.2)}else{satAll(1);ch(S.gov.pm,.15)}endCh();return bad?'I numeri ti smentiscono: la rivendicazione suona stonata.':'La gestione dell’emergenza diventa un punto a tuo favore.'}],
 ['Parli d’altro',()=>{endCh();return 'La vicenda scivola fuori dalle prime pagine.'}]]);
/* sciopero */
W('sc1','I sindacati minacciano lo sciopero generale','Le confederazioni sindacali chiedono salari, pensioni e un tavolo sul lavoro. Il tono sale.',[
 ['Apri subito il tavolo',()=>{partnersSat(-1);satAll(.5);sf('sc','tavolo');sched('sc2',1);return 'Il tavolo parte. Gli imprenditori brontolano.'}],
 ['Ignori le richieste',()=>{sf('sc','ignora');sched('sc2',1);return 'I sindacati proclamano lo sciopero.'}],
 ['Patto sociale con aumenti e detassazione',()=>{tempCost(.2,3);S.sat.lav=clamp(S.sat.lav+3,0,100);sf('sc','patto');sched('sc2',2);return 'Il patto piace ai lavoratori; i conti pubblici un po’ meno.'}]]);
W('sc2',()=>fl('sc')==='ignora'?'Sciopero generale':'Lo sciopero è sventato, ma resta la tensione',()=>fl('sc')==='ignora'?'Treni, scuole e fabbriche si fermano. Le piazze sono piene.':'I sindacati accettano di non scioperare, in attesa di risposte concrete.',[
 ['Tratta ad oltranza',()=>{partnersSat(-1);S.sat.lav=clamp(S.sat.lav+2,0,100);endCh();return 'Si arriva a un accordo all’alba. Lavoratori più soddisfatti.'}],
 ['Linea dura: precettazione',()=>{S.sat.lav=clamp(S.sat.lav-5,0,100);S.sat.dip=clamp(S.sat.dip-3,0,100);ch(S.gov.pm,-.1);sf('hardsc',1);sched('sc3',2);return 'I servizi riprendono ma la ferita con i sindacati resta aperta.'}]]);
W('sc3','Piazze in aumento','Dopo la precettazione, le manifestazioni crescono e le opposizioni chiedono le dimissioni del governo.',[
 ['Rilancio sul lavoro',()=>{tempCost(.2,3);S.sat.lav=clamp(S.sat.lav+3,0,100);endCh();return 'Un pacchetto su salari e sicurezza sul lavoro attenua la tensione.'}],
 ['Tieni la posizione',()=>{partnersSat(-2);satAll(-1);endCh();return 'La maggioranza regge, ma la fiducia degli alleati scende.'}]]);
/* alluvione */
W('fl1','Alluvione in una regione','Piogge torrenziali devastano una regione: strade crollate, paesi isolati, imprese e case sott’acqua.',[
 ['Stato di emergenza e fondi immediati',()=>{tempCost(.3,3);satAll(1);sf('fl','fondi');sched('fl2',2);return 'Gli aiuti arrivano subito: la risposta dello Stato è lodata.'}],
 ['Aiuti limitati con fondi esistenti',()=>{satAll(-1.5);sf('fl','poco');sched('fl2',2);return 'Mancano le risorse. I sindaci protestano.'}]]);
W('fl2','La ricostruzione','Si apre la partita della ricostruzione: chi gestisce i fondi e con quali regole?',[
 ['Commissario straordinario',()=>{sf('fl2','comm');sched('fl3',2);M().prem-=2;return 'La ricostruzione corre, con meno burocrazia e meno controlli.'}],
 ['Gestione ordinaria con gare pubbliche',()=>{satAll(.5);sf('fl2','ord');endCh();return 'Procede più lentamente, ma con trasparenza.'}]]);
W('fl3','Inchiesta sugli appalti della ricostruzione','La procura indaga su appalti sospetti nella gestione commissariale della ricostruzione.',[
 ['Rimuovi il commissario',()=>{ch(S.gov.pm,.05);satAll(.5);endCh();return 'Il commissario lascia. L’inchiesta si sgonfia nel dibattito pubblico.'}],
 ['Lo difendi',()=>{ch(S.gov.pm,-.35);partnersSat(-3);satAll(-1);endCh();return 'La difesa del commissario costa cara al governo.'}]]);
/* diplomatica */
W('di1','Incidente diplomatico','Un incidente con un importante partner commerciale gela i rapporti: ambasciatori richiamati e toni alti sui giornali.',[
 ['Linea dura',()=>{ch(S.me,.05);E().dem-=.15;sf('di','duro');sched('di2',1);return 'Il fronte interno apprezza la fermezza. Gli esportatori molto meno.'}],
 ['Scuse e dialogo',()=>{satAll(-.5);if(S.eu)S.eu.rel=clamp(S.eu.rel+2,0,100);sf('di','dial');sched('di2',2);return 'La crisi rientra in fretta, ma qualcuno ti accusa di debolezza.'}]]);
W('di2','Dazi di ritorsione',()=>fl('di')==='duro'?'Il partner risponde con dazi su alcuni prodotti nazionali: agricoltura e manifatture sono in allarme.':'Il partner chiede un gesto in cambio dei chiarimenti, con dazi sullo sfondo.',[
 ['Risposta proporzionata',()=>{E().dem-=.15;satAll(-.5);sched('di3',1);return 'Entrambe le parti salgono di tono, ma si apre uno spiraglio.'}],
 ['Appello all’Unione europea',()=>{if(S.eu)S.eu.rel=clamp(S.eu.rel+3,0,100);partnersSat(1);sched('di3',1);return 'Bruxelles prende in mano il dossier: meno protagonismo, più garanzie.'}]]);
W('di3','Trattativa finale','Gli sherpa lavorano a un accordo: il partner commerciale propone di ritirare i dazi in cambio di concessioni.',[
 ['Accetti il compromesso',()=>{E().dem+=.25;satAll(.5);endCh();return 'I dazi cadono. Qualcuno dice che hai ceduto troppo, la maggior parte tira un sospiro di sollievo.'}],
 ['Rifiuti e rilanci',()=>{E().dem-=.15;ch(S.me,.05);satAll(-1);endCh();return 'Il contenzioso resta aperto: l’orgoglio nazionale è salvo, i conti un po’ meno.'}]]);

const CHAINS=['en1','bk1','ep1','sc1','fl1','di1'];
function chainStep(){
 if(!S.gov)return;S.chq=S.chq||[];
 const due=S.chq.filter(x=>x.t<=S.t);S.chq=S.chq.filter(x=>x.t>S.t);
 due.forEach(x=>{if(S.modal)S.queue.push({kind:'evq',id:x.id,ek:'g'});else openEvent(evById(x.id),'g')});
 if(!S.chActive&&!due.length&&S.t-(S.lastChain||-99)>=6&&RNG()<.07*OPT('evFreq',1)){
  const id=CHAINS[Math.floor(RNG()*CHAINS.length)];S.chActive=id;
  if(S.modal)S.queue.push({kind:'evq',id,ek:'g'});else openEvent(evById(id),'g')}
}

/* ================= 5. ELEZIONI INTERMEDIE GIOCABILI ================= */
function topParties(n){const sh=computeShares().nat;return Object.keys(sh).filter(p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>sh[b]-sh[a]).slice(0,n).map(p=>[p,sh[p]])}
function nearGroups(n){const P=me();return GROUPS.map(g=>({id:g.id,d:g.ideal.reduce((a,x,i)=>a+Math.abs(P.pos[i]-x),0)})).sort((a,b)=>a.d-b.d).slice(0,n).map(x=>x.id)}
const MIDO={
 eu:[['lead','Capolista: il leader in prima persona',1,'Rischio di gaffe, ma porta voti ovunque'],
     ['flag','Candidati di bandiera',1,'Volti noti per i gruppi più vicini a te'],
     ['europe','Campagna sull’Europa',0,'Piccolo effetto, più grande se i rapporti con l’UE sono buoni'],
     ['mob','Mobilitazione contro / per il governo',1,'Opposizione: voto di protesta. Governo: difendi i risultati'],
     ['none','Nessuna campagna',0,'Lasci che il voto faccia il suo corso']],
 reg:[['focus','Comizi nelle regioni in bilico',1,'Un colpo di campagna nelle regioni chiamate al voto'],
      ['cand','Candidato governatore forte',1,'Più voti e più carisma al partito'],
      ['nation','Nazionalizza il voto',0,'Trasforma le regionali in un referendum sul governo'],
      ['none','Nessuna campagna',0,'Lasci fare ai territori']]};
function midHtml(m){
 const opts=MIDO[m.type];
 let h=`<div class="kick">${m.type==='eu'?'Elezioni europee':'Elezioni regionali'}</div><h2>${m.type==='eu'?'Si vota per Strasburgo':'Si vota in '+m.list.length+(m.list.length>1?' regioni':' regione')}</h2>`;
 if(m.type==='eu')h+='<p class="note" style="margin:8px 0">Stime attuali: '+topParties(5).map(([p,v])=>esc(lab(p))+' '+pct(v)).join(' · ')+'.</p>';
 else{const RS=computeShares().reg;h+='<p class="note" style="margin:8px 0">'+m.list.map(r=>{const v=RS[r]||{};const lead=Object.keys(v).filter(p=>!S.P[p].fixed).sort((a,b)=>v[b]-v[a])[0];return esc(rname(r))+': in testa '+(lead?esc(lab(lead)):'?')+', tu '+pct(v[S.me]||0)}).join(' · ')+'.</p>'}
 h+=`<p class="note" style="margin-bottom:8px">Hai ${S.cap} punti di capitale. Ogni scelta costa i punti indicati.</p><div class="stack">`+opts.map(([k,t,c,d])=>`<button class="btn" data-a="midc" data-v="${k}" ${S.cap<c?'disabled':''}><b>${esc(t)}${c?' · '+c:''}</b><span>${esc(d)}</span></button>`).join('')+'</div>';
 return h;
}
function midApply(m,k){
 const opts=MIDO[m.type];const o=opts.find(x=>x[0]===k);if(!o||S.cap<o[2])return;S.cap-=o[2];const opp=!(S.gov&&(S.gov.pm===S.me||govPartners().includes(S.me)));
 if(m.type==='eu'){
  if(k==='lead'){const gaffe=ROLL()>.8;GROUPS.forEach(g=>gm(S.me,g.id,gaffe?-.008:.013));ch(S.me,gaffe?-.15:.1);logm(gaffe?'Il capolista inciampa in campagna: gaffe sui giornali.':'Il leader fa il capolista e trascina la lista.')}
  else if(k==='flag'){nearGroups(4).forEach(g=>gm(S.me,g,.02));logm('Candidati di bandiera: volti noti nelle liste.')}
  else if(k==='europe'){const f=S.eu&&S.eu.rel>55?.008:.004;GROUPS.forEach(g=>gm(S.me,g.id,f));logm('Campagna sull’Europa e sul suo ruolo.')}
  else if(k==='mob'){if(opp){['lav','pen','rur','pre'].forEach(g=>gm(S.me,g,.018));logm('Voto di protesta: l’opposizione chiama a punire il governo.')}else{GROUPS.forEach(g=>gm(S.me,g.id,.008));satAll(1);logm('Il governo difende i risultati e chiede un voto di fiducia.')}}
 } else {
  if(k==='focus'){m.list.forEach(r=>camp(S.me,r,.045));logm('Comizi nelle regioni al voto.')}
  else if(k==='cand'){m.list.forEach(r=>camp(S.me,r,.03));ch(S.me,.1);logm('Candidati governatori forti per il tuo schieramento.')}
  else if(k==='nation'){GROUPS.forEach(g=>gm(S.me,g.id,.006));if(S.gov&&S.gov.pm!==S.me)ch(S.gov.pm,-.05);logm('Il voto locale viene presentato come un test sul governo.')}
 }
}
const _eu0=europee;
europee=function(){try{if(S&&S.me&&S.P[S.me]&&!S.midOk&&(S.screen==='gov'||S.screen==='ai')){openModal({kind:'mid',type:'eu',fn:'eu'});return}}catch(e){}S.midOk=null;return _eu0.apply(this,arguments)};
const _re0=regionalElections;
regionalElections=function(list){try{if(S&&S.me&&S.P[S.me]&&!S.midOk&&(S.screen==='gov'||S.screen==='ai')&&list&&list.length){openModal({kind:'mid',type:'reg',fn:'reg',list:[...list]});return}}catch(e){}S.midOk=null;return _re0.apply(this,arguments)};
let _le0=typeof landElections==='function'?landElections:null;
if(_le0)landElections=function(list){try{if(S&&S.me&&S.P[S.me]&&!S.midOk&&(S.screen==='gov'||S.screen==='ai')&&list&&list.length){openModal({kind:'mid',type:'reg',fn:'land',list:[...list]});return}}catch(e){}S.midOk=null;return _le0.apply(this,arguments)};
function midChoose(k){const m=S.modal;if(!m||m.kind!=='mid')return;midApply(m,k);const fn=m.fn,list=m.list;popModal();S.midOk=1;
 try{if(fn==='eu')_eu0();else if(fn==='land')_le0(list);else _re0(list)}finally{S.midOk=null}}

/* ================= 6. SONDAGGI PER FASCE ================= */
function groupShares(){
 const c=CO();const PL=S.plist.map(id=>S.P[id]);const out={},tot={};GROUPS.forEach(g=>{out[g.id]={};tot[g.id]=0});
 c.regions.forEach(r=>{if(r.fixed)return;const mix=mixOf(r);const ps=PL.filter(p=>regionPresent(p,r));if(!ps.length)return;
  GROUPS.forEach(g=>{const us=ps.map(p=>util(p,g,r));const mx=Math.max(...us);const ex=us.map(u=>Math.exp(u-mx));const sm=ex.reduce((a,b)=>a+b,0);const w=r.seats*(mix[g.id]||0);tot[g.id]+=w;ps.forEach((p,i)=>out[g.id][p.id]=(out[g.id][p.id]||0)+w*ex[i]/sm)})});
 GROUPS.forEach(g=>{Object.keys(out[g.id]).forEach(p=>out[g.id][p]=tot[g.id]?out[g.id][p]/tot[g.id]:0)});
 return {out,tot};
}
const BUCK=[['Per età',[['Giovani (18-34)',['gio','stu','pre']],['Adulti (35-64)',['lav','cet','imp','dip','agr','rur']],['Over 65',['pen']]]],
 ['Per condizione',[['Lavoro dipendente e pubblico',['lav','dip']],['Autonomi e imprese',['imp','agr']],['Ceto medio e professioni',['cet']],['Studenti e precari',['stu','pre']],['Pensionati',['pen']],['Provincia e aree rurali',['rur']]]]];
function fasceCard(){
 let G;try{G=groupShares()}catch(e){return ''}
 const top=topParties(5).map(x=>x[0]);const ids=GROUPS.map(g=>g.id).filter(g=>G.tot[g]>0);
 const agg=gs=>{const w=gs.filter(g=>G.tot[g]>0).reduce((a,g)=>a+G.tot[g],0);const o={};top.forEach(p=>o[p]=gs.reduce((a,g)=>a+(G.tot[g]>0?(G.out[g][p]||0)*G.tot[g]:0),0)/(w||1));return o};
 let h='<div class="card span"><h3>Sondaggi per fasce</h3><p class="note" style="margin-bottom:8px">Stime del modello su come votano le diverse parti dell’elettorato. Le percentuali sono sul voto di quel gruppo, non sul totale.</p>';
 BUCK.forEach(([title,rows])=>{h+=`<div class="lbl" style="margin:10px 0 4px">${title}</div><div class="scroll"><table class="tbl"><thead><tr><th>Fascia</th>${top.map(p=>`<th class="r">${esc(lab(p))}</th>`).join('')}</tr></thead><tbody>`+rows.map(([n,gs])=>{const a=agg(gs);const best=top.reduce((b,p)=>a[p]>a[b]?p:b,top[0]);return `<tr><td>${esc(n)}</td>${top.map(p=>`<td class="r ${p===best?'ok':''}">${p===best?'<b>':''}${Math.round(a[p]*100)}%${p===best?'</b>':''}</td>`).join('')}</tr>`}).join('')+'</tbody></table></div>'});
 h+='<div class="lbl" style="margin:10px 0 4px">Per gruppo sociale: primi tre partiti</div><div class="stack" style="gap:4px">'+ids.map(g=>{const L=Object.keys(G.out[g]).filter(p=>!S.P[p].fixed).sort((a,b)=>G.out[g][b]-G.out[g][a]).slice(0,3);return `<div class="row sp" style="font-size:13.5px;gap:8px"><span style="min-width:0">${esc(GN[g].name)}</span><span class="mono" style="font-size:12px;text-align:right">${L.map(p=>esc(lab(p))+' '+Math.round(G.out[g][p]*100)+'%').join(' · ')}</span></div>`}).join('')+'</div></div>';
 return h;
}
const _et=electTab;electTab=function(){const r=_et.apply(this,arguments);return typeof r==='string'?r+'<div class="grid g2" style="margin-top:12px">'+fasceCard()+'</div>':r};
const _cts=cmTabSon;cmTabSon=function(){const r=_cts.apply(this,arguments);return typeof r==='string'?r+'<div class="grid g2" style="margin-top:12px">'+fasceCard()+'</div>':r};
window.fasceCard=fasceCard;window.groupShares=groupShares;

/* ================= modali e azioni ================= */
const _rm=renderModal;
renderModal=function(){
 if(S&&S.modal){const m=S.modal;
  if(m.kind==='qsum')return wrapModal(qsumHtml(m));
  if(m.kind==='cons'&&S.gov)return wrapModal((window.DOVE197||(x=>x))(consHtml()));
  if(m.kind==='mid')return wrapModal(midHtml(m));
 }
 return _rm.apply(this,arguments);
};
const _act=act;
act=function(a,v){
 if(a==='qsoff'){try{localStorage.setItem('palazzo-qs','0')}catch(e){}popModal();render();return}
 if(a==='cons'){consAct(v);render();return}
 if(a==='minrep'){minRep(v);render();return}
 if(a==='midc'){midChoose(v);render();return}
 return _act.apply(this,arguments);
};
window.CHAINS70=CHAINS;
})();
