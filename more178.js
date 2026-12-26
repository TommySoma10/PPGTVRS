/* ===== v171: la storia lunga del Regno Unito, 1945–oggi =====
   Risultati elettorali, date dei partiti e dei referendum: schede di Wikipedia (en) lette il 26/12/2026; il voto del 2005 e i dettagli d'epoca a memoria.
   Nomi e volti di fantasia; quelli veri nell'Excel («UKLUNGA» e capitoli). PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>L(k)?A.quota(L(k)):0,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100);
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
/* alla stessa lista, davanti agli elettori */
const lista=(...K)=>{const P=[...new Set(K.map(L).filter(Boolean))];if(P.length<2)return;S.coal=S.coal.map(c=>c.filter(x=>!P.includes(x))).filter(c=>c.length);S.coal.push(P)};
const FATTI=[
 f('gb_lna',1947,1,'lista','Un matrimonio discreto','Due signori firmano un accordo in due copie: {CON} e {LNA} non si presenteranno mai più l’uno contro l’altro. Sulle schede compariranno nomi lunghissimi, con «liberale» messo in un punto sempre diverso.',{a:'CON',b:'LNA',se:()=>ingov('CON')===ingov('LNA'),non:'',fino:8}),
 f('gb_snp',1967,3,'nasce','Hamilton','Un collegio di minatori, laburista da sempre, sceglie un’avvocata di trentotto anni con i voti di chi vuole la Scozia fuori dal regno. «Fermate il mondo», dice, «la Scozia vuole salire.»',{n:'SIP',ref:'UK1979:SIP',o:{leader:'Winnie Ewart'},da:{CON:.004,LAB:.006},v:1,reg:1,capo:0}),
 f('gb_plaid',1966,2,'nasce','Carmarthen','Un orticoltore pacifista vince un’elezione suppletiva e porta la lingua gallese ai Comuni, dove il regolamento non la prevede.',{n:'CYM',ref:'UK1979:CYM',v:.4,reg:1}),
 f('gb_nf',1967,0,'nasce','Una riunione a Westminster','Tre gruppetti dell’estrema destra si fondono in uno. L’anno prossimo un ministro ombra parlerà di «fiumi di sangue» e loro raddoppieranno gli iscritti.',{n:'NF',ref:'UK1979:REN',o:{leader:'Arthur Chesterfield'},da:{CON:.004},v:.4}),
 f('gb_lna68',1968,1,'muore','Un nome in meno sulla scheda','Dopo ventuno anni di fidanzamento i liberali nazionali si sciolgono dentro i conservatori. Se ne accorge un sottosegretario.',{p:'LNA',verso:{CON:.95}}),
 f('gb_sdp',1981,0,'scinde','La banda dei quattro','Quattro ex ministri laburisti convocano i giornalisti in una casa sul fiume, a Limehouse. Il partito vuole uscire dall’Europa e dalla bomba atomica, loro escono dal partito. Il vino, scrivono tutti, è un bordeaux.',{p:'LAB',n:'SDP',da:{LAB:.24,CON:.04},o:{name:'Social Democrats',leader:'Roy Jenkinson',fam:'Socialdemocratici',color:'#7a3b8f',pos:[-1,-4,-7],sg:'SDP'},v:9,se:()=>!capo('LAB'),non:'I laburisti governano, e al governo si litiga con la porta chiusa: la casa di Limehouse resta silenziosa.',fino:12}),
 f('gb_alleanza',1981,2,'lista','Due leader, una rosa e un cappotto','{LIB} e {SDP} si dividono i collegi del Paese. Nei sondaggi, per qualche mese, sono primi. La trattativa su chi corre dove dura più della maggior parte delle guerre.',{a:'LIB',b:'SDP'}),
 f('gb_bnp',1982,1,'cambia','Un’altra sigla, le stesse mani','Il capo dell’estrema destra ha litigato con tutti e ricomincia con un partito nuovo e gli stessi stivali.',{p:'NF',n:'NF',o:{name:'British Nationals',leader:'John Tyndale',fam:'Estrema destra',color:'#1f2a5a',pos:[1,9,10],sg:'BNP'},capo:0,piano:1}),
 f('gb_verdi',1985,2,'nasce','Gli ecologisti trovano il colore','Si chiamavano «Persone», poi «Ecologia». Adesso il colore se lo prendono, prima che lo faccia qualcun altro.',{n:'GRN',ref:'UK1997:GRN',o:{leader:'Jonathon Porter'},v:.4,piano:1}),
 f('gb_libdem',1988,0,'fonde','Le nozze dopo la sconfitta','Un voto su quattro e ventidue seggi. L’unica cosa sensata è fondersi. Uno dei quattro della casa sul fiume non viene alla cerimonia; il nome del partito cambia tre volte in diciotto mesi.',{a:'LIB',b:'SDP',n:'LIB',ref:'UK1997:LIB',tieni:.85}),
 f('gb_com',1991,3,'muore','Il partito e l’archivio','Sciolto il partito dopo settantuno anni, resta un patrimonio di quattro milioni di sterline. Gli ultimi comunisti britannici diventano una fondazione di studi.',{p:'COM',verso:{LAB:.6},piano:1}),
 f('gb_ukip',1993,2,'nasce','Un professore di storia','Alla London School of Economics uno storico fonda un partito con una sola idea: uscire. I conservatori lo trovano pittoresco.',{n:'REN',ref:'UK2010:REN',o:{name:'Independence Union',leader:'Alan Skedding',pos:[3,3,10]},da:{CON:.004},v:.4,se:()=>!!intlIn('eu'),non:'Il Regno Unito è già fuori dall’Europa. Un partito per uscirne, qui, non serve a nessuno.',fino:4}),
 f('gb_rfp',1994,3,'nasce','Un miliardario e un referendum','Ha fatto i soldi con i supermercati, vive soprattutto in Messico e spedirà una videocassetta a cinque milioni di famiglie. Chiede una cosa sola: far votare la gente sull’Europa.',{n:'RFP',ref:'UK1997:REN',o:{name:'Referendum Now'},da:{CON:.02},v:1.8,se:()=>!!intlIn('eu'),non:'',fino:4}),
 f('gb_rfp97',1997,3,'muore','Il partito finisce con chi lo pagava','Il miliardario è morto in luglio. Chi vuole ancora quel referendum bussa alla porta del professore, dove intanto comanda un ex agente di borsa.',{p:'RFP',verso:{REN:.5,CON:.4}}),
 f('gb_bnp14',2014,2,'muore','Fine di una sigla','Il capo dell’estrema destra ha perso il seggio in Europa e poi il partito. I suoi elettori hanno trovato di meglio, cioè qualcuno che non si vergognano di nominare.',{p:'NF',verso:{REN:.7},piano:1}),
 f('gb_cuk',2019,0,'nasce','Undici deputati e un pranzo','Otto laburisti e tre conservatori lasciano i loro partiti insieme e si fanno fotografare in un ristorante di pollo. Cambieranno nome due volte prima dell’estate.',{n:'CUK',o:{name:'The Independents',leader:'Heidi Allard',fam:'Centristi europeisti',color:'#3a3a3a',pos:[0,-5,-9],sg:'CUK'},da:{LAB:.03,CON:.02,LIB:.05},v:2,mp:.03,se:()=>!!intlIn('eu'),non:'',fino:3}),
 f('gb_cuk19',2019,3,'muore','Dieci mesi','Nessuno degli undici è stato rieletto. Del partito restano una pagina web e un debito con il grafico.',{p:'CUK',verso:{LIB:.7,LAB:.2},piano:1}),
 f('gb_brexit',2018,3,'cambia','Un partito a pagamento','L’uomo della pinta ha lasciato il vecchio partito, ormai in mano a teste calde, e ne ha fondato uno nuovo. Non ha iscritti, ha «sostenitori»: venticinque sterline con carta di credito.',{p:'REN',n:'REN',ref:'UK:REN',o:{leader:'Gary Thornton'},guad:1.3,si:'Ricominciare con un nome nuovo',no2:'Restare con la vecchia insegna'}),
 f('gb_yp',2025,2,'scinde','Un partito senza nome','Un ex segretario laburista e una giovane deputata annunciano un partito nuovo. Il nome lo deciderà la base. Per mesi, sul sito, c’è scritto «il tuo partito», e alla fine resta quello.',{p:'LAB',n:'YP',da:{LAB:.05,GRN:.06},o:{name:'The People’s List',leader:'Jeremy Corbett',fam:'Sinistra socialista',color:'#a01850',pos:[-9,-6,2],sg:'YP'},v:2,mp:.012,se:()=>capo('LAB'),non:'',fino:4})];
/* ---------- fatti d'epoca ---------- */
const X={};
const EV=A.leggi('sguk',`@1949|2|eco|Due dollari e ottanta|Le riserve d’oro bastano per qualche settimana. Il cancelliere dello Scacchiere, vegetariano, ha detto nove volte in pubblico che la sterlina non si svaluta. È domenica.|000
-Svalutare del trenta per cento|-3|dem+.6 gp+.12 shock+1 prem-20|imp+4 lav-2 cet-2|Lo annuncia lui stesso alla radio, alle nove di sera. Il pane bianco sale di un penny e mezzo. Le esportazioni, finalmente, partono.
-Tagliare le importazioni|-4|dem-.7 prem+15|cet-4 pre-3|Meno tabacco, meno film americani, meno zucchero. Le riserve si fermano, la pazienza anche.
-Chiedere altri dollari|-1|t.2x8 us-3 prem+30|lav+2|A Washington ascoltano con aria di conoscere già la storia.
@1951|1|soc|Denti e occhiali|La guerra di Corea costa e qualcuno deve pagarla. La proposta: far pagare metà di dentiere e occhiali, che la sanità pubblica regala da tre anni. Il ministro che l’ha creata ha già la penna in mano.|000
-Far pagare i denti|-4|cost-.05 mi+3 pul-.03|lav-4 pen-4 imp+2|Il padre della sanità si dimette, e con lui un ragazzo di trentacinque anni che un giorno sarà premier. Per tredici milioni di sterline.
-Meno cannoni|2|mi-5 us-5|lav+4 pen+3 rur-2|I carri armati aspettano, le dentiere no. A Washington la prendono come una battuta.
-Più tasse sui profitti|0|cost-.04 gp-.02|lav+2 imp-4|I denti restano gratis e la City li mostra.
@1952|3|soc|Cinque giorni al buio|Freddo, niente vento e un milione di stufe a carbone. A Londra non si vedono i propri piedi; all’opera hanno interrotto la «Traviata» perché il pubblico non vedeva il palco. Le pompe funebri hanno finito le bare.|001
-Vietare il carbone sporco|4|t.05x20 cost+.02|cet+4 pen+4 lav-2 agr-1|Ci vorranno quattro anni e una legge firmata a fatica. Vietate anche le ciminiere della vostra stessa centrale, davanti al Parlamento.
-Mascherine e un comitato|-3|t.02x4|cet-3 pen-3|Tre milioni di mascherine, che non servono. Il comitato lavora bene. I morti sono quattromila, poi si scoprirà dodicimila.
-Dare la colpa all’influenza|-5|pul-.05|cet-4 pen-5|Il ministro ci crede quasi. I medici degli ospedali tengono un conto a parte.
@1956|2|est|Il canale|Un colonnello egiziano ha nazionalizzato il Canale di Suez con un discorso di tre ore, ridendo. Francesi e israeliani hanno un piano: loro attaccano, voi intervenite «per dividere». L’ambasciatore americano non è stato informato.|210
-Sbarcare|-8|us-18 mi-4 t.3x6 prem+60 shock+1|rur+3 cet-5 stu-7|In una settimana i paracadutisti hanno quasi tutto il canale e la Banca non ha quasi più dollari. Washington fa una telefonata breve. Si torna a casa, e si torna più piccoli.
-Un accordo con pedaggio|-2|us+6|cet+2 stu+3 rur-4|Le navi passano, gli egiziani incassano. Alla Camera qualcuno grida «Monaco». Il canale, comunque, funziona benissimo.
-Le Nazioni Unite|-1|us+3 eu-2|cet+1 stu+2 rur-2|Si discute a New York per due mesi. I francesi non vi rivolgeranno la parola fino all’estate.
@1960|0|est|Un vento di cambiamento|Domani, a Città del Capo, tocca a voi parlare davanti a un Parlamento di soli bianchi. Il testo dice che l’Africa sarà indipendente, «che ci piaccia o no». Chi vi ospita non l’ha ancora letto.|000
-Leggerlo tutto|2|mi-3 us+3 cost-.05|stu+6 cet+2 rur-3|Silenzio, poi qualche mano. Diciassette Paesi africani diventano indipendenti entro l’anno. I vostri colonnelli fondano un circolo per protestare.
-Togliere due pagine|0|ch-.04|cet+1 stu-1|Un discorso cortese, dimenticato alla frutta.
-L’impero resta|-3|mi+5 t.12x12 us-4|rur+4 pen+2 stu-7|In Kenya e a Cipro servono altri battaglioni. Costano ogni anno di più e tengono ogni anno di meno.
@1963|1|scan|Il ministro, la ragazza e l’addetto navale|Una ragazza conosciuta in piscina, un ministro della Guerra sposato con un’attrice e un addetto militare sovietico che la frequentava anche lui. Il ministro giura ai Comuni che non c’è stato nulla di sconveniente. I giornali hanno la lettera.|001
-Fuori subito|0|pul+.06 ch-.05|cet+2 stu+1|Passerà il resto della vita a lavare piatti in un centro per i poveri dell’East End, senza mai lamentarsi.
-Credergli sulla parola|-7|pul-.12 ch-.15|cet-6 stu-5 lav-3|Dieci settimane dopo ammette. «Se aveste un briciolo di vita normale ve ne sareste accorti», vi dice un collega.
-Un’inchiesta di un giudice|-2|pul+.03|cet-1|Va in vendita a mezzanotte e la gente fa la fila per comprarla. È scritta bene, soprattutto i capitoli sulla piscina.
@1965|3|soc|L’ultima corda|L’anno scorso alle otto del mattino, in due carceri diverse, hanno impiccato gli ultimi due uomini. Un deputato con la barba e la cravatta storta ci prova da quindici anni: abolire la pena di morte per omicidio. I sondaggi sono contro.|011
-Sospenderla per cinque anni|-1||stu+6 cet+2 rur-4 pen-4|Tra cinque anni nessuno chiederà di ricominciare. Quelli che poi si scopriranno innocenti saranno vivi.
-Voto di coscienza, governo neutrale|1||stu+2 cet+1|Passa lo stesso, e la responsabilità è di seicento persone, cioè di nessuna.
-Tenerla|3||rur+4 pen+4 stu-7|Due anni dopo tocca a un ragazzo di Cardiff. Trent’anni dopo la Corte dirà che non era stato lui.
@1967|3|eco|La sterlina nella vostra tasca|Sciopero nei porti, guerra in Medio Oriente, un miliardo di riserve bruciato in un giorno. Da tre anni si giura che la sterlina non si tocca.|000
-Svalutare del quattordici per cento|-5|dem-.2 gp+.08 shock+1.4 prem-25 cost-.1|imp+4 lav-3 cet-3|«La sterlina nella vostra tasca non vale di meno», dite in televisione. È la frase che vi scriveranno sulla lapide.
-Resistere|-3|prem+55 dem-.8|imp-4 pen+2|Costa due miliardi al mese, e i mercati lo sanno.
-Ritirarsi dalle basi a est di Suez|0|mi-6 us-7 cost-.15|cet+2 stu+3 rur-3|Ultimo ammainabandiera a Singapore. Costava più dei telefoni.
@1969|0|eco|Un ministro donna contro gli scioperi|Un libro bianco con un titolo bellissimo propone ventotto giorni di raffreddamento prima di ogni sciopero, e il voto segreto. I sindacati, che pagano metà del partito laburista, l’hanno già letto.|100
-Portarlo in Aula|-3|ur+6 gp+.06|lav-7 cet+4 imp+5|Passa di poco. Gli scioperi non diminuiscono, ma ora hanno un modulo.
-Un impegno «solenne e vincolante»|-2|ur-3 ch-.06|lav+2 cet-3 imp-3|I sindacati promettono di pensarci. I giornalisti battezzano il signor Solenne Vincolante e gli dedicano una vignetta al giorno.
-Lasciar perdere|0||lav+4 imp-4|La prossima a provarci avrà un’altra borsetta.
@1971|3|est|Entrare o no|Due veti francesi, dieci anni di anticamera. Adesso la porta è aperta: mercato comune, contributi al bilancio, burro più caro. Domani si vota ai Comuni e i partiti sono spaccati tutti e due.|200
-Entrare|0|eu+10 us-1|imp+6 cet+3 stu+3 rur-3 lav-3|Centododici voti di scarto, grazie a sessantanove ribelli dell’altra parte. Sulla scogliera di Dover accendono un falò e dall’altro lato qualcuno risponde.
-Restare fuori|1|eu-8 gp-.04 noeu|rur+4 lav+3 imp-6|Il burro neozelandese è salvo. Gli industriali aprono uffici a Rotterdam.
-Entrare, ma prima chiedere al popolo|-1|eu+2 ur+1|cet+2 lav+1|Mai fatto prima nella storia del regno. Si entrerà, e intanto si prepara la domanda.
@1972|0|sic|Domenica a Derry|I paracadutisti hanno sparato su un corteo per i diritti civili. Tredici morti, sette sono ragazzi. L’esercito dice che erano armati. Un prete sventolava un fazzoletto bianco sporco di sangue.|100
-Governare l’Irlanda del Nord da Londra|-1|ur+3 t.06x20 mi+1|cet+2 stu+1 rur-1|Il Parlamento di Belfast chiude dopo cinquant’anni. Doveva essere per un anno; saranno ventisei.
-Un’inchiesta vera sui soldati|1|mi-7 pul+.08|stu+6 cet+2 rur-4|I generali minacciano le dimissioni. La verità arriva subito, invece che dopo trentotto anni.
-Difendere l’esercito|-4|mi+6 ur+12 pul-.08|rur+4 stu-7 cet-2|L’inchiesta dura undici settimane e assolve tutti. L’Ira, quell’anno, non deve più cercare volontari.
@1973|3|eco|Tre giorni alla settimana|I minatori rallentano, il petrolio è quadruplicato e il carbone nei depositi finisce a febbraio. Un ministro consiglia di lavarsi i denti al buio.|110
-Settimana di tre giorni|-5|dem-1.4 ur+5|imp-5 cet-4 lav-4|Uffici a lume di candela, televisione spenta alle dieci e mezza. Si produce quasi quanto prima, ed è la scoperta più imbarazzante.
-Pagare i minatori|-2|cost+.1 shock+.9 ur-6|lav+7 cet-1 imp-4|Il trentacinque per cento in più. Gli elettricisti hanno preso appunti.
-Elezioni: «Chi governa?»|0|ch-.08 ur+4|cet+1 lav-3|Chiedete al Paese chi governa. Il Paese risponde: non voi, di sicuro. Ma ci pensa ancora un po’.
@1975|1|est|Restare?|Primo referendum nazionale della storia. Da due anni si sta in Europa e una parte del governo vuole uscirne. La nuova leader conservatrice fa campagna per il Sì, con un maglione fatto di nove bandiere.|200
-Campagna per restare|2|||.
-Campagna per uscire|-2|||.
-Ministri liberi di dire quello che vogliono|1|||.
@1976|2|eco|Il Fondo in albergo|La sterlina è sotto i due dollari. Sei signori del Fondo monetario sono arrivati sotto falso nome e alloggiano in un albergo di Mayfair. Prestano quasi quattro miliardi e vogliono tagli per due e mezzo.|000
-Firmare|-6|cost-.35 prem-90 shock-1 dem-.7|imp+5 lav-6 dip-5 pre-4|Nove consigli dei ministri per dire di sì. Si scoprirà poi che i conti erano sbagliati, e che ne bastava la metà.
-Chiudere alle importazioni|-1|prem+70 dem+.2 eu-8 shock+1.5|lav+4 imp-7 cet-2|«Economia d’assedio», la chiama chi la propone, e gli sembra un complimento.
-Firmare la metà|-4|cost-.18 prem-35 shock-.4|imp+1 lav-3 cet+1|I sei signori restano altre tre settimane. L’albergo è contento.
@1978|3|soc|L’inverno|Camionisti, infermieri, spazzini. A Leicester Square ci sono montagne di sacchi e di topi, a Liverpool scioperano i becchini. Tornate da un vertice ai Caraibi, abbronzati, e un giornalista chiede della crisi.|211
-«Quale crisi?»|-9|ch-.2 ur+7|cet-7 pen-6 rur-5 lav-2|Non l’avete detto davvero, ma il titolo lo dice per voi, a sei colonne.
-Lo stato d’emergenza|-4|ur+9 mi-3 cost-.1|cet+3 rur+4 lav-9|I soldati guidano le ambulanze. Fanno del loro meglio, con le mappe dell’esercito.
-Aumenti del nove per cento|-3|cost+.22 shock+1.3 ur-8|lav+6 dip+5 imp-4 cet-2|A San Valentino si firma un concordato con i sindacati. Le strade tornano pulite e i prezzi ripartono.
@1986|3|eco|Il grande botto|Lunedì mattina alla Borsa di Londra spariscono le commissioni fisse, le cravatte del club e il divieto agli stranieri. I computer, provati nel fine settimana, si sono bloccati due volte.|110
-Via tutte le regole|2|gp+.12 dem+.4|imp+8 cet+2 lav-3 pre-2|In un anno gli stipendi della City raddoppiano e i pranzi si dimezzano. Alcune delle regole tolte serviranno di nuovo, nel 2008.
-Aprire, con un controllore vero|1|gp+.07|imp+3 cet+3|Il controllore ha quaranta impiegati e una pianta di ficus. È già qualcosa.
-Rinviare|-2|gp-.04|imp-6 lav+1|Francoforte manda fiori.
@1990|0|soc|Il duca e lo spazzino|Una tassa locale uguale per tutti: stessa cifra per il duca e per il suo giardiniere. Un milione e mezzo di persone non l’ha pagata. Ieri a Trafalgar Square bruciavano le auto.|000
-Ritirarla|1|cost+.12 ur-9 ch-.08|pre+6 lav+5 cet+3 rur-2|Torna una tassa sulla casa, in otto fasce. La persona che voleva quella vecchia, a novembre, lascia Downing Street in lacrime.
-Tenerla|-10|ur+14|pre-8 lav-6 cet-5 imp+2|Alcune prigioni riservano un corridoio ai pensionati che non hanno pagato.
-Sconti ai più poveri|-4|cost+.08 ur-2|pre+2 cet-3|Un impiegato comunale su tre fa solo sconti.
@1992|2|eco|Un mercoledì|La sterlina è agganciata al marco e il mondo scommette che si sgancia. Un finanziere a New York ha puntato dieci miliardi. Alle undici i tassi sono saliti al dodici per cento, alle due al quindici.|000
-Uscire stasera|-9|dem+.7 gp+.1 prem-15 shock+.7 eu-5 ch-.12|imp+2 cet-5 pen-3|Il cancelliere lo dice davanti alle telecamere e poi, dicono, canta in bagno. L’economia riparte la settimana dopo. La fiducia, dopo diciotto anni.
-Resistere fino a venerdì|-11|t1.2x4 dem-1.3 prem+40|cet-6 imp-5|Tre miliardi e mezzo in tre giorni. Il finanziere manda un biglietto di ringraziamento, metaforico.
-Chiamare Bonn e riallineare|-5|eu+3 dem-.2 shock+.3|imp+1 cet-2|I tedeschi concedono il minimo sindacale. Basta per un anno.
@1996|0|soc|Una bistecca in televisione|Dieci ragazzi sono morti di una malattia del cervello mai vista. Gli scienziati pensano alla carne. Sei anni fa un ministro ha fatto mangiare un hamburger alla figlia di quattro anni, davanti alle telecamere.|000
-Dirlo stasera e abbattere tutto|-3|t.35x6 pul+.05|cet+3 agr-8 rur-6|Quattro milioni e mezzo di vacche. Dai forni sale un fumo che si vede dalla Francia, dove intanto bloccano i camion.
-«La carne è sicura»|-8|pul-.1 ch-.1 eu-4|cet-7 pen-4 agr+3|Le scuole tolgono il manzo dalla mensa in una mattina. Nessuno crederà più a un ministro che mastica.
-Una guerra all’embargo europeo|-1|eu-9 t.2x6|rur+4 agr+3 cet-2 stu-2|Si blocca ogni voto a Bruxelles per un mese. Le vacche continuano a barcollare.
@1997|2|soc|I fiori davanti ai cancelli|La principessa è morta in un tunnel di Parigi. Davanti ai palazzi c’è un milione di mazzi di fiori. La bandiera non è a mezz’asta e la regina è in Scozia. I giornali cominciano a chiedere dove sia.|001
-Parlare voi, e convincere il Palazzo|8|ch+.14|cet+6 pen+4 pre+4|«Era la principessa del popolo.» La frase l’ha scritta un addetto stampa sul retro di una busta. La regina torna, china il capo al passaggio del feretro, e tutto si calma.
-Rispettare il silenzio della corte|-3|ch-.05|pen+2 cet-4 pre-3|La folla rumoreggia. Un maggiordomo telefona a Downing Street, a titolo personale.
-Approfittarne per discutere la monarchia|-7|ch-.1|stu+3 pen-8 rur-5|Nella settimana sbagliata, con il tono sbagliato.
@2001|0|soc|Le pire|L’afta epizootica è in cinquantasette fattorie. In campagna bruciano pire di mucche alte come case e i sentieri sono chiusi. Tra due mesi si dovrebbe votare.|000
-Abbattere, e rinviare il voto|1|t.45x4|rur+4 agr+3 imp-2|Sei milioni di animali. L’esercito scava fosse in Cumbria. Il voto slitta di un mese per la prima volta dalla guerra.
-Vaccinare|-1|t.2x6|cet+3 stu+3 agr-5|Gli allevatori perdono l’etichetta di Paese indenne. I vitelli, però, restano in piedi.
-Aspettare i dati|-6|t.5x4|rur-6 agr-7 cet-3|I casi diventano duemila. Un vitello bianco sopravvissuto a una fossa diventa la persona più famosa del Paese.
@2007|2|eco|La coda|Per la prima volta in centoquarant’anni c’è gente in coda davanti a una banca per portarsi via i risparmi. La notizia che la banca chiedeva aiuto è uscita ieri sera, alla BBC.|000
-Garantire tutti i depositi|1|prem+18 dem+.2|cet+4 pen+5 imp+1|La coda si scioglie in un pomeriggio. In febbraio la banca sarà dello Stato, e non sarà l’ultima.
-Lasciarla fallire|-9|dem-1.2 prem+40|pen-8 cet-7 imp-5|Lunedì le code sono davanti ad altre due banche.
-Venderla nel fine settimana|-1|t.15x4 prem+5|imp+2 cet-1|Si presentano un miliardario con la barba e due fondi. Nessuno vuole la parte che nessuno capisce.
@2009|1|scan|La casetta delle anatre|Un giornale ha comprato un dischetto con i rimborsi di tutti i deputati. Il fossato di un castello, un’isoletta galleggiante per le anatre, due film presi in albergo da un marito annoiato.|022
-Rimborsare tutto, tutti|3|pul+.12|cet+4 pen+2|Un milione di sterline torna in cassa. Le anatre, interpellate, non avevano mai gradito la casetta.
-«Era tutto nelle regole»|-8|pul-.12 ch-.1|cet-7 pre-5 lav-4|È vero, ed è proprio quello che fa arrabbiare.
-Un’autorità esterna|0|pul+.07 cost+.005|cet+2|I deputati compilano moduli da ventidue pagine. Alcuni scoprono che cos’è un modulo.
@2011|1|gov|Un sistema per chi arriva secondo|I liberaldemocratici hanno avuto il loro referendum: numerare i candidati in ordine di preferenza, invece di una croce sola. Gli esperti lo spiegano con le birre.|201
-Campagna per il Sì|-1|||.
-Campagna per il No|1|||.
-Nessuna indicazione|0|||.
@2016|1|est|Dentro o fuori|La promessa del referendum doveva servire a tenere unito un partito. Adesso c’è una data: 23 giugno. Un autobus rosso gira il Paese con una cifra sbagliata scritta sulla fiancata.|000
-Campagna per restare|0|||.
-Campagna per uscire|1|||.
-Annullare il referendum|-10|ur+9 ch-.25 eu+3|rur-9 pen-5 stu+4 cet-1|La promessa stava nel programma, a pagina settantadue. L’uomo della pinta di birra non ha mai avuto tanti spettatori.`,X);
/* i referendum veri: 67,2% per restare (1975), 32,1% di Sì al voto alternativo (2011), 48,1% per restare (2016) */
const vota=(b,k,n,si,no)=>()=>{const y=clamp(b+k*(S.gov&&S.gov.pm===S.me?1:.5)+(approval()-45)*.0008+gauss()*.012,.15,.85);logm(n+': '+pct(y)+' contro '+pct(1-y)+'.');return y>.5?si(pct(y)):no(pct(1-y))};
const via=()=>{S.in153=S.in153||{};S.in153.eu=2;if(intlIn('eu')&&window.EXIT92)EXIT92('eu')};
const cee=[p=>{if(S.eu)S.eu.rel=clamp((S.eu.rel||50)+6,0,100);satG({imp:3,cet:2});return 'Vince «Restare» con il '+p+'. La questione europea è chiusa per una generazione, dicono tutti. Una generazione dura quarant’anni.'},p=>{via();satG({rur:4,imp:-5});return 'Vince «Uscire» con il '+p+'. Due anni dopo essere entrati si esce, salutando. A Parigi un vecchio generale, se fosse vivo, direbbe che lui l’aveva detto.'}];
X['sguk19751:0']=vota(.672,.03,'Referendum sulla Comunità europea, per restare',...cee);X['sguk19751:1']=vota(.672,-.16,'Referendum sulla Comunità europea, per restare',...cee);X['sguk19751:2']=vota(.672,-.01,'Referendum sulla Comunità europea, per restare',...cee);
const av=[0,p=>{satG({stu:-3,cet:1});const l=L('LIB');if(l)ch(l,-.15);if(ingov('LIB')&&S.gov.psat[l]!=null)S.gov.psat[l]=clamp(S.gov.psat[l]-8,0,100);return 'Vince il No con il '+p+'. Si torna alla croce sola. I liberaldemocratici scoprono che il loro alleato di governo ha pagato i manifesti contro.'}];
av[0]=p=>{S.elaw='pr3';S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS.pr3.name.toLowerCase()+'.');return 'Vince il Sì con il '+p+'. Il Parlamento, a quel punto, fa le cose in grande: dalla prossima volta si vota in proporzione. I collegi sicuri smettono di essere sicuri.'};
X['sguk20111:0']=vota(.321,.07,'Referendum sulla legge elettorale, Sì',...av);X['sguk20111:1']=vota(.321,-.03,'Referendum sulla legge elettorale, Sì',...av);X['sguk20111:2']=vota(.321,.01,'Referendum sulla legge elettorale, Sì',...av);
const bre=[p=>{S.saga&&(S.saga.resta=1);ch(S.gov.pm,.2);if(S.eu)S.eu.rel=clamp((S.eu.rel||50)+4,0,100);satG({rur:-5,stu:4,imp:4});const r=L('REN');if(r)camp(r,null,.12);return 'Vince «Restare» con il '+p+'. Si torna a parlare d’altro, per circa una settimana. Gli sconfitti chiedono già il prossimo.'},p=>{S.saga&&(S.saga.resta=0);E().dem-=.5;M().prem+=12;ch(S.gov.pm,-.2);satG({rur:5,pen:3,stu:-7,imp:-5});return 'Vince «Uscire» con il '+p+'. Alle quattro e trentanove del mattino lo annuncia un presentatore che ne ha viste tante. La sterlina scende come non faceva da trent’anni; il premier, davanti alla porta nera, canticchia rientrando.'}];
X['sguk20161:0']=vota(.481,.02,'Referendum sull’Unione, per restare',...bre);X['sguk20161:1']=vota(.481,-.05,'Referendum sull’Unione, per restare',...bre);
{const c=EV.find(e=>e.id==='sguk20161').ch[2],g=c[2];c[2]=()=>{if(S.saga)S.saga.resta=1;return g()}}
/* chi sceglie di restare fuori dalla Comunità non ci entra nel 1973 */
const _FX=window.FX166;window.FX166=function(fx,g,k){if(/\bnoeu\b/.test(fx||'')){S.in153=S.in153||{};S.in153.eu=2;fx=fx.replace(/\s*\bnoeu\b/,'')}return _FX.call(this,fx,g,k)};
EV.forEach(e=>{const c={sguk19713:()=>!intlIn('eu'),sguk19751:()=>!!intlIn('eu'),sguk19922:()=>!!intlIn('eu'),sguk19960:()=>!!intlIn('eu'),sguk20111:()=>S.elaw==='fptp'&&ingov('LIB'),sguk20161:()=>!!intlIn('eu')};if(c[e.id])e.se=c[e.id]});
A.add('UK',{nome:'Regno Unito',da:1945,solo:1,
 cap:[['UK1945',-322],['UK1979',-187],['UK1997',-115],['UK2010',-63],['UK2017',-34],['UK',0]],
 chi:{'UK1979:REN':'NF','UK1997:REN':'RFP'},nom:{'UK1997:REN':{name:'Referendum Now'}},
 veti:{NF:['*'],COM:['CON','LNA','NF'],LNA:['COM'],SDP:['NF'],SIP:['CON','REN','NF'],CYM:['CON','REN','NF'],GRN:['CON','REN','NF'],REN:['LAB','LIB','GRN','SIP','CYM','NF'],RFP:['LAB','LIB','GRN'],CUK:['REN','NF'],YP:['CON','REN','LIB']},
 gov0:{},monB:MON135.ERA.UK1979,
 /* k = quanto valeva allora una sterlina di oggi; PIL in miliardi di sterline */
 mon:[[-322,{k:.02,gdp:9.9}],[A.Q(1955),{k:.033,gdp:19}],[A.Q(1965),{k:.045,gdp:36}],[A.Q(1970),{k:.057,gdp:52}],[A.Q(1975),{k:.105,gdp:106}],[-187,{k:.16,gdp:200}],[A.Q(1985),{k:.26,gdp:360}],[A.Q(1990),{k:.36,gdp:570}],[-115,{k:.52,gdp:870}],[-63,{k:.68,gdp:1480}],[0,{k:1,gdp:2950}]],
 econ:[[1950,{gpot:2.8,ustar:1.8,pit:3.6,rn:3}],[1960,{gpot:3,ustar:1.9,pit:3,rn:5}],[1968,{gpot:2.8,ustar:2.6,pit:5,rn:7}],[1974,{gpot:2,ustar:4,pit:13,rn:10.5}],[1982,{gpot:2.2,ustar:9.5,pit:5.5,rn:10.5}],[1988,{gpot:2.8,ustar:8,pit:5,rn:10}],[1993,{gpot:2.6,ustar:8.5,pit:2.4,rn:6.5}],[2002,{gpot:2.5,ustar:5,pit:2,rn:4.5}]],
 camere:[[1949,3,'UK1945#625'],[1955,0,'UK1945#630'],[1973,3,'UK1979'],[1983,0,'UK1979#650'],[1992,0,'UK1979#651'],[1997,0,'UK1997'],[2005,0,'UK1997#646'],[2010,0,'UK2010']],
 voti:[[1945,2,{LAB:47.7,CON:36.2,LIB:9,LNA:2.9,COM:.4}],[1950,0,{LAB:46.1,CON:40,LNA:3.4,LIB:9.1,COM:.3}],[1951,3,{LAB:48.8,CON:44.3,LNA:3.7,LIB:2.6,COM:.1}],[1955,1,{LAB:46.4,CON:46.6,LNA:3.1,LIB:2.7,COM:.1}],[1959,3,{LAB:43.8,CON:46.6,LNA:2.7,LIB:5.9,COM:.1}],
 [1964,3,{LAB:44.1,CON:42.2,LNA:1.2,LIB:11.2,COM:.2}],[1966,0,{LAB:48,CON:41.3,LNA:.5,LIB:8.5,COM:.2,CYM:.2,SIP:.5}],[1970,1,{LAB:43.1,CON:46.4,LIB:7.5,SIP:1.1,CYM:.6,COM:.1,NF:.1}],[1974,0,{LAB:37.2,CON:37.9,LIB:19.3,SIP:2,CYM:.5,NF:.2,COM:.1}],[1974,3,{LAB:39.3,CON:35.8,LIB:18.3,SIP:2.9,CYM:.6,NF:.4,COM:.1}],
 [1979,1,{LAB:36.9,CON:43.9,LIB:13.8,SIP:1.6,CYM:.4,NF:.6,COM:.1}],[1983,1,{LAB:27.6,CON:42.4,LIB:13.7,SDP:11.6,SIP:1.1,CYM:.4,NF:.1,COM:.1}],[1987,1,{LAB:30.8,CON:42.3,LIB:12.8,SDP:9.7,SIP:1.3,CYM:.4,GRN:.3,COM:.1}],[1992,1,{LAB:34.4,CON:41.9,LIB:17.8,SIP:1.9,CYM:.5,GRN:.5,NF:.1}],
 [1997,1,{LAB:43.2,CON:30.7,LIB:16.8,SIP:2,CYM:.5,RFP:2.6,GRN:.3,REN:.3,NF:.1}],[2001,1,{LAB:40.7,CON:31.7,LIB:18.3,SIP:1.8,CYM:.7,GRN:.6,REN:1.5,NF:.2}],[2005,1,{LAB:35.2,CON:32.4,LIB:22,SIP:1.5,CYM:.6,GRN:1,REN:2.2,NF:.7}],[2010,1,{LAB:29,CON:36.1,LIB:23,SIP:1.7,CYM:.6,GRN:1,REN:3.1,NF:1.9}],
 [2015,1,{LAB:30.4,CON:36.8,LIB:7.9,SIP:4.7,CYM:.6,GRN:3.8,REN:12.6}],[2017,1,{LAB:40,CON:42.3,LIB:7.4,SIP:3,CYM:.5,GRN:1.6,REN:1.8}],[2019,3,{LAB:32.1,CON:43.6,LIB:11.6,SIP:3.9,CYM:.5,GRN:2.7,REN:2}],[2024,2,{LAB:33.7,CON:23.7,LIB:12.2,SIP:2.5,CYM:.7,GRN:6.7,REN:14.3}],
 [2026,0,{LAB:18,CON:17.5,LIB:13.5,SIP:2.7,CYM:1.1,GRN:13,REN:28,YP:1.5}]],
 spinta:{SIP:()=>.9+Math.max(0,50-approval())*.004,REN:()=>.7+Math.max(0,50-approval())*.008+(S.unrest||0)*.004+(intlIn('eu')&&S.eu&&S.eu.rel<50?.1:0),SDP:()=>.85+Math.max(0,50-approval())*.006},
 debito:[[1950,180],[1955,135],[1960,110],[1965,85],[1970,65],[1975,47],[1985,42],[1991,26],[2001,31],[2007,38],[2015,80]],
 volti:[[1945,2,'LIB','Clement Davison'],[1955,1,'CON','Anthony Edenbridge'],[1955,3,'LAB','Hugh Gaitson'],[1956,3,'LIB','Jo Grimshaw'],[1956,3,'COM','John Gollard'],[1957,0,'CON','Harold Macmillard'],[1963,0,'LAB','Harold Wilton'],[1963,3,'CON','Alec Douglas-Holme'],[1965,2,'CON','Edward Heathcote'],[1967,0,'LIB','Jeremy Thorn'],[1969,3,'SIP','William Wolverton'],[1974,0,'NF','John Tyndale'],[1975,0,'CON','Margaret Thornton'],[1976,1,'LAB','James Kellaway'],[1976,2,'LIB','David Steeley'],[1980,3,'LAB','Michael Footham'],[1981,3,'CYM','Dafydd Wyn'],[1983,1,'SDP','David Owens'],[1983,3,'LAB','Neil Kinross'],[1990,2,'SIP','Alexander Salmon'],[1990,3,'CON','Douglas Marlow'],[1992,2,'LAB','John Smithson'],[1994,2,'LAB','Anthony Blake'],[1997,1,'CON','William Hagley'],[1999,2,'NF','Nick Griffith'],[1999,2,'LIB','Charles Kennard'],[2000,2,'CYM','Ieuan Wyn'],[2001,2,'CON','Iain Duncan-Reid'],[2003,3,'CON','Michael Howarth'],[2005,3,'CON','David Carver'],[2006,2,'REN','Gary Thornton'],[2007,1,'LAB','Gavin Brodie'],[2007,3,'LIB','Nicholas Clarke'],[2008,2,'GRN','Caroline Lucan'],[2010,2,'LAB','Edward Millard'],[2010,3,'REN','Gary Thornton'],[2014,3,'SIP','Fiona MacLeod'],[2015,2,'LAB','Peter Hollins'],[2016,2,'CON','Helena Wardour'],[2016,3,'REN','Neil Garside'],[2019,2,'CON','Boris Jonson'],[2020,1,'LAB','Daniel Ashworth'],[2020,2,'LIB','Edward Lyle'],[2022,3,'CON','Rishi Sunday'],[2024,1,'SIP','John Swinnerton'],[2024,3,'CON','Claire Whitmore']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga del Regno Unito','Con il collegio secco un terzo partito può avere un voto su quattro e venti deputati: conviene contare i collegi, non i voti. L’ingresso in Europa si decide nel 1971, si conferma o si annulla nel 1975 e si rivota nel 2016: se vince «Restare», la crisi dell’uscita non arriva. I socialdemocratici si staccano dai laburisti nel 1981 solo se i laburisti sono all’opposizione.']]});
/* se nel 2016 si è scelto di restare, gli eventi sull'uscita non arrivano */
SC166.E.forEach(e=>{if(e.id!=='uk17_uscita')return;const s=e.sc;Object.defineProperty(e,'sc',{get(){return S&&S.saga&&(S.saga.resta||!intlIn('eu'))?'—':s}})});
})();
