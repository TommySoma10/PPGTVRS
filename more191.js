/* ===== v175: la storia lunga — Norvegia, 1945–oggi =====
   Risultati elettorali: tabelle di Wikipedia (en) lette il 27/12/2026; dettagli d'epoca in parte a memoria. Nomi e volti di fantasia; quelli veri nell'Excel («NOLUNGA» e capitoli). PIL, prezzi e debito sono stime. */
(function(){
const A=SAGA171,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const legge=(da,a)=>()=>{if(da.includes(S.elaw)){S.elaw=a;S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS[a].name.toLowerCase()+'.')}};
const FATTI=[
 f('no_legge53',1953,0,'colpo','Seggi un po’ più giusti','Con la vecchia legge il partito laburista, sotto la metà dei voti, ha più della metà dei seggi. Si passa a un metodo che dà un po’ di fiato ai medi. Ai laburisti, per ora, la maggioranza resta: di poco, e con molto fair play.',{piano:1,se:()=>S.elaw==='no45',non:'',fino:20,f:legge(['no45'],'no53')}),
 f('no_sp59',1959,1,'cambia','I contadini si trasferiscono al centro','Nelle campagne ogni anno chiudono migliaia di fattorie: con un nome da contadini si vincono sempre meno voti. Il partito si chiamerà «di centro». Le riunioni, per scaramanzia, restano nelle stalle grandi.',{p:'NSP',n:'NSP',ref:'NO1993:NSP',o:{leader:'Per Bortensen',fam:'Centro agrario',pos:[1,4,3]},capo:0}),
 f('no_sof',1961,1,'scinde','Un giornale e quattro espulsi','Pubblicavano un settimanale contro la bomba atomica e contro la NATO. Il partito li ha espulsi tutti insieme. A Pasqua fondano un partito; in settembre prendono due seggi, e sono esattamente i due che ai laburisti mancano per la maggioranza.',{p:'NAP',n:'SOF',da:{NAP:.05,NKP:.12},mp:0,o:{name:'Partito Socialista del Popolo',leader:'Knut Løfsberg',fam:'Socialisti contro la NATO',color:'#b0305a',pos:[-8,-4,5],sg:'PSP'},v:2.4,casa:1}),
 f('no_dnf',1972,3,'scinde','Metà liberali, metà Europa','Il referendum è finito, il partito più antico del Paese no: metà era per il sì, metà per il no. In un albergo di Røros si contano, si stringono la mano e si dividono. Otto deputati su tredici se ne vanno, con dietro molti meno elettori.',{p:'NVE',n:'DNF',da:{NVE:.45},mp:.6,o:{name:'Nuovo Partito Liberale',leader:'Helge Seierstad',fam:'Liberali europeisti',color:'#3f8fb5',pos:[3,-2,-6],sg:'NPL'},v:3.4,casa:1}),
 f('no_alp',1973,1,'nasce','Il cinema Saga','Millecinquecento persone in un cinema di Oslo ascoltano un signore anziano che beve liquore all’uovo da un bicchierino, sul palco, e dice basta tasse. Il partito porta il suo nome, seguito da ciò che vuole ridurre. È il nome di partito più lungo d’Europa.',{n:'NFP',ref:'NO1993:NFP',o:{name:'Lista Langset contro Tasse e Divieti',leader:'Anders Langset',fam:'Protesta contro le tasse',color:'#1a3f7a',pos:[8,4,4],sg:'LL'},da:{NHO:.1,NAP:.04,NSP:.05,NVE:.05},v:5}),
 f('no_nro',1973,1,'nasce','Studenti in fabbrica','Sono maoisti, sono molto intelligenti e ne sono molto sicuri. Lasciano l’università per lavorare in acciaieria, dove gli operai li trovano gentili. Alle elezioni si presentano con un altro nome, perché la rivoluzione non si vota.',{n:'NRO',ref:'NO1993:NRO',o:{leader:'Sigurd Allernes',fam:'Marxisti-leninisti'},da:{NKP:.3},v:.6}),
 f('no_sv73',1973,2,'fonde','Tutti quelli del no, a sinistra','Socialisti del popolo, comunisti e laburisti dissidenti hanno battuto insieme l’Europa. Fanno una lista sola e prendono sedici seggi. Due anni dopo diventa un partito; i comunisti, sul più bello, chiedono di restare anche comunisti.',{a:'SOF',b:'NKP',n:'NSV',ref:'NO1993:NSV',o:{leader:'Finn Gustafson',fam:'Socialisti contro l’Europa'},tieni:1.1}),
 f('no_frp',1977,0,'cambia','Il fondatore non c’è più','Anders Langset è morto tre anni fa, e un partito con il nome di un morto invecchia in fretta. Meno tasse, meno Stato, meno aiuti all’estero: «avanti». Per la prima volta nel nome non c’è la parola «contro».',{p:'NFP',n:'NFP',ref:'NO1993:NFP',o:{leader:'Arve Lønnestad'}}),
 f('no_dnf88',1988,1,'fonde','Un matrimonio di riparazione','Sedici anni dopo, i due mezzi partiti liberali fanno la somma: zero seggi più zero seggi. Si riuniscono commossi. Al ristorante chiedono il conto separato, per abitudine.',{a:'NVE',b:'DNF',tieni:1}),
 f('no_nmg',1988,3,'nasce','Verdi in un Paese verde','Le liste ambientaliste locali fondano un partito nazionale. Per venticinque anni prenderanno meno voti di quanti alberi ci siano in un parco di Oslo.',{n:'NMG',ref:'NO2021:NMG',o:{leader:'Rasmus Hansholm'},da:{NSV:.02,NVE:.06},v:.4}),
 f('no_legge89',1989,0,'colpo','Otto posti per chi è rimasto corto','Alle ultime elezioni i liberali hanno preso il tre per cento e niente seggi. Nascono otto seggi di livellamento, per chi supera il quattro per cento nel Paese.',{piano:1,se:()=>S.elaw==='no53'||S.elaw==='no45',non:'',fino:8,f:legge(['no53','no45'],'nor93')}),
 f('no_kys',1999,0,'nasce','Il deputato con la giacca di foca','Caccia le balene, porta una giacca cucita con la foca che ha preso da sé e dorme sul peschereccio. In Aula è entrato da solo, e adesso gli serve un partito: la costa contro la burocrazia, e contro chiunque ami troppo le balene.',{n:'KYS',o:{name:'Lista della Costa',leader:'Steinar Bastøy',fam:'Pescatori e balenieri',color:'#1f6f8b',pos:[2,4,7],sg:'LC'},da:{NSP:.06,NKF:.03,NHO:.02,NFP:.02},v:1.7}),
 f('no_legge05',2005,0,'colpo','Uno per contea','I seggi salgono a centosessantanove e quelli di livellamento a diciannove, uno per ogni contea. Così il Parlamento somiglia di più ai voti.',{piano:1,se:()=>S.elaw==='nor93',non:'',fino:8,f:legge(['nor93'],'nor')}),
 f('no_rodt',2007,0,'cambia','Meno alleanza, più rosso','La lista elettorale e il vecchio partito maoista si fondono. Nel programma nuovo la rivoluzione armata non c’è più. Un delegato chiede quando l’hanno tolta: nessuno se lo ricorda.',{p:'NRO',n:'NRO',ref:'NO2021:NRO',o:{leader:'Torstein Dahlen'},piano:1}),
 f('no_kys09',2009,1,'muore','La costa resta, la lista no','La balena si vende poco anche in casa. Il deputato con la giacca torna al largo.',{p:'KYS',verso:{NFP:.4,NSP:.3,NHO:.1},piano:1})];
const EV=A.leggi('sgno',`@1945|3|gov|I processi e la barba del poeta|Quarantamila persone sono accusate di avere aiutato l’occupante. Il capo del governo fantoccio è stato fucilato una notte di ottobre. Il problema è il più grande scrittore del Paese, ottantasei anni, che ha regalato a Goebbels la medaglia del Nobel.|100
-Perizia medica e una multa|0|dem+.1|cet+2 pen+1 stu-2|«Facoltà mentali durevolmente indebolite». Lui, per risposta, scrive un libro lucidissimo.
-Processo come tutti gli altri|1|dem+.2|lav+3 stu+3 cet-1|In aula è sordo e gentile. La gente, di notte, lancia i suoi libri oltre il cancello del suo giardino.
-Pene leggere per i pesci piccoli, presto|2|gp+.03|cet+3 imp+2 lav-2|Nel 1957 sono tutti fuori. Nei paesi, però, si sa chi non salutare per altri quarant’anni.
@1949|0|est|Una nota sovietica e una firma a Washington|Mosca chiede se la Norvegia darà basi agli americani. Il ministro degli Esteri voleva un’alleanza con svedesi e danesi, ma gli svedesi vogliono restare neutrali anche con la Norvegia. Il quattro aprile si firma, con o senza di voi.|010
-Firmare, ma niente basi straniere in tempo di pace|4|us+5 ru-3 ur+2|cet+4 imp+3 stu-1|Resterà così per settant’anni. Poi si discuterà di che cosa voglia dire «base».
-Firmare senza condizioni|1|us+7 ru-6 ur+4|imp+4 cet+2 lav-2 stu-3|Arrivano i radar, poi gli uomini dei radar, poi un bowling a Bodø.
-Restarne fuori|-3|us-6 ru+3|stu+3 cet-4 imp-3|Danesi e islandesi firmano. A Kirkenes, dove il confine si vede dalla finestra, comprano tende più spesse.
@1953|1|eco|Il Nord ricostruito|Prima di andarsene, i tedeschi hanno bruciato ogni casa dal fiordo di Lyngen al confine russo. Cinquantamila persone erano state portate via, venticinquemila hanno passato l’inverno nelle grotte e sotto le barche. Sono tornati tutti, contro gli ordini. Le case nuove sono pronte: tutte uguali, dipinte di colori diversi per non sbagliare porta.|120
-Un piano per il Nord: porti, luce, fabbriche del pesce|5|cost+.2 gp+.05|rur+6 lav+4 imp+1|I giovani restano ancora una generazione. È esattamente quello che serviva.
-Aiutare chi vuole trasferirsi a Sud|-1|cost+.08|cet+1 imp+2 rur-5|A Oslo aprono un circolo degli abitanti di Vardø. Si trovano ogni sabato, a parlare di Vardø.
-Sussidi ai pescherecci|2|cost+.12|rur+4 imp+1|Le barche grandi ringraziano. Il merluzzo, che non è stato consultato, comincia a scarseggiare.
@1960|3|eco|Finalmente un’automobile|Dalla guerra, per comprare un’auto serviva un permesso: lo avevano i medici, gli ostetrici e chi conosceva qualcuno. Da ottobre basta avere i soldi. Davanti ai concessionari di Oslo c’è la coda dalla notte.|100
-Tassarle al doppio e fare le strade|2|rev+.25 gp+.04|lav+3 cet+2 imp+1|Gallerie, ponti, traghetti. Sessant’anni dopo, per lo stesso principio, sarete il Paese delle auto elettriche.
-Lasciare il permesso|-6||lav-4 cet-5 gio-4|Un deputato viene trovato con due automobili. Il permesso lo aveva firmato suo cognato.
-Più tram e più treni|0|cost+.15|lav+2 stu+2 cet-2|I treni arrivano fino a Bodø, e non oltre. Non oltre, mai più.
@1963|2|scan|Ventuno minatori alle Svalbard|A Ny-Ålesund, in una miniera di Stato, a novembre sono morti in ventuno. La relazione dice che i rapporti sulla sicurezza erano fermi sul tavolo di un ministro. Il governo è di minoranza per un solo seggio, e la televisione, per la prima volta, trasmette il dibattito.|012
-Mandare via il ministro prima del voto|1|dem+.1|lav+1 cet+2|Basta per un pelo. In aula un deputato piange: conosceva sei dei ventuno.
-Assumersi la colpa davanti a tutti|3|dem+.3|cet+4 lav+4 pen+3|Cade il governo, per ventotto giorni. Il Paese scopre che si può cambiare governo e che il giorno dopo c’è ancora il pane.
-Dire che era una disgrazia|-6|dem-.2|lav-6 cet-4 stu-4|Il giorno dopo un giornale pubblica i rapporti. Con le date.
@1966|1|soc|Una pensione anche per la nonna del faro|Il progetto è pronto dopo vent’anni: un’unica assicurazione per tutti, vecchiaia, malattia, vedove, invalidi. La pagherà lo Stato con chi lavora. In Aula, cosa mai vista, sono d’accordo dalla destra ai comunisti.|100
-Approvarla intera|6|cost+.6 rev+.35|pen+7 lav+5 cet+3 imp-1|Entra in vigore il primo gennaio. Una vedova di Lofoten ringrazia per lettera e manda uno stoccafisso; al ministero non sanno a che capitolo registrarlo.
-Solo la pensione minima, il resto privato|1|cost+.2|pen+3 imp+3 lav-2|Le assicurazioni aprono un ufficio in ogni fiordo. Chiudono al primo inverno.
-Aspettare di avere i soldi|-2||pen-4 lav-3 imp+1|I soldi arriveranno tra tre anni, dal fondo del mare. Nessuno lo sa ancora.
@1969|3|eco|Un telegramma la vigilia di Natale|Gli americani avevano scavato più di trenta buchi nel Mare del Nord, tutti asciutti, e pagavano la penale per smettere. L’ultimo no. A Ekofisk il geologo è uscito in coperta con un barattolo: è petrolio, ed è tantissimo. Il Paese ha meno di quattro milioni di abitanti.|201
-Una compagnia di Stato, e metà di tutto|3|rev+.3 cost+.1|lav+5 cet+3 imp-1|Un avvocato e due geologi in un ufficio a Stavanger. Dieci anni dopo è l’azienda più grande del Nord.
-Concessioni agli stranieri, tasse altissime|1|rev+.45 us+2|cet+2 imp+2 lav+1|Protestano, minacciano, restano. Dove vuoi che vadano: il petrolio è qui.
-Piano: estrarne poco|0|rev+.1 gp-.02|stu+4 rur+3 imp-4|«A passo di Stato», scrive la commissione. I vicini, che estraggono tutto, vi prendono in giro finché dura il loro.
@1972|2|est|Cinquantatré e mezzo|Il venticinque settembre si vota: Comunità europea, sì o no. Il governo, i giornali, le banche e i sindacati sono per il sì. Contro ci sono pescatori, contadini, studenti maoisti e pastori luterani, che non si erano mai trovati prima nella stessa stanza.|010
-Dimettersi se vince il no|-1|dem+.1|cet+1 lav-1|Vince il no. Ci si dimette davvero, e l’Europa, un po’ offesa, va avanti in nove.
-Restare neutrali e contare|2|eu-1|rur+3 cet+1 imp-3|Le famiglie non si parlano fino a Natale. A Natale si parlano di altro.
-Chiedere subito un accordo commerciale|3|eu+2 gp+.04|imp+4 cet+2 rur+1|Pesce e alluminio passano quasi senza dazi. Il quasi, per i salmoni, durerà cinquant’anni.
@1977|1|eco|Bravo|Un pozzo nel Mare del Nord sputa petrolio da una settimana, a cinquanta metri di altezza: una valvola era montata alla rovescia. È arrivato un texano con il casco rosso e la moglie. In televisione dice che ha visto di peggio, ma non dice dove.|210
-Fermare le trivelle più a nord|3|rev-.1|stu+4 rur+4 imp-3|Per tre anni niente pozzi sopra il sessantaduesimo parallelo. I merluzzi non mandano ringraziamenti, ma restano.
-Regole di sicurezza norvegesi, in norvegese|2|cost+.03|lav+5 cet+2 imp-1|Fino a ieri i cartelli erano in inglese, e il verso della valvola era scritto in piccolo.
-Il petrolio evapora: avanti|-2|rev+.1|imp+3 stu-5 rur-4|Era vero, evapora quasi tutto. Non è una frase da dire con gli stivali puliti.
@1980|0|soc|Una gamba su cinque|Una piattaforma usata come albergo per operai si è rovesciata in venti minuti, con onde di dodici metri. Centoventitré morti su duecentododici. Si era rotta una gamba su cinque, per una saldatura di sei millimetri fatta quattro anni prima in Francia.|100
-Un’autorità che possa fermare qualsiasi impianto|3|cost+.03 gp+.01|lav+6 cet+3 imp-1|La fermano spesso. Gli incidenti, per quarant’anni, si contano sulle dita.
-Risarcire le famiglie e raddrizzarla|1|cost+.04|lav+3 cet+2|Ci provano tre volte. Alla terza la trovano, e dentro ci sono ancora trenta giacche.
-Lasciare l’inchiesta alle compagnie|-4||lav-6 stu-3 imp+2|Il rapporto è rilegato molto bene.
@1981|0|sic|Una diga e una tenda davanti al Parlamento|Ad Alta si vuole sbarrare il fiume dei salmoni e allagare i pascoli delle renne. I sami hanno piantato una tenda davanti al Parlamento e hanno smesso di mangiare. Seicento poliziotti, uno su dieci di quelli che avete, dormono su una nave da crociera nel fiordo.|012
-Fare la diga|-1|ur+4 gp+.02|imp+3 lav+3 stu-6 rur-1|Li staccano dalle catene uno a uno, a meno trenta, con le tronchesi. Dieci anni dopo la prima ministra ammette che la corrente non serviva.
-Fermarla e fare un Parlamento dei sami|2|dem+.3 gp-.01|stu+6 gio+4 lav-2 imp-2|Lo apre il re, in una sala di legno. Chiede scusa in una lingua che i suoi maestri vietavano a scuola.
-Una diga più bassa|0|gp+.01|cet+2 lav+1 stu-2|Il villaggio non finisce sott’acqua. I pascoli, un po’. La renna media non nota la differenza; il pastore sì.
@1984|0|scan|Una valigetta all’aeroporto|Un giovane diplomatico, biondo, amico di mezzo governo, è stato arrestato all’aeroporto mentre partiva per Vienna con sessantasei documenti nella borsa. A Vienna lo aspettava un generale del KGB. Lui dice che costruiva la pace.|112
-Processo a porte aperte, dove si può|2|ru-3 us+2 dem+.1|cet+3 imp+2 stu-1|Vent’anni. Ne farà otto, poi si trasferirà a Cipro, in affari, con dei russi.
-Espellere cinque diplomatici sovietici|2|ru-5 us+3|cet+3 pen+2|Mosca ne espelle cinque dei vostri. A Oslo si liberano cinque posti in un ottimo asilo.
-Dire il meno possibile|-3|us-3 dem-.1|stu-3 cet-3|Gli alleati smettono di mandarvi le carte interessanti. Ve ne accorgete dalla noia.
@1986|1|eco|Petrolio a dieci dollari|In sei mesi un barile è passato da trenta a dieci. Metà del bilancio era quello. Le famiglie, intanto, hanno scoperto il credito facile e hanno tutte una cucina nuova. Tra le due cose c’è di mezzo la vostra corona.|012
-Svalutare e stringere la cinghia|-3|cost-.4 shock+.2 gp+.05|lav-4 cet-3 imp+4|Si chiama «cura di patate». Le cucine nuove restano: da pagare.
-Tassare benzina e auto|-4|rev+.35|cet-4 lav-3 rur-4 stu+1|Il governo cade su tre centesimi al litro. Arriva una donna con otto ministre su diciotto, e i giornalisti stranieri chiedono se è uno scherzo.
-Spendere le riserve e aspettare|0|debt+3 shock-.1|lav+2 cet+2 imp-3|Il prezzo risale, un po’, tra quattro anni. Le riserve no.
@1990|2|eco|Un fondo per chi non è ancora nato|Il petrolio, un giorno, finirà. La proposta è di una noia straordinaria: mettere i ricavi in un fondo, investirli all’estero e spendere ogni anno solo quello che rende. Il ministro delle Finanze la presenta un venerdì di giugno, davanti a undici deputati.|011
-Mettere via tutto|1|cost+.1 debt-2|cet+2 stu+3 imp+1 lav-1|Per sei anni il fondo è vuoto e fa ridere. Trent’anni dopo vale trecentomila euro a testa, neonati compresi.
-Metà via, metà in strade e ospedali|3|gp+.05 debt-1|lav+3 rur+4 cet+2|Un tunnel per ogni isola. In una, abitata da nove persone, il tunnel ha due corsie.
-Meno tasse adesso|4|rev-.4 shock-.1|cet+4 imp+4 stu-2|Una generazione ringrazia. Quella dopo legge i conti, e non ringrazia.
@1991|3|eco|Tre banche su tre|Le case hanno perso un terzo del valore, le cooperative di pescatori non pagano, e a ottobre la seconda banca del Paese ha finito il capitale. La prima e la terza lo finiranno prima di Natale. Il direttore ha detto che si tratta di un problema «contabile».|011
-Lo Stato compra tutto, gli azionisti perdono tutto|1|debt+2.5 shock-.3|pen+3 lav+4 imp-4|Tra dieci anni le rivendete guadagnandoci. Verranno a chiedervi come, nel 2008, quando sarà tardi.
-Garanzie e tempo|0|debt+1.5 shock-.1 gp-.03|imp+4 cet+1 lav-2|Le banche restano dei loro proprietari. Anche le perdite, che però sono vostre.
-Lasciarne fallire una, per esempio|-4|shock+.6|imp-5 cet-5 pen-5|L’esempio arriva a tutti nello stesso pomeriggio.
@1993|2|est|Una fattoria con i lamponi|Un sociologo e sua moglie, diplomatica, ospitano in segreto da mesi israeliani e palestinesi in case di campagna. Dicono che sono professori in ferie. Hanno parlato tutta la notte, hanno giocato con un bambino di quattro anni; adesso hanno un testo e chiedono un governo che ci metta la firma sotto.|000
-Metterci la faccia e i soldi|5|un+5 us+3 cost+.03|cet+4 stu+5|La stretta di mano la fanno a Washington, e il merito pure. Voi ci mettete il nome della città.
-Aiutare e restare nell’ombra|2|un+3 us+2|cet+2 stu+2|Il segreto regge fino ad agosto. Regge, cioè, tre giorni in più del previsto.
-Restarne fuori|-2|un-3|stu-3 cet-1|I professori finiscono le ferie altrove.
@2000|0|gov|Cadere per una centrale mai costruita|La maggioranza dell’Aula vuole due centrali a gas. Il primo ministro, che è un pastore, le vuole solo quando si potrà catturare l’anidride carbonica. Tutti gli consigliano di cambiare la legge. Lui consiglia a tutti di cambiare governo.|012
-Costruirle|-1|gp+.04 rev+.05|imp+4 lav+3 stu-5|Ne aprono una nel 2007. Costa così cara che resta quasi sempre spenta.
-Solo con la cattura del carbonio|1|cost+.1|stu+4 cet+1 imp-2|Un impianto promesso come «il nostro sbarco sulla luna». Dopo sei anni il razzo viene archiviato.
-Isolare le case, che consumano troppo|2|cost+.12 gp+.02|cet+3 lav+2 rur+1|Doppi vetri in un milione di finestre. Nessuno intitola un governo ai doppi vetri.
@2001|2|sic|Quattrocentotrentatré su una nave da carico|Una nave norvegese ha raccolto al largo dell’Australia i naufraghi di un peschereccio, quasi tutti afgani. L’Australia ha chiuso le acque e mandato le forze speciali a bordo. Il capitano dice alla radio che ha cinque bagni e due donne incinte.|100
-Difendere il capitano in tutte le sedi|3|un+4 us-1|cet+4 stu+4 pen+1|Gli danno una medaglia dell’ONU per i rifugiati. L’Australia rivince le elezioni con i manifesti sui naufraghi.
-Prenderne una parte|0|cost+.01 un+3|stu+4 cet-1 rur-1|Sei famiglie a Drammen. Un ragazzo di quella nave, oggi, guida un traghetto.
-È una faccenda tra l’armatore e gli australiani|-3|un-3|imp+1 stu-4 cet-3|Un Paese di marinai vi guarda in silenzio. È molto, molto lungo.
@2003|3|soc|Quaranta donne su cento|Un ministro conservatore, senza avvisare i colleghi, ha detto a un giornale di essere «stufo del club dei maschi». Vuole una legge: nei consigli delle grandi società quattro posti su dieci alle donne. Oggi ce n’è uno su sedici. Chi non si adegua, chiude.|102
-Legge, e chi non rispetta chiude|3|dem+.1|cet+3 stu+5 imp-4|Nessuna chiude. Settanta donne finiscono in tre consigli ciascuna, e le chiamano «le gonne d’oro».
-Una raccomandazione|-1||imp+3 stu-3|Le raccomandazioni vengono rilegate e appoggiate accanto alle altre.
-Prima i padri a casa, poi le madri in consiglio|3|cost+.08 gp+.03|cet+4 lav+4 gio+4|Dieci settimane che solo il padre può prendere. Nei parchi di Oslo, il martedì, ci sono solo uomini con la carrozzina.
@2011|2|sic|Il ventidue luglio|Un uomo travestito da poliziotto ha ucciso settantasette persone: otto con una bomba davanti al palazzo del governo, sessantanove su un’isola dove i giovani laburisti facevano il campeggio. Era norvegese. Per tre ore, in televisione, qualcuno aveva dato per scontato il contrario.|100
-Più democrazia, più apertura, mai ingenuità|6|dem+.4 ch+.1|cet+5 stu+6 gio+6 lav+4|Duecentomila persone con una rosa in mano. Alcuni sopravvissuti avevano sedici anni, e tra dieci saranno in Parlamento.
-Una commissione che dica dov’era la polizia|2|dem+.2 cost+.04 ur+2|cet+4 pen+3|L’elicottero era in ferie, la barca imbarcava acqua, il foglio con la targa è rimasto sul tavolo venti minuti. Il capo della polizia si dimette.
-Armi agli agenti, pene più lunghe|1|ur+3 dem-.1|pen+4 imp+2 stu-3 gio-3|Ventuno anni, prorogabili finché è pericoloso. La legge, in fondo, c’era già.
@2015|3|sic|Cinquemila biciclette|Al posto di frontiera più a nord del mondo i russi non fanno passare nessuno a piedi, e i norvegesi multano chi dà passaggi. Così cinquemila siriani e afgani sono arrivati pedalando per gli ultimi centoventi metri. Dietro la dogana c’è un mucchio di biciclette da bambino, tutte nuove.|012
-Una sala, letti, e una domanda per ciascuno|1|cost+.08 eu+1|stu+4 rur+1 cet-1|Kirkenes, tremilacinquecento abitanti, apre la palestra. Le nonne imparano a dire «calze» in arabo.
-Rimandarli indietro in autobus|0|ru-2 un-3|cet+2 rur+1 stu-5|Mosca, dopo due corriere, chiude la porta. Ne restano parecchi in mezzo, a dieci sotto zero.
-Un cancello d’acciaio, quattro metri|1|cost+.02|cet+2 pen+2 stu-3|Costruito qualche centimetro oltre il confine. Bisogna smontarlo e rifarlo.
@2018|2|eco|Una macchina su due|A settembre, per la prima volta in un Paese, si sono vendute più auto elettriche che a benzina: niente tasse, niente pedaggi, corsia degli autobus. Si pagano, dice un economista, con il petrolio che vendete agli altri.|110
-Avanti: dal 2025 solo elettriche|2|rev-.15|cet+4 stu+4 gio+3 rur-2|Ci arrivate davvero. Gli autisti di autobus vorrebbero, un giorno, riavere la corsia.
-Togliere gli sconti alle auto di lusso|1|rev+.12|lav+3 stu+1 imp-2|Le code davanti ai caricatori si accorciano di un modello.
-Smettere di cercare altro petrolio|0|rev-.1 gp-.03|stu+6 gio+4 imp-5 lav-3|Un anno di pace con i nipoti. Poi arriva il 2022, e l’Europa vi telefona tutti i giorni.
@2024|0|scan|Ministri con la tesi copiata|Una studentessa era stata portata davanti alla Corte suprema per avere ricopiato sé stessa. Qualcuno, per dispetto, ha controllato le tesi dei ministri. Quella della ministra che l’aveva denunciata… anzi, due ministre: interi capitoli, refusi compresi.|012
-Dimissioni la sera stessa|2|dem+.1|stu+5 cet+3|Sulle scale dice: «Ho fatto un errore grande». Undici parole, tutte sue.
-Aspettare l’università|-3||stu-5 cet-3|L’università ci mette otto mesi. Le tesi copiate invecchiano malissimo.
-Cambiare la legge: ricopiare sé stessi non è reato|1|dem+.05|stu+4 cet+1|La studentessa vince. Festeggia con una torta, ricetta della nonna, citata.`,{'sgno19490:2':()=>{S.in153=S.in153||{};S.in153.nato=2}});
EV.forEach(e=>{const c={};if(c[e.id])e.se=c[e.id]});
A.add('NO',{nome:'Norvegia',da:1945,solo:1,
 cap:[['NO1945',-321],['NO1993',-129],['NO2021',-17],['NO',0]],
 nom:{},veti:{NKP:['NHO','NKF','NSP','NFP','NVE'],NHO:['NKP','SOF'],NKF:['NKP'],SOF:['NHO','NFP'],NFP:['NAP','NSV','SOF','NKP','NRO'],NRO:['NHO','NFP','NKF','NVE','DNF'],NSV:['NHO','NFP']},
 noeuro:1,camere:[[1973,2,'NO1945#155'],[1985,2,'NO1945#157'],[1989,2,'NO1993'],[2005,2,'NO2021']],gov0:{NAP:12},monB:MON135.ERA.NO1945,
 /* k = quante corone valeva allora un euro di oggi (scala del gioco: 10 oggi); PIL in miliardi di corone */
 mon:[[-321,{k:.38,gdp:10}],[A.Q(1955),{k:.6,gdp:26}],[A.Q(1965),{k:.85,gdp:56}],[A.Q(1973),{k:1.35,gdp:125}],[A.Q(1980),{k:2.6,gdp:314}],[A.Q(1987),{k:4.6,gdp:620}],[-129,{k:5.6,gdp:860}],[A.Q(2003),{k:6.7,gdp:1600}],[-17,{k:8.7,gdp:4320}],[0,{k:10,gdp:5400}]],
 econ:[[1950,{gpot:3.8,ustar:1.4,pit:4.5,rn:3.5}],[1965,{gpot:4.3,ustar:1.2,pit:4.8,rn:4.8}],[1973,{gpot:4.6,ustar:1.7,pit:8.8,rn:8}],[1982,{gpot:3.4,ustar:2.6,pit:8,rn:11}],[1988,{gpot:2,ustar:4.8,pit:4,rn:9}],[1998,{gpot:2.8,ustar:3.6,pit:2.3,rn:5}],[2008,{gpot:1.7,ustar:3.5,pit:2.2,rn:3.4}]],
 voti:[[1945,3,{NAP:41,NHO:17,NVE:13.8,NKP:11.9,NSP:8,NKF:7.9}],
  [1949,3,{NAP:45.7,NHO:18.3,NVE:13.1,NKF:8.5,NSP:7.9,NKP:5.8}],
  [1953,3,{NAP:46.7,NHO:18.6,NKF:10.5,NVE:10,NSP:9.1,NKP:5.1}],
  [1957,3,{NAP:48.3,NHO:18.9,NKF:10.2,NVE:9.7,NSP:9.3,NKP:3.4}],
  [1961,2,{NAP:46.8,NHO:20,NKF:9.6,NSP:9.4,NVE:8.8,NKP:2.9,SOF:2.4}],
  [1965,2,{NAP:43.1,NHO:21.1,NVE:10.4,NSP:9.9,NKF:8.1,SOF:6,NKP:1.4}],
  [1969,2,{NAP:46.5,NHO:19.6,NSP:10.5,NVE:9.4,NKF:9.4,SOF:3.5,NKP:1}],
  [1973,2,{NAP:35.3,NHO:17.4,NKF:12.3,NSV:11.2,NSP:11,NFP:5,NVE:3.5,DNF:3.4,NRO:.4}],
  [1977,2,{NAP:42.3,NHO:24.8,NKF:12.4,NSP:8.6,NSV:4.2,NVE:3.2,NFP:1.9,DNF:1.4,NRO:.6}],
  [1981,2,{NAP:37.2,NHO:31.7,NKF:9.4,NSP:6.7,NSV:4.9,NFP:4.5,NVE:3.9,NRO:.7,DNF:.6}],
  [1985,2,{NAP:40.8,NHO:30.4,NKF:8.3,NSP:6.6,NSV:5.5,NFP:3.7,NVE:3.1,NRO:.6,DNF:.5}],
  [1989,2,{NAP:34.3,NHO:22.2,NFP:13,NSV:10.1,NKF:8.5,NSP:6.5,NVE:3.2,NRO:.8,NMG:.4}],
  [1993,2,{NAP:36.9,NHO:17,NSP:16.7,NSV:7.9,NKF:7.9,NFP:6.3,NVE:3.6,NRO:1.1,NMG:.1}],
  [1997,2,{NAP:35,NFP:15.3,NHO:14.3,NKF:13.7,NSP:7.9,NSV:6,NVE:4.5,NRO:1.7,NMG:.2}],
  [2001,2,{NAP:24.3,NHO:21.2,NFP:14.6,NSV:12.5,NKF:12.4,NSP:5.6,NVE:3.9,KYS:1.7,NRO:1.2,NMG:.2}],
  [2005,2,{NAP:32.7,NFP:22.1,NHO:14.1,NSV:8.8,NKF:6.8,NSP:6.5,NVE:5.9,NRO:1.2,KYS:.8,NMG:.1}],
  [2009,2,{NAP:35.4,NFP:22.9,NHO:17.2,NSV:6.2,NSP:6.2,NKF:5.5,NVE:3.9,NRO:1.3,NMG:.3}],
  [2013,2,{NAP:30.8,NHO:26.8,NFP:16.3,NKF:5.6,NSP:5.5,NVE:5.2,NSV:4.1,NMG:2.8,NRO:1.1}],
  [2017,2,{NAP:27.4,NHO:25,NFP:15.2,NSP:10.3,NSV:6,NVE:4.4,NKF:4.2,NMG:3.2,NRO:2.4}],
  [2021,2,{NAP:26.3,NHO:20.4,NSP:13.5,NFP:11.6,NSV:7.6,NRO:4.7,NVE:4.6,NMG:3.9,NKF:3.8}],
  [2025,2,{NAP:28,NFP:23.9,NHO:14.7,NSV:5.6,NSP:5.6,NRO:5.3,NMG:4.7,NKF:4.2,NVE:3.7}]],
 spinta:{NFP:()=>.95+Math.max(0,50-approval())*.003},
 debito:[[1950,42],[1960,31],[1970,42],[1978,52],[1985,33],[1998,23],[2007,49],[2014,29]],
 fatica:{norm:{gra:13,med:0,fuori:.12},hard:{gra:15,med:8,fuori:.5}}, luoghi:[[1973,{NKF:{OSL:-1,AKE:-.55,INN:-1,VTE:0,AGD:.95,ROG:.75,VES:.45,TRO:.1,NRD:-.6},NVE:{OSL:.15,AKE:-.2,INN:-.5,VTE:-.1,AGD:.3,ROG:.35,VES:.3,TRO:.1,NRD:-.4},NHO:{OSL:.4,AKE:.28,INN:-.65,VTE:.1,AGD:0,ROG:.05,VES:.05,TRO:-.35,NRD:-.35},NSV:{OSL:.35,AKE:0,INN:0,VTE:-.1,AGD:-.6,ROG:-.4,VES:0,TRO:0,NRD:.4}}]],
 volti:[[1948,2,'NSP','Einar Frogneren'],[1946,0,'NKP','Emil Løvland'],[1951,1,'NKF','Erling Wikberg'],[1952,0,'NVE','Bent Røisland'],[1954,1,'NHO','Alv Kjøsnes'],[1955,0,'NSP','Per Bortensen'],[1955,1,'NKF','Einar Hareid'],[1962,1,'NHO','Sjur Lindebrekken'],[1964,1,'NVE','Gunnar Garborg'],[1965,1,'NAP','Trygve Brattland'],[1965,1,'NKP','Reidar Larssen'],[1967,0,'NSP','John Austad'],[1967,1,'NKF','Lars Korvik'],[1969,1,'SOF','Torolv Solhaug'],[1970,1,'NHO','Kåre Willing'],[1970,1,'NVE','Helge Seierstad'],[1971,1,'SOF','Finn Gustafson'],[1972,3,'NVE','Helge Rognstad'],[1973,1,'NSP','Dagfinn Vårheim'],[1974,1,'NHO','Erling Norviken'],[1974,1,'NVE','Eva Kolberg'],[1975,0,'NSV','Berit Åsen'],[1975,1,'NAP','Reiulf Steensen'],[1976,1,'NSV','Berge Furuly'],[1976,2,'NVE','Hans Hammond Rossvoll'],[1977,1,'NSP','Gunnar Stålberg'],[1978,0,'NFP','Carl Ivar Hegge'],[1979,0,'NSP','Johan J. Jakobshavn'],[1980,1,'NHO','Jo Benkestad'],[1981,0,'NAP','Gerd Holm Brandvik'],[1983,0,'NSV','Theo Koritzberg'],[1983,1,'NKF','Kjetil Magne Bondhus'],[1984,1,'NHO','Erling Norviken'],[1986,0,'NHO','Rolf Prestrud'],[1986,2,'NVE','Arne Fjørtund'],[1987,1,'NSV','Eirik Solberget'],[1988,0,'NHO','Jan P. Syversen'],[1991,1,'NHO','Kaja Kolstad Falk'],[1991,1,'NSP','Anna Engen Langnes'],[1994,1,'NHO','Jan Pedersvik'],[1995,1,'NKF','Valgerd Svartdal'],[1996,1,'NVE','Lars Sponland'],[1996,3,'NAP','Thorbjørn Jagerud'],[1997,1,'NSV','Kristin Halvorstad'],[1997,1,'NRO','Aslak Sira Myrvold'],[1999,0,'NSP','Odd Roger Enokstad'],[2002,3,'NAP','Jens Stoltenes'],[2003,0,'NRO','Torstein Dahlen'],[2003,0,'NSP','Åslaug Hagen'],[2004,0,'NKF','Dagfinn Høybakken'],[2004,1,'NHO','Erna Solbakken'],[2006,1,'NFP','Siv Jenshaug'],[2008,2,'NSP','Liv Signe Navarstad'],[2010,1,'NRO','Turid Thomlevold'],[2010,1,'NVE','Trine Skei Grandal'],[2011,1,'NKF','Knut Arild Hareid'],[2012,0,'NSV','Audun Lysaker'],[2012,1,'NRO','Bjarne Moksnes'],[2014,1,'NSP','Trygg Slagsvik'],[2014,2,'NAP','Jonas Garstad'],[2019,1,'NKF','Kjell Ropstad'],[2020,2,'NMG','Una Bastnes'],[2020,3,'NVE','Gro Melbye'],[2021,3,'NKF','Olaug Bollevik'],[2022,3,'NMG','Arild Hermansrud'],[2023,0,'NSV','Kirsti Bergseth'],[2023,2,'NRO','Marie Snevik'],[2025,1,'NKF','Dag-Inge Ulvestad']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga: Norvegia','Per vent’anni i laburisti hanno, da soli, metà del Parlamento; poi non succede più a nessuno, e i governi di minoranza diventano normali. Nelle campagne e sulla costa contano contadini e cristiani, a Oslo socialisti e conservatori. Nel 1969 si trova il petrolio: cambia tutto, tranne l’abitudine di litigare sui conti. Due volte, nel 1972 e nel 1994, si vota sull’Europa: nel secondo caso conta anche la parte che scegli tu. La Camera passa da 150 a 169 seggi.']]});
})();
