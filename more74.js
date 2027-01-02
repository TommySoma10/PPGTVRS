/* ===== v74: sistemi elettorali e istituzioni più fedeli, formazione dei governi con appoggi esterni ===== */
(function(){
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};
const NOW=['IT','DE','ES','UK','GR','PT','FR','NL','PL','AT','SE','BE','IE','DK','FI','NO','CZ','RO','LU','IS','AD','MT','CA','JP','US'];

/* ---------- 1. leggi elettorali corrette ---------- */
ELAWS.at4={name:'Proporzionale con soglia nazionale del 4%',desc:'Entra in Parlamento chi supera il 4% dei voti a livello nazionale; i seggi sono ripartiti in proporzione.',uni:0,thr:.04,method:'hare',pr:'national'};
ELAWS.se4={name:'Proporzionale con soglia nazionale del 4%',desc:'Modello svedese: Sainte-Laguë modificato, soglia del 4% dei voti a livello nazionale.',uni:0,thr:.04,method:'ste',pr:'national'};
ELAWS.be5={name:'Proporzionale D’Hondt con soglia del 5% per circoscrizione',desc:'Undici circoscrizioni, riparto D’Hondt e soglia del 5% in ciascuna: un partito può restare fuori in una Regione ed entrare in un’altra.',uni:0,thr:.05,method:'dhondt',pr:'district',ds:14};
ELAWS.stv={name:'Voto singolo trasferibile (simulato)',desc:'Circoscrizioni da tre a cinque seggi e nessuna soglia nazionale: contano il radicamento locale e le preferenze. Premia i partiti radicati e gli indipendenti; i piccoli partiti senza radici restano fuori.',uni:0,thr:0,method:'dhondt',pr:'district',ds:4};
ELAWS.jpm={name:'Sistema misto parallelo',desc:'289 seggi in collegi uninominali a turno unico e 176 con il proporzionale per blocchi regionali (D’Hondt). Non è compensativo: il partito forte nei collegi domina.',uni:.621,thr:0,method:'dhondt',pr:'district',ds:16};
ELAWS.dk2={name:'Proporzionale con soglia del 2%',desc:'Modello danese: Sainte-Laguë modificato e soglia nazionale del 2% dei voti; molti partiti entrano in Parlamento.',uni:0,thr:.02,method:'ste',pr:'national'};
ELAWS.fi={name:'D’Hondt per circoscrizione senza soglia',desc:'Modello finlandese: gli elettori votano un singolo candidato in grandi circoscrizioni; i seggi vanno con il D’Hondt e non c’è una soglia nazionale.',uni:0,thr:0,method:'dhondt',pr:'district',ds:40};
const setOpt=(id,first)=>{ELOPT[id]=[first,...(ELOPT[id]||[]).filter(k=>k!==first)]};
const FIX={
 DK:{elaw:'dk2',thr:.02,rule:'negative',sys:'Proporzionale con soglia nazionale del 2% (Sainte-Laguë modificato). Il Primo Ministro non ha bisogno di un voto di fiducia: cade solo se il Folketing approva una mozione di sfiducia. Per questo i governi di minoranza sono comuni e i partiti piccoli pesano nelle trattative.'},
 FI:{elaw:'fi',thr:0,rule:'simple',sys:'Proporzionale D’Hondt in circoscrizioni senza soglia nazionale. Il Parlamento elegge il Primo Ministro e i governi sono coalizioni larghe di quattro o cinque partiti che governano tutta la legislatura. Il Presidente ha poteri soprattutto in politica estera.'},
 LU:{elaw:'lu',thr:0,rule:'simple',sys:'Proporzionale in quattro circoscrizioni: Sud 23 seggi, Centro 21, Nord 9, Est 7, senza soglia. Votare è obbligatorio. Il Granduca incarica un formatore e il governo chiede la fiducia alla Camera. Nessun partito governa da solo: si fanno coalizioni di due o tre.'},
 IS:{elaw:'is5',thr:.05,rule:'negative',sys:'Proporzionale in sei circoscrizioni, con nove seggi di compensazione per chi supera il 5% nel Paese. Il governo non ha bisogno di un voto di fiducia, ma cade se l’Althing approva la sfiducia. Il Presidente può mandare una legge a referendum: lo ha fatto sui debiti delle banche fallite.'},
 AD:{elaw:'adp',thr:0,rule:'simple',sys:'Ventotto seggi: quattordici vanno alle sette parrocchie, due ciascuna, tutti alla lista più votata; quattordici si dividono in proporzione tra le liste nazionali sopra il 7% circa. Il Consiglio Generale elegge il capo del Governo con 15 voti, per non più di due mandati pieni. I capi di Stato sono due: il vescovo di Urgell e il Presidente francese.'},
 MT:{elaw:'mtv',thr:0,rule:'simple',sys:'Voto trasferibile in tredici distretti da cinque seggi. Chi prende più voti tra i due grandi partiti ha la maggioranza, grazie ai seggi di correzione. Un terzo partito entra solo se in un distretto supera circa un sesto dei voti: dal 1962 non è più successo.'},
 RO:{elaw:'ro5',thr:.05,rule:'simple',sys:'Proporzionale con soglia del 5%, più 19 seggi riservati alle minoranze nazionali. Il Presidente, eletto dai cittadini, incarica il Primo ministro, che deve ottenere la fiducia del Parlamento. Il Parlamento si scioglie solo se boccia due governi in sessanta giorni.'},
 CZ:{elaw:'cz5',thr:.05,rule:'simple',sys:'Proporzionale in 14 regioni: entra solo chi supera il 5% nel Paese (8% per le alleanze di due partiti, 11% per quelle più grandi). Il Presidente, eletto dai cittadini, nomina il Primo ministro, che entro trenta giorni chiede la fiducia alla Camera. Per sfiduciare il governo servono 101 voti su 200; per sciogliere la Camera i tre quinti dei deputati.'},
 NO:{elaw:'nor',thr:0,rule:'negative',sys:'Proporzionale in 19 contee: 150 seggi si assegnano sul territorio e 19, detti di livellamento, riequilibrano il risultato tra i partiti sopra il 4%. Il governo non ha bisogno di un voto di fiducia: cade solo se lo Storting approva una mozione di sfiducia. Lo Storting resta in carica quattro anni e non si può sciogliere prima, quindi dopo una crisi nasce un altro governo senza votare.'},
 AT:{elaw:'at4',thr:.04,rule:'simple',sys:'Proporzionale con soglia nazionale del 4%. Il Cancelliere è nominato dal Presidente federale e non c’è un voto di investitura: il governo cade se il Nationalrat approva una mozione di sfiducia. La legislatura dura cinque anni.'},
 SE:{elaw:'se4',thr:.04,rule:'negative',sys:'Proporzionale con soglia nazionale del 4% (Sainte-Laguë modificato). Il Primo Ministro è proposto dal Presidente del Parlamento e non ha bisogno di un voto di fiducia: cade solo se 175 deputati su 349 votano contro (parlamentarismo negativo). Per questo i governi di minoranza con appoggio esterno sono la norma.'},
 BE:{elaw:'be5',thr:.05,rule:'simple',sys:'Proporzionale D’Hondt con soglia del 5% in ciascuna circoscrizione. Fiandre, Vallonia e Bruxelles hanno partiti quasi separati: i governi nascono da coalizioni ampie dopo trattative lunghissime e possono cadere solo con una sfiducia costruttiva, cioè con un successore già pronto.'},
 IE:{elaw:'stv',thr:0,rule:'simple',sys:'Voto singolo trasferibile in circoscrizioni da tre a cinque seggi: nel gioco è simulato con un D’Hondt per distretti, senza soglia nazionale. Il Taoiseach è eletto dal Dáil a maggioranza semplice: i governi di minoranza sostenuti da indipendenti sono frequenti, e le coalizioni sono la regola quando nessun partito ha i numeri.'},
 JP:{elaw:'jpm',thr:0,rule:'simple',sys:'Sistema misto parallelo: 289 seggi in collegi uninominali e 176 con il proporzionale per blocchi regionali (nessuna soglia nazionale). Il Primo Ministro è eletto dalla Dieta e può sciogliere la Camera quando gli conviene. Il partito dominante governa quasi sempre, spesso con un piccolo alleato.'},
 FR:{rule:'negative',sys:'Maggioritario a doppio turno in 577 collegi: vince al primo turno chi supera la metà dei voti; altrimenti passano al ballottaggio tutti i candidati con almeno il 12,5% degli iscritti, anche in tre (le «triangolari»), e dopo i ritiri vince chi ha un voto in più. Repubblica semipresidenziale: il Presidente, eletto direttamente, nomina il Primo ministro e può sciogliere l’Assemblea, ma il governo cade solo se la maggioranza assoluta dei deputati vota la sfiducia. Il Senato, eletto indirettamente, non è simulato.'},
 PT:{rule:'negative',sys:'Proporzionale D’Hondt in distretti senza soglia nazionale. Una sola camera. Il governo cade solo se la maggioranza assoluta dei deputati respinge il suo programma o approva una sfiducia, quindi i governi di minoranza sono frequenti. Il Presidente della Repubblica può sciogliere il Parlamento, ma non nei sei mesi dopo il voto.'},
 NL:{rule:'negative',sys:'Proporzionale puro in un unico collegio nazionale: basta lo 0,67% dei voti per un seggio. Le coalizioni si formano dopo il voto, con trattative lunghe, e quasi sempre hanno una maggioranza solida. La Prima Camera, eletta dalle province, non è simulata.'}
};
NOW.forEach(id=>{const c=C[id];if(!c)return;const f=FIX[id];if(!f)return;Object.assign(c,f)});
['DK','FI'].forEach(b=>Object.keys(C).forEach(k=>{if(C[k].scen&&C[k].id===b){C[k].elaw=b==='DK'?'dk2':'fi';C[k].sys=ELAWS[C[k].elaw].name+'. '+ELAWS[C[k].elaw].desc}}));
setOpt('LU','lu');setOpt('IS','is5');setOpt('AD','adp');setOpt('MT','mtv');setOpt('RO','ro5');setOpt('CZ','cz5');setOpt('NO','nor');setOpt('DK','dk2');setOpt('FI','fi');setOpt('AT','at4');setOpt('SE','se4');setOpt('BE','be5');setOpt('IE','stv');setOpt('JP','jpm');
/* sfiducia costruttiva: esiste solo in Germania, Spagna, Polonia e Belgio */
['FR','AT','IE','CA','JP','US'].forEach(k=>{if(CONST_DEF[k])CONST_DEF[k].constr=false});

/* regola di fiducia «negativa»: il governo cade solo se la maggioranza assoluta vota contro */
const _conf=confidence;
confidence=function(f,cab,sup){const r=_conf(f,cab,sup);const rule=(S.const&&S.const.rule)||CO().rule;if(rule!=='negative'||r.pres)return r;
 const ch=r.ch.map(c=>({...c,pass:c.no<Math.floor(c.tot/2)+1}));return {...r,ch,pass:ch.every(c=>c.pass)}};

/* ---------- 2. ballottaggio con triangolari (Francia) ---------- */
window.trWinner=function(xs,elig){
 xs.sort((a,b)=>b[1]-a[1]);const tot=xs.reduce((a,x)=>a+x[1],0)||1;
 if(xs[0][1]/tot>=.5)return xs[0][0];
 let Q=xs.filter(x=>x[1]/tot>=.18).slice(0,3);if(Q.length<2)Q=xs.slice(0,2);
 const lead=i=>elig(S.coal[i])[0];
 if(Q.length===3&&RNG()<.62)Q=Q.slice(0,2);
 const sc=Q.map(q=>({i:q[0],v:q[1],l:lead(q[0])}));
 xs.filter(x=>!Q.includes(x)).forEach(([j,x])=>{const o=lead(j);if(!o)return;
  const ws=sc.map(s=>s.l?1/(1+dist(o,s.l)+(vetoed(o,s.l)?2:0)):.0001);const W=ws.reduce((a,b)=>a+b,0)||1;
  sc.forEach((s,k)=>s.v+=x*.75*ws[k]/W)});
 sc.forEach(s=>s.v*=Math.exp(gauss()*.05));sc.sort((a,b)=>b.v-a.v);return sc[0].i};

/* ---------- 3. capo dello Stato ---------- */
const HOS={BR:'Il Presidente della Repubblica',KR:'Il Presidente della Repubblica',AR:'Il Presidente della Nazione',AU:'Il Governatore generale',NZ:'La Governatrice generale',AL:'Il Presidente della Repubblica',SM:'I Capitani Reggenti',LU:'Il Granduca',IS:'Il Presidente d’Islanda',AD:'I Coprincipi',MT:'Il Presidente di Malta',RO:'Il Presidente della Romania',CZ:'Il Presidente della Repubblica',NO:'Il Re',CH:'Il Consiglio federale',IT:'Il Presidente della Repubblica',DE:'Il Presidente federale',ES:'Il Re',UK:'Il Re',GR:'Il Presidente della Repubblica',PT:'Il Presidente della Repubblica',FR:'Il Presidente della Repubblica',NL:'Il Re',PL:'Il Presidente della Repubblica',AT:'Il Presidente federale',SE:'Il Presidente del Parlamento',BE:'Il Re',IE:'Il Presidente della Repubblica',DK:'Il Re',FI:'Il Presidente della Repubblica',CA:'Il Governatore generale',JP:'L’Imperatore',US:'Il Presidente'};
window.hosU=()=>HOS[CID()]||'Il capo dello Stato';

/* ---------- 4. cultura di governo per Paese ---------- */
// mp: quanto pesa la mancanza di maggioranza; sup: propensione agli appoggi esterni; noise: varietà delle trattative
const GOVC={BR:{mp:1.2,sup:.3,noise:5},KR:{mp:2.4,sup:.2,noise:5},AR:{mp:1.6,sup:.3,noise:6},AU:{mp:2.4,sup:.15,noise:4},NZ:{mp:2,sup:.45,noise:6},AL:{mp:2,sup:.35,noise:6},SM:{mp:2.6,sup:.08,noise:6},LU:{mp:3.2,sup:.03,noise:5},IS:{mp:2.2,sup:.1,noise:7},AD:{mp:2,sup:.45,noise:5},MT:{mp:3,sup:.1,noise:3},RO:{mp:2,sup:.35,noise:6},CZ:{mp:2.4,sup:.12,noise:5},NO:{mp:.25,sup:.85,noise:6,cb:6},CH:{mp:0,sup:0,noise:0},DK:{mp:.25,sup:.85,noise:7,cb:7},FI:{mp:3.4,sup:.02,noise:4},SE:{mp:.22,sup:.85,noise:8,cb:9},PT:{mp:.3,sup:.8,noise:6},ES:{mp:.35,sup:.75,noise:6,cb:7},CA:{mp:.4,sup:.8,noise:6},IE:{mp:.75,sup:.55,noise:6},FR:{mp:.6,sup:.55,noise:6},
 NL:{mp:1.8,sup:.12,noise:6},JP:{mp:1.1,sup:.3,noise:5},IT:{mp:1.1,sup:.15,noise:6},UK:{mp:1.3,sup:.25,noise:4},DE:{mp:2.2,sup:.03,noise:5},AT:{mp:2.2,sup:.03,noise:5},BE:{mp:2.4,sup:.02,noise:5},GR:{mp:1.5,sup:.1,noise:4},PL:{mp:1.8,sup:.08,noise:5},US:{mp:0,sup:0,noise:0}};
const gc=()=>Object.assign({cb:3},GOVC[CID()]||{mp:1,sup:.1,noise:4});
// partiti che non entrano mai nel gabinetto ma possono sostenerlo dall'esterno
const SUPONLY={NO:['NRO'],DK:['DF','NB'],SE:['SD'],ES:['EC','UC','PNE','AE'],CA:['BQ'],IE:['IND','PBP','AON'],JP:['JCP'],NL:['FN'],PT:['CH']};
const spread=mem=>{let s=0;for(let i=0;i<mem.length;i++)for(let j=i+1;j<mem.length;j++)s=Math.max(s,dist(mem[i],mem[j]));return s};
function pickSup(f,mem,exclude){
 const so=SUPONLY[CID()]||[];const maj=majority();let yes=mem.reduce((a,p)=>a+(S.seats[p]||0),0);const out=[];
 const cand=S.plist.filter(p=>!mem.includes(p)&&p!==S.me&&!S.P[p].np&&!S.P[p].fixed&&(S.seats[p]||0)>0&&!exclude.includes(p)&&willing(p,f)>=(so.includes(p)?32:42)&&!mem.some(m=>vetoed(p,m)))
  .sort((a,b)=>(willing(b,f)+(S.seats[b]||0)*.05)-(willing(a,f)+(S.seats[a]||0)*.05));
 for(const p of cand){if(yes>=maj)break;out.push(p);yes+=S.seats[p]||0}
 return out}
/* chi si detesta governa insieme solo se non c'è altro */
const feud=m=>{if(!S.prel)return 0;let x=0;for(let i=0;i<m.length;i++)for(let j=i+1;j<m.length;j++)x+=Math.max(0,-rel2(m[i],m[j])-20)*.5;return x};
aiCoalition=function(f,exclude){
 exclude=exclude||[];const G=gc();const tot=Math.max(1,totalSeats()),maj=majority();const so=SUPONLY[CID()]||[];
 const others=S.plist.filter(p=>p!==f&&!S.P[p].np&&(S.seats[p]||0)>0&&!exclude.includes(p)&&!so.includes(p)&&willing(p,f)>=44);
 let best=null;
 for(let m=0;m<(1<<others.length);m++){
  const mem=[f];others.forEach((o,i)=>{if(m&(1<<i))mem.push(o)});
  let ok=true;for(let i=0;i<mem.length&&ok;i++)for(let j=i+1;j<mem.length;j++)if(vetoed(mem[i],mem[j])){ok=false;break}
  if(!ok)continue;
  const cab=mem.slice(1);const yes=mem.reduce((a,p)=>a+(S.seats[p]||0),0);
  let sup=[];let vt=confidence(f,cab,[]);
  const wantSup=G.sup>.05&&yes<maj&&H(CID()+'|'+S.t+'|'+f+'|'+mem.join(','))%1000<G.sup*1000;
  if(wantSup||!vt.pass){if(G.sup>.05&&yes<maj){sup=pickSup(f,mem,exclude);if(sup.length){const v2=confidence(f,cab,sup);if(v2.pass)vt=v2;else sup=[]}}}
  if(!vt.pass)continue;
  const cover=yes+sup.reduce((a,p)=>a+(S.seats[p]||0),0);
  const short=Math.max(0,maj-cover)/tot*100;
  const allies=CO().coal?others.filter(o=>sameCoal(o,f)&&!mem.includes(o)&&(S.seats[o]||0)>=3).length:0;
  const noise=G.noise?(H(CID()+'|n|'+S.t+'|'+f+'|'+mem.join(',')+'|'+sup.join(','))%1000/1000-.5)*G.noise*2:0;
  const score=mem.length*8+spread(mem)*3+Math.max(0,yes-maj)*.02+allies*25-(mem.length-1)*(spread(mem)<=2.5?G.cb:0)+G.mp*short*1.4+sup.length*((1-G.sup)*28)+noise+feud(mem);
  if(!best||score<best.score)best={score,cab,sup};
 }
 return best};

/* ---------- 5. governo tecnico anche in Grecia e Belgio ---------- */
const TECP={GR:{leader:'Aristeidis Vrettos',fam:'Ex vicegovernatore della banca centrale, tecnico di nomina presidenziale'},BE:{leader:'Joris Verstraeten',fam:'Alto funzionario di Stato, ex presidente della Banca nazionale'},
 AT2019:{leader:'Brigitta Bierwald',fam:'Ex presidente della Corte costituzionale, alla guida di un governo di funzionari'},GR2012:{leader:'Panagiotis Pikridis',fam:'Magistrato, guida il Paese solo fino al nuovo voto'}};
Object.keys(TECP).forEach(k=>{const c=C[k];if(c&&!c.parties.some(p=>p.id==='TEC'))c.parties.push({id:'TEC',name:'Governo tecnico',leader:TECP[k].leader,fam:TECP[k].fam,color:'#4d5866',pos:[3,-1,-6],ch:5.5,tgt:0,seats:0,s:0,np:true,fixed:true})});
window.tecOK=()=>!!(CO().bicam||['GR','BE'].includes(CID()))&&S.P&&!!S.P.TEC;

/* ---------- 6. motivazioni leggibili ---------- */
const nmL=a=>a.map(pn).join(', ');
function explain(pm,cab,sup){
 const sh=S.seats||{},tot=totalSeats(),maj=majority();
 if(pm==='TEC')return 'Perché un governo tecnico: nessuna coalizione politica ha ottenuto la fiducia. '+hosU()+' affida l’incarico a una personalità esterna ai partiti, sostenuta da forze trasversali.';
 const cs=[pm,...cab].reduce((a,p)=>a+(sh[p]||0),0),ss=cs+sup.reduce((a,p)=>a+(sh[p]||0),0);
 const rule=(S.const&&S.const.rule)||CO().rule;let s;
 if(cs>=maj)s='Maggioranza di '+cs+' seggi su '+tot+' (ne servono '+maj+')'+(cab.length?': i partner sono stati scelti perché vicini sui programmi e senza veti reciproci.':': un solo partito ha i numeri per governare da solo.');
 else if(sup.length&&ss>=maj)s='Governo di minoranza con appoggio esterno: il gabinetto ha '+cs+' seggi su '+tot+', ma '+nmL(sup)+' votano la fiducia senza entrare nel governo ('+ss+' in tutto).'+(sup.some(p=>(SUPONLY[CID()]||[]).includes(p))?' Preferiscono pesare dall’esterno, senza assumersi responsabilità di governo.':' Il sostegno è un patto: se si rompe, il governo perde la maggioranza.');
 else s='Governo di minoranza: ha '+cs+' seggi su '+tot+' (ne servono '+maj+'). '+(rule==='negative'?'Regge perché per sfiduciarlo servirebbe la maggioranza assoluta dei seggi contro di lui, e le opposizioni sono divise.':'Regge perché gli altri partiti si astengono e i no non superano i sì: ogni voto importante sarà una trattativa.');
 const top=Object.keys(sh).filter(p=>!S.P[p].np&&!S.P[p].fixed&&p!=='TEC').sort((a,b)=>sh[b]-sh[a])[0];
 if(top&&top!==pm&&!cab.includes(top)&&!sup.includes(top)){
  const vet=vetoed(top,pm)||cab.some(c=>vetoed(top,c));
  s+=' Il primo partito, '+pn(top)+', resta fuori: '+(vet?'i possibili alleati lo escludono (veti incrociati).':'non riesce a mettere insieme una maggioranza.')}
 return s}
const _fg=formGov;
formGov=function(pm,cab,sup,offers){_fg(pm,cab,sup,offers);
 try{const ex=explain(pm,cab,sup||[]);logm(ex);if(S.modal&&S.modal.kick==='Giuramento'&&S.modal.tx&&!S.modal.tx.includes(ex))S.modal.tx+=' '+ex}catch(e){}};
const _nf=nextFormateur;
nextFormateur=function(){_nf.apply(this,arguments);
 try{if(S.modal&&S.modal.kick==='Stallo'&&!S.modal.v74){S.modal.v74=1;
  const sh=S.seats||{},tot=totalSeats();const big=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&(sh[p]||0)>=tot*.05);
  const pairs=[];for(let i=0;i<big.length;i++)for(let j=i+1;j<big.length;j++)if(vetoed(big[i],big[j]))pairs.push(pn(big[i])+'–'+pn(big[j]));
  S.modal.tx+=' Perché: '+(pairs.length?'i veti reciproci ('+pairs.slice(0,4).join(', ')+') escludono le combinazioni possibili, ':'')+'nessuna alleanza supera i '+majority()+' seggi necessari.'}}catch(e){}};

/* ---------- 7. scioglimento anticipato: regole per Paese ---------- */
function snapBlock(){
 const qs=S.lastRes?S.t-S.lastRes.t:99;const id=CID();
 if(id==='PL'){const g=govSeats(),opp=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&!govParties().includes(p)&&p!==S.gov.pm);const big=opp.sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];
  const up=big&&S.lastRes&&(computeShares().nat[big]||0)>=((S.lastRes.nat&&S.lastRes.nat[big])||0);
  if(g+((big&&S.seats[big])||0)<Math.ceil(totalSeats()*2/3))return {t:'Servono i due terzi del Sejm',tx:'In Polonia il Primo ministro non può sciogliere il Parlamento: il Sejm può farlo da solo solo con i due terzi dei deputati. Con i soli voti della maggioranza e del primo partito d’opposizione non ci sono i numeri.'};
  if(big&&!up)return {t:'L’opposizione non ci sta',tx:'I numeri per i due terzi ci sarebbero, ma '+pn(big)+' perde terreno nei sondaggi e non ha interesse a votare lo scioglimento del Sejm.'}}
 if(id==='DE'&&S.gov.psat&&govSeats()>=majority()&&govPartners().every(p=>S.gov.psat[p]>=45))return {t:'Il Presidente federale rifiuta',tx:'In Germania il Cancelliere non può sciogliere il Bundestag: deve porre la questione di fiducia, perderla apposta e ottenere lo scioglimento dal Presidente federale. Con una maggioranza che regge, il Presidente non lo concede.'};
 if(id==='ES'&&qs<4)return {t:'Troppo presto per sciogliere',tx:'In Spagna le Cortes non possono essere sciolte prima che sia trascorso un anno dall’ultimo scioglimento.'};
 if(id==='PT'&&qs<2)return {t:'Il Presidente non può sciogliere',tx:'In Portogallo il Parlamento non può essere sciolto nei sei mesi successivi alle elezioni.'};
 if(id==='GR'&&qs<6)return {t:'Troppo presto per sciogliere',tx:'In Grecia il Parlamento non può essere sciolto prima di diciotto mesi dal voto, salvo una grave questione nazionale.'};
 if(id==='FR'&&qs<4)return {t:'Troppo presto per sciogliere',tx:'In Francia il Presidente non può sciogliere l’Assemblea più di una volta all’anno.'};
 return null}
window.snapBlock=snapBlock;
const _act=act;
act=function(a,v){
 if(a==='askSnap'&&S&&S.gov&&S.gov.pm===S.me){const b=snapBlock();if(b){S.modal={kind:'msg',kick:'Scioglimento',t:b.t,tx:b.tx};render();return}}
 return _act(a,v)};
})();
