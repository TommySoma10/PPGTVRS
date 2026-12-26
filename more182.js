/* ===== v173: la storia lunga della Svizzera, 1947–oggi =====
   Risultati elettorali: schede di Wikipedia (en) lette il 26/12/2026 per 1947–63, 1971, 1987, 1995–2011; gli altri anni e i dettagli d'epoca, a memoria.
   Nomi e volti di fantasia; quelli veri nell'Excel («CHLUNGA» e capitoli). PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('ch_ccs',1957,2,'cambia','Una parola in mezzo al nome','I conservatori cattolici hanno anche operai, e gli operai hanno chiesto di vedersi scritti. Il partito aggiunge «cristiano-sociale» al nome. Il congresso discute tre ore sulla lineetta.',{p:'CEN',n:'CEN',o:{name:'Partito Conservatore Cristiano-Sociale',fam:'Cattolici conservatori e sociali',pos:[2,6,0]},si:'Allungare il nome',no2:'Restare solo conservatori'}),
 f('ch_an',1967,3,'nasce','Troppi italiani','Uno svizzero su sei non è svizzero: monta le autostrade, scava le gallerie e vive in baracca. Un industriale di Zurigo entra in Consiglio nazionale da solo, con un’idea sola: rimandarne a casa trecentomila.',{n:'DS',o:{name:'Azione per la Nazione',leader:'James Schwarzer',fam:'Contro l’immigrazione',color:'#6b4a2b',pos:[2,8,9],sg:'AN'},da:{PSS:.03,UDC:.03,AdI:.05},v:3.2}),
 f('ch_ppd',1970,3,'cambia','Via il cattolico dal nome','Dal 1970 i cattolici non si chiamano più cattolici né conservatori, ma «popolari democratici». A Friburgo una sezione vota contro e continua a stampare la carta intestata vecchia.',{p:'CEN',n:'CEN',o:{name:'Partito Popolare Democratico',fam:'Cristiano-democratici',pos:[1,4,-2]},guad:1.1,si:'Aprirsi ai protestanti',no2:'Restare il partito della parrocchia'}),
 f('ch_udc',1971,2,'fonde','I contadini cercano la città','Il partito dei contadini, degli artigiani e dei borghesi si unisce ai democratici di Glarona e dei Grigioni e cambia nome. I contadini diminuiscono ogni anno, e qualcuno il conto l’ha fatto.',{a:'UDC',b:'DEMO',n:'UDC',ref:'CH2003:UDC',o:{leader:'Hans Conzetti-Frey',fam:'Contadini e artigiani',pos:[4,5,2]},tieni:.95}),
 f('ch_poch',1971,3,'nasce','Assemblea permanente','Studenti di Basilea, Berna e Zurigo hanno letto tutto Lenin in tedesco e pensano che i comunisti ufficiali siano gente anziana. Si presentano in tre cantoni.',{n:'POC',o:{name:'Organizzazioni Progressiste',leader:'Georg Degenhart',fam:'Nuova sinistra',color:'#8d1b3d',pos:[-9,-6,2],sg:'POCH'},da:{PDL:.25,PSS:.02},v:1.5,casa:1}),
 f('ch_ver',1983,2,'nasce','Una federazione di girasoli','Il primo verde del mondo eletto in un parlamento nazionale era un vodese, nel 1979. Adesso i gruppi cantonali fondano una federazione: moderati a Berna, ribelli a Zurigo, e ognuno con il suo girasole.',{n:'VER',ref:'CH2003:VER',o:{leader:'Laurent Rebetez',fam:'Ecologisti',pos:[-3,-6,-2]},da:{PSS:.05,AdI:.12,POC:.25,PLR:.01},v:4,casa:1}),
 f('ch_auto',1985,0,'nasce','Il partito dell’automobile','I boschi muoiono, si parla di limiti di velocità e di marmitte catalitiche. Un avvocato di Zurigo ne ha abbastanza e fonda un partito il cui programma sta su un paraurti: «Via libera ai cittadini liberi».',{n:'AUT',o:{name:'Partito degli Automobilisti',leader:'Michael Dreyfuss',fam:'Libertari al volante',color:'#c22f2f',pos:[8,3,7],sg:'PA'},da:{PLR:.06,DS:.15,UDC:.05},v:3}),
 f('ch_poch93',1991,1,'muore','I rivoluzionari diventano verdi','Hanno quarant’anni, un orto e un posto fisso al cantone. Le Organizzazioni Progressiste si sciolgono: metà va con i Verdi, metà va ai colloqui con gli insegnanti.',{p:'POC',verso:{VER:.7,PSS:.2},piano:1}),
 f('ch_blo',1992,3,'cambia','Il pastore, l’industriale, il miliardo','Un industriale zurighese, figlio di pastore, ha appena vinto da solo contro il governo, i giornali e le banche il referendum sull’Europa. Il partito dei contadini adesso è un partito di chi dice no, e i manifesti li paga lui.',{p:'UDC',n:'UDC',ref:'CH2003:UDC',o:{leader:'Christoph Blochmann',fam:'Destra nazional-conservatrice',pos:[5,7,8]},guad:1.7,perd:.85,si:'La linea di Zurigo',no2:'Restare il partito di Berna'}),
 f('ch_aut99',1999,3,'muore','Senza benzina','Gli automobilisti hanno trovato un partito più grande che dice le stesse cose con più soldi.',{p:'AUT',verso:{UDC:.85},piano:1}),
 f('ch_adi',1999,3,'muore','Il partito del supermercato','Lo aveva fondato nel 1936 il padrone dei grandi magazzini a buon mercato, per dare voce ai consumatori. I consumatori hanno trovato altro da fare. I negozi restano.',{p:'AdI',verso:{PSS:.3,VER:.2,PLR:.2},piano:1}),
 f('ch_ds',2003,3,'muore','Quelli di prima','Dicevano da trentacinque anni le cose che adesso dice il primo partito del Paese. Restano con un deputato, l’ultimo, e la soddisfazione di avere avuto torto per primi.',{p:'DS',verso:{UDC:.8},piano:1}),
 f('ch_vl',2007,2,'nasce','Verdi con la cravatta','A Zurigo un gruppo di Verdi pensa che l’ambiente si salvi anche facendo quadrare i conti. Se ne vanno a fondare un partito dal nome che, detto in fretta, sembra un errore: Verdi liberali.',{n:'VLB',ref:'CH2019:VLB',o:{leader:'Martin Bäumli'},da:{VER:.1,PLR:.04,PSS:.03},v:2.5,casa:1}),
 f('ch_pbd',2008,2,'scinde','La consigliera che ha accettato','Il Parlamento ha cacciato il capo della destra dal governo e ha eletto al suo posto una grigionese del suo stesso partito, che ha accettato. Il partito espelle lei e tutta la sezione dei Grigioni. Loro fanno le valigie e un partito.',{p:'UDC',n:'PBD',ref:'CH2019:PBD',o:{leader:'Hans Grundler'},da:{UDC:.15,PLR:.02,CEN:.02},mp:.08,v:5.4}),
 f('ch_pls',2009,0,'fonde','I due liberalismi','Da centosessant’anni gli stessi notai si dividono tra radicali e liberali, e a Losanna ricordano ancora chi sparò a chi. Il partito più piccolo entra in quello più grande. Il nome prende un punto in mezzo.',{a:'PLR',b:'PLS',n:'PLR',ref:'CH2019:PLR',o:{leader:'Fulvio Pellegrini'},tieni:.95}),
 f('ch_cen',2021,0,'fonde','Due debolezze, un centro','I cattolici democratici tolgono dal nome l’ultima traccia di campanile e si uniscono ai conservatori democratici, che di elettori ne hanno pochi ma puntuali. Si chiameranno, semplicemente, il Centro.',{a:'CEN',b:'PBD',n:'CEN',ref:'CH:CEN',o:{leader:'Gerhard Pfisterer'},tieni:.95}),
 f('ch_udf',1975,1,'nasce','La Bibbia in Consiglio nazionale','Vengono da una costola degli antistranieri e dalle chiese libere del Bernese. Sono pochi, votano sempre e aprono le riunioni pregando.',{n:'UDF',ref:'CH2003:UDF',o:{leader:'Max Wahlen'},da:{PEV:.1,DS:.08},v:.9}),
 f('ch_pdl',2010,1,'muore','L’ultimo comunista di Vaud','Un partito che nel 1947 aveva sette deputati vota la fine della sua storia federale in un ristorante di Losanna. Al dolce cantano, tutti in piedi, e qualcuno ordina ancora vino.',{p:'PDL',verso:{PSS:.6,VER:.2},piano:1})];
const EV=A.leggi('sgch',`@1948|0|soc|Una rendita per tutti|L’assicurazione vecchiaia è in vigore da gennaio, ottant’anni dopo le prime richieste. Sono quaranta franchi al mese. Una vedova di Uri ha rimandato indietro il vaglia: pensava a un errore.|012
-Alzarla subito|4|t.05x6 cost+.05|pen+7 lav+3 imp-3|La vedova di Uri tiene il secondo vaglia e scrive per ringraziare.
-Lasciarla crescere piano|3|cost+.01|pen+3 cet+2|Undici riforme in cinquant’anni. Tutte per aumentarla, finché non bisognerà pagarla.
-Solo a chi ha bisogno|-1|cost-.03|pen-3 imp+3 cet-1|Si apre un ufficio per misurare il bisogno. Costa quasi quanto le rendite.
@1951|1|est|Commercio con prudenza|Gli americani non vogliono che macchine utensili e cuscinetti finiscano oltre la cortina. La Svizzera è neutrale, e i cuscinetti sono i migliori d’Europa. Un inviato di Washington è seduto in anticamera, con una lista.|011
-Rifiutare: siamo neutrali|0|us-6 ru+2|stu+2 pen+2 imp-4|L’inviato riparte. Al porto di Amburgo i pezzi per gli orologiai si fermano per qualche settimana.
-Un accordo, ma senza firmarlo|3|us+3|imp+4 cet+2|Un protocollo orale tra due signori con i cognomi comodi. Per decenni il Parlamento non ne saprà niente.
-Seguire la lista|-2|us+6 ru-5|imp-1 stu-3|Da Berna si seguono le liste degli altri. È una specie di neutralità pure questa.
@1956|3|soc|Le finestre con le candele|I carri armati sono a Budapest. A mezzogiorno di martedì tutto il Paese si ferma tre minuti, tram compresi. Alla frontiera arrivano i primi treni.|000
-Diecimila profughi, subito|6|cost+.03 ru-3|stu+6 cet+4 gio+3 lav+2|Letti offerti da famiglie che non sanno una parola di ungherese. I corsi di lingua li faranno i bambini.
-Una quota e un controllo|1|cost+.01|cet+2 rur+2|Quattromila, in ordine alfabetico.
-Solo aiuti ai campi in Austria|-3|cost+.01|stu-4 imp+1|Coperte, cioccolata e un comunicato.
@1959|0|soc|Gli uomini votano sulle donne|Il primo febbraio si vota per decidere se le donne possono votare. Votano gli uomini. Nei cantoni di montagna il manifesto più visto mostra un ciuccio con una mosca sopra.|002
-Tutto il governo in campagna per il sì|1|dem+.2|stu+5 gio+2 rur-5|Due uomini su tre dicono no. Vaud, Neuchâtel e Ginevra dicono sì e cominciano da soli.
-«I cantoni facciano come credono»|1||cet+2 rur+1|Alcuni cominciano. Uno, in montagna, comincerà nel 1990, e solo perché lo ordinerà un giudice.
-Consigliare di aspettare|-1|dem-.2|rur+4 pen+2 stu-6|Si aspettano dodici anni. Le donne fanno in tempo a diventare nonne.
@1959|3|gov|Due, due, due, uno|Si liberano quattro posti di governo su sette nello stesso giorno. Un segretario di partito gira i corridoi con un foglietto: due a te, due a me, due a loro, uno ai contadini. Per sempre, o quasi.|000
-Accettare la formula|5|dem+.1|cet+5 lav+3 imp+2|La chiamano formula magica. Dura quarantaquattro anni: nessuno vince, nessuno perde, i giornali si annoiano.
-Ogni volta si vota da capo|-2|dem+.1 ur+1|stu+3 cet-3|Quattro crisi in due anni. Poi qualcuno ritrova il foglietto.
-Un governo dei soli borghesi|-3|ur+3|imp+4 lav-7|I socialisti tornano all’opposizione e raccolgono firme. Con le firme, in Svizzera, si governa lo stesso.
@1964|2|soc|Volevamo braccia|Seicentomila italiani lavorano nei cantieri con un permesso di nove mesi e la valigia sotto la branda. L’accordo nuovo con Roma permetterebbe a chi resta di chiamare la famiglia. Le birrerie di Zurigo non parlano d’altro.|012
-Firmare: arrivano le famiglie|0|t.05x8 eu+2|imp+5 stu+4 rur-5 lav-3|«Volevamo braccia, sono arrivati uomini», scrive uno scrittore. Con gli uomini, dei bambini.
-Firmare, con un tetto per ogni ditta|1|t-.02x4|cet+2 lav+2 imp-3|Le ditte contano gli operai la sera, come le pecore.
-Restare agli stagionali|-1|eu-2|rur+3 stu-5 imp+1|I bambini arrivano lo stesso, nascosti. Imparano a giocare senza far rumore.
@1964|3|scan|Cento aerei e un preventivo|Il governo ha chiesto cento caccia francesi per ottocento milioni. Adesso ne servono altri cinquecento, e una commissione del Parlamento ha aperto i cassetti: il preventivo era stato ritoccato perché piacesse.|000
-Cinquantasette aerei e la verità|2|cost+.05 dem+.2|cet+5 stu+3|Si dimettono un generale, un capo di stato maggiore e poi il ministro. Gli aerei voleranno quarant’anni.
-Pagare la differenza|-5|cost+.15|cet-4 stu-4 imp+2|I cento arrivano. Volano benissimo e costano come duecento.
-Annullare tutto|0|eu-2|stu+4 pen-3|Parigi manda il conto della penale, scritto a mano.
@1968|2|soc|Un capannone vuoto|A Zurigo i giovani vogliono trasformare un magazzino vuoto davanti alla stazione in un centro autonomo. La sera del 29 giugno la polizia ha gli idranti e molta fretta.|012
-Dare il capannone|1|cost+.01|gio+6 stu+4 pen-4 imp-2|Dura sessantotto giorni, il tempo di scoprire chi pulisce.
-Un’altra sede, più lontana|1||cet+2 gio-2|Lontana un’ora di tram. Dopo dodici anni saranno di nuovo davanti alla stazione, con i figli più grandi.
-Mano dura|-2|ur+6|pen+4 rur+3 gio-6 stu-5|Pestaggi nelle cantine del grande magazzino. Un fotografo c’era.
@1970|1|gov|Tutti fuori, entro giugno|Un’iniziativa vuole ridurre gli stranieri al dieci per cento in ogni cantone: trecentomila persone da mandare a casa. Partiti, chiese, sindacati e imprese sono contrari. Nei bar nessuno dice niente, ed è questo che preoccupa.|001
-Girare il Paese per il no|3|eu+2|stu+4 imp+4 cet+1 rur-3|Il no vince col cinquantaquattro. In sette cantoni ha vinto il sì.
-Un tetto nazionale, prima del voto|2|t-.03x6|cet+3 lav+2 imp-3|Il no passa. Il tetto resta, e adesso è vostro.
-Restare neutrali|-4|eu-2|rur+3 stu-5 imp-4|Alla neutralità, almeno questa volta, non applaude nessuno.
@1971|0|soc|Dodici anni dopo|Si rivota. Nel frattempo l’uomo è andato sulla Luna, che in Svizzera non è un argomento, e il governo voleva firmare la Convenzione europea dei diritti dell’uomo «con una riserva» sulle donne. Le donne sono arrivate a Berna fischiando. Coi fischietti.|000
-«Sì», e basta|7|dem+.8|stu+6 gio+5 cet+5 pen+2|Due uomini su tre. In ottobre undici donne entrano in Parlamento e chiedono dove sia il bagno. Non c’è.
-Sì, ma i cantoni decidano per sé|3|dem+.5|cet+3 rur+2|Votano per Berna e non per il proprio villaggio. Dura altri vent’anni in un cantone solo.
-Aspettare ancora un po’|-7|dem-.4 ur+3|stu-7 gio-5 rur+1|I fischietti si sentono fino a Strasburgo.
@1974|1|gov|Un cantone in meno nella mappa|I giurassiani parlano francese, sono cattolici e da centosessant’anni stanno sotto Berna. Hanno bruciato un paio di fattorie e rubato una pietra di ottanta chili. Il 23 giugno si vota se fare un cantone.|011
-Votare distretto per distretto|4|dem+.3|cet+4 stu+4|Nord sì, sud no. Nasce il ventiseiesimo cantone, tagliato in due. La pietra tornerà, con qualche stella in più incisa sopra.
-Sì a tutto il Giura|1|ur+3|stu+2 rur-2|Nel sud si mettono i sacchi di sabbia davanti alle osterie.
-Lasciar fare a Berna|-3|ur+4|pen+1 stu-3|Berna conta i voti da sola. Si ricomincia dalle fattorie.
@1975|1|soc|Seduti in mezzo al cantiere|A Kaiseraugst devono costruire una centrale nucleare a dieci chilometri da Basilea. Quindicimila persone si sono sedute nel cantiere, con il fieno, le chitarre e il parroco. L’azienda chiede l’esercito.|001
-Trattare con gli occupanti|2|t-.02x6|stu+6 cet+2 imp-4|Undici settimane, poi escono da soli. La centrale non si farà mai: tredici anni dopo la seppellirà proprio un deputato della destra.
-Sospendere e studiare|1|cost+.02|cet+3 imp-2|Arrivano dodici perizie. Una dice che è meglio di no, undici dicono che dipende.
-Mandare i soldati|-5|ur+7|imp+2 stu-7 gio-6 cet-3|I soldati di leva conoscono metà degli occupanti. Uno è suo fratello.
@1977|1|scan|La filiale di Chiasso|Una grande banca ha scoperto che la sua filiale di Chiasso prestava i soldi dei clienti italiani, scappati dal fisco, a una società di vini e gelati nel Liechtenstein. Mancano più di due miliardi.|000
-Un patto di buona condotta tra banche|1|dem-.1|imp+4 cet+1 stu-3|Le banche si impegnano a chiedere ai clienti chi sono. I clienti rispondono.
-Rompere il segreto bancario|1|us+2 rev+.02|stu+5 lav+3 imp-6 cet-3|Si vota: tre svizzeri su quattro se lo tengono. Durerà fino a quando chiamerà Washington.
-Garantire i risparmi e tacere|-2|cost+.05|imp+3 lav-3 stu-3|Tre miliardi, si saprà dopo. Il direttore di Chiasso era molto stimato in paese.
@1980|2|soc|Opera e idranti|La città di Zurigo ha sessanta milioni per rinnovare l’Opera e nessuno per un centro giovanile. Il 30 maggio, all’uscita della prima, davanti all’Opera trovano duecento ragazzi, uova e un concerto di sirene.|010
-Un centro autonomo|1|cost+.01|gio+6 stu+4 pen-3|Nasce, si riempie, si spegne in due anni di eroina e buone intenzioni. L’idea, più piccola, resterà.
-Ascoltarli in televisione|1||gio+2 cet+1|Due ragazzi si presentano in giacca e chiedono il napalm sui giovani. Il Paese impiega una settimana a capire che scherzavano.
-Polizia|-3|ur+7|pen+4 imp+2 gio-7 stu-5|Un inverno di vetrine. La Svizzera scopre di avere una gioventù.
@1983|1|eco|Il tempo costa un franco al minuto|Gli orologiai hanno perso due posti su tre: il quarzo giapponese costa meno del cinturino. Un consulente propone di fondere tutto e fare un orologio di plastica, a cinquanta franchi. In valle ridono.|012
-Soldi pubblici alle valli dell’orologio|2|cost+.06|lav+5 imp-1 rur+2|Metà dei soldi va in corsi di informatica per incisori. Qualcuno impara davvero.
-Le banche mettano i soldi, voi la garanzia|3|gp+.08 cost+.02|imp+4 lav+3|L’orologio di plastica esce a marzo. Ne venderanno cento milioni, e pagherà lui gli altri.
-Il mercato faccia il suo|-2|gp-.05|imp+2 lav-6|A La Chaux-de-Fonds affittano bene gli atelier: c’è molta luce.
@1986|3|sic|Il Reno è rosso|Di notte, vicino a Basilea, è bruciato un magazzino di pesticidi. L’acqua dei pompieri è finita nel fiume. Le sirene hanno chiuso in casa mezza città, e fino in Olanda i pescatori raccolgono anguille morte a tonnellate.|000
-Regole nuove per la chimica|3|eu+3 cost+.02|stu+5 cet+4 imp-4|Vasche di raccolta in ogni deposito. In quindici anni nel Reno torneranno i salmoni.
-Pagare i danni ai vicini|1|eu+4 cost+.04|cet+2 imp+1|Olandesi e tedeschi mandano la lista delle anguille.
-«Situazione sotto controllo»|-6|eu-6|stu-7 cet-4 imp+1|L’azienda aveva ricevuto una perizia, anni prima. Era in un cassetto, asciutta.
@1989|0|scan|Una telefonata al marito|La prima donna mai eletta al governo ha telefonato al marito perché lasciasse un certo consiglio d’amministrazione. L’inchiesta trova la telefonata. Poi, in un archivio della polizia federale, trova anche novecentomila schede: chi va a messa, chi va a Mosca, chi beve birra la sera.|000
-Aprire le schede a tutti|3|dem+.5|stu+6 cet+4 pen-1|Trecentomila persone chiedono la propria. Una dice: «Beve volentieri una birra la sera».
-Bruciarle|-4|dem-.3|stu-7 cet-2|Il fumo si vede da piazza federale.
-Riformare la polizia, chiudere l’archivio|1|dem+.1|cet+3 stu-2|Aprirà tra cinquant’anni. Alcuni aspettano.
@1989|3|est|Una Svizzera senza esercito|Il muro è caduto da due settimane. Un gruppo di trentenni ha raccolto le firme per abolire l’esercito, e la domenica si vota. Il generale con i baffi dice: «La Svizzera non ha un esercito, è un esercito».|012
-«Ognuno voti come crede»|1|dem+.2|gio+5 stu+4 pen-4|Più di un terzo dice sì. L’esercito vince e si sente come se avesse perso.
-No, ma l’esercito dimagrisce|3|cost-.08|cet+4 stu+1 gio+2|Da seicentomila a quattrocentomila uomini, poi ancora meno. Le caserme diventano musei e ostelli.
-In difesa della difesa|0||pen+5 rur+4 gio-6 stu-4|Al corteo delle uniformi storiche sfila anche un cannone vero. È dei collezionisti.
@1991|1|soc|Lo sciopero delle donne|La parità è nella Costituzione da dieci anni, e sta lì. Il 14 giugno le orologiaie del Giura hanno deciso di incrociare le braccia, e l’idea è scappata di mano: mezzo milione di donne in viola, scope alle finestre, mense chiuse.|001
-Una legge con i ricorsi|3|dem+.2|stu+5 lav+4 cet+2 imp-3|Quattro anni per scriverla. Il congedo di maternità arriva nel 2005, al quinto referendum.
-Ascoltarle in Parlamento|1||cet+1 lav+1|La presidente sospende la seduta un quarto d’ora. Il quarto d’ora entra nei libri.
-«Avete già il voto»|-5|ur+2|rur+1 stu-6 lav-4 cet-2|Qualcuno ricorda da quanto tempo.
@1992|3|est|Il treno e la montagna|Il 6 dicembre si vota se entrare nello Spazio economico europeo: il mercato, non l’Unione. Ma in primavera il governo ha mandato a Bruxelles, con una lettera di mezza pagina, anche la domanda di adesione. Gli avversari la leggono in ogni piazza.|011
-Difendere il sì|-1|eu+4|imp+5 stu+4 rur-6|Cinquanta virgola tre di no, ventitremila voti. I romandi piangono, gli altri no: sulla mappa la frontiera delle lingue si vede a occhio nudo.
-Ritirare la domanda, salvare il mercato|1|eu-1|imp+3 cet+2 rur-1|Ci si gioca tutto l’ultima settimana. Vada come vada, seguiranno centoventi accordi, uno per ogni cosa.
-Trattare un accordo alla volta|0|eu-3 t-.02x4|cet+2 imp-2 rur+3|Ci vorranno sette anni per il primo pacchetto. Le mucche passeranno prima degli ingegneri.
@1995|0|soc|Il parco degli aghi|Dietro la stazione di Zurigo ogni giorno tremila persone comprano, si bucano e dormono. Prima era un parco, adesso è un vecchio scalo ferroviario. Arrivano in gita anche i fotografi giapponesi.|011
-Eroina sotto controllo medico|2|cost+.03|stu+5 cet+3 rur-3 pen-2|Uno scandalo per l’ONU, poi un modello. Muore la metà della gente, e i furti calano più della metà.
-Chiudere la piazza e curare|3|cost+.04 ur-2|cet+5 rur+2 imp+3|Chiudono in una notte di febbraio. I malati tornano ognuno al proprio comune, che non sapeva di averli.
-Solo polizia|0|ur+3|rur+4 pen+3 stu-4|Lo spaccio si sposta di trecento metri, poi di altri trecento.
@1996|3|scan|I conti di chi non è tornato|Migliaia di ebrei aprirono conti in Svizzera prima della guerra. Gli eredi chiedono i soldi; la banca chiede il certificato di morte. A New York un senatore ha fiutato la storia. Una guardia notturna ha appena trovato i registri nel trituratore.|010
-Una commissione di storici, archivi aperti|3|us+5 dem+.3|stu+6 cet+1 pen-4|Venticinque volumi. Dentro c’è anche la frontiera chiusa nel 1942, e la frase «la barca è piena».
-Paghino le banche|1|us+4|cet+3 imp-3|Un miliardo e un quarto di dollari, firmato a Brooklyn. Alla guardia notturna tocca l’esilio.
-«È un ricatto»|-1|us-8|pen+5 rur+3 stu-6 imp-3|Lo ha detto un ministro davvero, il giorno di San Silvestro. A New York cominciano dai conti correnti.
@2001|3|eco|Aerei fermi in pista|La compagnia di bandiera, la «banca volante», non ha più soldi per il cherosene. Il 2 ottobre gli equipaggi pagano gli alberghi con la carta di credito loro. La croce bianca è ferma in quaranta aeroporti.|011
-Due miliardi per farla ripartire|2|cost+.25 debt+.3|lav+4 cet+3 stu-2|Volerà tre anni con un altro nome, poi la compreranno i tedeschi. Farà utili, a Francoforte.
-Una compagnia più piccola con i privati|2|cost+.12|imp+2 cet+3 lav-1|Meno aerei, stessa cioccolata.
-Lasciarla fallire|-5|gp-.1 shock+.2|lav-6 cet-4 stu+1|Il Paese scopre di avere anche i sentimenti. Li aveva sulla coda di un aereo.
@2002|0|est|Il centonovantesimo|Le Nazioni Unite hanno la seconda casa a Ginevra e la Svizzera non ne fa parte. Nel 1986 disse no con il settantacinque per cento. Si rivota: serve anche la maggioranza dei cantoni.|001
-Sì, da neutrali|3|eu+3 us+2|stu+5 imp+3 cet+2 rur-3|Passa, dodici cantoni contro undici. Dopo, resta solo il Vaticano.
-Sì, ma senza farsi vedere|1|eu+2|cet+2 rur-1|Il dépliant del governo è così prudente che molti lo credono contrario.
-Ancora no|-2|eu-3|rur+4 pen+2 stu-5 imp-3|A Ginevra gli affitti restano alti lo stesso.
@2009|3|gov|Quattro minareti|In tutta la Svizzera i minareti sono quattro. Un’iniziativa vuole vietare il quinto. I sondaggi la danno perdente; sul manifesto le torri sembrano missili.|001
-Campagna per il no|0|dem+.1 mi+1|stu+5 imp+3 rur-4|Cinquantasette per cento di sì. I sondaggisti spiegano che la gente si vergognava di rispondere.
-«Decida il popolo»|1|mi-2|cet+1 rur+2 stu-3|Decide. Cinquantasette per cento di sì, e nessuno al governo ha un discorso pronto.
-Sostenerla|1|mi-7 dem-.3|rur+6 pen+3 stu-7 imp-3|Il quinto minareto non si farà. Gli altri quattro diventano una meta turistica.
@2014|0|est|Diciannovemila voti|Un’iniziativa contro l’«immigrazione di massa» è passata: cinquanta virgola tre. Chiede tetti per tutti, anche per gli europei. Con gli europei avete firmato che i tetti non ci sono, e il contratto si annulla tutto insieme.|011
-Applicarla alla lettera|0|eu-10 gp-.12|rur+6 pen+2 imp-7 stu-5|Bruxelles chiude i fondi per la ricerca il lunedì. Gli ospedali contano gli infermieri: metà è di là dal confine.
-Preferenza ai disoccupati di qui, e basta|2|eu-1|imp+4 cet+2 rur-5|Tre anni per scrivere una legge che non fa quasi niente. È stata scritta con cura.
-Rivotare|-3|eu+2 dem-.2|stu+4 rur-6 cet-2|«Il popolo si è sbagliato» non è una frase che qui porta fortuna.
@2019|1|soc|Viola e verde|In primavera gli studenti scioperano per il clima, in giugno le donne tornano in piazza, ventotto anni dopo. Fa caldo. Il ghiacciaio di Pizol ha già il suo funerale in agenda, con il prete.|001
-Una legge sul clima, con le tasse|1|t-.03x6 rev+.04|gio+6 stu+5 rur-5 imp-2|Due anni dopo il referendum la boccia per tre punti: le campagne avevano altre idee sulla benzina.
-Incentivi, niente tasse|2|cost+.12|cet+4 rur+1 imp+2 gio+1|Pompe di calore per tutti. Questa passa.
-«Da soli non cambiamo il clima»|-3||rur+3 pen+1 gio-7 stu-5|Al funerale del ghiacciaio c’erano duecentocinquanta persone, in nero e in scarponi.
@2024|0|soc|La tredicesima|I sindacati propongono una mensilità in più a tutti i pensionati. Il governo dice che non ci sono i soldi. In sessantasei anni nessuna iniziativa sindacale per più spesa sociale è mai passata.|021
-Sì, e si paga con i contributi|4|cost+.35 rev+.2|pen+8 lav+4 imp-4|Passa col cinquantotto. Il coperchio alla pentola lo metterà il prossimo governo.
-No, i conti prima|-2||imp+4 gio+2 pen-7 lav-3|Passa lo stesso. La lettera degli ex ministri contrari, tutti con la pensione da ministro, ha aiutato.
-Solo ai pensionati poveri|2|cost+.1|pen+3 cet+3 lav+1|Ragionevole, quindi difficile da mettere su un manifesto.`);
A.add('CH',{nome:'Svizzera',da:1947,solo:1,
 cap:[['CH1947',-313],['CH2003',-89],['CH2019',-25],['CH',0]],
 nom:{},veti:{PDL:['PLR','UDC','CEN','PLS'],DS:['PSS','VER','PDL','POC'],POC:['*'],AUT:['PSS','VER'],UDF:['VER','PSS']},
 gov0:{},monB:MON135.ERA.CH1947,
 /* k = quanto valeva allora un franco di oggi; PIL in miliardi di franchi */
 mon:[[-313,{k:.21,gdp:19}],[A.Q(1955),{k:.24,gdp:28}],[A.Q(1965),{k:.31,gdp:63}],[A.Q(1975),{k:.56,gdp:150}],[A.Q(1985),{k:.72,gdp:250}],[A.Q(1995),{k:.92,gdp:390}],[-89,{k:.96,gdp:475}],[0,{k:1,gdp:882}]],
 econ:[[1950,{gpot:4.6,ustar:1,pit:1.5,rn:2.5}],[1960,{gpot:5,ustar:.4,pit:3.2,rn:2.6}],[1973,{gpot:2,ustar:.6,pit:7,rn:4}],[1980,{gpot:1.9,ustar:.8,pit:4,rn:3.6}],[1991,{gpot:1.2,ustar:3.4,pit:3.2,rn:4}],[1997,{gpot:1.9,ustar:3.8,pit:.8,rn:1.6}]],
 camere:[[1951,3,'CH1947#196'],[1963,3,'CH2003']],
 voti:[[1947,3,{PSS:26.2,PLR:23,CEN:21.2,UDC:12.1,PDL:5.1,AdI:4.4,PLS:3.2,DEMO:2.9,PEV:.9}],[1951,3,{PSS:26,PLR:24,CEN:22.5,UDC:12.6,AdI:5.1,PDL:2.7,PLS:2.6,DEMO:2.2,PEV:1}],[1955,3,{PSS:27,PLR:23.3,CEN:23.2,UDC:12.1,AdI:5.5,PDL:2.6,PLS:2.2,DEMO:2.1,PEV:1.1}],[1959,3,{PSS:26.4,PLR:23.7,CEN:23.3,UDC:11.6,AdI:5.5,PDL:2.7,PLS:2.3,DEMO:2.1,PEV:1.4}],[1963,3,{PSS:26.6,PLR:23.9,CEN:23.4,UDC:11.4,AdI:5,PLS:2.2,PDL:2.2,DEMO:1.8,PEV:1.6}],
 [1967,3,{PSS:23.5,PLR:23.2,CEN:22.1,UDC:11,AdI:9.1,PDL:2.9,PLS:2.3,PEV:1.6,DEMO:1.4,DS:.6}],[1971,3,{PSS:22.9,PLR:21.7,CEN:20.4,UDC:11.1,AdI:7.6,DS:7.5,PDL:2.6,PLS:2.2,PEV:2.2,POC:.1}],[1975,3,{PSS:24.9,PLR:22.2,CEN:21.1,UDC:9.9,AdI:6.1,DS:5.5,PDL:2.4,PLS:2.4,PEV:2,POC:1}],[1979,3,{PSS:24.4,PLR:24,CEN:21.3,UDC:11.6,AdI:4.1,PLS:2.8,PEV:2.2,PDL:2.1,DS:1.9,POC:1.7}],[1983,3,{PLR:23.3,PSS:22.8,CEN:20.2,UDC:11.1,AdI:4,VER:3.5,DS:2.9,PLS:2.8,POC:2.2,PEV:2.1,PDL:.9}],
 [1987,3,{PLR:22.9,CEN:19.6,PSS:18.4,UDC:11,VER:7.5,AdI:4.2,PLS:2.7,AUT:2.6,DS:2.9,PEV:1.9,POC:1.3,UDF:.9,PDL:.8}],[1991,3,{PLR:21,PSS:18.5,CEN:18,UDC:11.9,VER:6.8,AUT:5.1,DS:3.4,PLS:3,AdI:2.8,PEV:1.9,UDF:1,PDL:.8}],[1995,3,{PSS:21.8,PLR:20.2,CEN:16.8,UDC:14.9,VER:6.5,AUT:4,DS:3.1,PLS:2.7,AdI:1.8,PEV:1.8,UDF:1.3,PDL:1.2}],[1999,3,{UDC:22.6,PSS:22.5,PLR:19.9,CEN:15.8,VER:5.3,PLS:2.3,DS:1.8,PEV:1.8,UDF:1.2,PDL:1,AUT:.9,AdI:.7}],[2003,3,{UDC:26.7,PSS:23.3,PLR:17.3,CEN:14.4,VER:7.9,PEV:2.3,PLS:2.2,UDF:1.3,DS:1,PDL:.7}],
 [2007,3,{UDC:28.6,PSS:19.3,PLR:15.5,CEN:14.3,VER:9.5,PEV:2.4,VLB:2.1,PLS:1.8,UDF:1.3,PDL:.7}],[2011,3,{UDC:26.6,PSS:18.8,PLR:15.1,CEN:12.3,VER:8.5,PBD:5.4,VLB:5.4,PEV:2,UDF:1.3,PDL:.9}],[2015,3,{UDC:29.4,PSS:18.8,PLR:16.4,CEN:11.6,VER:7.1,VLB:4.6,PBD:4.1,PEV:1.9,UDF:1.2}],[2019,3,{UDC:25.6,PSS:16.8,PLR:15.1,VER:13.2,CEN:11.4,VLB:7.8,PBD:2.5,PEV:2.1,UDF:1}],[2023,3,{UDC:27.9,PSS:18.3,PLR:14.3,CEN:14.1,VER:9.8,VLB:7.6,PEV:1.9,UDF:1.2}]],
 spinta:{VER:()=>.9+Math.max(0,50-approval())*.004,UDC:()=>S.t<-150?1:.85+(S.unrest||0)*.004,DS:()=>1.25+(S.unrest||0)*.006},
 debito:[[1955,55],[1965,33],[1975,38],[1985,36],[1990,31],[1998,52]],
 volti:[[1949,0,'PLR','Aleardo Pinotti'],[1953,0,'PSS','Walther Bringolfer'],[1954,0,'PLR','Eugen Dietschin'],[1960,1,'CEN','Ettore Tenconi'],[1960,2,'PLR','Nello Celioni'],[1960,3,'PDL','Jean Vincentin'],[1962,2,'PSS','Fritz Grütterli'],[1962,2,'AdI','Rudolf Suterli'],[1965,1,'UDC','Hans Conzetti-Frey'],[1968,1,'CEN','Franz Josef Kurmanner'],[1968,2,'PLR','Henri Schmittet'],[1970,1,'PSS','Arthur Schmidli'],[1972,1,'DS','Valentin Oehling'],[1973,1,'CEN','Hans Wyerli'],[1974,1,'PLR','Fritz Honegg'],[1974,3,'PSS','Helmut Hubachner'],[1976,3,'UDC','Fritz Hofstetter'],[1978,1,'PLR','Yann Richterich'],[1978,2,'AdI','Walter Bielmann'],[1984,1,'PLR','Bruno Hunzinger'],[1984,1,'CEN','Flavio Cottini'],[1984,2,'UDC','Adolf Oggier'],[1985,1,'PLS','Gilbert Coutin'],[1987,0,'CEN','Eva Segmüllerin'],[1987,2,'DS','Rudolf Kellner'],[1988,1,'UDC','Hans Uhlenmann'],[1989,1,'PLR','Franz Steineggerli'],[1990,1,'PSS','Peter Bodenmatt'],[1992,1,'CEN','Carlo Schmidt-Sutter'],[1992,1,'VER','Verena Dienerin'],[1992,3,'AdI','Monika Webermann'],[1993,1,'PLS','François Jeannin'],[1996,0,'UDC','Ueli Mauch'],[1997,0,'CEN','Adalbert Durrenberg'],[1997,2,'PSS','Ursula Kocher'],[1997,3,'VER','Ruedi Baumgart'],[2000,3,'PSS','Christiane Brunschwiler'],[2001,0,'PLR','Gerold Bühlmann'],[2001,1,'CEN','Philipp Stähli'],[2001,3,'VER','Ruth Gennaro'],[2002,1,'PLS','Claude Ruchat'],[2003,0,'PLR','Christiane Langenegger'],[2004,0,'PSS','Hans-Jürg Fehrli'],[2004,1,'CEN','Doris Leuthold'],[2004,2,'PEV','Ruedi Aeschbach'],[2005,0,'PLR','Fulvio Pellegrini'],[2006,2,'CEN','Christophe Darbellin'],[2008,0,'PSS','Christian Levrand'],[2008,0,'UDC','Toni Brunnerli'],[2008,1,'VER','Ueli Leuenbergin'],[2012,1,'VER','Regula Rytel'],[2012,1,'PBD','Martin Landert'],[2012,1,'PLR','Philipp Müllener'],[2014,1,'PEV','Marianne Streuli'],[2016,1,'PLR','Petra Gössweiler'],[2016,1,'CEN','Gerhard Pfisterer'],[2016,1,'UDC','Albert Röthlin'],[2017,2,'VLB','Jürg Grossmann'],[2020,1,'VER','Balthasar Glättlin'],[2020,2,'UDC','Marco Chiesani'],[2020,3,'PSS','Cédric Wermeille'],[2021,1,'PEV','Lilian Studach'],[2021,3,'PLR','Thierry Burckhalter'],[2024,0,'UDC','Marcel Dettwiler'],[2024,1,'VER','Lisa Mazzoleni']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga della Svizzera','Qui non si vince da soli: i partiti grandi governano insieme quasi sempre, e la partita è su chi conta di più. I contadini diventano nel 1971 il partito che trent’anni dopo sarà il primo del Paese; se nel 1992 scegli di restare «il partito di Berna», la svolta non arriva. Entrano al governo i primi quattro per seggi; in Normale e Difficile il collegio lo guida il primo dei quattro. Non c’è soglia: con l’uno per cento, nel cantone giusto, si entra. Le donne votano dal 1971. La Svizzera non entra né nella NATO né nell’Unione europea. I deputati sono 194, poi 196 dal 1951 e 200 dal 1963. Nel gioco il governo ha un capo; quello vero ha sette pari grado e un presidente a turno.']]});
})();
