/* ===== v110: scheda «Aula» (Parlamento e voto) e Capo dello Stato in ogni Paese ===== */
(function(){
const E=s=>esc(s);
/* --- il voto del tuo gruppo: sovrascrive la posizione naturale del partito --- */
const _sup=support;
support=function(pid,l,proposer,opts){
 if(S&&S.vover&&l&&S.vover[l.id]&&pid===S.me)return {y:6,n:-6,a:0}[S.vover[l.id]];
 return _sup.apply(this,arguments)};
/* registro dei voti */
const _om=openModal;
openModal=function(m){
 try{if(m&&m.kind==='vote'&&m.vt){S.vlog=S.vlog||[];const c=m.vt.ch[0]||{yes:0,no:0,abs:0};S.vlog.unshift({n:m.lname||(m.l&&lawName(getLaw(m.l))),pass:!!m.vt.pass,y:c.yes,no:c.no,a:c.abs,t:S.t,wk:S.wk||0,me:S.vover&&S.vover[m.l]||''});S.vlog.length=Math.min(S.vlog.length,15);if(S.vover)delete S.vover[m.l]}}catch(e){}
 return _om.apply(this,arguments)};
const nat=l=>{const s=_sup(S.me,l);return s>1?'y':s<-1?'n':'a'};
const SN={y:'Sì',n:'No',a:'Astensione'};
function stance(l){
 const nt=nat(l);const cur=(S.vover&&S.vover[l.id])||'';
 return `<div class="row wrapr" style="gap:6px;margin-top:8px;align-items:center"><span class="note">Il tuo gruppo (${seatsOf(S.me)} seggi) vota:</span>${['y','a','n'].map(k=>`<button class="btn sm ${(cur||nt)===k?'on pri':''}" data-a="vstance" data-v="${l.id}:${k}">${SN[k]}</button>`).join('')}</div>${cur&&cur!==nt?`<p class="note wa" style="margin-top:4px">Voti contro la linea del partito (${SN[nt].toLowerCase()}): ${cur==='y'?'gli elettori contrari':'chi la voleva'} se ne ricorderà.</p>`:''}`}
function seatsOf(p){return (S.seats&&S.seats[p])||0}
function item(it,kind){
 const l=it.l||it.l0;if(!l)return "";let vt;try{vt=voteLaw(l,null,{prev:true})}catch(e){return ''}
 const who=it.pm?pn(it.pm):'Governo';
 const stg={comm:'In commissione',wait:'In attesa del voto in aula',conv:'Decreto da convertire',rinvio:'Rinviata dal '+(typeof pipeHead==='function'?pipeHead():'Capo dello Stato')}[it.stage]||'In esame';
 const canNow=kind==='pm'&&it.stage==='wait';
 return `<div class="card" style="margin-bottom:10px"><div class="row sp wrapr"><b>${E(lawName(l))}</b><span class="chip">${E(stg)}</span></div><div class="note">${E(getLaw(l.id)?getLaw(l.id).d:'')}</div><div class="row wrapr" style="gap:5px;margin:6px 0"><span class="chip">${E(who)}</span><span class="chip ${vt.pass?'up':'dn'}">Previsione: ${vt.pass?'passa':'non passa'}</span></div>${voteBar(vt)}${stance(l)}${canNow?`<div class="row" style="margin-top:8px"><button class="btn pri sm" data-a="vnow" data-v="${it.id}" ${S.cap<1?'disabled':''}>Porta al voto adesso · 1</button></div>`:''}</div>`}
function majority(){
 const c=CO();const tot=c.seats;const maj=Math.floor(tot/2)+1;
 const gp=S.gov?[S.gov.pm,...govPartners()].filter((x,i,a)=>a.indexOf(x)===i):[];
 const sup=S.gov?S.gov.sup||[]:[];
 const gs=gp.reduce((a,p)=>a+seatsOf(p),0),ss=sup.reduce((a,p)=>a+seatsOf(p),0);
 const op=order().filter(p=>!gp.includes(p)&&!sup.includes(p)&&!S.P[p].np);const os=op.reduce((a,p)=>a+seatsOf(p),0);
 const w=x=>(x/tot*100).toFixed(1);
 return `<div class="card span"><h3>${E(c.chamber)} · ${tot} seggi, maggioranza a ${maj}</h3>${hemi(S.seats,order(),tot)}<div class="vote" style="margin-top:10px;position:relative"><i style="width:${w(gs)}%;background:var(--accent)"></i><i style="width:${w(ss)}%;background:var(--good)"></i><i style="width:${w(os)}%;background:var(--bad)"></i></div><div class="row sp wrapr note" style="margin-top:6px"><span>Governo ${gs}</span>${ss?`<span>Appoggio esterno ${ss}</span>`:''}<span>Opposizione ${os}</span></div><p class="note">${gs>=maj?'Il governo ha da solo la maggioranza.':gs+ss>=maj?'La maggioranza c’è solo con l’appoggio esterno.':'Il governo non ha una maggioranza propria: ogni voto è una trattativa.'} Tu hai ${seatsOf(S.me)} seggi (${(seatsOf(S.me)/tot*100).toFixed(1).replace('.',',')}%).</p></div>`}
window.aulaTab=function(){
 if(!S.gov)return '<div class="card">In attesa delle consultazioni…</div>';
 const pm=S.gov.pm===S.me;let h='<div class="grid g2">'+majority()+'</div>';
 if(SEN()||(CO().id==='ES'&&S.const.sen!=='none'))h+=`<div class="card" style="margin-top:10px"><h3>${CO().bicam?'Senato':'Senado'} · ${CS2()} seggi</h3>${hemi(S.sseats,order(),CS2())}</div>`;
 const items=pm?(S.pipe||[]).filter(x=>x.stage!=='comm'):(S.apipe||[]);
 const comm=pm?(S.pipe||[]).filter(x=>x.stage==='comm'):[];
 h+=`<h3 style="margin:16px 0 8px">${pm?'Ordine del giorno':'Testi del governo all’esame'} <span class="note">(${items.length})</span></h3>`;
 h+=items.length?items.map(x=>item(x,pm?'pm':'opp')).join(''):`<p class="note">${pm?'Nessun provvedimento è pronto per il voto in aula. Presenta una legge dalla scheda Leggi.':'Nessun testo del governo è in attesa di voto.'}</p>`;
 if(comm.length)h+=`<h3 style="margin:16px 0 8px">In commissione <span class="note">(${comm.length})</span></h3><p class="note">Arriveranno in aula dopo il lavoro in commissione: gestiscili dalla scheda Leggi.</p>`+comm.map(x=>`<div class="law"><b>${E(lawName(x.l0||x.l))}</b></div>`).join('');
 const lg=S.vlog||[];
 h+=`<h3 style="margin:16px 0 8px">Ultimi voti <span class="note">(${lg.length})</span></h3>`+(lg.length?`<table class="tbl"><tbody>${lg.map(x=>`<tr><td>${E(x.n||'')}<br><small class="muted">${E(seasonLabel(x.t))}${x.me?' · tu: '+SN[x.me].toLowerCase():''}</small></td><td class="r"><b class="${x.pass?'ok':'ko'}">${x.pass?'Approvata':'Respinta'}</b><br><small>${x.y} sì · ${x.no} no · ${x.a} ast.</small></td></tr>`).join('')}</tbody></table>`:'<p class="note">Nessuna votazione finora.</p>');
 return h};
/* --- scheda nel menu e smistamento --- */
const _tabs=tabs;
tabs=function(list){list=list.flatMap(t=>t[0]==='leg'?[t,['aula','Aula']]:[t]);return _tabs(list)};
const _gp=govPan;govPan=function(){if(S&&S.tab==='aula')return aulaTab();return _gp()};
const _act=act;
act=function(a,v){
 if(a==='vstance'){const [id,k]=String(v).split(':');S.vover=S.vover||{};const l=getLaw(id);const was=S.vover[id];
  if(l&&k!==nat(l)&&k!==was){try{ch(S.me,-.04)}catch(e){}}
  if(k===nat(l))delete S.vover[id];else S.vover[id]=k;render();return}
 if(a==='vnow'){const it=(S.pipe||[]).find(x=>x.id===v);if(it&&it.stage==='wait'&&S.cap>=1&&S.gov&&S.gov.pm===S.me){S.cap--;pipeVote(it)}render();return}
 return _act.apply(this,arguments)};
/* --- Capo dello Stato: scheda per tutti i Paesi --- */
const HI={
DE:['Presidente federale','Eletto dall’Assemblea federale per 5 anni. Funzioni soprattutto di garanzia: firma le leggi, propone il cancelliere al Bundestag e può sciogliere la Camera solo se la fiducia viene negata.'],
ES:['Re','Capo dello Stato ereditario. Sanziona le leggi, propone il candidato premier dopo le consultazioni e scioglie le Cortes su richiesta del premier.'],
UK:['Re','Funzioni cerimoniali. Dà l’assenso reale alle leggi, nomina il premier che ha la fiducia della Camera e scioglie il Parlamento su richiesta del premier.'],
GR:['Presidente della Repubblica','Eletto dal Parlamento per 5 anni. Affida l’incarico al leader del primo partito e può sciogliere le Camere solo in casi previsti.'],
PT:['Presidente della Repubblica','Eletto direttamente per 5 anni. Può porre il veto sulle leggi (il Parlamento può superarlo), sciogliere l’Assemblea (con limiti) e chiedere il controllo di costituzionalità.'],
FR:['Presidente della Repubblica','Eletto direttamente per 5 anni. Nomina il premier, può sciogliere l’Assemblea nazionale e chiedere una nuova deliberazione delle leggi.'],
NL:['Re','Firma le leggi insieme al ministro responsabile e fa giurare il governo. Dal 2012 la formazione del governo è guidata dalla Camera, non dal Re.'],
PL:['Presidente della Repubblica','Eletto direttamente per 5 anni. Può porre il veto sulle leggi (superabile con 3/5 della Camera) o rinviarle alla Corte costituzionale.'],
AT:['Presidente federale','Eletto direttamente per 6 anni. Nomina il cancelliere, può revocarlo e sciogliere il Nationalrat; nella prassi è un garante. Al massimo due mandati.'],
SE:['Re e Presidente del Parlamento','Il Re ha solo funzioni cerimoniali. È il Presidente del Parlamento a proporre il candidato premier.'],
BE:['Re','Dopo le elezioni nomina un formatore tra i leader di partito e firma le leggi, senza potere politico autonomo.'],
IE:['Presidente d’Irlanda','Eletto direttamente per 7 anni. Può rinviare una legge alla Corte suprema e può rifiutare lo scioglimento al premier in casi eccezionali.'],
DK:['Re','Funzioni cerimoniali. Dopo le elezioni incarica un formatore, firma le leggi e scioglie il Folketing su richiesta del premier.'],
LU:['Granduca','Funzioni cerimoniali. Dopo le elezioni incarica un formatore e promulga le leggi; dal 2008 non può più rifiutarsi di farlo.'],
BR:['Presidente della Repubblica','Capo dello Stato e del governo insieme. Firma le leggi o le blocca con il veto: il Congresso lo supera a maggioranza assoluta, e succede spesso.'],
KR:['Presidente della Repubblica','Cinque anni, una volta sola. Dal 1987 tre Presidenti sono stati messi in stato d’accusa; due hanno perso il posto.'],
AR:['Presidente della Nazione','Capo dello Stato e del governo. Può firmare decreti di necessità e urgenza, che restano in vigore finché non li bocciano tutte e due le Camere.'],
AU:['Governatore generale','Rappresenta il re britannico, che è anche re d’Australia. Firma ciò che il governo gli porta; una volta sola, nel 1975, ha licenziato un primo ministro.'],
NZ:['Governatore generale','Rappresenta il re britannico, che è anche re di Nuova Zelanda. Dà il mandato a chi mostra di avere la maggioranza, non al primo arrivato.'],
AL:['Presidente della Repubblica','Lo elegge l’Assemblea per cinque anni: tre quinti dei voti nei primi tre scrutini, poi basta la maggioranza assoluta. Può rinviare una legge una volta.'],
SM:['Capitani Reggenti','Due capi di Stato insieme, scelti dal Consiglio ogni sei mesi, il primo aprile e il primo ottobre. È così dal 1243.'],
IS:['Presidente d’Islanda','Eletto dai cittadini per quattro anni. Dà il mandato per formare il governo e può rifiutare la firma a una legge: in quel caso decide il referendum.'],
AD:['Coprincipi','Due capi di Stato insieme: il vescovo di Urgell, in Spagna, e il Presidente francese. Firmano le leggi; un veto sui temi etici metterebbe in crisi il sistema.'],
MT:['Presidente di Malta','Eletto dalla Camera per cinque anni con i due terzi. Firma le leggi e nomina il premier che ha la maggioranza. Un solo mandato.'],
RO:['Presidente della Romania','Eletto dai cittadini per cinque anni. Incarica il Primo ministro, guida la politica estera e la difesa, può rinviare una legge una volta. Può sciogliere il Parlamento solo se vengono bocciati due governi in sessanta giorni.'],
CZ:['Presidente della Repubblica','Eletto dai cittadini per cinque anni. Nomina il Primo ministro, può rinviare le leggi (la Camera le conferma con 101 voti) e sceglie i giudici costituzionali con il Senato. Non può sciogliere la Camera quando vuole.'],
NO:['Re','Funzioni cerimoniali. Dopo una crisi incarica chi può formare un governo e firma le leggi. Non può sciogliere lo Storting: nessuno può farlo.'],
CH:['Consiglio federale','Sette membri eletti dal Parlamento: il governo è collegiale e fa da capo dello Stato. La presidenza ruota ogni anno. Non può sciogliere le Camere né essere sfiduciato.'],FI:['Presidente della Repubblica','Eletto direttamente per 6 anni. Guida la politica estera con il governo e nomina il premier indicato dal Parlamento.'],
CA:['Governatore generale','Rappresenta il Re. Dà l’assenso alle leggi e scioglie il Parlamento su richiesta del premier, con possibilità di rifiuto solo in casi estremi.'],
JP:['Imperatore','Soltanto funzioni cerimoniali: nomina il premier scelto dalla Dieta e promulga le leggi.'],
US:['Presidente','Capo dello Stato e dell’esecutivo insieme. Può porre il veto sulle leggi del Congresso, superabile con i due terzi di entrambe le Camere.']};
function hosCard(){
 const id=CID();const i=HI[id];if(!i||CO().scen)return '';
 const items=[];
 if(S.refs&&S.refs.length)S.refs.forEach(r=>items.push(['Referendum',lawName(LAWS.find(x=>x.id===r.id))+', '+seasonLabel(r.t).toLowerCase()]));
 if(S.dlq&&S.dlq.length)S.dlq.forEach(d=>items.push(['Decreto da convertire',lawName(LAWS.find(x=>x.id===d.id))]));
 (S.pipe||[]).filter(x=>x.stage==='rinvio').forEach(x=>items.push(['Legge rinviata',lawName(x.l)]));
 const rig=typeof OPT==='function'?OPT('rinv'):1;
 const name=S.pres&&S.pres.name?`<div class="row sp"><b>${E(i[0])}</b><span class="note">${E(S.pres.name)}${S.pres.until&&S.pres.until<9999?' · mandato fino a '+E(seasonLabel(S.pres.until).toLowerCase()):''}</span></div>`:`<div class="row sp"><b>${E(i[0])}</b></div>`;
 return `<div class="card"><h3>Capo dello Stato</h3>${name}<p class="note" style="margin-top:6px">${E(i[1])}</p><p class="note">Rigore nel rinvio delle leggi: ${rig<.6?'basso':rig>1.2?'alto':'medio'} (impostabile dalle opzioni).</p>${items.length?'<div class="sep" style="margin:10px 0"></div><div class="stack" style="gap:8px">'+items.map(([a,b])=>`<div><div class="lbl">${E(a)}</div><div>${E(b)}</div></div>`).join('')+'</div>':''}</div>`}
const _qc=quirinaleCard;
quirinaleCard=function(){return CO().bicam?_qc.apply(this,arguments):hosCard()};
})();
