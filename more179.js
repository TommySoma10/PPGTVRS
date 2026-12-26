/* ===== v172: la storia lunga dell'Austria, 1945–oggi =====
   Risultati elettorali: schede di Wikipedia (en) lette il 26/12/2026; i partiti sotto il 4% prima del 2006 e i dettagli d'epoca, a memoria.
   Nomi e volti di fantasia; quelli veri nell'Excel («ATLUNGA» e capitoli). PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('at_vdu',1949,1,'nasce','Il partito di quelli che non potevano votare','Quattro anni fa mezzo milione di ex iscritti al partito nazista non aveva la scheda. Adesso la riavrà, e i due partiti grandi se li contendono con discrezione. Due giornalisti di Salisburgo hanno pensato di fondare direttamente un terzo partito.',{n:'HP',o:{name:'Wahlverband der Freien',leader:'Herbert Kraushaar',fam:'Indipendenti e nazionali',color:'#3d6fa5',pos:[4,5,5],sg:'VdU'},da:{CU:.11,SDA:.1},v:11.7}),
 f('at_fpo',1956,1,'cambia','Un ex ministro per ricominciare','Gli indipendenti litigano tra liberali e nostalgici. Vincono i secondi: a guidare il partito nuovo arriva un uomo che nel 1938 fu ministro per una settimana, e poi molto altro.',{p:'HP',n:'HP',ref:'AT2017:HP',o:{name:'Partei der Freien Heimat',leader:'Anton Reinhaller',fam:'Destra nazionale',pos:[4,6,5]},guad:.85,perd:.8,si:'Rifondarsi con i nazionali',no2:'Tenere la linea liberale'}),
 f('at_dfp',1965,3,'nasce','Il falegname dei sindacati','Ha guidato i muratori contro lo sciopero comunista, poi il sindacato, poi il ministero dell’Interno. Ha anche dato un milione del sindacato a un partito rivale. Espulso, ne fa uno suo.',{n:'DFP',o:{name:'Demokratische Fortschrittsliga',leader:'Franz Olbrich',fam:'Sindacalisti in rivolta',color:'#a05a2c',pos:[-1,4,3],sg:'DFP'},da:{SDA:.07},v:3.3,se:()=>ingov('SDA')||A.gov('SDA')>.1,non:'I socialisti non hanno avuto il ministero dell’Interno: nessuno da espellere con rumore.',fino:3}),
 f('at_dfp70',1970,2,'muore','Finito il milione','Il falegname è stato condannato per i soldi del sindacato. Il suo partito è durato quanto il processo.',{p:'DFP',verso:{SDA:.5,CU:.2},piano:1}),
 f('at_verdi',1982,3,'nasce','Due partiti verdi, nemici tra loro','Hanno fermato una centrale nucleare già costruita e si sono accorti di essere tanti. Un gruppo porta la cravatta, l’altro porta la barba. Alle elezioni si presentano divisi e restano fuori per poco.',{n:'GRU',ref:'AT2017:GRU',o:{name:'Vereinte Grüne Liste',leader:'Alexander Tolman',fam:'Ecologisti divisi',pos:[-3,-5,-1]},da:{SDA:.02,CU:.02},v:3.3,casa:1}),
 f('at_verdi86',1986,3,'cambia','La signora delle notti al gelo','I verdi con la barba e quelli con la cravatta firmano la pace dietro una giornalista che nell’inverno di Hainburg dormiva in tenda. Si vota tra poche settimane.',{p:'GRU',n:'GRU',ref:'AT2017:GRU',o:{leader:'Freda Meisner',fam:'Verdi',pos:[-4,-8,-3]},guad:1.3,si:'Una lista sola',no2:'Ognuno per la sua strada'}),
 f('at_haider',1986,2,'cambia','A spalle, fuori dal congresso','A Innsbruck un trentaseienne abbronzato ha tolto il partito al vicecancelliere. Lo portano fuori in trionfo. Qualcuno, in sala, ha gridato cose che il giorno dopo nessuno ha sentito.',{p:'HP',n:'HP',ref:'AT2017:HP',o:{leader:'Jörg Haidinger',fam:'Destra populista',pos:[3,7,7]},guad:1.6,perd:.9,si:'Cavalcare la protesta',no2:'Restare un partito di governo'}),
 f('at_spo91',1991,1,'cambia','Una parola in meno','Il muro è caduto da un anno e mezzo e «socialista» suona come un’insegna di Berlino Est. Il partito cambia aggettivo e tiene le iniziali: non si buttano le buste intestate.',{p:'SDA',n:'SDA',ref:'AT2017:SDA',o:{leader:'Franz Vranitz',fam:'Socialdemocratici',pos:[-4,-3,-3]},si:'Diventare socialdemocratici',no2:'Restare socialisti'}),
 f('at_lif',1993,0,'scinde','Cinque deputati e un comunicato','Un referendum contro gli stranieri è troppo anche per la vicepresidente del Parlamento, che lascia il partito con altri quattro. Per la prima volta un partito austriaco si definisce liberale e intende proprio quello.',{p:'HP',n:'LIF',da:{HP:.14,CU:.06,SDA:.03},mp:.15,o:{name:'Liberales Forum Österreich',leader:'Heide Schmied',fam:'Liberali',color:'#e6b800',pos:[5,-7,-7],sg:'LIF'},v:6,casa:1}),
 f('at_bzo',2005,1,'scinde','Il partito arancione','Il fondatore litiga con il suo partito e ne fa un altro, arancione, portandosi via i ministri. Al governo non cambia nessuno: cambia solo la targa.',{p:'HP',n:'BZO',da:{HP:.3},mp:.7,o:{name:'Bündnis für Österreich',leader:'Jörg Haidinger',fam:'Destra di governo',color:'#ef7d00',pos:[4,5,4],sg:'BZÖ'},v:4,se:()=>A.gov('HP')>.03,non:'La destra non ha governato: niente poltrone, niente scissione.',fino:4}),
 f('at_lif08',2008,3,'muore','L’imprenditore e i liberali','Neanche i soldi di un costruttore famoso hanno riportato i liberali in Parlamento. Si ritirano ad aspettare tempi rosa.',{p:'LIF',verso:{GRU:.4,CU:.3},piano:1}),
 f('at_ts',2012,2,'nasce','Il miliardario torna a casa','È partito da operaio con duecento dollari ed è tornato con una fabbrica di automobili. Vuole «verità, trasparenza, correttezza» e qualche deputato: ne prende cinque dagli altri partiti, già montati.',{n:'TS',ref:'AT2017:TS',o:{leader:'Frank Stronberg',fam:'Populisti liberisti'},da:{HP:.08,CU:.06,BZO:.4},v:5.7}),
 f('at_neos',2012,3,'nasce','Rosa','Consulenti, studenti e un ex manager con la chitarra. Vogliono scuole libere e meno Stato, e chiedono agli iscritti di scrivere il programma su internet.',{n:'LFP',ref:'AT2017:LFP',o:{leader:'Matthias Stolz'},da:{CU:.08,GRU:.08,LIF:.6},v:4.6,casa:1}),
 f('at_bzo13',2013,3,'muore','Arancione spento','Il fondatore è morto da cinque anni, in auto, a centoquaranta all’ora. Il partito ha resistito finché ha resistito il ricordo.',{p:'BZO',verso:{HP:.5,LFP:.1},piano:1}),
 f('at_ts17',2017,2,'muore','Il miliardario si è stancato','Il fondatore torna in Canada dai suoi cavalli. I deputati si guardano attorno come invitati quando si accendono le luci.',{p:'TS',verso:{CU:.5,HP:.3},piano:1}),
 f('at_pilz',2017,2,'scinde','L’investigatore senza lista','È in Parlamento da trent’anni, ha scoperto metà degli scandali del Paese e il congresso gli ha preferito un trentenne. Fa una lista col suo cognome e una lente d’ingrandimento.',{p:'GRU',n:'PIL',ref:'AT2017:PIL',da:{GRU:.4,SDA:.02},v:4.4}),
 f('at_pilz19',2019,3,'muore','La lente si chiude','La lista dell’investigatore ha avuto due anni, quattro capigruppo e un’indagine su se stessa.',{p:'PIL',verso:{GRU:.8},piano:1})];
const EV=A.leggi('sgat',`@1945|3|soc|Un albero senza candele|È la sera della vigilia. Il pane è a razione, i vetri sono di cartone, i prigionieri non sono tornati. Dovete parlare alla radio, e in cucina non c’è niente da promettere.|222
-Promettere aiuti entro gennaio|-4|ch-.1|lav-3 pen-2|Gennaio arriva. Gli aiuti no.
-Leggere i numeri delle razioni|0||cet+1|Preciso, inutile. A mezzanotte la gente li sa a memoria.
-«Non posso darvi niente. Credete in questa Austria»|6|ch+.12 ur-3|cet+4 rur+4 pen+4|Un minuto, senza un aggettivo. Nessuno ha registrato il discorso, e tutti giurano di ricordarlo.
@1946|2|eco|Di chi sono le fabbriche|I sovietici vogliono portarsi via tutto quello che era «proprietà tedesca»: acciaierie, pozzi, banche. C’è un modo per impedirlo, e lo propongono perfino i cattolici: farle diventare dello Stato prima di loro.|000
-Settanta imprese allo Stato|4|t.05x8 cost+.05 us+2|lav+5 stu+1 imp-2|Metà dell’industria cambia padrone in un pomeriggio, all’unanimità. A Est i russi non riconoscono la legge e smontano lo stesso.
-Solo i pozzi e le ferrovie|0|t.02x6|lav+1 cet+1|I pozzi restano ai russi fino al 1955. Le ferrovie erano già dello Stato.
-Trattare con Mosca|-3|us-6 ur+2|imp+1 lav-2|Trattano. Intanto partono i vagoni con dentro le macchine.
@1948|1|est|I dollari arrivano anche dai russi|L’America offre miliardi a chi firma un piano comune. L’Austria è l’unico Paese che li riceverebbe anche nella zona occupata dai sovietici. Mosca chiama l’offerta «una corda».|000
-Accettare|5|gp+.12 us+8|lav+4 cet+3 imp+4|Cento dollari a testa, più che a quasi tutti gli altri. Le dighe sulle Alpi si finiscono con quei soldi.
-Accettare, tranne nella zona russa|-3|gp+.06 us+3 ur+3|rur-3 cet-2|Il Paese comincia ad avere due velocità. A Berlino è già successo.
-Rifiutare per restare neutrali|-5|us-12 prem+30|imp-5 lav-3 stu+1|A Mosca apprezzano. Non mandano niente.
@1950|3|soc|Bastoni sui cantieri|Il quarto accordo su prezzi e salari ha alzato il pane di un quarto. I comunisti chiamano allo sciopero e bloccano i ponti. Il capo del sindacato dei muratori ha duemila uomini con i manici di piccone, e chiede solo un cenno.|000
-Il cenno|1|ur+5 mi+1|cet+3 rur+2 lav-2|I ponti si liberano in due giorni. La polizia della zona russa resta in caserma, a guardare. Il capo dei muratori farà carriera, forse troppa.
-Rinegoziare l’accordo|3|cost+.1 t.05x6|lav+6 imp-3|Il pane scende di qualche groschen. I comunisti dicono di aver vinto e tornano a casa.
-Aspettare gli alleati|-4|ur+7|cet-3 imp-2|Ogni alleato aspetta gli altri tre. Lo sciopero finisce da solo, ma nessuno ringrazia voi.
@1955|1|est|Liberi, purché neutrali|A Mosca hanno cambiato idea: le truppe se ne vanno in tre mesi, se l’Austria promette di non allearsi con nessuno. «Come la Svizzera», dicono. Dopo diciassette anni, quattro potenze stanno per uscire di casa.|222
-Chiedere anche l’Alleanza atlantica|-6|us+5 ur+5|imp+2 pen-6 cet-4|I sovietici ritirano la penna. Ripasseranno tra qualche mese, con la stessa frase e più calma.
-Firmare senza parlare di neutralità|0|us+2|cet-1|Si rilegge il testo per due settimane. Alla fine la parola c’è, in un foglio a parte.
-Neutrali per sempre|8|us+2 ch+.12 ur-5|cet+6 pen+6 rur+5 lav+4 stu+4|Dal balcone del Belvedere un ministro mostra il trattato alla folla. La leggenda dice che i russi li avesse convinti il vino. Il vino, in effetti, c’era.
@1956|3|est|Il ponte di Andau|Budapest è stata schiacciata dai carri armati. A piedi, nel fango, con i bambini addormentati dalle pillole, arrivano in centottantamila. L’esercito austriaco esiste da un anno.|000
-Aprire il confine e le caserme|3|t.12x6 us+6 eu+2|stu+6 cet+4 rur+1 pen+2|Ogni famiglia porta una coperta. Il ponte è largo due metri: lo faranno saltare i russi, a novembre.
-Accogliere chi è già passato e basta|-3|us-3|cet-2 stu-4|Le guardie, di notte, guardano dall’altra parte. È la cosa migliore che facciano.
-Farne passare pochi, per non provocare|-6|us-8|stu-7 cet-4 rur+1|A Mosca nessuno se n’era accorto. A Vienna sì.
@1961|1|est|La notte dei fuochi|In Alto Adige, che l’Italia chiama così e voi Sudtirolo, una notte di giugno sono saltati trentasette tralicci. L’esplosivo, dicono a Roma, è passato dal Brennero. Alle Nazioni Unite avete appena chiesto giustizia per quella gente.|111
-Chiudere un occhio|-3|eu-6 us-3|rur+3 stu-3 cet-2|Roma mette il veto sui vostri negoziati europei e lo lascia lì sei anni.
-Condannare le bombe e insistere all’Onu|3|eu+3 us+2|cet+3 stu+2|Ci vorranno centotrentasette articoli e trentun anni. Ma sarà l’autonomia che gli altri verranno a studiare.
-Lasciar perdere: è affare loro|-4|eu+4|rur-6 pen-4|A Innsbruck vi tolgono dal programma della festa del Tirolo.
@1963|1|gov|L’arciduca vuole tornare|L’erede dell’ultimo imperatore ha firmato la rinuncia al trono e chiede il passaporto. Un tribunale gli dà ragione. I socialisti parlano di colpo di Stato, i popolari di buona educazione. È un signore con gli occhiali.|012
-Non deve rientrare|1|ur+2 pul-.02|lav+4 stu+1 rur-3 pen-2|Il Parlamento decide di interpretare un tribunale. L’arciduca aspetta in Baviera e scrive libri.
-Solo dopo le prossime elezioni|2||cet+2|La soluzione austriaca: più tardi, e senza dire che è una soluzione.
-Fatelo entrare|-1|ur+3|rur+4 pen+3 lav-5|Quando arriverà davvero, nel 1966, duecentocinquantamila operai sciopereranno contro un turista.
@1964|3|gov|Ottocentomila firme contro la radio|Alla radio e in televisione ogni posto è doppio: un rosso e un nero, dal direttore all’usciere. I giornali indipendenti raccolgono firme per un’emittente senza partiti. In una settimana ne hanno ottocentotrentaduemila.|222
-Ringraziare e archiviare|-4|pul-.03|cet-4 stu-4 gio-2|Le firme finiscono in una cantina. I giornali pubblicano la foto della cantina.
-Aggiungere due indipendenti in consiglio|-2||cet-1|Vengono scelti uno dai rossi e uno dai neri.
-Una radio senza partiti|3|pul+.06|cet+5 stu+4 gio+3|Il nuovo direttore apre i notiziari con le notizie. Per qualche anno è uno scandalo.
@1965|0|soc|Il primo morto della Repubblica|Un professore di economia fa lezione con battute antisemite, e gli studenti ridono. Altri protestano. In strada, davanti all’Opera, uno studente di destra uccide con un pugno un vecchio antifascista di sessantasette anni.|011
-Al funerale, in prima fila|4|pul+.05 ur-2|stu+7 cet+3 lav+3 rur-1|Venticinquemila persone in silenzio sulla Ringstrasse. È il più grande corteo contro il fascismo dal 1945, ed è un funerale.
-Pensionare il professore|1|pul+.02|stu+3 cet+1|Va in pensione, a stipendio pieno. Gli dedicano anche una festa.
-«Una rissa tra studenti»|-5|pul-.06|stu-8 lav-4 rur+2|Il morto era sopravvissuto a un campo di concentramento. Lo scrivono i giornali stranieri.
@1971|1|gov|Sei mesi bastano|I ragazzi fanno nove mesi di leva, e gli ultimi tre li passano a pulire camion. In campagna qualcuno ha promesso di dimezzare le caserme. I generali parlano di Paese indifeso.|011
-Sei mesi|5|mi-3|gio+8 stu+5 rur-2|Nelle caserme si festeggia, con discrezione militare.
-Otto, con più addestramento|0|mi+1|gio+1 cet+1|Un mese in meno di camion.
-Nove, come prima|-3|mi+2|gio-6 stu-4 rur+3|I generali ringraziano. Sono sette, e votano già tutti per voi.
@1972|3|soc|Di notte, con le chiavi inglesi|In Carinzia duecentocinque paesi hanno da un mese un cartello in due lingue, tedesco e sloveno. Di notte arrivano colonne di macchine e li svitano. La polizia, spesso, dirige il traffico.|100
-Rimetterli, con la polizia davanti|-2|ur+8 eu+3|stu+6 cet+1 rur-7|Il cancelliere viene fischiato e preso a pomodori. I cartelli restano su due giorni.
-Una commissione e un censimento|-1|ur-2|cet+1 stu-3 rur+1|Contare gli sloveni prima di decidere se esistono. Per avere i cartelli ci vorrà il 2011.
-Rinunciare|-3|eu-4 pul-.03|rur+5 stu-6|Il trattato del 1955 li prevedeva. Chi l’ha firmato se lo ricorda.
@1973|2|sic|Il castello di Schönau|Due uomini armati hanno preso in ostaggio tre emigranti ebrei su un treno. Vogliono che chiudiate il castello dove gli ebrei sovietici si fermano prima di partire per Israele. Avete mezza giornata.|000
-Chiuderlo, e farli passare da un’altra parte|0|us-6 ur-1|cet+3 pen+2 stu-2|Gli ostaggi sono liberi. La premier israeliana vola a Vienna, è furiosa e dice che non le avete offerto nemmeno un bicchiere d’acqua. Gli emigranti continuano a passare, da un indirizzo diverso.
-Trattare sul castello, non cedere|1|ur+3 us+2|cet+1 stu+2|Dodici ore di telefono. I sequestratori si accontentano di un aereo.
-Assaltare il furgone|-5|mi+2 us+3|cet-4 rur+1|È andata come andrà a Monaco, che era l’anno scorso. Qualcuno avrebbe dovuto ricordarselo.
@1975|3|sic|I ministri del petrolio|La domenica prima di Natale sei persone con i mitra sono entrate nella sede dell’Opec. Tre morti, più di sessanta ostaggi, undici sono ministri. Il capo è un venezuelano col basco, molto educato. Vuole un autobus con le tendine.|000
-L’autobus, l’aereo, e tutti vivi|1|us-3 ur+1|cet+3 pen+2 rur-1|Il ministro dell’Interno, all’aeroporto, stringe la mano al terrorista. Lo fotografano. Lui dice: un riflesso.
-Prendere tempo|0|ur+4|cet-1|Alle sette di mattina scadono le ore e scade anche il tempo. L’autobus parte.
-Irruzione|-6|us+2 mi+2 prem+15|cet-5 imp-4|Al primo piano c’era l’esplosivo. Il prezzo del petrolio lo decidono per un anno i vice.
@1978|3|eco|Una centrale finita, mai accesa|A Zwentendorf la centrale nucleare è pronta: sette anni di lavori, più di cinque miliardi di scellini, il personale già assunto. Mancano solo il combustibile e il permesso. La gente vuole votare.|000
-Chiedere agli elettori|2|t.1x4 gp-.01 ur-3|stu+6 gio+5 cet+2 imp-4|No, per trentamila voti. Resta l’unica centrale nucleare al mondo costruita e mai accesa: ci gireranno film, e ci andranno in gita le scuole.
-Accenderla|-4|gp+.03 ur+7|imp+5 lav+3 stu-9 gio-6 rur-3|L’uranio arriva in elicottero, di notte, come se fosse già colpevole.
-Trasformarla a gas|0|t.2x8|cet+1 imp-2|I tecnici dicono che si può, e che costa quanto farne una nuova.
@1984|3|soc|Le tende di Hainburg|Una diga sul Danubio cancellerebbe l’ultima foresta allagata d’Europa. A meno dieci, tremila persone dormono tra gli alberi. Un giornalista si è presentato vestito da cervo. La polizia ha i manganelli, gli operai della diga aspettano la paga.|000
-Una tregua di Natale|2|ur-4 pul+.03|stu+8 gio+6 cet+3 lav-4 imp-3|La pausa diventa definitiva. Al posto della diga ci sarà un parco nazionale; al posto delle tende, un partito.
-Sgombero|-7|ur+12|stu-10 gio-7 cet-5 lav+4|Diciannove feriti, tutti filmati. Quarantamila persone in piazza a Vienna la sera stessa.
-Una diga più piccola|-2|t.1x10|lav+2 stu-4 cet-1|I castori non hanno partecipato alla trattativa.
@1985|2|scan|Antigelo nel vino|Un viticoltore ha provato a scaricare dalle tasse troppo antigelo per un solo trattore. Così si è scoperto che cosa dava al vino quel gusto così rotondo. In Germania distruggono trentasei milioni di bottiglie.|000
-La legge più dura del mondo|2|t.04x6 gp-.01 pul+.03|cet+3 agr-6 rur-2|L’esportazione crolla del novanta per cento. Vent’anni dopo quel vino sarà tra i migliori d’Europa, per paura.
-Punire solo i colpevoli|-1|gp-.02|agr-1 cet-2|I colpevoli sono parecchi, e hanno molti cugini.
-«Nessuno è morto»|-7|gp-.03 pul-.05|cet-6 agr-2 rur-3|È vero. Nemmeno il vino si sente tanto bene.
@1986|1|scan|L’uomo che non ricordava|Un ex segretario delle Nazioni Unite si candida a presidente. Sul libro, i suoi anni di guerra occupano una riga. Un giornale scopre che era nei Balcani, in uno stato maggiore che deportava. Lui dice di aver fatto il suo dovere, come tutti.|012
-Chiedere che si ritiri|-1|us+4 eu+3|stu+7 cet+1 rur-6 pen-6|Lui vince lo stesso, col cinquantatré per cento. All’estero non lo riceverà quasi nessuno.
-Una commissione di storici|2|us+2 pul+.05|cet+3 stu+3 pen-2|Conclude che sapeva e che non lo disse. Per la prima volta le scuole cambiano capitolo: da «prima vittima» a qualcosa di più lungo.
-«Decidono gli austriaci»|-2|us-9 eu-4|rur+5 pen+4 stu-8|Sui manifesti scrivono «Adesso più che mai». L’America gli vieta l’ingresso.
@1989|1|est|Le cesoie dei due ministri|Al confine con l’Ungheria la cortina di ferro è arrugginita e gli ungheresi non hanno i soldi per ripararla. Il loro ministro propone di tagliarla insieme, davanti ai fotografi. Il tratto buono, in realtà, l’hanno già smontato: bisognerà cercarne un pezzo.|012
-Andarci|5|eu+5 us+4|cet+5 stu+4 pen+3|Due ministri, due cesoie, una foto. A Lipsia e a Dresda la vedono in televisione e fanno le valigie.
-Mandare un sottosegretario|0|eu+1|cet+1|La foto viene lo stesso, ma nessuno sa chi sia quello a sinistra.
-Prima sentire Mosca|-3|eu-2|cet-2 stu-2|Mosca non risponde. Non risponderà più a molte cose.
@1993|0|soc|Un mare di lumini|La destra raccoglie firme per una legge: «Prima l’Austria», meno stranieri, tetto ai bambini stranieri per classe. Quattro amici, in un caffè, hanno organizzato una risposta: portate una candela in centro.|001
-In piazza, con la candela|3|ur-3 eu+2|stu+7 gio+5 cet+2 rur-3|Trecentomila, più che per la fine della guerra. Le firme della destra si fermano a quattrocentosedicimila, metà del previsto.
-Restringere l’immigrazione, con garbo|0||rur+3 cet+1 stu-4 imp-1|La legge arriva in estate. La destra dice: vedete che avevamo ragione?
-Fare vostra metà della proposta|-3|eu-4|rur+5 stu-8 gio-4|Quando si copia, gli elettori comprano l’originale.
@1994|1|est|Le patate e l’Europa|Il trattato per entrare nell’Unione è pronto. I contadini temono il latte danese, i camionisti amano il Brennero più degli abitanti del Brennero, un giornale scrive che nello yogurt metteranno i pidocchi. Si vota a giugno.|000
-Sì, con tutto il governo in tour|5|eu+8 gp+.03|imp+6 cet+3 stu+3 agr-3|Due su tre, più di chiunque prima. Il ministro degli Esteri, dopo quattro notti a Bruxelles, dà un bacio in pubblico a una collega dell’altro partito.
-Sì, ma con cento milioni ai contadini|3|eu+5 gp+.02 cost+.05|agr+3 rur+2 imp+2|Il Sì passa. Passano anche le richieste dei pescatori, che nessuno sapeva di avere.
-No: meglio soli e neutrali|-2|noeu eu-10 gp-.05 prem+15|rur+5 agr+6 imp-7 stu-5|Come la Svizzera, dicono tutti. Tranne la Svizzera, che ha le banche.
@2000|0|est|Quattordici contro uno|Al governo c’è un partito che ha lodato «la politica del lavoro» di Hitler. Gli altri quattordici Paesi europei congelano i rapporti: niente inviti, niente ascensori condivisi. Ogni giovedì, a Vienna, si marcia.|222
-Cambiare alleato|-3|eu+10 ur-6|stu+6 cet-1 rur-7|L’Europa applaude. Gli elettori della destra si sentono, per una volta, spiegati perfettamente.
-Una dichiarazione firmata davanti al presidente|0|eu+3|cet+2 stu+1|Il presidente la fa leggere ad alta voce, con la faccia di chi riconsegna un compito.
-Resistere: decidono gli austriaci|3|eu-7|rur+6 pen+4 cet+2 stu-8|I ministri entrano in ufficio da un tunnel sotterraneo. A settembre tre saggi concludono che le sanzioni aiutano solo i sanzionati.
@2002|2|eco|Caccia o dighe|Il Danubio e i suoi affluenti si sono presi mezza Austria: sette miliardi di danni. Sul tavolo c’è anche il contratto per ventiquattro aerei da guerra, per un Paese neutrale. Un ex pugile raccoglie firme contro.|122
-Annullare gli aerei|3|mi-5|cet+5 stu+5 rur+2 pen+3|I generali noleggiano dodici caccia svizzeri di seconda mano. Volano, quasi sempre di giorno.
-Diciotto invece di ventiquattro|0|t.06x24 mi+3 pul-.04|cet-1 rur+1|Sei aerei diventano argini. Per i diciotto rimasti, i magistrati lavoreranno quindici anni.
-Aerei e soccorsi, tutti e due|-2|t.1x24 mi+5|pen-3 cet-3 rur+2|Slitta la riforma delle tasse. Si dà la colpa all’acqua.
@2009|3|eco|Una banca troppo grande per la Carinzia|Una banca regionale ha prestato soldi a mezza Croazia, per yacht compresi. La regione ha garantito per venti miliardi: dieci volte il suo bilancio. È domenica notte, e lunedì aprono gli sportelli.|000
-Comprarla per un euro a testa|-4|t.35x20 dem-.1|cet-5 pen-3 imp+1|I vecchi proprietari vanno via prima dell’alba. Il conto finale: più di dieci miliardi.
-Lasciarla fallire|-2|prem+45 gp-.05 shock+.4|imp-6 cet+2 rur-4|La Carinzia scopre che cosa vuol dire garantire. Gli altri Länder controllano i cassetti.
-Far pagare anche i creditori|1|t.2x20 prem+18|cet+3 imp-4|In tribunale durano sette anni. Alla fine un accordo, a novanta centesimi.
@2015|2|soc|Un camion di polli|Sulla corsia d’emergenza dell’autostrada per Vienna c’è un camion frigorifero con la scritta di una ditta di pollame. Dentro, settantuno persone, quattro bambini. Alla stazione arrivano i treni dall’Ungheria.|000
-Treni gratis verso il Nord|1|t.12x8 eu+2 ur+3|stu+8 gio+4 cet+2 rur-6|I ferrovieri annunciano le coincidenze in arabo, letto da un foglietto. Novantamila si fermano, gli altri vanno avanti.
-Un tetto ai profughi|0|eu-4|rur+5 pen+3 stu-6|Trentasettemilacinquecento l’anno. Un numero molto preciso, scelto molto in fretta.
-Una rete al confine|-1|eu-5 ur+2|rur+6 stu-8 cet+1|Il governo la chiama «porta con le parti laterali».`);
/* le sanzioni europee arrivano solo se la destra è al governo in un Paese dell'Unione */
EV.forEach(e=>{const c={sgat20000:()=>ingov('HP')&&!!intlIn('eu'),sgat19893:()=>true,sgat19941:()=>!intlIn('eu')};if(c[e.id])e.se=c[e.id]});
A.add('AT',{nome:'Austria',da:1945,solo:1,
 cap:[['AT1945',-321],['AT2017',-33],['AT2019',-25],['AT',0]],euro:1999,
 nom:{},veti:{HP:[],KPO:['HP','LIF','BZO'],GRU:['HP','BZO'],LIF:['HP'],DFP:['KPO'],TS:[],PIL:['HP']},
 gov0:{},monB:MON135.ERA.AT1945,
 /* k = quanti scellini valeva allora un euro di oggi; PIL in miliardi di scellini */
 mon:[[-321,{k:.45,gdp:20}],[A.Q(1950),{k:1.05,gdp:52}],[A.Q(1955),{k:1.35,gdp:108}],[A.Q(1960),{k:1.5,gdp:163}],[A.Q(1970),{k:2.1,gdp:376}],[A.Q(1980),{k:3.9,gdp:1040}],[A.Q(1990),{k:5.6,gdp:1810}],[A.Q(1999),{k:7.1,gdp:2760}],[0,{k:13.7603,gdp:6900}]],
 econ:[[1950,{gpot:6.8,ustar:5,pit:7,rn:4.5}],[1957,{gpot:5,ustar:3.6,pit:2.4,rn:4.5}],[1965,{gpot:4.6,ustar:2,pit:3.4,rn:4.5}],[1974,{gpot:3.6,ustar:1.6,pit:7,rn:6}],[1982,{gpot:2.2,ustar:3.8,pit:4.4,rn:7}],[1990,{gpot:2.8,ustar:4.6,pit:2.8,rn:7}],[2000,{gpot:2.2,ustar:4.4,pit:1.8,rn:4}],[2010,{gpot:1.4,ustar:4.8,pit:2,rn:2.2}]],
 camere:[[1971,2,'AT2017']],
 voti:[[1945,3,{CU:49.8,SDA:44.6,KPO:5.4}],[1949,3,{CU:44,SDA:38.7,HP:11.7,KPO:5.1}],[1953,0,{SDA:42.1,CU:41.3,HP:10.9,KPO:5.3}],[1956,1,{CU:46,SDA:43,HP:6.5,KPO:4.4}],[1959,1,{SDA:44.8,CU:44.2,HP:7.7,KPO:3.3}],[1962,3,{CU:45.4,SDA:44,HP:7,KPO:3}],
 [1966,0,{CU:48.4,SDA:42.6,HP:5.4,DFP:3.3,KPO:.4}],[1970,0,{SDA:48.4,CU:44.7,HP:5.5,KPO:1,DFP:.4}],[1971,3,{SDA:50,CU:43.1,HP:5.5,KPO:1.4}],[1975,3,{SDA:50.4,CU:42.9,HP:5.4,KPO:1.2}],[1979,1,{SDA:51,CU:41.9,HP:6.1,KPO:1}],
 [1983,1,{SDA:47.6,CU:43.2,HP:5,GRU:3.3,KPO:.7}],[1986,3,{SDA:43.1,CU:41.3,HP:9.7,GRU:4.8,KPO:.7}],[1990,3,{SDA:42.8,CU:32.1,HP:16.6,GRU:4.8,KPO:.5}],[1994,3,{SDA:34.9,CU:27.7,HP:22.5,GRU:7.3,LIF:6,KPO:.3}],[1995,3,{SDA:38.1,CU:28.3,HP:21.9,LIF:5.5,GRU:4.8,KPO:.3}],
 [1999,3,{SDA:33.2,HP:26.9,CU:26.9,GRU:7.4,LIF:3.7,KPO:.5}],[2002,3,{CU:42.3,SDA:36.5,HP:10,GRU:9.5,LIF:1,KPO:.6}],[2006,3,{SDA:35.3,CU:34.3,GRU:11.1,HP:11,BZO:4.1,KPO:1}],[2008,2,{SDA:29.3,CU:26,HP:17.5,BZO:10.7,GRU:10.4,LIF:2.1,KPO:.8}],
 [2013,2,{SDA:26.8,CU:24,HP:20.5,GRU:12.4,TS:5.7,LFP:5,BZO:3.5,KPO:1}],[2017,3,{CU:31.5,SDA:26.9,HP:26,LFP:5.3,PIL:4.4,GRU:3.8,KPO:.8}],[2019,2,{CU:37.5,SDA:21.2,HP:16.2,GRU:13.9,LFP:8.1,PIL:1.9,KPO:.7}],[2024,2,{HP:28.8,CU:26.3,SDA:21.1,LFP:9.1,GRU:8.2,KPO:2.4}],[2026,0,{HP:36,CU:20,SDA:17.5,GRU:11,LFP:7,KPO:3}]],
 spinta:{GRU:()=>S.t<-150?.85+Math.max(0,50-approval())*.006:1,HP:()=>.75+(S.unrest||0)*.005+Math.max(0,50-approval())*.009},
 debito:[[1950,24],[1955,17],[1960,14],[1970,19],[1975,24],[1980,36],[1987,56],[1995,68],[2007,65],[2010,82],[2016,82],[2019,71]],
 volti:[[1952,0,'CU','Julius Raabel'],[1952,3,'HP','Max Stendhal'],[1957,1,'SDA','Bruno Pittermayer'],[1958,2,'HP','Friedrich Petersen'],[1960,0,'CU','Alfons Gorbacher'],[1963,3,'CU','Josef Klausner'],[1965,1,'KPO','Franz Muhrer'],[1967,0,'SDA','Bruno Kreisler'],[1970,1,'CU','Hermann Withalmer'],[1971,2,'CU','Karl Schleinitz'],[1975,2,'CU','Josef Tausch'],[1978,3,'HP','Alexander Götze'],[1979,2,'CU','Alois Mocker'],[1980,0,'HP','Norbert Stegmann'],[1983,3,'SDA','Fred Sinowitz'],[1988,1,'SDA','Franz Vranitz'],[1988,1,'GRU','Peter Pils'],[1989,1,'CU','Josef Rieger'],[1991,2,'CU','Erhard Buschek'],[1994,0,'GRU','Madeleine Petrovits'],[1995,1,'CU','Wolfgang Schüssler'],[1997,1,'SDA','Viktor Klimt'],[1997,3,'GRU','Alexander Van der Berg'],[2000,1,'HP','Susanne Rissner'],[2000,1,'SDA','Alfred Gusenbach'],[2002,3,'HP','Herbert Hauptmann'],[2005,1,'HP','Heinz-Christian Strasser'],[2007,1,'CU','Wilhelm Molteni'],[2008,2,'SDA','Werner Feymann'],[2008,3,'CU','Josef Prölich'],[2008,3,'GRU','Eva Glawisch'],[2008,3,'BZO','Josef Buchner'],[2011,1,'CU','Michael Spindler'],[2014,2,'CU','Reinhold Mittermaier'],[2016,1,'SDA','Christian Kellner'],[2017,1,'CU','Sebastian Kranz'],[2017,1,'GRU','Ulrike Lunz'],[2018,2,'LFP','Beate Meinlein'],[2018,3,'SDA','Pamela Rendel'],[2021,1,'HP','Herbert Aigner'],[2021,3,'CU','Karl Neumann'],[2023,1,'SDA','Andreas Bauler']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga dell’Austria','Per ventun anni cattolici e socialisti governano insieme e si dividono tutto, uscieri compresi: chi rompe il patto deve avere i numeri. L’Austria è neutrale dal 1955 e non entra nella NATO; nell’Unione europea entra nel 1995, se nel 1994 scegli il Sì. La soglia del 4% è del 1992: nel gioco vale dall’inizio, perché anche prima era difficile entrare con meno. I deputati sono 165 fino al 1971, poi 183.']]});
})();
