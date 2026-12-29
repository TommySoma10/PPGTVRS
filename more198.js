/* ===== v182: la storia lunga — Svezia, 1948–oggi =====
   Risultati elettorali: tabelle di Wikipedia (en) e date dei leader da Wikidata, lette il 28/12/2026; dettagli d'epoca in parte a memoria. Nomi e volti di fantasia; quelli veri nell'Excel («SELUNGA» e capitoli). PIL, prezzi e debito sono stime. */
(function(){
const A=SAGA171,f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const legge=(da,a)=>()=>{if(da.includes(S.elaw)){S.elaw=a;S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS[a].name.toLowerCase()+'.')}};
const FATTI=[
 f('se_legge52',1952,0,'colpo','Uno virgola quattro','Con la vecchia legge i seggi vanno a chi è già grande, e i piccoli si salvano solo presentandosi insieme. Si cambia divisore: il primo seggio si paga uno virgola quattro invece di uno. Nessuno in piazza ne parla. In Parlamento non si parla d’altro.',{piano:1,se:()=>S.elaw==='se48',non:'',fino:20,f:legge(['se48'],'se52')}),
 f('se_c57',1957,3,'cambia','I contadini diventano il centro','Ogni anno chiudono migliaia di fattorie, e il partito che le rappresenta perde iscritti insieme alle mucche. Il congresso sceglie una parola più larga: «centro». Qualcuno chiede centro di che cosa. Gli rispondono: di tutto.',{p:'C',n:'C',ref:'SE2018:C',o:{leader:'Gunnar Hedberg',fam:'Centro agrario',pos:[1,2,2]},capo:0}),
 f('se_kd',1964,0,'nasce','Un pastore e l’ora di religione','Il ministero ha tolto ore di religione al liceo e in due milioni hanno firmato contro. Il pastore pentecostale più famoso del Paese, ottant’anni, che di figli ne ha otto e di chiese una enorme, fonda un partito. Per ventisette anni prenderà voti e nessun seggio.',{n:'KD',ref:'SE2018:KD',o:{name:'Kristna Samlingen',leader:'Birger Ekstrand',fam:'Chiese libere',pos:[0,8,1]},da:{L:.04,M:.03,C:.03},v:1.8}),
 f('se_v67',1967,1,'cambia','Comunisti, ma prima di tutto a sinistra','Il nuovo segretario legge libri francesi e non va volentieri a Mosca. Al partito fa aggiungere una parola davanti: «sinistra». Quella dietro, «comunisti», resta ancora per ventitré anni, per non svegliare i vecchi.',{p:'V',n:'V',o:{name:'Vänsterfronten – Kommunisterna',leader:'Carl-Henrik Hermelin',fam:'Eurocomunisti',pos:[-9,-4,1]},capo:0}),
 f('se_m69',1969,0,'cambia','La destra non si chiama più destra','Alle ultime elezioni la parola «destra» è costata voti anche a destra. Si propone «moderati». Un vecchio barone vota contro: dice che moderato non lo è mai stato. Passa lo stesso, con moderazione.',{p:'M',n:'M',ref:'SE2018:M',o:{leader:'Yngve Holmgren',fam:'Conservatori moderati',pos:[6,4,-1]},capo:0}),
 f('se_camera',1969,1,'colpo','Una Camera sola, trecentocinquanta sedie','Il Senato, eletto dai consigli provinciali con anni di ritardo, teneva in piedi i governi anche quando gli elettori avevano cambiato idea. Dal 1970 la Camera è una sola, si vota ogni tre anni e chi resta sotto il quattro per cento resta fuori. Il numero dei seggi è pari. Nessuno ci trova niente di strano.',{piano:1,se:()=>S.elaw==='se52'||S.elaw==='se48',non:'',fino:20,f:legge(['se48','se52'],'se4')}),
 f('se_mp',1981,2,'nasce','Quelli che hanno perso il referendum','Un anno e mezzo fa il Paese ha votato sul nucleare: tre schede, nessuna diceva «no» e basta. Chi voleva il no ha capito che i partiti non bastavano. Un deputato liberale uscito dal suo partito ne fonda uno senza capo: al posto del segretario, due portavoce, un uomo e una donna.',{n:'MP',ref:'SE2018:MP',o:{leader:'Per Garborn',fam:'Verdi',pos:[-3,-8,-1]},da:{C:.05,V:.05,L:.04,S:.01},v:1.6}),
 f('se_sd',1988,0,'nasce','Una sera di febbraio a Stoccolma','Una ventina di persone, qualcuna con un passato nei movimenti neonazisti, fonda un partito nazionalista. I giornali non mandano nessuno. Prenderà mille voti. Trent’anni dopo ne prenderà un milione e trecentomila, e i fondatori non saranno invitati alla festa.',{n:'SD',ref:'SE2018:SD',o:{leader:'Anders Klarholm',fam:'Nazionalisti',pos:[3,9,9]},da:{M:.002},v:.1}),
 f('se_v90',1990,1,'cambia','Una parola di meno','Il Muro è caduto da sei mesi. Il congresso discute tutta la notte se togliere «comunisti» dal nome. All’alba lo toglie, per pochi voti. Le tessere vecchie restano valide: basta non leggere la seconda riga.',{p:'V',n:'V',ref:'SE2018:V',o:{leader:'Lars Wernberg',fam:'Sinistra socialista',pos:[-8,-6,1]},capo:0}),
 f('se_nyd',1991,0,'nasce','Un conte e un padrone di giostre','Si sono conosciuti in aeroporto. Uno è conte e dirige case discografiche, l’altro possiede un luna park. Ai comizi impilano casse di birra per spiegare l’economia. Vogliono meno tasse, meno burocrazia, meno stranieri e alcolici più a buon mercato. Il partito ha nove mesi: entra in Parlamento.',{n:'NYD',o:{name:'Nya Folkviljan',leader:'Ian Wachtberg',fam:'Protesta contro le tasse',color:'#e8a800',pos:[7,3,6],sg:'NF'},da:{M:.08,S:.07,C:.06,L:.07},v:6.2}),
 f('se_nydfine',2000,0,'muore','Le casse di birra sono finite','Il conte se n’è andato dopo tre anni, il padrone delle giostre è tornato alle giostre. Il partito ha cambiato cinque capi e fatto causa a tre. Fallisce in tribunale, per debiti.',{p:'NYD',verso:{SD:.3,M:.3,S:.2},piano:1}),
 f('se_sd05',2005,1,'cambia','Via la fiaccola, ecco un fiore','Quattro studenti di Lund hanno preso il partito. Il capo ha ventisei anni, la giacca e il computer portatile. La fiaccola nel simbolo viene sostituita da un fiorellino azzurro, e chi arriva alle riunioni in divisa viene accompagnato alla porta.',{p:'SD',n:'SD',ref:'SE2018:SD',o:{leader:'Jimmy Ahlström',fam:'Destra nazionalista',pos:[1,8,8]},capo:0,piano:1}),
 f('se_l15',2015,3,'cambia','Liberali e basta','Per ottant’anni nel nome c’è stata la parola «popolo». Il popolo, negli ultimi tempi, era il cinque per cento. Il congresso la toglie: resta «liberali». Il popolo non fa ricorso.',{p:'L',n:'L',ref:'SE2018:L',piano:1,capo:0})];
const EV=A.leggi('sgse',`@1949|0|est|Tre re e nessun patto|Il ministro degli Esteri ha proposto a Norvegia e Danimarca un’alleanza solo nordica, armata e neutrale. I norvegesi vogliono gli americani. I danesi vogliono quello che vogliono i norvegesi, ma lo dicono più piano. A primavera si firma a Washington, con o senza di voi.|001
-Restare neutrali, e armarsi sul serio|4|cost+.15 us-1|cet+4 lav+3 stu+1|Diventate la quarta aviazione del mondo. Neutrali, con mille aerei puntati tutti nella stessa direzione.
-Trattare in segreto con gli occidentali|0|us+3 ru-1|cet+1 imp+2|Le piste vengono allungate quanto basta agli aerei americani. Lo si saprà ufficialmente nel 1994.
-Firmare a Washington anche noi|-5|us+6 ru-6|imp+3 lav-4 cet-4 stu-4|Mosca sposta divisioni sul confine finlandese. Helsinki vi manda un telegramma cortesissimo e disperato.
@1951|0|eco|Prezzi di Corea|La guerra è dall’altra parte del mondo, ma la carta e il legno li vendete voi: il prezzo della cellulosa è triplicato. I boscaioli chiedono aumenti, i salumieri li fanno senza chiedere. In un anno i prezzi salgono di un sesto.|021
-Tassare gli extraprofitti dei boschi|2|rev+.25 shock-.05|lav+4 imp-4 rur-2|La tassa finisce in un conto bloccato. Quando il prezzo crolla, i proprietari scoprono di avere un risparmio.
-Tenere i prezzi per decreto|1|shock+.05|lav+2 pen+2 imp-3|Il caffè costa pochissimo. Per trovarlo bisogna conoscere qualcuno, come in guerra.
-Lasciare che passi|-2|shock+.1|imp+3 lav-4 pen-3|Passa, e porta con sé un sesto della pensione della zia.
@1952|2|sic|L’aereo che non torna|A giugno un vostro aereo con otto uomini è scomparso sul Baltico. Il governo dice: volo di addestramento. Tre giorni dopo i sovietici ne abbattono un altro, che cercava il primo. Alle famiglie avete raccontato una mezza verità: l’aereo ascoltava le radio russe per conto degli americani.|102
-Protestare con Mosca e tacere sul resto|1|ru-4|cet+3 lav+2 stu-1|Il relitto lo trovano nel 2003, a centoventisei metri, con i buchi dei proiettili. Le vedove hanno ottant’anni.
-Dire tutto alle famiglie|1|dem+.2 us-2|cet+2 stu+3 pen+1|Il servizio segreto non vi parla più. Una vedova, l’unica che scrive, scrive grazie.
-Chiedere protezione agli americani|-2|us+4 ru-5|imp+2 stu-4 lav-2|Promessa verbale, una stretta di mano. Quando cambia il presidente, la mano è un’altra.
@1955|0|soc|Il medico gratis e la vodka libera|Il primo gennaio parte l’assicurazione malattia per tutti. In autunno finisce il libretto degli alcolici: da quarant’anni ognuno aveva una razione, timbrata, decisa da un funzionario che chiedeva informazioni ai vicini. Le donne ne avevano metà, o niente.|010
-Assicurazione per tutti e libretto abolito|4|cost+.4|lav+6 pen+4 cet+3|Il primo ottobre gli arresti per ubriachezza raddoppiano. Il secondo calano: avevano finito i soldi.
-Abolire il libretto, ma alzare la tassa sulla vodka|1|rev+.3|cet+1 lav-2|La vodka resta di Stato, in negozi senza vetrina che chiudono il sabato a pranzo. Funziona ancora così.
-Rimandare l’assicurazione|-3|cost-.05|imp+3 lav-5 pen-4|I medici applaudono. I malati, che sono di più, no.
@1957|3|soc|Tre schede sulla pensione|Chi lavora in ufficio ha una pensione, chi lavora in fabbrica ha quella minima. Un referendum propone tre soluzioni: obbligatoria per tutti, volontaria, oppure privata. Le tre schede prendono quasi gli stessi voti e ognuno dichiara di avere vinto.|012
-Obbligatoria, con fondi pubblici|5|cost+.3 rev+.4|lav+7 pen+4 imp-5 cet-1|In Aula passa per un voto: un operaio liberale, davanti a tutti, si astiene. I fondi costruiranno un milione di case.
-Volontaria, con un aiuto dello Stato|1|cost+.12|cet+3 rur+3 lav-3|La scelgono quelli che non ne avevano bisogno.
-Lasciar fare ai contratti|-3||imp+5 lav-6|Gli impiegati la ottengono in un pomeriggio. Gli operai in undici anni.
@1959|1|sic|Un’atomica tutta nostra|Da dieci anni, in un sotterraneo vicino a Stoccolma, la ricerca sulla difesa somiglia molto alla ricerca sull’attacco. I generali dicono che per fare la bomba bastano sei anni. Le donne socialdemocratiche, compatte, dicono che bastano anche per perdere le elezioni.|212
-Fermare tutto e firmare i trattati|3|un+4 cost-.05|stu+5 cet+2 imp-1|Il più bravo dei fisici si mette a studiare le comete. Al tavolo del disarmo manderete per anni una vostra signora, e le daranno il Nobel.
-Fare la bomba|-3|cost+.3 un-4 us-2|imp+2 stu-7 lav-3|Il plutonio c’è, i soldi no: o la bomba o gli aerei. L’aviazione vota contro la bomba.
-Studiare ancora, senza decidere|1|cost+.06|cet+2|Si chiama «libertà d’azione». Dura sette anni, il tempo di non averne più bisogno.
@1963|3|scan|Il colonnello con due stipendi|Un colonnello dell’aeronautica, ex addetto militare a Washington, dava ai sovietici da quindici anni i piani della difesa. L’ha scoperto la donna delle pulizie, che ha trovato i rullini in soffitta. Il ministro della Difesa sapeva dei sospetti e non aveva avvisato il governo.|011
-Ergastolo e inchiesta sul ministro|1|dem+.15 ru-3|cet+3 lav+1|Il ministro resta, per un voto. La donna delle pulizie riceve una ricompensa e un indirizzo segreto.
-Rifare da capo tutta la difesa|2|cost+.12|cet+4 imp+2|Nuove basi dentro le montagne, nuovi codici, nuove serrature. La soffitta non era prevista.
-Dire che non ha venduto niente d’importante|-4||cet-4 imp-3 stu-2|Aveva venduto tutto. Lo racconta lui, al processo, con orgoglio.
@1965|1|eco|Un milione di appartamenti|A Stoccolma si aspetta una casa per dieci anni; ci sono coppie che si sono messe in lista da fidanzate e hanno avuto le chiavi da divorziate. Il piano è costruirne un milione in dieci anni, in un Paese che ha otto milioni di abitanti.|102
-Costruirle tutte, in serie|5|cost+.45 gp+.07|lav+6 gio+5 imp+2|Un milione e seimila, in tempo. Grandi, luminose, tutte uguali e lontane da tutto. Tra trent’anni se ne discuterà ogni sera in televisione.
-Metà, ma vicino al centro|1|cost+.25 gp+.03|cet+3 lav+2 gio+1|Belle. La lista d’attesa si accorcia di due anni su dieci.
-Liberare gli affitti e lasciar costruire|-1|gp+.03|imp+5 lav-4 gio-3|I cantieri aprono. Gli affitti pure.
@1967|2|soc|Il giorno della destra|In un referendum l’ottantatré per cento aveva detto no. Ma i vicini guidano a destra, e da voi il volante è già dal lato sbagliato. La notte del tre settembre, alle cinque del mattino, tutte le automobili si fermano, attraversano piano la strada e ripartono dall’altra parte.|111
-Farlo, con una campagna gigantesca|3|cost+.12|cet+3 imp+2 gio+2|Una canzone, un logo anche sulle mutande e sui cartoni del latte. Quel lunedì gli incidenti calano: tutti guidano come zie.
-Farlo a mano a mano, prima i camion|-6||cet-5 imp-4|Lo suggerisce un lettore per scherzo. Qualcuno al ministero non lo capisce.
-Rispettare il referendum|0|dem+.1|rur+2 imp-2|Alla frontiera norvegese un incrocio a forma di otto diventa un’attrazione turistica.
@1968|1|est|Un ministro con la fiaccola|Il giovane ministro dell’Istruzione ha sfilato di sera contro la guerra in Vietnam. Accanto a lui, con la fiaccola in mano, c’era l’ambasciatore del Vietnam del Nord. La foto è su tutti i giornali del mondo. L’ambasciatore americano fa le valigie.|012
-Difenderlo in pubblico|2|us-6 un+2|stu+7 gio+5 imp-4 cet-1|A Washington vi cancellano dagli inviti. Lui, l’anno dopo, ha il vostro posto.
-Critichiamo la guerra, ma senza fiaccole|2|us-2|cet+3 stu+1|Un compromesso alla svedese: si marcia sul marciapiede.
-Chiedere scusa agli americani|-4|us+4|stu-7 gio-5 imp+3|L’ambasciatore disfa le valigie. Gli studenti occupano il loro stesso circolo.
@1969|3|soc|Minatori senza sindacato|A Kiruna cinquemila minatori sono in sciopero contro la miniera, che è dello Stato, e contro il sindacato, che è del partito. Hanno eletto un comitato loro. A Natale arrivano pacchi da tutto il Paese. Un cantautore ha già scritto la canzone.|102
-Dare ragione ai minatori|2|cost+.06|lav+6 rur+3 imp-3|Aumenti, mense nuove, un capo del personale nuovo. Il sindacato incassa e ringrazia a denti stretti.
-Sostenere il sindacato|-2||lav-4 imp+1 stu-3|Dopo cinquantasette giorni tornano giù. La canzone invece resta su, per anni, in classifica.
-È una miniera, non una causa: fermezza|-4|gp-.02|lav-7 imp+4 stu-4|Il ferro resta sottoterra tutto l’inverno. Anche i vostri voti, a nord.
@1973|2|sic|Sei giorni in banca|Un rapinatore con la parrucca si è chiuso nel caveau di una banca in Norrmalmstorg con quattro impiegati. Dopo sei giorni gli ostaggi si fidano più di lui che della polizia. Una di loro vi ha telefonato: vi chiede di lasciarli uscire tutti insieme. Mancano tre settimane al voto.|010
-Aspettare, e poi il gas|3||cet+4 lav+2|Nessun morto. All’uscita gli ostaggi abbracciano i rapinatori. Uno psichiatra inventa una parola con il nome della vostra città.
-Dare loro l’auto e lasciarli andare|-4||cet-5 imp-3 stu+1|Li ritrovano dopo due ore: avevano finito la benzina.
-Assalto subito|-3|dem-.1|cet-1 stu-4|Un agente perde due dita. La trattativa ricomincia da capo, con nervi peggiori.
@1973|3|gov|Centosettantacinque a centosettantacinque|I seggi erano trecentocinquanta, un numero pari, e gli elettori se ne sono accorti: metà esatta per parte. Quando un voto finisce alla pari si apre un’urna di legno e si estrae un foglietto. Il Paese, per tre anni, sarà governato anche da una scatola.|111
-Accordi larghi, e l’urna solo per le cose piccole|3|dem+.15|cet+4 imp+1|Si vota alla pari centocinquantasei volte. Dalla scatola escono, più o meno, metà dei sì e metà dei no.
-Fidarsi della fortuna|0||lav+2 imp-1|Vincete settantuno estrazioni. Un matematico vi scrive che era prevedibile.
-Elezioni subito|-2||cet-3|Gli elettori hanno appena votato e lo fanno notare. L’urna di legno resta lucida e pronta.
@1976|0|scan|Centodue per cento|La scrittrice per bambini più amata del Paese ha fatto i conti: con le nuove regole paga di tasse il centodue per cento di quello che guadagna. Invece di protestare ha scritto una favola, e un giornale l’ha messa in prima pagina. Il ministro delle Finanze ha risposto che lei sa raccontare storie, ma non fare i conti.|020
-Darle ragione e cambiare la legge|3|rev-.12|cet+6 imp+4 pen+2|I conti li aveva fatti giusti: lo ammette anche il ministro, che sbagliava lui. La favola la leggono pure i nipoti.
-Difendere il principio: chi ha di più, paga|-4||lav+2 cet-6 imp-5|In marzo arrestano anche, in pieno teatro e per tasse, il regista più famoso del mondo. Era innocente, e se ne va a Monaco.
-Un tetto all’ottantacinque per cento|1|rev-.05|cet+3 lav-1|L’ottantacinque per cento sembra una vittoria. È il Paese a essere così.
@1978|3|gov|Un governo che cade sull’uranio|Dopo quarantaquattro anni i socialdemocratici sono all’opposizione. Il primo ministro è un allevatore di pecore che ha giurato: niente nuovi reattori. I suoi alleati vogliono accenderne due già pronti. Lui la notte non dorme, e di giorno si vede.|102
-Trivellare la roccia finché non si è sicuri|0|cost+.03|stu+4 rur+3 imp-2|I geologi dicono che la roccia tiene centomila anni. Il governo ne tiene due.
-Accendere i reattori|-1|gp+.04|imp+5 lav+2 stu-5 rur-4|La corrente costa poco. Le promesse, di più.
-Decida un referendum|2|dem+.15|stu+2 cet+3|Nel 1980 si vota su tre schede: sì, sì ma poi basta, no. Vince «sì, ma poi basta». Il poi dura quarant’anni.
@1981|3|sic|Uno scafo sugli scogli|Un pescatore ha trovato un sottomarino sovietico incagliato davanti alla base navale di Karlskrona, in piena zona militare. Il comandante dice che si è rotta la bussola. I fisici, avvicinandosi con un barchino, sentono uranio: a bordo ci sono, con ogni probabilità, armi atomiche.|212
-Interrogarlo, e difendere il confine|5|ru-5 us+2|cet+6 imp+3 pen+2|Una notte arrivano segnali di navi russe: «tenete il confine». Erano due mercantili tedeschi. Dopo undici giorni lo trainate fuori.
-Trainarlo via subito, con discrezione|-4|ru+2|cet-5 stu-2|I turisti lo avevano già fotografato. Qualcuno vendeva salsicce.
-Rendere pubbliche le misure sull’uranio|3|ru-6 dem+.1|cet+4 stu+4|Il nome popolare della classe era «whiskey». I titolisti di tutto il mondo ringraziano.
@1982|3|eco|Sedici per cento in un venerdì|La siderurgia e i cantieri sono dello Stato, perché nessun altro li voleva. Il deficit è il tredici per cento del prodotto. Il nuovo ministro delle Finanze propone di svalutare la corona in un colpo solo, il primo giorno di governo. I vicini nordici sono furiosi già da ieri.|121
-Svalutare del sedici per cento|2|gp+.1 shock+.15|imp+6 lav-2 pen-3|Le fabbriche ripartono, i norvegesi vengono a fare la spesa da voi. Per otto anni nessuno chiede che cosa succede quando finisce.
-Tagliare la spesa, pian piano|-1|cost-.3 gp+.02|imp+3 lav-4 pen-3|La chiamate «terza via». Una via, per ora, piena di buche.
-Fondi dei lavoratori: gli utili comprano azioni|-3|rev+.1 gp-.02|lav+4 imp-8|Settantacinquemila persone in giacca e cravatta marciano a Stoccolma. Non avevano mai marciato: tengono i cartelli al contrario.
@1986|0|sic|Venerdì sera in Sveavägen|Il primo ministro era andato al cinema con la moglie e aveva dato la serata libera alla scorta. Alle undici e ventuno, all’angolo con una scala, un uomo gli ha sparato alle spalle. Il Paese si è svegliato sabato mattina con la radio che trasmetteva musica triste.|111
-Un’inchiesta affidata alla magistratura, senza fretta|3|dem+.15|cet+4 lav+4 stu+3|Dura trentaquattro anni e riempie duecentocinquanta metri di scaffali. Nel 2020 indicano un grafico pubblicitario, morto da vent’anni.
-La guida il capo della polizia di Stoccolma|-3||cet-3 stu-3|Per un anno cerca nella direzione sbagliata. Due proiettili li trovano i passanti.
-Scorta per tutti e palazzi chiusi|-1|cost+.03 dem-.1|cet+1 stu-3|I ministri smettono di prendere la metropolitana. È da allora che il Paese si chiede quando è diventato un Paese come gli altri.
@1988|1|amb|Foche sulla spiaggia|Migliaia di foche morte sulle coste dell’ovest e una distesa di alghe gialle lunga quanto la Danimarca. Mancano tre mesi al voto, il tempo è bellissimo, le spiagge sono vuote. I verdi non hanno mai avuto un seggio.|111
-Tassare fosfati, zolfo e benzina|3|rev+.15|stu+6 gio+4 rur-3 imp-2|I verdi entrano in Parlamento lo stesso: primo partito nuovo in settant’anni.
-Un vertice sul mare con i Paesi vicini|1|eu+2|stu+2 cet+2|Un comunicato di undici pagine, in sette lingue. Era un virus, si scopre in autunno.
-Aspettare le analisi|-3||stu-5 gio-3 rur+1|Arrivano la settimana dopo le elezioni. Erano molto accurate.
@1990|3|est|L’Europa in una nota a piè di pagina|Da quarant’anni si ripete che la neutralità vieta l’Europa. Un venerdì di ottobre, dentro un pacchetto di tagli, a pagina quattro, il governo scrive che la Svezia vuole entrare nella Comunità. Se ne accorgono prima i mercati, poi i ministri.|021
-Chiedere l’ingresso e poi un referendum|2|eu+5 gp+.03|imp+5 cet+3 rur-2 stu-1|Nel 1994 vince il sì, con il cinquantadue per cento. Il tabacco da mettere sotto il labbro resta legale: era la condizione vera.
-Solo il mercato comune, non l’unione|1|eu+2 gp+.02|imp+2 lav+1 rur+1|Applicate tutte le regole senza votarne nessuna. I norvegesi giurano che si può vivere anche così.
-Restare fuori|-1|eu-3|stu+3 rur+3 imp-5|Un grande costruttore di camion apre un ufficio a Bruxelles, «per ogni evenienza».
@1992|2|eco|Cinquecento per cento|La corona è agganciata all’Europa e gli speculatori scommettono che si stacca. Il sedici settembre la banca centrale porta il tasso al cinquecento per cento. Al telefono, i giornalisti chiedono se è un errore di stampa. Le banche, intanto, hanno in pancia tutti i centri commerciali invenduti del decennio.|010
-Lasciarla andare: la corona fluttui|-2|shock-.15 gp+.06|imp+3 cet-3|A novembre. Perde un quinto in un mese. Poi, piano, le esportazioni tirano fuori il Paese dal buco.
-Un patto con l’opposizione, lacrime e tagli|1|cost-.5 shock+.1|cet+2 pen-4 lav-3 imp+3|I capi dei partiti che non si parlavano si trovano ogni sera. Il cinquecento per cento, però, dura quattro giorni.
-Una banca dello Stato per i crediti marci|2|debt+3 shock-.2|imp+3 cet+2 lav+1|Azionisti a zero, depositi salvi. Nel 2008 da Washington telefonano per farsi spiegare come avevate fatto.
@1994|2|sic|Una nave per Stoccolma|Il traghetto da Tallinn è affondato di notte in mezzo al Baltico, in meno di un’ora, con il portellone di prua strappato dalle onde. Ottocentocinquantadue morti, cinquecentouno sono vostri. C’erano una gita di pensionati e una di impiegati della polizia. Avete vinto le elezioni nove giorni fa.|100
-Recuperare i corpi, a ogni costo|1|cost+.05|cet+3 pen+3|Promesso, poi giudicato impossibile. Le famiglie non dimenticano né l’una né l’altra cosa.
-Dichiararlo un cimitero, vietato immergersi|-1||cet-1 pen-2|Si comincia a coprirlo di cemento, poi si smette. Ventisei anni dopo un robot trova un buco nello scafo, e si ricomincia.
-Portelloni ispezionati su ogni traghetto|3|cost+.02|cet+3 lav+2|Ne trovano uno su due da riparare. Nessuno ringrazia per una nave che non è affondata.
@1996|0|scan|Una tavoletta di cioccolato|La vicepremier, quasi sicura di prendere il vostro posto, ha usato la carta di credito del governo per spese private: un’auto a noleggio, pannolini, due cioccolate svizzere. Aveva restituito tutto. Il ministro delle Finanze dice che lui non vuole il posto. Lo dice molto spesso.|012
-Le regole valgono per tutti: si dimetta|2|dem+.1|cet+4 pen+2 lav+1|Lei sparisce per dieci anni, poi torna e prende il partito. Il ministro che non voleva il posto lo tiene per dieci anni.
-Difenderla: ha restituito tutto|-3||cet-4 imp-2 gio+1|Trovano anche le multe per divieto di sosta, novantotto. La cioccolata era la parte buona.
-Pubblicare le ricevute di tutti i ministri|3|dem+.2|cet+4 stu+4|Due colleghi si ricordano all’improvviso di un pranzo. Da allora in Svezia si paga tutto di tasca propria, e si tiene lo scontrino.
@1999|0|soc|Il cliente è reato|Una legge mai vista da nessuna parte: chi si prostituisce non viene punito, chi compra sì. I vicini ridono, i sociologi litigano, la polizia chiede come si fa la prova.|100
-Approvarla|3|dem+.05|stu+5 cet+3 gio+1|I norvegesi smettono di ridere nel 2009 e la copiano. I francesi nel 2016.
-Regolare tutto, come gli olandesi|-2|rev+.03|imp+1 cet-3 stu-4|Commissione, visita, licenza. Le interessate, sentite per ultime, erano contrarie.
-Lasciare le cose come stanno|-1||stu-3|La ministra che l’ha scritta la ripresenta ogni anno. Ha più pazienza di voi.
@2003|2|est|Quattro giorni prima dell’euro|La ministra degli Esteri, il volto del sì alla moneta europea, è stata accoltellata in un grande magazzino mentre comprava una giacca per il dibattito in tivù. Era senza scorta. È morta all’alba. Il referendum è domenica, e il suo viso è su tutti i manifesti.|111
-Votare lo stesso, senza comizi|4|dem+.2|cet+5 stu+4 lav+3|Vince il no, cinquantasei a quarantadue. I manifesti restano su fino a pioggia.
-Rinviare|-1|dem-.05|cet-1 stu-1|Un mese dopo il risultato è identico. Solo più triste.
-Scorte e telecamere dappertutto|0|cost+.04 dem-.05|cet+2 stu-3|L’assassino lo prendono con le immagini del grande magazzino. Le due cose, dite, non c’entrano.
@2004|3|scan|Una lunga telefonata di Natale|Il ventisei dicembre un’onda ha travolto le spiagge della Thailandia, dove svernano ventimila svedesi. La ministra degli Esteri quella sera è andata a teatro. Il ministero ha risposto al telefono il giorno dopo. I morti svedesi sono cinquecentoquarantatré.|010
-Ammettere il ritardo e mandare aerei subito|0|cost+.03|cet+1 pen+1|Troppo tardi per l’elogio, in tempo per molti. La commissione d’inchiesta vi nomina a pagina uno.
-Dare la colpa ai funzionari|-5||cet-6 stu-3 pen-3|I funzionari hanno i registri delle chiamate. E la cassetta con le registrazioni, prima sparita, poi ritrovata.
-Un centro di crisi, aperto anche a Natale|2|cost+.04|cet+3 pen+1|Il primo addetto passa cinque Natali da solo con un telefono. Al sesto, suona.
@2006|2|gov|Quattro partiti a colazione|Quattro partiti che litigavano da trent’anni si sono riuniti nella casa di campagna di uno di loro, hanno cucinato insieme e hanno firmato un solo programma. Dicono che lavorare deve convenire più che stare in malattia: un adulto su cinque in età da lavoro non lavora.|221
-Meno tasse a chi lavora|2|rev-.35 gp+.05|cet+4 imp+4 pen-4|I pensionati scoprono di pagare più tasse di chi lavora, a parità di soldi. Lo scoprono e lo ricordano.
-Stringere su malattia e disoccupazione|-2|cost-.3 gp+.03|imp+4 lav-5 pen-2|Una donna malata di cancro viene convocata per cercare un impiego. La foto fa il giro del Paese.
-Assumere nei servizi pubblici|1|cost+.3|lav+4 stu+2 imp-3|Più maestre, più infermieri. Il numero di chi non lavora scende, e nessuno sa se vale.
@2008|3|eco|I lettoni non pagano|Le vostre banche hanno prestato ai Paesi baltici più soldi di quanti ce ne fossero, nei Paesi baltici. Riga chiede di svalutare. Se lo fa, due delle vostre quattro grandi banche vanno giù con lei. A casa, intanto, i camion non si vendono più: in un trimestre ne hanno ordinati centoquindici.|111
-Garantire le banche e prestare a Riga|2|debt+2 shock-.15 eu+2|imp+4 cet+2|I lettoni tagliano gli stipendi di un quarto. Vi pagano tutto, con gli interessi, e non vi amano.
-Salvare anche la fabbrica di auto|-1|debt+1 cost+.1|lav+4 imp-1|Sopravvive due anni, passa a un olandese, poi a un cinese, poi al museo di Trollhättan.
-Entrare in fretta nell’euro|-3|eu+3 dem-.1|imp+2 cet-5 lav-4|I cittadini avevano detto no cinque anni prima. Si ricordano di averlo detto.
@2010|3|sic|Un partito che nessuno saluta|I nazionalisti sono entrati in Parlamento. La sera del voto una deputata della sinistra ha rifiutato di farsi truccare in televisione accanto al loro capo. Nessuno dei due blocchi ha la maggioranza: loro stanno in mezzo, soli, e sorridono.|100
-Nessun accordo, mai, su niente|1|dem+.05|stu+5 cet+1 rur-1|Tutti li isolano. Loro, a ogni elezione, raddoppiano.
-Un patto tra gli altri sull’immigrazione|2|eu+1|cet+3 stu+3 imp+1|Lo firmate con i verdi. Regole tra le più aperte d’Europa, proprio cinque anni prima del 2015.
-Parlarci, una commissione alla volta|-2|dem-.05|stu-5 rur+3 cet-1|I giornali contano i caffè presi insieme. Dodici anni dopo nessuno li conta più.
@2015|3|sic|Centosessantatremila|In un anno sono arrivate centosessantatremila persone, più che in qualsiasi altro Paese d’Europa in proporzione. Duemila al giorno. Dormono nelle palestre, nelle fiere, una notte anche per strada. A settembre eravate in piazza a dire «la mia Europa non costruisce muri».|011
-Controlli al ponte e permessi temporanei|0|cost+.2 eu-1|cet+3 rur+3 stu-5|La vicepremier, che è verde, lo annuncia piangendo in diretta. Gli arrivi crollano in un mese.
-Tenere aperto e costruire|-3|cost+.55|stu+6 rur-5 cet-4|Tende riscaldate nei boschi. I comuni piccoli, che non hanno più la scuola, ora ne hanno due.
-Quote obbligatorie tra i comuni|1|cost+.35|cet+1 stu+3 rur-2|I ricchi sobborghi a nord di Stoccolma scoprono di non avere, purtroppo, neanche una stanza.
@2020|1|soc|Nessuna mascherina a Stoccolma|Tutta l’Europa è chiusa in casa. L’epidemiologo capo, in maglione, dice che voi resterete aperti: scuole, bar, palestre. La gente si tatua la sua faccia sul braccio. Nelle case di riposo, però, si muore.|011
-Fidarsi dell’epidemiologo|0|dem+.05 gp+.02|gio+3 imp+3 pen-5|Nel 2020 morite dieci volte più dei norvegesi. Dopo tre anni, a conti fatti, meno di quasi tutti gli altri. Se ne discute ancora.
-Chiudere come gli altri|0|cost+.4 gp-.05|pen+4 cet+1 imp-4 gio-3|La Costituzione non lo prevede: per chiudere un bar ci vuole una legge. Arriva a gennaio.
-Blindare le case di riposo|3|cost+.15|pen+5 cet+2|Più personale, con contratti veri. Prima erano a ore, e giravano fra tre case al giorno.`,{});
A.add('SE',{nome:'Svezia',da:1948,solo:1,
 cap:[['SE1948',-310],['SE2018',-29],['SE2022',-13],['SE',0]],
 nom:{},veti:{V:['M','L','C','KD','NYD','SD'],M:['V'],KD:['V'],L:['V','SD'],C:['V','SD'],S:['SD','NYD'],MP:['SD','NYD'],SD:['V','S','MP'],NYD:['V','S','MP']},
 noeuro:1,camere:[[1956,2,'SE1948#231'],[1960,2,'SE1948#232'],[1964,2,'SE1948#233'],[1970,1,'SE1948#350'],[1976,1,'SE1948#349']],durata:[[-310,4],[A.Q(1968),2],[A.Q(1970),3],[A.Q(1994),4]],gov0:{S:12},monB:MON135.ERA.SE1948,
 mon:[[-310,{k:.32,gdp:27}],[A.Q(1955),{k:.45,gdp:47}],[A.Q(1965),{k:.66,gdp:112}],[A.Q(1973),{k:.92,gdp:227}],[A.Q(1980),{k:1.95,gdp:530}],[A.Q(1987),{k:3.35,gdp:1060}],[A.Q(1993),{k:5,gdp:1600}],[A.Q(2003),{k:6.2,gdp:2650}],[-29,{k:7.9,gdp:4700}],[-13,{k:9.3,gdp:6100}],[0,{k:10,gdp:6900}]],
 econ:[[1952,{gpot:3.6,ustar:2,pit:4.4,rn:3.6}],[1965,{gpot:4,ustar:1.6,pit:4.6,rn:5}],[1973,{gpot:2.2,ustar:2.2,pit:9,rn:8.5}],[1983,{gpot:2.2,ustar:3,pit:7.5,rn:11.5}],[1991,{gpot:.8,ustar:6,pit:4,rn:10}],[1996,{gpot:2.8,ustar:7.5,pit:1.6,rn:6}],[2008,{gpot:1.9,ustar:6.8,pit:1.7,rn:3.2}]],
 voti:[[1948,2,{S:46.1,L:22.8,C:12.4,M:12.3,V:6.3}],
  [1952,2,{S:46.1,L:24.4,M:14.4,C:10.7,V:4.3}],
  [1956,2,{S:44.6,L:23.8,M:17.1,C:9.5,V:5}],
  [1958,1,{S:46.2,M:19.5,L:18.2,C:12.7,V:3.4}],
  [1960,2,{S:47.8,L:17.5,M:16.6,C:13.6,V:4.5}],
  [1964,2,{S:47.3,L:17,M:13.7,C:13.2,V:5.2,KD:1.8}],
  [1968,2,{S:50.1,C:15.7,L:14.3,M:12.9,V:3,KD:1.5}],
  [1970,2,{S:45.3,C:19.9,L:16.2,M:11.5,V:4.8,KD:1.8}],
  [1973,2,{S:43.6,C:25.1,M:14.3,L:9.4,V:5.3,KD:1.8}],
  [1976,2,{S:42.8,C:24.1,M:15.6,L:11.1,V:4.8,KD:1.4}],
  [1979,2,{S:43.2,M:20.3,C:18.1,L:10.6,V:5.6,KD:1.4}],
  [1982,2,{S:45.6,M:23.6,C:15.5,L:5.9,V:5.6,KD:1.9,MP:1.7}],
  [1985,2,{S:44.7,M:21.3,L:14.2,C:10.1,V:5.4,KD:2.3,MP:1.5}],
  [1988,2,{S:43.2,M:18.3,L:12.2,C:11.3,V:5.8,MP:5.5,KD:2.9}],
  [1991,2,{S:37.7,M:21.9,L:9.1,C:8.5,KD:7.1,NYD:6.7,V:4.5,MP:3.4,SD:.1}],
  [1994,2,{S:45.3,M:22.4,C:7.7,L:7.2,V:6.2,MP:5,KD:4.1,NYD:1.2,SD:.3}],
  [1998,2,{S:36.4,M:22.9,V:12,KD:11.8,C:5.1,L:4.7,MP:4.5,SD:.4,NYD:.2}],
  [2002,2,{S:39.9,M:15.3,L:13.4,KD:9.2,V:8.4,C:6.2,MP:4.7,SD:1.4}],
  [2006,2,{S:35,M:26.2,C:7.9,L:7.5,KD:6.6,V:5.9,MP:5.2,SD:2.9}],
  [2010,2,{S:30.7,M:30.1,MP:7.3,L:7.1,C:6.6,SD:5.7,V:5.6,KD:5.6}],
  [2014,2,{S:31,M:23.3,SD:12.9,MP:6.9,C:6.1,V:5.7,L:5.4,KD:4.6}],
  [2018,2,{S:28.3,M:19.8,SD:17.5,C:8.6,V:8,KD:6.3,L:5.5,MP:4.4}],
  [2022,2,{S:30.3,SD:20.5,M:19.1,V:6.8,C:6.7,KD:5.3,MP:5.1,L:4.6}]],
 debito:[[1950,30],[1960,28],[1970,28],[1977,28],[1984,62],[1990,42],[1995,72],[2000,50],[2008,37],[2014,45],[2019,35]],
 volti:[[2005,1,'SD','Jimmy Ahlström'],[1949,1,'C','Gunnar Hedberg'],[1950,2,'M','Jarl Hjalmarsson-Lind'],[1951,1,'V','Hilding Hagström'],[1961,3,'M','Gunnar Heckman'],[1964,0,'V','Carl-Henrik Hermelin'],[1965,3,'M','Yngve Holmgren'],[1967,2,'L','Sven Wedholm'],[1969,3,'S','Olof Palmgren'],[1969,3,'L','Gunnar Helander'],[1970,3,'M','Gösta Bohlin'],[1971,2,'C','Thorbjörn Fjällberg'],[1973,1,'KD','Alf Svedberg'],[1975,1,'V','Lars Wernberg'],[1975,3,'L','Per Ahlberg'],[1978,0,'L','Ola Ullberg'],[1981,3,'M','Ulf Adelborg'],[1983,3,'L','Bengt Westerholm'],[1985,2,'MP','Birger Schlyter'],[1986,0,'S','Ingvar Karlberg'],[1986,2,'M','Carl Bilders'],[1986,3,'C','Karin Södergren'],[1987,2,'C','Olof Johanneson'],[1992,1,'MP','Marianne Samuelsdotter'],[1993,0,'V','Gudrun Skyman'],[1994,1,'NYD','Vivianne Frantzén'],[1995,0,'L','Maria Leissberg'],[1995,2,'SD','Mikael Janzon'],[1996,0,'S','Göran Perssell'],[1997,0,'L','Lars Leijonhuvud-Berg'],[1998,2,'C','Lennart Dalén'],[1999,2,'M','Bo Lundin'],[2001,0,'C','Maud Olofsdotter'],[2002,1,'MP','Maria Wetterberg'],[2003,3,'M','Fredrik Reinholt'],[2004,0,'V','Lars Ohlin-Berg'],[2004,1,'KD','Göran Hägglöf'],[2007,0,'S','Mona Sahlberg'],[2007,2,'L','Jan Björnsson'],[2011,0,'S','Håkan Juhlin'],[2011,1,'MP','Gustav Fridell'],[2011,2,'C','Annika Lund'],[2012,0,'S','Stefan Lindgren'],[2012,0,'V','Jonas Sjölin'],[2015,0,'M','Anna Kinberg Brattström'],[2015,1,'KD','Ebba Busk'],[2016,1,'MP','Isabella Lund'],[2017,3,'M','Ulf Kristoffersson'],[2019,2,'L','Nadja Sabuni-Lind'],[2020,3,'V','Nooshi Karimi'],[2021,3,'S','Magda Axelsson'],[2022,1,'L','Johan Persbo'],[2023,0,'C','Mustafa Demirhan'],[2023,3,'MP','Daniel Hellberg'],[2025,2,'L','Simona Mohammadi'],[2025,3,'C','Elisabeth Thand Berg']],
 fatti:FATTI,eventi:EV,
 /* taratura: i socialdemocratici governano spesso da soli, e un partito medio restava fuori quasi sempre */
 fatica:{easy:{io:.012,all:0,med:-8,fuori:0},norm:{io:.034,all:24,med:-6,fuori:0},hard:{med:-16,fuori:0}},
 guida:[['La storia lunga della Svezia','I socialdemocratici partono con quasi metà dei voti e governano, da soli o con un appoggio, per quarant’anni di fila. Gli altri quattro partiti valgono altrettanto, ma non riescono a mettersi d’accordo: riuscirci è la partita. Fino al 1970 si vota ogni quattro anni con un collegio per zona; poi la Camera è una sola, con lo sbarramento al 4%, e si vota ogni tre anni fino al 1994. Verdi, cristiani e nazionalisti nascono a mano a mano. La corona resta corona.']]});
})();
