/* ===== v107: sezione Leggi più ordinata: «Da proporre» / «In vigore» ===== */
(function(){
const E=s=>esc(s);
const PAGE=14;
if(typeof document!=='undefined'&&!document.getElementById('lr96')){const st=document.createElement('style');st.id='lr96';st.textContent=`
.lrow{border:1px solid var(--line);border-radius:12px;background:var(--card);margin:0 0 8px;overflow:hidden}
.lrow.open{border-color:var(--accent)}
.lrow>button.lh{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:10px;width:100%;padding:12px 14px;cursor:pointer;min-height:48px}
.lrow>button.lh:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
.lrow .ln{flex:1;font-weight:600;line-height:1.25}
.lrow .lm{display:flex;gap:6px;align-items:center;flex-wrap:wrap;justify-content:flex-end}
.lrow .lc{font-size:18px;line-height:1;transition:transform .15s}
.lrow.open .lc{transform:rotate(90deg)}
.lrow .lb{padding:2px 14px 14px;border-top:1px solid var(--line)}
.lrow .dot{width:10px;height:10px;border-radius:50%;display:inline-block}
.lrow .dot.y{background:var(--good)}.lrow .dot.n{background:var(--bad)}.lrow .dot.a{background:var(--line)}
@media(max-width:560px){.lrow .lm .chip.cat{display:none}}`;document.head.appendChild(st)}
const f2=x=>Math.abs(x)<.005?'meno di 0,01':Math.abs(x)<.1?Math.abs(x).toFixed(2).replace('.',','):fmt1(Math.abs(x));
function moneyTag(l){try{if(parOf(l))l=composeLaw(l,curLv(l.id),clsOf(l.id))}catch(e){}const n=(l.cost||0)-(l.rev||0);if(Math.abs(n)<.004)return '';const t=n>0?(!l.cost?'Meno entrate':'Costa'):(!l.rev?'Risparmia':'Rende');return `<span class="chip ${n>0?'dn':'up'}">${t} ${E(f2(n))}% PIL</span>`}
/* forza dell'effetto: una, due o tre frecce */
const arw=v=>(v>0?'▲':'▼').repeat(Math.abs(v)<3?1:Math.abs(v)<6?2:3);
function allFx(l){const f=Object.entries(l.g||{}).filter(x=>x[1]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));return f.length?`<div class="lbl" style="margin-top:10px">Effetti sui gruppi</div><div class="row wrapr" style="gap:5px">${f.map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${arw(v)} ${E(GN[g]?GN[g].name:g)}</span>`).join('')}</div>`:''}
/* quanta unità perde il tuo partito se la legge passa: stessa regola di applyLaw */
window.partyCost=l=>{try{const d=(support(S.me,{...l,party:{}})-(S.gov&&S.gov.pm===S.me?6:2.5))*1.5;return d<0?d:0}catch(e){return 0}};
function partyLine(l){const d=partyCost(l),n=Math.round(-d);if(n<1)return '';const u=Math.round(S.unity),after=Math.max(0,Math.round(S.unity+d));return `<div class="note" style="margin-bottom:10px${after<30?';color:var(--bad)':''}"><b>${n>=6?'È contro la linea del tuo partito':'Il tuo partito non ne è convinto'}</b>: se passa, l’unità scende da ${u} a ${after}.${after<18?' Sotto 18 il partito ti sfiducia.':''}</div>`}
function pmFoot(l0,l){let vt=null;try{vt=voteLaw(l)}catch(e){}return partyLine(l)+(vt?`<div class="lbl">Previsione del voto</div>${voteBar(vt)}`:'')+(window.covUI?covUI(l0,l):'')+`<div class="row wrapr" style="gap:6px;margin-top:10px"><button class="btn pri" data-a="law" data-v="${l0.id}:ddl" ${S.cap<(l.cap||1)?'disabled':''}>${S.cap<(l.cap||1)?'Serve più capitale politico':'Presenta'} · ${l.cap||1}</button><button class="btn" data-a="dropen" data-v="${l0.id}">Modifica il testo</button></div>`}
function lrow(l0,mode,dot){
 const open=S.ui.lo===l0.id;let body='';
 if(open){let l=l0;try{l=composeLaw(l0,parOf(l0)?curLv(l0.id):null,clsOf(l0.id))}catch(e){}
  body=`<div class="lb"><p style="margin:10px 0 4px">${E(l0.d)}</p><div class="row wrapr" style="gap:5px;margin:6px 0"><span class="chip">${E(catName(l0.cat))}</span>${l.cost?`<span class="chip">${l.cost>0?'Spesa':'Risparmio'} ${E(f2(l.cost))}% PIL</span>`:''}${l.rev?`<span class="chip">${l.rev>0?'Gettito +':'Gettito −'}${E(f2(l.rev))}% PIL</span>`:''}${l.cap?`<span class="chip">${l.cap} capitale</span>`:''}</div>${allFx(l)}<div style="margin-top:10px">${mode==='pm'&&!(CO().bicam&&l0.ct)?pmFoot(l0,l):lawCard(l0,mode)}</div></div>`}
 const sd=dot?`<span class="dot ${dot}" title="Previsione di voto"></span>`:'';
 return `<div class="lrow ${open?'open':''}"><button class="lh" data-a="lopen" data-v="${l0.id}" aria-expanded="${open}">${sd}<span class="ln">${E(lawName(l0))}</span><span class="lm"><span class="chip cat">${E(catName(l0.cat))}</span>${moneyTag(l0)}</span><span class="lc">›</span></button>${body}</div>`}
function fdot(l,opts){try{const vt=voteLaw(l,opts&&opts.me?S.me:null,Object.assign({prev:true},opts||{}));return vt.pass?'y':'n'}catch(e){return ''}}
const BASE={"B": {"IT": [["Pensioni: requisiti Fornero", "Età di vecchiaia a 67 anni, quota 103 e opzione donna come uscite anticipate parziali; calcolo contributivo per tutti."], ["Jobs Act e tutele crescenti", "Per i nuovi assunti dal 2015 l’indennizzo sostituisce in gran parte il reintegro nei licenziamenti."], ["Assegno unico universale", "Sostegno mensile alle famiglie per ogni figlio fino ai 21 anni, calcolato sull’ISEE."], ["Assegno di inclusione", "Dal 2024 ha sostituito il reddito di cittadinanza per i nuclei fragili."], ["Flat tax per le partite IVA", "Regime forfettario al 15% (5% per le nuove attività) sotto la soglia dei ricavi."], ["Servizio sanitario nazionale", "Sanità universale finanziata dalla fiscalità generale e gestita dalle Regioni; ticket e LEA."], ["Legge Bossi-Fini e decreti flussi", "Ingressi regolati da quote annuali e contratto di soggiorno legato al lavoro."], ["Legge elettorale «Rosatellum»", "Sistema misto: circa due terzi dei seggi con proporzionale, un terzo con collegi uninominali."], ["IRPEF a tre scaglioni", "Aliquote 23%, 35% e 43%, con taglio del cuneo per i redditi medio-bassi."]], "DE": [["Salario minimo legale", "Soglia oraria nazionale fissata da una commissione e aggiornata periodicamente."], ["Freno all’indebitamento", "Il deficit strutturale federale è limitato allo 0,35% del PIL (Schuldenbremse)."], ["Assicurazione sanitaria obbligatoria", "Casse pubbliche e assicurazioni private, con contributo ripartito tra datore e lavoratore."], ["Età pensionabile a 67 anni", "Salita gradualmente; sistema a ripartizione con l’aggancio alle retribuzioni."], ["Uscita dal nucleare", "Le ultime centrali sono state chiuse nell’aprile 2023."], ["Transizione energetica (EEG)", "Sostegno alle rinnovabili e obiettivi di quota sull’elettricità."], ["Bürgergeld", "Sussidio di base per chi cerca lavoro, con obblighi di attivazione."], ["Federalismo cooperativo", "Ai Länder spettano scuola, polizia e gran parte dell’amministrazione."], ["Voto proporzionale personalizzato", "Metà dei seggi con collegio, compensata dal voto di lista."]], "FR": [["Pensioni: 64 anni", "La riforma del 2023 ha portato l’età legale da 62 a 64 anni, gradualmente."], ["Settimana lavorativa di 35 ore", "Orario legale con straordinari maggiorati, con deroghe negoziate."], ["Sanità pubblica (Sécurité sociale)", "Rimborso delle cure e tessera Vitale, finanziato da contributi e CSG."], ["Imposta sulla ricchezza immobiliare (IFI)", "Ha sostituito nel 2018 l’ISF, limitandosi al patrimonio immobiliare."], ["Smic", "Salario minimo interprofessionale indicizzato all’inflazione."], ["Sistema elettorale a due turni", "Presidente e deputati eletti con ballottaggio."], ["Laicità (loi 1905)", "Separazione tra Stato e Chiese, divieto dei simboli religiosi nella scuola pubblica."], ["Allocations chômage", "Indennità di disoccupazione con durata e importo regolati dallo Stato."], ["Quinquennato presidenziale", "Il mandato presidenziale dura cinque anni dal 2002."]], "ES": [["Salario minimo interprofesional", "Aggiornato per decreto dal governo, con la consultazione delle parti sociali."], ["Riforma del lavoro 2021", "Limita i contratti a termine e rilancia il contratto indeterminato."], ["Ingreso mínimo vital", "Reddito minimo statale per le famiglie in povertà."], ["Sistema sanitario decentrato", "Assistenza universale gestita dalle comunità autonome."], ["Stato delle autonomie", "Diciassette comunità autonome con ampie competenze."], ["Pensioni indicizzate all’inflazione", "Rivalutazione annuale legata all’IPC dal 2023."], ["Legge sull’eutanasia", "In vigore dal 2021 con procedura e controlli di garanzia."], ["Voto con sistema D’Hondt", "Proporzionale su base provinciale con soglia implicita di fatto."]], "UK": [["Servizio sanitario nazionale (NHS)", "Cura gratuita al momento dell’erogazione, finanziata dalla fiscalità generale."], ["National Living Wage", "Salario minimo orario per gli adulti con aggiornamento annuale."], ["Universal Credit", "Sussidio unico che ha riunito sei prestazioni in un solo pagamento."], ["Uscita dall’Unione europea", "In vigore dal 2020, con l’accordo di commercio e cooperazione."], ["Sistema elettorale maggioritario (FPTP)", "Un deputato per collegio, vince chi ottiene più voti."], ["Devolution", "Parlamenti e governi propri per Scozia, Galles e Irlanda del Nord."], ["Obiettivo emissioni zero al 2050", "Legge sul clima con budget di carbonio quinquennali."], ["Tetto al welfare e two-child limit", "Il sussidio per figli è limitato ai primi due."]], "US": [["Affordable Care Act", "Obbligo di copertura, sussidi e divieto di rifiutare chi ha patologie preesistenti."], ["Medicare e Medicaid", "Assistenza pubblica per anziani e per redditi bassi."], ["Social Security", "Pensione pubblica a ripartizione finanziata dai contributi."], ["Tax Cuts and Jobs Act", "Aliquote federali ridotte per persone e imprese dal 2018."], ["Diritto di portare armi (II emendamento)", "Tutelato dalla Costituzione; la disciplina è in gran parte statale."], ["Salario minimo federale", "Fermo a 7,25 dollari l’ora, con soglie più alte in molti Stati."], ["Collegio elettorale", "Il presidente è scelto da grandi elettori assegnati per Stato."], ["Federalismo", "Gli Stati hanno ampia autonomia su istruzione, polizia e diritto penale."], ["Inflation Reduction Act", "Incentivi alle energie pulite e tetti ai costi di alcuni farmaci."]]}, "G": [["Sistema pensionistico pubblico a ripartizione", "Le pensioni correnti sono pagate dai contributi dei lavoratori attivi."], ["Sanità pubblica universale", "Assistenza garantita a tutti i residenti, finanziata da tasse e contributi."], ["Salario minimo e contratti collettivi", "Le retribuzioni minime sono fissate dalla legge o dalla contrattazione."], ["Istruzione obbligatoria e gratuita", "Scuola pubblica garantita fino all’età prevista dalla legge."], ["Sussidio di disoccupazione", "Indennità temporanea per chi perde il lavoro."], ["Imposta progressiva sul reddito", "Aliquote crescenti con gli scaglioni di reddito."]]};
function baseView(){let cs=null;try{cs=CO()}catch(e){}if(!cs||cs.scen)return '';if(LAWS.some(l=>l.base&&l.cc===CID()))return '';const L=BASE.B[CID()]||BASE.G;const sp=!BASE.B[CID()];
 return `<h3 style="margin:14px 0 6px">Quadro normativo vigente <span class="note">(${L.length})</span></h3><p class="note" style="margin:0 0 8px">${sp?'Elenco generale di norme tipiche del sistema, non specifico del Paese. ':''}Norme di fondo già in vigore all’inizio della partita: descrivono il punto di partenza, e le leggi che proponi qui sopra le cambiano.</p>`+L.map(([n,t])=>`<div class="law done"><div><b>${E(n)}</b> <span class="chip up">In vigore</span><div class="note">${E(t)}</div></div></div>`).join('')}

const _ap=afterPass;
afterPass=function(l){const r=_ap.apply(this,arguments);try{if(l&&l.id){S.lawDates=S.lawDates||{};if(!S.lawDates[l.id])S.lawDates[l.id]={t:S.t,wk:S.wk||0,by:S.gov?S.gov.pm:null}}}catch(e){}return r};
const catName=k=>(CATS.find(c=>c[0]===k)||[k,k])[1];
function inForce(){return LAWS.filter(l=>S.passed.includes(l.id)&&!(l.id||'').startsWith('br_'))}
function fxChips(l,n){return Object.entries(l.g||{}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,n).map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E(GN[g].name)}</span>`).join('')}
function origin(id){const d=S.lawDates&&S.lawDates[id];if(!d)return '<span class="chip">Già in vigore all’inizio</span>';return `<span class="chip">Approvata ${E(seasonLabel(d.t).toLowerCase())}${d.by?' · '+E(pn(d.by)):''}</span>`}
function rowBase(l0){
 const open=S.ui.lo===l0.id;const R=window.BLAW&&BLAW.rep(l0.id);
 const body=open?`<div class="lb"><p style="margin:10px 0 4px">${E(l0.d)}</p><div class="row wrapr" style="gap:5px;margin:6px 0"><span class="chip">${E(catName(l0.cat))}</span><span class="chip">In vigore ${l0.yt||'dal '+l0.y0}</span></div>${R?`<div class="lbl" style="margin-top:10px">Se la abroghi</div>${allFx(R)}<div class="row wrapr" style="gap:5px;margin-top:6px">${R.cost?`<span class="chip">${R.cost>0?'Spesa':'Risparmio'} ${E(f2(R.cost))}% PIL</span>`:''}${R.rev?`<span class="chip">${R.rev>0?'Gettito +':'Gettito −'}${E(f2(R.rev))}% PIL</span>`:''}</div><div class="row" style="margin-top:12px"><button class="btn pri" data-a="brep" data-v="${R.id}">Proponi l’abrogazione →</button></div>`:''}</div>`:'';
 return `<div class="lrow ${open?'open':''}"><button class="lh" data-a="lopen" data-v="${l0.id}" aria-expanded="${open}"><span class="ln">${E(lawName(l0))}</span><span class="lm"><span class="chip cat">${E(catName(l0.cat))}</span><span class="chip up">In vigore</span></span><span class="lc">›</span></button>${body}</div>`}
function rowForce(l0){
 if(l0.base)return rowBase(l0);
 const open=S.ui.lo===l0.id;const P=parOf(l0);
 const nm=lawName(P&&S.lawLv&&S.lawLv[l0.id]!=null?lawInst(l0,S.lawLv[l0.id]):l0);
 const lv=P&&S.lawLv&&S.lawLv[l0.id]!=null?`<span class="chip">${E(fmt1(S.lawLv[l0.id]).replace(',0',''))} ${E(P.u.replace('{c}',CO().cur))}</span>`:'';
 const sun=S.sunsets&&S.sunsets.find(x=>x.id===l0.id);
 const body=open?`<div class="lb"><p style="margin:10px 0 4px">${E(l0.d)}</p><div class="row wrapr" style="gap:5px;margin:6px 0">${origin(l0.id)}${lv}${sun?`<span class="chip">Scade ${E(seasonLabel(sun.t).toLowerCase())}</span>`:''}</div>${allFx(l0)}<div style="margin-top:10px">${lawCard(l0,'pm')}</div></div>`:'';
 return `<div class="lrow ${open?'open':''}"><button class="lh" data-a="lopen" data-v="${l0.id}" aria-expanded="${open}"><span class="ln">${E(nm)}</span><span class="lm"><span class="chip up">In vigore</span></span><span class="lc">›</span></button>${body}</div>`}
function forceView(){
 const all=lsort(inForce().filter(l=>(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l)));
 if(!all.length)return '<p class="note">'+(nF()?'Nessuna legge in vigore con questi filtri.':'Non ci sono leggi in vigore.')+'</p>'+baseView();
 const fo=S.ui.fo||{},wide=nF()>0||all.length<=14;
 const by={};all.forEach(l=>(by[l.cat]=by[l.cat]||[]).push(l));
 return `<p class="note" style="margin:0 0 10px">Le leggi in vigore: quelle di partenza e quelle approvate in partita. Aprine una per vederne gli effetti, cambiarla o proporne l’abrogazione.</p>`+CATS.filter(([k])=>by[k]).map(([k,n])=>{const on=wide||fo[k]||by[k].some(l=>l.id===S.ui.lo);return wide?`<h3 style="margin:14px 0 6px">${E(n)} <span class="note">(${by[k].length})</span></h3>`+by[k].map(rowForce).join(''):`<div class="lrow lcat"><button class="lh" data-a="lfc" data-v="${k}" aria-expanded="${!!on}"><span class="ln">${E(n)}</span><span class="lm"><span class="chip">${by[k].length} ${by[k].length===1?'legge':'leggi'}</span></span><span class="lc"${on?' style="transform:rotate(90deg)"':''}>›</span></button></div>${on?`<div style="margin:0 0 14px 10px">${by[k].map(rowForce).join('')}</div>`:''}`}).join('')+baseView()}
/* tre proposte utili adesso: promesse da mantenere, gruppi scontenti, numeri in Parlamento, costo sostenibile */
let SG={k:'',v:[]};
function suggest(){const k=[S.t,S.wk||0,S.passed.length,(S.pipe||[]).length,S.me,CID(),S.gid].join('|');if(SG.k===k)return SG.v;
 const prom=new Set((S.prog&&S.prog.ruled!==false&&S.prog.list||[]).filter(x=>x.startsWith('law:')).map(x=>x.split(':')[1]));const inPipe=new Set((S.pipe||[]).map(x=>x.l&&x.l.id));const pop=POP();
 const c=[];LAWS.forEach(l=>{if(!lawAvail(l)||l.ct||S.passed.includes(l.id)||inPipe.has(l.id)||S.blocked[l.id])return;const s=support(S.me,l);if(s<=1&&!prom.has(l.id))return;
  let v=0,bg=null,bv=0;Object.entries(l.g||{}).forEach(([g,x])=>{const need=1+Math.max(0,55-(S.sat[g]||50))/20,q=x*(pop[g]||.1)*need;v+=q;if(x>0&&q>bv){bv=q;bg=g}});
  const net=(l.cost||0)-(l.rev||0);v-=net*(E_().def>4?6:3);if(prom.has(l.id))v+=4;c.push({l,v,bg,net,pr:prom.has(l.id)})});
 c.sort((a,b)=>b.v-a.v);const out=[];for(const x of c.slice(0,24)){let ok=false;try{ok=voteLaw(x.l,null,{prev:true}).pass}catch(e){}if(!ok&&!x.pr)continue;if(!x.pr&&out.some(y=>y.l.cat===x.l.cat||y.bg===x.bg))continue;x.ok=ok;out.push(x);if(out.length===3)break}
 SG={k,v:out};return out}
const E_=()=>M()&&S.econ?S.econ:{def:3};
function sugCard(){let v=[];try{v=suggest()}catch(e){return ''}if(!v.length)return '';
 return `<div class="card" style="margin:0 0 12px;border-color:var(--accent)"><h3>Da valutare adesso</h3><p class="note" style="margin:0 0 6px">Vicine al tuo partito e con un effetto utile oggi. Non sono obblighi.</p>${v.map(x=>`<button class="btn" data-a="lsug" data-v="${x.l.id}" style="width:100%;text-align:left;margin-top:6px"><b>${E(lawName(x.l))}</b><span>${[x.pr?'promessa elettorale':'',x.bg?'piace a: '+E(GN[x.bg].name.toLowerCase())+' (soddisfazione '+Math.round(S.sat[x.bg])+')':'',x.ok?'oggi passerebbe':'oggi non ha i voti',x.net>.004?(x.l.cost?'costa ':'toglie entrate per ')+E(f2(x.net))+'% PIL':x.net<-.004?'migliora i conti di '+E(f2(x.net))+'% PIL':'non pesa sui conti'].filter(Boolean).join(' · ')}</span></button>`).join('')}</div>`}
function propView(){
 const ls=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l));
 let open=ls.map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s).map(x=>x.l);
 const vf=LF().vote;if(vf)open=open.filter(l=>{try{return !!voteLaw(l).pass===(vf==='y')}catch(e){return false}});
 const sug=nF()||S.ui.lmore>PAGE||(LF().sort&&LF().sort!=='prog')?'':sugCard();
 open=lsort(open);if(S.ui.lbump){const i=open.findIndex(x=>x.id===S.ui.lbump);if(i>0)open.unshift(open.splice(i,1)[0]);S.ui.lbump=null}
 const n=S.ui.lmore||PAGE;const shown=open.slice(0,n);
 const ct=CO().bicam?LAWS.filter(l=>lawAvail(l)&&l.ct&&!S.passed.includes(l.id)&&(!S.ui.lcat||l.cat===S.ui.lcat)):[];
 return `<div class="lrow ${S.ui.lo==='_elaw'?'open':''}"><button class="lh" data-a="lopen" data-v="_elaw"><span class="ln">Legge elettorale</span><span class="lm"><span class="chip">${E(LAWK(S.elaw).name)}</span></span><span class="lc">›</span></button>${S.ui.lo==='_elaw'?'<div class="lb">'+elawCard()+'</div>':''}</div>`+sug+`<p class="note" style="margin:0 0 10px">${open.length} ${open.length===1?"legge":"leggi"}${nF()?' con i filtri scelti':' ancora da fare'}. La previsione di voto tiene conto di posizioni, alleati e veti.${SEN()&&S.const.sen==='perfetto'?' Ogni legge deve passare identica alla Camera e al Senato.':''}</p>`+shown.map(l=>lrow(l,'pm',fdot(l))).join('')+
 (open.length>n?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn" data-a="lmore" data-v="${n+PAGE}">Mostra altre ${Math.min(PAGE,open.length-n)} (${open.length-n} restanti)</button></div>`:(n>PAGE?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn sm" data-a="lmore" data-v="${PAGE}">Mostra meno</button></div>`:''))+
 (ct.length?`<h3 style="margin:16px 0 6px">Riforme costituzionali <span class="note">(${ct.length})</span></h3><p class="note">Hanno un iter proprio: si gestiscono dalla scheda Costituzione.</p>`:'')}
const LF=()=>(S.ui.lf=S.ui.lf||{});
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’']/g,' ');
function lpass(l){const f=LF();if(f.q){const t=norm(lawName(l)+' '+(l.d||'')+' '+catName(l.cat));if(!norm(f.q).split(/\s+/).filter(Boolean).every(w=>t.includes(w)))return false}
 if(f.grp&&!((l.g||{})[f.grp]>0))return false;if(f.pen&&((l.g||{})[f.pen]<0))return false;
 if(f.bud==='cost'&&!(l.cost>0))return false;if(f.bud==='save'&&!(l.cost<0))return false;if(f.bud==='rev'&&!(l.rev>0))return false;if(f.bud==='neutral'&&(l.cost||l.rev))return false;
 if(f.dl&&!l.dl)return false;return true}
function lsort(a){const f=LF();const k=f.sort||'prog';
 if(k==='cost')return a.slice().sort((x,y)=>(x.cost||0)-(y.cost||0));
 if(k==='rev')return a.slice().sort((x,y)=>(y.rev||0)-(x.rev||0));
 if(k==='grp'&&f.grp)return a.slice().sort((x,y)=>(y.g[f.grp]||0)-(x.g[f.grp]||0));
 if(k==='az')return a.slice().sort((x,y)=>lawName(x).localeCompare(lawName(y),'it'));
 return a}
function nF(){const f=LF();return ['q','grp','pen','bud','vote','dl'].filter(k=>f[k]).length+(S.ui.lcat?1:0)}
function ch(k,v,t){const f=LF();const on=(f[k]||'')===v;return `<button class="btn sm ${on?'on pri':''}" data-a="lf" data-v="${k}:${v}">${t}</button>`}
const srch=()=>`<div style="margin:0 0 10px;position:relative"><input type="search" data-lq id="lq96" value="${E(LF().q||'')}" placeholder="Cerca una legge: pensioni, affitti, scuola…" aria-label="Cerca una legge" autocomplete="off" enterkeyhint="search" style="width:100%;box-sizing:border-box;min-height:46px;font-size:16px;padding:10px 14px;border:1px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink)"></div>`;
function filt(){const f=LF();const G=GROUPS.map(g=>[g.id,g.name]);
 const row=(t,b)=>`<div style="margin:8px 0 2px"><span class="note">${t}</span></div><div class="row wrapr" style="gap:6px">${b}</div>`;
 const n=nF()-(f.q?1:0);
 return srch()+`<details class="lfilt" style="margin:0 0 10px"${n?' open':''}><summary class="btn sm" style="display:inline-block">Filtri${n?' ('+n+' attivi)':''} ▾</summary><div class="card" style="margin-top:6px">`+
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
 return `<p class="note" style="margin:0 0 10px">${partner?'Da alleato puoi chiedere al premier di portare in aula le tue leggi. Se passano, il merito è anche tuo.':'All’opposizione puoi presentare una proposta di legge (2 azioni): passa solo se in aula trovi i voti, anche tra i partiti di governo. Anche se viene bocciata, parli ai tuoi elettori.'} ${open.length} ${open.length===1?"legge":"leggi"}${nF()?' con i filtri scelti':''}.</p>`+open.slice(0,n).map(l=>lrow(l,'demand',fdot(l,{me:1,opp:!partner}))).join('')+
 (open.length>n?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn" data-a="lmore" data-v="${n+PAGE}">Mostra altre ${Math.min(PAGE,open.length-n)} (${open.length-n} restanti)</button></div>`:(n>PAGE?`<div class="row" style="justify-content:center;margin:12px 0"><button class="btn sm" data-a="lmore" data-v="${PAGE}">Mostra meno</button></div>`:''))}
function oppForce(){
 const all=lsort(inForce().filter(l=>(!S.ui.lcat||l.cat===S.ui.lcat)&&lpass(l)));
 if(!all.length)return '<p class="note">Nessuna legge approvata finora.</p>'+baseView();
 const by={};all.forEach(l=>(by[l.cat]=by[l.cat]||[]).push(l));
 return `<p class="note" style="margin:0 0 10px">Le leggi in vigore nel tuo Paese: quelle di partenza e quelle approvate in partita.</p>`+CATS.filter(([k])=>by[k]).map(([k,nn])=>`<h3 style="margin:14px 0 6px">${E(nn)} <span class="note">(${by[k].length})</span></h3>`+by[k].map(l=>`<div class="lrow"><button class="lh" data-a="lopen" data-v="${l.id}"><span class="ln">${E(lawName(l))}</span><span class="lm"><span class="chip up">In vigore</span></span><span class="lc">›</span></button>${S.ui.lo===l.id?`<div class="lb"><p style="margin:10px 0 4px">${E(l.d)}</p><div class="row wrapr" style="gap:5px">${origin(l.id)}</div>${allFx(l)}</div>`:''}</div>`).join('')).join('')+baseView()}
window.oppLawsTab=function(partner){
 const sub=S.ui.lsub||'prop';const nf=inForce().length;
 const np=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)).length;
 const seg=`<div class="row" style="gap:6px;margin:0 0 10px"><button class="btn ${sub==='prop'?'on pri':''}" data-a="lsub" data-v="prop">${partner?'Da proporre':'Proposte'} (${np})</button><button class="btn ${sub==='vig'?'on pri':''}" data-a="lsub" data-v="vig">In vigore (${nf})</button></div>`;
 return seg+filt()+(sub==='vig'?oppForce():oppProp(partner))};
const _act=act;
act=function(a,v){
 if(a==='lsub'){S.ui.lsub=v;S.ui.lmore=0;render();return}
 if(a==='lmore'){S.ui.lmore=+v;render();return}
 if(a==='lfc'){const o=S.ui.fo=S.ui.fo||{};if(o[v]){delete o[v];S.ui.lo=null}else o[v]=1;render();return}
 if(a==='brep'){S.ui.lsub='prop';S.ui.lf={};S.ui.lcat='';S.ui.lo=v;const R=LAWS.find(x=>x.id===v);S.ui.lbump=v;render();return}
 if(a==='lsug'){S.ui.lo=v;S.ui.lbump=v;S.ui.lmore=0;render();const e=typeof document!=='undefined'&&document.querySelector('.lrow.open');if(e&&e.scrollIntoView)e.scrollIntoView({block:'start'});return}
 if(a==='lopen'){S.ui.lo=S.ui.lo===v?null:v;render();return}
 if(a==='vopen'){S.ui.vopen=S.ui.vopen||{};S.ui.vopen[v]=!S.ui.vopen[v];render();return}
 if(a==='lcat'){S.ui.lmore=0}
 if(a==='lf'){const [k,x]=String(v).split(':');const f=LF();if(k==='reset'){S.ui.lf={};S.ui.lcat=''}else{f[k]=x;if(k==='grp'&&!x&&f.sort==='grp')f.sort=''}S.ui.lmore=0;render();return}
 return _act.apply(this,arguments)};
if(typeof document!=='undefined'&&document.addEventListener){let tm=0;document.addEventListener('input',e=>{const t=e.target;if(!t||!t.matches||!t.matches('[data-lq]')||!S)return;LF().q=t.value;S.ui.lmore=0;clearTimeout(tm);tm=setTimeout(()=>{const y=window.scrollY;render();window.scrollTo(0,y);const n=document.getElementById('lq96');if(n){n.focus();try{n.setSelectionRange(n.value.length,n.value.length)}catch(x){}}},250)},true)}
})();
