/* ===== v171: la storia lunga della Germania, 1949–oggi =====
   Risultati elettorali e date dei partiti: schede di Wikipedia (en) lette il 26/12/2026; dove la scheda mancava (1998, 2017) e per i dettagli d'epoca, a memoria.
   Nomi e volti di fantasia; quelli veri nell'Excel («DELUNGA» e capitoli). PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>L(k)?A.quota(L(k)):0,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100);
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
/* alla stessa lista, davanti agli elettori */
const lista=(...K)=>{const P=[...new Set(K.map(L).filter(Boolean))];if(P.length<2)return;S.coal=S.coal.map(c=>c.filter(x=>!P.includes(x))).filter(c=>c.length);S.coal.push(P)};
const FATTI=[
 f('de_bhe',1950,0,'nasce','Il partito delle valigie','Otto milioni di persone sono arrivate da Est con quello che potevano portare. In Schleswig-Holstein sono una su tre. Adesso hanno anche un partito.',{n:'BHE',o:{name:'Block der Vertriebenen',leader:'Waldemar Kranich',fam:'Profughi dell’Est',color:'#7a5230',pos:[-1,3,5],sg:'BHE'},da:{SDA:.05,CU:.06,WAV:.2},v:5.5}),
 f('de_legge53',1953,1,'colpo','Cinque per cento, in tutto il Paese','Sono passati in dieci, al primo Parlamento, e qualcuno ricorda Weimar. La soglia ora vale per l’intero Paese: i partiti di un solo Land dovranno trovarsi un padrone di casa.',{se:()=>S.elaw==='de49',non:'',fino:8,f:()=>{S.elaw='pr5';S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS.pr5.name.toLowerCase()+'.')}}),
 f('de_wav',1953,2,'muore','L’avvocato è sparito','Ricercato per istigazione alla falsa testimonianza, il capo della protesta bavarese è scappato in Austria con documenti falsi. I suoi deputati avevano già cambiato gruppo, quasi tutti due volte.',{p:'WAV',verso:{BHE:.4,CU:.4}}),
 f('de_fvp',1956,0,'scinde','I giovani turchi della Renania','In Renania i liberali hanno cambiato alleato da un giorno all’altro. Quattro ministri federali non ci stanno e se ne vanno con sedici deputati.',{p:'LFP',n:'FVP',da:{LFP:.12},o:{name:'Freie Volksunion',leader:'Franz Bücher',fam:'Liberali di governo',color:'#c9a227',pos:[6,2,1],sg:'FVP'},v:.9}),
 f('de_kpd',1956,2,'muore','La Corte e il partito','Cinque anni di processo. Alla fine i giudici dichiarano incostituzionale il partito comunista: sedi chiuse, giornali sigillati, macchine per scrivere portate via dalla polizia.',{p:'KOM',verso:{SDA:.6}}),
 f('de_fvp57',1957,0,'muore','Tredici mesi','I ministri liberali scappati dal partito si rifugiano dai conservatori del Nord. Hanno fatto in tempo a stampare la carta intestata.',{p:'FVP',verso:{DP:.5,CU:.3},piano:1}),
 f('de_zen',1957,2,'muore','L’ultimo Zentrum','Era stato il partito dei cattolici sotto l’imperatore e sotto la Repubblica. Il cancelliere, che ci era cresciuto dentro, ne ha assorbito quasi tutti i parroci.',{p:'ZEN',verso:{CU:.8,SDA:.1}}),
 f('de_dp57',1957,1,'lista','Sei collegi in regalo','{CU} si ritira in alcuni collegi del Nord perché {DP} possa entrare in Parlamento senza superare la soglia. La Costituzione non lo vieta, l’opposizione lo racconta a ogni comizio.',{a:'CU',b:'DP',se:()=>ingov('DP')&&ingov('CU'),non:'',fino:2}),
 f('de_godesberg',1959,3,'cambia','Addio, Marx','In una città termale il partito più vecchio del Paese vota il programma nuovo: «Concorrenza finché possibile, pianificazione quanto necessaria». Sedici delegati su trecentoquaranta votano contro.',{p:'SDA',n:'SDA',ref:'DE1972:SDA',o:{pos:[-4,-2,-3]},capo:0,guad:1.18,perd:.95,si:'Votare il programma nuovo',no2:'Restare un partito di classe'}),
 f('de_gdp',1961,1,'fonde','Due debolezze','I conservatori del Nord e i profughi dell’Est si sposano a pochi mesi dal voto. Ognuno pensa che l’altro abbia ancora gli elettori.',{a:'BHE',b:'DP',n:'GDP',o:{name:'Gesamtdeutsche Allianz',leader:'Frank Seibold',fam:'Conservatori e profughi',color:'#5a4a3a',pos:[3,5,5],sg:'GDP'},tieni:.7}),
 f('de_npd',1964,3,'cambia','Vecchie camicie, abito nuovo','Ad Hannover quello che resta dell’estrema destra si rifà il vestito. Nei successivi quattro anni entrerà in sette parlamenti regionali.',{p:'NPD',n:'NPD',ref:'DE1972:HP',o:{leader:'Adolf von Thalen'},guad:1.6}),
 f('de_gdp65',1965,2,'muore','Le valigie sono disfatte','I profughi hanno casa, lavoro e un nipote che parla il dialetto del posto. Il loro partito non serve più, ed è la notizia migliore del decennio.',{p:'GDP',verso:{CU:.55,SDA:.25,NPD:.1}}),
 f('de_bp',1966,3,'muore','La Baviera ha già un partito','Gli autonomisti lasciano l’ultimo governo e l’ultimo parlamento. La Baviera agli altri bavaresi: quelli che governano a Bonn e brontolano a Monaco.',{p:'BP',verso:{CU:.85}}),
 f('de_dkp',1968,2,'nasce','I comunisti hanno il permesso','Il ministro della Giustizia riceve due signori e spiega loro che il vecchio partito resta vietato, ma uno nuovo, con un’altra sigla, si può fare.',{n:'KOM',o:{name:'Neue Kommunistische Partei',leader:'Kurt Bachler',fam:'Comunisti fedeli a Mosca',color:'#8b1a1a',pos:[-9,0,3],sg:'DKP'},v:.5,piano:1}),
 f('de_svolta82',1982,2,'colpo','La lettera del conte','Il ministro liberale dell’Economia ha scritto trentaquattro pagine di tagli. Nessuno le ha lette come un documento economico: sono una lettera di divorzio.',{se:()=>!!(S.gov&&S.gov.pm===L('SDA')&&ingov('LFP')&&L('CU')&&L('LFP')!==S.me),non:'Liberali e socialdemocratici non governano insieme: nessuno ha un divorzio da chiedere.',fino:4,f:()=>{const l=L('LFP'),s=L('SDA'),c=L('CU');S.gov.psat[l]=Math.min(S.gov.psat[l]==null?50:S.gov.psat[l],16);try{bump(l,c,26);bump(l,s,-22)}catch(e){}U(2)}}),
 f('de_verdi',1980,0,'nasce','Girasoli a Karlsruhe','Pacifisti, contadini del Wendland, maestre, un ex generale e molti maglioni fatti ai ferri durante il congresso. Si chiamano «partito anti-partito». I calzini li fanno anche in Aula.',{n:'GRU',ref:'DE1998:GRU',o:{name:'Grüne Liste',leader:'Petra Kessler',fam:'Verdi e pacifisti',pos:[-6,-8,-2]},da:{SDA:.03,LFP:.04},v:1.8,casa:1}),
 f('de_rep',1983,3,'nasce','L’uomo della televisione bavarese','Conduceva un programma di cavalli e di persone. Poi ha scritto un libro in cui si diceva fiero di aver portato una certa uniforme, e ha perso il posto. Ora ha un partito.',{n:'REP',o:{name:'Die Patrioten',leader:'Franz Schönberg',fam:'Destra nazionale',color:'#1f4fa0',pos:[4,8,8],sg:'REP'},da:{CU:.01},v:.6}),
 f('de_pds',1990,3,'nasce','Il partito che comandava','Ha perso il muro, il segretario, due milioni di tessere e tre nomi. L’avvocato che lo guida è spiritoso e parla da occidentale. Gli resta un elettore su dieci, tutti dalla stessa parte.',{n:'LINKE',ref:'DE1998:LINKE',v:2.4,mp:0,se:()=>S.cid!=='DE1972'&&S.cid!=='DE1949',non:''}),
 f('de_b90',1993,1,'cambia','Una barra tra due nomi','I verdi dell’Ovest si uniscono a chi, a Est, faceva le veglie con le candele. Il nome nuovo mette prima loro, per cortesia. Tutti continueranno a dire «i verdi».',{p:'GRU',n:'GRU',ref:'DE1998:GRU',o:{pos:[-4,-7,-6]},si:'Unirsi ai movimenti dell’Est',no2:'Ognuno per la sua strada'}),
 f('de_linke',2005,2,'cambia','Due sconfitte fanno una vittoria','Un ex presidente dei socialdemocratici lascia per protesta contro i tagli ai sussidi e bussa agli eredi del partito unico. A Est hanno gli elettori, a Ovest lui ha la voce.',{p:'LINKE',n:'LINKE',ref:'DE2005:LINKE',guad:1.35,si:'Unirsi ai delusi dell’Ovest',no2:'Restare il partito dell’Est',se:()=>A.gov('SDA')>.03,non:'I socialdemocratici non hanno governato tagliando: nessuno a Ovest cerca un’altra sinistra.',fino:8}),
 f('de_rep09',2009,2,'muore','I patrioti si contano sulle dita','Restano quarantamila voti in tutto il Paese. Il fondatore è morto da tempo; il partito, da un po’ prima.',{p:'REP',verso:{CU:.6},piano:1}),
 f('de_afd',2013,0,'nasce','I professori contro la moneta','Economisti in giacca di tweed riempiono una sala a Oberursel: l’euro è un errore, dicono, e hanno i grafici. In fondo alla sala c’è gente che dei grafici non sa che farsene.',{n:'HP',ref:'DE2021:HP',o:{leader:'Bernd Luckner',fam:'Euroscettici liberisti',pos:[6,5,8]},da:{CU:.05,LFP:.2,NPD:.2},v:4,casa:1,se:()=>isEuro()||(S.unrest||0)>30,non:'Il Paese ha ancora il marco: contro che cosa dovrebbero protestare, i professori?',fino:12}),
 f('de_afd15',2015,2,'cambia','I professori escono dalla porta','A Essen fischiano il fondatore. Vincono gli altri: quelli dei grafici se ne vanno, quelli in fondo alla sala si siedono davanti.',{p:'HP',n:'HP',ref:'DE2021:HP',o:{leader:'Frauke Petersen'},guad:1.25,perd:.8,si:'Cavalcare la rabbia',no2:'Restare un partito di professori'}),
 f('de_bsw',2024,0,'scinde','Un partito con un solo volto','Va in televisione più di tutto il resto del partito messo insieme, di solito contro il partito. Adesso ne ha uno col suo nome sopra.',{p:'LINKE',n:'BSW',ref:'DE:BSW',da:{LINKE:.38,HP:.04},v:5})];
/* ---------- fatti d'epoca ---------- */
const X={};
const EV=A.leggi('sgde',`@1949|3|gov|Una capitale piccola apposta|Serve una capitale, ma solo in prestito: quella vera è a Berlino, dietro i carri armati. Francoforte ha le banche e le strade larghe, Bonn ha un’università, un fiume e la casa del cancelliere a dieci minuti.|100
-Bonn|1|t.05x6|rur+3 pen+2 cet+1|Duecento voti a centosettantasei. L’Aula è una vecchia accademia per maestri. I diplomatici la chiamano «il villaggio federale» e cercano invano un ristorante.
-Francoforte|0|gp+.02 t.1x6|imp+3 cet+1 pen-2|Sembra già definitiva, ed è questo il difetto: a Berlino la prendono malissimo.
-Aspettare Berlino|1|t.08x4 us+2 ur+1|stu+3 cet-1 imp-2|Un governo in albergo. Commovente, e pessimo per l’archivio.
@1952|0|est|Una busta da Mosca|Il dittatore sovietico propone una Germania unita, con il suo esercito e libere elezioni, purché neutrale. Può essere una trappola, oppure l’unica occasione per quarant’anni. La busta non lo dice.|100
-«Prima l’Occidente, poi l’unità»|1|us+10 eu+5 mi+3|imp+4 cet+2 lav-3 stu-2|Si rimanda la busta al mittente, con cortesia. Gli storici se la passeranno di mano per settant’anni.
-Andare a vedere le carte|-1|us-9 eu-5 ur+4|lav+4 stu+3 imp-4|Quattro riunioni, un samovar e nessuna data per le elezioni. A Washington contano i minuti.
-Neutrali e uniti|0|us-18 eu-10 mi-6 prem+40|stu+3 pen+3 imp-7|A Mosca chiedono tempo. Ne chiederanno ancora. Gli alleati, nel frattempo, spostano le truppe.
@1952|2|eco|Metà di quello che è rimasto|Chi ha perso tutto sotto le bombe, chi ha perso la casa in Slesia e chi, per caso, non ha perso niente. Una legge propone a questi ultimi di versare metà del patrimonio, in trent’anni, per gli altri.|000
-Metà, in trent’anni|4|t-.35x40 t.3x40 ur-4 gp+.03|pre+6 lav+3 agr-2 imp-3|La più grande redistribuzione mai fatta senza una rivoluzione. Le rate sono così lente che quasi nessuno se ne accorge, ed è il trucco.
-Un quarto, e solo ai più colpiti|1|t.12x16 ur-1|pre+2 imp-1|Si compilano moduli sul valore di fattorie che stanno in un altro Stato.
-Ognuno ricominci da sé|-5|ur+8|imp+4 pre-7 agr-2|Nelle baracche di Lubecca si ricomincia, per il terzo inverno.
@1953|0|est|Il conto con Israele|Tre miliardi e mezzo di marchi in merci, in dodici anni, a un Paese che ha cinque anni e accoglie i sopravvissuti. Un cittadino su nove è d’accordo. Gli altri dicono di non aver saputo niente.|000
-Ratificare|-3|t.12x28 us+7 eu+3 pul+.06|stu+5 cet+1 rur-3 pen-3|Passa solo grazie ai voti dell’opposizione. Partono navi cariche d’acciaio. «Non si ripaga», dice il cancelliere, «ma si comincia.»
-Ridurre la cifra|-1|t.06x16 us-3|cet+1 stu-2|Si mercanteggia sul resto. Al tavolo, dall’altra parte, uno ha un numero sul braccio.
-Rinviare|0|us-10 eu-4 pul-.05|rur+2 pen+2 stu-5|Il Paese tira un sospiro di sollievo. Fuori, qualcuno lo sente.
@1955|0|est|Di nuovo soldati|Dieci anni fa si giurava che nessuna mano tedesca avrebbe più toccato un fucile. Ora gli americani chiedono dodici divisioni, e in cambio offrono la sovranità. «Senza di me», dicono i manifesti nelle università.|200
-Esercito e alleanza|-2|nato mi+14 us+9 cost+.25 ur+5|imp+3 rur+2 stu-7 gio-5 lav-3|I primi centouno volontari giurano in una rimessa, con uniformi che non convincono nessuno. In Aula si decide che un soldato può disobbedire a un ordine criminale.
-Solo una guardia di frontiera|1|mi+3 us-8 noto|stu+4 lav+3 imp-2|I carri armati, sulle strade, restano quelli degli altri.
-Nessun esercito, mai|2|us-14 mi-8 noto prem+20|stu+7 gio+5 imp-5 rur-2|Bello da dire. A Washington cominciano a chiedere chi paga.
@1957|0|eco|Pensioni che crescono con i salari|Un vecchio operaio prende sessanta marchi al mese mentre le vetrine si riempiono. L’idea è di legare la pensione alle buste paga di chi lavora adesso. Il ministro dell’Economia la trova una follia.|000
-Legarle ai salari|7|cost+.35 ur-4|pen+12 lav+5 imp-4 cet+2|Aumenti del sessanta per cento in un colpo. «Figli ne fanno tutti», dice il cancelliere a chi chiede chi pagherà domani.
-Un aumento, senza automatismi|3|cost+.15|pen+5 imp-1|Il prossimo aumento, naturalmente, l’anno delle prossime elezioni.
-Aveva ragione il ministro|-4|prem-8|pen-6 imp+4|I conti tornano. I pensionati, alle urne, no.
@1961|2|est|Filo spinato di domenica|All’una di notte hanno spento i lampioni e tirato il filo spinato in mezzo a Berlino. La gente si cala dalle finestre con le lenzuola. Gli alleati, stamattina, risultano in weekend.|001
-A Berlino, subito|4|us+2|cet+5 lav+4 stu+3|Arrivate davanti alla porta sbarrata nel pomeriggio. Non potete farci niente, ma ci siete, e a Berlino queste cose si ricordano.
-Protestare per iscritto|-6|ch-.15|cet-5 stu-4 lav-3|La nota è dura. Il cancelliere fa un comizio in Baviera. Berlino impara a memoria la data del comizio.
-Chiudere i commerci con l’Est|0|dem-.3 us+2|rur+3 imp-4 cet+1|Un muro in cambio di un altro. A Est il caffè sparisce del tutto.
@1962|3|scan|Il direttore in cella|Un settimanale ha scritto che la Bundeswehr è «pronta a difendersi in modo limitato». Di notte la polizia ha occupato la redazione, il direttore è in prigione, un giornalista è stato fermato in Spagna. Il ministro della Difesa dice di non saperne nulla.|000
-Liberarli e cacciare il ministro|2|pul+.1 ur-4|stu+6 cet+4 rur-3|Cinque ministri si dimettono per costringerlo. In un Paese con quel passato, la gente era scesa in piazza per un giornale. È una buona notizia.
-«Un abisso di tradimento»|-8|ur+9 pul-.12 ch-.15|stu-9 cet-6 rur+3|Centotré giorni di cella, nessuna condanna. Il settimanale raddoppia le vendite.
-Lasciar fare ai giudici|-3|ur+2|cet-2 stu-3|I giudici fanno, e danno ragione al settimanale. Con calma.
@1968|1|sic|Leggi per i giorni peggiori|Tre colpi di pistola hanno quasi ucciso il capo degli studenti, sul marciapiede, con una bicicletta accanto. Le università bruciano giornali. In Parlamento si votano poteri speciali per il caso d’emergenza. Molti ricordano com’è finita l’ultima volta.|000
-Votarle, con il diritto di resistenza|0|ur+4 mi+3|cet+2 pen+3 stu-6 gio-4|Nella Costituzione entra una frase che permette ai cittadini di opporsi a chi vuole abolirla. In sessantamila marciano su Bonn, e nessuno sparerà.
-Votarle e sgomberare le università|-4|ur+12 mi+4|rur+5 pen+3 stu-12 gio-9|Qualcuno, tra quelli sgomberati, smette di credere alle assemblee e comincia a cercare armi.
-Ritirarle|1|ur-6|stu+7 gio+4 pen-4 rur-3|Le chiavi dell’emergenza restano agli Alleati, come nel 1945. Pochi lo sapevano.
@1970|3|est|In ginocchio|Domani a Varsavia si firma un trattato che riconosce il confine: un quarto della vecchia Germania è perduto, per iscritto. Prima, in programma, c’è una corona al monumento del ghetto.|012
-Firmare e inginocchiarsi|2|eu+6 us+3 ur+3|stu+8 lav+4 cet+2 rur-6 pen-4|Mezzo minuto sul granito bagnato, senza parole. Metà del Paese pensa che sia troppo. L’anno dopo arriva il premio Nobel.
-Firmare e basta|1|eu+3|stu+3 cet+1 rur-3|Una firma pulita. I fotografi, quel giorno, tornano presto in albergo.
-Non firmare|-3|eu-5 us-4|rur+5 pen+3 stu-7|I profughi applaudono, in case che hanno costruito qui vent’anni fa.
@1972|2|sic|I Giochi continuano?|Alle quattro di mattina otto uomini in tuta sono entrati al villaggio olimpico. Due atleti israeliani sono morti, nove sono ostaggi. I terroristi vogliono un aereo. La polizia bavarese non ha tiratori scelti.|000
-Tentare il blitz all’aeroporto|-6|us-2 mi+3|cet-4 rur-2 stu-3|Cinque poliziotti contro otto, senza radio. Muoiono tutti e nove. Da quella notte nasce un reparto speciale, che cinque anni dopo saprà che cosa fare.
-Lasciarli partire con gli ostaggi|-8|us-8 pul-.05|rur-5 cet-5|L’aereo decolla. Quello che succede dopo non lo dimentica nessuno.
-Prendere tempo, offrire se stessi in cambio|-2|us+1|cet+2 stu+2|Tre politici si offrono come ostaggi. Rifiutati. Il finale è lo stesso, ma nessuno potrà dire che non ci avete provato.
@1976|3|gov|Il divorzio di Kreuth|Di notte, in un ex convento tra i monti, i bavaresi hanno votato: basta gruppo unico con i cugini del Nord. Per la prima volta in trent’anni il centrodestra tedesco potrebbe essere due partiti.|222
-Invitarli dalla tribuna a farlo davvero|1|ch+.04|cet+2 rur-1|Un discorso ironico, molto applaudito dai vostri. Tre settimane dopo i cugini, offesi, fanno pace. Contro di voi.
-Tentare i bavaresi con un’offerta|0|pul-.03|rur+2 cet-2|Ascoltano, sorridono e raccontano tutto ai giornali.
-Restare a guardare|1||cet+1|Lo spettacolo è gratis e dura ventitré giorni.
@1977|2|sic|Quarantaquattro giorni|Hanno ucciso l’autista e tre poliziotti e si sono portati via il presidente degli industriali. Vogliono undici compagni liberi. Poi anche un aereo di turisti, con ottantasei persone, è finito in mano a dirottatori amici loro.|000
-Nessuno scambio, e le teste di cuoio|4|mi+6 ur-3 us+3|cet+5 rur+5 pen+4 stu-3|A Mogadiscio sette minuti, tutti salvi. La stessa notte in carcere muoiono i capi del gruppo, la mattina dopo si trova l’ostaggio in un baule. Avete vinto, e nessuno se la sente di dirlo.
-Scambiare i prigionieri|-7|ur+4 mi-6 us-5|cet-5 rur-7 stu+1|Undici uomini e donne scendono da un aereo ad Aden. Ci si chiede chi sarà il prossimo.
-Leggi speciali e isolamento in cella|-1|ur+6 mi+3|rur+5 pen+4 stu-9|Gli avvocati non possono più vedere i clienti. I registi fanno un film a episodi, molto cupo.
@1983|3|est|Missili a sei minuti da Mosca|Trecentomila persone si tengono per mano da Stoccarda a Neu-Ulm. I sovietici hanno missili puntati su ogni città, gli americani vogliono piazzare i loro nelle foreste del Sud. Domani si vota.|200
-Installarli|-3|us+10 mi+5 ur+8|imp+2 rur+3 stu-9 gio-8 lav-3|Pioggia, elmetti, sit-in davanti ai cancelli con scrittori e nonne. Quattro anni dopo le due potenze firmeranno per toglierli tutti.
-Rifiutarli|3|us-15 eu-3 mi-5|stu+8 gio+7 lav+3 imp-4|Nelle foreste restano i cinghiali. A Mosca prendono nota, senza ricambiare.
-Un altro anno di trattative|0|us-5 ur+1|cet+2 stu+1|A Ginevra due negoziatori hanno trovato un accordo passeggiando nel bosco. Nessuna delle due capitali lo ha voluto.
@1986|1|soc|La nuvola|Una centrale nucleare in Ucraina brucia da cinque giorni e la pioggia di maggio è radioattiva. Le mamme chiedono se i bambini possono giocare nella sabbia. Ogni Land risponde un numero diverso.|000
-Un ministero dell’Ambiente e limiti uguali per tutti|4|cost+.02 gp+.01|cet+5 stu+4 rur+1|Nasce in cinque settimane. Il latte finisce in vagoni ferroviari, che girano per anni senza che nessuno li voglia.
-Spegnere le centrali in dieci anni|1|gp-.06 t.12x20|stu+8 gio+5 imp-6 lav-2|Nei bar di Friburgo si balla. Nella Ruhr si riaccende il carbone.
-«Qui non può succedere»|-5||cet-5 stu-7 imp+2|Il ministro lo dice mangiando insalata in diretta. L’insalata resta nel piatto.
@1989|3|est|La notte in cui il muro si aprì per sbaglio|Un funzionario dell’Est ha letto male un foglietto in conferenza stampa: «Subito, senza indugio». Adesso sul muro si balla. A Parigi e a Londra non balla nessuno.|100
-Dieci punti per l’unità|7|us+6 eu-5 ur-3|cet+6 pen+6 rur+4 stu+1|Nemmeno gli alleati lo sapevano. In undici mesi si fa quello che doveva durare vent’anni.
-Due Stati amici, e si vedrà|1|eu+4|stu+4 cet-1 pen-3|Duemila persone al giorno, intanto, decidono da sole e traslocano.
-Marchi e medicine, niente mappe|3|t.3x4 eu+2|lav+2 cet+2|Cento marchi di benvenuto a testa. Le banane finiscono in un’ora.
@1990|1|eco|Uno a uno|«Se il marco viene da noi restiamo; se non viene, andiamo noi da lui», cantano a Lipsia. Il cambio di mercato è uno a sette. La banca centrale consiglia due a uno, e lo mette per iscritto.|200
-Uno a uno, salari e risparmi|5|t1.8x24 gp-.1 shock+1.6 dem+1.2 prem+25|lav+5 pen+7 imp-5 cet-1|Il primo luglio si fanno code per le lavatrici. Entro Natale le fabbriche dell’Est, che ora pagano in marchi veri, non vendono più niente a nessuno.
-Due a uno|-3|t1.2x24 ur+7 shock+.6|imp+3 lav-4 pen-5|I conti sono migliori. In piazza, ad Alexanderplatz, sono i conti che si vedono meno.
-Uno a uno i salari, due a uno i grandi risparmi|3|t1.5x24 gp-.06 shock+1.1 dem+.8 prem+15|cet+2 pen+3 lav+3 imp-3|Una regola con quattro eccezioni e una tabella per età. Funziona come funzionano le tabelle.
@1991|1|gov|La capitale vera|La scritta «provvisoria» sta su Bonn da quarantadue anni. Berlino costa venti miliardi e fa paura a molti. Dodici ore di dibattito, nessuna disciplina di gruppo.|000
-Berlino|2|t.12x28|stu+3 pre+3 cet+1 imp+1|Trecentotrentotto a trecentoventi. Sul Parlamento metteranno una cupola di vetro, così i cittadini cammineranno sopra la testa dei deputati.
-Restare a Bonn|-1|ur+3|cet+2 pen+1 pre-4|A Est lo leggono come una risposta a un’altra domanda.
-Metà e metà|0|t.09x28|dip+3 cet-1|I ministeri si dividono. Nasce un volo quotidiano pieno di funzionari con una cartella sulle ginocchia.
@1993|1|soc|Cinque nomi a Solingen|Le case dei profughi bruciano da due anni. Tre giorni dopo che il Parlamento ha ristretto il diritto d’asilo, in una casa di Solingen sono morte due donne e tre bambine turche. Quattro ragazzi del quartiere avevano la benzina.|001
-Funerali, scuole, passaporti|1|cost+.04 ur+2 eu+3|stu+7 gio+4 pre+3 rur-4|Le catene di candele attraversano le città. La nonna, che ha perso cinque familiari, chiede a tutti di essere amici. Lo chiederà per ventinove anni.
-Condannare e non andare|-5|pul-.03|stu-7 cet-3 rur+1|Un portavoce parla di «turismo delle condoglianze». Non lo dimenticherà nessuno.
-Caccia ai gruppi violenti|3|mi+2 ur-2|cet+4 rur+1 stu+2|Dieci associazioni fuori legge in un anno. Cambiano nome, bar e parola d’ordine.
@1999|3|scan|Un milione in una valigetta|Un parcheggio svizzero, un mercante d’armi, un milione di marchi in contanti. L’ex cancelliere ammette: conti neri del suo partito. Chi ha dato i soldi, però, non lo dirà. Ha dato la parola.|111
-Tutte le carte ai magistrati|2|pul+.1 ch-.04|cet+4 stu+3 pen-1|Una dirigente dell’Est scrive su un giornale che il partito deve imparare a camminare senza il vecchio cavallo. Cinque anni dopo guiderà il Paese.
-Una commissione d’inchiesta|0|pul+.04|cet+1|Dura due anni e mezzo. L’ex cancelliere la chiama per nome: ognuno per nome.
-«Una parola d’onore è una parola d’onore»|-6|pul-.12 ch-.1|cet-5 stu-5 pen+1|Di fronte alla legge, risponde un giudice in pensione, è una parola come le altre.
@2002|2|soc|L’Elba in salotto|Dresda è sott’acqua, l’Opera anche. Tra cinque settimane si vota e un candidato ha già gli stivali di gomma nel bagagliaio.|000
-Stivali, soldi subito, tasse rinviate|5|t.35x6 ch+.1|cet+4 pre+5 rur+4 imp-1|Duecento euro di foto e sette miliardi di aiuti. L’avversario arriva due giorni dopo, con le scarpe sbagliate.
-Un fondo e procedure ordinarie|0|t.3x8|cet-1 pre+1|I moduli arrivano asciutti.
-Meno case sui fiumi|2|t.25x8 gp+.02|stu+4 rur-3|Si allargano gli argini e si litiga coi sindaci. Nel 2013 l’acqua torna, e dove l’hanno fatto si vede.
@2011|0|est|Dall’altra parte del mondo|Un’onda ha spento le pompe di una centrale in Giappone, il Paese più preciso del mondo. Sei mesi fa avevate allungato la vita alle vostre. Tra due settimane si vota nel Baden-Württemberg.|000
-Spegnerle entro undici anni|2|t.14x24 gp-.05|stu+6 cet+4 imp-5 rur+1|Otto si fermano lunedì. Il gas russo costa poco e il tubo nuovo, sotto il Baltico, è quasi pronto.
-Controlli, e restano accese|-3|gp+.02|imp+4 stu-6 cet-3|I tecnici dicono: sicure. L’avevano detto anche gli altri tecnici.
-Spegnere solo le più vecchie|0|t.05x16|cet+1 stu-1|Le vecchie sono sette. Tutti scoprono di averne una vicino.
@2015|2|soc|«Ce la facciamo»|In Ungheria migliaia di profughi camminano sull’autostrada con la foto della cancelliera al collo. Si può chiudere il confine, e i poliziotti sono già sui pullman. Oppure no.|000
-Lasciarli entrare|0|t.35x12 cost+.08 eu-4 ur+6 gp+.05|stu+8 gio+5 cet+1 rur-7 pen-4|Alla stazione di Monaco la gente applaude con i peluche in mano. Novecentomila arrivi in un anno. Gli applausi non durano, il resto sì.
-Chiudere il confine|-1|eu-6 ur+4|rur+5 pen+3 stu-8 gio-5|Le foto le fanno gli altri, dalla parte austriaca.
-Entrano, ma con quote per ogni Paese|1|t.22x10 eu-7 ur+3|cet+3 stu+2 rur-3|Bruxelles vota le quote. Tre Paesi si rifiutano, altri dieci si dimenticano.`,X);
/* chi dice no all'esercito resta fuori dall'alleanza anche nel maggio 1955 */
const fuori=()=>{S.in153=S.in153||{};S.in153.nato=2};
const _FX=window.FX166;window.FX166=function(fx,g,k){if(/\bnoto\b/.test(fx||'')){fuori();fx=fx.replace(/\s*\bnoto\b/,'')}return _FX.call(this,fx,g,k)};
EV.forEach(e=>{const c={sgde19550:()=>!intlIn('nato'),sgde19763:()=>!ingov('CU')&&L('CU')!==S.me,sgde19901:()=>!isEuro(),sgde19911:()=>S.cid==='DE1998',sgde19993:()=>A.gov('CU')>.1,sgde19833:()=>!!intlIn('nato'),sgde19610:()=>true};if(c[e.id])e.se=c[e.id]});
A.add('DE',{nome:'Germania',da:1949,solo:1,
 /* la riunificazione (3 ottobre 1990) apre il capitolo con i Länder dell'Est */
 cap:[['DE1949',-306],['DE1972',-213],['DE1998',-142],['DE2005',-81],['DE2021',-17],['DE',0]],euro:1999,
 presto:['DE1998'],chi:{'DE1972:HP':'NPD'},nom:{'DE1998:SDA':{leader:'Oskar Laurent'}},
 veti:{REP:['*'],NPD:['*'],KOM:['*'],BHE:['KOM'],GDP:['KOM','SDA'],DP:['KOM','SDA'],BP:['KOM'],ZEN:['KOM','NPD'],WAV:['KOM'],FVP:['KOM'],GRU:['REP','NPD','HP'],BSW:['HP'],HP:['*']},
 gov0:{},monB:MON135.ERA.DE1949,
 /* k = quanto valeva allora un euro di oggi, in marchi; PIL in miliardi di marchi */
 mon:[[-306,{k:.23,gdp:80}],[A.Q(1955),{k:.24,gdp:180}],[A.Q(1960),{k:.265,gdp:303}],[A.Q(1965),{k:.3,gdp:460}],[-213,{k:.38,gdp:850}],[A.Q(1980),{k:.58,gdp:1480}],[A.Q(1985),{k:.71,gdp:1830}],[-143,{k:.78,gdp:2430}],[-141,{k:.8,gdp:2800}],[-109,{k:1.1,gdp:3950}],[0,{k:1.95583,gdp:8800}]],
 econ:[[1955,{gpot:7.4,ustar:4.6,pit:2.2,rn:4}],[1960,{gpot:5.6,ustar:1.2,pit:2.4,rn:4.5}],[1967,{gpot:4,ustar:1.2,pit:2.6,rn:5}],[1976,{gpot:2.6,ustar:3.8,pit:4.4,rn:5.5}],[1983,{gpot:2,ustar:7.4,pit:3.2,rn:5}],[1989,{gpot:2.8,ustar:7,pit:2.4,rn:5.5}],[1990.5,{gpot:3,ustar:6,pit:3.4,rn:7}],[1990.75,{gpot:2.4,ustar:6.6,pit:3.6,rn:7.5}],[1994,{gpot:1.7,ustar:8.2,pit:2.4,rn:5}]],
 camere:[[1953,1,'DE1949#487'],[1957,1,'DE1949#497'],[1961,1,'DE1949#499'],[1965,1,'DE1972'],[1983,0,'DE1972#498'],[1990,3,'DE1998#662'],[1994,2,'DE1998'],[2002,1,'DE2005'],[2009,1,'DE2005#622'],[2013,1,'DE'],[2017,1,'DE2021'],[2024,3,'DE']],
 voti:[[1949,2,{SDA:29.2,CU:31,LFP:11.9,KOM:5.7,BP:4.2,DP:4,ZEN:3.1,WAV:2.9,NPD:1.8}],[1953,2,{CU:45.2,SDA:28.8,LFP:9.5,BHE:5.9,DP:3.3,KOM:2.2,BP:1.7,ZEN:.8,NPD:1.1}],[1957,2,{CU:50.2,SDA:31.8,LFP:7.7,BHE:4.6,DP:3.4,NPD:1,BP:.5,ZEN:.3}],
 [1961,2,{CU:45.3,SDA:36.2,LFP:12.8,GDP:2.8,NPD:.8,BP:.4}],[1965,2,{CU:47.6,SDA:39.3,LFP:9.5,NPD:2,GDP:.6,BP:.3}],[1969,2,{CU:46.1,SDA:42.7,LFP:5.8,NPD:4.3,KOM:.6}],[1972,3,{SDA:45.8,CU:44.9,LFP:8.4,NPD:.6,KOM:.3}],
 [1976,3,{CU:48.6,SDA:42.6,LFP:7.9,NPD:.3,KOM:.3}],[1980,3,{CU:44.5,SDA:42.9,LFP:10.6,GRU:1.5,NPD:.2,KOM:.2}],[1983,0,{CU:48.8,SDA:38.2,LFP:7,GRU:5.6,NPD:.2,KOM:.2,REP:.4}],[1987,0,{CU:44.3,SDA:37,LFP:9.1,GRU:8.3,NPD:.6,KOM:.2,REP:1}],
 [1990,3,{CU:43.8,SDA:33.5,LFP:11,GRU:5.1,LINKE:2.4,REP:2.1,NPD:.3,KOM:.1}],[1994,3,{CU:41.4,SDA:36.4,GRU:7.3,LFP:6.9,LINKE:4.4,REP:1.9,NPD:.2,KOM:.1}],[1998,2,{SDA:40.9,CU:35.1,GRU:6.7,LFP:6.2,LINKE:5.1,REP:1.8,NPD:.3,KOM:.1}],
 [2002,2,{SDA:38.5,CU:38.5,GRU:8.6,LFP:7.4,LINKE:4,REP:.6,NPD:.4,KOM:.1}],[2005,2,{CU:35.2,SDA:34.2,LFP:9.8,LINKE:8.7,GRU:8.1,NPD:1.6,REP:.6,KOM:.1}],[2009,2,{CU:33.8,SDA:23,LFP:14.6,LINKE:11.9,GRU:10.7,NPD:1.5,REP:.4,KOM:.1}],
 [2013,2,{CU:41.5,SDA:25.7,LINKE:8.6,GRU:8.4,LFP:4.8,HP:4.7,NPD:1.3,KOM:.1}],[2017,2,{CU:32.9,SDA:20.5,HP:12.6,LFP:10.7,LINKE:9.2,GRU:8.9,NPD:.4,KOM:.1}],[2021,2,{SDA:25.7,CU:24.1,GRU:14.8,LFP:11.5,HP:10.3,LINKE:4.9,NPD:.1}],
 [2025,0,{CU:28.5,HP:20.8,SDA:16.4,GRU:11.6,LINKE:8.8,BSW:5,LFP:4.3,NPD:.1}],[2026,0,{CU:26,HP:25,SDA:14.5,GRU:11.5,LINKE:10.5,BSW:3.5,LFP:3.5,NPD:.1}]],
 spinta:{GRU:()=>S.t<-100?.85+Math.max(0,50-approval())*.006:1,HP:()=>.75+(S.unrest||0)*.005+Math.max(0,50-approval())*.009,NPD:()=>.7+Math.max(0,E().u-2)*.05+(S.unrest||0)*.005,LINKE:()=>.85+Math.max(0,E().u-6)*.03},
 debito:[[1955,21],[1960,18],[1965,17],[1970,18],[1976,26],[1983,39],[1989,41],[1990.5,41],[1990.75,42],[1995,55],[2002,59],[2008,65],[2010,81],[2015,72],[2019,59]],
 volti:[[1949,3,'LFP','Franz Bücher'],[1952,2,'SDA','Erich Ollenhauser'],[1954,0,'LFP','Thomas Dehlinger'],[1957,0,'LFP','Reinhold Maierhofer'],[1960,0,'LFP','Erich Mendel'],[1961,0,'SDA','Willy Brenner'],[1963,3,'CU','Ludwig Erhardt'],[1966,3,'CU','Kurt Georg Kiesling'],[1968,0,'LFP','Walter Schehl'],[1971,3,'CU','Rainer Barsch'],[1971,3,'NPD','Martin Mussgruber'],[1973,1,'CU','Helmut Kranz'],[1974,1,'SDA','Helmut Schmitz'],[1974,3,'LFP','Hans-Dietrich Gensler'],[1982,3,'SDA','Hans-Jochen Vogler'],[1985,0,'LFP','Martin Bangermann'],[1985,1,'GRU','Joschka Fendt'],[1988,3,'LFP','Otto von Lammersdorf'],[1990,3,'LINKE','Gregor Lamprecht'],[1991,1,'SDA','Björn Engelmann'],[1993,1,'SDA','Rudolf Scharfing'],[1993,1,'LFP','Klaus Kinkeldey'],[1995,1,'LFP','Wolfgang Gerber'],[1995,3,'SDA','Oskar Laurent'],[1998,1,'SDA','Gerhard Wolff'],[1998,3,'CU','Wolfgang Schaube'],[2000,1,'CU','Angelika Brenner'],[2001,1,'LFP','Konrad Feld'],[2005,3,'SDA','Franz Müntermann'],[2009,3,'SDA','Sigmar Gabler'],[2011,1,'LFP','Philipp Rösner'],[2013,3,'LFP','Christoph Lenz'],[2017,0,'SDA','Martin Scholten'],[2017,3,'HP','Alexander Weigl'],[2018,3,'CU','Annegret Krampe'],[2022,0,'CU','Friedrich Merkel-Haas'],[2022,2,'HP','Alice Weidner'],[2025,0,'SDA','Lars Klinge']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga della Germania','Nel 1949 basta il 5% in un solo Land; dal 1953 serve in tutto il Paese, e i partiti regionali cercano un alleato o spariscono. Nel 1955 decidi se avere di nuovo un esercito: senza, si resta fuori dalla NATO. Dal 1990 votano anche i Länder dell’Est, con i loro problemi e i loro partiti. I deputati sono 402 nel 1949 e 630 oggi.']]});
/* con l'Est arrivano due governi regionali nuovi */
const terre=()=>{if(!S||!S.saga||S.saga.c!=='DE'||!S.landGov)return;const N=C[S.cid].landGov||{};C[S.cid].regions.forEach(r=>{if(r.fixed||S.landGov[r.id]&&S.landGov[r.id].length)return;const l=(N[r.id]||[]).map(L).filter(Boolean);S.landGov[r.id]=l.length?l:[S.gov?S.gov.pm:S.plist[0]]});};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);terre();return r};
})();
