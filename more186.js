/* ===== v174: la storia lunga — Irlanda, 1948–oggi =====
   Risultati elettorali: tabelle di Wikipedia (en) lette il 26/12/2026; dettagli d'epoca in parte a memoria. Nomi e volti di fantasia; quelli veri nell'Excel («IELUNGA» e capitoli). PIL, prezzi e debito sono stime. */
(function(){
const A=SAGA171,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('ie_nl',1950,1,'fonde','Due partiti laburisti e una stanza','Si erano divisi nel 1944 perché uno accusava l’altro di essere pieno di comunisti, che nell’isola erano circa duecento. Adesso siedono nello stesso governo e si imbarazzano a salutarsi. Tornano uno.',{a:'LAB',b:'NLP',tieni:.9}),
 f('ie_sfo',1957,0,'nasce','Eletti che non si siedono','Gli attacchi alle caserme del Nord hanno fatto due morti e due canzoni. Il vecchio partito dei ribelli presenta candidati che, se eletti, non metteranno piede in Parlamento: non lo riconoscono.',{n:'SFO',o:{name:'Noi Stessi, vecchia scuola',leader:'Paddy McLoughran',fam:'Repubblicani astensionisti',color:'#2f5d46',pos:[-2,5,7],sg:'SF'},da:{CNP:.25,FF:.05,IND:.08},v:5.3}),
 f('ie_cnt',1965,0,'muore','I figli della terra se ne vanno in città','Il partito dei piccoli contadini dell’Ovest non presenta più nessuno. Il capo torna alle vacche; gli elettori, in gran parte, sono a Birmingham.',{p:'CNT',verso:{FG:.6,FF:.25},piano:1}),
 f('ie_cnp',1965,1,'muore','La repubblica nuova, invecchiata','Aveva vinto dieci seggi promettendo di rifare tutto: foreste, moneta, ospedali. Resta un deputato, che chiude la porta con una delibera di tre righe. Il fondatore vincerà il Nobel per la pace, altrove.',{p:'CNP',verso:{FF:.45,LAB:.35},piano:1}),
 f('ie_sfo65',1965,0,'muore','Un partito che vive in soffitta','Senza più voti e con i capi in carcere o in pensione, i repubblicani dell’astensione non si presentano. Conservano le bandiere, e qualcos’altro, in soffitta.',{p:'SFO',verso:{FF:.45,LAB:.2,IND:.15},piano:1}),
 f('ie_wp',1973,0,'nasce','Dal fucile al ciclostile','L’ala «ufficiale» dei repubblicani ha dichiarato il cessate il fuoco e scoperto Marx. Si presenta alle elezioni con un programma sulle case popolari e un passato di cui si parla a bassa voce.',{n:'WP',o:{name:'Partito dei Lavoratori d’Irlanda',leader:'Tomás Mac Giollagh',fam:'Marxisti ex repubblicani',color:'#9c1f1f',pos:[-9,-5,2],sg:'WP'},da:{LAB:.05,FF:.01,IND:.05},v:1.2}),
 f('ie_pd',1985,3,'scinde','Un deputato espulso per i preservativi','Aveva detto in Aula «sto con la Repubblica» e si era astenuto su una legge che permetteva di comprare contraccettivi senza ricetta. Il suo partito l’ha cacciato. Lui ne fonda uno: meno tasse, meno vescovi. In due mesi diecimila iscritti.',{p:'FF',n:'PD',da:{FF:.09,FG:.17,LAB:.08},mp:.05,o:{name:'Democratici del Progresso',leader:'Desmond O’Mallery',fam:'Liberali',color:'#5a4fa0',pos:[7,-5,-3],sg:'PD'},v:11.8,casa:1}),
 f('ie_sf',1986,3,'nasce','Il vecchio partito si siede','Dopo sessantacinque anni il congresso repubblicano vota di accettare i seggi a Dublino. I più anziani si alzano e vanno a proseguire il congresso in un altro albergo. Il nuovo capo ha la barba, la pipa e dice di non essere mai stato quello che tutti pensano.',{n:'SF',ref:'IE2011:SF',o:{leader:'Gerard Adamson',fam:'Repubblicani',pos:[-6,1,6]},da:{FF:.02,WP:.1,IND:.12},v:1.9}),
 f('ie_grn',1988,3,'nasce','Una lettera al giornale','Un insegnante ha scritto a un quotidiano per sapere se altri, come lui, si preoccupavano dei fiumi. Hanno risposto in ottanta. Dopo qualche anno di riunioni lunghissime eleggono un deputato.',{n:'GRN',ref:'IE2011:GRN',o:{leader:'Roger Garlandy',fam:'Ecologisti'},da:{LAB:.05,FG:.02,PD:.05},v:1.5}),
 f('ie_dl',1992,0,'scinde','Sei su sette','Negli archivi di Mosca è spuntata una lettera che chiede soldi, firmata da due dirigenti. Il capo e altri cinque deputati su sette lasciano il partito dei lavoratori e ne fondano uno con un nome più leggero.',{p:'WP',n:'DL',da:{WP:.72},mp:.86,o:{name:'Sinistra Democratica Irlandese',leader:'Proinsias De Rosa-Kelly',fam:'Sinistra riformista',color:'#c2185b',pos:[-7,-6,-3],sg:'DL'},v:2.8,casa:1}),
 f('ie_wp97',1997,1,'muore','L’ultimo dei lavoratori','Un consigliere a Cork, una sede a Dublino, molte copie di un giornale. In Parlamento non si torna.',{p:'WP',verso:{LAB:.3,SF:.4},piano:1}),
 f('ie_dl99',1999,0,'fonde','I nuovi arrivati prendono le chiavi','Quattro deputati della sinistra democratica entrano nel vecchio partito laburista. In tre anni ne saranno i capi: alcuni laburisti si domandano chi si sia fuso in chi.',{a:'LAB',b:'DL',tieni:.8}),
 f('ie_pd09',2008,3,'muore','Chiuso per avere avuto ragione','Dodici anni di governo, tasse dimezzate, banche senza sorveglianza. Restano due deputati. Il congresso di scioglimento vota puntuale, come tutto quello che facevano.',{p:'PD',verso:{FG:.55,FF:.2,IND:.15},piano:1}),
 f('ie_pbp',2010,3,'nasce','Contro la tassa sull’acqua, prima della tassa','Trotskisti di due famiglie diverse decidono di odiarsi un po’ meno. Bussano nei quartieri dove nessuno bussa da quando sono finiti i soldi.',{n:'PBP',ref:'IE2011:PBP',o:{},da:{LAB:.08,SF:.08,IND:.06},v:2.2}),
 f('ie_sd',2015,2,'nasce','Tre leader, nessun leader','Due deputate e un deputato indipendenti fondano un partito alla scandinava, con tre capi alla pari. Dopo un anno uno se ne va, e funziona meglio.',{n:'SD',ref:'IE2020:SD',o:{leader:'Catherine Murtagh'},da:{LAB:.22,IND:.08,GRN:.08},v:3}),
 f('ie_aon',2019,0,'scinde','Il voto di coscienza','Il partito repubblicano è ora a favore dell’aborto e i suoi deputati devono votare insieme. Uno, di un paese sul confine, non lo fa. Sospeso due volte, fonda un partito: economia di sinistra, morale della nonna.',{p:'SF',n:'AON',ref:'IE2020:AON',o:{leader:'Peadar Toland'},da:{SF:.05,FF:.03,IND:.04},mp:.04,v:1.9,casa:1})];
const EV=A.leggi('sgie',`@1948|1|soc|Un tisico in ogni casa|La tubercolosi uccide tremila persone l’anno, quasi tutte giovani, e nelle famiglie si dice sottovoce «è delicato di petto». Il nuovo ministro della Sanità ha trentadue anni e ha perso per quella malattia padre, madre e due sorelle.|000
-Spendere subito il fondo delle lotterie|4|cost+.15 debt+.6|lav+4 pre+5 gio+3|Duemila letti in due anni. Il ministro visita i cantieri di sera, guidando lui. Il fondo doveva durare sette anni e non dura.
-Una costruzione alla volta|0|cost+.05|cet+1 pre-2|La lista d’attesa per il sanatorio è più lunga della malattia.
-Vaccini e radiografie nei villaggi|2|cost+.06|rur+4 pre+2|Un furgone con la croce rossa gira i mercati. C’è chi si fa la lastra due volte, perché è gratis.
@1949|1|est|Fuori dal Commonwealth|Il primo ministro l’ha annunciato in Canada, a sorpresa, forse dopo una cena in cui gli hanno messo davanti il modellino di un cannone di Derry. Ora bisogna farlo: a Pasqua l’Irlanda diventa repubblica anche per gli inglesi.|000
-Proclamarla, con ventuno colpi di cannone|4||rur+3 pen+4 stu+2|Folla sul ponte, bandiera, pioggia. Londra risponde con una legge: il Nord resta suo finché lo vuole il Nord.
-Repubblica, ma dentro il Commonwealth|-1||cet+1 rur-4 imp+2|Tra un anno l’India farà proprio così. Qui l’idea resta indigesta fino al dolce.
-Restare come siamo|-3||pen-4 rur-4 imp+1|Nessuno sa spiegare che cosa siamo. È la soluzione a cui il Paese era più abituato.
@1951|1|soc|Madri, bambini e vescovi|Il ministro vuole cure gratuite per ogni madre e ogni figlio fino a sedici anni, senza guardare al reddito. I medici temono per le parcelle, i vescovi per l’educazione ginecologica. Hanno scritto una lettera, molto gentile.|012
-Farlo lo stesso|1|cost+.12 ur+4|pre+5 stu+5 gio+3 rur-5 pen-5|Dai pulpiti si legge una pagina sul comunismo. Alla porta degli ambulatori ci sono le madri, che dai pulpiti hanno appena sentito che era gratis.
-Cure gratuite solo ai poveri|0|cost+.05|pre+2 rur+1 stu-2|I vescovi trovano il testo «migliorato». Due anni dopo se ne farà uno quasi uguale, chiamandolo in un altro modo.
-Ritirarlo e far dimettere il ministro|-4|dem-.3|stu-6 pre-5 lav-4 pen+3|Il ministro consegna tutta la corrispondenza ai giornali. Per la prima volta il Paese legge chi comanda, con i timbri.
@1955|3|est|Finalmente seduti|Dopo nove anni di veti sovietici l’Irlanda entra all’ONU. La prima questione è dove mettersi: con gli americani, con chi era colonia, o in un angolo a prendere appunti.|011
-Con chi era colonia|2|us-3|stu+4 cet+1|Si propone di discutere della Cina. Il cardinale di New York è molto deluso; a Pechino, mezzo secolo dopo, se lo ricordano ancora.
-Con gli americani|1|us+4|imp+2 pen+2 stu-2|Voto sicuro. In cambio, una visita: tra otto anni arriverà davvero, con la famiglia.
-Mandare soldati in missione di pace|3|cost+.02|cet+3 pen+2|Partono per il Libano, poi per il Congo, in uniformi di lana pesante. A quaranta gradi.
@1958|3|eco|Il libro grigio|Quarantamila persone emigrano ogni anno; una vignetta mostra l’isola con il cartello «in vendita». Un funzionario di quarantun anni ha scritto un piano: basta dazi, basta campi vuoti, che vengano gli stranieri ad aprire fabbriche.|120
-Aprire agli stranieri, zero tasse sull’export|3|gp+.07 rev-.05 t.05x12|imp+6 lav+3 rur-1|Trent’anni di dazi spariscono in dieci. A Shannon, dove gli aerei ormai non si fermano più per il carburante, nasce una zona franca: i cinesi verranno a copiarla.
-Fabbriche di Stato|1|cost+.2 gp+.02|lav+4 imp-3|Zucchero, torba, acciaio e una linea aerea. Perdono un poco tutte, tranne la torba, che brucia.
-Proteggere quello che c’è|-3|gp-.02|imp+1 rur+2 gio-5|Le scarpe irlandesi restano care e strette. I piedi continuano ad andare a Liverpool.
@1963|1|est|Quattro giorni di giugno|Arriva il presidente americano, pronipote di un bottaio di Wexford. A Dublino hanno finito le bandierine. Chiede una tazza di tè in casa dei cugini; i cugini hanno fatto rifare il cortile.|000
-Chiedergli aerei e fabbriche|3|us+3 shock-.1|imp+4 cet+2|Risponde con una battuta e una lista di telefoni. La lista, più della battuta, si rivelerà utile.
-Parlargli dell’isola divisa|1|us-1|rur+3 pen+3|Cambia discorso con enorme eleganza.
-Solo festa|4||pen+4 gio+4 cet+2|«Tornerò in primavera.» In novembre, nelle cucine, si gira la sua foto verso la candela.
@1966|2|soc|Il ministro e la scuola gratis|Un terzo dei ragazzi smette a tredici anni. Il ministro dell’Istruzione l’ha chiamata «una macchia scura» e, un sabato sera, davanti ai giornalisti, ha promesso scuola superiore e autobus gratis per tutti. Al Tesoro non l’aveva detto.|010
-Confermare tutto|6|cost+.25 gp+.05|gio+7 rur+5 lav+5 cet+3|Arrivano gli autobus gialli. Gli iscritti raddoppiano in otto anni, e trent’anni dopo qualcuno scoprirà di avere il personale più istruito d’Europa.
-Confermare, ma a tappe|1|cost+.1|gio+2 rur+1|Quest’anno gli autobus. L’anno prossimo, forse, la scuola dove vanno.
-Smentire il ministro|-5||gio-6 stu-5 rur-3|Lunedì mattina il ministro è l’uomo più popolare del Paese, e voi no.
@1969|2|sic|Non possiamo stare a guardare|A Derry si combatte da due giorni tra polizia e quartieri cattolici; a Belfast bruciano intere strade. Migliaia passano il confine con i materassi sul tetto. La televisione aspetta un discorso.|011
-Ospedali da campo al confine|3|cost+.03 ur+3|rur+3 cet+3 pen+2|I dottori militari curano ustioni e svenimenti. Al Nord credono che dietro ci siano i carri armati. Dietro c’è un prato.
-Mandare l’esercito oltre il confine|-4|ur+8 eu-4 us-4 mi-6 prem+20|rur+4 imp-7 cet-5|Ottocento uomini con quaranta camion, contro l’esercito britannico. Un generale chiede se il piano prevede anche il ritorno.
-Chiedere i caschi blu|1|us-1|cet+2 stu+2|Londra risponde che è una questione interna. L’ONU risponde che ha sentito Londra.
@1970|1|scan|Fucili nel deposito del monastero|Due ministri sono accusati di avere usato i soldi per i profughi del Nord per comprare armi in Germania. Le casse dovevano arrivare con un volo di linea, come «macchinari». Il capo della polizia l’ha saputo prima di voi e vi ha svegliato.|000
-Licenziarli alle tre di notte|2|dem+.3 ur+3|cet+4 rur-4 stu+1|Il comunicato esce alle due e cinquanta. In tribunale vengono assolti; uno dei due, tra nove anni, siederà alla vostra scrivania.
-Lasciarli dimettere piano piano|-2|dem-.1|cet-2 rur+1|Uno ha un incidente a cavallo proprio quel giorno. Il cavallo non rilascia dichiarazioni.
-Coprire tutto|-7|dem-.4 us-3|cet-6 stu-5|Il capo dell’opposizione ha una busta. L’ha ricevuta anche lui, dallo stesso poliziotto.
@1972|1|est|Cinque su sei|Il trattato con la Comunità europea è firmato. I contadini hanno fatto i conti: il burro si venderà al doppio. I pescatori hanno fatto i conti anche loro. A maggio si vota.|000
-Votare Sì|6|eu+7|rur+8 imp+5 cet+3 lav-2|Ottantatré per cento. Per la prima volta da settecento anni, qualcuno di importante a cui rivolgersi non è a Londra.
-Sì, ma le acque restano nostre|2|eu+3|rur+5 cet+1|Dodici miglia per dieci anni. All’undicesimo arrivano gli spagnoli, con un motore migliore.
-Votare No|-4|eu-7 prem+8|rur-6 imp-6 stu+2|Gli inglesi entrano da soli. Il vostro burro, che andava tutto lì, resta sul molo.
@1974|1|sic|Un venerdì alle cinque e mezza|Tre autobombe a Dublino, un’altra a Monaghan un’ora e mezza dopo: trentatré morti. Venivano dal Nord. In tre mesi la polizia ha già chiuso l’indagine, e alcuni reperti sono finiti in un laboratorio di Belfast.|000
-Riaprire le indagini, anche contro Londra|1|ur+2 dem+.2|cet+3 pen+2 stu+3|Chiudono molte porte, con molta cortesia. I parenti cominciano ad andarci da soli, ogni anno, il diciassette di maggio.
-Più soldati al confine|2|cost+.1 mi+2|cet+3 rur+1|Trecento strade attraversano il confine. Ne chiudono centotrenta con il cemento; i contadini lo tolgono di domenica.
-Non dire niente per non peggiorare le cose|-4|dem-.2|cet-5 lav-3 stu-4|Trent’anni dopo un giudice scriverà che il governo «mostrò poco interesse».
@1977|1|eco|Tutto gratis|Per vincere si è promesso molto: via la tassa sulla casa, via il bollo dell’auto, mille sterline a chi compra la prima abitazione. Hanno vinto con ottantaquattro seggi su centoquarantotto. Adesso c’è da farlo.|012
-Mantenere ogni promessa|3|rev-.7 cost+.3 debt+2|cet+6 lav+4 rur+2 imp+1|Mai così felici. Il conto arriva in una busta separata, tra quattro anni.
-Un taglio all’anno|0|rev-.25|cet+1 lav+1|«Avevano detto subito.» Lo dicono tutti, subito.
-Prima i conti|-5||cet-6 lav-5 imp+2|L’opposizione stampa il vostro programma e lo distribuisce nelle vostre circoscrizioni. Le costa pochissimo.
@1979|0|eco|La sterlina si stacca|Dal 1826 una sterlina irlandese vale una sterlina inglese. L’Europa ha inventato un sistema monetario: Londra non entra. Se Dublino entra, tra qualche settimana le due monete non saranno più uguali.|000
-Entrare|2|eu+5 prem-5|imp+2 cet+2 rur+2|Il trenta marzo, alle undici, un cambiavalute di Dundalk vende la prima sterlina a novantanove centesimi e mezzo. Non sa se vergognarsi.
-Restare con Londra|-1|eu-4|imp+2 rur-3|Comodo, soprattutto per Londra.
-Entrare, ma farsi pagare|3|eu+3 cost-.08|cet+2 rur+3|Prestiti agevolati per cinque anni. A Bruxelles si comincia a riconoscere l’accento.
@1981|1|sic|Dieci uomini che non mangiano|In un carcere vicino a Belfast i detenuti dell’IRA chiedono di non essere trattati come criminali. Il primo digiuna da due mesi e intanto è stato eletto deputato a Westminster. La signora a Londra ha detto che un delitto è un delitto.|100
-Mediare, anche di nascosto|1|us+1|rur+2 stu+3 cet+1|Un prete va e viene con dei foglietti. Dieci bare, poi le famiglie dicono basta. Le richieste vengono accettate quasi tutte, quando non serve più.
-Con loro, apertamente|-2|ur+4 us+1|rur+4 stu+2 cet-4 imp-4|Due di loro vengono eletti anche qui, dal carcere. Uno era il seggio che vi serviva.
-Silenzio|-3|ur+3|rur-4 pen-2|Sulle strade del confine compaiono bandiere nere. Nessuno sa chi le mette, tutti sanno chi.
@1983|2|soc|L’ottavo emendamento|L’aborto è già vietato da una legge del 1861. Un comitato vuole scriverlo anche in Costituzione: la vita del nascituro uguale a quella della madre. Il procuratore generale avverte che la frase è ambigua, e che un giorno qualcuno dovrà interpretarla.|112
-Metterlo ai voti com’è scritto|1|dem-.1|rur+5 pen+5 stu-6 cet-1|Due su tre. L’ambiguità resta lì, in attesa di una ragazza di quattordici anni.
-Un testo più prudente|-1||cet+1 rur-3 stu-1|L’Aula lo boccia, dopo undici ore, per eccesso di prudenza.
-Niente referendum|-3|ur+2|stu+5 gio+3 rur-6 pen-6|Dal pulpito si leggono i nomi. Il vostro è il terzo, in ordine alfabetico.
@1985|3|est|Una firma a Hillsborough|Per la prima volta Londra è disposta a dare a Dublino voce in capitolo sul Nord: un segretariato, riunioni regolari, «consultazione». Gli unionisti saranno furiosi. In cambio si riconosce che senza il loro consenso il Nord non cambia padrone.|100
-Firmare|4|us+3 ur-2|cet+5 imp+2 rur-1|Duecentomila unionisti in piazza con il cartello «Ulster dice No». È la prima volta che ce l’hanno con Londra quanto con voi.
-Firmare solo se si parla di unità|-1|us-1|rur+3 cet-2|La signora ha già risposto l’anno scorso, contando sulle dita: «Out. Out. Out».
-Rifiutare|-3|us-3|rur+2 cet-4 imp-2|Un senatore americano, di nome irlandese, manda una lettera fredda come un martini.
@1987|1|eco|Il debito più pesante d’Europa|Ogni sterlina di tasse sul reddito va via in interessi. Emigrano quarantamila giovani l’anno, stavolta laureati. In campagna elettorale avevate appeso manifesti contro i tagli alla sanità.|122
-Un patto con sindacati e imprese|3|cost-.5 prem-25 gp+.04|imp+5 lav+2 dip-3|Salari fermi in cambio di meno tasse. L’opposizione, per una volta, promette di non opporsi. Quasi nessuno all’estero ci crede; tra dieci anni ci faranno dei convegni.
-Tagliare e basta|-4|cost-.8 prem-35 shock+.2|imp+4 pen-6 lav-5 dip-6|Seimila letti d’ospedale in meno. I manifesti di prima sono ancora appesi: nessuno ha i soldi per toglierli.
-Non tagliare niente|-1|prem+40 debt+3|lav+3 pen+3 imp-6|Arriva una telefonata da Washington. È un fondo, non un parente.
@1990|3|gov|Una donna al Parco|Nessuno credeva che un’avvocata di sinistra potesse vincere la presidenza. Poi il favorito è inciampato in una telefonata registrata. Lei ha ringraziato «le donne d’Irlanda, che invece di dondolare la culla hanno fatto dondolare il sistema».|100
-Lasciarle lo spazio che chiede|4|dem+.2 us+1|stu+6 cet+3 gio+3 rur-1|Mette una lampada accesa alla finestra della cucina, per chi è emigrato. Costa pochi centesimi l’anno ed è la cosa più citata del decennio.
-Ricordarle che il presidente non parla|-2||stu-4 pen+1|Parla lo stesso, ma in modo che non ci si possa lamentare.
-Mandarla sempre all’estero|1|us+2 eu+1|imp+2 cet+1|È la prima in Somalia, la prima in Ruanda, la prima a prendere il tè con la regina. All’estero la vogliono tenere.
@1992|0|soc|Il caso X|Una ragazza di quattordici anni, violentata da un conoscente di famiglia, è incinta e vuole morire. I genitori l’hanno portata in Inghilterra e hanno chiamato la polizia per sapere se il DNA serviva come prova. Un giudice ha ordinato a tutti di tornare indietro.|010
-Garantire la libertà di viaggiare e di informarsi|3|dem+.2|stu+5 gio+4 cet+3 rur-2|La Corte suprema la lascia partire. A novembre si vota: sì a viaggiare, sì a informarsi, no a tutto il resto.
-Aspettare la Corte|-2|dem-.1|stu-3 cet-1|La Corte decide in nove giorni. Voi, in ventuno anni, non scriverete la legge che la Corte chiede.
-Difendere l’ordine del giudice|-7|dem-.4 eu-3 us-2|stu-9 gio-7 cet-6 pen+1|Diecimila ragazze davanti al Parlamento. Hanno tutte quattordici anni, dice il cartello.
@1995|3|soc|Novemila voti|Il divorzio è vietato dalla Costituzione. Ottantamila persone vivono separate, spesso con un’altra famiglia che per la legge non c’è. I manifesti contrari dicono: «Ciao divorzio, ciao papà».|100
-Fare campagna per il Sì|2|dem+.1|stu+6 cet+3 lav+2 rur-4|Cinquanta virgola ventotto. Quel giorno a ovest pioveva forte e molti sono rimasti a casa: c’è chi ringrazia il meteo.
-Restare neutrali|-1||cet-1 stu-3|I volontari chiedono volantini. Mandate dei pieghevoli con le regole del voto.
-Contro|-2|dem-.1|rur+5 pen+4 stu-7 cet-3|Vince il Sì lo stesso. Vostro cognato, l’anno dopo, vi presenta la nuova moglie.
@1998|1|est|Il venerdì santo|Dopo ventidue mesi e tre notti senza dormire, a Belfast c’è un testo: al Nord governano insieme, l’IRA consegna le armi, e l’Irlanda toglie dalla Costituzione la pretesa su tutta l’isola. Ci vogliono due referendum, lo stesso giorno, di qua e di là.|000
-Sì, e cambiare la Costituzione|8|us+4 eu+2 ur-5|cet+7 stu+5 rur+2 imp+5|Novantaquattro per cento qui, settantuno là. In agosto una bomba a Omagh fa ventinove morti. L’accordo resiste, proprio per quello.
-Sì, ma la Costituzione non si tocca|-3|us-3|rur+3 cet-4 imp-3|Gli unionisti si alzano dal tavolo. Il senatore americano, che ha mediato per due anni, chiede dove può trovare un tè.
-Aspettare le armi|-2|ur+4|cet-2 imp-1|Le armi aspettano voi.
@2001|1|est|Un no inatteso|Un trattato europeo che nessuno ha letto è bocciato dal cinquantaquattro per cento, con due irlandesi su tre rimasti a casa. Siete il Paese che dall’Europa ha preso di più. A Bruxelles vi guardano come un figlio che ha graffiato l’auto.|010
-Rivotare, con una dichiarazione sulla neutralità|0|eu+5 dem-.2|imp+3 cet+1 stu-3|Al secondo giro vince il Sì. Nessuno chiede mai di rivotare dopo un Sì, fanno notare i contrari. Tra sette anni si replica tutto.
-Rispettare il No|1|eu-6 dem+.2|stu+4 rur+3 imp-5|Dieci Paesi dell’Est aspettano alla porta con la valigia, e sanno chi ringraziare.
-Rinegoziare la pesca, già che ci siamo|1|eu-3|rur+5 cet+1|Ottenuto: un comitato sulla pesca.
@2004|0|soc|Fuori a fumare|Dal ventinove marzo non si fuma più nei pub: è il primo Paese al mondo. Gli osti prevedono la fine della civiltà. In alcuni locali di campagna hanno chiesto se il vento di mare conta come aspiratore.|010
-Vietato ovunque, da subito|4|cost-.03|cet+4 lav+2 rur-3 pen+1|Funziona dal primo giorno, con grande stupore di tutti. Fuori dalla porta nasce una nuova forma di corteggiamento.
-Sale separate|0||rur+1 cet-1|Una parete di compensato. Il fumo, che non sa leggere, passa.
-Lasciar decidere agli osti|-2||rur+3 cet-3 stu-2|Decidono di no, tutti, alla prima riunione.
@2008|2|eco|Una notte per le banche|Il ventinove settembre, a mezzanotte passata, i banchieri sono nella stanza accanto e dicono che hanno solo un problema di liquidità. Se una non apre domani, non apre nessuna. Le sei banche devono quattrocentoquaranta miliardi: più del doppio di tutto quello che produce il Paese.|020
-Garantire tutto, a tutti|-6|debt+18 prem+120 shock+.5 eu-4|imp+2 cet-7 lav-7 pen-5|Una telefonata ai ministri a letto, uno per uno. In due anni il conto è di sessantaquattro miliardi. La più disastrosa delle sei, nelle telefonate registrate, ci rideva sopra.
-Garantire i depositi, non i creditori|-1|debt+7 prem+80 shock+.7 eu-3|cet+1 lav+1 imp-4|Francoforte richiama alle sette del mattino e non dice buongiorno.
-Lasciar fallire la peggiore|-2|debt+8 prem+100 shock+.9|cet+2 imp-6 lav-3|Davanti alla sede verde di quella banca la gente fa la coda, poi le fotografie. Le altre cinque reggono, per poco, con le vostre mani sotto.
@2010|3|eco|Uomini con la valigetta|Un fotografo ha ripreso tre signori del Fondo monetario che attraversano la strada verso la Banca centrale. Un ministro, la sera prima, aveva detto in televisione che era «finzione». Un barbone, dietro di loro, tende il bicchiere.|010
-Firmare: ottantacinque miliardi|-6|debt+10 prem-60 cost-.6 shock+.3|imp+2 lav-6 pen-6 dip-7|Un quotidiano titola con un verso di Yeats: era per questo? Il governo perderà cinquanta deputati alle prossime elezioni.
-Firmare, ma la tassa sulle imprese non si tocca|-3|debt+10 prem-60 cost-.6 eu-4 gp+.03|imp+6 lav-6 pen-5 dip-6|Parigi urla, Berlino sospira. Il dodici e mezzo resta. Le aziende americane, che avevano già il numero dell’agenzia di traslochi, riattaccano.
-Far pagare gli obbligazionisti|1|debt+4 prem+60 eu-8 shock+.4|cet+4 lav+4 imp-7|La Banca centrale europea manda una lettera. Resterà segreta per quattro anni, ma il senso era: no.
@2015|1|soc|Tornare a casa per votare|È il primo Paese al mondo a decidere con un referendum se due uomini o due donne possono sposarsi. Agli aeroporti arrivano ragazzi da Londra, da Sydney, da Nairobi, solo per un giorno, con la maglietta.|000
-Campagna per il Sì|6|dem+.1 us+1 eu+1|stu+8 gio+7 cet+5 pen-1 rur+1|Sessantadue per cento, un solo collegio contrario su quarantatré. L’arcivescovo di Dublino dice che la Chiesa ha bisogno di un controllo della realtà.
-Libertà di voto e silenzio|0||stu-3 cet+1|Vince il Sì. Alla festa vi salutano chiamandovi con il nome di un altro.
-Contro|-6||stu-9 gio-8 pen+3 rur+1|Il collegio contrario è il vostro. Per ottocento voti.
@2016|2|eco|Tredici miliardi che non volete|La Commissione europea ha stabilito che una grande azienda americana ha pagato sui profitti europei lo zero virgola zero zero cinque per cento, grazie a voi. Vi ordina di riprendervi tredici miliardi. Il governo riflette se fare ricorso, per non prenderli.|012
-Fare ricorso|-2|us+4 eu-3|imp+5 cet-3 lav-4 stu-5|Otto anni di tribunali per perdere una causa e guadagnare tredici miliardi. È successo proprio così.
-Prenderli e costruire case|4|debt-3 us-6 cost+.1|lav+6 gio+6 imp-7|Diecimila appartamenti e una telefonata molto lunga da Cupertino.
-Metterli in un conto e aspettare|0|us+1 eu+1|cet+1 stu-2|Il conto sta alla banca centrale e, visti i tassi, perde qualcosa ogni anno.
@2018|1|soc|Trentacinque anni dopo|Nel 2012 una dentista indiana è morta di setticemia in un ospedale di Galway: le avevano negato l’aborto perché il cuore del feto batteva ancora. Ora si vota per togliere l’ottavo emendamento. Un’assemblea di novantanove cittadini sorteggiati ha già detto di sì.|000
-Togliere il divieto|5|dem+.1|stu+8 gio+7 cet+4 pen-3 rur-2|Sessantasei per cento. Le stesse cifre del 1983, dalla parte opposta. Sotto il murale con il viso di lei la gente attacca bigliettini.
-Solo nei casi più gravi|-1||cet+1 stu-4 rur+1|Il sondaggio dice che il compromesso piace a tutti. Nessuno va a votarlo con la maglietta.
-Difendere l’emendamento|-5|dem-.1|stu-9 gio-8 rur+3 pen+4|A un comizio c’è chi vi stringe la mano con forza. È la stessa persona, in tutti i comizi.
@2019|3|est|Il confine nel mare|Gli inglesi escono dall’Europa e trecento strade attraversano il confine con il Nord. Se si rimettono i doganieri, qualcuno tornerà a sparare ai doganieri. Il primo ministro inglese propone una passeggiata in un albergo vicino a Liverpool.|000
-Controlli nel mare, non sulla terra|5|eu+4 us+3 ur-1|cet+4 rur+4 imp+3|Dopo tre ore di passeggiata escono «con un percorso». Gli unionisti scoprono di essere dall’altra parte di una dogana.
-Il confine duro è colpa loro, prepariamolo|-4|eu+1 ur+5|rur-6 imp-3|Un contadino di Cavan ha la stalla di qua e le mucche di là. Lo intervistano quaranta televisioni.
-Chiedere un referendum sull’unità|0|ur+3 us+1|rur+3 stu+3 cet-3|Per ora ne parlano soprattutto i titolisti.
@2023|3|sic|Una sera in O’Connell Street|Davanti a una scuola un uomo ha accoltellato tre bambini e una maestra; l’ha fermato un fattorino brasiliano, colpendolo con il casco. Due ore dopo, su internet, l’unica cosa che conta è dove è nato l’aggressore. Bruciano un tram e quattro autobus.|100
-Più polizia e telecamere|1|cost+.06 ur-2|cet+3 pen+4 stu-2|Cinquecento arresti in un anno, a partire dai video girati da loro stessi.
-Case, prima di tutto|2|cost+.3|gio+5 lav+4 cet+2|Gli affitti sono raddoppiati in dieci anni. Non è una scusa, ma è una fila molto lunga in cui qualcuno indica sempre quello davanti.
-Limiti agli arrivi|0|eu-2|rur+4 lav+2 stu-5 imp-2|Il fattorino ha ricevuto trecentocinquantamila euro di offerte per una birra. Ha detto che non aveva pensato a che lingua parlasse nessuno.`,{'sgie19721:2':()=>{S.in153=S.in153||{};S.in153.eu=2}});
EV.forEach(e=>{const c={sgie19721:()=>!intlIn('eu'),sgie20011:()=>!!intlIn('eu'),sgie20193:()=>!!intlIn('eu')};if(c[e.id])e.se=c[e.id]});
A.add('IE',{nome:'Irlanda',da:1948,solo:1,
 cap:[['IE1948',-312],['IE2011',-60],['IE2020',-24],['IE',0]],
 nom:{},veti:{SFO:['*'],WP:['FF','FG'],SF:['FG','PD'],PD:['WP','SF'],PBP:['FF','FG'],AON:['PBP','GRN']},
 euro:1999,camere:[[1960,3,'IE1948#144'],[1976,3,'IE1948#148'],[1981,0,'IE2011'],[2015,3,'IE1948#158'],[2019,3,'IE2020'],[2024,2,'IE']],gov0:{},monB:MON135.ERA.IE1948,
 /* k = quante sterline irlandesi valeva allora un euro di oggi; PIL in miliardi di sterline irlandesi */
 mon:[[-312,{k:.024,gdp:.36}],[A.Q(1955),{k:.029,gdp:.55}],[A.Q(1960),{k:.033,gdp:.67}],[A.Q(1970),{k:.053,gdp:1.65}],[A.Q(1980),{k:.18,gdp:9.4}],[A.Q(1990),{k:.39,gdp:28.6}],[A.Q(1999),{k:.48,gdp:71}],[0,{k:.787564,gdp:450}]],
 econ:[[1950,{gpot:1.9,ustar:7,pit:4,rn:4.5}],[1959,{gpot:4.2,ustar:5.5,pit:3.6,rn:5}],[1973,{gpot:3.8,ustar:7.5,pit:13,rn:9}],[1982,{gpot:2.2,ustar:14.5,pit:8,rn:13}],[1988,{gpot:5,ustar:14,pit:3,rn:8.5}],[1994,{gpot:8,ustar:9,pit:2.4,rn:6}],[2001,{gpot:4.6,ustar:4.6,pit:3.4,rn:3}],[2008,{gpot:0,ustar:11,pit:.8,rn:4}]],
 voti:[[1948,0,{FF:41.9,FG:19.8,CNP:13.2,LAB:8.7,CNT:5.6,NLP:2.6,IND:8.2}],
  [1951,1,{FF:46.3,FG:25.8,LAB:11.4,CNP:4.1,CNT:2.9,IND:9.6}],
  [1954,1,{FF:43.4,FG:32,LAB:12.1,CNT:3.8,CNP:3.1,IND:5.6}],
  [1957,0,{FF:48.3,FG:26.6,LAB:9.1,SFO:5.3,CNT:2.4,CNP:1.7,IND:6.6}],
  [1961,3,{FF:43.8,FG:32,LAB:11.6,SFO:3.1,CNT:1.5,CNP:1.1,IND:6.9}],
  [1965,1,{FF:47.7,FG:34.1,LAB:15.4,IND:2.1}],
  [1969,1,{FF:45.7,FG:34.1,LAB:17,IND:3.2}],
  [1973,0,{FF:46.2,FG:35.1,LAB:13.7,WP:1.1,IND:3.8}],
  [1977,1,{FF:50.6,FG:30.5,LAB:11.6,WP:1.7,IND:5.6}],
  [1981,1,{FF:45.3,FG:36.5,LAB:9.9,WP:1.7,IND:6.6}],
  [1982,0,{FF:47.3,FG:37.3,LAB:9.1,WP:2.3,IND:4}],
  [1982,3,{FF:45.2,FG:39.2,LAB:9.4,WP:3.3,IND:2.9}],
  [1987,0,{FF:44.1,FG:27.1,PD:11.8,LAB:6.4,WP:3.8,SF:1.9,IND:4.4}],
  [1989,1,{FF:44.1,FG:29.3,LAB:9.5,PD:5.5,WP:5,GRN:1.5,SF:1.2,IND:3.9}],
  [1992,3,{FF:39.1,FG:24.5,LAB:19.3,PD:4.7,DL:2.8,SF:1.6,GRN:1.4,WP:.7,IND:5.9}],
  [1997,1,{FF:39.3,FG:27.9,LAB:10.4,PD:4.7,GRN:2.8,SF:2.5,DL:2.5,IND:9.6}],
  [2002,1,{FF:41.5,FG:22.5,LAB:10.8,SF:6.5,PD:4,GRN:3.8,IND:10.9}],
  [2007,1,{FF:41.6,FG:27.3,LAB:10.1,SF:6.9,GRN:4.7,PD:2.7,IND:6.7}],
  [2011,0,{FG:36.1,LAB:19.5,FF:17.5,SF:9.9,PBP:2.2,GRN:1.8,IND:12.6}],
  [2016,0,{FG:25.5,FF:24.3,SF:13.8,LAB:6.6,PBP:3.9,SD:3,GRN:2.7,IND:19}],
  [2020,0,{SF:24.5,FF:22.2,FG:20.9,GRN:7.1,LAB:4.4,SD:2.9,PBP:2.6,AON:1.9,IND:12.6}],
  [2024,3,{FF:21.9,FG:20.8,SF:19,SD:4.8,LAB:4.7,AON:3.9,GRN:3,PBP:2.8,IND:17}]],
 spinta:{SF:()=>S.t<-132?1:.9+Math.max(0,50-approval())*.004,LAB:()=>.95+Math.max(0,50-approval())*.002},
 debito:[[1955,60],[1965,60],[1973,45],[1980,68],[1987,109],[1994,87],[2000,36],[2007,24],[2012,120],[2019,57]],
 volti:[[1959,2,'FF','Seán Lemasson'],[1959,3,'FG','James Dillard'],[1960,0,'LAB','Brendan Corrigan'],[1965,1,'FG','Liam Cosgrove-Hart'],[1966,3,'FF','Jack Lynott'],[1977,2,'FG','Garret Fitzmaurice'],[1977,2,'LAB','Frank Clusker'],[1979,3,'FF','Charles Haugherty'],[1981,2,'LAB','Michael O’Learey'],[1982,3,'LAB','Dick Springer'],[1987,0,'FG','Alan Duker'],[1988,1,'WP','Proinsias De Rosa-Kelly'],[1990,3,'FG','John Brunton'],[1992,0,'FF','Albert Reynard'],[1992,1,'WP','Tomás Mac Giollagh'],[1993,3,'PD','Mary Harnett'],[1994,3,'FF','Bertie Ahearne'],[1997,3,'LAB','Ruairí Quilligan'],[2001,0,'FG','Michael Noonigan'],[2001,3,'GRN','Trevor Sargeant'],[2002,2,'FG','Eoin Keane'],[2002,3,'LAB','Pat Rabbitson'],[2006,2,'PD','Michael McDowall'],[2007,2,'GRN','John Gorman'],[2007,2,'PD','Mary Harnett'],[2007,3,'LAB','Eamon Gillespie'],[2008,1,'FF','Brian Cowden'],[2011,0,'FF','Mícheál Mulcahy'],[2011,1,'GRN','Eamon Ryland'],[2014,2,'LAB','Joan Burtson'],[2016,1,'LAB','Brendan Hewson'],[2017,1,'FG','Leo Varnell'],[2018,0,'SF','Mary Lou McDermot'],[2020,1,'LAB','Alan Kellerman'],[2022,0,'LAB','Ivana Bachmann'],[2023,0,'SD','Holly Cairnes'],[2024,1,'FG','Simon Harrison'],[2024,2,'GRN','Roderic O’Gormley']],
 fatica:{norm:{io:.05,lui:.024,gra:13},hard:{io:.07,lui:.008,alt:0,gra:19,med:34,fuori:1}},
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga: Irlanda','Due grandi partiti che si dividono da una guerra civile del 1922 e un terzo, laburista, che decide chi dei due governa. Per sessant’anni il Partito della Repubblica preferisce governare da solo: batterlo vuol dire mettere insieme quasi tutti gli altri. I repubblicani di Noi Stessi entrano in Parlamento solo dal 1986. In Europa si entra nel 1973, se nel 1972 vince il Sì; nella NATO mai. Dopo il 2008 niente è più come prima. Le importanti questioni di coscienza, qui, si decidono con un referendum: nel gioco sono scelte tue.']]});
})();
