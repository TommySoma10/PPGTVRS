# Valutazione del gioco (versione 129)

Come è stata fatta: partite giocate a mano nel browser (telefono 390x844 e computer 1280) in Italia, Milano, Regno Unito, Stati Uniti, Svizzera, Giappone, Spagna, Regno Unito 1997 e Francia 2022; 468 partite di giocatori automatici (`bots/`), con 255.861 finestre risposte e 1 senza risposta.
Lavoro: P = piccolo, M = medio, G = grande.

## 1. Rotto o confuso

| # | Problema | Prova | Perché conta | Proposta | Lavoro |
|---|---|---|---|---|---|
| 1 | A fine trimestre lo schermo non si aggiorna | Il pulsante «Chiudi la settimana» non cambia nulla alla 13ª settimana; si ripreme e si perde un turno | Il giocatore perde una settimana ogni trimestre e il primo turno di campagna | Aggiornare sempre lo schermo | P |
| 2 | Le mosse non dicono che cosa hanno fatto | Attacco al governo giudicato «strumentale»: scritto solo nel diario in fondo | Senza risposta non si impara a giocare | Avviso dopo ogni mossa, con voti, gradimento, fiducia | M |
| 3 | Scadenze nascoste | Le direttive europee con multa sono solo in Esteri; l'Agenda mostrava solo il voto | Si viene puniti senza essere avvisati | Tutte le scadenze in Agenda e in «Da fare ora» | P |
| 4 | Eventi fuori posto | «Terremoto nell'Appennino» in Giappone, fondi di Bruxelles negli Stati Uniti, vertice NATO in Svizzera, il sindaco di Milano che esce dalla NATO | Rompe la credibilità | Filtro per Paese, organismi e città | M |
| 5 | Mappa della notte elettorale sbagliata | Stati Uniti: caselle «YLV» e «GVX» al posto di California e Sud-Est; stesso difetto in Canada | Non si legge chi vince | Solo le regioni del Paese | P |
| 6 | Il riepilogo dà cause opposte al risultato | «Scende a 20,8%. Fattore: cresce la soddisfazione degli agricoltori» | Insegna cose false | Causa coerente con il segno, o da quale partito arrivano i voti | P |
| 7 | Il capitale politico è spiegato male | Il testo dice 3 a trimestre, in realtà fino a 9; i pallini si fermano a 4 su 7; a fine trimestre quelli avanzati spariscono | È la risorsa principale | Si conserva, si vede tutto, testo corretto | P |
| 8 | Elenco leggi: costo ambiguo | «Taglio dell'IVA» sembra gratis ma toglie entrate; 541 leggi senza ricerca | Si sceglie alla cieca | Effetto sui conti sempre scritto, ricerca, suggerite | M |
| 9 | Presentare una legge: 8-9 tocchi, stessa domanda due volte | «Disegno di legge / con fiducia» al passo 5 e poi in una finestra | Noia alla decima legge | Una sola domanda | M |
| 10 | Conti e leggi scollegati | Dopo «IVA −2 punti» i Conti mostrano ancora IVA 22% | Sembra che la legge non funzioni | Collegare le aliquote | M |
| 11 | La multa europea non aveva effetto | Il deficit veniva ricalcolato subito dopo | Conseguenza finta | Costo vero per un anno | P |
| 12 | Riquadri vuoti, pulsante «Ritmo» inutile in campagna, «1 deputati» | Schermate | Dà idea di trascuratezza | Pulizia | P |

## 2. Sbilanciato

| # | Problema | Prova | Perché conta | Proposta | Lavoro |
|---|---|---|---|---|---|
| 1 | Governare bene porta al 60% | Da 25,5% dopo una legislatura: facile 60,3 · normale 58,2 · difficile 55,8 | Nessuna sfida e la difficoltà non conta | Una regola sola: più sei cresciuto, più è difficile crescere | M |
| 2 | Quasi impossibile perdere | 288 partite di 2 legislature: 0 sconfitte. In 24 anni: chi fa leggi impopolari perde nel 50-100% dei casi ma dopo 11-17 anni; chi non fa niente non perde mai | Senza rischio le scelte non pesano | Il partito chiede conto dei risultati; fuori dal Parlamento due volte, fine | M |
| 3 | Campagna troppo generosa | Facile +14, normale +12, difficile +9,5 punti | Avevi chiesto 8-10 al massimo in facile | Tetto per difficoltà | P |
| 4 | Chi perde il governo sale di 13 punti il giorno dopo | Germania, giocatore inerte: 21% alle urne, 34% nel primo sondaggio | Perdere conviene | I sondaggi ripartono dal risultato vero | M |
| 5 | Il gioco a settimane dava il triplo delle azioni | 9 punti a trimestre contro 3 | Le mie prove precedenti usavano i trimestri: **la taratura delle versioni 128 e 129 era sbagliata per chi gioca davvero** | Taratura rifatta a settimane | M |

## 3. Manca

| # | Cosa | Prova | Perché conta | Proposta | Lavoro |
|---|---|---|---|---|---|
| 1 | Modo di saltare le settimane vuote | Fino a 260 pressioni per legislatura, un autunno con un solo fatto in 13 settimane | Noia | «Avanza»: si ferma quando c'è qualcosa per te | M |
| 2 | Perché ho vinto o perso | La schermata dei risultati non lo dice | Non si impara e non si rigioca | «Perché è andata così», gruppo per gruppo | M |
| 3 | Fine partita senza un motivo per riprovare | C'è già il riepilogo, ma i «momenti decisivi» danno cause sbagliate («Il referendum è fra quattro settimane» +1,2) e l'unica uscita è «Nuova partita» | Poca voglia di rigiocare | Cause vere e tre modi di ripartire | M |
| 4 | Il tuo partito nell'intestazione | Si vede solo il gradimento del governo | È il numero che interessa | Sempre visibile, con la differenza dal voto | P |
| 5 | Lista delle cose da decidere in campagna | Coalizione, liste, slogan e programma si scelgono solo la prima settimana, sparsi in una pagina di 8.900 punti | Si perdono scelte importanti | Lista con quello che manca | P |
| 6 | Sondaggi sul referendum | Si fa campagna senza sapere come va | Scelta alla cieca | Previsione dei sì e dell'affluenza | P |

## Cosa toglierei o unirei (approvato e fatto nella v134)

- Unire **Statistiche, Storia ed Elettorato**, che ripetono gli stessi grafici.
- Unire le due schede di azioni dell'opposizione: «Mozione di sfiducia» e la piazza compaiono due volte.
- Un solo riquadro per esportare e importare le partite: oggi sono due.

## Mai provato

Safari su un iPhone vero, installazione come app, salvataggio nel cloud, suoni all'ascolto.

Provati dopo la valutazione, con Chromium: uso senza rete e contenuto dei file esportati e importati (`bots/prova-file.js`), carriera, segretario e sfida storica (`bots/prova-pulsanti.js`), testo grande in tutte le schede di governo.

## Stato alla versione 133

Fatti: tutti i punti delle parti 1 e 2 e della parte 3, versioni 130-133.

Trovati strada facendo e corretti: un comizio valeva quasi 3 punti nazionali e le prime mosse esaurivano la campagna; i file esportati da un riquadro venivano rifiutati dall'altro; con il testo al massimo alcune righe uscivano dallo schermo.

Sei legislature, 2 partite per caso (Italia e Germania), partito grande che parte da 27,8%:

| Stile | Facile: 1ª elezione, ultima, perse | Normale | Difficile |
|---|---|---|---|
| Competente | 35,7 · 28,5 · 0% | 31,4 · 30,8 · 0% | 28,7 · 22,7 · 0% |
| Spendaccione | 21,4 · 22,4 · 0% | 17,7 · 27,2 · 0% | 18,0 · 17,8 · 0% |
| Ripetitivo | 23,8 · 24,1 · 0% | 25,0 · 22,0 · 50% | 23,3 · 27,0 · 0% |
| Inerte | 19,6 · 25,6 · 0% | 19,0 · 15,0 · 100% | 21,7 · 17,5 · 50% |
| Impopolare | 14,2 · 14,2 · 100% | 14,4 · 14,6 · 100% | 16,3 · 16,3 · 100% |

Con 2 partite per caso le percentuali di sconfitta sono indicative. L'opportunista è stato misurato solo in normale e su 2 legislature. Chi spende senza freni perde voti ma non perde mai la guida del partito: da rivedere.

## Stato alla versione 134

Fatti: opposizione con impegno verso il partito, unione delle schede doppie, schermata iniziale più corta, dati della Svizzera.

Guida del partito persa entro 5 legislature (Italia e Germania, 4 partite per caso, quindi indicativo):

| Stile | Facile: governo, opposizione | Normale | Difficile |
|---|---|---|---|
| Competente | 0% · 25% | 25% · 50% | 0% · 25% |
| Spendaccione | 25% · 50% | 0% · 25% | 25% · 50% |
| Inerte | 0% · 100% | 25% · 100% | 50% · 50% |

Con 12 partite (normale, opposizione, 4 legislature, tre Paesi) e un competente che dopo un impegno mancato sceglie quello prudente: competente 8%, spendaccione 33%.

Trovati strada facendo: 95 leggi su 487 (partito di destra svizzero) costavano più di 3 punti di unità del proprio partito senza alcun avviso. Ora la riga compare prima di presentare la legge.

Da rivedere: in normale lo spendaccione al governo non ha perso il posto in 4 partite su 4 (scende da 27,5% a 18,5%); le leggi già in vigore di fatto negli altri Paesi esteri possono ancora essere proposte.

## Stato alla versione 135

Fatti: personalità dei leader e dei parlamentari verificate una per una, caratteristiche del partito.

Guida persa in normale entro 3 legislature (Italia e Germania, 10 partite per caso), v134 → v135:

| Stile | Al governo | All'opposizione |
|---|---|---|
| Competente | 0% → 0% | 30% → 20% |
| Spendaccione | 0% → 0% | 30% → 40% |
| Inerte | 10% → 0% | 50% → 60% |

Radicamento 20 contro 80: circa 2,7 punti in una campagna. Credibilità e chi paga: pochi decimi di punto in campagna, ma cambiano alleanze, unità e inchieste.

Da rivedere: chi governa male perde voti ma non la guida del partito (0 su 20 tra spendaccione e inerte al governo in normale).

## Stato alla versione 136

Fatto: chi governa male rischia il posto. Guida persa entro 3 legislature, 12 partite per caso, Italia, Germania e Spagna (prima, al governo in normale: 0% per tutti):

| Stile | Normale: governo · opposizione | Difficile |
|---|---|---|
| Competente | 8% · 0% | 0% · 25% |
| Spendaccione | 50% · 58% | 75% · 50% |
| Inerte | 67% · 42% | 42% · 58% |

In facile, solo dal governo, 9 partite per caso: 0%, 44%, 33%.

## Stato alla versione 137

Fatto: opposizione più viva. Eventi con scelta all’anno, stando all’opposizione, partita a settimane:

| Paese | Prima | Dopo | Silenzio più lungo, prima → dopo |
|---|---|---|---|
| Italia | 6,0 | 14,8 | 32 → 11 settimane |
| Germania | 9,6 | 15,9 | 24 → 10 |
| Spagna | 8,3 | 15,2 | 30 → 12 |
| Polonia | 7,3 | 14,6 | 33 → 16 |

Prezzo: in 5 anni circa una scelta su sette (11-16%) è già stata vista. Al governo le scelte sono 9-15 l’anno.

## Stato alla versione 138

Fatto: persone con carattere e tre strade dopo la sconfitta. 162 partite, 3 legislature, Germania, Spagna, Polonia, senza errori. Guida del partito persa almeno una volta (partiti grandi, governo e opposizione insieme, 12 per caso):

| Stile | Facile | Normale | Difficile |
|---|---|---|---|
| Competente | 0% | 0% | 8% |
| Spendaccione | 75% | 58% | 67% |
| Inerte | 25% | 58% | 75% |

In minoranza le scelte contano (96 prove per strategia): stare fermi riporta al comando nel 14% dei casi, scegliere a caso nel 39%, scegliere con criterio nel 64%. Un partito appena fondato e guidato bene passa dal 9,6% al 13,6% alla prima elezione se nasce da un partito di governo, dal 5,9% al 7,8% se nasce dall’opposizione (9 partite per caso).

## Stato alle versioni 139 e 140

Fatto: piani degli altri leader, informazione e disinformazione. 162 partite, 3 legislature, Italia, Francia, Polonia, senza errori. Guida del partito persa almeno una volta (partiti grandi, governo e opposizione insieme, 12 per caso):

| Stile | Facile | Normale | Difficile |
|---|---|---|---|
| Competente | 0% | 0% | 0% |
| Spendaccione | 83% | 50% | 75% |
| Inerte | 33% | 83% | 67% |

In nove anni chi risponde ai piani ne subisce circa uno, chi li ignora nove. Mentire sempre costa (40 partite per caso, otto Paesi, partito di governo, due legislature): gradimento medio da 48,3 a 41,7, seconda elezione da 28,5% (±1,1) a 25,5% (±1,3), guida persa in 6 partite su 40 contro nessuna. Prima della correzione mentire non costava nulla.

Resta aperto: chi gioca bene non perde quasi mai la guida del partito nemmeno in difficile, anche se può perdere le elezioni.

## Stato alla versione 141

Fatto: schermate a elenco. Lunghezza in schermi di telefono (390×844) e parole visibili, Italia, al governo:

| Schermata | Prima | Dopo |
|---|---|---|
| Partito | 8,7 schermi, 1.178 parole | 1,9 schermi, 192 parole |
| Oggi | 5,1 schermi, 723 parole | 3,0 schermi, 331 parole |
| Costituzione | 5,7 schermi, 750 parole | 2,1 schermi, 224 parole |
| Dati | 6,0 schermi, 524 parole | 2,2 schermi, 193 parole |
| Rapporti | 4,1 schermi | 1,8 schermi |
| Media | 3,8 schermi | 2,3 schermi |
| Esteri | 3,6 schermi | 2,0 schermi |

Restano lunghe: Bilancio (4,0 schermi), Ministri (3,3), Economia (3,1), Leggi (2,7-3,1), Notizie (2,8-3,2).

## Stato alla versione 142

Fatto: campagna viva, avversari più bravi, sfidante interno che si muove.

Punti guadagnati o persi in una campagna di otto settimane, partito grande, sei Paesi, 12 campagne per caso:

| Difficoltà | Versione | Gioca bene | A caso | Sempre la stessa mossa | Non fa nulla |
|---|---|---|---|---|---|
| Normale | 141 | +4,7 | +0,7 | −2,1 | −2,5 |
| Normale | 142 | +4,5 | +0,4 | −1,5 | −3,8 |
| Difficile | 141 | +2,5 | −1,5 | −2,0 | −3,6 |
| Difficile | 142 | +2,5 | −2,2 | −3,6 | −4,4 |

Errore di ogni valore: circa ±1 punto. Con un partito grande al governo la campagna in difficile rende quindi come prima a chi gioca bene, anche se ora le sue mosse non sono più ridotte: sono gli avversari a compensare. La differenza si vede dall'opposizione (chi gioca bene: da +2,7 a +0,9; chi non fa nulla: da −6,0 a −9,0) e nelle partite intere.

Partite intere (tre legislature, giocatore bravo, otto Paesi, 8 partite per caso, nessun errore):

| Difficoltà | Parte da | Al governo dopo il voto | Guida del partito persa |
|---|---|---|---|
| Facile | governo | 63% | 0 su 8 |
| Facile | opposizione | 63% | 0 su 8 |
| Normale | governo | 67% | 0 su 8 |
| Normale | opposizione | 40% | 0 su 8 |
| Difficile | governo | 52% | 2 su 8 |
| Difficile | opposizione | 21% | 1 su 8 |

Con otto partite per caso l'incertezza è larga (circa ±17 punti sulle percentuali): vale l'ordine tra le difficoltà, non la cifra esatta. Alla versione 141, in difficile, su altre 16 partite: al governo 63% e 36%, guida persa 0 e 1.

Resta aperto: in difficile chi parte dall'opposizione governa dopo un voto su cinque. È una scelta, ma va provata da una persona.

## Stato alla versione 143

Fatto: spiegazioni di due righe la prima volta che si incontra una novità; Guida a indice invece di una pagina di circa 2.200 parole. Controllato con le prove automatiche (una volta sola, mai con la guida spenta, ogni finestra spiegata esiste) e a occhio su telefono e iPad, chiaro e scuro. Non provato con una persona che gioca per la prima volta: è la prova che conta di più.

## Stato alla versione 144

Fatto: le novità delle ultime versioni valgono anche da segretario e in carriera. Da segretario, due legislature, partito grande, sei Paesi, una partita per Paese:

| Stile | Difficoltà | Guida persa v142 | Guida persa v144 |
|---|---|---|---|
| Gioca bene | Normale | 2 su 6 | 0 su 6 |
| Gioca bene | Difficile | non misurato | 3 su 6 |
| Non fa nulla | Normale | 2 su 6 | 3 su 6 |
| Non fa nulla | Difficile | non misurato | 4 su 6 |

Il campione è piccolo: serve a vedere l'ordine, non le cifre. In città mancano ancora i piani degli altri leader: i testi parlano di governo nazionale e andrebbero riscritti.

## Stato alla versione 187

**Arcade**, 480 partite nuove, 40 per casella (tra parentesi la 186). Chi ragiona riesce nel 93-100% dei casi. Chi gioca discretamente: primo 93 (90), insegue 80 (70), medio 98 (85), piccolo 90 (23). Chi sceglie a caso: 78 (72), 63 (52), 48 (43), 90 (52). Al governo, 39 partite per stile: cade lo 0% (3) e il 5% di chi respinge tutto (18); gradimento a fine mandato 68-71 (62-65). Le quote di chi gioca a caso o discretamente sono quindi salite sopra la tabella approvata: era la richiesta.

**Facile, Normale e Difficile non cambiano**: 480 partite di elezioni identiche alla 186 casella per casella. Al governo in Normale, su 130 partite, resta premier il 59% in tutte e due le versioni; a Facile 85 (92) e Difficile 46 (46) su 26 partite, scarti da caso.

**Grandi riforme**: fatte con cura portano da 0 a 0,1 punti di crescita all'anno dopo sei anni e muovono il debito tra -5 e +3 punti (5 partite per riforma, indicativo). Fatte in fretta ne resta l'80%, rinviandole di continuo meno della metà.

**Paesi piccoli**: con i voti veri dell'ultima elezione i seggi distano in media al massimo 3 da quelli reali. Limiti: nessuno scenario storico, nessun anno a scelta; scaglioni d'imposta, popolazione delle città, date di alcune leggi e successori dei leader vengono da conoscenza generale e non sono stati verificati su una fonte.

## Stato alla versione 186

**Obiettivi**, 1.200 partite nuove, 100 per casella, con giocatori che trattano su leggi e manovra (tra parentesi la tabella): Facile grandi 73,5 (75), medi 64 (71), piccoli 65 (67); Normale 56,5 (58), 54 (50), 41 (42); Difficile 44,5 (42), 40 (33), 26 (25).

**Medio a Difficile, ricontrollato**: su 300 partite nuove 36%, identico con la 185; con tutte le 700 partite distinte 37% contro 33. È uno scarto vero ma piccolo, meno di una partita su 24, e dipende dal Paese (Francia 67%, Svezia 0%). Quattro ritocchi lievi non lo spostano (35-36%): lasciato com'è.

**Governare**, 180 partite, 0 errori: resta premier Arcade 90%, Facile 82, Normale 62, Difficile 38 (185: 90, 82, 62, 51; su 39 partite per livello la differenza a Difficile può essere caso). Il governo non cade quasi mai (0-3%) se si tratta.

**Trattare conta**: a Normale chi respinge tutto resta premier nel 46% dei casi, chi sceglie caso per caso nel 62%, chi dice sempre sì nel 54% (26 partite ciascuno: indicativo). Chi fa riforme dure resta premier nel 23-35% dei casi, ma il debito gli cresce di 0,4-1,2 punti invece di circa 2,5. Nessuna delle quattro risposte alla protesta domina.

**Prova nuova** (`bots/prova-v186.js`): circa 14.400 controlli in 30 Paesi e scenari, 0 falliti. Partite iniziate con 182, 184 e 185: si aprono e proseguono.

**Non provato**: telefono vero, Mac; la scalata e la storia lunga sono coperte dal collaudo ma non rimisurate nella difficoltà.

## Stato alla versione 185

**50 leggi nuove** su pensioni, crescita e tagli di spesa: 48.394 controlli in 104 Paesi e scenari, 0 errori.

**Commissione**: emendamenti che contano da 2,2 a 3,3 per legge (861 leggi, le stesse nelle due versioni). La difficoltà di far passare una legge non cambia: 80% respingendo tutto (prima 80), 89% accogliendo gli alleati (88), 97% scegliendo bene (98). Dall'opposizione un emendamento passa in media nel 30% dei casi, da alleati nel 50-60%.

**Governare**, 180 partite per versione, 0 errori: gradimento e leggi approvate uguali entro 2 punti. Resta premier: Arcade 90% (82), Facile 82 (82), Normale 62 (59), Difficile 51 (41), su 39 partite per livello.

**Obiettivi**, 1.200 partite nuove, 100 per casella (tra parentesi la tabella): Facile grandi 74,5 (75), medi 64 (71), piccoli 65 (67); Normale 59,5 (58), 49 (50), 44 (42); Difficile 45 (42), 43 (33), 25 (25). Il medio a Difficile era al 34% su 200 partite con la 184: insieme fa 37%.

**Non provato**: telefono vero, Mac; i giocatori automatici non rispondono agli emendamenti durante le partite intere.

## Stato alla versione 184

Indicatori dei partiti: 802 partiti in 108 Paesi e scenari, 0 errori. Radicamento e credibilità mostrati alla scelta sono gli stessi della partita; aprire la scheda non cambia la partita. Le leggi votate per convinzione vanno dal 2% al 95% secondo il partito (metà dei partiti sotto il 39%).

**Difficoltà dopo gli otto temi**, 1.600 partite nuove, 200 per casella, 0 errori (tra parentesi la tabella):

| Partito | Normale | Difficile |
|---|---|---|
| Grande, primo in partenza | 62% | 52% |
| Grande, che insegue | 50% | 32% |
| Grande, media | 56% (58) | 42% (42) |
| Medio | 50% (50) | 34% (33) |
| Piccolo | 48% (42) | 25% (25) |

Arcade e Facile, 150 partite per casella: 91,5/88/89 (92/89/88) e 74,5/69/63 (75/71/67); il piccolo a Facile, su 350 partite, 65%.

**Storie lunghe**, 36 partite nuove in sei Paesi e le stesse 36 con la 183, 0 errori: grandi 73/60/52% (prima 73/56/44), medi 62/57/30% (prima 64/56/42) a Facile/Normale/Difficile. Sei partite per Paese: scoprono guasti grossi, non misurano la difficoltà del singolo Paese. Sui piccoli i casi sono troppo pochi (14-21).

**Non provato**: telefono vero, schermate su Mac, storie lunghe degli altri sedici Paesi dopo questa taratura.

## Stato alla versione 183

Scaglioni variabili: 4.310 controlli in 104 Paesi e scenari, 0 errori (dividere non cambia le tasse di nessuno finché non si tocca un'aliquota; l'aliquota unica proposta rende quanto oggi entro 0,3 punti di PIL). Nomi reali: 724.597 testi di legge letti, nessuno con un cognome vero al posto di una parola.

**Resta da decidere**: la legge «Riforma dell'imposta sul reddito» e la scheda Imposte toccano la stessa imposta con due conti separati, e gli effetti si sommano.

## Stato alla versione 182

**Storia lunga in Svezia, Romania e Stati Uniti**, partite nuove dopo la taratura (tra parentesi la tabella; 0 errori):

| Paese | Partito | Facile | Normale | Difficile |
|---|---|---|---|---|
| Svezia | grande | 68% (75) | 46% (58) | 45% (42) |
| Svezia | medio | 58% (71) | 53% (50) | 21% (33) |
| Svezia | piccolo | 71% (67), 14 casi | 70% (42), 10 casi | 19% (25) |
| Romania | grande | 84% (75) | 55% (58) | 74% (42) |
| Romania | medio | 62% (71) | 48% (50) | 30% (33) |
| Romania | piccolo | 75% (67), 8 casi | 37% (42) | 40% (25) |
| Stati Uniti | grande | 70% (75) | 59% (58) | 42% (42) |

**Fuori tabella**: in Romania il partito del 1990 parte dal 66%, come nella realtà, e nei primi due voti vince a ogni livello; in Difficile, su altri due giri con valori quasi uguali, i grandi avevano fatto 45% e 21%. In Svezia i medi in Difficile restano sotto (21% contro 33): i socialdemocratici governano spesso da soli. Negli Stati Uniti i partiti medi e piccoli non vincono quasi mai (0 su 20 in Difficile): si vota in collegi secchi, e la tabella lì non si applica.

**Verifica dei dati**: 53 anni di partenza, distanza media dai voti veri 0,06 punti (massima 0,22). In Svezia e Romania si vota negli anni veri. Leader reali: 275 su 298 con una fonte; gli altri 23 li conosco ma non ho trovato conferma automatica.

**Non misurato in questa versione**: telefono vero (solo schermo simulato); Arcade in Romania con poche partite (30 elezioni).

## Stato alla versione 181
**Leader reali**: 2.955 coppie partito-anno in 19 Paesi. 2.463 (83%) coincidono con una fonte con le date, 426 (14%) hanno conferma solo del partito, 66 (2%) sono senza conferma automatica. I meno coperti: Italia (60% con date), Francia (68%), Svizzera (69%). 35 delle 173 correzioni indicano un esponente vero del partito, senza la certezza che ne fosse il capo (asterisco in `nomi_epoche.py`).

**Alleato minore al governo** (114 partite, giocatore competente): il governo cade nel 21% dei casi in Facile, 29% in Normale, 26% in Difficile. Prima, su 304 partite, tra 0 e 3%.

**Scalata, alla guida entro 8 anni** (120 partite nuove per livello, tra parentesi la tabella): Facile 70% (71), Normale 54% (50), Difficile 34% (33). Prima, su 200 partite: 85, 57, 43.

**Storia lunga in Facile, partendo da un anno a scelta** (450 partite nuove; tra parentesi la tabella): grandi 80% (75), medi 69% (71), piccoli 69% (67). Prima: 90, 84, 74.

**Storia lunga in Facile, intera dal dopoguerra** (24 partite nuove, 240 elezioni in Belgio, Germania e Norvegia): grandi 72% (75), medi 67% (71), piccoli 70% (67; solo 10 casi). La prima taratura, fatta sugli anni a scelta, qui era troppo dura (55% e 47%, 12 partite): ora i due modi hanno valori separati (`easy` ed `easyA` in `more171.js`). In Italia (8 partite, 80 elezioni): grandi 81%, medi 68%, piccoli 78%.

**Storia lunga in Arcade** (16 partite, 160 elezioni, quattro Paesi): grandi 98% (92), medi 96% (89), piccoli 100% (88; 13 casi).

**Non misurato in questa versione**: la prova su un telefono vero (solo schermo simulato), la scalata in Arcade dopo i ritocchi (i suoi valori non sono cambiati).

## Stato alla versione 180
Nomi reali per anno: 388 anni di 19 Paesi, 2.976 partiti letti dalla schermata di scelta. Nessun nome ripetuto, straniero o di un'altra epoca tra quelli controllati (`bots/prova-nomi-anni.js`).

Leader reali: 225 coppie partito-anno corrette, in gran parte a memoria e non su una fonte per ognuna; quelli di alcuni partiti piccoli (soprattutto svizzeri) sono approssimativi.

**Partiti piccoli** (60 partite nuove per livello, giocatore che ragiona; tra parentesi la tabella): Arcade 90% (88), Facile 73% (67), Normale 47% (42), Difficile 27% (25).

**Campagna, crescita massima in 8 settimane** (18 partite per riga, grande partito, giocatore molto bravo): Facile +9,0 punti, Normale +4,5.

**Scalata del partito, alla guida entro 8 anni** (60 partite nuove per livello; tra parentesi la tabella): Arcade 90% (90), Facile 82% (71), Normale 43% (50), Difficile 43% (33). Con 60 partite il caso sposta di circa 6 punti in più o in meno, spesso anche 10: Normale e Difficile qui non si distinguono; su 399 partite della v164 erano 54% e 39%.

**Partite salvate con la v179** e riprese con «Continua»: 4 su 4 senza errori, compresa una storia lunga portata fino al finale (`bots/prova-ripresa.js`).

**Non misurato in questa versione**: il governo da alleato minore, la prova su un telefono vero (solo schermo simulato). Per la storia lunga il confronto con i governi veri vale per 18 Paesi: in Svizzera, dove il governo è collegiale, c'è un testo al posto del confronto.

## Stato alla versione 179
Partiti specifici: 306 terne di correnti diverse su 748 partiti (prima una sola per tutti), 504 scritte a mano, le altre per famiglia politica.

**Governare** (grande partito, 13 Paesi e scenari, 26 partite per riga, stessi semi; tra parentesi la v178):

| Giocatore | Livello | Governo caduto | Unità a fine mandato | Leggi approvate |
|---|---|---|---|---|
| Inesperto | Facile | 12% (12%) | 61 (59) | 85% (84%) |
| Inesperto | Normale | 19% (19%) | 58 (55) | 83% (83%) |
| Inesperto | Difficile | 31% (27%) | 57 (57) | 78% (80%) |
| Attento | Difficile | 4% (0%) | 73 (71) | 97% (97%) |

Differenze di un governo su 26: dentro il rumore. Scissioni nel partito del giocatore: nessuna in 360 partite, né prima né dopo; una corrente se ne va solo se trascurata a lungo. Non misurato: elezioni in partite intere (i voti cambiano solo, di poco, quando si dà spazio a una corrente).

## Stato alla versione 178
Governi caduti prima del voto (grande partito, 13 Paesi e scenari, 104 partite nuove per riga):

| Giocatore | Arcade | Facile | Normale |
|---|---|---|---|
| Inesperto | 3% | 12% | 28% |
| Attento | 1% | 0% | 2% |

In Arcade cadono soprattutto i governi di minoranza (Francia e Portogallo di oggi). Le elezioni vinte in partite intere non sono state rimisurate: le regole del voto sono quelle della v177.

## Stato alla versione 177
Arcade e Facile ora aiutano anche chi governa. Le elezioni restano difficili come prima.

**Governare** (grande partito, da capo del governo fino al voto, 13 Paesi e scenari, 26 partite per riga, stessi semi; tra parentesi la v176):

| Giocatore | Livello | Gradimento a fine mandato | Governo caduto | Bilanci approvati |
|---|---|---|---|---|
| Inesperto | Arcade | 65 (51) | 0% (19%) | 100% (84%) |
| Inesperto | Facile | 55 (51) | 8% (19%) | 98% (84%) |
| Attento | Arcade | 62 (56) | 0% (0%) | 100% (80%) |
| Attento | Facile | 56 (53) | 0% (0%) | 92% (81%) |

**Elezioni** (84 partite per versione, stessi semi; tra parentesi la v176): Arcade grande 98 (96), medio 91 (96), piccolo 96 (96); Facile grande 91 (91), medio 70 (67), piccolo 79 (77). Differenze dentro il rumore.

**Limiti.** Chi fa cadere meno governi e approva più leggi arriva al voto un po' meglio: l'inesperto in Arcade guadagna 3 punti in più. Non misurato: governare da alleato minore, e la scalata.

## Stato alla versione 176
La storia lunga può cominciare da qualunque elezione vera dei 19 Paesi.

**Partenze.** 388 su 388 provate: voti a 0,05 punti in media dai libri (massimo 0,35), nessun partito doppio o senza leader, governo, leggi, moneta e debito coerenti. 87 partite giocate per sette anni, comprese tutte quelle con un governo tecnico: 0 errori.

**Legge di bilancio.** Prima del 2026 non si apriva mai. Ora 101 scenari su 101 la aprono in autunno.

**Difficoltà da un anno a scelta** (tra parentesi la tabella). Grandi e piccoli: 432 partite. Medi in Normale e Difficile: 120 partite nuove, dopo la correzione.

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Arcade | 94 (92) | 94 (89) | 95 (88) |
| Facile | 85 (75) | 70 (71) | 80 (67) |
| Normale | 61 (58) | 43 (50) | 58 (42) |
| Difficile | 47 (42) | 30 (33) | 34 (25) |

I piccoli in Normale e i grandi in Facile restano sopra la tabella: da tenere d'occhio.

**Limiti.** I governi uscenti vengono dalla conoscenza generale; confrontati con gli elenchi di Wikipedia solo Belgio e Finlandia. I seggi uscenti sono ricalcolati dai voti veri con la legge di allora, non copiati. La difficoltà della storia lunga dal primo anno non è stata rimisurata con la legge di bilancio attiva; la scalata neppure.

## Stato alla versione 175
Storia lunga estesa a Paesi Bassi, Norvegia, Polonia.

**Difficoltà nei tre Paesi.** Partite mai usate per tarare quei valori: 12 in Normale (180 elezioni) e 12 in Difficile (181), 0 errori. Tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Normale | 51 (58) su 76 | 53 (50) su 94 | solo 10 elezioni |
| Difficile | 42 (42) su 103 | 33 (33) su 67 | solo 7 elezioni |

Prima della taratura i grandi erano a 69 e 53, i medi a 47 e 27. In Polonia i grandi in Normale restano a 41 su 27: poche elezioni, ma da tenere d'occhio. Non misurati qui: Arcade, Facile, scalata.

**Difetti trovati giocando le storie lunghe.** Il costo del debito polacco restava al 19% nel 2005 (ora 6). In Olanda, guidando un partito piccolo, 11 governi su 40 erano di minoranza, ora 0 su 42. Se invece guidi un partito che serve ai numeri e dici sempre di no, ne nascono ancora (8 su 20).

**Fonti.** Percentuali di voto delle elezioni prese da Wikipedia; date ed episodi principali degli eventi controllati lì, con quattro correzioni. A memoria restano dettagli degli eventi, date di alcuni leader, PIL e cambi degli anni Quaranta e Cinquanta.

## Stato alla versione 174
Leggi ed economia riviste; storia lunga estesa a Finlandia, Irlanda e Giappone.

**I tre Paesi nuovi.** Verifica dei valori pubblicati: 24 partite mai usate per tarare, 360 elezioni, 0 errori. Tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Normale | 54 (58) su 107 | 64 (50) su 69 | solo 4 elezioni |
| Difficile | 40 (42) su 82 | 41 (33) su 93 | solo 3 elezioni |

Prima della taratura i grandi erano a 66 in Normale e 57 in Difficile. Rifare le stesse partite senza le leggi nuove dava 68 e 65: la causa era nei Paesi, non nell'economia. La prima correzione, più stanchezza del potere, non è servita (69 e 62); ha funzionato rendere gli alleati più esigenti con un partito grande (`fatica` e `gra` in `more171.js`, `more185-187.js`). I 13 Paesi già pubblicati non cambiano regola.

**L'economia nuova sposta poco la difficoltà.** Stesse 12 partite in Italia, Regno Unito, Germania e Francia prima e dopo (361 elezioni): grandi da 65 a 60 in Normale, da 50 a 54 in Difficile. Chi al governo sceglie solo leggi per la crescita non vince di più: 63 e 58 contro 68 e 62 del giocatore solito.

**Seconda elezione, dopo una legislatura intera** (480 partite di oggi, 240 per versione, stessi semi, 0 errori). Prima → dopo:

| Livello | Grande guida | Medio al governo | Piccolo cresce | Chi governava resta |
|---|---|---|---|---|
| Normale | 61 → 65 | 37 → 32 | 50 → 50 | 77 → 74 |
| Difficile | 37 → 45 | 22 → 29 | 29 → 39 | 51 → 51 |

Le caselle vanno da 20 a 63 partite: differenze di 5-10 punti sono dentro l'errore. Si può dire che l'economia nuova non stravolge la difficoltà, non che l'effetto sia zero.

**Prima elezione, partite di oggi** (2.560 partite, 0 errori). Misura le campagne, non l'economia: fino al primo voto nessuna legge è passata.

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Arcade | 92 (92) | 91 (89) | 89 (88) |
| Facile | 73 (75) | 74 (71) | 67 (67) |
| Normale | 64 (58) | 47 (50) | 46 (42) |
| Difficile | 42 (42) | 39 (33) | 27 (25) |

**Limiti:** nei Paesi nuovi una partita per partito e livello, solo Normale e Difficile. I partiti medi irlandesi entrano al governo più della tabella (Normale 69, Difficile 50). Costi, date ed effetti delle leggi sono stime a memoria, non controllate una per una sulle fonti. Alcune leggi quasi doppie sono rimaste: approvata una, l'altra non si può più proporre.

## Stato alla versione 173
Storia lunga estesa a Svizzera, Danimarca e Repubblica Ceca. Verifica dei valori pubblicati: 24 partite, 361 elezioni, 0 errori. Percentuali di chi ragiona, tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Normale | 64 (58) su 75 | 63 (50) su 90 | 46 (42), solo 13 elezioni |
| Difficile | 49 (42) su 81 | 37 (33) su 81 | 25 (25), solo 16 elezioni |

**Differenze forti tra Paesi.** In Svizzera un partito medio è quasi sempre al governo (100 in Normale, 70 in Difficile), com'è nella realtà: entrano i primi quattro. In Danimarca e Repubblica Ceca è più difficile della tabella (Normale 41 e 35, Difficile 12 e 24). Un partito svizzero grande in Normale guida 83 volte su 100: più della tabella. Prima della nuova regola era 100 in tutti e due i livelli.

**Limiti:** una partita per partito e livello. Arcade e Facile non misurati in questi tre Paesi, e nemmeno la scalata. Molti dettagli degli eventi vengono dalla memoria. Svizzera: seggi per regione con le proporzioni di oggi. Repubblica Ceca: fino al 1992 si guarda solo il parlamento ceco, non quello federale.

## Stato alla versione 172
Storia lunga estesa ad Austria, Belgio e Canada. I partiti medi entravano troppo spesso al governo (in Difficile 58 volte su 100, tabella 33): ora chi vince prova spesso a fare a meno di loro. Verifica dei valori pubblicati: 20 partite, 302 elezioni, 0 errori. Tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Normale | 48 (58) su 46 | 50 (50) su 68 | 33 (42), solo 6 elezioni |
| Difficile | 37 (42) su 68 | 30 (33) su 94 | 25 (25), solo 16 elezioni |

I grandi in Normale, sommando tutte le misure fatte con la stessa regola per loro (261 elezioni), sono a 56. Arcade e Facile non sono stati toccati né rimisurati.

**Finestra del voto:** la previsione che una volta non si era disegnata non si è più ripresentata in 20 partite cercate apposta con la versione vecchia; la causa resta sconosciuta. Le partite automatiche ora si ripetono identiche a parità di seme, quindi se ricapita si potrà rifare.

**Limiti:** differenze forti tra Paesi (in Canada un partito medio non entra quasi mai, com'è nella realtà; in Austria quasi sempre). Austria: soglia del 4% dall'inizio, mentre è del 1992. Belgio: prima del 1978 la divisione dei voti tra le due metà linguistiche è stimata. Canada: i creditisti del Québec sono un partito a parte; seggi per provincia con le proporzioni di oggi. Eventi di Francia, Germania e Regno Unito: riletti tutti, corretti quattro dettagli, ma solo una parte confrontata con una fonte. Non misurati: chi gioca a caso e la scalata nella storia lunga.

## Stato alla versione 171
Storia lunga estesa a Francia, Germania e Regno Unito, e nuova regola della stanchezza del potere, perché chi partiva forte restava in testa per decenni. Verifica dei valori pubblicati: 24 partite, 361 elezioni, 0 errori. Percentuali di chi ragiona, tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Arcade | 96 (92) | 83 (89), solo 6 elezioni | non misurato |
| Facile | 79 (75) | 76 (71) | non misurato |
| Normale | 49 (58) | 61 (50) | 40 (42), solo 10 elezioni |
| Difficile | 46 (42) | 58 (33) | 12 (25), solo 8 elezioni |

Prima della regola, partendo da partiti forti, il grande guidava 91 volte su 100 in Normale e 72 in Difficile.

**Limiti:** i medi restano sopra la tabella, soprattutto in Difficile; pesa il partito liberale tedesco (92 in Difficile), che anche nella realtà è stato quasi sempre al governo: senza, i medi sono a 49 in Normale e a 47 in Difficile. Una partita per partito e livello. In una partita su 144 la previsione nella finestra del voto non si è disegnata: causa non trovata, la finestra ora si apre comunque con i tre voti. Non misurati: chi gioca a caso, la scalata nella storia lunga, le partite oltre il 2026. PIL, prezzi e debito tra un capitolo e l'altro sono stime; gli eventi d'epoca dei tre Paesi nuovi non sono stati controllati uno per uno su una fonte.

## Stato alla versione 170
Storia lunga estesa a Spagna, Portogallo e Grecia. Due verifiche su partite mai usate per tarare: 71 partite, 1.208 elezioni, 0 errori. Percentuali di chi ragiona, tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce |
|---|---|---|---|
| Arcade | 96 (92) | 82 (89) | 96 (88) |
| Facile | 78 e 76 (75) | 82 e 68 (71) | 60 (67) |
| Normale | 72 e 41 (58) | 42 e 37 (50) | 44 (42) |
| Difficile | 64 e 28 (42) | 36 e 20 (33) | 20 (25) |

Dove ci sono due numeri, il primo viene da partite iniziate con partiti di ogni grandezza, il secondo da partite iniziate con partiti piccoli e medi. **Chi parte forte resta avvantaggiato per decenni:** i socialisti spagnoli e Nea Dimokratia stanno sopra la tabella, chi diventa grande dopo sta sotto.

**Limiti:** una partita per partito e livello; i piccoli contano da 20 a 49 elezioni per casella. Il Portogallo è più duro della tabella in Normale e Difficile (piccoli e medi in Difficile fra 0 e 11). Non misurati: chi gioca a caso, la scalata nella storia lunga, le partite oltre il 2026. Percentuali elettorali da Wikipedia, tranne parte di quelle spagnole e la Grecia 2007, scritte a memoria; PIL, prezzi e debito tra un capitolo e l'altro sono stime; i fatti d'epoca sono stati riletti a memoria, non controllati uno per uno su una fonte.

## Stato alla versione 169
Storia lunga tarata con i traguardi della v164, applicati a ogni elezione dal 1948 al 2026. Verifica su 32 partite intere mai usate per tarare, ritmo settimanale, 544 elezioni, 0 errori. Percentuali di chi ragiona, tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce | A caso |
|---|---|---|---|---|
| Arcade | 93 (92) | 95 (89) | 89 (88) | 46 (50) |
| Facile | 81 (75) | 81 (71) | 52 (67) | 34 (33) |
| Normale | 60 (58) | 58 (50) | 47 (42) | 17 (17) |
| Difficile | 53 (42) | 47 (33) | 11 (25) | 11 (4) |

**Limiti:** da 27 a 62 elezioni per casella, legate tra loro perché vengono da 8 partite per livello: il caso può spostare una casella di 10 punti o più. Le epoche pesano: la DC fino al 1970 vince molto più della media, i piccoli dopo il 1970 molto meno. Quattro partiti provati (DC, PCI, PSDI, PRI). «A caso» misurato solo fino al 1990 circa e a ritmo trimestrale. La scalata nella storia lunga non è stata tarata.

## Stato alla versione 168
La storia lunga dell'Italia, 1948–2026, in una partita sola. Partite intere giocate da un giocatore capace a Normale: la DC governa 123 trimestri su 320 e crolla dopo il 1990; l'MSI parte dal 3% e arriva al governo una volta; il PRI resta quasi sempre sotto il 12%. Se governano gli altri il debito passa da 35% (1948) a 38 (1972), 64 (1984), 84 (2008) e 137 (2020).
**Limiti:** PIL, prezzi e conti tra un capitolo e l'altro sono stime; il debito è preso da una fonte solo dal 2005; mancano alcune liste minori; la difficoltà della storia lunga non è stata tarata sulla tabella delle percentuali; «Un anno in avanti» si ferma ancora spesso, in media meno di due trimestri per tocco.

## Stato alla versione 167
Pulizia delle schermate sul telefono (iPhone 13). La lista degli scenari aperta passa da circa 13.200 a circa 5.100 punti; Conti da 5,9 a 1,9 schermate, Elettori da 6,7 a 2,8, Bilancio da 5,2 a 3,1, Ministri da 4,4 a 1,9 (`bots/misura-v167-schermate.txt`). Nessun pulsante e nessuna parola persi in 9 Paesi e scenari.
**Limiti:** non sono state riviste una per una le finestre degli eventi, i risultati elettorali e la formazione del governo; la chiarezza l'ha giudicata chi scrive guardando le foto, non un giocatore.

## Stato alla versione 166
Scenari storici: 62, tutti con fatti veri datati (177 eventi, almeno due propri per scenario) e scelte. Nove hanno la trattativa con i creditori. Dibattiti con 30 domande e 34 imprevisti.
**Difficoltà** (`bots/misura-v166-scenari.txt`): nei tre scenari nuovi chi parte primo guida quasi sempre (98-100%); nel Regno Unito 1945 chi insegue non ci riesce mai a livello Normale (0 su 81), come fu nella realtà. Partite di oggi, stesse partite prima e dopo: somma delle otto caselle 294 e 298, nessuno spostamento oltre il rumore.
**Partite di oggi, stile che ragiona** (150 per casella, errore circa 8 punti; tra parentesi il traguardo): Facile grande 75 (75), medio 71 (71), piccolo 59 (67); Normale 62 (58), 47 (50), 42 (42); Difficile 43 (42), 31 (33), 29 (25). Arcade e scalata non rimisurate a parte in questa versione. La misura precede le ultime correzioni (parole dell'epoca, Senato degli scenari italiani), che non toccano le partite di oggi.
**Trattative:** a trattare si concede tra il 55 e l'85% delle richieste e si perdono meno voti che firmando tutto (in Grecia 2012 gli stessi). Uscire dall'euro cancella 16-40 punti di debito e costa subito da 3 a 10 punti di voto.
**Limiti:** testi ed effetti degli eventi sono scritti a memoria su fatti noti, senza una fonte controllata per ciascuno; il peso degli effetti è una scelta di gioco. L'economia di partenza di Italia 1992, Regno Unito 1945 e Canada 1993 è una stima. Nel 1945 i liberali britannici prendono 1 seggio invece di 12. Le trattative sono provate da giocatori automatici, non da persone.

## Stato alla versione 165
Scenari storici: 59, controllati e misurati a livello Normale (`bots/misura-v165-scenari.txt`, 44 scenari).
**Nuovi, quante volte governa chi parte primo e chi insegue:** Germania 1972 74 e 28%, Regno Unito 1979 99 e 11%, Spagna 1982 100 e 0%.
**Limiti:** alcuni esiti sono quasi scritti, come fu nella realtà (Regno Unito 1997, Spagna 1982, Italia 2008): la sfida è partire da chi insegue. Con circa 42 partite per casella l'errore è di 15 punti. Francia, Stati Uniti e Svizzera non hanno la misura. Nel Regno Unito 2017 e 2010 i conservatori prendono ancora più seggi del vero. L'economia di partenza di Germania 1972 e Regno Unito 1979 è una stima, non presa da una fonte; anche i seggi uscenti di Italia, Francia e Repubblica Ceca sono in parte a memoria.

## Stato alla versione 164
Bilanciamento confermato con 400 partite per casella, mai usate per tarare (`bots/misura-v164-livelli.txt`). Percentuali per chi ragiona, tra parentesi la tabella:

| Livello | Grande guida | Medio al governo | Piccolo cresce | Scalata entro 8 anni | A caso |
|---|---|---|---|---|---|
| Arcade | 91 (92) | 92 (89) | 90 (88) | 87 (90) | 54 (50) |
| Facile | 74 (75) | 67 (71) | 64 (67) | 76 (71) | 30 (33) |
| Normale | 59 (58) | 49 (50) | 41 (42) | 54 (50) | 13 (17) |
| Difficile | 43 (42) | 36 (33) | 24 (25) | 39 (33) | 10 (4) |

**Piccolo alla guida entro due elezioni** (100 partite): 30, 13, 7, 0%.
**Governo:** chi governa bene resta alla guida dopo il voto nel 100, 88, 69 e 35% dei casi; chi non fa nulla quasi mai da Facile in su.
**Limiti:** a caso in Difficile riesce 2-3 volte su 24 invece di 1. Il Paese pesa molto: in Belgio e in Austria, dove partiti grandi sono esclusi per principio, governare è assai più difficile. I giocatori automatici non sono persone. Gli scenari storici non sono stati tarati uno per uno.

## Stato alla versione 163
Quattro livelli tarati sulla grandezza del partito, 100 partite per casella, chi ragiona (`bots/misura-v163-livelli.txt`):

| Livello | Primo partito guida | Chi insegue guida | Medio entra al governo | Piccolo cresce di un terzo |
|---|---|---|---|---|
| Arcade | 91% | 90% | 88% | 92% |
| Facile | 80% | 73% | 67% | 67% |
| Normale | 73% | 52% | 50% | 40% |
| Difficile | 52% | 35% | 35% | 26% |

**A caso** (primo, insegue, medio, piccolo): Arcade 73, 51, 45, 55; Facile 62, 31, 20, 21; Normale 40, 15, 17, 3; Difficile 24, 9, 10, 7. Il primo partito resta avvantaggiato anche giocando male.
**Scalata entro otto anni:** 90, 77, 58, 31%; a caso 27, 14, 6, 5% (prima, senza limite di otto anni, si vinceva quasi sempre anche a caso).
**Promesse:** si pagano in proporzione al potere avuto; sfiorare l'impegno con il partito non porta al congresso la prima volta.
**Limiti:** nella scalata chi gioca a caso riesce meno di quanto previsto (previsto circa 50, 33, 17, 4%). I giocatori automatici non sono persone. In Paesi con esclusioni forti (Belgio, Spagna, Romania) o con governi di un solo partito il partito medio fatica di più.

## Stato alla versione 162
Dati di Norvegia, Cechia e Romania confrontati con fonti ufficiali; regola dei tassi rifatta.
**Forza dei partiti in Romania:** scarto medio dal voto nei distretti sceso da 1,8 a 0,5 punti. È una stima: il voto politico del 2024 per distretto non è stato trovato, si usano consigli provinciali e presidenziali.
**Romania in quattro anni con un governo fermo:** prezzi da 0,1% a circa 2,5%; la crisi si riassorbe invece di durare tutta la legislatura.
**Difficoltà:** 48 partite prima e 48 dopo, stesso ordine di grandezza (`bots/misura-v162-dati.txt`, otto partite per riga).
**Anni delle leggi:** otto controllati su Wikipedia, otto giusti; gli altri restano a memoria.
**Non verificati:** profili dei leader, posizioni dei partiti, quartieri delle città minori, debito norvegese.

## Stato alla versione 161
Si sceglie chi essere: il leader in carica, sé stessi alla guida, un deputato che scala il partito, un attivista di città.
**Scalata, 24 partite per casella:** chi ragiona arriva alla guida 24, 21 e 19 volte su 24 (facile, normale, difficile), in media dopo 3,6, 4,6 e 7,8 anni; chi gioca a caso 24, 22 e 11 volte. Misure in `bots/misura-v161-chisei.txt`.
**Avvio:** 190 partite con il proprio nome e 100 da deputato in tutti i Paesi e scenari, 0 errori.
**Corretto durante il lavoro:** la prima versione era troppo facile (anche a caso si vinceva quasi sempre, e le tre difficoltà si somigliavano); la notte del voto spariva senza essere mostrata.
**Limite:** in facile vince anche chi gioca a caso.

## Stato alla versione 160
Sei scenari storici e 45 città per Norvegia, Repubblica Ceca e Romania.
**Partite automatiche:** 54 (sei scenari, tre difficoltà, partito grande, d'opposizione e piccolo), 16.717 finestre, 0 errori: `bots/misura-v160-scenari.txt`. Sei partite per casella: gli scarti piccoli sono caso.
**Voti di partenza:** coincidono con il risultato vero entro 0,4 punti. Dopo otto settimane di campagna il risultato si sposta come negli altri scenari. La 2006 ceca (100 a 100) quindi non si ripete sempre.
**Economia su quattro anni** (otto partite per scenario): Norvegia 1993 crescita tra 1,3 e 2,5%; Romania 1996 da -2,6 a +0,4%, prezzi dal 50% al 9%. Nella realtà la Romania fece -6,1% nel 1997 con prezzi al +155%: qui la crisi c'è, ma è più mite.
**Referendum norvegese:** 47,7% di Sì senza schierarsi, 53,5% con il Sì di un partito grande al governo, 41,7% con il No. Il risultato vero fu 47,8%.
**Trovati e corretti durante il lavoro:** Norvegia 2021 azzerava il debito in quattro anni; la terapia d'urto prometteva più crescita e non la dava; a Bucarest i nazionalisti avevano il 42% (nel consiglio vero hanno 5 seggi su 55).
**Limiti:** profili dei leader, posizioni dei partiti, altri esponenti e quartieri delle città minori sono scritti a memoria. Deficit e tassi degli scenari sono stime. Fuori dalle sei città elencate nel README la forza dei partiti in città è una stima dal voto nazionale.

## Stato alla versione 159
**Partito piccolo** (3–10% dei voti, 16 Paesi, circa 74 voti simulati per casella, solo voto e formazione): in maggioranza dal 3–14% delle volte a 45% in facile, 35% in normale, 24% in difficile, se si dichiara pronto. Guida il governo in circa il 5%, 3% e 1% dei voti.
**Recessioni:** trimestri con crescita negativa dal 7,9% al 9% circa (12 Paesi, 2.520 anni simulati senza un governo che agisce). Studio del Fondo monetario su 21 economie avanzate, 1960–2007: circa 10%.
**Romania, opposizione:** arriva alla guida trattando con gli altri partiti in 2, 1 e 3 partite su 4 (facile, normale, difficile). Quattro partite per casella: l'ordine può essere caso.
**Forza per zona**, errore medio rispetto al voto vero: Norvegia da 0,81 a 0,15 punti, Repubblica Ceca da 0,51 a 0,09.
Polonia e Repubblica Ceca vanno raramente sotto zero, perché crescono molto.
Non ancora controllati su fonti ufficiali: disoccupazione e voci di spesa dei tre Paesi nuovi, forza per zona in Romania, anni delle leggi.

## Stato alla versione 158
Romania. Con i voti veri del 2024 lo scarto è di circa 27 seggi su 331 (`tro.js`): ai socialdemocratici ne mancano dieci, i riformatori ne hanno sette in più. Le vere 43 circoscrizioni sono raggruppate in dieci zone.
Elezioni anticipate: 0 su 20. Referendum costituzionali nulli per poca affluenza: circa uno su sei.
Partite automatiche: 72 (31.453 finestre, 0 errori), numeri in `bots/misura-v158-romania.txt`. Alla guida del governo dopo il primo voto, su 8 partite per casella: grande 4 in facile, 2 in normale, 5 in difficile; opposizione 6, 0, 0; piccolo mai. Il cordone attorno ai nazionalisti quindi pesa molto fuori dalla difficoltà facile. Otto partite per casella sono poche: gli scarti tra normale e difficile possono essere caso.
Trovato e corretto durante le prove: i 19 deputati delle minoranze non contavano nella fiducia. Prima, l'opposizione con il 46% dei voti non governava mai (0 su 12).
Da memoria, non controllati su una fonte: seggi per distretto, forza dei partiti per zona, conti pubblici, anni delle leggi, altri esponenti. I seggi di partenza sono approssimati, perché le fonti non concordano.

## Stato alla versione 157
Difetti di realismo trovati con le simulazioni (`bots/misura-v157-realismo.txt`) e corretti:
- Dissidenti: all'opposizione erano zero su 404 voti. Ora circa 0,5% del gruppo con unità 80 e 13% con unità 30, come al governo.
- Crescita di chi governa bene prima della campagna, in normale: Danimarca +13,1 → +6,4, Regno Unito +10,7 → +4,1, Portogallo +11,4 → +5,9, Cechia +8,4 → +4,5. Era un errore della v147.
- Rifare il governo con lo stesso premier alzava il gradimento di 12-22 punti e i voti di 8-14: ora 2-5 punti di gradimento e voti fermi.
- Recessione: dall'1,3% al 4,4% dei trimestri; la disoccupazione oscilla di 1,6 punti in dieci anni (prima 1,1).
108 partite automatiche, 0 errori. Partito grande al primo voto: +9,4 punti in facile, +5,2 in normale, +1,2 in difficile. Un partito piccolo non ha mai guidato il governo (0 su 36).
Limiti: gli intervalli «plausibili» sono scelti a mano, non presi da una fonte. In partite lunghe il primo partito può ancora crollare in campagna se chi gioca non fa nulla. Recessioni ancora più rare che nella realtà.
Repubblica Ceca: con i voti veri del 2025 lo scarto è di 1,1 seggi su 200, contando SPOLU come un partito solo (`tcz.js`). Da memoria, non controllati: conti pubblici, anni delle leggi, forza dei partiti per regione, composizione del Senato.

## Stato alla versione 156
Norvegia. Con i voti veri del 2025 il gioco assegna i 169 seggi con uno scarto totale di 13 (`tno.js`). I partiti piccoli ne ricevono circa uno in meno del vero, i Conservatori quattro in più. Elezioni anticipate: 0 in 16 voti.
36 partite automatiche (`bots/misura-v156-norvegia.txt`), 0 errori. Partito grande: 21,2 → 30,9 → 32,6 in facile, 20,8 → 27,3 → 32,5 in normale, 21,5 → 28,3 → 26,2 in difficile. Solo 4 partite per casella: i numeri dicono che il Paese è giocabile, non misurano bene la differenza tra difficoltà.
Un partito piccolo non ha mai ottenuto la guida del governo (0 su 12).
Da memoria, non controllati su una fonte: conti pubblici, valore del fondo, anni delle leggi in vigore, forza dei partiti zona per zona, altri esponenti.
Limite delle prove trovato qui: `tdk.js` e `tfi.js` premevano un pulsante inesistente dopo il voto, quindi non provavano le legislature successive (le provavano però i giocatori automatici). Corretto, anche in `tat.js`, `tbe.js`, `tie.js`, `t_CA.js` e `t_JP.js`, che però non fanno parte del giro e non sono state rilanciate.

## Stato alla versione 155
Sei scenari nuovi. Seggi simulati contro veri (`tscen79.js`, 10 elezioni l'uno): Danimarca 2011 liberali 47/47, socialdemocratici 49/44; Finlandia 2019 socialdemocratici 37/40, nazionalisti 40/39; Svizzera 2019 destra 50/53, socialisti 38/39. Il partito guidato dal test perde voti perché il test non fa campagna.
36 partite automatiche (`bots/misura-v155-scenari.txt`), nessun errore. Partito grande al primo voto, da una base del 20,5%: 23,9 in facile, 21,0 in normale, 19,3 in difficile.
Limite noto: i partiti sotto il 3% prendono spesso zero seggi, perché il gioco usa regioni grandi e non i veri collegi.

## Stato alla versione 154
Attacchi all'anno mentre governi, contando tutto: prima 0,6 in facile, 1,1 in normale, 1,0 in difficile; ora 2,4, 3,1 e 4,1 (24 partite, 8 Paesi, giocatore competente). In difficile l'obiettivo era 5-6: ne arrivano meno perché un attacco parte solo se c'è un fatto vero, e chi governa bene ne offre pochi.
In difficile la guida del partito si perde 9 volte su 48 (v153: 5 su 48; v152: 5 su 24): differenza dentro il caso, ma da tenere d'occhio.
Equilibrio (`bots/misura-v154-attacchi.txt`, 72 partite prima e 72 dopo): voto alle prime elezioni entro il margine d'errore in tutte le sei caselle.
Non misurato: giocatori che non rispondono mai agli attacchi; la sfiducia capita di rado nelle partite automatiche, perché chi gioca bene tiene alto il gradimento: è provata a parte, 55 volte.

## Stato alla versione 153
Il voto in aula si vede: un puntino per parlamentare, verde, rosso o grigio, dissidenti compresi. Le proposte degli altri partiti, che esistevano dalla v147 ma si notavano poco, arrivano da subito e compaiono in «Da fare ora», in Aula e fra le notizie.
Misurato con `bots/prova-emiciclo.js`: 5.872 votazioni in 24 Paesi e scenari e 6 città, 2,5 milioni di puntini, colori e gruppi sempre uguali ai totali. Proposte dell'opposizione approvate quando si governa: circa una su cinque, fra il 17% e il 24% nelle diverse prove (prima circa quattro su cinque).
Equilibrio (108 partite prima e 108 dopo, `bots/misura-v153-emiciclo.txt`): voto alle prime elezioni entro il margine d'errore in tutte le nove caselle; proposte altrui votate da circa 5 a circa 8 a partita.
Non misurato: partite senza seggi in Parlamento (provato solo che le proposte arrivano e hanno un esito). Negli Stati Uniti chi è all'opposizione non vede proposte altrui, perché non ci sono altri partiti di opposizione con seggi.

## Stato alla versione 152
Ogni legge è stata controllata: segno e misura degli effetti, emendamenti, clausole, testi del Paese giusto.
Misurato con `bots/prova-emendamenti.js`: 19 Paesi e 12 città (11.173 leggi, 1.621 diverse, 55.030 voci), 44 scenari storici (21.292 leggi), tutte le 274 città (37.142 leggi): 0 segnalazioni. La stessa prova sulla v151 (primo gruppo) trova fra l'altro 3.719 voci senza effetto, 3.846 voci che ribaltavano i conti, 2.132 casi con meno di tre voci.
Misurato con `bots/prova-testo-legge.js` nel browser, larghezza telefono: 182 leggi aperte in 14 partite (governo e opposizione, chiaro e scuro), 902 misure e 525 clausole toccate, 0 difetti.
Equilibrio (108 partite prima e 108 dopo, `bots/misura-v152-emendamenti.txt`): voto alle prime elezioni entro il margine d'errore in tutte le nove caselle. Le ultime correzioni (pensioni tedesche negli scenari, leggi europee fuori dall'Unione) sono arrivate dopo la misura.
Non misurato: l'effetto degli emendamenti usati per vincere (i giocatori automatici usano le voci di base). Le prove automatiche trovano segni, misure e testi fuori posto, non se una voce è interessante: a mano ho riletto tutte le leggi di IT, US, DE, CH, JP, FR, UK, ES, PL, GR e delle città; degli altri nove Paesi solo quelle proprie, non quelle comuni a tutti.

## Stato alla versione 151
Le leggi si scelgono per argomento (21 argomenti, 5 gruppi) invece che da un elenco unico di circa 500.
Misurato con `bots/prova-argomenti.js`: 8 Paesi più 17 fra città e scenari, 1.276 argomenti aperti, 15.090 leggi viste, nessuna doppia o mancante.
Resta da fare: controllo degli effetti e degli emendamenti di tutte le leggi; la scelta del programma usa ancora le otto categorie vecchie.

## Stato alla versione 150

Fatto: le trattative con gli altri partiti (scheda Rapporti) funzionano; prima nessun pulsante aveva effetto, in nessun tipo di partita. I controlli precedenti guardavano solo che la schermata si aprisse senza errori: `bots/prova-morti.js` ora tocca ogni pulsante e pretende che cambi qualcosa; sulla v149 trova il guasto.

Equilibrio (normale, 12 partite per casella, voto alle prime elezioni, grande / opposizione): senza trattare 29,8 / 29,9; trattando ogni trimestre 30,7 / 29,8; comprando deputati 30,4 / 28,1, con meno leggi approvate (43,6 contro 64,0). Nessuna strategia dominante. Non misurato: facile e difficile con le trattative, partiti piccoli.

## Stato alla versione 149

Fatto: le tre difficoltà sono diverse davvero in campagna. Punti guadagnati al voto (4 Paesi, 8 campagne per casella, margine circa ±1,5):

| Chi gioca bene | Facile prima → ora | Normale (invariato) | Difficile prima → ora |
|---|---|---|---|
| Partito grande | +7,9 → +10,6 | +3,5 | +1,4 → 0,0 (nessuna modifica: variazione casuale) |
| Opposizione | +8,3 → +9,8 | +4,0 | +0,6 → +1,6 (nessuna modifica: variazione casuale) |
| Partito piccolo | +4,3 → +7,0 | +3,4 | +3,1 → +1,7 |

Partite intere (due legislature, 108 per versione): alle prime elezioni facile 33,3 / 35,7 / 7,7%, normale 31,5 / 30,4 / 6,8%, difficile 27,5 / 26,1 / 5,6% (grande / opposizione / piccolo). Partite perse 1, 3 e 7 su 36. Errori 0.

Da tenere d'occhio: in difficile il partito piccolo perde 4 volte su 12 (prima 2): 12 partite sono poche per un giudizio.

## Stato alla versione 148

Fatto: il nome del segretario si sceglie ogni volta che si crea un partito (menu, partita in corso, dopo aver perso il partito, carriera). `bots/prova-crea.js`: 167 controlli in 8 Paesi e scenari, 0 falliti. Nessun numero di gioco è cambiato.

## Stato alla versione 147

Fatto: voto a favore, contro o astensione su ogni legge propria e altrui; proposte degli altri partiti in aula; scelta del capo del governo con le regole di ogni Paese; nomi reali che restano per tutta la partita, con sigle e successori veri; via gli «analogo».

| Misura (giocatore competente) | v146 | v147 |
|---|---|---|
| Normale, partito grande: voto alla prima elezione (12 partite) | 28,3% ± 4,4 | 29,1% ± 3,8 |
| Normale, dall'opposizione: elezioni che portano al governo (24 partite) | 54% | 52% |
| Facile, partito grande: voto alla prima elezione (8) | 33,6% ± 3,1 | 36,1% ± 1,9 |
| Difficile, partito grande: voto alla prima elezione (8) | 26,6% ± 3,0 | 28,1% ± 2,7 |
| Gradimento medio quando si governa, normale | 50-55 | 51-54 |
| Nomi e sigle di fantasia sullo schermo con i nomi reali accesi (63 Paesi e scenari) | non misurato | 0 su 1.529 schermate |

La difficoltà non è cambiata in modo misurabile. Corretto un errore vecchio: 16 leader e 8 partiti, quasi tutti negli scenari, avevano il nome vero anche a interruttore spento.

Limiti: ministri, presidenti di Regione, figure minori e partiti nati durante la partita restano inventati. Due partiti greci (Speranza per la Democrazia, Foni Logikis) non hanno successori veri. Fiducia e bilancio non chiedono il voto. I successori, soprattutto negli scenari, sono in parte scritti a memoria.

## Stato alla versione 146

Fatto: ogni partita usa la moneta del Paese e dell'epoca (lire, marchi, yen, corone, złoty), con PIL e importi di allora; il passaggio all'euro nel 1999 e nel 2002; dati di salari, affitti e fumatori propri in dieci Paesi che li avevano copiati.

| Misura (giocatore competente, normale, partito grande) | v145 | v146 |
|---|---|---|
| Italia 1976, leggi in due legislature (16 partite) | 49,6 | 51,9 |
| Italia 1994, leggi in due legislature (6 partite) | 54,8 | 62,8 |
| Italia 1994, senza l'ingresso nell'euro (6 partite) | 54,8 | 55,8 |
| Importi nella moneta sbagliata, 12 Paesi e scenari | non misurato | 0 |

Controllo della prova: spegnendo apposta la conversione trova 338 errori in quattro casi.

Approssimazioni: il PIL italiano del 1948 è una stima; gli importi stanno a metà tra la rivalutazione dei prezzi e quella degli stipendi; salari, affitti e fumatori dei dieci Paesi sono medie arrotondate, non dati ufficiali. Gli scaglioni dell'imposta sul reddito negli scenari storici sono quelli di oggi riportati in lire o marchi, non quelli veri dell'epoca.

## Stato alla versione 145

Fatto: seconde camere vere in Svizzera, Paesi Bassi e Giappone; popolo e Cantoni; procedure costituzionali giuste per ogni Paese; leggi già in vigore in 19 Paesi e negli scenari storici; effetti delle abrogazioni corretti; direttive europee limitate alle materie dell'Unione.

| Misura (giocatore competente, normale) | v144 | v145 |
|---|---|---|
| Un partito grande governa, media di IT DE FR UK ES | 75% | 75% |
| Leggi all'opposizione in Giappone, due legislature | 50 | 18 |
| Leggi con un partito grande nei Paesi Bassi | 35 | 42 |
| Guida persa in Giappone, partito grande | 1 su 8 | 3 su 8 |

Con 4 o 8 partite per caso le differenze piccole non contano. In Giappone la guida persa va tenuta d'occhio: in difficile è scesa da 2 a 0 su 4, quindi può essere caso.

Controllato: 971 schermate e 9.191 finestre in 19 Paesi, nessuna parola di un altro Paese e nessun errore.

Due prove erano intermittenti e sono state corrette: una guardava solo la barra in basso, l’altra usava un campione troppo piccolo.

Limiti: molti anni delle leggi più vecchie vengono da conoscenza generale e compaiono come «da prima del…»; i seggi della camera alta giapponese sono approssimati; la regola svedese dei due terzi alla seconda lettura non è confermata e il gioco usa la maggioranza semplice; gli scenari italiani prima dell'euro mostrano ancora importi in euro.
