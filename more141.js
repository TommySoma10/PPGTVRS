/* ===== v151: le leggi divise in 22 argomenti piccoli, raccolti in 5 gruppi ===== */
(function(){
const G=[['Soldi e lavoro',[['tax','💶','Tasse e fisco'],['imp','🏭','Imprese e commercio'],['ban','🏦','Banche e conti pubblici'],['spe','✂️','Tagli e revisione della spesa'],['lav','🛠️','Lavoro e salari']]],
['Persone',[['san','🩺','Sanità'],['pen','🤲','Pensioni e aiuti sociali'],['fam','👶','Famiglia e figli'],['scu','🎓','Scuola e università']]],
['Territorio',[['cas','🏠','Casa e affitti'],['tra','🚆','Trasporti'],['ope','🏗️','Grandi opere'],['ene','⚡','Energia e clima'],['amb','🌿','Ambiente e agricoltura']]],
['Sicurezza ed estero',[['sic','👮','Ordine e sicurezza'],['giu','⚖️','Giustizia'],['imm','🧭','Immigrazione'],['dif','🌍','Difesa ed esteri']]],
['Diritti e Stato',[['dir','✊','Diritti civili'],['cul','📱','Cultura, media e digitale'],['ist','🏛️','Istituzioni e politica'],['pa','🗂️','Uffici pubblici e territori']]]];
const N={};G.forEach(g=>g[1].forEach(t=>N[t[0]]=t));
/* la prima regola che riconosce il titolo decide; se nessuna lo riconosce, vale l'argomento di partenza */
const R=[
/* eccezioni: titoli che una parola isolata manderebbe nel posto sbagliato */
/* v152: titoli che la v151 aveva messo nel posto sbagliato */
['lav',/flessicurezza/],
['tax',/tax cuts and jobs|imposta cantonale sulla sostanza|precompilata|fattura elettronica|fatturazione elettronica|irs jovem|imposizione individuale|business rates|infrastructure levy|cosap|taglio della tari|assorbenti/],
['pen',/vecchiaia e superstiti|al 48% del salario|tredicesima mensilita/],
['ban',/indebitamento|avanzo strutturale|troika|austerita|dodd-frank|glass.steagall|btp italia|cassa depositi/],
['ope',/illuminazione pubblica nelle/],['ene',/miniere di carbone|inflation reduction|trivellazioni|sul clima|efficientamento energetico/],
['imm',/corsi di italiano|cittadinanza onoraria/],['dir',/registro comunale delle unioni|sul matrimonio egualitario|chiesa di stato/],
['giu',/legittima difesa|whistleblower/],['sic',/reati sessuali|omicidio stradale|centri antiviolenza/],
['tra',/bajas emisiones|treno veloce|deutschlandticket|abbonamento unico nazionale|biglietto per il clima|pubblico (gratuito|a tariffa ridotta) per giovani|radentscheid|umweltzone|limiti ai camion/],
['cul',/wi-fi/],['san',/zanzara|slot machine|gioco d azzardo|estensione dei sussidi federali/],
['pa',/forni crematori|bagni pubblici|perequazione/],['amb',/strade fresche|regie publique/],['dif',/riserva volontaria/],
['fam',/cura dei bambini|sussidio per i figli|sussidio per tutti i figli|sussidi per il terzo f/],['imp',/accoglienza turistica/],
['pen',/salario di cittadinanza ai|quota 100|pflegevers|ingreso minimo|universal credit|social security|servizio civile volontario|bagni pubblici|forni crematori/],
['san',/affordable care|medicare|piano dentale|cassa malati|droghe|benessere animale non/],
['cas',/mais habita|housing sociale|gruppi immobiliari|appartamenti turistici|alojamentos|quartieri a rischio/],
['imm',/ingressi temporanei|politica d.? ?asilo|legge sulla cittadinanza|per la cittadinanza|crescita della popolazione|inserimento linguistico|chi nasce o cresce|santuario|societa parallele/],
['scu',/istruzione o formazione|scuole e l eff/],
['ope',/collegamento fisso|oleodott/],['tra',/linee tranv/],
['giu',/mediazione obblig|cittadini nelle giurie|confiscati aff/],
['sic',/braccialetto|femminicidio|dissimulare/],
['imp',/zona economica speciale/],['tax',/income tax credit/],
['fam',/mense gratuite e programmi|asilo infantile/],
['pa',/mezzogiorno|aree spopolate|regionalizzazione|autonomie territ|devolution|my number|bilinguismo|sistema federale/],
['dir',/coffeeshop|articolo nove/],
['dif',/triplo blocco|unione europea|articolo 9\b/],
['amb',/un albero|allarmi sanitari|animali domestici|imballaggi in plastica|repair|orti urbani|aree cani|tetti verdi|spreco alimentare|cani\b|incendi/],
['imp',/ricerca e startup|per una startup|una startup|banca per il sud|digitalizzazione delle pmi|centri commerciali|concessioni balneari|botteg|mercati rionali|mercati contadini|dehors|coworking|negozi|patent box|turismo|grandi eventi|vita notturna|movida/],
['ene',/voli brevi e sui jet|transizione verde|carbon tax|energia per le famiglie|caldaie|teleriscald|pannelli solari|reattori/],
['dir',/aborto|adozioni|cognome|crocifisso|luoghi di culto|dello stesso sesso|autodeterminazion|diritti (umani|civili)|barriere architett|disabilita e vita|giornata nazionale/],
['pa',/federalismo fiscale|pubblica amministrazione digitale|auto delle pa|app del comune|societa partecipate|partecipate|bilancio partecip|budget partic|budzet|juntas/],
['ist',/terzo mandato|senato delle|referendum|mandato|camera dei lord|49\.3|proporzionale|incandidab|documenti pubblici|catalog|cedu\b|mercato unico|dirigenti pubblici/],
['lav',/burnout|dolori mestruali|caporalat|apprendistat|salario|equo compenso/],
['sic',/porto d armi|militari nelle strade|stalker|vigili di quart|telecamere nelle aree|autovelox/],
['imm',/soccorso in mare|legge di emergenza sull asilo|sull asilo|asylum/],
['scu',/numero chiuso|licei|classe media a/],
['san',/dentista|cibo sano|fecondazione/],
['pen',/caregiver|isee|senzatetto|marginalita|sinhogar|housing first|emporio sociale|mense per i poveri|custodi sociali|burgergeld|poverta|servizio civile universale/],
['fam',/asil[oi] (nido|gratuit)|nido gratuito|bebe|natalita|centri estivi comunali|assegno familiare|kindergarten/],
['cul',/dialetti|patente digitale|educazione digitale|palestre|piscine/],
['tax',/stralcio|cedolare|\bimu\b|irpef|taxe de|belasting|dichiarazione dei redditi|dazi|cosap/],
['tra',/isole minori|tram|bus e|mezzi\b|sosta|parchegg|strisce blu|parkpickerl|semafor|pedonal|emission zone|emissions|emissiezone|congestion|traffic neigh|ciclabil|car sharing|area b\b|veicoli piu inq|passe gratuito|franchising dei bus|passeggiata/],
['ope',/antisismic|dighe|rigenerazion|riqualificaz|cortili|aree dismesse|grattacieli/],

['imm',/immigra|migrant|stranier|rifugiat|rimpatr|espulsion|asilo politico|diritto d asilo|richiedenti asilo|frontier|\bong\b|cittadinanza (ai|dopo|piu|per)|ius (scholae|soli)|ricongiungiment|corridoi umanitari|permesso (a punti|di soggiorno)|bossi-fini|visti? (per|umanitar)|integrazione dei/],
['dif',/difesa|militar|esercito|basi nato|adesione alla nato|uscita dalla nato|uscire dalla nato|caccia (di sesta|e sistemi)|sistemi d arma|ucraina|russia|palestina|sviluppo allo 0|aiuti allo sviluppo|cooperazione|in africa|servizio civile o|riserva operativa|leva obbligatoria|forze armate|leva piu|bundeswehr|fregate|legge sullo spazio|esportazioni di armi|armi nucleari|sanzioni|ambasciat|trattato/],
['cas',/affitt|inquilin|mutu[oi]|edilizi|\bcasa\b|\bcase\b(?! (della|di) comunita| green)|sfratt|\bcatasto\b|alloggi(?! per gli stud)|studentati|abitazion/],
['pen',/pension|quota 41|fornero|previdenz|non autosufficienz|caregiver|poverta|reddito (di (base|cittadinanza)|minimo)|assistenza agli anziani|isee|anziani|assegno di inclusione|sussidi|welfare(?! aziendale)/],
['san',/sanit|medic[io]|ospedal|farmac|salute|ticket|pronto soccorso|oncolog|screening|vaccin|psicolog|telemedicina|dentist|cure pal|donazione di organi|dipendenze|bevande zuccherate|contraccezion|visite special|burnout|malatti[ae](?! profess)|infermier|dolori mestruali|attesa per/],
['scu',/scuol|scolastic|student|insegnant|universit|ricercator|dottorat|erasmus|libri di testo|venti alunni|istituti tecnici|supplent|educazione (affettiva|civica|finanziaria)|inglese|materie obbligator|gelmini|doposcuola|crocifisso|ora di religione|numero chiuso|formazione profess|lauree?a?\b/],
['fam',/famigli|figli|\bnid[oi]\b|congedo|parental|maternit|nascita|neonat|assegno (unico|per i)|infanzia|genitor|cognome|divorzio|separazione c|adozion|madri|quoziente|dote per i dic|bambin|badant/],
['giu',/giudic|giustizi|magistrat|tribunal|process[io]\b|prescrizion|carcer|intercettazion|ergastolo|\bcsm\b|patrocinio|detenzione p|separazione delle carriere|class action|querele|pene alternative|codice penale|denuncia illeciti/],
['sic',/polizi|sicurezza(?! sul lavoro)(?! e l eff)|antiterror|antimafia|\bmafi|baby gang|daspo|taser|agenti|sgomber|\barmi\b|porto d armi|coltell|videosorv|pirati della strada|pene contro|castrazione|bullismo|usura|codice rosso|violenza|stupro|vigili del fuoco|protezione civile|truffe|criminal|corrott|corruzion|reati(?! ambient)|cybersic|zone rosse|gang|droni/],
['tax',/\btass|\bimpost|\biva\b|\birap\b|\bires\b|\bimu\b|accis|flat tax|detrazion|fiscal|condono|rottamazione delle cart|stralcio|aliquot|contribuent|tredicesima|bollo auto|cedolare|patrimon|successione|extraprofitt|web tax|tetto ai contanti|carbon tax|evasion/],
['ene',/nuclear|rinnovabil|energ|fotovolt|eolic|solare|\bgas\b|\bco2\b|carbon|idrogeno|rigassific|caldaie|geotermic|elettric[ah]e? con l est|climatic|petroli|benzina e diesel|colonnine|transizione verde|case green|obbligazioni verdi|carburant/],
['ope',/ponte sullo|\bponti\b|traforo|galleria|valico|autostrada (ped|tirr|e ferr)|nuova tang|tangenziale|diga|alta velocita|raddoppio della ferr|linea ad alta|metro c\b|opere ferme|idrovia|stadi\b|olimpiad|ampliamento degli aer|infrastruttur|tunnel|canale\b|completamento|stuttgart|aeroporto|manutenzione straord|rete ferroviaria elett|porto di|grandi opere|cantier/],
['tra',/ferrovi|treni|ferro\b|stazion|autostrad|strad[ae]|ponte\b|ponti\b|metro\b|metropolitan|aeroport|\bporto\b|\bporti\b|traforo|galleria|alta velocita|trasporto|trasporti|autobus|bus a|pedaggio|taxi|\bncc\b|compagnia aerea|piste cicl|biciclett|monopattin|bici\b|30 km|traffico|voli brevi|isole minori|idrovia|valico|opere ferme|\bmerci\b|navi\b|rottamazione dell auto|noleggio|trenta all|canale\b|tunnel|olimpiad|stadi\b|mobilita/],
['amb',/ambient|acqu[ae]|idric|rifiut|siccita|dissesto|parchi|foreste|boschiv|albero|agricol|agricolt|pesca|pescator|caccia|lupi|animal|allevament|pesticid|biologic|apicolt|impollinator|plastic|imballagg|bonific|suolo|spiagge|depurator|aria\b|inquinat|riparazione|circolare|cauzione|termovaloriz|vino|laguna|flussi turistici|ora legale|ittic|fauna|biodivers|consumo di carne|etichette|balne/],
['cul',/cinema|cultur|television|tv pubblica|\bcanone\b|giornal|bibliotec|librer|musica|teatro|musei|videogioch|esport|lingua|lingue|dialett|social network|digital|internet|banda ultra|fibra|\b5g\b|wi-fi|cloud|intelligenza artif|oblio|telemarketing|atleti|sport|emittenza|patente digitale|oro alla patria|crypto/],
['lav',/lavor|salari|salario|licenziament|sindacal|contratt|occupazion|disoccup|cassa integraz|ammortizzat|ferie\b|tirocini|apprendist|jobs act|straordinari\b|\btfr\b|subappalt|caporalat|part-time|straining|settimana (corta|lavor)|assum|decontribuz|over 50|scioper|staffetta|buoni pasto|welfare aziendale|disconnession|cervelli|stage\b/],
['ban',/banc[ah]|spending|pareggio|debito|disavanz|deficit|privatizz|fondo sovrano|riserve auree|eurobond|titoli di stato|criptovalut|moneta|contant|cashback|commissioni|patto di stabilit|fondi europei|risparmi|tassi\b|microcredit|immobili pubblici|ripresa/],
['pa',/province|comuni\b|region[ie]|federalis|capitale\b|pubblica amministrazion|dirigenza|concorsi|burocraz|enti inutili|appalti|autonomi[ae] (diff|region)|sindaci|aree interne|borghi|decentra|municip|cantoni|uffici|dipendenti pubblici|ministeri\b/],
['ist',/parlament|elettoral|\bvoto\b|\bvotare|referendum|partit[io]|lobb|capo dello stato|senato|sfiducia|vitalizi|conflitto di interess|petizion|assemblee di|mandat|president|costituz|monarch|premier|camera alta|immunita|preferenze|bilancio partecip|trasparenza|suffrag|elezion/],
['dir',/abort|eutanasia|fine vita|matrimoni|unioni civili|omotransf|genere|cannabis|diritti|religios|culto|same sex|coppie|consenso|velo\b|discrimin|parita/]];
const nz=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’'`]/g,' ').replace(/^abrogare: /,'');
const CD={eco:'imp',lav:'lav',soc:'pen',dir:'dir',sic:'sic',amb:'amb',inf:'tra',ist:'ist',giu:'giu',gov:'pa',sal:'san'};
const FIX={};
const M=new Map(),how=new Map();
const of=l=>{if(!l)return 'ist';const k=l.id;if(k&&M.has(k))return M.get(k);let t=FIX[k]||(/^sp_/.test(k)||/^(spending|cnel|bloccopub|vitalizi|stipmanager|vendimm)$/.test(k)?'spe':/^pn_/.test(k)?'pen':/^cr_(dazi|base)$/.test(k)?'imp':0),h='fix';if(!t){const n=nz(l.name||'');const r=R.find(r=>r[1].test(n));if(r){t=r[0];h='regola'}}if(!t){t=CD[l.cat]||'ist';h='base'}if(k){M.set(k,t);how.set(k,h)}return t};
GUIDE131.push(()=>[['Come sono divise le leggi','In Parlamento › Leggi scegli prima un argomento, per esempio Sanità o Casa e affitti. Dentro trovi le leggi in ordine alfabetico, divise tra quelle che oggi hanno i voti, quelle che non li hanno e le abrogazioni. Toccane una per aprire tutti i dettagli. La ricerca guarda in tutti gli argomenti; i filtri, dentro un argomento, valgono solo per quello.']]);
window.LTH={G,N,of,how,name:k=>N[k]?N[k][2]:k};
})();
