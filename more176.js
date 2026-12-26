/* ===== v171: la storia lunga della Francia, 1958–oggi =====
   Risultati elettorali e date dei partiti e dei referendum: schede di Wikipedia (en) lette il 26/12/2026; dove la scheda mancava, a memoria.
   Nomi e volti di fantasia; quelli veri nell'Excel («FRLUNGA» e capitoli). PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>L(k)?A.quota(L(k)):0,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100);
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
/* alla stessa lista, davanti agli elettori */
const lista=(...K)=>{const P=[...new Set(K.map(L).filter(Boolean))];if(P.length<2)return;S.coal=S.coal.map(c=>c.filter(x=>!P.includes(x))).filter(c=>c.length);S.coal.push(P)};
const FATTI=[
 f('fr_psu',1960,1,'nasce','Quelli che dicono no alla guerra','Contro la guerra d’Algeria la sinistra ufficiale balbetta. Professori, sindacalisti e preti in maglione fondano un partito che ha più riviste che iscritti.',{n:'PSU',o:{name:'Parti Socialiste Dissident',leader:'Édouard Depreuil',fam:'Sinistra anticoloniale',color:'#8e2f5c',pos:[-8,-6,-1],sg:'PSU'},da:{PSD:.08,PCF:.03},v:2,casa:1}),
 f('fr_pou62',1962,3,'muore','I bottegai tornano in bottega','Volevano gli Stati generali e hanno avuto cinquantadue seggi vuoti. Il cartolaio rialza la saracinesca. Il più giovane dei suoi deputati, un ex paracadutista, promette di rifarsi vivo.',{p:'POU',verso:{CNI:.4,RR:.4},se:()=>q('POU')<.08,non:'I bottegai hanno ancora voti: la protesta resta in Parlamento.',fino:8}),
 f('fr_ri',1962,3,'scinde','Il giovane ministro resta seduto','Il partito degli indipendenti esce dal governo per fermare il Generale. Il ministro delle Finanze, trentasei anni, ha già tolto il cappotto: lui resta, e con lui un terzo del gruppo.',{p:'CNI',n:'RI',da:{CNI:.42},o:{name:'Républicains Libéraux',leader:'Valéry Giscourt',fam:'Centrodestra liberale',color:'#2f7fc1',pos:[5,0,-5],sg:'RI'},f:()=>lista('RR','RI')}),
 f('fr_fgds',1965,2,'lista','Una federazione a sinistra','{PSD} e {RAD} si presentano insieme dietro un solo candidato. Ha perso quasi tutto quello che si può perdere in politica, tranne la pazienza.',{a:'PSD',b:'RAD',se:()=>!capo('PSD')||ingov('RAD'),non:'I socialisti governano e non hanno bisogno di federarsi con nessuno.',fino:6}),
 f('fr_centro',1966,0,'fonde','Il centro col sorriso','Un sindaco quarantacinquenne con i denti bianchissimi ha preso il quindici per cento contro il Generale. Democristiani e moderati si mettono dietro di lui.',{a:'MRP',b:'CNI',n:'CDM',o:{name:'Centre Démocrate Populaire',leader:'Jean Lecanet',fam:'Centristi europeisti',color:'#2e9e8f',pos:[2,1,-8],sg:'CD'},tieni:.85}),
 f('fr_udr',1967,3,'cambia','Un’altra Union','I gollisti cambiano nome per la quarta volta in vent’anni. La parola «Union» resta, il ritratto alla parete anche.',{p:'RR',n:'RR',o:{name:'Union pour la République',leader:'Georges Pompignan',fam:'Gollisti',color:'#1f4e9e',pos:[3,3,4],sg:'UDR'},capo:0,piano:1}),
 f('fr_epinay',1971,1,'cambia','Un congresso a Épinay','Entra che non ha nemmeno la tessera, esce segretario. Promette due cose: «rottura con il capitalismo» ai militanti, i voti dei comunisti a tutti gli altri.',{p:'PSD',n:'PSD',ref:'FR2002:PSD',o:{leader:'François Mitteraud',fam:'Socialisti',pos:[-6,-4,-4]},guad:1.2,si:'Rifondare il partito e allearsi a sinistra',no2:'Restare la vecchia Section'}),
 f('fr_mrg',1972,2,'scinde','I radicali si spaccano, da radicali','Una metà vuole firmare il programma comune con socialisti e comunisti, l’altra preferisce i centristi. Ognuna si tiene mezza storia della Repubblica.',{p:'RAD',n:'MRG',da:{RAD:.42},o:{name:'Radicaux de Gauche',leader:'Robert Fabrègue',fam:'Radicali di sinistra',color:'#d9a03b',pos:[-3,-4,-4],sg:'MRG'},f:()=>{lista('PSD','MRG');lista('CDM','RAD')}}),
 f('fr_fn',1972,3,'nasce','Una fiamma francese','Reduci d’Algeria, nostalgici e studenti con la spranga cercano un presidente presentabile. Trovano l’ex paracadutista dei bottegai.',{n:'FN',ref:'FR2002:FN',v:.5}),
 f('fr_ext',1973,0,'nasce','«Lavoratrici, lavoratori»','I gruppi del Maggio si contano: trotzkisti di tre tipi, nessuno in buoni rapporti con gli altri due. Una dattilografa di banca parlerà per loro in televisione, per trent’anni, con le stesse due parole.',{n:'EXT',ref:'FR2002:EXT',o:{name:'Voix des Travailleurs',leader:'Arlette Laguillon'},da:{PSU:.3,PCF:.02},v:1.3,piano:1}),
 f('fr_rocard',1974,3,'colpo','Un’altra sinistra entra dalla porta di servizio','Il giovane capo dei dissidenti bussa ai socialisti con metà dei suoi. Dice che bisogna «parlare vero». Il segretario sorride, e non glielo perdonerà mai.',{piano:1,se:()=>!!L('PSU')&&!!L('PSD')&&L('PSU')!==S.me,non:'',f:()=>{const a=L('PSU'),b=L('PSD'),v=q('PSU')*.5;A.metti(a,q('PSU')-v);A.metti(b,q('PSD')+v)}}),
 f('fr_rpr',1976,3,'cambia','Un partito ai suoi ordini','Ha sbattuto la porta del governo in agosto. A dicembre, in un padiglione di Parigi, sessantamila persone lo acclamano capo di un partito nuovo, cioè di quello vecchio.',{p:'RR',n:'RR',ref:'FR2002:RR',o:{leader:'Jacques Chardin',pos:[4,4,3],sg:'RPR'},si:'Rifondare il gollismo'}),
 f('fr_udf',1978,0,'fonde','Il partito del Presidente','Sette settimane prima del voto liberali e centristi si mettono sotto un nome che è il titolo di un libro del Presidente.',{a:'RI',b:'CDM',n:'UDF',ref:'FR2002:UDF',o:{leader:'Jean Lecanet'},tieni:1}),
 f('fr_udf2',1978,0,'fonde','Anche i radicali nel cartello','Il partito più vecchio di Francia entra in quello più nuovo, tenendosi il congresso, la rivista e il cuoco.',{a:'UDF',b:'RAD',n:'UDF',tieni:.9,piano:1}),
 f('fr_unm',1981,1,'lista','Un solo candidato per collegio','La destra ha perso il Presidente e ora rischia tutto. {RR} e {UDF} si detestano, ma si dividono i collegi su una carta stesa per terra.',{a:'RR',b:'UDF',se:()=>ingov('RR')===ingov('UDF'),non:'Uno governa e l’altro no: niente candidati comuni.',fino:5}),
 f('fr_verdi',1984,0,'nasce','I verdi, dopo tre scissioni','A Clichy, dopo dieci anni di liste con dieci nomi diversi, gli ecologisti fondano un partito. La prima votazione è sull’ordine degli interventi.',{n:'VER',ref:'FR2002:VER',o:{leader:'Antoine Wachter',pos:[-2,-6,-3]},da:{PSD:.01,PSU:.2},v:1.2,casa:1}),
 f('fr_cpn',1989,1,'nasce','Il partito della domenica mattina','Una direttiva europea sugli uccelli migratori ha fatto più arrabbiare la campagna di dieci riforme agrarie. I cacciatori si presentano alle europee.',{n:'CPN',ref:'FR2002:CPN',v:.6,piano:1}),
 f('fr_psu90',1990,1,'muore','Trent’anni di minoranza','Il partito che aveva avuto ragione quasi su tutto, sempre troppo presto, si scioglie.',{p:'PSU',verso:{VER:.5,PSD:.3},piano:1}),
 f('fr_mrc',1993,1,'scinde','Le dimissioni come abitudine','Si è dimesso contro il rigore, poi contro la guerra del Golfo, ora contro l’Europa dei banchieri. «Un ministro chiude la bocca o si dimette», diceva: stavolta lascia il partito.',{p:'PSD',n:'MRC',ref:'FR2002:MRC',da:{PSD:.04},v:1}),
 f('fr_mpf',1994,3,'scinde','Il visconte della Vandea','Ha inventato uno spettacolo storico con ottocento comparse e i cavalli. Adesso fa lo stesso con un partito: Dio, patria e niente Bruxelles.',{p:'UDF',n:'MPF',ref:'FR2007:MPF',da:{UDF:.07},v:1.6}),
 f('fr_mnr',1999,0,'scinde','Il numero due','Il capo lo chiama «Bruto» dal palco. Metà dei quadri segue il numero due, gli elettori molto meno.',{p:'FN',n:'MNR',da:{FN:.22},o:{name:'Mouvement Patriote',leader:'Bruno Mégrin',fam:'Destra radicale dissidente',color:'#4a5a8a',pos:[3,6,8],sg:'MNR'},f:()=>{const p=L('FN');if(p)A.metti(p,A.quota(p)*.85)}}),
 f('fr_ump',2002,2,'cambia','Una maggioranza, un partito','Il Presidente vuole una destra sola. Due terzi dei centristi arrivano con le valigie già fatte. «Se pensiamo tutti la stessa cosa», dice uno di quelli rimasti fuori, «allora non pensiamo più niente».',{p:'RR',n:'RR',o:{name:'Union de la Majorité',leader:'Jacques Chardin',fam:'Destra di governo',color:'#1f4e9e',pos:[5,3,1],sg:'UMP'},capo:0,guad:1.15,si:'Un partito unico della destra',no2:'Restare gollisti e basta',f:()=>{const u=L('UDF'),r=L('RR');if(!u||!r)return;const v=q('UDF')*(u===S.me?.3:.55);A.metti(u,q('UDF')-v);A.metti(r,q('RR')+v);S.coal=S.coal.map(c=>c.filter(x=>x!==u)).filter(c=>c.length);S.coal.push([u])}}),
 f('fr_modem',2007,1,'cambia','Né gli uni né gli altri','Quasi sette milioni di voti al centro, poi al ballottaggio non indica nessuno. I suoi deputati corrono dal vincitore; a lui restano un partito nuovo di zecca e il colore arancione.',{p:'UDF',n:'MDC',ref:'FR2007:MDC',si:'Un centro indipendente',no2:'Tornare con la destra'}),
 f('fr_mrc07',2007,1,'muore','Il ribelle rientra','Cinque anni fa la sua candidatura è costata il ballottaggio alla sinistra. Questa volta non corre, e il suo piccolo partito sparisce nelle liste degli altri.',{p:'MRC',verso:{PSD:.8},piano:1}),
 f('fr_fdg',2008,3,'cambia','Un fronte con la bandiera rossa','Un senatore socialista ha lasciato il partito dopo trent’anni. Ha una voce che non serve il microfono, e i comunisti non hanno più nessuno che riempia una piazza.',{p:'PCF',n:'FRB',ref:'FR2012:FRB',guad:1.25,si:'Un fronte con i socialisti delusi',no2:'Da soli, come sempre'}),
 f('fr_dlf',2008,3,'scinde','«In piedi»','Un sindaco di periferia, gollista di quelli rimasti, esce per difendere la nazione dai suoi compagni di partito.',{p:'RR',n:'DLF',ref:'FR2017:UD',da:{RR:.02},v:.8,piano:1}),
 f('fr_mnr08',2008,3,'muore','Bruto torna a fare l’ingegnere','Il numero due si è ritirato. Quelli che lo avevano seguito tornano a casa, a testa bassa e in ordine sparso.',{p:'MNR',verso:{FN:.8},piano:1}),
 f('fr_cpn09',2009,2,'muore','I cacciatori scelgono il padrone di casa','Il partito della domenica mattina entra nell’alleanza del Presidente. In cambio, l’apertura della caccia un po’ prima.',{p:'CPN',verso:{RR:.6,FN:.3},piano:1}),
 f('fr_mpf12',2012,1,'muore','Il visconte torna ai cavalli','Lo spettacolo in Vandea fa due milioni di spettatori l’anno. Il partito, molti meno.',{p:'MPF',verso:{RR:.5,FN:.4},piano:1}),
 f('fr_udi',2012,2,'nasce','I centristi, di nuovo','Un ex ministro spettinato rimette insieme liberali, radicali e centristi. È la quinta volta che qualcuno ci prova; durerà quasi quanto le altre.',{n:'UDI',o:{name:'Union des Indépendants',leader:'Jean-Louis Borlet',fam:'Centristi',color:'#6a5acd',pos:[2,-1,-6],sg:'UDI'},da:{RR:.07,MDC:.12},v:3,casa:1,f:()=>lista('RR','UDI')}),
 f('fr_lr',2015,1,'cambia','Il ritorno, terzo atto','L’ex Presidente torna e per prima cosa cambia la targa. Il nome vecchio era diventato quello di un processo sui conti della campagna.',{p:'RR',n:'LRU',ref:'FR2017:LRU',o:{leader:'Nicolas Sarcelles'},f:()=>lista('LRU','UDI')}),
 f('fr_lfi',2016,0,'cambia','Un movimento, non un partito','Niente congressi, niente correnti, niente comunisti a contrattare i collegi. Si aderisce con un clic. A decidere, per comodità, è uno solo.',{p:'FRB',n:'FRB',ref:'FR2017:FRB',guad:1.2,si:'Un movimento senza tessere',no2:'Restare un fronte di partiti'}),
 f('fr_em',2016,1,'nasce','Un ministro in marcia','Trentotto anni, mai eletto a niente. Il movimento porta le sue iniziali. «Di destra e di sinistra», dice, e quelli che fischiano sono seduti da tutte e due le parti.',{n:'REN',ref:'FR2017:REN',da:{PSD:.45,MDC:.2,UDI:.3,LRU:.15,VER:.1},v:19,mp:0,casa:1,se:()=>approval()<50||E().u>8.5,non:'Il governo piace e il lavoro c’è: un ministro che si mette in marcia, qui, marcia da solo.',fino:8}),
 f('fr_pcf17',2017,1,'scinde','I comunisti rivogliono il loro nome','Al fronte hanno dato i militanti, i manifesti e i collegi buoni. In cambio, dicono, solo ordini. Tornano a presentarsi con falce e martello, più o meno.',{p:'FRB',n:'GC',ref:'FR2022:GC',o:{leader:'Pierre Laurens'},da:{FRB:.16},v:2.5}),
 f('fr_mrg17',2017,3,'muore','Le due metà dei radicali','Dopo quarantacinque anni i radicali di sinistra si ricongiungono con quelli di destra. In mezzo, nel frattempo, era cresciuto un altro partito.',{p:'MRG',verso:{REN:.5,PSD:.3},piano:1}),
 f('fr_rn',2018,1,'cambia','La figlia cambia la targa','Ha espulso il padre, ora butta il nome. La fiamma resta: serve a farsi riconoscere al buio.',{p:'FN',n:'RP',ref:'FR2022:RP',guad:1.12,si:'Togliere la parola «Front»',no2:'Tenere il nome del fondatore'}),
 f('fr_hor',2021,3,'nasce','L’ex premier con la barba bicolore','Lo hanno mandato via quando era più popolare del Presidente. Si è fatto un partito, si è alleato con lui e guarda l’orologio.',{n:'HOR',ref:'FR:HOR',o:{leader:'Édouard Philibert'},da:{REN:.09,LRU:.08},v:2.5,se:()=>!!L('REN'),non:'',f:()=>lista('REN','HOR','MDC')}),
 f('fr_rec',2021,3,'nasce','Il polemista','Trent’anni di editoriali, due condanne per incitamento all’odio, un comizio con diecimila persone e una rissa. Dice che la rivale è troppo morbida.',{n:'REC',ref:'FR2022:REC',da:{RP:.22,LRU:.12},v:5,casa:1}),
 f('fr_nupes',2022,1,'lista','La sinistra in tredici giorni','Dopo cinque anni di insulti {FRB}, {PSD}, ecologisti e comunisti si dividono i collegi in tredici giorni e tre notti di trattative.',{a:'FRB',b:'PSD',f:()=>lista('FRB','PSD','VER','GC')}),
 f('fr_udi22',2022,1,'muore','I centristi si disperdono','Alcuni vanno dall’ex premier, altri restano con la destra. Il nome continua a esistere, soprattutto sulla carta intestata.',{p:'UDI',verso:{HOR:.4,LRU:.4},piano:1}),
 f('fr_ciotti',2024,1,'scinde','Il presidente chiuso in sede','Il capo della destra annuncia in televisione un accordo con i sovranisti. Il partito lo espelle, lui si chiude in ufficio con le chiavi. Un tribunale gli dà ragione.',{p:'LRU',n:'UD',ref:'FR:UD',o:{leader:'Éric Cioran'},da:{LRU:.3},v:3,f:()=>lista('RP','UD')}),
 f('fr_rottura',2025,0,'colpo','La sinistra si divide di nuovo','I socialisti non hanno votato la sfiducia. «Traditori», scrivono gli altri. L’unione è durata più delle precedenti: due anni e mezzo.',{piano:1,se:()=>L('FRB')&&L('PSD')&&S.coal.some(c=>c.includes(L('FRB'))&&c.includes(L('PSD')))&&S.me!==L('FRB')&&S.me!==L('PSD'),non:'',f:()=>{const p=L('FRB');S.coal=S.coal.map(c=>c.filter(x=>x!==p)).filter(c=>c.length);S.coal.push([p]);try{bump(p,L('PSD'),-14)}catch(e){}}})];
/* ---------- fatti d'epoca ---------- */
const X={};
const EV=A.leggi('sgfr',`@1958|3|eco|Un franco che pesi|Per comprare il pane servono monete con troppi zeri. Un piccolo comitato di esperti propone tutto insieme: svalutare, tagliare i sussidi e creare un franco nuovo che ne valga cento vecchi.|100
-Tutto insieme, e subito|-2|cost-.35 gp+.18 prem-45 shock+1.5|imp+6 cet+2 pre-4 agr-3 lav-3|I reduci perdono la pensione e la sfilata è silenziosa. In un anno le casse sono piene. I nonni conteranno in franchi vecchi fino al Duemila.
-Il franco nuovo, i tagli a metà|2|cost-.12 gp+.08 prem-20|cet+3 imp+2|Due zeri in meno su tutto. I prezzi sembrano bassissimi per una settimana.
-Prestiti e pazienza|-2|t.3x6 prem+40 shock+1|lav+2 imp-4|A Washington prestano, contando. Il franco vecchio scende ancora, con dignità.
@1959|2|est|Una parola in televisione|Mezzo milione di soldati di leva è in Algeria e la guerra, che ufficialmente non si chiama guerra, dura da cinque anni. Un milione di europei là si sente a casa. Domani sera bisogna dire qualcosa.|000
-«Autodeterminazione»|3|ur+9 mi-8 us+4|stu+5 cet+3 rur-3|È una parola lunga. Ad Algeri la capiscono al primo colpo, e in gennaio alzano le barricate.
-«L’Algeria resta francese»|-3|t.9x10 mi+7 us-5|rur+3 pen+2 stu-7 gio-4|Applausi dai balconi di Orano. In patria, altri ventimila ragazzi ricevono la cartolina.
-Prima la tregua, poi si vedrà|0|mi-3 t.3x6|cet+1 stu+1|Si tratta in segreto in una villa svizzera. In segreto, cioè con sei giornalisti in giardino.
@1961|1|sic|Quattro generali|Nella notte quattro generali hanno preso Algeri. Si dice che i paracadutisti stiano per saltare su Parigi. Il primo ministro, alla radio, chiede ai cittadini di andare agli aeroporti a fermarli, «a piedi o in auto».|000
-In uniforme, in televisione|7|mi-7 ur-3 ch+.12|cet+5 lav+5 stu+4 pen+3|«Francesi, aiutatemi.» I soldati di leva, in Algeria, lo ascoltano sulle radioline a transistor. In quattro giorni è finita.
-Armare i volontari|2|ur+6 mi-9|lav+6 stu+3 imp-3|Nel cortile del ministero si distribuiscono elmetti a professori e metalmeccanici. Non serviranno, per fortuna di tutti.
-Trattare con i generali|-9|mi+6 ch-.2 ur+7|rur+1 lav-7 stu-8|Tornano in caserma con un sorriso. Un governo che tratta con chi gli punta contro i carri armati ha già finito.
@1962|3|gov|Chi elegge il Presidente|Oggi lo scelgono ottantamila notabili. La proposta è farlo eleggere da tutti, con un referendum che secondo i giuristi non si potrebbe nemmeno fare. L’Assemblea ha già sfiduciato il governo.|200
-Referendum, e campagna per il Sì|2|||.
-Referendum, senza metterci la faccia|0|||.
-Si resta ai grandi elettori|-2|ch-.08|cet-2 stu+1 dip+2|I notabili ringraziano. Il Presidente, da oggi, conta quanto loro decidono che conti.
@1966|0|est|Andarsene restando|Le basi americane danno lavoro a ventimila persone e fastidio a un Generale. Una lettera a Washington è pronta: alleati sì, sotto comando altrui no. Ventinove basi da chiudere in un anno.|100
-Spedire la lettera|4|us-16 mi+6 t.25x4|rur+4 lav+3 stu+2 imp-3|«Devo portare via anche i nostri morti dai cimiteri?», chiede un ministro americano. La sede dell’alleanza trasloca a Bruxelles.
-Restare nel comando|-1|us+5 mi-3|imp+2 rur-2|La lettera resta nel cassetto. A Châteauroux continuano a vendere ottimi hamburger.
-Fuori dal comando, basi in affitto|1|us-6 mi+2 t-.1x8|cet+2|Si paga l’affitto, in dollari. Un compromesso di cui si vergognano entrambi.
@1968|1|soc|Maggio|È cominciata per una visita ai dormitori delle ragazze. Adesso il Quartiere Latino è un cantiere di barricate e dieci milioni di persone scioperano. Sui muri c’è scritto di essere realisti e chiedere l’impossibile.|011
-Aumentare i salari e aspettare che finisca|2|ur-8 cost+.3 shock+1|lav+8 pre+5 imp-6 stu-2|Il salario minimo sale di un terzo. Gli operai rientrano, gli studenti scoprono di essere rimasti soli e che le vacanze sono vicine.
-Sciogliere l’Assemblea|3|ur-6 ch+.12|rur+6 pen+6 cet+3 stu-8 gio-6|Il Presidente sparisce per un giorno: era in Germania, dai generali. Torna, parla alla radio quattro minuti, e mezzo milione di persone riempie gli Champs-Élysées per lui.
-Sgomberare la Sorbona|-6|ur+17 mi+2|rur+3 stu-13 gio-10 lav-5|La notte delle barricate finisce all’alba, tra seicento auto bruciate. Gli operai, che fino a ieri guardavano, entrano in sciopero.
@1969|1|gov|Una domanda di troppo|Il Generale vuole un referendum su regioni e Senato. L’argomento non interessa a nessuno, e lo sanno tutti: si voterà su di lui.|110
-Sì alla riforma|0|||.
-No alla riforma|0|||.
-Annullare il referendum|-2|ch-.05|cet-1|Le schede sono già stampate. Diventano carta da minuta per le prefetture.
@1974|0|eco|Senza petrolio, senza carbone|Il petrolio costa quattro volte tanto e sotto terra non ce n’è. Gli ingegneri di Stato hanno un piano in una cartella: tredici centrali nucleari subito, poi altre quaranta.|100
-Tutto nucleare|1|t.4x20 gp+.14 prem+5|imp+6 lav+4 stu-5|Trent’anni dopo la corrente costerà meno che altrove. Il posto dove mettere le scorie si sta ancora cercando.
-Metà nucleare, metà risparmio|2|t.22x14 gp+.07|cet+2 stu+1|Diciannove gradi in ufficio, luci spente nelle vetrine alle dieci. I maglioni tornano di moda.
-Carbone tedesco e gas russo|-2|shock+1.2 gp-.04|agr+2 stu+2 imp-3|Costa meno, all’inizio. Ogni inverno qualcuno guarda la pressione del tubo.
@1974|3|soc|Una donna alla tribuna|Trecentomila donne l’anno abortiscono di nascosto. Una ministra sopravvissuta ad Auschwitz difende la legge in un’Aula con nove deputate e quasi cinquecento uomini. Uno di loro ha evocato i forni.|000
-Votarla tutta|2|cost+.01|stu+7 gio+6 cet+3 pen-5 rur-3|Passa alle quattro meno venti di notte, con i voti dell’opposizione. Qualcuno le fa trovare una svastica nell’ascensore. Quarant’anni dopo la accompagneranno al Panthéon.
-Cinque anni di prova|1||stu+4 cet+3 pen-2|Una legge a scadenza. La scadenza, alla fine, se la dimenticano volentieri.
-Ritirarla|-6|ur+4|pen+4 rur+3 stu-10 gio-8|Riprendono i pullman del sabato per Londra e per Amsterdam.
@1981|2|soc|La lama|L’ultima testa è caduta nel 1977, a Marsiglia. Sei francesi su dieci vogliono tenerla. Il ministro della Giustizia, quando era avvocato, ha accompagnato un uomo fino in fondo.|002
-Abolirla|-1|eu+4|stu+7 cet+2 rur-5 pen-5|«Domani, grazie a voi, la giustizia francese non sarà più una giustizia che uccide.» La macchina va in un museo.
-Lasciarla nel codice, senza usarla|0||cet+1 stu-2|Resta in un magazzino, oliata ogni sei mesi. Nessuno sa a chi spetti l’incarico.
-Tenerla|3||rur+4 pen+4 stu-8|L’ultima in Europa occidentale. Il boia, che di mestiere fa il rappresentante, resta in elenco.
@1982|0|eco|Nazionalizzare|Il programma è chiaro: cinque gruppi industriali, trentanove banche e due finanziarie passano allo Stato. A Ginevra affittano altri uffici.|012
-Tutto, al cento per cento|1|t1.1x10 gp-.05 prem+60|lav+8 dip+4 imp-10 cet-2|Un operaio su quattro lavora per lo Stato. Tra cinque anni qualcuno rivenderà tutto, guadagnandoci.
-Il cinquantuno per cento basta|2|t.5x10 prem+25|lav+4 imp-4 cet+2|Costa la metà e comanda uguale. L’ala dura del partito la chiama una mezza rivoluzione.
-Non se ne fa nulla|-3|prem-10|imp+5 lav-6|Le banche ringraziano con un comunicato di tre righe.
@1983|0|eco|Il serpente o la rosa|Due anni di spesa, tre svalutazioni. O si resta legati al marco stringendo la cinghia, o si esce e si alzano i dazi. Consiglieri diversi entrano dalla stessa porta a ore diverse.|000
-Restare, con il rigore|-5|cost-.35 dem-1 prem-60 shock-1.5 eu+8 gp+.08|imp+5 lav-6 dip-4 cet+1|Tassa straordinaria e taccuino obbligatorio per chi cambia valuta all’estero. È il giorno in cui la sinistra smette di raccontare che cambierà la vita.
-Uscire, e chiudere le frontiere|0|dem+.4 shock+3 prem+90 eu-12|lav+4 agr+3 imp-8|I formaggi restano a casa, e anche le vacanze.
-Stringere, ma non sui salari bassi|-2|cost-.18 dem-.5 prem-25 shock-.6 eu+4|pre+2 lav-2 imp+1|Il conto lo pagano i patrimoni e i fumatori.
@1984|1|soc|Un milione per la scuola dei preti|Un progetto vuole riunire scuola pubblica e privata in un solo servizio. I vescovi pensavano a una sfilata; a Versailles sono arrivati in ottocentomila, a Parigi in più di un milione, con i passeggini.|122
-Andare fino in fondo|-5|ur+9|dip+5 stu+2 pen-6 rur-5 cet-4|Passa l’articolo e cade il ministro. I laici festeggiano al bar di fronte.
-Ritirare tutto|1|ur-6 ch-.05|pen+4 cet+3 dip-5|Il ministro lo scopre dalla televisione, a cena. Si dimette al dolce.
-Più soldi a tutte e due|1|cost+.09|cet+3 pen+2 dip+1|Non è una riforma, è un assegno. Funziona meglio.
@1985|0|gov|Una legge per non perdere troppo|Fra un anno si vota e i sondaggi sono pessimi. Con i collegi si sparisce; con la proporzionale per dipartimento ci si salva, ma entrano anche quelli della fiamma.|011
-Proporzionale|-2|||.
-Doppio turno, come sempre|2||cet+2 stu+2|Se si deve perdere, si perde con eleganza. I vostri deputati, sull’eleganza, hanno chiesto di riflettere.
-Doppio turno e più deputati|0|cost+.01||.
@1985|2|est|Fuochi d’artificio ad Auckland|Una nave ecologista che voleva disturbare i test nucleari è affondata in porto con due esplosioni. È morto un fotografo. La polizia neozelandese ha arrestato due finti sposini svizzeri. Sono maggiori dell’esercito.|000
-Ammettere tutto|1|pul+.12 us+2|cet+4 stu+3 rur-2|Cade il ministro della Difesa. «La verità è crudele», dice il premier in quattro minuti.
-Negare|-5|pul-.15 ch-.12|stu-5 cet-4 rur+1|Un’inchiesta ufficiale assolve tutti in un pomeriggio. Un giornale, il mese dopo, pubblica i nomi dei sommozzatori.
-Difendere l’operazione|-2|us-3 mi+4|rur+4 stu-7|«Ragion di Stato.» Il burro neozelandese, chissà perché, ha problemi alla dogana.
@1986|3|soc|Le lavagne nere|Gli studenti sono in piazza contro una legge che lascia scegliere alle università i propri iscritti. Di notte due agenti in moto hanno inseguito un ragazzo di ventidue anni, che andava a sentire il jazz, fino nell’androne di casa. È morto.|000
-Ritirare la legge|2|ur-9|stu+7 gio+6 cet+2 rur-2|Il ministro lascia. Le moto della polizia finiscono in deposito, per trentatré anni.
-Andare avanti|-7|ur+13|rur+3 stu-10 gio-9|La legge resta, il ministro della Ricerca no. Quattrocentomila persone sfilano in silenzio.
-Inchiesta sugli agenti, legge rinviata|1|ur-4 pul+.04|stu+2 cet+3|Rinviata a un’altra stagione, che non arriva.
@1988|1|est|La grotta|In Nuova Caledonia gli indipendentisti hanno preso ventisette gendarmi e li tengono in una grotta. Tra tre giorni si vota per il Presidente.|110
-L’assalto|-1|mi+4 ur+3|rur+4 pen+2 stu-7|Ventuno morti, diciannove dei quali kanak. Alcuni, si dirà, erano già disarmati.
-Mandare un prete, un pastore e un massone|5|eu+1|cet+5 stu+5|In giugno due uomini che si erano sparati addosso si stringono la mano. La foto è storta e bellissima. Dieci anni di pace, poi si voterà.
-Trattare per gli ostaggi e aspettare|1|ur+1|cet+1 stu+2 rur-3|Escono uno alla volta. L’isola resta come prima: una pentola con il coperchio.
@1989|3|soc|Tre fazzoletti a Creil|Un preside ha allontanato tre ragazze che non volevano togliersi il velo in classe. In una settimana non si parla d’altro: né del Muro, né dei salari. Cinque filosofi hanno scritto una lettera.|011
-Decidano le scuole, caso per caso|0||stu+1 dip-2|Il Consiglio di Stato scrive undici pagine per dire: dipende. I presidi ne chiedono una dodicesima.
-Vietare i simboli religiosi in classe|3|ur+3|rur+4 pen+4 cet+3 stu-3|Una legge così arriverà davvero, quindici anni dopo. Metà del Paese applaude, l’altra metà si chiede chi stiate guardando.
-Lasciarle entrare|-2||stu+4 pre+2 rur-5 dip-3|Le tre ragazze tornano in classe. Il preside diventerà deputato.
@1992|2|est|Un piccolo Sì|Il trattato c’è: una moneta sola, una cittadinanza europea. Potrebbe bastare un voto del Parlamento. Il Presidente vuole chiederlo ai francesi, e i sondaggi scendono ogni mattina.|000
-Referendum, con noi per il Sì|2|||.
-Referendum, con noi per il No|-1|||.
-Votarlo in Aula|-2|eu+3|cet-1 imp+3 rur-3|Passa largo. Chi avrebbe votato No se lo ricorda più a lungo di chi avrebbe votato Sì.
@1995|2|est|Sotto l’atollo|Mancano otto esperimenti nucleari, dicono i generali: poi basteranno i computer. L’atollo è lontano ventimila chilometri. Non abbastanza, a quanto pare.|110
-Fare i test|-5|us-3 eu-6 mi+6 t.12x4|rur+2 stu-8 gio-5 imp-2|In Australia versano il Beaujolais nei tombini. Dopo sei esplosioni si smette, per sempre.
-Rinunciare|3|us+2 eu+4 mi-5|stu+6 cet+2 rur-2|I generali consegnano le dimissioni e i fisici un computer molto grande.
-Tre test e un trattato|0|eu-2 mi+2 us+1|cet+1 stu-3|Tre su otto. Si firma la messa al bando con la cenere ancora calda.
@1995|3|soc|A piedi per tre settimane|La sicurezza sociale è in rosso e il governo ha un piano: contributi per quarant’anni anche ai ferrovieri. Da allora non c’è un treno, e i parigini vanno al lavoro sui pattini.|211
-Tenere duro|-8|cost-.35 ur+14 dem-.4|dip-9 lav-7 imp+5 pre-3|«Dritto negli stivali», dice il premier. Gli stivali restano; la maggioranza, alle prossime elezioni, no.
-Pensioni ferme, il resto passa|-1|cost-.18 ur-5 gp+.04|dip+2 imp+2 lav+1|I treni ripartono per Natale. I conti della sanità, per la prima volta, li vota il Parlamento.
-Ritirare tutto|0|ur-9 prem+25|dip+5 lav+4 imp-4|Due milioni di persone tornano a prendere la metropolitana lamentandosi del ritardo.
@1998|1|eco|Trentacinque|Ci sono tre milioni di disoccupati. L’idea è semplice, forse troppo: se tutti lavorano quattro ore in meno, qualcuno dovrà farle.|012
-Trentacinque ore per tutti|3|cost+.25 gp-.05 dem+.4|lav+6 dip+4 cet+3 imp-9|Il venerdì pomeriggio i treni per il mare sono pieni. Gli economisti litigano ancora sui posti creati: trecentocinquantamila, oppure nessuno.
-Solo per chi firma un accordo|2|cost+.1 gp+.03|lav+3 imp-1 cet+1|Quattromila aziende si siedono a un tavolo. In molti casi è la prima volta.
-Meno contributi sui salari bassi|0|cost+.18 gp+.06|imp+5 lav-1|I posti arrivano. Sono alla cassa e alle consegne, e durano sei mesi.
@2000|2|gov|Sette anni sono lunghi|Un Presidente per sette anni, un’Assemblea per cinque: tre volte su tre è finita con un Presidente e un premier che si parlano per iscritto. Si vota per portare tutto a cinque.|000
-Cinque anni|2|||.
-Restare a sette|-1||pen+2 cet-1|Il settennato resta. Il prossimo Presidente farà in tempo a cambiare tre premier e due cani.
-Sette anni, ma uno solo|1||stu+2 cet+1|Una bella idea da professori. La Commissione affari costituzionali la seppellisce con tutti gli onori.`,X);
/* i referendum veri: 62,3% (1962), 47,6% (1969), 51,0% (1992), 73,2% (2000) */
const mio=()=>S.gov&&S.gov.pm===S.me?1:.4;
const ref=(b,k,no,s)=>()=>{const y=clamp(b+k*mio()+(approval()-45)*.0012+gauss()*.012,.2,.9);logm('Referendum: Sì '+pct(y)+', No '+pct(1-y)+'.');return y>.5?s(pct(y)):no(pct(1-y))};
const pres=t=>{if(S.const&&S.const.head==='semi')S.semiT=t};
const el=[p=>'Vince il Sì con il '+p+'. Da oggi c’è un uomo solo che può dire di essere stato scelto da tutti. Quelli che lo hanno capito subito hanno già ordinato i manifesti.',p=>{ch(S.gov.pm,-.25);pres(S.t+2);return 'Vince il No con il '+p+'. Il Generale aveva avvertito: senza il Sì se ne va. Si cerca un nuovo Presidente, con le regole di prima.'}];
X['sgfr19623:0']=ref(.623,.05,el[1],el[0]);X['sgfr19623:1']=ref(.6,0,el[1],el[0]);
const sen=[p=>'Vince il Sì con il '+p+'. Il Generale resta, e sembra quasi deluso.',p=>{pres(S.t+1);return 'Vince il No con il '+p+'. Dieci minuti dopo mezzanotte arriva un comunicato di due righe: «Cesso di esercitare le mie funzioni». Parte per l’Irlanda, a camminare controvento.'}];
X['sgfr19691:0']=ref(.476,.07,sen[1],sen[0]);X['sgfr19691:1']=ref(.476,-.07,sen[1],sen[0]);
const maa=[p=>{if(S.eu)S.eu.rel=clamp((S.eu.rel||50)+8,0,100);satG({imp:3,cet:2,rur:-3});return 'Vince il Sì con il '+p+'. Lo chiamano «il piccolo Sì». Nelle città si brinda, nelle campagne si prende nota.'},p=>{if(S.eu)S.eu.rel=clamp((S.eu.rel||50)-15,0,100);M().prem+=35;satG({rur:4,agr:3,imp:-4});return 'Vince il No con il '+p+'. La moneta unica perde un fondatore prima di nascere. I ministri tedeschi telefonano, senza sapere bene a chi.'}];
X['sgfr19922:0']=ref(.51,.04,maa[1],maa[0]);X['sgfr19922:1']=ref(.51,-.08,maa[1],maa[0]);
X['sgfr20002:0']=()=>{if(S.saga)S.saga.quin=1;else S.quin171=1;return 'Vince il Sì con il 73%, ma sono andati a votare tre francesi su dieci. Dal prossimo voto il Presidente resta cinque anni. Gli altri sette erano al mercato.'};
const legge=(k,t)=>()=>{S.elaw=k;S.elawPend=null;if(S.saga)S.saga.prop=k==='pr5'?1:0;logm('Nuova legge elettorale: '+ELAWS[k].name.toLowerCase()+'.');return t};
X['sgfr19850:0']=legge('pr5','Nei dipartimenti si compilano liste, non più collegi. L’opposizione parla di «imbroglio», e intanto prepara le sue. Un ministro contrario si dimette all’una di notte.');
X['sgfr19850:2']=()=>'I collegi si ridisegnano con forbici molto precise. Si passa da quattrocentonovantuno a cinquecentosettantasette deputati. In Aula bisogna stringersi.';
EV.forEach(e=>{const c={sgfr19850:()=>S.elaw==='tr2'&&capo('PSD'),sgfr19922:()=>!!intlIn('eu'),sgfr19830:()=>!isEuro(),sgfr19611:()=>!(S.regime&&S.regime!=='dem'),sgfr19691:()=>S.semi&&/Garonne|Gaulle/.test(S.semi.name),sgfr19623:()=>S.const&&S.const.head==='semi',sgfr20002:()=>S.const&&S.const.head==='semi',sgfr19820:()=>capo('PSD')||capo('PCF')||S.saga&&A.gov('PSD')>.02&&ingov('PSD')};if(c[e.id])e.se=c[e.id]});
FATTI.push(f('fr_tr2',1986,2,'colpo','Tornano i collegi','La proporzionale è durata una sola elezione. Il governo nuovo la cancella in tre mesi, con lo stesso inchiostro.',{piano:1,se:()=>S.elaw==='pr5'&&S.saga.prop===1&&!capo('PSD')&&!capo('FN'),non:'',fino:12,f:()=>{S.elaw='tr2';S.elawPend=null;S.saga.prop=0;logm('Nuova legge elettorale: '+ELAWS.tr2.name.toLowerCase()+'.')}}),
 f('fr_pompidou',1974,1,'colpo','La sedia vuota','Da mesi il viso del Presidente era gonfio e nessuno faceva domande. Un comunicato alle dieci di sera: è morto. Si vota per il successore tra un mese.',{se:()=>S.semi&&/Pompi/.test(S.semi.name),non:'',fino:0,f:()=>{if(S.const&&S.const.head==='semi')S.semiT=S.t+1}}));
A.add('FR',{nome:'Francia',da:1958,solo:1,
 cap:[['FR1958',-269],['FR2002',-95],['FR2007',-75],['FR2012',-55],['FR2017',-35],['FR2022',-15],['FR',0]],euro:1999,
 chi:{'FR2012:RR':'RR','FR2017:RP':'FN','FR2017:VU':'VER','FR2022:VU':'VER','FR:VU':'VER','FR2017:UD':'DLF','FR2022:UD':'DLF'},
 nom:{'FR2007:RR':{name:'Union de la Majorité'},'FR2012:RR':{name:'Union de la Majorité'},'FR2017:RP':{name:'Front Patriotique',color:'#1c2f5c'}},
 veti:{POU:['PCF','PSD','PSU'],FN:['*'],EXT:['*'],MNR:['*'],PSU:['RR','CNI','RI'],MRG:['RR','FN'],RI:['PCF','EXT'],CDM:['PCF','EXT'],UDF:['PCF','FN','EXT'],MPF:['PCF','PSD','VER'],MRC:['FN','EXT'],CPN:['VER','PCF'],DLF:['FRB','PCF'],UDI:['FRB','FN','RP'],REC:['FRB','PSD','GC','VER','REN'],VER:['FN','RP','REC']},
 gov0:{RR:.01},monB:MON135.ERA.FR1958,
 /* k = quanto valeva allora un euro di oggi, in franchi nuovi; PIL in miliardi di franchi */
 mon:[[-269,{k:.48,gdp:250}],[A.Q(1965),{k:.63,gdp:490}],[A.Q(1970),{k:.78,gdp:800}],[A.Q(1975),{k:1.2,gdp:1500}],[A.Q(1980),{k:2,gdp:2900}],[A.Q(1985),{k:3.2,gdp:4800}],[A.Q(1990),{k:3.75,gdp:6700}],[A.Q(1995),{k:4.2,gdp:7800}],[A.Q(2001),{k:4.6,gdp:9900}],[0,{k:6.55957,gdp:19350}]],
 econ:[[1963,{gpot:5.4,ustar:1.6,pit:3.8,rn:4}],[1970,{gpot:5,ustar:2.5,pit:5.5,rn:7}],[1976,{gpot:3.2,ustar:4.4,pit:9.8,rn:9.5}],[1982,{gpot:2.2,ustar:7.2,pit:11.5,rn:13}],[1988,{gpot:2.6,ustar:9,pit:3,rn:8.5}],[1995,{gpot:1.9,ustar:10,pit:1.8,rn:5.5}],[2000,{gpot:2.3,ustar:8.6,pit:1.6,rn:4}]],
 camere:[[1962,2,'FR1958#482'],[1966,3,'FR1958#487'],[1972,3,'FR1958#490'],[1977,3,'FR1958#491'],[1985,3,'FR2002']],
 voti:[[1958,3,{CNI:20,PCF:18.9,RR:18.6,PSD:15.5,RAD:11.8,MRP:11.6,POU:3}],[1962,3,{RR:32,PCF:21.8,PSD:12.5,MRP:9.1,CNI:7.7,RAD:7.8,RI:5.9,PSU:2.3,POU:.9}],[1967,0,{RR:32,RI:5.8,PCF:22.5,PSD:14.5,RAD:4.4,CDM:13,PSU:2.3}],
 [1968,1,{RR:38,RI:5.7,PCF:20,PSD:13,RAD:3.5,CDM:10.3,PSU:3.9}],[1973,0,{RR:26,RI:7.5,PCF:21.4,PSD:19,MRG:1.6,RAD:4,CDM:8.5,PSU:2,EXT:1.3,FN:.5}],[1978,0,{RR:22.6,UDF:23.5,PCF:20.6,PSD:22.6,MRG:2.1,EXT:3.3,PSU:1,VER:2.1,FN:.3}],
 [1981,1,{PSD:36,MRG:1.4,RR:20.8,UDF:19.2,PCF:16.2,EXT:1.3,PSU:.7,VER:1.1,FN:.2}],[1986,0,{PSD:31,MRG:.4,RR:23.5,UDF:17.5,PCF:9.8,FN:9.7,EXT:1.5,VER:1.2,PSU:.3}],[1988,1,{PSD:34.8,MRG:1.1,RR:19.2,UDF:18.5,PCF:11.3,FN:9.7,VER:.8,EXT:.4}],
 [1993,0,{RR:20.4,UDF:19.1,PSD:17.6,MRG:.9,FN:12.4,PCF:9.2,VER:7.6,EXT:1.8,CPN:.5}],[1997,1,{PSD:23.5,RR:15.7,FN:14.9,UDF:14.2,PCF:9.9,VER:6.8,EXT:2.5,MRG:1.4,MPF:2.4,MRC:1,CPN:.6}],
 [2002,1,{RR:33.3,PSD:24.1,FN:11.3,UDF:4.9,PCF:4.8,VER:4.5,CPN:1.7,MRG:1.5,EXT:2.5,MRC:1.2,MNR:1.1,MPF:.8}],[2007,1,{RR:39.5,PSD:24.7,MDC:7.6,UDF:7.6,FN:4.3,PCF:4.3,EXT:3.4,VER:3.3,MRG:1.3,MPF:1.2,CPN:.8,MNR:.4}],
 [2012,1,{PSD:29.4,RR:27.1,FN:13.6,FRB:6.9,PCF:6.9,VER:5.5,UDI:3.5,MDC:1.8,MRG:1.7,EXT:1,DLF:.6}],[2017,1,{REN:28.2,MDC:4.1,LRU:15.8,RR:15.8,FN:13.2,FRB:11,PSD:7.4,VER:4.3,GC:2.7,UDI:3,MRG:.5,DLF:1.2,EXT:.8}],
 [2022,1,{REN:20.8,MDC:2.5,HOR:2.5,FRB:12.5,PSD:5,VER:4.5,GC:3,RP:18.7,FN:18.7,LRU:11.3,REC:4.2,DLF:1.1,EXT:1.2}],[2024,1,{RP:29.3,FN:29.3,UD:4,FRB:10.5,PSD:8.5,VER:6,GC:2.5,REN:15,MDC:3,HOR:3.3,LRU:6.6,REC:.8,EXT:1.1,DLF:.4}],
 [2026,0,{RP:31,FN:31,UD:3,REN:14,PSD:12,FRB:12,LRU:8,VER:6,HOR:5,MDC:3.5,GC:2.5,REC:.8,EXT:.9,DLF:.4}]],
 spinta:{FN:()=>S.t<-168?.9:.72+Math.max(0,E().u-6)*.03+(S.unrest||0)*.004+Math.max(0,48-approval())*.006,PCF:()=>.85+(S.unrest||0)*.004,REN:()=>.8+Math.max(0,50-approval())*.01},
 debito:[[1960,28],[1965,22],[1973,20],[1980,21],[1985,31],[1990,35],[1995,56],[1999,60]],
 volti:[[1962,1,'RR','Georges Pompignan'],[1964,1,'PCF','Waldeck Rocher'],[1965,2,'RR','Charles de Garonne'],[1966,1,'RR','Georges Pompignan'],[1967,2,'PSU','Michel Roquard'],[1969,2,'PSD','Alain Savarin'],[1969,3,'RAD','Jean-Jacques Servan'],[1972,3,'PCF','Georges Marchand'],[1974,0,'RR','Jacques Chamberlan'],[1981,0,'PSD','François Mitteraud'],[1981,2,'PSD','Lionel Jospart'],[1988,1,'PSD','Pierre Mauroit'],[1988,2,'UDF','Valéry Giscourt'],[1992,0,'PSD','Laurent Fabiet'],[1993,1,'PSD','Michel Roquard'],[1993,3,'VER','Dominique Voyant'],[1994,0,'PCF','Robert Huet'],[1994,3,'RR','Alain Juppin'],[1995,3,'PSD','Lionel Jospart'],[1996,0,'UDF','François Léotin'],[1997,2,'RR','Philippe Séguy'],[1998,3,'UDF','François Bayrot'],[1999,3,'RR','Michèle Alliot'],[2002,3,'PSD','François Hollandais'],[2008,3,'PSD','Martine Aubrac'],[2011,0,'FN','Marine Le Penne'],[2012,3,'PSD','Harlem Désirat'],[2012,3,'RR','Jean-François Copin'],[2018,1,'PSD','Olivier Faurel'],[2019,3,'LRU','Christian Jacquard'],[2022,3,'RP','Jordan Bardel'],[2022,3,'LRU','Éric Cioran']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga della Francia','Il Presidente resta in carica sette anni fino al referendum del 2000, poi cinque. Il primo voto diretto è nel 1965. I collegi a doppio turno cambiano solo se nel 1985 i socialisti al governo scelgono la proporzionale: li salva, ma apre la porta alla destra radicale. I deputati sono 466 nel 1958 e 577 dal 1986. Il movimento del 2016 nasce solo se il governo piace poco o manca il lavoro.']]});
/* ---------- il Presidente: nel 1958 lo scelgono i notabili, dal 1965 tutti; sette anni, poi cinque ---------- */
const era=()=>S&&(S.cid==='FR1958'||S.saga&&S.saga.c==='FR');
const _ng=newGame;newGame=function(cid){const r=_ng.apply(this,arguments);if(cid==='FR1958'&&S&&S.semi){S.preFirst=false;S.semiT=A.Q(1965,3)}return r};
const _rs=runSemiPres;runSemiPres=function(){const r=_rs.apply(this,arguments);if(era()&&S.semiT===S.t+20&&S.t<0&&!(S.saga?S.saga.quin:S.quin171))S.semiT=S.t+28;return r};
/* se il partito del Presidente confluisce in un altro, il Presidente lo segue */
/* chi è già all'Eliseo parte avanti, e gli estremi al ballottaggio trovano un muro: più alto un tempo, più basso oggi */
const ESTR=['PCF','FRB','EXT','POU','FN','RP','REC'];
const _dv=directVote;directVote=function(two){if(!era())return _dv.apply(this,arguments);const u=S.semi&&S.P[S.semi.party],c0=u&&u.ch;if(u)u.ch=c0+1.4;let r;try{r=_dv.apply(this,arguments)}finally{if(u)u.ch=c0}
 if(!r.r2)return r;const [a,b]=Object.keys(r.r2),E=p=>ESTR.includes(A.conc(p)),x=E(a),y=E(b);if(x===y)return r;const e=x?a:b,o=x?b:a,far=CO().far||[],
  s=Math.min((far.includes(e)?0:.08)+(e===S.me?0:S.t<-60?.08:S.t<-30?.03:0),Math.max(0,r.r2[e]-.05));r.r2[e]-=s;r.r2[o]+=s;r.win=r.r2[a]>=r.r2[b]?a:b;r.cl=[r.win];return r};
const _mp=mergeParties;mergeParties=function(a,b){const io=S&&S.semi&&S.semi.party===b,r=_mp.apply(this,arguments);if(io&&!S.plist.includes(b))S.semi.party=a;return r};
const _eq=endQuarter;endQuarter=function(){if(S&&S.saga&&S.semi&&!S.plist.includes(S.semi.party))S.semi.party=(S.gov&&S.gov.pm)||S.plist[0];return _eq.apply(this,arguments)};
})();
