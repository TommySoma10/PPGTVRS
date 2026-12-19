/* ===== v53: opposizione giocabile, statistiche iter, agenda, eventi, riforme ===== */
function itst(){if(!S.itst)S.itst={pres:0,ok:0,fail:0,back:0,dec:0,decOk:0,decNo:0,rinv:0,corte:0,ann:0,t:[]};return S.itst}
const m1=pipeEnter;pipeEnter=function(l,f){const n=(S.pipe||[]).length;m1(l,f);if((S.pipe||[]).length>n)itst().pres++};
const m2=pipeFinish;pipeFinish=function(it){const s=itst();s.ok++;s.t.push(Math.max(1,S.t-it.t0));if(s.t.length>60)s.t.shift();m2(it)};
const m3=pipeFail;pipeFail=function(it,vt,why){itst().fail++;m3(it,vt,why)};
const m4=pipeConvert;pipeConvert=function(it){const id=it.l.id;m4(it);if(S.passed.includes(id))itst().decOk++;else itst().decNo++};
const m5=pipeVote;pipeVote=function(it){const st0=it.stage,r0=it.rounds;m5(it);if(it.stage==='rinvio'&&st0!=='rinvio')itst().rinv++;if(it.rounds>r0)itst().back++};
const m6=iterVote;iterVote=function(mode){const c=S.decT;const r=m6(mode);if(mode==='dec'&&S.decT===S.t&&c!==S.t)itst().dec++;return r};
const m7=quarterCourt;quarterCourt=function(){const due=(S.ccq||[]).filter(q=>q.t<=S.t).length;const p0=(S.passed||[]).length;m7();if(due){const s=itst();s.corte+=due;s.ann+=Math.max(0,p0-(S.passed||[]).length)}};

/* ---- opposizione giocabile: iter dei testi del governo IA ---- */
const aiOld=proposeLawAI;
proposeLawAI=function(l0){
 if(!S.gov||S.gov.pm===S.me||l0.elec||!S.me)return aiOld(l0);
 S.apipe=S.apipe||[];
 if(S.apipe.length>=3||S.apipe.some(x=>x.id===l0.id))return false;
 S.apipe.push({id:l0.id,l:l0,t0:S.t,due:S.t+2,pm:S.gov.pm,sc:1,press:{},qm:0,done:{}});
 logm('Il governo presenta in commissione «'+lawName(l0)+'».');
 return false};
function apipeStep(){
 if(!S.apipe||!S.apipe.length)return;
 if(!S.gov||S.gov.pm===S.me){S.apipe=[];return}
 S.apipe.slice().forEach(it=>{
  if(it.pm!==S.gov.pm){S.apipe=S.apipe.filter(x=>x!==it);logm('Con il cambio di governo decade «'+lawName(it.l)+'».');return}
  if(S.t<it.due)return;
  S.apipe=S.apipe.filter(x=>x!==it);
  const l=it.sc!==1?pScale(it.l,it.sc):it.l;
  if(it.qm>0&&S.pres&&RNG()<clamp(presDLRefuse()*.35+it.qm,0,.5)){logm('Dopo il tuo appello il '+pipeHead()+' rifiuta la firma su «'+lawName(it.l)+'» e il governo rinuncia.');ch(S.me,.1);return}
  S.apress=S.apress||{};S.apress[l.id]=it.press;
  const ok=aiOld(l);
  delete S.apress[l.id];
  if(!ok&&!(S.delayed||[]).some(d=>d.id===l.id)){logm('«'+lawName(it.l)+'» non ottiene la maggioranza in aula.')}
 })}
const m8=quarterPendLaws;quarterPendLaws=function(){m8();apipeStep()};
function apOpp(){return !!(S&&S.gov&&S.gov.pm!==S.me&&!S.gov.cab.includes(S.me)&&!S.gov.sup.includes(S.me))}
function apipePanel(){
 if(!S||!S.gov||S.gov.pm===S.me)return '';
 const A=S.apipe||[];
 if(!A.length)return '<p class="note" style="margin:0 0 10px">Nessun testo del governo è in commissione. Quando ne arriva uno puoi emendarlo, ostacolarlo o fare pressione sugli alleati del governo.</p>';
 const opp=apOpp();
 return `<div class="card" style="margin-bottom:12px"><h3>Testi del governo in commissione (${A.length})</h3><p class="note">${opp?'Sei all’opposizione: ogni azione costa 1 punto di capitale e si può usare una volta per testo. Il voto in aula avviene alla fine del prossimo trimestre.':'Il governo ha presentato questi testi. Il voto in aula avviene alla fine del prossimo trimestre.'}</p>${A.map(it=>{
  const l=it.sc!==1?pScale(it.l,it.sc):it.l;let fc='';
  try{S.apress=S.apress||{};S.apress[l.id]=it.press;const vt=voteLaw(l,null,{prev:true});delete S.apress[l.id];const c=vt.ch[0];fc=`<div style="margin-top:6px"><span class="chip ${vt.pass?'up':'dn'}">Previsione: ${vt.pass?'passa':'non passa'}</span> <span class="note">${c.yes} sì · ${c.no} no · ${c.abs||0} astenuti/assenti</span></div>`}catch(e){}
  const pr=govPartners().filter(p=>p!==S.gov.pm&&S.P[p]&&!S.P[p].np).sort((a,b)=>S.gov.psat[a]-S.gov.psat[b]).slice(0,2);
  const btn=(k,t,off)=>`<button class="btn sm" data-a="apipe" data-v="${it.id}:${k}" ${off||S.cap<1?'disabled':''}>${t}</button>`;
  return `<div class="law" style="margin:10px 0;padding-bottom:8px;border-bottom:1px solid var(--line)"><div><b>${esc(lawName(it.l))}</b> <span class="chip">${esc(pn(it.pm))}</span>${it.sc!==1?' <span class="chip up">Emendato</span>':''}${it.done.obstr?' <span class="chip dn">Ostruzionismo</span>':''}${it.qm>0?' <span class="chip">Appello al '+pipeHead()+'</span>':''}</div><p class="note" style="margin:4px 0">In commissione fino a ${seasonLabel(it.due)}, poi in aula.</p>${fc}${opp?`<div class="row wrapr" style="gap:6px;margin-top:8px">${btn('amend','Emenda e indebolisci · 1',it.done.amend)}${btn('obstr','Ostruzionismo (slitta di un trimestre) · 1',it.done.obstr)}${btn('quir','Appello al '+pipeHead()+' · 1',it.done.quir)}${pr.map(p=>`<button class="btn sm" data-a="apipe" data-v="${it.id}:press:${p}" ${it.press[p]||S.cap<1?'disabled':''}>Pressione su ${esc(pn(p))} · 1</button>`).join('')}</div>`:''}</div>`}).join('')}</div>`}
const m9=lawsTab;lawsTab=function(){return apipePanel()+m9()};
const m10=tabs;tabs=function(list){
 list=list.flatMap(t=>t[0]==='sta'?[['cal','Agenda'],t]:[t]);
 const n=(S&&S.apipe&&S.gov&&S.gov.pm!==S.me&&apOpp())?S.apipe.length:0;
 if(n)list=list.map(t=>t[0]==='leg'?[t[0],t[1]+' ('+n+')']:t);
 return m10(list)};
const m11=act;act=function(a,v){
 if(a==='apipe'){const pp=String(v).split(':');const it=(S.apipe||[]).find(x=>x.id===pp[0]);
  if(it&&apOpp()&&S.cap>=1){const k=pp[1];
   if(k==='amend'&&!it.done.amend){S.cap--;it.done.amend=1;it.sc*=.85;ch(S.me,.05);logm('Il tuo emendamento in commissione indebolisce «'+lawName(it.l)+'».')}
   else if(k==='obstr'&&!it.done.obstr){S.cap--;it.done.obstr=1;it.due+=1;govPartners().forEach(p=>{if(S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]-2,0,100)});if(RNG()<.3){ch(S.me,-.08);logm('Il tuo ostruzionismo su «'+lawName(it.l)+'» viene giudicato strumentale.')}else logm('Con l’ostruzionismo rinvii il voto su «'+lawName(it.l)+'».')}
   else if(k==='quir'&&!it.done.quir){S.cap--;it.done.quir=1;it.qm+=.15;logm('Chiedi al '+pipeHead()+' di non firmare «'+lawName(it.l)+'».')}
   else if(k==='press'&&pp[2]&&!it.press[pp[2]]){S.cap--;it.press[pp[2]]=.12;S.gov.psat[pp[2]]=clamp(S.gov.psat[pp[2]]-4,0,100);logm('Fai pressione su '+pn(pp[2])+' perché non voti «'+lawName(it.l)+'».')}
  }
  render();return}
 return m11(a,v)};

/* ---- statistiche dell'iter ---- */
function itCard(){
 const s=itst(),avg=s.t.length?s.t.reduce((a,x)=>a+x,0)/s.t.length:null;
 const rate=(s.ok+s.fail)?Math.round(s.ok/(s.ok+s.fail)*100):null;
 const row=(a,b)=>`<tr><td>${a}</td><td><b>${b}</b></td></tr>`;
 return `<div class="card" style="margin-top:12px"><h3>Efficacia del Parlamento</h3><table class="tbl" style="width:100%">${row('Disegni di legge presentati',s.pres)}${row('Approvati e promulgati',s.ok)}${row('Bocciati in aula',s.fail)}${row('Tornati in commissione',s.back)}${row('Tasso di successo',rate==null?'–':rate+'%')}${row('Tempo medio per far passare una legge',avg==null?'–':fmt1(avg)+' trimestri')}${row('Decreti-legge emessi',s.dec)}${row('Decreti convertiti / decaduti',s.decOk+' / '+s.decNo)}${row('Rinvii del '+pipeHead(),s.rinv)}${row('Ricorsi decisi dalla Corte (leggi annullate)',s.corte+' ('+s.ann+')')}</table></div>`}
const m12=stTab;stTab=function(){return m12()+itCard()};

/* ---- agenda parlamentare ---- */
function calItems(){
 const out=[];const add=(t,k,txt,u)=>{if(t>=S.t)out.push({t,k,txt,u})};
 const nm=id=>{const l=LAWS.find(x=>x.id===id);return l?lawName(l):id};
 if(S.elecT)add(S.elecT,'Elezioni','Elezioni politiche',S.elecT-S.t<=1);
 (S.pipe||[]).forEach(it=>{
  if(it.stage==='conv')add(it.due,'Decreto','Scade la conversione del decreto «'+nm(it.id)+'»: se non passa decade',it.due-S.t<=1);
  else if(it.stage==='comm')add(it.due,'Commissione','Fine esame in commissione di «'+nm(it.id)+'»',false);
  else if(it.stage==='wait')add(S.t,'Aula','Voto in aula su «'+nm(it.id)+'» alla chiusura del trimestre',true);
  else if(it.stage==='rinvio')add(S.t,'Quirinale','«'+nm(it.id)+'» rinviata: decidi come procedere',true)});
 (S.apipe||[]).forEach(it=>add(it.due,'Governo','Voto in aula su «'+nm(it.id)+'» (testo del governo)',false));
 (S.ccq||[]).forEach(q=>add(q.t,'Corte','La Consulta decide su «'+nm(q.id)+'»',false));
 (S.refs||[]).forEach(r=>add(r.t,'Referendum',r.type==='prop'?'Referendum propositivo':'Referendum abrogativo',false));
 (S.sunsets||[]).forEach(x=>add(x.t,'Scadenza','Scade la legge a termine «'+nm(x.id)+'»',false));
 (S.pacts||[]).forEach(p=>add(p.due+1,'Patto','Scade il patto con '+pn(p.p)+' su «'+nm(p.law)+'»: se non lo rispetti perdi fiducia',p.due-S.t<=1));
 (S.delayed||[]).forEach(d=>add(d.t,'Senato','Nuovo voto su «'+nm(d.id)+'» dopo il veto del Senato',false));
 if(S.costit)Object.entries(S.costit).forEach(([id,st])=>{if(st&&st.stage===3&&st.t)add(st.t,'Referendum','Referendum confermativo: '+nm(id),false)});
 return out.sort((a,b)=>a.t-b.t)}
function calTab(){
 const it=calItems();
 const todo=((S.pipe||[]).filter(pipeNeedsMe).length);
 let h='<div class="card"><h3>Agenda parlamentare</h3><p class="note">Cosa succede nei prossimi trimestri. In rosso quello che richiede attenzione ora o è in scadenza.</p>'+(todo?`<p><b>Da fare ora:</b> ${todo} provvedimento in attesa di una tua decisione. <button class="btn pri sm" data-a="tab" data-v="leg">Vai a Leggi</button></p>`:'')+'</div>';
 if(!it.length)return h+'<p class="note" style="margin-top:12px">Nessuna scadenza in vista.</p>';
 const by={};it.forEach(x=>{(by[x.t]=by[x.t]||[]).push(x)});
 Object.keys(by).map(Number).sort((a,b)=>a-b).slice(0,10).forEach(t=>{
  h+=`<div class="card" style="margin-top:12px"><div class="lbl">${t===S.t?'Questo trimestre':t===S.t+1?'Prossimo trimestre':seasonLabel(t)}</div>${by[t].map(x=>`<div class="row" style="gap:8px;align-items:flex-start;margin:8px 0"><span class="chip ${x.u?'dn':''}">${x.k}</span><span>${esc(x.txt)}</span></div>`).join('')}</div>`});
 return h}
const m13=govPan;govPan=function(){if(S&&S.tab==='cal')return calTab();return m13()};

/* ---- nuovi eventi di governo ---- */
const GEV53=[
 {id:'e5debt',cat:'eco',t:'Asta di titoli di Stato tiepida',tx:()=>'All’ultima asta i compratori sono pochi e il rendimento sale: i mercati chiedono più disciplina.',
  ch:[['Rassicura i mercati con un piano di rientro',()=>{satG({imp:2,cet:1,pre:-2,lav:-1});M().prem-=2;return 'Lo spread si calma, ma servirà tenere la rotta.'}],['Ignora e punta sulla crescita',()=>{M().prem+=3;satG({imp:-1,cet:-1});return 'I mercati restano nervosi.'}],['Offri titoli ai piccoli risparmiatori',()=>{tempCost(.05,2);satG({pen:2,cet:1});M().prem-=1;return 'Le famiglie rispondono e il collocamento va bene.'}]]},
 {id:'e5bank',cat:'eco',t:'Banca regionale in difficoltà',tx:()=>'Una banca popolare di '+rname(pickRegion())+' rischia il crac: risparmiatori in fila agli sportelli.',
  ch:[['Salvataggio con soldi pubblici',()=>{tempCost(.35,2);satG({pen:3,rur:3,imp:2,cet:-3,gio:-1});return 'I conti correnti sono salvi, ma i contribuenti protestano.'}],['Lascia fallire e proteggi i piccoli depositi',()=>{satG({imp:-2,rur:-2,pen:-1,cet:2});return 'Il sistema regge, ma alcuni azionisti perdono tutto.'}],['Fusione con una banca più grande',()=>{tempCost(.1,2);satG({imp:1,rur:-1,lav:-1});return 'La banca sopravvive, ma sparisce dal territorio.'}]]},
 {id:'e5price',cat:'eco',t:'Corsa dei prezzi nei supermercati',tx:()=>'Pane, pasta e latte rincarano in poche settimane: le associazioni dei consumatori chiedono interventi.',
  ch:[['Paniere calmierato con accordo con la grande distribuzione',()=>{tempCost(.08,2);satG({pen:3,pre:2,lav:1,imp:-1});return 'I prezzi si fermano, i negozi brontolano.'}],['Bonus alimentare alle famiglie povere',()=>{tempCost(.15,2);satG({pre:4,pen:1,lav:1});return 'Il sostegno arriva ai più deboli.'}],['Lascia fare al mercato',()=>{satG({pen:-3,pre:-3,lav:-2,imp:1});return 'La spesa pesa sempre di più.'}]]},
 {id:'e5ilva',cat:'eco',t:'Una grande fabbrica minaccia di chiudere',tx:()=>'Un’azienda con migliaia di dipendenti annuncia la chiusura dello stabilimento di '+rname(pickRegion())+'.',
  ch:[['Intervento pubblico e cassa integrazione',()=>{tempCost(.25,3);satG({lav:4,rur:3,imp:-1,cet:-2});return 'I posti sono salvi per ora, a caro prezzo.'}],['Tavolo con possibili acquirenti',()=>{if(ROLL()<.5){satG({lav:2,imp:2});return 'Arriva un compratore: la fabbrica riparte.'}satG({lav:-3,rur:-3});return 'Il tavolo fallisce e i licenziamenti partono.'}],['Riconversione con nuove attività',()=>{tempCost(.15,4);satG({lav:1,gio:2,cet:2});M().gpot+=.001;return 'Un piano lungo ma credibile.'}]]},
 {id:'e5exam',cat:'sal',t:'Caos ai test d’ingresso universitari',tx:()=>'Errori nelle domande e ricorsi paralizzano le selezioni per le facoltà più ambite.',
  ch:[['Annulla e ripeti le prove',()=>{tempCost(.03,1);satG({stu:-1,gio:-1,cet:1});return 'I ragazzi si arrabbiano ma la selezione è più credibile.'}],['Ammetti i ricorrenti con riserva',()=>{satG({stu:3,gio:2,cet:-2});return 'Le aule si riempiono troppo.'}],['Avvia la riforma dell’accesso',()=>{satG({stu:2,gio:1,imp:-1,dip:-1});return 'Il dibattito si apre, ma i risultati si vedranno tra anni.'}]]},
 {id:'e5waiting',cat:'sal',t:'Liste d’attesa fuori controllo',tx:()=>'Un’inchiesta giornalistica mostra attese di un anno per visite oncologiche in alcune regioni.',
  ch:[['Fondi straordinari per le liste d’attesa',()=>{tempCost(.2,2);satG({pen:3,rur:1,cet:2,imp:-1});return 'Le attese calano nei mesi seguenti.'}],['Più spazio ai privati convenzionati',()=>{tempCost(.1,2);satG({imp:2,pen:1,dip:-2,cet:-1});return 'Le liste si accorciano, ma monta la polemica.'}],['Commissariamento delle regioni peggiori',()=>{satG({pen:1,rur:-3,cet:1});return 'Scontro con i governatori.'}]]},
 {id:'e5nursing',cat:'sal',t:'Sciopero di medici e infermieri',tx:()=>'I camici bianchi incrociano le braccia per salari e turni: ambulatori vuoti in tutto il Paese.',
  ch:[['Accordo con aumenti',()=>{tempCost(.18,3);satG({dip:4,pen:1,cet:1,imp:-1});return 'Lo sciopero rientra.'}],['Precettazione',()=>{satG({dip:-4,pen:1,cet:-1});ch(S.me,-.1);return 'I servizi restano aperti ma la rabbia cresce.'}],['Apri un tavolo di confronto',()=>{if(ROLL()<.5){satG({dip:1,pen:1});return 'Un’intesa a metà.'}satG({dip:-2,pen:-2});return 'Il tavolo si rompe.'}]]},
 {id:'e5mafia',cat:'sic',t:'Operazione antimafia: coinvolti degli amministratori locali',tx:()=>'Un’inchiesta svela infiltrazioni nei comuni di '+rname(pickRegion())+': arresti anche tra i consiglieri.',
  ch:[['Sciogli i consigli comunali coinvolti',()=>{satG({cet:3,pen:2,rur:-1});return 'Una risposta netta, che piace al Paese.'}],['Invia commissari prefettizi mirati',()=>{tempCost(.04,1);satG({cet:2,rur:1});return 'Il controllo statale cresce senza traumi.'}],['Difendi gli amministratori finché non c’è condanna',()=>{satG({cet:-3,pen:-1,rur:1});ch(S.me,-.1);return 'Sei accusato di coprire gli amici.'}]]},
 {id:'e5riot',cat:'sic',t:'Scontri dopo una partita',tx:()=>'Gruppi di ultras devastano una stazione e feriscono dei poliziotti.',
  ch:[['Daspo di massa e stretta sugli stadi',()=>{satG({pen:3,imp:2,gio:-2,stu:-1});return 'Il pugno duro piace ai più, non ai tifosi.'}],['Tavolo con società e tifoserie',()=>{if(ROLL()<.5){satG({gio:1,cet:1});return 'Un patto regge per qualche mese.'}satG({pen:-2,imp:-1});return 'Il patto salta alla prima partita.'}],['Più agenti e telecamere',()=>{tempCost(.06,2);satG({pen:2,imp:1,cet:-1});return 'Le partite sono più sicure.'}]]},
 {id:'e5scam',cat:'sic',t:'Ondata di truffe agli anziani',tx:()=>'Falsi operatori bancari svuotano i conti di migliaia di pensionati.',
  ch:[['Rimborsi garantiti dallo Stato',()=>{tempCost(.08,2);satG({pen:4,cet:1,imp:-1});return 'I pensionati ringraziano.'}],['Campagna di informazione e blocchi bancari',()=>{tempCost(.02,1);satG({pen:2,cet:1,imp:-1});return 'Le truffe calano, ma non spariscono.'}],['Lascia a banche e polizia postale',()=>{satG({pen:-3,cet:-1});return 'La gente si sente abbandonata.'}]]},
 {id:'e5flood',cat:'nat',t:'Alluvione in '+'una regione del Nord',tx:()=>'Fiumi in piena allagano interi paesi di '+rname(pickRegion())+': migliaia di sfollati.',
  ch:[['Stato di emergenza e fondi immediati',()=>{tempCost(.3,3);satG({rur:4,pen:2,cet:1});return 'I soccorsi sono rapidi e i fondi arrivano.'}],['Ricostruzione affidata a un commissario',()=>{tempCost(.2,4);satG({rur:2,imp:1,cet:1});M().gpot+=.0005;return 'I cantieri partono in fretta.'}],['Risposte lente e rimpalli',()=>{satG({rur:-5,pen:-2,cet:-2});ch(S.me,-.15);return 'La rabbia degli alluvionati esplode.'}]]},
 {id:'e5quake',cat:'nat',t:'Terremoto nell’Appennino',tx:()=>'Una scossa di magnitudo 6 colpisce l’Appennino: crolli e vittime nei borghi.',
  ch:[['Ricostruzione com’era e dov’era, subito',()=>{tempCost(.4,4);satG({rur:5,pen:2,cet:1});return 'La ricostruzione è un impegno di legislatura.'}],['Delocalizza i paesi più a rischio',()=>{tempCost(.3,3);satG({rur:-2,cet:2,gio:1});return 'Scelta lungimirante e dolorosa.'}],['Fondi standard e burocrazia ordinaria',()=>{tempCost(.15,2);satG({rur:-4,pen:-1});return 'Le tendopoli durano troppo.'}]]},
 {id:'e5fire',cat:'nat',t:'Estate di incendi',tx:()=>'Boschi e uliveti bruciano da giorni a '+rname(pickRegion())+'.',
  ch:[['Mezzi aerei dall’estero e più forestali',()=>{tempCost(.1,2);satG({rur:3,agr:2,cet:2});return 'Gli incendi vengono domati.'}],['Indaga sui piromani',()=>{satG({rur:1,cet:1,pen:1});return 'Alcuni arresti, danni ormai fatti.'}],['Rimanda tutto a fine stagione',()=>{satG({rur:-3,agr:-3,cet:-2});return 'Un’estate nera.'}]]},
 {id:'e5spy',cat:'scan',t:'Intercettazioni pubblicate sui giornali',tx:()=>'Escono conversazioni imbarazzanti tra un tuo ministro e un imprenditore.',
  ch:[['Il ministro si dimette',()=>{satG({cet:3,pen:1});ch(S.me,-.05);return 'Si chiude subito, a un prezzo contenuto.'}],['Difendi il ministro',()=>{if(ROLL()<.45){return 'Le accuse si sgonfiano.'}satG({cet:-3,pen:-2});ch(S.me,-.15);return 'Escono nuovi audio: la linea difensiva crolla.'}],['Annuncia una legge sulle intercettazioni',()=>{satG({cet:-1,imp:1});return 'Ti accusano di voler mettere il bavaglio.'}]]},
 {id:'e5expense',cat:'scan',t:'Spese pazze dei gruppi parlamentari',tx:()=>'Un’inchiesta svela rimborsi per cene, viaggi e regali pagati con soldi pubblici.',
  ch:[['Rendicontazione online di ogni spesa',()=>{satG({cet:3,gio:2,lav:2,pen:1});return 'Un colpo di spugna che piace.'}],['Taglia i rimborsi del 30%',()=>{tempCost(-.02,4);satG({lav:3,pen:2,gio:1});return 'Un taglio apprezzato.'}],['Minimizza: “nulla di illecito”',()=>{satG({cet:-3,lav:-2,pen:-2,gio:-2});return 'L’indignazione sale.'}]]},
 {id:'e5usa',cat:'geo',t:'Nuovi dazi dagli Stati Uniti',tx:()=>'Washington annuncia dazi su acciaio, auto e vino europei.',
  ch:[['Rispondi con contro-dazi concordati con l’UE',()=>{satG({imp:-1,lav:1,agr:1,cet:1});E().dem-=.05;return 'Una guerra commerciale a bassa intensità.'}],['Tratta bilateralmente',()=>{if(ROLL()<.5){satG({imp:2,agr:2});return 'Ottieni esenzioni per alcuni prodotti.'}satG({imp:-3,agr:-3,lav:-1});return 'Ti accusano di aver rotto il fronte europeo.'}],['Sussidi alle imprese colpite',()=>{tempCost(.12,2);satG({imp:3,agr:3,lav:2,cet:-1});return 'Le imprese respirano.'}]]},
 {id:'e5chip',cat:'geo',t:'Crisi delle forniture di chip',tx:()=>'La penuria di semiconduttori ferma le catene di montaggio.',
  ch:[['Piano nazionale per i semiconduttori',()=>{tempCost(.25,4);satG({imp:3,lav:2,gio:1});M().gpot+=.001;return 'Un investimento per il futuro.'}],['Accordi con fornitori alternativi',()=>{satG({imp:1,lav:-1});return 'Si tampona la crisi.'}],['Cassa integrazione per i settori fermi',()=>{tempCost(.1,2);satG({lav:3,imp:-1});return 'I lavoratori sono tutelati.'}]]},
 {id:'e5ai',cat:'gov',t:'Allarme per l’intelligenza artificiale nelle scuole',tx:()=>'Docenti e genitori denunciano compiti scritti dalle macchine e dati degli studenti usati da aziende straniere.',
  ch:[['Linee guida nazionali con regole chiare',()=>{satG({stu:1,gio:1,dip:1,cet:2});return 'Un compromesso equilibrato.'}],['Vieta lo strumento in classe',()=>{satG({pen:2,dip:1,stu:-3,gio:-2});return 'Piace ai genitori, non ai ragazzi.'}],['Formazione per i docenti e laboratori',()=>{tempCost(.06,2);satG({dip:2,stu:2,gio:2});return 'La scuola si aggiorna.'}]]},
 {id:'e5ref',cat:'gov',t:'Raccolta firme per un referendum',tx:()=>'Un comitato consegna centinaia di migliaia di firme per abrogare una tua legge.',
  ch:[['Apri al dialogo e proponi modifiche',()=>{satG({cet:2,lav:1});return 'Molti firmatari si ritirano.'}],['Sfida i promotori: “Votate pure”',()=>{if(ROLL()<.5){ch(S.me,.05);return 'La sfida paga: il quorum sembra lontano.'}ch(S.me,-.1);return 'La campagna del sì cresce.'}],['Anticipa la modifica per disinnescare il quesito',()=>{satG({imp:-1,cet:1,lav:1});return 'Il referendum perde forza.'}]]}
];
Object.assign(EV_ISSUE,{e5debt:0,e5bank:0,e5price:1,e5ilva:1,e5exam:3,e5waiting:7,e5nursing:7,e5mafia:3,e5riot:3,e5scam:3,e5flood:6,e5quake:6,e5fire:6,e5spy:3,e5expense:3,e5usa:0,e5chip:0,e5ai:3,e5ref:3});
GEV53.forEach(e=>{const c0=e.cond;e.cond=()=>evOn(e.cat)&&(!c0||c0());GEV.push(e)});
const CEV53=[
 {id:'c5fake',t:'Un video falso circola online',tx:()=>'Una clip manipolata ti mostra mentre dici cose mai dette.',ch:[['Smentisci subito con prove',()=>{if(ROLL()<.7){ch(S.me,.05);return 'La verità vince in 24 ore.'}ch(S.me,-.08);return 'Il falso corre più veloce.'}],['Ignora per non amplificarlo',()=>{if(ROLL()<.4)return 'Si spegne da solo.';ch(S.me,-.1);return 'Il silenzio viene letto come ammissione.'}]]},
 {id:'c5poll',t:'Un sondaggio ti dà in forte calo',tx:()=>'Un sondaggio a sorpresa mostra il tuo partito in discesa: i giornali parlano di crisi.',ch:[['Contesta il campione',()=>{if(ROLL()<.45){return 'La polemica si sgonfia.'}ch(S.me,-.05);return 'Sembri nervoso.'}],['Rilancia con un evento in piazza',()=>{S.camp.funds=Math.max(0,S.camp.funds-1);ch(S.me,.06);return 'L’evento cambia la narrazione.'}]]},
 {id:'c5debate',t:'Il rivale rifiuta il confronto',tx:()=>'Il principale avversario fa sapere che non parteciperà al dibattito televisivo.',ch:[['Lascia la sedia vuota in studio',()=>{ch(S.me,.08);return 'L’immagine della sedia vuota diventa virale.'}],['Chiedi di cambiare format',()=>{if(ROLL()<.5){ch(S.me,.05);return 'Il confronto si fa.'}return 'Nessuna risposta.'}]]},
 {id:'c5vol',t:'Un’ondata di volontari',tx:()=>'Centinaia di giovani si offrono di fare volantinaggio e porta a porta.',ch:[['Organizza squadre in ogni quartiere',()=>{gm(S.me,'gio',.03);gm(S.me,'stu',.03);return 'La macchina organizzativa si rafforza.'}],['Usali per una grande piazza',()=>{ch(S.me,.05);return 'La piazza è piena.'}]]},
 {id:'c5donor',t:'Una grande donazione sospetta',tx:()=>'Un imprenditore versa una cifra enorme al tuo partito, con richieste poco chiare.',ch:[['Rifiuta e rendi pubblico',()=>{ch(S.me,.08);return 'Un segno di trasparenza.'}],['Accetta in silenzio',()=>{S.camp.funds+=2;if(ROLL()<.4){ch(S.me,-.15);return 'Lo scoprono: scandalo.'}return 'Per ora nessuno se ne accorge.'}]]},
 {id:'c5local',t:'Un candidato locale fa una gaffe',tx:()=>'Un tuo candidato in '+rname(pickRegion())+' fa un commento infelice davanti a una telecamera.',ch:[['Prendi le distanze',()=>{ch(S.me,-.02);return 'La polemica si chiude.'}],['Difendilo',()=>{if(ROLL()<.4)return 'La difesa regge.';ch(S.me,-.08);return 'Ti mette in imbarazzo.'}]]}
];
CEV53.forEach(e=>CEV.push(e));

/* ---- nuove riforme costituzionali ---- */
[
 ['x5_refvinc','Referendum propositivo vincolante','I cittadini possono approvare leggi con una raccolta firme: il Parlamento non può cambiarle per due anni.','dir',[-.2,-.5,0],{gio:3,stu:2,cet:2,pen:1,dip:-2}],
 ['x5_digvot','Voto elettronico garantito dallo Stato','La Costituzione tutela il voto a distanza e elettronico con garanzie di sicurezza.','dir',[0,-.2,0],{gio:2,stu:2,imp:1,pen:-1}],
 ['x5_bicamerino','Voto di fiducia solo in una Camera','Solo una Camera dà e toglie la fiducia al governo: più stabilità, meno doppioni.','gov',[0,0,0],{imp:2,cet:1,dip:-1}],
 ['x5_regionistat','Regioni a statuto speciale abolite','Tutte le regioni hanno le stesse competenze e le stesse regole fiscali.','gov',[.3,0,.3],{imp:1,cet:2,rur:-3,pen:1}],
 ['x5_proced','Giusto processo e tempi certi','Ogni grado di giudizio ha un termine massimo e il processo si estingue se viene superato.','giu',[0,.2,0],{imp:2,cet:2,pen:-1,lav:-1}],
 ['x5_pm','Pubblici ministeri sottoposti all’esecutivo','Il Pubblico ministero risponde al governo per le priorità dell’azione penale.','giu',[.3,.5,.2],{imp:3,pen:2,cet:-3,dip:-2}],
 ['x5_secolarita','Laicità dello Stato rafforzata','Nessun simbolo religioso negli uffici pubblici e nelle scuole.','dir',[0,-1,-.3],{gio:3,stu:3,cet:3,pen:-4,rur:-3}],
 ['x5_radicicrist','Radici cristiane nel preambolo','Il preambolo richiama l’eredità cristiana della nazione.','dir',[0,.8,.5],{pen:4,rur:3,agr:2,gio:-3,stu:-3,cet:-2}],
 ['x5_ambientemin','Ambiente e salute prima dell’iniziativa economica','L’impresa non può danneggiare ambiente e salute: il principio entra nell’articolo 41.','dir',[-.3,-.3,0],{cet:3,gio:3,stu:2,imp:-3,agr:-1}],
 ['x5_privacy','Privacy e dati personali come diritti inviolabili','Lo Stato non può raccogliere dati senza un controllo giudiziario.','dir',[0,-.6,0],{cet:3,gio:2,stu:2,pen:-1,imp:-1}],
 ['x5_difesa','Difesa comune europea in Costituzione','L’Italia partecipa a un esercito europeo e cede quote di sovranità militare.','gov',[0,-.2,-.8],{cet:2,gio:2,stu:2,pen:-2,rur:-2}],
 ['x5_mandatocap','Limite di due mandati per i capi del governo','Nessuno può essere premier per più di due legislature.','gov',[0,0,0],{cet:3,gio:2,pen:1,imp:-1}]
].forEach(([f,n,d,cat,ax,g])=>cxFlag(f,cat,n,d,'Abrogazione: '+n,null,ax,g,{}));
