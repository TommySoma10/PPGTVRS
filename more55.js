/* ===== v55: chiarezza (Da fare ora), decreti attuativi, pulizia ===== */
{const a=LAWS.find(x=>x.id==='assistente');if(a)a.name='Assistenti educativi per studenti con disabilità'}

/* ---- scheda "Da fare ora" ---- */
function todoItems(){
 const out=[];if(!S||!S.gov||S.gov.pm!==S.me)return out;
 const np=(S.pipe||[]).filter(pipeNeedsMe).length;
 if(np)out.push(['dn',np+(np>1?' provvedimenti aspettano':' provvedimento aspetta')+' una tua decisione (emendamenti, pareri o rinvio del '+pipeHead()+').','leg','Vai a Leggi']);
 if(S.t%4===3&&S.budgetT!==S.t)out.push(['dn','È la sessione di bilancio: la manovra va approvata entro fine anno, altrimenti scatta l’esercizio provvisorio.','bil','Vai al Bilancio']);
 const weak=govPartners().filter(p=>S.gov.psat&&S.gov.psat[p]!=null&&S.gov.psat[p]<40).map(p=>pn(p));
 if(weak.length)out.push(['dn','Alleati scontenti: '+weak.join(', ')+'. Sotto il 25% rischi la crisi di governo.','pan','Vai alla Panoramica']);
 if(S.unity!=null&&S.unity<45)out.push(['dn','L’unità della maggioranza è bassa ('+Math.round(S.unity)+'): i voti in aula diventano rischiosi.','pan','Vai alla Panoramica']);
 try{calItems().filter(x=>x.u&&x.k!=='Aula'&&x.k!=='Quirinale'&&x.k!=='Elezioni').slice(0,3).forEach(x=>out.push(['',x.txt+'.','cal','Vai all’Agenda']))}catch(e){}
 if(S.elecT&&S.elecT-S.t<=2&&S.elecT>=S.t)out.push(['',S.elecT===S.t?'Si vota questo trimestre.':'Elezioni tra '+(S.elecT-S.t)+' trimestri: pensa alla campagna.','ele','Vai alle Elezioni']);
 if(S.cap>0)out.push(['ok','Hai ancora '+S.cap+(S.cap>1?' punti':' punto')+' di capitale politico da usare prima di chiudere il trimestre.','leg','Vai a Leggi']);
 return out}
function todoCard(){
 const it=todoItems();
 if(!it.length)return `<div class="card" style="margin-bottom:12px"><h3>Da fare ora</h3><p class="note" style="margin:0">Niente di urgente. Puoi chiudere il trimestre.</p></div>`;
 return `<div class="card" style="margin-bottom:12px"><h3>Da fare ora</h3>${it.map(([k,t,tab,lbl])=>`<div class="row" style="gap:8px;align-items:flex-start;margin:8px 0"><span class="chip ${k}" style="flex:none">${k==='dn'?'Urgente':k==='ok'?'Disponibile':'Presto'}</span><span style="flex:1">${esc(t)}</span><button class="btn sm" data-a="tab" data-v="${tab}">${lbl}</button></div>`).join('')}</div>`}
const gp55=govPan;govPan=function(){return(S&&S.tab==='cal')?gp55():todoCard()+gp55()};

/* ---- decreti attuativi: le leggi grosse non entrano in vigore del tutto subito ---- */
GEV.push({id:'attu',cat:'gov',t:'Decreti attuativi in ritardo',cond:()=>false,ctx:()=>({id:((S.attu||[]).find(x=>x.due<=S.t)||{}).id}),
 tx:c=>{const l=LAWS.find(x=>x.id===c.id);return 'Per rendere operativa «'+(l?lawName(l):c.id)+'» servono i decreti attuativi dei ministeri. Senza una spinta politica i tempi si allungano.'},
 ch:[['Decreto-quadro e cabina di regia (1 capitale)',c=>{const l=LAWS.find(x=>x.id===c.id);if(S.cap<1){return 'Non hai capitale politico per intervenire: i ministeri procedono con i loro tempi.'}S.cap--;S.attu=(S.attu||[]).filter(x=>x.id!==c.id);if(l&&l.g)satG(Object.fromEntries(Object.entries(l.g).filter(([k,v])=>v>0).map(([k,v])=>[k,Math.min(1.5,v*.25)])));M().gpot+=.0001;return 'I decreti escono in pochi mesi e la legge funziona davvero.'}],
  ['Lascia lavorare i ministeri',c=>{const l=LAWS.find(x=>x.id===c.id);const d=(S.attu||[]).find(x=>x.id===c.id);if(d&&!d.late){d.late=1;d.q=0;d.due=S.t+1;return 'I ministeri chiedono più tempo: la scadenza slitta di un trimestre.'}S.attu=(S.attu||[]).filter(x=>x.id!==c.id);if(l&&l.g)satG(Object.fromEntries(Object.entries(l.g).filter(([k,v])=>v>0).map(([k,v])=>[k,-Math.min(1.5,v*.2)])));return 'Il ritardo si trascina: chi si aspettava benefici è deluso.'}],
  ['Concordali con regioni e parti sociali',c=>{S.attu=(S.attu||[]).filter(x=>x.id!==c.id);satG({cet:1,lav:.5,imp:.5});if(ROLL()<.7)return 'Il confronto allunga un po’ i tempi, ma i decreti sono condivisi.';satG({rur:-1});return 'Le regioni non si mettono d’accordo e il testo si ferma.'}]]});
const ap55=afterPass;
afterPass=function(l){ap55(l);
 try{if(!S||!S.gov||S.gov.pm!==S.me||!l||!l.id)return;
  const big=(l.cost||0)>=.004||Object.values(l.g||{}).filter(v=>Math.abs(v)>=4).length>=3;
  if(!big)return;S.attu=S.attu||[];
  if(S.attu.some(x=>x.id===l.id))return;
  if((pHash('attu'+l.id+S.t)%100)<45){S.attu.push({id:l.id,due:S.t+2});logm('«'+lawName(l)+'» è legge ma servono i decreti attuativi: attesi entro due trimestri.')}
 }catch(e){}};
const qp55=quarterPendLaws;
quarterPendLaws=function(){qp55();
 try{if(!S||!S.gov||S.gov.pm!==S.me)return;S.attu=S.attu||[];
  const d=S.attu.find(x=>x.due<=S.t);
  if(d){if(!S.passed.includes(d.id)){S.attu=S.attu.filter(x=>x!==d)}else if(!d.q){d.q=1;if(S.modal){S.queue=S.queue||[];S.queue.push({kind:'evq',id:'attu',ek:'g'})}else openEvent(GEV.find(e=>e.id==='attu'),'g')}}
 }catch(e){}};
const ci55=calItems;
calItems=function(){const o=ci55();try{(S.attu||[]).forEach(x=>{if(x.due>=S.t){const l=LAWS.find(y=>y.id===x.id);o.push({t:x.due,k:'Attuativi',txt:'Decreti attuativi di «'+(l?lawName(l):x.id)+'»',u:x.due-S.t<=1})}});o.sort((a,b)=>a.t-b.t)}catch(e){}return o};
