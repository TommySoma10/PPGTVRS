/* [nome, cat, descrizione, dal, fino (0=ancora), e, s, v, costo abrogazione %PIL, gettito abrogazione %PIL, effetti gruppi abrogazione] */
const BLD={
IT:[
['Riforma Fornero delle pensioni','soc','Età di vecchiaia a 67 anni (66 prima del 2019), calcolo contributivo per tutti e uscite anticipate legate agli anni di contributi.',2012,0,3,1,0,.9,0,{pen:5,lav:2,gio:-3,imp:-1}],
['Legge Biagi e contratti flessibili','lav','Introduce contratti a progetto, somministrazione e lavoro intermittente: più flessibilità in entrata.',2003,2015,4,0,0,.1,0,{lav:3,pre:3,imp:-3}],
['Jobs Act e contratto a tutele crescenti','lav','Per i nuovi assunti l’indennizzo sostituisce in larga parte il reintegro; decontribuzione per le assunzioni stabili.',2015,0,4,0,0,.2,0,{lav:3,pre:3,imp:-3,gio:1}],
['Legge Bossi-Fini sull’immigrazione','sic','Ingresso regolato da quote e da un contratto di lavoro; respingimenti e permesso di soggiorno legato all’impiego.',2002,0,1,3,4,.05,0,{imp:-1,cet:2,rur:-3}],
['Servizio sanitario nazionale con ticket','soc','Assistenza universale finanziata dalla fiscalità generale; compartecipazione alla spesa tramite ticket.',1978,0,-2,0,0,.15,0,{pen:2,lav:1,imp:-1}],
['Riforma Gelmini dell’università','soc','Riordino degli atenei, tagli lineari e nuovo sistema di reclutamento dei docenti.',2010,0,2,0,0,.15,0,{stu:3,gio:2,dip:2,imp:-1}],
['Imposta sul reddito a scaglioni progressivi','eco','Aliquote crescenti con il reddito, detrazioni per lavoro dipendente e per i figli a carico.',1974,0,-2,0,0,-.2,.3,{lav:-1,cet:-2,imp:-1}],
['Reddito di cittadinanza (poi assegno di inclusione)','soc','Sostegno al reddito per le famiglie povere con obblighi di attivazione al lavoro.',2019,0,-4,0,0,.6,0,{pre:-4,lav:-1,gio:-1,rur:-3}],
['Quota 100 e uscite anticipate','soc','Pensionamento anticipato con requisiti combinati di età e contributi.',2019,2021,-3,0,0,.4,0,{pen:-3,lav:-2,gio:2}],
['Ammortizzatori sociali e cassa integrazione','lav','Sostegno al reddito per i lavoratori delle aziende in crisi, con ampie deroghe.',1975,0,-3,0,0,.25,0,{lav:-3,pre:-2,imp:1}],
],
DE:[
['Salario minimo legale','lav','Soglia oraria nazionale fissata da una commissione paritetica e aggiornata nel tempo.',2015,0,-3,0,0,-.1,0,{lav:-3,pre:-3,imp:1}],
['Agenda 2010 e riforme Hartz','lav','Sussidio di base per chi cerca lavoro con obblighi di attivazione, minijob e flessibilità.',2003,0,4,0,0,.3,0,{lav:2,pre:3,imp:-2}],
['Freno all’indebitamento (Schuldenbremse)','eco','Limite allo 0,35% del PIL per il deficit strutturale federale; dal 2025 con deroghe per difesa e infrastrutture.',2009,0,5,0,0,.5,0,{lav:1,pen:1,cet:1,imp:-1}],
['Pensione a 67 anni','soc','L’età di pensionamento sale gradualmente da 65 a 67 anni.',2007,0,3,0,0,.4,0,{pen:3,lav:2,gio:-2}],
['Uscita dal nucleare','amb','Decisa per legge nel 2002, accelerata nel 2011 e completata nell’aprile 2023.',2002,0,-2,-2,0,.2,0,{imp:2,pen:-1,rur:-1}],
['Legge sulle energie rinnovabili (EEG)','amb','Tariffe incentivanti e priorità di rete per le fonti rinnovabili.',2000,0,-3,-2,0,.3,-.1,{imp:2,cet:-1,pen:-1}],
['Assicurazione sanitaria obbligatoria','soc','Casse pubbliche e assicurazioni private, con contributi divisi tra datore e lavoratore.',1883,0,-1,0,0,.2,0,{lav:-1,pen:-1,imp:1}],
['Legge sulla cittadinanza','sic','Cittadinanza per nascita con requisiti sui genitori e naturalizzazione dopo anni di residenza.',2000,0,0,0,2,.0,0,{imp:-1,cet:2,rur:-2}],
],
FR:[
['Settimana di 35 ore','lav','Durata legale del lavoro a 35 ore settimanali, con straordinari maggiorati.',2000,0,-4,0,0,-.1,0,{lav:-3,imp:3,pre:-1}],
['Pensioni: età legale a 64 anni','soc','La riforma del 2023 porta l’età legale da 62 a 64 anni; la finanziaria 2026 ne ha sospeso l’avanzamento fino al 2028.',2023,0,4,0,0,.5,0,{pen:4,lav:3,gio:-2}],
['Pensioni: età legale a 62 anni','soc','Età legale di pensionamento a 62 anni dal 2010, con 41–43 annualità per il tasso pieno.',2011,2022,3,0,0,.4,0,{pen:3,lav:2,gio:-2}],
['Imposta sulla ricchezza immobiliare (IFI)','eco','Dal 2018 sostituisce l’ISF e colpisce solo il patrimonio immobiliare.',2018,0,5,0,0,-.2,.15,{lav:3,gio:2,imp:-3,cet:-3}],
['Imposta di solidarietà sulla fortuna (ISF)','eco','Imposta annua sui grandi patrimoni, abolita nel 2018.',1989,2017,-5,0,0,-.3,.4,{lav:2,gio:2,imp:-3}],
['Salario minimo (SMIC)','lav','Salario minimo interprofessionale indicizzato all’inflazione.',1970,0,-3,0,0,-.1,0,{lav:-3,pre:-3,imp:1}],
['Allocations chômage','lav','Indennità di disoccupazione con durata e importo fissati dalla legge e dalle parti sociali.',1958,0,-2,0,0,.25,0,{lav:-3,pre:-3}],
['Laicità nella scuola e nello spazio pubblico','dir','Divieto dei simboli religiosi ostentati a scuola e nel servizio pubblico (legge del 2004).',2004,0,0,-1,2,0,0,{cet:2,rur:-2}],
],
ES:[
['Riforma del lavoro del 2012','lav','Licenziamento più semplice, indennizzo ridotto, contrattazione aziendale prevalente.',2012,2021,5,0,0,.1,0,{lav:3,pre:3,imp:-3}],
['Riforma del lavoro del 2021','lav','Limita i contratti a termine e rilancia il contratto a tempo indeterminato.',2022,0,-3,0,0,.0,0,{imp:-3,pre:-3,lav:2}],
['Salario minimo interprofesional','lav','Aggiornato per decreto con la consultazione delle parti sociali.',1963,0,-3,0,0,-.05,0,{lav:-2,pre:-2,imp:1}],
['Ingreso mínimo vital','soc','Reddito minimo statale per le famiglie in povertà.',2020,0,-3,0,0,.3,0,{pre:-3,lav:-1,rur:-2}],
['Legge sull’eutanasia','dir','Aiuto a morire con procedura e controlli di garanzia.',2021,0,0,-5,0,0,0,{cet:2,pen:2,rur:2}],
['Legge sul matrimonio egualitario','dir','Il matrimonio civile è aperto alle coppie dello stesso sesso.',2005,0,0,-5,0,0,0,{cet:2,rur:3,pen:2}],
['Pensioni indicizzate all’inflazione','soc','Rivalutazione annuale legata all’IPC dal 2023.',2023,0,-3,0,0,.3,0,{pen:-4,lav:-1,gio:2}],
['Sistema delle autonomie territoriali','ist','Diciassette comunità autonome con competenze su sanità, scuola e fisco regionale.',1978,0,0,0,-4,.0,0,{rur:-2,cet:1}],
],
UK:[
['National Living Wage','lav','Salario minimo orario per gli adulti, aggiornato ogni anno.',2016,0,-3,0,0,-.05,0,{lav:-2,pre:-3,imp:1}],
['Universal Credit','soc','Sussidio unico che ha riunito sei prestazioni, con tetti e condizionalità.',2013,0,3,0,0,.4,0,{pre:-3,lav:-1,rur:-2}],
['Tetto al sussidio per i figli (two-child limit)','soc','Il sussidio per i figli copre solo i primi due; abolito da aprile 2026.',2017,2025,4,2,0,.15,0,{pre:-3,gio:-2,rur:-1}],
['Legge sul clima (Climate Change Act)','amb','Dal 2008 budget di carbonio quinquennali vincolanti; dal 2019 obiettivo di zero emissioni nette al 2050.',2008,0,-2,-2,0,.3,0,{imp:2,rur:1}],
['Uscita dall’Unione europea','ist','In vigore dal 2020, con l’accordo di commercio e cooperazione.',2020,0,3,2,6,.8,0,{imp:-3,cet:-2,gio:-4,pre:-3}],
['Devolution a Scozia, Galles e Irlanda del Nord','ist','Parlamenti e governi propri con ampie competenze.',1999,0,0,-1,-5,0,0,{rur:3,cet:-1}],
['Servizio sanitario nazionale (NHS)','soc','Cure gratuite al momento dell’erogazione, finanziate dalla fiscalità generale.',1948,0,-3,0,0,.2,0,{pen:2,lav:1,imp:-1}],
['Legge sull’uguaglianza (Equality Act)','dir','Divieto di discriminazione per età, genere, etnia, religione, disabilità.',2010,0,-1,-3,0,.0,0,{cet:2,rur:3}],
],
US:[
['Affordable Care Act','soc','Obbligo di copertura, sussidi e divieto di rifiutare chi ha patologie preesistenti.',2010,0,-4,0,0,.7,0,{lav:-3,pre:-3,imp:2}],
['Tax Cuts and Jobs Act','eco','Aliquote federali ridotte per persone e imprese dal 2018; nel 2025 le riduzioni per le persone sono state rese permanenti.',2018,0,5,0,0,-.0,.9,{imp:-3,cet:-1,lav:2}],
['Medicare e Medicaid','soc','Assistenza pubblica per anziani e per redditi bassi.',1965,0,-4,0,0,.9,0,{pen:6,pre:4,lav:2}],
['Social Security','soc','Pensione pubblica a ripartizione finanziata dai contributi.',1935,0,-3,0,0,.9,0,{pen:7,lav:2,gio:-2}],
['Salario minimo federale','lav','Soglia oraria fissata dal Congresso dal 1938; dal 2009 è ferma a 7,25 dollari.',1938,0,-3,0,0,-.05,0,{lav:-2,pre:-3,imp:1}],
['Dodd-Frank sulla finanza','eco','Regole su banche, derivati e protezione dei consumatori dopo la crisi del 2008.',2010,0,-3,0,0,.0,.1,{imp:2,cet:1,lav:-1}],
['Inflation Reduction Act','amb','Incentivi alle energie pulite e tetti ai costi di alcuni farmaci.',2022,0,-4,-2,0,.5,-.2,{imp:2,rur:1,cet:-1}],
['Legge sui diritti civili (Civil Rights Act)','dir','Vieta discriminazioni per razza, colore, religione, sesso e origine.',1964,0,-1,-3,0,0,0,{cet:2,rur:3}],
],
GR:[
['Memorandum con la troika: tagli e riforme','eco','Pacchetto di austerità e riforme strutturali concordato con i creditori.',2010,2018,5,0,0,-1.0,.5,{pen:6,lav:4,pre:4,dip:5}],
['Riforma delle pensioni Katrougalos','soc','Pensione nazionale e riduzione delle pensioni più alte.',2016,0,-2,0,0,.4,0,{pen:3,lav:1,imp:-1}],
['Imposta unica sulla proprietà (ENFIA)','eco','Tassa annua sugli immobili introdotta durante la crisi.',2014,0,-3,0,0,-.5,.5,{rur:3,pen:2,imp:2}],
['Salario minimo','lav','Salario minimo nazionale fissato per legge.',1990,0,-2,0,0,-.05,0,{lav:-2,pre:-2,imp:1}],
['Legge sulla cittadinanza','sic','Cittadinanza per i figli di stranieri con residenza e scuola greca.',2015,0,0,-1,0,0,0,{cet:2,rur:-2}],
],
PT:[
['Programma di aggiustamento con la troika','eco','Austerità e riforme strutturali concordate con i creditori.',2011,2014,5,0,0,-.8,.4,{pen:5,lav:4,pre:4,dip:5}],
['Riforma del codice del lavoro','lav','Licenziamenti più facili e riduzione delle indennità.',2012,0,4,0,0,.1,0,{lav:3,pre:3,imp:-2}],
['Tariffa sociale dell’energia','soc','Sconto in bolletta per le famiglie vulnerabili.',2010,0,-2,0,0,.05,0,{pen:2,pre:2}],
['Salario minimo nazionale','lav','Fissato per decreto e aggiornato con le parti sociali.',1974,0,-3,0,0,-.05,0,{lav:-2,pre:-2,imp:1}],
['Servizio sanitario nazionale','soc','Sanità universale e tendenzialmente gratuita.',1979,0,-3,0,0,.3,0,{pen:3,lav:2}],
],
NL:[
['Pensione statale (AOW) a 67 anni','soc','Età in aumento fino a 67 anni (raggiunti nel 2024), poi legata alla speranza di vita.',2013,0,3,0,0,.3,0,{pen:3,lav:2,gio:-2}],
['Obbligo assicurativo sanitario','soc','Assicurazione sanitaria privata obbligatoria con premi sussidiati.',2006,0,2,0,0,.1,0,{pre:2,imp:-1}],
['Legge sull’eutanasia','dir','Dal 2002 è legale con rigorosi criteri di cura.',2002,0,0,-5,0,0,0,{cet:2,rur:3}],
['Interesse sul mutuo deducibile','inf','Detrazione degli interessi sul mutuo prima casa, in graduale riduzione.',1985,0,-1,0,0,.2,-.05,{imp:1,cet:2,pen:1}],
['Sistema di contrattazione collettiva','lav','Accordi di settore estesi per legge a tutti i lavoratori.',1937,0,-2,0,0,0,0,{lav:-2,imp:1}],
],
PL:[
['500+ sussidio per i figli','soc','Assegno mensile per ogni figlio, poi trasformato in «800+».',2016,0,-4,3,2,.9,0,{gio:-3,pen:2,rur:-3,pre:-3}],
['Pensione a 60/65 anni','soc','Ripristino dell’età pensionabile abbassata (60 donne, 65 uomini).',2017,0,-3,0,0,.5,0,{pen:-3,lav:-2,gio:2}],
['Riforma della magistratura','ist','Cambiamenti nella nomina dei giudici e nella disciplina della magistratura.',2017,0,0,2,3,0,0,{cet:3,stu:3,gio:3,rur:-3}],
['Legge restrittiva sull’aborto','dir','Dopo la sentenza del Tribunale costituzionale (in vigore dal 2021) l’aborto è ammesso solo in caso di stupro o pericolo per la donna.',2021,0,0,5,3,0,0,{cet:-4,gio:-4,stu:-5,rur:3}],
['Tassa bancaria','eco','Imposta sugli attivi delle banche introdotta nel 2016.',2016,0,-3,0,0,-.4,0,{imp:3,cet:1}],
],
AT:[
['Pensioni: età legale 65/60','soc','Uomini a 65 anni, donne in graduale aumento fino a 65.',2024,0,3,0,0,.3,0,{pen:3,lav:2,gio:-2}],
['Cassa integrazione («Kurzarbeit»)','lav','Riduzione concordata dell’orario con sostegno statale.',2009,0,-3,0,0,.2,0,{lav:-3,imp:1}],
['Divieto di indossare il velo integrale','dir','Divieto di coprire il volto negli spazi pubblici (2017).',2017,0,0,3,4,0,0,{rur:2,pen:1,cet:-2}],
['Imposta di successione abolita','eco','Imposta di successione abolita dal 2008.',2008,0,4,0,0,-.1,.1,{lav:1,imp:-2}],
['Sistema di previdenza sociale (Sozialversicherung)','soc','Assicurazioni pubbliche di malattia, pensione e infortuni.',1955,0,-3,0,0,.3,0,{pen:3,lav:2}],
],
SE:[
['Modello svedese di welfare: sanità e scuola universali','soc','Servizi pubblici finanziati da imposte elevate.',1980,0,-4,0,0,.9,0,{pen:5,lav:3,pre:3}],
['Voucher scolastici e libera scelta','soc','Famiglie scelgono scuole pubbliche o private finanziate con voucher.',1992,0,4,0,0,.2,0,{gio:-2,cet:-2,imp:-1}],
['Tetto di spesa e avanzo strutturale','eco','Regola di bilancio con obiettivo di avanzo dello 0,33% del PIL.',2000,0,4,0,0,.5,0,{imp:-1,cet:-1}],
['Politica d’asilo restrittiva','sic','Permessi temporanei e requisiti più severi per i ricongiungimenti.',2016,0,1,3,4,.05,0,{imp:-1,cet:2,rur:-2}],
['Imposta sul valore aggiunto del 25%','eco','Aliquota ordinaria elevata con riduzioni su beni essenziali.',1990,0,2,0,0,-.5,.7,{lav:3,pre:3}],
],
BE:[
['Indicizzazione automatica dei salari','lav','I salari seguono l’inflazione con meccanismo automatico.',1920,0,-3,0,0,.4,0,{lav:-4,pen:-1,imp:2}],
['Sistema federale e comunità linguistiche','ist','Competenze divise tra Stato, Regioni e Comunità.',1993,0,0,0,-4,0,0,{rur:2}],
['Legge sull’eutanasia','dir','Legale dal 2002, esteso ai minori nel 2014.',2002,0,0,-5,0,0,0,{cet:2,rur:3}],
['Pensione a 66-67 anni','soc','Età di vecchiaia in aumento graduale.',2025,0,3,0,0,.3,0,{pen:3,lav:2,gio:-2}],
['Assicurazione disoccupazione senza limiti di durata','lav','Indennità senza scadenza ma decrescente.',1944,2025,-3,0,0,.3,0,{lav:-3,pre:-3}],
],
IE:[
['Aliquota societaria al 12,5%','eco','Imposta sulle imprese tra le più basse d’Europa (15% per i grandi gruppi dal 2024).',2003,0,5,0,0,-.9,.9,{imp:-3,lav:1,dip:-1}],
['Misure di austerità post-2010','eco','Tagli di spesa e aumento di imposte durante il programma con la troika.',2010,2013,5,0,0,-.6,.3,{pen:4,lav:3,pre:3,dip:5}],
['Referendum sul matrimonio egualitario','dir','Riconosciuto dal 2015 con voto popolare.',2015,0,0,-5,0,0,0,{cet:2,rur:3,pen:3}],
['Ottavo emendamento abrogato','dir','Depenalizzazione dell’aborto dopo il referendum del 2018.',2018,0,0,-4,0,0,0,{cet:2,rur:3,pen:3}],
['Servizio sanitario con liste d’attesa e assicurazione privata','soc','Sistema misto con copertura pubblica parziale.',1970,0,0,0,0,.2,0,{pen:2,lav:1,imp:-1}],
],
DK:[
['Flessicurezza','lav','Licenziamenti facili, sussidi generosi e formazione obbligatoria.',1994,0,0,0,0,.4,0,{lav:-1,pre:-2,imp:2}],
['Welfare universale finanziato dalle imposte','soc','Sanità, scuola e anziani garantiti a tutti.',1980,0,-4,0,0,.9,0,{pen:5,lav:3}],
['Pensione legata alla speranza di vita','soc','L’età di pensionamento sale con la speranza di vita: 67 anni oggi, 68 dal 2030, 69 dal 2035 e 70 dal 2040.',2011,0,4,0,0,.4,0,{pen:3,lav:2,gio:-2}],
['Politica di asilo restrittiva','sic','Permessi temporanei, tetti ai ricongiungimenti.',2016,0,1,4,4,.05,0,{imp:-1,cet:2,rur:-2}],
['Tassa sul carbonio e sull’energia','amb','Imposta su benzina e combustibili con gettito destinato alla transizione.',1992,0,-2,-2,0,.3,-.1,{imp:2,rur:-1}],
],
FI:[
['Sistema sanitario municipale','soc','Sanità pubblica gestita dai comuni.',1972,2022,-3,0,0,.5,0,{pen:3,lav:2}],
['Pensione a 65 anni con adeguamento alla speranza di vita','soc','Età di pensionamento legata alla speranza di vita.',2017,0,3,0,0,.3,0,{pen:3,lav:2,gio:-2}],
['Assegno di disoccupazione di base (Kela)','soc','Sostegno di base dello Stato per i disoccupati senza indennità legata al reddito.',1984,0,-2,0,0,.2,0,{pre:-2,lav:-1}],
['Scuola pubblica unica','soc','Scuola dell’obbligo statale con forte autonomia dei comuni.',1970,0,-3,0,0,.3,0,{gio:3,cet:2}],
['Adesione alla NATO','ist','Ingresso nell’alleanza atlantica dal 2023.',2023,0,0,0,-2,.3,0,{rur:-2,pen:-1}],
],
CA:[
['Medicare provinciale universale','soc','Assistenza sanitaria pubblica con standard nazionali (Canada Health Act).',1984,0,-4,0,0,.9,0,{pen:6,lav:3,pre:2}],
['Tassa sul carbonio federale','amb','Prezzo federale sul carbonio per i consumatori con restituzione ai cittadini; eliminato nell’aprile 2025.',2019,2024,-2,-2,0,.1,-.2,{imp:2,rur:-3,agr:-3}],
['Legge sul matrimonio egualitario','dir','Riconoscimento delle coppie dello stesso sesso (2005).',2005,0,0,-5,0,0,0,{cet:2,rur:3}],
['Regolazione della cannabis','dir','Uso ricreativo legale dal 2018.',2018,0,0,-3,0,.0,.05,{gio:3,cet:2,pen:-2}],
['Assicurazione sull’occupazione','lav','Sussidi di disoccupazione finanziati da contributi.',1996,0,-2,0,0,.2,0,{lav:-3,pre:-3}],
],
JP:[
['Sistema pensionistico universale e Kosei Nenkin','soc','Pensione di base più previdenza integrativa.',1986,0,-1,0,0,.5,0,{pen:4,lav:2}],
['Imposta sui consumi del 10%','eco','Aliquota ordinaria al 10% con riduzione all’8% su alimentari.',2019,0,3,0,0,-.8,.9,{pen:3,lav:3,pre:3}],
['Assicurazione sanitaria universale','soc','Copertura obbligatoria con compartecipazione al 30%.',1961,0,-2,0,0,.7,0,{pen:4,lav:2}],
['Articolo 9 e politica di difesa','sic','Rinuncia alla guerra; Forze di autodifesa con vincoli.',1947,0,0,-2,-3,.8,0,{imp:1,pen:-1,gio:-1}],
['Legge sul lavoro e orari','lav','Limiti agli straordinari e riforma del lavoro 2018.',2018,0,-1,0,0,.0,0,{lav:-2,gio:2,imp:1}],
],
};
BLD.IT.push(
['Statuto dei lavoratori e articolo 18','lav','Reintegro nel posto di lavoro per i licenziamenti illegittimi nelle aziende sopra i 15 dipendenti.',1970,2014,-4,0,0,.0,0,{lav:-4,pre:-2,imp:3}],
['Divorzio e diritto di famiglia','dir','Scioglimento del matrimonio ammesso per legge; riforma del diritto di famiglia nel 1975.',1970,0,0,-5,0,0,0,{cet:-3,gio:-2,rur:3,pen:2}],
['Scala mobile dei salari','lav','Adeguamento automatico dei salari all’inflazione; limitata nel 1984 e abolita nel 1992.',1946,1992,-4,0,0,-.3,0,{lav:-5,pre:-2,imp:3}],
['Cassa per il Mezzogiorno','inf','Intervento straordinario con fondi per infrastrutture e industrializzazione del Sud.',1950,1984,-3,0,0,-.35,0,{rur:-4,imp:-1}],
['Riforma Amato delle pensioni','soc','Età di vecchiaia a 60/65 anni e calcolo legato alle retribuzioni di una carriera più lunga.',1992,2011,2,0,0,.35,0,{pen:3,lav:2,gio:-2}],
['Legge Mammì sull’emittenza televisiva','ist','Regole per le reti private e i limiti alla concentrazione.',1990,0,2,0,0,.0,0,{cet:2,imp:-2}],
['Cassa integrazione guadagni','lav','Sostegno al reddito per i lavoratori delle imprese in difficoltà.',1945,0,-3,0,0,.2,0,{lav:-3,pre:-1,imp:1}],
['Previdenza pubblica INPS','soc','Pensioni e assicurazioni sociali gestite da un ente pubblico.',1933,0,-2,0,0,.4,0,{pen:4,lav:2}],
['Imposta generale sull’entrata (IGE)','eco','Imposta a cascata sulle transazioni, poi sostituita dall’IVA.',1940,1972,1,0,0,-.5,.5,{lav:2,imp:2}]);
BLD.BE.push(['Indennità di disoccupazione limitata a due anni','lav','Dal 2026 l’indennità dura al massimo due anni, secondo gli anni lavorati.',2026,0,3,0,0,.3,0,{lav:4,pre:4,imp:-2,dip:2}]);
BLD.RO=[
['Assicurazione sanitaria nazionale','soc','Una cassa pubblica paga medici, ospedali e medicine a chi versa i contributi e a chi ne è esente.',1998,0,-3,0,0,-1.2,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],
['Pensioni pubbliche a punti','lav','L’assegno dipende dai contributi di tutta la vita; la legge del 2024 ha ricalcolato milioni di pensioni.',2024,0,-3,0,0,-1.5,0,{pen:-9,lav:-5,dip:-3,imp:1}],
['Aliquota unica del 10% sul reddito','eco','Tutti pagano la stessa percentuale, dal salario minimo ai redditi più alti.',2018,0,5,0,0,0,.3,{pre:1,cet:-2,imp:-4,lav:-1}],
['Fattura elettronica obbligatoria','eco','Ogni fattura tra imprese passa dal fisco: serve a ridurre la grande evasione dell’IVA.',2024,0,-1,0,0,0,-.2,{imp:2,dip:-1,cet:-1}],
['Pensioni speciali per magistrati e militari','lav','Assegni legati all’ultimo stipendio e non ai contributi versati.',1997,0,0,2,0,-.2,0,{dip:-3,pre:2,lav:2,pen:1}],
['Stessa età di pensione per donne e uomini','lav','L’età delle donne sale piano fino a 65 anni nel 2035.',2023,0,2,-1,0,.1,0,{lav:2,pen:1,imp:-1,gio:-1}],
['Codice del lavoro','lav','Orari, ferie, preavviso e licenziamento solo per i motivi previsti.',2003,0,-3,0,0,0,0,{lav:-6,dip:-3,pre:-2,imp:4}],
['Assegno per ogni figlio','soc','Una somma ogni mese per tutti i minorenni, senza guardare al reddito.',1993,0,-2,2,0,-.6,0,{lav:-4,pre:-5,rur:-3,cet:-2}],
['Direzione nazionale anticorruzione','ist','Una procura speciale indaga su ministri, parlamentari, giudici e grandi appalti.',2002,0,0,0,-4,0,0,{cet:-5,stu:-4,gio:-3,imp:-2,dip:1}],
['Apertura degli archivi della Securitate','ist','Chi si candida deve farsi controllare: si sa se collaborò con la polizia segreta del regime.',1999,0,2,0,-2,0,0,{cet:-3,stu:-2,pen:1}],
['Case e terreni restituiti a chi fu espropriato','ist','Il bene torna alla famiglia oppure viene rimborsato.',2001,0,3,0,-1,-.05,0,{cet:-1,pen:-2,imp:-1,pre:1}],
['Lingua delle minoranze negli uffici pubblici','dir','Dove una minoranza supera il 20% degli abitanti si può usare la sua lingua con il Comune.',2001,0,-1,-3,-3,0,0,{stu:-1,rur:1}],
['Aborto libero fino alla quattordicesima settimana','dir','Il divieto del regime fu cancellato nei primi giorni della rivoluzione.',1989,0,0,-5,0,0,0,{gio:-4,stu:-4,cet:-3,rur:1}],
['Divieto di fumo nei locali chiusi','soc','Niente sigarette in bar, ristoranti e uffici.',2016,0,-1,-1,0,0,0,{gio:-1,cet:-2,imp:1}],
['Slot machine vietate nei paesi piccoli','sic','Nessuna sala giochi nei comuni sotto i 15.000 abitanti.',2024,0,-1,2,0,0,-.02,{rur:-3,pre:-2,imp:1}],
['Difesa al 2,5% del PIL','sic','La guerra al confine ha spinto ad aumentare la spesa per esercito e aerei.',2023,0,1,1,-2,-.3,0,{pen:0,cet:-2,imp:-1,pre:1}],
['Nuovi reattori a Cernavodă','amb','Lo Stato finanzia la terza e la quarta unità della centrale sul Danubio.',2023,0,-1,0,1,-.1,0,{imp:-4,lav:-3,gio:0}],
['Caccia controllata agli orsi','amb','Una quota annuale di abbattimenti dopo gli attacchi nei villaggi dei Carpazi.',2024,0,1,2,2,0,0,{rur:-4,agr:-2,stu:2,gio:1}],
['Tetto al prezzo di luce e gas','eco','Lo Stato pagava alle aziende la differenza tra prezzo vero e bolletta.',2021,2025,-4,0,0,-.4,0,{pre:-3,pen:-3,lav:-2}],
['Pubblicità politica pagata dai partiti con soldi pubblici','ist','I partiti spendono in televisioni e giornali gran parte del finanziamento dello Stato.',2006,0,0,0,0,-.03,0,{cet:2,stu:2,pen:-1}],
['Pensioni pubbliche dello Stato','lav','L’assegno dipende da anni di lavoro e ultimo stipendio. Con i prezzi che corrono vale sempre meno.',1977,2023,-3,0,0,-1.2,0,{pen:-9,lav:-5,dip:-3,imp:1}],
['Sanità pagata dal bilancio dello Stato','soc','Ospedali e ambulatori statali, gratuiti sulla carta. I farmaci mancano e molti pagano sottobanco.',1978,1997,-4,0,0,-1.2,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],
['Codice del lavoro del 1972','lav','Scritto sotto il regime: licenziare è quasi impossibile, anche nelle fabbriche ferme.',1972,2002,-5,0,0,0,0,{lav:-7,dip:-4,pre:-1,imp:6}],
['Azioni delle fabbriche ai cittadini','eco','Ogni adulto riceve un buono da scambiare con azioni delle imprese di Stato.',1995,2000,2,0,0,0,0,{lav:-1,pen:-1,cet:-1,imp:2}]
];
BLD.CZ=[
['Assicurazione sanitaria obbligatoria','soc','Ogni residente è iscritto a una cassa pubblica che paga medici e ospedali.',1992,0,-3,0,0,-1.5,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],
['Pensioni pubbliche','lav','Una quota fissa uguale per tutti e una legata ai contributi, con un aumento ogni anno.',1996,0,-3,0,0,-1.5,0,{pen:-9,lav:-5,dip:-3,imp:1}],
['Pensione verso i sessantasette anni','lav','L’età sale di un mese l’anno; prima il limite era 65.',2025,0,3,0,-1,.2,0,{lav:4,pen:1,pre:1,imp:-2,gio:-1}],
['Congedo e assegno per i genitori fino ai tre anni','soc','Una somma totale che la famiglia può distribuire nel tempo.',1995,0,-2,1,0,-.35,0,{gio:-5,lav:-3,dip:-2,cet:-2}],
['Codice del lavoro','lav','Orari, ferie e licenziamento solo per i motivi previsti dalla legge.',2007,0,-3,0,0,0,0,{lav:-6,dip:-3,pre:-2,imp:4}],
['Freno al debito','eco','Il deficit ha un limite per legge e un consiglio indipendente controlla i conti.',2017,0,4,0,-1,0,0,{cet:-2,imp:-2,pre:1}],
['Registrazione elettronica degli incassi','eco','Ogni pagamento in contanti arrivava in tempo reale al fisco.',2016,2022,-2,0,0,0,-.15,{imp:3,dip:-1}],
['Conflitto di interessi dei ministri','ist','Le aziende controllate da un ministro non possono avere appalti, sussidi pubblici o giornali.',2017,0,-1,-2,-1,0,0,{cet:-4,stu:-3,gio:-1,imp:1}],
['Divieto di fumo nei locali','soc','Non si fuma in bar, ristoranti e fermate.',2017,0,-1,-1,0,0,0,{gio:-1,cet:-2,imp:1}],
['Aborto libero fino alla dodicesima settimana','dir','Decide la donna; oltre, solo per motivi medici.',1987,0,0,-5,0,0,0,{gio:-4,stu:-4,cet:-3,rur:1}],
['Partenariato tra persone dello stesso sesso','dir','Quasi gli stessi diritti del matrimonio, compresa l’adozione del figlio del partner.',2025,0,0,-4,0,0,0,{gio:-3,stu:-4,cet:-1,rur:1}],
['Cannabis coltivata in casa','dir','Gli adulti possono coltivare fino a tre piante per uso proprio; vendere resta reato.',2026,0,0,-4,0,0,0,{gio:-3,stu:-2,pen:1,rur:1}],
['Diritto di difendersi con un’arma','sic','È scritto nella Carta dei diritti, alle condizioni fissate dalla legge.',2021,0,1,4,2,0,0,{rur:-2,lav:-1,stu:1}],
['Incompatibilità per chi collaborò con la polizia segreta','ist','Chi lavorava per i servizi del regime comunista non può avere alcune cariche.',1991,0,2,1,-2,0,0,{cet:-2,stu:-1,pen:0}],
['Beni restituiti alle Chiese','ist','Terreni e immobili tolti dal regime comunista tornano alle Chiese, oppure sono rimborsati fino al 2043.',2013,0,1,3,0,-.03,0,{rur:-1,pen:-1,stu:1,lav:1}],
['Canone per radio e televisione pubbliche','ist','Lo pagano famiglie e imprese: serve a tenere l’informazione lontana dal governo.',2005,0,-1,-1,-1,0,-.1,{stu:-2,cet:-2,pen:2,pre:2}],
['Nuovi reattori a Dukovany','amb','Lo Stato presta i soldi per costruire due reattori, con un prezzo garantito dell’energia.',2021,0,-1,0,1,-.1,0,{imp:-4,lav:-3,gio:0}],
['Difesa ad almeno il 2% del PIL','sic','Il limite minimo è scritto in una legge.',2023,0,1,1,-2,-.1,0,{pen:-1,cet:-2,imp:-1,pre:1}],
['Permessi edilizi digitali','inf','Una sola domanda per costruire; l’avvio del sistema informatico è stato difficile.',2024,0,2,0,0,0,0,{imp:-2,cet:-1}],
['Vietato allevare animali da pelliccia','amb','Gli ultimi allevamenti di visoni e volpi hanno chiuso.',2019,0,-1,-2,0,0,0,{gio:-2,stu:-2,agr:1}],
['Codice del lavoro del 1965','lav','Nato sotto il regime e corretto più volte: protegge molto chi ha già un posto.',1965,2006,-4,0,0,0,0,{lav:-6,dip:-3,pre:-2,imp:5}],
['Case e terreni restituiti a chi fu espropriato','ist','Quello che il regime tolse dopo il 1948 torna alle famiglie, oppure viene rimborsato.',1991,0,3,0,-1,-.03,0,{cet:-2,pen:-2,imp:-1,pre:1}]
];
BLD.NO=[
['Assicurazione nazionale (folketrygden)','soc','Pensioni, malattia, disoccupazione e maternità in un solo sistema pubblico, uguale per tutti i residenti.',1967,0,-4,0,0,-1.5,0,{pen:-9,lav:-5,pre:-5,imp:1}],
['Sistema sanitario pubblico','soc','Ospedali dello Stato e medici convenzionati, con un tetto annuo a quanto paga il paziente.',1970,0,-3,0,0,-1.5,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],
['Pensioni flessibili dai 62 ai 75 anni','lav','Chi esce prima prende meno; gli importi seguono la speranza di vita.',2011,0,3,0,0,.3,0,{pen:2,lav:3,gio:-2,imp:-1}],
['Regola del 3% sul fondo petrolifero','eco','Il bilancio può usare ogni anno circa il 3% del fondo (4% fino al 2017). È un impegno dello Storting.',2001,0,2,1,0,0,0,{cet:-3,imp:-3,gio:-1}],
['Imposta speciale su petrolio e gas','eco','Con le imposte ordinarie le compagnie pagano il 78% degli utili di estrazione.',1975,0,-3,0,1,0,-2.5,{imp:4,lav:-3,gio:-2,pen:-2}],
['Accordo sullo Spazio economico europeo','eco','Accesso al mercato unico senza entrare nell’Unione: molte regole europee valgono anche qui.',1994,0,1,-1,-3,0,0,{imp:-6,cet:-4,stu:-3,agr:2,rur:1}],
['Energia idroelettrica in mano pubblica','amb','Le grandi concessioni appartengono a Stato, contee e comuni.',1917,0,-3,0,2,0,-.1,{lav:-3,rur:-3,pen:-2,imp:2}],
['Imposta sugli allevamenti di salmone','eco','Un’imposta del 25% sulla rendita di chi alleva in mare; metà va ai comuni della costa.',2023,0,-3,0,0,0,-.05,{imp:3,rur:0,lav:-1}],
['Prezzo fisso dell’elettricità (Norgespris)','amb','Le famiglie possono scegliere un prezzo bloccato dell’energia.',2025,0,-2,0,1,-.15,0,{pen:-4,lav:-4,pre:-4,rur:-2,imp:1}],
['Monopolio pubblico sugli alcolici (Vinmonopolet)','soc','Vino e superalcolici si comprano solo nei negozi dello Stato.',1922,0,-1,2,0,0,0,{gio:2,imp:2,cet:1,pen:-2}],
['Aborto libero fino alla diciottesima settimana','dir','Decide la donna; fino al 2025 il limite era di dodici settimane.',2025,0,0,-5,0,0,0,{gio:-4,stu:-4,cet:-2,rur:1}],
['Aborto libero nelle prime dodici settimane','dir','Dal 1979 decide la donna.',1979,2024,0,-4,0,0,0,{gio:-4,stu:-4,cet:-2,rur:1}],
['Divieto di comprare prestazioni sessuali','dir','È punito chi compra, non chi vende.',2009,0,-1,1,0,0,0,{stu:-1,gio:-1,cet:-1}],
['Almeno il 40% di donne nei consigli delle grandi società','dir','Vale per le società quotate e, dal 2024, anche per quelle di medie dimensioni.',2006,0,-2,-3,0,0,0,{gio:-2,stu:-2,cet:-1,imp:1}],
['Diritto a un posto all’asilo','soc','Ogni bambino dal primo anno ha un posto, con una retta massima.',2009,0,-3,-1,0,-.5,0,{gio:-6,cet:-3,lav:-4,dip:-2}],
['Contributo a chi non usa l’asilo (kontantstøtte)','soc','Un assegno mensile per i bambini di circa un anno che restano a casa.',1998,0,0,2,0,-.03,0,{rur:-1,gio:-1,cet:1}],
['Legge sull’ambiente di lavoro','lav','Orari, sicurezza e licenziamenti solo per giusta causa.',1977,0,-3,0,0,0,0,{lav:-6,dip:-3,pre:-2,imp:4}],
['Legge sul Finnmark','ist','Le terre della contea passano a un ente dove siedono anche i rappresentanti dei sami.',2005,0,0,-2,0,0,0,{rur:-1,stu:-1,agr:-1}],
['Agevolazioni per Nord Troms e Finnmark','inf','Tasse più basse e sconto sui prestiti di studio per chi ci vive.',1990,0,-1,0,1,-.05,0,{rur:-3,stu:-1,dip:-1}],
['Dazi e sostegni all’agricoltura','eco','Prezzi e aiuti si trattano ogni anno con le associazioni dei contadini.',1950,0,-1,1,4,-.3,0,{agr:-9,rur:-5,cet:1,imp:1}]
];
BLD.CH=[
['Assicurazione vecchiaia e superstiti (AVS)','lav','Pensione pubblica di base per tutti, pagata con contributi e imposte.',1948,0,-3,0,0,.6,0,{pen:-10,lav:-4}],
['Assicurazione malattia obbligatoria (LAMal)','soc','Ogni residente deve assicurarsi; i premi si pagano a testa, con aiuti ai redditi bassi.',1996,0,-1,0,0,.4,0,{pen:-4,pre:-3}],
['Freno all’indebitamento','eco','La spesa federale deve restare in equilibrio lungo il ciclo economico.',2003,0,3,1,0,0,0,{imp:-2,cet:-2}],
['Imposta sul valore aggiunto','eco','Sostituisce l’imposta sulla cifra d’affari; aliquote tra le più basse d’Europa.',1995,0,1,0,0,0,2,{imp:1,pre:-1}],
['Accordi bilaterali con l’Unione europea','eco','Accesso al mercato unico e libera circolazione senza aderire all’UE.',2002,0,1,-2,-3,0,0,{imp:-6,cet:-4,agr:2}],
['Età pensionabile a 65 anni anche per le donne','lav','Riforma AVS 21, approvata dal popolo nel 2022.',2024,0,3,0,0,-.2,0,{lav:2,dip:2}],
['Matrimonio per tutti','dir','Le coppie dello stesso sesso possono sposarsi.',2022,0,0,-4,0,0,0,{gio:-3,stu:-3,rur:2}],
['Tredicesima mensilità AVS','lav','Approvata dal popolo nel 2024: da dicembre 2026 i pensionati ricevono una rendita in più all’anno.',2026,0,-4,0,0,.5,0,{pen:-7,lav:-2,imp:2}],
['Previdenza professionale obbligatoria (LPP)','lav','Il secondo pilastro: lavoratori e imprese versano a una cassa pensioni.',1985,0,1,0,0,0,0,{pen:-3,dip:-2,imp:2}],
['Assicurazione contro la disoccupazione','lav','Indennità pagate con contributi di lavoratori e datori di lavoro, con obbligo di cercare un impiego.',1984,0,-2,0,0,.5,0,{lav:-4,pre:-4,imp:1}],
['Congedo di maternità e di paternità','soc','Quattordici settimane per la madre, dal 2021 due settimane per l’altro genitore, pagate con le indennità di perdita di guadagno.',2021,0,-2,-2,0,.1,0,{gio:-3,lav:-1,imp:1}],
['Obbligo di servizio militare','sic','Gli uomini svizzeri prestano servizio militare; chi ha un conflitto di coscienza sceglie il servizio civile, più lungo.',1996,0,1,3,3,.1,0,{gio:3,rur:-2}],
['Tassa sul CO2','amb','Prelievo sui combustibili fossili, restituito in buona parte a cittadini e imprese.',2008,0,-1,-3,0,.05,.1,{rur:2,imp:1,gio:-2}],
['Legge sul clima e l’innovazione','amb','Zero emissioni nette entro il 2050, con aiuti a chi cambia riscaldamento. Approvata dal popolo nel 2023.',2025,0,-2,-4,-1,.05,0,{gio:-3,stu:-3,rur:1}],
['Divieto di nuove centrali nucleari','amb','La legge sull’energia vieta di autorizzare nuovi reattori; quelli esistenti restano accesi finché sono sicuri. Nel 2026 il Parlamento ha votato per toglierlo, ma contro la decisione sono state raccolte le firme per il referendum.',2018,0,-2,-4,0,0,0,{gio:-2,stu:-2,imp:2}],
['Limite alle abitazioni secondarie','inf','Nei comuni dove le seconde case superano il 20% non se ne possono costruire altre.',2016,0,-2,-1,2,0,0,{gio:-1,imp:2,rur:1}],
['Imposta minima del 15% sulle multinazionali','eco','Imposta integrativa sui grandi gruppi, approvata dal popolo nel 2023; tre quarti del gettito vanno ai Cantoni.',2024,0,-2,0,-1,0,.2,{imp:1,lav:-1}],
['Divieto di dissimulare il viso','sic','Vietato coprirsi il viso nei luoghi accessibili al pubblico, con multe fino a 1.000 franchi.',2025,0,0,4,4,0,0,{rur:-2,stu:1}],
['Interruzione di gravidanza nelle prime dodici settimane','dir','Soluzione dei termini approvata dal popolo nel 2002.',2002,0,0,-4,0,0,0,{gio:-3,stu:-3,rur:1}],
['Violenza sessuale: vale il rifiuto','dir','Dal 2024 c’è reato quando la vittima esprime un rifiuto, anche senza violenza o minaccia, o è paralizzata dalla paura.',2024,0,0,-3,0,0,0,{gio:-2,stu:-2}],
['Quattro pilastri sulle droghe','soc','Prevenzione, cura, riduzione del danno e repressione, comprese le terapie con prescrizione di eroina.',2011,0,-1,-4,0,.05,0,{cet:-1,rur:1}],
['Perequazione finanziaria tra Cantoni','eco','I Cantoni più ricchi e la Confederazione aiutano quelli con meno risorse.',2008,0,-2,0,0,.4,0,{rur:-3,imp:1}],
['Pagamenti diretti all’agricoltura','eco','Sostegno al reddito dei contadini legato a prestazioni ecologiche.',1999,0,-1,1,3,.35,0,{agr:-8,rur:-3}]
];
BLD.PL.push(
['Riforma delle pensioni a 67 anni','soc','Età di pensionamento portata gradualmente a 67 anni per uomini e donne.',2012,2016,4,0,0,.4,0,{pen:4,lav:3,gio:-2}],
['Compromesso sull’aborto del 1993','dir','Interruzione di gravidanza consentita solo in tre casi (pericolo per la madre, stupro, malformazione grave).',1993,2020,0,4,2,0,0,{cet:-3,gio:-3,stu:-3,rur:2}],
['Fondi pensione aperti (OFE)','soc','Pilastro privato di capitalizzazione obbligatoria nel sistema pensionistico.',1999,2014,3,0,0,-.3,0,{pen:1,imp:-1,cet:-1}],
['Assicurazione sanitaria obbligatoria','soc','Contributi sanitari obbligatori dal 1999; dal 2003 gestiti da un fondo unico nazionale (NFZ).',1999,0,-1,0,0,.3,0,{pen:2,lav:2}],
['Salario minimo nazionale','lav','Fissato dal governo con consultazione delle parti sociali.',2003,0,-2,0,0,-.05,0,{lav:-2,pre:-2,imp:1}]);
BLD.UK.push(
['Leggi sui sindacati del 1980–1990','lav','Restrizioni agli scioperi, voto segreto obbligatorio e fine del closed shop.',1980,0,4,0,0,.0,0,{lav:3,imp:-3,pre:2}],
['Privatizzazione di telecomunicazioni, gas, acqua ed elettricità','eco','Le imprese pubbliche sono state cedute a investitori privati.',1984,0,5,0,0,.4,-.1,{lav:3,pre:3,imp:-3}],
['Diritto all’acquisto delle case popolari (Right to Buy)','inf','Gli inquilini degli alloggi popolari possono comprare con sconti.',1980,0,4,0,0,.1,-.1,{pre:3,imp:-2,gio:2}],
['Salario minimo nazionale (NMW)','lav','Introdotto nel 1999 con una commissione indipendente.',1999,2015,-3,0,0,-.05,0,{lav:-2,pre:-3,imp:1}],
['Human Rights Act','dir','Recepisce nel diritto britannico la Convenzione europea dei diritti dell’uomo.',1998,0,0,-3,-2,0,0,{cet:2,rur:-2}]);
BLD.DE.push(
['Cogestione nelle grandi imprese','lav','Rappresentanti dei lavoratori nei consigli di sorveglianza delle imprese sopra i 2.000 dipendenti.',1976,0,-3,0,0,0,0,{lav:-3,imp:2}],
['Assicurazione di assistenza (Pflegeversicherung)','soc','Contributi obbligatori per l’assistenza a chi non è autosufficiente.',1995,0,-2,0,0,.4,0,{pen:3,lav:1}],
['Pensione a ripartizione legata ai salari','soc','Le pensioni seguono la dinamica dei salari lordi.',1957,0,-2,0,0,.6,0,{pen:5,lav:2,gio:-2}]);
BLD.US.push(
['Americans with Disabilities Act','dir','Divieto di discriminazione verso le persone con disabilità.',1990,0,-1,-3,0,.0,0,{cet:2,rur:2}],
['Earned Income Tax Credit','soc','Credito d’imposta per i lavoratori a basso reddito.',1975,0,-3,0,0,.2,0,{lav:-3,pre:-3,gio:-1}],
['Clean Air Act','amb','Standard federali sulla qualità dell’aria e sulle emissioni.',1970,0,-3,-2,0,.05,0,{imp:3,agr:2,cet:-1}],
['Glass–Steagall Act','eco','Separazione tra banche commerciali e d’investimento.',1933,1999,-3,0,0,.0,0,{imp:2,cet:1}]);

/* v180: gli scenari del dopoguerra partivano con una o due leggi in vigore: queste c'erano davvero. Costo e consensi sono quelli dell'abrogazione: togliere un sussidio fa risparmiare */
const VECCHIE98={
US:[['Legge Taft-Hartley sui sindacati','lav','Dal 1947 vieta gli scioperi di solidarietà e lascia agli Stati la scelta di non obbligare nessuno a iscriversi.',1947,0,4,1,0,0,0,{lav:4,pre:1,imp:-3}],
['Chiamata alle armi','sic','La leva in tempo di pace: ogni giovane maschio si iscrive a una lista, e la lista viene estratta.',1948,1973,0,2,1,-.3,0,{gio:4,stu:3,rur:-2,pen:-1}],
['Studi pagati ai reduci (GI Bill)','ist','Dal 1944 chi ha fatto la guerra ha l’università pagata e un mutuo garantito per la casa.',1944,1956,-3,0,0,-.4,0,{stu:-3,gio:-3,lav:-3,cet:-2}],
['Prezzi agricoli garantiti','eco','Dal 1933 lo Stato compra i raccolti che il mercato non vuole, e li tiene nei silos.',1933,1996,-2,1,0,-.25,0,{rur:-5,agr:-4,imp:1}],
['Quote d’ingresso per nazionalità','dir','La legge del 1924: molti posti agli inglesi, pochissimi agli italiani, nessuno agli asiatici.',1924,1965,0,5,8,0,0,{stu:3,imp:1,rur:-3,lav:-1}],
['Autostrade interstatali','inf','La rete federale decisa nel 1956 e pagata con una tassa sulla benzina.',1956,0,-1,0,0,-.2,-.1,{cet:-3,imp:-3,lav:-2}],
['Legge sul diritto di voto','dir','Dal 1965 niente esami di lettura né tasse per chi si iscrive alle liste elettorali; il governo federale controlla gli Stati del Sud.',1965,0,0,-4,-2,0,0,{stu:-4,cet:-2,lav:-1,rur:1}],
['Parità tra donne e uomini a scuola (Title IX)','ist','Chi discrimina perde i fondi federali: dal 1972 vale anche per le squadre sportive.',1972,0,-1,-4,0,0,0,{stu:-3,gio:-2,rur:1}],
['Patriot Act','sic','Intercettazioni e controlli più larghi dopo l’11 settembre 2001.',2001,2020,0,4,3,0,0,{stu:3,gio:1,cet:-1,pen:-2}]],
SE:[['Pensione popolare','soc','Nata nel 1913 e rifatta nel 1946: la stessa cifra per tutti, dai sessantasette anni.',1914,1998,-3,0,0,-.6,0,{pen:-6,rur:-2,lav:-2}],
['Assegno per ogni figlio','soc','Dal gennaio 1948 arriva a tutte le madri, ricche e povere.',1948,0,-3,0,0,-.4,0,{pre:-3,lav:-3,cet:-2}],
['Chiamata alle armi','sic','La leva per tutti gli uomini, del 1901.',1901,2010,0,1,1,-.3,0,{gio:4,stu:2,rur:-2,pen:-2}],
['Ferie pagate','lav','Due settimane dal 1938, tre dal 1951, cinque dal 1978.',1938,0,-4,0,0,0,0,{lav:-5,pre:-3,imp:2}],
['Libretto degli alcolici','soc','Una razione mensile timbrata su un libretto personale. Le donne sposate non ne hanno diritto.',1917,1955,0,5,0,0,0,{lav:3,cet:2,pen:-1}],
['Alcolici solo nei negozi dello Stato','soc','Dal 1955 il monopolio vende vino e liquori, con orari corti e nessuno sconto.',1955,0,-2,3,0,0,-.1,{gio:2,imp:2,pen:-2,stu:-1}],
['Pensione integrativa obbligatoria (ATP)','soc','Approvata nel 1959 con un solo voto di scarto: aggiunge alla pensione popolare una quota legata al salario.',1960,1998,-4,0,0,-.3,0,{lav:-5,pen:-4,imp:2}],
['Legge sulla sicurezza del posto','lav','Dal 1974 si licenzia solo con un motivo, e l’ultimo arrivato esce per primo.',1974,0,-4,0,0,0,0,{lav:-5,pre:1,imp:4}]],
AT:[['Assicurazione malattia dei lavoratori','soc','Obbligatoria dal 1888: la pagano insieme operai e padroni.',1888,1955,-3,0,0,-.3,0,{lav:-4,pre:-2,imp:1}],
['Giornata di otto ore','lav','In vigore dal 1919: oltre le otto ore il lavoro si paga di più.',1919,1969,-4,0,0,0,0,{lav:-4,pre:-2,imp:3}],
['Blocco degli affitti','soc','La legge del 1922 tiene fermi i canoni delle case costruite prima della Grande guerra.',1922,1981,-4,0,0,0,0,{pre:-4,lav:-3,pen:-2,imp:2}],
['Divieto del partito nazista','dir','La legge del maggio 1945 scioglie il partito e punisce chi prova a rifondarlo.',1945,0,0,-3,0,0,0,{stu:-3,cet:-2}]],
CH:[['Segreto bancario','eco','Dal 1935 chi rivela i conti di un cliente rischia il carcere.',1935,2017,4,0,0,0,.1,{imp:-3,cet:-1,stu:1}],
['Legge sulle fabbriche','lav','Orari massimi, niente lavoro ai bambini, ispettori: è del 1877.',1878,1964,-3,0,0,0,0,{lav:-4,pre:-1,imp:2}],
['Indennità per chi è sotto le armi','soc','Dal 1940 chi fa il servizio militare non perde il salario.',1940,0,-2,0,0,-.2,0,{lav:-3,gio:-2,imp:1}],
['Prezzo garantito del grano','eco','La Confederazione compra il raccolto a un prezzo fissato in anticipo.',1933,2001,-2,1,0,-.15,0,{rur:-4,agr:-4,cet:1}]],
IE:[['Assegni per i figli','soc','Dal 1944 lo Stato versa un assegno dal terzo figlio in poi.',1944,0,-3,0,0,-.3,0,{pre:-3,lav:-2,rur:-2}],
['Divieto di divorzio','dir','È scritto nella Costituzione del 1937.',1937,1995,0,5,0,0,0,{gio:2,stu:3,cet:1,rur:-3,pen:-3}],
['Censura di libri e riviste','dir','Una commissione, dal 1929, decide che cosa si può leggere.',1929,1967,0,5,0,0,0,{stu:4,gio:2,rur:-2,pen:-2}],
['Irlandese obbligatorio a scuola','ist','Si studia in ogni classe dalla nascita dello Stato.',1922,0,0,2,3,0,0,{gio:1,rur:-2,stu:-1}]],
CA:[['Assegni familiari','soc','Dal 1945 ogni madre riceve un assegno mensile per ogni figlio.',1945,1992,-3,0,0,-.4,0,{pre:-3,lav:-3,rur:-1}],
['Assicurazione contro la disoccupazione','lav','Nata nel 1940, dopo un accordo con le province.',1941,1995,-3,0,0,-.3,0,{lav:-4,pre:-3,imp:1}],
['Pensione di vecchiaia per i poveri','soc','Dal 1927, a settant’anni, solo a chi dimostra di non avere altro.',1927,1951,-2,0,0,-.2,0,{pen:-4,pre:-2}]],
FI:[['Pensione nazionale','soc','L’istituto nato nel 1937 raccoglie i contributi e paga le prime pensioni.',1937,0,-3,0,0,-.3,0,{pen:-5,rur:-2,lav:-1}],
['Terre ai profughi e ai reduci','eco','La legge del 1945 divide i campi per chi ha perso la casa in Carelia.',1945,1958,-3,0,0,-.2,0,{rur:-4,agr:-2,pre:-2}]],
NL:[['Assegni familiari','soc','Dal 1941 li ricevono i dipendenti, a partire dal terzo figlio.',1941,0,-3,0,0,-.3,0,{lav:-3,pre:-2}],
['Salari fissati dallo Stato','lav','Un collegio di mediatori, dal 1945, approva ogni aumento.',1945,1963,-4,1,0,0,0,{lav:1,imp:1,cet:1}]],
GR:[['Assicurazione sociale IKA','soc','Dal 1937 copre pensioni e malattia nelle città.',1937,2016,-3,0,0,-.4,0,{pen:-4,lav:-3,imp:1}],
['Partiti di nuovo liberi','ist','Il decreto del settembre 1974 cancella il bando che dal 1947 colpiva i comunisti.',1974,0,0,-4,0,0,0,{stu:-4,gio:-3,lav:-1}]],
ES:[['Divieto di divorzio','dir','Dal 1939 il matrimonio finisce solo con la morte.',1939,1980,0,6,0,0,0,{gio:3,stu:3,cet:2,rur:-3,pen:-3}],
['Regime speciale dei minatori','soc','Dal 1973 chi scende in miniera va in pensione prima, con contributi a parte.',1973,0,-3,0,0,-.15,0,{lav:-3,rur:-2,cet:1}]]};
/* ===== v111: leggi già in vigore in ogni Paese e in ogni scenario (e abrogazioni) ===== */
(function(){
const E=s=>esc(s);
const mk=(cc,i,r)=>{const [nm,cat,d,y0,y1,e,s,v,cost,rev,g]=r;const pos={};if(e)pos.e=e;if(s)pos.s=s;if(v)pos.v=v;const neg={};Object.keys(pos).forEach(k=>neg[k]=-pos[k]);
 return {B:{id:'bl_'+cc+i,name:nm,cat,d,pos,g:{},base:true,only:[],y0,y1,cc},
         R:{id:'br_'+cc+i,name:'Abrogare: '+nm.charAt(0).toLowerCase()+nm.slice(1),cat,d:'Abroga la norma in vigore. '+d,pos:neg,g:{...g},cost:cost||undefined,rev:rev||undefined,cap:2,only:[cc],rep:'bl_'+cc+i,dl:false}}};
Object.keys(BLD).forEach(cc=>BLD[cc].forEach((r,i)=>{const o=mk(cc,i,r);LAWS.push(o.B);LAWS.push(o.R)}));
Object.keys(VECCHIE98).forEach(cc=>VECCHIE98[cc].forEach((r,i)=>{const o=mk(cc,'v'+i,r);LAWS.push(o.B);LAWS.push(o.R)}));
const _la=lawAvail;
lawAvail=function(l){if(l&&l.base)return false;if(l&&l.rep)return !!(S&&S.passed&&S.passed.includes(l.rep))&&_la(l);return _la(l)};
function yearNow(){const m=/(\d{4})$/.exec(String(S.cid||''));return m?+m[1]:2026}
function seed(){
 const cc=CID(),y=yearNow();const add=[];
 LAWS.forEach(l=>{if(l.base&&l.cc===cc&&l.y0<=y&&(!l.y1||y<=l.y1))add.push(l.id)});
 S.passed=S.passed||[];add.forEach(id=>{if(!S.passed.includes(id))S.passed.push(id)});S.blKey=cc+':'+y}
const _ng=newGame;
newGame=function(){const r=_ng.apply(this,arguments);try{if(S&&S.cid&&C[S.cid]&&!S.blKey)seed()}catch(e){}return r};
const _ap=afterPass;
afterPass=function(l){const r=_ap.apply(this,arguments);try{if(l&&l.rep){S.passed=S.passed.filter(x=>x!==l.rep);const b=LAWS.find(x=>x.id===l.rep);logm('Abrogata: '+(b?b.name:l.rep)+'.')}}catch(e){}return r};
window.BLAW={has:()=>!!(S&&S.blKey),list:()=>LAWS.filter(l=>l.base&&S.passed.includes(l.id)),rep:id=>LAWS.find(x=>x.rep===id)};
})();
