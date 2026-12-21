/* ===== v107: sezione Leggi più ordinata: «Da proporre» / «In vigore» ===== */
(function(){
const E=s=>esc(s);
const PAGE=6;
const BASE={"B": {"IT": [["Pensioni: requisiti Fornero", "Età di vecchiaia a 67 anni, quota 103 e opzione donna come uscite anticipate parziali; calcolo contributivo per tutti."], ["Jobs Act e tutele crescenti", "Per i nuovi assunti dal 2015 l’indennizzo sostituisce in gran parte il reintegro nei licenziamenti."], ["Assegno unico universale", "Sostegno mensile alle famiglie per ogni figlio fino ai 21 anni, calcolato sull’ISEE."], ["Assegno di inclusione", "Dal 2024 ha sostituito il reddito di cittadinanza per i nuclei fragili."], ["Flat tax per le partite IVA", "Regime forfettario al 15% (5% per le nuove attività) sotto la soglia dei ricavi."], ["Servizio sanitario nazionale", "Sanità universale finanziata dalla fiscalità generale e gestita dalle Regioni; ticket e LEA."], ["Legge Bossi-Fini e decreti flussi", "Ingressi regolati da quote annuali e contratto di soggiorno legato al lavoro."], ["Legge elettorale «Rosatellum»", "Sistema misto: circa due terzi dei seggi con proporzionale, un terzo con collegi uninominali."], ["IRPEF a tre scaglioni", "Aliquote 23%, 35% e 43%, con taglio del cuneo per i redditi medio-bassi."]], "DE": [["Salario minimo legale", "Soglia oraria nazionale fissata da una commissione e aggiornata periodicamente."], ["Freno all’indebitamento", "Il deficit strutturale federale è limitato allo 0,35% del PIL (Schuldenbremse)."], ["Assicurazione sanitaria obbligatoria", "Casse pubbliche e assicurazioni private, con contributo ripartito tra datore e lavoratore."], ["Età pensionabile a 67 anni", "Salita gradualmente; sistema a ripartizione con l’aggancio alle retribuzioni."], ["Uscita dal nucleare", "Le ultime centrali sono state chiuse nell’aprile 2023."], ["Transizione energetica (EEG)", "Sostegno alle rinnovabili e obiettivi di quota sull’elettricità."], ["Bürgergeld", "Sussidio di base per chi cerca lavoro, con obblighi di attivazione."], ["Federalismo cooperativo", "Ai Länder spettano scuola, polizia e gran parte dell’amministrazione."], ["Voto proporzionale personalizzato", "Metà dei seggi con collegio, compensata dal voto di lista."]], "FR": [["Pensioni: 64 anni", "La riforma del 2023 ha portato l’età legale da 62 a 64 anni, gradualmente."], ["Settimana lavorativa di 35 ore", "Orario legale con straordinari maggiorati, con deroghe negoziate."], ["Sanità pubblica (Sécurité sociale)", "Rimborso delle cure e tessera Vitale, finanziato da contributi e CSG."], ["Imposta sulla ricchezza immobiliare (IFI)", "Ha sostituito nel 2018 l’ISF, limitandosi al patrimonio immobiliare."], ["Smic", "Salario minimo interprofessionale indicizzato all’inflazione."], ["Sistema elettorale a due turni", "Presidente e deputati eletti con ballottaggio."], ["Laicità (loi 1905)", "Separazione tra Stato e Chiese, divieto dei simboli religiosi nella scuola pubblica."], ["Allocations chômage", "Indennità di disoccupazione con durata e importo regolati dallo Stato."], ["Quinquennato presidenziale", "Il mandato presidenziale dura cinque anni dal 2002."]], "ES": [["Salario minimo interprofesional", "Aggiornato per decreto dal governo, con la consultazione delle parti sociali."], ["Riforma del lavoro 2021", "Limita i contratti a termine e rilancia il contratto indeterminato."], ["Ingreso mínimo vital", "Reddito minimo statale per le famiglie in povertà."], ["Sistema sanitario decentrato", "Assistenza universale gestita dalle comunità autonome."], ["Stato delle autonomie", "Diciassette comunità autonome con ampie competenze."], ["Pensioni indicizzate all’inflazione", "Rivalutazione annuale legata all’IPC dal 2023."], ["Legge sull’eutanasia", "In vigore dal 2021 con procedura e controlli di garanzia."], ["Voto con sistema D’Hondt", "Proporzionale su base provinciale con soglia implicita di fatto."]], "UK": [["Servizio sanitario nazionale (NHS)", "Cura gratuita al momento dell’erogazione, finanziata dalla fiscalità generale."], ["National Living Wage", "Salario minimo orario per gli adulti con aggiornamento annuale."], ["Universal Credit", "Sussidio unico che ha riunito sei prestazioni in un solo pagamento."], ["Uscita dall’Unione europea", "In vigore dal 2020, con l’accordo di commercio e cooperazione."], ["Sistema elettorale maggioritario (FPTP)", "Un deputato per collegio, vince chi ottiene più voti."], ["Devolution", "Parlamenti e governi propri per Scozia, Galles e Irlanda del Nord."], ["Obiettivo emissioni zero al 2050", "Legge sul clima con budget di carbonio quinquennali."], ["Tetto al welfare e two-child limit", "Il sussidio per figli è limitato ai primi due."]], "US": [["Affordable Care Act", "Obbligo di copertura, sussidi e divieto di rifiutare chi ha patologie preesistenti."], ["Medicare e Medicaid", "Assistenza pubblica per anziani e per redditi bassi."], ["Social Security", "Pensione pubblica a ripartizione finanziata dai contributi."], ["Tax Cuts and Jobs Act", "Aliquote federali ridotte per persone e imprese dal 2018."], ["Diritto di portare armi (II emendamento)", "Tutelato dalla Costituzione; la disciplina è in gran parte statale."], ["Salario minimo federale", "Fermo a 7,25 dollari l’ora, con soglie più alte in molti Stati."], ["Collegio elettorale", "Il presidente è scelto da grandi elettori assegnati per Stato."], ["Federalismo", "Gli Stati hanno ampia autonomia su istruzione, polizia e diritto penale."], ["Inflation Reduction Act", "Incentivi alle energie pulite e tetti ai costi di alcuni farmaci."]]}, "G": [["Sistema pensionistico pubblico a ripartizione", "Le pensioni correnti sono pagate dai contributi dei lavoratori attivi."], ["Sanità pubblica universale", "Assistenza garantita a tutti i residenti, finanziata da tasse e contributi."], ["Salario minimo e contratti collettivi", "Le retribuzioni minime sono fissate dalla legge o dalla contrattazione."], ["Istruzione obbligatoria e gratuita", "Scuola pubblica garantita fino all’età prevista dalla legge."], ["Sussidio di disoccupazione", "Indennità temporanea per chi perde il lavoro."], ["Imposta progressiva sul reddito", "Aliquote crescenti con gli scaglioni di reddito."]]};
function baseView(){let cs=null;try{cs=CO()}catch(e){}if(!cs||cs.scen)return '';const L=BASE.B[CID()]||BASE.G;const sp=!BASE.B[CID()];
 return `<h3 style="margin:14px 0 6px">Quadro normativo vigente <span class="note">(${L.length})</span></h3><p class="note" style="margin:0 0 8px">${sp?'Elenco generale di norme tipiche del sistema, non specifico del Paese. ':''}Norme di fondo già in vigore all’inizio della partita: descrivono il punto di partenza, e le leggi che proponi qui sopra le cambiano.</p>`+L.map(([n,t])=>`<div class="law done"><div><b>${E(n)}</b> <span class="chip up">In vigore</span><div class="note">${E(t)}</div></div></div>`).join('')}

const _ap=afterPass;
afterPass=function(l){const r=_ap.apply(this,arguments);try{if(l&&l.id){S.lawDates=S.lawDates||{};if(!S.lawDates[l.id])S.lawDates[l.id]={t:S.t,wk:S.wk||0,by:S.gov?S.gov.pm:null}}}catch(e){}return r};
const catName=k=>(CATS.find(c=>c[0]===k)||[k,k])[1];
function inForce(){return LAWS.filter(l=>!l.ct&&S.passed.includes(l.id)||l.ct&&S.passed.includes(l.id))}
function fxChips(l,n){return Object.entries(l.g||{}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,n).map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E(GN[g].name)}</span>`).join('')}
function origin(id){const d=S.lawDates&&S.lawDates[id];if(!d)return '<span class="chip">Già in vigore all’inizio</span>';return `<span class="chip">Approvata ${E(seasonLabel(d.t).toLowerCase())}${d.by?' · '+E(pn(d.by)):''}</span>`}
function rowForce(l0){
 const open=S.ui.vopen&&S.ui.vopen[l0.id];const P=parOf(l0);
 const nm=lawName(P&&S.lawLv&&S.lawLv[l0.id]!=null?lawInst(l0,S.lawLv[l0.id]):l0);
 const lv=P&&S.lawLv&&S.lawLv[l0.id]!=null?`<span class="chip">${E(fmt1(S.lawLv[l0.id]).replace(',0',''))} ${E(P.u.replace('{c}',CO().cur))}</span>`:'';
 const sun=S.sunsets&&S.sunsets.find(x=>x.id===l0.id);
 return `<div class="law done"><div class="row sp wrapr"><div><b>${E(nm)}</b> <span class="chip up">In vigore</span><div class="note">${E(l0.d)}</div></div><button class="btn sm" data-a="vopen" data-v="${l0.id}">${open?'Chiudi':'Modifica'}</button></div><div class="row wrapr" style="gap:5px;margin-top:6px">${origin(l0.id)}${lv}${fxChips(l0,3)}${sun?`<span class="chip">Scade ${E(seasonLabel(sun.t).toLowerCase())}</span>`:''}</div>${open?'<div style="margin-top:10px">'+lawCard(l0,'pm')+'</div>':''}</div>`}
function forceView(){
 const all=lsort(inForce().filter(l=>(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l)));
 if(!all.length)return '<p class="note">Non hai ancora approvato leggi in questa partita.</p>'+baseView();
 const by={};all.forEach(l=>(by[l.cat]=by[l.cat]||[]).push(l));
 return `<p class="note" style="margin:0 0 10px">Le leggi approvate in partita, per tema, e sotto il quadro normativo di partenza. Con «Modifica» puoi cambiarne il livello o riscriverle.</p>`+CATS.filter(([k])=>by[k]).map(([k,n])=>`<h3 style="margin:14px 0 6px">${E(n)} <span class="note">(${by[k].length})</span></h3>`+by[k].map(rowForce).join('')).join('')+baseView()}
function propView(){
 const ls=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l));
 let open=ls.map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s).map(x=>x.l);
 const vf=LF().vote;if(vf)open=open.filter(l=>{try{return !!voteLaw(l).pass===(vf==='y')}catch(e){return false}});
 open=lsort(open);
 const n=S.ui.lmore||PAGE;const shown=open.slice(0,n);
 const ct=CO().bicam?LAWS.filter(l=>lawAvail(l)&&l.ct&&!S.passed.includes(l.id)&&(!S.ui.lcat||l.cat===S.ui.lcat)):[];
 return elawCard()+`<p class="note" style="margin:0 0 10px">${open.length} leggi${nF()?' con i filtri scelti':' ancora da fare'}. La previsione di voto tiene conto di posizioni, alleati e veti.${SEN()&&S.const.sen==='perfetto'?' Ogni legge deve passare identica alla Camera e al Senato.':''}</p><div class="grid g2">`+shown.map(l=>lawCard(l,'pm')).join('')+'</div>'+
 (open.length>n?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn" data-a="lmore" data-v="${n+PAGE}">Mostra altre ${Math.min(PAGE,open.length-n)} (${open.length-n} restanti)</button></div>`:(n>PAGE?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn sm" data-a="lmore" data-v="${PAGE}">Mostra meno</button></div>`:''))+
 (ct.length?`<h3 style="margin:16px 0 6px">Riforme costituzionali <span class="note">(${ct.length})</span></h3><p class="note">Hanno un iter proprio: si gestiscono dalla scheda Costituzione.</p>`:'')}
const LF=()=>(S.ui.lf=S.ui.lf||{});
function lpass(l){const f=LF();if(f.grp&&!((l.g||{})[f.grp]>0))return false;if(f.pen&&((l.g||{})[f.pen]<0))return false;
 if(f.bud==='cost'&&!(l.cost>0))return false;if(f.bud==='save'&&!(l.cost<0))return false;if(f.bud==='rev'&&!(l.rev>0))return false;if(f.bud==='neutral'&&(l.cost||l.rev))return false;
 if(f.dl&&!l.dl)return false;return true}
function lsort(a){const f=LF();const k=f.sort||'prog';
 if(k==='cost')return a.slice().sort((x,y)=>(x.cost||0)-(y.cost||0));
 if(k==='rev')return a.slice().sort((x,y)=>(y.rev||0)-(x.rev||0));
 if(k==='grp'&&f.grp)return a.slice().sort((x,y)=>(y.g[f.grp]||0)-(x.g[f.grp]||0));
 if(k==='az')return a.slice().sort((x,y)=>lawName(x).localeCompare(lawName(y),'it'));
 return a}
function nF(){const f=LF();return ['grp','pen','bud','vote','dl'].filter(k=>f[k]).length+(S.ui.lcat?1:0)}
function ch(k,v,t){const f=LF();const on=(f[k]||'')===v;return `<button class="btn sm ${on?'on pri':''}" data-a="lf" data-v="${k}:${v}">${t}</button>`}
function filt(){const f=LF();const G=GROUPS.map(g=>[g.id,g.name]);
 const row=(t,b)=>`<div style="margin:8px 0 2px"><span class="note">${t}</span></div><div class="row wrapr" style="gap:6px">${b}</div>`;
 const n=nF();
 return `<details class="lfilt" style="margin:0 0 10px"${n?' open':''}><summary class="btn sm" style="display:inline-block">Filtri${n?' ('+n+' attivi)':''} ▾</summary><div class="card" style="margin-top:6px">`+
 row('Tema',`<button class="btn sm ${!S.ui.lcat?'on pri':''}" data-a="lcat" data-v="">Tutti</button>`+CATS.map(([k,nn])=>`<button class="btn sm ${S.ui.lcat===k?'on pri':''}" data-a="lcat" data-v="${k}">${E(nn)}</button>`).join(''))+
 row('Favorisce',ch('grp','','Chiunque')+G.map(([k,nn])=>ch('grp',k,E(nn))).join(''))+
 row('Non penalizza',ch('pen','','Nessun vincolo')+G.map(([k,nn])=>ch('pen',k,E(nn))).join(''))+
 row('Effetto sui conti',ch('bud','','Tutti')+ch('bud','cost','Costa')+ch('bud','save','Risparmia')+ch('bud','rev','Aumenta le entrate')+ch('bud','neutral','Neutro'))+
 row('Voto in Parlamento',ch('vote','','Tutte')+ch('vote','y','Passerebbe')+ch('vote','n','Non passerebbe'))+
 row('Altro',`<button class="btn sm ${f.dl?'on pri':''}" data-a="lf" data-v="dl:${f.dl?'':'1'}">Solo decretabili</button>`)+
 row('Ordina per',ch('sort','','Vicinanza al programma')+ch('sort','cost','Costo (dal più basso)')+ch('sort','rev','Entrate (dalle più alte)')+(f.grp?ch('sort','grp','Beneficio al gruppo scelto'):'')+ch('sort','az','Nome A–Z'))+
 `<div class="row" style="margin-top:10px"><button class="btn sm" data-a="lf" data-v="reset:1">Azzera i filtri</button></div></div></details>`}
function filtOld(){const c=S.ui.lcat||'';return `<details class="lfilt" style="margin:0 0 10px"><summary class="btn sm" style="display:inline-block">Tema: ${c?E(catName(c)):'tutti'} ▾</summary><div style="margin-top:6px">${catChips()}</div></details>`}
lawsTab=function(){
 const sub=S.ui.lsub||'prop';const nf=inForce().length;
 const np=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)).length;
 const seg=`<div class="row" style="gap:6px;margin:0 0 10px"><button class="btn ${sub==='prop'?'on pri':''}" data-a="lsub" data-v="prop">Da proporre (${np})</button><button class="btn ${sub==='vig'?'on pri':''}" data-a="lsub" data-v="vig">In vigore (${nf})</button></div>`;
 return apipePanel()+pipePanel()+seg+filt()+(sub==='vig'?forceView():propView())};
function oppProp(partner){
 const ls=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l));
 let open=ls.map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s).map(x=>x.l);
 const vf=LF().vote;if(vf)open=open.filter(l=>{try{return !!voteLaw(l,S.me,{prev:true,opp:true}).pass===(vf==='y')}catch(e){return false}});
 open=lsort(open);const n=S.ui.lmore||PAGE;
 return `<p class="note" style="margin:0 0 10px">${partner?'Da alleato puoi chiedere al premier di portare in aula le tue leggi. Se passano, il merito è anche tuo.':'All’opposizione puoi presentare una proposta di legge (2 azioni): passa solo se in aula trovi i voti, anche tra i partiti di governo. Anche se viene bocciata, parli ai tuoi elettori.'} ${open.length} leggi${nF()?' con i filtri scelti':''}.</p><div class="grid g2">`+open.slice(0,n).map(l=>lawCard(l,'demand')).join('')+'</div>'+
 (open.length>n?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn" data-a="lmore" data-v="${n+PAGE}">Mostra altre ${Math.min(PAGE,open.length-n)} (${open.length-n} restanti)</button></div>`:(n>PAGE?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn sm" data-a="lmore" data-v="${PAGE}">Mostra meno</button></div>`:''))}
function oppForce(){
 const all=lsort(inForce().filter(l=>(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l)));
 if(!all.length)return '<p class="note">Nessuna legge approvata finora.</p>'+baseView();
 const by={};all.forEach(l=>(by[l.cat]=by[l.cat]||[]).push(l));
 return `<p class="note" style="margin:0 0 10px">Le leggi approvate in partita, per tema, e sotto il quadro normativo di partenza.</p>`+CATS.filter(([k])=>by[k]).map(([k,nn])=>`<h3 style="margin:14px 0 6px">${E(nn)} <span class="note">(${by[k].length})</span></h3>`+by[k].map(l=>`<div class="law done"><div><b>${E(lawName(l))}</b> <span class="chip up">In vigore</span><div class="note">${E(l.d)}</div></div><div class="row wrapr" style="gap:5px;margin-top:6px">${origin(l.id)}${fxChips(l,3)}</div></div>`).join('')).join('')+baseView()}
window.oppLawsTab=function(partner){
 const sub=S.ui.lsub||'prop';const nf=inForce().length;
 const np=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)).length;
 const seg=`<div class="row" style="gap:6px;margin:0 0 10px"><button class="btn ${sub==='prop'?'on pri':''}" data-a="lsub" data-v="prop">${partner?'Da proporre':'Proposte'} (${np})</button><button class="btn ${sub==='vig'?'on pri':''}" data-a="lsub" data-v="vig">In vigore (${nf})</button></div>`;
 return seg+filt()+(sub==='vig'?oppForce():oppProp(partner))};
const _act=act;
act=function(a,v){
 if(a==='lsub'){S.ui.lsub=v;S.ui.lmore=0;render();return}
 if(a==='lmore'){S.ui.lmore=+v;render();return}
 if(a==='vopen'){S.ui.vopen=S.ui.vopen||{};S.ui.vopen[v]=!S.ui.vopen[v];render();return}
 if(a==='lcat'){S.ui.lmore=0}
 if(a==='lf'){const [k,x]=String(v).split(':');const f=LF();if(k==='reset'){S.ui.lf={};S.ui.lcat=''}else{f[k]=x;if(k==='grp'&&!x&&f.sort==='grp')f.sort=''}S.ui.lmore=0;render();return}
 return _act.apply(this,arguments)};
})();
