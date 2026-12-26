/* ===== v174: la storia lunga — Finlandia, 1945–oggi =====
   Risultati elettorali: tabelle di Wikipedia (en) lette il 26/12/2026; dettagli d'epoca in parte a memoria. Nomi e volti di fantasia; quelli veri nell'Excel («FILUNGA» e capitoli). PIL, prezzi e debito sono stime. */
(function(){
const A=SAGA171,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('fi_kan',1951,0,'cambia','I progressisti cambiano insegna','Erano il partito di professori e presidenti, e sono rimasti in cinque deputati. Si sciolgono e rinascono con un nome in cui, almeno, c’è il popolo.',{p:'LIB',n:'LIB',o:{name:'Partito del Popolo Liberale',leader:'Harras Kyttälä',fam:'Liberali urbani',pos:[2,-1,-1]},si:'Rifondare il partito',no2:'Restare progressisti'}),
 f('fi_tps',1957,1,'scinde','Un congresso, un voto di scarto','I socialdemocratici eleggono a capo il vecchio nemico di Mosca, settantasei anni, per un solo voto. La minoranza conta le schede tre volte, poi sbatte la porta con mezzo sindacato dietro.',{p:'SDF',n:'TPS',da:{SDF:.12,SV:.02},mp:.12,o:{name:'Unione Socialdemocratica di Operai e Contadini',leader:'Emil Skogström',fam:'Socialdemocratici di opposizione',color:'#b04a4a',pos:[-6,-2,1],sg:'TPSL'},v:1.8,casa:1}),
 f('fi_smp',1959,0,'scinde','Il direttore dei careliani','Aveva organizzato lui le case per i profughi della Carelia, e se lo ricorda più del partito. Litiga con il presidente, viene espulso dagli agrari e fonda il partito dei campi piccoli, contro «i signori grassi di Helsinki».',{p:'CE',n:'SMP',da:{CE:.08},mp:.02,o:{name:'Partito dei Piccoli Contadini',leader:'Veikko Vennala',fam:'Populisti rurali',color:'#8a6d1d',pos:[-1,4,4],sg:'SMP'},v:2.2,casa:1}),
 f('fi_ce',1965,3,'cambia','La Lega Agraria va in città','La gente lascia i campi e gli elettori con loro. Gli agrari tolgono la terra dal nome e aprono una sede a Helsinki. Ci vanno, all’inizio, i contadini in visita.',{p:'CE',n:'CE',ref:'FI2011:CE',o:{leader:'Johannes Virola',fam:'Centro rurale',pos:[0,3,1]},si:'Diventare il partito del centro',no2:'Restare la Lega Agraria'}),
 f('fi_lkp',1965,3,'cambia','Due partiti liberali in un caffè','Il partito del popolo e una lega liberale che contava un deputato si fondono. Alla cerimonia c’erano posti per tutti.',{p:'LIB',n:'LIB',o:{name:'Partito Liberale Popolare',leader:'Mikko Juvala',fam:'Liberali',pos:[1,-3,-2],sg:'LKP'},si:'Unire i liberali',no2:'Andare avanti da soli'}),
 f('fi_smp66',1966,3,'cambia','«Il popolo sa»','Un deputato solo, ma parla per dieci. Il partito dei piccoli contadini si chiama ora «rurale» e raccoglie chi parte per la Svezia con la valigia, e chi resta a guardare le case chiuse.',{p:'SMP',n:'SMP',o:{name:'Partito Rurale Finlandese',leader:'Veikko Vennala',fam:'Populisti rurali',pos:[-1,5,5],sg:'SMP'},si:'Rivolgersi a tutta la provincia',no2:'Restare il partito dei piccoli campi'}),
 f('fi_kr',1970,0,'nasce','Il primo seggio in dodici anni','La lega cristiana esiste dal 1958 e nessuno se n’era accorto. Contro la birra nei negozi e l’aborto legale trova infine diecimila voti nella provincia giusta.',{n:'KR',ref:'FI2011:KR',o:{name:'Lega Cristiana Finlandese',leader:'Raino Westerlund',fam:'Cristiani di risveglio',pos:[1,8,2]},da:{NK:.02,CE:.02,LIB:.04,SW:.02},v:1.1}),
 f('fi_sky',1972,3,'scinde','Tredici su diciotto','Il capo del partito rurale decide tutto, compreso chi può parlare. Più di metà del gruppo parlamentare se ne va in un pomeriggio e si dà un nome conciliante: «Unità».',{p:'SMP',n:'SKY',da:{SMP:.3},mp:.6,o:{name:'Partito dell’Unità Popolare',leader:'Eino Poutila',fam:'Rurali dissidenti',color:'#a08a5a',pos:[0,4,3],sg:'SKYP'},v:1.7,casa:1}),
 f('fi_pop',1973,2,'nasce','Quattro anni senza votare','Il mandato del presidente è stato prolungato con una legge. Per un gruppo di avvocati e ufficiali in pensione è troppo: fondano un partito che si chiama come la cosa che difende, la Costituzione.',{n:'POP',o:{name:'Partito Popolare Costituzionale',leader:'Georg Ehrnström',fam:'Conservatori contro il presidente',color:'#46587a',pos:[5,5,2],sg:'POP'},da:{NK:.05,SW:.1},v:1.6}),
 f('fi_tps73',1973,1,'muore','Tornano a casa in sedici anni','I dissidenti socialdemocratici rientrano uno alla volta nel partito da cui erano usciti. Trovano la stessa sala, le stesse sedie e un segretario che allora andava a scuola.',{p:'TPS',verso:{SDF:.7,SV:.15},piano:1}),
 f('fi_sky79',1979,0,'muore','Unità, da soli','Erano usciti per l’unità e sono rimasti in uno. Il partito chiude; l’ultimo deputato era già passato altrove.',{p:'SKY',verso:{CE:.4,SMP:.3,NK:.2},piano:1}),
 f('fi_lib',1982,1,'fonde','I liberali in affitto','Quattro seggi alle ultime elezioni, forse zero alle prossime. Il partito liberale entra intero in quello di centro, con le sue idee, i suoi libri e dodicimila iscritti.',{a:'CE',b:'LIB',tieni:.6}),
 f('fi_vl',1983,0,'nasce','Una bicicletta in Parlamento','Quelli del lago e altri come loro si presentano senza partito, senza segretario e quasi senza soldi. Ne entrano due. Uno arriva alla prima seduta in bicicletta, con un maglione che l’usciere guarda a lungo.',{n:'VL',ref:'FI2011:VL',o:{name:'Movimento Verde',leader:'Heidi Hautamäki',fam:'Ecologisti',pos:[-3,-9,-3]},da:{LIB:.12,SV:.03,SDF:.02,CE:.01},v:1.5,casa:1}),
 f('fi_dev',1986,1,'scinde','Comunisti contro comunisti','I comunisti sono divisi da vent’anni tra chi guarda Mosca e chi guarda le pensioni. Adesso i primi vengono espulsi, ottocento sezioni in una notte, e si presentano da soli con una cantante famosa alla testa.',{p:'SV',n:'DEV',da:{SV:.32},mp:.35,o:{name:'Alternativa Democratica di Sinistra',leader:'Kristiina Halko',fam:'Comunisti filosovietici',color:'#7d1026',pos:[-10,-3,4],sg:'DEVA'},v:4.2,casa:1}),
 f('fi_pop87',1987,0,'muore','La Costituzione può riposare','Il vecchio presidente è morto, quello nuovo la Costituzione la rispetta. Il partito che la difendeva non ha più un avversario, che per un partito è peggio di perdere.',{p:'POP',verso:{NK:.7,SW:.1},piano:1}),
 f('fi_vas',1990,1,'fonde','Una casa a sinistra, con meno busti','Caduto il Muro, comunisti di tutti i tipi e socialisti di sinistra fondano un partito solo. Lo guida un poeta e psichiatra di lingua svedese. Molti dicono che era la figura giusta, soprattutto come psichiatra.',{a:'SV',b:'DEV',n:'SV',ref:'FI2011:SV',o:{leader:'Claes Anderholm',fam:'Sinistra e verde',pos:[-8,-5,1]},tieni:.8}),
 f('fi_nuo',1994,3,'nasce','Giovani con il cellulare','Un consulente che scrive discorsi per i presidenti fonda un partito di trentenni: meno Stato, più laptop, niente parole lunghe. I giornali se ne innamorano. Gli elettori un po’ meno.',{n:'NUO',o:{name:'Nuova Finlandia Liberale',leader:'Risto Penttala',fam:'Liberali giovani',color:'#f0862d',pos:[7,-5,-5],sg:'NS'},da:{NK:.08,VL:.05,CE:.02},v:2.8}),
 f('fi_ps',1995,1,'cambia','Dal fallimento, un’assemblea in sauna','Il partito rurale ha perso i seggi, poi i soldi, poi la sede: all’asta anche le sedie. In quattro si ritrovano in una sauna e ne fondano un altro. Uno dei quattro ha la battuta pronta, una sciarpa da stadio e molta pazienza.',{p:'SMP',n:'PF',ref:'FI2011:PF',o:{leader:'Raimo Vistala',fam:'Populisti nazionali',pos:[-2,6,6]},v:1.2,si:'Ripartire da zero',no2:'Tenere il vecchio nome'}),
 f('fi_nuo99',1999,0,'muore','I giovani crescono','Un’elezione, un seggio, nessun seggio. I fondatori tornano nelle aziende, dove il programma l’avevano già realizzato.',{p:'NUO',verso:{NK:.6,VL:.2},piano:1}),
 f('fi_kd',2001,1,'cambia','Cristiani, e adesso democratici','La lega cristiana prende il nome usato in mezza Europa. Il congresso si apre con un inno e si chiude in orario.',{p:'KR',n:'KR',ref:'FI2011:KR',o:{leader:'Bjarne Kallio',fam:'Cristiano-democratici',pos:[1,7,1]},si:'Diventare cristiano-democratici',no2:'Restare la lega cristiana'}),
 f('fi_rb',2017,1,'scinde','Venti deputati alle cinque del pomeriggio','Il congresso dei populisti ha scelto un capo condannato per odio razziale. Il governo sta per cadere: il premier è già in volo per dimettersi dal presidente. All’ultimo minuto venti deputati, con tutti i ministri, fondano un partito nuovo. L’aereo torna indietro.',{p:'PF',n:'RB',ref:'FI2019:RB',da:{PF:.1},mp:.52,o:{leader:'Sampsa Terhola'},v:1.8}),
 f('fi_lii',2018,1,'scinde','L’uomo dello sport e della televisione','Possiede una squadra di hockey e ha condotto il programma in cui si licenziano i concorrenti. Lascia i conservatori e fonda un movimento che vuole decidere tutto con il telefono.',{p:'NK',n:'LII',da:{NK:.05,CE:.03,SDF:.02},mp:.02,o:{name:'Movimento Subito',leader:'Harri Harkola',fam:'Liberali digitali',color:'#1aa6b7',pos:[4,-2,-1],sg:'Liik.'},v:2.3}),
 f('fi_rb19',2019,2,'muore','L’azzurro si scolora','Avevano salvato un governo e cinque ministeri. Alle elezioni non hanno salvato nemmeno un seggio.',{p:'RB',verso:{PF:.35,NK:.3,CE:.2},piano:1})];
const EV=A.leggi('sgfi',`@1945|1|soc|Terra per quattrocentomila|Un finlandese su nove ha perso la casa: la Carelia ora è sovietica, e chi ci abitava è su un carro con la mucca legata dietro. Hanno diritto a un campo. I campi, però, sono già di qualcuno.|112
-Espropriare a tutti, chiesa compresa|3|cost+.2 debt+1|rur+5 lav+3 imp-4|Centomila poderi nuovi in tre anni, tagliati nel bosco con l’accetta. Il parroco cede il suo prato e lo ricorda in ogni predica.
-Cominciare dalle terre dello Stato|0|debt+.5|rur-2 cet+2 imp+1|Le terre dello Stato sono paludi. I careliani, che di paludi ne avevano di migliori, ringraziano e scavano.
-Pagare i proprietari a prezzo pieno|-1|debt+2.5 prem+10|imp+4 rur+2 lav-3|Pagati in titoli. Con l’inflazione di questi anni, dopo tre inverni valgono un paio di stivali.
@1945|3|gov|Otto uomini da condannare|L’armistizio vuole un processo ai responsabili della guerra. Chi l’ha voluta davvero abita a Mosca e a Berlino; qui restano un ex presidente, sei ministri e un ambasciatore. La commissione di controllo ha già in mente le pene.|012
-Una legge fatta apposta|-2|ru+5 dem-.3|lav+3 cet-4 imp-4|Fino a dieci anni. Passano la detenzione tra visite e torte; alla scarcerazione l’ex premier viene rieletto.
-Pene più miti di quelle chieste|0|ru-3 ur+2|cet+2 pen+2 lav-2|I sovietici rimandano indietro la sentenza, corretta a matita. I giudici la ricopiano in bella.
-Lasciar fare ai tribunali normali|2|ru-7 ur+4 prem+15|cet+3 imp+2 lav-4|Per dieci giorni nessuno sa se domani arriveranno i carri. Poi si fa la legge lo stesso.
@1948|1|est|Una lettera di Stalin|Propone un trattato di amicizia e assistenza. A Praga, il mese scorso, è cominciata così. Il presidente ha settantasette anni, parla russo e non ha nessuna fretta di rispondere.|011
-Firmarlo com’è scritto|-4|ru+7 us-5 dem-.2|lav+3 cet-5 imp-5|A Washington spostano una puntina sulla carta geografica.
-Mandargli una bozza scritta da noi|5|ru+4 us-1|cet+4 imp+3 pen+3|Mosca accetta quasi tutto. Aiuto militare solo se attaccati, e solo dopo averne parlato. Durerà quarantaquattro anni.
-Dire di no|-1|ru-9 us+4 prem+25 ur+3|cet+2 lav-4 imp-3|Le esportazioni si fermano alla frontiera. In primavera si riscrive la stessa lettera, con meno tempo.
@1952|2|est|I Giochi e l’ultimo treno|A luglio settantamila persone allo stadio olimpico, e per la prima volta le Coca-Cola. A settembre parte l’ultimo convoglio di riparazioni per l’Unione Sovietica: trecentomila vagoni in otto anni, tutto pagato.|100
-Tenere aperti i cantieri: comprano i russi|4|cost+.1 ru+4|lav+5 imp+3|Navi, gru, carta. Quello che si doveva dare gratis, ora si vende allo stesso cliente.
-Meno tasse, il debito è chiuso|2|rev-.35|cet+4 imp+3 lav-2|La prima busta paga senza trattenuta di guerra. Molti la incorniciano, dopo averla spesa.
-Convertire tutto verso Occidente|0|us+3 ru-3 shock-.2|imp+2 lav-3|Gli inglesi vogliono legno, e lo vogliono tagliato alla loro misura.
@1956|0|eco|Diciannove giorni fermi|Il nuovo presidente giura il primo marzo e lo stesso giorno mezzo milione di lavoratori incrocia le braccia. Il latte non arriva, gli agricoltori lo tengono in stalla. Ai distributori ci si prende a bastonate.|002
-Aumento generale|0|prem+12 cost+.15|lav+6 imp-5 rur-2|In estate gli aumenti se li sono già ripresi i prezzi, con calma.
-Tregua sui prezzi agricoli e sui salari|3|cost+.1|rur+3 lav+1 cet+2|Firmano tutti e due i sindacati, in due stanze diverse.
-Polizia ai distributori|-3|ur+6|cet+2 lav-7 stu-2|La benzina scorre. I sindacati di sinistra, finora divisi, trovano finalmente un argomento comune.
@1958|3|est|Il gelo della notte|Il nuovo governo ha dentro ministri che a Mosca non piacciono. L’ambasciatore sovietico è partito senza salutare, gli ordini alle fabbriche sono sospesi, il pesce del lago di confine è diventato un problema diplomatico.|011
-Resistere: i ministri li scegliamo noi|2|ru-8 shock+.5 dem+.2|cet+4 imp-3 lav-3|Sessantamila disoccupati a gennaio, tutti con un’opinione sulla dignità nazionale.
-Cambiare i due ministri sgraditi|-1|ru+4 dem-.2|imp+2 lav+1 cet-2|L’ambasciatore ritorna. Da oggi, prima di fare un governo, si guarda anche fuori dalla finestra.
-Mandare il presidente a parlare in privato|1|ru+6 dem-.3|rur+3 lav+2 cet-1|Una cena a Leningrado e tutto si scioglie. Il presidente torna più indispensabile di prima, e lo sa.
@1961|3|est|Una nota da Mosca|È arrivata mentre il presidente era alle Hawaii, con una collana di fiori al collo. Per via della situazione in Germania, l’Unione Sovietica propone consultazioni militari. Tra tre mesi si elegge il presidente.|000
-Che vada lui, a Novosibirsk|3|ru+5 dem-.3|cet+2 rur+4 imp+2|Tre giorni di treno, una sauna, niente consultazioni. L’avversario si ritira «per il bene della patria» il giorno prima del ritorno.
-Rispondere per iscritto, da neutrali|1|ru-3 us+2|cet+3 stu+2|Una lettera di quattro pagine in cui la parola «no» non compare mai. A Mosca la leggono due volte.
-Accettare le consultazioni|-6|ru+7 us-7 eu-3|cet-6 imp-6 lav+1|Generali con generali, intorno a una mappa. Gli svedesi raddoppiano i radar.
@1967|3|eco|Un terzo di marco in meno|Le casse di valuta sono vuote e la carta finlandese costa troppo. Il governatore della Banca centrale vuole svalutare del trentuno per cento, stanotte. I contratti sono agganciati ai prezzi: domani salirebbe tutto insieme.|010
-Svalutare e sganciare i salari dai prezzi|2|shock-.4 prem+8|imp+6 lav-3 pen-3|Un ex ministro chiude in una sala operai, padroni e contadini finché firmano. Nasce un’abitudine nazionale: accordarsi tutti, una volta l’anno.
-Metà svalutazione, metà tasse|0|rev+.4 shock-.1|imp+2 cet-3 lav-1|Metà del problema resta per l’anno dopo, come previsto da tutti.
-Difendere il cambio|-4|prem+30 shock+.4|imp-5 pen+2|Dura quattro settimane. Le segherie, tre.
@1969|0|soc|La birra in latteria|Finora l’alcol si comprava solo nei negozi di Stato, con la tessera e lo sguardo del commesso. Si propone di vendere la birra media nei negozi di alimentari. Nei villaggi del Nord il primo bar sta a ottanta chilometri.|002
-Birra ovunque|3|rev+.12|lav+5 gio+4 rur+3 pen-3|In un anno i consumi crescono quasi della metà. Le latterie scoprono il fine settimana.
-Solo nelle città|0|rev+.05|cet+2 rur-4|Il sabato mattina partono corriere molto allegre.
-Lasciare il monopolio com’è|-2||pen+3 rur-1 gio-4 lav-3|Restano i distillatori di bosco, che sono contrari alla liberalizzazione quanto voi.
@1972|1|soc|I boscaioli muoiono a quarant’anni|In Carelia del Nord si muore d’infarto più che in qualsiasi posto al mondo: burro su pane, sale sul burro, sigaretta sopra tutto. Il governatore della provincia ha portato una petizione. Un medico di ventisei anni ha un piano.|100
-Finanziare il piano del medico|4|cost+.04|rur+4 cet+3 pen+3|Bacche al posto del burro, gare tra villaggi a chi smette di fumare. In quarant’anni i morti calano di quattro quinti.
-Ospedali nuovi, uno per provincia|2|cost+.3|lav+3 rur+3 pen+3|Reparti bellissimi, sempre pieni di boscaioli.
-Ognuno mangi come vuole|0||rur+1 imp+2 pen-1|La latteria sociale manda un cesto. Dentro c’è burro.
@1973|0|gov|Quattro anni in regalo|Per firmare il trattato di commercio con l’Europa senza irritare Mosca, serve la faccia del presidente. Scade l’anno prossimo e non ha voglia di elezioni. Si può prolungare il mandato per legge, ma ci vogliono cinque sesti dell’Aula.|011
-Votare la legge speciale|0|ru+5 eu+2 dem-.4|imp+3 rur+3 cet-3 stu-4|Centosettanta sì. Quattro anni senza chiedere niente a nessuno. Il trattato con l’Europa si firma in autunno.
-Farlo votare dai cittadini|4|dem+.4 ru-3|cet+4 stu+4 rur-2|Vince lui, com’era ovvio. Se la prende lo stesso, e per due anni saluta solo con la testa.
-Rimandare il trattato con l’Europa|-3|eu-4 ru+2|imp-6 lav+2|Gli svedesi firmano. La vostra carta, da gennaio, paga dazio.
@1975|2|est|Trentacinque capi di Stato in fila|Tutta l’Europa, più americani e canadesi, è a Helsinki per firmare un atto sulla sicurezza e sui diritti umani. Le tende degli alberghi sono finite, i giornalisti dormono nelle scuole. Breznev e Ford sono seduti a quattro posti di distanza.|100
-Puntare sui diritti umani|4|us+3 eu+4 ru-3 dem+.2|stu+5 cet+3|A Mosca, Praga e Varsavia qualcuno ritaglia il testo dal giornale e chiede che venga applicato. Ci vorranno quattordici anni.
-Ospitare e non dire niente|3|ru+3 us+1|cet+2 imp+2 pen+2|Ottima organizzazione. La neutralità consiste anche nel far trovare a tutti lo stesso tipo di sedia.
-Vendere navi nei corridoi|1|ru+2 shock-.15|imp+5 lav+3 stu-3|Tre rompighiaccio in due cene.
@1977|0|eco|L’atomo misto|A Loviisa si accende la prima centrale nucleare: reattore sovietico, sistemi di controllo tedeschi, gabbia di sicurezza americana. Gli operai la chiamano con un nome solo, che è la somma di tutti.|021
-Costruirne altre tre|2|cost+.15 gp+.05|imp+5 lav+3 stu-4|Due sulla costa ovest, con reattori svedesi. Ogni superpotenza ha la sua presa di corrente.
-Bastano queste|0||cet+1 stu+2 imp-2|Si continua con il carbone polacco, che arriva puntuale finché la Polonia è puntuale.
-Solo tecnologia occidentale, d’ora in poi|-1|ru-4 us+3|imp+2 lav-1|Mosca smette di comprare scarpe per sei mesi. In una città di calzolai se ne accorgono.
@1979|1|soc|Quelli legati alla ruspa|Un piccolo lago pieno di gru dev’essere prosciugato per farne campi. Studenti e ornitologi si sono incatenati alla ruspa. È la prima volta che qualcuno, qui, disubbidisce per degli uccelli.|002
-Salvare il lago|3||stu+7 gio+4 rur-5|Gli agricoltori lo svuotano di notte. Gli studenti lo riempiono di giorno. Un barbuto con gli stivali diventa famoso e tra quattro anni sarà deputato.
-Processarli e pagare i danni|-2|ur+3|stu-6 rur+4 cet+1|Multe di poche settimane di stipendio. Se le contendono come medaglie.
-Comprare il lago|1|cost+.01|stu+3 cet+3 rur-1|Costa meno di una rotonda.
@1981|3|gov|Venticinque anni al Castello|Il presidente ha ottantun anni e in Islanda, a pesca, non ha riconosciuto l’interprete. Lo sanno i medici, i ministri e tutti i giornalisti, che non lo scrivono. Un quotidiano ha chiesto una pagina bianca.|000
-Dire al Paese come stanno le cose|3|dem+.4 ru-1|cet+4 stu+4 rur-3|Un mese di silenzio, poi le dimissioni in quattro righe. Un’intera generazione scopre che i presidenti possono cambiare.
-Aspettare le sue dimissioni|0|dem-.1|rur+2 cet-1|Arrivano in ottobre. Il comunicato dice «per ragioni di salute», come se fosse una notizia.
-Farlo governare dai medici|-4|dem-.4|stu-5 cet-4|Il bollettino parla di «ottime condizioni». La firma sui decreti è di un’altra calligrafia.
@1991|3|eco|Il cliente è scomparso|L’Unione Sovietica comprava un quinto di tutto e non esiste quasi più. La banca delle casse di risparmio è saltata in settembre. In tre anni la disoccupazione passerà dal tre al diciassette per cento: una guerra senza guerra.|121
-Svalutare adesso|0|shock+.1 debt+2|imp+5 lav-2 cet-4|Meno dodici per cento. Chi aveva fatto il mutuo in marchi tedeschi, su consiglio della banca, chiama la banca. La banca non risponde: è tra quelle saltate.
-Tagliare salari e pensioni|-6|cost-.7 shock+.3 prem-20|imp+3 pen-7 lav-6 dip-6|«Non ci sono alternative» detto da un premier di trentasette anni. Si comincia a sentire una parola nuova: code.
-Spendere e garantire tutte le banche|-2|debt+8 cost+.5 shock-.2 prem+40|lav+3 pen+3 imp+1|Le banche riaprono. Il debito passa dal quindici al sessanta per cento del reddito, più veloce di un ascensore.
@1993|3|soc|La fila per il pane|Davanti a una parrocchia di Tampere c’è una coda di trecento persone. Non succedeva dal 1945. Molti portano ancora la cravatta dell’ufficio.|000
-Reddito minimo per tutti|3|cost+.4|pre+7 lav+4 cet+2 imp-3|La coda si accorcia, ma non sparisce. Trent’anni dopo la parrocchia ha comprato un magazzino.
-Soldi a chi assume|1|cost+.2 gp+.03|imp+4 lav+2|Funziona per i giovani con un computer. Gli altri continuano a compilare moduli.
-La Chiesa fa già molto|-4||pen-2 pre-6 stu-4|Il vescovo ringrazia per il riconoscimento e chiede un camion.
@1994|2|sic|Una notte sul Baltico|Un traghetto partito da Tallinn è affondato in mezz’ora, con mare forza sette: il portellone di prua si è staccato. Ottocentocinquantadue morti. Le navi finlandesi sono arrivate per prime e hanno tirato su chi era ancora vivo.|000
-Fermare tutti i traghetti dello stesso tipo|2|shock+.1|cet+4 pen+3 imp-3|Per un mese gli armatori saldano portelloni. Nessuno, in crociera, chiede più dove sia il bar: chiedono dove sia la scala.
-Inchiesta insieme a svedesi ed estoni|1|eu+2|cet+2 stu+1|Tre anni di lavoro, un rapporto, e cento libri che non ci credono.
-Coprire il relitto di cemento|-3||pen-4 cet-3|I parenti chiedono dei corpi. Si comincia a versare ghiaia, poi si smette, senza spiegare.
@1994|3|est|Il Sud dice sì|Il trattato con l’Unione europea è pronto. A Helsinki sono favorevoli tre su quattro, al Nord contrari quasi altrettanti. I contadini portano una mucca davanti al Parlamento. Fuori, anche se nessuno lo dice al microfono, c’è la Russia.|000
-Votare Sì|4|eu+8 ru-2|imp+5 cet+4 stu+4 rur-7|Cinquantasette per cento. Nessuno parla di sicurezza, tutti votano per quella.
-Sì, ma con aiuti veri all’agricoltura artica|2|eu+5 cost+.25|rur-1 cet+3 imp+3|A Bruxelles imparano una parola nuova: «sussidio per il freddo».
-Votare No|-3|eu-8 shock+.2|rur+6 imp-6 stu-4|Gli svedesi entrano comunque. Tra voi e l’Europa ora c’è il confine svedese.
@2000|1|eco|Una sola azienda|Faceva stivali di gomma e carta igienica; adesso vende un telefono su tre nel mondo. Vale da sola quattro punti di reddito nazionale e più della metà della Borsa. Il presidente dell’azienda ha chiesto un incontro «senza ordine del giorno».|021
-Università e ricerca a tutto gas|4|cost+.25 gp+.06|stu+6 imp+4 cet+3|Ingegneri da tutto il mondo in una città dove a novembre fa buio alle tre. Metà resta.
-Meno tasse sulle stock option|0|rev-.2 gp+.03|imp+6 lav-3 cet-1|Nei tre comuni più ricchi aprono due concessionari. Nel resto del Paese si guarda la pubblicità.
-Un fondo per il giorno dopo|1|cost+.1 debt-1|pen+3 cet+2 imp-1|Un funzionario scrive uno scenario in cui l’azienda chiude. Gli danno del pessimista, e lo archiviano sotto «fantascienza».
@2002|1|eco|Il quinto reattore|Un’azienda elettrica chiede di costruire una centrale nucleare: sarebbe la prima in Europa occidentale da oltre dieci anni. Vota tutta l’Aula, ognuno secondo coscienza. I Verdi hanno già pronto lo scatolone con le loro cose.|122
-Approvarlo|0|gp+.02|imp+5 lav+3 stu-6|I Verdi escono dal governo. La centrale doveva aprire nel 2009. Aprirà nel 2023, costando tre volte tanto.
-Vento e legna|1|cost+.2|stu+6 rur+4 imp-4|I proprietari di boschi scoprono di essere ecologisti da generazioni.
-Rimandare alla prossima legislatura|-1||imp-3 stu-1|La prossima legislatura ringrazia e vota sì.
@2003|1|scan|Le carte dell’Iraq|La nuova prima ministra ha vinto le elezioni accusando il predecessore di avere promesso agli americani un appoggio nella guerra. Aveva ragione. Il problema è che la prova era un documento segreto, e qualcuno gliel’ha mandato per fax.|000
-Dimettersi: ha mentito all’Aula|1|dem+.2 us+1|cet+3 stu-2|È durata sessantotto giorni. L’uomo del fax viene condannato, lei assolta. «Non ho chiesto io quelle carte, o non esattamente.»
-Difenderla: il Paese doveva sapere|-3|dem-.2 us-4|stu+3 cet-4 rur+3|Ogni conferenza stampa comincia con la parola «fax».
-Pubblicare tutte le carte|2|us-3 dem+.3|stu+5 cet+2|Si scopre che i due premier avevano detto a Washington più o meno la stessa cosa, con aggettivi diversi.
@2007|3|sic|Un mercoledì a Jokela|In un liceo a nord di Helsinki uno studente ha ucciso otto persone e poi sé stesso. Aveva una pistola regolare, comprata cinque giorni prima. In Finlandia ci sono un milione e seicentomila armi, quasi tutte per la caccia.|100
-Vent’anni di età minima e visita medica|2|ch-.01|cet+5 stu+4 rur-4|I cacciatori protestano, poi fanno la visita. L’anno dopo una seconda strage, in un’altra scuola, chiude la discussione.
-Psicologi e infermieri nelle scuole|3|cost+.08|gio+4 stu+4 pen+2|La prima settimana non ci va nessuno. Alla terza c’è la lista d’attesa.
-Non toccare la caccia|-4|ur+2|rur+4 cet-5 stu-5|Le famiglie accendono ottomila candele davanti al cancello. La televisione le inquadra a lungo.
@2017|0|soc|Cinquecentosessanta euro a sorteggio|Duemila disoccupati estratti a caso riceveranno ogni mese la stessa cifra, senza condizioni e anche se trovano lavoro. È il primo esperimento nazionale al mondo. I giornalisti stranieri sono già duemila e uno.|002
-Allargarlo anche a chi lavora|1|cost+.15|stu+5 pre+5 imp-3 cet-2|Costa più di quanto i numeri possano dimostrare. I numeri, peraltro, sono molto educati: «effetti modesti».
-Due anni e poi si valuta|2|cost+.02|cet+2 stu+2|Lavorano sei giorni l’anno in più e dormono meglio. Ciascuno cita la metà che preferisce.
-Meglio obblighi e colloqui|0|cost-.05|imp+3 pre-6 lav-3|Diciotto ore di lavoro ogni tre mesi, altrimenti si taglia. I centri per l’impiego assumono solo altri impiegati dei centri per l’impiego.
@2023|3|sic|Biciclette nella neve|Alla frontiera orientale, a dieci sotto zero, arrivano ragazzi somali e siriani in bicicletta. I doganieri russi, che per anni li hanno fermati, adesso gliele vendono. In un mese sono passati in novecento.|012
-Chiudere tutti i valichi|3|ru-4 ur+1 eu-1|cet+5 rur+4 stu-5|Otto cancelli chiusi. Restano fuori anche le nonne di Vyborg, con le medicine per le sorelle.
-Tenerne aperto uno per chi chiede asilo|0|dem+.2|stu+4 cet-2 rur-3|È il più settentrionale, a trenta sotto zero. Ci arrivano lo stesso.
-Una rete lungo duecento chilometri|2|cost+.06 ru-3|rur+3 cet+3 lav+1|I cervi, che non sono informati della situazione internazionale, si adeguano male.
@2024|3|sic|Un’ancora di cento chilometri|Il giorno di Natale il cavo elettrico con l’Estonia si è staccato, e con lui quattro cavi di dati. Sopra passava una petroliera con bandiera delle isole Cook, che trascinava qualcosa sul fondo.|000
-Salirci dagli elicotteri|5|ru-4 eu+3 us+2|cet+6 pen+4|Sequestrata in due ore, con le tazze ancora calde. L’ancora viene ritrovata sul fondale, sola. Un tribunale dirà poi che il mare non era vostro.
-Protestare all’ONU|-1|ru-1|cet-2|Le isole Cook esprimono preoccupazione e sciolgono la registrazione.
-Navi alleate a guardia dei cavi|3|cost+.05 us+3 eu+3 ru-3|cet+3 imp+2|Dieci navi, due aerei e una squadra di droni. Di notte i pescherecci non sanno più a chi suonare.`,{'sgfi19943:2':()=>{S.in153=S.in153||{};S.in153.eu=2}});
EV.forEach(e=>{const c={sgfi19943:()=>!intlIn('eu')};if(c[e.id])e.se=c[e.id]});
A.add('FI',{nome:'Finlandia',da:1945,solo:1,
 cap:[['FI1945',-324],['FI2011',-59],['FI2019',-27],['FI',0]],
 nom:{},veti:{SV:['NK'],DEV:['NK','CE','SW'],SMP:['SV'],PF:['VL','SV','SW'],POP:['SV','DEV'],VL:['PF']},
 euro:1999,gov0:{},monB:MON135.ERA.FI1945,
 /* k = quanti marchi nuovi (quelli dal 1963) valeva allora un euro di oggi; PIL in miliardi di marchi nuovi */
 mon:[[-324,{k:.09,gdp:1.3}],[A.Q(1950),{k:.21,gdp:5.4}],[A.Q(1955),{k:.27,gdp:9.1}],[A.Q(1960),{k:.35,gdp:16.2}],[A.Q(1970),{k:.57,gdp:45.7}],[A.Q(1980),{k:1.6,gdp:193}],[A.Q(1990),{k:3,gdp:523}],[A.Q(1999),{k:3.6,gdp:735}],[0,{k:5.94573,gdp:1700}]],
 econ:[[1950,{gpot:4.6,ustar:1.5,pit:6,rn:6}],[1960,{gpot:4.8,ustar:2,pit:5,rn:7}],[1973,{gpot:3,ustar:4,pit:11,rn:8.5}],[1985,{gpot:3.2,ustar:4.8,pit:4.5,rn:9}],[1991,{gpot:-1,ustar:13,pit:2.5,rn:11}],[1995,{gpot:4.2,ustar:11,pit:1.2,rn:5}],[2001,{gpot:2.4,ustar:8.4,pit:1.6,rn:3}],[2009,{gpot:.8,ustar:8,pit:1.8,rn:2}]],
 voti:[[1945,0,{SDF:25.1,SV:23.5,CE:21.3,NK:15,SW:8.4,LIB:5.2}],
  [1948,2,{SDF:26.3,CE:24.2,SV:20,NK:17,SW:7.3,LIB:3.9}],
  [1951,2,{SDF:26.5,CE:23.3,SV:21.6,NK:14.6,SW:7.3,LIB:5.7}],
  [1954,0,{SDF:26.2,CE:24.1,SV:21.6,NK:12.8,LIB:7.9,SW:6.8}],
  [1958,2,{SV:23.2,SDF:23.1,CE:23.1,NK:15.3,SW:6.5,LIB:5.9,TPS:1.7}],
  [1962,0,{CE:23,SV:22,SDF:19.5,NK:15.1,LIB:6.3,SW:6.1,TPS:4.4,SMP:2.2}],
  [1966,0,{SDF:27.2,CE:21.2,SV:21.2,NK:13.8,LIB:6.5,SW:5.7,TPS:2.6,SMP:1}],
  [1970,0,{SDF:23.4,NK:18,CE:17.1,SV:16.6,SMP:10.5,LIB:5.9,SW:5.3,TPS:1.4,KR:1.1}],
  [1972,0,{SDF:25.8,NK:17.6,SV:17,CE:16.4,SMP:9.2,LIB:5.2,SW:5.1,KR:2.5,TPS:1}],
  [1975,2,{SDF:24.9,SV:18.9,NK:18.4,CE:17.6,SW:4.7,LIB:4.3,SMP:3.6,KR:3.3,SKY:1.7,POP:1.6}],
  [1979,0,{SDF:23.9,NK:21.7,SV:17.9,CE:17.3,KR:4.8,SMP:4.6,SW:4.2,LIB:3.7,POP:1.2}],
  [1983,0,{SDF:26.7,NK:22.1,CE:17.6,SV:13.5,SMP:9.7,SW:4.6,KR:3,VL:1.5,POP:.4}],
  [1987,0,{SDF:24.1,NK:23.1,CE:17.6,SV:9.4,SMP:6.3,SW:5.3,DEV:4.2,VL:4,KR:2.6}],
  [1991,0,{CE:24.8,SDF:22.1,NK:19.3,SV:10.1,VL:6.8,SW:5.5,SMP:4.9,KR:3.1}],
  [1995,0,{SDF:28.3,CE:19.8,NK:17.9,SV:11.2,VL:6.5,SW:5.1,KR:3,NUO:2.8,SMP:1.3}],
  [1999,0,{SDF:22.9,CE:22.4,NK:21,SV:10.9,VL:7.3,SW:5.1,KR:4.2,NUO:1.1,PF:1}],
  [2003,0,{CE:24.7,SDF:24.5,NK:18.6,SV:9.9,VL:8,KR:5.3,SW:4.6,PF:1.6}],
  [2007,0,{CE:23.1,NK:22.3,SDF:21.4,SV:8.8,VL:8.5,KR:4.9,SW:4.6,PF:4.1}],
  [2011,1,{NK:20.4,SDF:19.1,PF:19.1,CE:15.8,SV:8.1,VL:7.3,SW:4.3,KR:4}],
  [2015,1,{CE:21.1,NK:18.2,PF:17.7,SDF:16.5,VL:8.5,SV:7.1,SW:4.9,KR:3.5}],
  [2019,1,{SDF:17.7,PF:17.5,NK:17,CE:13.8,VL:11.5,SV:8.2,SW:4.5,KR:3.9,LII:2.3,RB:1}],
  [2023,1,{NK:20.8,PF:20.1,SDF:19.9,CE:11.3,SV:7.1,VL:7,SW:4.3,KR:4.2,LII:2.4}]],
 spinta:{SMP:()=>.8+Math.max(0,50-approval())*.008,PF:()=>.85+Math.max(0,50-approval())*.004+(S.unrest||0)*.003,VL:()=>.9+Math.max(0,50-approval())*.003},
 debito:[[1948,45],[1955,22],[1965,14],[1974,7],[1985,16],[1990,14],[1994,56],[2000,42],[2008,33],[2015,64],[2020,75]],
 volti:[[1946,1,'SDF','Emil Skogman'],[1946,2,'NK','Arvo Salmela'],[1948,3,'SV','Kusti Kulovaara'],[1955,2,'NK','Jussi Saukkola'],[1955,2,'SW','Lars Erik Taxén'],[1957,1,'SDF','Väinö Tanneri'],[1958,2,'LIB','Esa Kaitala'],[1963,2,'SDF','Rafael Paasikoski'],[1964,2,'CE','Johannes Virola'],[1965,3,'NK','Juha Rihtamo'],[1966,2,'SW','Jan-Magnus Janson-Holm'],[1967,1,'SV','Ele Alenlund'],[1968,2,'LIB','Pekka Tarjala'],[1971,1,'NK','Harri Holkala'],[1973,2,'SW','Kristian Gestrén'],[1975,2,'SDF','Kalevi Sorsala'],[1977,2,'SW','Pär Stenbäcken'],[1978,2,'LIB','Jaakko Itäläinen'],[1979,1,'SV','Kalevi Kivikoski'],[1979,2,'NK','Ilkka Suomela'],[1979,3,'SMP','Pekka Vennala'],[1980,2,'CE','Paavo Väyrylä'],[1982,3,'KR','Esko Almgård'],[1985,1,'SV','Esko Hellman'],[1985,2,'SW','Christoffer Taxén'],[1987,1,'SDF','Pertti Paasikoski'],[1988,1,'SV','Reijo Käkönen'],[1989,2,'SMP','Heikki Riihikoski'],[1989,3,'KR','Toimi Kankaanranta'],[1990,2,'CE','Esko Ahola'],[1990,2,'SW','Ole Norrgård'],[1991,1,'VL','Pekka Saurio'],[1991,2,'NK','Pertti Salolahti'],[1991,3,'SDF','Ulf Sundström'],[1992,2,'SMP','Raimo Vistala'],[1993,1,'VL','Pekka Haavikko'],[1993,2,'SDF','Paavo Lipponiemi'],[1994,2,'NK','Sauli Niinikoski'],[1995,1,'VL','Tuija Braxell'],[1995,2,'KR','Bjarne Kallio'],[1997,1,'VL','Satu Hassinen'],[1997,2,'PF','Timo Soinila'],[1998,1,'SV','Suvi-Anne Siimelä'],[1998,2,'SW','Jan-Erik Enestam-Holm'],[2001,1,'VL','Osmo Soininen'],[2001,1,'NK','Ville Itäranta'],[2002,2,'CE','Anneli Jäättelä'],[2003,3,'CE','Matti Vanhala'],[2004,2,'NK','Jyri Katajala'],[2004,2,'KR','Päivi Räihälä'],[2005,1,'VL','Tarja Cronholm'],[2005,2,'SDF','Eero Heinälä'],[2006,1,'SV','Martti Korhola'],[2006,2,'SW','Stefan Wallenius'],[2008,2,'SDF','Jutta Urpola'],[2009,2,'VL','Annika Sinisalo'],[2009,2,'SV','Paavo Arhila'],[2010,2,'CE','Maarit Kivelä'],[2011,2,'VL','Ville Niinikoski'],[2012,2,'CE','Juhani Sipilänmäki'],[2012,2,'SW','Carl Haglöf'],[2014,1,'SDF','Antero Rinnala'],[2014,2,'NK','Alexander Stubbe'],[2015,3,'KR','Sari Essahan'],[2016,2,'NK','Petter Orpola'],[2016,2,'SV','Li Anderssen'],[2016,2,'SW','Anna-Maja Henrikssen'],[2017,1,'VL','Touko Aaltola'],[2017,2,'PF','Jussi Hallamaa'],[2018,3,'VL','Pekka Haavikko'],[2019,2,'VL','Maria Ohisalmi'],[2019,2,'CE','Katri Kulmala'],[2020,2,'SDF','Sanna Marinen'],[2020,2,'CE','Annika Saaristen'],[2021,2,'PF','Riikka Purrela'],[2023,1,'VL','Sofia Virtanen'],[2023,2,'SDF','Antti Lindberg'],[2024,1,'CE','Antti Kaikkola'],[2024,1,'SW','Anders Adlerholm'],[2024,3,'SV','Minja Koskinen']],
 fatica:{norm:{io:.056,lui:.02,alt:14,gra:14,med:4,fuori:.25},hard:{io:.075,lui:.006,alt:0,gra:17}},
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga: Finlandia','Il Paese più lungo da raccontare senza nominare il vicino: ogni governo, fino al 1991, guarda che cosa ne pensa Mosca. Tre partiti quasi pari, socialdemocratici, agrari e comunisti, e poi i conservatori: nessuno arriva mai al trenta per cento da solo, e si governa con chi c’è. Non esiste soglia. In Europa si entra nel 1995, se nel 1994 vince il Sì; nella NATO nel 2023, se nel 2022 lo chiedi. Gli importi prima del 1963 sono già in marchi nuovi, che valevano cento dei vecchi: si leggono meglio.']]});
})();
