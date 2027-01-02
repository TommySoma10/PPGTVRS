/* ===== v190: la storia lunga — Islanda, 1946–oggi, e Andorra, 1993–oggi =====
   Risultati elettorali, capi e governi: schede di Wikipedia (en) delle singole elezioni, lette il 2/1/2027. Dettagli d'epoca a memoria;
   PIL, prezzi, disoccupazione e debito tra un capitolo e l'altro sono stime. In Andorra si vota così solo dalla Costituzione del 1993.
   Nomi e volti di fantasia; quelli veri nell'Excel («ISLUNGA», «ADLUNGA» e capitoli). */
(function(){
ELAWS.is46={...ELAWS.is5,name:'Collegi di campagna e undici seggi di compensazione',desc:'Modello islandese fino al 1959: fiordi e vallate eleggono molti più deputati della capitale, a parità di abitanti. Undici seggi sparsi riequilibrano il conto, ma non del tutto: chi è forte in campagna parte avanti.',thr:.04,lev:11};
ELAWS.is59={...ELAWS.is5,name:'Otto circoscrizioni e undici seggi di compensazione',desc:'Modello islandese dal 1959 al 2000: circoscrizioni più grandi, voto proporzionale, undici seggi che riequilibrano il conto. Un partito piccolo entra se vince un seggio da qualche parte o se supera il 4% nel Paese.',thr:.04,lev:11};
const NEW={
IS1946:{base:'IS',label:'Islanda 1946',sub:'La guerra ha portato cinquantamila soldati alleati, strade, stivali di gomma e più soldi di quanti l’isola ne avesse mai visti. La Repubblica ha due anni. Conservatori e comunisti governano insieme e comprano pescherecci nuovi. Gli americani chiedono di restare novantanove anni.',
 t0:-319,gdp:1.5,seats:52,elaw:'is46',rating:4,turn:.87,
 econ:{gpot:3.5,ustar:1.5,g:1,u:1.2,i:7,debt:20,avgR:4,pol:6,base:7,basePrem:90,rn:3,pit:7},keep:['ALT'],keepv:{ALT:{tgt:.1,seats:0}},alias:{ISL:'IVG',IAL:'ISF'},amul:{},
 parties:[['ISJ','Autonomia Islandese','Ólafur Thorvaldsen','Conservatori, al governo con tutti','#1c5fa8',[6,3,1],5,39.5,20],
  ['IFR','Progresso Agrario','Hermann Jónsvik','Contadini e cooperative','#2f7d32',[-1,4,3],4.5,23.1,15],
  ['ISL','Unità Socialista','Einar Olgeirvik','Comunisti e socialisti insieme','#a31621',[-9,-2,8],5,19.5,10],
  ['IAL','Laburisti d’Islanda','Stefán Stefánvik','Socialdemocrazia','#d6202b',[-4,-3,-3],4,17.8,7]],
 veto:{},gov:{pm:'ISJ',cab:['IAL','ISL'],sup:[],sat:46}},
AD1993:{base:'AD',label:'Andorra 1993',sub:'Per settecento anni hanno comandato due principi che stavano altrove: un vescovo e il re di Francia, poi il suo presidente. In marzo gli andorrani si sono dati una Costituzione, in estate un seggio all’ONU. Ora eleggono per la prima volta un Parlamento con i partiti dentro.',
 t0:-129,gdp:130,seats:28,elaw:'adp',rating:5,turn:.81,
 econ:{gpot:1.2,ustar:1.5,g:-.6,u:1.8,i:4.6,debt:18,avgR:7,pol:9,base:9.5,basePrem:40,rn:4,pit:3},keep:['ALT'],keepv:{ALT:{tgt:3,seats:5}},alias:{AGR:'ADA',ALB:'ADA',ANO:'APS',ACN:'AEN',AIN:'ACO'},amul:{AGR:.8,ALB:.8},
 parties:[['AGR','Raggruppamento per la Costituzione','Òscar Ribera Reig','Riformatori al governo','#e07b1a',[3,1,-4],5,25.6,10],
  ['ALB','Unione Liberale delle Valli','Marc Forner','Liberali e commercianti','#2f6fb5',[6,2,0],5,21.4,6],
  ['ANO','Nuova Democrazia Andorrana','Jaume Bartomeu','Giovani avvocati progressisti','#d6202b',[-3,-5,-5],4.5,18.5,4],
  ['ACN','Coalizione delle Parrocchie','Antoni Cerquera','Tradizione e confini','#7a6a2a',[4,6,5],3.5,16.7,3],
  ['AIN','Iniziativa Democratica','Vicenç Mateu Zamorano','Sinistra e sindacato','#8a2f6b',[-6,-5,-2],4,14.8,0]],
 veto:{AIN:['ACN'],ACN:['AIN']},gov:{pm:'AGR',cab:[],sup:['ALB'],sat:45}}
};
const MI={k:2.5,gdp:1.5,rate:C.IS.mon?C.IS.mon.rate:145,sym:'kr',word:'corone',mark:'kr',name:'Corona islandese',sub:'aurar',bc:'Banca nazionale d’Islanda',era:1},
 MP={k:88,gdp:130,rate:166.386,sym:'pta',word:'pesete',mark:'pta',name:'Peseta (e franco francese)',sub:'centesimi',bc:'Banca di Spagna',era:1};
SCEN217ADD(NEW,{IS1946:MI,AD1993:MP},{IS1946:2,AD1993:1},{IS1946:[7,2],AD1993:[9,9]});
/* l'Islanda di allora: la capitale aveva un terzo degli abitanti e otto seggi su cinquantadue */
{const P={RVN:4,RVS:4,SVO:5,NVE:13,NES:13,SUR:13};C.IS1946.regions.forEach(r=>{if(P[r.id]!=null)r.seats=P[r.id]})}
const A=SAGA171,Q=A.Q,L=A.loc;
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const nuova=(da,a)=>()=>{if(!da.includes(S.elaw))return;S.elaw=a;S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS[a].name.toLowerCase()+'.')};
/* ---------- Islanda ---------- */
const FI=[
 f('is_thv',1953,0,'nasce','Contro l’esercito che non c’è','L’Islanda non ha soldati, così gli americani hanno portato i loro: tremila, con il cinema, le sigarette e un canale radio. Insegnanti e poeti fondano un partito per mandarli a casa.',{n:'ITV',o:{name:'Partito della Difesa Nazionale',leader:'Gils Guðmundvik',fam:'Contro la base americana',color:'#5b7f95',pos:[-4,-2,8],sg:'Þ'},da:{ISL:.1,IAL:.1,IFR:.06},v:6}),
 f('is_rep',1953,0,'scinde','Repubblicani contro il clan','Tra i conservatori comanda da vent’anni la stessa famiglia di armatori. Qualche commerciante si è stancato, e stampa una tessera tutta sua.',{p:'ISJ',n:'IRE',da:{ISJ:.075},mp:0,o:{name:'Partito Repubblicano Islandese',leader:'Óskar Norðvik',fam:'Conservatori senza il clan',color:'#3a6ea5',pos:[6,1,2],sg:'L'},v:3.2,piano:1}),
 f('is_rep56',1955,3,'muore','Il clan resta','Nessun eletto e molte bollette. I ribelli rientrano uno alla volta, dalla porta del magazzino.',{p:'IRE',verso:{ISJ:.8},piano:1}),
 f('is_ab',1956,0,'cambia','Il sindacalista che cambia casa','Il presidente dei sindacati è stato espulso dai laburisti e ha portato con sé mezza confederazione. I socialisti gli offrono un nome nuovo per il vecchio partito: Alleanza del Popolo.',{p:'ISL',n:'ISL',o:{name:'Alleanza del Popolo Islandese',leader:'Hannibal Valdimarvik',fam:'Sinistra e sindacato',pos:[-8,-3,8]},guad:1.6,perd:.8,si:'Allearsi con lui',no2:'Restare comunisti'}),
 f('is_legge59',1959,2,'colpo','Un voto in città vale un quarto','In un fiordo bastano cinquecento schede per un deputato, a Reykjavík ne servono seimila. I contadini dicono che è giusto: le pecore non votano. Tutti gli altri partiti cambiano la mappa.',{piano:1,se:()=>S.elaw==='is46',non:'',fino:24,f:nuova(['is46'],'is59')}),
 f('is_thv63',1963,0,'muore','I poeti finiscono in una lista','La base è sempre lì, il partito no. I suoi due deputati trovano posto nella lista della sinistra, in fondo.',{p:'ITV',verso:{ISL:.6,IAL:.2},piano:1}),
 f('is_sfv',1969,3,'scinde','Hannibal se ne va di nuovo','Ha guidato i laburisti ed è uscito. Ha guidato la sinistra ed è uscito. Adesso fonda un terzo partito per unire i primi due.',{p:'ISL',n:'IUN',da:{ISL:.2,IAL:.24},mp:.2,o:{name:'Unione dei Liberali e della Sinistra',leader:'Hannibal Valdimarvik',fam:'Sinistra che vuole unire la sinistra',color:'#c05a7a',pos:[-5,-5,3],sg:'F'},v:8.9}),
 f('is_sfv78',1978,2,'muore','La sinistra resta divisa','Il partito dell’unità si è diviso in tre. Resta una sala affittata fino a dicembre.',{p:'IUN',verso:{IAL:.6,ISL:.2},piano:1}),
 f('is_bj',1983,0,'scinde','L’accusatore','Il deputato che ha sbattuto in prima pagina banche, mafie e giudici non sopporta più nemmeno il suo partito. Ne fonda uno che vorrebbe eleggere il primo ministro direttamente. In ottobre non ci sarà più, e il partito non saprà che cosa farsene delle sue idee.',{p:'IAL',n:'ISD',da:{IAL:.38,IFR:.03},mp:.1,o:{name:'Alleanza Socialdemocratica Islandese',leader:'Vilmundur Gylfavik',fam:'Riformatori contro i partiti',color:'#e0708a',pos:[-2,-6,-3],sg:'C'},v:7.3}),
 f('is_kvl',1983,0,'nasce','Tre donne su sessanta','In Parlamento siedono tre donne, in municipio una. Un gruppo di Reykjavík fa una lista di sole donne, a turno, senza un capo. I giornali chiedono chi baderà ai bambini. «I padri», rispondono, e la domanda dopo non arriva.',{n:'IKL',o:{name:'Lista delle Donne',leader:'Guðrún Agnarsvík',fam:'Femministe, senza un capo',color:'#8a4fa0',pos:[-5,-8,1],sg:'V'},da:{ISL:.1,IAL:.06,ISJ:.03,IFR:.03},v:5.5}),
 f('is_bj86',1986,2,'muore','Quattro deputati, tre partiti','Senza il fondatore, i quattro eletti si dividono. Tre tornano dai laburisti, e lasciano la sedia più scomoda all’ultimo.',{p:'ISD',verso:{IAL:.7,IKL:.15},piano:1}),
 f('is_bfl',1987,0,'scinde','Il ministro più amato di Reykjavík','Era un campione di calcio all’estero, poi ministro. Aveva dimenticato di dichiarare un rimborso, e il partito lo ha fatto dimettere. In quattro settimane fonda il suo, e i tassisti votano tutti per lui.',{p:'ISJ',n:'IBG',da:{ISJ:.27},mp:.08,o:{name:'Partito dei Cittadini',leader:'Albert Guðmundvik',fam:'Popolari delusi dai conservatori',color:'#e0a030',pos:[3,4,3],sg:'S'},v:10.9}),
 f('is_bfl91',1990,3,'muore','Il fondatore fa l’ambasciatore','Gli hanno offerto Parigi, e Parigi è bella. Il partito dei cittadini si presenta con un altro nome, e i cittadini non lo riconoscono.',{p:'IBG',verso:{ISJ:.75,IAL:.1},piano:1}),
 f('is_thj',1994,3,'scinde','«Verrà il mio momento»','Ha perso il congresso per la guida dei laburisti. Dal palco, con la borsa già in mano, ha detto una frase sola: «Verrà il mio momento». Poi ha fondato un partito.',{p:'IAL',n:'ITH',da:{IAL:.3,ISL:.1,IKL:.25},mp:.1,o:{name:'Risveglio della Nazione',leader:'Jóhanna Sigurjónsdóttir',fam:'Socialdemocratici delusi',color:'#b03060',pos:[-5,-5,-3],sg:'J'},v:7.2}),
 f('is_thj98',1998,1,'muore','Il momento, intanto, rientra','Quattro anni all’opposizione e una promessa: se la sinistra si unisce davvero, tornerà anche lei.',{p:'ITH',verso:{IAL:.7,ISL:.15},piano:1}),
 f('is_ffl',1998,3,'nasce','Il banchiere e i merluzzi','Le quote di pesca sono state regalate nel 1984 a chi aveva una barca. Ora si comprano, si vendono e si ereditano, e interi villaggi guardano il mare senza poterci andare. Un ex direttore di banca ne fa una bandiera.',{n:'IFL',ref:'IS2009:IFL',o:{leader:'Sverrir Hermannvik'},da:{ISJ:.05,IFR:.06,IAL:.02},v:4.2}),
 f('is_vg',1999,0,'scinde','Quelli che non si uniscono','La sinistra, finalmente, si unisce. Un geologo del Nord legge il programma comune, trova l’Europa e non trova le montagne. Si alza, e con lui chi non vuole dighe, basi e fusioni.',{p:'ISL',n:'IVG',ref:'IS2009:IVG',o:{leader:'Steingrímur Sigurðsson'},da:{ISL:.55,IKL:.3},mp:.3,v:9.1}),
 f('is_sam',1999,0,'fonde','Settant’anni dopo','I comunisti uscirono dai laburisti nel 1930. Dopo nove partiti, sei scissioni e due Hannibal, quello che resta torna sotto un tetto solo.',{a:'IAL',b:'ISL',n:'ISF',ref:'IS2009:ISF',o:{leader:'Margrét Frímannsvík'},tieni:1}),
 f('is_kvl99',1999,0,'muore','Lista delle donne, fine lavori','Le deputate erano tre, ora sono ventidue, in tutti i partiti. La lista decide di sciogliersi. Una fondatrice dice che è presto.',{p:'IKL',verso:{ISF:.6,IVG:.25},piano:1}),
 f('is_legge00',2000,1,'colpo','Sei circoscrizioni e una soglia','La capitale è divisa in due da una strada, il resto del Paese in quattro. Per avere i seggi di compensazione serve il cinque per cento.',{piano:1,se:()=>S.elaw==='is59',non:'',fino:20,f:nuova(['is59','is46'],'is5')}),
 f('is_bor',2009,0,'nasce','Dalle pentole all’aula','Tutto l’inverno hanno battuto mestoli davanti al Parlamento. Otto settimane prima del voto decidono di entrarci.',{n:'IBO',ref:'IS2009:IBO',da:{ISJ:.06,ISF:.08,IFR:.06,IVG:.06},v:7.2}),
 f('is_bf',2012,0,'nasce','Domani sarà meglio','Il sindaco della capitale è un comico e ha promesso un orso polare allo zoo. Con i suoi amici fa un partito nazionale, gentile fino allo sfinimento.',{n:'IBF',ref:'IS2016:IBF',o:{leader:'Guðmundur Steingrímvik'},da:{ISF:.18,IBO:.3,IFR:.03},v:8}),
 f('is_ffl12',2012,0,'muore','I merluzzi senza partito','Le quote ci sono ancora. Il partito che le combatteva ha litigato per la poltrona di segretario, ed era l’unica.',{p:'IFL',verso:{IFR:.5,ISJ:.2},piano:1}),
 f('is_bor12',2012,2,'muore','Quattro eletti, quattro strade','Il movimento delle pentole è diventato un gruppo, poi due, poi una mailing list.',{p:'IBO',verso:{IBF:.35,IVG:.15},piano:1}),
 f('is_pir',2012,3,'nasce','Una poetessa tra i pirati','Ha aiutato a montare il filmato dell’elicottero di Baghdad e ha un posto in aula. Con alcuni programmatori fonda un partito che vota in rete, anche su chi debba tenere le chiavi.',{n:'IPI',ref:'IS2016:IPI',da:{ISF:.07,IVG:.08,IBF:.1},v:5}),
 f('is_vid',2016,1,'scinde','Conservatori, ma europei','Avevano promesso un referendum sull’Europa e poi hanno ritirato la domanda con una lettera. Imprenditori ed economisti lasciano il partito che votavano da tre generazioni.',{p:'ISJ',n:'IVI',ref:'IS2016:IVI',da:{ISJ:.14,ISF:.18,IBF:.15},mp:.02,v:9}),
 f('is_ff',2016,1,'nasce','La signora del karaoke','Quasi cieca, quattro figli, ex concorrente di un talent. Legge in tv il bilancio di una pensionata, riga per riga, e piange. Il giorno dopo ha duemila iscritti.',{n:'IFF',ref:'IS2016:IFF',da:{IFR:.06,ISJ:.03,ISF:.05,IVG:.03},v:3.5}),
 f('is_sos',2017,1,'nasce','Il Primo maggio, dopo il corteo','Un giornalista che ha diretto un giornale di banchieri fonda un partito contro i banchieri.',{n:'ISO',ref:'IS:ISO',da:{IVG:.06,IPI:.05},v:2}),
 f('is_mid',2017,2,'scinde','Il ritorno dell’uomo di Panama','Ha perso il governo per una società alle isole, poi il partito al congresso. A un mese dal voto ne fonda un altro: si chiama Centro, ed è il più a destra del centro.',{p:'IFR',n:'IMI',ref:'IS:IMI',da:{IFR:.42,ISJ:.1,IPI:.04},mp:.15,v:10.9}),
 f('is_bf17',2018,0,'muore','Domani, forse','Sono usciti dal governo a mezzanotte, per una lettera, con una votazione in rete di ottantasette persone. Agli elettori non è sembrato abbastanza luminoso.',{p:'IBF',verso:{IVI:.5,ISF:.3},piano:1})];
const EI=A.leggi('sgis',`@1946|2|est|Novantanove anni|Gli americani chiedono tre basi, per novantanove anni. La guerra è finita da uno, la Repubblica ne ha due. I ministri comunisti hanno già scritto la lettera di dimissioni; la data è in bianco.|121
-Solo l’aeroporto, per sei anni e mezzo|1|us+5 ru-4|imp+4 rur-1 lav-4|I militari tornano vestiti da civili. Il governo cade lo stesso, sulla lettera in bianco.
-No, nessuna base|3|us-7 ru+3|lav+5 stu+5 imp-3|Washington prende atto, e chiede se almeno si può atterrare.
-Sì a tutto, in cambio di aiuti|-6|us+10 rev+.4 dem-.2|imp+4 stu-7 rur-4|Duemila persone davanti al Parlamento. È il due per cento del Paese.
@1949|0|est|Sassi sul Parlamento|Dentro si vota l’ingresso nella NATO. Fuori ci sono in diecimila, con uova, sassi e zolle d’erba gelata. I vetri sono già a terra. Un Paese senza esercito deve decidere se allearsi con chi ce l’ha.|012
-Entrare|-1|nato us+7 ru-6|imp+4 cet+3 stu-6 lav-5|Trentasette a tredici. Per la prima volta nella storia, la polizia usa i gas lacrimogeni; qualcuno piange comunque.
-Entrare, ma mai un esercito islandese|1|nato us+4 ru-4|cet+3 rur+1 stu-3|La clausola è ancora lì. È l’unico alleato che si presenta alle parate a mani vuote.
-Restare fuori|1|us-8 ru+4|stu+6 lav+5 imp-5|Gli alleati disegnano sulle carte un cerchio attorno all’isola, e un punto interrogativo.
@1952|1|eco|Quattro miglia|Le reti inglesi e tedesche arrivano fin dentro i fiordi. I pescatori dicono che il merluzzo non è finito, è stato portato via. Gli esperti propongono di chiudere il mare fino a quattro miglia.|000
-Chiuderlo|4|eu-3 gp+.06|rur+7 imp+3 lav+3|A Grimsby e Hull boicottano il pesce islandese. Lo comprano i sovietici, e lo pagano in Moskvič.
-Chiuderlo, e trattare con Londra|2|eu-1 gp+.03|rur+3 cet+2|Due anni di lettere cortesi. Il merluzzo non le legge.
-Aspettare una regola mondiale|-3|eu+2 gp-.05|rur-6|La regola arriverà nel 1982.
@1958|2|est|Cannoni per il merluzzo|Le miglia ora sono dodici. Londra ha mandato trentasette navi da guerra a proteggere i pescherecci; l’Islanda ha sette motovedette e un cannone del 1898. Le navi si fronteggiano nella nebbia e si leggono a vicenda la Bibbia con il megafono.|000
-Nessun passo indietro|5|eu-6 us-2 gp+.08|rur+7 lav+4 stu+3|Dopo due anni e mezzo Londra riconosce le dodici miglia. Nessun morto, moltissime versioni del salmo 23.
-Un accordo a tappe|2|eu+1 gp+.04|cet+3 imp+2 rur+1|Gli inglesi pescano ancora tre anni in certe zone, e ne escono con il cappello in mano.
-Minacciare di uscire dalla NATO|1|us-7 ru+4|lav+4 stu+4 imp-3|Improvvisamente a Washington studiano tutti la biologia del merluzzo.
@1963|3|amb|Un’isola che ieri non c’era|All’alba un cuoco di bordo ha visto fumo nero al largo e ha pensato a una nave in fiamme. Era un vulcano. Da stanotte sul mare c’è un’isola nuova, e tre giornalisti francesi ci hanno già piantato una bandiera.|010
-Riserva scientifica: non ci va nessuno|3|us+1 eu+2|stu+5 cet+2|Si studia come comincia la vita. Un ricercatore viene sgridato: la prima pianta di pomodoro era sua.
-Portarci i turisti|1|gp+.02|imp+3 stu-3|Il primo battello torna con le suole sciolte e fotografie splendide.
-Lasciar fare al mare|0||rur+1|Ogni anno si rimpicciolisce un po’. Il governo pure.
@1968|0|eco|Le aringhe non sono venute|Per dieci estati hanno pagato case, scuole e automobili. Quest’anno le navi hanno cercato fino alle Svalbard e sono tornate vuote. Le esportazioni si sono dimezzate in due anni, e per la prima volta si parte per la Svezia e l’Australia.|011
-Svalutare la corona di un terzo|-3|gp+.15 shock+.6 debt+1|imp+5 rur+3 lav-5 pen-3|Il pesce rimasto si vende meglio. Il caffè costa il doppio, e qui il caffè è una cosa seria.
-Una fonderia d’alluminio e una diga|1|gp+.14 cost+.15|imp+4 lav+3 stu-3|La prima grande diga, il primo fumo. Da allora non si è più smesso di litigarne.
-Sussidi, e si aspetta|-1|cost+.5 debt+1.5|lav+4 rur+2 imp-3|Le aringhe torneranno, ma ci metteranno trent’anni. I sussidi no.
@1973|0|amb|Alle due di notte, in pigiama|Sull’isola di Heimaey si è aperta la terra, a duecento metri dalle case. Per caso c’era tempesta, e tutta la flotta era in porto: cinquemila persone salvate in una notte. Ora la lava avanza verso l’unico porto buono della costa sud.|000
-Pompare acqua di mare sulla lava|6|cost+.4|rur+7 lav+3 cet+3|Cinque mesi di idranti, e la lava si ferma. Il porto adesso è più riparato di prima. I geologi vengono da tutto il mondo a chiedere come.
-Case nuove per tutti, sulla terraferma|2|cost+.5|pre+4 rur-1|Un terzo non tornerà più. Gli altri scavano il salotto dalla cenere.
-Una tassa per i cinquemila di Heimaey|3|rev+.3 un-1|rur+4 cet-1|La pagano tutti senza protestare. È l’unica volta.
@1975|2|est|Duecento miglia|Il mare si allarga di nuovo, a duecento miglia. Le motovedette hanno un’arma segreta: una cesoia che taglia i cavi delle reti. Le fregate inglesi rispondono a spallate: cinquantacinque speronamenti. E la base americana è qui.|000
-Tagliare le reti, e rompere con Londra|5|eu-8 us-4 gp+.12|rur+8 lav+4 stu+4|Il primo Paese della NATO a rompere le relazioni con un altro. In giugno Londra cede. A Hull perdono il lavoro in novemila.
-Chiedere alla NATO di scegliere|3|eu-3 us+1 gp+.1|cet+4 rur+3|Il segretario generale vola tre volte a Reykjavík. Mangia sempre merluzzo.
-Accontentarsi di cento|-5|eu+4 gp-.06|rur-8 cet-2|A Londra lo chiamano buon senso. Nei fiordi, in un altro modo.
@1975|3|dir|Il giorno libero delle donne|Il ventiquattro ottobre nove islandesi su dieci, se donne, non lavorano, non cucinano e non tengono i bambini. Chiudono banche, scuole e fabbriche del pesce. I negozi finiscono le salsicce prima di mezzogiorno.|012
-Legge sulla parità entro un anno|5|dem+.2|gio+5 stu+5 lav+4|Il Consiglio per la parità apre in due stanze. Alla radio, per tutto il giorno, si sentivano bambini in sottofondo.
-Complimenti, e una commissione|0||cet+1 gio-1|La commissione ha nove membri. Otto sono uomini, e uno prende appunti.
-«E chi ha pagato la giornata?»|-6|ur+2|stu-6 gio-5 imp+2|Lo ha detto un ministro con la camicia stirata male.
@1980|2|ist|La signora presidente|Dirige un teatro, è divorziata e cresce una figlia da sola. Ha vinto per mille e novecento voti: è la prima donna al mondo eletta capo dello Stato. In campagna le hanno chiesto se, operata di tumore, avesse un solo seno. «Non intendo allattare il Parlamento», ha risposto.|001
-Andare a prenderla sotto casa|4|dem+.15 eu+2|gio+4 stu+4 cet+3 lav+2|Diecimila persone nel prato, e lei sul balcone con un vestito di lana fatto a maglia. Resterà sedici anni.
-Gli auguri di rito|0||cet+1|Un biglietto corretto. Ne riceverà di più belli dal Giappone.
-Ricordare che la carica è simbolica|-4|dem-.05|stu-4 gio-3 pen+1|Vero, anche se in Europa nessuno conosce il nome del primo ministro.
@1981|0|eco|Via due zeri|Da oggi cento corone vecchie fanno una corona nuova. L’inflazione è al cinquanta per cento, e in un cassetto sono tutti milionari. Le banche hanno distribuito calcolatrici.|112
-Moneta nuova e scala mobile frenata|-2|shock-.4 gp-.05 ur+4|imp+4 cet+2 lav-5|Le monete hanno un merluzzo sopra. Dopo due anni ne valgono la metà, del merluzzo no.
-Moneta nuova, e basta|0|shock+.1|cet+1|Gli zeri, educatamente, ricominciano a tornare.
-Mutui legati ai prezzi|1|debt-.5 prem-15|pen+5 gio-5 imp+1|I risparmi tornano a esistere. Chi compra casa oggi, tra vent’anni avrà pagato metà del prezzo e deve ancora tutto.
@1984|0|eco|Il mare a fette|Gli scienziati lo chiamano «il rapporto nero»: il merluzzo è alla fine. Si propone di dare a ogni barca una quota, in proporzione a quanto ha pescato negli ultimi tre anni. Gratis.|120
-Quote, gratis e vendibili|-2|gp+.14|imp+7 rur-4 lav-2|Il merluzzo si salva. Trent’anni dopo metà delle quote sta in dieci famiglie, che non salgono più su una barca.
-Quote, ma in affitto dallo Stato|2|gp+.08 rev+.35|cet+3 lav+2 imp-4|Gli armatori dicono che falliranno. Comprano una barca nuova e lo ripetono a bordo.
-Meno giorni in mare per tutti|1|gp+.01|rur+4 imp-1|Si pesca in metà dei giorni, con il doppio dei motori.
@1986|3|est|Due uomini in una casa bianca|Il presidente americano e il capo sovietico si vedono a Reykjavík, tra dieci giorni. Servono stanze per tremila giornalisti e una casa. Ce n’è una vicina al mare: dicono che ci sia un fantasma.|111
-Prestare la casa, fantasma compreso|4|us+4 ru+4 gp+.05|imp+4 cet+3|Arrivano a un passo dall’abolire tutte le bombe atomiche, e litigano su una parola: «laboratorio». L’anno dopo firmano.
-Chiedere che si parli anche della base|1|us-2 ru+2|lav+3 stu+3|La richiesta è messa a verbale tra il menù e gli orari degli aerei.
-Trasformarlo in una fiera|2|gp+.07 us-1|imp+4 stu-2|Maglioni, cavalli e acqua in bottiglia in diretta mondiale. La delegazione sovietica compra tutti i maglioni.
@1989|0|dir|Settantaquattro anni senza birra|Il vino è legale, la vodka pure, la birra no: nel 1915 la vietarono perché costava poco e piaceva ai danesi. Nei bar servono birra analcolica corretta con l’acquavite. Il Parlamento vota domani.|111
-Legalizzarla|5|rev+.15|gio+7 cet+3 imp+3 pen-2|Il primo marzo fa meno quindici e la fila gira l’isolato. È ancora una festa.
-Legalizzarla, solo nei negozi di Stato|3|rev+.25|gio+4 cet+1|Chiudono alle sei e il sabato a mezzogiorno. Si impara a programmare.
-Lasciarla fuorilegge|-4||pen+3 gio-7|I piloti possono importarne dodici lattine. Ci sono moltissimi aspiranti piloti.
@1990|0|lav|Il patto di febbraio|L’inflazione divora ogni aumento prima che arrivi in busta. Un sindacalista malato, un industriale e un contadino si chiudono in una stanza: aumenti minimi, prezzi fermi, tassi giù. Manca solo il governo.|010
-Firmare anche noi, e tagliare le tasse|4|shock-.9 rev-.2 gp+.08|lav+4 imp+4 cet+3|In un anno i prezzi passano dal venti al sette per cento. Il sindacalista muore l’estate dopo, e la gente si ferma per strada.
-Firmare, e bloccare i prezzi del latte|3|shock-.7 cost+.15|pre+4 lav+3 agr-2|Le mucche, unica categoria non consultata, si adeguano.
-Non sono affari nostri|-4|shock+.3|lav-3 imp-3|Il patto regge lo stesso. Il merito, pure, resta a loro.
@1993|0|est|Europa, ma dalla finestra|Un accordo apre il mercato europeo al pesce islandese, e l’Islanda a migliaia di leggi europee che non potrà votare. Trentaquattromila persone chiedono alla presidente di non firmare.|010
-Firmare|1|eu+10 gp+.12|imp+5 cet+2 rur-3 agr-4|La presidente ci pensa una notte e firma. Per posta arriva la prima direttiva: riguarda i trattori.
-Referendum prima|3|eu+4 dem+.1|cet+2 rur+2 imp-1|Vince il Sì di poco, dopo un dibattito sulla curvatura dei cetrioli, che qui crescono in serra.
-Solo il pesce|-2|eu-6 gp-.05|agr+4 rur+3 imp-5|Bruxelles risponde che il menù è fisso.
@2003|0|amb|La diga più alta|Nell’Est che si svuota vogliono sbarrare due fiumi glaciali e allagare cinquantasette chilometri quadrati di altopiano, per dare corrente a una sola fonderia d’alluminio. Ci nidificano le oche. Ci lavoreranno in quattrocento.|120
-Costruirla|-2|gp+.2 cost+.3 debt+1 dem+.2|imp+6 rur+5 stu-7 gio-3|Dove c’era la tundra adesso c’è un lago grigio. Le case nei fiordi dell’Est si rivendono.
-Un parco nazionale al suo posto|3|gp-.04|stu+7 gio+4 rur-5 imp-5|L’Est aspetta i turisti. Arrivano, ma dieci anni dopo.
-Una diga più piccola, pagata il giusto|2|gp+.08|cet+3 rur+2 imp+1|La società chiede che cosa si intenda per «giusto». È la prima volta che glielo chiedono.
@2006|2|est|Gli ultimi quattro aerei|Dopo cinquantacinque anni gli americani chiudono la base: lo hanno comunicato con una telefonata di quindici minuti. Partono quattro caccia, milleduecento soldati e seicento stipendi islandesi. L’Islanda non ha un soldato.|111
-La base diventa un’università e un distretto di imprese|4|gp+.06 cost+.08|gio+5 stu+4 imp+2|Nelle palazzine dei sergenti abitano studenti con la presa a centodieci volt.
-Chiedere agli alleati di turno|2|us+1 eu+4|cet+2 pen+1|Ogni quattro mesi arrivano caccia di un Paese diverso. Nel cielo non c’è mai nessuno, ed è quello il punto.
-Un piccolo esercito|-7|cost+.5|stu-8 gio-5 imp+1|La proposta dura un fine settimana. Il ministro sostiene di essere stato capito male.
@2008|3|eco|«Dio salvi l’Islanda»|In sei giorni sono fallite le tre grandi banche. Il primo ministro parla in tivù e chiude con una frase che qui nessun politico aveva mai detto. Londra ha congelato i beni islandesi con la legge contro il terrorismo.|010
-Salvare i conti degli islandesi, non le banche|1|debt+9 prem+150 eu-4|cet+4 pen+4 imp-4|I bancomat funzionano. Le banche vecchie falliscono con i loro creditori dentro, e le nuove aprono il lunedì con la stessa insegna.
-Chiamare il Fondo monetario|-3|debt+5 prem-80 cost-.3|cet-1 lav-3 imp+3|È il primo Paese ricco a farlo dal 1976. Chiedono tassi al diciotto per cento e, per una volta, permettono di bloccare i capitali.
-Chiedere un prestito ai russi|-4|us-6 ru+5 prem+80|stu-2 imp-2|Mosca ci pensa. A Washington ci pensano di più. Alla fine non arriva un rublo.`);
A.add('IS',{nome:'Islanda',da:1946,solo:1,cap:[['IS1946',-319],['IS2009',-67],['IS2016',-37],['IS',0]],noeuro:1,
 nom:{},veti:{IVG:['ISJ','IMI'],IBO:['ISJ'],IPI:['ISJ','IFR','IMI'],ISO:['ISJ','IMI','IVI'],IVI:['IMI'],ITV:['ISJ']},gov0:{ISJ:3},monB:MI,
 /* k = quante corone valeva allora un euro di oggi; PIL in miliardi. Nel 1981 cento corone vecchie diventarono una nuova */
 mon:[[-319,{k:2.5,gdp:1.5}],[Q(1955),{k:5,gdp:5}],[Q(1965),{k:10,gdp:21}],[Q(1970),{k:18,gdp:44}],[Q(1975),{k:60,gdp:205}],[Q(1980,3),{k:340,gdp:1700}],[Q(1981),{k:3.7,gdp:25}],[Q(1985),{k:14.5,gdp:125}],[Q(1990),{k:37,gdp:370}],[Q(2000),{k:50,gdp:710}],[-67,{k:82,gdp:1600}],[-37,{k:102,gdp:2510}],[0,{k:150,gdp:5300}]],
 econ:[[1955,{gpot:4,ustar:1,pit:8,rn:2}],[1965,{gpot:4.5,ustar:1,pit:10,rn:1}],[1970,{gpot:5,ustar:1.2,pit:12,rn:1}],[1976,{gpot:4.5,ustar:.6,pit:22,rn:0}],[1982,{gpot:3,ustar:.9,pit:26,rn:1}],[1987,{gpot:2.5,ustar:1.2,pit:14,rn:3}],[1992,{gpot:1.5,ustar:4,pit:4,rn:5}],[1998,{gpot:4.2,ustar:2.6,pit:2.8,rn:5}],[2007,{gpot:3.8,ustar:2.6,pit:4.5,rn:6}]],
 tassi:[[1946,7,6],[1960,11,10],[1975,18,17],[1981,32,30],[1987,24,22],[1992,11,9],[2000,10,9],[2009,9,15]],
 camere:[[1959,2,'IS2009#60'],[1987,0,'IS2009']],
 voti:[[1946,1,{ISJ:39.5,IFR:23.1,ISL:19.5,IAL:17.8}],[1949,3,{ISJ:39.5,IFR:24.5,ISL:19.5,IAL:16.5}],[1953,1,{ISJ:37.1,IFR:21.9,ISL:16,IAL:15.6,ITV:6,IRE:3.3}],[1956,1,{ISJ:42.4,ISL:19.2,IAL:18.3,IFR:15.6,ITV:4.5}],[1959,1,{ISJ:42.5,IFR:27.2,ISL:15.2,IAL:12.5,ITV:2.5}],[1959,3,{ISJ:39.7,IFR:25.7,ISL:16,IAL:15.2,ITV:3.4}],[1963,1,{ISJ:41.4,IFR:28.2,ISL:16,IAL:14.2}],[1967,1,{ISJ:37.5,IFR:28.1,ISL:17.6,IAL:15.7}],
 [1971,1,{ISJ:36.2,IFR:25.3,ISL:17.1,IAL:10.5,IUN:8.9}],[1974,1,{ISJ:42.7,IFR:24.9,ISL:18.3,IAL:9.1,IUN:4.6}],[1978,1,{ISJ:32.7,ISL:22.9,IAL:22,IFR:16.9,IUN:3.3}],[1979,3,{ISJ:35.4,IFR:24.9,ISL:19.7,IAL:17.4}],[1983,1,{ISJ:38.7,IFR:19,ISL:17.3,IAL:11.7,ISD:7.3,IKL:5.5}],[1987,1,{ISJ:27.2,IFR:18.9,IAL:15.2,ISL:13.3,IBG:10.9,IKL:10.1}],[1991,1,{ISJ:38.6,IFR:18.9,IAL:15.5,ISL:14.4,IKL:8.3}],[1995,1,{ISJ:37.1,IFR:23.3,ISL:14.3,IAL:11.4,ITH:7.2,IKL:4.9}],
 [1999,1,{ISJ:40.7,ISF:26.8,IFR:18.4,IVG:9.1,IFL:4.2}],[2003,1,{ISJ:33.7,ISF:31,IFR:17.7,IVG:8.8,IFL:7.4}],[2007,1,{ISJ:36.6,ISF:26.8,IVG:14.3,IFR:11.7,IFL:7.3}],[2009,1,{ISF:29.8,ISJ:23.7,IVG:21.7,IFR:14.8,IBO:7.2,IFL:2.2}],[2013,1,{ISJ:26.7,IFR:24.4,ISF:12.9,IVG:10.9,IBF:8.2,IPI:5.1}],[2016,3,{ISJ:29,IVG:15.9,IPI:14.5,IFR:11.5,IVI:10.5,IBF:7.2,ISF:5.7,IFF:3.5}],[2017,3,{ISJ:25.2,IVG:16.9,ISF:12.1,IMI:10.9,IFR:10.7,IPI:9.2,IFF:6.9,IVI:6.7,IBF:1.2}],
 [2021,2,{ISJ:24.4,IFR:17.3,IVG:12.6,ISF:9.9,IFF:8.8,IPI:8.6,IVI:8.3,IMI:5.4,ISO:4.1}],[2024,3,{ISF:20.8,ISJ:19.4,IVI:15.8,IFF:13.8,IMI:12.1,IFR:7.8,ISO:4,IPI:3,IVG:2.3}],[2026,0,{ISF:25,ISJ:18,IVI:14,IMI:14,IFF:9,IFR:7,ISO:4,IPI:3.5,IVG:3.5}]],
 spinta:{},debito:[[1950,18],[1960,22],[1970,18],[1980,26],[1985,33],[1995,58],[2007,28],[2011,92],[2019,36],[2021,58]],
 volti:[[1952,3,'IAL','Hannibal Valdimarvik'],[1954,3,'IAL','Haraldur Guðmundvik'],[1956,3,'IAL','Emil Jónvik'],[1961,3,'ISJ','Bjarni Benediktvik'],[1962,1,'IFR','Eysteinn Jónsvik'],[1968,0,'IFR','Ólafur Jóhannesvik'],[1968,2,'IAL','Gylfi Gíslavik'],[1968,3,'ISL','Ragnar Arnaldvik'],[1970,2,'ISJ','Jóhann Hafsteinvik'],[1973,2,'ISJ','Geir Hallgrímvik'],[1974,0,'IUN','Magnús Torfason'],[1974,0,'IAL','Benedikt Gröndalvik'],[1977,3,'ISL','Lúðvík Jósepvik'],[1979,1,'IFR','Steingrímur Hermannvik'],[1980,3,'IAL','Kjartan Jóhannvik'],[1980,3,'ISL','Svavar Gestvik'],[1983,3,'ISJ','Þorsteinn Pálvik'],[1984,3,'IAL','Jón Baldvin Hannibalvik'],[1987,3,'ISL','Ólafur Ragnar Grímvik'],[1991,0,'ISJ','Davíð Oddvik'],[1994,1,'IFR','Halldór Ásgrímvik'],[1996,3,'IAL','Sighvatur Björgvinvik'],[1995,3,'ISL','Margrét Frímannsvík'],
  [2000,1,'ISF','Össur Skarpvik'],[2003,2,'IFL','Guðjón Kristinsson'],[2005,1,'ISF','Ingibjörg Sólrún Gísladóttvik'],[2005,3,'ISJ','Geir Haardvik'],[2006,2,'IFR','Jón Sigurðvik'],[2007,2,'IFR','Guðni Ágústvik'],[2013,0,'ISF','Árni Páll Árnavik'],[2013,0,'IVG','Katrín Jakobína'],[2016,3,'ISF','Logi Einarvik'],[2017,3,'IVI','Þorgerður Gunnarvík'],[2022,3,'ISF','Kristrún Frostavík']],
 fatti:FI,eventi:EI,
 guida:[['La storia lunga dell’Islanda','Si parte dall’estate del 1946. Fino al 1959 i fiordi eleggono molti più deputati della capitale: un partito di campagna vale più dei suoi voti. I seggi sono 52, poi 60 e, dal 1987, 63; la soglia del 5% arriva nel 2000. L’inflazione resta alta per quarant’anni, e dal 1981 cento corone vecchie ne fanno una nuova: le cifre cambiano da un trimestre all’altro. La sinistra si divide e si riunisce più volte: se guidi uno dei suoi partiti, spesso toccherà a te scegliere.']]});
/* ---------- Andorra ---------- */
const FA=[
 f('ad_ul97',1996,3,'nasce','La parrocchia che fa da sé','A Sant Julià, l’ultima prima della Spagna, i partiti nazionali li guardano come si guarda un forestiero. Fanno una lista loro: due seggi, sempre quelli, e li trattano con chiunque governi.',{n:'AUL',reg:1,ref:'AD2011:AUL',o:{leader:'Montserrat Gili',only:['SJL']},da:{ALB:.05,AGR:.05,ACN:.05},v:2.5}),
 f('ad_cnA97',1997,0,'muore','I difensori del confine','Volevano che niente cambiasse, e sono cambiati gli elettori. Le parrocchie scelgono i liberali, che difendono le stesse cose e hanno più manifesti.',{p:'ACN',verso:{ALB:.75,AGR:.1},piano:1}),
 f('ad_ps',2000,2,'fonde','Rossi, per quanto si può qui','Avvocati progressisti e sindacalisti hanno perso due volte, ciascuno per conto suo. In una sala d’albergo fondano il primo partito socialdemocratico del Principato. Il direttore chiede che non mettano bandiere alle finestre.',{a:'ANO',b:'AIN',n:'APS',ref:'AD2011:APS',o:{leader:'Jaume Bartomeu',fam:'Socialdemocrazia'},tieni:1}),
 f('ad_pd',2000,2,'cambia','Senza il fondatore','L’uomo che ha scritto la Costituzione torna a fare il banchiere. Chi resta cerca un nome che stia su una scheda: Partito Democratico.',{p:'AGR',n:'AGR',o:{name:'Partito Democratico del Principato',leader:'Jordi Masclans',fam:'Centro riformatore',color:'#d98a2a',pos:[2,0,-4]},perd:.5,guad:.6,si:'Cambiare nome',no2:'Tenere il vecchio'}),
 f('ad_cda',2004,3,'cambia','Il centro del centro','Metà dei democratici è andata con i liberali, l’altra metà con i socialisti. In mezzo restano undici persone e una sede in affitto. Ci mettono una targa nuova.',{p:'AGR',n:'AGR',o:{name:'Centro Democratico Andorrano',leader:'Enric Tarrada',fam:'Cristiano-democratici',color:'#c98a1a',pos:[2,3,-3]},perd:.6,guad:.5,si:'Rifare il centro',no2:'Continuare così'}),
 f('ad_ver',2004,0,'nasce','Le ultime valli','Hanno contato le gru: centosette, in un Paese di ottantamila abitanti. Un gruppo di guide alpine ne fa un manifesto, poi una lista.',{n:'AVE',ref:'AD2011:AVE',da:{APS:.06,ALB:.02,AGR:.03},v:3.5}),
 f('ad_apc',2008,3,'nasce','Andorra deve cambiare, dice','Un ingegnere con molto tempo e pochissima diplomazia attacca tutti: liberali, socialisti, banchieri, tunnel. Scopre che in un Paese piccolo basta per arrivare terzi.',{n:'AAN',ref:'AD2011:AAN',da:{ALB:.17,APS:.1,AGR:.3},v:12}),
 f('ad_da',2011,0,'fonde','Uniti, per una volta','Liberali, centristi e mezza lista di parrocchia vanno insieme contro i socialisti e contro le tasse. Le tasse, poi, le metteranno loro.',{a:'ALB',b:'AGR',n:'ADA',ref:'AD2011:ADA',o:{leader:'Antoni Martorell'},tieni:1.1}),
 f('ad_sdp',2013,1,'scinde','Il presidente uscito dal suo partito','È stato capo del governo, poi consigliere, poi un peso. I socialisti non vogliono più discutere ogni sua intervista. Lui fonda un partito con cui discuterle da solo.',{p:'APS',n:'ASP',ref:'AD2015:ASP',da:{APS:.3},mp:.33,v:11}),
 f('ad_lib',2014,2,'scinde','I liberali tornano liberali','Dentro la grande unione hanno votato l’imposta sul reddito, e a casa nessuno li saluta. Un ex sindaco riapre la vecchia sede: la chiave girava ancora.',{p:'ADA',n:'ALI',ref:'AD2015:ALI',da:{ADA:.3,AAN:.5},mp:0,v:25}),
 f('ad_apc15',2015,0,'muore','Andorra è cambiata','Senza di lui. L’ingegnere scrive un libro in cui aveva ragione.',{p:'AAN',verso:{ALI:.6,ASP:.1},piano:1}),
 f('ad_ver15',2015,0,'muore','I verdi in cordata','Da soli mai un eletto. Si legano alla corda dei socialisti, che in salita pesa meno.',{p:'AVE',verso:{APS:.85},piano:1}),
 f('ad_ul23',2023,0,'muore','Sant Julià vota come gli altri','Dopo ventisei anni la lista della parrocchia non si presenta. Nessuno sa dire quando abbiano smesso di essere forestieri.',{p:'AUL',verso:{ADA:.5},piano:1}),
 f('ad_ae',2020,3,'nasce','Una consigliera contro tutti','È uscita dal gruppo, filma le sedute e dice che l’Europa si mangerà il Principato. In un anno ha più seguito lei dell’intero Consiglio.',{n:'AEN',ref:'AD:AEN',da:{ALI:.35,ADA:.1,AUL:.3,APS:.06},v:11}),
 f('ad_acc',2021,2,'scinde','Ne restano due metà','I liberali si dividono su chi debba fare il ministro degli Esteri. Chi perde fonda Azione.',{p:'ALI',n:'AAC',ref:'AD:AAC',da:{ALI:.45},mp:.4,v:4.5}),
 f('ad_con',2022,3,'nasce','Chi non può abitare dove è nato','Uno stipendio medio, un affitto medio: resta l’abbonamento dell’autobus. Un economista di trent’anni riempie le sale parlando di metri quadrati.',{n:'ACO',ref:'AD:ACO',da:{APS:.3,ASP:.5,ADA:.07},v:19}),
 f('ad_lib23',2024,0,'muore','I liberali senza lista','Quattro e sette per cento, nessun eletto. Il più vecchio partito del Principato chiude per la seconda volta; la chiave la tengono.',{p:'ALI',verso:{AAC:.35,ADA:.35,AEN:.15},piano:1}),
 f('ad_sdp23',2023,0,'muore','Il presidente torna a casa','Il piccolo partito corre nella lista di quello grande da cui era uscito dieci anni fa. Nessuno cita le interviste.',{p:'ASP',verso:{APS:.7},piano:1})];
const EA=A.leggi('sgad',`@1994|0|ist|Si può fare un sindacato?|La Costituzione dice di sì, ma nessuno sa come. Fino a ieri chi provava a fondarne uno poteva essere accompagnato alla frontiera. Due residenti su tre sono spagnoli, portoghesi o francesi: lavorano qui e non votano.|012
-Una legge sui sindacati, subito|2|dem+.2|lav+6 pre+3 imp-4|Il primo sindacato nasce in un bar di Escaldes. Gli iscritti chiedono che le tessere non arrivino a casa per posta.
-Riconoscerli, senza diritto di sciopero|0|dem+.05|imp+1 lav+1|Uno sciopero qui non c’è mai stato. Gli albergatori vorrebbero continuare a dirlo.
-Ne riparliamo|-2|dem-.15|imp+4 lav-5|La legge arriverà nel 2009, e si applicherà nel 2018.
@1994|3|gov|Il banchiere senza maggioranza|Chi ha scritto la Costituzione governa da un anno, e oggi scopre che cosa dice della sfiducia. Vorrebbe un’imposta sui redditi. In Consiglio hanno tutti un negozio, un albergo o un cugino che ce li ha.|100
-Ritirare l’imposta|0|un-3|imp+4 cet+2 lav-2|L’imposta sul reddito arriverà dopo vent’anni. La proporranno gli stessi che stasera applaudono.
-Tassare solo le banche|2|rev+.25 prem+10|pre+3 lav+3 imp-3|Le banche sono cinque e le conoscono tutti. Pagano, e per un anno smettono di offrire il pranzo di Natale.
-Andare avanti comunque|-3|un-8 ur+1|lav+3 cet-3 imp-6|Quindici voti contro. È la prima sfiducia in settecento anni, e c’è una certa emozione.
@1997|3|eco|Le sigarette nello zaino|Il Principato importa dall’Inghilterra più sigarette di quante ne potrebbero fumare i suoi abitanti in dieci anni, neonati compresi. Tornano indietro di notte, a spalla, per i sentieri. Bruxelles ha mandato gli ispettori, con gli scarponi.|010
-Il contrabbando diventa reato|3|eu+7 rev-.3|cet+2 imp-3 rur-4|Nei bar di montagna c’è improvvisamente posto. Un vecchio restituisce lo zaino «che gli avevano prestato».
-Limiti all’importazione|1|eu+3 rev-.1|imp-1|Le sigarette calano di metà. Aumenta, chissà perché, il profumo.
-Qui non è vietato|-4|eu-9 rev+.2|rur+4 imp+3 stu-2|Spagna e Francia fermano ogni auto per sei ore. È alta stagione.
@2000|1|eco|Nella lista dei paradisi|A Parigi hanno pubblicato i nomi dei trentacinque paradisi fiscali. Andorra c’è, tra Anguilla e Antigua, in ordine alfabetico. I banchieri fanno sapere che è un onore di cui avrebbero fatto a meno.|121
-Promettere trasparenza entro cinque anni|1|eu+5 prem-10|cet+2 stu+3 imp-3|La promessa scade in silenzio. La lista, nel frattempo, si è ridotta a tre nomi, e uno è il nostro.
-Il segreto bancario è un diritto|-2|eu-7 prem+10|imp+5 stu-4|Nelle brochure lo chiamano «discrezione». Funziona benissimo per altri nove anni.
-Trattare solo con Francia e Spagna|1|eu+1|cet+1|Due vicini, due lingue, tre anni di riunioni.
@2001|3|eco|Un Paese senza moneta|Qui si è sempre pagato in pesete e in franchi, senza che nessuno l’abbia mai scritto. Il primo gennaio spariscono tutte e due. Nei cassetti degli alberghi ce ne sono sacchi, alcuni difficili da spiegare.|000
-Euro anche qui, di fatto|3|eu+3|cet+3 imp+3|Le banche cambiano sacchi per sei mesi. Molte domande, nessuna scritta.
-Euro, e chiedere un accordo per coniarlo|3|eu+5|cet+2 imp+2 stu+1|Ci vorranno dieci anni, e undici pagine di leggi da copiare.
-Una moneta propria, il diner|-4|prem+40 eu-4|rur+2 imp-5|Le monete da collezione vanno a ruba. Per il pane si continua a pagare in altro.
@2002|2|inf|Il tunnel sotto il passo|Il valico più alto dei Pirenei chiude a ogni nevicata, e con lui la strada per la Francia. Il tunnel è finito: tre chilometri, duemila metri di quota e un pedaggio. Una parte arriva su terra francese, cosa di cui ci si è accorti dopo.|010
-Aprirlo e regalare il pezzo di montagna|3|eu+3 gp+.05|imp+3 rur+2|È il primo cambio di confine fra i due Stati dal 1278. Si scambiano quindicimila metri quadri di sassi.
-Aprirlo, senza pedaggio per i residenti|3|cost+.05 gp+.05|cet+3 rur+4|Chi va a sciare in Francia è contento. Chi viene a comprare, pure.
-Prima la strada del Sud|1|cost+.1|rur+2 imp+1|Le code per la Spagna si accorciano di un semaforo.
@2006|0|soc|Abita qui, non vota|Due abitanti su tre sono stranieri. Per il passaporto servono venticinque anni di residenza, e bisogna rinunciare al proprio. Un muratore arrivato da Viana do Castelo nel 1982 chiede, per favore, di poter votare per il sindaco.|012
-Passaporto dopo quindici anni|1|dem+.2 eu+3|gio+4 pre+4 rur-5 pen-3|Mille domande il primo mese. Il muratore sbaglia la data di nascita di un conte del Duecento, e passa lo stesso.
-Voto solo nelle parrocchie, per i residenti storici|2|dem+.15|pre+3 stu+2 rur-2|A Encamp, per la prima volta, un comizio in portoghese.
-Venticinque anni vanno bene|-1|eu-1|pen+4 rur+4 pre-4|Ne mancano uno e mezzo, al muratore. Ha pazienza; ha fatto lui metà delle case da cui glielo spiegano.
@2009|0|est|Il principe minaccia di andarsene|A Parigi il presidente, che qui è principe per successione ai conti di Foix, dice che se non si apre il segreto bancario rinuncerà al titolo. Nessun principe ha mai minacciato di dimettersi per le tasse degli altri.|010
-Aprire i conti ai giudici stranieri|2|eu+9 prem-10 gp-.03|cet+2 stu+4 imp-4|Si firma a Parigi, in una sala con lo stemma. Nella settimana seguente si riempiono molte valigie, in uscita.
-Aprire, ma solo su richiesta motivata|2|eu+5|cet+2 imp-1|La richiesta deve indicare nome, conto e filiale. Chi ha già tutto questo, di solito, non chiede.
-Un principe ce l’abbiamo già|-3|eu-9 prem+25|rur+3 imp+3 stu-4|Il vescovo fa sapere che preferirebbe non essere citato.
@2009|3|lav|Il ponte di Dos Valires|Sabato a mezzogiorno è crollata l’armatura del ponte più alto del Paese, durante il getto. Cinque operai morti, sei feriti. Tutti portoghesi. Il presidente del Portogallo ha telefonato prima che i giornali uscissero.|001
-Lutto, indagine e ispettori in ogni cantiere|5|cost+.06|lav+6 pre+4 cet+3 imp-3|Fino a ieri gli ispettori erano tre. Il processo durerà più del ponte.
-Lutto nazionale e risarcimenti|3|cost+.03|lav+3 pre+3|Sulla targa i nomi sono scritti giusti, accenti compresi. Ci ha pensato la figlia di uno di loro.
-Riaprire presto il cantiere|-7|gp+.01|lav-7 pre-5 imp+2|Il lunedì non si presenta nessuno. Nemmeno gli andorrani, che là dentro erano due.
@2019|3|dir|Tre ragazze e una denuncia|Andorra è, con Malta e il Vaticano, l’ultimo Paese d’Europa dove abortire è sempre vietato. Una donna lo ha detto all’ONU, e la polizia l’ha convocata. Uno dei due principi è un vescovo: se la legge passa, dice Roma, lascia il trono.|012
-Togliere il carcere, e trattare con il vescovo|2|dem+.1 un-3|stu+4 gio+4 cet+2 pen-2|Si parla di tutto, tranne della parola. A Tolosa e a Barcellona continuano a riconoscere l’accento.
-Legalizzarlo, e vedere chi si dimette|0|dem+.2 un-10|stu+8 gio+7 rur-6 pen-6|Il Consiglio scopre che una Costituzione con un principe solo non sta in piedi. Si cerca un avvocato, poi un secondo.
-Non se ne parla|-3|dem-.15 eu-2|rur+4 pen+4 stu-7 gio-6|Novecento persone in piazza con i fazzoletti viola. In proporzione, a Parigi, sarebbero novecentomila.
@2022|1|soc|Gli youtuber e gli affitti|Sono arrivati in trecento, con la residenza, le macchine e le dirette: qui pagano il dieci per cento. Un’infermiera paga di affitto tre quarti dello stipendio e sta cercando casa in Spagna, dove tornerebbe ogni sera.|012
-Blocco degli affitti|3|gp-.05 un-2|pre+6 gio+5 lav+4 imp-5|Il blocco è temporaneo dal 2019. Gli appartamenti nuovi, invece, sono in vendita.
-Residenza solo a chi deposita e investe|2|rev+.2|cet+3 imp-1 stu+2|La cauzione sale a cinquantamila euro. Uno di loro ci fa un video.
-Il mercato si aggiusta|-5|gp+.05|imp+5 gio-6 pre-6|Si aggiusta in Spagna. La mattina, alla frontiera, c’è la coda delle infermiere.`);
A.add('AD',{nome:'Andorra',da:1993,solo:1,reg:1,cap:[['AD1993',-129],['AD2011',-59],['AD2015',-43],['AD',0]],euro:1999,
 nom:{},veti:{APS:['ADA','ALB'],ADA:['APS'],AAN:['APS'],ASP:['ADA'],AIN:['ACN'],ACN:['AIN'],AEN:['ACO','APS'],ACO:['AEN']},gov0:{},monB:MP,
 /* k = quante pesete valeva allora un euro di oggi; PIL in miliardi di pesete */
 mon:[[-129,{k:88,gdp:130}],[Q(1999),{k:104,gdp:200}],[0,{k:166.386,gdp:650}]],
 econ:[[1998,{gpot:3.6,ustar:.8,pit:2.6,rn:3}],[2004,{gpot:4,ustar:.8,pit:3,rn:2}],[2008,{gpot:0,ustar:2,pit:2.4,rn:2}],[2019,{gpot:2.2,ustar:1.8,pit:1.8,rn:1}]],
 camere:[],
 voti:[[1993,3,{AGR:26.4,ALB:22,ANO:19.1,ACN:17.2,AIN:15.3}],[1997,0,{ALB:42.3,AGR:28.3,ANO:17.6,AIN:11.8,AUL:2.5}],[2001,0,{ALB:46.2,APS:30,AGR:23.8,AUL:2.5}],[2005,1,{ALB:41.2,APS:44.3,AGR:11,AVE:3.5}],[2009,1,{APS:45,ALB:25.3,AGR:7,AAN:18.9,AVE:3.2,AUL:2.5}],[2011,1,{ADA:54.5,APS:34.4,AAN:6.6,AVE:3.3,AUL:5}],[2015,0,{ADA:37,ALI:27.7,APS:23.5,ASP:11.7}],[2019,1,{ADA:35.1,APS:30.6,ALI:12.5,AUL:10.4,ASP:5.9}],[2023,1,{ADA:32.7,ACO:21.4,APS:21.1,AEN:16,ALI:4.7,AAC:4.3}],[2026,0,{ADA:32,ACO:24,AEN:20,APS:17,AAC:4}]],
 spinta:{},debito:[[1999,22],[2005,24],[2008,29],[2013,42],[2019,35],[2021,49]],
 volti:[[2005,0,'ALB','Albert Pintard'],[2009,0,'ALB','Joan Gabriell'],[2011,3,'APS','Pere Llopis'],[2017,3,'ALI','Jordi Gallart'],[2018,2,'AUL','Josep Pintard'],[2019,0,'ADA','Xavier Espert']],
 fatti:FA,eventi:EA,
 guida:[['La storia lunga di Andorra','Comincia nel 1993, con la prima Costituzione: prima comandavano due principi e non c’erano partiti. I consiglieri sono 28: metà li danno le sette parrocchie, due a testa alla lista più votata, metà una lista nazionale. Vincere di poco in ogni parrocchia vale una maggioranza larghissima. Il partito di centrodestra cambia nome tre volte: seguilo, oppure aspetta che si divida. Si paga in pesete e in franchi fino all’euro.']]});
})();
