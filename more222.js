/* ===== v194: la scheda Governo — le decisioni che si prendono senza passare dal Parlamento =====
   Ogni mossa: id|ministero|dal|fino al|solo o escluso (=IT,FR oppure -US)|titolo|descrizione, poi le scelte: etichetta|come va|effetti
   Effetti: gruppi, c = costo in % del PIL all'anno per un anno, r = entrate allo stesso modo, ris = probabilità che un giudice la annulli, un = tensione nelle piazze, pa = alleati, uni = unità del partito,
   ch = carisma, pr = mercati, gp = crescita, us = disoccupazione di fondo, e/v = quanto è di destra in economia e nei valori, una = si fa e basta, non resta in vigore */
(function(){
const RAW=`
accise|eco|1940||-US|Accise sui carburanti|Il prezzo alla pompa si può muovere con una firma. Se ne accorgono tutti entro sera.
>Giù di dieci centesimi|Ai distributori si fa la fila. Il ministero dell’Economia conta quello che manca.|rur+2.4 lav+1.6 agr+2 pre+1.4 c.09 stu-.8 e1
>Su di cinque, per le strade|Le buche si chiudono. Chi fa cento chilometri al giorno non ringrazia.|r.06 rur-2.4 agr-2 pre-1.2 stu+.8 e-1
saldo|eco|1960|||Rate più lunghe per chi deve tasse|Artigiani e famiglie in ritardo chiedono tempo. Chi ha pagato puntuale chiede perché.
>Fino a dieci anni|Le domande intasano il sito il primo giorno.|pre+2.4 imp+2 dip-1.4 lav-1 c.05 e2
>Cinque anni, ma solo a chi dimostra di non farcela|Meno domande, meno polemiche, più carte da firmare.|pre+1.4 imp+.8 c.02
controllifisco|eco|1955|||Controlli del fisco|Gli ispettori sono pochi: bisogna dire loro dove andare.
>Dai grandi patrimoni|Tre yacht risultano intestati a una pensionata.|r.05 lav+1.6 dip+1.2 imp-2 cet-.8 ris8 e-3
>Dai negozi e dai bar|Scontrini perfetti per un mese, poi si ricomincia.|r.05 dip+1 imp-1.6 pre-2 rur-1 e-1
>Meno visite, più lettere di avviso|Molti si mettono in regola prima della visita. Qualcuno ringrazia e basta.|r.02 imp+1.6 pre+1.2 dip-.8 e2
pagamenti|eco|1970|||Pagare prima le imprese che lavorano per lo Stato|Ci sono fatture ferme da un anno. Il lavoro è stato fatto, i soldi no.
>Entro trenta giorni, a partire dalle più piccole|Un falegname di provincia incornicia il bonifico.|imp+2.4 pre+2 c.06 gp.001 dip-.8 e1
>Entro sessanta, tutte|Nessuno è contento fino in fondo, ma i soldi arrivano.|imp+1.6 pre+.8 c.03
prezzi|eco|1950|||Sorvegliare i prezzi|Pane, pasta e affitti estivi: qualcuno ha alzato troppo e troppo in fretta.
>Ispezioni e nomi pubblicati|La lista esce il venerdì. Il lunedì due catene hanno già cambiato i cartellini.|pen+1.8 lav+1.6 pre+1.2 imp-2.2 ris14 e-3
>Un patto volontario con i supermercati|Venti prodotti a prezzo fermo per tre mesi, con un bollino sopra.|pen+1.2 lav+.8 imp+.4 agr-.8
flussi|int|1965|||Permessi di lavoro per chi arriva da fuori|Le imprese chiedono braccia, i sindaci chiedono case. Il numero lo decidi tu.
>Alzalo|I campi e i cantieri trovano gente. Nei quartieri dove arriva si discute.|imp+2.4 agr+2.6 stu+1.2 rur-2 pen-1.2 lav-.8 gp.001 e1 v-4
>Abbassalo|Al telegiornale funziona. Al momento del raccolto la frutta resta sugli alberi.|rur+2 pen+1.4 imp-2 agr-2.6 stu-1.4 v4
>Solo i mestieri che mancano|Infermieri, saldatori, autisti. L’elenco fa arrabbiare chi non c’è.|imp+1.4 cet+.8 agr-1 ris4
piazze|int|1940|||Ordini alla polizia nelle manifestazioni|Il capo della polizia vuole una riga scritta. La riga la scrivi tu.
>Nessun blocco si tollera|Strade libere, due feriti, un video che gira.|un-6 pen+1.8 rur+1.6 imp+1.2 gio-2.6 stu-3 lav-1 ris18 v6
>Prima si parla, poi si interviene|Le trattative durano ore. Nessuno finisce in ospedale.|un-3 stu+1.8 gio+1.2 pen-1.2 imp-.8 v-4
agenti|int|1940|||Dove mandare più agenti|Non ce ne sono di nuovi: si spostano da una parte all’altra.
>Stazioni e periferie|Due macchine fisse sotto i portici. Gli spacciatori si spostano di trecento metri.|pen+1.6 lav+1.2 cet+1 rur-1.2 stu-.4 v2
>Paesi e campagne|La caserma riapre tre giorni su sette.|rur+2.4 agr+1.8 pen+.8 cet-1 gio-.4 v2
>Uffici contro truffe e violenza in casa|Meno divise in giro, più denunce che arrivano in fondo.|pen+1.2 cet+1.2 gio+1 rur-1 v-1
frontiere|int|1955||-IS,AU,NZ|Controlli alla frontiera|I vicini protestano, i pendolari di più.
>Si riaccendono|Code di un’ora. Chi le voleva si sente più sicuro.|rur+2 pen+1.8 imp-2 cet-1 gio-1 c.02 ris12 v5
>Restano leggeri, con pattuglie miste|Due polizie, una macchina sola, un caffè a metà strada.|imp+1.2 cet+1 gio+.8 rur-1 v-2
sindaci|int|1975|||Poteri dei sindaci sulle notti in città|Locali, rumore, vetro: i sindaci chiedono di poter chiudere prima.
>Dai loro mano libera|Chi dorme ringrazia. Chi ha vent’anni va nel comune accanto.|pen+2 cet+1 gio-2.4 stu-1.8 imp-1 ris10 v3
>Aiuti ai locali che si mettono in regola|Doppi vetri e bagni nuovi, pagati a metà.|gio+1.4 imp+1.2 pen-.8 c.01 v-1
capopolizia|int|1940|||Il nuovo capo della polizia|Il mandato scade. Sul tavolo ci sono tre cartelline.
>Chi ha risolto più casi|Il sindacato di polizia non sa se brindare. I magistrati sì.|una un-4 cet+1.4 pen+1 uni-2
>Una persona di cui ti fidi|Risponde al telefono al primo squillo. I giornali lo fanno notare.|una uni+3 ch-.05 cet-1 dip-.8
>Chi piace agli alleati|La cena finisce bene.|una pa+6 uni-1 cet-.6
viaggio|est|1950|||Una missione all’estero con le imprese|L’aereo ha ottanta posti: trenta per gli imprenditori, quaranta per chi li accompagna.
>A vendere quello che facciamo|Undici contratti annunciati, tre firmati.|una imp+2.4 lav+.8 gp.001 c.01 stu-.6 e2
>A cercare energia e materie prime|Foto con persone che in patria non fotograferebbe nessuno.|una imp+1.6 cet+.6 pr-2 stu-1.6 c.01 e1
aiuti|est|1960|||Aiuti a un Paese colpito da una carestia|Le navi sono già in porto, manca la firma.
>Parti subito, con i medici|Le immagini dello scarico fanno il giro del mondo.|una stu+2 gio+1.4 dip+.6 c.02 rur-.8 v-3
>Solo attraverso le Nazioni Unite|Arrivano più tardi, ma arrivano.|una stu+.8 c.01
consolati|est|1960|||Chi vive all’estero|Passaporti in otto mesi e uffici che rispondono solo per posta.
>Più sportelli e più personale|Le code si accorciano. Chi è partito scrive ai parenti rimasti.|gio+1 cet+1 dip+.6 c.01
>Incentivi a chi torna|Tornano in quattromila. I vicini di casa chiedono perché loro pagano di più.|gio+1.4 cet+1 stu+.6 lav-1 c.03 ris5 e1
visti|est|1990|||Visti per studenti e ricercatori|Le università hanno posti liberi e domande ferme nelle ambasciate.
>In trenta giorni|Le aule si riempiono, gli affitti salgono di un altro poco.|stu+1.8 gio+.8 imp+1 rur-1 gp.001 v-2
>Più prove da superare|Meno domande, qualche lettera di protesta dei rettori.|rur+1.4 pen+.8 stu-2 imp-.6 v3
carceri|giu|1940|||Carceri troppo piene|Celle da due con quattro letti. Il direttore ha scritto per la terza volta.
>Lavoro e pene fuori per chi sta finendo|I direttori respirano. Un caso andato male finisce in prima pagina.|stu+1.6 gio+.8 un-1 pen-1.8 rur-1.6 dip+.6 v-5
>Nuovi padiglioni|Cemento armato e diciotto mesi di cantiere.|rur+1.4 pen+1.4 imp+.6 stu-1.2 c.04 v4
>Per ora niente|Il caldo dell’estate farà il resto.|una un+2 stu-1
tribunali|giu|1960|||Cause che durano anni|Un divorzio, un licenziamento, un confine tra due campi: tutti aspettano lo stesso giudice.
>Prima le cause di lavoro e di famiglia|Le imprese fanno notare che anche i loro crediti aspettano.|lav+1.8 pre+1.2 imp-1.4 cet+.4 e-2
>Prima le cause tra imprese|I contratti tornano a valere qualcosa. Gli altri restano in corridoio.|imp+2.2 cet+.6 lav-1.4 gp.001 e2
>Assistenti giovani a tempo|Tremila contratti, e la domanda su che cosa faranno dopo.|stu+1.6 cet+1.2 dip+1 c.03 imp+.6
clemenza|giu|1940|||Una domanda di grazia|Un anziano, una storia che metà Paese conosce a memoria.
>Parere favorevole|La famiglia delle vittime lo viene a sapere dalla radio.|una stu+1.2 cet+.6 pen-1.4 rur-1.2 v-4
>Parere contrario|La pratica torna nel cassetto, e il cassetto si chiude.|una pen+1 rur+1 stu-1 v4
basiaperte|dif|1955||-IS,SM,AD|Soldati nelle città|I generali preferirebbero di no, i sindaci non vedono l’ora.
>Davanti a stazioni e monumenti|Le mimetiche piacciono ai turisti e a chi abita vicino.|pen+2 rur+1.2 cet+.6 stu-1.8 gio-1 c.02 v4
>Solo per le emergenze|Le caserme tornano in silenzio.|stu+1.2 gio+.6 dip+.4 pen-1.2 v-3
caserme|dif|1975||-IS,SM,AD|Caserme vuote|Muri buoni, tetti meno. Stanno in mezzo alle città.
>Case per studenti e famiglie|Il primo cortile apre con una festa. Gli altri dodici aspettano i permessi.|stu+2 gio+1.8 pre+1 c.03 imp-.4 e-3
>Si vendono|Diventano alberghi. Il bilancio ringrazia.|r.05 imp+1.8 stu-1.6 gio-1.2 cet-.4 e4
missione|dif|1955||-IS,SM,AD,CH,AT,MT|Una missione militare da rinnovare|Scade tra un mese. Gli alleati hanno già chiesto, con cortesia.
>Si resta, con meno uomini|Un comunicato per chi voleva restare e uno per chi voleva partire.|una pen+.4 stu-.6 pa+2
>Si torna a casa|Gli abbracci in aeroporto, poi le telefonate dalle capitali.|una stu+1.8 gio+1.2 lav+.8 imp-.8 pr2 pa-3 v-2
>Si resta e si rinforza|Gli alleati ringraziano. Una madre scrive ai giornali.|una rur+.6 imp+.8 stu-1.8 gio-1.4 c.03 v2
ispettori|lav|1950|||Ispettori del lavoro|Quattro per provincia. Bisogna scegliere quale porta aprire.
>Cantieri e campi|Caschi nuovi dappertutto, per una settimana.|lav+2.2 pre+1.6 agr-2 imp-1.6 e-3
>Magazzini e consegne|I turni si accorciano sulla carta. In strada un po’ meno.|pre+2.2 gio+1.6 imp-2 ris6 e-3
>Prima si avvisa, poi si multa|Le associazioni delle imprese mandano un biglietto.|imp+2 agr+1 lav-1.8 e3
crisi|lav|1965|||Una fabbrica che chiude|Trecento famiglie, un cancello, una tenda con il caffè caldo.
>Un anno di sussidio per tutti|Dodici mesi per trovare una soluzione che nessuno ha.|lav+2.4 pen+.6 c.04 imp-.6 e-3
>Corsi e incentivi a chi assume|Centoventi trovano posto. Gli altri tornano alla tenda.|lav+1.2 imp+1 c.02 us-.01
>Lo Stato compra una quota|Si riapre lunedì. Sui mercati qualcuno prende appunti.|lav+3 imp-1.8 cet-1.2 c.08 pr3 ris10 e-6
caldo|lav|2000|||Lavorare con quaranta gradi|Un bracciante è morto alle tre del pomeriggio.
>Stop dalle 12:30 alle 16|I campi si svuotano, i raccolti si fanno di notte.|lav+2.2 pre+1.6 agr-1.8 imp-1.6 ris8 e-3
>Linee guida alle aziende|Un foglio da appendere accanto al distributore dell’acqua.|imp+.6 agr+.6 lav-1.2 e1
assegni|lav|1970|||Domande di sostegno ferme|Centomila pratiche in attesa. Dietro ogni pratica, un frigorifero.
>Si paga subito, si controlla dopo|I soldi arrivano. Anche a qualcuno che non doveva averli.|pre+2.6 pen+1.2 lav+.8 c.06 cet-1.2 ris5 e-3
>Più personale agli sportelli|Le code si accorciano di metà.|pre+1.4 dip+1.4 c.02
>Prima i controlli|Duemila imbrogli scoperti, trentamila famiglie ancora in attesa.|r.02 cet+1.4 imp+.8 pre-2.4 e3
attesemed|sal|1960|||Liste d’attesa negli ospedali|Otto mesi per una risonanza. Il telefono del ministero non smette.
>Ambulatori aperti la sera e il sabato|Gli infermieri fanno i conti dei riposi saltati.|pen+2.4 lav+1.4 dip-1.6 c.06 e-2
>Visite dai privati, pagate dallo Stato|Le liste si accorciano, le fatture si allungano.|pen+1.8 cet+1.2 imp+1 dip-1 stu-.8 c.08 e4
>Pubblicare i tempi di ogni ospedale|Classifiche sui giornali. I primari telefonano.|cet+1.2 pen+.6 dip-1.2 ch.02
prontos|sal|1980|||Pronto soccorso senza medici|Turni da ventiquattro ore e barelle in corridoio.
>Paghe più alte per chi ci lavora|Tornano in novanta. Gli altri reparti chiedono la stessa cosa.|dip+2.2 pen+1.6 c.05 imp-.4 e-1
>Medici giovani prima della fine degli studi|Gli ordini protestano, i corridoi si svuotano un po’.|stu+1 gio+1 pen+1 dip-1.2 ris9
farmaci|sal|1965|||Farmaci rimborsati|L’elenco si cambia per decreto. Ogni riga ha un’associazione di malati dietro.
>Dentro le cure nuove|Un padre aspetta fuori dal ministero per stringere una mano.|pen+2 cet+1 c.06 imp+.6 e-1
>Fuori quelli che costano troppo|Il farmacista spiega al banco quello che il ministero non ha spiegato.|r.04 imp+.4 pen-2.4 lav-.8 e3
>Prima i farmaci senza marca|Stesso principio, scatola più brutta, prezzo a metà.|r.03 cet+.8 imp-1.8 pen-.4
vaccinaz|sal|1960|||Campagna di vaccinazione|I medici chiedono di partire prima dell’inverno.
>Nelle scuole e nelle piazze|File ordinate e qualche cartello contro.|pen+1.6 cet+1.2 c.02 rur-.8 v-2
>Solo su richiesta|Chi vuole la trova. Chi non sa, non la trova.|rur+.8 pen-1 cet-.6 v1
telefoni|ist|2010|||Telefoni a scuola|I professori sono d’accordo. I genitori pure, finché non devono chiamare i figli.
>Spenti dalla prima all’ultima ora|Nei corridoi si torna a parlare, o a litigare.|pen+1.4 cet+1.4 dip+1 stu-2.4 gio-1 v3
>Decide ogni scuola|Tremila regolamenti diversi.|stu+1 gio+.4 pen-.6 dip-.6
programmi|ist|1940|||Programmi di studio|Una commissione ha lavorato due anni. Il ministro cambia tre pagine.
>Più storia nazionale e grammatica|Gli insegnanti anziani annuiscono.|pen+1.6 rur+1.2 stu-1.8 dip-.6 v5
>Più scienze e lingue|I libri nuovi arrivano a metà anno.|stu+1.4 cet+1.4 gio+1 imp+.8 pen-.8 v-2
>Educazione civica fatta da fuori|Giudici, infermieri e sindaci entrano in classe un’ora al mese.|cet+1 stu+.6 dip-.8 pen+.4
tettiscuola|ist|1950|||Tetti che perdono|Undici scuole chiuse per un soffitto caduto. Per fortuna era domenica.
>Prima le più pericolanti|Operai in cortile durante l’estate.|cet+1.6 lav+1 dip+1 c.05 imp+.6
>Aule in prefabbricato|Calde d’estate, fredde d’inverno, pronte in un mese.|cet-.6 lav+.4 c.02 stu-1
alloggi|ist|1985|||Letti per chi studia lontano|Una stanza costa più di uno stipendio da apprendista.
>Posti in alberghi e conventi|I primi letti sono pronti prima dell’inizio dei corsi.|stu+2.6 gio+1.2 cet+.8 c.03 imp-.6 e-2
>Sconto sull’affitto a chi prende studenti|I proprietari leggono bene la riga in fondo.|stu+1.4 imp+1.2 pre-.6 c.02 e1
cantieri|inf|1940|||Quali cantieri partono prima|I soldi ci sono già. Mancano le firme, e le firme hanno un ordine.
>Dove sei più debole|Il sindaco, che non è dei tuoi, viene lo stesso alla posa della prima pietra.|rur+1.2 imp+1 lav+1 cet-.6 c.02 reg-
>Dove ti votano|Applausi sicuri. Altrove si fanno i conti.|imp+1 lav+.8 cet-1.2 uni+2 c.02 reg+ ris5
>Dove servono di più, dice una tabella|La tabella è lunga quaranta pagine. Nessuno la contesta, pochi la leggono.|cet+1.6 dip+.8 imp+.6 uni-2 c.02
treni|inf|1950||-IS,AD,MT,SM|Treni dei pendolari|Il 7:12 è in ritardo da undici anni.
>Più corse all’ora di punta|Si sta in piedi, ma si parte.|lav+2.2 stu+1.8 rur+1 dip-.8 c.04 e-2
>Rimborsi automatici per ogni ritardo|Due euro alla volta, e il direttore della linea comincia a guardare l’orologio.|lav+1.4 cet+1 stu+1 c.02
scioperi|inf|1950|||Uno sciopero dei trasporti|Venerdì, naturalmente.
>Ridotto a quattro ore|Il treno arriva. Il sindacato va dal giudice.|cet+1.6 imp+1.6 pen+.8 lav-2.4 dip-1.8 un+2 ris25 e4
>Si tratta fino a mezzanotte|L’accordo arriva alle 23:50, con un aumento piccolo.|lav+1.6 dip+1.4 c.02 imp-1.2 e-2
>Si fa, e basta|La gente prende la macchina e accende la radio.|una lav+1 cet-1.4 imp-1
affittiturist|inf|2014|||Case affittate ai turisti|Nel centro delle città restano le chiavi nelle cassettine.
>Un codice e un limite per quartiere|Le cassettine spariscono dai muri. Non tutte.|gio+1.8 stu+1.8 pre+.6 imp-2.4 cet-.6 ris20 e-4
>Solo un registro|Si sa quante sono. Sono tante.|cet+.6 imp+.4 stu-.8
bollette|amb|1974|||Aiuto sulle bollette|L’inverno è arrivato prima degli stipendi.
>A chi guadagna meno|Lo sconto appare in bolletta, in una riga che pochi trovano.|pre+2.2 pen+1.8 c.07 cet-.8 e-2
>A tutti, per tre mesi|Anche alle ville con la piscina riscaldata.|pen+1.6 lav+1.6 cet+1.4 rur+1 c.16 stu-.8 pr2
>Alle fabbriche che consumano di più|I forni restano accesi.|imp+2.4 lav+1.2 pen-1.4 stu-1.2 c.06 e3
pale|amb|2000||-SM,AD|Permessi per vento e sole|Quattrocento domande, una collina alla volta.
>Sì entro novanta giorni|Le pale si vedono da tutto il paese. Il sindaco ha scritto una lettera di quattro pagine.|stu+2 imp+1.2 gio+1.2 rur-2.4 agr-1.4 gp.001 ris10 v-2
>Solo su tetti e capannoni|Meno energia, meno comitati.|rur+1.2 agr+1 cet+.8 stu-1
smog|amb|1985|||Aria cattiva in città|Settimo giorno sopra i limiti.
>Ferme le auto vecchie|Chi ha l’auto nuova trova parcheggio.|stu+1.8 gio+1 cet+.4 pre-2.4 lav-1.4 rur-1.2 ris8 v-3
>Autobus gratis finché non piove|Pieni come a Natale.|stu+1.8 pen+1.4 pre+1.2 c.03 imp-.4 e-2
caccia|amb|1970||-AD,SM|Calendario della caccia|Due settimane in più o in meno: per qualcuno è tutto.
>Apertura anticipata|All’alba si sentono i primi colpi. Anche dalle finestre degli alberghi.|rur+2.2 agr+1.2 stu-2 gio-1.2 cet-.6 ris28 v4
>Due settimane in meno|I circoli dei cacciatori riempiono una sala e poi una piazza.|stu+1.6 gio+1 cet+.4 rur-2.4 agr-1 v-4
acqua|amb|1980||-MT,SM,AD,IS,LU|Poca acqua nei fiumi|Il grande fiume si attraversa a piedi.
>Prima i campi|In città si chiudono le fontane.|agr+2.6 rur+1.4 cet-1.4 imp-.8
>Prima le case|Gli agricoltori vengono a spiegartelo con i trattori.|cet+1.4 pen+1 agr-2.8 rur-1 un+2
>Autobotti e riparazioni ai tubi|Metà dell’acqua si perdeva sotto l’asfalto.|cet+1 agr+1 lav+.6 c.04
porti|int|2014||=IT,ES,GR,MT|Navi con persone salvate in mare|Centodieci a bordo, due bambini con la febbre, un porto che aspetta un ordine.
>Porto più vicino, subito|Coperte, foto, un consiglio comunale urgente.|stu+2 gio+1.4 rur-2 pen-1.4 c.01 v-5
>Un porto lontano, dopo i controlli|Quattro giorni di navigazione in più.|rur+1.8 pen+1.2 stu-2.2 gio-1.2 ris26 v5
>Trattare con gli altri Paesi, nave per nave|Ogni volta si ricomincia da capo, ogni volta finisce con undici posti in Lussemburgo.|cet+1 stu+.4 rur-.6 un-1
manica|int|2018||=UK,FR|Gommoni nella Manica|Nelle giornate calme ne partono venti.
>Più pattuglie insieme ai vicini|Un po’ meno partenze, un po’ più lontano.|rur+1.4 pen+1.4 stu-1 c.01 v3
>Domande d’asilo esaminate in due mesi|Gli alberghi si svuotano. Gli avvocati lavorano la notte.|cet+1.2 stu+1 rur-.6 c.02 v-2
confinesud|int|1980||=US|La frontiera con il Messico|Ogni presidente ne firma uno. Ogni giudice lo legge con calma.
>Domande d’asilo sospese|Le stazioni di frontiera si svuotano, le aule dei tribunali no.|rur+2.4 pen+1.6 stu-2.4 gio-1.4 imp-.6 ris36 v7
>Permessi a chi è qui da anni|Seicentomila persone smettono di abbassare lo sguardo quando passa una pattuglia.|stu+2.2 gio+1.8 lav+.8 rur-2.4 pen-1 ris30 v-6
petrolio|amb|1976||=US|La riserva di petrolio|Settecento milioni di barili sotto il sale della Louisiana, o quello che ne resta.
>Aprire i rubinetti|Il pieno costa meno per un’estate.|rur+1.8 lav+1.6 pre+1.2 stu-.6 pr1
>Riempirla adesso che costa poco|Nessuno se ne accorge. Il prossimo presidente sì.|imp+1 cet+.4 c.02 rur-.6
debitistudio|ist|1995||=US|Debiti degli studenti|C’è chi finisce di pagare quando i figli si iscrivono.
>Cancellarne una parte|Le lettere partono. Quelle del giudice pure.|stu+3 gio+2.6 pre+1.2 rur-1.8 lav-1.4 c.1 ris38 e-5
>Rate legate allo stipendio|Chi guadagna poco paga poco, più a lungo.|stu+1.8 gio+1.4 cet-.4 c.03 ris14 e-2
dazi|est|1940||=US,AU,NZ,CA,JP,UK,CH,NO,IS|Dazi su acciaio e automobili|Una firma, due telefonate arrabbiate, un titolo in borsa che scende.
>Alzarli|I cancelli della fabbrica applaudono. Il concessionario cambia i cartellini.|lav+2.2 rur+1.4 imp-1.6 cet-1.4 r.04 pr3 ris14 e-1
>Toglierli in cambio di uno sconto per i nostri|La trattativa dura una notte e finisce con una stretta di mano lunga.|imp+2 cet+1 lav-1.2 gp.001 r-.02 e3
appalti|lav|1940||=US|Paga minima per chi lavora con appalti federali|Chi serve alla mensa del ministero guadagna meno di chi la pulisce.
>Alzarla|Vale per trecentomila persone, da gennaio.|lav+2 pre+1.8 imp-1.6 ris16 c.01 e-4
>Lasciarla decidere alle imprese|Il regolamento precedente finisce nel cestino.|imp+1.6 lav-1.6 pre-1.2 e4
aquila|est|1962||=US|L’isola davanti alla Florida|Cuba è a novanta miglia, e sembra più lontana della Luna.
>Più voli e rimesse|A Miami si litiga anche a tavola.|stu+1 gio+.8 pen-1.2 rur-.8 v-3
>Stringere l’embargo|A Miami si applaude. All’ONU si vota contro, come ogni anno.|pen+1.2 rur+1 stu-1 imp-.4 v4
abbtreno|inf|2022||=DE,AT,LU,CH,ES,PT|Un abbonamento unico per treni e autobus|Un prezzo solo, tutto il Paese, niente tariffe da decifrare.
>Prezzo basso, paga lo Stato|Treni pieni la domenica, conti vuoti il lunedì.|stu+2.2 gio+1.8 lav+1.4 rur-1 c.08 e-3
>Prezzo più alto, più corse|Meno festa, più puntualità.|cet+1.2 lav+.8 stu-1 c.03
banlieue|int|1983||=FR|Le periferie delle grandi città|Un ascensore rotto da due anni racconta più di un rapporto.
>Ricominciare dalle scuole e dagli ascensori|Dodici bambini per classe. L’ascensore riparte, per ora.|gio+1.6 stu+1.6 pre+1 rur-1.2 c.04 un-3 e-2
>Presidi fissi di polizia|Le finestre basse si riaprono. I ragazzi cambiano panchina.|pen+1.6 rur+1.4 gio-1.6 stu-1.4 un+1 v4
gasolio|eco|1970||=FR,ES,IT,GR,PL,RO,BE|Gasolio agricolo|Trecento trattori sull’autostrada, alcuni con il barbecue.
>Sconto confermato|I trattori tornano a casa lasciando un po’ di paglia.|agr+3 rur+1.8 stu-1.2 c.03 un-2
>Sconto solo a chi inquina meno|La fila si accorcia, ma non finisce.|agr-1.2 stu+1.4 cet+.6 rur-.6 un+2 r.01
azoto|amb|2019||=NL,BE,DK|Le stalle e l’azoto|I campi sono verdi, l’acqua sotto un po’ meno.
>Comprare le stalle di chi vuole smettere|Molti prendono l’assegno. Qualcuno appende la bandiera al contrario.|stu+1.8 cet+1 agr-1.8 rur-1.2 c.04 v-2
>Più tempo per mettersi in regola|Le organizzazioni ambientaliste hanno già scritto ai giudici.|agr+2.4 rur+1.6 stu-1.8 ris32 v2
bande|giu|2012||=SE,DK,NL,BE|Le sparatorie tra bande|Chi spara ha sedici anni. Chi ordina ne ha quaranta e sta all’estero.
>Zone di controllo dove si può perquisire|Coltelli nei cespugli, ragazzi contro il muro.|pen+2 rur+1.4 cet+.8 stu-2 gio-1.2 ris14 un-2 v5
>Educatori di strada e uscita protetta|Ne escono quaranta in un anno. Quaranta non fa notizia.|stu+1.6 gio+1 cet+.6 rur-.8 c.02 v-2
confineest|dif|2014||=PL,FI,RO|Il confine orientale|I boschi sono pieni di telecamere e di gente che non sa dove si trova.
>Chiudere i valichi|I negozi di confine abbassano la serranda.|pen+2 rur+1 imp-1.2 stu-1 c.03 ris6 v4
>Droni e fortificazioni leggere|Buche, blocchi di cemento, un ragazzo con il telecomando.|pen+1.4 imp+1 cet+.8 c.06 stu-.4 v2
reattori|amb|2012||=JP|Riaccendere i reattori|Le centrali sono spente, le bollette no. Chi abita vicino ricorda il 2011.
>Tre impianti, dopo i controlli|Le fabbriche respirano. Davanti ai cancelli si prega e si protesta.|imp+2.2 cet+.8 stu-1.6 pen-1 gp.001 ris20 e2
>Aspettare nuove prove|Arrivano altre navi di gas.|stu+1.4 pen+1 imp-1.8 c.05
straordinari|lav|1987||=JP|Ore di straordinario|L’ultimo treno è pieno di gente che dorme in piedi.
>Nomi delle aziende che esagerano|Un presidente si inchina in televisione.|lav+2 gio+1.4 stu+1 imp-1.8 e-2
>Luci spente negli uffici alle 20|Si finisce a casa, con il portatile.|lav+1 cet+.8 imp-.6
pesca|eco|1976||=NO,IS,DK,UK,IE|Quote di pesca|Gli scienziati dicono un numero, i porti ne dicono un altro.
>Ascoltare gli scienziati|Le barche restano in porto tre settimane in più.|stu+1.6 cet+.8 rur-2 imp-.6 v-2
>Un decimo in più|Il porto lavora. Il merluzzo non vota.|rur+2.2 imp+.8 stu-1.6 ris6 v2
balene|amb|1986||=NO,IS,JP|Licenze per la caccia alle balene|Poche navi, molta stampa estera.
>Rinnovarle|I giornali stranieri arrivano prima delle navi.|rur+1.6 pen+.6 stu-1.8 gio-1 ris6 v3
>Sospenderle|Le barche si riempiono di turisti con il binocolo.|stu+1.6 gio+1 rur-1.8 v-3
alpi|inf|1980||=CH,AT|Camion attraverso le Alpi|Ne passano anche la notte, uno dietro l’altro.
>Pedaggio più caro e divieto di notte|A valle si torna a dormire. Oltre confine qualcuno protesta.|stu+1.6 rur+1.6 imp-1.8 r.03 v-2
>Più treni merci, sconto a chi li usa|Meno rumore, più fatture.|cet+1.2 stu+1 imp+.6 c.03
multinazionali|eco|1985||=IE,LU,NL,CH,MT,AD|Accordi fiscali con le multinazionali|La sede è una targa di ottone e due scrivanie.
>Rinnovarli in silenzio|Il silenzio dura undici giorni.|imp+2 r.06 stu-1.4 lav-1 ris14 e4
>Pubblicarli tutti|Due aziende se ne vanno, le altre fanno la fila per spiegare.|stu+1.6 lav+1.2 cet+.8 imp-2 c.03 e-4
vistidoro|eco|2012||=PT,ES,GR,MT|Permesso di soggiorno a chi compra casa|Mezzo milione, e la fila all’aeroporto è più corta.
>Chiudere il programma|Gli agenti immobiliari fanno gli scatoloni.|gio+2 stu+1.4 lav+.8 imp-1.6 c.02 e-2
>Solo nelle zone che si svuotano|Un paese di montagna vende sette case in un mese.|rur+1.8 imp+.8 gio+.4 stu-.8
isole|inf|1965||=GR,IT,ES,PT,DK,NO|Traghetti per le isole|Un medico in meno, una nave in meno, una scuola con quattro alunni.
>Biglietto ridotto per chi ci vive tutto l’anno|D’inverno qualcuno resta.|rur+2 pen+1 cet-.4 c.02
>Meno corse, ma navi nuove|Si aspetta di più e si arriva asciutti.|cet+.6 imp+.4 rur-1.4 r.01
coste|inf|1995||=AL,IT,GR,ES,MT,BR|Case costruite sulla spiaggia senza permesso|Alcune hanno già la piscina.
>Le ruspe, domani mattina|Una villa crolla in diretta. Era di un cugino di qualcuno.|stu+2 cet+1.6 imp-1.6 rur-1.4 ris12 un+1
>Una multa e si resta|Il mare è sempre lì, un po’ più lontano per gli altri.|r.04 rur+1.4 imp+1.4 stu-2 cet-1 e2
emigrati|lav|1992||=AL,RO,PL,PT,IE|Chi è partito a lavorare fuori|Interi paesi si riempiono solo ad agosto.
>Anni di contributi riconosciuti|Gli sportelli aprono la sera, in tre fusi orari.|lav+1.8 pen+1.6 c.03 e-1
>Un prestito a chi torna e apre un’attività|Panetterie, officine, una sala per matrimoni con le colonne.|imp+1.8 gio+1.4 c.02 gp.001 e1
pacifico|lav|1995||=AU,NZ|Lavoratori stagionali dalle isole del Pacifico|Sei mesi a raccogliere frutta valgono cinque anni di stipendio a casa.
>Più posti|I frutteti respirano, gli ostelli si riempiono.|agr+2.6 imp+1.4 rur-.4 lav-1 v-1
>Meno posti, controlli sugli alloggi|Dodici in una stanza diventano quattro.|lav+1.6 stu+1.2 agr-2 e-2
barriera|amb|1985||=AU|La Barriera corallina|Quest’anno è più bianca.
>Limiti ai fertilizzanti che finiscono in mare|I coltivatori di canna da zucchero scrivono al giornale locale.|stu+2 gio+1.2 agr-2.2 rur-1.2 v-2
>Fondi a chi la ripara|Sub e incubatrici di coralli, un metro quadrato alla volta.|stu+1.2 cet+.8 c.02
carbone|amb|1990||=AU,PL,DE,CZ|Una nuova miniera di carbone|Il treno per il porto passa accanto a una scuola.
>Permesso concesso|Settecento posti e una causa già depositata.|lav+1.8 rur+1.6 imp+1.2 stu-2.8 gio-1.6 gp.001 ris20 e3
>Permesso negato|In paese si chiude il bar dei minatori. In città si festeggia.|stu+2.6 gio+1.6 lav-1.8 rur-1.8 ris6 e-2
primipopoli|sal|1972||=AU,NZ,CA,US,BR,AR|Acqua e cure nelle comunità indigene|In alcune si bolle l’acqua da vent’anni.
>Impianti e infermieri, decidono loro dove|Il primo bicchiere lo beve una donna di novant’anni.|stu+2 gio+1.2 cet+.6 rur-.8 c.03 v-3
>Un piano scritto nella capitale|Ben scritto, in effetti.|cet+.4 stu-.6 c.02
frontalieri|lav|1975||=CH,LU,SM,AD|Chi lavora qui e vive oltre confine|Ogni mattina la coda comincia alle sei.
>Meno tasse e parcheggi alle fermate|La coda resta, ma scorre.|imp+2 lav-1 cet+.4 c.02 gp.001 v-1
>Prima chi abita qui|Le imprese mandano una lettera firmata da tutte.|lav+1.8 rur+1 imp-2.2 ris10 v4
turistidel|inf|1965||=SM,AD,MT,IS,GR|Troppi turisti nello stesso giorno|Sedici pullman in una piazza da quattro.
>Un numero massimo e una piccola tassa|Le foto vengono meglio.|cet+1.4 stu+1 imp-1.4 r.03
>Più parcheggi|Arrivano in diciassette.|imp+1.8 rur+.6 stu-1.2 cet-.8 c.02
tessere|eco|1940|1954|-US,CH,SE,IE,IS,AD,SM|Tessere per il pane e la carne|Le razioni sono stampate su carta grigia. Al mercato nero la carta non serve.
>Razioni più alte per chi fa lavori pesanti|I minatori tornano a casa con mezzo chilo in più.|lav+2.2 pre+.8 cet-1.2 c.05 e-3
>Via la tessera per quello che si trova|Le vetrine si riempiono. Davanti si ferma molta gente, entra chi può.|imp+2.2 cet+1.4 lav-1.4 pre-1.6 e4
>Caccia al mercato nero|Sequestrati nove quintali di zucchero e un pianoforte.|lav+1.2 pen+1 imp-1.4 rur-1 un-1
baracche|inf|1940|1965|-AD,SM|Famiglie senza casa|Dormono in scuole, caserme e vagoni fermi.
>Case popolari, subito e uguali|Due stanze, una cucina, un rubinetto che funziona.|lav+2.2 pre+1.8 cet-.4 c.07 e-3
>Mutui garantiti a chi costruisce da sé|Si impara a fare i muratori la domenica.|cet+2 imp+1.4 pre-1 c.03 e2
>Requisire gli appartamenti vuoti|Due famiglie, un bagno e un proprietario furioso.|pre+2.4 lav+1.2 imp-2.4 cet-1.4 ris14 e-5
strade50|inf|1945|1975|-SM,AD,MT|Strade da asfaltare|In certi posti il medico arriva ancora a dorso di mulo, o non arriva.
>Prima le campagne|La prima corriera ha i fiori sul radiatore.|rur+2.6 agr+2 cet-1 c.05
>Prima tra le grandi città|I camion ci mettono metà del tempo.|imp+2.2 cet+1.2 rur-1.4 c.05 gp.001
luce|amb|1940|1968||Paesi senza corrente|La sera si studia con la lampada a petrolio.
>Pali e fili, paga lo Stato|Una lampadina accesa, tutto il vicolo sulla porta.|rur+2.6 agr+1.8 c.05 cet-.6
>Tariffe più alte in città per pagarli|In città qualcuno spegne prima.|rur+1.8 agr+1 cet-1.6 imp-.6
radio|eco|1940|1965|-US,AD,SM|Il giornale radio|Alle otto di sera si ascolta tutti insieme. Il microfono è dello Stato.
>Anche l’opposizione ha i suoi minuti|Qualcuno spegne, qualcuno alza il volume.|una cet+1.6 stu+1.4 uni-2 ch.02
>Le notizie le scegli tu|Il notiziario si apre con te. Anche quello dopo.|una ch.07 uni+3 stu-1.8 cet-1.2
profughi|int|1940|1960|-US,IS,AD,IE|Profughi alla stazione|Una valigia a testa, due lingue, un cartellino al collo.
>Un tetto e un lavoro in tre mesi|I primi aprono una panetteria. In paese si impara a dire il nome del pane.|lav+.6 stu+1.4 gio+.8 rur-1.4 c.04 v-3
>Campi provvisori|Provvisori da sei anni.|rur+1 pen+.6 stu-1.4 c.01 v3
partenze|lav|1946|1972|=IT,ES,PT,GR,IE,MT,UK,NL,AL|Chi parte in cerca di lavoro|Il treno, la nave, una fotografia sul molo.
>Accordi con i Paesi che cercano operai|Contratto in tasca e baracca assicurata.|lav+1.6 pre+1.6 imp-.6 rur-.8 gp.001
>Lavori pubblici per chi resta|Argini, strade, rimboschimenti. La paga è bassa e arriva.|lav+1.8 rur+1.6 cet-.6 c.05 e-3
terre|amb|1940|1965|=IT,ES,PT,GR,JP,FI,IE|Terre lasciate incolte|I contadini sono entrati nei campi con le zappe e una bandiera.
>Assegnarle a chi le lavora|Quattro ettari a famiglia, tirati a sorte in piazza.|agr+2.8 pre+1.4 lav+1 imp-2.4 cet-.8 c.02 ris10 e-5
>Sgomberare|I campi tornano vuoti. La rabbia no.|imp+2 cet+.8 agr-2.6 lav-1.6 un+4 e4
leva|dif|1945|1985|-IS,AD,SM,MT,IE,JP,LU,AU,NZ,CA|Servizio militare|Diciotto mesi lontano da casa. Le madri scrivono al ministero.
>Tre mesi in meno|I generali tossiscono.|gio+2.4 stu+2 rur-.6 pen-1 r.01 v-2
>Durata piena, caserme migliori|Brande nuove e minestra calda.|pen+1.2 rur+1 gio-1.2 stu-1 c.03 v3
scuolamedia|ist|1940|1970||Ragazzi che lasciano la scuola a undici anni|In classe il banco vuoto è sempre quello in fondo.
>Libri gratis e corriera|Il banco in fondo si riempie a novembre, dopo la raccolta.|lav+1.6 rur+1.6 stu+1.2 cet-.6 c.04 e-2
>Multe ai genitori|Il messo comunale bussa. Gli aprono i nonni.|cet+1.4 rur-1.6 agr-1.6 pen+.4
tbc|sal|1940|1962||Tubercolosi|Le lastre si fanno in un camion fermo davanti al municipio.
>Camion in ogni paese e letti in più|Si tossisce di nascosto, poi si sale.|lav+1.4 rur+1.4 pen+1 c.04 cet-.4
>Cure gratis solo ai più poveri|Gli altri vendono qualcosa.|pre+1.8 cet-1.2 c.02 e-1
frigo|eco|1955|1975||Comprare a rate|Frigorifero, motorino, televisore. Dodici firme ciascuno.
>Rate più facili|Le fabbriche fanno il terzo turno.|imp+2 lav+1.4 cet+.8 pen-1 gp.001 pr1
>Anticipo obbligatorio|I prezzi smettono di correre, i commessi anche.|pen+1.4 pr-2 imp-1.4 lav-.8
tvpub|eco|1960||-US,LU,SM,AD|I vertici della televisione pubblica|Tutti dicono che non si fanno così. Poi si fanno così.
>Un bando aperto|Vince una direttrice che nessuno conosceva. In redazione si lavora.|una cet+1.8 stu+1.2 uni-3 pa-2 ch.03
>Chi ti è vicino|Le interviste diventano più gentili. L’ascolto un po’ meno.|una uni+4 ch.06 stu-2 cet-1.6 dip-.8
>Un posto per ogni alleato|Il palinsesto sembra un consiglio dei ministri.|una pa+7 stu-1 cet-1
aziende|eco|1955|||I capi delle aziende pubbliche|Energia, ferrovie, poste. Le segreterie chiamano da una settimana.
>Chi ha fatto bene altrove|I mercati annuiscono. In sede qualcuno mette giù il telefono.|una imp+1.6 cet+1 pr-3 uni-3 gp.001
>Gente di casa|Il giorno dopo un giornale pubblica gli alberi genealogici.|una uni+4 cet-1.6 imp-.6 pr2
>Si divide con gli alleati|Tre a te, due a loro, uno a chi se l’è ricordato all’ultimo.|una pa+7 cet-.8 uni-1
fazioni|int|1990||=BR|Operazioni nei quartieri delle fazioni|Il governatore chiede blindati. Le scuole hanno già chiuso.
>Mandare l’esercito per tre mesi|La spiaggia è tranquilla. Due chilometri più in là si spara ancora.|pen+2 cet+1.4 rur+1 stu-2.2 pre-1.6 c.03 ris10 v4
>Inseguire i soldi, non i ragazzi|Cadono due distributori di benzina e una banca digitale.|stu+1.6 cet+1.6 lav+.8 imp-.8 c.01 v-2
garimpo|amb|1985||=BR|Cercatori d’oro nelle terre indigene|Dall’alto si vede il fiume che cambia colore.
>Bruciare le draghe|Le foto del fumo fanno il giro del mondo, quelle del mercurio meno.|stu+2.4 gio+1.4 rur-1.6 agr-1.2 ris8 c.01 v-3
>Registrare chi scava|Dodicimila licenze in un mese. Il fiume resta marrone.|rur+1.8 pre+.8 stu-2.4 gio-1 r.01 ris14 e2
scommesse|eco|2018||=BR|Scommesse in rete|C’è chi si gioca l’assegno familiare la sera stessa in cui arriva.
>Bloccare chi usa il sussidio|I siti chiedono trenta giorni per capire come si fa.|pre+1.2 pen+1.4 lav+.8 gio-1 imp-.6 r-.02 ris8 v2
>Alzare il prelievo sui siti|Le maglie delle squadre cambiano sponsor.|lav+1 cet+.8 imp-1 gio-.6 r.05 e-2
terrabr|amb|1985||=BR|Terre ai contadini accampati|Tende di plastica nera lungo la statale, da quattro anni.
>Assegnare fattorie improduttive|Il primo raccolto è di manioca. I proprietari assumono avvocati.|pre+2.2 lav+1.4 stu+1 agr-2.6 imp-1 c.03 ris12 e-5
>Comprare terreni all’asta|Costa di più e nessuno va in tribunale.|pre+1.4 rur+.8 agr-.4 c.05 e-2
farmaciabr|sal|2004||=BR|Farmacie popolari|Accanto al banco, un cartello con i farmaci che non si pagano.
>Gratis tutti i medicinali della lista|La fila comincia prima dell’apertura.|pen+2.4 pre+2.2 c.05 e-2
>Più farmacie nei comuni piccoli|In certi posti si arriva in barca.|rur+2 pre+1.2 c.03
nordcorea|dif|1953||=KR|Altoparlanti al confine|Da una parte musica pop, dall’altra versi di animali registrati.
>Spegnerli|La prima notte di silenzio, nei villaggi non dorme nessuno.|stu+1.6 rur+1.4 gio+.6 pen-1.8 v-4
>Alzare il volume|Il Nord risponde con palloni pieni di spazzatura.|pen+2 rur-1 stu-1.4 pr1 v4
lunario|sal|1980||=KR|Medici che non bastano nelle province|A Seul dieci cliniche per via. A Gangwon il reparto maternità più vicino è a novanta minuti.
>Più posti a medicina|Gli specializzandi lasciano le corsie per protesta.|rur+2.4 pen+1.6 cet+.8 un+4 dip-1.6 ris6
>Stipendi più alti a chi parte|Ne partono quaranta. Ne servivano trecento.|rur+1.4 pen+.8 dip+.8 c.03
mutuikr|eco|1998||=KR|Mutui per comprare casa a Seul|Un appartamento vale ventiquattro anni di stipendio, e la gente telefona alla banca lo stesso.
>Un tetto di seicento milioni di won|Il mercato si ferma per tre settimane.|stu+1 lav+1 cet-2 imp-1 pr-1 gp-.001 e-3
>Mutui agevolati alla prima casa|I prezzi salgono prima delle firme.|gio+2.2 cet+1.2 lav+.6 c.03 pr1
>Permessi più veloci a chi ricostruisce|Torri di quaranta piani dove c’era il mercato.|imp+2.2 cet+1.2 pre-1.6 gp.002 e3
chipkr|amb|2000||=KR|Corrente per le fabbriche di chip|Un impianto consuma come una città. I tralicci passano sopra i frutteti degli altri.
>Costruire la linea, con compensi|I sindaci firmano uno alla volta, guardando quello prima.|imp+2.4 lav+1 rur-1.6 c.03 gp.002 ris6
>Spostare le fabbriche dove c’è il vento|Honam festeggia. Gli ingegneri chiedono com’è la scuola.|rur+2.4 stu+.8 imp-1.8 c.04
serali|ist|1990||=KR|Lezioni private fino a notte|Alle dieci di sera i pulmini gialli riempiono le strade.
>Controlli e multe dopo le ventidue|Le lezioni si spostano in un appartamento al terzo piano.|stu+2 gio+1.2 lav+.8 cet-1.4 imp-.8 r.01
>Recupero gratuito a scuola|Gli insegnanti chiedono chi paga le ore in più. Le paghi tu.|lav+1.6 pre+1.6 dip-.6 c.03 e-2
cambioar|eco|1975||=AR|Il dollaro al mercato dei cambi|In via Florida c’è sempre qualcuno che sussurra: cambio, cambio.
>Lasciarlo salire|I prezzi dei frigoriferi cambiano due volte in un giorno.|imp+1.8 agr+2.4 lav-2.2 pen-1.4 pr2 gp.002 e3
>Vendere riserve per tenerlo fermo|Le vacanze in Brasile costano poco. Le riserve anche.|cet+2.2 lav+1.2 agr-2 imp-.8 c.03 pr3
>Limiti agli acquisti|Nasce un nuovo nome per un nuovo dollaro. È il nono.|lav+.8 imp-2.4 cet-2.2 agr-1.4 ris8 e-5
tariffear|amb|1990||=AR|Bollette di luce e gas|In capitale costano meno che in provincia, e in provincia lo sanno.
>Meno sussidi|La bolletta di luglio si legge due volte.|imp+1.2 r.1 lav-2.2 cet-1.8 pen-2 pr1 e4
>Sussidi solo a chi guadagna poco|Undici milioni di famiglie compilano un modulo.|pre+1.6 cet-1.8 r.04 lav-.4
fmiar|est|1983||=AR|La missione del Fondo monetario|Tre funzionari in un albergo del centro, con molte domande e poca fretta.
>Accettare gli obiettivi|Arriva un bonifico. Riparte il conto alla rovescia.|imp+2 cet+.8 lav-1.8 dip-1.8 pen-1 r.04 pr-4 e4
>Chiedere più tempo|Applausi in piazza, silenzio a Washington.|lav+2 dip+1.4 pre+1 imp-1.8 pr4 e-4
mense|lav|1985||=AR|Mense popolari|La pentola è da duecento porzioni. In fila sono trecentoquaranta.
>Cibo consegnato alle cuoche|Lenticchie, olio, latte. Le cuoche conoscono tutti per nome.|pre+2.6 lav+1.2 stu+.8 imp-.6 c.03 e-3
>Una carta alle famiglie, niente intermediari|I capi delle organizzazioni chiedono un incontro.|cet+1.6 imp+1 pre+.6 un+2 c.02 e2
trenear|inf|1950||=AR|Treni dei pendolari|Il Sarmiento parte pieno e arriva più pieno.
>Binari e freni nuovi|Sei mesi di autobus sostitutivi, poi qualcuno trova posto a sedere.|lav+2.2 pre+1.2 cet+.4 c.05
>Affidarli a un privato|Le carrozze sono pulite. Il biglietto costa il doppio.|imp+1.8 cet+.6 lav-2 pre-1.4 r.03 ris6 e4
`;
const ST={BR:['Decreto presidenziale','il Supremo Tribunale Federale'],KR:['Decreto presidenziale','il tribunale amministrativo'],AR:['Decreto presidenziale','un giudice federale'],IT:['Decreto del ministro','il tribunale amministrativo'],FR:['Decreto','il Consiglio di Stato'],DE:['Regolamento del ministero','il tribunale amministrativo'],ES:['Real decreto','il Tribunale supremo'],UK:['Regolamento del ministro','l’Alta Corte'],US:['Ordine esecutivo','un giudice federale'],CH:['Ordinanza del Consiglio federale','il Tribunale amministrativo federale'],JP:['Ordinanza del gabinetto','il tribunale distrettuale di Tokyo'],CA:['Decreto in consiglio','la Corte federale'],AU:['Regolamento del ministro','la Corte federale'],NZ:['Decreto in consiglio','l’Alta Corte'],IE:['Regolamento del ministro','l’Alta Corte'],SE:['Regolamento del governo','la Corte suprema amministrativa'],GR:['Decreto ministeriale','il Consiglio di Stato'],NL:['Regolamento del ministro','il Consiglio di Stato'],BE:['Decreto reale','il Consiglio di Stato'],LU:['Regolamento granducale','il tribunale amministrativo'],SM:['Decreto delegato','il Collegio Garante'],PL:['Regolamento del ministro','il tribunale amministrativo'],IS:['Regolamento del ministro','il tribunale distrettuale di Reykjavík']};
const st_=()=>ST[CID()]||['Decreto del governo','il tribunale amministrativo'];
const E_=s=>esc(String(s)),T_=()=>Math.floor(S.t),anno=()=>2026+Math.floor(S.t/4),num=x=>String(x).replace('.',',');
const MIN=Object.fromEntries(MINS);
function leggi(s){const o={g:{},c:0,r:0,ris:0,e:0,v:0};s.trim().split(/\s+/).forEach(w=>{if(w==='una'){o.una=1;return}if(w==='reg+'||w==='reg-'){o.reg=w==='reg+'?1:-1;return}const m=/^([a-z]+)([+-]?[\d.]+)$/.exec(w);if(!m){console.log('222 effetto '+w);return}const k=m[1],x=+m[2];if(GN[k])o.g[k]=x;else o[k]=x});return o}
const D222=[];RAW.trim().split('\n').forEach(r=>{if(r[0]==='>'){const [n,e,f]=r.slice(1).split('|');D222[D222.length-1].o.push({n,e,f:leggi(f)});return}const [id,m,da,a,cc,t,d]=r.split('|');D222.push({id,m,da:+da||0,a:+a||9999,cc,t,d,o:[]})});
const qui=x=>{const y=anno();if(y<x.da||y>x.a)return false;if(!x.cc)return true;const L=x.cc.slice(1).split(','),s=L.includes(CID());return x.cc[0]==='='?s:!s};
const G=()=>{if(!S.dec)S.dec={L:[],cd:{},n:{},q:{t:-1e9,k:0},cal:null,off:null,ai:[],an:0};return S.dec};
const MAX=3,ris3=()=>{const d=G();return d.q.t===T_()?d.q.k:0},rest=()=>Math.max(0,MAX-ris3());
const pm=()=>!!(S.gov&&S.gov.pm===S.me),ok=()=>!!(S&&S.gov&&!CO().city&&!S.over);
const comp=m=>{const t=S.gov&&S.gov.team&&S.gov.team[m];return t?t.comp:3};
const rischio=(f,m)=>S.regime&&S.regime!=='dem'?0:clamp((f.ris||0)*(1.5-.17*comp(m))/100,0,.5);
/* quanto rende: conta il ministro, e ripetere la stessa mossa o farne tante insieme rende meno */
const resa=(x)=>{const d=G();return (.58+.14*comp(x.m))*Math.pow(.65,d.n[x.id]||0)/(1+.22*ris3())};
const SCALA=.62;
function gruppi(f,k){const o={};Object.entries(f.g).forEach(([g,v])=>o[g]=+(v*SCALA*(v>0?k:1)).toFixed(2));return o}
function soci(f){if(!f.e&&!f.v&&!f.pa)return;govPartners().forEach(p=>{const q=S.P[p]&&S.P[p].pos||[0,0];const x=clamp((q[0]*(f.e||0)+q[1]*(f.v||0))/14,-3.5,2)+(f.pa||0);S.gov.psat[p]=clamp((S.gov.psat[p]==null?50:S.gov.psat[p])+x,0,100)})}
function zona(s){const R=CO().regions.filter(r=>!r.fixed),sh=computeShares(),v=r=>(sh.reg[r.id]||{})[S.me]||0;const L=R.slice().sort((a,b)=>v(a)-v(b));return (s>0?L[L.length-1]:L[0]).id}
function applica(f,m,k){const g=gruppi(f,k);satG(g);if(f.c)tempCost(f.c,4);if(f.r)tempCost(-f.r,4);if(f.un)S.unrest=clamp((typeof S.unrest==='number'?S.unrest:20)+f.un,0,100);if(f.uni)S.unity=clamp(S.unity+f.uni,0,100);if(f.ch)ch(S.me,f.ch);if(f.pr)M().prem+=f.pr;if(f.gp)M().gpot+=f.gp;if(f.us)M().ustar+=f.us;soci(f);let r=null;if(f.reg){r=zona(f.reg);camp(S.me,r,f.reg>0?.05:.08)}econDerived();return {g,r}}
function fai(id,i){const x=D222.find(z=>z.id===id),o=x&&x.o[i];if(!o||!ok()||!pm()||S.cap<1||rest()<1||!qui(x)||(G().cd[id]||-1e9)>T_())return false;
 const d=G(),k=resa(x),R=applica(o.f,x.m,k);S.cap--;if(d.q.t!==T_())d.q={t:T_(),k:0};d.q.k++;d.n[id]=(d.n[id]||0)+1;d.cd[id]=T_()+(o.f.una?8:6);
 const old=d.L.findIndex(z=>z.id===id);if(old>=0)d.L.splice(old,1);if(!o.f.una){d.L.unshift({id,i,t:T_(),a:T_()+8,g:R.g,ris:rischio(o.f,x.m)});if(d.L.length>14)d.L.length=14}
 const s=x.t+': '+o.n.toLowerCase();d.u={id,i,t:T_(),tx:o.e+(R.r?' Il primo cantiere apre in '+rname(R.r)+'.':'')};logm('Decisione del governo. '+s+'.');newsAdd('event',{t:x.t,c:o.n},1.1);return true}
/* togliere una mossa: chi ci guadagnava si arrabbia, chi ci perdeva si calma a metà */
function annulla(z,f){const o={};Object.entries(z.g).forEach(([g,v])=>o[g]=+(-v*(v>0?f:f*.6)).toFixed(2));satG(o)}
/* ---------- fatti che capitano e aspettano una firma ---------- */
const FRANE='IT GR JP NZ AL IS RO PT US'.split(' ');
function calamita(){const q=((T_()%4)+4)%4,c=CID();const L=[];if((['AU','NZ'].includes(c)?q===0:q===2)&&!['IS','FI','NO','IE','LU','UK','DK','SE'].includes(c))L.push(['incendi','Gli incendi','Si brucia da quattro giorni. Gli alberghi sono vuoti e le strade sono piene di macchine con i materassi sul tetto.']);if(q!==2)L.push(['alluvione','L’alluvione','L’acqua è arrivata al primo piano in una notte. I ragazzi spalano fango con le pale prese in prestito, gli anziani aspettano sui tetti.']);if(q===0&&!['MT','AU','NZ'].includes(c))L.push(['neve','La grande nevicata','Strade chiuse da tre giorni. Manca la corrente in duecento paesi.']);if(FRANE.includes(c))L.push(['terremoto','Il terremoto','La terra ha tremato per venti secondi. Si dorme in macchina e si contano le case che non ci sono più.']);return L[Math.floor(RNG()*L.length)]}
const COSE=[['il porto principale',1950],['la rete dei telefoni',1985],['la più grande acciaieria',1955],['un’azienda che fa chip',1985],['la seconda banca del Paese',1970],['le centrali elettriche',1990],['una marca di cibo che tutti conoscono da bambini',1960]],CHI=['Un fondo americano','Un gruppo cinese','Un fondo del Golfo','Un concorrente tedesco','Un fondo di Singapore'];
const CAL=[['Stato di emergenza e cento giorni di poteri speciali','c.07',()=>({g:{rur:2.2,lav:1.4,pen:1.2,cet:-.6},reg:.2,t:'Il commissario dorme in una palestra. Le gare si saltano, i soldi arrivano, le ricevute più tardi.'})],['Soldi ai sindaci, decidano loro','c.05',()=>({g:{rur:1.6,cet:.8,dip:.6},reg:.13,t:'Alcuni sono bravissimi. Altri chiamano te.'})],['Una visita e una promessa','',()=>({g:{rur:-1.4,lav:-.6},reg:-.06,ch:-.05,t:'Una signora ti porge una pala. Le foto girano per una settimana.'})]];
const OFF=[['Blocca la vendita',()=>({g:{lav:1.8,rur:1.2,pen:.8,imp:-2.2},pr:3,t:'Resta nazionale. Adesso qualcuno deve trovare i soldi che l’altro metteva.'})],['Sì, ma con condizioni',()=>({g:{lav:.8,imp:-.4,cet:.6},gp:.001,t:'Sede, posti di lavoro e un posto in consiglio. Firmano, con qualche smorfia.'})],['Che venda a chi vuole',()=>({g:{imp:2.2,lav:-2,rur:-1},gp:.001,pr:-2,t:'I mercati brindano. Davanti ai cancelli si legge ad alta voce il piano industriale.'})]];
function firma(k,i){const d=G();if(!pm()||S.cap<1)return;
 if(k==='cal'&&d.cal&&CAL[i]){const c=CAL[i],o=c[2]();S.cap--;satG(o.g);if(c[1])tempCost(+c[1].slice(1),4);camp(S.me,d.cal.r,o.reg);if(o.ch)ch(S.me,o.ch);d.u={k,t:T_(),tx:o.t};logm(d.cal.n+' in '+rname(d.cal.r)+'. Il governo sceglie: '+c[0].toLowerCase()+'.');d.cal=null}
 if(k==='off'&&d.off&&OFF[i]){const c=OFF[i],o=c[1]();S.cap--;satG(o.g);if(o.pr)M().prem+=o.pr;if(o.gp)M().gpot+=o.gp;d.u={k,t:T_(),tx:o.t};logm('Offerta dall’estero per '+d.off.c+': '+c[0].toLowerCase()+'.');newsAdd('event',{t:'Il governo decide su '+d.off.c,c:c[0]},1.4);d.off=null}
 econDerived()}
/* ---------- il governo degli altri ---------- */
function loro(){const d=G(),p=S.gov.pm,P=S.P[p];if(!P||p==='TEC')return;const q=P.pos||[0,0];if(RNG()>.34)return;const L=D222.filter(x=>qui(x)&&!d.ai.some(a=>a.id===x.id));if(!L.length)return;const x=L[Math.floor(RNG()*L.length)];let b=0,bv=-1e9;x.o.forEach((o,i)=>{const w=q[0]*o.f.e+q[1]*o.f.v+RNG()*12;if(w>bv){bv=w;b=i}});const o=x.o[b];
 const g=gruppi(o.f,.8);satG(g);if(o.f.c)tempCost(o.f.c,4);if(o.f.r)tempCost(-o.f.r,4);d.ai.unshift({id:x.id,i:b,t:T_(),g,p,ris:rischio(o.f,x.m)});if(d.ai.length>5)d.ai.length=5;logm('Il governo decide senza passare dal Parlamento. '+x.t+': '+o.n.toLowerCase()+'.');newsAdd('event',{t:x.t,c:o.n},.9)}
function ricorso(k){const d=G(),z=d.ai[k];if(!z||z.fatto||pm()||S.cap<1)return;S.cap--;z.fatto=1;const x=D222.find(y=>y.id===z.id),p=.1+z.ris*1.6;if(RNG()<p){annulla(z,.5);d.ai.splice(k,1);ch(S.me,.07);ch(z.p,-.1);Object.entries(z.g).forEach(([g,v])=>{if(v<0)gm(S.me,g,.035)});logm('Il tuo ricorso è accolto: '+st_()[1]+' annulla «'+x.t+'».');S.modal={kind:'msg',kick:'Ricorso',t:'Hai ragione tu',tx:cap1(st_()[1])+' annulla la decisione del governo su «'+x.t+'». Chi ci perdeva sa a chi dire grazie.'}}
 else{ch(S.me,-.02);d.msg='Il ricorso contro «'+x.t+'» è respinto.';logm(d.msg)}}
const cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
/* ---------- ogni trimestre ---------- */
function passo(){if(!ok())return;const d=G(),t=T_();
 if(pm()){d.mio=1;for(let i=d.L.length-1;i>=0;i--){const z=d.L[i],x=D222.find(y=>y.id===z.id);if(!x||z.a<=t){d.L.splice(i,1);continue}if(z.ris&&t-z.t<=4&&RNG()<z.ris/4){d.L.splice(i,1);annulla(z,.8);ch(S.me,-.06);d.an++;const s=cap1(st_()[1])+' annulla la tua decisione su «'+x.t+'»';logm(s+'.');newsAdd('event',{t:'Annullata: '+x.t,c:'Il governo deve ricominciare'},1.5);openModal({kind:'msg',kick:'Giudici',t:'Decisione annullata',tx:s+': '+x.o[z.i].n.toLowerCase()+'. Chi ci contava resta deluso. Un ministro più preparato scrive testi che reggono meglio.'})}}
  if(d.cal&&t-d.cal.t>=2){satG({rur:-2,lav:-1});camp(S.me,d.cal.r,-.12);logm(d.cal.n+' in '+rname(d.cal.r)+': chi aspettava un segno dal governo ha smesso di aspettarlo.');d.cal=null}
  if(d.off&&t-d.off.t>=2){satG({lav:-1});logm('Il tempo è scaduto: '+d.off.c+' passa di mano senza che il governo abbia detto una parola.');d.off=null}
  if(!d.cal&&RNG()<.1){const c=calamita(),R=CO().regions.filter(r=>!r.fixed);if(c&&R.length)d.cal={k:c[0],n:c[1],x:c[2],r:R[Math.floor(RNG()*R.length)].id,t}}
  if(!d.off&&RNG()<.07){const L=COSE.filter(c=>anno()>=c[1]);if(L.length&&anno()>=1960)d.off={c:L[Math.floor(RNG()*L.length)][0],h:CHI[anno()<2000?[0,3][Math.floor(RNG()*2)]:Math.floor(RNG()*CHI.length)],t}}}
 else{if(d.mio){d.mio=0;d.cal=d.off=null;const q=S.P[S.gov.pm]&&S.P[S.gov.pm].pos||[0,0],via=d.L.filter(z=>{const x=D222.find(y=>y.id===z.id),f=x&&x.o[z.i].f;return f&&q[0]*f.e+q[1]*f.v<-4});if(via.length){via.forEach(z=>annulla(z,.35));const n=via.map(z=>'«'+D222.find(y=>y.id===z.id).t+'»');logm('Il nuovo governo cancella '+(n.length>1?n.length+' tue decisioni: '+n.slice(0,3).join(', '):'la tua decisione su '+n[0])+'.')}d.L=[]}
  d.ai=d.ai.filter(z=>t-z.t<8);loro()}}
const _eq=endQuarter;endQuarter=function(){const t0=S&&S.t,r=_eq.apply(this,arguments);try{if(S&&!S.over&&S.gov&&S.t!==t0)passo()}catch(e){console.log('222',e.message)}return r};
/* ---------- la scheda ---------- */
const soldi=f=>f.c?'Costa '+num(mld(f.c))+' '+CO().cur:f.r?'Porta '+num(mld(f.r))+' '+CO().cur:'Nessun costo';
const parola=p=>p<.01?'':p<.06?'ricorso poco probabile':p<.14?'può finire davanti al giudice':'facile che un giudice la annulli';
const chip=o=>Object.entries(o).filter(x=>Math.abs(x[1])>=.15).sort((a,b)=>b[1]-a[1]).map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'}${Math.abs(v)>=1.3?(v>0?'+':'−'):''} ${E_(GN[g].name)}</span>`).join('');
const altro=f=>[f.un?(f.un<0?'piazze più calme':'piazze più tese'):'',f.pa?(f.pa>0?'alleati contenti':'alleati scontenti'):'',f.uni?(f.uni>0?'partito più unito':'malumori nel partito'):'',f.pr?(f.pr>0?'mercati nervosi':'mercati più tranquilli'):'',f.gp>0?'un po’ di crescita':''].filter(Boolean).join(', ');
const aspetta=(x)=>{const q=(G().cd[x.id]||-1e9)-T_();return q>0?q:0};
function riga(x){const ap=S.ui.dec===x.id,w=aspetta(x),z=G().L.find(y=>y.id===x.id),u=G().u&&G().u.id===x.id&&G().u.t===T_()?G().u:null;
 return `<div class="dec222 ${ap?'on':''}"><button class="dech" data-a="decopen" data-v="${x.id}" aria-expanded="${ap}"><span><b>${E_(x.t)}</b>${z?'<small class="muted">In vigore: '+E_(x.o[z.i].n.toLowerCase())+'</small>':w?'<small class="muted">Di nuovo tra '+(w===1?'un trimestre':w+' trimestri')+'</small>':''}</span><i aria-hidden="true">${ap?'⌃':'›'}</i></button>${ap?`<div class="decb"><p class="note">${E_(x.d)}</p>${u?`<p><b>${E_(x.o[u.i].n)}.</b> ${E_(u.tx)}</p>`:''}${w?'':x.o.map((o,i)=>{const k=resa(x),a=altro(o.f),r=parola(rischio(o.f,x.m));return `<div class="deco"><b>${E_(o.n)}</b><div class="row wrapr" style="gap:5px;margin:6px 0">${chip(gruppi(o.f,k))}</div><small class="muted">${[soldi(o.f),a,r].filter(Boolean).map(cap1).join(' · ')}</small><button class="btn sm pri" data-a="decfai" data-v="${x.id}:${i}" ${S.cap<1||rest()<1?'disabled':''}>Firma · 1</button></div>`}).join('')}</div>`:''}</div>`}
/* la scheda «Azioni di governo» era in Oggi: si prende da lì, intera, con quello che ci hanno aggiunto gli altri moduli */
function taglia(h,t){const i=h.indexOf('<h3>'+t+'</h3>');if(i<0)return ['',h];const a=h.lastIndexOf('<div',i);let n=0;const rx=/<div\b|<\/div>/g;rx.lastIndex=a;let m;while(m=rx.exec(h)){n+=m[0]==='</div>'?-1:1;if(!n)return [h.slice(a,rx.lastIndex),h.slice(0,a)+h.slice(rx.lastIndex)]}return ['',h]}
const _gp=govPan;
function pannello(){const h=_gp.apply(this,arguments);if(!S||S.tab!=='pan'||!ok())return h;const [c,r]=taglia(h,'Azioni di governo');if(!c)return h;
 const d=G(),i=r.indexOf('<div class="grid g2">'),b=`<div class="card"><h3>Il governo</h3><p class="note">${d.cal||d.off?'C’è una decisione che aspetta la tua firma.':rest()===MAX?'Hai tre mosse da fare questo trimestre, senza passare dal Parlamento.':rest()?'Ti restano '+(rest()===1?'una mossa':'due mosse')+' questo trimestre.':'Le mosse di questo trimestre sono finite.'}</p><button class="btn" style="margin-top:8px" data-a="tab" data-v="dec">Vai alle mosse di governo ›</button></div>`;
 return i<0?b+r:r.slice(0,i+21)+b+r.slice(i+21)}
function azioni(){const t=S.tab;S.tab='pan';try{return taglia(_gp(),'Azioni di governo')[0].replace('<h3>Azioni di governo</h3>','<h3>Guidare la squadra</h3>')}finally{S.tab=t}}
const urg=(t,tx,L,k)=>`<div class="card span" style="border-color:var(--warn)"><div class="lbl">Aspetta la tua firma</div><h3>${E_(t)}</h3><p>${E_(tx)}</p><div class="stack" style="gap:8px;margin-top:8px">${L.map((n,i)=>`<button class="btn" style="text-align:left" data-a="decurg" data-v="${k}:${i}" ${S.cap<1?'disabled':''}>${E_(n)} · 1</button>`).join('')}</div><p class="note" style="margin-top:8px">Non conta tra le tre mosse del trimestre. Se non decidi entro sei mesi, decide il tempo.</p></div>`;
function decTab(){if(!S.gov)return '<div class="card">In attesa delle consultazioni…</div>';const d=G();
 if(!pm())return altri();
 const V=D222.filter(qui),su=V.filter(x=>!aspetta(x)).map(x=>{const b=Math.max(...x.o.map(o=>Object.entries(o.f.g).reduce((a,[g,v])=>a+v*(v>0?Math.max(.2,1+(45-(S.sat[g]||50))/12):1),0)-(o.f.c||0)*(E().def>3?40:15)));return [b,x]}).sort((a,b)=>b[0]-a[0]).slice(0,3).map(x=>x[1]);
 let h='<div class="grid g2">';
 if(d.u&&d.u.k&&d.u.t===T_())h+=`<div class="card span"><p>${E_(d.u.tx)}</p></div>`;
 if(d.cal)h+=urg(d.cal.n+' in '+rname(d.cal.r),d.cal.x,CAL.map(c=>c[0]+(c[1]?' ('+num(mld(+c[1].slice(1)))+' '+CO().cur+')':'')),'cal');
 if(d.off)h+=urg('Vogliono comprare '+d.off.c,d.off.h+' offre un prezzo alto per '+d.off.c+'. Il governo può dire di no, se trova le parole giuste.',OFF.map(c=>c[0]),'off');
 h+=`<div class="card span"><div class="row sp"><h3>Mosse senza Parlamento</h3><b class="mono">${ris3()}/${MAX}</b></div><p class="note">${E_(st_()[0])}, nomine, ordini agli uffici: firmi e vale subito. Rende meno di una legge, dura due anni e chi viene dopo può cancellarla.</p>${(()=>{const s=su.filter(x=>x.id!==S.ui.dec||S.ui.decs);return s.length&&rest()?'<div class="lbl" style="margin-top:10px">Da valutare adesso</div>'+su.map(x=>S.ui.decm===x.m&&S.ui.dec===x.id&&!S.ui.decs?'':`<button class="btn sm" style="margin:6px 6px 0 0" data-a="decvai" data-v="${x.id}">${E_(x.t)}</button>`).join(''):''})()}</div>`;
 h+=`<div class="card span"><h3>Per ministero</h3>${MINS.map(([k,n])=>{const L=V.filter(x=>x.m===k).sort((a,b)=>a.t.localeCompare(b.t,'it'));if(!L.length)return '';const ap=S.ui.decm===k,m=S.gov.team&&S.gov.team[k],f=L.filter(x=>!aspetta(x)).length;return `<div class="decm"><button class="dech" data-a="decmin" data-v="${k}" aria-expanded="${ap}"><span><b>${E_(n)}</b><small class="muted">${m?E_(m.nm)+' · competenza '+m.comp+'/5 · ':''}${f?f+(f===1?' mossa':' mosse'):'niente per ora'}</small></span><i aria-hidden="true">${ap?'⌃':'›'}</i></button>${ap?'<div class="decl">'+L.map(riga).join('')+'</div>':''}</div>`}).join('')}</div>`;
 h+=azioni();
 if(d.L.length)h+=`<div class="card"><h3>In vigore (${d.L.length})</h3>${d.L.map((z,i)=>{const x=D222.find(y=>y.id===z.id);return x?`<div class="row sp" style="gap:8px;padding:8px 0;border-bottom:1px solid var(--line)"><span style="min-width:0"><b>${E_(x.t)}</b><br><small class="muted">${E_(x.o[z.i].n)} · fino a ${seasonLabel(z.a).toLowerCase()}</small></span><button class="btn sm" data-a="decvia" data-v="${i}" ${S.cap<1?'disabled':''}>Ritira · 1</button></div>`:''}).join('')}</div>`;
 return h+'</div>'}
function altri(){const d=G(),L=d.ai;let h=`<div class="card span"><h3>Le decisioni del governo</h3><p class="note">Il governo può decidere anche senza il Parlamento. Se una decisione è scritta male, puoi portarla davanti ai giudici: ${E_(st_()[1])} può annullarla.</p>${d.msg?`<p class="note wa">${E_(d.msg)}</p>`:''}`;
 h+=L.length?L.map((z,i)=>{const x=D222.find(y=>y.id===z.id);if(!x)return '';return `<div class="deco"><b>${E_(x.t)}</b><br><small class="muted">${E_(x.o[z.i].n)} · ${seasonLabel(z.t).toLowerCase()}</small><div class="row wrapr" style="gap:5px;margin:6px 0">${chip(z.g)}</div>${z.fatto?'<small class="muted">Ricorso già respinto</small>':`<button class="btn sm" data-a="decric" data-v="${i}" ${S.cap<1?'disabled':''}>Fai ricorso · 1</button> <small class="muted">${z.ris<.02?'quasi nessuna speranza':z.ris<.1?'poche speranze':'buone speranze'}</small>`}</div>`}).join(''):'<p style="margin-top:8px">Per ora niente da segnalare.</p>';return '<div class="grid g2">'+h+'</div></div>'}
govPan=function(){if(S&&S.tab==='dec'&&ok())return decTab();return pannello.apply(this,arguments)};
/* la scheda c'è anche all'opposizione */
const _tb=tabs;tabs=function(L){try{if(ok()&&Array.isArray(L)&&L.some(t=>t[0]==='pan')&&!L.some(t=>t[0]==='dec')){L=L.slice();L.splice(1,0,['dec',pm()?'Mosse'+(G().cal||G().off?' (1)':''):'Decisioni'])}}catch(e){}return _tb.call(this,L)};
const _ra=renderAI;renderAI=function(){if(S&&(S.tab==='dec'||S.tab==='min')&&ok()&&!pm()){const h=_ra.apply(this,arguments);if(typeof h!=='string')return h;const i=h.indexOf('class="subtabs"'),j=h.indexOf('class="tabs'),k=i>=0?i:j,a=h.indexOf('</div>',k),dk=h.lastIndexOf('<div class="dock">');return a<0?h:h.slice(0,a+6)+(S.tab==='min'?minTab():altri())+(dk>a?h.slice(dk):'')}return _ra.apply(this,arguments)};
const _td=todoItems;todoItems=function(){const o=_td.apply(this,arguments);try{if(ok()&&pm()){const d=G();if(d.off)o.unshift(['','Vogliono comprare '+d.off.c+': il governo può dire la sua.','dec','Decidi']);if(d.cal)o.unshift(['dn',d.cal.n+' in '+rname(d.cal.r)+': si aspetta una decisione.','dec','Decidi'])}}catch(e){}return o};
const _act=act;act=function(a,v){if(!/^dec/.test(a)||!S||!S.gov)return _act.apply(this,arguments);S.ui=S.ui||{};const [x,y]=String(v||'').split(':');
 if(a==='decmin'){S.ui.decm=S.ui.decm===x?null:x;S.ui.dec=null}
 else if(a==='decopen')S.ui.dec=S.ui.dec===x?null:x;
 else if(a==='decvai'){const z=D222.find(q=>q.id===x);if(z){S.ui.decm=z.m;S.ui.dec=x}render();try{const e=document.querySelector('[data-a="decopen"][data-v="'+x+'"]');if(e&&e.scrollIntoView)e.scrollIntoView({block:'start'})}catch(e){}return}
 else if(a==='decfai')fai(x,+y);else if(a==='decurg')firma(x,+y);else if(a==='decric')ricorso(+x);
 else if(a==='decvia'){const z=G().L[+x];if(z&&pm()&&S.cap>=1){S.cap--;annulla(z,.6);G().L.splice(+x,1);logm('Il governo ritira la decisione su «'+(D222.find(q=>q.id===z.id)||{}).t+'».')}}
 else return _act.apply(this,arguments);render()};
if(typeof document!=='undefined'&&!document.getElementById('st222')){const s=document.createElement('style');s.id='st222';s.textContent=`@media(max-width:350px){.gtabs .tab{font-size:9.5px;padding-left:1px;padding-right:1px}}.dech{display:flex;width:100%;align-items:center;justify-content:space-between;gap:10px;background:none;border:0;border-bottom:1px solid var(--line);color:inherit;font:inherit;text-align:left;padding:11px 0;min-height:48px;cursor:pointer}.dech span{min-width:0}.dech small{display:block;margin-top:2px}.dech i{font-style:normal;font-size:20px;color:var(--muted)}.decl{padding-left:12px;border-left:3px solid var(--accent);margin:4px 0 10px}.decb{padding:8px 0 4px}.deco{border:1px solid var(--line);border-radius:10px;padding:10px;margin-top:8px}.deco .btn{display:block;margin-top:8px}`;document.head.appendChild(s)}
window.GOV222={D:D222,qui,fai,G,passo,decTab,altri,ricorso,firma,MAX,rest,resa,rischio,CAL,OFF,calamita};
GUIDE131.push(()=>[['Mosse di governo','Se guidi il governo, nella scheda Governo trovi le decisioni che non passano dal Parlamento: accise, flussi, liste d’attesa, nomine, cantieri. Ne firmi fino a tre a trimestre, un punto di capitale ciascuna. Rendono meno di una legge e durano due anni. Conta il ministro: se è preparato la mossa rende di più e un giudice la annulla meno facilmente. Ripetere la stessa mossa serve sempre meno. Un’emergenza o una vendita all’estero non contano tra le tre. Se sei all’opposizione, nella stessa scheda vedi che cosa decide il governo e puoi fare ricorso.']]);
})();
