# Palazzo e Piazza

Simulatore politico in italiano, in un solo file HTML. Sedici Paesi, 244 città vere, 52 scenari storici (nazionali e comunali), carriera da attivista a segretario. Partiti e leader sono di fantasia.

## Cosa c'è nel repository

| Cartella | Contenuto |
|---|---|
| `index.html` | Il gioco completo, un solo file: si apre con doppio clic, funziona offline |
| `dist/` | Versioni pronte: iPhone, iPad, Mac |
| `pwa/` | App per la schermata Home dell'iPhone (PWA con service worker) |
| `src/` | Sorgenti e script di costruzione (vedi sotto) |
| `tests/` | Script di prova automatici (motore di gioco in Node) |
| `data/` | Tabella Excel: partiti con nome vero, leader dell'epoca e link al simbolo; città; scenari |

## Come si ricostruisce il gioco

Servono Python 3. Da dentro `src/`:

```bash
python3 build68.py            # produce palazzo_v68.html (include more73.js e more74.js)
python3 assemble.py 68        # scrive index.html, palazzo-iphone/ipad/mac.html e aggiorna la cache di sw.js
python3 pack.py palazzo_v65.html palazzo_v65.html 65   # aggiorna offline/, out/, pwa/ e lo zip (serve la cartella pwa/ già presente)
```

`build68.py` parte da `palazzo_v52.html` (base del gioco) e vi aggiunge, in ordine, i moduli `more53.js` … `more74.js`, i dati delle città (`cities64*.txt`) e alcune correzioni. Ogni modulo è una funzione autonoma che aggiunge o sostituisce una parte del motore.

## Come si pubblica in privato su GitHub

```bash
git init
git add .
git commit -m "Palazzo e Piazza v65"
gh repo create palazzo-e-piazza --private --source=. --push
```

Senza `gh`: crea un repository privato vuoto sul sito, poi `git remote add origin <url>` e `git push -u origin main`.

Nota: GitHub Pages sui repository privati richiede un piano a pagamento (Pro, Team o Enterprise). Con il piano gratuito il repository privato serve per conservare e versionare il codice; per giocare apri `index.html` dal tuo computer o dall'iPhone.

## Prove automatiche

Gli script in `tests/` caricano il gioco in Node (`th.js`) ed eseguono partite complete: ad esempio `node tests/tall.js index.html 0 2` fa partire tutte le 244 città. Non sostituiscono una prova a mano.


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
