/* ===== v145: ogni Paese parte con le leggi che ha davvero =====
   Una proposta generica («matrimonio egualitario», «cauzione sulle bottiglie»…) non si può proporre come nuova
   dove è già in vigore: compare tra le leggi in vigore, si può abrogare e solo allora torna proponibile. */
(function(){
const EU=['IT','DE','ES','GR','PT','FR','NL','PL','AT','SE','BE','IE','DK','FI','CZ','RO','LU','MT'],ALL=EU.concat(['UK','CA','JP','US','CH','NO','IS','AD','AU','NZ','AL','SM','BR','KR','AR']);
const G={};LAWS.forEach(l=>{if(!G[l.id])G[l.id]=l});
/* righe: [leggi generiche coperte, nome, descrizione, dove e da quando, opzioni]
   dove: «CC:anno», «CC:<anno» (da prima), «CC:anno-anno» (poi finita), «CC>n» (legge in vigore già descritta in more98), «=Nome» nome locale, «!» non dipende da una legge nazionale
   opzioni: eu = regola europea; rn = la proposta resta, con questo nome, dove la legge c’è già (rc = solo in questi Paesi) */
const R=[
/* diritti */
['unioni','Matrimonio egualitario','Le coppie dello stesso sesso possono sposarsi.','BR:2013;AR:2010;AU:2017;NZ:2013;NL:2001;BE:2003;ES>5;CA>2;SE:2009;PT:2010;DK:2012;FR:2013;UK:2014;US:2015;IE>2;FI:2017;DE:2017;AT:2019;GR:2024;NO:2009;LU:2015;IS:2010;MT:2017;AD:2023'],
['unioni','Unioni civili','Le coppie dello stesso sesso possono registrare la loro unione, con diritti simili al matrimonio.','UK:2005-2013;IE:2011-2014;AT:2010-2018;CZ:2006-2024=Unioni registrate'],
['adozioni','Adozione aperta a tutte le coppie','Anche le coppie dello stesso sesso possono adottare.','BR:2010;AR:2010;AU:2018;NZ:2013;NL:2001;SE:2003;ES>5;UK:2005;BE:2006;DK:2010;FR:2013;AT:2016;PT:2016;US:2016;FI:2017;DE:2017;IE:2017;GR:2024;CA:<2012;NO:2009;LU:2015;IS:2006;MT:2014;AD:2014'],
['omofobia','Aggravanti per i reati d’odio omofobo','Le violenze e l’istigazione all’odio per l’orientamento sessuale sono punite in modo più severo.','BR:2019;AL:2013;SM:2008;NZ:2002;CA:1996;ES:1995;NL:1992;DK:1987;SE:2003;BE:2003;FR:2004;UK:2005;PT:2007;US:2009;FI:2011;AT:2012;GR:2014;DE:2023;IE:2024;NO:1981;LU:1997;IS:2014;MT:2012;AD:2005'],
['consenso','Violenza sessuale: conta la mancanza di consenso','Il reato non richiede più violenza o minaccia.','AU:2022;CA:1992;UK:2004;DE:2016;IE:2017;SE:2018;GR:2019;PT:2019;DK:2021;BE:2022;ES:2022;FI:2023;JP:2023;NL:2024;PL:2025;FR:2025;NO:2025;CZ:2025;IS:2018;MT:2018'],
['transiz','Riconoscimento del genere senza intervento chirurgico','Il cambio di nome e genere non richiede operazioni.','BR:2018;AR:2012;NZ:2023;AU:2013;UK:2005;ES:2007;AT:<2010;PT:2011;SE:2013;DK:2014;NL:2014;IE:2015;FR:2017;GR:2017;CA:2017;BE:2018;FI:2023;DE:2024;NO:2016;CZ:2025;MT:2015;LU:2018;IS:2019;AD:2023'],
['finevita eutanasia','Assistenza medica a morire','Chi ha una malattia grave e senza cura può chiedere aiuto a morire, con garanzie e controlli.','NZ:2021;AU!:2019=Fine vita su richiesta, Stato per Stato;NL>2;BE>2;ES>4;CA:2016;LU:2009'],
['finevita','Suicidio assistito regolato','Chi è malato in modo grave può chiedere aiuto a morire, dopo colloqui medici e un periodo di attesa.','AT:2022;FR:2026=Diritto all’aiuto a morire'],
['divorzio','Divorzio rapido','Si divorzia di comune accordo senza anni di separazione.','BR:2010;AR:2015;KR:<1990;AU:1975;SM:1986;JP:<1950;NL:1971;SE:1974;FI:1988;CH:2000;ES:2005;BE:2007;PT:2008;DK:2013;FR:2017;GR:2017;UK:2022=Divorzio senza colpa;CZ:2026;RO:2010;LU:2018'],
['gpa','Maternità surrogata reato universale','È punita anche se praticata all’estero.','IT:2024'],
['femminic','Reato di femminicidio','L’omicidio di una donna per motivi di genere è un reato a sé, punito con l’ergastolo.','BR:2015;AR:2012;IT:2025;MT:2022'],
['cittgiovani','Cittadinanza a chi nasce o cresce nel Paese','I figli di stranieri nati o cresciuti qui diventano cittadini, con regole diverse sulla residenza dei genitori.','US:1868=Cittadinanza per nascita;CA:1947=Cittadinanza per nascita;FR:1889;ES:1982;UK:1983;NL:1985;BE:1992;DE:2000;IE:2005;PT:2006;GR>4'],
['riciclocitt','Cittadinanza dopo cinque anni','Chi risiede in modo regolare da cinque anni può chiedere la cittadinanza.','BR:<1981;AR:<1900;KR:<1998;AU:<1990;NZ:2005;FR:1945;US:1952;IE:1956;CA:1977=Cittadinanza dopo pochi anni di residenza;UK:1983;NL:1985;SE:2001-2025;BE:2013;DE:2024;LU:2017'],
['votostranieri','Voto locale agli stranieri residenti','Chi risiede da alcuni anni vota alle elezioni comunali.','KR:2006;SM:2020;IE:1963;SE:1975;DK:1981;NL:1985;FI:1991;BE:2004;NO:1983;IS:1986;LU:2003'],
['giuria','Cittadini nelle giurie','Cittadini sorteggiati o designati decidono insieme ai giudici i processi più gravi.','BR:<1900;KR:2008;AU:<1900;NZ:<1900;UK:<1900;US:<1900;CA:<1900;IE:<1948;FR:1791;BE:1831;AT:<1950;DK:<1950;SE:<1950;DE:<1950;IT:1951=Corte d’assise con giudici popolari;GR:<1990;ES:1995;JP:2009;NO:<1950;MT:<1900'],
['disabdir','Legge quadro sulla disabilità','Vieta le discriminazioni e riconosce il diritto alla vita indipendente.','US>8;UK>7;IT:2024=Riforma della disabilità e progetto di vita'],
['moschee','Controlli sui luoghi di culto','Trasparenza sui finanziamenti esteri e regole per i ministri di culto.','AT:2015=Legge sull’Islam;FR:2021=Legge sui princìpi della Repubblica'],
['ergastolo','Nessun ergastolo','La pena massima è di 25 anni.','PT:<1900'],
/* sicurezza e giustizia */
['servmil','Leva obbligatoria','I giovani svolgono il servizio militare o, se obiettori, quello civile.','FI:<1950;DK:<1950;GR:<1950;AT:1955;SE:2017;NO:<1950;NL:<1950-1997;PL:<1950-2009'],
['legdifesa','Legittima difesa in casa','La difesa in casa propria è considerata sempre proporzionata.','IT:2019'],
['braccial','Braccialetto elettronico per chi perseguita','Controllo a distanza di chi ha un divieto di avvicinamento.','ES:2009;IT:2023;CZ:2018;RO:2022'],
['castraz','Trattamento farmacologico per i reati sessuali','Il giudice può disporlo dopo la pena.','PL:2010'],
['omstrad','Omicidio stradale','Pene più severe per chi uccide guidando ubriaco, drogato o a folle velocità.','IT:2016;FR:2025'],
['codice','Riforma del codice della strada','Multe più alte per il telefono alla guida e regole per i monopattini.','IT:2024'],
['reatiamb','Reati contro l’ambiente','Inquinamento e disastro ambientale sono delitti.','IT:2015'],
['corruz','Agente sotto copertura contro la corruzione','La legge «spazzacorrotti» permette le operazioni sotto copertura.','IT:2019'],
['caporalato','Legge contro il caporalato','Punisce chi sfrutta i braccianti e chi li recluta.','IT:2016',{rn:'Più controlli contro il caporalato'}],
['armi','Divieto di portare coltelli','È vietato portare lame in pubblico senza motivo.','UK:1988;DE:2024'],
['sicurezzalav','Omicidio colposo d’impresa','Le imprese rispondono penalmente delle morti causate da gravi negligenze.','AU:2004;NZ:2015;UK:2008'],
['mediazione','Mediazione obbligatoria','Prima di molte cause civili si tenta un accordo.','IT:2013;ES:2025'],
['riservisti','Riserva volontaria','Cittadini addestrati e richiamabili in caso di crisi.','UK:<1950;US:<1950;CA:<1950;DK:<1950;SE:<1950;NL:<1950;JP:1954;DE:<1970;FR:2016;PL:2017=Difesa territoriale;NO:<1950=Guardia nazionale volontaria (Heimevernet);CZ:<2005;RO:2015'],
/* istituzioni */
['voto16','Voto a sedici anni','Si vota a tutte le elezioni dai sedici anni.','BR:1988;AT:2007;MT:2018'],
['votoposta','Voto per posta o dall’estero','Chi è lontano può votare senza rientrare.','AU:1902;NZ:<1950;AL:2025;DE:1957;FR:1976;PT:<1980;SE:<1980;US:<1980;DK:<1990;NL:<1990;ES:1985;CA:1993;JP:2000;UK:2001;BE:2002;IT:2001;PL:<2006;AT:2007;FI:2019;GR:2019;NO:<1980;CZ:2024;RO:2015;LU:1984;IS:<1950'],
['finpartiti','Finanziamento pubblico ai partiti','Lo Stato versa ai partiti un contributo legato ai voti.','BR:1965;AR:<2003;KR:1981;AU:1984;AL:<2010;SM:<2006;SE:1965;DE:1967;FI:1969;AT:1975;PT:1977;GR:1984;DK:1987;ES:1987;FR:1988;BE:1989;JP:1995;IE:1997;PL:1997;NL:1999;IT:1974-1992;CA:2004-2014;NO:1970;CZ:1991;RO:1996;LU:2008;IS:2007'],
['finpartiti','Rimborsi elettorali ai partiti','Un rimborso per ogni voto ricevuto.','IT:1994-2013'],
['foia','Accesso ai documenti pubblici','Chiunque può chiedere atti e dati delle amministrazioni.','BR:2012;AR:2016;KR:1998;AU:1982;NZ:1982;AL:1999;SM:2011;SE:1766;US:1967;DK:1970;FR:1978;NL:1980;CA:1983;GR:1986;PT:1993;BE:1994;IE:1998;FI:1999;JP:2001;PL:2002;UK:2005;DE:2006;CH:2006;ES:2014;IT:2016;AT:2025;NO:1971;CZ:2000;RO:2001;IS:1997;MT:2012;LU:2019;AD:2022'],
['whistleblower','Tutela di chi denuncia illeciti','Chi segnala irregolarità sul lavoro è protetto dalle ritorsioni.','KR:2011;AU:2013;NZ:2000;AL:2016;US:1989;UK:1999;JP:2006;CA:2007;NO:2007;MT:2013;IS:2021'],
['whistleblower','Tutela di chi denuncia illeciti','Canali sicuri di segnalazione e divieto di ritorsioni.','SE:2021;DK:2021;PT:2022;GR:2022;FR:2016;IE:2014;NL:2016;IT:2017;BE:2023;AT:2023;FI:2023;DE:2023;ES:2023;PL:2024;CZ:2023;RO:2022;LU:2023',{eu:1}],
['lobby lobbyreg','Registro dei lobbisti','Chi incontra ministri e parlamentari per conto di altri deve registrarsi.','AU:2008;CA:1989;US:1995;PL:2006;AT:2013;IE:2015;UK:2015;FR:2017;BE:2018;GR:2021;DE:2022;FI:2024;PT:2026;CZ:2025'],
['quoterosa','Quote di genere nelle liste','Una parte dei posti in lista spetta a ciascun genere.','AR:1991=Quote di genere nelle liste, le prime al mondo;BR:1997;KR:2004;AL:2008;SM:2008;FR:2000;BE:2002;PT:2006;ES:2007;GR:<2012;PL:2011;IE:2012;IT:2017;LU:2016;MT:2022=Seggi in più per equilibrare uomini e donne'],
['riduzioneparl','Parlamento più piccolo','Meno seggi rispetto al passato.','IT:2020=Taglio dei parlamentari da 945 a 600;DE:2023=Bundestag ridotto a 630 seggi'],
['incandidabilita','Incandidabilità dei condannati','La legge Severino esclude dalle cariche chi ha condanne definitive gravi.','IT:2012'],
['stipmanager','Tetto agli stipendi dei dirigenti pubblici','Un limite alle retribuzioni pagate dallo Stato.','IT:2012'],
['identita','Identità digitale','Un documento elettronico per i servizi pubblici online.','KR:2021;AL:2009;SM:2013;NL:<2006;FI:<2005;BE:2004;AT:<2010;SE:<2010;ES:2006;PT:2007;DK:2010;IT:2016;JP:2016=My Number;PL:2023;NO:<2010;CZ:2018;RO:2025;IS:2008;LU:2014;MT:2014'],
['lingua','Legge sulla lingua nazionale','Obbligo della lingua nazionale negli atti pubblici, nella pubblicità e nei contratti.','FR:1994;PL:1999;LU:1984=Legge sulle tre lingue;AD:2000=Legge sull’uso del catalano;IS:2011=Legge sulla lingua islandese'],
['palestina','Riconoscimento dello Stato di Palestina','Relazioni diplomatiche piene con lo Stato di Palestina.','BR:2010;AR:2010;AU:2025;AL:1988;SM:2025;PL:1988;SE:2014;ES:2024;IE:2024;UK:2025;CA:2025;PT:2025;FR:2025;NO:2024;CZ:1988;RO:1988;IS:2011;LU:2025;MT:2025;AD:2025'],
['aiutisvil','Aiuti allo sviluppo sopra lo 0,7% del PIL','Un impegno mantenuto da decenni.','SE:<1980;DK:<1980;NO:<1980;LU:2000'],
/* economia */
['minimum','Imposta minima del 15% sulle multinazionali','I grandi gruppi pagano almeno il 15% sugli utili.','UK:2024;CA:2024;JP:2024;NO:2024'],
['minimum','Imposta minima del 15% sulle multinazionali','I grandi gruppi pagano almeno il 15% sugli utili.','IT:2024;DE:2024;FR:2024;NL:2024;BE:2024;AT:2024;SE:2024;DK:2024;FI:2024;IE:2024;GR:2024;ES:2024;PT:2024;PL:2025;CZ:2024;RO:2024;LU:2024',{eu:1}],
['dazi','Dazi sulle auto elettriche cinesi','Tariffe aggiuntive contro i sussidi di Pechino.','US:2024'],
['dazi','Dazi europei sulle auto elettriche cinesi','Tariffe aggiuntive contro i sussidi di Pechino.',EU.map(c=>c+':2024').join(';'),{eu:1}],
['webtax','Imposta sui servizi digitali','Un prelievo sui ricavi delle grandi piattaforme.','FR:2019;IT:2020;UK:2020;AT:2020;ES:2021',{rn:'Web tax più alta sui giganti digitali'}],
['tobin','Imposta sulle transazioni finanziarie','Un piccolo prelievo su chi compra azioni.','UK:1986=Imposta di bollo sulle azioni;FR:2012;IT:2013;ES:2021',{rn:'Tassa più alta sulle transazioni finanziarie'}],
['succ','Imposta di successione','Si paga una parte di quanto si eredita, con franchigie per i familiari stretti.','FR:1901;DE:1906;US:1916;BE:1936;FI:1940;JP:1950;NL:1956;IE:1976;UK:1986;ES:1987;DK:1995;GR:2001;IT:2006;LU:<1900;IS:<1950',{rn:'Imposta di successione più alta sui grandi patrimoni'}],
['patrim','Imposta sul patrimonio','Un prelievo annuo sulle ricchezze più alte.','ES:2011;CH!:<1950=Imposta cantonale sulla sostanza;FR>4;FR>3;NO:<1900',{rn:'Imposta più alta sui grandi patrimoni',rc:'ES CH FR'}],
['evasione','Tetto ai pagamenti in contanti','Oltre una soglia si paga solo con strumenti tracciabili.','IT:1991;ES:2012;BE:2014;FR:2015;GR:2017;PT:2017;NL:2026;CZ:2004;RO:2015;MT:2021',{rn:'Tetto ai contanti più basso'}],
['zucchero','Tassa sulle bevande zuccherate','Un’imposta che cresce con lo zucchero.','FR:2012;BE:2016;PT:2017;UK:2018;IE:2018;PL:2021',{rn:'Tassa più alta sulle bevande zuccherate'}],
['plasticatax','Imposta sugli imballaggi di plastica','Un prelievo sulla plastica non riciclata.','UK:2022;ES:2023'],
['ivaridotta','IVA ridotta sugli alimentari','Pane, latte e pasta pagano un’aliquota più bassa.','DE:1968;NL:1969;FR:<1970;BE:1971;AT:1973;PT:1986;GR:1987;IT:1973;ES:1993;PL:1993;FI:<1995;SE:1996;JP:2019;NO:2001;CZ:1993;RO:2015;LU:1970;IS:1994;AD:2013',{rn:'IVA ancora più bassa su pane, latte e pasta'}],
['ivaridotta tampontax','Alimentari e beni essenziali senza IVA','I beni di prima necessità sono esenti o ad aliquota zero.','UK:1973;IE:<1980;CA:1991;MT:1995'],
['precompilata','Dichiarazione precompilata','Il fisco compila la dichiarazione, basta confermarla.','BR:2014;KR:2006;AU:2010;NZ:2019;DK:1988;SE:1995;ES:2003;FR:2006;FI:<2008;BE:2011;NL:<2012;IT:2015;AT:2017;PT:2017;PL:2019;NO:<2000;IS:2006'],
['fattele','Fattura elettronica obbligatoria','Le fatture passano da un sistema controllato dal fisco.','BR:2008;KR:2011;AR:<2012;AL:2021;PT:2013;IT:2019;PL:2026;BE:2026;FR:2026'],
['quozientefam','Quoziente familiare','L’imposta si calcola sul reddito della famiglia, diviso per i suoi componenti.','FR:1945'],
['bancapub','Banca pubblica di investimento','Presta a imprese e comuni per progetti di interesse pubblico.','BR:1952=Banca pubblica per lo sviluppo;KR:1954=Banca pubblica per lo sviluppo;AU:2012;NZ:2002;IT:<1948=Cassa depositi e prestiti;PL:<1948;DE:1948=Banca pubblica KfW;CA:1944;JP:1951;ES:1971;SE:1994;BE:<1995;FI:1999;DK:<2000;AT:2002;FR:2012;IE:2014;GR:2019;NL:2020;PT:2020;UK:2021;NO:2004=Innovasjon Norge;CZ:1992;RO:2023;LU:1977;MT:2017'],
['banche','Separazione delle attività bancarie','I risparmi delle famiglie sono separati dalle attività rischiose.','US>11;UK:2019'],
['sovrano','Fondo sovrano','Un fondo pubblico investe per le generazioni future.','KR:2005=Fondo sovrano coreano;AU:2006=Future Fund;NZ:2001=Fondo pensioni di Stato;IE:2014;NO:1990=Fondo pensione governativo globale;LU:2014=Fondo per le generazioni future'],
['btpfamiglie','Titoli di Stato per i risparmiatori','Titoli pensati per le famiglie, con rendimento garantito.','US:1935;UK:<1960;PT:<1965;BE:1996;JP:2003;IT:2012=BTP Italia e BTP Valore'],
['assicurazioni','Copertura obbligatoria contro le catastrofi','Un sistema pubblico copre i danni di alluvioni e terremoti.','NZ:1945=Assicurazione pubblica contro i terremoti;ES:1954;FR:1982;CH!:<1960=Assicurazione cantonale degli edifici;IS:1975=Assicurazione contro eruzioni, valanghe e terremoti'],
['zes','Zona economica speciale','Sgravi per chi investe nelle regioni più deboli.','PL:1995;IT:2024'],
['prezzoen','Tetto al prezzo dell’energia','Un’autorità fissa il prezzo massimo per le famiglie.','UK:2019'],
['ia','Legge sull’intelligenza artificiale','Regole su trasparenza e uso dell’IA.','IT:2025;JP:2025'],
['airline','Compagnia aerea a controllo pubblico','Lo Stato è il primo azionista della compagnia nazionale.','FI:<1950;PL:<1950;PT:2020;LU:<1970;MT:1973'],
['autostrade','Autostrade tornate allo Stato','Scadute le concessioni, molte tratte sono gratuite.','ES:2021'],
['equocompenso','Equo compenso dei professionisti','Compensi minimi verso i grandi committenti.','IT:2023'],
/* lavoro */
['salmin','Salario minimo legale','Una paga oraria sotto la quale non si può scendere.','BR:1940;AR:1964;KR:1988;AU:1907;NZ:1894;AL:<2000;DE>0;ES>2;UK>0;UK>11;GR>3;PT>3;FR>5;US>4;PL>9;JP:1959;CA:1965;NL:1969;BE:1975;IE:2000;CZ:1991;RO:1990;LU:1944;MT:1974;AD:<1990',{rn:'Aumento del salario minimo',keep:'DE ES UK'}],
['contratti','Contratti collettivi validi per tutti','I minimi firmati dai sindacati valgono per l’intero settore.','BR:1943;AR:1953;AU:1904=Minimi di categoria fissati dall’autorità del lavoro;SM:1961;FR:1936;NL:1937;BE:1968;FI:1971;AT:1974;PT:<1980;ES:1980;NO:1994;CZ:1991;LU:1965;IS:1980'],
['partecip','Lavoratori nei consigli d’impresa','I dipendenti eleggono rappresentanti nei consigli delle grandi aziende.','DE>8;NL:1971;SE:1973;DK:1974;AT:1974;FI:1991;FR:2013;IT:2025=Partecipazione dei lavoratori all’impresa;NO:1973;CZ:2017;LU:1974',{rn:'Lavoratori nei consigli: da facoltativo a obbligatorio',rc:'IT'}],
['salariale','Salari legati ai prezzi','Le paghe seguono l’inflazione.','BE>0;LU:1975=Indicizzazione automatica dei salari;MT:1990=Aumento annuale per il costo della vita'],
['notte','Diritto alla disconnessione','Niente obbligo di rispondere fuori orario.','AU:2024;AL:2024;FR:2017;ES:2018;GR:2021;PT:2021;IE:2021;BE:2023;LU:2023'],
['rider','Tutele per chi lavora con le piattaforme','I rider sono considerati dipendenti se la piattaforma decide tempi e paghe.','AU:2024;ES:2021;BE:2023;PT:2023;MT:2023'],
['paternita','Congedo di paternità','Giorni pagati per i neopapà.','BR:1988;AR:1974;KR:2008;AU:2013;NZ:2002;AL:2015;SM:<2022;FI:1978;SE:1980;DK:1984;NL:2001;FR:2002;BE:2002;UK:2003;ES:2007;PT:<2000;PL:2010;IT:2013;IE:2016;AT:2019;GR:2021;JP:2022;CH>10;NO:1993;CZ:2018;RO:1999;LU:<2000;IS:2001;MT:2022;AD:2009',{rn:'Congedo di paternità più lungo'}],
['congedi','Congedo parentale pagato all’80%','Più di un anno di congedo da dividere tra i genitori.','BR:1988;AR:1974;AL:<1996;SE:1974;IS:2001'],
['congedomest','Congedo mestruale','Giorni di assenza per chi ha dolori invalidanti.','JP:1947;ES:2023'],
['previdenza','Iscrizione automatica al fondo pensione','Una quota della paga va alla pensione integrativa, salvo rinuncia.','AU:1992=Superannuation: risparmio obbligatorio per la pensione;NZ:2007=KiwiSaver;SM:2012;NL:<1960=Fondi pensione di categoria;DK:<1995=Pensioni integrative contrattuali;UK:2012;PL:2019;US:2025;IE:2026;IT:2026;IS:1974=Fondi pensione obbligatori per tutti'],
/* sociale, scuola, salute */
['reddito','Reddito minimo','Un sostegno per chi è sotto la soglia di povertà.','KR:2000;AU:1945;NZ:1938;AL:1993;SM:<2000;JP:1950;CA:1966;NL:1965;BE:1974;DK:1974;AT:<1976;IE:1977;SE:1982;FI:1984;FR:1988;PT:1996;PL:2004;DE:2005;UK>1;GR:2017;ES>3;NO:1965;CZ:<1995;RO:2001;LU:1986;IS:1991;MT:<1960;AD:2014',{rn:'Reddito minimo più alto'}],
['univ','Università senza rette o quasi','Chi studia non paga, oppure non paga sotto una soglia di reddito.','BR:<1989;SM:<2000;SE:<1950;DK:<1950;FI:<1975;GR:1964;PL:<1970;AT:2009;DE:2014;IT:2017=Esenzione dalle tasse universitarie per redditi bassi;NO:<1970;CZ:<1991;RO:<1990=Posti all’università pagati dallo Stato;IS:<1950;MT:1971=Università gratuita con un assegno agli studenti'],
['librigratis','Libri scolastici gratuiti','La scuola fornisce i libri nell’età dell’obbligo.','UK:<1950;US!:<1950;SE:<1970;FI:<1970;DK:<1970;GR:<1970;JP:1963;FR:<1980;NL:2009;PL:2014;PT:2019;IE:2023;NO:<1970;CZ:<1960;RO:<1990;IS:<1970;MT:<1970;LU:2018'],
['mensa','Mensa scolastica gratuita','Un pasto caldo gratuito per ogni alunno.','FI:1948;SE:1997;LU:2022;IS:2024'],
['tempopieno','Scuola fino al pomeriggio','Le primarie coprono anche il pomeriggio, con mensa o attività.','FR:<1950;UK:<1950;US:<1950;JP:<1950;BE:<1950;PT:2006;DE:2026'],
['nidi','Nido gratuito','Posti gratuiti fino ai tre anni.','PT:2022;MT:2014=Nido gratuito per i genitori che lavorano'],
['diploma','Istruzione o formazione fino a 18 anni','Fino alla maggiore età si studia o ci si forma.','DE:<1970;BE:1983;PL:1997;NL:2007;PT:2009;UK:2015;AT:2017;FR:2020;FI:2021;LU:2026'],
['cellulari','Divieto dei cellulari a scuola','Gli smartphone restano spenti o fuori dall’aula.','BR:2025;KR:2026;AU:2024;NZ:2024;SM:2025;FR:2018;NL:2024;GR:2024;AT:2025;FI:2025;BE:2025;IT:2025;PT:2025;DK:2026;SE:2026;PL:2026;LU:2025',{rn:'Divieto dei cellulari anche alle superiori',rc:'AT PT DK SE PL'}],
['scuola4','Istituti tecnici in quattro anni','La filiera 4+2 collega scuola, imprese e istituti superiori.','IT:2024'],
['sessuale','Educazione sessuale a scuola','Fa parte dei programmi obbligatori.','SE:1955;DK:1970;AT:1970;IE:<2000;DE:<1995;FR:2001;FI:<2005;PT:2009;BE:2012;NL:2012;UK:2020;NO:<1980;IS:1975'],
['mobilitacivile','Servizio civile volontario','Un anno di servizio pagato per la comunità.','FR:2010;DE:2011;IT:2017;CZ:2003'],
['cultura bonuscultura','Carta cultura per i giovani','Un credito per libri, cinema, musei e concerti.','IT:2016;FR:2021;ES:2022'],
['musei','Musei statali gratuiti','Ingresso libero, sempre o in giorni stabiliti.','UK:2001;FR:<2001;IT:2014=Prima domenica del mese gratis nei musei'],
['vaccini','Vaccini obbligatori per la scuola','Servono per entrare al nido e a scuola.','BR:1975;AR:<1984;AU:2016=Niente assegni a chi non vaccina i figli;AL:<1990;SM:1995;US!:<1990;PL:<1990;IT:2017;FR:2018;DE:2020=Obbligo di vaccino contro il morbillo;CZ:<1970'],
['organi','Donazione di organi salvo rifiuto','Tutti sono donatori, salvo chi si oppone in vita.','AR:2005;AL:<2010;FR:1976;ES:1979;AT:1982;BE:1986;PT:1993;SE:1996;PL:1996;FI:2010;GR:2013;NL:2020;UK:2020;IE:2025;NO:1973;CZ:2002;LU:1982;IS:2019'],
['pma','Fecondazione assistita pubblica','Il servizio sanitario copre un certo numero di tentativi.','NZ:<2004;SM:2019;DK:<2000;SE:<2000;NL:<2000;AT:2000;BE:2003;UK:2004;FR:<2000;GR:2005;PT:2006;ES:2006;FI:<2010;JP:2022;IE:2023;PL:2024;IT:2025;NO:<2000;CZ:<2000;IS:<2000;LU:<2005;MT:2018'],
['contraccez','Contraccezione gratuita','Gratis per i giovani o per tutti, a seconda del Paese.','AR:2002;BR:<1997;NZ:2022;UK:1974;PT:1984;US:2012;SE:2017;DE:2019;BE:2020;FR:2022;IE:2022'],
['medfam','Medici di base nel servizio pubblico','Lavorano nei centri di salute del territorio.','BR:1994=Salute della famiglia: medici e infermieri casa per casa;NZ:1938;AL:<1995;SM:1955;FI:1972;PT:1979;SE:<1980;ES:1984;NO:2001;IS:1973;MT:1980'],
/* casa, ambiente, trasporti */
['affitti','Limiti agli affitti','I canoni non possono superare un tetto nelle zone più care.','SE:1968;AT:1981;DE:2015=Freno agli affitti;IE:2016;FR:2018;ES:2023;NL:2024;LU:2006=Affitto massimo al 5% del valore della casa;AD:2019=Contratti d’affitto prorogati per legge',{rn:'Tetto agli affitti più severo'}],
['carbon','Tassa sulla CO2','Chi emette paga per ogni tonnellata.','BR:2024;AL:2002;FI:1990;SE:1991;DK>4;IE:2010;JP:2012;UK:2013;FR:2014;PT:2015;DE:2021;NL:2021;AT:2022;NO:1991;IS:2010;LU:2021',{rn:'Carbon tax più alta'}],
['plastica','Divieto della plastica monouso','Fuori commercio piatti, posate e cannucce di plastica.','NZ:2019;AL:2022;UK:2020;CA:2022;NO:2021;IS:2021'],
['plastica','Divieto della plastica monouso','Fuori commercio piatti, posate e cannucce di plastica.',EU.map(c=>c+(c==='PL'?':2023':':2021')).join(';'),{eu:1}],
['cauzione','Cauzione sulle bottiglie','Si paga una piccola somma e lo si recupera restituendo il vuoto.','KR:2003;AU:1977=Cauzione sulle bottiglie, Stato per Stato;SE:1984;FI:<2000;DK:2002;DE:2003;NL:2021;IE:2024;AT:2025;PL:2025;PT:2026;NO:<2000;IS:1989;MT:2022'],
['caldaie','Niente caldaie a gas nelle case nuove','I nuovi edifici usano pompe di calore o teleriscaldamento.','DK:2013;NL:2018;FR:2022;AT:2024'],
['voli','Tassa sui voli brevi','Chi vola su tratte corte paga di più.','AT:2020;BE:2022;FR:2025=Tassa più alta su voli e jet privati'],
['voliCorti','Divieto dei voli brevi','Vietati i voli dove il treno impiega meno di due ore e mezza.','FR:2023'],
['spreco','Legge contro lo spreco alimentare','I supermercati donano le eccedenze.','IT:2016;FR:2016;ES:2025;CZ:2018;RO:2018'],
['limite30','Trenta all’ora in città','È il limite nelle strade a una corsia per senso di marcia.','ES:2021'],
['trasporti','Abbonamento unico nazionale','Un solo abbonamento per bus e treni in tutto il Paese.','AT:2021=Biglietto per il clima;DE:2023=Deutschlandticket;ES:2026;LU:2020=Trasporti pubblici gratuiti per tutti;MT:2022=Autobus gratuiti per i residenti'],
/* leggi proprie di un Paese, già approvate */
['amnistia','Amnistia per il processo catalano','Cancella i reati legati al referendum del 2017.','ES:2024'],
['es_viv','Legge sulla casa','Permette di limitare gli affitti nelle zone più care.','ES:2023'],
['twochild','Sussidio per tutti i figli','Il tetto dei due figli è stato abolito.','UK:2026'],
['uk_rail','Ferrovie di nuovo pubbliche','Alla scadenza dei contratti i treni passano allo Stato.','UK:2024'],
['de_wehr','Fondo speciale per la Bundeswehr','100 miliardi di euro fuori bilancio per le forze armate.','DE:2022'],
['de_rente','Pensioni al 48% del salario','Il livello è garantito fino al 2031.','DE:2026'],
['pt_irsjovem','IRS Jovem','Imposta ridotta sul reddito per chi ha meno di 35 anni.','PT:2025'],
['pt_imigr','Legge sugli stranieri','Regole più strette su visti e ricongiungimenti.','PT:2025'],
['pt_casa pt_gold','Programma Mais Habitação','Fine dei visti d’oro per chi compra casa e più alloggi pubblici.','PT:2023'],
['nl_huur','Legge sugli affitti accessibili','Il tetto vale anche per gli alloggi di fascia media.','NL:2024'],
['at_schul','Classi di inserimento linguistico','Chi non parla bene tedesco segue corsi separati.','AT:2018'],
['be_atom','Proroga delle centrali nucleari','Cancellata la data di uscita dal nucleare.','BE:2025'],
['be_plus','Imposta sulle plusvalenze','Il 10% sui guadagni finanziari oltre una franchigia.','BE:2026'],
['dk_ghetto','Legge sulle società parallele','Trasformazione dei quartieri con più disoccupazione e criminalità.','DK:2018'],
['dk_pens','Pensione a 70 anni dal 2040','L’età cresce con la speranza di vita.','DK:2025'],
['dk_bro','Collegamento fisso con la Germania','Il tunnel sotto il Fehmarn Belt è in costruzione.','DK:2015'],
['fi_hyvin','Aree del benessere','Ventuno aree gestiscono sanità e servizi sociali al posto dei comuni.','FI:2023'],
['ca_dent','Piano dentale pubblico','Cure dentali per famiglie senza assicurazione e con reddito basso.','CA:2023'],
['ca_stud','Tetto agli ingressi temporanei','Meno permessi per studenti e lavoratori temporanei.','CA:2024'],
['jp_ot','Tetto agli straordinari','Massimo 45 ore al mese, salvo eccezioni.','JP:2019'],
['us_infra','Piano nazionale per le infrastrutture','Mille miliardi di dollari per strade, ponti, reti e acquedotti.','US:2021'],
['se_sprak','Nuovi requisiti per la cittadinanza','Otto anni di residenza, prova di lingua e di educazione civica.','SE:2026'],
['se_atom','Garanzie di Stato per i nuovi reattori','Prestiti pubblici per costruire centrali.','SE:2025'],
['zz_indiv','Imposizione individuale','Ogni persona compila la propria dichiarazione. Approvata dal popolo nel marzo 2026: i Cantoni hanno alcuni anni per applicarla.','CH:2026']];
/* fuori luogo: istituti che lì non esistono */
const only=(ids,cc)=>ids.split(' ').forEach(id=>{const l=G[id];if(l)l.not=[...new Set((l.not||[]).concat(ALL.filter(c=>!cc.split(' ').includes(c))))]});
const no=(ids,cc)=>ids.split(' ').forEach(id=>{const l=G[id];if(l)l.not=[...new Set((l.not||[]).concat(cc.split(' ')))]});
only('scuola4 cognome','IT');only('fuorisede','IT IE GR');
only('presidenzialismo','IT DE GR');only('senato','IT ES UK');only('quorum','IT PL PT GR');only('proporz','IT ES PT DE');
only('autostrade','IT FR PT GR ES');only('rai','IT DE UK IE PL PT GR AT JP CH');
only('laicita','IT ES PT PL GR IE');only('simboli','IT DE ES PT PL AT IE BE GR CH');
only('catasto','IT ES FR GR BE AT PT PL');only('sismica','IT GR PT ES JP US CA CH AT FR');
no('iva ivaridotta tampontax ivacassa','US');no('oralegale','JP');no('lupi','UK IE');no('nato','PL');no('riciclocitt','JP');
/* nomi e testi comprensibili fuori dall’Italia */
const nm=(id,cc,n)=>{const l=G[id];if(!l)return;l.n=l.n||{};cc.split(' ').forEach(c=>{if(!l.n[c])l.n[c]=n})};
nm('nucl','FR SE FI NL BE ES CA US JP CH','Nuovi reattori nucleari');nm('nucl','AT PT GR IE DK PL','Via libera al nucleare');
nm('lupi','JP','Abbattimento selettivo degli orsi');nm('senato','UK','Camera alta delle nazioni e delle regioni');nm('iva','JP','Taglio dell’imposta sui consumi');
const tx=(id,d)=>{const l=G[id];if(!l)return;const it=l.d;Object.defineProperty(l,'d',{configurable:true,enumerable:true,get(){let c='IT';try{c=CID()}catch(e){}return c!=='IT'&&ALL.includes(c)?d:it}})};
tx('cittgiovani','I minori nati qui o arrivati da piccoli diventano cittadini dopo il ciclo di studi.');
tx('unificapol','Tutti i corpi di polizia sotto un solo comando.');
tx('taser','Armi a impulsi elettrici per gli agenti, con una formazione specifica.');
tx('cellulari','Smartphone vietati in classe fino all’ultimo anno delle superiori.');
tx('maternitaaut','Indennità piena e senza obbligo di fermarsi per chi lavora in proprio.');
tx('flatgiovani','Aliquota agevolata per gli under 35 che si mettono in proprio.');
tx('cassaint','Un solo sussidio di disoccupazione e per le ore ridotte, uguale in tutti i settori.');
tx('cassaintuniv','Sostegno per le ore ridotte a tutti i lavoratori, anche nelle piccole imprese e in proprio.');
nm('cassaintuniv',ALL.filter(c=>c!=='IT').join(' '),'Orario ridotto pagato per tutti i settori');

/* ---------- leggi in vigore ---------- */
const COV={},RN={},V=[];
const cov=(cc,g,id)=>{const c=COV[cc]=COV[cc]||{};(c[g]=c[g]||[]).push(id)};
const neg=(o,k)=>{const r={};Object.keys(o||{}).forEach(x=>{if(o[x])r[x]=+(-o[x]*k).toFixed(2)});return r};
R.forEach(([gs,name,d,where,op],ri)=>{op=op||{};const ids=gs.split(' '),g0=G[ids[0]];
 where.split(';').forEach(w=>{let m=/^([A-Z]{2})>(\d+)$/.exec(w);
  if(m){ids.forEach(g=>cov(m[1],g,'bl_'+m[1]+m[2]));if(op.rn)rn(ids[0],m[1],op);return}
  m=/^([A-Z]{2})(!?):(<?)(\d{4})(?:-(\d{4}))?(?:=(.+))?$/.exec(w);if(!m){console.log('more134: riga non valida '+w);return}
  const [,cc,fix,ap,y,y1,loc]=m,id='bl_'+cc+'_'+ids[0]+(V.some(b=>b.id==='bl_'+cc+'_'+ids[0])?ri:'');
  const dd=d+(op.eu?' È una regola europea: non si abroga con una legge nazionale.':fix?(cc==='US'?' Decidono i singoli Stati.':' Decidono i Cantoni.'):'');
  const cat=g0?g0.cat:'eco',b={id,name:loc||name,cat,d:dd,pos:{...(g0?g0.pos:{e:-1})},g:{},base:true,only:[],y0:ap?1:+y,y1:y1?+y1:0,yt:ap?'da prima del '+y:'dal '+y,cc,v134:ids,eu:op.eu||0};
  LAWS.push(b);V.push(b);ids.forEach(g=>cov(cc,g,id));if(op.rn)rn(ids[0],cc,op);
  if(!fix){const r={id:'br_'+cc+'_'+id.slice(6),name:'Abrogare: '+b.name.charAt(0).toLowerCase()+b.name.slice(1),cat,d:'Abroga la norma in vigore. '+d,pos:g0?neg(g0.pos,1):{e:1},g:g0?neg(g0.g,.8):{imp:1,lav:-1},cap:2,only:[cc],rep:id,q134:1,dl:false};
   if(/^(BTP|IVA|IRS|My )/.test(b.name))r.name='Abrogare: '+b.name;
   const c=g0&&g0.cost?-g0.cost*.7:0,v=g0&&g0.rev?-g0.rev*.7:0;if(Math.abs(c)>.003)r.cost=+c.toFixed(3);if(Math.abs(v)>.003)r.rev=+v.toFixed(3);LAWS.push(r)}})});
function rn(g,cc,op){if(op.rc&&!op.rc.split(' ').includes(cc))return;const l=G[g];if(!l)return;(RN[g]=RN[g]||{})[cc]=1;if(op.keep&&op.keep.split(' ').includes(cc))return;l.n=l.n||{};const old=l.n[cc];
 if(Object.getOwnPropertyDescriptor(l.n,cc)&&Object.getOwnPropertyDescriptor(l.n,cc).get)return;
 Object.defineProperty(l.n,cc,{configurable:true,enumerable:true,get:()=>inF(g,cc)?op.rn:old})}
function inF(g,cc){try{const a=(COV[cc]||{})[g];return !!(a&&S&&S.passed&&a.some(id=>S.passed.includes(id)))}catch(e){return false}}
/* la stessa legge con due nomi: approvata una, l’altra non serve più */
const TW={};[['extra','extraprofitti'],['lobby','lobbyreg'],['cultura','bonuscultura'],['telemed','telemedicina'],['whistle','whistleblower'],['affitstud','alloggistud'],['acquedotti','retiidriche'],['logistica','merci'],['autonomie','accorpacomuni'],['attese','limiteattesa'],['ricercat','ricercatori'],['agroalim','madeinit'],['banda','fibraint'],['ddlviolenza','violgen'],['aree','borghi'],['africa','cooperazione'],['mutuogio','garanziamutui'],['difesa','riservisti'],['cassaint','cassaintuniv'],['prescriz','prescrizione'],
 ['fr_retraite','fr_ret'],['fr_nuc','fr_epr'],['fr_isf','patrim'],['nl_stikstof','nl_stik'],['pl_nucl','pl_atom'],['uk_water','uk_acqua'],['uk_vote16','voto16'],['de_atom','nucl'],['iusscholae','cittgiovani'],['matrimonio','unioni']].forEach(([a,b])=>{(TW[a]=TW[a]||[]).push(b);(TW[b]=TW[b]||[]).push(a)});
TW.settimana4=['settcorta'];TW.spesadif=['nato'];
/* partite salvate prima di questa versione: si aggiungono le leggi in vigore che mancavano */
function mig(){S.v145=1;if(!S.blKey||!S.passed)return;const [cc,y]=S.blKey.split(':');
 V.forEach(b=>{if(b.cc===cc&&b.y0<=+y&&(!b.y1||+y<=b.y1)&&!S.passed.includes(b.id)&&!b.v134.some(g=>S.passed.includes(g)))S.passed.push(b.id)});
 if(S.intl&&+y===2026){if(cc==='DK'&&!S.intl.eu)S.intl.eu=1;if((cc==='FI'||cc==='SE')&&!S.intl.nato)S.intl.nato=1}}
const _la=lawAvail;
lawAvail=function(l){if(!l)return false;if(S&&S.blKey&&!S.v145)mig();
 if(l.q134)return !!(S&&S.passed&&S.passed.includes(l.rep)&&S.ui&&(S.ui.lbump===l.id||S.ui.lo===l.id));
 if(!l.base&&!l.rep){const cc=CID();if(COV[cc]&&COV[cc][l.id]&&!(RN[l.id]&&RN[l.id][cc])&&inF(l.id,cc))return false;
  if(TW[l.id]&&S&&S.passed&&TW[l.id].some(x=>S.passed.includes(x)))return false}
 return _la(l)};
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{if(S&&S.blKey)S.v145=1}catch(e){}return r};
/* effetti delle abrogazioni [spesa, gettito, gruppi, posizione]: fino alla v144 quasi tutti avevano il segno sbagliato (cancellare la sanità costava soldi e piaceva ai pensionati) */
const FX={IT4:[-1.2,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],IT6:[0,-1.5,{imp:3,cet:2,lav:-3,pre:-3,pen:-2,dip:-2},{e:4}],IT7:[-.3,0],IT8:[-.4,0],IT9:[-.25,0],IT16:[-.2,0],
IT17:[-1.5,0,{pen:-9,lav:-5,dip:-3,imp:1}],IT18:[0,-1,{lav:2,imp:2,pre:1}],DE5:[-.3,0,{imp:2,pen:1,gio:-3,stu:-2,cet:-1}],DE6:[-1,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],DE7:[0,0,{imp:-1,gio:-2,stu:-2,cet:-1,pen:1,rur:2},{v:4}],DE9:[-.4,0,{pen:-5,lav:-2,cet:-1,imp:1}],
DE10:[-1.5,0,{pen:-9,lav:-5,dip:-2,gio:1}],FR3:[0,-.1,{imp:3,cet:2,lav:-3,gio:-2,pre:-1},{e:4}],FR4:[0,-.2,{imp:3,cet:1,lav:-2,gio:-2,pre:-1}],FR6:[-.8,0,{lav:-6,pre:-6,gio:-2,imp:1}],FR7:[0,0,{pen:-2,rur:-2,cet:-1,stu:1}],ES1:[0,0,{pre:-4,lav:-3,imp:2}],
ES3:[-.3,0],ES4:[0,0,{gio:-3,stu:-3,cet:-2,pen:1,rur:2}],ES5:[0,0,{gio:-4,stu:-3,cet:-1,pen:1,rur:2}],ES6:[-.3,0],UK1:[.4,0,{pre:3,lav:1,imp:-1}],UK2:[.15,0,{pre:3,gio:2,lav:1,imp:-1}],
UK3:[-.1,0,{imp:2,rur:1,gio:-3,stu:-3,cet:-1}],UK5:[-.05,0,{rur:-4,gio:-1,cet:1}],UK6:[-1.5,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],UK7:[0,0,{gio:-3,stu:-3,dip:-2,cet:-1,rur:2,imp:1}],UK12:[0,0,{cet:-2,gio:-2,stu:-2,rur:2,pen:1}],US0:[-.7,0,{lav:-3,pre:-5,gio:-1,imp:2}],
US2:[-1.5,0,{pen:-9,pre:-7,lav:-3,imp:1}],US3:[-2,0,{pen:-10,lav:-5,gio:1}],US5:[0,0,{imp:2,cet:1,lav:-1}],US6:[-.3,-.1,{imp:2,rur:1,gio:-2,stu:-2,cet:-1,pen:-1}],US7:[0,0,{gio:-4,stu:-4,pre:-3,cet:-2,dip:-2,rur:1}],US8:[0,0,{pen:-3,pre:-2,cet:-1,imp:1}],
US9:[-.2,0],US10:[0,0,{imp:3,agr:2,cet:-1,gio:-2,stu:-2}],US11:[0,0,{imp:2,cet:1,lav:-1}],GR0:[1,-.5],GR2:[0,-.5],GR4:[0,0,{imp:-1,gio:-2,stu:-2,cet:-1,pen:1,rur:2},{v:4}],
PT0:[.8,-.4],PT2:[-.05,0,{pre:-3,pen:-2,lav:-1}],PT4:[-1.2,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],NL1:[-.8,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1},{e:2}],NL2:[0,0,{gio:-3,stu:-3,cet:-2,pen:1,rur:2}],NL3:[0,.3,{cet:-4,pen:-2,imp:-1,lav:-1,gio:2}],
PL0:[-.9,0,{gio:-3,lav:-3,rur:-3,pre:-3,pen:-1}],PL1:[-.5,0],PL3:[0,0,{gio:4,stu:5,cet:3,rur:-3,pen:-2}],PL4:[0,-.2,{imp:3,cet:1,lav:-1}],PL6:[0,0,{gio:3,stu:3,cet:2,rur:-2,pen:-2}],PL8:[-.8,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],
AT1:[-.2,0],AT2:[0,0,{rur:-2,pen:-2,stu:2,gio:1}],AT3:[0,.1,{lav:1,imp:-2,cet:-1}],AT4:[-1.5,0,{pen:-9,lav:-5,dip:-3,imp:1}],SE0:[-1.5,0,{pen:-6,lav:-5,pre:-5,gio:-3,stu:-3,imp:1}],SE1:[-.05,0,{gio:-2,cet:-2,imp:-1,dip:2,lav:1}],
SE4:[0,-2,{lav:3,pre:3,pen:2}],BE0:[-.4,0],BE1:[0,0,{rur:-3,dip:-1}],BE2:[0,0,{gio:-3,stu:-3,cet:-2,pen:1,rur:2}],BE4:[-.3,0],IE0:[0,.5,{imp:-5,lav:1,dip:1}],
IE1:[.6,-.3],IE2:[0,0,{gio:-4,stu:-3,cet:-1,pen:1,rur:2}],IE3:[0,0,{gio:-4,stu:-4,cet:-2,rur:2,pen:2}],IE4:[-1,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1},{e:3}],DK0:[-.4,0,{lav:-3,pre:-3,imp:1},{e:2}],DK1:[-1.5,0,{pen:-6,lav:-5,pre:-5,gio:-3,stu:-3,imp:1}],
DK4:[0,-.2,{imp:2,rur:2,agr:2,gio:-2,stu:-2}],FI0:[-1,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],FI2:[-.2,0,{pre:-4,lav:-1,gio:-1}],FI3:[-.5,0,{gio:-5,stu:-3,lav:-3,cet:-2}],CA0:[-1.5,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],CA1:[0,-.2,{rur:3,agr:3,imp:2,gio:-3,stu:-2}],
CA2:[0,0,{gio:-4,stu:-3,cet:-1,pen:1,rur:2}],CA3:[0,-.05,{gio:-3,stu:-2,cet:-1,pen:2,rur:1}],CA4:[-.3,0],JP0:[-1.5,0,{pen:-9,lav:-5,dip:-3,imp:1}],JP1:[0,-1.8],JP2:[-1.2,0,{pen:-6,lav:-5,pre:-5,gio:-2,imp:1}],
JP3:[.2,0],JP4:[0,0,{lav:-3,gio:-2,imp:2}],CH0:[-1.5,0],CH1:[-.6,0,{pen:-5,pre:-5,lav:-3,gio:-1,imp:1}],CH3:[0,-2,{pre:2,lav:1,imp:1}],CH5:[.2,0],
CH7:[-.5,0],CH9:[-.5,0],CH10:[-.1,0],CH12:[0,-.1],CH13:[-.05,0],CH16:[0,-.1],
CH20:[-.05,0],CH21:[-.1,0],CH22:[-.35,0]};
const FG={minimum:[0,-.02,{imp:1,lav:-1}],succ:[0,-.2,{imp:3,cet:2,pen:1,lav:-2,pre:-1}],patrim:[0,-.15,{imp:4,cet:2,lav:-3,gio:-2}],ivaridotta:[0,.4,{pre:-5,pen:-4,lav:-4,gio:-2,rur:-2}],
prezzoen:[-.1,0,{pre:-3,pen:-3,lav:-2,imp:-1}],salmin:[0,0,{pre:-4,lav:-3,gio:-2,imp:2}],reddito:[-.3,0,{pre:-6,gio:-2,lav:-1,cet:1,imp:1}],univ:[-.2,0,{stu:-6,gio:-3,lav:-2,cet:-1}],
tempopieno:[-.1,0,{gio:-4,lav:-3,cet:-1}],affitti:[0,0,{gio:-3,stu:-3,pre:-3,imp:2,cet:1}],de_rente:[-.2,0,{pen:-5,lav:-2,gio:1,imp:1}]};
LAWS.forEach(l=>{if(!l.rep)return;const k=l.q134?l.id.replace(/^br_[A-Z]+_/,''):l.id.slice(3),f=l.q134?FG[k]:FX[k];if(!f)return;l.cost=f[0]||undefined;l.rev=f[1]||undefined;if(f[2])l.g={...f[2]};if(f[3])l.pos={...f[3]}});
/* Unione europea e NATO: non basta una legge, si passa dalla scheda Esteri */
const TRT={bl_UK4:['eu',0],bl_FI4:['nato',1]};
Object.keys(TRT).forEach(i=>{const b=LAWS.find(l=>l.id===i);if(b)b.d+=i==='bl_UK4'?' Per rientrare serve un’adesione: si chiede dalla scheda Esteri.':' Si lascia dalla scheda Esteri, non con una legge.'});
const syT=()=>{if(S&&S.passed&&S.intl)Object.entries(TRT).forEach(([i,[k,v]])=>{if(S.passed.includes(i)&&S.intl[k]!==v)S.passed=S.passed.filter(x=>x!==i)})};
const _eqT=endQuarter;endQuarter=function(){const r=_eqT.apply(this,arguments);try{syT()}catch(e){}return r};
/* una legge in vigore ha già chi la difende: abrogarla costa voti, tanto più se piace; i pilastri dello Stato sociale e dei diritti quasi nessuno li tocca */
const PIL=new Set('RO0 RO1 CZ0 CZ1 NO0 NO1 NO14 IT4 IT6 IT17 SE4 CH3 DE6 DE9 DE10 FR6 UK5 UK6 UK7 UK12 PT4 NL1 PL8 SE0 AT4 BE1 IE4 DK1 FI3 CA0 JP0 JP2 US2 US3 US7 US8 CH0 CH1 CH8 CH9 CH21'.split(' ').map(x=>'br_'+x));
const HARD=/_(unioni|foia|giuria|votoposta|librigratis|adozioni)$/;
LAWS.forEach(l=>{if(PIL.has(l.id))l.d+=' È un pilastro del Paese: pochi partiti votano per cancellarlo.'});
const RC={};function held(l){const k=CID()+l.id;if(RC[k]==null){const PP=POP();RC[k]=1.6+2.4*Math.max(0,-GROUPS.reduce((a,g)=>a+(PP[g.id]||0)*((l.g||{})[g.id]||0),0))+(PIL.has(l.id)?5:HARD.test(l.id)?1.5:0)}return RC[k]}
const _su=support;support=function(p,l){const s=_su.apply(this,arguments);return l&&l.rep?s-held(l):s};
/* le regole europee si cambiano solo fuori dall’Unione */
const _rep=BLAW.rep;BLAW.rep=id=>{if(TRT[id])return undefined;const b=V.find(x=>x.id===id);if(b&&b.eu){let u=true;try{u=isEU()&&!(S.intl&&S.intl.eu===0)}catch(e){}if(u)return undefined}return _rep(id)};
/* le direttive europee non abrogano leggi nazionali */
window.LAW134={V,COV,RN,TW,inF};

GUIDE131.push(()=>[['Leggi già in vigore','Ogni Paese parte con le leggi che ha davvero: le trovi in Parlamento, Leggi, «In vigore», divise per tema. Quello che c’è già non si può proporre come nuovo; se una misura si può solo rafforzare, il nome lo dice («Reddito minimo più alto»). Aprine una per abrogarla: poi potrai riproporla. Abrogare è difficile, perché chi la usa la difende, e i pilastri come sanità e pensioni non li tocca quasi nessuno. Le regole europee cambiano solo se il Paese lascia l’Unione.']]);
/* ---------- proposte svizzere ---------- */
[['ch_premi','Tetto ai premi di cassa malati','soc','Nessuno paga più del 10% del reddito: il resto lo mettono Confederazione e Cantoni.',{e:-4},{pre:4,lav:4,gio:3,pen:3,imp:-2,cet:-1},{cost:.35}],
['ch_cassa','Cassa malati pubblica unica','soc','Un solo assicuratore pubblico al posto delle casse private.',{e:-6},{pre:3,lav:3,gio:2,dip:2,imp:-4,cet:-3},{cost:.05}],
['ch_bil3','Nuovi accordi bilaterali con l’Unione europea','ist','Accesso stabile al mercato europeo in cambio dell’adozione di alcune regole comuni.',{v:-4},{imp:4,stu:4,cet:3,gio:1,rur:-4,agr:-3,pen:-2},{cost:.02}],
['ch_limite','Freno alla crescita della popolazione','sic','Meno permessi quando gli arrivi superano una soglia, anche a costo di rivedere la libera circolazione.',{s:4,v:4},{rur:4,pen:2,agr:1,imp:-5,stu:-3,cet:-2},{}],
['ch_esercito','Punto di IVA per l’esercito','sic','Un aumento temporaneo dell’IVA paga nuovi sistemi di difesa.',{v:2,s:1},{pen:1,imp:-1,rur:1,pre:-3,gio:-2,stu:-1},{cost:.5,rev:.5}],
['ch_ferrovia','Ampliamento della rete ferroviaria','inf','Nuove gallerie e più treni tra le grandi città e verso le valli.',{e:-1,s:-1},{lav:2,cet:2,gio:2,stu:2,rur:1,imp:2},{cost:.15}],
['ch_famiglia','Congedo familiare di trentasei settimane','lav','Diciotto settimane pagate per ciascun genitore.',{e:-3,s:-3},{gio:5,cet:2,dip:2,lav:2,imp:-4,agr:-1,pen:-1},{cost:.2}],
['ch_banche','Più capitale per le grandi banche','eco','Le banche troppo grandi per fallire devono coprire del tutto le filiali estere.',{e:-3},{lav:2,pen:2,rur:2,cet:1,imp:-3},{}]
].forEach(([id,name,cat,d,pos,g,ex])=>{if(LAWS.some(x=>x.id===id))return;LAWS.push({id,name,cat,d,pos,g,...ex,only:['CH']});
 const k=(o,f,p)=>Object.fromEntries(Object.entries(o).filter(x=>!p||x[1]<0).map(([a,x])=>[a,+(-x*f).toFixed(2)]));
 AMD[id]={t:'Dettagli della legge',it:[{k:'grad',nm:'Introduzione graduale in tre anni',tg:1,e:{cost:-(ex.cost||0)*.2,g:k(g,.2)},d:0},{k:'part',nm:'Consultazione di Cantoni e parti sociali',tg:1,e:{cost:.004,g:k(g,.3,1)},d:0}]}});

/* ---------- eventi scritti per chi sta nell’Unione ---------- */
try{const ev=evById('di2');if(ev){const c=ev.ch[1],f=c[1];const inn=()=>{try{return isEU()&&!(S.intl&&S.intl.eu===0)}catch(e){return true}};
 Object.defineProperty(c,0,{configurable:true,enumerable:true,get:()=>inn()?'Appello all’Unione europea':'Ricorso all’Organizzazione mondiale del commercio'});
 c[1]=function(){const r0=S.eu?S.eu.rel:null,r=f.apply(this,arguments);if(inn())return r;if(S.eu)S.eu.rel=r0;return 'Gli arbitri di Ginevra aprono il caso: meno protagonismo, più garanzie.'}}}catch(e){}
})();
