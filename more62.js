/* ===== v62: pacchetto Città — consigli comunali con la stessa struttura del gioco nazionale ===== */
(function(){
const hash=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const TY={A:{cet:1.4,imp:1.3,pen:1.05,pre:.8,rur:.2,agr:.1},U:{gio:1.4,stu:1.9,pre:1.3,cet:1.1,pen:.8},P:{lav:1.25,pre:1.25,pen:1.15,dip:1.1,cet:.8,imp:.8},I:{lav:1.35,imp:1.1,pre:1.1,cet:.8},R:{cet:1.2,imp:1.15,pen:1.2,gio:.9},S:{}};
const LEANB={L:{PDP:.25,AVS:.12,CIV:.1,PL:-.15,LEGA:-.12,FN:-.15},R:{PL:.3,LEGA:.15,FP:.1,FN:.1,PDP:-.25,AVS:-.15,CIV:-.1},C:{CIV:.3,FP:.05,CR:.1,IR:.08},M:{MC:.35,PL:.08,PDP:-.1},X:{}};
const TYB={A:{FP:.12,CR:.1,PE:.08,PL:.05},U:{AVS:.15,MC:.05,PE:.06,PL:-.1},P:{MC:.1,PL:.1,LEGA:.06,AVS:-.05},I:{PL:.06,LEGA:.1,MC:.05},R:{FP:.1,PL:.08,CR:.05},S:{}};
const CIVN={name:'Liste Civiche',fam:'Liste civiche del sindaco',color:'#2a9d8f'};
/* municipi: [nome, abitanti in migliaia, tipo, orientamento, x, y] */
const CITYD=[
{id:'MIL',name:'Milano',pop:1.37,gdp:190,N:48,elecT:5,u:5.2,debt:3,unit:['Municipio','municipi'],govt:'presidente di Municipio',papers:[['La Cronaca Ambrosiana',0],['Il Giornale della Madonnina',5],['Milano Popolare',-5],['L’Economia Lombarda',2,1]],
 gov:{pm:'PDP',cab:['AVS','CIV'],sup:['PE']},civpos:[-2,-2,-3],
 tgt:{PL:12,LEGA:7,FN:1,FP:8,NM:1,PDP:29,MC:3,AVS:7,IR:3,PE:4,CR:5,CIV:17,ALT:3},
 sys:'Consiglio comunale di 48 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Nove Municipi, dal Centro storico alle periferie di Gallaratese e Gratosoglio.',
 regs:[['Municipio 1 · Centro storico',91,'A','C',1,1],['Municipio 2 · Stazione Centrale, Greco, Turro, Gorla, Crescenzago',160,'P','L',2,0],['Municipio 3 · Città Studi, Lambrate, Porta Venezia',150,'U','L',2,1],['Municipio 4 · Porta Vittoria, Forlanini',160,'S','L',2,2],['Municipio 5 · Vigentino, Chiaravalle, Gratosoglio',125,'P','L',1,2],['Municipio 6 · Giambellino, Lorenteggio',150,'P','L',0,2],['Municipio 7 · Baggio, De Angeli, San Siro',160,'R','R',0,1],['Municipio 8 · Fiera, Gallaratese, Quarto Oggiaro',190,'P','L',0,0],['Municipio 9 · Porta Garibaldi, Niguarda, Isola',190,'S','L',1,0]]},
{id:'ROM',name:'Roma',pop:2.75,gdp:190,N:48,elecT:5,u:8,debt:6,unit:['Municipio','municipi'],govt:'presidente di Municipio',papers:[['Il Cronista Romano',0],['La Voce del Tevere',5],['Roma Oggi',-5],['L’Economia Capitolina',2,1]],
 gov:{pm:'PDP',cab:['CIV','AVS','PE'],sup:[]},civpos:[-1,-2,-3],
 tgt:{PL:22,LEGA:4,FN:1.5,FP:5,NM:1,PDP:20,MC:10,AVS:5,IR:4,PE:5,CR:13,CIV:7.5,ALT:2},
 sys:'Consiglio comunale di 48 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Quindici Municipi, dal Centro storico a Ostia.',
 regs:[['Municipio I · Centro storico',186,'A','L',2,1],['Municipio II · Parioli, Nomentano',168,'A','R',2,0],['Municipio III · Monte Sacro',205,'S','L',3,0],['Municipio IV · San Basilio, Tiburtino',175,'P','L',4,0],['Municipio V · Prenestino, Centocelle',250,'P','L',3,1],['Municipio VI · Roma delle Torri',260,'P','R',4,1],['Municipio VII · Appio Latino, Tuscolano',305,'S','L',3,2],['Municipio VIII · Garbatella, Appia Antica',130,'S','L',2,2],['Municipio IX · EUR',180,'R','R',2,3],['Municipio X · Ostia',230,'S','R',0,3],['Municipio XI · Arvalia, Portuense',150,'S','M',1,2],['Municipio XII · Monte Verde',140,'A','L',1,1],['Municipio XIII · Aurelio',135,'S','R',0,1],['Municipio XIV · Monte Mario',190,'R','R',0,0],['Municipio XV · Cassia, Flaminia',160,'R','R',1,0]]},
{id:'NAP',name:'Napoli',pop:.91,gdp:70,N:40,elecT:5,u:16,debt:7,unit:['Municipalità','municipalità'],govt:'presidente di Municipalità',papers:[['Il Golfo',0],['La Gazzetta Partenopea',5],['Napoli Libera',-5],['Il Sole del Sud',2,1]],
 gov:{pm:'CIV',cab:['PDP','MC','AVS'],sup:[]},civpos:[-3,-3,-3],
 tgt:{PL:8,LEGA:3,FN:1,FP:8,NM:1,PDP:14,MC:11,AVS:8,IR:4,PE:2,CR:4,CIV:34,ALT:2},
 sys:'Consiglio comunale di 40 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Dieci Municipalità, da Chiaia a Scampia, da Bagnoli a San Giovanni a Teduccio.',
 regs:[['Municipalità 1 · Chiaia, Posillipo, San Ferdinando',85,'A','R',1,2],['Municipalità 2 · Avvocata, Montecalvario, Mercato, Pendino, Porto',95,'S','C',2,2],['Municipalità 3 · Stella, San Carlo all’Arena',105,'P','M',2,1],['Municipalità 4 · San Lorenzo, Vicaria, Poggioreale',105,'P','M',3,1],['Municipalità 5 · Vomero, Arenella',120,'A','C',1,1],['Municipalità 6 · Ponticelli, Barra, San Giovanni a Teduccio',115,'P','M',3,2],['Municipalità 7 · Miano, Secondigliano, San Pietro a Patierno',105,'P','M',2,0],['Municipalità 8 · Piscinola, Marianella, Chiaiano, Scampia',90,'P','M',1,0],['Municipalità 9 · Soccavo, Pianura',100,'P','R',0,1],['Municipalità 10 · Bagnoli, Fuorigrotta',100,'S','C',0,2]]},
{id:'TOR',name:'Torino',pop:.85,gdp:75,N:40,elecT:5,u:8.5,debt:5,unit:['Circoscrizione','circoscrizioni'],govt:'presidente di Circoscrizione',papers:[['La Gazzetta Subalpina',0],['Il Piemonte Oggi',5],['La Voce dei Quartieri',-5],['L’Economia Subalpina',2,1]],
 gov:{pm:'PDP',cab:['CIV','AVS'],sup:[]},civpos:[-2,-2,-3],
 tgt:{PL:14,LEGA:8,FN:1,FP:5,NM:1,PDP:27,MC:9,AVS:6,IR:4,PE:3,CR:6,CIV:14,ALT:2},
 sys:'Consiglio comunale di 40 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Otto Circoscrizioni, da Crocetta a Mirafiori e alle Vallette.',
 regs:[['Circoscrizione 1 · Centro, Crocetta',85,'A','R',1,1],['Circoscrizione 2 · Santa Rita, Mirafiori Nord',115,'I','L',0,2],['Circoscrizione 3 · San Paolo, Cenisia, Pozzo Strada',125,'S','L',0,1],['Circoscrizione 4 · San Donato, Campidoglio, Parella',105,'S','L',0,0],['Circoscrizione 5 · Borgo Vittoria, Madonna di Campagna, Lucento, Vallette',125,'P','R',1,0],['Circoscrizione 6 · Barriera di Milano, Regio Parco, Barca, Bertolla',105,'P','M',2,0],['Circoscrizione 7 · Aurora, Vanchiglia, Sassi, Madonna del Pilone',85,'U','L',2,1],['Circoscrizione 8 · San Salvario, Cavoretto, Borgo Po',100,'A','L',1,2]]},
{id:'BOL',name:'Bologna',pop:.39,gdp:55,N:36,elecT:5,u:4.5,debt:2,unit:['Quartiere','quartieri'],govt:'presidente di Quartiere',papers:[['La Voce Felsinea',0],['Il Resto delle Due Torri',5],['Bologna Libera',-5],['L’Economia Emiliana',2,1]],
 gov:{pm:'PDP',cab:['CIV','AVS'],sup:['MC']},civpos:[-2,-3,-3],
 tgt:{PL:10,LEGA:5,FN:1,FP:3,NM:1,PDP:38,MC:3,AVS:9,IR:3,PE:3,CR:4,CIV:19,ALT:1},
 sys:'Consiglio comunale di 36 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Sei Quartieri, dal centro universitario alla Bolognina.',
 regs:[['Quartiere Borgo Panigale-Reno',62,'S','L',0,0],['Quartiere Navile',68,'P','L',1,0],['Quartiere San Donato-San Vitale',70,'U','L',2,0],['Quartiere Porto-Saragozza',70,'A','L',0,1],['Quartiere Santo Stefano',62,'A','L',1,1],['Quartiere Savena',60,'S','L',2,1]]},
{id:'FIR',name:'Firenze',pop:.36,gdp:45,N:36,elecT:13,u:5.5,debt:2.5,unit:['Quartiere','quartieri'],govt:'presidente di Quartiere',papers:[['Il Giglio',0],['La Gazzetta dell’Arno',5],['Firenze Oggi',-5],['L’Economia Toscana',2,1]],
 gov:{pm:'PDP',cab:['AVS','CIV'],sup:['IR']},civpos:[-2,-3,-3],
 tgt:{PL:14,LEGA:8,FN:1,FP:5,NM:1,PDP:36,MC:3,AVS:8,IR:6,PE:3,CR:4,CIV:10,ALT:1},
 sys:'Consiglio comunale di 36 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Cinque Quartieri, dal Centro storico a Gavinana e all’Isolotto.',
 regs:[['Quartiere 1 · Centro Storico',67,'A','C',1,1],['Quartiere 2 · Campo di Marte',90,'A','L',2,1],['Quartiere 3 · Gavinana-Galluzzo',40,'S','L',1,2],['Quartiere 4 · Isolotto-Legnaia',66,'P','L',0,1],['Quartiere 5 · Rifredi',100,'S','L',1,0]]},
{id:'GEN',name:'Genova',pop:.56,gdp:30,N:40,elecT:17,u:7.5,debt:4,unit:['Municipio','municipi'],govt:'presidente di Municipio',papers:[['Il Faro di Genova',0],['La Gazzetta Ligure',5],['Genova Libera',-5],['L’Economia Ligure',2,1]],
 gov:{pm:'PDP',cab:['CIV','AVS','MC'],sup:['IR']},civpos:[-2,-2,-3],
 tgt:{PL:14,LEGA:6,FN:1,FP:9,NM:1,PDP:26,MC:5,AVS:8,IR:3,PE:3,CR:4,CIV:19,ALT:1},
 sys:'Consiglio comunale di 40 seggi con sindaco eletto direttamente, premio di maggioranza e ballottaggio. Nove Municipi lungo la costa e nelle valli, dal Centro Est al Ponente e al Levante.',
 regs:[['Municipio I · Centro Est',90,'A','C',3,1],['Municipio II · Centro Ovest',65,'U','L',2,1],['Municipio III · Bassa Val Bisagno',70,'S','L',3,0],['Municipio IV · Media Val Bisagno',60,'S','R',4,0],['Municipio V · Valpolcevera',60,'I','L',1,0],['Municipio VI · Medio Ponente',60,'I','L',1,1],['Municipio VII · Ponente',60,'S','R',0,1],['Municipio VIII · Medio Levante',75,'A','R',4,1],['Municipio IX · Levante',70,'R','R',5,1]]}
];
const ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII','XIII','XIV','XV'];
const base=()=>JSON.parse(JSON.stringify(C.IT.parties));
function cityNames(id){const rg=mulberry(hash(id));const used=new Set();return ()=>{let n;do{n=NAMES.IT[0][Math.floor(rg()*NAMES.IT[0].length)]+' '+NAMES.IT[1][Math.floor(rg()*NAMES.IT[1].length)]}while(used.has(n));used.add(n);return n}}
function seatsFor(d){const sh=d.tgt;const G=[d.gov.pm,...d.gov.cab,...d.gov.sup];const nWin=Math.round(.6*d.N);const w={},o={};
 Object.keys(sh).forEach(p=>{if(p==='ALT'||sh[p]<3)return;(G.includes(p)?w:o)[p]=sh[p]});
 const a=largestRem(w,nWin),b=largestRem(o,d.N-nWin);const s={};Object.keys(sh).forEach(p=>s[p]=(a[p]||0)+(b[p]||0));return s}
const mkOne=d=>{
 const nm=cityNames(d.id);const seats=seatsFor(d);
 const rids=d.regs.map((r,i)=>d.id[0]+(i+1));const popT=d.regs.reduce((a,r)=>a+r[1],0);
 const rs=largestRem(Object.fromEntries(d.regs.map((r,i)=>[rids[i],r[1]])),d.N);
 const parties=base().filter(p=>!['AUT','SVA','TEC'].includes(p.id)).map(p=>{
  if(p.id==='ALT'){p.fam='Liste minori';p.name='Altre liste';p.tgt=d.tgt.ALT;p.seats=0;return p}
  p.tgt=d.tgt[p.id];p.seats=seats[p.id]||0;p.leader=nm();return p});
 const civ={...JSON.parse(JSON.stringify(parties.find(x=>x.id==='PDP'))),...CIVN,id:'CIV',leader:nm(),pos:d.civpos,ch:4.2,tgt:d.tgt.CIV,seats:seats.CIV||0};
 const ai=parties.findIndex(x=>x.id==='ALT');parties.splice(ai,0,civ);
 const regions=d.regs.map((r,i)=>{const mix={};const add=t=>Object.entries(TY[t]||{}).forEach(([k,v])=>mix[k]=(mix[k]||1)*v);(r[2]).split('').forEach(add);
  const b={};[LEANB[r[3]]||{},...(r[2].split('').map(t=>TYB[t]||{}))].forEach(m=>Object.entries(m).forEach(([k,v])=>b[k]=(b[k]||0)+v));
  return {id:rids[i],name:r[0],seats:rs[rids[i]],mix,b}});
 const regColor={};d.regs.forEach((r,i)=>{const l=r[3];regColor[rids[i]]=l==='L'?'PDP':l==='R'?'PL':l==='M'?'MC':'CIV'});
 const map={};d.regs.forEach((r,i)=>map[rids[i]]=[r[4],r[5]]);
 const T={rel:{...REL0.IT,'CIV-PDP':45,'CIV-AVS':35,'CIV-MC':20,'CIV-IR':25,'CIV-PE':25,'CIV-CR':15,'CIV-FP':-8,'CIV-PL':-25,'CIV-LEGA':-35,'CIV-FN':-55,'CIV-NM':-10},
  map,cities:null,lagg:[],names:NAMES.IT,papers:d.papers,poll:PNAMES.IT,union:UNION.IT,indus:INDUS.IT,fp:FPBASE.IT,turn:TURN.IT,ep:0,tax:TAXS.IT,prison:PRISON.IT,defb:DEFB.IT,
  ccn:{a:'Il',n:'Collegio dei garanti dello statuto'},ccp:CCP.IT,ret:RET_AGE.IT,topr:TOPR.IT,unit:d.unit,
  cdef:{head:'pres',premier:'parl',sen:'none',constr:false,age16:false,refProp:false,quorum:true},
  cproc:'Lo statuto comunale si modifica con la maggioranza assoluta del consiglio. Nel gioco: la maggioranza dei consiglieri.',size:[Math.round(d.N*.7),Math.round(d.N*1.3)],
  salmin:PAR.salmin.IT,k:d.pop/59,pAvg:CALD.IT.pAvg,medNet:CALD.IT.medNet,cons:CALD.IT.cons,pop:d.pop,elopt:['comu'+d.id,'pr3','pr5','dhondt']};
 const popm={};const P0=C.IT.pop;Object.keys(P0).forEach(k=>popm[k]=P0[k]);
 /* una grande città: più giovani, professioni e imprese, meno pensionati e agricoltori */
 Object.assign(popm,{gio:popm.gio*1.3,stu:popm.stu*1.5,cet:popm.cet*1.25,imp:popm.imp*1.1,pre:popm.pre*1.2,pen:popm.pen*.85,rur:popm.rur*.15,agr:popm.agr*.1});
 {const s=Object.values(popm).reduce((a,b)=>a+b,0);Object.keys(popm).forEach(k=>popm[k]/=s)}
 ELAWS['comu'+d.id]={name:'Legge comunale con premio di maggioranza',desc:'Soglia del 3%, metodo d’Hondt. Alla coalizione del sindaco eletto va il 60% dei seggi del consiglio.',uni:0,thr:.03,method:'dhondt',pr:'national',prem:{thr:.4,b:[Math.round(d.N*.3),0],cap:[Math.round(d.N*.6),0]}};
 mkCountry(d.id,{core:{name:d.name,short:'Consiglio comunale',chamber:'Consiglio comunale di '+d.name,seats:d.N,gdp:d.gdp,instab:1,rating:0,elaw:'comu'+d.id,thr:.03,term:5,elecT:d.elecT,pmTitle:'Sindaco',cur:'€',euro:true,
  sys:d.sys,bicam:false,city:true,pop:popm,
  econ:{gpot:.6,ustar:6,g:.6,u:d.u,i:1.7,debt:d.debt,avgR:2.9,pol:2,base:2.7,basePrem:-8},
  spend:{san:.45,ist:.35,pen:.1,wel:.65,inf:.55,dif:.13,alt:.8},tax:{tl:.8,ti:.35,iva:.5,pat:1.2,tal:.4}},
  regions,parties,regColor,rcal:[{t:d.elecT,r:rids}],rcyc:20,gov:{...d.gov,sat:50},veto:{...C.IT.veto,CIV:['FN'],PL:[...(C.IT.veto.PL||[]),'CIV']},t:T,
  ld:(()=>{const o={};parties.forEach(p=>{const s=LD.IT[p.id]||LD.IT.PDP;o[p.id]={...s,home:rids[Math.floor(hash(d.id+p.id)%rids.length)],bio:'Capogruppo e candidato di punta in consiglio comunale a '+d.name+'.'}});return o})()},'IT');
 delete C[d.id].chamber2;delete C[d.id].seats2;delete C[d.id].sva;delete C[d.id].est;delete C[d.id].edp;
 {const G=[d.gov.pm,...d.gov.cab,...d.gov.sup];const rest=parties.map(p=>p.id).filter(p=>!G.includes(p));const R=['PL','LEGA','FP','NM'].filter(p=>rest.includes(p));const coal=[G];if(R.length)coal.push(R);rest.filter(p=>!R.includes(p)).forEach(p=>coal.push([p]));C[d.id].coal=coal}
 delete CITIES[d.id];
 const ix=BASEC.indexOf(d.id);if(ix>=0)BASEC.splice(ix,1);
 GOVT[d.id]=d.govt;COURT[d.id]='TAR';
 UNIT[d.id]=d.unit;
};
CITYD.forEach(mkOne);
window.CITYIDS=CITYD.map(d=>d.id);
window.cityButtons=()=>CITYIDS.map(k=>{const c=C[k];return `<button class="btn ${SETUP.cid===k?'on':''}" data-a="setc" data-v="${k}"><b>${c.name}</b><span>${c.seats} consiglieri · ${c.regions.length} ${UNIT[k][1]}</span></button>`}).join('');

/* ---- etichette municipali per bilancio e misure ---- */
const SP0={...SPEND},TX0={...TAX};
const SPC={san:'Sociale e sanità di prossimità',ist:'Scuola e asili',pen:'Anziani',wel:'Welfare e casa',inf:'Mobilità e opere pubbliche',dif:'Polizia locale e sicurezza',alt:'Macchina comunale'};
const TXC={tl:'Addizionale Irpef e Tari',ti:'Tributi sulle attività produttive',iva:'Multe, tariffe e ticket',pat:'IMU e patrimonio'};
const BLC={san_pers:'Servizi sociali: personale e assistenti',san_osp:'Strutture sociosanitarie e RSA comunali',san_att:'Prevenzione e screening comunali',san_far:'Farmacie comunali e presidi',san_ter:'Case di quartiere e medicina di prossimità',
 ist_doc:'Personale di asili e scuole comunali',ist_edi:'Edilizia scolastica comunale',ist_uni:'Diritto allo studio e residenze universitarie',ist_ric:'Innovazione, startup e poli tecnologici',ist_nid:'Asili nido e scuole dell’infanzia',
 pen_min:'Integrazioni per anziani a basso reddito',pen_ind:'Tariffe agevolate per gli over 65',pen_usc:'Centri anziani e soggiorni climatici',pen_inv:'Assistenza domiciliare e invalidità',
 wel_pov:'Contrasto alla povertà e pronto intervento sociale',wel_fam:'Bonus famiglie e contributi per i figli',wel_dis:'Sportelli lavoro e formazione',wel_cas:'Edilizia residenziale pubblica e contributi affitto',wel_non:'Non autosufficienza e disabilità',
 inf_str:'Strade, ponti e marciapiedi',inf_fer:'Metropolitane, tram e bus',inf_idr:'Reti idriche, illuminazione e rinnovabili',inf_dig:'Wi-Fi pubblico e servizi digitali',inf_dis:'Verde, fiumi e messa in sicurezza',
 dif_per:'Polizia locale: personale',dif_arm:'Mezzi, telecamere e tecnologie',dif_mis:'Protezione civile',dif_cyb:'Sicurezza urbana e coordinamento',
 alt_sti:'Personale comunale e contratti',alt_min:'Funzionamento degli uffici',alt_giu:'Servizi demografici e cimiteri',alt_sic:'Presidi di quartiere e vigili di prossimità',alt_loc:'Trasferimenti ai Municipi e alle partecipate',alt_pol:'Costi degli organi politici',
 tl_irp:'Addizionale comunale Irpef',tl_cun:'Tari: famiglie',tl_cim:'Tari: utenze non domestiche',tl_aut:'Cosap e occupazione di suolo pubblico',tl_det:'Esenzioni e agevolazioni comunali',
 ti_ires:'Imposta sulla pubblicità e le insegne',ti_irap:'Tributi sulle attività produttive',ti_inv:'Oneri di urbanizzazione e costruzione',ti_ric:'Incentivi alle imprese locali',ti_big:'Concessioni alle grandi utility',
 iva_ord:'Multe e sanzioni stradali',iva_rid:'Tariffe dei servizi a domanda individuale',iva_car:'Ticket di accesso e parcheggi',iva_tab:'Tassa su movida e dehors',iva_amb:'Imposta di soggiorno e tasse ambientali',
 pat_ren:'Dividendi delle società partecipate',pat_imm:'IMU e tasse sugli immobili',pat_suc:'Alienazioni del patrimonio comunale',pat_gra:'Contributo di scopo sui grandi immobili',pat_reg:'Canoni e concessioni'};
/* v186: le aliquote stanno solo nella riforma dell'imposta sul reddito; nel bilancio restano gli sconti */
BLK.tl_irp.nm='Sconti generali sull’imposta sul reddito (di meno = più tasse)';
const BL0={};BL.forEach(l=>BL0[l.k]=l.nm);
const BM0=BM.slice();
const BMC=[['cm_tari','Taglio della Tari','Entrate','Tariffa rifiuti più leggera per famiglie e negozi.',{tl_cun:-.05,tl_cim:-.03},{lav:2,imp:2,cet:1}],
 ['cm_addiz','Aumento dell’addizionale Irpef','Entrate','Una piccola somma in più per i redditi medio-alti.',{tl_irp:.06},{lav:-2,cet:-3,imp:-1}],
 ['cm_imu','Aliquote IMU più alte sulle seconde case','Entrate','Più gettito dagli immobili non abitati.',{pat_imm:.05},{cet:-2,pen:-1,imp:-2}],
 ['cm_sosta','Più parcheggi a pagamento e ticket di accesso','Entrate','Costa guidare in centro, il trasporto pubblico ci guadagna.',{iva_car:.04},{rur:-2,imp:-2,gio:1}],
 ['cm_tpl','Potenziamento di bus e tram','Spesa','Più corse e mezzi nuovi.',{inf_fer:.06},{gio:3,lav:3,stu:3}],
 ['cm_nidi','Nuovi asili nido comunali','Spesa','Più posti e rette più basse.',{ist_nid:.03},{gio:3,lav:3,cet:2}],
 ['cm_polloc','Assunzioni nella polizia locale','Spesa','Più agenti e vigili di quartiere.',{dif_per:.02,alt_sic:.01},{pen:3,rur:2,cet:2,gio:-1}],
 ['cm_casa','Edilizia residenziale pubblica','Spesa','Recupero degli alloggi sfitti e nuove case popolari.',{wel_cas:.05},{lav:3,pre:4,gio:3,imp:-1}],
 ['cm_verde','Piano del verde e dei fiumi','Spesa','Alberi, parchi e messa in sicurezza dei corsi d’acqua.',{inf_dis:.03},{gio:3,cet:2,stu:2}],
 ['cm_part','Taglio e riordino delle partecipate','Risparmi','Meno società comunali e meno consigli di amministrazione.',{alt_loc:-.03,alt_pol:-.01},{cet:1,lav:-1,dip:-3}]];
const CBM=BMC.map(([id,nm,cat,d,lines,g])=>({id,nm,cat,d,lines,g,o:{}}));
let cityOn=false;
window.cityLabels=function(on){on=!!on;if(on===cityOn)return;cityOn=on;
 Object.assign(SPEND,on?SPC:SP0);Object.assign(TAX,on?TXC:TX0);
 BL.forEach(l=>{l.nm=on?(BLC[l.k]||BL0[l.k]):BL0[l.k]});
 BM.length=0;(on?CBM:BM0).forEach(x=>BM.push(x));Object.keys(BMK).forEach(k=>delete BMK[k]);BM.forEach(x=>BMK[x.id]=x);
 Object.keys(AGGN).forEach(k=>{if(SPEND[k])AGGN[k]=SPEND[k];if(TAX[k])AGGN[k]=TAX[k]})};
const _ng=newGame;newGame=function(cid){cityLabels(C[cid]&&C[cid].city);return _ng.apply(this,arguments)};
const _rn=render;render=function(){cityLabels(S&&S.cid&&C[S.cid]&&C[S.cid].city);return _rn.apply(this,arguments)};

/* ---- leggi locali ---- */
const LC=[
['cl_areac','Ticket di congestione nel centro storico','amb','Pagare per entrare in auto nell’area centrale, con incassi per il trasporto pubblico.',{e:-1,v:-3},{gio:3,stu:2,cet:1,imp:-3,lav:-1,rur:-2},{rev:.03}],
['cl_pedon','Pedonalizzazione di piazze e strade del centro','amb','Meno auto, più spazio per pedoni, bar e mercati.',{e:-1,v:-3},{gio:3,cet:2,stu:2,imp:-1,pen:-1,rur:-2},{cost:.01}],
['cl_zone30','Limite di 30 km/h in tutta la città','amb','Meno incidenti e meno rumore, più tempo in auto.',{e:0,v:-3},{gio:2,cet:1,pen:1,lav:-1,imp:-2,rur:-2},{cost:.003}],
['cl_tpl','Più bus e tram nelle ore di punta','inf','Frequenze maggiori e mezzi nuovi su tutta la rete.',{e:-2},{lav:4,gio:4,stu:4,pen:2,cet:1},{cost:.04}],
['cl_metro','Nuova linea di metropolitana','inf','Scavi, stazioni e cantieri per un’opera da dieci anni.',{e:-1},{gio:3,lav:3,imp:2,cet:2,rur:1},{cost:.09,opera:1,x:{gpot:.002}}],
['cl_tram','Nuove linee tranviarie','inf','Tram moderni sulle direttrici più cariche.',{e:-1,v:-1},{gio:3,lav:3,stu:2,cet:1},{cost:.05,opera:1,x:{gpot:.001}}],
['cl_cicla','Rete ciclabile cittadina','amb','Piste protette e parcheggi per le bici.',{e:-1,v:-3},{gio:4,stu:4,cet:3,imp:-1,rur:-1,pen:-1},{cost:.02}],
['cl_park','Parcheggi di scambio alle porte della città','inf','Si lascia l’auto fuori e si prosegue con i mezzi.',{e:0},{lav:2,imp:2,rur:2,cet:2,gio:1},{cost:.025}],
['cl_alberi','Forestazione urbana: un albero per ogni cittadino','amb','Alberi, tetti verdi e meno cemento.',{e:-1,v:-3},{gio:3,stu:3,cet:3,pen:1,imp:-1},{cost:.015}],
['cl_diff','Raccolta differenziata porta a porta','amb','Meno rifiuti in discarica, tariffa che premia chi ricicla.',{e:-1,v:-2},{cet:2,gio:2,pen:-1,lav:-1,rur:-1},{cost:.012}],
['cl_termo','Termovalorizzatore comunale','amb','Chiudere il ciclo dei rifiuti con un impianto proprio.',{e:1,v:2},{imp:3,cet:2,rur:1,gio:-3,stu:-3,lav:1},{cost:.05,opera:1}],
['cl_diesel','Blocco dei veicoli più inquinanti','amb','Stop agli euro 3 e ai diesel vecchi nei mesi del PM10.',{e:0,v:-3},{gio:2,stu:2,cet:1,lav:-3,imp:-3,rur:-3},{cost:.004}],
['cl_solare','Pannelli solari sugli edifici pubblici','amb','Scuole, uffici e depositi diventano produttori di energia.',{e:-1,v:-3},{gio:3,stu:2,imp:1,cet:2},{cost:.02,x:{gpot:.0005}}],
['cl_acqua','Rinnovo della rete idrica','inf','Meno perdite e tubature nuove.',{e:-1},{pen:2,cet:2,rur:1,lav:1},{cost:.03}],
['cl_casapop','Case popolari: recupero degli alloggi sfitti','soc','Rimettere in uso gli appartamenti pubblici chiusi e assegnarli.',{e:-3},{lav:4,pre:4,gio:3,pen:1,imp:-1,cet:-1},{cost:.03}],
['cl_housing','Housing sociale su aree comunali','soc','Affitti calmierati su terreni pubblici.',{e:-2},{lav:3,gio:4,pre:3,cet:1,imp:-1},{cost:.025}],
['cl_affcon','Affitti concordati con incentivi comunali','soc','Sconti sull’IMU per chi affitta a canone calmierato.',{e:-1},{gio:3,lav:3,stu:3,pre:3,cet:-1},{rev:-.006}],
['cl_suolo','Stop al nuovo consumo di suolo','amb','Si costruisce solo su aree già edificate.',{e:-1,v:-3},{gio:2,cet:1,stu:2,imp:-3,lav:-1},{cost:.001}],
['cl_perif','Riqualificazione delle periferie','inf','Piazze, scuole e servizi nei quartieri di margine.',{e:-2},{lav:4,pre:4,pen:3,gio:3,cet:1},{cost:.05}],
['cl_densi','Densificazione e nuovi grattacieli','eco','Più altezza consentita in cambio di oneri per il comune.',{e:3,v:0},{imp:4,cet:2,gio:1,pen:-1,stu:-2},{rev:.01}],
['cl_airbnb','Stretta sugli affitti brevi nel centro storico','soc','Limite alle notti e ai nuovi appartamenti turistici.',{e:-2,v:-1},{gio:3,stu:3,lav:3,cet:1,imp:-3,pen:-1},{cost:.001}],
['cl_sfratti','Fondo comunale contro gli sfratti','soc','Aiuti a chi non riesce a pagare l’affitto.',{e:-3},{lav:3,pre:4,gio:2,imp:-2},{cost:.01}],
['cl_polloc','Assunzioni nella polizia locale','sic','Più agenti e pattuglie, anche di notte.',{e:1,s:2},{pen:4,rur:3,cet:3,imp:2,gio:-1,stu:-1},{cost:.02}],
['cl_telec','Telecamere nelle aree a rischio','sic','Occhi elettronici in piazze e stazioni.',{e:0,v:3},{pen:3,cet:2,rur:1,imp:1,gio:-3,stu:-3},{cost:.008}],
['cl_movida','Ordinanza anti-movida: orari ridotti per i locali','sic','Vetro vietato e chiusure anticipate nelle zone più affollate.',{e:1,v:3},{pen:3,cet:2,lav:1,gio:-4,stu:-4,imp:-3},{cost:.001}],
['cl_vigili','Vigili di quartiere','sic','Presidio fisso in ogni quartiere.',{e:0},{pen:3,cet:2,lav:2,rur:1},{cost:.012}],
['cl_luci','Illuminazione pubblica nelle periferie','sic','Più luce nei parchi e nelle strade buie.',{e:0},{pen:2,cet:2,gio:2,lav:2},{cost:.008}],
['cl_zonerosse','Zone rosse e daspo urbano','sic','Allontanamento di chi crea disordine in aree sensibili.',{e:1,s:3,v:4},{pen:4,rur:2,cet:2,imp:2,gio:-3,stu:-3,pre:-2},{cost:.002}],
['cl_nidi','Più asili nido comunali','ist','Nuovi posti e rette ridotte per le famiglie.',{e:-2},{gio:4,lav:4,cet:2,pre:3,dip:1},{cost:.03}],
['cl_mense','Mense scolastiche a tariffa ridotta','ist','Pasti più economici, a zero per i redditi bassi.',{e:-2},{lav:3,gio:2,pre:3,cet:1},{cost:.012}],
['cl_scuole','Manutenzione e messa in sicurezza delle scuole comunali','ist','Tetti, impianti e palestre rimessi a posto.',{e:0},{gio:3,cet:3,lav:2,dip:2},{cost:.03}],
['cl_senza','Piano contro la grave marginalità e i senzatetto','soc','Dormitori, housing first e unità di strada.',{e:-3,v:-3},{lav:1,gio:2,stu:2,pre:2,cet:-1,imp:-1,pen:-1},{cost:.01}],
['cl_domi','Assistenza domiciliare per gli anziani','soc','Più ore di assistenza e telesoccorso.',{e:-2},{pen:5,cet:2,lav:2,dip:2},{cost:.02}],
['cl_barr','Abbattimento delle barriere architettoniche','soc','Marciapiedi, rampe e fermate accessibili.',{e:-1},{pen:3,cet:2,lav:2,gio:1},{cost:.012}],
['cl_giov','Spazi e bonus affitto per gli under 30','soc','Aule studio, sale prove e contributi per vivere in città.',{e:-2,v:-2},{gio:4,stu:4,pre:3,pen:-1},{cost:.012}],
['cl_integ','Sportelli e corsi di italiano per i nuovi cittadini','dir','Orientamento, lingua e servizi per chi arriva.',{e:-1,s:-3,v:-3},{gio:2,stu:2,cet:1,pen:-2,rur:-2,lav:-1},{cost:.006}],
['cl_musei','Biglietto unico per i musei, gratuito ai residenti','ist','Più cittadini nei musei e nei teatri comunali.',{e:-1,v:-2},{gio:3,stu:3,cet:3,pen:1},{cost:.006}],
['cl_eventi','Grandi eventi e turismo di qualità','eco','Concerti, mostre e fiere che portano visitatori.',{e:1},{imp:4,cet:2,gio:2,dip:1,pen:-1},{cost:.012,x:{gpot:.001}}],
['cl_sogg','Aumento dell’imposta di soggiorno','eco','Gli ospiti pagano di più, il gettito va ai servizi.',{e:-1},{lav:1,cet:1,gio:1,imp:-3},{rev:.012}],
['cl_dehors','Dehors e plateatici agevolati per bar e ristoranti','eco','Tavolini fuori e canoni ridotti.',{e:2},{imp:3,gio:2,cet:2,pen:-2,lav:1},{rev:-.004,x:{gpot:.0005}}],
['cl_mercati','Rilancio dei mercati rionali e delle botteghe storiche','eco','Contributi e affitti calmierati per chi tiene aperto.',{e:-1,s:1},{pen:3,cet:2,imp:2,lav:1,rur:1},{cost:.008}],
['cl_start','Incubatori e spazi di coworking pubblici','eco','Spazi a prezzi bassi per startup e giovani professionisti.',{e:0,v:-1},{gio:3,imp:3,pre:3,stu:2,cet:2},{cost:.01,x:{gpot:.001}}],
['cl_digit','Sportello unico digitale per cittadini e imprese','eco','Pratiche online, meno code e meno carte.',{e:1},{imp:3,cet:3,gio:3,dip:-2,pen:-1},{cost:.008,x:{gpot:.0007}}],
['cl_addiz','Aumento dell’addizionale comunale Irpef','eco','Più gettito dai redditi, a carico di chi guadagna di più.',{e:-3},{lav:-2,cet:-4,imp:-2,pre:1,gio:-1},{rev:.025}],
['cl_tari','Taglio della Tari per famiglie e negozi','eco','Tariffa rifiuti più bassa, meno risorse per il servizio.',{e:2},{lav:3,pen:2,imp:3,cet:2,rur:1},{rev:-.02}],
['cl_patrim','Vendita del patrimonio immobiliare comunale','eco','Cessione di edifici non utilizzati per fare cassa.',{e:3},{imp:2,cet:1,lav:-1,pre:-1,dip:-1},{rev:.012}],
['cl_part','Razionalizzazione delle società partecipate','eco','Meno società, meno consigli di amministrazione.',{e:2,v:1},{imp:2,cet:2,dip:-4,lav:-1},{rev:.008}],
['cl_bilp','Bilancio partecipativo: i cittadini scelgono i progetti','dir','Una quota del bilancio decisa dai residenti dei quartieri.',{e:-1,v:-2},{gio:3,stu:3,cet:2,pen:1,dip:-1},{cost:.004}],
['cl_munic','Più poteri ai Municipi','dir','Deleghe su manutenzioni, scuole e servizi di prossimità.',{e:0,s:1},{rur:2,pen:2,cet:1,lav:1,dip:-1},{cost:.004}],
['cl_trasp','Appalti e delibere online: la trasparenza integrale','dir','Ogni gara e ogni spesa pubblica sono consultabili.',{e:0,v:-2},{cet:3,gio:3,stu:2,imp:2,pen:1,dip:-2},{cost:.002}],
['cl_stadio','Nuovo stadio e impianti sportivi','eco','Un impianto moderno con negozi e servizi intorno.',{e:2},{imp:3,gio:3,lav:2,cet:1,stu:1,pen:-1},{cost:.03,opera:1,x:{gpot:.001}}]];
const LOCOK=new Set(['affitti','nidi','casepop','ztl','ciclabili','affittibrevi','metro','monopattini','mensa','abbstud','rsa','doposcuola','assistente','mense2','alloggistud','cohousing','solitudine','tari','videosorv','edilscuole','tempoestate','musei','taxi','bigliettounico','disab','casaaff','bonusbici','centricommerc']);
LC.forEach(([id,name,cat,d,pos,g,ex])=>{if(LAWS.some(x=>x.id===id))return;LAWS.push({id,name,cat,d,pos,g,loc:1,...ex})});
const _la=lawAvail;lawAvail=function(l){const c=C[CID()];if(c&&c.city)return !!(l.loc||LOCOK.has(l.id))&&_la(l);return !l.loc&&_la(l)};

/* ---- testi ---- */
const RPL=[['Presidente del Consiglio','Sindaco'],['Consiglio dei ministri','Giunta'],['alla Camera','al Consiglio'],['della Camera','del Consiglio'],['la Camera','il Consiglio'],['Camera','Consiglio'],['del Senato','del Consiglio'],['il Senato','il Consiglio'],['Senato','Consiglio'],['Parlamento','Consiglio comunale'],['parlamentari','consiglieri'],['deputati','consiglieri'],['deputato','consigliere'],['dei ministri','degli assessori'],['ministri','assessori'],['ministro','assessore'],['Ministri','Assessori'],['Ministro','Assessore'],['Ministero','Assessorato'],['ministero','assessorato'],['ministeri','assessorati'],['Quirinale','Sala Rossa'],['BCE','banca centrale'],['governo di coalizione','giunta di coalizione']];
const rpl=()=>{if(typeof document==='undefined'||!document.body)return;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;const L=[];while(n=w.nextNode()){const p=n.parentNode&&n.parentNode.nodeName;if(p==='SCRIPT'||p==='STYLE'||p==='TEXTAREA')continue;L.push(n)}
 L.forEach(n=>{let t=n.nodeValue,o=t;RPL.forEach(([a,b])=>{if(t.indexOf(a)>=0)t=t.split(a).join(b)});if(t!==o)n.nodeValue=t})};
const _rn2=render;render=function(){const r=_rn2.apply(this,arguments);try{if(S&&S.cid&&C[S.cid]&&C[S.cid].city)rpl()}catch(e){}return r};
const _ht=headText;headText=function(){if(CO().city){const r=S.gov?esc(S.P[S.gov.pm].leader):'';return 'Sindaco '+r+', eletto direttamente: guida la giunta senza fiducia, ma le delibere hanno bisogno della maggioranza del consiglio'}return _ht.apply(this,arguments)};
})();
