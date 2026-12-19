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
python3 build67.py            # produce palazzo_v67.html
python3 pack.py palazzo_v65.html palazzo_v65.html 65   # aggiorna offline/, out/, pwa/ e lo zip (serve la cartella pwa/ già presente)
```

`build67.py` parte da `palazzo_v52.html` (base del gioco) e vi aggiunge, in ordine, i moduli `more53.js` … `more72.js`, i dati delle città (`cities64*.txt`) e alcune correzioni. Ogni modulo è una funzione autonoma che aggiunge o sostituisce una parte del motore.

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
