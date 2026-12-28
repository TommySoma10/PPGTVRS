/* ===== v173: la storia lunga della Repubblica Ceca, 1990–oggi =====
   Comincia dal 1990: tra il 1948 e il 1989 non si votava per davvero. Fino al 1992 è la parte ceca della Cecoslovacchia, e si elegge il Consiglio nazionale ceco.
   Risultati elettorali: schede di Wikipedia (en) lette il 26/12/2026 per 1996–2013, 2021 e 2025; 1990, 1992, 2017 e i dettagli d'epoca, a memoria.
   Nomi e volti di fantasia; quelli veri nell'Excel («CZLUNGA» e capitoli). PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('cz_ods',1991,0,'scinde','I maglioni e le cravatte','Hanno rovesciato il regime in dieci giorni, in maglione, dentro un teatro. Ora metà di loro vuole un partito vero, con le tessere e un economista in cravatta a guidarlo. L’altra metà trova la parola «partito» offensiva.',{p:'OFO',n:'COD',ref:'CZ1998:COD',da:{OFO:.6,CKD:.05},mp:.5,o:{leader:'Vácslav Klouda',fam:'Destra liberista',pos:[8,2,-1]},v:29.7}),
 f('cz_oh',1991,1,'cambia','Quelli rimasti in maglione','Con chi non ha seguito l’economista restano il ministro degli Esteri, i dissidenti e i sondaggi peggiori. Prendono un nome nuovo: Movimento Civico.',{p:'OFO',n:'OFO',o:{name:'Movimento Civico',leader:'Jiří Dienstmeier',fam:'Dissidenti liberali',pos:[2,-3,-6]},perd:.5,guad:1,si:'Restare un movimento',no2:'Tenere il nome della rivoluzione'}),
 f('cz_oda',1991,2,'scinde','I conservatori del caffè Slavia','Una trentina di professori ha letto Hayek quando costava il posto. Non si fidano dell’economista in cravatta: è troppo sicuro di sé, dicono, e intanto occupano due ministeri.',{p:'OFO',n:'CDA',da:{OFO:.2},mp:.08,o:{name:'Alleanza Civica Conservatrice',leader:'Jan Kalveda',fam:'Conservatori liberali',color:'#3b5b9d',pos:[8,2,-3],sg:'ODA'},v:5.9,casa:1}),
 f('cz_rep',1991,3,'nasce','L’ex censore','Ai tempi del regime faceva il censore di riviste. Adesso gira i paesi con una Trabant, uova in tasca per i ministri e un programma che comincia dai rom e finisce dai tedeschi.',{n:'CSR',ref:'CZ1998:CSR',o:{leader:'Miloslav Sládník'},da:{OFO:.06,CSC:.07,MOR:.12},v:6}),
 f('cz_cssd',1993,0,'cambia','Il tronco d’uomo di Moravia','I socialdemocratici sono stati in esilio quarant’anni, e in patria prendono il sei per cento. Il nuovo capo è un economista grosso, con una memoria da elefante e un pullman che chiama «Zemák». Va nei paesi dove non va nessuno.',{p:'CSD',n:'CSD',ref:'CZ1998:CSD',o:{leader:'Milan Zemánek',pos:[-5,0,-4]},guad:2.6,perd:.9,si:'Il pullman',no2:'Restare un partito di professori'}),
 f('cz_oh96',1995,3,'muore','Il movimento si ferma','Hanno fatto la rivoluzione, un presidente e due riviste. I voti, però, erano di chi passava di lì.',{p:'OFO',verso:{CSD:.4,CDA:.2,CKD:.2},piano:1}),
 f('cz_mor',1996,1,'muore','La Moravia non è una provincia','Volevano un parlamento a Brno. Hanno avuto tre scissioni e un inno. Resta una scritta sui muri lungo la ferrovia: «Moravia non è Boemia». È geografia.',{p:'MOR',verso:{CSD:.4,CKD:.25,COD:.2},piano:1}),
 f('cz_us',1998,0,'scinde','L’attentato di Sarajevo','Il capo era a Sarajevo per lavoro quando due suoi ministri, a Praga, gli hanno chiesto in diretta di dimettersi per i conti del partito. Lui è tornato. Loro hanno fondato un altro partito, con i conti in ordine e la parola libertà nel nome.',{p:'COD',n:'CUS',ref:'CZ1998:CUS',da:{COD:.22,CDA:.5},mp:.44,v:8.6}),
 f('cz_oda98',1998,1,'muore','Gli sponsor delle Isole Vergini','Hanno pubblicato la lista dei finanziatori: c’era una società caraibica con sede in una casella postale. I professori hanno chiuso il caffè.',{p:'CDA',verso:{CUS:.5,COD:.3},piano:1}),
 f('cz_rep98',2001,0,'muore','Fallimento repubblicano','Il partito delle uova è fallito: in senso tecnico, davanti a un giudice, per i debiti dei manifesti. Il capo cerca alleati in Francia.',{p:'CSR',verso:{CSC:.3,CSD:.2},piano:1}),
 f('cz_sz',2005,2,'nasce','I Verdi trovano un capo','Esistevano dal 1990, e nessuno sapeva dove. Adesso li guida un ex attivista dei diritti umani che piace ai giornali, ai caffè e, novità, agli elettori.',{n:'CVE',ref:'CZ2006:CVE',da:{CUS:.5,CSD:.03,COD:.03},v:6.3,casa:1}),
 f('cz_dzj',1992,0,'nasce','Il partito delle panchine','I pensionati hanno visto i prezzi liberi e la pensione no. Fondano un partito che promette di raddoppiarla e tiene i comizi al mattino.',{n:'CDZ',ref:'CZ1998:CDZ',o:{leader:'Josef Konečník'},da:{CSC:.08,CSD:.08,CKD:.04},v:3.5}),
 f('cz_dzj02',2001,3,'muore','La panchina vuota','Un capo che prometteva uno sciopero della fame e poi lo rimandava, un turno dopo l’altro. I pensionati votano, puntuali, per altri.',{p:'CDZ',verso:{CSD:.6,CSC:.3},piano:1}),
 f('cz_us10',2009,3,'muore','La libertà in liquidazione','L’ultimo congresso è durato quaranta minuti. Il partito della libertà ha votato, all’unanimità, di lasciarla.',{p:'CUS',verso:{COD:.4,CVE:.2},piano:1}),
 f('cz_top',2009,1,'scinde','Il principe con il papillon','Un ex ministro delle Finanze lascia i cristiani e convince un principe a fare da volto: pipa, papillon, una frase su tre incomprensibile. I ventenni di Praga si stampano la sua faccia sulle magliette.',{p:'CKD',n:'CTO',ref:'CZ:CTO',da:{CKD:.35,COD:.25,CVE:.4},mp:.3,o:{leader:'Karel Schwarzenfeld',pos:[7,2,-7]},v:16.7}),
 f('cz_vv',2009,2,'nasce','Votano gli iscritti, da casa','Un giornalista d’inchiesta guida un partito anticorruzione. Gli iscritti decidono su internet; quello che decidono lo sa prima il padrone di una società di sicurezza privata.',{n:'VVE',o:{name:'Cosa Pubblica Ceca',leader:'Radek Janda',fam:'Anticorruzione',color:'#3aa0d8',pos:[2,2,0],sg:'VV'},da:{CVE:.2,COD:.07,CSD:.08,CSC:.03},v:10.9}),
 f('cz_pir',2009,3,'nasce','Una bandiera nera','Un programmatore ha proposto un partito su un sito, per scherzo. In due giorni c’erano le firme. Vogliono internet libero, bilanci pubblici in formato aperto e niente cravatta.',{n:'CPI',ref:'CZ:CPI',o:{leader:'Ivan Barták'},da:{CVE:.15},v:1.5,casa:1}),
 f('cz_ano',2012,1,'nasce','«Noi non siamo come i politici»','Il secondo uomo più ricco del Paese, concimi, polli e due giornali, ha concesso un’intervista arrabbiata sulla corruzione. È piaciuta tanto che ha fondato un movimento. Il nome vuol dire «sì». Slogan: «Faremo e basta».',{n:'CAN',ref:'CZ:CAN',o:{leader:'Ondřej Bareš',fam:'Il movimento dell’imprenditore',pos:[3,0,-1]},da:{COD:.22,VVE:.6,CTO:.12,CSD:.08},v:18.7}),
 f('cz_vv13',2013,2,'muore','La cosa pubblica era privata','Il padrone è stato condannato per avere comprato i suoi deputati. Costavano, si è saputo, mezzo milione a testa.',{p:'VVE',verso:{CAN:.5},piano:1}),
 f('cz_usv',2013,1,'nasce','Alba','Un senatore nato a Tokyo da padre mezzo giapponese, venditore di viaggi per pupazzi, vuole i referendum su tutto e gli stranieri fuori. Non vede la contraddizione, e nemmeno i suoi elettori.',{n:'CSP',o:{name:'Alba della Democrazia Diretta',leader:'Tadeáš Oharek',fam:'Populisti dei referendum',color:'#7a5a2c',pos:[1,6,7],sg:'Úsvit'},da:{COD:.06,CSD:.05,VVE:.2,CSC:.04},v:6.9}),
 f('cz_spd',2015,1,'cambia','Espulso dal suo partito','I deputati lo accusano di avere pagato consulenze a se stesso e lo cacciano. Lui se ne va con il nome, il pubblico e la pagina internet. Il partito nuovo ha lo stesso programma, a voce più alta.',{p:'CSP',n:'CSP',ref:'CZ:CSP',guad:1.5,si:'Alzare la voce',no2:'Restare il partito dei referendum'}),
 f('cz_4k',2001,3,'lista','La coalizione dei quattro, rimasti in due','{CKD} e {CUS} si presentano insieme contro il patto dei due grandi. Erano partiti in quattro, con un nome che lo diceva.',{a:'CKD',b:'CUS',se:()=>ingov('CKD')===ingov('CUS'),non:'Uno sta al governo e l’altro no: niente lista comune.',fino:2}),
 f('cz_spolu',2020,3,'lista','Insieme','{COD}, {CKD} e {CTO} hanno sensibilità diverse su quasi tutto e un avversario solo. Fanno una lista sola. Si chiama proprio così: Insieme.',{a:'COD',b:'CKD',f:()=>{const c=L('CTO'),o=L('COD'),k=L('CKD');if(c&&o&&k){S.coal=S.coal.map(x=>x.filter(y=>y!==c)).filter(x=>x.length);const g=S.coal.find(x=>x.includes(o)&&x.includes(k));if(g)g.push(c);else S.coal.push([c])}}}),
 f('cz_stan',2016,0,'nasce','I sindaci si stancano di ringraziare','Erano ospiti nelle liste di altri. Sono sindaci di paesi da ottocento abitanti e sanno quanto costa un marciapiede. Decidono di presentarsi da soli.',{n:'CST',ref:'CZ:CST',da:{CTO:.25,COD:.03,CKD:.08},v:5.2,casa:1}),
 f('cz_vz',2017,1,'muore','I Verdi sotto un’altra bandiera','I girasoli sono finiti sotto il due per cento. I loro elettori votano per i ragazzi con la bandiera nera, che almeno rispondono alle mail.',{p:'CVE',verso:{CPI:.7},piano:1}),
 f('cz_moto',2022,2,'nasce','Il partito a quattro ruote','Difendono il motore a scoppio, il diritto di parcheggiare e quello di non essere educati. Il fondatore colleziona automobili e, si scoprirà, non solo quelle.',{n:'CMO',ref:'CZ:CMO',da:{COD:.12,CSP:.12,CAN:.03},v:6.8}),
 f('cz_cssd25',2025,2,'muore','Centoquarantasette anni','Il partito più vecchio del Paese si presenta nelle liste dei comunisti. Alcuni iscritti restituiscono la tessera, quella del nonno compresa.',{p:'CSD',verso:{CAN:.4,CSC:.35},piano:1})];
const EV=A.leggi('sgcz',`@1990|3|eco|Lo zar delle aste|Lo Stato possiede tutto, barbieri compresi. A gennaio cominciano le aste dei negozi: chi alza la mano per primo prende la macelleria. Nessuno chiede da dove vengono i soldi, e chi ce li ha di solito non lo racconta.|012
-Chiedere la provenienza dei soldi|0|dem+.2|lav+3 stu+3 imp-3|Le aste rallentano. Il barbiere resta dello Stato altri due anni, e si vede dai tagli.
-Aste subito, a tutti i cittadini|2|gp+.08 shock+.1|imp+5 cet+3 lav-2|Ventiduemila negozi in due anni. Riaprono con le insegne scritte a mano, e nel giro di un mese hanno le banane.
-Anche agli stranieri|-3|gp+.12|imp+4 rur-4 pen-3|Mezza piazza di Karlovy Vary impara il tedesco. L’altra metà lo sapeva già, e per questo non dorme.
@1991|3|gov|Le liste|Una legge terrebbe fuori dagli uffici pubblici, per cinque anni, chi è nei registri della polizia segreta. I registri li ha scritti la polizia segreta.|010
-Votarla così|2|dem-.1|cet+3 stu-1 rur+2|Trecentomila certificati. Qualcuno scopre di essere stato una spia; qualcun altro scopre il fratello.
-Solo per chi comandava|2|dem+.2|cet+3 stu+3|I portieri d’albergo tirano il fiato. I direttori fanno ricorso.
-Bruciare i registri|-4|dem-.3|lav+2 stu-5 cet-3|Le copie erano già in vendita, in fascicoli, all’edicola.
@1992|0|eco|Mille corone e un libretto|Il ministro ha inventato una lotteria senza biglietti perdenti: ogni adulto compra per mille corone un libretto e lo cambia in azioni delle fabbriche. Un ragazzo con studi a Harvard promette in tivù dieci volte la posta «con certezza».|112
-Il libretto a tutti|3|gp+.05|cet+5 imp+3 lav+2|Otto milioni e mezzo di azionisti, su dieci milioni di abitanti. Il ragazzo di Harvard ora vive alle Bahamas.
-Libretti sì, ma con una commissione di controllo|2|cost+.02|cet+3 imp-1 stu+3|I fondi litigano con la commissione. I libretti rendono meno, e rendono.
-Vendere a chi sa fare le automobili|0|gp+.14|imp+3 lav+1 cet-2|A Mladá Boleslav arrivano i tedeschi e la fabbrica rinasce. Il resto cerca ancora marito.
@1992|2|est|La villa e l’albero|Il vincitore delle elezioni ceche e quello delle elezioni slovacche si incontrano a Brno, sotto un platano. Uno vuole riforme in fretta, l’altro un seggio all’ONU. In due milioni e mezzo hanno firmato per chiedere un referendum.|011
-Referendum sulla federazione|0|dem+.4 shock+.1|stu+5 pen+3 imp-4|Lo Stato resta insieme per un anno di più. Un anno molto lungo.
-Dividersi, da persone educate|-1|dem-.1 shock+.15|cet-1 imp+3 stu-3|A mezzanotte del 31 dicembre finisce la Cecoslovacchia. Due a uno su tutto: aerei, carri armati, archivi. L’inno, invece, si divide da sé: era già in due parti.
-Una confederazione di facciata|-3|shock+.2|imp-4 cet-2 pen+1|Due governi, una moneta e una riunione al mese per decidere quando farne un’altra.
@1993|0|eco|Francobolli sui soldi|La moneta unica con gli slovacchi è durata trentotto giorni. In un fine settimana bisogna cambiarla, e le banconote nuove non sono pronte. Alla zecca hanno pensato di incollare un bollo su quelle vecchie.|111
-Quattromila corone a testa, il resto in banca|1|shock+.05|cet+2 pen-1 imp+2|I soldati incollano per tre notti. I contrabbandieri restano con le valigie piene.
-Senza limite, a tutti|1|shock+.15|pen+3 cet+2 imp-1|Dalla Slovacchia arrivano treni con molto bagaglio e pochi passeggeri.
-Tenere la moneta comune|-3|gp-.08 prem+40|rur+1 imp-5|Due ministri delle Finanze stampano la stessa banconota. Dura fino a Pasqua.
@1996|2|scan|La banca con le porte chiuse|È fallita la sesta banca del Paese. Prima erano fallite le altre cinque, più piccole, dirette da giovani molto abbronzati. Hanno inventato una parola nuova, «tunnel»: si entra in una fabbrica dal davanti e i soldi escono da dietro.|000
-Una polizia dei mercati|2|cost+.02 dem+.1|stu+3 cet+3 imp-3|Parte con undici ispettori e una fotocopiatrice. Prende due piccoli e perde un grande.
-Rimborsare chi ha perso i risparmi|3|cost+.15 debt+.5|pen+4 cet+3 lav+2|Tutti rimborsati fino a quattro milioni. Compresi un paio di quelli abbronzati.
-«Non esistono soldi sporchi»|-5|dem-.2|imp+2 cet-5 stu-5|La frase resta. Anche il buco: vent’anni dopo si dirà quattrocento miliardi, o seicento.
@1997|1|eco|Gli strozzini della corona|Il cambio è fisso, le importazioni volano e a Londra hanno fatto i conti. Da due settimane la banca centrale brucia riserve. Potete mollare il cambio, e poi comunque toccherà tagliare.|112
-Lasciare fluttuare la corona|-2|gp+.05 shock+.2 prem+20|imp+2 cet-2|Meno dodici in una settimana, poi si ferma. Qualcuno a Londra cambia automobile.
-Un «pacchettino» di tagli|-4|cost-.2 gp-.12|lav-4 pen-3 imp+2|I ferrovieri bloccano i treni. Dopo due mesi serve un secondo pacchettino, chiamato pacchetto.
-Tassi al trentanove per cento|-3|gp-.25|imp-5 cet-3|La corona tiene quattro giorni. I mutui, meno.
@1997|2|sic|L’acqua in Moravia|Ha piovuto per cinque giorni. Oder e Morava hanno coperto un terzo della Moravia. A Troubky le case di mattoni crudi si sciolgono una dopo l’altra. Il primo ministro era in ferie.|000
-Prestiti senza interessi per ricostruire|5|cost+.15 gp+.03|rur+6 lav+3 pen+4|Cinquanta morti e ventiseimila case. Trentamila contratti firmati sul cofano di una Škoda.
-Andarci, con gli stivali|2|cost+.05|rur+1 cet+1|Gli stivali sono nuovi, e lo nota una signora con la pala.
-«La gente doveva assicurarsi»|-8||rur-8 pen-5 cet-3|Lo ha detto davvero un primo ministro, anche se poi ha spiegato. Le spiegazioni non le ha sentite nessuno.
@1998|2|gov|Il patto con il nemico|Nessuno ha la maggioranza e tutti hanno giurato di non parlarsi. I due rivali che si sono insultati per sei mesi si sono visti di notte: uno governa, l’altro lascia fare e in cambio si prende la presidenza delle Camere. Avevano chiesto i voti per fermarsi a vicenda.|020
-Firmare il patto|-3|dem-.4|cet-5 stu-4 imp+3|Dura tutta la legislatura. Nasce anche una legge elettorale nuova, disegnata per due. La Corte la boccia.
-Un governo largo, con tutti dentro|0|dem+.1|cet+3 pen+2|Undici partitini di problemi, uno per ministero.
-Governare senza numeri|1|shock+.05|stu+2 lav+1 imp-2|Ogni legge è una trattativa, e ogni trattativa finisce in un ristorante.
@1999|0|est|Dodici giorni|Il 12 marzo siete entrati nella NATO, nella città natale di un presidente americano. Il 24 la NATO bombarda Belgrado. Vi chiedono lo spazio aereo; metà del Paese tifa per i serbi, e per una partita di hockey la riempie, la piazza.|121
-Sì, e in silenzio|-1|us+5 ru-5|stu+1 rur-2 imp+2|Il ministro degli Esteri dice che la decisione l’avevano presa altri. Gli altri dicono di no.
-Sì, con un piano di pace vostro|2|us+1 eu+3 ru+1|cet+3 stu+3|L’avete scritto con i greci, in due giorni. A Washington lo hanno trovato interessante, che in inglese vuol dire no.
-No|1|us-9 ru+5|lav+2 rur+4 imp-4 stu-1|Il record di alleato più breve resta vostro.
@1999|3|soc|Il muro di via Matiční|A Ústí, da una parte della strada stanno le case dei rom e dall’altra le villette. In una notte il comune ha costruito un muro di cemento: due metri per sessantadue. La chiama «barriera acustica».|000
-Buttarlo giù e comprare le villette|2|eu+4 cost+.01|stu+5 cet+1 rur-4|Il muro resta su sei settimane. Finisce attorno allo zoo.
-Multare il comune|1|eu+2 dem+.1|cet+2 rur-2|Il comune fa ricorso, il muro fa ombra.
-Sono affari loro|-2|eu-6 dem-.2|rur+4 stu-6|Il commissario europeo arriva di persona, con il metro.
@2000|3|scan|Natale in redazione|Il consiglio della tivù pubblica ha nominato direttore, di notte, un uomo molto vicino a un partito. I giornalisti si sono chiusi nella redazione con i sacchi a pelo. Fuori, in piazza Venceslao, sono in centomila e hanno riportato i mazzi di chiavi.|001
-Una legge per tenere fuori i partiti|3|dem+.4|stu+6 cet+4 imp+1|Il direttore si ammala, poi si dimette. I sacchi a pelo si arrotolano a febbraio.
-Aspettare che si stanchino|-3|dem-.2 ur+3|stu-5 cet-2|Hanno portato i termos. E i nonni, che erano in piazza anche l’altra volta.
-Staccare il segnale|-7|dem-.6 ur+6|stu-9 cet-6 pen-2|Sullo schermo compare una scritta. Era successo così anche nel 1968.
@2005|2|soc|Techno nel campo|Cinquemila ragazzi ballano in un campo affittato con regolare contratto. Millecinquecento poliziotti in assetto da sommossa arrivano con gli idranti. Il primo ministro dice che non sono danzatori, sono «persone pericolose».|020
-Difendere la polizia|0|ur+3|rur+3 pen+3 gio-7 stu-5|Duecento feriti in infradito. Sotto il ministero ballano per una settimana.
-Un’inchiesta|1|dem+.1|gio+3 stu+3 cet+1 pen-1|Dura due anni e non trova chi ha dato l’ordine. Lo sapevano tutti, il ministro per primo.
-Un terreno dello Stato, ogni estate|1|cost+.01|gio+5 rur-2 cet+1|Il generale in pensione che gestisce il poligono chiede se possono abbassare un po’.
@2009|0|gov|Cade nel mezzo del semestre|La Repubblica Ceca presiede l’Unione europea per la prima volta: summit, vertici, un’opera d’arte che ritrae la Bulgaria come un gabinetto. In Aula l’opposizione ha trovato quattro deputati in più del previsto. Si vota la sfiducia martedì.|012
-Un governo di tecnici fino alle elezioni|2|dem+.1 eu+1|cet+4 stu+1|Lo guida un signore che dirigeva l’ufficio di statistica. In un anno diventa il politico più amato: non ha mai promesso niente.
-Finire il semestre e poi cadere|1|eu+3|imp+2 cet+1|Si litiga in inglese fino a giugno.
-Trovare quattro deputati anche voi|-4|eu-4 dem-.2|cet-4 stu-4|Li trovate. Poi si trova anche come.
@2012|2|sic|Tequila a due euro|In Moravia la gente si sente male dopo aver bevuto: è metanolo, versato in bottiglie con l’etichetta buona. Sono già morti in venti. È venerdì sera, e nel Paese ci sono settantamila posti dove si beve.|000
-Vietare i superalcolici in tutto il Paese|2|cost+.06 gp-.04|cet+4 pen+3 imp-4|Proibizione, per due settimane, in Boemia. Lo raccontano i giornali di tutto il mondo, quasi commossi.
-Vietare solo le bancarelle|-1||cet+1 imp+1|Muoiono in altri sei. Uno aveva comprato al supermercato.
-Bollini nuovi, controlli e carcere|2|cost+.03|cet+3 imp-1|Due imbottigliatori all’ergastolo. Le etichette erano fatte bene.
@2012|3|gov|Il conto dei conventi|Il regime prese alle chiese boschi, stagni e conventi. Una legge restituisce i boschi e paga il resto, centotrentaquattro miliardi in trent’anni. Il Paese è il più ateo d’Europa.|012
-Restituire solo i boschi|1|cost+.02|cet+2 stu+1|I vescovi ringraziano e aggiungono un allegato.
-Restituire e pagare a rate|-2|cost+.08 dem+.1|pen+1 lav-4 cet-2 rur-1|In cambio lo Stato smetterà di pagare i preti. Entro il 2030, scrive la legge, e la legge dovrebbe saperlo.
-Niente a nessuno|0|dem-.2|lav+4 stu-2 imp-2|La Corte vi ricorda che quei boschi hanno un proprietario, da ventidue anni.
@2013|1|scan|La borsa della segretaria|A mezzanotte quattrocento agenti entrano nella sede del governo. Trovano centocinquanta milioni in contanti, chili d’oro e la capa di gabinetto che faceva pedinare la moglie del primo ministro. Il primo ministro, si scopre, aveva un certo interesse.|000
-Dimettersi|0|dem+.3|cet+3 stu+2|Tre mesi dopo sposa la capa di gabinetto. Il pedinamento, in effetti, non serviva più.
-«Un golpe dei procuratori»|-7|dem-.3|cet-6 stu-5|Le borse di lusso, spiega l’avvocato, erano in comodato.
-Un governo del presidente|-2|dem-.2|pen+1 stu-3 cet-1|Il presidente nomina gli amici. Il Parlamento non dà la fiducia, e loro governano sei mesi lo stesso.
@2015|2|est|Dodici persone|Bruxelles ha votato: ogni Paese prende una parte dei profughi arrivati in Italia e in Grecia. A voi ne toccano duemilaseicentonovantuno. Ne avete accolti dodici.|021
-Accoglierli, a piccoli gruppi|-4|eu+6|stu+5 rur-7 lav-4 pen-3|Un paese di seicento abitanti raccoglie giocattoli e firme contrarie. Spesso le stesse persone.
-Pagare chi li accoglie|1|cost+.03 eu+1|cet+2 imp+1|Una somma, un comunicato, un treno di coperte.
-«Neanche uno»|3|eu-7|rur+6 pen+4 lav+3 stu-6|La Corte europea vi condannerà. La sentenza arriva cinque anni dopo, come le multe dei treni.
@2019|1|scan|Il nido della cicogna|Un centro congressi con agnellini e piscina ha preso due milioni di euro destinati alle piccole imprese. Di chi fosse, allora, non si capiva; adesso sì. Duecentocinquantamila persone sono sul prato di Letná, come nel 1989, e chi c’era dice che la birra è migliorata.|020
-Via i ministri con un conflitto d’interessi|3|dem+.4|stu+6 cet+4 imp-2|Le aziende vanno in un fondo fiduciario. Il fiduciario è la moglie.
-Restituire i soldi|2|cost-.01 dem+.1|cet+3 lav+1|Due milioni con gli interessi. Il prato si svuota a metà.
-«È una campagna contro di me»|-1|dem-.3 ur+3|pen+3 lav+2 stu-7 cet-3|Per i pensionati, i biglietti del treno restano scontati del settantacinque per cento. Il prato, visto dal treno, sembra più piccolo.
@2021|1|est|Due turisti del 2014|Due depositi di munizioni saltarono in aria a Vrbětice sette anni fa, con due morti. Adesso i servizi segreti sanno chi c’era in albergo, lì vicino: due russi, gli stessi che poi visitarono la cattedrale di Salisbury.|000
-Espellere diciotto diplomatici|4|ru-9 us+4 eu+3|cet+4 stu+5 pen+1|L’ambasciata russa, che era un quartiere, diventa un palazzo.
-Chiudere fuori i russi dalla centrale nucleare|3|ru-7 us+3|stu+3 cet+3 imp-1|Dukovany la faranno i coreani. Si litigherà anche con i francesi.
-Aspettare altre prove|-5|ru+2 us-4|stu-6 cet-4 pen+1|Il presidente dice che esistono due versioni. Sì: quella vera e la sua.
@2022|0|est|Un treno ogni venti minuti|Alla stazione centrale di Praga arrivano dall’Ucraina donne, bambini e gatti. In sei settimane trecentomila: più che in qualunque altro Paese, in rapporto agli abitanti. La bolletta del gas, intanto, è quadruplicata.|001
-Casa, scuola e lavoro subito|3|t.08x8 cost+.15 eu+4 ru-4|stu+5 cet+3 imp+4 lav-2|Tra due anni le tasse che pagano superano quello che costano. Il grafico non andrà mai in televisione.
-Un tetto alle bollette per tutti|3|cost+.5 debt+.6|pen+5 lav+5 cet+4|Settantamila in piazza un sabato lo stesso, con bandiere di tre Paesi. Uno non era il vostro.
-Aiuti brevi, poi si vede|0|cost+.05|rur+2 stu-3|«Poi» arriva a luglio.
@2023|1|eco|Il pacchetto|Il debito cresceva come nessun altro in Europa. Cinquantotto misure: pensioni più lente, birra alla spina con l’Iva piena, meno detrazioni. In una conferenza stampa sola.|012
-Solo le tasse sui ricchi|1|rev+.12|lav+4 cet+1 imp-5|Gli extraprofitti rendono un quinto del previsto. Erano molto extra.
-Metà adesso, metà dopo il voto|-2|cost-.15 rev+.1|cet-1 pen-2|Il «dopo» lo scriveranno gli altri.
-Tutto subito|-7|cost-.3 rev+.25 prem-25|pen-6 lav-5 imp-1 cet-3|Il debito rallenta, l’inflazione anche. La birra sale di quattro corone, e di questo si discute.
@2025|1|scan|Il regalo di un miliardo|Il ministro della Giustizia ha accettato per lo Stato un miliardo in bitcoin da un signore gentile. Il signore era appena uscito di prigione: vendeva droga in rete. Nel portafoglio, si scopre, c’era anche un residuo di quel commercio.|000
-Via il ministro, soldi sotto chiave|1|dem+.2|cet+3 stu+2|Quattro mesi prima delle elezioni. La chiave è di ventiquattro parole.
-Difenderlo|-6|dem-.1|cet-5 stu-5|«Non ho violato la legge.» Era il ministro della legge.
-Darli ai centri contro le dipendenze|2|dem+.1|cet+3 stu+3 imp-1|C’è una certa circolarità.`);
A.add('CZ',{nome:'Repubblica Ceca',da:1990,solo:1,
 chi:{'CZ2006:CSU':'CUS'},cap:[['CZ1990',-143],['CZ1998',-110],['CZ2006',-79],['CZ',0]],
 nom:{},veti:{CSC:['COD','CDA','CUS','CTO','OFO','CKD','CST'],CSR:['*'],CSP:['CPI','CST','CTO','CVE'],CMO:['CPI','CST','CVE']},
 noeuro:1,gov0:{},monB:MON135.ERA.CZ1990,
 /* k = quante corone di allora valeva un euro di oggi; PIL della sola parte ceca, in miliardi di corone */
 mon:[[-143,{k:3,gdp:630}],[A.Q(1992),{k:5.3,gdp:930}],[A.Q(1995),{k:8,gdp:1580}],[-110,{k:10.4,gdp:2150}],[-79,{k:13.4,gdp:3500}],[A.Q(2015),{k:16,gdp:4630}],[A.Q(2021),{k:18.4,gdp:6100}],[0,{k:24,gdp:8900}]],
 econ:[[1991,{gpot:-1,ustar:4,pit:14,rn:12}],[1994,{gpot:3.4,ustar:4,pit:8.5,rn:11}]],
 camere:[],
 voti:[[1990,1,{OFO:49.5,CSC:13.2,MOR:10,CKD:8.4,CSD:4.1}],[1992,1,{COD:29.7,CSC:14.1,CSD:6.5,CKD:6.3,CSR:6,CDA:5.9,MOR:5.9,OFO:4.6}],[1996,1,{COD:29.6,CSD:26.4,CSC:10.3,CKD:8.1,CSR:8,CDA:6.4}],[1998,1,{CSD:32.3,COD:27.7,CSC:11,CKD:9,CUS:8.6,CSR:3.9}],[2002,1,{CSD:30.2,COD:24.5,CSC:18.5,CKD:9.3,CUS:5}],[2006,1,{COD:35.4,CSD:32.3,CSC:12.8,CKD:7.2,CVE:6.3,CUS:.3}],
 [2010,1,{CSD:22.1,COD:20.2,CTO:16.7,CSC:11.3,VVE:10.9,CKD:4.4,CVE:2.4,CPI:.8}],[2013,3,{CSD:20.5,CAN:18.7,CSC:14.9,CTO:12,COD:7.7,CSP:6.9,CKD:6.8,CVE:3.2,CPI:2.7}],[2017,3,{CAN:29.6,COD:11.3,CPI:10.8,CSP:10.6,CSC:7.8,CSD:7.3,CKD:5.8,CTO:5.3,CST:5.2,CVE:1.5}],[2021,3,{CAN:27.1,COD:15.8,CST:9.8,CSP:9.6,CKD:6.2,CTO:5.8,CPI:5.8,CSD:4.7,CSC:3.6}],[2025,3,{CAN:34.5,COD:13.8,CST:11.2,CPI:9,CSP:7.8,CMO:6.8,CKD:5.4,CSC:4.3,CTO:4.2}]],
 spinta:{CSC:()=>.9+Math.max(0,50-approval())*.004,CSR:()=>.8+(S.unrest||0)*.006,CAN:()=>1},
 debito:[[1995,15]],
 volti:[[1990,3,'CSC','Jiří Svobodník'],[1990,3,'CKD','Josef Luxemburk'],[1993,2,'CSC','Miroslav Hřebenář'],[1997,1,'CDA','Jiří Skalník'],[1999,2,'CKD','Jan Kasálek'],[2000,0,'CUS','Karel Kühnert'],[2001,1,'CSD','Vladimír Špidlík'],[2001,1,'CKD','Cyril Svobodník'],[2001,2,'CUS','Hana Marvánek'],[2002,3,'COD','Marek Topolský'],[2003,3,'CKD','Miroslav Kalousník'],[2004,1,'CUS','Pavel Němeček'],[2004,2,'CSD','Stanislav Grosman'],[2005,1,'CSD','Jiří Parubka'],[2005,3,'CSC','Vojtěch Filipec'],[2006,3,'CKD','Jiří Čunát'],[2009,3,'CVE','Ondřej Liškař'],[2010,1,'COD','Petr Nečasek'],[2010,3,'CKD','Pavel Bělohrad'],[2011,0,'CSD','Bohuslav Sobotník'],[2014,0,'COD','Petr Fialka'],[2015,3,'CTO','Miroslav Kalousník'],[2017,3,'CTO','Jiří Pospíchal'],[2018,0,'CSD','Jan Hamáčik'],[2019,1,'CST','Vít Rakovec'],[2019,3,'CTO','Markéta Pekárek'],[2020,0,'CKD','Marian Jurečko'],[2021,3,'CSC','Kamila Kolářová'],[2021,3,'CSD','Michal Šmardík'],[2024,1,'CSD','Jana Maláčková'],[2024,3,'CKD','Marek Výbor'],[2024,3,'CPI','Zdeněk Hřebík'],[2025,3,'CKD','Jan Gregorek'],[2025,3,'CTO','Matyáš Havran'],[2026,0,'COD','Martin Koubek']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga della Repubblica Ceca','Comincia nel 1990: dal 1948 al 1989 c’era un solo partito e non si sceglieva niente. Si parte dal Consiglio nazionale ceco, dentro la Cecoslovacchia; se nel 1992 scegli un referendum o una confederazione lo racconta la storia, ma dal 1993 il gioco segue comunque la sola Repubblica Ceca. La soglia è del 5%: i partiti nuovi nascono, corrono e spariscono in fretta. Nella NATO si entra nel 1999, nell’Unione europea nel 2004, con la corona.']]});
})();
