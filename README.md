# Palazzo e Piazza

Simulatore politico in italiano, in un solo file HTML. Partiti e leader sono di fantasia.

**Contenuto verificato** (`node tcount.js index.html`, sulla versione costruita):

| | |
|---|---|
| Paesi | 33 (IT DE ES UK GR PT FR NL PL AT SE BE IE DK FI CA JP US CH NO CZ RO LU IS AD MT AU NZ AL SM BR KR AR) |
| Partiti (esclusi «altre liste») | 260 |
| Città giocabili | 416 |
| Scenari storici | 94 |
| Leggi da proporre | 930 diverse contando tutti gli scenari (`bots/prova-leggi.js`); ogni Paese e ogni epoca ha le sue |
| Leggi già in vigore all'inizio | da 26 (Canada) a 64 (Francia) per Paese, quasi tutte abrogabili |
| Eventi | 175 di governo, 57 di campagna, 55 di opposizione, 17 di Consiglio europeo, 14 di carriera |
| Sistemi elettorali | 107 varianti (leggi elettorali di Paesi e scenari) |

## Cosa c'è nel repository

La cartella è piatta. I file importanti:

| File | Contenuto |
|---|---|
| `index.html` | Il gioco completo, un solo file: si apre con doppio clic, funziona offline e come PWA |
| `palazzo-iphone.html`, `palazzo-ipad.html`, `palazzo-mac.html` | Versioni per dispositivo (stesso gioco, titolo diverso) |
| `manifest.webmanifest`, `sw.js`, `icon-*.png`, `apple-touch-icon.png` | PWA: installabile, cache offline |
| `palazzo_v52.html` | Base del motore |
| `more53.js` … `more79.js`, `clone57_gen.js`, `at57.js`, `lx11.js` | Moduli aggiunti uno dopo l'altro al motore |
| `cities64a-e.txt` | Quartieri e dati delle 274 città |
| `build68.py`, `assemble.py` | Costruzione del gioco |
| `partiti-palazzo-e-piazza.xlsx` | Tabella Excel: partiti, città, scenari (generata dal gioco) |
| `t*.js`, `q*.js`, `c64.js` | Prove automatiche (motore di gioco in Node) |
| `.github/workflows/build.yml` | Controllo automatico: ricostruisce `index.html` e lancia i test a ogni push |

## Come si ricostruisce il gioco

Serve Python 3 (e Node 22 per le prove). Dalla cartella principale:

```bash
python3 build68.py     # produce palazzo_v68.html (non è versionato)
python3 assemble.py    # scrive index.html, le tre versioni per dispositivo e aggiorna la cache di sw.js
node mkpdata.js index.html && python3 mkxlsx.py && python3 mknomi.py   # rigenera l'Excel e, da lui, il modulo dei nomi reali
```

`build68.py` parte da `palazzo_v52.html` e vi aggiunge in ordine i moduli, i dati delle città e alcune correzioni. Ogni modulo sostituisce o estende parti del motore. Ogni volta che si cambia un modulo vanno rilanciati `build68.py` e `assemble.py` e committati i file generati: il controllo automatico fallisce se `index.html` non coincide con il risultato della costruzione.

## Prove automatiche

Gli script caricano il gioco in Node (`th.js`) e giocano partite vere. I principali:

| Prova | Cosa verifica |
|---|---|
| `node c64.js index.html` | Tutte le 274 città si avviano |
| `node tall.js index.html N 12` (N da 0 a 11) | Partite complete in tutte le città, in 12 parti |
| `node tel.js index.html` | Leggi elettorali, fiducia, sfiducia costruttiva, governi tecnici, scioglimenti |
| `node tco.js index.html 8` | Tipi di governo formati, per Paese |
| `node tlaw.js index.html` | Le leggi specifiche dei Paesi si aprono e si votano |
| `node tscen79.js index.html` | Gli 8 scenari aggiunti: seggi simulati contro reali, formazione del governo |
| `node tdk.js / tfi.js / tno.js / tcz.js / tro.js / tat.js / tbe.js / tie.js index.html` | Partite complete nei Paesi più recenti |
| `node tcar76.js index.html` | Episodi di carriera |
| `node tev73.js index.html` | Tutti gli eventi e tutte le scelte, e varietà dei titoli |
| `node tcount.js index.html` | Conteggi della tabella qui sopra |
| `node bots/prova-realismo.js index.html` | Dissidenti, freno alla crescita, cambi di governo, default, recessione mondiale |
| `node bots/realismo.js index.html LEG=3` | Misura: partite lunghe in tutti i Paesi, con economia, sondaggi e governi ogni trimestre |

Il controllo automatico su GitHub esegue una parte di queste. Non sostituiscono una prova a mano: la prova in browser reale è stata fatta con Playwright solo sulla schermata iniziale, su una campagna e sui salvataggi.

## Come si pubblica

Il gioco è un file statico: basta servire `index.html` (con `manifest.webmanifest`, `sw.js` e le icone per la PWA) da qualunque hosting statico, ad esempio GitHub Pages. GitHub Pages sui repository privati richiede un piano a pagamento.

## Eventi e notizie (v68)

`more73.js` aggiunge 133 contenuti: 28 eventi di governo, 44 varianti di eventi ricorrenti (11 vertici NATO, 8 G7, 9 scioperi, 8 ministri indagati, 8 ministri in dissenso), 17 di campagna, 34 dell'opposizione e 10 Consigli europei. Sostituisce la scelta con una che non ripete un evento finché ne restano di nuovi. Aggiunge inoltre varianti dei titoli di giornale e 30 notizie di colore legate al contesto.

Prove nuove: `node tev.js index.html 6` (ripetizioni su 3 legislature) e `node tev73.js index.html` (ogni evento e ogni scelta; varietà dei titoli).

## Sistemi elettorali e coalizioni (v68)

`more74.js` corregge le leggi elettorali e le regole di fiducia e cambia il modo in cui l'IA forma i governi.

- **Leggi elettorali**: Svezia e Austria applicano davvero la soglia del 4% (prima il motore usava il 3%); Belgio con D'Hondt e soglia del 5% per circoscrizione; Irlanda con voto singolo trasferibile simulato, senza soglia nazionale; Giappone con 289 seggi uninominali su 465; Francia con ballottaggi anche a tre candidati (triangolari).
- **Fiducia**: nuova regola «negativa» (il governo cade solo se la maggioranza assoluta vota contro) per Svezia, Portogallo, Francia e Paesi Bassi; semplice per Austria, Irlanda e Belgio. La sfiducia costruttiva resta solo in Germania, Spagna, Polonia e Belgio.
- **Governi**: l'IA può formare governi di minoranza con appoggio esterno, con una propensione diversa per Paese (alta in Svezia, Spagna, Portogallo, Canada; quasi nulla in Germania, Austria, Belgio). Alcuni partiti non entrano mai nel gabinetto ma possono sostenerlo. Il governo tecnico è disponibile anche in Grecia e Belgio. Ogni nuovo governo e ogni stallo spiegano il perché.
- **Scioglimento**: Spagna, Portogallo, Grecia e Francia hanno intervalli minimi dal voto; in Polonia servono i due terzi del Sejm; in Germania il Presidente federale rifiuta lo scioglimento se la maggioranza regge.

Prove: `node tel.js index.html` (leggi, fiducia, scioglimento, tempi) e `node tco.js index.html 12` (tipi di governo formati per Paese).

## v75 — leggi per Paese, crisi lampo, rimpasti
- 62 leggi specifiche (AT, SE, BE, IE, CA, JP 7 ciascuno; US 8; più GR, PT, PL, NL, ES, FR, UK, DE): ogni Paese ha almeno 7 leggi proprie; ognuna con dettagli «graduale» e «tavolo con le parti» (`tlaw.js`: 62 aperte, 62 votate, 0 errori).
- Evento «Crisi lampo» (`e7lampo`): nei primi 3 trimestri di governo, se un partner è scontento, può minacciare l'uscita. Verificato: 14 aperture su 14 casi con condizioni valide (`dbg`); `partnerLeaves` registra in cronaca le uscite precoci.
- Rimpasti decisi dall'IA dopo almeno 6 trimestri (~7%/trimestre), in cronaca e nelle notizie (`tcrisi.js`: 152 rimpasti in 4236 trimestri).
- Non ancora fatto: percorso di carriera ampliato, test nel browser (Playwright), Excel, sweep nomi reali.

## v76 — carriera: episodi
- 14 episodi di carriera locale (`more76.js`) con tre scelte e conseguenze su reputazione, alleanze, visibilità e base; non si ripetono finché non sono stati visti tutti quelli adatti al rango. Test `tcar76.js`: 73 episodi giocati in 24 partite, 12 distinti, 0 errori.

## v77 — nomi reali solo in locale; sweep nomi
- Sostituiti 12 nomi di persone reali rimasti negli scenari (more65/more68) con varianti di fantasia; nel file finale non compaiono più (grep verificato).
- Opzione «Nomi reali (solo su questo dispositivo)» nella schermata iniziale: una tabella «nome nel gioco = nome reale» salvata solo in `localStorage` e applicata al testo mostrato. Nessun nome reale è incluso nel repository. Verificata in Chromium con Playwright (sostituzione del titolo, 0 errori JS) e smoke test di una campagna: «⌂ Menu» presente, nessun NaN/undefined.

## v78 — Fase 4: salvataggi e accessibilità
- Tre slot di salvataggio, esportazione/importazione della partita in un file `.json` (con controllo di validità), avviso a schermo se il browser non riesce a scrivere il salvataggio.
- Dimensione del testo regolabile (80–150%), memorizzata sul dispositivo.
- Accessibilità: il focus passa al modale quando si apre, il titolo viene annunciato agli screen reader (regione `aria-live`).
- Prestazioni misurate: stato di gioco ≈ 100–150 KB a 80 trimestri, ≈ 1 ms per serializzarlo; il salvataggio a ogni render non è un collo di bottiglia, quindi non è stato modificato.
- Verificato in Chromium (Playwright): slot, export, import valido e non valido, «Continua», caricamento da slot, testo ingrandito, avviso con `localStorage` forzato in errore. Non verificato: screen reader reali, Safari/iOS.

## v79 — Fase 5: due Paesi, otto scenari, più città
- Nuovi Paesi: **Danimarca** (Folketing, soglia del 2%, governi di minoranza con appoggio esterno) e **Finlandia** (D'Hondt per circoscrizione, coalizioni larghe). Ciascuno ha 12 e 8 partiti, 15 città, 7 leggi proprie, leggi elettorali e cultura di governo. Verificato con `tdk.js`/`tfi.js` e `tco.js`: Danimarca 97% di governi con appoggio esterno; Finlandia 94% di governi di maggioranza.
- Otto scenari aggiunti: Svezia 2022, Austria 2019, Grecia 2012, Portogallo 2011, Paesi Bassi 2012, Canada 2019, Giappone 2012, Irlanda 2020. `tscen79.js` confronta seggi simulati e reali; sono approssimazioni (i risultati dipendono dal motore), non repliche. Differenze più grandi: Canada 2019 (NDP 11 contro 24) e Giappone 2012 (Ishin 30 contro 54).
- Tabella Excel rigenerata dal gioco: 154 partiti, 274 città, 44 scenari.
- Le percentuali e i seggi di partenza sono approssimazioni scritte a mano, non importate da una fonte.

**Versione corrente: 195** (mostrata nella schermata iniziale; si cambia in `more80.js`).

## v80 — schermata principale e nomi reali
- Schermata iniziale ridisegnata: testata a gradiente, schede con colori diversi, salvataggi spostati sotto la scelta del Paese (`more81.js`).
- «Nomi reali» (v81): un solo interruttore acceso/spento in fondo alla schermata iniziale (`more77.js`). **La fonte è l'Excel** `partiti-palazzo-e-piazza.xlsx`: colonne «Equivalente reale» e «Leader reale» del foglio *Partiti* per il gioco di oggi, foglio *Scenari - partiti e leader* per ciascuno dei 44 scenari storici (partito e leader dell'epoca). `mknomi.py` legge l'Excel e rigenera `more77.js`; per correggere un nome basta modificare la cella e rilanciare `mknomi.py`, poi `build68.py` e `assemble.py`. I valori base di partenza sono in `nomi_reali.py` (scritti a memoria: da ricontrollare). Dalla v82 i leader degli scenari sono stati confrontati con le pagine Wikipedia (en) delle elezioni (infobox) e corretti: Meimarakis (GR2015), Bisky (DE1998), De Martino (IT1976), Nitti (IT1948), Ota (JP2009), Ishihara (JP2012), Pearson (UK2010). Vengono sostituiti anche i cognomi usati da soli (solo quelli di fantasia univoci, parola intera); le sigle no. Gli eventi restano inventati.

## v83 — tema per paese, bandiere, avvisi, «Crea il tuo partito»
- `more82.js`: scegliendo un paese (o uno scenario) l'interfaccia prende **due soli colori sobri** legati al paese (variabili `--pc`/`--sc`, anche in tema scuro) e compare la **bandiera** (SVG incorporati, 18 paesi) nella schermata iniziale, nei pulsanti dei paesi e nella testata di partita.
- Gli avvisi (`.note`) sono più evidenti: fondo colorato, barra laterale, testo più grande.
- **«★ Crea il tuo partito»**: nella schermata iniziale è sotto la scelta del partito (passo 2); in partita è un pulsante pieno nella testata, sempre visibile anche da telefono.
- Nomi reali negli scenari: aggiunti Amaiur/EH Bildu (ES), Green Party (UK1997); «Partito Liberal Democratico» per il Giappone.

## v84 — controllo di leggibilità
- Colori di testo dei titoli ricavati da due variabili sicure per contrasto (`--pt`, `--st`), diverse nel tema chiaro e scuro; etichette sui colori dei partiti (mappa, tessere) con testo bianco o nero a seconda dello sfondo.
- Verificato con uno script Playwright (rapporto di contrasto ≥ 4,5, ≥ 3 per testo grande) su schermata iniziale, scelta partito e tutte le schede di partita, in tema chiaro e scuro, per IT, DE, SE, BE, FI, US: 0 problemi. Non coperti: gli altri 12 paesi, le schermate modali, gli eventi, i menu di fine partita.
- Germania e Belgio hanno ora colori più riconoscibili (rosso/oro e oro/rosso) al posto del grigio.

## v85 — controllo di leggibilità esteso
- Script Playwright di contrasto (≥ 4,5; ≥ 3 per testo grande) su tutti i 18 paesi (telefono, tema chiaro e scuro), IT e US anche a 1280 px, 5 scenari storici (UK1997, IT1948, US2024, JP2012, FR2022), schede di partita, finestre degli eventi aperte durante 3 settimane di gioco e la finestra «Crea il tuo partito».
- Corretto il testo sulle tessere colorate dei partiti (nero puro o bianco, a seconda dello sfondo): Austria e Irlanda erano a 4,4.
- Non coperti: modalità a due giocatori, editor scenari, fine partita, tablet, Safari/iPhone, lettori di schermo.

## v86 — programma elettorale ridisegnato
`more83.js` sostituisce la scheda del programma: contatore «N di 8» con barra, tre passi spiegati, promesse scelte come etichette da togliere con un tocco, sezioni con il numero di scelte che ricordano se sono aperte o chiuse (prima si richiudevano a ogni spunta), righe grandi e cliccabili, cursore visibile solo dopo la spunta, barra fissa in basso con «Presenta il programma». Provato con Playwright (spunta, cursore, rimozione, presentazione, stato delle sezioni) da telefono; non provato su tablet, Safari, lettori di schermo.

## v87 — scelte del programma sempre visibili
Righe scelte con barra laterale spessa, sfondo marcato e etichetta «✓ SCELTA»; nella barra fissa in basso un pannello «Rivedi le tue N scelte» (resta aperto mentre spunti) con il pulsante «Togli ✕» per ogni promessa.

## v88 — scenari sotto il Paese, correzione «Paesi Salvini»
- `more84.js`: scelto un Paese, nel passo 1 compare il riquadro «Paese: oggi e scenari storici» con il Paese e tutti i suoi scenari (Italia: 1948, 1976, 1994, 2008, 2013, 2018, 2022). L'elenco globale resta sotto, come «Scenari storici di altri Paesi». Sette scenari antichi non avevano il campo `base`: ora è ricavato dalla sigla.
- Nomi reali: il cognome di fantasia da solo non viene più sostituito se è preceduto da una parola maiuscola (evita «Paesi Bassi» → «Paesi Salvini»).

## v89 — font del menu, partito personalizzato giocabile
- `more85.js`: tutti i pulsanti della testata usano lo stesso carattere (la classe `.sec` dell'editoriale imponeva il serif ai pulsanti secondari).
- «Crea il tuo partito»: l'opzione «Solo concorrente» era spuntata di default, quindi il partito creato non si poteva scegliere. Ora dalla schermata iniziale è spenta di default: il partito creato compare nel passo 2 e si gioca (provato: crea → chiudi → scegli → inizia → «playing as» il nuovo partito). In partita, dove non si può cambiare partito, resta concorrente. Le righe dei partiti creati vanno a capo invece di uscire dallo schermo.

## v90 — sigla del partito creato
I partiti creati comparivano nelle liste (sondaggi, ecc.) come «U1». Ora hanno una sigla ricavata dalle iniziali del nome (es. «Nuova Rotta» → NR, unica tra i partiti) e il proprio partito è segnato con «· tu» nell'elenco dei sondaggi. Controllato in partita nella scheda Sondaggi; la sigla compare nelle altre liste che usano `lab()` ma non le ho controllate una per una.

## v91 — programma: leggi selezionabili
Bug storico di `pkey()`: per le leggi senza cursore (id `law:ponte`) scambiava l'ultima parte per un valore, quindi la spunta non compariva e ogni tocco aggiungeva un doppione che non si poteva togliere. Corretto in `more85.js`. Verificato con Playwright su tutte le 39 righe del programma (spunta e toglie, contatore coerente) e con una partita di 9 settimane dopo aver presentato il programma.

## v104
- Indipendenza regionale (scheda Partito): dove i partiti regionali pesano almeno il 20% in una regione compare la scheda «Indipendenza regionale». Chi guida un partito regionale chiede il referendum (il governo può negarlo; allora c'è la proclamazione unilaterale, con rischio di arresto e fine partita). Il sostegno stimato dipende dal voto ai partiti regionali, dal malcontento rurale e dalla tensione sociale. Se vince il Sì si scelgono nome, valuta (vecchia, nuova agganciata, nuova libera) e debito (assumi la quota o ripudia) e nasce un nuovo Stato giocabile con PIL, seggi e partiti della regione, fuori da UE, euro e NATO; lo Stato è salvato nel browser. Da capo del governo si può negoziare autonomia, vietare o concedere il referendum; se la regione se ne va il Paese perde popolazione e PIL (effetto economico e politico, la regione non esce però dai calcoli elettorali).

## v103
- Riforme costituzionali autoritarie (scheda Costituzione, da capo del governo): poteri speciali di emergenza, controllo dei media, della magistratura, mandato esteso, messa al bando dei partiti radicali, abolizione della seconda camera, poteri assoluti. Servono maggioranze crescenti (50-67% dei seggi). Un indice di libertà (0-100) sale: favorisce chi governa nelle urne, ma a 50 scattano sanzioni europee e a 70 il declassamento; calano spread, rapporti con USA e UE, sale la tensione sociale.

## v102
- Piazza e potere (scheda Partito): mobilitazioni di quattro livelli (corteo pacifico, sciopero generale, blocchi e occupazioni, rivolta violenta) con una «tensione sociale» 0-100; la violenza ti costa tra i moderati e rafforza i radicali, la rivolta può far cadere il governo, la repressione ti costa credibilità. Da capo del governo, tensione oltre 55 provoca rivolte da gestire (dialogo, ordine pubblico, stato di emergenza).
- Colpi di Stato e autogolpe: si sondano i vertici militari, si prepara, si cerca l'appoggio di una potenza estera e si lancia il colpo. La probabilità dipende da lealtà dei militari, tensione sociale, gradimento del governo, preparativi e appoggio estero ed è mostrata prima. Se fallisce la partita finisce; se riesce il Parlamento è sospeso, le elezioni rinviate, arrivano sanzioni e ogni trimestre c'è il rischio di un controcolpo.

## v101
- Organismi internazionali (scheda Esteri): UE, euro, NATO e OMC. Da capo del governo si avvia l'uscita (2 punti): UE ed euro passano da un referendum calcolato dai gruppi sociali e dal gradimento del governo, NATO e OMC si decidono in Parlamento; ogni uscita ha costi (spread, crescita, rapporti con Washington e Bruxelles, rischio di provocazioni). Si può anche chiedere l'adesione, che può essere respinta se conti o rapporti non sono a posto.
- Direttive europee: la Commissione ne propone una ogni 3-4 mesi circa; va recepita con una legge entro 26 settimane (si apre la bozza dalla scheda) oppure si chiede una deroga; altrimenti infrazione con sanzione. Spese oltre il limite di deficit fanno scattare i rilievi di Bruxelles (penalità su spread e rapporti, non un blocco della legge).

## v100
- Titoli di Stato: nella scheda Bilancio (da capo del governo) si emettono bond di quattro tipi (10 anni, breve termine con rinnovo dopo otto trimestri, per i cittadini, green) per 0,5-3% del PIL. Danno stimolo immediato, aumentano debito e spread; l'asta può fallire in base a rating, deficit e spread. È possibile anche riacquistare titoli.

## v99
- Campagna ricalibrata (peso 3,0): in 12 simulazioni sull'Italia un partito del 7% arriva a circa l'11-12% con una campagna giocata bene, uno del 13% a circa il 23-25%, uno dell'1% a circa il 2%. Non ho testato la formazione del governo dopo il voto, solo i seggi.

## v98
- Settimane più vive: sondaggio aggiornato ogni settimana (con riga «Sondaggio della settimana» nelle notizie), eventi settimanali al posto di quello trimestrale (≈12% a settimana), avvisi sulla legge di bilancio (scade il 31 dicembre, settimane mancanti nel pannello in basso) e sul referendum. Le leggi costituzionali restano a doppia deliberazione a distanza di un trimestre, che coincide con il minimo di tre mesi.

## v97
- Le leggi che danneggiano un gruppo costano al governo più consenso di quanto ne portino quelle che lo aiutano (peso 1,8×). Simulazione (Italia, 10 trimestri): governo che approva leggi dannose −10 punti, governo fermo −6,8, governo attivo −1,3.

## v96
- Leader: profili (età all'elezione, stile, tratti, valori, regione, biografia) per i partiti dei 35 scenari che prima li avevano casuali. Fonte: `ldscen_src.txt` (anni di nascita e profili scritti a mano, da memoria), generato con `mkld.py`. Restano casuali solo i «Indipendenti» di Irlanda.
- Prima di giocare, in «Modifica partiti e simboli → Personalità del leader» si modificano anche età, stile in campagna e regione d'origine.

## v95
- Chi governa guadagna consenso dai gruppi che le sue leggi aiutano (e lo perde da quelli che colpisce): un governo attivo può restare stabile o salire, uno fermo cala di circa 7 punti in 10 trimestri.

## v94
- Turno settimanale: in partita governi una settimana alla volta (13 settimane = 1 trimestre). Il pulsante è «Chiudi la settimana»; il ritmo si cambia a inizio trimestre («Ritmo: settimanale/trimestrale»; i salvataggi vecchi restano trimestrali). Commissione 4 settimane, aula un provvedimento a settimana, decreto da convertire in 9 settimane. Economia, sondaggi, crisi di governo ed elezioni restano trimestrali (si chiudono alla settimana 13).
- Consenso: la campagna ben fatta vale circa +5 punti (prima ~+0,3), l'opposizione attiva circa +5 in 10 trimestri contro −0,3 di chi sta fermo, e chi governa risponde di più della soddisfazione dei gruppi. Il consenso costruito dal giocatore decade più lentamente. Parametri in `window.CONS` (more89.js).

## v93
- Negli altri Paesi non si parla più di «Mezzogiorno» o «Sud» nelle leggi: il testo usa le aree in ritardo del Paese (es. i Länder orientali in Germania). L'Italia resta invariata.
- Disegni di legge a sviluppo: ogni legge si apre in un fascicolo a 5 fasi (Idea, Misure, Clausole, Impatto, Presenta), con previsione di voto e conti prima di presentarla.

## v92 — campagna con effetto reale, dibattito e duello TV interattivi
- **Verifica** (simulazione, 24 campagne con lo stesso seme): prima, non fare nulla in campagna costava −0,06 punti di quota nazionale rispetto a una campagna attiva (comizi + spot): una formalità. Ora i punti accumulati in campagna (comizi, spot, attacchi, dibattiti…) pesano 2,6 volte di più nel voto, per tutti i partiti (`CK()` in `more86.js`, applicato in `computeShares`, solo durante la schermata di campagna): chi non fa nulla perde in media 0,65 punti, chi fa tre comizi a settimana guadagna 0,3.
- **Dibattito TV e duello** (`more86.js`): scelta del tema d'apertura (caldo/favorevole/scomodo), tre domande con posizione + tono (con calore / con i dati / all'attacco con scelta del bersaglio), risposte dei rivali in studio, parole finali (5 frasi che parlano a gruppi diversi, credibili solo se coerenti con la linea), «voto finale del pubblico» con le percentuali di ciascun leader e gli umori che cambiano. Simulato su 20 partite per caso: dibattito ben giocato +1,4 punti, mal giocato −0,6; duello +1,8 / −0,7.

## v105 — Verifica pesi e partite lunghe
- Colpo di Stato: probabilità ora composta da economia (recessione, disoccupazione, deficit), appartenenza a UE/NATO (deterrente), colpi precedenti, legittimità, regime semipresidenziale e preparativi. Nuove azioni: «Epura i vertici» (+lealtà dell'esercito) e «Restituisci il potere» (transizione dalla giunta).
- Secessione: riconoscimento internazionale 0–100 (più basso se unilaterale), che pesa su spread e domanda, blocca l'adesione a UE/NATO sotto 50, veto dello Stato d'origine sull'UE; azione «Campagna diplomatica».
- Annuncio d'uscita da UE/euro: shock immediato di spread e fuga di capitali.
- Correzioni: `S.mil` NaN con moduli che inizializzano `S.unrest` prima; debito mai negativo.
- Prove: 18 Paesi × modalità trimestrale/settimanale × 2 partite (fino a 40 trimestri) con bot che usa tutte le nuove funzioni e controllo di invarianti, nessuna violazione; suite c64 (274), tel (63/0), tdk, tfi, tlaw, tscen79 senza errori. I pesi restano stime mie, non calibrate su dati reali.

## v106 — Campagna più difficile
Il guadagno di una campagna attiva (8 settimane, partito medio ≈13%) era +12/15 punti in facile. Ora, misurato su 24 simulazioni: facile ≈ +7/8, normale ≈ +5/6, difficile ≈ +4; per un partito piccolo (≈7%) +2 / +1,8 / +0,6. La difficoltà scala ora il peso della campagna (0,66/0,58/0,5), in facile i fondi iniziali sono −1, l'IA è un po' più attiva e il coefficiente CPB scende da 2,1 a 1,85. L'azione dall'opposizione non cambia. Stime mie, non calibrate su dati reali.

## v107 — Sezione Leggi riordinata
La scheda Leggi ha due viste: «Da proporre» (6 leggi per volta con «Mostra altre», filtro per tema chiuso di default, legge elettorale in cima) e «In vigore» (leggi approvate raggruppate per tema, con data e livello, «Modifica» a richiesta, e sotto il quadro normativo di partenza). Il quadro di partenza è descrittivo: scritto a mano per IT, DE, FR, ES, UK, US; per gli altri Paesi è un elenco generale, non specifico. Non è collegato alle meccaniche di gioco.

## v108 — Filtri per le leggi
Nella scheda Leggi, «Filtri» combina: tema; gruppo che la legge favorisce; gruppo che non deve penalizzare; effetto sui conti (costa, risparmia, aumenta le entrate, neutro); esito previsto del voto; solo decretabili. Ordinamento per vicinanza al programma, costo, entrate, beneficio al gruppo scelto o nome. Valgono sia per «Da proporre» sia per «In vigore». Gli effetti sono quelli base della legge, prima di livelli ed emendamenti.

## v109 — Leggi dell'opposizione
La scheda Leggi di opposizione e alleati usa lo stesso schema del governo: «Proposte/Da proporre» (6 per volta) e «In vigore» (leggi approvate per tema con data e quadro di partenza), con tutti i filtri e gli ordinamenti. Il filtro sul voto usa la previsione dell'opposizione.

## v110 — Aula, Capo dello Stato per tutti, elenco leggi, campagna
- **Aula:** nuova scheda con emiciclo, maggioranza, ordine del giorno con previsione di voto per partito, voto del proprio gruppo (sì/astensione/no, contro la linea del partito costa credibilità), «Porta al voto adesso» (1 capitale) e registro degli ultimi voti. Per governo e opposizione.
- **Capo dello Stato:** scheda per tutti i Paesi (titolo, poteri, rigore nel rinvio delle leggi, scadenze). Le meccaniche specifiche (consultazioni, semestre bianco, elezione del Presidente) restano solo dell'Italia. Le descrizioni dei poteri sono scritte a mano.
- **Leggi:** elenco a righe per nome; un clic apre tutti i dettagli (effetti, costi, previsione di voto, fascicolo). Vale per Da proporre, In vigore, opposizione e legge elettorale.
- **Campagna:** pesi per difficoltà ridotti ancora (0,55/0,48/0,42). Partito medio, 8 settimane: facile ≈ +5,7, normale ≈ +4,0 punti.

## v111 — Leggi già in vigore in ogni Paese e scenario
Ogni Paese (18) e ogni scenario storico (35) parte con le proprie leggi in vigore, scelte in base all'anno (da 3 a 15 per partita; es. l'ACA americana solo dal 2010, la Fornero italiana solo dal 2012, il salario minimo britannico dal 1999). Compaiono in «In vigore» con data e anno di entrata in vigore. Ognuna ha una controparte «Abrogare: …» tra le leggi da proporre: passa dal Parlamento come tutte le altre, ha costi/gettito ed effetti sui gruppi, e quando passa la norma esce dall'elenco. Anche i governi guidati dall'IA possono abrogarle.
Limiti: i dati sono scritti da me a memoria (non controllati su fonti), gli effetti di abrogazione sono stime; le norme in vigore non producono effetti continui (i conti di partenza le includono già), pesano solo se abrogate.

## v112 — Gestione economica dello Stato
- **Scheda «Conti»:** conto economico completo (entrate per imposta, uscite per voce, leggi in vigore, misure temporanee, interessi), saldo, saldo primario, debito, spread; proiezione del debito a 5 anni e manovra strutturale necessaria a stabilizzarlo. Visibile anche all'opposizione.
- **Leggi con copertura:** ogni legge che costa si finanzia col deficit, con tagli a una voce di spesa o con nuove imposte (quota 50% o 100%). Si vede il deficit residuo e i gruppi colpiti; a legge approvata la copertura entra nei conti (e viene annullata se il decreto decade). I partiti rispondono: i fiscalmente rigorosi puniscono le leggi scoperte, destra e sinistra le coperture opposte.
- **Interventi nei conti (2 capitale):** revisione della spesa per voce (3 passaggi, risparmio decrescente), piano anti-evasione (evasione da 18% a minimo 8%, in passi), privatizzazioni (+2% PIL di incassi, −0,06% di dividendi l'anno).
- **Curva di Laffer:** aliquote oltre il +5% del livello di partenza perdono gettito in modo più che proporzionale; tagli forti ne recuperano un poco.
- **Servizi:** tagli o spese stabili alle voci spostano lentamente la soddisfazione dei gruppi interessati.
Limiti: i coefficienti sono stime mie, non calibrate; il debito non ha ancora una struttura per scadenze oltre alle emissioni già presenti; non ci sono ancora imposte per aliquota (IRPEF a scaglioni, IVA a più aliquote) ma solo per grandi voci.

## v113 — Imposte dettagliate
Nella scheda «Conti»: scaglioni dell'imposta sul reddito (aliquote e soglie, aggiunta/rimozione, aliquota unica), IVA ordinaria e ridotta, imposta sui profitti, per 18 Paesi. Si vedono gettito, gruppi colpiti, quanto paga un reddito basso/mediano/alto/altissimo e il voto previsto; la riforma passa in Parlamento (2 capitale, una all'anno). Il gettito considera la reazione dell'imponibile alle aliquote. Struttura semplificata (senza detrazioni, contributi, addizionali); negli scenari storici si usa quella di oggi, non quella dell'epoca.

## v114 — Controllo di leggi in vigore, poteri e imposte
Corretti, con controllo parziale su Wikipedia e ricerche sul web: scala mobile (fino al 1992), uscita dal nucleare tedesca (dal 2002), salario minimo USA (dal 1938), TCJA (reso permanente), pensioni francesi (avanzamento sospeso), AOW olandese, aborto in Polonia (2021), sanità polacca, tassa sul carbonio canadese (abolita nel 2025), limite ai due figli britannico (abolito nel 2026), disoccupazione belga (limitata dal 2026, con la nuova norma), Finlandia (assegno di base al posto dell'esperimento di reddito di base), pensioni danesi, cittadinanza greca, salario minimo spagnolo; poteri del re olandese; scaglioni greci 2026.
Non tutte le voci sono state controllate su una fonte: restano a memoria in particolare molte di Spagna, Regno Unito, Irlanda, Danimarca, Svezia, Belgio e diverse descrizioni dei poteri e degli scaglioni.

## v115 — Interfaccia più semplice
Le schede sono raccolte in cinque gruppi (Oggi, Parlamento, Economia, Politica, Archivio) con le sezioni sotto. «Da fare ora» vale anche per l'opposizione. Alla prima partita compare «Primi passi». Provato con Chromium a 390 px: nessuno sbordo orizzontale; non provato su Safari.

## v116 — Realismo dei conti
- **Errore corretto:** diversi Paesi partivano con un deficit sbagliato (USA 15%, Finlandia 14,7%, Regno Unito 2010 3,4%). Ora il deficit iniziale segue valori storici arrotondati (inseriti a memoria, non ricontrollati su una banca dati).
- In recessione le entrate calano e il deficit sale.
- «Storia economica» (opzione attiva di serie): crisi del 2008-09, debito europeo 2011-13, pandemia 2020, inflazione 2022 alla loro data.
- Confronto su 9 scenari con governo controllato dal computer: andamenti vicini al vero per Stati Uniti 2008, Spagna 2011, Grecia 2012, Italia 2008 e Regno Unito 2010; meno per Irlanda (debito troppo alto), Germania 2005 (la disoccupazione non cala) e Italia 2018 (deficit troppo basso dopo la pandemia).

## v117 — Sfide storiche
Sei sfide (Londra 2010, Parigi 2012, Madrid 2011, Dublino 2011, Washington 2008, Atene 2012): vinci le elezioni, governa e raggiungi tre obiettivi in quattro anni. Nell'area euro, con spread altissimo il costo medio del debito smette di salire (fondo salva-Stati). Provato l'avvio e la sconfitta di tutte e sei con un giocatore automatico; che ogni sfida sia davvero vincibile non è verificato.

## v118 — Seconda passata di controllo
Controllati con ricerche sul web: poteri dei presidenti di Austria, Portogallo e Grecia, pensioni danesi e indicizzazione spagnola. Wikipedia rifiuta le richieste automatiche, quindi restano non controllate diverse leggi (soprattutto Regno Unito, Irlanda, Svezia, Belgio), i poteri dei sovrani e la maggior parte degli scaglioni.

## v119 — Aspetto più vivace
Sfondo caldo, testata colorata con i colori del Paese, riquadri arrotondati con accento di colore, schede principali con icona, schermata iniziale a colori. Controllato con Chromium a 390 e 1100 px, chiaro e scuro (scuro solo su telefono); non provato su Safari.

## v120 — Moneta e banca centrale
Scheda Economia → Moneta per i Paesi con moneta propria: tasso, governatore, obiettivo d'inflazione, indipendenza, cambio (libero, controllato, fisso), riserve, controlli sui capitali, acquisto di titoli, stampa di moneta. **Corretto:** uscendo dall'euro il gioco continuava a trattare il Paese come se fosse dentro. I coefficienti sono stime, non calibrati su dati storici.

## v121 — Promesse in vista
In Oggi c'è il riquadro «Le tue promesse»: stato di ognuna, pulsante per andare dove si realizza, e punti di voto che il conto varrebbe oggi o mantenendole tutte. A fine legislatura il messaggio elenca cosa è stato mantenuto.

## v122 — Il regime
Dopo un colpo di Stato o con i poteri assoluti compare in Oggi il riquadro «Il regime»: controllo, resistenza, fedeltà dei vertici, paura e rancore. Le azioni (partito unico, polizia politica, censura, scuole di partito, arresti, propaganda, sussidi, nemico esterno, privilegi, amnistia, allentamento, ritorno al voto) decidono se il regime crolla per rivolta, cade per congiura, si consolida in Stato totalitario o torna alla democrazia. Provato con giocatori automatici su 20 partite per strategia: senza fare nulla o solo reprimendo il regime cade, con una gestione attenta si consolida.

## v123 — Svizzera
- Nuovo Paese: Consiglio nazionale (200 seggi), 7 aree cantonali, partiti e leader di fantasia, franco svizzero, fuori da UE, euro e NATO.
- Consiglio federale con i quattro partiti maggiori (ripartizione 2-2-2-1), senza sfiducia né voto anticipato.
- Referendum contro le leggi contestate e iniziative popolari, con campagna per il sì o per il no.
- Barra inferiore più compatta sui telefoni.

Limiti: i dati sono stati verificati nella v134; il Consiglio degli Stati, la presidenza a rotazione, la doppia maggioranza dei Cantoni e le città non sono simulati; se il tuo partito è in Consiglio federale, nel gioco guidi tu il governo.

## v124 — Forma dello Stato e correzioni da prova estesa
- Riforme per ogni forma: monarchia o repubblica (anche restaurazione), parlamentare, premierato, semipresidenziale, presidenziale, direttoriale, democrazia diretta, Stato unitario, regionale, federale o confederazione.
- Regimi: giunta militare, partito unico socialista o nazionalista, monarchia assoluta, teocrazia, tecnocrazia.
- Campagna per il referendum di uscita da un organismo internazionale.
- Corretto un blocco del gioco in modalità settimanale quando partiva un referendum abrogativo.
- Corretti: grafici vuoti nella scheda Moneta, «undefined» nello scioglimento del Sejm, «NaN» negli Stati contesi, errore nella festa di partito negli scenari storici, copia negli appunti, tabelle e fasi delle leggi troppo larghe sui telefoni, monarchie non riconosciute (Belgio, Svezia, Danimarca, Giappone, Canada).

Limiti: gli effetti di forme di Stato e regimi sono stime di gioco, non calibrate su dati reali.

## v125
- Corretto un errore nelle «Occasioni della settimana» della campagna quando il rivale citato non esiste più.

## v126
- Scheda Costituzione: le riforme sono un elenco per nome, raggruppato, che si apre al tocco.
- Intestazione su una riga sui telefoni; corretti il conteggio dei Paesi giocati e il testo sui gruppi sociali.

## v127
- Intestazione sui telefoni: pulsanti leggibili anche con il menu «Altro» aperto.

## v128 — equilibrio
- Ogni iniziativa (media, parti sociali, vertici, mosse di opposizione) si fa una volta a trimestre; ripetuta spesso rende meno.
- Le leggi popolari saturano, quelle che colpiscono pesano di più; governare logora.
- Deficit molto più alto di quello trovato: rendimenti su e gradimento giù.
- Campagna: più hai già guadagnato, meno rende la mossa successiva.
- Campagna social del governo: rischio ragionevole, non più sempre in perdita.
- Misurato con giocatori automatici: non sostituisce la prova di una persona.

## v129
- Penalità sul deficit ammorbidita: spendere senza freni costa ancora, ma meno di prima.

## v130 — Equilibrio rifatto, tempo e riscontri
Errore corretto: l'equilibrio delle versioni 128 e 129 era stato misurato con partite a trimestri, mentre il gioco normale va a settimane e dà circa il triplo delle azioni.
- Una regola sola per il consenso: più sei cresciuto nella legislatura, meno rende la mossa successiva; le perdite contano per intero. Il margine è nella scheda Elettorato.
- Dopo il voto i sondaggi ripartono dal risultato vero.
- Si può perdere: lo sfidante interno cresce se i sondaggi calano, se il partito è diviso o se resti a lungo fuori dal governo; due elezioni senza seggi chiudono la partita (tre per chi non è mai entrato).
- «Avanza» salta le settimane vuote; dopo ogni mossa un avviso dice che cosa è cambiato; Agenda e «Da fare ora» mostrano tutte le scadenze.
- Eventi filtrati per Paese, organismi internazionali e città; la multa europea ora ha effetto; capitale politico conservato a fine trimestre.
- Corretti: schermo fermo a fine trimestre, mappa della notte elettorale negli Stati Uniti e in Canada, cause sbagliate nel riepilogo, seggi e tasso della Svizzera.

### Giocatori automatici
`node bots/gioca.js index.html LEG=2 SEEDS=2 DIFF=easy,norm,hard ST=inerte,competente,spendaccione,impopolare,ripetitivo,opportunista CS=IT,DE,UK SZ=grande,piccolo` gioca partite intere a settimane e risponde a tutte le finestre. `bots/misura-*.txt` contiene le misure; la valutazione completa è in `VALUTAZIONE.md`.

## v131 — Capire e riprovare
- Risultati: il tuo risultato in cima e «Perché è andata così», con i gruppi guadagnati e persi, la causa e un consiglio.
- Fine carriera: elezione per elezione con la causa, momenti decisivi con la causa vera, e tre modi di ripartire (stesso partito, l'avversario, altra difficoltà).
- Leggi: ricerca per parola, tre proposte «Da valutare adesso», costo o minori entrate sempre indicati, forza dell'effetto con le frecce, presentazione in tre tocchi. Il testo si modifica ancora dal fascicolo.
- Campagna: riquadro «Da decidere» e avviso se chiudi la prima settimana senza liste, stile, slogan o programma.
- Referendum: sondaggio con affluenza e stima dell'effetto di ogni posizione. Eventi: dopo la scelta si vede che cosa è cambiato.
- La legge sull'IVA si riflette nella scheda Imposte.

## v132 — Campagna più lunga del primo comizio
- Un comizio in Lombardia dava 14 punti nella regione e quasi 3 nel Paese: le prime mosse esaurivano la campagna. Ora ogni mossa rende circa un terzo e contano tutte le settimane; i partiti piccoli hanno un rendimento maggiore.
- L'anteprima dei comizi e del porta a porta indica i punti stimati nella regione (prima un numero senza unità).
- Salvataggi: i file esportati da un riquadro si importano anche dall'altro (prima venivano rifiutati) e un file sbagliato dà sempre un messaggio.
- Prove nuove in `bots/`: `campagna.js` (curva della campagna), `prova-file.js` (esporta, importa, file rovinati, gioco senza rete), `prova-pulsanti.js` (carriera, segretario e sfida storica cliccando i pulsanti veri).

Punti guadagnati in campagna da un partito grande (`node bots/campagna.js`, 4 Paesi, 2 partite ciascuno):

| | sceglie bene | a caso | sempre lo stesso comizio | niente |
|---|---|---|---|---|
| Facile | +7,9 | +3,1 | −1,6 | −3,4 |
| Normale | +5,2 | +1,3 | −1,9 | −3,1 |
| Difficile | +4,0 | −0,3 | −3,9 | −5,0 |

Tra un'esecuzione e l'altra i valori cambiano di circa un punto.

## v133
- La stima dei punti di comizi e porta a porta è calcolata sul modello di voto (nella 132 indicava meno della metà del vero).
- Misure su sei legislature in `bots/misura-v132-6legislature.txt` e riassunto in `VALUTAZIONE.md`.

## v134 — Opposizione, schede unite, inizio più corto, dati della Svizzera
**Opposizione**
- Se resti fuori dal governo la direzione ti chiede un impegno: tornare al governo, crescere o ricostruire. Mantenerlo rafforza unità e leadership; mancarlo porta al congresso, e al secondo impegno mancato di fila non puoi più offrire la vicesegreteria. L'impegno resta visibile in Partito, nella scheda dell'opposizione e in «Da fare ora».
- L'obiettivo tiene conto delle ultime tre elezioni: non basta scendere piano per salvarsi.
- Una sola mozione di sfiducia, una volta a trimestre, con il conteggio dei voti e la probabilità prima di presentarla.

**Schede unite**
- «Dati» raccoglie Statistiche, Storia ed Elettorato (Voto, Gruppi, Governo, Storia). Le azioni dell'opposizione stanno in «La tua opposizione». Copie ed esportazione stanno in «Salvataggi e file»; le vecchie copie passano nel nuovo elenco.

**Schermata iniziale**
- Prima Paese, partito, modalità e difficoltà; scenari, città, sfide, traguardi e salvataggi si aprono quando servono. Su un telefono da 390 punti, con Paese e partito scelti, passa da 5.230 a 2.371 punti di altezza.

**Svizzera**
- Aggiornati su fonti: PIL, crescita, disoccupazione, inflazione, tasso della BNS, debito, sanità, istruzione, spesa totale, imposta sulle imprese, salario mediano, carceri. Conti in franchi (prima compariva l'euro).
- Leggi in vigore da 7 a 23, tra cui tredicesima AVS, legge sul clima, imposta minima del 15%, abitazioni secondarie. Restano una stima: scaglioni sul reddito (Confederazione, Cantoni e Comuni insieme), divisione tra pensioni e welfare, entrate per tipo di imposta, posizioni ed effetti delle leggi.
- La scheda delle istituzioni non dice più che la seconda camera è «Abolita».

**Correzioni in tutti i Paesi**
- Fuori dall'Italia non si propongono più IRAP, IMU, TFR, ISEE e CSM; le leggi su mare e isole non compaiono nei Paesi senza coste, quelle sull'Unione europea nei Paesi che non ne fanno parte.
- Con il testo più grande le finestre lunghe uscivano dallo schermo e il titolo non si poteva raggiungere.
- Nei dettagli di una legge si legge quanta unità costa al tuo partito, prima di presentarla. Se la approvi contro la sua linea il partito può arrivare a sfiduciarti: prima non c'era alcun avviso.
- Misure in `bots/misura-v134-opposizione.txt`.

## v135 — Personalità che contano e carta d'identità del partito
**Leader** (`more121.js`)
- Misurati uno per uno tratti, stili e temi: lo stakanovista non aveva alcun effetto (il punto in più veniva cancellato a fine trimestre), oratore, competente, mediatore, navigatore, fedele e intransigente erano quasi impercettibili. Ora ogni tratto ha un effetto visibile e la descrizione riporta il numero vero.
- Lo stile del tuo leader conta: dialogante e combattivo nelle trattative e negli attacchi, populista e tecnocrate in campagna. Prima valeva solo per gli altri partiti.
- Temi: se il Paese parla dei temi del leader il partito guadagna voti; una legge su quei temi dà unità e credibilità. Legalità, Europa, sovranità, famiglia e libertà ora pesano sulle leggi.
- I leader nuovi hanno uno stile coerente con i tratti; corretti due leader che si contraddicevano.

**Parlamentari**
- La fedeltà del gruppo cambia il numero dei ribelli (prima decideva solo chi si ribellava). I tre incarichi hanno effetti diversi e si scelgono.

**Partito**
- Radicamento, credibilità, chi paga, chi decide: per il tuo partito nella scheda Partito, per gli altri in Rapporti. Tutto spiegato nella Guida.

**Correzione**: una vicenda su un ministro poteva bloccarsi se il governo era appena caduto.

Prove: `node bots/prova-personalita.js` (effetti esatti), `node bots/personalita.js` (simulazione), misure in `bots/misura-v135-personalita.txt`.

## v136 — Chi governa male rischia il posto
- **Ultimatum** (`more122.js`): se governi e i sondaggi restano molto sotto l'ultimo voto, o il gradimento crolla, la direzione chiede conto. Puoi promettere risultati entro un anno (basta raggiungere uno dei due obiettivi), cambiare tre ministri o tirare dritto. Soglie nella scheda Partito, diverse per difficoltà. Non vale per i presidenti eletti e per i governi collegiali.
- **Resa dei conti**: se alle elezioni perdi il governo e molti voti, scegli tra congresso, cambio di linea con un obiettivo scritto, difesa di te stesso o dimissioni.
- La probabilità di vincere un congresso ora si legge prima di accettarlo.
- Prove: `node bots/prova-regole.js`; misure in `bots/misura-v136-governo.txt`.

## v137 — Opposizione più viva
- **Vicende dell’opposizione** (`more123.js`): 14 storie a più tappe che capitano solo a chi non governa. Un dossier anonimo, parlamentari che vogliono cambiare partito, una piazza che degenera, un patto segreto con un alleato del governo, un referendum, una regione da strappare, il governo ombra, un arresto in casa, un’emergenza nazionale, un editore, un’alleanza, una corrente ribelle, una notte in aula, soldi dall’estero. La storia ricorda le scelte, dopo ogni decisione si leggono gli effetti e la vicenda aperta resta in Oggi → Azioni.
- Alcune scelte spostano seggi, regioni, partiti o fanno partire un referendum.
- Corretto l’evento «Un deputato della maggioranza bussa alla porta»: prometteva un voto in più, ma il seggio non si spostava.
- Prove: `bots/prova-regole.js` preme ogni scelta di ogni tappa; `bots/conta-eventi.js` conta eventi e ripetizioni; misure in `bots/misura-v137-opposizione.txt`.

## v138 — Persone vere, e perdere non è la fine
- **Le persone intorno a te** (`more124.js`): nella scheda Partito fino a dieci figure con carattere (sette tipi), ambizione, statura e rapporto con te. Si può parlare, promettere un incarico (va mantenuto entro un anno), affidarne uno, indicare un erede, mettere alle strette, allontanare. Chi trama fino in fondo diventa il tuo sfidante; chi ti è fedele pesa in un congresso. Dieci scene nate dai caratteri.
- **Perdere il partito non chiude la partita** (`more125.js`): puoi restare in minoranza e preparare il congresso successivo mentre il partito lo guida il computer, fondare un nuovo partito con chi ti segue, continuare nei panni di chi ti succede, oppure chiudere. L’erede può ricevere il testimone quando vuoi tu.
- Punteggio: perdere la guida −150, riprendersela +250, fondare un partito +50. Tre traguardi nuovi.
- Il gioco finisce da solo soltanto se il partito resta senza seggi per 2-3 elezioni di fila, o con un colpo di Stato o una secessione falliti.
- Prove: `node bots/prova-sconfitta.js` (ogni strada in otto Paesi), `node bots/prova-regole.js`; i bot accettano `INIZIO=min|new|succ`; misure in `bots/misura-v138-persone.txt`.

## v139 — Avversari con un piano, informazione e notizie false
- **I piani degli altri leader** (`more126.js`, Politica → Rapporti): fino a tre leader alla volta lavorano a uno di sette obiettivi (far cadere il governo, portarti via un alleato, prendersi i tuoi elettori, rovinare la tua immagine, prendere il tuo posto all’opposizione, isolarti, contare di più in maggioranza). Lo stile del leader orienta la scelta. Prima arrivano indizi vaghi, poi chiari; si può indagare, fare la contromossa o rivelare tutto. Presto il piano salta, tardi rallenta soltanto.
- **Informazione e notizie false** (`more127.js`, Politica → Media): quattordici voci, vere o false. Un indizio orienta ma può sbagliare; verificare costa un’azione. Smentire una cosa vera può ritorcersi contro. Si può cercare la fonte e farne il nome. Per attaccare: documenti veri, mezze verità, notizie inventate, profili falsi, con il rischio di essere scoperti scritto in chiaro. Le bugie peggiorano un clima comune in cui valgono meno anche le tue smentite.
- Ogni scandalo pesa più del precedente e, se governi, abbassa il gradimento. Sotto 25 di credibilità un partito perde voti ogni trimestre (vale per tutti).
- Corretto: i partiti nati da una scissione avevano nomi e leader italiani in ogni Paese; due avvisi identici di fila ora diventano uno.
- Prove: `node bots/prova-regole.js`; i bot accettano `SPORCO=1` (chi mente sempre); misure in `bots/misura-v139-piani-informazione.txt`.

## v140 — Rifiniture
- Persone: nei partiti piccolissimi due figure potevano avere lo stesso nome, o quello del leader (circa 1 lista su 100). Corretto, con una prova sui tre partiti più piccoli di ogni Paese.
- `bots/prova-pulsanti.js` non scambia più per blocco una trattativa di governo lunga.

## v141 — Schermate più leggere
- `more128.js`: Oggi, Partito, Rapporti, Media, Esteri, Costituzione e Dati mostrano prima le decisioni, poi un elenco di voci. Ogni riga ha un riassunto con i dati del momento e si apre al tocco; quelle con un avviso («Attenzione», «Da seguire») salgono in cima. Le voci aperte restano aperte.
- Rapporti: la scheda delle trattative si apre sotto il nome del partito, non in fondo alla pagina. Il gruppo parlamentare mostra cinque nomi, gli altri a richiesta.
- «Da fare ora»: prima le cose urgenti, e la manovra compare una volta sola.
- Nulla è stato tolto: su 160 schermate di otto Paesi i pulsanti erano 3.772 e sono 3.764; gli otto in meno sono il doppione della manovra.
- Prove: `node bots/prova-schermate.js` (telefono, iPad e Mac, 11 Paesi).

## v142 — Campagna viva e difficile davvero difficile
- `more126.js`, `more127.js`: piani dei leader e voci continuano in campagna, con il ritmo delle settimane e il costo in azioni. Quattro obiettivi nuovi solo per la campagna: assalto a una regione, voto sprecato, trappola nel dibattito, patto a due.
- `more129.js`: nove colpi di scena nelle ultime tre settimane (chi si ritira, la telefonata segreta, i conti del programma, i pirati informatici…). L'accordo segreto conta davvero nelle consultazioni, e tradirlo si paga. Riquadro «Da tenere d'occhio» nella scheda Azioni.
- Avversari: prima tutti facevano comizio nella stessa regione ogni settimana; ora si dividono il territorio. In difficile seguono le tue regioni e i tuoi gruppi, attaccano chi è in testa e scelgono i piani sui tuoi punti deboli.
- Difficile senza trucchi: in campagna le mosse del giocatore valgono quanto in normale (prima valevano meno). Cambiano solo gli avversari.
- `more130.js`: chi vuole il tuo posto si muove ogni pochi mesi e lo si vede nella scheda Partito. Dare spazio o isolare la stessa persona rende ogni volta meno (10, 7, 4, 2). Da 30 di forza puoi chiamare tu il congresso, con la probabilità scritta. Dopo un voto andato male chiede subito il congresso: da 40 di forza in difficile, da 55 in normale, mai in facile.
- Scheda Programma a elenco: da 9,1 schermi di telefono a 1.
- Corretto: nei partiti piccoli una figura poteva avere lo stesso nome del leader (trovato in Irlanda).
- Prove: `node bots/prova-regole.js` (48 regole), `node bots/campagna.js [SZ=grande|opposizione|piccolo]`; misure in `bots/misura-v142-campagna-difficile.txt`.

## v143 — Imparare giocando
- `more131.js`: la prima volta che apri una finestra o una scheda nuova compaiono due righe che la spiegano, poi non tornano più (vale per tutte le partite sul dispositivo). 21 finestre, 12 schede di gioco, 7 schede di campagna. Con i consigli della guida spenti non compaiono.
- La Guida è un indice: sei gruppi e 32 voci da aprire al tocco. In fondo, «Rivedi le spiegazioni della prima volta».
- Prove: `node bots/prova-regole.js` (52 regole; `PARTE=1` e `PARTE=2` girano insieme).

## v144 — Le novità anche da segretario, in carriera e in città
- `more132.js`: chi gioca da segretario (o in carriera, dopo le primarie) non chiude più la partita con una sfiducia, un congresso perso o le dimissioni. Si può restare in minoranza, fondare un partito o continuare nei panni di chi arriva; la segreteria si ferma e riparte di conseguenza.
- Piani degli altri leader, voci e notizie false, persone del partito e sfidante interno arrivano anche in queste modalità. In città arrivano le voci adatte a chi amministra, non i piani. Nelle sfide storiche c'era già tutto dalla v139.
- Congresso ordinario del segretario: contava troppo il caso (chi guidava bene perdeva circa una volta su tre). Ora conta come hai guidato il partito, e la probabilità è scritta sui pulsanti.
- Guida: tolta la frase superata su quando finisce la carriera. Scheda Partito del segretario: le regioni stanno in una riga da aprire.
- Prove: `node bots/prova-sconfitta.js MODO=seg`, `node bots/gioca.js MODO=seg`.

## v148 — Il segretario del partito che crei
- `more138.js`: nel modulo «Crea il tuo partito» i campi hanno un'etichetta («Nome del partito», «Nome del segretario») e il pulsante «Proponi un nome». Se manca qualcosa l'avviso sta sotto il campo e quello che hai scritto resta: prima il modulo si svuotava tutto.
- Il partito creato dal menu è già scelto e sta in cima alla lista. Tolta dal menu la spunta «Anche nelle prossime partite»: spegnerla faceva sparire il partito all'inizio della partita.
- Chi perde il partito e ne fonda un altro durante la partita sceglie anche il segretario (`more125.js`).
- Carriera: si può scrivere il proprio nome, che diventa quello del segretario dopo le primarie; un partito creato da chi gioca resta anche nella fase nazionale (prima si passava a un altro). Vinte le primarie da segretario, il partito è davvero guidato da chi gioca: prima restava il vecchio leader.
- Nomi reali: i nomi scritti a mano non vengono mai sostituiti, nemmeno se somigliano a uno di fantasia. Corretto un difetto della v147: nelle caselle «Modifica i partiti esistenti» restavano i nomi di fantasia.
- Prove: `NODE_PATH=$(npm root -g) node bots/prova-crea.js [CS=IT,GR]` (tocca il modulo come su un telefono); `bots/prova-nomi.js` ora legge anche le caselle.

## v147 — Il voto del tuo gruppo, la scelta del premier, i nomi reali che restano
- `more136.js`: prima di ogni voto in aula si sceglie tra sì, astensione e no. Vale per le leggi del proprio governo, la conversione dei decreti, le riforme costituzionali, le proprie proposte dall'opposizione, i testi del governo altrui e la legge elettorale. Per ogni scelta la finestra dice se il testo passa e che cosa costa (unità, credibilità, rapporti, alleati, gruppi sociali). Votare contro la linea del partito divide il gruppo.
- Novità: gli altri partiti portano in aula proposte loro (`S.obill`), che si votano il trimestre dopo e possono diventare legge anche contro il governo. Dalla scheda Aula si decide in anticipo e si sceglie quando essere avvisati: sempre, solo se cambia l'esito, mai.
- Non si chiede il voto su fiducia e bilancio: lì il gruppo di chi governa vota sì.
- `more137.js`: fatta la maggioranza si sceglie il capo del governo (sé stessi, un altro del partito, il leader di un alleato, un esterno, la staffetta), con le regole di 17 Paesi (`RU`). Il nome si può decidere già nelle trattative e sposta gli alleati. A governo avviato si cambia dalla Panoramica. Chi è invitato può chiedere un altro nome o la guida per sé. Anche i partiti del computer a volte indicano chi non è leader. Niente scelta negli Stati Uniti, in Svizzera, nelle città e dove il premier è eletto direttamente: il gioco spiega perché.
- Nomi reali: `more77.js` non lavora più solo sulla schermata principale. Un osservatore (`MutationObserver`) passa su tutto ciò che appare, anche avvisi e testate in maiuscolo; le sigle si traducono in `lab()` con `REALAB(p)`. Chi succede a un leader viene da un elenco fisso (`BENCH137`), quindi ha anche lui una persona vera. Le partite salvate prima si aggiornano da sole.
- Excel: nuova colonna «Sigla reale», nuovo foglio «Altri esponenti» (chi può succedere al leader), Svizzera aggiunta, leader di oggi ricontrollati a dicembre 2026. Spariti gli «analogo»: in Grecia TS è ELAS di Tsipras e SY è SYRIZA. I dati si cambiano in `nomi_reali.py` e `mkxlsx.py`.
- Restano inventati ministri, presidenti di Regione, figure minori del partito ed eventi. Gli esponenti dell'elenco sono ipotesi di gioco, scritti in parte a memoria.
- Corretto: 16 leader e 8 partiti di fantasia, quasi tutti negli scenari, avevano lo stesso nome dei veri (ora `mkxlsx.py` lo segnala); «rapporto ostili» nelle trattative.
- Prove: `NODE_PATH=$(npm root -g) node bots/prova-nomi.js index.html [CS=IT,GR] [Q=3]` (63 Paesi e scenari: nessun nome o sigla di fantasia deve restare sullo schermo), `node bots/prova-regole.js DA=13`; misure in `bots/misura-v147-voto-premier.txt`.

## v146 — Le monete vere
- `more135.js`: ogni partita usa la moneta del suo Paese e del suo tempo. Italia 1948, 1976 e 1994 in lire, Germania 1998 in marchi. PIL dell'epoca: 7.500, 187.000 e 1.776.000 miliardi di lire; 3.950 miliardi di marchi. Assegni, multe, soglie e fondi dei partiti sono riportati al valore di allora: un importo che oggi è di 100 euro vale 2.500, 15.000 e 100.000 lire, e 110 marchi.
- 1° gennaio 1999: nasce l'euro. La Germania entra da sola; l'Italia solo con il deficit fino al 3,2% del PIL (altrimenti riprova un anno dopo), e se governa chi gioca sceglie se entrare o tenere la lira. Nel 2002 tutte le cifre passano in euro al cambio vero (1.936,27 lire; 1,95583 marchi). Prima del 1999 i tassi li decide la Banca d'Italia o la Bundesbank, non la BCE.
- Stesso difetto nei Paesi che l'euro non ce l'hanno: gli importi in euro erano scritti con il simbolo locale («600 ¥ al mese», contanti limitati a «1000 ¥»). Ora yen, corone, złoty hanno cifre vere.
- Corretti: in dieci Paesi salari, affitti e fumatori erano copiati dalla Germania o dal Regno Unito. Il salario minimo valeva il 9545% di uno stipendio medio in Belgio, il 5227% in Giappone, il 659% in Svezia; ora tra il 50 e il 71% in tutti e dieci. Negli scenari storici le nuove carceri erano divise due volte per il PIL. Uscire dall'euro faceva uscire anche dall'Unione.
- Come funziona: i calcoli restano in «euro di oggi»; la conversione avviene in un solo punto, dove il testo va sullo schermo (`MON135.tx`). Nei testi nuovi si scrive sempre l'unità in euro («3 milioni di euro», «10 centesimi»): la moneta giusta la mette il gioco. «N mld» senza unità vuol dire già moneta locale.
- Uscita dall'euro, ingresso e scissioni seguono la stessa regola. Le partite salvate si aggiornano da sole.
- Prove: `node bots/prova-monete.js [CS=IT1948,JP]` (apre schermate, leggi, fascicoli, finestre e campagne in 12 Paesi e scenari e segnala ogni importo nella moneta sbagliata), `node bots/prova-regole.js DA=12`; misure in `bots/misura-v146-monete.txt`.

## v145 — Più realismo all'estero
- `more133.js`: la seconda camera vota davvero in Svizzera (Consiglio degli Stati, 46), nei Paesi Bassi (Eerste Kamer, 75) e in Giappone (Camera dei consiglieri, 248), e si rinnova alle date giuste. In Giappone la Camera può superare un no con i due terzi. Il bilancio non si blocca. Negli altri Paesi il gioco non dice più che la seconda camera è «abolita»: spiega che cosa fa.
- Svizzera: i partiti di governo votano ciascuno secondo le proprie idee; riforme costituzionali e iniziative chiedono popolo e Cantoni (12 voti su 23); la presidenza gira ogni anno, con tre temi tra cui scegliere; otto proposte di legge proprie (prima nessuna).
- Riforme costituzionali: in Svizzera e Irlanda costavano capitale e non succedeva nulla; in Danimarca, Finlandia, Belgio, Svezia e Austria il testo spiegava una procedura diversa da quella applicata. Ora ogni Paese ha la sua.
- `more134.js`: 847 leggi già in vigore nei 19 Paesi (e negli scenari storici, con l'anno giusto). Quello che esiste non si propone più come nuovo; se si può solo rafforzare cambia nome; dopo l'abrogazione torna proponibile. Abrogare è più difficile, e i pilastri reggono. Corretti gli effetti di circa cento abrogazioni della v111, che avevano il segno sbagliato: cancellare la sanità pubblica costava soldi e piaceva ai pensionati. Uscire dalla NATO o rientrare nell'Unione passa dalla scheda Esteri, non da una legge. Le regole europee cambiano solo fuori dall'Unione. Le leggi scritte due volte con nomi diversi si escludono.
- L'elenco «In vigore» è diviso per tema, da aprire al tocco.
- `more131.js`: i moduli successivi aggiungono voci alla Guida con `GUIDE131.push(()=>[[titolo,testo]])`; prima quelle nuove non comparivano.
- Corretti: la Danimarca risultava fuori dall'Unione europea, Finlandia e Svezia fuori dalla NATO; il Regno Unito prima del 2020 era già uscito; le direttive europee potevano chiedere di abrogare una legge nazionale; eventi con Bruxelles o l'euro dove non c'entrano.
- Partite salvate: seconde camere, leggi in vigore e alleanze si aggiungono da sole.
- Prove: `node bots/prova-regole.js DA=11`, `node bots/prova-parole.js [CS=US,JP] [Q=36]` (gioca in 18 Paesi e segnala parole di un altro Paese); misure in `bots/misura-v145-estero.txt`.

## v149 — Tre difficoltà che si sentono in campagna
- Facile (`more139.js`): quattro azioni a settimana invece di tre, una scheda «Il consiglio dello staff» con la mossa più utile e un pulsante per farla, avversari più deboli (−18% sulle loro mosse di campagna), attacchi ed errori che costano il 40% in meno. Tetto di crescita di una campagna: `BR.camp.easy` .095. Traguardo per chi gioca bene: circa 10 punti.
- Normale: numeri invariati.
- Difficile: per i partiti sotto il 18% ogni mossa rende meno, fino a metà per i più piccoli. Prima, per loro, difficile e normale erano quasi uguali. Per i partiti grandi nulla è cambiato.
- Il consiglio prova le mosse su una copia della partita: guardarlo non cambia nulla.
- Testi delle tre difficoltà e Guida riscritti con le differenze vere. Parametri in `window.LV139`.
- Prove: `node bots/prova-regole.js index.html DA=14`; `node bots/campagna.js index.html ST=bene,consiglio,caso,niente`. Misure in `bots/misura-v149-difficolta.txt`.

## v150 — Le trattative con gli altri partiti funzionano
- Difetto: nella scheda Rapporti nessun pulsante faceva nulla. Il codice delle trattative del sindaco (`more68.js`) intercettava l'azione `neg` in tutte le partite. Ora prende solo le sue (senza «:»); quelle nella forma «tipo:partito» arrivano a `negotiate`.
- `more140.js`: l'esito compare sotto il nome del partito, con variazione del rapporto e capitale speso; se un pulsante è spento c'è scritto perché; dove serve una disponibilità minima si legge se il partito accetterebbe.
- Aprendo un partito dopo un altro, quello toccato resta sullo schermo (prima finiva fuori).
- Costituzione: «Aggiungi alla lista delle riforme» senza titolo ora avvisa invece di non fare nulla.
- Prove: `NODE_PATH=$(npm root -g) node bots/prova-rapporti.js`; `node bots/prova-morti.js [CS=IT,DE,UK,FR]` tocca ogni pulsante acceso (anche quelli che compaiono dopo un tocco) in partite da governo, opposizione, campagna, segretario, sindaco e carriera, e segnala quelli che non cambiano nulla.
- Giocatori automatici: `TRATTA=si|compra` in `bots/gioca.js`. Misure in `bots/misura-v150-trattative.txt`.

## v151 — Le leggi divise per argomento
- **Parlamento › Leggi** non è più un elenco unico (501 leggi in Italia): si sceglie prima un argomento fra 21, raccolti in cinque gruppi (Soldi e lavoro, Persone, Territorio, Sicurezza ed estero, Diritti e Stato). Vale per governo, opposizione e leggi in vigore.
- Dentro un argomento le leggi sono in ordine alfabetico, in tre blocchi: quelle che oggi hanno i voti, quelle che non li hanno, le abrogazioni. Un tocco apre i dettagli, come prima.
- La ricerca guarda in tutti gli argomenti. La voce «Tema» dei filtri è stata tolta, perché ora è la navigazione; l'ordine iniziale è per nome.
- La legge elettorale e le riforme costituzionali stanno in fondo, sotto «Le regole del gioco».
- Difetto corretto: sei leggi con una categoria non prevista (giustizia, governo, sanità) una volta approvate sparivano da «In vigore».
- Nuova prova `bots/prova-argomenti.js`: ogni legge sta in un argomento solo e nessuna sparisce (`TUTTI` per tutti i Paesi, le città e gli scenari).
- File: `more141.js` (argomenti), `more96.js` (schermate).

## v152 — Effetti ed emendamenti controllati, legge per legge
- **Emendamenti pensati per quella legge.** Prima quasi ogni legge aveva le stesse voci generiche, abrogazioni comprese, e molte non cambiavano nulla. Ora ogni legge ha almeno tre voci adatte: le abrogazioni hanno condizioni di uscita («Chi ne gode già conserva il diritto», «Uscita in tre anni»…), le leggi delle città hanno voci scritte per tipo di provvedimento, 63 leggi di singoli Paesi hanno ricevuto voci proprie.
- **Clausole solo dove hanno senso.** Un divieto può essere graduale, un ponte no; una legge della città non mostra la quota per le aree in ritardo. Il costo di una clausola segue la taglia della legge.
- **Accanto a ogni voce** c'è scritto a chi piace, chi scontenta e quanto costa. Non compare più un «oggi» impossibile.
- **Effetti corretti:** segni sbagliati (rientro del Regno Unito nell'UE, canone per i tavolini, ricongiungimenti familiari, amnistia, bevande zuccherate), IVA e imposte abolite a un costo irreale, università e pensioni calcolate nei Paesi nuovi con numeri della Germania. Nessun gruppo si sposta più di quanto faccia una grande riforma.
- **Costo mostrato = costo applicato** in tutto l'elenco; anche i filtri usano gli effetti veri.
- **Testi del Paese giusto:** niente ISEE, Regioni o fondi europei dove non esistono.
- **Argomenti:** 97 leggi che la v151 aveva messo in un argomento sbagliato o meno adatto ora stanno in quello giusto.
- Le partite salvate continuano a valere: le voci tolte dagli elenchi mantengono il loro effetto.
- Scenari storici: niente fondi o istituzioni europee prima dell'ingresso nell'Unione; in Germania garantire le pensioni al 48% ora costa e piace ai pensionati (prima li scontentava).
- Nuove prove: `node bots/prova-emendamenti.js [index.html] [CS=IT,DE…] [LISTA=1|2]` e, nel browser, `NODE_PATH=$(npm root -g) node bots/prova-testo-legge.js`.
- File: `more142.js`, `more141.js` (argomenti), `more96.js` (costi e filtri).

## v153 — L'emiciclo del voto e le proposte dell'opposizione
- **Voto in aula con l'emiciclo.** Ogni puntino è un parlamentare: verde se vota sì, rosso se vota no, grigio se si astiene o è assente, dissidenti compresi. L'arco esterno mostra i partiti, il tuo è più spesso.
- Toccando Sì, Astensione o No l'aula cambia colore prima di votare; poi si conferma con «Vota». Lo stesso emiciclo compare nell'esito e nella scheda Aula. Negli elenchi delle leggi resta la barra breve.
- Nel **voto segreto** si vedono i numeri, non chi ha votato. In Germania il Bundesrat è colorato per Land.
- **Proposte degli altri partiti ben visibili:** la prima arriva a inizio partita; ognuna compare in «Da fare ora», nella scheda «Aula (1)» e fra le notizie. In Aula restano gli esiti delle ultime otto.
- **Esito credibile:** prima, quando governavi tu, passavano quasi tutte, perché la linea del tuo partito risultava sempre favorevole. Ora chi governa le sostiene solo se le condivide davvero.
- Chi non ha seggi in Parlamento vede comunque le proposte e il loro esito, anche se non vota.
- Nuova prova: `node bots/prova-emiciclo.js [index.html]`.
- File: `more143.js` (emiciclo, visibilità), `more136.js` (finestra di voto, proposte), `palazzo_v52.html`, `more60.js`, `more133.js` (voti per gruppo).

## v154 — L'opposizione attacca su quello che fai
- **Undici motivi, tutti legati alla partita:** tasse aumentate, promesse in ritardo, leggi che scontentano un gruppo, disoccupazione, prezzi, deficit, inchieste, alleati litigiosi, proteste, una tua legge caduta in aula, risultati che non arrivano. Se il fatto non c'è, l'attacco non parte.
- **Quattro risposte:** nel merito (conta la credibilità), contrattacco (conta il carisma dei due leader), rimedio concreto (costa un'azione, limita i danni), oppure lasciar correre. Se taci spesso, gli attacchi diventano più credibili.
- **Ritmo secondo la difficoltà:** raro in facile, circa uno a trimestre in difficile; un governo tranquillo ne riceve meno.
- **Mozione di sfiducia con l'emiciclo:** vedi chi vota, quali alleati sono in bilico e con quale probabilità; prima del voto puoi rassicurarli o parlare all'aula.
- In Politica › Rapporti c'è l'elenco degli attacchi ricevuti e di come sono finiti.
- Nuova prova: `node bots/prova-attacchi.js [index.html]`. File: `more144.js`.

## v155 — Scenari storici per Danimarca, Finlandia e Svizzera
- **Sei elezioni da rigiocare:** Danimarca 2011 e 2019, Finlandia 2011 e 2019, Svizzera 2003 e 2019. Ora tutti i 19 Paesi hanno almeno uno scenario (50 in tutto).
- Per ognuno: partiti, seggi uscenti, governo, economia, deficit, leggi in vigore quell'anno, profilo dei leader. Partiti che oggi non ci sono più: Liberali svizzeri (2003), Partito Borghese Democratico (2019), Riforma Blu finlandese (2019).
- I nomi veri sono nell'Excel: 51 righe nuove tra partiti e leader, 100 altri esponenti. Nessuna riga esistente è cambiata.
- Voti, seggi e leader controllati sulle pagine di Wikipedia delle sei elezioni. Gli altri esponenti sono scelti a memoria per notorietà.
- File: dati in `more65.js`, profili in `more90.js`, deficit in `more102.js`, nomi in `nomi_reali.py`.
- Corretto: fuori dall'Italia «i Paesi del Sud» e «Sud-Est» diventavano la zona povera del Paese (per esempio «i Paesi della Finlandia orientale»).

## v156 — Norvegia, il ventesimo Paese
- **Nove partiti, nove zone, 169 seggi.** Si parte dal governo laburista di minoranza, appoggiato da altri quattro partiti: 88 seggi, la maggioranza è 85.
- **Voto in 19 contee con 19 seggi di livellamento:** chi supera il 4% nel Paese li ottiene, chi resta sotto può vincere solo qualche seggio locale.
- **Lo Storting non si può sciogliere:** se il governo cade se ne forma un altro nello stesso Parlamento. Niente voto anticipato.
- **Fondo petrolifero** (Economia › Bilancio): decidi quanto usarne. Oltre il 3% l'anno salgono i prezzi e cala la fiducia degli investitori.
- 54 leggi già in vigore, otto proposte solo norvegesi con i loro emendamenti, Costituzione che si cambia con i due terzi dopo le elezioni, corona norvegese, imposte del Paese.
- Nomi veri nell'Excel (nove partiti e leader, 22 altri esponenti).
- Corretto in tutti i Paesi: una legge senza emendamenti possibili poteva bloccare il voto in aula.
- Corretto: i titoli di Stato svizzeri si chiamavano «titoli comunali».
- Prova nuova: `node tno.js index.html`. In `tdk.js` e `tfi.js` la partita dopo il voto non proseguiva davvero: ora sì.
- File: `more145.js` (dati), `more146.js` (seggi, Storting, fondo). Mancano: scenari storici e città norvegesi.

## v157 — Realismo, e la Repubblica Ceca
**Realismo** (`more149.js`, ritocchi in `palazzo_v52.html` e `more115.js`)
- **Dissidenti ovunque:** i parlamentari possono votare contro la linea anche se sei all'opposizione, se il gruppo vota no e sulle proposte tue. Prima succedeva solo al governo e solo sui sì. Dopo il voto vedi i nomi.
- **Freno alla crescita:** dalla v147 le leggi votate dalla finestra «come vota il tuo gruppo» lo saltavano, e un governo cresceva anche di 13 punti prima della campagna. Ora vale per ogni comando.
- **Cambio di governo:** chi lascia la guida non recupera subito i voti persi. Rifare il governo con lo stesso premier non riporta più in alto il gradimento.
- **Default:** non fa più scattare «Porta il debito sotto…».
- **Leader nuovi degli altri partiti:** la spinta arriva in un anno, non in un trimestre.
- **Astensione:** in Svizzera e negli Stati Uniti, scegliendo «Astensione», i tuoi voti erano contati come no. Corretto.
- **Recessione mondiale:** circa una ogni dieci anni, con un anno di caduta e uno di ripresa.
- Prova nuova `bots/prova-realismo.js`, misura nuova `bots/realismo.js`.

**Repubblica Ceca, il ventunesimo Paese** (`more147.js` dati, `more148.js` regole)
- 200 seggi in 14 regioni, soglia del 5%, quoziente regionale e resti nazionali.
- La Camera si scioglie da sé solo con i tre quinti; la Costituzione cambia con i tre quinti, senza referendum.
- Leggi in vigore, proposte solo ceche con i loro emendamenti, imposte, corona ceca, nomi veri nell'Excel. Prova nuova: `node tcz.js index.html`.
- Scenari storici e città arrivano con la v160. Il Senato è solo descritto. I tre partiti di SPOLU corrono separati.

## v158 — Romania, il ventiduesimo Paese
- **331 seggi:** 312 divisi in dieci zone, con soglia del 5% nel Paese oppure del 20% in quattro circoscrizioni (è la strada del partito degli ungheresi), più 19 seggi fissi delle minoranze nazionali, che sostengono quasi ogni governo.
- **Premier senza tessera:** si parte da un governo socialdemocratico di minoranza guidato da una persona esterna ai partiti.
- **Il Parlamento non si scioglie a richiesta:** se nessuno ha la maggioranza, il Presidente incarica un governo di minoranza.
- **Costituzione:** due terzi dei deputati e poi un referendum, nullo se vota meno del 30%.
- Leggi in vigore, otto proposte solo romene con i loro emendamenti, imposte, leu, nomi veri nell'Excel.
- Prova nuova: `node tro.js index.html`. File: `more150.js` (dati), `more151.js` (regole).
- Scenari storici e città arrivano con la v160. Il Senato è solo descritto.

## v159 — Partiti piccoli al governo, recessioni nazionali, dati controllati
- **Come ti presenti alle consultazioni:** dopo il voto, se non sei il primo partito, scegli tra pronti a governare, valutiamo le offerte, all'opposizione. Chi è pronto viene invitato più spesso; chi aspetta tratta meglio; chi sta fuori guadagna 3 punti di unità.
- **Guida di compromesso:** un partito piccolo invitato può ottenere la guida se senza di lui mancano i numeri o se gli altri alleati non si fidano tra loro. I motivi si leggono nell'invito.
- **Coalizioni degli avversari:** chi si detesta governa insieme solo se non c'è altro.
- **Romania:** socialdemocratici e nazionalisti partono da rapporti rotti. Trattando si ricuciono.
- **Recessioni nazionali:** nascono da tassi alti, conti fragili, prezzi in corsa o un'economia che ha corso troppo. In Economia si leggono il rischio e i motivi. Con quelle mondiali: circa un trimestre su dieci.
- **Dati controllati:** forza dei partiti per zona in Norvegia (voto 2025) e Repubblica Ceca (voto 2025), seggi per zona in Norvegia e Romania, crescita, inflazione, deficit, debito e tassi.
- Prove nuove: `node bots/prova-piccoli.js index.html` (nel giro fisso) e `node bots/piccoli.js index.html CS=.. N=6` (misura). Nel giro fisso entrano anche `tat tbe tie t_CA t_JP`.
- File: `more152.js` (consultazioni), `more149.js` (recessioni), `more137.js` (guida), `more74.js` (coalizioni).

## v160 — Sei scenari storici e 45 città per Norvegia, Repubblica Ceca e Romania
- **Norvegia 1993:** 165 seggi, otto soli di livellamento, niente fondo petrolifero. Alla fine del 1994 si vota sull'ingresso in Europa: si parte dal 48% di Sì, e contano la parte che scegli, il peso del tuo partito e il gradimento del governo. Se vince il Sì, il Paese entra nell'Unione.
- **Norvegia 2021:** la fine degli otto anni di governo conservatore, con il fondo al 286% del PIL.
- **Repubblica Ceca 1998:** premier senza tessera, voto anticipato; il Paese entra nella NATO nel 1999 e nell'Unione europea nel 2004.
- **Repubblica Ceca 2006:** seggi assegnati regione per regione con il D'Hondt, senza recupero dei resti.
- **Romania 1996:** soglia del 3%, 15 seggi delle minoranze, vecchi lei, prezzi in corsa. Nel 1997 il governo sceglie tra terapia d'urto e piccoli passi. NATO nel 2004, Unione europea nel 2007.
- **Romania 2020:** voto in pandemia, governo liberale di minoranza.
- **45 città** (15 per Paese) con i loro quartieri. Per Oslo, Praga, Bucarest, Cluj, Iași e Timișoara la forza dei partiti segue l'ultimo consiglio comunale.
- **Tassi oltre il 14%** dove l'epoca li aveva davvero (Romania 1996, Italia 1976).
- Leggi dell'epoca in vigore, nomi veri nell'Excel, profili dei leader.
- Prova nuova: `node bots/prova-scenari-est.js index.html`. File: `more65.js` (scenari), `more153.js` (regole), `cities64e.txt` e `more64.js` (città).
- Le leggi che in un dato anno erano già in vigore o non avevano senso (per esempio la tassa europea sul carburante nel 1998) non si possono più proporre in quello scenario.
- Imposta sul reddito a scaglioni nella Cechia del 1998 e del 2006 e nella Romania del 1996 (aliquote del 1996 e del 1998 stimate, non verificate). In Romania oggi si può aggiungere una seconda aliquota sopra una soglia.

## v161 — Chi sei
- **Nuovo passo nel menu, anche per gli scenari:** il leader in carica; tu con il tuo nome; un deputato qualunque; un attivista di città (solo dove ci sono città, non negli scenari).
- **Con il tuo nome:** scegli nome, età e da dove vieni (dirigente, sindaco, volto televisivo, professore, sindacalista). Cambiano carisma, stile e unità del partito. Il vecchio leader resta e può sfidarti.
- **Da deputato:** il partito lo guida il computer, campagne comprese. Due mosse a trimestre, tre dal 20% di iscritti; dal 30% puoi chiedere il congresso; dal 35% sei capogruppo. A ogni voto ti giochi il seggio. Otto episodi nuovi.
- Prova nuova: `node bots/prova-chisei.js index.html`. File: `more154.js`, che usa la minoranza interna di `more125.js`.

## v162 — Dati veri per Norvegia, Cechia e Romania, tassi credibili
- **Conti pubblici dei tre Paesi da Eurostat e dalle previsioni della Commissione europea.** La Romania spendeva il 37% del PIL, ora circa il 42% (Eurostat: 43,4%). Debito ceco, disoccupazione romena, entrate e debiti degli scenari del 1996, 1998, 2006 e 2020 corretti.
- **Forza dei partiti romeni regione per regione** ricavata dai voti nei distretti (consigli provinciali 2024 e presidenziali 2025).
- **Banca centrale:** dove c'è moneta propria i tassi inseguono un livello che dipende da prezzi e congiuntura. Prima restavano alti anche con i prezzi fermi. Vale anche per Regno Unito, Stati Uniti, Giappone, Svezia, Danimarca, Polonia, Svizzera e Canada.
- Prova nuova: `node bots/prova-dati-est.js index.html`.

## v163 — Quattro livelli, scalata viva, promesse giuste
- **Quattro livelli:** Arcade, Facile, Normale, Difficile. Le quote di riuscita dipendono dalla grandezza del partito e sono misurate: `node bots/quote.js index.html N=100` (risultati in `bots/misura-v163-livelli.txt`). Chi forma il governo cerca prima chi è cresciuto in campagna; in Arcade e Facile anche un'esclusione di principio può cedere.
- **Scalata:** ogni trimestre tira un'aria diversa, con una mossa giusta e una sbagliata; un rivale interno può arrivare alla guida prima di te; tre alleati ricordano come li hai trattati, passano con l'avversario se li tradisci e, se vinci, li ritrovi nel partito. Diciassette episodi nuovi.
- **Chi eri prima:** con il tuo nome o da deputato hai una mossa tutta tua (sindaco, professore, volto televisivo, dirigente, sindacalista), una volta per campagna o una volta l'anno.
- **Promesse agli elettori:** quelle non realizzate pesano in proporzione al potere avuto. Prima bastava un trimestre da alleato per pagarle tutte per intero.
- **Impegno con il partito all'opposizione:** sfiorare l'obiettivo, o crescere e restare fuori perché gli altri ti escludono, non porta più al congresso la prima volta. Corretto anche un difetto: alla prima elezione restare fuori dal governo toglieva 10 di unità pure a chi aveva guadagnato voti.
- File: `more155.js`, `more156.js`. Prove nuove: `bots/prova-scalata.js`, `bots/prova-mossa.js`, `bots/prova-promesse.js`.

## v164 — Bilanciamento confermato
- **Dopo il voto conta la campagna:** il partito che partiva primo e ha perso terreno trova meno alleati e meno astensioni, quindi anche un governo di minoranza è più difficile. Prima, giocando a caso, gli bastava essere il più grande.
- **Partiti piccoli alla guida:** sotto il 15% dei voti gli altri li accettano come alleati, molto meno come guida. La probabilità scritta su «Chiedi la guida per te» ne tiene conto.
- **Scalata:** al congresso c'è sempre una quota di imprevisto. Dopo una sconfitta si aspettano tre anni e mezzo in Arcade e in Facile, quattro in Normale e in Difficile. Chi sbaglia una mossa perde meno iscritti e resta in gioco.
- **Motivi più chiari:** quando un partito rifiuta di entrare al governo, il gioco dice se è per la campagna andata male o perché sei troppo piccolo.
- **Misure:** 400 partite per casella, su partite mai usate per tarare (`bots/misura-v164-livelli.txt`). `quote.js` ha le opzioni `DA`, `LEG` e `PAESI`.
- **Guardia della taratura:** `node bots/prova-livelli.js index.html` fallisce se un livello si allontana di oltre 15 punti dalla tabella.

## v165 — Scenari storici controllati, tre nuovi, ognuno nel suo tempo
- **Controllo dei 56 scenari** su voti, seggi, governo uscente ed economia. Fonte principale: le pagine di Wikipedia sulle singole elezioni. Corretti: Svezia 2022, Austria 2019 e Grecia 2012 (governi tecnici), Portogallo 2011, Paesi Bassi 2012 e 2017 (nome di un partito), Canada 2015 e 2019, Giappone 2012, Irlanda 2011 e 2020, Regno Unito 1997 e 2010, Stati Uniti 2020 e 2024, Germania 1998 e 2021. In molti il Parlamento uscente era in realtà il risultato di quelle elezioni.
- **Tre scenari nuovi** (`more65.js`): Germania Ovest 1972, Regno Unito 1979, Spagna 1982. Ora sono 59.
- **Bivi veri** (`more166.js`): nove eventi datati con tre scelte ciascuno, più il referendum spagnolo sulla NATO del 1986. Chi governa decide; chi è all'opposizione sceglie se appoggiare o attaccare.
- **Ogni scenario nel suo tempo** (`more165.js`): leggi, eventi e parole che in quell'anno non esistevano non compaiono. Quando un tema nasce, il diario lo annuncia.
- **Collegi uninominali degli scenari britannici e canadesi:** più diversi tra loro, tarati sui seggi veri (nel 1979 chi vinceva prendeva 400 seggi invece di 339, ora circa 366). Le partite di oggi non cambiano.
- **Quanto è dura:** ogni scenario misurato lo dice sulla sua scheda. Numeri in `bots/misura-v165-scenari.txt`; `quote.js` ha l'opzione `SC`.
- **Guida:** bivi dello scenario, leggi del loro tempo, peso del Paese sulla difficoltà.
- Prova nuova: `node bots/prova-bivi.js index.html`.

## v166 — scenari vivi: trattative, scelte, dibattiti
- **Tre scenari nuovi** (`more65.js`): Italia 1992, Regno Unito 1945, Canada 1993. Ora sono 62.
- **Ogni scenario ha i suoi fatti veri** (`more166.js`, `more167.js`): 177 eventi datati con tre scelte ciascuno, almeno due propri per scenario più i fatti mondiali di quegli anni (dal gelo del 1947 al 2023). Chi governa decide, chi è all'opposizione appoggia o attacca. I referendum francese del 2005 e svizzero del 2005 partono dal risultato vero e si possono ribaltare.
- **Trattative con i creditori** (`more168.js`) in nove scenari del debito: Grecia 2012 e 2015, Portogallo 2011 e 2015, Irlanda 2011, Spagna 2011, Italia 1976, 2008 (dal 2011) e 2013. Per ogni misura si concede niente, metà o tutto; si può chiedere tempo, interessi più bassi o un taglio del debito; poi ultimatum, notte finale, referendum (Grecia), banche chiuse, uscita dall'euro, verifiche dopo sei mesi e un anno. Se governa un altro partito tratta lui.
- **Dibattiti** (`more169.js`): 24 domande in più, legate all'epoca, e 34 imprevisti in studio (cifre da sapere, microfoni aperti, interruzioni, la domanda sui fatti di quei mesi). Prima del 1955 si dibatte alla radio.
- **Eventi generici:** datati, quindi niente raccolte online o intelligenza artificiale nel 1948; tacciono quando c'è il fatto vero sullo stesso tema.
- **Corretti:** le seconde e terze tappe delle storie potevano uscire senza la prima (in tutte le partite); rabbia di piazza e dissidenti del partito usavano la stessa memoria; la richiesta di aiuto al Fondo monetario si ripeteva ogni trimestre negli scenari antichi.
- **Senato italiano negli scenari:** in Italia 2008, dopo il voto, il Senato aveva 209 senatori invece di 322 (difetto già nelle versioni precedenti); in Italia 1992 la Camera arrivava a 638 seggi invece di 630. Ora `tscen79.js` controlla anche il Senato.
- **Prima della televisione** la campagna parla di annunci e duelli alla radio, avvisi compresi.
- Prove: `node bots/prova-bivi.js index.html` (con i tavoli) e `node bots/prova-dibattiti.js index.html`.

## v167 — schermate più pulite sul telefono
`more170.js`: nessuna regola cambiata e niente tolto, solo spostato, ripiegato o messo in fila.
- **Scenari storici in fila per nome**, con filtri per epoca e per trattative sul debito; al tocco si aprono racconto, difficoltà e pulsante per giocare. Dopo la scelta lista e Paesi si chiudono e si passa al partito.
- **Testata più bassa:** il contenuto comincia circa 100 punti più in alto.
- **Riquadri che si aprono** in Economia, Bilancio, Conti, Elettori, Ministri e nella campagna: da chiusi mostrano il dato che conta e, una volta aperti, restano aperti. Le spiegazioni lunghe stanno sotto «Come funziona».
- **Azioni della campagna** divise in quattro famiglie, prima delle occasioni; un pulsante nasconde le descrizioni.
- Misure prima e dopo: `bots/misura-v167-schermate.txt`. Prova: `node bots/prova-pulizia.js index.html`, che confronta ogni schermata con e senza pulizia.

## v168 — La storia lunga: l'Italia dal 1948 a oggi

- **Una partita unica** dalla prima elezione della Repubblica al 2026 (`more171.js` motore comune, `more172.js` dati dell'Italia). I nove scenari italiani diventano capitoli: cambiano prezzi, moneta, parole, collegi, numero dei parlamentari. I 62 scenari singoli e la partita di oggi restano identici (`bots/prova-saga-isola.js`).
- **Storia viva:** circa 50 passaggi (scissioni, nascite, cambi di nome, fusioni, chiusure) alle date vere, ma solo se nella tua partita ci sono le condizioni. Se tocca al tuo partito decidi tu. La scheda «La storia lunga» in Quadro confronta la tua storia con quella vera.
- **32 momenti d'epoca** dal 1950 al 2020, con referendum e leggi elettorali.
- **Il testimone:** alle date dei cambi di leader, o dopo diciotto anni, il congresso propone un nome nuovo: cedere, restare, farne il vice.
- **Conti dell'epoca:** il debito segue quello vero; le tue scelte lo portano sopra o sotto.
- **Un anno in avanti ▸▸:** quattro trimestri con un tocco; si ferma per scelte, bilancio ed elezioni.
- Nomi reali: foglio «Scenari - partiti e leader», righe `ITLUNGA` (`nomi_reali.py`, tabella `LUNGA`).
- Prove: `bots/prova-saga.js`, `bots/prova-saga-schermo.js`, `bots/prova-saga-isola.js`, `bots/saga-brava.js`. Misure: `bots/misura-v168-saga.txt`.

## v169 — Difficoltà della storia lunga

- **I rancori sbiadiscono:** prima i rapporti con gli altri partiti scendevano per decenni fino a −260 e i partiti medi restavano fuori dal governo. Ora tornano verso zero col tempo, più lentamente ai livelli difficili, e dopo ogni voto si torna a trattare.
- **Partiti piccoli:** hanno uno zoccolo di elettori fedeli e non spariscono tra un voto e l'altro; in campagna crescono più piano.
- **Corretto in tutte le partite:** se un partito si fondeva con una minoranza linguistica, il conteggio dei seggi alle elezioni si bloccava.
- La partita di oggi e gli scenari singoli non cambiano difficoltà. I valori sono in `TAR171` (`more171.js`).
- Strumenti: `bots/quote-saga.js` (partite intere), `bots/saga-ripeti.js` (rigioca le elezioni salvate, per tarare in fretta), `bots/prova-saga-livelli.js` (guardia). Misure: `bots/misura-v169-saga.txt`.

## v170 — La storia lunga: Spagna, Portogallo, Grecia

- **Spagna dal 1977, Portogallo dal 1976, Grecia dal 1974**, fino a oggi (`more173.js`, `more174.js`, `more175.js`). Ognuna ha i suoi partiti che nascono, si dividono e chiudono, i leader che si danno il cambio, il debito, i prezzi e la moneta dell'epoca (peseta, escudo, dracma).
- **57 momenti d'epoca** con tre scelte ciascuno: il 23 febbraio 1981 in Spagna, le terre dell'Alentejo e Timor in Portogallo, il referendum sulla monarchia e il deficit vero del 2009 in Grecia.
- **Tre scenari nuovi** giocabili anche da soli: Spagna 1977, Portogallo 1976, Grecia 1974, con 8, 6 e 6 momenti propri. In tutto 65.
- **Regole vere:** Portogallo con 263, poi 250, poi 230 deputati; proporzionale rafforzata greca (`grr`), sospesa nel 1989-90; ingresso in Europa nel 1981 (Grecia) e 1986; Grecia nell'euro dal 2001; Spagna fuori dalla NATO finché non decidi.
- **Liste comuni:** nuovo tipo di fatto (`lista`), due partiti che si presentano insieme e restano due.
- **Corretto anche nella storia italiana:** scegliendo di confluire in un altro partito la finestra si rompeva; e un partito senza seggi poteva chiudere dentro un partito che esiste in una sola regione.
- **Difficoltà:** fuori dall'Italia i partiti piccoli crescono un po' di più in campagna (`CRE` in `more171.js`), per stare sulla tabella approvata.
- Prove: `bots/prova-saga-dati.js` (dati di ogni Paese e ogni scelta di ogni fatto), più `prova-saga`, `prova-saga-isola` sui Paesi nuovi. Misure: `bots/misura-v170-saga.txt`.

## v195 — Brasile, Corea del Sud, Argentina
- **Tre Paesi nuovi** (`more223.js`, `more224.js`), con partiti, leader, seggi e sondaggi letti il 2/1/2027. Lo Stato di partenza è quello di fine 2026.
- **Il Presidente lo scelgono gli elettori.** Brasile: due turni. Argentina: basta il 45%, o il 40% con dieci punti di vantaggio. Corea del Sud: un turno solo. Nessuna sfiducia può mandarlo via; può però restare senza voti in Parlamento. La schermata dei risultati dice per prima cosa chi è stato eletto.
- **Il Congresso cambia per conto suo.** In Argentina si rinnova metà Camera ogni due anni, in Corea l'Assemblea si vota in un'altra data (primavera 2028), in Brasile tutto insieme.
- **Stato d'accusa, mandati, fondi ai collegi** nella scheda Governo. In Brasile e in Argentina subentra il vice, in Corea decide la Corte costituzionale e si rivota. Un mandato solo in Corea, due di fila altrove.
- 37 leggi già in vigore e 15 da proporre scritte per questi Paesi, 15 mosse di governo, 12 eventi del posto, 24 città, monete, bandiere, colori, nomi veri nel file Excel.
- **Corretto un errore della v191:** in Australia, Nuova Zelanda, Albania e San Marino famiglie in affitto, dipendenti e fumatori erano numeri segnaposto, e le leggi su affitti, salario minimo e tabacco costavano quasi niente.
- **Eventi fuori dall'Unione:** negli Stati Uniti, in Giappone e negli altri Paesi fuori dall'UE alcuni eventi comuni parlavano ancora di Bruxelles; ora le stesse scelte hanno parole giuste.
- **Stime:** i voti di lista brasiliani sono ricavati dai seggi; singole voci di spesa e di entrata; debito e crescita argentini; quali deputati argentini restano fino al 2029. A memoria: parte delle date delle leggi e dei successori. Il Senato brasiliano e quello argentino non sono giocati.
- Prova nuova: `node bots/prova-presidenti.js index.html`.
- **Difficoltà** su 1.248 partite mai usate, Arcade/Facile/Normale/Difficile: un partito grande riesce in media nel 92/73/61/40% dei casi, uno medio nel 98/90/63/33%, uno piccolo nel 55/49/29% (Facile/Normale/Difficile). Numeri in `bots/misura-v195.txt`.

## v194 — La scheda Governo

- **Nuovo gruppo «Governo»** in alto, con Mosse, Ministri ed Esteri. Prima erano divisi tra Oggi e Politica. Non è stato tolto niente: le «Azioni di governo» di prima (tavolo, vertice, comunicazione, rimpasto, elezioni anticipate, dimissioni) stanno in Mosse, e da Situazione c'è il collegamento. «Dati» ora è dentro Politica (`more101.js`).
- **86 mosse senza voto in Parlamento**, ordinate per ministero, con due o tre scelte ciascuna (`more222.js`). 32 appartengono solo ad alcuni Paesi (confine con il Messico, reattori giapponesi, azoto olandese, navi nel Mediterraneo…), 12 al dopoguerra (tessere del pane, case, terre incolte, radio).
- **Regole.** Fino a tre a trimestre, un punto di capitale l'una. Durano due anni. Il ministro conta: se è preparato la mossa rende di più e viene annullata meno spesso. Ripetere rende sempre meno. Un giudice può annullare, il governo seguente può cancellare, gli alleati reagiscono secondo le loro idee.
- **Emergenze e vendite all'estero** (alluvioni, incendi, nevicate, terremoti; un porto, una banca, un'acciaieria) aspettano una firma e non contano tra le tre.
- **All'opposizione** la stessa scheda mostra che cosa decide il governo, e si può fare ricorso. Corretto un difetto precedente: il pulsante «Ministri» dall'opposizione non apriva niente.
- **Quanto pesano.** Le tre mosse migliori ogni trimestre per due anni, con capitale sempre disponibile: da +3 a +4 punti di gradimento e da +0,2 a +0,5 punti di deficit, in sei Paesi.
- **Taratura di Australia, Nuova Zelanda, Albania e San Marino.** I rivali principali non governano più insieme, un governo di minoranza sostituisce il voto ripetuto, e un partito piccolo si fa notare di più in Facile. Su 1.792 partite mai usate prima: chi parte primo riesce nell'88/70/48% (Facile/Normale/Difficile), chi insegue nel 50/38/27%, un partito piccolo nel 68/52/31%. In Albania e a San Marino chi parte primo resta molto avvantaggiato (88% e 97% in Normale). Numeri in `bots/misura-v194.txt`.
- **Testi dei risultati.** «94 deputati» invece di «94 deputati seggi»; negli Stati Uniti dopo il voto si legge «Forma il governo» e non «Apri le consultazioni».
- Prova nuova: `node bots/prova-mosse.js index.html`.

## v193 — Due leggi riequilibrate
- «Supermercati: spezzare il duopolio» (Nuova Zelanda) e «Un ospedale nuovo a Cailungo» (San Marino) piacevano troppo a tutti i gruppi: `bots/prova-leggi.js` ora passa.

## v192 — La scheda Imposte
- **Economia → Imposte è una scheda vera** (`more99.js`, `more101.js`). Prima imposta sul reddito, IVA e imposta sulle imprese stavano in fondo a «Conti», in un riquadro chiuso. Ora la riforma dell'imposta sul reddito si scrive, si valuta e si porta in Parlamento lì; da «Conti» e da Leggi c'è il rimando. La bozza resta una sola (`more205.js`) e i conti non cambiano.
- Prove: `bots/prova-scaglioni.js` controlla la scheda e i rimandi; `bots/prova-pulizia.js` e `bots/prova-morti.js` la visitano.

## v191 — Australia, Nuova Zelanda, Albania, San Marino
- **Quattro Paesi fuori dall'Unione europea** (`more220.js`), con partiti, leader, seggi e sondaggi letti il 2/1/2027. Lo Stato di partenza è quello di fine 2026: in Nuova Zelanda il governo è uscente e nessuno ha la maggioranza.
- **Come si vota** (`more221.js`): Australia, 150 collegi con le preferenze in ordine; Nuova Zelanda, seggi secondo il voto di partito sopra il 5%, più i collegi vinti in eccesso e i sette collegi māori; Albania, D'Hondt in dodici contee; San Marino, sessanta consiglieri con soglia al 3,5%. Con i voti veri dell'ultima elezione i seggi tornano entro tre per partito (quattro in Australia).
- **50 leggi già in vigore** scritte per questi Paesi (`more98.js`), più quelle comuni con la data d'ingresso (`more134.js`); **20 leggi proprie** con quattro emendamenti ciascuna (`more213.js`); **12 eventi del posto** con tre scelte.
- Monete vere (dollaro australiano, dollaro neozelandese, lek, euro), bandiere, colori, città, palazzi, capi dello Stato, regole per cambiare la Costituzione, nomi veri nel file Excel.
- Stime: singole voci di spesa e di entrata, differenze tra territori in Nuova Zelanda e San Marino, stipendio mediano albanese e sammarinese. A memoria: parte dei successori dei leader e delle date delle leggi. Il doppio turno sammarinese tra coalizioni e il Senato australiano non sono giocati.

## v190 — La storia lunga: Lussemburgo, Islanda, Andorra, Malta
- **Lussemburgo dal 1945, Malta dal 1962** (`more218.js`), **Islanda dal 1946, Andorra dal 1993** (`more219.js`), fino a oggi: partiti che nascono, si dividono o chiudono alle date vere e momenti d'epoca con tre scelte ciascuno. Voti, seggi e governi dalle pagine di Wikipedia in inglese; economia tra un capitolo e l'altro e distribuzione per regione sono stime.
- **Quattro scenari nuovi**, giocabili anche da soli: Lussemburgo 1945, Islanda 1946, Andorra 1993, Malta 1962. **Anni a scelta** anche in questi Paesi, con i partiti di quel periodo.
- **Regole che cambiano con gli anni:** in Islanda la Camera passa da 52 a 60 seggi nel 1959 e a 63 nel 1987, e nel 1981 la corona perde due zeri; a Malta il governo del 1962 è del governatore britannico, non di un partito.
- **Finale:** la tua storia si confronta con i governi veri anche in questi quattro Paesi.
- A memoria, non verificati: alcuni capi di partiti minori e la data di qualche legge.
- Prove estese ai quattro Paesi: `prova-saga`, `prova-saga-dati`, `prova-saga-isola`, `prova-saga-anni`, `prova-finale`, `prova-conteggi`, `prova-nomi-anni`, `quote-saga`.

## v189 — Otto scenari storici nei Paesi piccoli
- **Scenari** (`more217.js`): Lussemburgo 1974 e 2013, Islanda 2009 e 2016, Andorra 2011 e 2015, Malta 1987 e 2003. Voti, seggi e governi di partenza sono quelli veri (pagine di Wikipedia in inglese, lette il 2/1/2027); economia di partenza e distribuzione per regione sono stime. Monete dell'epoca: franco lussemburghese, corona islandese, lira maltese.
- **26 fatti d'epoca** con tre scelte (`more167.js`): acciaio e tripartito, accordi fiscali delle multinazionali, conto della banca in rete, vulcano, sciopero dei pescatori, prima imposta sul reddito di Andorra, banca accusata da Washington, domanda d'ingresso di Malta, cantieri navali e altri.
- **Malta ed Europa:** con i nazionalisti al governo entra il 1° maggio 2004 e adotta l'euro nel 2008; con i laburisti la scelta torna sul tavolo.
- **Corretto, era già online:** a Malta chi giocava bene vinceva sempre, anche in Difficile. Ora da un'elezione all'altra si sposta solo una parte dei voti e i sondaggi possono sbagliare. Misura: chi insegue passa da 24 su 24 a 20 (Facile), 8 (Normale), 6 (Difficile).
- **Dati corretti sulle fonti:** stipendi minimi di Lussemburgo e Andorra, soglia esente islandese, anno del primo salario minimo lussemburghese (1944), accordo fra Andorra e Unione europea (firmato nell'ottobre 2026, in attesa di referendum).
- Prova nuova: `bots/prova-scenari-piccoli.js`.

## v188
- Bandiere di Lussemburgo, Islanda, Andorra (con lo stemma) e Malta (con la Croce di Giorgio): nella schermata iniziale, nell'elenco dei Paesi e nella testata della partita (`more82.js`).
- Colori delle schermate dei quattro Paesi presi dalle bandiere; l'azzurro del Lussemburgo è scurito per lasciare leggibile il testo bianco (`more82.js`, `more105.js`).
- Prova: `bots/prova-bandiere.js` (ogni Paese e scenario ha la sua bandiera, diversa dalle altre, e un colore leggibile).

## v187 — Grandi riforme a tappe, quattro Paesi piccoli, Arcade che perdona

- **Venti grandi riforme** (`more213.js`, motore in `more214.js`): fisco, età della pensione, sostegni, contratto unico, salari, scuola, sanità, carriere pubbliche, case, terreni, energia, azioni ai lavoratori, permessi, codici, treni e altre. Costano 3 punti di capitale; il voto le avvia al 20%, poi servono tre decreti in circa due anni. Ogni decreto si può fare in fretta, con cura, trattando o rinviando, e a metà strada c'è un bivio diverso per ogni riforma. Chi arriva dopo trova la riforma a metà e decide se finirla, fermarla o cancellarla; anche i governi degli altri le portano avanti. Si trovano in Economia e, con un riquadro loro, nella scheda Leggi.
- **Lussemburgo, Islanda, Andorra e Malta** (`more210.js`, `more211.js`, `more215.js`): partiti, seggi con le regole vere (collegi lussemburghesi, seggi di livellamento islandesi, parrocchie andorrane, premio maltese), leggi già in vigore, 29 leggi proprie, 13 eventi propri, 49 città, nomi reali. Andorra usa l'euro ma non è nell'Unione e ha il limite di due mandati di fila; in Islanda sull'Unione europea decidono gli elettori. Non hanno ancora scenari storici né anni a scelta.
- **Arcade più facile** (`more194.js`, `more155.js`, `more216.js`): al governo due punti in più a trimestre, errori che pesano meno di un terzo, alleati che avvisano prima di andarsene; in campagna i volontari recuperano parte del ritardo di chi gioca a istinto. Facile, Normale e Difficile non cambiano: `bots/prova-arcade.js` confronta le stesse partite cifra per cifra.
- **Corretti**: la versione «di sinistra» e «di destra» della legge sulla sanità assumeva lo stesso numero di medici dell'Italia anche nei Paesi piccoli (ad Andorra costava il 39% del PIL); i vertici NATO arrivavano anche a chi non è nella NATO (Svizzera, Austria, Irlanda, Giappone); negli scontri con i territori il tribunale si chiamava «Corte costituzionale federale» in quasi tutti i Paesi.
- **Trovati dal collaudo e corretti prima di pubblicare**: in Islanda stipendi e spese familiari erano 150 volte troppo bassi; ad Andorra l'imposta sul reddito rendeva sette volte il vero; due città nuove avevano la stessa sigla di Hamar e San Diego e le cancellavano.
- Prove: `bots/prova-riforme.js`, `bots/prova-piccoli-stati.js`, `bots/prova-arcade.js`. Misure: `bots/misura-v187.txt`.

## v186 — Una sola imposta, manovra con emendamenti, riforme che si vedono, proteste

- **Una sola riforma dell'imposta sul reddito** (`more205.js`): aliquote e scaglioni sono la stessa bozza in Leggi e in Economia → Imposte. Nella scheda Imposte restano IVA e imprese. I salvataggi con gli scaglioni cambiati dalla vecchia scheda confluiscono nella riforma con gli stessi conti.
- **Manovra con emendamenti veri** (`more206.js`): alleati, opposizione e correnti chiedono cambi voce per voce, con copertura; si vede quali voti si spostano e che cosa succede al deficit. Anche l'«Esame in aula voce per voce» usa questi emendamenti. Le voci accolte restano nel bilancio (prima si perdevano). Quando governano altri, in autunno c'è la loro manovra a saldo zero e si possono scrivere due emendamenti.
- **Le tue riforme** (`more207.js`), in Economia: per ogni legge quanto costa o rende, quanto è costata finora, quanta crescita è già arrivata, chi è contento e chi no. Dopo un anno si può rivendicare, con la probabilità scritta prima. Nei salvataggi vecchi l'elenco si ricostruisce.
- **Proteste** (`more208.js`): le leggi e le manovre che tolgono molto a un gruppo fanno nascere una protesta. Un trimestre per cambiare il testo, poi tavolo, aiuto, tirare dritto o ritirare. Dall'opposizione si sceglie da che parte stare, anche sulla manovra altrui.
- **Le tue correnti in commissione** (`more209.js`): chiedono cambi a leggi e manovra, di più dove governi da solo; se le respingi, in aula ci sono più ribelli.
- **Il prezzo del sì**: ogni emendamento dell'opposizione accolto toglie un po' di unità al partito e dà merito a chi l'ha chiesto. Prima dire sempre sì conveniva quasi sempre.
- **Corretti**: un partito poteva arrabbiarsi dopo aver ottenuto quello che chiedeva (tagli alle aliquote, c'era già nella 185); la previsione diceva «non passa» senza dire che a fermare la legge era la seconda Camera; le leggi senza emendamenti non avevano previsione in commissione; negli scenari prima del 2001 IVA, scioglimento del Presidente e alcune catene di eventi restavano bloccati per anni (IVA nell'Italia del 1976: 103 trimestri); IRES, IRAP e IMU comparivano nel bilancio di tutti i Paesi e di tutte le epoche; negli emendamenti alcuni importi uscivano senza la moneta del Paese.
- **Giocatori automatici che trattano**: `COM=tratta|si|no|caso` in `bots/quote.js` e `bots/governare.js`; `ST=duro PROT=0..3` prova le quattro risposte alle proteste.
- Prove: `bots/prova-v186.js` (30 Paesi e scenari), `bots/prova-commissione.js`, `bots/prova-scaglioni.js`. Misure: `bots/misura-v186.txt`.

## v185 — Pensioni, crescita, tagli di spesa e una commissione vera

- **50 leggi nuove** (`more188.js`): 16 sulle pensioni, 15 per la crescita, 19 per tagliare o rivedere la spesa. Ognuna ha costi o entrate, effetti sull'economia, tre voci sue e l'epoca giusta (dal prezzo politico del pane nel dopoguerra alle pratiche solo online).
- **Dove**: in Leggi c'è l'argomento nuovo «Tagli e revisione della spesa» (22 in tutto); nei filtri «Taglia la spesa» e «Riguarda le pensioni»; in Economia la scheda «Spesa e pensioni».
- **Commissione rifatta** (`more204.js`). Ogni partito prova tutte le modifiche possibili di quella legge e chiede quella che conviene di più alla sua linea e ai suoi elettori; chi vuole la stessa cosa firma insieme. Tocchi una richiesta e vedi perché la fa, chi conquisti, chi perdi e quanto costa.
- **Tre risposte**: respingere, accogliere, promettere (il testo non cambia; dopo ogni promessa, per un anno, le altre pesano meno). Un alleato respinto si raffredda, di più se era una linea rossa. Chi fa muro, se accontentato, ritira l'ostruzionismo.
- **Si decide subito**: gli emendamenti si vedono appena la legge arriva in commissione; se hai scelto, alla scadenza si va in aula senza aspettare.
- **Quando governano altri**: fino a due emendamenti tuoi per testo, voce per voce, con la probabilità; anche gli altri partiti ci provano.
- Prova: `bots/prova-commissione.js`. Misure: `bots/misura-v185.txt`.

## v184 — Gli indicatori dei partiti

- **`more202.js`**: tre assi di linea generale (Economia, Valori, Identità), otto temi, consensi con variazione in un anno e posto in classifica, radicamento, credibilità, carisma, partiti più vicino e più lontano. In due voci da aprire: da quali gruppi arrivano i voti, territorio e concorrenti; quante leggi voterebbe per convinzione, con esempi.
- **Dove**: alla scelta del partito, sotto quello scelto; in Partito, alla voce «La carta d'identità»; in Rapporti, alla voce «Il partito e chi lo guida», col segno vuoto che mostra il tuo partito.
- Aprire la scheda non cambia la partita. In `more121.js` il calcolo di partenza è una funzione a parte (`calc`), usata anche prima di cominciare.
- **Otto temi** (`more203.js`): tasse, Stato sociale, lavoro, diritti civili, sicurezza, immigrazione, rapporti col mondo, clima. Ogni partito parte dai suoi tre assi e si sposta secondo famiglia politica e valori del leader (al massimo 5 punti su 10).
- **I temi contano**: nel voto sulle leggi di quell'argomento (fino a 2 punti di favore), nella disponibilità a governare insieme (fino a 6 punti, in media zero), negli elettori quando il tema è caldo nel dibattito. Le partite salvate prima della 184 tengono i conti di prima sugli elettori.
- **Difficoltà ritarata** dopo gli otto temi (`more155.js`): a Normale e Difficile gli alleati pazientano un po' meno con chi parte da grande. Misure: `bots/misura-v184.txt`.
Prova: `bots/prova-indicatori.js`.

## v183 — Scaglioni variabili e «Grandi opere»

- **Scaglioni dell'imposta sul reddito** (`more201.js`). Nella riforma ogni scaglione si può dividere in due o togliere, da 1 (aliquota unica) a 10. Una riga per scaglione: tocchi e si aprono aliquota, fine e pulsanti. Nella scheda Imposte lo stesso, dietro «Cambia soglie e scaglioni» (`more100.js`).
- **«Grasso opere»**: con i nomi reali accesi alcuni cognomi inventati che sono anche parole comuni (Grandi, Bassi, Quaranta, Russo…) cambiavano dappertutto: «Grandi opere», «Quaranta giorni», «Paesi Bassi». Ora da soli cambiano solo se si parla di una persona (`mknomi.py`). Lo stesso per i nomi composti: la legge «Taft-Hartley» diventava «Taft-Bush».
- **Soglie sbagliate**: negli Stati Uniti e nel Regno Unito del 1945 e 1979 il primo scaglione stava tutto sotto la soglia esente e non lo pagava nessuno.
- Prova: `bots/prova-scaglioni.js` (104 Paesi e scenari).

## v182 — La storia lunga anche per Svezia, Romania e Stati Uniti

Ora la storia lunga c'è in tutti i 22 Paesi, e si può cominciare da 441 elezioni vere.

- **Svezia, dal 1948** (`more198.js`), **Romania, dal 1990** (`more199.js`), **Stati Uniti, dal 1948** (`more200.js`). Partiti che nascono, si spezzano e cambiano nome alle date vere, 89 eventi d'epoca con tre scelte, moneta, tassi, debito e governi di ogni anno.
- **Tre capitoli iniziali nuovi**: `SE1948`, `RO1990` (`more65.js`), `US1948` (`more67.js`).
- **La mappa elettorale americana cambia con gli anni.** I grandi elettori di ogni Stato sono quelli del censimento di allora (531 nel 1948, 538 dal 1964), i seggi della Camera per area pure, e le simpatie di ogni Stato vengono dai risultati veri delle presidenziali. Alaska e Hawaii compaiono dal 1960.
- **Romania**: nel luglio 2005 la moneta perde quattro zeri; soglia dallo zero al 3 e poi al 5%.
- **Leggi elettorali nuove**: Svezia 1948 e 1952, Romania 1990 (`more145.js`). Leggi d'epoca già in vigore: 9 per gli Stati Uniti, 8 per la Svezia (`more98.js`).
- **Leader reali dalle fonti** anche qui: 275 coppie partito-elezione su 298 hanno una fonte (Wikidata o la pagina di quell'elezione).
- 22 partiti d'epoca con correnti scritte apposta (`correnti195.txt`).
- `bots/prova-saga-dati.js` controlla anche che ogni partito che nasce o cambia abbia nome e posizione.
- Difficoltà tarata per ognuno dei tre (`fatica` nei moduli): numeri e scarti in `VALUTAZIONE.md`.
- Misure: `bots/misura-v182-saga.txt`.

## v181 — Leader reali presi dalle fonti, e governi altrui che cadono

- **Leader reali.** Ho confrontato tutti i leader dei 19 Paesi con la storia lunga, anno per anno, con le pagine dei partiti e dei politici su Wikipedia (inglese) e con Wikidata. 173 periodi corretti (`GIUSTI` in `nomi_epoche.py`). Delle 2.955 coppie partito-anno, 2.463 coincidono con una fonte che dà le date; per altre 426 è confermato che la persona era di quel partito, non che lo guidasse proprio in quell'anno; 66 restano senza conferma automatica. L'elenco con fonte è in `bots/leader-fonti.json` e la prova dei nomi lo ricontrolla.
- **Le crisi degli altri** (`more197.js`). Se sei un alleato minore o all'opposizione, il governo guidato da un altro partito ora può rompersi. Puoi mediare, schierarti o uscire. Chi lo fa cadere resta fuori da quello subito dopo, e si cerca prima una maggioranza vera. Prova: `bots/prova-crisi.js`.
- **Difficoltà.** Scalata da deputato e storia lunga in Facile più vicine alla tabella approvata; in Facile chi vince può provare una maggioranza senza il partito medio una volta su quattro (prima mai); la storia intera dal dopoguerra e quella che parte da un anno a scelta hanno ora valori separati.
- **Quirinale solo in Italia.** La finestra delle consultazioni diceva «Quirinale» anche negli altri Paesi: ora nomina l'istituzione giusta, secondo il Paese e l'epoca.
- **Aggiornamento.** Il gioco installato sul telefono controlla subito se c'è una versione nuova, invece di mostrare quella in memoria.
- Misure: `bots/misura-v181.txt`. Fuori da questa versione: la storia lunga di Romania, Svezia e Stati Uniti.

## v180 — Il finale, e nomi e leader reali giusti per ogni anno

- Con i nomi reali accesi, scegliendo un anno alcuni partiti uscivano storpiati («Svizzero Svizzero Svizzero»), con il nome di un partito straniero (il PLI diventava belga) o con un nome di un'altra epoca («RPR / UMP» nel 1981). Ora un testo già tradotto non si ripassa, e i nomi veri di un Paese non si confondono più con quelli di fantasia di un altro (`mknomi.py`).
- Nuovo foglio «Nomi per epoca» nell'Excel (da `nomi_epoche.py`): lo stesso partito prende il nome vero di quegli anni, nella scelta dell'anno e nella storia lunga.
- Nel 1994 mancava il Partito Socialista Italiano.
- Anche i leader reali seguono l'anno: corrette 225 coppie partito-anno sbagliate (`CAPI` in `nomi_epoche.py`).
- Il finale (`more196.js`): quando la storia lunga arriva a oggi si apre il confronto tra la tua storia e quella vera. Uno tra 12 epiloghi, la distanza dai libri da 0 a 100, le svolte, chi ha governato da te e nella realtà, voto per voto, il Paese che lasci. Gli epiloghi scoperti restano in un album. «La tua storia fin qui» si apre in ogni momento dal Quadro.
- In Austria, Irlanda, Svizzera, Canada, Finlandia, Paesi Bassi, Grecia e Spagna gli scenari del dopoguerra partivano con 1-4 leggi in vigore: ora sono almeno 5, con norme dell'epoca (`more98.js`).
- Il ripasso delle richieste senza una prova propria: `bots/prova-richieste.js` (proteste, colpi di Stato, regimi, titoli di Stato, organismi internazionali, scissione, ordine e filtri delle leggi, leggi in vigore ovunque, Quirinale solo in Italia, trattative con i creditori, moneta, livelli).
- Altre prove: `bots/prova-nomi-anni.js` (tutti i 388 anni di 19 Paesi), `bots/prova-finale.js`. Misure: `bots/misura-v180-ripasso.txt`.
- Fuori da questa versione: la storia lunga di Romania, Svezia e Stati Uniti.

## v179 — Partiti più specifici

- Prima tutti i partiti avevano le stesse tre correnti («Ala moderata», «Ala radicale», «Area del leader»). Ora ogni partito ha una descrizione e tre correnti con un nome, una richiesta, un tema e una base sociale (`more195.js`).
- 504 partiti su 748, contando tutti gli scenari, hanno correnti scritte apposta, spesso diverse a seconda dell'epoca (`correnti195.txt`). Gli altri le prendono dalla famiglia politica (`famiglie195.txt`); se l'etichetta è generica si aggiungono i tratti letti dalle posizioni.
- Al governo una legge sul tema di una corrente, o che aiuta la sua gente, la rende contenta; se la colpisce la allontana. Dare spazio a una corrente avvicina un poco i suoi elettori, una volta all'anno.
- In Rapporti si legge chi vota ogni partito e dove è forte, calcolato sulla partita in corso. Nella scelta del partito c'è la descrizione al posto dell'etichetta.
- Prove: `bots/prova-partiti.js`. Misure: `bots/misura-v179-partiti.txt`.

## v178 — In Arcade il governo può di nuovo cadere

- Con gli aiuti della v177 in Arcade il governo non cadeva mai. Le cadute vengono quasi tutte dalle mozioni di sfiducia, che in Arcade partivano solo sotto 30 di gradimento: ora partono sotto 46, in Facile sotto 41 (`more144.js`).
- Gli sgarbi agli alleati pesano come in Normale (`more194.js`).
- Le regole del voto non cambiano. Misure: `bots/misura-v178-cadute.txt`.

## v177 — Arcade e Facile anche al governo

- **Il difetto:** la difficoltà aiutava in campagna e nelle trattative, ma una volta a Palazzo gradimento, voti in aula e punti di capitale erano quelli di Normale.
- **Arcade** (`more194.js`): un punto di capitale in più a trimestre, errori che pesano meno della metà, gradimento che risale in fretta, altri partiti ben disposti verso le tue leggi.
- **Le elezioni non cambiano:** la soddisfazione dovuta agli aiuti è tenuta in un conto a parte (`S.li194`) e il voto non la conta.
- **Facile:** gli stessi aiuti a metà forza, senza il punto in più.
- **Legge di bilancio bocciata:** in Arcade e Facile si corregge e si ripresenta nello stesso trimestre.
- Normale e Difficile non cambiano. Prove: `bots/prova-palazzo-facile.js`, `bots/governare.js`. Misure: `bots/misura-v177-governare.txt`.

## v176 — La storia lunga da un anno a scelta

- **Da che anno cominci** (`more193.js`): nella storia lunga, dopo il Paese, si sceglie il decennio e poi l'elezione. Ci sono tutte le elezioni vere dei 19 Paesi: 388 partenze.
- **Ogni anno ha il suo Paese:** partiti e leader di allora, quote del voto vero, seggi del Parlamento uscente, governo alla vigilia, legge elettorale, leggi in vigore, moneta, debito, Unione europea e NATO. Le scelte degli anni prima risultano già fatte da chi c'era.
- **Come nasce la fotografia:** il gioco ripercorre in silenzio la storia fino a quell'anno e la calibra sui voti veri; dove in quell'anno comincia uno scenario, usa i dati dello scenario. Si può partire dal leader, con il proprio nome, da deputato o con un partito creato da sé.
- **Leader italiani in più** (`more172.js`, `nomi_reali.py`): socialisti, missini, repubblicani, liberali e socialdemocratici cambiano segretario negli anni giusti, anche con i nomi reali.
- **Correzioni:** il PIL irlandese del 1948 veniva arrotondato a zero; nella storia lunga il deficit d'epoca non supera più il 15% del PIL; la Repubblica Ceca del 2006 aveva due partiti con lo stesso nome.
- **Legge di bilancio negli scenari storici** (`build68.py`): prima del 2026 il gioco non riconosceva l'autunno e la sessione di bilancio non si apriva mai, in nessuno scenario storico né nella storia lunga. Ora si apre ogni autunno; se la manovra non passa scatta l'esercizio provvisorio, come nelle partite di oggi. Prova: `bots/prova-bilancio-storico.js`.
- **Referendum negli scenari storici:** quelli chiesti prima del 2026 finivano in calendario per la primavera del 2026; ora si vota la primavera seguente.
- **Governi tecnici:** due partite su 432 si interrompevano con un errore quando un evento toccava il carisma di un governo senza partito; corretto.
- **Partiti medi** (`more171.js`): partendo da un anno a scelta entravano al governo troppo di rado; ora 43% in Normale e 30% in Difficile (prima 37 e 21).
- Restano spenti prima del 2026, perché parlano di oggi: Consigli europei, vertici NATO e G7, stoccaggi di gas, elezioni comunali, giudizi delle agenzie di rating.
- Prove nuove: `bots/prova-saga-anni.js` (ogni partenza contro i libri, più partite giocate), `bots/prova-anni-schermo.js` (telefono), `bots/quote-anni.js` (difficoltà). Misure: `bots/misura-v176-anni.txt`.

## v175 — Storia lunga: Paesi Bassi, Norvegia, Polonia

- **Paesi Bassi dal 1946, Norvegia dal 1945, Polonia dal 1991**, fino a oggi (`more190.js`, `more191.js`, `more192.js`): 79 passaggi della vita dei partiti e 66 momenti d'epoca con tre scelte ciascuno.
- **Tre scenari nuovi**, giocabili anche da soli: Paesi Bassi 1946, Norvegia 1945, Polonia 1991 (tredici liste, compresa quella degli amici della birra).
- **Paesi Bassi:** la Camera passa da 100 a 150 seggi nel 1956; NATO nel 1949, Comunità europea nel 1958, euro nel 1999. **Norvegia:** leggi elettorali del 1945, 1953 e 1989; sull'Europa decide il referendum del 1994. **Polonia:** nessuna soglia nel 1991, soglia del 5% dal 1993; NATO nel 1999, Unione europea nel 2004.
- **Monete dell'epoca:** fiorini, corone, vecchi złoty fino al 1994 e nuovi dal 1995 (diecimila per uno).
- **Tassi polacchi** (`more171.js`): partendo dall'inflazione al 60% del 1991, il costo del debito restava al 19% anche nel 2005; ora scende con gli anni.
- **Coalizioni olandesi** (`more171.js`): nella storia lunga chi riceve l'incarico cerca prima una maggioranza vera, e se un alleato esce e i seggi non bastano il governo cade. Guidando un partito piccolo i governi di minoranza passano da 11 su 40 a 0 su 42.
- **Leggi in vigore:** la leva obbligatoria non manca più negli scenari olandesi fino al 1997 e in quelli polacchi fino al 2009; università polacca gratuita anche prima del 1997.
- **Temi del dibattito con il nome della loro epoca**, in tutti gli scenari storici: nel 1946 si parla di «Energia e materie prime», non di «Clima ed energia».
- **Difficoltà:** in questi tre Paesi i grandi partiti hanno alleati più esigenti, i medi entrano più spesso al governo (`fatica` nei tre moduli).
- Misure: `bots/misura-v175-saga.txt`.

## v174 — Leggi, economia e storia lunga di Finlandia, Irlanda, Giappone

**Leggi**
- **96 leggi nuove** (`more188.js`): 51 di oggi e 45 d'epoca o quasi (riforma agraria, divorzio, Statuto dei lavoratori…). Due sono solo americane e si vedranno con la storia lunga degli Stati Uniti.
- **Conti ed effetti rivisti:** 89 leggi con costi o entrate corretti (abolire l'IRAP costava lo 0,1% del PIL, ora lo 0,8), 145 con effetti economici cambiati; quelle che toccano la disoccupazione passano da 10 a 37.
- **Ogni legge alla sua epoca:** anche le leggi già in vigore all'inizio seguono l'anno dello scenario.

**Economia** (`more189.js`)
- **Subito:** spesa, tagli e tasse decisi con una legge muovono il PIL (prima cambiavano solo deficit e debito). L'effetto è più forte in recessione, più debole se l'economia corre troppo.
- **Nel tempo:** le riforme alzano la crescita un po' per volta, a regime in 3–4 anni; oltre mezzo punto ognuna rende meno.
- **Si vede:** ogni legge ha il riquadro «Effetti sull'economia»; nuovi filtri (fa crescere, crea lavoro, frena i prezzi) e ordine per crescita; in Economia tre pulsanti portano a quelle leggi.
- Prove nuove: `bots/prova-leggi.js` (tutte le leggi in 98 scenari) e `bots/prova-crescita.js` (la stessa partita con e senza una legge).

**Storia lunga**

- **Finlandia dal 1945, Irlanda dal 1948, Giappone dal 1955**, fino a oggi (`more185.js`, `more186.js`, `more187.js`): 66 passaggi della vita dei partiti e 85 momenti d'epoca con tre scelte ciascuno.
- **Tre scenari nuovi**, giocabili anche da soli: Finlandia 1945, Irlanda 1948, Giappone 1955.
- **Irlanda:** la Camera cresce con la popolazione (147 seggi nel 1948, 174 dal 2024); ingresso in Europa nel 1973. **Finlandia:** Europa nel 1995, NATO nel 2023. **Giappone:** collegi da tre a cinque seggi fino alla riforma del 1994, poi la legge attuale.
- **Monete dell'epoca:** marchi finlandesi (nuovi, anche prima del 1963), sterline irlandesi, yen.
- **Corretto nel motore** (`more171.js`): un partito nato da una fusione, se ne faceva una seconda senza cambiare nome, tornava a chiamarsi come prima della nascita e perdeva il filo della sua storia. Tra i Paesi già pubblicati non capitava a nessuno.
- **Previsione di voto:** nell'elenco delle leggi il pallino, il filtro «ha i voti» e il riquadro aperto ora dicono lo stesso; prima in circa una legge su cento si contraddicevano.
- **Difficoltà:** in questi tre Paesi gli alleati sono più esigenti anche con un partito grande (`fatica` nei tre moduli); gli altri Paesi non cambiano.
- Misure: `bots/misura-v174-saga.txt`.

## v173 — La storia lunga: Svizzera, Danimarca, Repubblica Ceca

- **Svizzera dal 1947, Danimarca dal 1945, Repubblica Ceca dal 1990**, fino a oggi (`more182.js`, `more183.js`, `more184.js`): 65 passaggi della vita dei partiti e 79 momenti d'epoca con tre scelte ciascuno.
- **Tre scenari nuovi**, giocabili anche da soli: Svizzera 1947, Danimarca 1945, Repubblica Ceca 1990.
- **Svizzera:** il governo è dei primi quattro partiti. Finora chi giocava lo guidava appena entrava tra i quattro, anche col 12%; nella storia lunga, in Normale e Difficile, lo guida il primo per seggi e gli altri tre hanno i loro ministri (`more110.js`). In Facile e Arcade, e negli scenari svizzeri singoli, resta come prima.
- **Danimarca:** la firma del patto atlantico nel 1949 è una scelta; ingresso in Europa nel 1973; la corona resta. **Repubblica Ceca:** NATO nel 1999, Unione europea nel 2004; la corona resta (`noeuro` in `more171.js`: l'euro non arriva da solo, si può chiedere da Esteri).
- **Monete dell'epoca:** franchi, corone danesi, corone cecoslovacche.
- Prove aggiornate: `prova-saga`, `prova-saga-dati`, `prova-saga-isola`, `prova-saga-livelli` (chi guida in Svizzera). Misure: `bots/misura-v173-saga.txt`.

## v172 — La storia lunga: Austria, Belgio, Canada

- **Austria dal 1945, Belgio dal 1946, Canada dal 1945**, fino a oggi (`more179.js`, `more180.js`, `more181.js`): 61 passaggi della vita dei partiti e 77 momenti d'epoca con tre scelte ciascuno.
- **Tre scenari nuovi**, giocabili anche da soli: Austria 1945, Belgio 1946, Canada 1945.
- **Austria:** occupata fino al 1955, poi neutrale e fuori dalla NATO; nell'Unione europea dal 1995 solo se nel 1994 vince il Sì.
- **Belgio:** cattolici, liberali e socialisti nascono nazionali e si dividono per lingua nel 1968, 1972 e 1978. Da allora prendono voti solo nella loro parte del Paese e a Bruxelles (`dove` e `resta` in `more171.js`). Se guidi il partito puoi trattenere l'altra metà.
- **Canada:** collegi secchi; il radicamento cambia con gli anni (`luoghi`): l'Ovest ai conservatori dal 1958, il Québec contendibile dal 1984.
- **Partiti medi:** nella storia lunga, in Normale e Difficile, chi forma il governo prova spesso a farlo senza un partito medio come il tuo (`fuori` in `more171.js`). Prima entravano troppo spesso.
- **Corretto, era già online:** chi raccoglieva i voti di un partito che chiude perdeva il legame con la propria Regione; quattro dettagli storici in eventi di Francia e Regno Unito; «Elezioni tra 1 trimestri».
- **Prove ripetibili:** con lo stesso seme i giocatori automatici fanno ora la stessa identica partita (prima l'orologio e il caso interno del gioco sfuggivano). `prova-saga-dati` controlla anche ogni effetto di ogni scelta e la divisione del Belgio, e accetta i Paesi da provare. Misure: `bots/misura-v172-saga.txt`.

## v171 — La storia lunga: Francia, Germania, Regno Unito

- **Francia dal 1958, Germania dal 1949, Regno Unito dal 1945**, fino a oggi (`more176.js`, `more177.js`, `more178.js`): 87 passaggi della vita dei partiti e 71 momenti d'epoca con tre scelte ciascuno.
- **Due scenari nuovi**, giocabili anche da soli: Francia 1958 e Germania Ovest 1949.
- **Francia:** il Presidente resta in carica sette anni fino al referendum del 2000, poi cinque; prima elezione diretta nel 1965. Chi è già all'Eliseo parte avanti e gli estremi al ballottaggio trovano un muro. Nel 1985 si può passare alla proporzionale, che dopo il voto viene cancellata se cambia il governo.
- **Germania:** soglia del 5% in un solo Land nel 1949 (`de49`), in tutto il Paese dal 1953; nel 1955 si decide se avere un esercito; con la riunificazione arrivano i Länder dell'Est e i loro governi regionali.
- **Regno Unito:** ingresso in Europa deciso nel 1971, referendum nel 1975 e nel 2016. Se vince «Restare» la crisi dell'uscita non arriva.
- **Corretto, era già online:** in 59 momenti delle storie di Italia, Spagna, Portogallo e Grecia i governi guidati dal computer facevano la scelta sbagliata per il loro colore politico (per esempio rifiutavano il patto della Moncloa).
- **Corretto, era già online:** il Regno Unito del 1945 risultava già nell'Unione europea; sei date di partiti portoghesi e greci; i morti del terremoto di Salonicco (45, non 49).
- **Stanchezza del potere**, solo nella storia lunga: chi guida il governo da più di due anni perde un po' di elettori ogni trimestre, fino a tornare verso il 20%; una parte passa al primo avversario, e dopo il voto gli alleati sono meno disposti a tornare con lui. Vale per te e per gli avversari, pesa in Normale e Difficile, poco in Facile; in Arcade il tuo partito non ne risente. Cambiare leader o stare all'opposizione la fa scendere. Serve perché chi partiva forte restava in testa per decenni.
- **Finestra del voto in Aula:** se la previsione non si può disegnare, si vota lo stesso.
- Prove nuove: stanchezza in `prova-saga-livelli`, conteggi dei voti in `prova-conteggi`. Prove aggiornate: `prova-saga`, `prova-saga-dati`, `prova-saga-isola`, `prova-bivi` sui tre Paesi nuovi. Misure: `bots/misura-v171-saga.txt`.
