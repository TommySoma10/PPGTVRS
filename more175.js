/* ===== v170: la storia lunga della Grecia, 1974–oggi =====
   Percentuali elettorali: Wikipedia (en), raccolte il 25/12/2026; date dei partiti principali confrontate con le schede di Wikipedia il 26/12/2026; le altre e i fatti d’epoca a memoria. Nomi e volti di fantasia; quelli veri nell'Excel («GRLUNGA» e capitoli).
   PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>L(k)?A.quota(L(k)):0,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100),hit=(k,m)=>{const p=L(k);if(p)A.metti(p,A.quota(p)*m)};
const crisi=()=>E().debt>112||E().u>15;
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const legge=(a,b)=>()=>{if(!a||a.includes(S.elaw)){S.elaw=b;S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS[b].name.toLowerCase()+'.')}};
const FATTI=[
 f('gr_edik',1976,0,'cambia','Il centro si dà un nome più lungo','Il partito del 1964 e i giovani del 1974 si fondono sulla carta. Nelle sezioni ognuno tiene le sue chiavi.',{p:'EK',n:'EK',o:{name:'Enosi Dimokratikou Chorou',leader:'Georgios Mavridis',fam:'Centristi',color:'#e0912f',pos:[0,-2,-5],sg:'EDIK'},piano:1}),
 f('gr_kes',1977,2,'scinde','Mosca e Roma','Sotto lo stesso tetto convivevano due partiti comunisti: uno guarda a Mosca, l’altro agli italiani. La lista unita era un modo per non salutarsi.',{p:'KK',n:'KES',da:{KK:.22},o:{name:'Evrokommounistiki Aristera',leader:'Babis Drakos',fam:'Eurocomunisti',color:'#d2694a',pos:[-6,-6,-3],sg:'KKE int.'},f:()=>{const p=L('KK'),r=A.refC('GR2012','KK');if(p&&r){S.P[p].name=r.name;S.P[p].fam=r.fam;if(p!==S.me)S.P[p].leader='Charilaos Florinis'}}}),
 f('gr_ep',1977,2,'cambia','La destra che rimpiange','Monarchici, amici dei colonnelli e proprietari delusi: chi pensa che il premier sia diventato di sinistra adesso ha un indirizzo.',{p:'EDE',n:'EDE',o:{name:'Ethniki Symparataxi',leader:'Stefanos Stefanis',fam:'Destra nostalgica',color:'#4a4a68',pos:[5,9,8],sg:'EP'},guad:3,si:'Aprire a tutta la vecchia destra',no2:'Restare in pochi',piano:1,f:()=>{const p=L('EDE');if(p&&p!==S.me)A.metti(p,Math.max(A.quota(p),.055))}}),
 f('gr_ep81',1981,1,'muore','La destra chiude i ranghi','Il partito dei socialisti può vincere: i nostalgici si ripresentano alla porta del centrodestra, cappello in mano.',{p:'EDE',verso:{ND:.8},piano:1}),
 f('gr_edik81',1981,1,'muore','Il centro sparisce in mezzo','Dodici per cento, poi mezzo punto. I suoi deputati sono andati un po’ di qua e un po’ di là, soprattutto di là.',{p:'EK',verso:{PA:.6,ND:.3},se:()=>q('EK')<.15,non:'Il centro ha ancora voti: resta in mezzo, e ci sta comodo.',fino:4}),
 f('gr_diana',1985,2,'scinde','Il secondo della fila','Ha perso il congresso contro un uomo più alto, più ricco e con più nemici. Se ne va con dieci deputati.',{p:'ND',n:'DIA',da:{ND:.025},o:{name:'Dimokratiki Ananeosi',leader:'Kostis Stefanidis',fam:'Centrodestra scissionista',color:'#5f86a8',pos:[3,3,2],sg:'DIANA'},v:1,piano:1}),
 f('gr_syn',1989,0,'fonde','I due comunismi si ritrovano','Quarant’anni di guerra civile, scissioni e confino. Ora una lista sola: a Mosca c’è uno che parla di trasparenza, ad Atene uno scandalo che può far cadere tutto.',{a:'KK',b:'KES',n:'SYN',o:{name:'Synergasia tis Aristeras',leader:'Charilaos Florinis',fam:'Sinistra unita',color:'#c1272d',pos:[-7,-4,1],sg:'SYN'},tieni:1,altro:()=>{const p=L('KES');if(p)S.saga.al[p]='SYN'}}),
 f('gr_legge89',1989,0,'colpo','Una legge elettorale per non far vincere nessuno','Il governo sa di perdere. Cambia la legge: seggi quasi uguali ai voti, così chi arriva primo non basta a se stesso.',{piano:1,se:()=>S.elaw==='grr'&&!capo('ND'),non:'',fino:2,f:legge(['grr'],'gr89')}),
 f('gr_legge90',1990,3,'colpo','Torna la legge di prima','Tre elezioni in dieci mesi sono bastate. Il primo partito torna ad avere più seggi che voti.',{piano:1,se:()=>S.elaw==='gr89',non:'',fino:8,f:legge(['gr89'],'grr')}),
 f('gr_kk91',1991,1,'scinde','Al congresso si contano','Il Muro è caduto e una metà vuole parlarne. L’altra metà vince per pochi voti e se ne torna nella vecchia casa, con le vecchie bandiere.',{p:'SYN',n:'KK',da:{SYN:.58},ref:'GR2012:KK',se:()=>S.saga.f.gr_syn===1,non:'',v:4.6}),
 f('gr_anoixi',1993,2,'scinde','Un ministro degli Esteri di quarantadue anni','Non accetta che il Paese vicino si chiami Macedonia e fa cadere il suo stesso governo per una parola.',{p:'ND',n:'POA',da:{ND:.11},o:{name:'Politiki Avgi',leader:'Antonis Samarakis',fam:'Destra nazionale',color:'#2f7ea8',pos:[3,5,7],sg:'POLAN'},casa:1}),
 f('gr_diana94',1994,1,'muore','Un partito, un uomo','Il secondo della fila non ha più una fila. L’anno dopo lo eleggono Presidente della Repubblica.',{p:'DIA',verso:{ND:.8},piano:1}),
 f('gr_dikki',1995,3,'scinde','L’amico dei contadini','Da ministro apriva i cordoni della borsa, da deputato vota contro ogni taglio. Il partito gli sta stretto: ne fa uno suo.',{p:'PA',n:'DIK',da:{PA:.09},o:{name:'Dimokratiki Kinisi Laou',leader:'Dimitris Tsovalis',fam:'Socialisti di protesta',color:'#8a3fa0',pos:[-7,1,5],sg:'DIKKI'},v:3.5,piano:1}),
 f('gr_laos',2000,2,'scinde','La televendita diventa partito','Espulso dal centrodestra, ha una televisione tutta sua dove vende libri sugli antichi Greci e idee sugli stranieri.',{p:'ND',n:'LAO',da:{ND:.02},o:{name:'Orthodoxos Synagermos',leader:'Georgios Karatzis',fam:'Destra ortodossa e nazionalista',color:'#1d3f7a',pos:[2,8,8],sg:'LAOS'},v:1.2,casa:1}),
 f('gr_anoixi04',2004,0,'muore','Il figliol prodigo','Undici anni fuori e tre congressi. Il ministro che fece cadere il governo rientra, e nessuno gli chiede scusa.',{p:'POA',verso:{ND:.8},piano:1}),
 f('gr_dikki04',2004,1,'muore','L’amico dei contadini si ritira','I contadini hanno votato per qualcun altro.',{p:'DIK',verso:{SYN:.35,SY:.35,PA:.3,KK:.2},piano:1}),
 f('gr_syriza',2004,0,'cambia','Una coalizione di dodici sigle','Ecologisti, trotzkisti, ex comunisti e un paio di professori. Non arrivano al quattro per cento e discutono come se fossero al governo.',{p:'SYN',n:'SY',ref:'GR2012:SY',o:{leader:'Alekos Alvanidis'},si:'Aprire a tutta la sinistra radicale',no2:'Restare un partito moderato'}),
 f('gr_legge05',2008,0,'colpo','Cinquanta seggi al primo','La legge elettorale adesso è semplice: proporzionale per tutti, più un premio fisso a chi arriva davanti.',{piano:1,se:()=>S.elaw==='grr',non:'',fino:20,f:legge(['grr'],'gr50')}),
 f('gr_dimar',2010,1,'scinde','Quelli che non vogliono urlare','Un avvocato gentile lascia il partito con quattro deputati. Vuole una sinistra che si possa invitare a cena.',{p:'SY',n:'DIM',da:{SY:.28},ref:'GR2012:KA',v:2}),
 f('gr_anel',2012,0,'scinde','Il No dentro il centrodestra','Il partito ha votato il secondo piano di tagli. Ventuno deputati no: sono fuori prima di cena, e uno di loro ha già una pagina con centomila iscritti.',{p:'ND',n:'EE',da:{ND:.2},ref:'GR2015:EE',o:{leader:'Panos Kamenakis'},v:7,casa:1,se:crisi,non:'Senza piani di salvataggio da votare, il centrodestra non ha su che cosa spezzarsi.',fino:4}),
 f('gr_alba',2012,1,'nasce','Il braccio teso','Per vent’anni sono stati una rivista e qualche aggressione. Ora distribuiscono pacchi di cibo «solo per Greci» e il sette per cento li vota.',{n:'EF',ref:'GR2015:EF',o:{leader:'Nikos Michelakis'},da:{ND:.06,LAO:.45,PA:.04},v:6,mp:0,se:crisi,non:'Senza la grande miseria i nostalgici del braccio teso restano una rivista.',fino:6}),
 f('gr_laos12',2012,2,'muore','Chi ha votato i tagli','Il partito della televendita era entrato nel governo dei tecnici. Tre mesi dopo i suoi elettori avevano già trovato qualcuno che urlava di più.',{p:'LAO',verso:{ND:.45,EF:.3},se:()=>q('LAO')<.05||S.saga.f.gr_alba===1,non:'La destra ortodossa ha ancora il suo pubblico.',fino:3}),
 f('gr_potami',2014,0,'nasce','Uno zaino in spalla','Un giornalista che girava il Paese con lo zaino fonda un partito in tre mesi. Il programma arriva dopo.',{n:'NR',ref:'GR2015:NR',da:{PA:.12,DIM:.4,ND:.04},v:5,casa:1}),
 f('gr_dimar15',2015,0,'muore','La sinistra gentile esce di scena','Era entrata al governo per moderarlo. È uscita con mezzo punto.',{p:'DIM',verso:{PA:.4,SY:.4},piano:1}),
 f('gr_zoi',2016,1,'nasce','La presidente che non dava la parola','Guidava il Parlamento nella notte dell’accordo coi creditori, e fece durare la seduta fino all’alba. Ora ha un partito, e la parola è sempre sua.',{n:'PL',ref:'GR:PL',da:{SY:.05},v:1.3,piano:1}),
 f('gr_soluzione',2016,1,'nasce','Le lettere di Gesù','Vende in televisione pomate miracolose e manoscritti autografi di Cristo. Ha fondato un partito, e i sondaggisti ridono. Per ora.',{n:'EL',ref:'GR:EL',da:{EF:.1,ND:.02},v:1.2,piano:1}),
 f('gr_mera',2018,0,'nasce','Il ministro in motocicletta','Per cinque mesi ha trattato con l’Europa a colpi di teoria dei giochi. L’Europa giocava ad altro. Adesso ha un partito in nove lingue.',{n:'MER',o:{name:'Evropaiki Anypakoi',leader:'Giannis Varoulis',fam:'Sinistra europea radicale',color:'#e4572e',pos:[-8,-6,-1],sg:'MeRA25'},da:{SY:.07},v:2.6,casa:1}),
 f('gr_anel19',2019,1,'muore','Alleati per caso','Erano al governo con la sinistra radicale perché dicevano no alle stesse cose. Poi i sì sono arrivati, e gli elettori se ne sono andati.',{p:'EE',verso:{ND:.35,EL:.35},piano:1}),
 f('gr_potami19',2019,1,'muore','Il fiume è andato in secca','Il giornalista toglie lo zaino e torna alla televisione.',{p:'NR',verso:{ND:.5,PA:.35},piano:1}),
 f('gr_alba20',2020,3,'muore','Un’organizzazione criminale','Cinque anni di processo per l’omicidio di un musicista. Fuori dal tribunale la madre alza le braccia: «Ce l’hai fatta, figlio mio». I capi vanno in carcere.',{p:'EF',verso:{EL:.45,ND:.15}}),
 f('gr_legge20',2020,0,'colpo','Il premio cambia forma','Chi arriva primo avrà un premio che cresce con i voti: venti seggi a chi supera il venticinque per cento, fino a cinquanta.',{piano:1,se:()=>S.elaw==='gr50',non:'',fino:12,f:legge(['gr50'],'grb')}),
 f('gr_niki',2023,1,'nasce','Gli uomini dei monasteri','Nessun sondaggio li aveva visti. Un maestro di scuola, molte parrocchie del Nord e un gruppo di telefonate.',{n:'NI',ref:'GR:NI',da:{ND:.02,EL:.12},v:3,piano:1}),
 f('gr_nea',2023,3,'scinde','Il capo venuto da Miami','Un armatore di trentacinque anni, sconosciuto fino ad agosto, ha vinto il congresso con un video. Undici deputati prendono la porta.',{p:'SY',n:'NL',da:{SY:.14},ref:'GR:NL',v:2.2}),
 f('gr_foni',2024,0,'nasce','La voce più alta','Espulsa dal centrodestra per quello che scriveva. Adesso lo scrive su manifesti di sei metri.',{n:'FL',ref:'GR:FL',da:{ND:.04,EL:.08},v:3,casa:1}),
 f('gr_mera25',2025,3,'muore','La motocicletta resta in garage','Fuori dal Parlamento da due elezioni, il partito in nove lingue non ne trova più una per parlare agli elettori.',{p:'MER',verso:{PL:.4,SY:.2,NL:.2},piano:1}),
 f('gr_tempi',2025,3,'nasce','Le madri di Tempi','Cinquantasette morti in uno scontro tra treni, quasi tutti studenti, e un processo che non cominciava. Una madre medico ha riempito le piazze. Ora qualcuno vuole farne una lista.',{n:'KA',ref:'GR:KA',da:{ND:.08,SY:.12,PL:.25,PA:.08,EL:.1},v:9,casa:1}),
 f('gr_ritorno',2025,3,'scinde','Il ritorno in camicia bianca','L’uomo del referendum ha scritto le sue memorie, poi ha lasciato il seggio. Un partito nuovo, una faccia che tutti conoscono.',{p:'SY',n:'TS',da:{SY:.62},ref:'GR:TS',v:13})];
/* ---------- fatti d'epoca ---------- */
const X={};
const EV=A.leggi('sggr',`@1974|3|gov|Il re o la Repubblica|Il re è a Londra e registra un messaggio per la televisione. Tre settimane dopo le elezioni si vota: tornare indietro o voltare pagina. Il premier, che un tempo era il suo uomo, non dice niente.|011
-In campagna per la Repubblica|4||stu+5 cet+3 lav+3 rur-3|.
-Restare neutrali|1||cet+1|.
-In campagna per il re|-5|ur+4|rur+5 pen+2 stu-7 lav-4|.
@1975|2|gov|I colonnelli alla sbarra|Gli uomini che hanno governato sette anni con i carri armati siedono in un’aula di Atene. La sentenza è scontata, la pena no: per alto tradimento c’è il plotone.|000
-Condanna a morte, commutata in ergastolo|5|mi-3 pul+.08|cet+4 stu+2 rur-1|«Quando diciamo ergastolo, intendiamo ergastolo», dice il premier. Uno di loro morirà in cella trentacinque anni dopo.
-Eseguire la sentenza|-2|mi-14 eu-6|stu+4 lav+3 rur-6|L’Europa a cui avete chiesto di entrare inorridisce. Le caserme prendono appunti.
-Pene leggere, per voltare pagina|-6|mi+8 ur+8 pul-.1|rur+4 stu-9 cet-3|Gli studenti del Politecnico tornano davanti ai cancelli, con i nomi dei morti.
@1976|1|soc|La lingua che si parla|Per un secolo e mezzo i documenti, i giornali e i libri di scuola sono stati scritti in un greco che nessuno usa per chiedere il pane. I colonnelli lo adoravano.|000
-Il greco di tutti, a scuola e negli uffici|5|gp+.04|stu+5 pre+4 gio+3 pen-1|I bambini capiscono il primo rigo del libro. I professori devono rifare gli appunti.
-A scuola sì, negli uffici no|1||stu+2 dip+1|Per pagare una multa serve ancora il dizionario.
-Lasciare la lingua dei padri|-3||pen+3 rur+3 stu-5|I padri, in casa, parlavano come tutti.
@1978|2|soc|Salonicco trema|Una scossa di sera, in giugno: un palazzo di otto piani crolla nel centro della seconda città. Quarantacinque morti, e un milione di persone che dorme in macchina.|001
-Controllare ogni edificio|4|t.3x8|cet+4 pre+2 imp-1|Bollini verdi, gialli e rossi sui portoni. La prima mappa del genere al mondo.
-Prestiti per ricostruire|2|t.35x6|cet+3 imp+3|Si ricostruisce in fretta, un piano più alto di prima.
-Tende e pazienza|-4|t.1x3 ur+4|pre-4 cet-3|L’estate aiuta. Poi viene ottobre.
@1980|3|est|Tornare nel comando militare|Nel 1974, dopo Cipro, il Paese uscì dal comando della NATO sbattendo la porta. Senza la Turchia non si rientra, e la Turchia, per una volta, ha detto di sì.|120
-Rientrare|0|us+9 mi+7 ur+4|imp+2 rur+2 stu-5 lav-3|Firma un generale turco appena salito al potere con un golpe. La democrazia ha compagni di viaggio strani.
-Restare fuori|2|us-9 mi-6|stu+4 lav+3 rur-1|«Fuori», ripete la piazza. Le basi americane, che nessuno nomina, restano dentro.
-Rientrare in cambio di garanzie sull’Egeo|1|us+4 mi+3|cet+2 rur+1|Una lettera di tre pagine. Le parti importanti sono ambigue nelle due lingue.
@1981|3|gov|«Cambiamento»|Per la prima volta potrebbe governare chi nella guerra civile stava con i perdenti. Ci sono ancora migliaia di vecchi partigiani che non possono tornare dal Paese dove sono scappati nel 1949.|012
-Farli tornare e riconoscere la Resistenza|5|ur-4 cost+.03|lav+5 stu+4 pen+2 rur-3|Alla stazione arrivano uomini di sessant’anni con la valigia di quando ne avevano ventotto.
-Caso per caso|0||cet+1 stu-1|Un modulo in tre copie, con la domanda: motivo dell’espatrio.
-Il passato non si tocca|-3|ur+5 mi+3|rur+4 lav-5 stu-4|Un altro Natale a Tashkent.
@1983|2|soc|Un ospedale in ogni città|Chi vive su un’isola, per un’appendicite, spera nel mare calmo. I medici bravi stanno ad Atene, nelle cliniche private. Si propone un servizio sanitario di Stato.|001
-Un servizio nazionale, medici a tempo pieno|7|cost+.45 gp+.04|pre+6 pen+5 agr+4 imp-3|Ambulatori nei paesi, elicotteri sulle isole. La bustina col contante per il chirurgo, però, sopravvive a ogni riforma.
-Più fondi alle casse mutue|2|cost+.2|lav+2 pen+3|Le casse sono centinaia. I ferrovieri si curano benissimo.
-Costa troppo|-5||imp+3 pre-6 agr-4|Il traghetto delle sei resta l’ambulanza dell’Egeo.
@1985|3|eco|Dopo la festa|Dieci giorni dopo aver promesso «giorni ancora migliori» il ministro delle Finanze ha aperto i conti: deficit doppio, dracma in caduta, Bruxelles che presta solo a condizioni.|000
-Stretta: salari fermi e svalutazione|-6|cost-.4 shock+1.5 dem-1 prem-50 gp+.08 ur+8|lav-8 imp+4 pen-2|Metà dei sindacati lascia il partito. Il professore delle Finanze durerà due anni, poi gli toglieranno la sedia da sotto.
-Una correzione leggera|-2|cost-.15 dem-.3 prem+15|lav-2 cet-1|Le cifre migliorano, soprattutto quelle mandate a Bruxelles.
-I giorni migliori continuano|4|cost+.35 dem+.8 prem+60 shock+1.5|lav+4 dip+5 imp-4|Trentamila assunzioni negli uffici pubblici. Qualcuno, un giorno, dovrà pagarle: è scritto in piccolo.
@1987|0|est|Una nave cerca petrolio|La nave turca da ricerca è uscita dai Dardanelli scortata. Le flotte sono in mare, i riservisti ascoltano la radio. Basta che un capitano sbagli a leggere una carta.|000
-Flotta schierata e una telefonata|5|mi+7|rur+4 cet+3 pen+2|Per due notti l’Egeo trattiene il fiato. Poi le navi rientrano e i due premier si danno appuntamento sulla neve, in Svizzera.
-Chiudere la base americana finché dura|2|us-10 mi+4|stu+3 lav+3 rur+2|A Washington si svegliano prima. La nave rientra.
-Portare le carte al tribunale dell’Aia|-1|eu+3 mi-4|cet+1 rur-5|Giusto e lentissimo. I giornali vi chiamano «avvocati».
@1988|3|scan|Pannolini pieni di banconote|Un banchiere di trentaquattro anni, con squadra di calcio e giornali, ha svuotato la sua banca di duecento milioni di dollari. Dice che parte dei contanti viaggiava in scatole di pannolini, verso ministri.|100
-Carte ai giudici, chiunque ci sia dentro|2|pul+.18 ch-.06|cet+5 stu+4 dip-1|Finisce in tribunale anche un ex premier. Verrà assolto per un voto, sette a sei.
-«Un complotto americano»|-5|ch-.15 pul-.12 us-6|cet-5 lav+1 stu-3|Il banchiere, intanto, è scappato proprio in America. La teoria ne soffre.
-Una commissione d’inchiesta|0|pul+.05|cet+1|Interroga centoventi testimoni. I pannolini non si trovano.
@1992|0|est|Il nome del vicino|La Jugoslavia non c’è più e a Nord è nato uno Stato che vuole chiamarsi Macedonia, come la nostra regione. A Salonicco un milione di persone è sceso in piazza con le bandiere.|110
-Nessun nome che contenga «Macedonia»|4|eu-7 ur-3|rur+7 cet+3 imp-1 stu-1|Applausi in patria e porte chiuse fuori. Il vicino userà quel nome comunque, per ventisette anni.
-Un nome composto|-4|eu+7 ur+7|rur-7 cet-1 imp+3|«Traditori», scrivono sui muri. Nel 2019 si firmerà più o meno lo stesso foglio.
-Embargo|1|eu-12 dem-.3|rur+5 imp-5|Camion fermi al confine. Bruxelles vi porta in tribunale, i contrabbandieri vi portano nel cuore.
@1996|0|est|Due isolotti e alcune capre|Una nave turca si è incagliata su due scogli disabitati. Un sindaco ci ha piantato la bandiera, dei giornalisti turchi l’hanno cambiata. Ora ci sono le due flotte, è notte e un nostro elicottero è caduto.|001
-Via le navi, via le bandiere|-3|us+5 mi-6 ur+2|cet+2 rur-6 imp+2|Tre aviatori morti e nessuna guerra. In Aula ringraziate gli americani, e vi fischiano.
-Restare sugli scogli|0|us-7 mi+6 dem-.5 prem+40|rur+6 cet-3 imp-4|Quarantotto ore di dita sul grilletto. Alla fine se ne vanno insieme, e nessuno ricorda chi per primo.
-Chiedere un arbitrato|1|eu+4 mi-2|cet+2 rur-3|L’Aia riceve un altro fascicolo sull’Egeo. Hanno uno scaffale apposta.
@1999|2|est|Due terremoti|In agosto è crollata Izmit e i primi soccorritori stranieri erano greci. In settembre ha tremato Atene e un turco si è calato tra le macerie. Per la prima volta in un secolo si potrebbe non odiarsi.|000
-Togliere il veto alla Turchia in Europa|3|eu+9 cost-.05 mi-2|cet+4 stu+4 imp+4 rur-3|Un ministro turco e uno greco ballano su una spiaggia. I nazionalisti dei due Paesi guardano la stessa fotografia, ugualmente disgustati.
-Aiuti sì, politica no|1|eu+1|cet+2 rur+1|I soccorritori si scrivono ancora per Natale.
-Prima si parla di Cipro|-1|eu-5|rur+4 stu-2|Si parla di Cipro, come nel 1974.
@1999|3|eco|La Borsa nei villaggi|Nei caffè di montagna si commentano i listini: l’indice è cresciuto di sette volte in tre anni. Contadini hanno venduto il trattore. Un ministro ha detto che salirà ancora.|101
-Raffreddare, e controllare i truffatori|-1|dem-.4 pul+.06 gp+.03|imp-3 cet-1|L’indice scende di un terzo. Chi ha perso poco vi odia, non sapendo quanto poteva perdere.
-Dire che va tutto bene|2|dem+.5 pul-.08|imp+3 cet+1|Regge fino alle elezioni. Poi un milione e mezzo di piccoli azionisti impara la parola «liquidazione».
-Non è affare del governo|-2|dem+.1|cet-3|La bolla scoppia da sola, educatamente, dopo le feste.
@2001|1|soc|La riforma che durò dieci giorni|Tra dieci anni i contributi non basteranno a pagare le pensioni. Un ministro onesto lo ha scritto in un disegno di legge. In piazza ci sono mezzo milione di persone.|110
-Farla lo stesso|-7|cost-.4 gp+.05 ur+13 prem-10|pen-8 lav-7 dip-5 imp+4 gio+1|Passa con le finestre chiuse per i gas. Tra dieci anni molti la rimpiangeranno, ma non lo diranno a voi.
-Ritirarla|2|ur-6 prem+8|pen+3 lav+3 imp-3|Il ministro raccoglie i fogli. Il problema, invece, resta sul tavolo.
-Una versione piccola|0|cost-.1 ur+2|pen-1 imp+1|Tocca chi andrà in pensione nel 2030, cioè chi non sta ascoltando.
@2002|2|sic|La bomba in mano|Per ventisette anni un gruppo ha ucciso ministri, industriali e diplomatici senza lasciare un’impronta. Ieri sera, al Pireo, una bomba è scoppiata in mano a un pittore di icone. Sta parlando.|000
-Processo regolare, in un’aula aperta|6|us+6 pul+.05|cet+5 rur+3 stu+1|Il capo aspettava la polizia sull’isola di Leipsoi, in salotto. Nel covo c’erano le bandiere e l’elenco di tutti i conti pagati.
-Tribunale speciale|1|us+8|rur+4 stu-4|In fretta, dietro un vetro. Gli avvocati ne parlano ancora.
-Vantarsene in televisione ogni sera|-1|ch+.05|cet-1 rur+1|Era un incidente, lo sanno tutti. Ma siete voi quelli con il microfono.
@2004|1|eco|I Giochi tornano a casa|Mancano due mesi e il tetto dello stadio non c’è ancora. Il conto è già il doppio del previsto. Il Comitato olimpico chiama ogni mattina.|000
-Finire tutto, a ogni costo|5|t1.4x4 gp+.03 dem+.4|cet+5 imp+4 gio+3|La vernice si asciuga durante la cerimonia. È bellissima. Vent’anni dopo nella piscina olimpica nuoteranno le rane.
-Finire, con impianti da smontare|3|t.8x4 dem+.3|cet+3 stu+2 imp-1|Tribune di legno e tubi. Meno maestose, ma nessuna rana.
-Controlli sugli appalti|-1|t.9x4 pul+.12|cet+1 imp-4|Si arriva con un giorno di ritardo sulla scherma. I giudici arrivano con dieci anni di ritardo sugli appalti.
@2007|2|soc|Il Peloponneso in fiamme|Sessanta incendi in un giorno. Il fuoco è arrivato agli ulivi di Olimpia, a venti metri dal museo. I morti sono più di sessanta. Mancano tre settimane al voto.|110
-Tremila euro in mano a chi ha perso tutto|2|t.35x3|rur+4 agr+5 cet-2 stu-2|Basta un’autodichiarazione, allo sportello di una banca. Tornano a chiederli anche persone che abitano in città.
-Una guardia forestale vera|4|cost+.06|stu+4 rur+2 cet+2|Un corpo unico, mappe, vedette. Servirà la prossima volta, che non è lontana.
-«È una guerra asimmetrica»|-6|ch-.1|cet-4 stu-5 rur-2|Un ministro parla di nemici invisibili. Molti sospettano le discariche.
@2008|3|sic|Un ragazzo di quindici anni|Sabato sera, quartiere di Exarchia: un poliziotto ha sparato ad Alexis, che beveva una bibita con gli amici. Dopo un’ora bruciano i cassonetti, dopo due giorni l’albero di Natale davanti al Parlamento.|000
-Agente in carcere e scuse in televisione|3|ur-6|stu+5 gio+5 cet+2 rur-2|Prenderà l’ergastolo. Gli studenti restano in strada tre settimane, ma i negozi riaprono.
-Polizia ovunque|-5|ur+13|rur+3 imp+1 stu-8 gio-8|Finiscono i lacrimogeni: se ne ordinano altri in Israele. Una generazione si dà appuntamento.
-Difendere le vetrine e aspettare|-3|ur+5 dem-.3|imp-3 cet-3 gio-3|Brucia l’albero di Natale. Il giorno dopo lo ripiantano, con la polizia intorno.
@2009|3|eco|Il numero vero|Il nuovo ministro delle Finanze ha aperto i cassetti: il deficit non è il sei per cento, come sta scritto a Bruxelles. È il doppio, e forse di più. Bisogna dirlo a qualcuno.|002
-Dirlo a tutti, subito|-2|prem+110 eu-4 pul+.12|cet+1 imp-3|In sala, a Lussemburgo, nessuno parla per un minuto. Poi parlano i mercati. Almeno il numero, adesso, è quello.
-Dirlo piano, un pezzo alla volta|-4|prem+150 eu-10|cet-3 imp-4|Tre correzioni in cinque mesi: ogni volta che dite una cifra ne aspettano una peggiore.
-Continuare con i numeri vecchi|-6|prem+60 eu-18 pul-.2|cet-4 stu-3|Dura fino a gennaio. A Bruxelles nasce una battuta: esistono le bugie, le grandi bugie e le statistiche greche.`,X);
/* 8 dicembre 1974: 69,2% per la Repubblica */
const rep=k=>()=>{const y=clamp(.692+k+gauss()*.02,.4,.85);logm('Referendum: Repubblica '+pct(y)+', monarchia '+pct(1-y)+'.');if(k)ch(S.gov.pm,(k>0)===(y>.5)?.08:-.15);if(y>.5){if(S.saga)S.saga.rep=1;return 'La Repubblica vince con il '+pct(y)+'. «Un cancro è stato rimosso», mormora il premier. Il re, da Londra, augura buona fortuna e chiede dei suoi mobili.'}if(S.saga)S.saga.rep=0;U(8);return 'Vince il re, con il '+pct(1-y)+'. Torna con la famiglia e un discorso già scritto. Nelle università si ricomincia a occupare.'};
X['sggr19743:0']=rep(.03);X['sggr19743:1']=rep(0);X['sggr19743:2']=rep(-.1);
EV.forEach(e=>{if(e.id==='sggr20093')e.se=()=>E().debt>95});
A.add('GR',{nome:'Grecia',da:1974,solo:1,
 cap:[['GR1974',-205],['GR2012',-54],['GR2015',-44],['GR',0]],euro:2001,
 chi:{'GR2012:EL':'-','GR2012:FL':'-','GR2012:KA':'DIM','GR2015:AA':'-'},nom:{'GR2012:KA':{name:'Metarrythmistiki Aristera',color:'#a0558f'},'GR2015:EE':{leader:'Panos Kamenakis'}},
 veti:{EF:['*'],EDE:['PA','KK','KES'],LAO:['KK','SY','SYN'],SYN:['EDE'],EE:['PA','KK','EF'],MER:['ND','EL','EF']},
 gov0:{ND:.02},monB:MON135.ERA.GR1974,
 /* k = quanto valeva allora un euro di oggi, in dracme; PIL in miliardi di dracme */
 mon:[[-205,{k:6.7,gdp:600}],[A.Q(1980),{k:15,gdp:2000}],[A.Q(1985),{k:37,gdp:5500}],[A.Q(1990),{k:85,gdp:14000}],[A.Q(1995),{k:150,gdp:29000}],[A.Q(2001),{k:220,gdp:50000}],[0,{k:340.75,gdp:83000}]],
 econ:[[1979,{gpot:3.2,ustar:3,pit:15,rn:14}],[1985,{gpot:1.4,ustar:7,pit:17,rn:17}],[1992,{gpot:1.6,ustar:8.2,pit:13,rn:17}],[1999,{gpot:3.4,ustar:10.8,pit:4,rn:7}],[2004,{gpot:3.4,ustar:10,pit:3,rn:3}],[2009,{gpot:0,ustar:10.5,pit:2.5,rn:2.5}]],
 voti:[[1974,3,{ND:54.4,EK:20.4,PA:13.6,KK:9.5,EDE:1.1}],[1977,3,{ND:41.8,PA:25.3,EK:12,KK:9.4,EDE:6.8,KES:2.7}],[1981,3,{PA:48.1,ND:35.9,KK:10.9,KES:1.4,EK:.5,EDE:1.7}],[1985,1,{PA:45.8,ND:40.8,KK:9.9,KES:1.8,DIA:.8}],
 [1989,1,{ND:44.3,PA:39.1,SYN:13.1,KK:10.5,KES:2.6,DIA:1}],[1990,1,{ND:46.9,PA:38.6,SYN:10.3,DIA:.7}],[1993,3,{PA:46.9,ND:39.3,POA:4.9,KK:4.5,SYN:2.9}],[1996,2,{PA:41.5,ND:38.1,KK:5.6,SYN:5.1,DIK:4.4,POA:2.9}],
 [2000,1,{PA:43.8,ND:42.7,KK:5.5,SYN:3.2,DIK:2.7,LAO:.8,POA:.5}],[2004,0,{ND:45.4,PA:40.6,KK:5.9,SYN:3.3,SY:3.3,LAO:2.2,DIK:1.8}],[2007,2,{ND:41.8,PA:38.1,KK:8.2,SY:5,LAO:3.8}],[2009,3,{PA:43.9,ND:33.5,KK:7.5,LAO:5.6,SY:4.6,EF:.3}],
 [2012,1,{ND:29.7,SY:26.9,PA:12.3,EE:7.5,EF:6.9,DIM:6.3,KK:4.5,LAO:1.6}],[2015,0,{SY:36.3,ND:27.8,EF:6.3,NR:6.1,KK:5.5,EE:4.8,PA:4.7,DIM:.5}],[2015,2,{SY:35.5,ND:28.1,EF:7,PA:6.3,KK:5.6,NR:4.1,EE:3.7}],
 [2019,2,{ND:39.9,SY:31.5,PA:8.1,KK:5.3,EL:3.7,MER:3.4,EF:2.9,PL:1.5}],[2023,1,{ND:40.6,SY:17.8,PA:11.8,KK:7.7,EL:4.4,NI:3.7,PL:3.2,MER:2.5}],[2024,1,{ND:28.3,SY:14.9,PA:12.8,EL:9.3,KK:9.3,NI:4.4,PL:3.4,FL:3,NL:2.5,MER:2.5}],
 [2026,0,{ND:28,TS:15,PA:10,KA:9,EL:8,KK:7,PL:6,SY:3,FL:3,NI:2.5,NL:2}]],
 spinta:{SY:()=>.75+(crisi()?.3:0)+(S.unrest||0)*.004,EF:()=>.7+(crisi()?.35:0)+(S.unrest||0)*.004,EE:()=>.7+(crisi()?.3:0),KK:()=>.85+(S.unrest||0)*.005,PA:()=>S.t>-64&&A.gov('PA')>.3&&crisi()?.8:1.05},
 debito:[[1978,22],[1981,27],[1985,47],[1990,73],[1993,100],[1996,101],[2000,105],[2005,107],[2008,109],[2010,147],[2018,186],[2020,209],[2023,164],[2025,148]],
 volti:[[1980,1,'ND','Georgios Rallidis'],[1981,3,'ND','Evangelos Averoglou'],[1982,1,'KES','Leonidas Kyrkakis'],[1984,2,'ND','Konstantinos Mitsakis'],[1991,1,'SYN','Maria Damanou'],[1993,3,'ND','Miltiadis Everis'],[1993,3,'SYN','Nikos Konstantinidis'],[1996,0,'PA','Kostas Simeonidis'],[1997,0,'ND','Kostas Karamanos'],[2004,0,'PA','Giorgos Papadreas'],[2008,0,'SY','Alexandros Petrou'],[2009,3,'ND','Antonis Samarakis'],[2012,0,'PA','Evangelos Venizelakis'],[2013,1,'KK','Dimitris Kouris'],[2015,1,'PA','Vangelis Theodorou'],[2016,0,'ND','Kostas Andreou'],[2021,3,'PA','Nikos Alexiou'],[2023,2,'SY','Stefanos Kassotis'],[2024,3,'SY','Sokratis Famellis']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga della Grecia','La legge elettorale premia chi arriva primo molto più di quanto dica il voto: nel 1974 il 54% vale 220 seggi su 300. Cambia nel 1989, nel 1990, nel 2008 e nel 2020. Destra sovranista ed estrema destra nascono nel 2012 solo se debito o disoccupazione sono fuori controllo. In Europa si entra nel 1981, nell’euro dal 2001 se i conti sono a posto.']]});
})();
