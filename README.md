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
python3 build68.py            # produce palazzo_v68.html (include more73.js)
python3 assemble.py 68        # scrive index.html, palazzo-iphone/ipad/mac.html e aggiorna la cache di sw.js
python3 pack.py palazzo_v65.html palazzo_v65.html 65   # aggiorna offline/, out/, pwa/ e lo zip (serve la cartella pwa/ già presente)
```

`build68.py` parte da `palazzo_v52.html` (base del gioco) e vi aggiunge, in ordine, i moduli `more53.js` … `more73.js`, i dati delle città (`cities64*.txt`) e alcune correzioni. Ogni modulo è una funzione autonoma che aggiunge o sostituisce una parte del motore.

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
