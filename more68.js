/* ===== v65: eliminare partiti, coalizioni modificabili dall'inizio ===== */
(function(){
const cu0=()=>{try{return loadCustom()}catch(e){return {}}};
const defCoal=()=>{const c=CO();const rm=cu0().removed||[];let base=c.coal?JSON.parse(JSON.stringify(c.coal)):c.parties.filter(p=>!p.fixed&&!p.np).map(p=>[p.id]);
 base=base.map(b=>b.filter(p=>!rm.includes(p))).filter(b=>b.length);const seen=new Set(base.flat());
 (cu0().newp||[]).forEach(o=>{if(!seen.has(o.id)){const host=o.coal?base.find(b=>b.includes(o.coal)):null;if(host)host.push(o.id);else base.push([o.id])}});return base};
const getCoal=()=>{const cu=cu0();const rm=cu.removed||[];let b=cu.coalset?cu.coalset.map(x=>x.filter(p=>!rm.includes(p))).filter(x=>x.length):defCoal();
 const have=new Set(b.flat());const all=[...(CO().parties||[]).filter(p=>!p.fixed&&!p.np).map(p=>p.id),...(cu.newp||[]).map(o=>o.id)].filter(p=>!rm.includes(p));
 all.forEach(p=>{if(!have.has(p))b.push([p])});return b};
const pname=id=>{const p=(CO().parties||[]).find(x=>x.id===id);const cu=cu0();const n=(cu[id]&&cu[id].name)||(p&&p.name);if(n)return n;const o=(cu.newp||[]).find(x=>x.id===id);return o?o.name:id};
const pcol=id=>{const p=(CO().parties||[]).find(x=>x.id===id);const o=(cu0().newp||[]).find(x=>x.id===id);return (p&&p.color)||(o&&o.color)||'#888'};
window.partyAdminHtml=function(){const c=CO();const cu=cu0();const rm=cu.removed||[];
 const orig=(c.parties||[]).filter(p=>!p.fixed&&!p.np);
 const live=orig.filter(p=>!rm.includes(p.id));
 const blocks=getCoal();
 let h=`<div class="sep" style="margin:14px 0"></div><h3>Elimina partiti esistenti</h3><p class="note" style="margin:6px 0">Un partito eliminato sparisce dalle prossime partite con questo Paese: i suoi voti e i suoi seggi vanno agli altri. Ne devono restare almeno tre.</p><div class="stack" style="gap:6px">`+
 orig.map(p=>{const gone=rm.includes(p.id);return `<div class="row sp"><span class="row" style="gap:6px"><i class="sq" style="background:${p.color}"></i><span style="${gone?'text-decoration:line-through;opacity:.6':''}">${esc(pname(p.id))}</span></span>${gone?`<button class="btn sm" data-a="unrmparty" data-v="${p.id}">Ripristina</button>`:`<button class="btn sm" data-a="rmparty" data-v="${p.id}" ${live.length<=3?'disabled':''}>Elimina</button>`}</div>`}).join('')+'</div>'+
 `<div class="sep" style="margin:14px 0"></div><h3>Coalizioni di partenza</h3><p class="note" style="margin:6px 0">Ogni riga è un blocco che si presenta unito alle elezioni e che di norma governa insieme. Tocca un partito per spostarlo nel blocco successivo; dopo l’ultimo torna a correre da solo.${c.coal?'':' In questo Paese le coalizioni elettorali non esistono per legge: i blocchi valgono come alleanze di governo.'}</p><div class="stack" style="gap:6px">`+
 blocks.map((b,i)=>`<div class="row wrapr" style="gap:6px;align-items:center"><span class="note" style="min-width:56px">${b.length>1?'Blocco '+(i+1):'Da solo'}</span>${b.map(p=>`<button class="btn sm" data-a="coalcyc" data-v="${p}" style="border-left:6px solid ${pcol(p)}">${esc(pname(p))} ⇄</button>`).join('')}</div>`).join('')+'</div>'+
 `<div class="row wrapr" style="gap:6px;margin-top:8px"><button class="btn sm" data-a="coalreset">Ripristina le coalizioni originali</button></div>`;
 return h};
function persist(fn){const cu=loadCustom();fn(cu);saveCustom(cu)}
const _act=act;act=function(a,v){
 if(a==='rmparty'){persist(cu=>{cu.removed=cu.removed||[];if(!cu.removed.includes(v)){const live=(CO().parties||[]).filter(p=>!p.fixed&&!p.np&&!cu.removed.includes(p.id));if(live.length>3)cu.removed.push(v)}});if(S)render();return}
 if(a==='unrmparty'){persist(cu=>{cu.removed=(cu.removed||[]).filter(x=>x!==v)});if(S)render();return}
 if(a==='coalcyc'){persist(cu=>{let B=getCoal();let ci=B.findIndex(b=>b.includes(v));const was=B[ci].length;B[ci]=B[ci].filter(p=>p!==v);B=B.filter(b=>b.length);
   let target;if(was===1){target=0}else{target=ci<B.length?ci:B.length}
   if(was===1){if(!B.length)B.push([v]);else{target=Math.min(ci,B.length-1);B[target].push(v)}}
   else{if(ci<B.length)B[ci].push(v);else B.push([v])}
   cu.coalset=B});if(S)render();return}
 if(a==='coalreset'){persist(cu=>{delete cu.coalset});if(S)render();return}
 return _act.apply(this,arguments)};
function removeFromGame(id){
 [S.seats,S.sseats].forEach(m=>{if(!m||!(m[id]>0)){if(m)m[id]=0;return}const give=m[id];const w={};S.plist.forEach(p=>{if(p!==id&&!S.P[p].fixed&&!S.P[p].np&&(m[p]||0)>0)w[p]=m[p]});if(!Object.keys(w).length){S.plist.forEach(p=>{if(p!==id&&!S.P[p].fixed&&!S.P[p].np)w[p]=1})}
  const g=largestRem(w,give);Object.keys(g).forEach(p=>m[p]=(m[p]||0)+g[p]);m[id]=0});
 S.plist=S.plist.filter(x=>x!==id);S.coal=(S.coal||[]).map(cl=>cl.filter(x=>x!==id)).filter(cl=>cl.length);
 if(S.gov){const g=S.gov;g.cab=g.cab.filter(x=>x!==id);g.sup=g.sup.filter(x=>x!==id);delete g.psat[id];
  if(g.pm===id){const cand=[...g.cab,...g.sup].find(p=>S.plist.includes(p))||S.plist.filter(p=>!S.P[p].fixed&&!S.P[p].np).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];g.pm=cand;g.cab=g.cab.filter(x=>x!==cand);g.sup=g.sup.filter(x=>x!==cand);delete g.psat[cand]}}
 if(S.landGov)Object.keys(S.landGov).forEach(r=>{S.landGov[r]=S.landGov[r].filter(x=>x!==id);if(!S.landGov[r].length)S.landGov[r]=[S.gov?S.gov.pm:S.plist[0]]});
 if(S.regColor)Object.keys(S.regColor).forEach(r=>{if(S.regColor[r]===id)S.regColor[r]=S.gov?S.gov.pm:S.plist[0]});
 if(S.cand)Object.keys(S.cand).forEach(k=>{if(S.cand[k]===id)delete S.cand[k]});
 if(S.pollsters)S.pollsters.forEach(ps=>{if(ps.h)delete ps.h[id]})}
const _ng=newGame;newGame=function(cid,pid,mode){const r=_ng.apply(this,arguments);
 try{if(!S||S.cid!==cid&&!(C[cid]&&C[cid].city))return r;const cu=loadCustom();
  const rm=(cu.removed||[]).filter(id=>S.P[id]&&!S.P[id].fixed&&!S.P[id].np&&id!==S.me&&S.plist.includes(id));
  const nlive=S.plist.filter(p=>!S.P[p].fixed&&!S.P[p].np).length;
  if(rm.length&&nlive-rm.length>=3){rm.forEach(removeFromGame);try{calibrate()}catch(e){}if(S.camp)S.camp.polls=null;try{pollNow();if(S.camp)S.camp.polls=S.lastPoll}catch(e){}logm('Partiti non presenti in questa partita: '+rm.map(p=>S.P[p].name).join(', ')+'.')}
  if(cu.coalset&&cu.coalset.length){const seen=new Set();const nb=[];cu.coalset.forEach(bl=>{const b=bl.filter(p=>S.plist.includes(p)&&!seen.has(p));b.forEach(p=>seen.add(p));if(b.length)nb.push(b)});S.plist.forEach(p=>{if(!seen.has(p)&&!S.P[p].fixed)nb.push([p])});S.coal=nb}
 }catch(e){console.error&&console.error('party admin',e)}
 return r};
})();
/* ===== v65: sindaco, governo e regione ===== */
(function(){
const BASE={};
function initNeg(){const c=CO();if(!c.city||!S.gov)return;if(S.neg)return;const cc=c.cc;const N=C[cc];const g=N.gov||{pm:null,cab:[],sup:[]};const mine=S.gov.pm;
 const al=p=>p===g.pm?68:[...(g.cab||[]),...(g.sup||[])].includes(p)?56:(N.veto&&N.veto[g.pm]&&(N.veto[g.pm].includes(p)||N.veto[g.pm].includes('*')))?24:38;
 const rg=(c.reg&&c.reg[0]&&N.regColor&&N.regColor[c.reg[0]])||g.pm;
 S.neg={nat:clamp(al(mine)+Math.round(gauss()*6),8,92),reg:clamp((rg===mine?66:al(mine))+Math.round(gauss()*7),8,92),last:{},natPm:g.pm,regPm:rg,pend:null}}
const inGov=()=>S.gov&&(S.gov.pm===S.me||(S.gov.cab||[]).includes(S.me));
const bar=(v)=>`<div class="meter"><i style="width:${clamp(v,0,100)}%;background:${v>=60?'var(--ok,#3e9b3e)':v>=40?'var(--accent)':'#c8202e'}"></i></div>`;
function negCard(){initNeg();const n=S.neg;if(!n)return '';const can=(k,c)=>S.cap>=c&&n.last[k]!==S.t;const nm=p=>S.P[p]?S.P[p].name:p;
 if(!inGov())return `<div class="card span"><h3>Governo nazionale e Regione</h3><p class="note">Quando la tua lista governa o è in giunta puoi trattare con Roma e con la Regione: trasferimenti, patti, scontri. Ora sei all’opposizione in consiglio.</p></div>`;
 const cn=C[CO().cc].name;
 return `<div class="card span"><h3>Governo nazionale e Regione</h3><div class="row sp"><span>Rapporti con il governo di ${esc(cn)} (${esc(nm(n.natPm))})</span><b class="mono">${Math.round(n.nat)}</b></div>${bar(n.nat)}<div class="row sp" style="margin-top:8px"><span>Rapporti con la Regione (${esc(nm(n.regPm))})</span><b class="mono">${Math.round(n.reg)}</b></div>${bar(n.reg)}
 <p class="note" style="margin-top:6px">Con i governi dello stesso colore i fondi arrivano più facilmente; con quelli avversari conviene anche lo scontro, che però costa risorse.</p>
 <div class="opts" style="margin-top:6px">
 <button class="btn sm" data-a="neg" data-v="fondi" ${can('fondi',1)?'':'disabled'}><b>Chiedi fondi al governo · 1</b><span>Più probabile con rapporti alti</span></button>
 <button class="btn sm" data-a="neg" data-v="patto" ${can('patto',1)?'':'disabled'}><b>Patto con la Regione · 1</b><span>Opere e servizi concordati</span></button>
 <button class="btn sm" data-a="neg" data-v="progetto" ${can('progetto',2)&&n.nat>=50?'':'disabled'}><b>Grande progetto nazionale · 2</b><span>${n.nat>=50?'Cofinanziato da Roma, richiede buoni rapporti':'Servono rapporti con il governo da 50'}</span></button>
 <button class="btn sm" data-a="neg" data-v="scontro" ${can('scontro',1)?'':'disabled'}><b>Scontro pubblico con il governo · 1</b><span>Visibilità e voti, ma i fondi si complicano</span></button>
 <button class="btn sm" data-a="neg" data-v="comp" ${can('comp',2)&&n.reg>=60?'':'disabled'}><b>Chiedi nuove competenze · 2</b><span>${n.reg>=60?'La Regione delega servizi alla città':'Servono rapporti con la Regione da 60'}</span></button></div></div>`}
function negAct(v){initNeg();const n=S.neg;if(!n||!inGov())return;const sp=(k,c)=>{if(S.cap<c||n.last[k]===S.t)return false;S.cap-=c;n.last[k]=S.t;return true};
 if(v==='fondi'&&sp('fondi',1)){if(RNG()<.18+n.nat/170){tempCost(-.12-RNG()*.08,4);n.nat=clamp(n.nat+3,0,100);logm('Il governo concede trasferimenti straordinari alla città.')}else{n.nat=clamp(n.nat-4,0,100);logm('Il governo respinge la richiesta di fondi.')}}
 else if(v==='patto'&&sp('patto',1)){if(RNG()<.25+n.reg/170){satG({lav:1.5,gio:1,cet:1});tempCost(-.07,4);n.reg=clamp(n.reg+5,0,100);logm('Patto con la Regione: opere e servizi concordati.')}else{n.reg=clamp(n.reg-3,0,100);logm('La Regione prende tempo e il patto salta.')}}
 else if(v==='progetto'&&n.nat>=50&&sp('progetto',2)){tempCost(-.2,6);satG({imp:2,lav:2,gio:1});M().gpot+=.0004;n.nat=clamp(n.nat+6,0,100);logm('Parte un grande progetto nazionale in città, cofinanziato dal governo.')}
 else if(v==='scontro'&&sp('scontro',1)){const adv=n.nat<50;ch(S.me,adv?.15:.04);satG({cet:adv?1:-.5,pen:adv?.5:-.5});n.nat=clamp(n.nat-(adv?8:14),0,100);logm('Attacchi pubblicamente il governo: '+(adv?'la città apprezza la battaglia.':'lo scontro con un alleato spiazza gli elettori.'))}
 else if(v==='comp'&&n.reg>=60&&sp('comp',2)){M().gpot+=.0003;satG({imp:1.5,cet:1});n.reg=clamp(n.reg+3,0,100);logm('La Regione delega nuove competenze alla città.')}
 render()}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);try{if(S&&S.cid&&CO().city&&S.gov&&!S.preview)h=h.replace('<div class="grid g2">','<div class="grid g2">'+negCard())}catch(e){console.error&&console.error('neg',e)}return h};
const _act=act;act=function(a,v){if(a==='neg'&&!/:/.test(v)){negAct(v);return}/* v150: quelle con i partiti («tipo:partito») vanno a negotiate */return _act.apply(this,arguments)};
const _qp=quarterPendLaws;quarterPendLaws=function(){_qp.apply(this,arguments);try{if(!S||!CO().city)return;initNeg();const n=S.neg;if(!n)return;
 n.nat+=(( inGov()?(n.natPm===S.gov.pm?62:38):45)-n.nat)*.06;n.reg+=((n.regPm===S.gov.pm?64:40)-n.reg)*.06;
 if(inGov()&&RNG()<.14){if(n.nat<38){tempCost(.15,4);logm('Il governo taglia i trasferimenti alla città.');openModal({kind:'msg',kick:'Roma',t:'Tagli ai trasferimenti',tx:'Il governo riduce i fondi alla città: per un anno il bilancio è più stretto.'})}
  else if(n.nat>60){tempCost(-.12,4);logm('Arrivano fondi nazionali per le opere della città.')}}
 }catch(e){console.error&&console.error('negq',e)}};
})();
/* ===== v65: scenari comunali storici ===== */
(function(){
const CS={
ROM2016:{city:'ROM',label:'Roma 2016',sub:'Dopo lo scandalo che ha travolto il sindaco, un movimento civico anti-sistema sfida un centrosinistra in crisi.',tgt:{MC:35,PDP:25,FP:20.5,PL:12,AVS:4,CR:1.5,CIV:1},lead:{MC:'Virginia Rossetti',PDP:'Roberto Giacchetti',FP:'Alfio Marchesi',PL:'Giorgia Melone'},gov:'PDP'},
ROM2021:{city:'ROM',label:'Roma 2021',sub:'Dopo cinque anni di polemiche sui rifiuti e sui trasporti, il centrosinistra riparte da un ex ministro.',tgt:{PDP:27,MC:19,PL:30,CR:19,FP:3,AVS:2},lead:{PDP:'Roberto Gualterini',PL:'Enrico Michelotti',CR:'Carlo Calendi',MC:'Virginia Rossetti'},gov:'MC'},
MIL2011:{city:'MIL',label:'Milano 2011',sub:'Il centrodestra governa da vent’anni: uno sfidante civico della sinistra radicale prova la rimonta.',tgt:{PDP:48,FP:40,LEGA:7,MC:3,AVS:2},lead:{PDP:'Giuliano Pisapiani',FP:'Letizia Morandi'},gov:'FP'},
NAP2011:{city:'NAP',label:'Napoli 2011',sub:'Dopo i rifiuti per le strade e un decennio di centrosinistra, un ex magistrato guida una lista civica.',tgt:{FP:38,CIV:27,PDP:19,MC:4,AVS:3},lead:{CIV:'Luigi De Magistrelli',FP:'Gianni Lettieroni',PDP:'Mario Morcona'},gov:'PDP'},
TOR2016:{city:'TOR',label:'Torino 2016',sub:'Il sindaco uscente del centrosinistra cerca la conferma contro una giovane candidata civica del Movimento.',tgt:{PDP:42,MC:31,FP:11,PL:6,LEGA:4,AVS:3},lead:{PDP:'Piero Fassini',MC:'Chiara Appendini',FP:'Osvaldo Napolitani'},gov:'PDP'},
LON2016:{city:'LON',label:'Londra 2016',sub:'Si elegge il sindaco dopo otto anni di amministrazione conservatrice. Il candidato laburista è musulmano e figlio di un autista.',tgt:{LAB:44,CON:35,GRN:6,LIB:4.5,REN:3.5,CIV:1},lead:{LAB:'Sadiq Khanson',CON:'Zac Goldsmiths',GRN:'Sian Berryman'},gov:'CON'},
PAR2020:{city:'PAR',label:'Parigi 2020',sub:'La sindaca socialista cerca il secondo mandato contro la destra e contro l’ex ministra del presidente.',tgt:{PSD:29,LRU:23,REN:17,VU:11,FRB:5,RP:4,MDC:3,GC:3,CIV:2},lead:{PSD:'Anne Hidalgot',LRU:'Rachida Datie',REN:'Agnès Buzain',VU:'David Belliare'},gov:'PSD'},
BER2021:{city:'BER',label:'Berlino 2021',sub:'Città-Stato con tre partiti quasi alla pari: sinistra, verdi e cristiano-democratici si contendono il Rotes Rathaus.',tgt:{SDA:21,GRU:19,CU:18,LINKE:14,HP:8,LFP:7,BSW:0,CIV:3},lead:{SDA:'Franziska Giffer',GRU:'Bettina Jarasche',CU:'Kai Wegener'},gov:'SDA'},
MAD2019:{city:'MAD',label:'Madrid 2019',sub:'La sindaca di sinistra uscente sfida un blocco di destra frammentato.',tgt:{UP:32,PC:32,PSE:18,AVZ:7,EC:0,CIV:4},lead:{UP:'José Luís Almedo',PC:'Manuela Carmen',PSE:'Pepe Hernandes',AVZ:'Javier Ortega'},gov:'PC'},
BCN2015:{city:'BCN',label:'Barcellona 2015',sub:'Un’attivista anti-sfratti guida una lista di cittadini contro il blocco nazionalista e i socialisti.',tgt:{PC:25,UC:23,EC:11,PSE:9,UP:11,AVZ:2},lead:{PC:'Ada Colaux',UC:'Xavier Triasa',PSE:'Jaume Colbon'},gov:'UC'},
NYC2013:{city:'NYC',label:'New York 2013',sub:'Dopo dodici anni di amministrazione indipendente di centro, i democratici riprendono la città con un programma contro le disuguaglianze.',tgt:{ADA:73,PCN:24,GRN:2,LBR:1},lead:{ADA:'Bill De Blasing',PCN:'Joe Lhotta'},gov:'PCN'},
LAX2022:{city:'LAX',label:'Los Angeles 2022',sub:'La deputata democratica sfida un miliardario ex democratico che promette ordine per le strade.',tgt:{ADA:53,PCN:44,GRN:2,LBR:1},lead:{ADA:'Karen Bassett',PCN:'Rick Carusi'},gov:'ADA'},
LIS2021:{city:'LIS',label:'Lisbona 2021',sub:'Il sindaco socialista uscente si ricandida contro il centrodestra unito e una destra radicale in crescita.',tgt:{PP:33,AS:34,CD:10,BR:6,CH:4,LM:4,FV:3,PN:2},lead:{PP:'Fernando Medini',AS:'Carlos Moedes',CD:'João Ferreiro'},gov:'PP'},
WAW2018:{city:'WAW',label:'Varsavia 2018',sub:'Il candidato liberale sfida il vicepremier sostenuto dal governo conservatore.',tgt:{KOE:57,PIO:29,NLD:6,KW:4,SL:2,PJ:1},lead:{KOE:'Rafał Trzaskowicz',PIO:'Patryk Jakowski'},gov:'KOE'},
VIE2020:{city:'VIE',label:'Vienna 2020',sub:'La capitale è guidata dai socialdemocratici da un secolo: i popolari vengono dal tracollo dell’anno prima.',tgt:{SDA:42,CU:20,GRU:15,LFP:8,HP:7,CIV:3},lead:{SDA:'Michael Ludwigh',CU:'Gernot Blümelt',GRU:'Birgit Hebeing'},gov:'SDA'}
};
window.CSCEN=CS;
const _ng=newGame;newGame=function(cid,pid,mode){const r=_ng.apply(this,arguments);
 try{const k=typeof SETUP!=='undefined'&&SETUP.cs;const sc=k&&CS[k];if(sc&&S&&S.cid===sc.city&&mode!=='car'){applyCS(sc)}}catch(e){console.error&&console.error('cs',e)}
 return r};
function applyCS(sc){const ids=S.plist.filter(p=>!S.P[p].fixed);
 ids.forEach(p=>{const v=sc.tgt[p];S.P[p].tgt=v!=null?v:Math.min(S.P[p].tgt,.5)});
 try{calibrate()}catch(e){}
 const w={};ids.filter(p=>!S.P[p].np).forEach(p=>w[p]=Math.max(0,S.P[p].tgt));const a=largestRem(w,CO().seats-(S.plist.filter(p=>S.P[p].fixed).reduce((x,p)=>x+(S.seats[p]||0),0)));S.plist.forEach(p=>{S.seats[p]=a[p]||(S.P[p].fixed?S.seats[p]:0)});
 if(S.plist.includes(sc.gov)){S.gov.pm=sc.gov;S.gov.cab=[];S.gov.sup=[];S.gov.psat={}}
 try{pollNow();if(S.camp)S.camp.polls=S.lastPoll}catch(e){}
 S.neg=null;logm('Scenario storico: '+sc.label+'. Partiti e candidati sono di fantasia, ricalcati su quelli dell’epoca.')}
const _cp=cityPanel;cityPanel=window.cityPanel=function(){let h=_cp.apply(this,arguments);const c=C[SETUP.cid];if(!c||!c.city)return h;
 const L=Object.entries(CS).filter(([k,s])=>s.city===SETUP.cid);if(!L.length)return h;
 return h+`<div class="lbl" style="margin-top:8px">Elezioni comunali storiche · ${esc(c.name)}</div><div class="opts">`+L.map(([k,s])=>`<button class="btn ${SETUP.cs===k?'on':''}" data-a="setcs" data-v="${k}"><b>${esc(s.label)}</b><span>${esc(s.sub)}</span></button>`).join('')+(SETUP.cs?`<button class="btn sm" data-a="setcs" data-v="">Nessuno scenario storico</button>`:'')+'</div>'};
const _act=act;act=function(a,v){if(a==='setcs'){SETUP.cs=v||null;if(v)SETUP.mode='camp';render();return}
 if(a==='setc'){SETUP.cs=null}
 return _act.apply(this,arguments)};
/* ---------- elenco scenari raggruppato per Paese ---------- */
window.scenPanel=function(){const all={...SCEN,...SCENX};const keys=Object.keys(all);const sel=SETUP.cid&&all[SETUP.cid];const open=!!SETUP.sshow;
 let h=`<div class="row sp wrapr" style="margin-top:6px"><div class="lbl">Scenari storici</div><button class="btn sm" data-a="setsg">${open?'▾':'▸'} ${keys.length} scenari in ${new Set(keys.map(k=>all[k].base)).size} Paesi</button></div>`;
 if(sel&&!open)h+=`<div class="opts" style="margin-top:6px"><button class="btn on" data-a="setsg"><b>${esc(sel.label)}</b><span>${esc(sel.sub)}</span></button></div>`;
 if(open){const by={};keys.forEach(k=>{const b=all[k].base;(by[b]=by[b]||[]).push(k)});
  h+=Object.keys(by).sort((a,b)=>(C[a]?C[a].name:a).localeCompare(C[b]?C[b].name:b)).map(b=>`<div class="lbl" style="margin-top:8px">${esc(C[b]?C[b].name:b)} (${by[b].length})</div><div class="opts">`+by[b].sort((x,y)=>all[x].t0-all[y].t0).map(k=>{const s=all[k];return `<button class="btn ${SETUP.cid===k?'on':''}" data-a="setc" data-v="${k}"><b>${esc(s.label)}</b><span>${esc(s.sub)}</span></button>`}).join('')+'</div>').join('')}
 return h};
const _act2=act;act=function(a,v){if(a==='setsg'){SETUP.sshow=!SETUP.sshow;render();return}return _act2.apply(this,arguments)};
})();

/* ===== v65: nelle città i partiti sono quelli nazionali, con gli stessi leader ===== */
(function(){(window.CITYIDS||[]).forEach(k=>{const c=C[k];const n=C[c.cc];if(!c||!n)return;c.parties.forEach(p=>{const q=n.parties.find(x=>x.id===p.id);if(q&&!p.np&&!p.fixed){p.leader=q.leader;p.name=q.name;p.color=q.color;p.fam=q.fam}})})})();
