/* ===== v166: ogni scenario storico ha i suoi imprevisti, alla loro data =====
   Formato: @scenario|anno|stagione (0 inverno)|tema|titolo|testo|scelta di un governo di sinistra, centro, destra
            -scelta|quanto piace al Paese|effetti|gruppi|che cosa succede.   «*» = fatti mondiali, per tutti gli scenari di quegli anni */
(function(){
const RAW=`@*|1947|0|soc|L’inverno del carbone|È il freddo peggiore del secolo. I treni con il carbone sono sepolti nella neve, le fabbriche si fermano e nelle case si brucia quello che c’è.|011
-Prima le case, poi le fabbriche|3|dem-.6|pen+4 pre+3 imp-4|Due milioni di operai a casa per tre settimane, ma al caldo. O quasi.
-Prima le fabbriche|-4|dem-.1 ch-.08|imp+4 pen-5 pre-3|Le acciaierie fumano. Nei palazzi si va a letto con il cappotto.
-Soldati a liberare i binari|4|t.1x2|lav+2 cet+3|Pale, prigionieri di guerra e volontari. Il primo treno arriva con un fazzoletto legato alla locomotiva.
@*|1950|2|est|Il trentottesimo parallelo|La Corea del Nord ha attraversato il confine all’alba. Le Nazioni Unite chiedono soldati a tutti. A cinque anni dalla fine dell’altra guerra.|112
-Mandare un reparto|0|t.12x10 us+10|rur+2 cet+1 stu-4|Colline con un numero al posto del nome. La linea, tre anni dopo, sarà più o meno la stessa.
-Mandare un ospedale da campo|4|t.04x10 us+4|cet+3 stu+2|Medici e infermiere cureranno più civili che soldati. Laggiù se ne ricordano ancora.
-Non mandare nessuno|0|us-8|stu+3 lav+1 imp-1|I giornali americani pubblicano un elenco degli assenti.
@*|1974|1|soc|Le domeniche a piedi|Il petrolio costa quattro volte più di sei mesi fa. Qualcuno propone di fermare le auto la domenica e spegnere le insegne.|011
-Fermare le auto la domenica|1|shock-.4 dem-.2|gio+3 stu+3 rur-3|Pattini, cavalli e biciclette in mezzo ai viali. Molti, anni dopo, la ricorderanno come una festa.
-Abbassare i termostati, limiti di velocità|2|shock-.3|cet+1 pen-1|Diciannove gradi negli uffici. I maglioni di lana tornano di moda per decreto.
-Pagare e basta|-3|prem+30 shock+.6|rur+2 imp+1 lav-2|I prezzi alla pompa cambiano il lunedì. E il giovedì.
@*|1979|3|est|La seconda coda ai distributori|Lo scià è caduto, all’ambasciata americana di Teheran ci sono cinquantadue ostaggi e il greggio è raddoppiato di nuovo.|012
-Investire nel risparmio di energia|3|t.15x8 gp+.04|stu+3 imp+2|Doppi vetri, caldaie nuove, turbine a vento che nessuno prende sul serio.
-Rialzare i tassi per fermare i prezzi|-4|shock-1 dem-.9|pen+3 lav-5 imp-3|L’inflazione rallenta. Le assunzioni si fermano prima.
-Contratti diretti con chi vende|0|shock-.3 us-5|imp+3 stu-2|Una delegazione parte per il Golfo con molte valigette. Ne riporta alcune.
@*|1985|0|soc|Una malattia nuova|Uccide soprattutto giovani uomini, e fino a ieri i giornali la chiamavano con parole che si vergogneranno di rileggere. Arriva anche dalle sacche di sangue degli ospedali.|002
-Parlarne chiaro, a tutti|3|cost+.03|stu+4 gio+3 pen-3 cet+1|Un opuscolo in ogni casa. Qualcuno lo restituisce al mittente, qualcuno lo salva.
-Controllare subito il sangue|3|cost+.04|cet+3 pen+1|Il test esiste da poche settimane. Ogni settimana di ritardo ha un numero di nomi.
-È un problema di pochi|-5|ch-.08|stu-6 gio-3 rur+1|I pochi diventano molti. Qualcuno cuce i loro nomi su una coperta lunga come un campo da calcio.
@*|1990|2|est|Agosto nel deserto|L’Iraq ha invaso il Kuwait in una notte. Il petrolio raddoppia, gli Stati Uniti mettono insieme trentacinque Paesi e chiedono il vostro contributo.|021
-Aerei e soldati|1|t.15x3 us+12 shock+.3|imp+2 rur+3 stu-5|La guerra di terra dura cento ore e si vede in televisione in verde. Il resto si vedrà poi.
-Navi per l’embargo e soldi|2|t.08x3 us+4 shock+.3|cet+2 stu-1|Controllate petroliere per sei mesi. È noioso, il che in guerra è un complimento.
-Cercare una via d’uscita diplomatica|1|us-6 shock+.4|stu+5 rur-1|Gli inviati fanno la spola fino all’ultima notte. A mezzanotte squilla un altro telefono.
@*|1996|1|soc|Che cosa c’è nella bistecca|Londra ammette che la malattia delle mucche può passare all’uomo. In una settimana le macellerie si sono svuotate.|011
-Bloccare la carne britannica|4|eu-2|cet+3 pen+2 agr+2|Il divieto durerà tre anni. A Bruxelles i veterinari non hanno mai avuto tanti inviti.
-Un’etichetta che racconti da dove viene|3|t.02x4|cet+2 agr+1 stu+1|Ogni bovino avrà un passaporto. Alcuni con foto.
-Rassicurare gli allevatori|-3|t.1x3|agr+5 cet-3|Un ministro fa mangiare un hamburger a sua figlia davanti ai fotografi. Nessuno dimentica la faccia della bambina.
@*|1999|3|soc|Due cifre in meno|I programmi scritti negli anni Sessanta salvano l’anno con due cifre. A mezzanotte molti computer penseranno che sia il 1900. Nessuno sa che cosa farà una centrale elettrica nel 1900.|111
-Controllare tutto, costi quel che costi|2|t.12x3|cet+2 imp+2|A mezzanotte non succede niente. Metà del Paese dice: visto? L’altra metà: visto?
-Solo ospedali, banche ed energia|2|t.05x2|cet+1|Si ferma il distributore di biglietti di una stazione, e un videonoleggio chiede cent’anni di arretrati.
-È un’esagerazione|0|ch-.03|imp-1|Avevate ragione voi, o hanno avuto ragione i tecnici. Non si saprà mai.
@*|2003|1|soc|Un colpo di tosse a Hong Kong|Una polmonite sconosciuta viaggia in aereo. In tre mesi ha toccato quasi trenta Paesi. Negli aeroporti misurano la febbre.|001
-Controlli e reparti pronti|3|t.04x3 cost+.01|cet+2 pen+2|A luglio sparisce com’era venuta. I piani restano in un cassetto, dove li cercheranno tra diciassette anni.
-Sconsigliare i viaggi in Asia|1|dem-.1 cn-4|cet+1 imp-2|I ristoranti cinesi si svuotano, anche quelli gestiti da chi è nato qui.
-Fidarsi delle autorità cinesi|-3|cn+3 ch-.03|imp+1 cet-2|Un medico in pensione di Pechino scrive ai giornali stranieri che i numeri veri sono dieci volte tanto.
@*|2010|1|soc|Il vulcano impronunciabile|Un vulcano islandese ha chiuso i cieli d’Europa. Centomila voli cancellati, capi di Stato in taxi, matrimoni in videochiamata.|111
-Treni e navi straordinari|4|t.02x1|cet+3 imp+1|Un traghetto della marina riporta a casa una scolaresca e una squadra di rugby. Si raccontano buone storie.
-Riaprire i cieli prima possibile|0|dem+.05|imp+3 cet-1|Le compagnie provano a volare con i propri dirigenti a bordo. Atterrano.
-Rimborsi obbligatori ai passeggeri|3||cet+3 imp-2|Le compagnie scoprono che cosa significa «circostanze eccezionali».
@*|2013|2|est|Il ragazzo nella sala transiti|Un tecnico di trent’anni ha rivelato che i servizi americani ascoltano telefoni ed e-mail di mezzo mondo. Forse anche il vostro.|021
-Chiedere spiegazioni in pubblico|4|us-7 ch+.04|stu+4 cet+2|«Tra amici non ci si spia», dice qualcuno. Si scopre che anche i vostri servizi lo facevano, con meno soldi.
-Una telefonata riservata|-2|us+3|imp+1 stu-3|La telefonata è riservata per voi due, e per chi ascolta.
-Una legge sulla protezione dei dati|3|cost+.01 us-3|stu+3 cet+1 imp-2|Nasceranno le finestre che chiedono il consenso ai cookie. Nessuno le leggerà mai.
@*|2016|1|est|Cinquantadue a quarantotto|Il Regno Unito ha votato per uscire dall’Unione europea. La sterlina è caduta in una notte e nessuno, a Londra, sembra avere un piano.|111
-Nessun trattamento di favore|2|eu+7|cet+2 imp-1|«Uscire vuol dire uscire.» I negoziatori ripetono che non si scelgono solo le ciliegie.
-Attirare banche e agenzie da Londra|3|t.03x3 gp+.02|imp+4 cet+1|Le sedi si assegnano con un sorteggio, dopo mesi di dossier. Letteralmente un sorteggio.
-Accordi separati con Londra|0|eu-10|rur+2 imp+1 stu-3|Una colazione a Downing Street, un comunicato vago. A Bruxelles leggono anche quelli vaghi.
@*|2019|1|soc|Una ragazza con un cartello|Una sedicenne svedese che saltava la scuola il venerdì ha portato in strada milioni di coetanei. Vi chiedono di dichiarare l’emergenza climatica.|012
-Dichiararla e darsi un obiettivo di legge|2|gp-.02 cost+.08|stu+7 gio+5 imp-3 rur-2|L’obiettivo è per il 2050. I ragazzi in piazza fanno il conto dell’età che avrete voi.
-Trasporti gratis per gli studenti|4|cost+.06|gio+5 stu+3|Costa poco e si vede subito. Il venerdì gli autobus verso il centro sono pienissimi.
-Tornate in classe|-4|ch-.05|gio-6 stu-5 rur+2 pen+1|Un professore di fisica vi scrive che in classe ne stavano appunto parlando.
@*|2021|0|eco|La nave di traverso|Una nave lunga quattrocento metri si è incastrata nel canale di Suez. Prima mancavano i microchip, adesso anche i divani.|011
-Riportare a casa le produzioni essenziali|3|t.15x8 gp+.02 cn-4|lav+3 imp+2|Fabbriche di mascherine e di chip. Per le prime è un po’ tardi, per i secondi un po’ presto.
-Scorte strategiche|2|t.08x4|cet+2 imp+1|Magazzini pieni di medicine, metalli e una quantità inspiegabile di carta.
-Si disincaglierà da sola|-1|shock+.2|imp-1|Ci vogliono sei giorni, tredici rimorchiatori e la luna piena.
@*|2023|0|soc|La macchina che risponde|In due mesi cento milioni di persone hanno provato un programma che scrive temi, contratti e poesie mediocri. I professori non sanno più chi interrogare.|111
-Regole severe|1|gp-.01 eu+3 us-2|cet+2 stu+2 imp-3|Un garante lo blocca per un mese. Gli studenti imparano a usare una rete privata: è comunque istruzione.
-Usarla negli uffici pubblici|0|t.03x6 gp+.03|imp+3 dip-3|Le risposte ai cittadini arrivano in un minuto. Una su dieci cita una legge che non esiste.
-Corsi per chi rischia il posto|3|cost+.06 gp+.02|lav+3 cet+1|Traduttori e grafici arrivano per primi. Il corso è tenuto da un traduttore e da un grafico.
@*|2023|3|est|Il sette ottobre|Uomini armati di Hamas hanno ucciso milleduecento persone in Israele e ne hanno rapite duecentocinquanta. Gaza è sotto le bombe, i morti si contano a migliaia. Le piazze si dividono.|001
-Chiedere una tregua e aprire agli aiuti|1|t.03x6 us-5|stu+5 gio+3 rur-2|Casse di farina attaccate a un paracadute. Non bastano, e lo sapete.
-Stare con Israele|-1|us+5 ur+3|rur+3 imp+1 stu-6|La bandiera sul palazzo del governo dura una settimana. Le proteste davanti, molto di più.
-Proteggere sinagoghe e moschee|3|t.03x4 ur-3|cet+3 pen+1|Una pattuglia davanti a ogni scuola. Un rabbino e un imam si fanno fotografare insieme, per una volta senza che glielo chiediate.
@GR2012|2012|3|est|Il traghetto non parte|Un piano per far controllare il bilancio greco da un commissario europeo è finito sui giornali tedeschi. In piazza spuntano bandiere bruciate e baffetti disegnati sui manifesti.|012
-Protestare con garbo|1|eu-1|cet+2 rur+1|Berlino smentisce, poi riscrive la stessa proposta con parole più lunghe.
-Chiedere i danni di guerra|5|eu-8 ch+.06|rur+4 stu+2 imp-2|Un fascicolo di ottanta pagine sull’occupazione nazista esce da un archivio. La cifra non la prende sul serio nessuno, il torto sì.
-Invitare la cancelliera ad Atene|-3|eu+7 ur+4 prem-30|imp+3 lav-3|Settemila poliziotti per una visita di sei ore. Dice che resterete nell’euro, e per i mercati basta.
@GR2012|2013|1|scan|Schermo nero|La televisione pubblica costa trecento milioni l’anno e i creditori vogliono duemila licenziamenti entro l’estate. Qualcuno propone di spegnerla. Stanotte.|122
-Spegnerla|-6|cost-.1 ur+6 pa-12 ch-.1|dip-6 stu-5 imp+2|Alle undici e undici di sera lo schermo diventa nero mentre il giornalista parla. Un alleato di governo se ne va.
-Riformarla senza chiuderla|2|cost-.04|cet+2 dip-1|Meno orchestre, meno direttori, stessi programmi. I creditori contano i nomi e ne chiedono altri.
-Cercare i licenziamenti altrove|-1|cost-.05 pa-3|dip-4 cet+1|Tocca ai bidelli e ai vigili urbani. Le donne delle pulizie del ministero si accampano davanti al portone per un anno.
@GR2012|2013|2|sic|Il cantante di Keratsini|Un musicista antifascista è stato accoltellato da un militante di un partito neonazista che siede in Parlamento con diciotto deputati.|000
-Arrestare i capi del partito|6|ch+.12 ur+3|cet+4 stu+5 rur-1|All’alba, in diretta, un leader in manette. Sette anni dopo un tribunale dirà: organizzazione criminale.
-Togliergli i soldi pubblici|2|rev+.01|cet+2 stu+1|I rimborsi si fermano. Le mense «solo per greci» trovano altri finanziatori.
-È un fatto di cronaca|-7|ch-.15 ur+5|stu-6 cet-3|Per tre notti Atene brucia. La cronaca era scritta sui muri da anni.
@GR2015|2015|2|est|I gommoni di Lesbo|Ogni giorno tremila persone sbarcano su un’isola di ottantamila abitanti. Alcuni pescatori hanno smesso di pescare pesci.|001
-Traghetti verso Atene e avanti|1|t.15x4 eu-5|stu+3 cet+1 rur-1|Arrivano al Pireo e proseguono a piedi verso nord. I vicini chiedono se sapete che cosa state facendo. Lo sapete.
-Centri di identificazione con l’Europa|0|t.1x6 eu+7|cet+1 stu-3|Nascono gli «hotspot». Dovevano ospitare tremila persone per qualche giorno.
-Chiudere un occhio, e chiedere sconti|-1|eu-9 ur+2|rur+1 cet-1|Un ministro minaccia di mandare tutti a Berlino. A Berlino sono già in viaggio.
@GR2015|2018|1|est|Il nome di un vicino|Da ventisette anni impedite a un Paese vicino di entrare nella NATO perché si chiama Macedonia. C’è un accordo pronto: aggiungere una parola.|021
-Firmare in riva al lago|-5|us+8 eu+8 ur+5 pa-12|stu+4 rur-6 cet-1|Due capi di governo si scambiano le cravatte. Il vostro alleato nazionalista esce dalla maggioranza.
-Un referendum|1|eu-4 ur+2|rur+3 stu-2|Vincerebbe il No, e lo sanno tutti. Per questo a Bruxelles nessuno risponde.
-Lasciare la firma ad altri|2|us-4 eu-5|rur+4 cet+1|Nelle piazze del Nord vi ringraziano con le bandiere. Il vicino resta con quattro lettere al posto del nome.
@GR2015|2018|2|soc|Mati|Un incendio spinto da un vento a centoventi all’ora ha chiuso la gente tra il fuoco e il mare. Più di cento morti in un paese di seconde case.|001
-Assumersi la responsabilità e riformare i soccorsi|2|t.1x4 cost+.03|cet+3 rur+2|La demolizione delle case abusive sulla costa comincia dopo anni di rinvii. Qualcuno la ferma dopo due giorni.
-Far dimettere capi di polizia e pompieri|1|ch-.04|cet+1 dip-1|Nuovi capi, stesse autopompe del 1990.
-Parlare di sabotaggio|-8|ch-.2|cet-4 rur-4|In una riunione trasmessa in diretta tutti fingono di non sapere che ci sono già dei morti.
@IE2011|2011|1|est|Una regina a Dublino|Nessun sovrano britannico è venuto da quando il Paese è indipendente. Il programma prevede una corona ai caduti dell’insurrezione, quelli morti sparando ai suoi soldati.|111
-Accoglierla con tutti gli onori|5|ch+.12 gp+.01|cet+4 imp+2 rur+1|Al banchetto comincia il discorso in gaelico. La presidente, accanto, dice tre volte «wow» senza voce.
-Visita breve, senza cerimonie|1||cet+1|Quattro giorni diventano uno. Nessuno si offende, nessuno se la ricorda.
-Rimandare, con la crisi non è il momento|-3|ch-.05|cet-2 rur+1|I prossimi cento anni andranno bene lo stesso, dite. A Londra annuiscono.
@IE2011|2012|3|soc|Una stanza a Galway|Una dentista di trentun anni è morta di setticemia. Aveva chiesto di interrompere una gravidanza già perduta. Le hanno risposto che questo è un Paese cattolico.|012
-Una legge per salvare la vita della donna|3|un-4 pa-2|stu+5 cet+3 pen-3|È notte fonda quando si vota. Una vostra ministra sceglie la coscienza e perde il posto.
-Un referendum sulla Costituzione|2|ur+2|stu+7 gio+5 pen-4 rur-3|Ci vorranno anni e una lunga assemblea di cittadini estratti a sorte. Il Paese che ne esce non è quello di prima.
-Aspettare il rapporto medico|-5|ch-.1|stu-6 cet-2 pen+1|Il rapporto dice quello che sapevano tutti.
@IE2011|2014|3|soc|Il contatore|Per la prima volta le famiglie pagheranno l’acqua del rubinetto. Una vecchia condizione dei creditori. Centomila persone in piazza, e i contatori vengono strappati di notte.|021
-Mettere la tariffa|-9|rev+.15 ur+7 ch-.2|lav-7 pre-5 imp+1|A una vice capo di governo tirano un palloncino pieno d’acqua in fronte. Resta due ore chiusa in macchina.
-Tariffa bassa e uguale per tutti|-3|rev+.06 ch-.06|lav-3 cet-1|Centosessanta euro l’anno, cento di sconto. Costa quasi più riscuoterla.
-Lasciar perdere|4|prem+15 cost+.03|lav+4 pre+3|L’acqua resta gratis e i tubi continuano a perderne la metà.
@ES2016|2017|2|sic|Le Ramblas|Un furgone ha percorso cinquecento metri sulla passeggiata di Barcellona, in agosto. Sedici morti. I poliziotti catalani e quelli dello Stato non si erano scambiati tutte le informazioni.|001
-Marciare insieme ai catalani|5|ch+.12|cet+4 stu+2|«Non ho paura», in catalano. Per un pomeriggio Madrid e Barcellona dicono la stessa cosa, fischi a parte.
-Un unico comando antiterrorismo|2|cost+.03 pa-4|rur+4 stu-2|La polizia catalana avrà accesso agli archivi europei. Ci si chiede perché non l’avesse prima.
-Blocchi di cemento e pattuglie|1|t.03x4|cet+2 rur+2|I vasi di fiori davanti alle chiese pesano due tonnellate.
@ES2016|2018|1|scan|La trama delle tangenti|I giudici hanno condannato gli uomini d’affari che organizzavano i comizi di un grande partito, e il partito stesso per averne approfittato. Il testo parla di «corruzione istituzionale».|000
-Chiedere scusa e aprire i conti|2|ch-.05|cet+4 lav+1|Anni di fatture escono su un sito. Le legge un solo giornalista, tutta la notte.
-È una sentenza contro il passato|-7|ch-.35 pa-10|cet-5 stu-4|In pochi giorni si forma una maggioranza che fino al lunedì non esisteva. Voi la passate al ristorante, otto ore.
-Una legge dura contro le tangenti|3|pa-3 ch+.03|cet+3 dip+1|Obblighi, registri, protezione per chi denuncia. Il primo a denunciare aveva registrato tutto già nel 2007.
@ES2016|2018|0|soc|L’otto marzo più grande|Cinque milioni di donne in sciopero, con le pentole e i grembiuli appesi ai balconi. La differenza di stipendio è al quattordici per cento.|012
-Congedi uguali per madri e padri|6|cost+.12|gio+5 cet+3 stu+4 imp-2|Si sale fino a sedici settimane per ciascuno, obbligatorie. Nei parchi compaiono gruppi di padri con aria spaesata.
-Paghe pubbliche in azienda|3|gp+.01|lav+3 stu+2 imp-3|Chi ha più di cinquanta dipendenti deve mostrare le tabelle. Alcune tabelle sono molto creative.
-«Non entriamo in questo»|-5|ch-.1|stu-6 gio-3 rur+2|La frase dura quindici secondi in radio e una settimana sui giornali.
@UK2017|2017|2|soc|Il grattacielo|Un frigorifero ha preso fuoco al quarto piano. Il rivestimento, scelto perché costava due sterline in meno al metro, ha portato le fiamme fino al ventiquattresimo. Settantadue morti.|001
-Incontrare i superstiti, togliere quei rivestimenti|4|t.15x8|pre+5 lav+3 cet+2|Case nuove, in ritardo. Il quartiere marcia in silenzio ogni quattordici del mese.
-Un’inchiesta pubblica|0|t.02x6|cet+2|Sette anni, millesettecento pagine: tutti sapevano qualcosa e ognuno lo ha passato a un altro.
-Visita privata, solo con i pompieri|-9|ch-.3|pre-6 lav-4 cet-3|Vi filmano mentre salite in macchina. La regina, il giorno dopo, parla con le famiglie.
@UK2017|2018|0|est|Una maniglia a Salisbury|Un ex agente segreto russo e sua figlia sono stati avvelenati con un gas nervino militare. Il veleno era sulla maniglia di casa.|001
-Espellere ventitré diplomatici|5|ru-18 us+5 eu+4 ch+.1|cet+3 rur+3|Venti Paesi vi seguono. I due sospetti spiegano in televisione di essere venuti per ammirare la guglia della cattedrale.
-Chiedere prove prima di accusare|-3|ru+2 ch-.08|stu+1 rur-4 cet-2|Le prove erano nella boccetta di profumo.
-Colpire i soldi russi a Londra|3|ru-12 gp-.01|stu+3 lav+2 imp-3|Agenti immobiliari e avvocati di Mayfair chiedono un incontro urgente.
@UK2017|2018|1|soc|I figli della nave|Arrivarono dai Caraibi da bambini, con il passaporto dei genitori. Settant’anni dopo l’ufficio immigrazione chiede documenti che lo Stato stesso ha distrutto. Alcuni sono stati espulsi.|001
-Scuse, cittadinanza, risarcimenti|4|t.03x6|stu+4 pre+3 cet+2|Le scuse arrivano subito, i risarcimenti dopo i funerali di alcuni.
-Cambiare il ministro|0|ch-.04 un-2|cet+1|Il ministro cade per una cifra: non sapeva di avere un obiettivo di espulsioni. Era scritto nella sua posta.
-Le regole valgono per tutti|-7|ch-.18|stu-6 pre-3 rur+1|Una signora di sessantun anni cucinava alla mensa del Parlamento. Era una di quelle da espellere.
@PL2015|2016|3|soc|Gli ombrelli neri|Una proposta di legge vieterebbe l’aborto quasi in ogni caso. Lunedì centomila donne vestite di nero non sono andate al lavoro. Pioveva, da qui gli ombrelli.|002
-Ritirarla|3|un-3 pa-2|stu+5 cet+3 rur-3|Il Parlamento la boccia in tre giorni, con voti di chi l’aveva appena approvata. «Ci ha insegnato l’umiltà», dice un ministro.
-Approvarla|-8|ur+8 ch-.25 eu-6|rur+3 stu-9 gio-6 cet-3|I medici chiedono agli avvocati prima che alle pazienti.
-Pagare chi porta avanti gravidanze difficili|-1|cost+.02|rur+2 stu-2|Quattromila zloty una volta sola. Le madri di bambini disabili rispondono con una cifra al mese: la loro.
@PL2015|2018|1|soc|Quaranta giorni in Parlamento|Un gruppo di madri dorme sul pavimento del Parlamento con i figli adulti in sedia a rotelle. Chiedono cinquecento zloty al mese, come per gli altri bambini.|001
-Dare ciò che chiedono|5|cost+.06|pre+5 cet+3 lav+1|È un quarto di stipendio minimo. Il ministro delle Finanze lo trova in un pomeriggio.
-Pannolini e terapie, non soldi|-3|cost+.02 ch-.05|pre-1 cet-1|«Aiuti in natura.» Una delle madri chiede se può pagarci la bolletta.
-Aspettare che se ne vadano|-6|ch-.15|cet-4 pre-4|Tolgono l’aria condizionata e chiudono le finestre. Al quarantesimo giorno escono, e parlano con i giornalisti.
@PL2015|2016|1|eco|Cinquecento per figlio|La promessa più grande della campagna: cinquecento zloty al mese per ogni figlio dal secondo in poi. Costa l’un per cento del PIL.|020
-A tutti, senza guardare il reddito|7|cost+.9 dem+.6 ch+.1|pre+7 rur+5 lav+3 imp-1|La povertà dei bambini crolla in un anno. Le culle, invece, restano quelle di prima.
-Solo sotto un certo reddito|2|cost+.45 dem+.3|pre+6 cet-3 lav+1|Chi guadagna uno zloty in più della soglia scrive ai giornali. Sono molti.
-Asili nido al posto degli assegni|0|cost+.4 gp+.08|stu+5 gio+3 rur-4|Gli economisti approvano. Nei paesi senza nido aspettano ancora l’assegno.
@IT2008|2008|2|eco|La compagnia di bandiera è a terra|La compagnia aerea nazionale perde un milione al giorno. I francesi l’avrebbero comprata, ma in campagna elettorale qualcuno ha promesso che resterà italiana.|102
-Cordata di imprenditori italiani|-1|debt+.3 dem+.1|lav-3 imp+3|L’azienda passa agli imprenditori amici, i debiti restano allo Stato. La bandiera sulla coda è salva.
-Vendere ai francesi|1|debt-.1 ch-.05|imp+2 rur-3 lav-2|Il conto si chiude subito. Malpensa perde metà dei voli e il Nord presenta la fattura politica.
-Lasciarla fallire|-6|ur+6 ch-.15|lav-6 imp+1|Aerei fermi in pista e passeggeri accampati a Fiumicino. I conti pubblici non se ne accorgono, i telegiornali sì.
@IT2008|2009|1|soc|Le tre e trentadue|Un terremoto ha distrutto L’Aquila nella notte. Più di trecento morti, sessantacinquemila sfollati, una casa dello studente crollata su chi dormiva.|102
-Quartieri nuovi in sei mesi|5|t.4x4 ch+.15|rur+2 stu-2|Prima dell’inverno consegnate le chiavi, con lo spumante in frigo. Il centro storico resta vuoto e puntellato per anni.
-Ricostruire subito il centro|3|t.4x10|stu+3 cet+1|Si passano due inverni in albergo e nei moduli. Ma le piazze tornano a essere piazze.
-Soldi ai Comuni, decidano loro|0|t.3x8 ch-.05|rur+1 dip+1|Cinquantasei sindaci, cinquantasei idee. Qualche paese diventa un modello, qualcuno un cantiere eterno.
@IT2013|2013|3|est|Trecentosessantotto bare|Un barcone è affondato a mezzo miglio da Lampedusa. Le bare sono allineate in un hangar. L’Europa manda condoglianze.|001
-Una missione di soccorso in mare|3|t.05x8 eu+3|stu+4 rur-3 cet+1|Le navi militari salvano centomila persone in un anno. Costa nove milioni al mese e gli alleati dicono che attira altri viaggi.
-Chiedere una missione europea|1|eu+2|cet+1 rur-1|Arriva, dopo un anno, con un terzo dei mezzi e un mandato più corto.
-Accordi con i Paesi di partenza|0|t.05x8 us+1|rur+3 stu-4|Partono meno barche. Che cosa succede a chi resta di là, lo racconta solo qualche giornalista.
@IT2013|2014|3|eco|L’articolo che divide|La riforma del lavoro toglie il reintegro a chi viene licenziato senza giusta causa. Un milione di persone è in piazza a Roma, e una parte del partito è con loro.|210
-Approvarla con la fiducia|-3|gp+.12 un-8 ur+6|lav-6 imp+6 gio+1|Più contratti stabili il primo anno, quando ci sono gli sgravi. Il sindacato non vi perdona.
-Solo per i nuovi assunti|1|gp+.06 un-3|lav-2 imp+3 gio-1|Un compromesso: chi è dentro è protetto, chi entra un po’ meno. I giovani fanno i conti.
-Ritirarla|2|prem+40 ch-.05|lav+4 imp-5|La piazza ringrazia. A Bruxelles prendono nota.
@IT2018|2018|2|soc|Il ponte|Alle 11 e 36, sotto la pioggia, un viadotto dell’autostrada è crollato su Genova. Quarantatré morti. Il concessionario aveva firmato i controlli.|002
-Togliere la concessione|7|prem+25 ch+.1|lav+2 imp-4 cet+1|Ai funerali vi applaudono. Poi comincia una causa da miliardi, e finisce che lo Stato ricompra le autostrade.
-Pretendere soldi e sicurezza|2|rev+.05|cet+2 imp+1|Il concessionario paga, chiede scusa e resta. Per le famiglie è poco.
-Ricostruire subito, poi si vedrà|5|t.05x4 ch+.08|cet+2 rur+2|Un commissario, procedure saltate, cantiere giorno e notte. In meno di due anni il ponte nuovo è aperto.
@IT2018|2018|3|eco|Il balcone e lo zero virgola|Il governo vuole un deficit al 2,4 per cento. La Commissione ha bocciato la manovra: non era mai successo a nessun Paese.|021
-Tirare dritto|2|dem+.5 prem+130 eu-15|lav+3 pen+3 imp-3|Lo spread supera quota trecento. In Parlamento un deputato poggia una scarpa sulla lettera di Bruxelles.
-Trattare sui decimali|1|dem+.2 prem+20 eu-3|cet+1|Dal 2,4 al 2,04. Sulla carta è cambiata una virgola, e tanto basta a tutti.
-Tornare indietro|-4|cost-.3 prem-60 ch-.15 eu+6|imp+3 lav-3|I mercati festeggiano. Gli elettori che avevano festeggiato prima, no.
@IT2022|2023|0|est|La spiaggia di Cutro|Un caicco si è spezzato a cento metri dalla Calabria. Tra i morti molti bambini. Si discute se qualcuno, quella notte, avrebbe dovuto uscire in mare.|002
-Aprire un’inchiesta sui soccorsi|3|ch-.03|stu+3 cet+2|Vengono fuori telefonate, orari, competenze palleggiate. Non è comodo per nessuno.
-Più ingressi legali, più rimpatri|2|t.05x6|imp+3 rur-1|Decreto con quote triennali per i lavoratori. Le imprese ringraziano, gli elettori più duri un po’ meno.
-Pene più dure per gli scafisti|0|ch+.03|rur+3 stu-4|Si annuncia che saranno cercati «in tutto il globo terracqueo».
@IT2022|2023|1|soc|Ventitré fiumi in una notte|In due settimane sulla Romagna è caduta la pioggia di sei mesi. Migliaia di frane, ragazzi con i badili che cantano nel fango.|001
-Due miliardi subito|5|t.15x4 ch+.08|rur+3 lav+2|I primi soldi arrivano davvero. Per il resto si discute a lungo su chi debba fare il commissario.
-Un piano nazionale contro le frane|3|cost+.1 gp+.03|stu+4 rur+1 cet+1|Nessuno taglia nastri per un argine. Tra dieci anni forse qualcuno se ne accorgerà.
-Affidarsi alle assicurazioni|-3|rev+.03|imp-2 rur-2|Le aziende dovranno assicurarsi per forza. I premi salgono prima delle acque.
@IT2022|2023|2|eco|Una tassa ad agosto|I tassi salgono, le banche incassano miliardi e non alzano gli interessi ai correntisti. In Consiglio dei ministri spunta una tassa sui guadagni extra.|012
-Farla davvero|7|rev+.15 prem+20 ch+.06|lav+3 imp-4 cet+1|In un giorno i titoli bancari perdono nove miliardi. Al bar è la misura più popolare dell’anno.
-Farla con una via d’uscita|1|rev+.01|cet-1|Le banche possono metterla a riserva invece di pagarla. Lo fanno tutte.
-Lasciar perdere|-5|prem-10|imp+3 lav-2|I mercati apprezzano. Chi ha il mutuo a tasso variabile apprezza meno.
@DE2005|2007|0|eco|In pensione a sessantasette|I conti delle pensioni non tornano: sempre più anziani, sempre meno figli. La proposta è due anni di lavoro in più per tutti, un mese alla volta.|200
-Sessantasette, un passo alla volta|-6|cost-.3 gp+.05 ch-.15|lav-6 pen-1 imp+4|Entrerà a regime nel 2031. I muratori chiedono chi salirà sui tetti a sessantasei anni.
-Eccezione per i lavori pesanti|1|cost-.15 gp+.02|lav+1 imp+1|Chi ha versato quarantacinque anni esce prima. Il risparmio si dimezza, i fischi anche.
-Alzare i contributi|-1|rev+.3 gp-.05|pen+3 imp-4 gio-3|Le pensioni di oggi sono salve. Le paghe le buste di chi ha trent’anni.
@DE2005|2009|0|eco|Un premio per la macchina vecchia|La crisi mondiale ha svuotato gli ordini delle fabbriche d’auto. Mezza Germania vive di quei bulloni.|010
-Duemilacinquecento euro a chi rottama|6|t.3x3 dem+1.2|lav+5 imp+4 stu-3|Code ai concessionari già il primo giorno. Si vendono soprattutto auto piccole, molte straniere.
-Pagare l’orario ridotto|4|t.4x5 dem+.7|lav+6 imp+3|Un milione e mezzo di operai lavora meno e resta assunto. Mezzo mondo verrà a studiare come si fa.
-Non spendere|-5|dem-.8 ur+4|lav-6 pen+1|I conti restano in ordine. I capannoni restano al buio.
@DE2021|2022|2|eco|Il rubinetto di Mosca|Il gasdotto sotto il Baltico porta un quinto del solito. Il più grande importatore di gas del Paese perde cento milioni al giorno, e rifornisce metà delle famiglie.|010
-Nazionalizzarlo|1|debt+.8 prem-10|lav+2 imp+3|Lo Stato si compra un buco enorme per evitare che ne nascano cento. Un anno dopo guadagna.
-Farlo pagare in bolletta|-9|shock+.8 ch-.25|lav-5 pen-5 pre-3|Il sovrapprezzo viene annunciato, contestato e cancellato a tre giorni dall’entrata in vigore.
-Razionare: prima le case|-1|dem-1.2 cost-.05|pen+3 imp-7|Le fabbriche chimiche rallentano per la prima volta dal dopoguerra. Le case restano a diciannove gradi.
@DE2021|2023|1|eco|Le ultime tre|Restano accese tre centrali nucleari. La legge dice di spegnerle, la guerra ha fatto esplodere i prezzi, e due ministri del governo non si parlano più.|002
-Spegnerle|-2|shock+.2 pa-4|stu+5 imp-3|A mezzanotte, qualcuno balla davanti al cancello. Dall’altro lato della strada gli operai piangono.
-Un’altra primavera, poi basta|3|pa-2|cet+2 imp+1|Tre mesi e mezzo in più. Un compromesso che il cancelliere impone con una lettera di una pagina.
-Tenerle per dieci anni|4|cost+.05 shock-.2 pa-12|stu-6 imp+4|Mancano il combustibile, i tecnici e metà della maggioranza. Per il resto è un’ottima idea.
@DE2021|2023|3|eco|Sessanta miliardi spariti|La Corte costituzionale ha annullato i crediti con cui il governo pagava clima e industria. Il bilancio dell’anno prossimo ha un buco grande come un ministero.|102
-Tagliare la spesa|-4|cost-.4 dem-.4 pa-8|dip-4 rur-6 stu-3|Cade anche lo sconto sul gasolio agricolo: cinquemila trattori sotto la Porta di Brandeburgo.
-Cambiare la regola del debito|0|dem+.4 gp+.08 prem+10 pa-10|lav+3 stu+3 pen-2|Serve una maggioranza che non avete. Ne parlate lo stesso, e un alleato comincia a guardare l’uscita.
-Alzare le tasse sui redditi alti|2|rev+.3 pa-12|imp-5 lav+3|Un partner di governo aveva promesso che non sarebbe mai successo. Lo ripete ogni sera in televisione.
@PT2015|2015|3|eco|Una banca nel fine settimana|A dieci giorni da Natale una banca di Madeira non ha più liquidità. L’Europa vuole una soluzione prima che lunedì riaprano gli sportelli.|011
-Salvarla e venderla|-5|debt+1.2 ch-.1|pen+2 lav-3|Oltre due miliardi pubblici per vendere un istituto a centocinquanta milioni. La vostra sinistra vota contro.
-Far pagare i grandi depositi|1|debt+.3 prem+50|imp-4 pre-2 lav+2|I contribuenti risparmiano, qualche impresa delle isole perde il conto e la pazienza.
-Lasciarla cadere|-4|prem+110 ur+3|cet-3 pen-4|Code agli sportelli di altre banche che non c’entravano niente.
@PT2015|2017|1|soc|La strada 236|Un incendio ha attraversato le colline di eucalipti del centro. Quarantasette persone sono morte in auto, sulla stessa strada, mentre scappavano.|001
-Riformare boschi e soccorsi|4|cost+.08 gp+.01|rur+3 stu+3|Fasce pulite intorno ai paesi, pompieri professionisti, meno eucalipti. Il lavoro di vent’anni comincia adesso.
-Chiedere le dimissioni del ministro|2|pa-2 ch-.03|cet+1|A ottobre brucia di nuovo tutto e il ministro se ne va comunque.
-Dare la colpa al fulmine|-8|ch-.2|rur-5 cet-2|Un rapporto indipendente racconta di radio mute e ordini mai arrivati.
@NL2012|2013|0|eco|La quarta banca|Una banca-assicurazione da otto milioni di clienti ha comprato palazzi in mezza Europa al momento sbagliato. Servono miliardi entro venerdì.|010
-Nazionalizzarla|-2|debt+.6 prem-15|pen+2 lav-1|Gli azionisti perdono tutto. Lo Stato ora possiede una banca, un’assicurazione e una serie di alberghi vuoti.
-Dividere il conto con le altre banche|4|debt+.2 rev+.05|imp-3 lav+2|Un prelievo una tantum di un miliardo. I banchieri protestano a bassa voce: non è l’anno giusto.
-Cercare un compratore straniero|0|prem+20|imp+1 cet-1|Un fondo si presenta, guarda i conti, e se ne va dal retro.
@NL2012|2014|2|est|Il volo dei tulipani|Un missile ha abbattuto sull’Ucraina un aereo partito da Amsterdam. A bordo centonovantasei olandesi. I resti sono in un campo controllato dai separatisti filorussi.|000
-Sanzioni dure a Mosca|4|ru-15 dem-.3 eu+5|rur-4 cet+2|L’Europa vi segue. I coltivatori di peperoni perdono un mercato e chiedono chi li risarcisce.
-Prima riportarli a casa|6|ch+.15|cet+3 pen+2|Quaranta carri funebri attraversano il Paese in silenzio, sotto i cavalcavia pieni di gente. Per i colpevoli serviranno otto anni di processo.
-Mandare soldati a proteggere il sito|0|t.05x2 ru-10|rur+2 stu-2|Il piano è pronto, l’aereo pure. Poi i militari spiegano che cosa succederebbe se qualcuno sparasse.
@NL2017|2018|0|soc|La terra trema per il gas|A Groninga le case si crepano: da mezzo secolo si estrae gas sotto i paesi. L’ultima scossa ha fatto cadere i comignoli. Il gas ha pagato lo stato sociale di tutti.|002
-Chiudere i pozzi|5|cost+.3 rev-.2|rur+5 stu+4|Il più grande giacimento d’Europa verrà spento. Il buco nel bilancio resta, quelli nei muri forse no.
-Ridurre e risarcire|2|cost+.12|rur+1 cet+1|I periti misurano le crepe una per una. Per molti la pratica dura più del terremoto.
-Continuare a estrarre|-7|rev+.05 ch-.15 ur+3|rur-6 imp+3|A duecento chilometri dai pozzi la scelta sembra ragionevole.
@NL2017|2019|3|soc|Millecento chilometri di trattori|I giudici hanno bloccato i permessi: troppo azoto vicino alle aree protette. Le stalle sono ferme, i cantieri anche. I contadini hanno intasato ogni autostrada.|102
-Dimezzare gli allevamenti in dieci anni|-5|t.2x10 ur+7|agr-9 rur-6 stu+6|Un deputato della maggioranza dice la frase «metà degli animali» e da quel giorno gira con la scorta.
-Cento all’ora in autostrada|-1|gp-.01|cet-2 imp+1 agr+2|Per far ripartire i cantieri si rallentano le auto. Persino il premier la chiama una misura schifosa.
-Comprare le stalle di chi vuole smettere|2|t.15x8|agr+1 stu+1 rur+1|Offerta generosa. Accettano soprattutto quelli che stavano già per andare in pensione.
@NL2017|2020|3|scan|Settanta euro di assegni|Il fisco ha accusato di frode migliaia di genitori per un modulo sbagliato, spesso con due passaporti. Famiglie rovinate, figli tolti. Un’inchiesta parla di ingiustizia senza precedenti.|000
-Dimettersi come governo|3|ch-.1|cet+3 lav+2|Vi dimettete a due mesi dal voto e restate in carica per gli affari correnti. All’estero lo citano come esempio, a casa un po’ meno.
-Trentamila euro a famiglia, subito|5|t.2x4|pre+3 lav+2|I soldi partono prima delle verifiche. Per una volta l’errore è a favore dei cittadini.
-Era colpa degli uffici|-9|ch-.3|cet-4 pre-3 lav-3|Un funzionario mostra la nota con cui aveva avvertito tutti, tre anni prima.
@AT2017|2018|1|eco|Dodici ore al giorno|La maggioranza vuole permettere fino a dodici ore di lavoro al giorno e sessanta a settimana. Centomila persone marciano a Vienna.|210
-Approvarla senza trattare|-4|gp+.06 ur+5|lav-7 imp+7|Passa in fretta, prima dell’estate. I sindacati la portano in ogni assemblea di fabbrica.
-Su base volontaria, scritta nella legge|1|gp+.04|lav-2 imp+3|«Volontario» diventa la parola più discussa in ogni ufficio del personale.
-Lasciarla ai contratti di categoria|2|pa-4|lav+3 imp-3|Le parti sociali tornano a decidere in una saletta, come sempre. Gli industriali volevano altro.
@AT2017|2019|1|scan|Sette minuti a Ibiza|Un video girato di nascosto mostra il leader di un partito di governo che offre appalti a una finta ereditiera russa, in cambio di aiuto elettorale. Ne parla tutta Europa.|000
-Rompere e andare al voto|4|ch+.1 pa-15 ur+2|cet+3 rur-3|«Quando è troppo è troppo.» In dieci giorni non esiste più né la coalizione né il governo.
-Cambiare solo i nomi|-5|ch-.2 pa+4|cet-4 stu-4|Il protagonista si dimette, il partito resta. Ogni conferenza stampa ricomincia dal video.
-Legge severa sui soldi ai partiti|3|pa-6|cet+3 dip+1|Tetti, controlli, conti pubblici. Metà dell’Aula la vota con la faccia di chi sta pensando ai propri.
@AT2019|2020|3|sic|La notte prima della chiusura|Ultima sera di bar aperti nel centro di Vienna. Un simpatizzante dell’Isis ha ucciso quattro passanti. I servizi sapevano che aveva cercato munizioni in Slovacchia.|002
-Rifondare i servizi segreti|4|cost+.02|cet+3 dip-1|L’ufficio viene smontato e ricostruito. La relazione sugli errori è lunga e quasi tutta pubblica.
-Reato di «islam politico»|1|ch+.05 ur+3|rur+4 stu-4|I giuristi storcono il naso, le moschee si sentono sotto accusa, il vostro elettorato approva.
-Candele e unità|2|ch+.03|cet+2 stu+2|Due ragazzi di origine turca e uno palestinese hanno salvato un poliziotto. Diventano il volto della città.
@AT2019|2021|3|soc|Tre euro al giorno|Un solo biglietto per ogni treno, bus e tram del Paese: millenovantacinque euro l’anno. Le regioni dell’Est non vogliono pagarne una parte.|010
-Farlo a spese dello Stato|7|cost+.08 ch+.08|stu+5 gio+4 cet+1|Centomila abbonati nelle prime settimane. Qualcuno se lo fa tatuare per averlo gratis un anno.
-Solo dove le regioni ci stanno|1|cost+.04 pa-2|stu+1 rur-1|A ovest si viaggia ovunque, a est quasi. La mappa sembra una partita a battaglia navale.
-Meglio le strade di campagna|0|cost+.03|rur+4 stu-5|I sindaci di montagna ringraziano. Il vostro ministro dell’Ambiente smette di rispondere al telefono.
@SE2018|2019|3|sic|Bombe nei condomini|Più di duecento esplosioni in un anno, regolamenti di conti tra bande. La Danimarca ha rimesso i controlli al ponte: «per proteggerci dalla Svezia».|012
-Più polizia e pene doppie|5|cost+.08 ch+.06|rur+4 cet+2 gio-2|Diecimila agenti in più entro cinque anni. Le bande assoldano ragazzini di quattordici anni, che in carcere non ci vanno.
-Scuole, lavoro, quartieri|1|cost+.1 gp+.03|stu+4 lav+2 rur-3|I risultati arriveranno quando voi sarete all’opposizione.
-Perquisizioni senza sospetto in certe zone|0|ur+4|rur+5 stu-5|Come in Danimarca. Funziona nelle strade e fa male nelle scale dei palazzi.
@SE2018|2021|1|soc|Affitti di mercato|Un’inchiesta propone affitti liberi nelle case nuove. L’opposizione di sinistra, che finora vi ha tollerati, minaccia la sfiducia insieme alla destra.|220
-Andare avanti|-5|pa-14 ch-.15 gp+.03|gio-5 imp+4 lav-3|Per la prima volta nella storia del Paese un capo di governo viene sfiduciato. Tornerà due settimane dopo, più debole.
-Farne parlare inquilini e proprietari|2|pa-3|cet+1|La trattativa va avanti finché tutti si dimenticano perché era cominciata.
-Stracciare la proposta|3|pa-6|lav+4 gio+3 imp-4|La sinistra incassa, i vostri alleati di centro chiedono che cosa ci stiano a fare.
@SE2022|2023|0|est|Fiammiferi davanti all’ambasciata|Un provocatore ha bruciato il Corano davanti all’ambasciata turca. Ankara blocca l’ingresso della Svezia nella NATO. La costituzione protegge anche i provocatori.|112
-Vietare quei roghi|-1|us+3 pa-7|rur-3 stu-2 cet+1|La Turchia ammorbidisce i toni. In casa vi accusano di aver venduto la libertà di stampa del 1766.
-Difendere la legge, condannare il gesto|2|ch-.02|cet+2 stu+1|Le ambasciate vengono assaltate, il terrorismo sale a quattro su cinque. La legge resta com’è.
-Offrire a Ankara leggi antiterrorismo|0|us+6 ch+.02|stu-3 imp+1 rur+1|L’ultimo sì arriverà dopo venti mesi, con una partita di caccia americani sullo sfondo.
@SE2022|2023|2|sic|Undici morti a settembre|È il mese più sanguinoso della guerra tra bande. Tra le vittime chi portava a spasso il cane e una maestra di venticinque anni.|102
-Chiamare i militari ad aiutare la polizia|4|t.05x6 ch+.08|rur+4 cet+2|I soldati non pattugliano le strade: guardano le caserme e analizzano gli esplosivi. Ma l’annuncio fa effetto.
-Prendersela con chi arruola i minori|5|cost+.04|cet+3 stu+2|Telefoni sequestrati, scuole e servizi sociali nella stessa stanza. Servono anni e un po’ di fortuna.
-Chiudere le porte all’immigrazione|1|gp-.03|rur+5 stu-5 imp-2|I numeri degli arrivi crollano. Quelli che sparano sono quasi tutti nati qui.
@BE2010|2011|2|est|Tre lettere: BHV|Un distretto elettorale a cavallo tra fiamminghi e francofoni ha bloccato il Paese per mezzo secolo. In cantina, qualcuno ha registrato il record mondiale di giorni senza governo.|011
-Dividerlo, con garanzie ai francofoni|3|ch+.12 prem-30|cet+3 rur+1|Seicento pagine firmate alle due di notte. I belgi festeggiano con patatine gratis, per l’ironia.
-Più poteri e soldi alle regioni|1|cost+.1 prem-10|rur+3 cet+1|Assegni familiari, lavoro, sanità: passa quasi tutto a nord e a sud. Al centro resta un re che fa da arbitro.
-Rinviare ancora|-7|prem+70 ch-.15|cet-4|Un’agenzia di rating toglie una stella alla bandiera. Al centro del Paese nessuno sa più spiegarlo ai figli.
@BE2010|2011|3|eco|La banca dei Comuni|La grande banca franco-belga ha superato gli esami europei tre mesi fa e oggi è insolvente. Ci tengono i soldi ottocento Comuni.|010
-Comprare la parte belga|-1|debt+1.1 prem-20|cet+2 dip+2|Quattro miliardi in un fine settimana. Il ramo sano cambia nome, quello malato resta in garanzia per decenni.
-Garantire tutto insieme ai francesi|0|debt+.5 prem+40|imp+2|Parigi insiste perché voi garantiate il sessanta per cento. Voi firmate.
-Far perdere soldi ai Comuni|-6|debt+.2 ur+3|dip-5 rur-4|Il Tesoro è salvo. Qualche piscina comunale resterà senz’acqua.
@BE2010|2012|3|eco|La fabbrica di Genk|La direzione americana annuncia in una riunione di dieci minuti la chiusura dello stabilimento d’auto. Diecimila posti con l’indotto. Aveva promesso di restare fino al 2020.|012
-Farsi restituire gli aiuti pubblici|5|rev+.02|lav+4 imp-3|Tornano quaranta milioni e un comunicato gelido da Detroit.
-Un piano per la provincia|3|t.1x8 gp+.02|lav+3 rur+2|Sul terreno della fabbrica nasce un polo logistico. Paga meno, ma assume.
-È il mercato|-6|ch-.12 ur+3|lav-6 imp+2|Gli operai bruciano una Mondeo davanti al cancello.
@IE2020|2021|0|soc|Ottocento bambini|Tremila pagine sulle case dove lo Stato e la Chiesa chiudevano le ragazze madri. Novemila bambini morti, molti sepolti senza nome.|001
-Scuse di Stato e risarcimenti|4|t.1x6 ch+.05|cet+3 stu+4 pen-1|Le sopravvissute ascoltano le scuse in diretta. Alcune chiedono perché il rapporto sia uscito prima sui giornali.
-Chiedere alla Chiesa di pagare|7|rev+.02 ch+.05|stu+4 lav+2 pen-3|Gli ordini religiosi si dicono addolorati e consultano gli avvocati.
-Solo archivi e memoria|-5|ch-.1|stu-4 cet-2|Una targa, una giornata, un sito internet. A Tuam si continua a scavare a spese di chi cerca.
@IE2020|2021|2|eco|Dodici e mezzo, quindici|Centotrenta Paesi hanno deciso una tassa minima del quindici per cento sulle multinazionali. Voi avete costruito il miracolo sul dodici e mezzo.|010
-Firmare|2|rev+.5 eu+8 us+3|lav+2 imp-3 cet+1|Tutti temevano la fuga. L’anno dopo le tasse delle multinazionali riempiono le casse come mai prima.
-Firmare solo se resta scritto «quindici»|4|rev+.45 eu+4 ch+.05|imp-1 cet+2|Dal testo sparisce la parola «almeno». Una vittoria di due sillabe, che vale miliardi.
-Restare fuori|-3|eu-12 us-6 rev+.1|imp+4 stu-2|Siete in compagnia di altri tre Paesi. Non è la compagnia che piace a Bruxelles.
@CA2015|2015|3|est|Venticinquemila entro Natale|La foto di un bambino siriano su una spiaggia ha cambiato la campagna elettorale: i suoi parenti lo aspettavano a Vancouver. Ne avete promessi venticinquemila.|001
-Mantenere la promessa|3|t.05x4 ch+.08|stu+4 gio+3 rur-2|«Siete a casa», dice il premier in aeroporto porgendo cappotti pesanti. Arrivano tutti, con due mesi di ritardo.
-Affidarli alle famiglie che si offrono|5|t.02x4|cet+3 rur+1|Parrocchie e condomini adottano una famiglia ciascuno. Le liste d’attesa sono di canadesi.
-Prima i controlli|0|ch-.04|rur+3 stu-4|Sensato, dopo gli attentati di Parigi. Ma i voli partono mezzi vuoti.
@CA2015|2018|1|eco|Comprare un oleodotto|La Columbia Britannica vuole fermarlo, l’Alberta minaccia di toglierle il vino dagli scaffali. L’azienda americana dice che entro maggio se ne va.|120
-Comprarlo con soldi pubblici|-2|debt+.2 t.1x10|rur+3 lav+2 stu-6|Quattro miliardi e mezzo. Alla fine ne costerà trentaquattro. Il governo del clima possiede un oleodotto.
-Lasciarlo morire|0|gp-.04|stu+6 rur-5 imp-4|A Vancouver si balla. A Calgary compaiono cappellini con scritto «separiamoci».
-Autorizzarlo e lasciar fare ai privati|0|us-3|imp+2 stu-3|Nessun privato si presenta. I tribunali sì.
@CA2015|2018|3|soc|Erba di Stato|Il Paese sarà il primo grande Stato a legalizzare la cannabis. Restano da decidere tasse, negozi e che cosa dire agli americani alla frontiera.|001
-Vendita aperta, tasse basse|3|rev+.05 us-3|gio+5 pen-3 cet+1|A mezzanotte, in un negozio di Terranova, un signore compra il primo grammo e dice che lo incornicerà.
-Solo negozi pubblici|2|rev+.06|cet+1 pen-1|Scaffali grigi e scorte finite in tre giorni. Gli spacciatori ringraziano.
-Rinviare|-3|ch-.05|gio-5 pen+3 rur+1|Era la promessa più facile da ricordare.
@CA2019|2020|0|soc|Treni fermi|Capi ereditari indigeni si oppongono a un gasdotto sulle loro terre. In solidarietà, i blocchi hanno fermato i treni da costa a costa.|102
-Trattare con i capi|1|dem-.3|stu+4 rur-3 imp-3|Tre settimane di binari vuoti, poi un accordo sui titoli della terra. Sul gasdotto no.
-Mandare la polizia|0|ur+6 dem-.1|rur+4 imp+4 stu-6|I binari si liberano in un giorno. Le foto resteranno molto di più.
-Lasciar decidere ai giudici|-3|dem-.4 ch-.08|imp-3 cet-2|L’ingiunzione c’è già, nessuno vuole eseguirla. Comincia a mancare il propano.
@CA2019|2022|0|sic|Clacson sotto le finestre|Centinaia di camion occupano Ottawa contro gli obblighi sanitari. Suonano da tre settimane. Un ponte con gli Stati Uniti è bloccato.|002
-Poteri d’emergenza|1|ur-4 dem+.1|rur-6 cet+3 lav-1|In tre giorni il centro è libero e i conti congelati. Anni dopo un giudice dirà che era troppo.
-Aspettare che se ne vadano|-5|dem-.5 ur+3 ch-.12|cet-4 rur+2|Montano una vasca idromassaggio davanti al Parlamento.
-Togliere gli obblighi|0|ur-6 ch-.02|rur+5 pen-4 cet-1|I camion partono suonando. Metà del Paese vi chiede se funziona così, adesso.
@JP2009|2010|1|est|La base che nessuno vuole|Avete promesso agli abitanti di Okinawa di spostare la base americana fuori dall’isola. Washington ha un accordo firmato e nessuna fretta.|001
-Mantenere la promessa|2|us-16 pa-3|stu+4 lav+1 rur-2|Ogni prefettura che chiamate risponde: ottima idea, non da noi.
-Rimangiarsela|-8|us+6 ch-.45 pa-8|cet-3 stu-5|Un capo di governo chiede scusa a un’isola intera. Una settimana dopo si dimette in lacrime.
-Trasferire una parte a Guam|2|t.05x8 us-3|cet+1|Ottomila marines in meno, sulla carta. Gli elicotteri continuano a passare sopra le scuole.
@JP2009|2011|0|soc|Ore 14:46|Il terremoto più forte mai registrato nel Paese, poi un’onda di quindici metri. Diciottomila tra morti e dispersi. Nella centrale sul mare è saltata la corrente.|000
-Evacuare venti chilometri e dire tutto|3|t.6x8 dem-2 ch+.03|cet+3 imp-2|Centosessantamila persone partono con una borsa. Il premier vola sul reattore in elicottero, e c’è chi dice che ha fatto perdere tempo.
-Fidarsi dell’azienda elettrica|-10|t.6x8 dem-2 ch-.4 ur+4|cet-5 stu-6|L’azienda dice che è sotto controllo. La parola «fusione» arriva dopo due mesi.
-Spegnere tutti i reattori del Paese|4|t.6x8 dem-2.6 shock+.5|stu+6 imp-6|Tokyo riduce le luci, gli uffici lavorano a ventotto gradi in maniche corte. Le bollette del gas importato arrivano dopo.
@JP2012|2013|1|eco|Il bazooka|Vent’anni di prezzi fermi. Il piano è stampare moneta come nessuno ha mai fatto, finché l’inflazione arriva al due per cento.|010
-Tutto e subito|2|dem+1.1 gp+.04 shock+.5|imp+6 pen-3 gio+1|Lo yen crolla, la Borsa vola, gli esportatori brindano. Gli stipendi restano a guardare.
-Con calma|0|dem+.4|cet+1 imp+1|I mercati si aspettavano di più e lo fanno notare.
-Prima gli stipendi|4|cost+.2 dem+.5|lav+5 imp-3|Le grandi aziende concedono un ritocco. Le piccole rispondono con un inchino e un no.
@JP2012|2014|0|eco|Dal cinque all’otto|Il debito è due volte e mezzo il PIL. L’aumento dell’imposta sui consumi è già scritto nella legge, votata da tutti due anni fa.|201
-Aumentarla ad aprile|-6|rev+1 dem-1.3|pen-4 pre-4 lav-3 imp+1|A marzo si svuotano i negozi di carta igienica. Ad aprile si svuotano e basta.
-Rinviarla di un anno e mezzo|5|prem+15 ch+.08|pre+3 pen+2|Per rinviarla chiedete di nuovo il voto agli elettori. Sono sorpresi, e vi votano.
-Aumentarla ma non sul cibo|1|rev+.6 dem-.7|pre-1 pen-1 cet+1|Comincia un dibattito nazionale: il sushi mangiato in piedi è un pasto o una spesa?
@JP2012|2015|2|est|L’articolo nove|Da settant’anni la costituzione vieta la guerra. Le nuove leggi permetterebbero di combattere accanto agli alleati. Gli studenti occupano la piazza davanti alla Dieta.|102
-Approvarle|-5|us+10 cn-8 ur+4 ch-.1|rur+3 stu-6 gio-3|In commissione si vota in una mischia di giacche e cravatte. All’alba è legge.
-Ammorbidirle con paletti|1|us+4 cn-3|cet+2 stu-2|Tre condizioni e un voto del Parlamento ogni volta. L’alleato buddista vota sollevato.
-Un referendum costituzionale|-1|pa-5|cet+1 rur-2 stu+1|Nessuno ne ha mai fatto uno. I vostri vogliono sapere che cosa succede se si perde.
@DK2011|2013|1|soc|Un mese senza scuola|I Comuni hanno chiuso fuori sessantamila insegnanti: vogliono più ore in classe. Novecentomila ragazzi sono a casa.|021
-Chiudere la vertenza per legge|-2|cost-.1 ur+3 ch-.06|dip-7 cet+1 imp+2|Il testo somiglia molto a quello dei Comuni. Gli insegnanti lo notano al primo comma.
-Mediare finché serve|0|dem-.1 ch-.05|dip+3 cet-3|I nonni diventano il primo servizio pubblico del Paese.
-Dare ragione agli insegnanti|1|cost+.12 pa-3|dip+6 stu+2 imp-2|Si torna in aula con le regole di prima. I Comuni mandano il conto.
@DK2011|2014|0|eco|Goldman e il vento|L’azienda energetica pubblica ha bisogno di soldi. Una banca americana offre otto miliardi per il diciotto per cento, con diritto di veto.|021
-Vendere|-8|debt-.3 pa-12 ch-.2|lav-5 stu-4 imp+4|Duecentomila firme contro. Un alleato di governo esce in lacrime. Tra due anni quella quota varrà il triplo.
-Tenerla pubblica|4|t.15x4|lav+3 stu+3 imp-2|Lo Stato mette i soldi. Il ministro delle Finanze smette di salutarvi per una settimana.
-Vendere ai fondi pensione danesi|3|debt-.2|cet+2 pen+2|Offrivano meno. Ma sono i soldi dei vostri infermieri, e nessuno firma petizioni.
@DK2019|2019|2|est|L’isola non è in vendita|Il presidente degli Stati Uniti ha chiesto se può comprare la Groenlandia. Non scherzava. La visita di Stato è tra due settimane.|000
-«È una discussione assurda»|7|us-9 ch+.15|cet+3 stu+2 rur+2|La visita salta con un messaggio notturno. A Nuuk stampano magliette.
-Offrire più basi e collaborazione|0|us+7 ru-3|cet+1 stu-2|Washington apre un consolato e un portafoglio. Per ora si accontenta.
-Investire voi nell’isola|3|t.05x8|cet+2 stu+1|Aeroporti nuovi e una promessa: niente su di voi senza di voi. Resta da vedere se basterà la prossima volta.
@DK2019|2020|3|scan|Quindici milioni di visoni|Negli allevamenti il virus è mutato. Le autorità sanitarie sono allarmate. L’ordine è di abbatterli tutti, sani compresi. Manca solo un dettaglio: la legge per farlo.|002
-Abbatterli tutti|-3|t.4x4 ch-.2|agr-7 rur-5 pen+2|Sepolti in fretta, alcuni riemergono dal terreno. Un’inchiesta stabilisce che l’ordine era illegale. I messaggi si erano cancellati da soli.
-Solo negli allevamenti infetti|2|t.1x4|agr-2 rur-1 cet+1|I virologi tremano, gli allevatori meno. Va bene, stavolta.
-Prima la legge, poi i veterinari|3|t.3x4|agr-4 cet+2|Dieci giorni di ritardo e nessun avvocato. È quasi un record.
@FI2011|2011|2|est|Un pegno dai greci|Per dare altri soldi ad Atene avete promesso agli elettori una garanzia reale. L’Europa la trova offensiva, altri quattro Paesi la vogliono uguale.|011
-Pretendere il pegno|5|eu-8 ch+.08|rur+4 cet+1|Lo ottenete, scritto in un contratto segreto e così complicato che nessun altro lo chiede.
-Rinunciare|-6|eu+7 ch-.15|cet+1 rur-6|A Bruxelles vi abbracciano. A casa la destra populista stampa già i manifesti.
-Uscire dal programma di aiuti|2|eu-18 prem+15|rur+5 imp-5|I fischi vengono da Berlino, gli applausi dalle bacheche dei bar di provincia.
@FI2011|2013|2|eco|Il telefono di tutti|L’azienda che faceva quattro telefoni su dieci nel mondo vende i telefonini agli americani. Valeva un quinto delle esportazioni del Paese.|010
-Fondo per chi viene licenziato e apre un’impresa|4|t.08x6 gp+.06|gio+4 imp+3 lav+1|Ingegneri quarantenni in garage. Uno di quei garage inventa un gioco con le galline e i castelli.
-Chiedere impegni a Washington|0|ch-.03|lav+1 cet-1|Gli impegni arrivano per iscritto. L’anno dopo arrivano anche i licenziamenti.
-Tagliare la tassa sulle imprese|-1|rev-.3 gp+.05|imp+6 lav-2|Dal ventiquattro e mezzo al venti. Il buco nel bilancio si vede subito, le imprese dopo.
@FI2019|2019|3|eco|Lo sciopero dei postini|Settecento addetti ai pacchi sono stati spostati a un contratto peggiore. Per solidarietà si fermano navi e aerei. Una ministra ha detto al Parlamento cose non proprio esatte.|010
-Far tornare i postini al vecchio contratto|3|dem-.1 pa-4|lav+5 imp-3|Lo sciopero finisce, la fiducia tra alleati pure. Il premier dura altre due settimane.
-Restarne fuori|-4|dem-.4 ch-.1|lav-4 cet-2 imp+1|Le aziende pubbliche sono autonome, dite. Le lettere restano nei sacchi.
-Dare la colpa ai vertici delle Poste|0|ch-.04|lav+1 cet-1|Il consiglio di amministrazione cambia. Il contratto no, per ora.
@FI2019|2022|1|est|Milletrecento chilometri di confine|La Russia ha invaso un vicino. Per settant’anni avete evitato di darle fastidio. In tre mesi il sostegno alla NATO è passato dal venticinque al settantasei per cento.|000
-Chiedere di entrare nella NATO|9|ru-22 us+12 ch+.15 nato|rur+3 cet+4 imp+1 stu-1|Centottantotto deputati su duecento votano Sì. Il presidente telefona a Mosca per dirlo di persona.
-Un patto militare solo con la Svezia|-3|ru-6|stu+2 cet-1|È un’idea rispettabile. Stoccolma, nel frattempo, ha già deciso per la NATO.
-Restare neutrali|-10|ru+3 us-8 ch-.3|stu+1 cet-5 rur-4|«Finlandizzazione» torna a essere una parola che si legge all’estero, e non è un complimento.
@CH2003|2005|1|est|Le frontiere e le urne|Si vota sull’ingresso nello spazio senza controlli alle frontiere con l’Unione. Qualcuno ha disegnato passaporti rossi strappati su ogni manifesto.|001
-Campagna per il Sì|1|eu+2|cet+3 imp+3 rur-4|Vince il Sì con il cinquantaquattro virgola sei per cento. Alla frontiera di Basilea le guardie salutano e basta.
-Campagna per il No|-1|eu-8|rur+5 imp-4 cet-1|Il No perde di poco. Nelle valli ha vinto largo, e lo ricorderete a tutti.
-Restare neutrali, che è un’arte locale|0|ch-.02|cet-1|Il Paese decide da solo, come fa da secoli.
@CH2003|2008|3|eco|La banca più grande del Paese|La maggiore banca del Paese ha comprato mutui americani per decine di miliardi. Vale più lei dell’intera economia nazionale.|010
-Un fondo pubblico per i titoli tossici|-3|debt+1 prem-10|imp+4 lav-3 cet-1|Sei miliardi di capitale e sessanta di garanzie. Alla fine la Banca nazionale ci guadagna: pochi ci crederanno.
-Aiuti, ma niente premi ai manager|5|debt+1 ch+.06|lav+3 cet+2 imp-1|Per la prima volta in un consiglio d’amministrazione si sente la parola «restituire».
-Che se la cavi|-6|prem+80 dem-2|imp-7 rur+1 pen-4|Per due giorni i ricchi del mondo scoprono che anche qui si può avere paura.
@CH2019|2021|1|est|Sette anni di trattative|L’accordo quadro con l’Unione europea è pronto dal 2018. A sinistra temono per i salari, a destra per la sovranità. A Bruxelles hanno finito la pazienza.|021
-Alzarsi dal tavolo|2|eu-16 gp-.03|rur+5 stu-3 imp-2 lav+1|«Le condizioni non ci sono», dice il presidente. Le università restano fuori dai programmi europei.
-Firmarlo e portarlo al voto|-1|eu+12|cet+2 rur-5 imp+3 lav-2|Tre anni di campagna davanti. I sondaggi dicono: dipende.
-Un nuovo pacchetto, tema per tema|2|eu-3|cet+2 imp+1|Si ricomincia da capo con un nome diverso. È una tradizione rispettabile.
@CH2019|2023|0|eco|La seconda banca|La seconda banca del Paese ha centosessantasette anni e nessuna probabilità di aprire lunedì. I clienti ritirano dieci miliardi al giorno.|010
-Farla comprare dalla prima|-4|debt+.6 prem-10 ch-.08|imp+2 lav-4 cet-2|Tre miliardi, legge d’emergenza, domenica sera. Adesso c’è una sola banca, grande due volte il Paese.
-Nazionalizzarla|0|debt+1.5 prem+10|lav+2 imp-4|Un’idea così poco svizzera che i giornali la stampano tra virgolette.
-Liquidarla secondo le regole|-3|prem+70 dem-1.2|cet-2 imp-5 rur+1|Le regole le avevate scritte dopo il 2008 proprio per questo. Al primo caso vero, nessuno in Europa si fida a guardare.
@NO1993|1994|0|soc|Sedici giorni di neve|Le Olimpiadi in una cittadina di ventiquattromila abitanti. Il mondo guarda, i conti sono cinque volte quelli promessi.|010
-Godersela, e tenere gli impianti pubblici|4|t.15x4 ch+.1|rur+4 gio+3 imp+1|Centomila persone sulle piste a venti sotto zero, con le bandiere e il caffè. Se ne parlerà per una generazione.
-Vendere tutto subito dopo|0|t.1x3|rur-2 imp+3|Il trampolino resta, l’affitto no.
-Mostrare i Giochi «verdi»|3|t.15x4|stu+4 cet+1|Una pista spostata per salvare un’oasi di uccelli. Il Comitato olimpico prende appunti, poi li perde.
@NO1993|1996|1|eco|Il primo versamento|Il petrolio rende più di quanto si riesca a spendere. Il Tesoro propone di mettere da parte il primo miliardo in un fondo per chi non è ancora nato.|010
-Risparmiare per i nipoti|3|gp+.03 prem-20 rev+.1|cet+2 gio+2 imp+2|Due miliardi di corone in un conto. Tra trent’anni sarà il più grande fondo del mondo.
-Spenderli per ospedali e strade|3|cost+.4 dem+.5 shock+.4|pen+4 lav+3 imp-1|Reparti nuovi, gallerie nuove. E prezzi nuovi.
-Tagliare le tasse|1|rev-.4 dem+.4|imp+4 cet+2 lav-1|È il petrolio di tutti, dite. Qualcuno ne riceve più di altri.
@NO2021|2021|3|eco|Ricchi al freddo|Il Paese vende energia a mezza Europa e nel Sud le famiglie spengono il riscaldamento. La bolletta è quadruplicata.|010
-Lo Stato paga l’ottanta per cento|7|t.3x6 ch+.1|pen+5 lav+4 imp-2|Oltre una certa soglia paga il pubblico. L’Europa trova che siate fortunati, e ha ragione.
-Limitare le esportazioni|4|eu-10|rur+4 lav+2 imp-1|Danesi e tedeschi ricordano i contratti. Le turbine del Sud girano più piano.
-Lasciar fare al mercato|-9|rev+.3 ch-.25|lav-5 pen-5 imp+2|Lo Stato non ha mai incassato tanto. È esattamente ciò che scrivono sui cartelli.
@NO2021|2022|2|eco|Quaranta per cento sul salmone|Gli allevatori di salmone fanno profitti enormi in fiordi che sono di tutti. Il governo propone una tassa come quella sul petrolio.|010
-Quaranta per cento|2|rev+.15 prem+5|lav+3 imp-6 rur-4|Le azioni perdono un quarto in un pomeriggio. Gli armatori minacciano di trasferirsi in Svizzera, e qualcuno lo fa.
-Venticinque, e metà ai Comuni|4|rev+.08|rur+2 imp-2 lav+1|I sindaci della costa passano dalla vostra parte in un fine settimana.
-Ritirarla|-3|ch-.05|imp+5 lav-3|Cena di festeggiamento a Bergen. Il menu è facile da indovinare.
@NO2021|2023|0|soc|Le renne davanti al ministero|La Corte suprema ha stabilito che centocinquantuno pale eoliche violano i diritti dei pastori sami. Dopo cinquecento giorni girano ancora. I ragazzi occupano i ministeri.|001
-Chiedere scusa e trattare|3|ch+.03|stu+4 imp-1|Le scuse arrivano in costume tradizionale. L’accordo un anno dopo: soldi, pascoli, un veto.
-Smontarle|0|cost+.05 prem+5|stu+5 imp-5|Una prima mondiale. Gli investitori chiedono un elenco delle altre.
-Prendere tempo|-5|ur+4 ch-.08|stu-6 gio-3|La polizia porta via a braccia ragazze in abiti rossi e blu. Le foto escono in mezzo mondo.
@CZ1998|2000|2|sic|I signori della finanza a Praga|Il Fondo monetario e la Banca mondiale si riuniscono nel vecchio palazzo comunista sulla collina. Dodicimila contestatori, undicimila poliziotti.|001
-Proteggere il vertice e la protesta|2|ur+2|cet+2 stu+1|Volano pietre da una parte e lacrimogeni dall’altra. Il vertice chiude un giorno prima.
-Vietare i cortei|-4|ur+7|stu-6 gio-4 imp+2|Praga ha visto cortei vietati per quarant’anni. Qualcuno lo scrive su un lenzuolo.
-Invitarli a parlare al Castello|3|ch+.05|stu+4 cet+2|Il presidente-scrittore apre le porte. Un’ora di dibattito tra banchieri e ragazzi con i piercing: finisce in parità.
@CZ1998|2000|3|est|La centrale e gli austriaci|La nuova centrale nucleare è pronta a partire. Gli austriaci bloccano tutti i valichi e minacciano il vostro ingresso nell’Unione.|010
-Accenderla|3|eu-7 shock-.2|imp+4 rur+2 stu-4|A Vienna suonano le sirene, per protesta. A Praga si accendono le luci.
-Un accordo sulla sicurezza|2|eu+5 t.05x4|cet+2|Ventinove verifiche in più e una linea telefonica diretta. Vienna riapre le strade.
-Rinviarla|-5|eu+3 cost+.2|stu+3 imp-5|Cento miliardi di corone di cemento a guardare la campagna.
@CZ1998|2002|2|soc|L’acqua in metropolitana|La Moldava è salita di otto metri. Cinquantamila praghesi evacuati, diciotto stazioni della metropolitana allagate, un elefante marino in fuga dallo zoo.|010
-Prestito per ricostruire tutto|5|t.5x6 dem+.4|cet+3 rur+3 lav+1|La metropolitana riapre in sei mesi. L’elefante marino l’hanno ritrovato in Germania.
-Tassa di solidarietà|-2|rev+.3 t.4x4 pa-7|pre+1 imp-3 cet-2|In Aula manca un voto: quello di una vostra deputata.
-Fondi europei e pazienza|1|eu+4 t.2x6|rur-2 cet+1|Bruxelles inventa un fondo apposta. I moduli sono asciutti.
@CZ2006|2007|0|est|Un radar nel bosco|Gli Stati Uniti vogliono installare un radar antimissile a sessanta chilometri da Praga. Mosca promette di puntarci contro i suoi. Due cechi su tre sono contrari.|210
-Accettarlo|-6|us+12 ru-14 pa-5|rur+1 stu-5 cet-1|Firmate. Due anni dopo un nuovo presidente americano cancella tutto con una telefonata notturna.
-Un referendum|5|us-4|cet+3 stu+2|La legge per farlo non esiste, e discuterne prende due anni. Era più o meno l’idea.
-Rifiutare|4|us-12 ru+5|stu+4 imp-1|I sindaci dei villaggi intorno festeggiano con birra gratis.
@CZ2006|2008|0|soc|Trenta corone dal dottore|Per la prima volta una visita costa trenta corone, un giorno d’ospedale sessanta. Poco più di un euro. È la notizia più discussa dell’anno.|210
-Tenere i ticket|-7|cost-.15 ch-.15|pen-7 pre-4 imp+2|Le sale d’attesa si svuotano di un terzo. Le sale dei comizi si riempiono.
-Esentare bambini e anziani|1|cost-.06|pen+1 cet+1|Restano a pagarli quelli che dal dottore ci vanno poco.
-Toglierli|4|cost+.1 pa-5|pen+5 pre+2 imp-2|Gli ospedali delle regioni rimborsano già di tasca propria, per dispetto.
@RO1996|1997|2|eco|Miniere in perdita|Il Fondo monetario presta i soldi se chiudete le miniere. A chi se ne va si offrono fino a venti stipendi. In una valle non c’è altro lavoro.|101
-Chiudere e pagare la buonuscita|-3|cost-.4 t.3x3 prem-60 ur+4|lav-6 imp+2|Ottantamila minatori firmano. Comprano televisori e frigoriferi, poi finiscono i soldi.
-Chiudere solo le peggiori|1|cost-.15 prem-10|lav-2 cet+1|Il Fondo sospende la rata, poi ci ripensa.
-Tenerle aperte|1|cost+.3 prem+90 shock+4|lav+4 imp-3|Il carbone si ammucchia sui piazzali. L’inflazione anche.
@RO1996|1999|0|sic|I minatori marciano|Diecimila minatori hanno travolto la polizia sulle montagne e scendono verso la capitale. L’ultima volta che arrivarono, nel 1991, cadde un governo.|001
-Trattare a metà strada|1|t.2x3 ur-4|lav+3 cet+1|L’incontro è in un monastero. Si firma, si torna indietro cantando. L’accordo dura un mese.
-Fermarli con l’esercito|2|ur+6 ch+.03 mi+4|cet+3 lav-5 imp+2|Uno scontro nella neve, un morto, il capo in carcere. Per la prima volta lo Stato non scappa.
-Cedere su tutto|-7|cost+.4 prem+80 ch-.2|lav+4 cet-4|I pozzi riaprono. Adesso ogni categoria sa quanto costa un autobus per Bucarest.
@RO1996|1999|1|est|Il cielo sopra il Danubio|La NATO bombarda la Jugoslavia, vostra vicina e amica. Chiede il vostro spazio aereo. Vorreste entrare nell’alleanza, e la gente è contraria.|000
-Aprire lo spazio aereo|-6|us+14 ru-6 ch-.18|cet-2 rur-3 imp+1|I sondaggi crollano. A Washington qualcuno annota il nome del Paese in cima a una lista.
-Aprirlo solo per emergenze|0|us+4|cet+1|Le emergenze si rivelano piuttosto frequenti.
-Chiuderlo|5|us-14 eu-6|rur+3 stu+1 imp-3|Applausi in casa. L’alleanza guarda la carta geografica e passa da un’altra parte.
@RO2020|2021|3|soc|Terapie intensive piene|È il Paese con più morti in rapporto agli abitanti, e solo tre su dieci sono vaccinati. Un incendio in un reparto Covid, il terzo in un anno.|000
-Certificato obbligatorio al lavoro|-3|ur+5 pa-4|pen+3 rur-5 cet+2|In Aula la legge non arriva mai al voto. Chi doveva scriverla ha un’altra riunione.
-Mandare i malati all’estero e riformare gli ospedali|4|t.2x5 cost+.1|pen+3 cet+3|Voli militari verso Polonia e Ungheria. Per gli ospedali si scopre che quasi nessuno ha l’impianto antincendio.
-Convincere con preti e medici di paese|2|t.02x3|rur+2 cet+1|Un vescovo si vaccina in diretta. Un altro dice il contrario, in diretta anche lui.
@RO2020|2023|1|soc|Le cattedre vuote|Un insegnante all’inizio guadagna meno di un cassiere. Lo sciopero dura da tre settimane e gli esami sono vicini.|001
-Aumento del venticinque per cento|4|cost+.4|dip+7 cet+2 imp-1|Si torna in classe in tempo per gli esami. Medici e impiegati prenotano il turno successivo.
-Un bonus subito, la legge dopo|0|t.2x3|dip+1 cet-1|Millecinquecento lei su una carta. I sindacati la chiamano mancia.
-Non ci sono i soldi|-6|ch-.12 ur+4|dip-7 cet-3 imp+2|Le pensioni speciali dei magistrati, intanto, escono puntuali.
@US1992|1993|2|soc|Milletrecento pagine di sanità|Trentasette milioni di americani non hanno assicurazione. Il piano della Casa Bianca copre tutti ed è lungo milletrecento pagine. Le assicurazioni hanno già girato gli spot.|012
-Tutto o niente|-2|ch-.15 un-4|lav+3 imp-6 cet-2|In uno spot una coppia di mezza età legge il piano in cucina e scuote la testa. Affonda senza nemmeno un voto.
-Cominciare dai bambini|5|cost+.12|pre+4 cet+2 lav+2|Milioni di figli di operai finalmente dal pediatra. Il resto, un’altra volta.
-Lasciare tutto com’è|-3|ch-.05|imp+3 pre-4 lav-2|Le assicurazioni mandano fiori.
@US1992|1993|3|est|Un risucchio dal Sud|L’accordo commerciale con Canada e Messico arriva in Aula. Un miliardario in televisione dice di sentire il rumore dei posti di lavoro risucchiati oltre confine.|120
-Ratificarlo|-1|gp+.06 un-6|imp+6 lav-6|Passa con i voti degli avversari. Nelle città dell’acciaio il vostro nome comincia a suonare diverso.
-Con clausole su lavoro e ambiente|2|gp+.05 un-3|imp+4 lav-2 stu+1|Gli allegati rassicurano chi voleva essere rassicurato.
-Fermarlo|1|gp-.03|lav+5 imp-6|Il Messico perde un quinto della sua moneta. Le fabbriche dell’Ohio perdono un po’ più lentamente.
@US1992|1995|3|gov|Chiuso per mancato accordo|Il Congresso vuole tagliare la sanità degli anziani, la Casa Bianca non firma. Ottocentomila dipendenti federali restano a casa, i musei chiudono.|002
-Tenere duro|4|ch+.15 dem-.2|pen+4 dip+2 imp-1|Ventuno giorni. L’avversario si lamenta di essere stato fatto uscire dal retro dell’aereo presidenziale, e perde la partita.
-Pareggio in sette anni|2|cost-.4 prem-20|cet+2 imp+2 lav-2|Ognuno torna a casa con metà della vittoria. Nel 1998 i conti saranno in attivo.
-Accettare i tagli|-6|cost-.8 ch-.2|pen-7 imp+4|Le foto delle infermiere fuori dagli ambulatori arrivano prima dei risparmi.
@US2000|2001|2|sic|Una mattina di settembre|Due aerei contro le torri di New York, uno contro il Pentagono, uno in un prato della Pennsylvania. Quasi tremila morti. Il Paese si stringe e chiede che cosa farete.|000
-Guerra ai terroristi e a chi li ospita|9|t.5x12 ch+.5 us+5|cet+5 rur+6 stu-1|In due mesi Kabul è presa. Per uscirne ne serviranno più di duecentoquaranta.
-Leggi speciali e sorveglianza|3|cost+.15 ch+.3|rur+4 stu-4 cet+2|Trecento pagine approvate in quarantacinque giorni. Un solo senatore vota contro, e le ha lette.
-Una caccia di polizia e di servizi|0|t.15x10 ch+.15|stu+3 cet+1 rur-2|Meno bandiere e più pazienza. Metà dell’Aula pensa che non basti.
@US2000|2003|0|est|Le prove e la fialetta|Alle Nazioni Unite si mostrano fotografie di camion e una fialetta. L’Iraq avrebbe armi di sterminio. Gli ispettori chiedono altro tempo.|200
-Attaccare|2|t.9x16 ch+.1 eu-10|rur+5 stu-6 cet-1|Baghdad cade in ventuno giorni. Le armi non si trovano. Il dopoguerra dura più della guerra, molto di più.
-Solo con l’ONU|1|t.1x6|cet+2 stu+3 rur-2|Gli ispettori continuano a non trovare niente. Si scoprirà che era la risposta giusta.
-Lasciar perdere|-2|ch-.08|stu+4 rur-4|Vi accusano di debolezza per un anno. Poi si parla d’altro.
@US2000|2005|2|soc|Gli argini di New Orleans|L’uragano è passato, gli argini no. L’ottanta per cento della città è sott’acqua, migliaia di persone aspettano sui tetti. In televisione si vedono prima delle autorità.|001
-Mandare l’esercito e assumersi la colpa|4|t.4x4 ch-.03|cet+3 pre+3|Cinque giorni di ritardo restano cinque giorni. Ma qualcuno, almeno, ha detto «è colpa nostra».
-Lodare chi sta coordinando|-12|t.3x4 ch-.4|cet-6 pre-6 lav-3|«Stai facendo un gran lavoro», dite al direttore. Era un esperto di cavalli arabi.
-Ricostruire gli argini, più alti|2|t.4x8 gp+.01|cet+2 lav+3 imp+1|Quattordici miliardi di cemento. Il prossimo uragano li troverà.
@US2008|2009|0|eco|Salvare Detroit|Due delle tre grandi case automobilistiche finiranno i soldi entro primavera. I loro capi sono venuti a chiedere aiuto. Ciascuno con il proprio jet.|012
-Salvarle e cambiare i vertici|1|debt+.6 dem+.5 ch+.03|lav+7 imp-1 rur-2|«Scommettete su Detroit.» Cinque anni dopo hanno restituito quasi tutto.
-Prestiti con condizioni durissime|2|debt+.4 dem+.2|lav+1 cet+2|Salari dimezzati ai nuovi assunti, marchi storici chiusi. Le catene di montaggio restano.
-Che falliscano|-5|dem-1.4 ch-.1|lav-9 imp+2 rur+1|Un milione di posti tra fabbriche e fornitori. Il principio è salvo, il Michigan no.
@US2008|2010|0|soc|L’ultimo voto di domenica|La riforma sanitaria copre trenta milioni di persone in più. Mancano due voti. Fuori, i contestatori con le bandiere gialle gridano ai deputati per nome.|012
-Farla passare|-3|cost+.3 rev+.25 ch-.12 ur+3|pre+7 lav+3 imp-4 rur-5|Duecentodiciannove a duecentododici. Vi costerà la Camera. Dieci anni dopo nessuno riuscirà ad abolirla.
-Una versione ridotta|1|cost+.1|pre+3 cet+2 lav-1|Coperti i giovani fino a ventisei anni e i malati cronici. Metà promessa, metà nemici.
-Fermarsi: prima il lavoro|0|dem+.2 ch-.05|cet+1 pre-5 imp+3|I vostri aspettavano questo giorno dal 1948.
@US2008|2010|1|eco|Ottantasette giorni di petrolio|Una piattaforma è esplosa nel Golfo del Messico. Undici morti, e dal fondo esce petrolio senza che nessuno sappia chiuderlo. C’è una diretta, giorno e notte.|012
-Venti miliardi dalla compagnia|6|ch+.05|cet+3 rur+2 stu+2|Un fondo per pescatori e alberghi. L’amministratore delegato dice che rivorrebbe la sua vita: lo accontentano.
-Fermare le trivelle|1|shock+.2 dem-.1|stu+6 imp-5 lav-3|Sei mesi di stop. In Louisiana protestano anche i pescatori: i cugini lavorano sulle piattaforme.
-Lasciar fare ai tecnici|-6|ch-.2|stu-5 cet-3|Provano con una cupola, con il fango, con palline da golf. Le palline da golf sono vere.
@US2016|2017|0|est|Fermi in aeroporto|Un ordine firmato di venerdì blocca chi arriva da sette Paesi a maggioranza musulmana. Chi era in volo atterra e non può entrare.|220
-Applicarlo subito|-4|ur+6|rur+6 stu-6 cet-2|Avvocati seduti per terra negli arrivi internazionali con i cartelli scritti a mano. Un giudice di Seattle ferma tutto.
-Riscriverlo per i tribunali|0|ch+.02|rur+4 stu-3|Terza versione, stessi titoli. La Corte suprema la lascia passare.
-Ritirarlo|2|ch-.06|stu+4 rur-6 cet+1|La vostra base voleva un muro, e le togliete anche il cancello.
@US2016|2018|1|soc|I bambini dietro la rete|Tolleranza zero al confine: chi entra senza permesso va in carcere, i figli altrove. Una registrazione di pianti gira su tutti i telefoni.|220
-Continuare|-12|ch-.25 ur+7|rur+3 cet-6 stu-7|Duemilatrecento bambini separati in sei settimane. Per alcuni non si troverà mai il genitore: nessuno aveva preso nota.
-Tenere insieme le famiglie|3|t.03x6 ch-.02|cet+2 stu+1 rur-1|Un ordine firmato in fretta, dopo aver detto per una settimana che non si poteva.
-Una legge sull’immigrazione|3|un-3|cet+2 imp+2 rur-3|Una via per i ragazzi cresciuti qui, più guardie al confine. Manca sempre lo stesso numero di voti.
@US2020|2021|0|gov|Il sei gennaio|Una folla ha sfondato le porte del Campidoglio mentre si contavano i voti. Cinque morti in poche ore. Due settimane dopo si giura dietro reti e filo spinato.|002
-Commissione d’inchiesta|1|ur-2 ch+.02|cet+3 stu+3 rur-5|Dirette in prima serata e testimonianze da film. Ognuno guarda il canale che gli dà ragione.
-Abbassare i toni|2|ur-4|cet+2 stu-2 rur+1|«Dobbiamo smettere questa guerra incivile.» L’applauso è bipartisan e dura meno del discorso.
-Occuparsi d’altro: vaccini e assegni|4|t1x2 dem+1.2 shock+.6|lav+5 pre+5 imp+1|Millequattrocento dollari a testa. L’economia corre, i prezzi dietro.
@US2020|2021|2|est|La pista di Kabul|Vent’anni di guerra finiscono in undici giorni: i talebani sono in città. Migliaia di afghani corrono accanto agli aerei in partenza.|000
-Partire comunque entro agosto|-6|t-.1x8 ch-.35 us-4|cet-4 rur-4 stu+1|Centoventimila persone portate via in due settimane. Un attentato uccide tredici soldati al cancello. L’ultimo generale sale sull’aereo di notte.
-Restare finché serve|-4|t.3x8 ch-.12|rur+1 stu-4 cet-1|Altri seimila uomini a difendere una pista. La domanda «finché serve a che cosa?» rimane quella del 2001.
-Trattare un passaggio sicuro|-2|ch-.15|cet+1 stu+2 rur-3|Vi sedete con chi avete combattuto per vent’anni. Gli autobus passano, quasi tutti.
@US2020|2022|1|soc|Cinquant’anni dopo|La Corte suprema ha cancellato il diritto federale all’aborto. Da stamattina decide ogni Stato. In tredici era già pronto il divieto.|002
-Una legge federale che lo garantisca|4|ch+.1 ur+3|stu+6 gio+4 rur-5|Al Senato non ci sono i voti. Alle urne, quest’autunno, ci sarà chi se lo ricorda.
-Proteggere chi si sposta per curarsi|3|t.02x6|stu+3 cet+2 rur-2|Farmaci per posta e nessuna indagine sui viaggi. Gli avvocati lavorano la domenica.
-Rispettare la decisione|-3|ch-.08|rur+6 stu-7 gio-4|Nel Kansas, dove nessuno se l’aspettava, gli elettori votano per tenerlo.
@US2024|2025|1|eco|Dazi per tutti|Un tabellone mostra i nuovi dazi Paese per Paese. C’è anche un’isola abitata solo da pinguini. La Borsa brucia migliaia di miliardi in due giorni.|120
-Applicarli tutti|-6|rev+.8 shock+1.8 dem-1.2 eu-12 cn-18|rur+3 imp-7 lav-1 pre-4|Dopo una settimana anche i titoli di Stato tremano, e quelli non hanno mai tremato.
-Sospenderli novanta giorni e trattare|1|rev+.4 shock+.7 dem-.3 cn-8|imp+2 cet+1|Una fila di ministri stranieri con in mano una cartellina. La Borsa fa il miglior giorno da vent’anni.
-Solo contro la Cina|1|rev+.3 shock+.6 dem-.2 cn-15|lav+2 imp-1|Pechino risponde bloccando le terre rare. Le fabbriche d’auto fanno la conta dei magneti.
@US2024|2025|3|gov|Quarantatré giorni|I fondi sono scaduti e il Congresso litiga sui sussidi alle assicurazioni sanitarie. Controllori di volo senza stipendio, buoni pasto sospesi.|010
-Prorogare i sussidi|4|cost+.1 ch+.03|pre+5 lav+3 imp-1|Il governo riapre. Ognuno dichiara di aver vinto davanti al proprio leggio.
-Tenere duro|-5|dem-.5 ch-.15|dip-7 pre-6 rur+2|È la chiusura più lunga di sempre. I voli vengono ridotti del dieci per cento, e allora si trova un accordo in due giorni.
-Riaprire e discuterne dopo|1|ch-.03 un-4|cet+2 dip+2|Otto senatori rompono le file. Nei due partiti qualcuno li chiama saggi, molti li chiamano peggio.
@FR2002|2003|2|soc|L’agosto dei quindicimila|Quaranta gradi per due settimane. Gli anziani muoiono da soli negli appartamenti mentre il Paese è in ferie. Il ministro risponde in polo dal giardino.|000
-Un piano nazionale per gli anziani|4|cost+.1|pen+6 cet+2|Registri nei Comuni, stanze fresche, telefonate. E un lunedì festivo lavorato gratis per pagarlo.
-Rientrare tutti e chiedere scusa|3|ch-.06|pen+3 cet+2|Troppo tardi per chi è rimasto in un magazzino refrigerato del mercato generale. Ma lo dite.
-È colpa delle famiglie|-12|ch-.35|pen-7 cet-4|Trecento corpi non li reclama nessuno. Al funerale va il presidente.
@FR2002|2005|1|est|Quattrocento articoli per posta|La costituzione europea è arrivata in ogni casa, quattrocentoquarantotto articoli. Al referendum doveva essere una passeggiata. I sondaggi si sono capovolti.|000
-Mettersi alla testa del Sì|-3|eu+2|cet+2 imp+2 lav-3 rur-3|Vince il No con il cinquantacinque per cento. Un idraulico polacco, mai esistito, è stato l’uomo decisivo della campagna.
-Schierarsi per il No|2|eu-9 un-8|lav+4 rur+4 imp-3|Vince il No con il cinquantacinque per cento. A Bruxelles non rispondono al telefono.
-Parlarne il meno possibile|0|eu-3 ch-.05|cet-1|Vince il No con il cinquantacinque per cento. Tra tre anni passerà quasi tutto, in un trattato senza bandiera.
@FR2002|2005|3|sic|Tre settimane di auto bruciate|Due ragazzi sono morti folgorati in una cabina elettrica scappando dalla polizia. Le periferie bruciano da Lilla a Tolosa. Un ministro ha usato la parola «feccia».|012
-Stato d’emergenza|3|ur-6 ch+.06|rur+5 cet+2 gio-5|Una legge della guerra d’Algeria torna in vigore. Diecimila auto dopo, le notti si calmano.
-Soldi e lavoro per le periferie|2|t.2x8 ur-3|gio+4 lav+2 rur-3|Zone franche, scuole, case demolite e rifatte. Il quartiere cambia più in fretta dei curriculum scartati.
-Un’inchiesta sulla polizia|-1|ur-4 pa-3|gio+3 stu+3 rur-5|Ci vorranno dieci anni e un’assoluzione. Le madri dei due ragazzi parlano per prime, e chiedono calma.
@FR2007|2007|3|eco|I regimi speciali|Macchinisti e metalmeccanici del metrò vanno in pensione prima degli altri dal 1945. La riforma del 1995, su questo, fermò il Paese per tre settimane.|210
-Farla, a qualunque costo|1|cost-.12 ur+5|lav-4 cet+2 imp+3|Nove giorni senza treni. Stavolta la gente va in bicicletta, impreca e non solidarizza.
-Barattarla con aumenti|1|cost-.02|lav+1 cet-1|La riforma passa. I risparmi pure, di mano.
-Rinunciare|-3|ch-.12|lav+4 imp-4|Avevate promesso una «rottura». I giornali trovano il titolo da soli.
@FR2007|2010|3|eco|Benzina finita, pensione a sessantadue|Tre milioni in piazza, raffinerie bloccate, un distributore su quattro a secco. Nel testo c’è scritto: sessantadue anni invece di sessanta.|210
-Non cedere|-5|cost-.4 ur+7 ch-.15 dem-.2|lav-7 pen+1 imp+5|A ottobre è legge. Il conto arriva alle urne, due anni più tardi.
-Sessanta per chi ha cominciato a lavorare a diciassette|2|cost-.25 ur-1|lav-1 cet+1|La piazza si divide in due. Era previsto.
-Ritirarla|0|prem+35 ch-.08|lav+5 imp-5|I treni ripartono. Le agenzie di rating fanno un appunto a matita.
@FR2012|2013|0|soc|Il matrimonio per tutti|La legge che apre il matrimonio alle coppie dello stesso sesso è in Aula da dieci giorni. Centinaia di migliaia di persone sfilano contro, in rosa e celeste.|002
-Approvarla|2|ch+.03 ur+4|stu+6 gio+5 pen-4 rur-3|La ministra cita poeti a memoria, all’una di notte. A Montpellier, a maggio, il primo sì.
-Un’unione civile più forte|1|ch-.05|cet+2 stu-3 pen+1|I vostri vi chiedono da quando avete paura delle famiglie eleganti con i passeggini.
-Rimandarla|-5|ch-.12 un-6|stu-7 gio-5 rur+2|Era la promessa numero trentuno su sessanta. La sanno tutti.
@FR2012|2013|3|eco|I berretti rossi|I Bretoni in berretto rosso abbattono i portali dell’ecotassa per i camion, già installati e già pagati. La legge l’avevano votata tutti, tre anni fa.|012
-Tenerla|-4|rev+.05 ur+7|stu+4 rur-6 imp-3|Ogni notte un portale in meno. A dieci milioni l’uno.
-Sospenderla|1|rev-.05 debt+.04 ch-.05|rur+4 stu-4|Costerà quasi un miliardo di penali. I portali restano sulle autostrade come monumenti.
-Farla pagare solo ai camion stranieri|3|eu-6|rur+3 imp+1|Bruxelles risponde in tre righe. Anche la Germania ci aveva pensato.
@FR2012|2015|0|sic|Le matite|Due fratelli hanno sparato nella redazione di un giornale satirico. Dodici morti lì, altri nei giorni dopo in un supermercato ebraico. Quattro milioni di francesi sono in strada in silenzio.|000
-Marciare con tutti|7|ch+.35|cet+5 stu+4 rur+2|Quarantaquattro capi di Stato a braccetto. Per un pomeriggio la gente applaude persino la polizia.
-Una legge per i servizi segreti|2|cost+.05 ch+.15|rur+4 cet+2 stu-4|Scatole nere negli operatori telefonici. A novembre succederà di nuovo, e più grave.
-Diecimila soldati davanti a scuole e sinagoghe|4|cost+.08 ch+.15|rur+3 cet+3|I militari vegliano. Ci si abitua a loro, il che forse è la cosa più triste.
@FR2017|2018|3|soc|Gilet gialli|Doveva essere un aumento di sei centesimi sul gasolio. Trecentomila persone bloccano le rotonde e ogni sabato gli Champs-Élysées bruciano.|100
-Aumento annullato e dieci miliardi alle buste paga|4|cost+.35 dem+.3 ur-9 ch+.05|lav+5 pre+4 pen+3 stu-3|Cento euro in più al salario minimo. Molti tornano a casa, qualcuno resta in rotonda per la compagnia.
-Un grande dibattito in tutto il Paese|2|ur-5|cet+3 rur+1|Diecimila riunioni in palestra, sindaci con la fascia, sette ore di risposte in maniche di camicia. Funziona meglio di quanto dicano.
-Resistere|-9|ur+13 ch-.35|lav-6 rur-7 imp-2|L’Arco di Trionfo preso d’assalto. Il ministero prenota un elicottero, nel caso.
@FR2017|2019|1|soc|La guglia|Il tetto della cattedrale di Parigi brucia davanti al mondo. La guglia è caduta alle sette e cinquanta di sera. Le torri hanno resistito per mezz’ora di differenza.|000
-Ricostruirla uguale, in cinque anni|6|t.02x6 ch+.12|cet+4 rur+3 pen+3|Duemila artigiani, mille querce. Riapre nel dicembre 2024, e nessuno ci credeva.
-Un concorso per una guglia moderna|-3|ch-.03|stu+2 pen-4 rur-3|Arrivano progetti con piscine, serre e fiamme di vetro. Gli architetti si divertono da soli.
-I miliardari paghino anche per i poveri|2||lav+4 imp-3 cet+1|Ottocento milioni in due giorni per un tetto. La frase sui poveri resta sospesa, ma l’avete detta.
@FR2022|2023|0|eco|Sessantaquattro anni|La riforma delle pensioni ha contro tutti i sindacati e due francesi su tre. All’Assemblea i voti non bastano. C’è un articolo che permette di fare a meno del voto.|210
-Usare l’articolo 49, comma 3|-9|cost-.4 prem-20 ur+13 ch-.3|lav-8 cet-3 imp+4 pen+1|La mozione di sfiducia fallisce per nove voti. A Parigi diecimila tonnellate di spazzatura fanno da barricata.
-Andare al voto e rischiare|0|un-4 ch-.05 prem+10|cet+3 lav-2|Perdete, per poco. Per una settimana vi lodano i costituzionalisti.
-Ritirarla e riaprire il tavolo|3|prem+35 ch-.03|lav+5 imp-5|I sindacati si siedono. Per la prima volta in dodici anni erano arrivati tutti insieme.
@FR2022|2023|1|sic|Nanterre|Un ragazzo di diciassette anni è stato ucciso da un poliziotto a un controllo. Un video smentisce la prima versione. In quattro notti bruciano municipi e scuole.|001
-«Inspiegabile, imperdonabile»|1|ur-3|gio+4 stu+3 rur-5|I sindacati di polizia parlano di guerra. La nonna del ragazzo chiede a tutti di smettere di rompere.
-Quarantacinquemila agenti|2|ur+1 ch+.03|rur+5 cet+2 gio-6|Sesta notte: più calma. La casa di un sindaco è stata assaltata mentre i bambini dormivano, e il Paese ha cambiato umore.
-Riformare le regole sull’uso delle armi|0|ch-.02|gio+4 stu+4 rur-4|Una legge del 2017 aveva allargato i casi. Riscriverla è semplice, votarla no.
@*|1986|1|soc|Una nube da Est|In una centrale nucleare sovietica è esploso un reattore. La nube è arrivata fin qui. Nei negozi è sparito il latte in polvere.|012
-Vietare latte fresco e insalata|4|t.05x2|pen+2 agr-4 cet+2|Due settimane di lattuga al macero. Le mamme vi credono, ed è già molto.
-Rassicurare tutti|-5|ch-.08|cet-3 agr+2 stu-3|Il ministro mangia un’insalata davanti alle telecamere. Gli istituti stranieri pubblicano altri numeri.
-Fermare i progetti nucleari|3|gp-.02|stu+6 imp-4|I cantieri si fermano. Le bollette se ne accorgeranno negli anni Novanta.
@*|1989|3|est|Il Muro|Un portavoce confuso ha letto un foglietto in conferenza stampa, e in una notte la gente di Berlino Est è passata dall’altra parte. Tutto l’ordine nato nel 1945 si muove.|000
-Sostenere la Germania unita|2|eu+6 ru-2|cet+3 imp+2 pen-1|In un anno le due Germanie sono una. In cambio chiedete una moneta comune, e la otterrete.
-Chiedere tempo e garanzie|0|eu-4 ru+3|pen+2 cet-1|«Amo così tanto la Germania che ne preferisco due», diceva qualcuno. La storia non aspetta.
-Aiuti ai Paesi dell’Est|3|t.08x8 eu+4|stu+3 cet+2 imp+2|Borse di studio, fabbriche, elezioni libere. Alcuni di loro saranno vostri alleati prima di quanto pensiate.
@*|2001|2|sic|Le torri|New York, una mattina di settembre: quasi tremila morti in diretta mondiale. Gli Stati Uniti andranno in Afghanistan e chiedono agli alleati da che parte stanno.|100
-Mandare soldati|1|t.12x12 us+12|cet+2 rur+3 stu-4|Dovevano essere sei mesi. I primi reparti rientreranno vent’anni dopo.
-Polizia, servizi, controlli sui soldi|4|cost+.04 us+5|cet+3 imp+1|Lavoro oscuro, conti congelati, qualche arresto. Nessuna parata.
-Solidarietà, ma niente guerra|1|us-8|stu+4 cet+1 rur-2|A Washington dicono: con noi o contro di noi. Voi rispondete che esistono altre preposizioni.
@*|2008|2|eco|Gli scatoloni di Wall Street|Una banca d’affari di centocinquantotto anni è fallita, e gli impiegati escono con gli scatoloni. Da stamattina nessuna banca al mondo si fida più di un’altra.|010
-Garantire i conti e ricapitalizzare le banche|1|debt+2 prem-50 dem+.8|pen+3 imp+4 lav-2|Nessuno perde i risparmi. Tutti si chiedono perché per le banche i soldi ci siano.
-Lavori pubblici e meno tasse|3|t.8x5 dem+1.4|lav+5 imp+1 pre+2|Cantieri dappertutto e deficit alle stelle. La recessione morde un po’ meno.
-Conti in ordine: passerà|-6|dem-1 prem-25 ch-.12|lav-5 pre-4 pen+1|La tempesta passa, ma ci mette tre anni e passa sopra le fabbriche.
@*|2011|0|soc|La centrale sul mare|Dopo il terremoto in Giappone un reattore nucleare è fuori controllo. Le immagini delle esplosioni hanno riaperto una discussione che sembrava chiusa.|012
-Uscire dal nucleare, o non entrarci mai|4|gp-.02 shock+.1|stu+7 imp-4|Si fissa una data. Le lobby del carbone mandano un biglietto di ringraziamento, senza firma.
-Controlli straordinari|3|t.03x3|cet+3 stu+1|I tecnici girano con la lista. Trovano generatori di riserva nel seminterrato, proprio come là.
-Niente panico: qui non ci sono tsunami|-3|ch-.03|imp+3 stu-5|È vero. Non è mai una buona frase, però.
@*|2015|2|est|La rotta dei Balcani|Un milione di persone in cammino, quasi tutte dalla Siria. Una fotografia di un bambino su una spiaggia turca ha zittito l’Europa per una settimana.|012
-Accogliere e dividere le quote|0|t.12x8 eu+8 ur+3|stu+6 rur-6 cet-1|Applausi nelle stazioni e coperte. Dopo Capodanno gli applausi finiscono, le persone restano.
-Chiudere la frontiera|1|eu-9 ur+2|rur+6 stu-6 imp-1|Il filo spinato si vede dallo spazio, i vicini lo vedono dalla finestra.
-Pagare chi li trattiene prima|1|t.08x8 eu+3|cet+2 stu-3 rur+2|Sei miliardi a un governo che sa benissimo quanto vale quel rubinetto.
@*|2020|0|soc|Il paziente uno|Un virus arrivato dalla Cina riempie le terapie intensive in dieci giorni. I medici chiedono di chiudere tutto. Nessuno, qui, l’ha mai fatto in tempo di pace.|000
-Chiudere tutto|4|t1.5x4 dem-1.8 ch+.35|pen+7 cet+2 imp-6 gio-4|Strade vuote e applausi dai balconi. Gli ospedali reggono, i ristoranti no.
-Chiudere solo dove serve|0|t1x4 dem-.8|imp-1 pen-1 cet+1|Ogni provincia ha un colore diverso e ogni sindaco un’opinione.
-Restare aperti, fidarsi delle persone|-4|t.6x4 dem-.3 ch-.25|imp+4 pen-8 gio+3|Il modello viene studiato in tutto il mondo. Nelle case di riposo si studia qualcos’altro.
@*|2021|2|soc|Il lasciapassare|I vaccini ci sono, i volontari sono finiti. Resta un quarto del Paese che non si fida. Gli ospedali chiedono di non passare un altro inverno come quello.|012
-Certificato per bar, treni e lavoro|1|ur+6 dem+.4|pen+6 cet+2 rur-4 gio-2|In un mese le prenotazioni raddoppiano. Il sabato pomeriggio, in centro, si litiga in corteo.
-Convincere, senza obblighi|1|t.05x4|cet+1 gio+1 pen-2|Medici di famiglia, camper, influencer. Si arriva dove si può.
-Via tutte le regole|0|dem+.6 ch-.03|imp+3 rur+4 pen-6|«Il giorno della libertà» arriva di lunedì. Il martedì cominciano le assenze.
@*|2022|0|est|I carri armati di febbraio|La Russia ha invaso l’Ucraina prima dell’alba. In tre giorni pensava di essere a Kiev. Milioni di donne e bambini sono in viaggio verso ovest.|000
-Armi a Kiev e sanzioni dure|3|t.12x12 ru-25 us+8 eu+8 shock+.5|cet+3 rur+1 stu+1 imp-2|Kiev resiste. L’inverno sarà costoso, e qualcuno comincia a chiedere per quanto.
-Sanzioni e profughi, niente armi|1|t.08x8 ru-14 eu+2 shock+.3|stu+2 cet+1 lav+1|Le case si aprono, gli arsenali no. A Kiev ringraziano per le coperte.
-Restarne fuori|-5|ru+3 us-10 eu-12 ch-.1|lav+1 cet-3 stu-3|Il gas continua ad arrivare. Le telefonate degli alleati meno.
@LU1974|1975|1|eco|Gli altiforni rallentano|In un anno la produzione di acciaio è scesa di un terzo. L’industria dell’acciaio dà da vivere a una famiglia su quattro e chiede di poter licenziare.|001
-Nessun licenziamento: lavori pubblici per gli operai|5|t.5x8 dem+.2|lav+5 pre+2 imp-2|Operai dell’altoforno riparano sentieri e chiuse. Lo stipendio è quello di prima; l’orgoglio, dicono, quasi.
-Prepensionamenti pagati a metà|3|cost+.35|lav+2 pen+3 imp+3|A cinquantasette anni si torna a casa. Il conto arriverà per vent’anni.
-Lasciar fare al mercato|-6|dem-.5 gp+.05 ur+6|lav-7 imp+4|Due forni si spengono in un mese. Di notte il cielo del Sud, per la prima volta, è buio.
@LU1974|1977|1|amb|Una centrale sulla Mosella|A Remerschen, tra le vigne, dovrebbe sorgere una centrale nucleare. I vignaioli raccolgono firme, i tedeschi dall’altra riva pure.|012
-Rinunciare|4|prem-2|rur+5 stu+4 imp-3|Restano le vigne e un progetto di quattrocento pagine. La Francia, intanto, ne comincia una a venti chilometri.
-Rinviare di due anni|1|un-3|cet+1 imp-1|La formula giusta per non decidere. I vignaioli brindano lo stesso.
-Costruirla|-5|t.5x6 gp+.08 ur+5|imp+5 rur-6 stu-5|I lavori iniziano dietro una rete. Davanti alla rete, ogni domenica, diecimila persone.
@LU1974|1977|3|eco|Tre sedie allo stesso tavolo|Governo, imprese e sindacati non si sono mai trattati tutti insieme. L’acciaio perde soldi ogni giorno e qualcuno propone di chiudere la porta a chiave finché non c’è un accordo.|010
-Un tavolo a tre, per legge|5|gp+.06 ur-5|lav+3 imp+3 cet+2|Nasce un modo di fare le cose. Ogni volta che ci sarà un guaio, qualcuno dirà: «riapriamo il tavolo».
-Accordo separato con i sindacati|1|cost+.2|lav+4 imp-4|Gli industriali leggono il testo sul giornale.
-Decide il governo|-3|un-4|imp+2 lav-4|Un decreto di notte. Lo scopre per primo il guardiano.
@LU2013|2014|3|eco|Trecentoquaranta lettere|Un gruppo di giornalisti pubblica gli accordi con cui grandi multinazionali pagavano qui pochissime tasse. Il mondo scopre che esistevano le lettere, e che le firmava sempre lo stesso funzionario.|010
-Scambiare tutto con gli altri Paesi|3|eu+9 rev-.15|cet+3 stu+3 imp-4|Gli uffici delle imposte ricevono scatoloni da tutta Europa. Li rispediscono pieni.
-Era tutto legale|-4|eu-9 prem+6|imp+3 cet-3 stu-3|È vero. È anche il titolo peggiore che si potesse suggerire.
-Regole nuove, ma uguali per tutti in Europa|1|eu+2|cet+1|Una proposta ragionevole, che richiede l’unanimità. Non c’è fretta, quindi.
@LU2013|2015|1|ist|Voto a chi abita qui|Quasi metà dei residenti non ha il passaporto. Si propone un referendum: possono votare anche loro, dopo dieci anni? I sondaggi cambiano ogni settimana.|010
-Referendum, e il governo si schiera per il Sì|-3|ch-.12 un-4|stu+4 gio+3 rur-4 pen-4|Vince il No, con quasi l’ottanta per cento. Chi non poteva votare ha seguito lo spoglio alla televisione.
-Cittadinanza più facile, niente referendum|3|t.02x4|gio+2 stu+2 imp+2 rur-1|Un esame di lingua più corto e una cerimonia con il salmone. Le domande raddoppiano.
-Lasciare tutto com’è|1|ch-.02|pen+2 rur+3 stu-3|Il primo Parlamento d’Europa eletto da metà degli abitanti resta tale.
@LU2013|2016|3|eco|Miniere nello spazio|Una legge permetterebbe alle imprese con sede qui di tenersi quello che estraggono dagli asteroidi. Il Paese non ha il mare, ma nessuno gli ha mai detto che non può avere lo spazio.|122
-Un fondo da duecento milioni|1|t.25x6 gp+.05|stu+3 imp+3 pre-2|Arrivano sei imprese, una dalla California. Degli asteroidi, per ora, c’è una fotografia.
-Una legge e basta|3|gp+.02|imp+2 stu+2|Costa il prezzo della carta. I giornali di tutto il mondo ne parlano per una settimana.
-Prima le case, poi la Luna|2|t.15x4|gio+3 pre+2 imp-2|Un affitto in città costa più di uno stipendio. Gli asteroidi aspettano da quattro miliardi di anni.
@IS2009|2009|2|est|Una lettera a Bruxelles|L’Europa, fino a ieri, era un argomento noioso. Ora la corona vale la metà e mezza Islanda vorrebbe l’euro. L’altra metà pensa al merluzzo.|012
-Chiedere di entrare|1|eu+12 prem-15 un-5|cet+4 imp+4 stu+3 rur-7|La domanda passa per pochi voti. Nei porti issano la bandiera al contrario.
-Prima un referendum|2|eu+2|cet+1 rur+2|Si voterà per decidere se fare domanda. I giuristi ci lavorano.
-Restare fuori|0|eu-6|rur+5 agr+4 cet-3 imp-3|Il merluzzo resta islandese. I mutui in valuta straniera pure.
@IS2009|2010|0|eco|Il conto della banca in rete|Trecentomila inglesi e olandesi avevano i risparmi in una banca islandese fallita. I loro governi li hanno rimborsati e ora presentano il conto: dodicimila euro per ogni islandese, neonati compresi. Un quarto degli elettori ha firmato perché non si paghi.|120
-Pagare in quindici anni|-7|debt+12 prem-60 eu+8|imp+3 cet-3 pre-5 lav-5|Gli ambasciatori tornano. In piazza tornano anche le pentole.
-Far decidere ai cittadini|5|ch+.05 prem+30 eu-5|pre+4 lav+4 stu+3 imp-2|Novantatré per cento di No. Neanche chi l’aveva scritto, quell’accordo, ha votato Sì.
-Non pagare e andare in tribunale|3|prem+55 eu-10 us-4|rur+4 lav+3 imp-4|Tre anni dopo un giudice, in Lussemburgo, darà ragione all’Islanda. Intanto nessuno presta niente.
@IS2009|2010|1|amb|Il vulcano che nessuno sa dire|Un vulcano sotto un ghiacciaio ha chiuso i cieli di tutta Europa. Centomila voli cancellati, e i giornalisti del mondo intero provano a pronunciarne il nome.|010
-Aiuti alle fattorie sotto la cenere|4|t.15x3|rur+6 agr+5|Volontari in tuta bianca spalano cenere dai tetti. Le pecore, grigie, non sembrano colpite.
-Una campagna per i turisti|3|t.08x3 gp+.12|imp+4 gio+2|«Venite a vedere». Vengono. L’anno dopo sono il doppio, e poi di più.
-Chiedere scusa all’Europa|-1|eu+4|cet+1 rur-2|Una nota diplomatica educata. Il vulcano non ha firmato.
@IS2009|2010|3|ist|Una Costituzione scritta in rete|Venticinque persone qualunque, elette tra cinquecento candidati, potrebbero riscrivere la Costituzione mostrando ogni bozza in rete. I giuristi ridono. Poi smettono.|012
-Lasciarle lavorare e promettere un voto|3|un-4 ch+.05|stu+6 gio+4 cet+2 rur-3|Una professoressa, un pastore, un agricoltore, un regista. In quattro mesi finiscono. Il difficile è dopo.
-Ascoltarle, decide il Parlamento|1|un+1|cet+2 stu-2|Il testo riceve molti complimenti, e un cassetto.
-Non è il momento|-2|ch-.05|imp+2 stu-5 gio-3|C’è una crisi, si dice. È quello che dicevano anche loro.
@IS2016|2017|0|eco|Le barche legate al molo|I pescatori sono in sciopero da settimane: il prezzo del pesce è basso e la corona troppo forte. A Parigi i ristoranti hanno cambiato menù.|012
-Ore di trattativa, nessuna legge|2|shock+.1 dem-.3|lav+4 rur-2 imp-2|Dieci settimane. L’accordo arriva la notte prima del decreto.
-Sgravi sui pasti e sulle tute|3|t.05x8|lav+3 rur+2|La firma è in un corridoio. Le barche escono la sera stessa.
-Vietare lo sciopero per legge|-3|ur+6|imp+4 rur+2 lav-7|È già successo altre volte. Le barche escono, l’equipaggio non saluta.
@IS2016|2018|0|soc|La busta paga con il certificato|Da oggi chi ha almeno venticinque dipendenti deve dimostrare di pagare allo stesso modo uomini e donne. Prima toccava alle donne dimostrare il contrario.|002
-Controlli e multe ogni giorno|4|t.03x6|gio+3 stu+4 lav+3 imp-4|Il mondo intero chiede copia della legge. Gli uffici del personale chiedono tempo.
-Un anno in più alle imprese piccole|2|ch+.02|imp+1 cet+1|La legge resta. Il calendario si allunga.
-Bastano le dichiarazioni|-4|ch-.05|imp+4 gio-4 stu-4|Il ventiquattro ottobre, alle due e trentotto del pomeriggio, le donne lasciano l’ufficio. Come nel 1975.
@IS2016|2018|3|scan|Sei deputati al bar|Una cliente, al tavolo accanto, ha registrato tre ore di conversazione tra deputati di due partiti. Parlano delle colleghe, di una ragazza disabile, di ambasciate promesse agli amici. Lo sente tutto il Paese.|011
-Chiedere le dimissioni in aula|5|ur-2 ch+.05|gio+4 stu+4 cet+3|Due vanno in congedo, quattro restano. Uno spiega che il verso di foca, nella registrazione, era una sedia.
-Se ne occupi la commissione etica|0|ch-.03|cet-1|La commissione non aveva mai avuto un caso. Comincia chiedendo una stanza.
-Era una conversazione privata|-6|ch-.12|gio-5 stu-5 cet-3|La registrazione intera diventa uno spettacolo teatrale. Tutto esaurito.
@IS2016|2019|1|eco|La compagnia viola|Alle otto del mattino una compagnia aerea dagli aerei viola annuncia che non volerà più. Portava un turista su tre. Mille dipendenti lo leggono sul telefono.|012
-Indennità piene e corsi|4|t.2x4|lav+5 pre+2|Molte hostess diventano maestre. Nelle scuole si formano file molto ordinate.
-Campagna per attirare altre compagnie|2|t.08x3 dem+.15|imp+3 lav+1|In sei mesi tornano metà dei posti. Costano il doppio.
-Un prestito per farla ripartire|-4|t.4x3 debt+.4|lav+2 imp-3 cet-4|Il vecchio proprietario promette biglietti a quarantanove euro. È quello il problema.
@AD2011|2011|2|est|L’euro, ma con il permesso|Qui si paga in euro da quando esiste, senza che nessuno l’abbia mai autorizzato. Bruxelles propone un accordo: potrete anche coniare monete, ma dovrete copiare le nostre leggi sulle banche.|010
-Firmare|4|eu+12 prem-15|cet+3 imp+2 stu+2|Sulle monete andranno un camoscio, una chiesa e il palazzo del Consiglio. Il concorso è molto litigato.
-Firmare, ma chiedere dieci anni|1|eu+4 prem-4|imp+2|Ne concedono sette. In fondo al testo c’è l’elenco delle leggi da copiare: undici pagine.
-Lasciare le cose come stanno|-3|eu-9 prem+15|imp-1 rur+2|Si continua a usare la moneta di altri. Funziona finché gli altri non ci fanno caso.
@AD2011|2013|0|eco|Un’imposta su tutto|Arriva una sola imposta sui consumi al posto di sei vecchie tasse. Nei negozi di via Meritxell, dove si viene apposta per pagare meno, le etichette vanno cambiate tutte.|011
-Al quattro e mezzo per cento|3|rev+.5|cet+1 imp-1|La più bassa d’Europa. I clienti francesi non se ne accorgono, i negozianti sì.
-Al sette, per salvare le pensioni|-4|rev+1|pen+3 imp-5 cet-3|I conti respirano. Il sabato, alla frontiera, c’è meno fila.
-Rinviare|0|debt+1.5 eu-5|imp+4 cet+1|Un altro anno di debiti. A Parigi il presidente, che qui è anche principe, chiede notizie.
@AD2011|2013|1|eco|L’imposta che non c’era|Un principe su due lo chiede: chi lavora ad Andorra deve pagare un’imposta sul reddito. È l’ultimo Paese d’Europa che non ce l’ha; è anche il motivo per cui parecchi ci abitano.|011
-Dieci per cento sopra i ventiquattromila euro|2|rev+.35 eu+8|pre+2 cet-2 imp-2|La legge passa. I ciclisti professionisti, residenti numerosi, studiano il modulo.
-Dieci per cento, e accordi contro la doppia imposta|4|rev+.3 eu+10 gp+.05|cet-1 imp+3|La Francia firma, la Spagna ci pensa. Le imprese, finalmente, possono lavorare fuori.
-Mai|-3|eu-12 prem+20|imp+3 cet+3 lav-3|Applausi lunghi in Camera di commercio. I vicini parlano di lista nera.
@AD2015|2015|1|eco|La banca nella lettera|Da Washington accusano la quarta banca del Principato di riciclare i soldi di tre mafie. In due giorni nessuna banca del mondo le parla più. I depositi sono più di quanto il Paese produce in un anno.|010
-Lo Stato ne prende il controllo|3|t.8x4 prem+30 eu+5|cet+2 pen+2 imp-2|Gli sportelli aprono con un tetto: duemilacinquecento euro a settimana. Le file sono silenziose.
-Una banca nuova con i clienti puliti|4|t.5x5 prem+15 eu+6|cet+3 pre+1 imp+1|Ogni conto è riaperto e controllato, uno per uno. Ci vuole un anno; qualcuno non viene a riprendersi i soldi.
-È un problema dei proprietari|-8|prem+120 dem-2|cet-6 pen-6 imp-5|Il venerdì finiscono i contanti. Anche nelle altre banche.
@AD2015|2017|0|eco|Fine del segreto|Dal prossimo anno i nomi dei clienti stranieri andranno ai loro Paesi, in automatico. I banchieri chiedono un rinvio, i clienti chiedono moduli.|011
-Applicarlo subito|3|eu+8 rev-.1 prem-6|cet+2 stu+3 imp-3|Sei mesi di trasferimenti verso isole molto lontane. Poi, a sorpresa, arrivano clienti nuovi.
-Applicarlo alla scadenza|1|eu+3|cet+1|Puntuali. Da queste parti è una notizia.
-Chiedere due anni in più|-3|eu-10 prem+12|imp+3 stu-2|Ne chiede due anche un altro Paese. Fa il confronto la stampa francese.
@AD2015|2018|1|soc|Il primo sciopero|Maestri, guardie e infermieri contro la riforma dei dipendenti pubblici. Qui non si scioperava da generazioni: il sindacato ha dovuto chiedere come si fa.|012
-Ritirare la riforma|1|cost+.15 un-3|dip+6 stu+2 imp-3|Brindisi in corsia. Il ministro delle Finanze non brinda.
-Cambiarla con chi protesta|4|ur-3|dip+3 cet+2|Quaranta correzioni in tre settimane. La riforma passa, irriconoscibile e viva.
-Tenere duro|-4|cost-.1 ur+6|dip-7 imp+3|Le guardie del carcere restano a casa un mese. Il carcere ha cinquanta detenuti: bastano i poliziotti.
@MT1987|1987|2|ist|Dopo gli spari|Sei anni di sedi bruciate e poliziotti di parte. Chi ha vinto vuole sapere i nomi, chi ha perso teme la vendetta.|011
-Una commissione sulla riconciliazione|5|ur-8 ch+.05|cet+4 pen+3 lav+2|Ci sono quartieri dove due bar, uno per partito, dividono lo stesso muro. Qualcuno attraversa.
-Processare i poliziotti violenti|2|ur+3|stu+4 gio+3 lav-3|Il capo della polizia finisce in tribunale. Mezza isola ci va con la sedia da casa.
-Girare pagina|-1|ur-2 ch-.03|cet+1 stu-4|Le famiglie delle vittime aspettano. Alcune aspettano ancora.
@MT1987|1988|2|est|Una portaerei davanti alla Valletta|Una nave inglese vuole entrare in porto. Gli operai dei bacini dicono che ha armi atomiche, e che la Costituzione lo vieta: hanno messo una petroliera di traverso.|001
-Mandarla via|-2|us-6|lav+5 stu+3 imp-3|La nave getta l’ancora fuori e i marinai scendono a nuoto. Bevono molto lo stesso.
-Farla attraccare altrove|2|us+2|lav+1 imp+2|Un molo più piccolo, senza fotografi. Nessuno conferma niente sulle armi.
-Spostare la petroliera|0|us+8 ur+5|imp+4 lav-6|Ci vogliono due giorni, tre rimorchiatori e un processo.
@MT1987|1989|3|est|Il vertice con il mal di mare|Il presidente americano e il capo sovietico si incontrano qui, su due navi nella baia. C’è una tempesta come non se ne vedevano da anni: gli ospiti non riescono a passare da una all’altra.|111
-Offrire un palazzo a terra|3|us+4 ru+4|cet+2|Gentilmente rifiutato. Mangiano sulla nave sovietica, ormeggiata al molo, quello che c’era.
-Farne una vetrina per il turismo|4|t.05x3 gp+.05|imp+4 gio+1|«La guerra fredda è finita qui». La frase sta ancora sulle magliette.
-Chiedere una conferenza sul Mediterraneo|1|us-1 ru+2|stu+3|Ascoltano tutti con attenzione. Poi parlano della Germania.
@MT1987|1990|2|est|La domanda d’ingresso|Il ministro degli Esteri è pronto a partire per Bruxelles con una busta: Malta chiede di entrare nella Comunità europea. L’opposizione giura che la ritirerà.|100
-Consegnarla|2|eu+12|cet+4 imp+4 stu+3 lav-4 rur-2|Ci vorranno quattordici anni, un ritiro e una seconda busta.
-Un’intesa commerciale, per ora|1|eu+4|imp+2 lav+1|Meno dazi sulle patate. Le patate maltesi sono ottime.
-Restare neutrali e amici di tutti|0|eu-4 ru+2|lav+3 rur+2 imp-3 cet-3|Tripoli manda petrolio scontato e felicitazioni.
@MT2003|2003|3|eco|I cantieri che perdono|I bacini navali hanno costruito la Malta moderna e perdono soldi da trent’anni. L’Europa consente gli ultimi aiuti, poi basta.|012
-Un’impresa sola, duemila esuberi in un’altra società|3|t.7x4 gp+.04|lav-1 cet+2|Chi esce resta pagato dallo Stato e dipinge i cancelli dei giardini pubblici. Molto bene, va detto.
-Chiudere|-6|cost-.3 ur+8 dem-.3|lav-8 imp+4|Alle sei del mattino la sirena non suona. Nelle Tre Città qualcuno si sveglia lo stesso.
-Continuare a pagare|-1|cost+.3 eu-8 debt+1|lav+5 cet-3|Un cantiere con più fantasia che ordini. Bruxelles manda una lettera.
@MT2003|2005|2|soc|Barche nella notte|In un mese arrivano più persone di quante ne nascano sull’isola. Malta ha mezzo Mare di Sicilia da sorvegliare e tre motovedette.|012
-Accoglierli e chiedere aiuto all’Europa|0|t.15x6 eu+4|stu+4 cet+2 pre-3 rur-3|Tende in un vecchio aeroporto inglese. Dall’Europa arrivano, per cominciare, delle coperte.
-Centri chiusi finché non si decide|1|t.12x6 eu-3|pre+2 rur+3 stu-4|Diciotto mesi dietro una rete. Dentro qualcuno impara il maltese da una radio.
-Solo soccorso in mare e rimpatri|-1|eu-5 ur+2|rur+4 pre+2 stu-6 gio-3|Un peschereccio tiene ventisette persone aggrappate alla gabbia dei tonni per un giorno, mentre tre Paesi si telefonano.
@MT2003|2006|1|scan|Le nove torri|Tre imprenditori vogliono nove torri dove c’è la spiaggia dei ragazzi di Sliema. Nello stesso mese il governo allarga le aree edificabili, e lo annuncia in agosto, sperando nel caldo.|012
-Fermare le torri e i nuovi confini|4|gp-.03|stu+4 gio+4 cet+2 imp-5|I costruttori finanziano entrambi i partiti. Da oggi, forse, un po’ meno.
-Costruire meno, con un giardino|1|ch-.02|cet+1 imp+1|Le torri sono sei. Il giardino è sul tetto del parcheggio.
-Costruire|-3|gp+.06 dem+.2|imp+5 lav+2 stu-5 gio-4|In dieci anni, dall’aereo, l’isola cambierà colore.`;
const A={cost:v=>M().cost+=v,rev:v=>M().rev+=v,prem:v=>M().prem+=v,gp:v=>M().gpot+=v,debt:v=>E().debt+=v,dem:v=>E().dem+=v,shock:v=>E().shockI+=v,
 ch:v=>ch(S.gov.pm,v),un:v=>{if(S.gov.pm===S.me)S.unity=clamp(S.unity+v,0,100)},pa:v=>partnersSat(v),ur:v=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+v,0,100),mi:v=>S.mil=clamp((S.mil==null?62:S.mil)+v,5,98),
 eu:v=>{if(S.eu)S.eu.rel=clamp((S.eu.rel??50)+v,0,100)}};
['us','ru','cn'].forEach(k=>A[k]=v=>{if(k==='us'&&CID()==='US')return;initForeign();S.fp[k]=clamp((S.fp[k]??50)+v,0,100)});
/* effetti scritti in breve, moltiplicati per f */
window.FX166=(fx,gr,f)=>{f=f==null?1:f;String(fx||'').trim().split(/\s+/).forEach(x=>{if(!x)return;if(x==='nato'){if(window.JOIN92&&!intlIn('nato'))JOIN92('nato');return}
  let m=x.match(/^t([-.\d]+)x(\d+)$/);if(m){tempCost(+m[1]*f,+m[2]);return}m=x.match(/^([a-z]+)([-+][.\d]+)$/);if(!m||!A[m[1]])throw new Error('effetto '+x);A[m[1]](+m[2]*f)});
 const o={};String(gr||'').trim().split(/\s+/).forEach(x=>{if(!x)return;const m=x.match(/^([a-z]{3})([-+][.\d]+)$/);if(!m||!GR[m[1]])throw new Error('gruppo '+x);o[m[1]]=+m[2]*f});if(Object.keys(o).length)satG(o)};
const GR={};'gio stu cet lav pen rur imp dip pre agr'.split(' ').forEach(k=>GR[k]=1);
const NOW={19471:0,19860:0,19861:/^(US|CA|JP|DE)/,19893:/^(US|CA|JP|DE)/,19502:/^(US|CA)/,19793:/^(US|UK)/,19902:/^US/,19961:/^(US|JP|UK|CA)/,19741:/^(US|BE|CA|DK|JP)/,20012:/^(US|JP)/,20031:/^(CA|CN)/,20101:/^(US|CA|JP)/,20110:/^JP/,20132:/^US/,20152:/^(US|CA|JP|UK|AT|DK|CZ)/,20161:/^(US|CA|JP|UK|NO|CH)/,20191:/^SE/};
const L=[];let q=null;RAW.split('\n').forEach(r=>{const f=r.slice(1).split('|');if(r[0]==='@'){const y=+f[1],ai=f[6];q={id:'st_'+f[0].replace('*','w')+'_'+y+f[2],sc:f[0],y,t:(y-2026)*4+ +f[2],cat:f[3],n:f[4],x:f[5],no:f[0]==='*'?NOW[f[1]+f[2]]||null:null,ai:p=>+ai[p.e<-2?0:p.e>2?2:1],ch:[]};L.push(q)}
 else q.ch.push([f[0],+f[1],()=>{FX166(f[2],f[3]);return f[4]}])});
/* tre referendum veri: il risultato di allora è il punto di partenza, ma conta chi fa campagna e quanti voti ha */
const REF={st_FR2002_20051:[.547,'Vince il Sì con il @. Un idraulico polacco, mai esistito, non è bastato a spaventare il Paese.','Vince il No con il @. Un idraulico polacco, mai esistito, è stato l’uomo decisivo della campagna.',()=>FX166('eu+8 ch+.15','')],
 st_CH2003_20051:[.454,'Vince il Sì con il @. Alla frontiera di Basilea le guardie salutano e basta.','Vince il No con il @. Nelle valli si suonano i campanacci, a Bruxelles si aspettava altro.',()=>FX166('eu+6 gp+.02','')]};
L.forEach(q=>{const r=REF[q.id];if(!r)return;q.ch.forEach((c,k)=>{const f=c[2];c[2]=()=>{f();const own=(computeShares().nat[S.me]||0)*(S.gov.pm===S.me?.22:.12),no=clamp(r[0]+gauss()*.018+(k===0?-own:k===1?own:0),.25,.75),si=no<.5;if(si)r[3]();if(k<2)ch(S.gov.pm,(k===0)===si?.12:-.1);econDerived();logm(q.n+': Sì '+pct(1-no)+', No '+pct(no)+'.');return r[si?1:2].replace('@',pct(si?1-no:no))}})});
L.forEach(x=>SC166.add(x));SC166.sort();
/* gli eventi generici non arrivano prima del loro tempo… */
if(window.ETA165){const gia=new Set(Object.keys(ETA165.EVY));Object.assign(ETA165.EVY,{aijobs:2018,e3cyber:2000,ginv:1995,gfund:1975,eu:1993,gsport:1960,e5expense:1990,e5waiting:1970,brain:1990,e7cervelli:1990,e7casa:1965,e7sondaggi:1960,e7inter:1980,e5spy:1980,m7tel:1980,e5scam:1990,e7truffe:1995,rating:1985,market:1980,e7fondi:1975,pensprot:1960,e5exam:1980,e7maxi:1980,e3mafia:1980,births:1975,pand:2003,ep1:1957,m7imm:1985,m7ue:1957,m7cli:1985,n7mil:2010,n7ind:1995,n7spe:2014,n7nuc:1960,nato:1951,en1:1973,energy:1973,er:1980,e7ps:1980,e5nursing:1970,s7sani:1970,s7agr:1960,g7:2005,e7consul:1980,
 otv:1976,o7duello:1976,o7corteo:1968,o7exleader:1955,fakenews:2005,confronto:1976,crowd:2008,gaffe:2008,fake:2017,interview:1955,celeb:1970,cstar:1970,c3vip:1970,c7artist:1970,c3bot:2012,c3talk:1976,c3fact:2008,c3family:1960,c5debate:1976,c7post:2012,c5poll:1960,csond:1960,c7sond:1960,c7gaffe:1960,c3crash:1960,cduel:1976,c3stadium:1970,c7astens:1976,
 cons_mig:1999,cons_bil:2024,cons_ukr:2014,comm:1994,cons_pesca:1983,cons_all:1993,cons_pat:1997,cons_com:1990,cons_dife:2016,cons_pac:1975,cons_ind:2020,cons_mon:2012});
[CEV,OEV,EUEV].forEach(P=>P.forEach(e=>{if(!ETA165.EVY[e.id]||gia.has(e.id))return;const c=e.cond;e.cond=function(){return ETA165.yr()>=ETA165.EVY[e.id]&&(!c||c.apply(this,arguments))}}))}
/* …e il fatto vero prende il posto di quello generico sullo stesso tema, un anno prima e un anno e mezzo dopo */
const GX=new Set(GEV.filter(e=>!/^(st_|es_|tav168)/.test(e.id)&&!SC166.E.some(q=>e.id===q.id||e.id===q.id+'_o')).map(e=>e.id)),arriva=()=>SC166.mine().some(q=>S.t>=q.t&&S.t<=q.t+3&&!(S.v165&&S.v165[q.id]));
if(typeof evRoll==='function'){const _er=evRoll;evRoll=function(){const r=_er.apply(this,arguments);return r&&S&&S.t<-1&&(CO().t0??0)<-1&&!CO().city?RNG()<.6:r}}
const TEMI=[[/^(quake|e5quake|e7sisma)$/,/terremoto/i],[/^(fire|e5fire|e7fire)$/,/incendi/i],[/^(flood|fl1|e5flood|alluvione|cstorm|e7frana)$/,/alluvion|pioggia di sei mesi|Moldava|uragano/i],[/^terror$/,/attentat|sparato|Isis|terrorist|Torri di New York|le torri/i],
 [/^(bank|e5bank|bk1)$/,/\bbanc[ah]/i],[/^(mig|refugees|e3shipwreck|o7migranti)$/,/profugh|migrant|barcone|in cammino|sbarc|siriano/i],[/^(pand|ep1|e7flu)$/,/virus|vaccin/i],[/^(energy|e3energy|gascut|e7gas|en1)$/,/\bgas\b|petrolio|bollett|Mosca/i],[/^(tariffs|e5usa|e7dazi|di1)$/,/\bdazi/i],[/^(plant|e3plant|e5ilva|cfab|c7fabbrica)$/,/fabbric|stabiliment|miniere/i],[/^(warnear|crisis)$/,/invaso|guerra|bombarda/i],[/^(bridge)$/,/viadotto/i],[/^(teachers|s7scuola)$/,/insegnant/i],[/^(rating|market|e5debt|stockcrash)$/,/titoli di Stato|agenzia di rating|Wall Street/i]];
const _ef=window.evFits;window.evFits=evFits=function(e){const r=_ef.apply(this,arguments);if(!r||!e||!S||!S.cid||!window.SC166)return r;if(GX.has(e.id)&&arriva())return false;const m=TEMI.find(x=>x[0].test(e.id));if(!m)return r;return !SC166.mine().some(q=>S.t>=q.t-4&&S.t<=q.t+6&&m[1].test(q.n+' '+q.x))};
})();
