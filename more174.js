/* ===== v170: la storia lunga del Portogallo, 1976–oggi =====
   Percentuali elettorali: Wikipedia (en), raccolte il 25/12/2026; date dei partiti principali confrontate con le schede di Wikipedia il 26/12/2026; le altre e i fatti d’epoca a memoria. Nomi e volti di fantasia; quelli veri nell'Excel («PTLUNGA» e capitoli).
   PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>L(k)?A.quota(L(k)):0,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100);
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('pt_psd',1976,3,'cambia','I popolari diventano sociali','Sei mesi dopo le elezioni il centrodestra toglie dal nome la parola «popolare», che ormai usano tutti, e ci mette «sociale», che sta usando qualcun altro.',{p:'AS',n:'AS',ref:'PT2011:AS',o:{leader:'Francisco Sá Cardoso',pos:[2,0,-3]},piano:1}),
 f('pt_ad79',1979,2,'lista','L’alleanza del centrodestra','Tre anni, cinque governi. {AS}, {CDS} e i monarchici si mettono sotto un solo simbolo con una sola idea: una maggioranza vera.',{a:'AS',b:'CDS',se:()=>ingov('AS')===ingov('CDS'),non:'Uno al governo, l’altro all’opposizione: il centrodestra resta diviso.',fino:2}),
 f('pt_apu',1978,1,'cambia','I comunisti si allargano','Il partito resta quello di sempre, ma sulla scheda c’è un nome nuovo, più largo, con qualche cattolico e molti sindaci.',{p:'CD',n:'CD',o:{name:'Aliança Operária Unida',leader:'Álvaro Cunhado',fam:'Comunisti e alleati',color:'#b71c1c',pos:[-10,0,4]},si:'Una coalizione popolare',no2:'Falce, martello e basta',piano:1}),
 f('pt_cdu',1987,1,'cambia','Un’altra coalizione, gli stessi comunisti','Un alleato se n’è andato, sono arrivati gli ecologisti. Nuovo nome e girasole accanto alla falce.',{p:'CD',n:'CD',ref:'PT2011:CD',o:{leader:'Álvaro Cunhado'},piano:1}),
 f('pt_eanes',1985,2,'nasce','Il partito del Presidente','Il generale che siede a Palazzo di Belém non può candidarsi. I suoi amici sì: promettono onestà, e per ora non serve altro.',{n:'PRD',o:{name:'Renovação Cívica',leader:'Hermínio Marinho',fam:'Moralizzatori centristi',color:'#1c8f8a',pos:[-1,0,-2],sg:'PRD'},da:{PP:.36,CDS:.12,AS:.06,CD:.08},v:15,mp:0,casa:1,se:()=>approval()<52||E().u>8||ingov('PP'),non:'Il governo regge e il generale resta un generale: nessuno ha bisogno di un partito degli onesti.',fino:6}),
 f('pt_prd91',1991,3,'muore','Gli onesti finiscono in fretta','Hanno fatto cadere un governo per sentirsi forti e gli elettori li hanno puniti alla prima occasione. Il nome del partito verrà comprato, anni dopo, dall’estrema destra.',{p:'PRD',verso:{AS:.5,PP:.4},se:()=>q('PRD')<.1,non:'Il partito del generale ha ancora voti: resta.',fino:6}),
 f('pt_cds93',1993,0,'cambia','Dai professori ai mercati di paese','Un trentenne prende il partito dei democristiani, ci aggiunge la parola «popolare» e comincia ad attaccare Bruxelles nei mercati del pesce.',{p:'CDS',n:'CDS',ref:'PT2011:LM',o:{leader:'Manuel Monteverde',pos:[4,6,4]},guad:1.3,si:'Un partito popolare e nazionale',no2:'Restare democristiani'}),
 f('pt_bloco',1999,0,'cambia','Tre gruppi e un manifesto','Maoisti, trotzkisti e comunisti critici hanno passato vent’anni a scomunicarsi. Un professore di economia li convince che insieme possono eleggere qualcuno.',{p:'UPO',n:'BR',ref:'PT2011:BR',guad:1.4,si:'Fondersi in un partito nuovo',no2:'Restare rivoluzionari'}),
 f('pt_bloco2',1999,1,'nasce','Una sinistra con lo zaino','Parlano di droga, di aborto e di affitti, con le parole di chi ha trent’anni.',{n:'BR',ref:'PT2011:BR',da:{CD:.06,PP:.02},v:2.2,casa:1,piano:1}),
 f('pt_pan',2011,0,'nasce','Il partito degli animali','Un professore buddista e una lista senza facce sui manifesti: solo occhi di cane.',{n:'PN',ref:'PT2015:PN',v:1,piano:1}),
 f('pt_livre',2014,0,'nasce','Un papavero sul tavolo','Un eurodeputato lascia la sinistra radicale e fonda un partito che sceglie i candidati con il voto di chiunque passi.',{n:'FV',ref:'PT:FV',da:{BR:.05,PP:.01},v:.7,piano:1}),
 f('pt_isole',2015,0,'nasce','Due fratelli di Santa Cruz','A Madeira un movimento di sindaci diventa partito. Nel loro Comune hanno già battuto i signori dell’isola.',{n:'MA',reg:1,ref:'PT:MA',v:.2,piano:1}),
 f('pt_geringonca',2015,3,'colpo','Il trabiccolo','Il centrodestra è arrivato primo, ma i socialisti hanno contato i seggi a sinistra. Quarant’anni dopo i garofani comunisti e radicali potrebbero sostenere un loro governo. Un avversario lo chiama «trabiccolo»: starà in piedi quattro anni.',{se:()=>!!L('PP')&&!!L('CD')&&!!L('BR')&&!capo('PP')&&(S.seats[L('PP')]||0)+(S.seats[L('CD')]||0)+(S.seats[L('BR')]||0)>S.const.sizeC/2,non:'I numeri a sinistra non bastano, o i socialisti governano già: il trabiccolo resta in officina.',fino:3,
   f:()=>{const p=L('PP');['CD','BR'].forEach(k=>{const x=L(k);try{bump(p,x,26)}catch(e){}S.rel[x]=clamp((S.rel[x]||0)+(p===S.me?14:0),-60,60)});if(p!==S.me)S.rel[p]=clamp((S.rel[p]||0)+(['CD','BR'].some(k=>L(k)===S.me)?18:0),-60,60);U(-3)}}),
 f('pt_liberali',2017,3,'nasce','I manifesti che fanno ridere','Tasse basse e grafici sui cartelloni: per la prima volta qualcuno in questo Paese si dice liberale senza abbassare la voce.',{n:'LM',ref:'PT:LM',da:{AS:.02,CDS:.06},v:1,casa:1}),
 f('pt_chega',2019,1,'nasce','«Basta»','Commentatore di calcio, ex seminarista, dottore in legge. È uscito dal centrodestra e dice in televisione cose che gli altri dicono solo a cena.',{n:'CH',ref:'PT:CH',da:{AS:.02,CDS:.12},v:1.3,casa:1}),
 f('pt_ad24',2024,0,'fonde','Di nuovo l’Alleanza','Cinque deputati, poi nessuno: i democristiani tornano in Parlamento sulle liste degli altri, come nel 1979.',{a:'AS',b:'CDS',n:'AS',ref:'PT:AS',o:{leader:'Luís Martins'},tieni:.95,se:()=>q('CDS')<.07,non:'I democristiani hanno ancora voti propri: ognuno per sé.',fino:6})];
/* ---------- fatti d'epoca ---------- */
const X={};
const EV=A.leggi('sgpt',`@1976|3|soc|Quelli tornati dalle colonie|In un anno è arrivato mezzo milione di persone dall’Angola e dal Mozambico, con le casse accatastate sotto il monumento alle Scoperte. Dormono negli alberghi della costa, a spese dello Stato.|000
-Credito e case per ricominciare|5|t.5x10 gp+.06|imp+3 pre+4 cet+2 lav-1|Aprono bar, officine, piccole imprese. Tra dieci anni nessuno saprà più dire chi era tornato e chi c’era già.
-Alberghi pagati finché serve|0|t.7x8|pre+3 cet-3|Le camere d’hotel più care d’Europa, con i panni stesi ai balconi.
-Si arrangino come tutti|-5|ur+7|pre-5 lav+1 rur-3|Le casse restano sulla banchina fino a primavera.
@1977|2|eco|La terra dell’Alentejo|Dopo i garofani i braccianti hanno occupato un milione di ettari: cinquecento cooperative, bandiere rosse sui silos. Il ministro dell’Agricoltura vuole restituirne una parte. Sui muri lo chiamano assassino, e non ha ucciso nessuno.|000
-Restituire una parte ai proprietari|0|ur+7 gp+.06|agr-1 imp+5 lav-5|La guardia a cavallo accompagna i proprietari ai cancelli. Il ministro dorme in case diverse per un anno.
-Le cooperative restano|0|gp-.04 cost+.05|agr+3 lav+4 imp-5|Raccolti incerti e assemblee puntuali. Bruxelles, che si vorrebbe raggiungere, alza un sopracciglio.
-Terre ai piccoli contadini|3|t.2x6 gp+.03|agr+5 rur+2 lav-1 imp-1|Poderi da trenta ettari, dove ne servono trecento. Ma sono i loro.
@1978|1|eco|La prima visita del Fondo|Le riserve coprono tre settimane di importazioni. A Washington prestano i soldi, in cambio vogliono una moneta più debole e meno spesa.|000
-Firmare|-2|shock+2 dem-.6 prem-40 gp+.08|imp+4 lav-4 pen-2|Lo scudo perde un quinto. I conti con l’estero, in due anni, tornano in pari.
-Vendere un po’ dell’oro del dittatore|1|prem-10 t.2x4|cet+1 imp-1|Ottocento tonnellate, accumulate un avaro alla volta. Se ne vende poco, in silenzio.
-Rifiutare|-3|prem+70 shock+3 dem-.8|lav+2 imp-5 cet-3|Mancano la carne, il merluzzo e la benzina. Il merluzzo non ve lo perdonano.
@1980|3|gov|L’aereo di Camarate|Tre giorni prima delle presidenziali un piccolo aereo cade sulle case appena dopo il decollo da Lisbona. A bordo c’erano il ministro della Difesa e uno dei politici più amati del Paese. Incidente, dicono i periti. Metà del Paese non ci crede.|111
-Un’inchiesta aperta a tutte le piste|4|pul+.08|cet+3 stu+2 rur+1|Dieci commissioni parlamentari in trent’anni. Le ultime diranno: bomba. Nessuno verrà mai processato.
-Incidente, e si chiude|-3|pul-.06 ur+3|cet-3 rur-3|Il fascicolo è sottile. I dubbi no.
-Funerali di Stato, e silenzio|1|ur-2|cet+2 pen+2|Centinaia di migliaia di persone sotto la pioggia. Le domande arrivano il giorno dopo.
@1982|2|gov|I capitani tornano in caserma|Un Consiglio della Rivoluzione, composto di soli militari, può ancora bocciare le leggi del Parlamento. Otto anni dopo i garofani è ora di dirgli grazie.|000
-Scioglierlo e creare una Corte costituzionale|6|mi-5 pul+.04|cet+4 imp+3 stu+2 lav-1|Una medaglia e una pensione a ciascuno. Le leggi, da domani, le bocciano i giudici.
-Tenerlo ancora qualche anno|-2|mi+4 eu-4|lav+2 cet-3 imp-2|I capitani restano a guardia. Da Bruxelles chiedono, con molta cortesia, di che cosa.
-Scioglierlo con un referendum|2|ur+2|stu+3 cet+2|La Costituzione non prevede referendum: per toglierle una cosa bisognerebbe prima aggiungerne un’altra. Si finisce col votare in Aula.
@1983|2|eco|Il Fondo torna|In dodici mesi il debito estero è diventato più grande di quello di Paesi tre volte più ricchi. I due partiti maggiori potrebbero governare insieme e firmare insieme.|000
-Firmare, tutto e in fretta|-5|cost-.45 shock+2.5 dem-1.4 prem-70 gp+.14 ur+7|imp+3 lav-7 pen-4|Stipendi pagati con mesi di ritardo, bandiere nere a Setúbal. In due anni i conti sono a posto e i governanti no.
-Firmare, ma salvando i salari più bassi|-1|cost-.25 shock+1.5 dem-.8 prem-45 gp+.06|lav-2 pre+3 imp+1|Il Fondo accetta, allungando la lista altrove.
-Fare da soli|-3|dem-1.1 prem+60 shock+3|imp-5 lav-2 cet-4|Si razionano i dollari. Le fabbriche si fermano per mancanza di viti.
@1986|3|eco|I primi soldi dell’Europa|I fondi arrivano davvero: ogni giorno un milione di contos. Bisogna decidere in fretta dove metterli, perché chi non spende li restituisce.|011
-Scuole e formazione|5|gp+.16 t.1x8|stu+4 gio+4 lav+2|Un terzo della gente non ha finito le elementari. Si aprono corsi ovunque, alcuni perfino con degli allievi.
-Autostrade|5|gp+.1 dem+.6|imp+5 rur+2 cet+3|Lisbona e Porto a due ore e mezza. I paesi in mezzo restano in mezzo.
-Un po’ a tutti, con pochi controlli|1|dem+.5 pul-.12|agr+4 imp+3 cet-2|Nell’Alentejo compaiono fuoristrada nuovi, intestati a corsi per la potatura degli ulivi.
@1988|2|soc|Il fuoco al Chiado|All’alba brucia il quartiere dei caffè e dei grandi magazzini, nel cuore di Lisbona. Le autobotti non passano: nella via pedonale qualcuno aveva costruito dei gradini.|000
-Ricostruire com’era, con un grande architetto|5|t.12x12|cet+4 stu+3|Le stesse facciate, cortili nuovi dietro. Ci vogliono dieci anni e nessuno, dopo, si accorge della differenza: era il progetto.
-Uffici e centri commerciali|0|gp+.02|imp+4 cet-3 stu-2|Vetro e ascensori panoramici. I caffè storici sopravvivono in fotografia.
-Lasciar fare ai proprietari|-3||cet-3 imp+1|Per anni, dalle finestre senza vetri, si vede il cielo.
@1989|2|eco|Rivendere le nazionalizzazioni|Nel 1975 lo Stato si prese in una notte banche, assicurazioni, birra e cemento. Con due terzi dei voti si può scrivere nella Costituzione che si torna indietro.|210
-Vendere tutto, un po’ alla volta|1|t-.7x16 gp+.16|imp+7 cet+3 lav-5|Le vecchie famiglie ricomprano le loro banche, a rate, spesso con i soldi delle banche.
-Vendere, ma a tanti piccoli azionisti|3|t-.45x16 gp+.1|cet+5 imp+3 lav-2|Code agli sportelli per diventare padroni di un centesimo di banca.
-Tenere in mano pubblica le più grandi|1|gp-.02|lav+4 imp-4 dip+2|La birra si vende. La banca più grande resta di tutti, cioè dei ministri.
@1991|3|est|Il cimitero di Dili|A Timor, l’ex colonia che l’Indonesia ha invaso nel 1975, i soldati hanno sparato su un corteo funebre. Un giornalista ha seppellito la videocassetta tra le tombe e poi è tornato a prenderla.|001
-Portare Timor davanti al mondo|6|us-3 eu+2|stu+5 cet+4 gio+3|Per otto anni lo ripetete in ogni riunione, a colleghi che guardano l’orologio. L’ottavo anno si accorgono che avevate ragione.
-Protestare e basta|-1||stu-3 cet-1|La nota è dura. L’Indonesia compra molti aerei, e chi glieli vende non l’ha letta.
-Un viaggio di pace, con una nave di studenti|3|ur-1|stu+6 gio+4|La nave arriva fino alle fregate indonesiane, lancia fiori in mare e torna indietro.
@1994|2|eco|Clacson sul ponte|Il pedaggio sul ponte di Lisbona è aumentato della metà. I camionisti hanno bloccato tutto: migliaia di persone in fila suonano il clacson, e ridono.|021
-Annullare l’aumento|3|cost+.04 ur-8|lav+4 cet+3 imp-1|Il ponte si riapre al tramonto. In dieci anni di governi mai un clacson aveva vinto.
-Mandare la polizia|-7|ur+12 ch-.15|lav-5 stu-5 gio-4 rur+1|Una carica, un ragazzo ferito alla schiena, le immagini ovunque. È il giorno in cui un governo comincia a finire.
-Sconti ai pendolari|1|cost+.02 ur-3|lav+2 cet+1|Un tesserino da dodici viaggi. I clacson si stancano prima dei calcoli.
@1998|1|soc|Il referendum della domenica di sole|Il Parlamento aveva già votato la libertà di abortire entro dieci settimane. Poi i due leader si sono accordati: decidano i cittadini.|001
-In campagna per il Sì|2||stu+5 gio+4 pen-3|.
-In campagna per il No|-1||pen+4 agr+3 stu-5|.
-Restare fuori|0||cet-1|.
@1999|2|est|Timor vota|Dopo ventiquattro anni l’Indonesia ha permesso un referendum: quattro su cinque vogliono l’indipendenza. Le milizie bruciano Dili casa per casa. Qui la gente si tiene per mano lungo dieci chilometri, vestita di bianco.|000
-Premere finché non partono i caschi blu|8|us+2 eu+2 cost+.02|cet+6 stu+6 gio+4|Telefonate a ogni capitale, tutte le notti. Il 20 settembre i primi soldati sbarcano. È la cosa più giusta fatta da questo Paese in un secolo, e lo sanno tutti.
-Aspettare il Consiglio di sicurezza|-3||cet-3 stu-5|Aspettano anche le milizie, ma facendo qualcosa.
-Mandare una nostra nave|4|cost+.05 mi+5|cet+4 rur+3|La fregata impiega sei settimane. Quando arriva, sul molo c’è una banda.
@2001|0|scan|Il ponte di Entre-os-Rios|Un ponte di centoquattordici anni è crollato nel Douro in piena. C’era sopra un pullman che tornava dai mandorli in fiore: cinquantanove morti. I sub avevano segnalato i piloni consumati.|000
-Il ministro si dimette la notte stessa|4|t.1x6 ch+.05|cet+4 rur+2|«La colpa non può morire da sola», dice, e se ne va. Non succede quasi mai.
-Un’inchiesta tecnica|-2|t.05x4|rur-4 cet-2|Colpa della sabbia scavata dal fiume. Nessun colpevole, solo sabbia.
-Controllare tutti i ponti del Paese|3|t.2x8|cet+3 rur+3|Se ne chiudono dodici in un mese. Le deviazioni sono lunghissime e nessuno si lamenta.
@2001|2|soc|Curare, non arrestare|Centomila eroinomani su dieci milioni di abitanti: la percentuale più alta d’Europa. Un gruppo di medici propone di togliere il reato a chi consuma e spendere in cure i soldi delle celle.|002
-Provarci|3|cost+.03 gp+.02|stu+4 cet+2 pen-1|Non arriva nessun turista della droga. In dieci anni i morti crollano e i ministri di mezzo mondo vengono a chiedere come si fa.
-Più cure, ma resta reato|0|cost+.03|cet+1|I centri aprono. Chi dovrebbe entrarci ha paura della divisa all’angolo.
-Più polizia|-2|cost+.04|rur+3 pen+3 stu-4|Le carceri si riempiono di gente malata, che esce più malata.
@2003|2|soc|L’estate che non finiva di bruciare|Quarantasette gradi e quattrocentomila ettari in fumo, un ventesimo del Paese. Boschi di eucalipti piantati per la carta, e villaggi dove il più giovane ha settant’anni.|001
-Meno eucalipti, più guardie|4|cost+.05 gp+.01|rur+3 agr+2 imp-3 stu+3|Le cartiere protestano. Le querce crescono piano, com’è loro abitudine.
-Più aerei antincendio|1|t.12x6|rur+2 cet+1|Belli da vedere. Il fuoco si ferma quando gira il vento.
-Aiuti alle famiglie e nient’altro|-3|t.15x3|rur-1 stu-3|Arrivano a Natale. Il bosco ricomincia a crescere, uguale, da solo.
@2007|0|soc|Nove anni dopo, la stessa domanda|Il primo referendum lo aveva deciso il sole: tutti al mare e il No avanti di un punto. Adesso è febbraio, e piove.|001
-In campagna per il Sì|3||stu+5 gio+4 pen-2|.
-In campagna per il No|-2||pen+4 agr+2 stu-5|.
-Libertà di coscienza|0||cet+1|.
@2010|0|eco|Piani con un numero|I tassi salgono ogni settimana. Il primo piano di tagli è già pronto, il secondo è in bozza. In corridoio si parla di un terzo e di un quarto.|100
-Tagliare adesso, tanto e una volta|-7|cost-.5 dem-.8 prem-70 ur+5|dip-6 pen-4 imp+2|Fa male tutto insieme. I mercati, per una settimana, guardano altrove.
-Un piano alla volta|-3|cost-.2 dem-.3 prem+10|cet-2 dip-2|Ogni piano è l’ultimo. Lo dite quattro volte.
-Investire per crescere|2|cost+.15 dem+.6 prem+80|lav+3 imp+1|Un treno veloce sulla carta e un aeroporto nuovo in un plastico. I creditori chiedono di vedere il plastico.`,X);
/* i due referendum sull'aborto: 50,9% di No nel 1998, 59,2% di Sì nel 2007; il risultato vale solo con più di metà dei votanti, ma pesa */
const rif=(b,k)=>()=>{const g=S.gov&&S.gov.pm===S.me?1:.5,y=clamp(b+k*g*(computeShares().nat[S.gov.pm]||0)+gauss()*.02,.3,.72),si=y>.5;logm('Referendum sull’aborto: Sì '+pct(y)+', No '+pct(1-y)+'.');if(k)ch(S.gov.pm,(k>0)===si?.1:-.12);
 if(si){satG({stu:3,gio:3,pen:-1});if(S.saga)S.saga.ivg=1;return 'Vince il Sì con il '+pct(y)+'. Ha votato meno della metà degli elettori: per legge non sarebbe obbligatorio obbedire, per buon senso sì.'}return 'Vince il No con il '+pct(1-y)+'. Due su tre sono rimasti a casa, o in spiaggia. Le cliniche di Badajoz, appena oltre confine, ringraziano.'};
X['sgpt19981:0']=rif(.491,.12);X['sgpt19981:1']=rif(.491,-.12);X['sgpt19981:2']=rif(.491,0);
X['sgpt20070:0']=rif(.592,.1);X['sgpt20070:1']=rif(.592,-.16);X['sgpt20070:2']=rif(.592,0);
EV.forEach(e=>{if(e.id==='sgpt20070')e.se=()=>!(S.saga&&S.saga.ivg);if(e.id==='sgpt19863')e.se=()=>!!intlIn('eu');if(e.id==='sgpt19781'||e.id==='sgpt19832')e.se=()=>!isEuro()});
A.add('PT',{nome:'Portogallo',da:1976,solo:1,
 cap:[['PT1976',-199],['PT2011',-58],['PT2015',-41],['PT',0]],euro:1999,
 chi:{'PT2011:LM':'CDS'},nom:{'PT2011:LM':{name:'Partido Popular Cristão',color:'#2a5fb0'}},veti:{CDS:['CD','BR','UPO'],UPO:['CDS','AS']},
 gov0:{PP:.02},monB:MON135.ERA.PT1976,
 /* k = quanto valeva allora un euro di oggi, in escudos; PIL in miliardi di escudos */
 mon:[[-199,{k:7.6,gdp:500}],[A.Q(1980),{k:15,gdp:1500}],[A.Q(1985),{k:40,gdp:4100}],[A.Q(1991),{k:80,gdp:12000}],[A.Q(1996),{k:105,gdp:18500}],[A.Q(2001),{k:125,gdp:27000}],[0,{k:200.482,gdp:60000}]],
 econ:[[1980,{gpot:3.6,ustar:7.5,pit:15,rn:15}],[1984,{gpot:2,ustar:8.6,pit:19,rn:20}],[1989,{gpot:4.2,ustar:5.5,pit:9,rn:13}],[1995,{gpot:3,ustar:6.8,pit:3.5,rn:7}],[2000,{gpot:2.4,ustar:4.8,pit:2.8,rn:3}],[2006,{gpot:1,ustar:7.8,pit:2.5,rn:2.5}]],
 camere:[[1979,3,'PT1976#250'],[1991,2,'PT2011']],
 voti:[[1976,1,{PP:36.6,AS:25.5,CDS:16.8,CD:15.1,UPO:1.8}],[1979,3,{AS:30.5,CDS:14.4,PP:28.1,CD:19.3,UPO:2.2}],[1980,3,{AS:33,CDS:14.4,PP:28.5,CD:17.2,UPO:1.4}],[1983,1,{PP:37.1,AS:28,CD:18.6,CDS:12.9,UPO:.5}],
 [1985,3,{AS:30.6,PP:21.3,PRD:18.4,CD:15.9,CDS:10.2,UPO:1.3}],[1987,2,{AS:51.3,PP:22.7,CD:12.4,PRD:5,CDS:4.5,UPO:.9}],[1991,3,{AS:51.6,PP:29.7,CD:9,CDS:4.5,PRD:.6,UPO:.6}],[1995,3,{PP:44.6,AS:34.8,CDS:9.2,CD:8.7,UPO:.6}],
 [1999,3,{PP:45,AS:33,CD:9.2,CDS:8.5,BR:2.5,UPO:2.5}],[2002,0,{AS:41,PP:38.5,CDS:8.9,CD:7.1,BR:2.8}],[2005,0,{PP:46.4,AS:29.7,CD:7.8,CDS:7.5,BR:6.5}],[2009,2,{PP:37.7,AS:30,CDS:10.8,BR:10.1,CD:8.1}],
 [2011,1,{AS:40.3,PP:29.2,CDS:12.2,CD:8.2,BR:5.4,PN:1.1}],[2015,3,{AS:32.5,CDS:7.5,PP:33.5,BR:10.6,CD:8.6,PN:1.4,FV:.8,MA:.3}],[2019,3,{PP:38,AS:29,BR:9.9,CD:6.6,CDS:4.4,PN:3.5,CH:1.4,LM:1.4,FV:1.1,MA:.2}],
 [2022,0,{PP:42.5,AS:30,CH:7.4,LM:5,BR:4.5,CD:4.4,CDS:1.6,PN:1.6,FV:1.3,MA:.2}],[2024,0,{AS:29.8,PP:28.9,CH:18.7,LM:5.1,BR:4.5,CD:3.3,FV:3.3,PN:2,CDS:1.5,MA:.3}],[2025,1,{AS:32.7,PP:23.5,CH:23.4,LM:5.5,FV:4.2,CD:3,BR:2,PN:1.4,MA:.3}],[2026,0,{AS:27,PP:26,CH:25,LM:7,FV:4.6,PN:2,CD:2,BR:1.5,MA:.7}]],
 spinta:{CD:()=>.8+(S.unrest||0)*.006+Math.max(0,E().u-7)*.02,CH:()=>.75+(S.unrest||0)*.007+Math.max(0,50-approval())*.01,PRD:()=>.8+Math.max(0,50-approval())*.02},
 debito:[[1980,35],[1985,57],[1988,56],[1991,55],[1995,60],[2000,54],[2005,72],[2008,75],[2010,100],[2014,133],[2019,117],[2020,134],[2025,92]],
 volti:[[1980,3,'AS','Francisco Pinto Bandeira'],[1983,0,'CDS','Francisco Lucas Pinho'],[1985,1,'AS','Aníbal Cavaleiro'],[1985,3,'CDS','Adriano Moreirinha'],[1986,2,'PP','Vítor Constantino'],[1988,0,'CDS','Diogo Freitas Amarante'],[1989,0,'PP','Jorge Sampedro'],[1992,0,'PP','António Guterra'],[1992,3,'CD','Carlos Carvalhal'],[1995,0,'AS','Fernando Nogueirão'],[1996,0,'AS','Marcelo Rebelino'],[1998,1,'CDS','Paulo Portela'],[1999,1,'AS','José Manuel Durães'],[2002,0,'PP','Eduardo Ferrão'],[2004,2,'AS','Pedro Santarém Lopes'],[2004,2,'PP','José Sócrates Ferraz'],[2004,3,'CD','Jerónimo Sequeira'],[2005,1,'AS','Luís Marques Mendonça'],[2008,1,'AS','Manuela Ferreira Leitão'],[2010,0,'AS','Pedro Passos Lima'],[2011,2,'PP','António José Segurado'],[2012,3,'BR','Catarina Macedo'],[2014,2,'PP','António Cardoso'],[2016,0,'CDS','Assunção Cristal'],[2018,0,'AS','Rui Riba'],[2020,0,'CDS','Francisco Rodrigues Salgado'],[2022,1,'CDS','Nuno Melgaço'],[2022,2,'AS','Luís Martins'],[2022,3,'CD','Paulo Ramos'],[2023,1,'BR','Mariana Morgado'],[2024,0,'PP','Pedro Nuno Saraiva'],[2025,2,'PP','Rui Carvalho']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga del Portogallo','I deputati sono 263 nel 1976, 250 dal 1979 e 230 dal 1991. Nel 1979 il centrodestra può presentarsi con una lista comune. Il partito degli onesti nasce nel 1985 se il governo è debole o i socialisti sono al potere. Nel 2015 comunisti e radicali si avvicinano ai socialisti solo se insieme hanno la maggioranza. L’ingresso in Europa è del 1986: con conti troppo in rosso si aspetta.']]});
})();
