/* ===== v172: la storia lunga del Canada, 1945–oggi =====
   Risultati: schede di Wikipedia (en) lette il 26/12/2026; 2011 e 2025 a memoria. Il Credito Sociale del Québec ha sempre una sigla sua (dal 1962 al 1971 e dopo fu in parte lo stesso partito): semplificazione.
   Nomi e volti di fantasia; quelli veri nell'Excel («CALUNGA» e capitoli). PIL e prezzi tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,capo=k=>{const p=L(k);return !!(p&&S.gov&&S.gov.pm===p)};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('ca_bpq',1948,2,'muore','La leva è finita, il blocco pure','Il partito contro la leva obbligatoria ha un problema: la leva non c’è più. I due deputati tornano a fare gli avvocati.',{p:'BPQ',verso:{LIB:.6,PCD:.2},piano:1}),
 f('ca_com',1959,0,'muore','Dopo Budapest','Il rapporto segreto di Mosca e i carri armati in Ungheria hanno svuotato le sezioni. I comunisti canadesi restano un indirizzo di Toronto.',{p:'COM',verso:{NDP:.7},piano:1}),
 f('ca_ndp',1961,2,'cambia','I contadini incontrano i sindacati','Trentotto gradi, duemila delegati, nessuna finestra. La federazione delle praterie e il sindacato fondano insieme un partito nuovo. Per mancanza d’accordo sul nome, lo chiamano così: nuovo.',{p:'NDP',n:'NDP',ref:'CA1993:NDP',o:{leader:'Tommy Douglass',fam:'Socialdemocratici',pos:[-6,-4,-2]},guad:1.3,si:'Fondersi con i sindacati',no2:'Restare il partito delle praterie'}),
 f('ca_rcq',1961,3,'nasce','«Non avete niente da perdere»','Vende automobili a Rouyn e parla in televisione dieci minuti la settimana, a pagamento. Dice che le banche creano il denaro dal nulla e che potrebbe farlo anche il governo. Il Québec rurale lo ascolta cenando.',{n:'RCQ',reg:1,o:{name:'Unione dei Creditisti',leader:'Réal Chouette',fam:'Protesta rurale del Québec',color:'#4b9b7a',pos:[2,7,4],sg:'RC',only:['QC']},da:{LIB:.09,PCD:.08,SOC:.3},v:7}),
 f('ca_soc',1971,1,'muore','L’Alberta cambia religione','Dopo trentasei anni il Credito Sociale ha perso la sua provincia. A Ottawa non ha già più nessuno. Il petrolio, nel frattempo, ha arricchito tutti: è difficile protestare contro le banche quando si ha un conto.',{p:'SOC',verso:{PCD:.75},piano:1}),
 f('ca_rcq80',1980,1,'muore','Cinque voti in meno','L’anno scorso potevano salvare un governo, e si sono astenuti. Gli elettori hanno preso nota. Non resta nessun deputato.',{p:'RCQ',verso:{LIB:.4,PCD:.4},piano:1}),
 f('ca_verdi',1983,3,'nasce','Verdi, a Ottawa, d’inverno','Duecento persone in un’università fondano il partito dei verdi. Per ventotto anni non eleggeranno nessuno, e continueranno a riciclare i volantini.',{n:'GRN',ref:'CA2015:GRN',o:{leader:'Trevor Hanson'},v:.4,piano:1}),
 f('ca_reform',1987,3,'nasce','«L’Ovest vuole entrare»','Il contratto per la manutenzione dei caccia è andato a Montréal, anche se Winnipeg costava meno. A Winnipeg il figlio di un ex premier provinciale, con la voce di chi legge le istruzioni, fonda un partito. Non vuole la secessione: vuole contare.',{n:'RFM',reg:1,casa:1,ref:'CA1993:RFM',da:{PCD:.06},v:2.2}),
 f('ca_bq',1990,2,'scinde','Il ministro che non parla più al primo ministro','L’accordo che doveva far entrare il Québec nella Costituzione è morto: mancavano due province. Un ministro, amico di gioventù del premier, si dimette con una lettera e fonda un partito che vuole uscire dal Parlamento in cui siede.',{p:'PCD',n:'BQ',reg:1,ref:'CA1993:BQ',da:{PCD:.18,LIB:.07,NDP:.1},mp:.045,v:8}),
 f('ca_alleanza',2000,0,'cambia','Una sigla sfortunata','Per unire la destra il partito dell’Ovest si rifà il nome. Per un giorno intero le iniziali, in inglese, formano una parola irripetibile. Il giorno dopo cambiano l’ordine. Il nuovo capo arriva alla conferenza stampa in moto d’acqua.',{p:'RFM',n:'RFM',o:{name:'Alleanza Canadese',leader:'Stockwell Daye',fam:'Destra dell’Ovest',color:'#2a6f8f',pos:[7,6,4],sg:'CA'},guad:1.1,si:'Aprire all’Est',no2:'Restare quelli dell’Ovest'}),
 f('ca_con',2003,3,'fonde','La destra si sposa','Tre elezioni perse in due. Il capo dei progressisti aveva firmato, su un foglio, che non si sarebbe mai fuso. È lui a fare la fusione. La parola «progressista» si perde nel trasloco.',{a:'RFM',b:'PCD',n:'CON',ref:'CA2015:CON',tieni:.8}),
 f('ca_ppc',2018,2,'scinde','Per tredici voti su cento','Aveva perso il congresso al tredicesimo scrutinio, per meno di due punti, contro le quote sul latte. Ora l’ex ministro col sorriso da indossatore si fa un partito dove il latte è libero.',{p:'CON',n:'PPC',da:{CON:.05},mp:.005,o:{name:'Partito dei Canadesi',leader:'Maxime Bernard',fam:'Destra libertaria e populista',color:'#442d7b',pos:[8,6,7],sg:'PPC'},v:1.6})];
const EV=A.leggi('sgca',`@1945|2|sic|L’impiegato dei codici|Un impiegato dell’ambasciata sovietica gira per Ottawa con centonove documenti sotto la camicia: spie, atomica, nomi. Il giornale non gli crede. Il ministero lo manda via. Ha una moglie incinta e nessun posto dove dormire.|222
-Restituirlo: sono nostri alleati|-4|us-8 ur-2|cet-2 stu-2|Ci si va vicino. Il primo ministro, nel diario, scrive che forse la cosa migliore sarebbe un suicidio.
-Ascoltarlo in segreto|0|us+3|cet+1|Per cinque mesi non lo sa nessuno, poi lo racconta una radio americana.
-Proteggerlo e arrestare le spie|2|us+7 ur+2 pul-.02|cet+3 imp+2 stu-2|Trentanove arresti senza avvocato. Comincia la guerra fredda. Lui parlerà in televisione con un cappuccio in testa.
@1946|3|soc|Chi è canadese?|Per la legge i canadesi non esistono: sono sudditi britannici che abitano in Canada. Un ministro è tornato da un cimitero di guerra in Francia, dove le tombe erano di ucraini, francesi, scozzesi e cinesi, e vuole un passaporto.|000
-Una cittadinanza canadese|4|ur-2|cet+4 stu+3 rur+1|Il primo certificato, il numero uno, va al primo ministro.
-Cittadini, ma anche sudditi|1||pen+3 rur+1 stu-1|Si resta sudditi fino al 1977, senza che molti se ne accorgano.
-Non è il momento|-3||pen+1 stu-3 cet-2|Il monarchico più convinto del Parlamento è di origine tedesca.
@1948|2|gov|Un’isola a sessanta miglia dal continente|Terranova è indipendente, povera, in mano a una commissione inglese. Ha votato una volta, senza risultato, e rivota a luglio: con il Canada o da sola. Un ex giornalista gira i villaggi dei pescatori promettendo gli assegni familiari canadesi.|000
-Assegni, pensioni, e il traghetto|3|t.05x12 gp+.02|cet+2 lav+2|Cinquantadue a quarantotto. Un anno dopo sono dieci province. Per la colazione dei bambini passa la torta di compleanno del nuovo premier.
-Condizioni severe|-2||cet-1 imp+1|Vota sì lo stesso, e per cinquant’anni ve lo rinfaccia.
-Che restino soli|-4|us+4|rur-1 imp-2|Gli americani hanno già tre basi. La quarta la chiamano «ambasciata».
@1950|2|est|Un’altra guerra, un altro mare|La Corea del Nord ha passato il parallelo. Le Nazioni Unite chiedono soldati. L’esercito canadese ha più fanfare che battaglioni, e il Québec ricorda benissimo le due leve.|000
-Una brigata di volontari|2|mi+4 us+5 t.1x10|cet+2 pen+1 rur-1|In fila ci sono reduci, disoccupati e un uomo di settantadue anni. A Kapyong tengono una collina una notte intera.
-Tre navi e basta|-1|mi+1 us-3|cet-1 stu+1|«Un gettone», dice Washington. «È un gettone con i cannoni», risponde Ottawa.
-Armi e niente uomini|-2|us-6 gp+.02|imp+3 cet-2|Le fabbriche dell’Ontario girano. I generali anche, per i corridoi.
@1956|1|eco|Il gasdotto e la campanella|Il governo vuole un gasdotto dall’Alberta a Montréal, tutto su suolo canadese, prestando i soldi a una società americana. L’opposizione parla da giorni per non far votare. Lo speaker ha già cambiato idea una volta.|012
-Convincere l’opposizione|1|gp+.01|cet+2 imp-2|Si perde l’estate, e i tubi si posano l’anno dopo. Nessuno se lo ricorderà.
-Farlo costruire allo Stato|0|t.2x10 gp+.03 us-3|lav+4 imp-3 cet+1|Metà dello schieramento lo chiama socialismo. L’altra metà lo chiama ferrovia.
-Chiudere il dibattito, subito|-6|gp+.05 pul-.05 ur+4|imp+5 cet-5 stu-4|Lo chiamano «venerdì nero». Dopo ventidue anni di governo, la gente scopre che ne ha abbastanza.
@1956|3|est|Suez, mezzanotte|Inglesi e francesi hanno bombardato l’Egitto, gli americani sono furibondi. Il ministro degli Esteri canadese ha un’idea scritta su un foglietto: soldati delle Nazioni Unite tra i due eserciti. Nessuno l’ha mai fatto.|111
-Stare con Londra|-1|us-6|pen+5 rur+2 stu-4|In Québec e a Washington lo notano. Londra si ritira comunque.
-Proporre i caschi blu|3|us+6 mi+1 t.03x20|stu+5 cet+3 pen-3|Il reggimento scelto si chiama «Fucilieri della Regina». Gli egiziani chiedono se sia uno scherzo. Il ministro prenderà il Nobel.
-Condannare e basta|0|us+2|stu+1 pen-2|Bel discorso. Ne tengono altri sessantuno.
@1959|0|eco|Il caccia più veloce del mondo|È bianco, vola a due volte la velocità del suono e l’hanno costruito a Toronto. Costa sei volte il previsto e nessuno all’estero lo compra. Quindicimila persone ci lavorano. I russi, intanto, sono passati ai missili.|122
-Continuare|0|t.35x12 gp+.03|lav+6 imp+3 rur-4|È magnifico. Ne costruiscono sessantasei, e nel bilancio non resta altro.
-Finirne venti|-1|t.2x6|lav+1 imp+1 cet-1|Troppo pochi per difendere il Paese, troppi per dimenticarlo.
-Cancellarlo e distruggere i prototipi|-6|dem-.1 gp-.03 us+4|lav-8 imp-4 rur+2|Li tagliano a pezzi con la fiamma. Trentadue ingegneri vanno alla Nasa e mandano un uomo sulla Luna.
@1962|1|soc|Ventitré giorni senza medici|In Saskatchewan il governo provinciale ha fatto l’assicurazione sanitaria per tutti, e i medici hanno chiuso gli ambulatori. Il premier ha perso quasi una gamba da piccolo, per mancanza di soldi. Altre province guardano, e guardano voi.|001
-Pagarne metà in tutto il Paese|4|cost+.4 dem+.02|lav+7 pen+6 cet+3 imp-4|Ci vogliono quattro anni e due governi di minoranza. Diventerà la cosa di cui i canadesi vanno più fieri, prima dell’hockey.
-Una commissione d’inchiesta|1||cet+2 pen+1|La presiede un giudice conservatore. Conclude che hanno ragione i socialisti.
-Lasciare fare alle assicurazioni|-3|cost+.05|imp+4 lav-6 pen-4|I medici riaprono e mandano le fatture.
@1964|3|gov|Una bandiera senza la croce inglese|Il Canada ha ventidue anni di discussioni e nessuna bandiera sua. Il premier va da una sala piena di veterani, con le medaglie al petto, a dire che vuole una foglia d’acero. Lo fischiano dal primo minuto.|012
-La foglia rossa, a oltranza|3|ur+2|stu+6 cet+4 pen-5 rur-2|Sei mesi di dibattito, duecentocinquanta discorsi. Vince un disegno arrivato quasi per caso. In sei mesi nessuno ricorda più come fosse prima.
-Tre foglie e due strisce blu|0||cet+1 stu-1|Era la preferita del primo ministro. Solo sua.
-Teniamo quella che c’è|-2||pen+6 rur+3 stu-5|In Québec non la appendevano già da un pezzo.
@1967|2|est|«Vive le Québec… libre!»|Cento anni di Canada, cinquanta milioni di visitatori all’Expo, e un ospite d’onore. Il generale francese si affaccia al balcone del municipio di Montréal. Il microfono non doveva esserci. Dice quattro parole.|111
-Riderci sopra|-3||pen-3 cet-2|Il generale lo prende per un sì.
-«Inaccettabile»|3|us+2|cet+4 rur+4 pen+3|Il generale annulla la cena a Ottawa e riparte con il suo aereo. Un avvocato di Montréal, quella sera, comincia a scrivere uno statuto.
-Espellerlo|-1|ur+5|pen+4 stu-5|Non si espelle uno che sta già salendo la scaletta. In Québec comprano le magliette.
@1969|2|gov|Due lingue sulla scatola dei cereali|Un francofono non può parlare la sua lingua con l’ufficio postale di Toronto, e nemmeno con quello di Ottawa. Una legge renderebbe il francese e l’inglese uguali per tutto lo Stato. A Ovest, dove si parla ucraino, si chiedono perché.|012
-Due lingue uguali|2|cost+.04 ur-3|stu+5 cet+3 rur-5|I generali anglofoni vanno a scuola di francese. Alcuni ci restano fino alla pensione.
-Solo in Québec e nella capitale|0|ur+1|cet+1 rur+1|Un compromesso che in francese si traduce «no».
-Una lingua basta|-5|ur+8|rur+5 stu-6|Gli indipendentisti stampano la frase sui manifesti, senza aggiungere altro.
@1970|3|sic|«Guardatemi»|A Montréal hanno rapito un diplomatico inglese e poi un ministro, mentre giocava a palla con il nipote. Il primo ministro della provincia chiede l’esercito. Un giornalista vi chiede fin dove arriverete.|222
-Trattare: liberare i detenuti|-4|ur+3 us-2|stu+3 pen-4 cet-3|Liberate cinque persone su ventitré. Loro ne liberano una su due.
-Polizia, niente leggi speciali|-1|ur+3|stu+3 cet+1 rur-2|Il ministro lo trovano nel bagagliaio di un’auto. Vi chiederanno per sempre se con l’esercito…
-Legge di guerra|5|ur-8 pul-.03|cet+6 pen+6 rur+5 stu-7|Quattrocentonovantasette arresti di notte, poeti e cantanti compresi; sessantadue accusati. L’ottantasette per cento approva. Il ministro muore lo stesso.
@1972|2|est|La serie del secolo|I migliori giocatori di hockey del mondo contro i sovietici: otto partite, dicono che finirà otto a zero. Dopo cinque siete sotto. L’ultima è a Mosca, tremila tifosi canadesi hanno portato i campanacci.|000
-Scuole chiuse, televisori in classe|4||stu+4 cet+4 gio+5 lav+3|Mancano trentaquattro secondi. Un’intera nazione ricorderà dov’era.
-Un telegramma di auguri|1||cet+1|Arriva dopo la partita. Era un augurio vago, va bene uguale.
-Protestare per gli arbitri|-1|us+1|rur+1 stu-1|Gli arbitri erano scadenti davvero. Un giocatore canadese rompe una caviglia a un russo, su consiglio.
@1973|3|eco|Petrolio nostro|Il barile è quadruplicato. L’Alberta ne ha un mare e vorrebbe venderlo al prezzo del mondo; l’Ontario ha le fabbriche e lo vorrebbe a quello di prima. Il governo può fissare un prezzo unico e fondare una compagnia di Stato.|002
-Prezzo unico e petrolio pubblico|1|t.12x10 cost+.1 us-4|lav+4 cet+3 imp-5 rur-4|La compagnia apre un palazzo a Calgary in granito rosso. La gente del posto lo chiama «la piazza rossa».
-Prezzo unico per due anni|1|cost+.05|cet+2 rur-2|I due anni diventano dodici.
-Prezzo del mondo|-3|gp+.02 shock+.4 us+4|imp+6 rur+3 lav-6 cet-3|In Alberta si gira con l’adesivo: «Lasciate gelare quegli altri al buio».
@1976|3|gov|Un indipendentista a Québec|Ha vinto un ex corrispondente di guerra, piccolo, col riporto e la sigaretta: vuole che la provincia se ne vada, ma con un referendum e per gradi. I dollari partono in camion blindati da Montréal verso Toronto.|011
-Parlare al Québec, in francese|3|ur-2|stu+3 cet+3 rur-1|«Non sono sceso dal cielo», dice lui. «Neanch’io», dite voi. Il pubblico, per ora, si diverte.
-Aspettare il referendum|0|prem+8|imp-3|Le sedi delle banche hanno già cambiato città. Lasciano la targa.
-Minacciare di tagliare i fondi|-4|ur+7 prem+5|rur+4 stu-5|A Québec ringraziano sentitamente.
@1980|1|gov|Quaranta contro sessanta|Il Québec vota se trattare la separazione. La domanda è lunga cento parole, e nessuna è «separazione». Una ministra ha chiamato «Yvette», come la bambina ubbidiente dei libri di scuola, le donne del No. Quindicimila Yvette hanno riempito lo stadio.|000
-Promettere una Costituzione nuova|3|ur-6|cet+4 stu+2|Vince il No, sessanta a quaranta. «Alla prossima», dice lo sconfitto, con la voce rotta. La promessa, ora, qualcuno deve mantenerla.
-Paura: pensioni, passaporto, petrolio|1|ur+2 prem+4|pen+4 stu-4|Vince il No. I ragazzi appendono i manifesti in camera e aspettano di avere quarant’anni.
-Restarne fuori|-4|ur+6 prem+10|cet-3 rur-3|Il No passa per un soffio, senza ringraziare.
@1981|3|gov|La notte dei coltelli lunghi|La Costituzione canadese è una legge inglese, conservata a Londra. Per riportarla a casa servono le province. Di notte, nella cucina di un albergo, nove su dieci si sono messe d’accordo. La decima dorme dall’altra parte del fiume.|111
-Aspettare anche il Québec|-1|ur-2|stu+1 cet-1|Si aspetta. A Londra tengono la pratica in un cassetto, con simpatia.
-Firmare in nove, con la Carta dei diritti|3|pul+.04 ur+3|stu+5 cet+4 rur+1|La regina firma sotto la pioggia, e una goccia sbava l’inchiostro. Il Québec non ha firmato ancora oggi.
-Senza Carta, che le province non vogliono|0||rur+3 stu-4|I diritti restano dov’erano: nelle sentenze.
@1984|0|gov|Una passeggiata sotto la neve|Quindici anni, tre figli, una rosa all’occhiello. Il partito è venti punti sotto. Fuori c’è una tempesta e qualcuno sta chiedendo al capo del governo che cosa pensa di fare di tutte quelle nomine rimaste sul tavolo.|111
-Sistemare gli amici|-5|pul-.07|cet-5 stu-3|Duecento nomine in un pomeriggio. «Aveva un’altra scelta, signore», diranno in televisione al successore. È la frase che decide un’elezione.
-Metà e metà|-1|pul-.03|cet-1|Quelli esclusi parlano con i giornali. Quelli scelti anche.
-Tavolo vuoto|2|pul+.04|cet+3 stu+2|Un partito intero vi toglie il saluto.
@1985|2|sic|Volo 182|Un aereo partito da Montréal è esploso sull’Atlantico, davanti all’Irlanda: trecentoventinove morti, ottanta bambini. La bomba l’hanno preparata in Canada. Il primo ministro ha telefonato al suo collega indiano per fare le condoglianze.|000
-Condoglianze anche alle famiglie, qui|3|t.02x6 pul+.03|stu+4 cet+3|Erano quasi tutti cittadini canadesi. Qualcuno doveva dirlo, e ci avete messo un giorno.
-Più soldi ai servizi segreti|1|t.03x8|cet+1 rur+2|I servizi avevano le registrazioni dei sospetti. Le hanno cancellate, come da regolamento.
-Aspettare le indagini|-3||stu-4 cet-2|Durano vent’anni, costano centotrenta milioni e condannano uno solo. Per le scuse ufficiali ci vorrà il 2010.
@1987|2|eco|Senza dogana|Il presidente americano e il premier canadese hanno cantato insieme una canzone irlandese. Adesso c’è un trattato: niente dazi sul novanta per cento degli scambi. Metà del Paese vede un mercato dieci volte più grande, l’altra metà la cinquantunesima stella.|012
-No: resteremmo una succursale|1|us-8 gp-.03|lav+6 stu+5 imp-7|Gli scrittori applaudono, gli agrumi della Florida costano come prima.
-Sì, ma cultura, acqua e sanità restano fuori|1|us+3 gp+.04|imp+3 cet+3 lav-1|Il capitolo sulla cultura è il più corto. Hollywood lo ha letto tutto.
-Sì, tutto|0|us+8 gp+.08|imp+8 lav-5 stu-4 cet+1|Nello spot dell’opposizione qualcuno cancella il confine con una gomma. Si vota solo su quello.
@1990|2|sic|Undici settimane a Oka|Un comune vuole allargare un campo da golf di nove buche su un cimitero mohawk. Dietro le barricate ci sono uomini mascherati, di fronte quattromila soldati. Un caporale è già morto. Un fotografo ha ripreso un soldato e un guerriero, a due centimetri, immobili.|012
-Comprare il terreno e fermare il golf|2|t.03x2 ur-3 pul+.02|stu+6 cet+3 rur-3|Il campo resta di nove buche. Il cimitero, intanto, non è ancora di nessuno.
-Commissione sui popoli nativi|1|t.03x8|stu+3 cet+2|Quattromila pagine, quattrocentoquaranta raccomandazioni, sei anni. Le citeranno tutti.
-Avanti l’esercito|-3|ur+7 us-2|rur+4 stu-8|Settantotto giorni. Escono camminando, bruciano le armi e si tengono i passamontagna.
@1992|2|soc|Il merluzzo non c’è più|Per cinque secoli a Terranova si sono calate le ceste e si sono tirate su piene. Gli scienziati dicono che ne è rimasto l’uno per cento. Trentasettemila persone vivono di quello. Un ministro del posto deve dirlo in un albergo, con la porta chiusa a chiave.|000
-Chiudere la pesca e pagare tutti|-1|t.12x16|cet+2 lav+1 stu+3|«Non ho tolto io il pesce da quella maledetta acqua», grida il ministro ai pescatori. Doveva durare due anni. Ne dura trenta.
-Dimezzare le catture|-2|gp-.01|lav+1 stu-3|Dimezzano. Anche il pesce.
-Aspettare altri dati|-3|gp-.02|stu-6 lav+2 imp-1|I dati arrivano: zero.
@1998|0|soc|Ghiaccio per cinque giorni|Piove a zero gradi su Montréal, da lunedì. I tralicci si piegano come cucchiai: tre milioni e mezzo di persone al buio, in gennaio. In città resta un solo ponte e, pare, due ore d’acqua.|000
-Sedicimila soldati e legna gratis|5|t.06x3 mi+1|cet+5 rur+6 pen+5|La più grande operazione dell’esercito dai tempi della Corea, e il nemico è un albero caduto.
-Generatori alle fattorie|1|t.03x3|agr+5 rur+3 pen-1|Si salvano le mucche. In città qualcuno ha da ridire.
-È materia provinciale|-6||pen-6 cet-5 rur-4|Costituzionalmente ineccepibile. Lo leggono a lume di candela.
@2003|0|est|Senza di noi|Gli americani vanno in Iraq e chiedono compagnia. A Montréal, a venti sotto zero, centocinquantamila persone marciano in piumino. Il premier inglese ha telefonato due volte. Avete detto che volete delle prove. «Una prova è una prova», avete spiegato.|002
-No, senza un voto dell’Onu|4|us-8|stu+8 cet+4 lav+3 imp-4|Applausi in piedi, in Aula. A Washington, per qualche anno, vi passano il vice.
-No, ma le navi restano nel Golfo|1|us-3 mi+1|cet+1 stu+1|Ci sono più soldati canadesi lì che in molti Paesi della coalizione. Non ditelo in giro.
-Sì|-5|us+9 mi+5 t.1x16|imp+3 stu-10 cet-4 lav-3|Le armi non si trovano. La strada per tornare a casa sì, dopo cinque anni.
@2004|0|scan|Palline da golf|Dopo il referendum perso per un soffio, il governo aveva speso duecentocinquanta milioni per far amare la bandiera in Québec. La corte dei conti ha scoperto che cento sono finiti ad agenzie amiche, per lavori mai fatti. Una fattura è per palline da golf autografate.|000
-Un giudice, in diretta tv|-2|pul+.09|cet+3 stu+3 lav+2|I pomeriggi in Québec si svuotano come per una finale. Si scopre tutto, compreso il ristorante. Gli indipendentisti non avevano mai avuto un manifesto così.
-Licenziare gli ambasciatori nominati|-3|pul+.03|cet-1|Ne tornano tre. Uno fa causa, e vince.
-«Volevamo salvare il Paese»|-6|pul-.06|cet-6 stu-5 rur-4|Può darsi. Il golf, però.
@2008|1|soc|Le scuole nel bosco|Per un secolo centocinquantamila bambini indigeni furono tolti alle famiglie e chiusi in collegi, per «uccidere l’indiano nel bambino». Migliaia non tornarono. L’ultimo collegio ha chiuso nel 1996. I sopravvissuti sono seduti in Aula, in cerchio.|001
-«Vi chiediamo perdono»|5|t.12x12 ur-2|stu+6 cet+5 pen+1|In cinque lingue. Una donna in tribuna ha in mano gli occhiali della madre. Una commissione raccoglierà settemila testimonianze.
-Risarcire, senza discorso|1|t.12x10|cet+1 stu-1|Un assegno e un modulo. Molti rimandano indietro il modulo.
-Lasciarlo agli storici|-6|ur+4|stu-8 cet-4|Nel 2021 un radar, sotto un prato, segna duecento punti.
@2010|2|sic|Il vertice più caro del mondo|Venti capi di governo a Toronto per un fine settimana. Un miliardo di spesa: una recinzione di tre metri, un lago finto per i giornalisti, a due passi da quello vero. Brucia un’auto della polizia, e la polizia chiude mille persone in un incrocio, sotto la pioggia.|002
-Inchiesta e scuse|0|pul+.03 ur-2|stu+5 cet+2 rur-1|Più fermati che con la legge di guerra del 1970. Un solo dirigente punito.
-Tagliare il conto|1|t.03x2|cet+1|Il lago finto finisce all’asta. Non lo compra nessuno.
-«La polizia ha fatto il suo dovere»|-1|ur+3|rur+4 pen+3 stu-6|Mille arresti, venti condanne. Il gazebo del lago finto lo hanno messo nel collegio del ministro.
@2013|2|sic|Il treno di Lac-Mégantic|Settantadue cisterne di petrolio sono scese da sole lungo una collina, di notte, fino al centro di un paese del Québec. Il macchinista era uno solo, per risparmiare. Quarantasette morti. Al Musi-Café suonavano.|011
-Due macchinisti e cisterne nuove|2|cost+.02|lav+5 cet+4 imp-4|Le compagnie chiedono dieci anni di tempo. Ne ottengono dodici.
-Ricostruire il paese|2|t.05x6|cet+3 rur+2|Il centro nuovo è pronto dopo cinque anni. I treni ci passano ancora.
-Un oleodotto è più sicuro|-3|us+3|imp+5 stu-7 cet-2|È vero, e non era il giorno per dirlo.
@2024|3|est|Il cinquantunesimo Stato|Il presidente appena eletto a Washington vi chiama «governatore» e promette dazi del venticinque per cento su tutto. Forse scherza. Tre quarti di quello che vendete va da lui.|012
-Dazi contro dazi|4|us-10 gp-.06 shock+.2|lav+4 cet+5 stu+4 imp-4|Il whisky americano sparisce dagli scaffali. Allo stadio fischiano l’inno sbagliato, poi si scusano, poi lo rifischiano.
-Trattare in silenzio|-1|us+1 gp-.03|imp+3 cet-2|Una cena, un tacchino, una foto. I dazi arrivano di sabato.
-Più soldati al confine|-2|us+4 mi+2 t.06x8|rur+2 cet-2 stu-3|Due elicotteri cercano una droga che passa quasi tutta da un’altra parte. A Washington ringraziano e alzano i dazi sull’acciaio.`);
A.add('CA',{nome:'Canada',da:1945,solo:1,reg:1,
 cap:[['CA1945',-323],['CA1993',-129],['CA2015',-41],['CA2019',-25],['CA',0]],
 nom:{},veti:{COM:['*'],PCD:['COM'],RCQ:['NDP','COM'],SOC:['NDP','COM'],PPC:['LIB','NDP','BQ','GRN']},
 gov0:{LIB:.5},monB:MON135.ERA.CA1945,
 /* k = quanto valeva allora un dollaro di oggi; PIL in miliardi di dollari */
 mon:[[-323,{k:.067,gdp:12}],[A.Q(1950),{k:.085,gdp:19}],[A.Q(1960),{k:.105,gdp:40}],[A.Q(1970),{k:.14,gdp:91}],[A.Q(1975),{k:.2,gdp:174}],[A.Q(1981),{k:.33,gdp:366}],[A.Q(1988),{k:.49,gdp:627}],[-129,{k:.59,gdp:727}],[A.Q(2004),{k:.72,gdp:1330}],[0,{k:1,gdp:3100}]],
 econ:[[1950,{gpot:5,ustar:3.2,pit:3,rn:3}],[1958,{gpot:4,ustar:6.2,pit:1.6,rn:4}],[1965,{gpot:5.2,ustar:4.2,pit:2.6,rn:5}],[1973,{gpot:4.4,ustar:5.6,pit:7.5,rn:7}],[1981,{gpot:3,ustar:8,pit:9,rn:13}],[1987,{gpot:3,ustar:8.6,pit:4.2,rn:9.5}],[1997,{gpot:3.4,ustar:8.6,pit:1.7,rn:5}],[2006,{gpot:2.4,ustar:6.4,pit:2,rn:3.8}]],
 camere:[[1949,1,'CA1945#262'],[1953,2,'CA1945#265'],[1968,1,'CA1945#264'],[1979,1,'CA1945#282'],[1988,3,'CA1993'],[1997,1,'CA1993#301'],[2004,1,'CA1993#308'],[2015,0,'CA2015']],
 /* l'Ovest passa ai conservatori con le elezioni del 1958; il Québec resta liberale fino al 1984 */
 luoghi:[[1957.5,{PCD:{AB:.75,PR:.55,BC:.05,AT:.4,QC:-.75,ON:.15},LIB:{AB:-.75,PR:-.55,QC:.55,BC:-.2},SOC:{AB:1.7,BC:1.3,PR:-.3}}],[1968,{LIB:{AB:-.75,PR:-.6,BC:-.3,QC:.7,ON:.1},PCD:{AB:1.15,PR:.6,BC:.25,AT:.45,QC:-.95,ON:.1},NDP:{BC:.7,PR:.7,AB:-.6,ON:.15,QC:-1.1,AT:-.8}}],[1984,{LIB:{QC:.2,AB:-.8,PR:-.35,BC:-.45,ON:.1,AT:.3},PCD:{AB:.8,QC:.1,PR:.1,BC:0,ON:0,AT:.2},NDP:{BC:.75,PR:.6,AB:-.35,ON:.05,QC:-.75,AT:-.6}}]],
 voti:[[1945,1,{LIB:39.8,PCD:27.6,NDP:15.6,SOC:4.1,BPQ:3.3,COM:2.1}],[1949,1,{LIB:49.2,PCD:29.7,NDP:13.4,SOC:2.3,COM:.6}],[1953,2,{LIB:48.4,PCD:31,NDP:11.3,SOC:5.4,COM:1.1}],[1957,1,{PCD:38.5,LIB:40.5,NDP:10.6,SOC:6.5,COM:.1}],[1958,0,{PCD:53.7,LIB:33.8,NDP:9.5,SOC:2.6}],[1962,1,{PCD:37.2,LIB:37,NDP:13.6,RCQ:7.5,SOC:4.1}],
 [1963,1,{LIB:41.5,PCD:32.8,NDP:13.2,RCQ:7.9,SOC:4}],[1965,3,{LIB:40.2,PCD:32.4,NDP:17.9,RCQ:4.7,SOC:3.7}],[1968,1,{LIB:45.4,PCD:31.4,NDP:17,RCQ:4.4,SOC:.9}],[1972,3,{LIB:38.4,PCD:35,NDP:17.8,RCQ:7.5}],[1974,2,{LIB:43.2,PCD:35.5,NDP:15.4,RCQ:5.1}],[1979,1,{PCD:35.9,LIB:40.1,NDP:17.9,RCQ:4.6}],[1980,0,{LIB:44.3,PCD:32.5,NDP:19.8,RCQ:1.7}],
 [1984,2,{PCD:50,LIB:28,NDP:18.8,GRN:.2}],[1988,3,{PCD:43,LIB:31.9,NDP:20.4,RFM:2.1,GRN:.4}],[1993,3,{LIB:41.2,RFM:18.7,PCD:16,BQ:13.5,NDP:6.9,GRN:.2}],[1997,1,{LIB:38.5,RFM:19.4,PCD:18.8,NDP:11.1,BQ:10.7,GRN:.4}],[2000,3,{LIB:40.9,RFM:25.5,PCD:12.2,BQ:10.7,NDP:8.5,GRN:.8}],[2004,1,{LIB:36.7,CON:29.6,NDP:15.7,BQ:12.4,GRN:4.3}],
 [2006,0,{CON:36.3,LIB:30.2,NDP:17.5,BQ:10.5,GRN:4.5}],[2008,3,{CON:37.7,LIB:26.3,NDP:18.2,BQ:10,GRN:6.8}],[2011,1,{CON:39.6,NDP:30.6,LIB:18.9,BQ:6,GRN:3.9}],[2015,3,{LIB:39.5,CON:31.9,NDP:19.7,BQ:4.7,GRN:3.4}],[2019,3,{LIB:33.1,CON:34.3,NDP:16,BQ:7.6,GRN:6.5,PPC:1.6}],[2021,2,{LIB:32.6,CON:33.7,NDP:17.8,BQ:7.6,GRN:2.3,PPC:4.9}],[2025,1,{LIB:43.8,CON:41.3,BQ:6.3,NDP:6.3,GRN:1.2,PPC:.7}]],
 spinta:{BQ:()=>.9+(S.unrest||0)*.003,RFM:()=>.8+Math.max(0,50-approval())*.008},
 debito:[[1950,85],[1955,64],[1960,58],[1974,42],[1980,46],[1987,72],[1995,100],[2001,82],[2007,67],[2010,81],[2014,86]],
 volti:[[1948,2,'LIB','Louis St-Laurier'],[1948,3,'PCD','George Drewry'],[1956,3,'PCD','John Diefenbacher'],[1957,3,'LIB','Lester Pearce'],[1960,2,'NDP','Hazen Argyle'],[1961,2,'SOC','Robert Thomason'],[1967,2,'PCD','Robert Stanton-Field'],[1968,1,'LIB','Pierre Elliott Tremblay'],[1971,1,'NDP','David Lewison'],[1975,2,'NDP','Ed Broadwell'],[1976,0,'PCD','Joe Clarkson'],[1977,1,'RCQ','André-Gilles Fortier'],[1979,0,'RCQ','Fabien Leroi'],[1983,1,'PCD','Brian Mulrooney'],[1984,1,'LIB','John Turnbull'],[1989,3,'NDP','Audrey McLachlan'],[1990,1,'LIB','Jean Cretelle'],[1993,1,'PCD','Kim Camden'],[1993,3,'PCD','Jean Charette'],[1995,3,'NDP','Alexa McDonald'],[1996,0,'BQ','Michel Gauthier-Roy'],[1997,0,'BQ','Gilles Dupuis'],[1998,3,'PCD','Joe Clarkson'],[2002,0,'RFM','Stephen Hargrove'],[2003,0,'NDP','Jack Leighton'],[2003,1,'PCD','Peter MacKee'],[2003,3,'LIB','Paul Martinet'],[2004,0,'CON','Stephen Hargrove'],[2006,2,'GRN','Elizabeth Marsh'],[2006,3,'LIB','Stéphane Dionne'],[2008,3,'LIB','Michael Ignatiev'],[2012,0,'NDP','Tom McClair'],[2013,1,'LIB','Justin Tremblay'],[2017,1,'CON','Andrew Sheehan'],[2017,3,'NDP','Jagmeet Sandhu'],[2019,0,'BQ','Yves-François Blanchard'],[2020,2,'CON','Erin O’Dowd'],[2020,3,'GRN','Annamie Pauling'],[2022,2,'CON','Pierre Poirier'],[2025,0,'LIB','Mark Carnegie']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga del Canada','Si vota in collegi secchi: conta dove prendi i voti, non solo quanti. I liberali partono forti in Québec, i conservatori conquistano l’Ovest nel 1958. I governi di minoranza sono normali. I creditisti e il Blocco si presentano solo in Québec, la Riforma ovunque tranne lì. Se nel 1990 il partito conservatore trattiene i suoi deputati del Québec, il Blocco non nasce. I deputati passano da 245 a 343.']]});
})();
