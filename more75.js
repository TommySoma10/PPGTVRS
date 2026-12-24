/* ===== v75: leggi specifiche per Paese, crisi lampo, rimpasti ===== */
(function(){
const H=s=>{let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0};

/* ---------- leggi ---------- */
// righe: [id,nome,categoria,descrizione,posizione,gruppi,extra]
const ROWS=[
 /* DANIMARCA */
 ['dk_tax','Tassa sulle emissioni dell’agricoltura','amb','Una tassa per tonnellata di gas serra sull’allevamento e le coltivazioni, con fondi per la transizione.',{e:-3,s:-2},{rur:-4,agr:-6,gio:3,stu:3,cet:1},{rev:.02,only:['DK'],reg:{JS:-.08,JN:-.05}}],
 ['dk_ghetto','Piano per i quartieri a rischio','soc','Demolizioni, mescolanza sociale e obblighi di frequenza scolastica per i quartieri con più disoccupazione e criminalità.',{s:3,v:3},{pen:2,rur:2,cet:1,gio:-2,stu:-2},{cost:.03,only:['DK'],reg:{KB:-.03}}],
 ['dk_flex','Flexicurity rafforzata','lav','Più formazione e sussidi per chi cambia lavoro, in cambio di licenziamenti più facili.',{e:1},{lav:2,imp:3,dip:1,gio:1,pre:2},{cost:.06,only:['DK']}],
 ['dk_pens','Pensione a 70 anni nel lungo periodo','lav','L’età pensionabile si aggancia alla speranza di vita fino a 70 anni.',{e:5},{pen:-5,lav:-5,gio:2,imp:2,dip:-2},{cost:-.2,only:['DK']}],
 ['dk_forsv','Più fondi alla difesa','sic','La spesa militare sale oltre il 3% del Pil, con nuovi caccia e difesa antiaerea.',{v:2},{imp:1,pen:2,cet:1,gio:-1,rur:1},{cost:.22,only:['DK']}],
 ['dk_bro','Collegamento fisso con la Germania','inf','Il tunnel sotto il Fehmarn Belt e nuove linee ferroviarie lo collegano al continente.',{e:1},{imp:3,lav:2,gio:1},{cost:.1,only:['DK'],reg:{SJ:.06}}],
 ['dk_kirke','Giorni festivi e Chiesa di Stato','ist','Una riforma della Chiesa di Stato e un giorno festivo in meno per finanziare le spese per la difesa.',{s:1},{pen:-2,lav:-2,imp:2,gio:1},{rev:.015,only:['DK']}],
 /* FINLANDIA */
 ['fi_nato','Difesa dei confini orientali','sic','Recinzioni, sensori e più soldati di leva lungo il confine con la Russia.',{v:2,s:1},{rur:3,pen:2,cet:1,gio:-1},{cost:.12,only:['FI'],reg:{IT:.06}}],
 ['fi_pyro','Riforma dell’indicizzazione delle pensioni','lav','Le pensioni si adeguano meno ai prezzi: risparmi oggi, assegni più leggeri domani.',{e:5},{pen:-5,lav:-2,imp:3,gio:1},{cost:-.2,only:['FI']}],
 ['fi_hyvin','Aree del benessere: sanità regionale','soc','Le regioni gestiscono sanità e servizi sociali con fondi dello Stato.',{e:-2},{pen:3,lav:2,dip:2,rur:2,imp:-1},{cost:.1,only:['FI']}],
 ['fi_sauna','Taglio dell’Iva sui servizi di ristorazione','eco','Aliquota ridotta per ristoranti e locali per aiutare il turismo e i piccoli esercenti.',{e:3},{imp:3,cet:2,gio:1,pre:1},{rev:-.01,only:['FI']}],
 ['fi_metsä','Tutela delle foreste e del legno','amb','Quote di taglio più basse nelle foreste pubbliche, compensazioni ai proprietari.',{s:-2},{rur:-4,imp:-2,agr:-2,gio:3,stu:2},{cost:.02,only:['FI'],reg:{NO:-.08,IT:-.05}}],
 ['fi_ydin','Nuove centrali nucleari piccole','amb','Autorizzazioni più veloci per i reattori modulari nelle città del sud.',{e:2},{imp:3,cet:2,rur:1,gio:-1,stu:-2},{cost:.08,only:['FI'],x:{gpot:.03}}],
 ['fi_kieli','Il svedese facoltativo a scuola','ist','Il svedese diventa materia facoltativa: cambia l’equilibrio con la minoranza di lingua svedese.',{s:1,v:2},{rur:1,gio:2,stu:1,cet:-1},{only:['FI'],reg:{SO:-.06}}],
 /* ROMANIA */
 ['ro_spec','Taglio delle pensioni speciali','lav','Magistrati, militari e altri funzionari vanno in pensione presto e con assegni molto più alti dei contributi versati: la legge li riporta alle regole di tutti.',{e:-1},{lav:4,pen:3,pre:4,gio:2,imp:1,dip:-4},{cost:-.25,only:['RO']}],
 ['ro_progr','Imposta sul reddito a scaglioni','eco','Al posto dell’aliquota unica del 10% arrivano tre scaglioni: 10%, 18% e 25%.',{e:-5},{pre:4,lav:2,pen:1,cet:-4,imp:-4},{rev:.7,only:['RO'],x:{gpot:-.02}}],
 ['ro_unire','Percorso di unione con la Moldova','ist','Commissioni comuni, stessi titoli di studio e un fondo per avvicinare i due Stati, in vista di un’unione.',{v:2,s:2},{rur:2,pen:1,stu:1,cet:-1,imp:-1,pre:-1},{cost:.15,only:['RO'],reg:{MOL:.12},x:{prem:4}}],
 ['ro_iva','IVA di nuovo al 19%','eco','Cancella l’aumento al 21% deciso nell’estate 2025.',{e:2},{pre:4,lav:3,pen:3,rur:2,imp:2},{rev:-.8,only:['RO'],x:{infl:-.1,prem:6}}],
 ['ro_siculi','Autonomia per la Terra dei Siculi','ist','Le zone a maggioranza ungherese avranno un consiglio regionale, risorse proprie e l’ungherese come seconda lingua ufficiale.',{s:-5,v:-3},{stu:1,rur:-3,lav:-2,pen:-2},{cost:.02,only:['RO'],reg:{SIC:.35,CRI:.08,MUN:-.08,MOL:-.1}}],
 ['ro_rientro','Incentivi a chi torna dall’estero','lav','Meno tasse per cinque anni e aiuti per aprire un’attività a chi rientra dopo aver lavorato fuori.',{e:1},{gio:3,lav:2,imp:3,rur:2,dip:-1},{cost:.12,only:['RO'],x:{gpot:.03},reg:{DIA:.2,MOL:.05}}],
 ['ro_boschi','Tracciamento di ogni carico di legno','amb','Telecamere sulle strade forestali e sequestro dei camion per fermare i tagli illegali.',{s:-1,v:-3},{gio:3,stu:4,cet:2,rur:-2,agr:-1,imp:-1},{cost:.03,only:['RO']}],
 ['ro_a8','Autostrada tra Moldavia e Transilvania','inf','La traversata dei Carpazi attesa da trent’anni, pagata in parte con fondi europei.',{e:-1},{imp:4,lav:3,rur:2,gio:2},{cost:.35,opera:1,only:['RO'],x:{gpot:.04},reg:{MOL:.15,TRA:.06,SIC:.04}}],
 /* REPUBBLICA CECA */
 ['cz_tv','Stop al canone radiotelevisivo','ist','La televisione e la radio pubbliche si pagano con il bilancio dello Stato: meno spesa per le famiglie, più potere al governo.',{s:3,v:2},{pen:3,pre:3,lav:1,stu:-3,cet:-2,gio:-1},{cost:.1,only:['CZ'],reg:{PRA:-.08}}],
 ['cz_65','Pensione ferma a sessantacinque anni','lav','Cancella l’aumento graduale verso i 67 anni deciso nel 2024.',{e:-3,v:1},{lav:5,pen:2,pre:2,imp:-3,gio:-1,cet:-1},{cost:.35,only:['CZ'],x:{gpot:-.04},reg:{MSK:.08,SZC:.06}}],
 ['cz_reatt','Due nuovi reattori anche a Temelín','amb','Dopo i due di Dukovany, lo Stato finanzia altri due grandi reattori in Boemia meridionale.',{e:-1},{imp:4,lav:3,pen:1,gio:-1},{cost:.2,only:['CZ'],x:{gpot:.03},reg:{JZC:.12}}],
 ['cz_ets2','No alla tassa europea su benzina e riscaldamento','amb','Il governo non applica il nuovo mercato europeo delle emissioni a case e auto.',{s:2,v:6},{lav:4,rur:4,pen:4,pre:3,imp:1,gio:-3,stu:-3,cet:-2},{only:['CZ'],x:{prem:4}}],
 ['cz_refer','Referendum nazionali su iniziativa dei cittadini','ist','Con un numero sufficiente di firme si vota su ogni tema, tranne tasse e trattati già in vigore.',{v:4,s:1},{rur:3,lav:2,pre:2,cet:-2,stu:-2,imp:-2},{cost:.02,only:['CZ']}],
 ['cz_auton','Meno contributi per i lavoratori autonomi','eco','Torna più basso il contributo minimo di artigiani e partite IVA.',{e:4},{imp:4,agr:1,cet:1,dip:-2,pen:-1},{rev:-.12,only:['CZ']}],
 ['cz_eet','Torna la registrazione elettronica degli incassi','eco','Ogni scontrino arriva in tempo reale al fisco, con regole più semplici per i piccoli negozi.',{e:-2},{dip:2,lav:1,imp:-4,rur:-1,agr:-1},{rev:.2,only:['CZ']}],
 ['cz_agenti','Registro delle associazioni finanziate dall’estero','ist','Chi riceve fondi stranieri e fa politica deve iscriversi, con multe alte per chi non lo fa.',{s:5,v:6},{rur:2,pen:2,lav:1,stu:-6,gio:-4,cet:-4,imp:-1},{only:['CZ'],x:{prem:5},reg:{PRA:-.12}}],
 /* NORVEGIA */
 ['no_olje','Stop a nuove licenze petrolifere','amb','Nessuna nuova area di ricerca di petrolio e gas; i giacimenti aperti continuano fino a esaurimento.',{e:-3,s:-4},{gio:4,stu:4,cet:1,imp:-4,lav:-3,rur:-1},{rev:-.1,only:['NO'],x:{gpot:-.05},reg:{ROG:-.1,VES:-.05,OSL:.05}}],
 ['no_nord','Via libera alle ricerche nel mare del Nord e di Barents','amb','Nuove aree di esplorazione e procedure più rapide per petrolio e gas.',{e:4,s:3},{imp:4,lav:2,rur:1,gio:-4,stu:-4},{rev:.1,only:['NO'],x:{gpot:.04},reg:{ROG:.08,NRD:.04}}],
 ['no_formue','Imposta sul patrimonio più leggera','eco','Fuori dall’imposta il capitale investito nelle imprese.',{e:5},{imp:5,cet:2,lav:-3,gio:-1,pre:-2},{rev:-.3,only:['NO'],x:{gpot:.02}}],
 ['no_tann','Dentista nel servizio pubblico','soc','Le cure dentali costano come una visita medica, con un tetto annuo di spesa.',{e:-4},{pen:4,lav:3,pre:4,gio:3,imp:-1},{cost:.25,only:['NO']}],
 ['no_cavi','Non rinnovare i cavi elettrici con la Danimarca','amb','I collegamenti più vecchi non si sostituiscono: meno scambi, prezzi interni più stabili nel sud del Paese.',{v:4},{lav:2,pen:2,rur:3,agr:1,imp:-1,cet:-2},{only:['NO'],reg:{AGD:.08,ROG:.05}}],
 ['no_vento','Parchi eolici solo con il sì dei comuni e dei sami','amb','Nessun impianto senza l’accordo delle comunità e degli allevatori di renne.',{s:-2,v:1},{rur:4,agr:3,stu:1,imp:-3,lav:-1},{only:['NO'],reg:{NRD:.08,TRO:.04}}],
 ['no_nord2','Piano per il Nord','inf','Strade, ospedali e sconti sui prestiti di studio per chi vive in Troms e Finnmark.',{e:-2},{rur:4,dip:2,stu:1,lav:1},{cost:.12,only:['NO'],reg:{NRD:.14}}],
 ['no_forsvar','Più soldati e navi al confine artico','sic','Accelera il piano di lungo periodo per la difesa, con nuove fregate e più leva.',{v:2,s:1},{pen:2,rur:2,imp:1,cet:1,gio:-1},{cost:.3,only:['NO'],reg:{NRD:.06}}],
 /* AUSTRIA */
 ['at_hack','Pensione dopo 45 anni di contributi','lav','Chi ha 45 anni di contributi può andare in pensione senza penalità, a prescindere dall’età.',{e:-4},{pen:3,lav:6,imp:-2,gio:-2,dip:2},{cost:.15,only:['AT'],x:{prem:6}}],
 ['at_neutr','Rafforzare la difesa neutrale','sic','Più fondi all’esercito e partecipazione a uno scudo difensivo europeo, nel rispetto della neutralità.',{e:1,v:2},{pen:1,rur:2,gio:-2,cet:1,imp:1},{cost:.08,only:['AT']}],
 ['at_schul','Classi di inserimento linguistico','soc','I bambini che non parlano bene il tedesco frequentano classi dedicate prima di entrare nelle classi normali.',{s:2,v:2},{rur:2,pen:1,cet:1,gio:-2,stu:-2},{cost:.01,only:['AT']}],
 ['at_alpen','Limiti ai camion sul Brennero','amb','Divieti notturni e quote di transito per i mezzi pesanti sulla direttrice alpina.',{s:-2,v:1},{rur:3,agr:1,gio:2,imp:-3,lav:-1},{cost:.01,only:['AT'],reg:{TV:.12}}],
 ['at_wohn','Fondo per l’edilizia sociale di Vienna','inf','Un grande piano di alloggi pubblici a canone calmierato nelle città.',{e:-4},{gio:3,pre:3,lav:3,stu:2,imp:-1,cet:-1},{cost:.1,only:['AT'],reg:{WI:.08}}],
 ['at_gas','Uscita dal gas russo','amb','Contratti alternativi, nuovi gasdotti e risparmio energetico per ridurre la dipendenza.',{v:-1},{gio:2,cet:1,imp:-1,pen:-1},{cost:.07,only:['AT']}],
 ['at_foer','Federalismo fiscale tra i Länder','ist','Più autonomia di spesa e di imposta alle regioni, con una perequazione tra ricche e povere.',{e:2,v:-1},{imp:1,cet:1,rur:1,dip:-2},{only:['AT'],reg:{TV:.05,SZ:.05,KT:-.04}}],
 /* SVEZIA */
 ['se_gang','Piano contro le gang e le armi illegali','sic','Pene più severe, polizia nei quartieri a rischio e intercettazioni preventive.',{s:3},{pen:3,cet:3,rur:2,gio:-1,stu:-1},{cost:.04,only:['SE'],reg:{ST:.05,SK:.05}}],
 ['se_hyra','Libero mercato degli affitti','inf','Gli affitti si fissano liberamente: più offerta ma prezzi più alti per chi cerca casa.',{e:5},{imp:3,cet:2,gio:-3,stu:-3,pre:-2},{rev:.01,only:['SE'],reg:{ST:-.04}}],
 ['se_fri','Stop ai profitti nelle scuole private con fondi pubblici','soc','Le scuole finanziate dallo Stato non possono distribuire utili ai proprietari.',{e:-5},{dip:3,lav:3,stu:1,imp:-4,cet:-2},{cost:-.02,only:['SE']}],
 ['se_atom','Nuovi reattori con garanzie di Stato','amb','Lo Stato garantisce il prezzo dell’energia dei nuovi impianti nucleari.',{e:2,s:1},{imp:3,cet:2,rur:1,gio:-2,stu:-2},{cost:.15,only:['SE'],x:{gpot:.04}}],
 ['se_varg','Caccia al lupo e all’alce: più abbattimenti','amb','Quote più alte di abbattimento per proteggere bestiame e coltivazioni.',{s:3},{rur:4,agr:3,gio:-3,stu:-3},{only:['SE'],reg:{NO:.1}}],
 ['se_sprak','Test di svedese per la cittadinanza','sic','Un esame di lingua e conoscenza della società per ottenere la cittadinanza.',{v:3,s:2},{rur:2,pen:2,cet:1,gio:-2,stu:-2},{cost:.003,only:['SE']}],
 ['se_akassa','Assicurazione di disoccupazione più generosa','lav','Sussidi più alti e più lunghi per chi perde il lavoro.',{e:-4},{lav:4,pre:3,dip:1,imp:-2,cet:-1},{cost:.1,only:['SE']}],
 /* BELGIO */
 ['be_index','Congelare l’indicizzazione dei salari','lav','L’aggancio automatico dei salari ai prezzi viene sospeso per due anni.',{e:6},{imp:4,cet:1,lav:-8,pen:-3,dip:-3},{rev:.06,only:['BE'],x:{prem:-5}}],
 ['be_atom','Proroga delle centrali nucleari','amb','Le centrali restano aperte oltre la data fissata per la chiusura.',{e:1},{imp:2,cet:2,rur:1,gio:-2,stu:-2},{cost:-.03,only:['BE']}],
 ['be_pens','Pensioni a punti','lav','Si va in pensione con un punteggio che somma età e anni di lavoro.',{e:5},{pen:-5,lav:-6,imp:3,dip:-4,gio:1},{cost:-.25,only:['BE']}],
 ['be_brux','Piano mobilità per Bruxelles','inf','Metropolitana, parcheggi alle porte e limiti di traffico nel centro.',{s:-1},{gio:2,cet:2,rur:-1,imp:-1},{cost:.06,only:['BE'],reg:{BR:.1}}],
 ['be_lang','Bilinguismo nei servizi pubblici','ist','Gli sportelli pubblici devono servire in entrambe le lingue.',{s:-1},{dip:-1,cet:1,rur:-1},{cost:.01,only:['BE'],reg:{FL:-.05,WA:.05,BR:.05}}],
 ['be_port','Investimento nel porto di Anversa','inf','Nuove banchine e collegamenti ferroviari per i container.',{e:1},{imp:3,lav:2,gio:-1,cet:1},{cost:.1,only:['BE'],reg:{FL:.1}}],
 ['be_plus','Imposta sulle plusvalenze','eco','Tassa sui guadagni finanziari superiori a una soglia annuale.',{e:-5},{lav:3,gio:2,pen:1,imp:-6,cet:-3},{rev:.25,only:['BE'],x:{prem:3}}],
 /* IRLANDA */
 ['ie_house','Piano straordinario per la casa','inf','Alloggi pubblici e sgravi ai costruttori per costruire decine di migliaia di case all’anno.',{e:-3},{gio:5,stu:3,pre:3,imp:-1,cet:-1},{cost:.15,only:['IE'],reg:{DU:.1}}],
 ['ie_corp','Più tasse sulle multinazionali','eco','Un’aliquota più alta sugli utili delle grandi imprese estere con sede nel Paese.',{e:-4},{lav:2,gio:1,imp:-4,cet:-1},{rev:.4,only:['IE'],x:{gpot:-.06,prem:3}}],
 ['ie_slainte','Sanità universale','soc','Un servizio sanitario unico, senza liste d’attesa e con visite gratuite per tutti.',{e:-5},{pen:4,lav:4,pre:3,cet:2,imp:-3},{cost:.3,only:['IE']}],
 ['ie_triple','Fine del «triplo blocco» per le missioni all’estero','sic','Il Paese potrà inviare truppe all’estero senza il via libera delle Nazioni Unite.',{v:1},{gio:-2,pen:-1,rur:-1,imp:1},{only:['IE']}],
 ['ie_gaeil','Più scuole in lingua irlandese','ist','Fondi per aprire nuove scuole in gaelico, soprattutto nelle aree rurali.',{v:-1},{rur:2,stu:1,pen:1},{cost:.01,only:['IE'],reg:{CN:.08}}],
 ['ie_agrm','Meno emissioni dalle stalle','amb','Riduzione obbligatoria del bestiame e dei fertilizzanti per ridurre le emissioni.',{s:-3},{agr:-5,rur:-4,gio:3,stu:3,cet:1},{cost:.04,only:['IE'],reg:{MU:-.08,CN:-.08}}],
 ['ie_fam','Assegno per le famiglie numerose','soc','Un contributo mensile per ogni figlio oltre il secondo.',{e:-2,s:2},{cet:2,rur:2,lav:2,pen:1,gio:-1},{cost:.05,only:['IE']}],
 /* CANADA */
 ['ca_pharma','Assicurazione pubblica sui farmaci','soc','I farmaci essenziali e i contraccettivi sono gratuiti per tutti i residenti.',{e:-5},{lav:4,pen:3,pre:3,imp:-2,cet:1},{cost:.2,only:['CA']}],
 ['ca_carbon','Più tasse sul carbonio','amb','Il prezzo del carbonio sale ogni anno, con un rimborso alle famiglie.',{s:-3,e:-1},{gio:3,stu:3,cet:1,rur:-5,agr:-4,imp:-3},{rev:.15,only:['CA'],reg:{AB:-.15,PR:-.1,QC:.03,BC:.04}}],
 ['ca_pipe','Nuovi oleodotti verso la costa','inf','Via libera a nuove condotte per portare il petrolio ai porti del Pacifico e dell’Atlantico.',{e:2,s:2},{imp:3,rur:2,lav:1,gio:-3,stu:-3},{cost:.05,only:['CA'],reg:{AB:.15,BC:-.08,PR:.05}}],
 ['ca_fr','Il francese lingua comune in Québec','ist','Obbligo del francese nel lavoro e nei servizi pubblici in Québec.',{v:1},{dip:1,rur:1,imp:-1},{only:['CA'],reg:{QC:.12,ON:-.01}}],
 ['ca_ind','Risarcimenti alle comunità indigene','dir','Fondi per i danni storici e per l’acqua potabile nelle comunità delle riserve.',{s:-4},{gio:3,stu:2,rur:-2,pen:-1},{cost:.1,only:['CA']}],
 ['ca_stud','Tetto agli ingressi temporanei','sic','Quote più basse per studenti stranieri e lavoratori temporanei.',{v:3},{rur:2,pen:2,gio:-1,imp:-1,stu:-2},{only:['CA']}],
 ['ca_dent','Odontoiatria pubblica per le famiglie','soc','Cure dentali coperte per le famiglie a reddito basso e medio.',{e:-4},{lav:3,pen:3,pre:3,gio:1,imp:-1},{cost:.08,only:['CA']}],
 /* GIAPPONE */
 ['jp_nasc','Assegni e asili per la natalità','soc','Contributi per ogni figlio e posti negli asili per far fronte al calo demografico.',{e:-3,s:2},{gio:3,lav:3,pre:2,cet:2,pen:-1},{cost:.2,only:['JP']}],
 ['jp_rural','Rilancio delle aree spopolate','inf','Fondi e incentivi per le zone che si svuotano: trasporti, scuole e lavoro a distanza.',{e:-2},{rur:4,agr:3,gio:-1,pen:2},{cost:.08,only:['JP'],reg:{HT:.08,KY:.08,CS:.06}}],
 ['jp_stra','Più lavoratori stranieri qualificati','sic','Visti più facili per infermieri, tecnici e assistenti.',{v:-3,e:2},{imp:3,cet:1,rur:-2,pen:-2,lav:-1},{only:['JP']}],
 ['jp_atom','Riavvio delle centrali nucleari','amb','Le centrali ferme dopo il disastro tornano in servizio con nuovi controlli.',{e:1},{imp:3,cet:2,gio:-3,stu:-3},{cost:-.04,only:['JP']}],
 ['jp_art9','Revisione dell’articolo 9','ist','La Costituzione riconosce formalmente le Forze di autodifesa.',{v:5,s:2},{pen:2,rur:2,gio:-4,stu:-4},{only:['JP'],cost:.02}],
 ['jp_ot','Tetto agli straordinari','lav','Limite rigido alle ore di lavoro extra e sanzioni alle imprese che lo superano.',{e:-3},{lav:4,gio:3,pre:1,imp:-3},{only:['JP']}],
 ['jp_pens','Pensioni a 70 anni','lav','L’età della pensione sale gradualmente fino a settant’anni.',{e:5},{pen:-6,lav:-5,imp:3,cet:-1},{cost:-.3,only:['JP']}],
 /* STATI UNITI */
 ['us_health','Sanità: estensione dei sussidi federali','soc','Premi più bassi e copertura più ampia per chi non ha un’assicurazione del datore di lavoro.',{e:-5},{lav:3,pre:4,pen:2,imp:-2,cet:-1},{cost:.3,only:['US']}],
 ['us_gun','Verifiche universali sulle armi','dir','Controlli su tutti gli acquisti di armi e divieto per alcuni fucili d’assalto.',{s:-3},{gio:3,stu:3,cet:2,rur:-5,agr:-3},{only:['US']}],
 ['us_border','Controlli e barriera alla frontiera','sic','Più agenti, tecnologia e nuovi tratti di barriera al confine.',{v:5},{rur:3,pen:2,agr:1,gio:-3,stu:-3},{cost:.15,only:['US'],reg:{SC:.08,CA:-.06}}],
 ['us_corp','Taglio delle tasse alle imprese','eco','Meno imposte sugli utili e sugli investimenti.',{e:5},{imp:5,cet:2,lav:-2,gio:-2},{rev:-.4,only:['US'],x:{gpot:.04,prem:4}}],
 ['us_oil','Via libera alle trivellazioni','amb','Più concessioni per petrolio e gas su terre federali.',{e:3,s:3},{imp:3,rur:3,lav:1,gio:-4,stu:-4},{only:['US'],reg:{SC:.08,CA:-.08}}],
 ['us_loan','Cancellazione di parte del debito studentesco','ist','Lo Stato cancella una parte dei prestiti per l’università.',{e:-4},{gio:5,stu:6,pre:3,cet:-2,imp:-2,pen:-2},{cost:.3,only:['US']}],
 ['us_infra','Piano nazionale per le infrastrutture','inf','Ponti, ferrovie, reti elettriche e banda larga in tutti gli Stati.',{e:-1},{lav:3,imp:3,rur:2,cet:1},{cost:.35,only:['US'],x:{gpot:.05}}],
 ['us_vote','Registrazione automatica e voto per posta','dir','Gli elettori sono iscritti automaticamente alle liste e possono votare per corrispondenza.',{s:-2},{gio:3,stu:3,lav:1,rur:-2,pen:-1},{only:['US']}],
 /* altri Paesi: più leggi su temi locali */
 ['gr_turi','Limiti al turismo di massa','amb','Tassa di soggiorno e tetto agli arrivi nelle isole più affollate.',{s:-2},{gio:1,cet:1,imp:-3,rur:-1},{rev:.05,only:['GR'],reg:{SAE:-.05,CRE:-.05,ION:-.05}}],
 ['gr_isole','Piano per le isole minori','inf','Collegamenti, scuole e sanità nelle isole più isolate.',{e:-2},{rur:3,pen:2,dip:1},{cost:.05,only:['GR'],reg:{NAE:.08,SAE:.05}}],
 ['pt_gold','Fine dei visti d’oro e degli affitti brevi','inf','Stop ai visti agli investitori immobiliari e giro di vite sugli alloggi turistici.',{e:-2},{gio:3,stu:2,pre:2,imp:-3,cet:-1},{only:['PT'],reg:{LIS:.05,ALG:-.06}}],
 ['pt_regio','Regionalizzazione','ist','Più poteri alle regioni amministrative, con elezioni dirette dei presidenti.',{e:1,v:-1},{rur:2,cet:1,dip:-1},{cost:.02,only:['PT'],reg:{NOR:.06,ALE:.06}}],
 ['pl_atom','Prima centrale nucleare in Pomerania','amb','Un investimento miliardario per la prima centrale atomica del Paese.',{e:2},{imp:3,lav:2,cet:1,gio:-1},{cost:.25,only:['PL'],reg:{PM:.1}}],
 ['pl_coal','Chiusura delle miniere di carbone','amb','Uscita programmata dal carbone, con riconversione dei territori minerari.',{s:-3},{gio:3,stu:2,lav:-4,rur:-2,imp:-1},{cost:.1,only:['PL'],reg:{SL:-.12,DS:-.05}}],
 ['nl_stik','Riduzione dell’azoto: acquisto delle aziende agricole','amb','Lo Stato compra le aziende più inquinanti vicine ai parchi naturali.',{s:-3},{agr:-6,rur:-4,gio:3,stu:2,cet:1},{cost:.1,only:['NL'],reg:{OVE:-.08,GEL:-.06}}],
 ['nl_huur','Tetto agli affitti nel settore libero','inf','Gli affitti liberi non possono superare un limite legato alla qualità dell’alloggio.',{e:-4},{gio:3,stu:3,pre:3,imp:-3,cet:-2},{only:['NL']}],
 ['es_viv','Tetto agli affitti nelle zone tese','inf','Nelle città dove l’affitto supera una soglia di reddito si applica un tetto.',{e:-4},{gio:4,stu:3,pre:3,imp:-3,cet:-2},{only:['ES']}],
 ['es_tur','Moratoria sugli affitti turistici','inf','Nuove licenze di appartamenti turistici sospese nelle aree sature.',{s:-1},{gio:2,cet:1,pre:1,imp:-3,rur:-1},{only:['ES']}],
 ['fr_ret','Pensione a 62 anni: abrogare la riforma','lav','Si torna all’età pensionabile precedente, con un costo più alto per i conti.',{e:-5},{pen:3,lav:6,dip:3,imp:-3,cet:-1,gio:1},{cost:.3,only:['FR'],x:{prem:8}}],
 ['fr_epr','Sei nuovi reattori','amb','Un piano per sei nuovi reattori nucleari di nuova generazione.',{e:2},{imp:3,lav:2,cet:2,gio:-2,stu:-2},{cost:.2,only:['FR']}],
 ['uk_nhs','Liste d’attesa: piano per il servizio sanitario','soc','Più medici, più sale operatorie e obiettivi vincolanti sui tempi di attesa.',{e:-4},{pen:4,lav:3,cet:2,pre:2,imp:-2},{cost:.25,only:['UK']}],
 ['uk_acqua','Rinazionalizzare le aziende idriche','inf','Le società dell’acqua tornano sotto controllo pubblico.',{e:-6},{lav:3,gio:3,pen:2,imp:-4,cet:-2},{cost:.2,only:['UK']}],
 ['de_bahn','Più soldi per le ferrovie','inf','Miliardi per rinnovare la rete ferroviaria e rendere i treni puntuali.',{e:-1},{gio:2,lav:2,cet:2,imp:1,rur:1},{cost:.2,only:['DE']}],
 ['de_wehr','Servizio militare volontario','sic','Un anno di servizio volontario con paga e agevolazioni per chi lo sceglie.',{v:3},{pen:1,rur:2,gio:-2,stu:-2},{cost:.06,only:['DE']}]
];
const CAT_OK=['eco','lav','soc','dir','sic','amb','inf','ist'];
const damp=(g,f)=>{const o={};Object.keys(g).forEach(k=>{o[k]=+(-g[k]*f).toFixed(2)});return o};
const soft=(g,f)=>{const o={};Object.keys(g).forEach(k=>{if(g[k]<0)o[k]=+(-g[k]*f).toFixed(2)});return o};
let added=0;
ROWS.forEach(([id,name,cat,d,pos,g,ex])=>{
 if(LAWS.some(x=>x.id===id)||!CAT_OK.includes(cat))return;
 LAWS.push({id,name,cat,d,pos,g,...ex});added++;
 const c=Math.abs(ex.cost||ex.rev||.05);
 if(!AMD[id])AMD[id]={t:'Dettagli della legge',it:[
  {k:'grad',nm:'Introduzione graduale in tre anni',tg:1,e:{cost:-(ex.cost||0)*.2,g:damp(g,.2)},d:0},
  {k:'part',nm:'Tavolo con le parti sociali e i territori',tg:1,e:{cost:.004,g:soft(g,.3)},d:0}]};
});
window.V75_LAWS=added;

/* ---------- crisi lampo: un partner minaccia di uscire poche settimane dopo la nascita ---------- */
const weakest=()=>govPartners().filter(p=>p!==S.me).sort((a,b)=>S.gov.psat[a]-S.gov.psat[b])[0];
const wn=()=>{const p=weakest();return p?pn(p):'un alleato'};
const FLASH={id:'e7lampo',cat:'scan',t:'Crisi lampo: il governo è appena nato e già traballa',
 cond:()=>!!(S.gov&&S.gov.pm===S.me&&S.t-S.gov.since<=3&&govPartners().length&&weakest()),
 tx:()=>{return 'Pochi mesi dopo il giuramento, '+wn()+' accusa il governo di non rispettare il patto di coalizione e minaccia di ritirare i ministri. I giornali parlano di «governo a termine».'},
 ch:[['Concedi un ministero in più',()=>{const p=weakest();if(p)S.gov.psat[p]=Math.min(100,S.gov.psat[p]+18);S.unity-=4;return wn()+' resta, ma nel tuo partito qualcuno mugugna per i posti ceduti.'}],
     ['Vertice di maggioranza con tutti i leader',()=>{govPartners().forEach(p=>S.gov.psat[p]=Math.min(100,S.gov.psat[p]+7));ch(S.me,.03);return 'Un documento comune di dieci punti ricuce lo strappo. Per ora.'}],
     ['Rilancia: «chi vuole uscire, esca»',()=>{const p=weakest();if(ROLL()<.4){ch(S.me,.08);return 'Il bluff funziona: '+wn()+' ci ripensa.'}if(p)S.gov.psat[p]=Math.min(S.gov.psat[p],14);ch(S.me,-.08);return wn()+' sbatte la porta a parole: la rottura è questione di settimane.'}]]};
FLASH.cond0=FLASH.cond;FLASH.cond=()=>evOn(FLASH.cat)&&FLASH.cond0();
GEV.push(FLASH);

/* ---------- rimpasti decisi dall'IA ---------- */
const _pl=partnerLeaves;
partnerLeaves=function(p){const early=S.gov&&S.t-S.gov.since<=4;const nm=pn(p);const out=_pl.apply(this,arguments);
 if(early){try{logm('Crisi lampo: '+nm+' esce dalla maggioranza a pochi mesi dal giuramento.');newsAdd('crisis',{n:nm},2.8)}catch(e){}}return out};
const _qs=quarterStories;
quarterStories=function(){_qs.apply(this,arguments);
 try{if(S.gov&&S.gov.pm===S.me&&S.t-S.gov.since>=1&&S.t-S.gov.since<=3&&govPartners().length&&weakest()&&S.gov.psat[weakest()]<62&&H(CID()+'|lampo|'+S.t)%1000<260&&!(S.evSeen&&S.evSeen.e7lampo!=null&&S.t-S.evSeen.e7lampo<8)){
   S.evSeen=S.evSeen||{};S.evSeen.e7lampo=S.t;if(S.modal)S.queue.push({kind:'evq',id:'e7lampo',ek:'g'});else openEvent(FLASH,'g')}}catch(e){}
 try{if(!S.gov||S.gov.pm===S.me||S.gov.pm==='TEC'||!S.gov.team||S.t-S.gov.since<6)return;
  if(H(CID()+'|rimp|'+S.t)%1000>=70)return;
  const xs=Object.values(S.gov.team).filter(x=>x.p!==S.me);if(!xs.length)return;
  const x=xs.sort((a,b)=>(b.risk-b.comp*.1)-(a.risk-a.comp*.1))[0];const old=x.nm;
  const n=replaceMin(x.m);
  logm('Rimpasto di governo: '+old+' lascia il ministero '+MINN[x.m].toLowerCase()+'; arriva '+(n&&n.nm||'un nuovo ministro')+'.');
  newsAdd('event',{t:'Rimpasto a Palazzo',c:old+' lascia '+MINN[x.m]},1.3)}catch(e){}};
})();
