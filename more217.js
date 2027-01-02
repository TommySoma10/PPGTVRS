/* ===== v189: otto scenari storici per Lussemburgo, Islanda, Andorra e Malta =====
   Voti, seggi, capi del governo e governi uscenti letti il 2/1/2027 sulle pagine di Wikipedia (en) delle singole elezioni:
   Lussemburgo 1974 e 2013 (più 2009), Islanda 2007, 2009 e 2016, Andorra 2009, 2011 e 2015, Malta 1981, 1987, 2003 e 2017.
   PIL, prezzi, disoccupazione, debito e cambi dell'epoca sono stime. «seats» = Parlamento uscente, «tgt» = voti veri di quell'elezione. */
const MT217={arc:[.7,.01],easy:[.32,.02],norm:[.2,.024],hard:[.1,.026]};
(function(){
/* fino al 2022 a Malta non c'erano i dodici seggi per l'equilibrio tra uomini e donne */
ELAWS.mt87={...ELAWS.mtv,name:'Voto trasferibile, chi ha più voti governa',desc:'Modello maltese dal 1987: cinque deputati per distretto, scelti in ordine di preferenza. Un terzo partito entra solo se supera circa un sesto dei voti in un distretto. Se il partito con più voti resta con meno seggi, ne riceve altri fino alla maggioranza: nel 1981 era andata al contrario.',nogen:1};
const NEW={
LU1974:{base:'LU',label:'Lussemburgo 1974',sub:'I cristiano-sociali guidano il Paese da mezzo secolo, quasi senza interruzioni. Gli studenti hanno scioperato, i sindacati sono in piazza, l’acciaio va ancora forte. Per la prima volta gli altri due partiti potrebbero governare senza di loro.',
 t0:-207,gdp:97,seats:59,elaw:'lu',rating:0,turn:.9,
 econ:{gpot:3.2,ustar:1.5,g:4.2,u:.5,i:9.5,debt:15,avgR:6,pol:7,base:6.5,basePrem:5,rn:6.5,pit:5},keep:['ALT'],keepv:{ALT:{tgt:1.1,seats:0}},alias:{LKP:'LLE',LPS:'LSA'},amul:{LPS:.3},
 parties:[['LSA','Partito Operaio Lussemburghese','Raymond Vogel','Socialisti','#d6202b',[-6,-4,-4],4.5,29.15,13],
  ['LCS','Unione Popolare Lussemburghese','Pierre Werling','Cristiano-sociali, al governo dal dopoguerra','#e07b1a',[3,5,-6],4,27.85,22],
  ['LDP','Liberali del Granducato','Gaston Thoss','Liberali, pronti a cambiare alleato','#1b66c9',[3,-4,-6],6,22.2,12],
  ['LKP','Comunisti Lussemburghesi','René Urbain','Comunisti delle acciaierie','#8f1226',[-10,0,5],4,10.5,6],
  ['LPS','Socialdemocratici del Granducato','Henri Cravenne','Socialisti moderati, appena usciti dal partito','#d9667a',[-2,-1,-6],3.5,9.2,6]],
 veto:{LKP:['LCS','LDP','LPS','LSA'],LPS:['LSA']},gov:{pm:'LCS',cab:['LDP'],sup:[],sat:42}},
LU2013:{base:'LU',label:'Lussemburgo 2013',sub:'Il premier più longevo d’Europa si è dimesso: i servizi segreti registravano tutti, lui compreso, con un orologio da polso. Si vota con sei mesi d’anticipo. Il suo partito è sempre il primo, ma tre avversari fanno i conti insieme.',
 t0:-49,gdp:46.5,seats:60,elaw:'lu',rating:0,turn:.91,
 econ:{gpot:2.4,ustar:5.5,g:3.2,u:5.9,i:1.7,debt:23.7,avgR:2.6,pol:.5,base:1.8,basePrem:5},keep:['ALT'],keepv:{ALT:{tgt:3.1,seats:0}},alias:{},
 parties:[['LCS','Unione Popolare Lussemburghese','Jean-Claude Junker-Weis','Cristiano-sociali, al governo da una vita','#e07b1a',[3,3,-8],5,33.7,26],
  ['LSA','Partito Operaio Lussemburghese','Étienne Schreiner','Socialdemocrazia','#d6202b',[-4,-5,-6],4.5,20.3,13],
  ['LDP','Liberali del Granducato','Xavier Bettendorf','Liberali, il sindaco della capitale','#1b66c9',[5,-6,-7],6,18.25,9],
  ['LGR','Verdi del Granducato','François Baum','Verdi','#4f9d2f',[-3,-7,-7],4,10.1,7],
  ['LAD','Alternativa per il Granducato','Gast Gilbertz','Conservatori nazionali','#16a3c4',[3,6,5],3.5,6.65,4],
  ['LLE','Sinistra Lussemburghese','Serge Urbin','Sinistra radicale','#8f1226',[-9,-6,2],3.5,4.95,1],
  ['LPI','Pirati del Granducato','Steve Clemens','Diritti digitali e trasparenza','#6b4ba3',[-2,-6,0],3.5,2.95,0]],
 veto:{LLE:['LAD','LCS'],LGR:['LAD'],LAD:['LGR','LLE']},gov:{pm:'LCS',cab:['LSA'],sup:[],sat:36}},
IS2009:{base:'IS',label:'Islanda 2009',sub:'In una settimana d’ottobre sono fallite le tre grandi banche: dovevano dieci volte quello che il Paese produce in un anno. La gente ha battuto pentole davanti al Parlamento finché il governo è caduto. Dopo di allora nessuno si fida più di nessuno.',
 t0:-67,gdp:1600,seats:63,elaw:'is5',rating:5,turn:.85,
 econ:{gpot:1,ustar:4,g:-7.7,u:7.2,i:12,debt:82,avgR:7.5,pol:15.5,base:9,basePrem:250,rn:5.5,pit:2.5},keep:['ALT'],keepv:{ALT:{tgt:.6,seats:0}},alias:{IBO:'IPI',IFL:'IFF'},
 parties:[['ISF','Alleanza del Lavoro Islandese','Jóhanna Sigurjónsdóttir','Socialdemocrazia europeista','#d6202b',[-4,-7,-8],6.5,29.8,18],
  ['ISJ','Autonomia Islandese','Bjarni Benjamínsson','Conservatori, al governo fino al crollo','#1c5fa8',[7,1,3],3,23.7,25],
  ['IVG','Movimento Rosso e Verde','Steingrímur Sigurðsson','Sinistra ecologista','#3c8d4a',[-7,-7,5],5.5,21.7,9],
  ['IFR','Progresso Agrario','Sigurmundur Gunnarsson','Centro agrario','#2f7d32',[1,2,3],5,14.8,7],
  ['IBO','Movimento delle Pentole','Birgitta Jónasdóttir','Nato dalle proteste, senza un capo','#f08a24',[-3,-5,0],5.5,7.2,0],
  ['IFL','Liberali della Pesca','Guðjón Kristinsson','Contro le quote della pesca','#2a8fa3',[2,3,5],2.5,2.2,4]],
 veto:{IVG:['ISJ'],ISF:['ISJ'],IBO:['ISJ']},gov:{pm:'ISF',cab:['IVG'],sup:['IFR'],sat:42}},
IS2016:{base:'IS',label:'Islanda 2016',sub:'Il nome del primo ministro è uscito dalle carte di uno studio legale di Panama. Il giorno dopo un islandese su quindici era in piazza, e lui non era più primo ministro. I pirati guidano i sondaggi da un anno; l’economia non è mai andata così bene.',
 t0:-37,gdp:2510,seats:63,elaw:'is5',rating:3,turn:.79,
 econ:{gpot:3.2,ustar:3.8,g:6.3,u:3,i:1.7,debt:51,avgR:5.5,pol:5.25,base:5.2,basePrem:25,rn:4.5,pit:2.5},keep:['ALT'],keepv:{ALT:{tgt:2.2,seats:0}},alias:{IBF:'IVI'},
 parties:[['ISJ','Autonomia Islandese','Bjarni Benjamínsson','Conservatori','#1c5fa8',[6,1,3],4,29,19],
  ['IVG','Movimento Rosso e Verde','Katrín Jakobína','Sinistra ecologista','#3c8d4a',[-6,-7,3],7,15.9,7],
  ['IPI','Corsari Digitali','Birgitta Jónasdóttir','Democrazia diretta e trasparenza','#5b3a8c',[-2,-8,-2],5.5,14.5,3],
  ['IFR','Progresso Agrario','Sigurður Ingimarsson','Centro agrario, al governo','#2f7d32',[1,2,5],3.5,11.5,19],
  ['IVI','Rinascita Liberale','Benedikt Jóhannsson','Liberali europeisti, usciti dai conservatori','#e8843a',[4,-5,-9],4.5,10.5,0],
  ['IBF','Domani Luminoso','Óttarr Propson','Liberali sociali','#7a4fa3',[0,-7,-7],4,7.15,6],
  ['ISF','Alleanza del Lavoro Islandese','Oddný Harðarson','Socialdemocrazia','#d6202b',[-4,-6,-7],3,5.75,9],
  ['IFF','Voce del Popolo','Inga Sævarsdóttir','Difesa dei poveri','#c9a227',[-5,3,4],4,3.5,0]],
 veto:{IPI:['ISJ','IFR'],IVG:['IFR']},gov:{pm:'IFR',cab:['ISJ'],sup:[],sat:36}},
AD2011:{base:'AD',label:'Andorra 2011',sub:'Le banche devono aprire i cassetti, i vicini vogliono sapere i nomi, e per la prima volta si parla di far pagare le tasse a chi abita qui. Il Consiglio si è spaccato a metà sul bilancio, quattordici a quattordici: si torna a votare dopo due anni.',
 t0:-59,gdp:2.55,seats:28,elaw:'adp',rating:5,turn:.74,
 econ:{gpot:1,ustar:3.2,g:-.5,u:3.9,i:2.5,debt:31,avgR:3,pol:1.25,base:3,basePrem:40},keep:['ALT'],keepv:{ALT:{tgt:.3,seats:0}},alias:{AAN:'AEN',AVE:'ACO',AUL:'ADA'},
 parties:[['ADA','Uniti per il Principato','Antoni Martorell','Centrodestra, unito per l’occasione','#e07b1a',[4,2,-3],5.5,51.5,9],
  ['APS','Socialisti del Principato','Jaume Bartomeu','Socialdemocrazia al governo','#d6202b',[-4,-5,-4],4.5,32.5,14],
  ['AAN','Andorra che Cambia','Eusebi Nomdedéu','Protesta contro le tasse','#2f6fb5',[3,0,1],3.5,6.3,3],
  ['AUL','Unione di Sant Julià','Montserrat Gili','Lista di una sola parrocchia','#7a8f2a',[2,2,-1],4,6.2,2,0,{only:['SJL']}],
  ['AVE','Verdi del Principato','Isabel Lozoya','Verdi','#4f9d2f',[-5,-8,-3],3.5,3.1,0]],
 veto:{APS:['ADA'],ADA:['APS'],AAN:['APS']},gov:{pm:'APS',cab:[],sup:[],sat:36}},
AD2015:{base:'AD',label:'Andorra 2015',sub:'Da due mesi esiste l’imposta sul reddito: prima non c’era mai stata. Il governo chiede un secondo mandato, i liberali corrono da soli. Nessuno sa ancora che, nove giorni dopo il voto, Washington accuserà una banca del Principato di lavare denaro.',
 t0:-43,gdp:2.5,seats:28,elaw:'adp',rating:5,turn:.66,
 econ:{gpot:1.3,ustar:3.2,g:1.4,u:3.7,i:-.9,debt:41,avgR:2.2,pol:.05,base:1.8,basePrem:60},keep:['ALT'],keepv:{ALT:{tgt:.3,seats:0}},alias:{ALI:'AAC',ASP:'ACO'},
 parties:[['ADA','Uniti per il Principato','Antoni Martorell','Centrodestra al governo','#e07b1a',[3,2,-4],4.5,37,20],
  ['ALI','Liberali delle Valli','Josep Pintard','Liberali','#2f6fb5',[6,1,-2],4,27.6,0],
  ['APS','Socialisti del Principato','Pere Llopis','Socialdemocrazia','#d6202b',[-4,-5,-4],4,23.4,6],
  ['ASP','Progresso Sociale Andorrano','Víctor Naudó','Socialisti dissidenti, con un ex capo del governo in lista','#c2507a',[-3,-4,-3],4,11.7,2]],
 veto:{APS:['ADA'],ASP:['ADA']},gov:{pm:'ADA',cab:[],sup:[],sat:45}},
MT1987:{base:'MT',label:'Malta 1987',sub:'Sei anni fa ha perso chi aveva più voti. Da allora scioperi, sedi assaltate, spari ai comizi. Ora la Costituzione è cambiata: chi prende la maggioranza dei voti governa. Mancano duemila schede per capire chi sarà.',
 t0:-155,gdp:.66,seats:65,elaw:'mt87',rating:3,turn:.96,
 econ:{gpot:5,ustar:4.5,g:4.1,u:5.6,i:.5,debt:25,avgR:5,pol:5.5,base:6,basePrem:0,rn:5,pit:2.5},keep:['ALT'],keepv:{ALT:{tgt:.1,seats:0}},alias:{MDE:'MMO'},
 parties:[['MPN','Unione Nazionale Maltese','Edward Fenech Azzopardi','Democratici cristiani, sedici anni all’opposizione','#1b66c9',[3,4,-8],6,50.9,31],
  ['MPL','Movimento Laburista Maltese','Carmelo Mifsud Borg','Laburisti al governo dal 1971','#c8102e',[-7,0,6],3.5,48.8,34],
  ['MDE','Democratici Maltesi','Wistin Abelson','Terzo polo ecologista','#3c8d4a',[-1,-3,-3],3,.2,0]],
 veto:{MPL:['MPN'],MPN:['MPL']},gov:{pm:'MPL',cab:[],sup:[],sat:40}},
MT2003:{base:'MT',label:'Malta 2003',sub:'Cinque settimane fa l’isola ha detto sì all’Europa, 54 a 46. Il capo dell’opposizione sostiene di avere vinto lui, contando anche chi è rimasto a casa. Queste elezioni sono il secondo tempo: se vince, l’ingresso salta.',
 t0:-91,gdp:1.95,seats:65,elaw:'mt87',rating:3,turn:.97,
 econ:{gpot:2.2,ustar:7,g:2.5,u:7.6,i:1.9,debt:69,avgR:5.8,pol:3.5,base:4.7,basePrem:30,rn:3.5,pit:2},keep:['ALT'],keepv:{ALT:{tgt:.1,seats:0}},alias:{},
 parties:[['MPN','Unione Nazionale Maltese','Edward Fenech Azzopardi','Centrodestra europeista al governo','#1b66c9',[3,5,-9],5,51.7,35],
  ['MPL','Movimento Laburista Maltese','Alfred Santucci','Laburisti contro l’ingresso','#c8102e',[-3,-1,6],4.5,47.4,30],
  ['MAD','Alternativa Verde Maltese','Harry Vassallini','Verdi europeisti','#4f9d2f',[-4,-7,-8],3.5,.8,0]],
 veto:{MPL:['MPN'],MPN:['MPL']},gov:{pm:'MPN',cab:[],sup:[],sat:47}}
};
Object.keys(NEW).forEach(k=>{const s=NEW[k];TURN[k]=s.turn;delete s.turn;SCENX[k]=s;try{buildScenX(k)}catch(e){console.error('scen',k,e.message);delete SCENX[k];return}
 const c=C[k],w={};let n=0;c.parties.forEach(p=>{n+=p.seats||0;if(p.seats)w[p.id]=p.seats});
 if(n!==c.seats){const r=largestRem(w,c.seats);c.parties.forEach(p=>{if(w[p.id])p.seats=r[p.id]||0})}});
/* monete vere: prima dell'euro il franco lussemburghese e la lira maltese; in Islanda sempre la corona */
const M={LU1974:{k:8,gdp:97,rate:40.3399,sym:'F',word:'franchi',mark:'F',name:'Franco lussemburghese',sub:'centesimi',bc:'Banca nazionale del Belgio',era:1},
 MT1987:{k:.13,gdp:.66,rate:.4293,sym:'Lm',word:'lire maltesi',mark:'Lm',name:'Lira maltese',sub:'centesimi',bc:'Banca centrale di Malta',era:1},
 MT2003:{k:.24,gdp:1.95,rate:.4293,sym:'Lm',word:'lire maltesi',mark:'Lm',name:'Lira maltese',sub:'centesimi',bc:'Banca centrale di Malta',era:1}};
Object.keys(M).forEach(k=>{C[k].mon=M[k];C[k].cur='€';C[k].euro=false});
['IS2009','IS2016'].forEach(k=>{C[k].mon={...C.IS.mon,k:k==='IS2009'?82:102/* prezzi di allora */,gdp:NEW[k].gdp};C[k].cur='€'});
Object.assign(DEFSTART,{LU1974:-3,LU2013:-.8,IS2009:9.7,IS2016:-.5,AD2011:2,AD2015:-.5,MT1987:5,MT2003:8});
/* Malta (oggi e negli scenari): due soli partiti e famiglie fedeli. Da un'elezione all'altra si sposta solo una parte dei voti,
   e il giorno del voto può finire un po' diversamente dai sondaggi. Per livello: [parte che si sposta, errore dei sondaggi] */
const malta=()=>{const c=S&&C[S.cid];return !!(c&&!c.city&&!S.saga&&(CID()==='MT'||/^MT(1987|2003)$/.test(S.cid))&&S.P&&S.P.MPL&&S.P.MPN)};
const _cs=computeShares;computeShares=function(){const r=_cs.apply(this,arguments);try{if(!r||!r.nat||!malta())return r;const t=(r.nat.MPL||0)+(r.nat.MPN||0);if(t<.6)return r;const k=r.nat.MPL/t;
 if(!S.mtv){const g=p=>C[S.cid].parties.find(x=>x.id===p).tgt,z=g('MPL')/(g('MPL')+g('MPN'));S.mtv={r:z,k:z}}
 const M=S.mtv,k2=Math.max(.3,Math.min(.7,M.k+(k-M.r)*(MT217[S.diff]||MT217.norm)[0]+(M.e||0)));M.raw=k;M.now=k2;
 const f=o=>{const u=o.MPL||0,v=o.MPN||0,q=u+v;if(q<=0)return;const A=u*k2/k,B=v*(1-k2)/(1-k),z=q/(A+B);o.MPL=A*z;o.MPN=B*z};r.nat={...r.nat};f(r.nat);if(r.reg){const R={};Object.keys(r.reg).forEach(i=>{R[i]={...r.reg[i]};f(R[i])});r.reg=R}}catch(e){console.log('217',e.message)}return r};
const _re=runElection;runElection=function(){if(!malta())return _re.apply(this,arguments);computeShares();S.mtv.e=gauss()*(MT217[S.diff]||MT217.norm)[1];const r=_re.apply(this,arguments);computeShares();const M=S.mtv;S.mtv={r:M.raw,k:M.now};return r};
/* il Lussemburgo è tra i sei fondatori della Comunità europea */
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);if(S&&NEW[S.cid]&&window.INTL92){INTL92();if(S.cid==='LU1974')S.intl.eu=1}return r};
/* quanto è difficile, misurato con bots/quote.js su 30-60 partite per casella */
if(window.SC166&&SC166.DIF)Object.assign(SC166.DIF,{LU1974:[4,5],LU2013:[8,5],IS2009:[4,3],IS2016:[9,-1],AD2011:[10,5],AD2015:[9,3],MT1987:[10,8],MT2003:[10,8]});
window.NEWSCEN=(window.NEWSCEN||[]).concat(Object.keys(NEW).filter(k=>C[k]));window.SCEN217=Object.keys(NEW);
/* Malta entra nell'Unione il 1° maggio 2004. Nel 2003 dipende da chi vince: con i laburisti al governo la porta resta chiusa finché non si decide */
if(window.SC153)SC153.IN.MT=[['eu',-87,'1° maggio 2004','Malta entra nell’Unione europea con altri nove Paesi. È il più piccolo di tutti; la sua lingua, da oggi, ha i traduttori a Bruxelles. Trovarne abbastanza sarà il primo problema.'],['euro',-72,'1° gennaio 2008','Malta passa all’euro. Per mesi i negozi espongono due prezzi, e le nonne fanno i conti in lire fino alla fine dell’estate.']];
GEV.push({id:'mt217eu',cat:'est',cond:()=>false,t:'E l’Europa?',tx:()=>'Il referendum ha detto sì, il vostro partito ha vinto dicendo no. Il trattato è pronto e a primavera entrano altri nove Paesi. Bruxelles vuole sapere se la sedia di Malta va tolta.',
 ch:[['Firmare lo stesso: hanno deciso i cittadini',()=>{S.mt217='si';ch(S.me,.1);S.unity=clamp(S.unity-8,0,100);satG({cet:3,imp:4,stu:3,lav:-3});return 'Mezzo partito non vi parla. L’altra mezza Malta, per la prima volta, vi saluta.'}],
  ['Un accordo di vicinato al posto dell’ingresso',()=>{S.mt217='no';S.in153=S.in153||{};S.in153.eu=3;S.eu.rel-=6;satG({lav:3,rur:2,imp:-4,stu:-4,cet:-2});return 'La chiamano «Svizzera del Mediterraneo». Gli svizzeri chiedono che cosa si intenda.'}]]});
const _eq=endQuarter;endQuarter=function(){if(S&&S.cid==='MT2003'&&!S.mt217&&S.gov&&S.t>=-90&&S.t<-87&&S.screen!=='campaign'&&!S.over&&S.gov.pm==='MPL'){
  if(S.me==='MPL'){S.mt217='?';S.queue.push({kind:'evq',id:'mt217eu',ek:'g'})}else{S.mt217='no';S.in153=S.in153||{};S.in153.eu=3;logm('Il governo laburista rinuncia all’ingresso nell’Unione europea.')}}
 return _eq.apply(this,arguments)};
GUIDE131.push(()=>S&&NEW[S.cid]?[['Uno scenario vero, in un Paese piccolo','Voti, seggi e governo di partenza sono quelli di allora; economia e prezzi sono stime. '+({MT1987:'Conta una cosa sola: avere più voti dell’altro partito.',MT2003:'Se governano i nazionalisti, Malta entra in Europa il 1° maggio 2004. Se governano i laburisti, la scelta torna sul tavolo.',IS2009:'Si parte con tassi al 15,5%, prezzi che corrono e un debito raddoppiato: i primi due anni sono in salita per chiunque.',AD2011:'Ogni parrocchia dà due seggi alla lista più votata: chi è primo quasi ovunque stravince.',AD2015:'Poco dopo il voto arriva la crisi della banca accusata da Washington.',LU1974:'L’acciaio dà lavoro a mezzo Paese. La crisi arriva dopo il voto.',LU2013:'Il primo partito può restare fuori, se gli altri tre si accordano.',IS2016:'Sette partiti, nessuna maggioranza facile: le trattative durarono più di due mesi.'})[S.cid]||'']]:[]);
})();
