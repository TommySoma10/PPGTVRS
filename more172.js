/* ===== v168: la storia lunga dell'Italia, 1948–oggi =====
   Risultati della Camera e date di nascita, scissione e scioglimento dei partiti controllati su Wikipedia (en, it) il 25/12/2026.
   Nomi e volti di fantasia; quelli veri stanno nell'Excel (scenario «ITLUNGA» e capitoli). PIL e prezzi tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>A.quota(L(k)),ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const insieme=(a,b)=>{const x=L(a),y=L(b);return !!(x&&y&&(S.coal.some(c=>c.includes(x)&&c.includes(y))||ingov(a)===ingov(b)))};
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100),mal=()=>Math.max(A.gov('UCD'),A.gov('PSU')*1.3)-(S.saga.pul||0);
const hit=(k,m)=>{const p=L(k);if(p)A.metti(p,A.quota(p)*m)};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('fronte',1948,3,'scinde','Il Fronte si scioglie','Dopo la sconfitta di aprile socialisti e comunisti tornano ognuno a casa sua: {PSU} avrà di nuovo una sua lista e un suo simbolo.',{p:'FL',n:'PSU',da:{FL:.36},o:{name:'Partito Socialista Unitario',leader:'Pietro Nardini',fam:'Socialisti',color:'#e05a2b',pos:[-7,-1,1]},se:()=>!capo('FL'),non:'Chi vince resta insieme: comunisti e socialisti governano e il Fronte non si scioglie.',fino:12,altro:()=>{const p=L('FL');if(p){S.saga.al[p]='PCL';(S.saga.so=S.saga.so||{})[p]=['PSU']}},f:()=>{const p=L('FL');if(p){S.saga.al[p]='PCL';S.P[p].ab='PCL';if(p!==S.me)Object.assign(S.P[p],{name:'Partito Comunista dei Lavoratori',fam:'Comunisti'});else{S.P[p].name='Partito Comunista dei Lavoratori';S.P[p].fam='Comunisti'}}}}),
 f('uq',1949,1,'muore','L’Uomo Comune torna a casa','La protesta contro tutti i partiti è durata tre anni. Il giornale chiude, i deputati cercano un posto altrove.',{p:'UQ',verso:{MSI:.35,PNM:.3,BN:.15,UCD:.2},piano:1}),
 f('liberali',1949,2,'cambia','I liberali da soli','Finito il Blocco, i liberali riprendono il nome di prima della dittatura.',{p:'BN',n:'PLN',ref:'IT1976:PLN',capo:0,piano:1}),
 f('sdi',1952,0,'cambia','I socialdemocratici si riuniscono','Due piccoli partiti usciti dal socialismo si mettono insieme sotto un nome solo.',{p:'US',n:'SDI',ref:'IT1976:SDI',capo:0,piano:1}),
 f('corona',1954,1,'scinde','L’armatore rompe con i monarchici','A Napoli distribuisce pacchi di pasta e una scarpa prima del voto, l’altra dopo. Adesso si fa un partito suo.',{p:'PNM',n:'PMP',da:{PNM:.5},o:{name:'Corona e Popolo',leader:'Gennaro Marittimi',fam:'Monarchici popolari',color:'#4b6cc4',pos:[2,7,3]},piano:1}),
 f('truffa54',1954,2,'colpo','Il premio di maggioranza è abolito','Un anno di polemiche e la legge del premio torna nel cassetto: si vota di nuovo con il proporzionale.',{se:()=>S.elaw==='pr53',non:'',piano:1,f:()=>{S.elaw='prpur'}}),
 f('radicali',1955,3,'nasce','Nasce un piccolo partito di professori','Liberali di sinistra delusi si riuniscono attorno a un settimanale. Pochi voti, molte idee: divorzio, scuola laica, lotta ai monopoli.',{n:'MR',ref:'IT1976:MR',o:{leader:'Leopoldo Piccini'},da:{PLN:.12},v:.4,piano:1}),
 f('monarchici',1959,1,'fonde','I monarchici si riuniscono','Cinque anni di carte bollate e nessuno dei due ha riportato il re. Tanto vale perdere insieme.',{a:'PNM',b:'PMP',n:'PNM',o:{name:'Unità Monarchica Italiana',sg:'PDIUM',leader:'Achille Laurenzi',fam:'Monarchici',color:'#1f3f8f',pos:[3,7,3]},piano:1}),
 f('psiup',1964,0,'scinde','I socialisti si spaccano sul governo','Venticinque deputati socialisti non votano la fiducia al governo con i cattolici. «Non siamo nati per fare i ministri», dicono, e se ne vanno.',{p:'PSU',n:'UP',da:{PSU:.29},o:{name:'Socialisti di Unità Proletaria',leader:'Tullio Vecchini',fam:'Socialisti di sinistra',color:'#a3182b',pos:[-9,-3,3]},se:()=>ingov('PSU'),non:'I socialisti sono rimasti all’opposizione: la loro sinistra non ha motivo di andarsene.',fino:20,casa:1}),
 f('unif',1966,3,'fonde','Due partiti socialisti tornano uno','Diciannove anni dopo essersi divisi, socialisti e socialdemocratici si abbracciano sul palco di un palasport.',{a:'PSU',b:'SDI',n:'PSU',se:()=>insieme('PSU','SDI'),non:'Uno sta al governo e l’altro no: l’abbraccio tra i due partiti socialisti è rimandato a data da destinarsi.',fino:8,tieni:.8}),
 f('sdi69',1969,2,'scinde','L’unità socialista è durata tre anni','Il voto è andato male e le due anime non si parlano più. I socialdemocratici riprendono la porta e il simbolo.',{p:'PSU',n:'SDI',da:{PSU:.34},ref:'IT1976:SDI',o:{leader:'Mauro Tanassini'},se:()=>S.saga.f.unif===1,non:''}),
 f('corona72',1972,2,'muore','Gli ultimi monarchici','Ventisei anni dopo il referendum il partito del re chiude. Quasi tutti passano alla destra nazionale.',{p:'PNM',verso:{MSI:.75,PLN:.1,UCD:.15},piano:1}),
 f('up72',1972,3,'muore','La sinistra socialista si scioglie','Meno del due per cento e nessun seggio. Il congresso vota di entrare tra i comunisti; una minoranza non ci sta.',{p:'UP',verso:{PCL:.75,PSU:.2},piano:1}),
 f('sp',1975,1,'nasce','A sinistra dei comunisti','I gruppi nati nelle università e nelle fabbriche dopo il Sessantotto si presentano insieme alle elezioni.',{n:'SP',ref:'IT1976:SP',da:{PCL:.03,PSU:.02},v:1.2,piano:1}),
 f('verdi',1986,3,'nasce','Il sole che ride','Dopo la nube di Černobyl’ le liste verdi delle città diventano un movimento nazionale.',{n:'VER',ref:'IT1992:VER',da:{PCL:.03,SP:.35,MR:.2,PSU:.03},v:2,casa:1}),
 f('lega',1989,3,'nasce','Le leghe del Nord si uniscono','Veneti, lombardi e piemontesi con un’idea in testa: le tasse del Nord restino al Nord. Il simbolo è un guerriero con la spada.',{n:'LN',ref:'IT1992:LN',da:{UCD:.07,PCL:.03,PSU:.05,SDI:.1},v:3.5,casa:1,se:()=>S.const.terr!=='fed'&&(E().debt>65||(S.unrest||0)>22||approval()<42),non:'Con i conti in ordine e regioni che contano, la protesta del Nord non diventa un partito.',fino:16}),
 f('svolta',1991,0,'cambia','I comunisti cambiano nome','È caduto il Muro e a febbraio, a Rimini, il più grande partito comunista dell’Occidente deve decidere se chiamarsi ancora così.',{p:'PCL',n:'PSD',ref:'IT1992:PSD',si:'Cambiare: quercia, non falce',no2:'Restare comunisti',perd:.72,f:()=>0}),
 f('rifond',1991,3,'nasce','Chi non ha cambiato nome','Un pezzo della vecchia guardia tiene falce, martello e canzoni, e fonda un altro partito.',{n:'RP',ref:'IT1992:RP',da:{PSD:.24,SP:.7},se:()=>S.saga.f.svolta===1,non:'Il partito comunista si chiama ancora così: non c’è niente da rifondare.',fino:4,casa:1}),
 f('rete',1991,0,'nasce','Una rete contro la mafia','Un sindaco siciliano lascia i cattolici e dice in televisione i nomi che nessuno dice.',{n:'RET',ref:'IT1992:RET',da:{UCD:.03,PCL:.03,PSD:.03},v:1.2,piano:1}),
 f('dp91',1991,2,'muore','La nuova sinistra non è più nuova','Vent’anni di assemblee, e adesso il partito si scioglie dentro quello di chi è rimasto comunista.',{p:'SP',verso:{RP:.8},se:()=>!!L('RP'),non:'',piano:1}),
 f('mazzette',1992,3,'colpo','Le mazzette','A febbraio un dirigente socialista è stato arrestato con sette milioni in tasca. Ha parlato. Adesso parlano tutti: appalti, percentuali, conti in Svizzera. {UCD} e {PSU} perdono un pezzo al giorno.',{se:()=>mal()>.5,non:'Un arresto a Milano, qualche titolo, poi basta. Chi ha governato non ha governato da solo troppo a lungo, o ha fatto pulizia per tempo: il sistema dei partiti regge.',fino:6,
   f:()=>{S.saga.tg=1;[['UCD',.62],['PSU',.42],['SDI',.4],['PLN',.55],['PRI',.65]].forEach(([k,m])=>{const p=L(k);if(!p)return;const d=p===S.me?1-(1-m)*(.45+A.gov(k)*.6):m;hit(k,d);S.P[p].ch=clamp(S.P[p].ch-1,0,10)});U(12);satAll(-4)}}),
 f('forza',1994,0,'nasce','Il Cavaliere scende in campo','Nove minuti di videocassetta, una libreria finta alle spalle e un partito nato in tre mesi negli uffici di un’azienda. «L’Italia è il Paese che amo.»',{n:'MA',ref:'IT1994:MA',da:{UCD:.3,PSU:.35,PLN:.6,LN:.1,SDI:.4,MSI:.05},v:17,mp:0,casa:1,se:()=>S.saga.tg===1,non:'I vecchi partiti sono ancora in piedi: al centro non c’è un vuoto da riempire, e chi vende pubblicità continua a vendere pubblicità.',fino:3}),
 f('popolari',1994,0,'cambia','Finisce il partito dei cattolici','Dopo cinquant’anni di governi la vecchia insegna non si può più mostrare. Si torna al nome del 1919.',{p:'UCD',n:'PPC',ref:'IT1994:PPC',se:()=>S.saga.tg===1,non:'I cattolici restano uniti sotto lo scudo di sempre: gli scandali non li hanno travolti.',fino:3,si:'Tornare al nome antico',no2:'Tenere lo scudo',perd:.8}),
 f('ccd',1994,0,'nasce','I cattolici di destra se ne vanno','Con la sinistra mai, dicono. E chiedono un passaggio ai nuovi arrivati.',{n:'CC',ref:'IT1994:CC',da:{PPC:.16,UCD:.16},se:()=>S.saga.f.popolari===1,non:'',fino:3,piano:1}),
 f('patto',1994,0,'nasce','Il patto dei referendari','Quello che ha vinto il referendum sulle preferenze prova a vincere le elezioni.',{n:'PR',ref:'IT1994:PR',da:{UCD:.12,PPC:.12,PRI:.35},v:3.5,se:()=>S.saga.tg===1,non:'',fino:3,piano:1}),
 f('an',1994,0,'cambia','La destra in doppiopetto','Il partito che nessuno invitava ora può andare al governo, se cambia vestito. Il nome nuovo è pronto; la fiamma resta, piccola, in fondo al simbolo.',{p:'MSI',n:'AT',ref:'IT1994:AT',se:()=>S.saga.tg===1||q('MSI')>.1,non:'La destra nazionale resta fuori dalla porta: nessuno le offre un’alleanza e nessuno le chiede di cambiare.',fino:24,si:'Cambiare nome e tagliare con il passato',no2:'Tenere la fiamma com’è',guad:1.35,perd:.95}),
 f('liberali94',1994,1,'muore','Centosettant’anni di liberali','Il partito di chi ha fatto l’Italia non arriva all’uno per cento. Si chiude con un brindisi.',{p:'PLN',verso:{MA:.7,PR:.15},se:()=>S.saga.tg===1,non:'I liberali resistono, piccoli come sempre.',fino:4}),
 f('psi94',1994,1,'cambia','Quel che resta dei socialisti','Il capo è in Tunisia, la sede ha i sigilli. Una trentina di persone prova a salvare la parola «socialista».',{p:'PSU',n:'SOC',ref:'IT1994:SOC',se:()=>S.saga.tg===1,non:'I socialisti sono ancora lì, con il garofano all’occhiello.',fino:4}),
 f('sdi98',1995,0,'muore','I socialdemocratici spengono la luce','Una scrivania, un telefono e molti ex ministri.',{p:'SDI',verso:{SOC:.4,MA:.4},se:()=>S.saga.tg===1,non:'',fino:4,piano:1}),
 f('patto96',1996,0,'muore','I referendari si dividono i mobili','Un pezzo a sinistra, un pezzo a destra. Il fondatore torna all’università.',{p:'PR',verso:{PPC:.4,MA:.3,PSD:.2},piano:1}),
 f('ds',1998,0,'cambia','Via anche la parola «partito»','Quel che era comunista, poi democratico della sinistra, toglie un altro pezzo dal nome e la falce dal simbolo.',{p:'PSD',n:'PSD',o:{name:'Democratici per la Sinistra',sg:'DS',leader:'Massimo Dallari',fam:'Socialdemocratici',color:'#c8102e',pos:[-3,-3,-5]},se:()=>S.saga.f.svolta===1,non:'',fino:3,piano:1}),
 f('idv',1998,1,'nasce','Il magistrato in politica','L’uomo degli arresti di Milano ha lasciato la toga. Ora chiede voti con la stessa voce con cui interrogava.',{n:'IDV',ref:'IT2008:IDV',v:2.2,se:()=>S.saga.tg===1,non:'Senza la grande inchiesta, il magistrato di Milano resta un magistrato.',fino:3,casa:1}),
 f('ci',1998,3,'scinde','Un voto fa cadere il governo','Per un voto solo il governo cade, e il partito che non l’ha votato si divide tra chi voleva salvarlo e chi no.',{p:'RP',n:'CI',da:{RP:.24},o:{name:'Comunisti per l’Italia',leader:'Armando Cosso',fam:'Comunisti di governo',color:'#9c1c1c',pos:[-8,-3,1]},se:()=>ingov('PSD')||ingov('RP'),non:'Senza un governo di sinistra da salvare, i comunisti non hanno niente su cui dividersi.',fino:8,piano:1}),
 f('daisy',2002,0,'cambia','Un fiore per il centro','Popolari, prodiani e ambientalisti moderati fanno un partito solo, con un fiore nel simbolo.',{p:'PPC',n:'PPC',o:{name:'Il Girasole Democratico',sg:'DL',leader:'Franco Rutolo',fam:'Centro cattolico e riformista',color:'#f0c419',pos:[-1,1,-5]},si:'Mettere il fiore',no2:'Tenere il nome antico',se:()=>S.saga.f.popolari===1,non:''}),
 f('rete99',1999,0,'muore','La rete si ritira','I sindaci della rete trovano posto nei partiti più grandi.',{p:'RET',verso:{PPC:.4,PSD:.3,IDV:.2},piano:1}),
 f('udc',2002,3,'cambia','I moderati si contano','Ex democristiani sparsi in tre sigle si rimettono insieme. Lo scudo, nel simbolo, è quello di una volta.',{p:'CC',n:'NM',ref:'IT2008:NM',piano:1}),
 f('storaci',2007,2,'scinde','La destra della destra','C’è chi pensa che togliere la fiamma sia stato un errore, e se ne va con la fiamma in mano.',{p:'AT',n:'PL',da:{AT:.17},ref:'IT2008:PL',casa:1}),
 f('soc07',2007,3,'muore','Gli ultimi socialisti','Un punto e mezzo diviso in tre sigle. Il nome più antico della sinistra italiana esce dalla scheda.',{p:'SOC',verso:{PSD:.4,MA:.35},piano:1}),
 f('pd',2007,3,'fonde','Ex comunisti ed ex democristiani, un partito solo','Tre milioni di persone in fila ai gazebo per scegliere il capo di un partito che ancora non c’è. Nel 1976 l’avrebbero chiamato compromesso storico.',{a:'PSD',b:'PPC',n:'PDP',ref:'IT2008:PDP',se:()=>S.saga.f.svolta===1&&(!L('PPC')||insieme('PSD','PPC')),non:'Le due famiglie della sinistra e del centro non stanno dalla stessa parte: ognuno tiene la sua tessera.',fino:16,tieni:.97}),
 f('pdl',2008,0,'fonde','Il predellino','In piazza, in piedi sul predellino di un’auto, il Cavaliere annuncia un partito unico della destra. Gli alleati lo scoprono dai telegiornali.',{a:'MA',b:'AT',n:'FP',ref:'IT2008:FP',se:()=>insieme('MA','AT'),non:'La destra nazionale non sta con il Cavaliere: niente partito unico.',fino:12,tieni:.97}),
 f('arco',2008,0,'fonde','L’arcobaleno','Comunisti e verdi mettono insieme quattro simboli in uno, dove non si legge più niente.',{a:'RP',b:'VER',n:'AVS',ref:'IT2008:AVS',tieni:.6,f:()=>{const c=L('CI'),a=L('AVS');if(c&&a&&c!==S.me)mergeParties(a,c,null,false)}}),
 f('civici',2009,3,'nasce','Il comico e la rete','Cominciò con un blog e un insulto gridato in cento piazze. Ora ha un simbolo, un notaio e nessuna sede.',{n:'MC',ref:'IT2013:MC',v:2.5,mp:0,casa:1,se:()=>approval()<52||E().u>7||S.saga.tg===1,non:'Il Paese va troppo bene perché un insulto diventi un partito: il comico torna a teatro.',fino:20}),
 f('azzurri',2013,0,'cambia','Si torna alla vecchia insegna','Il partito unico della destra non c’è più. Il Cavaliere rispolvera il nome degli inizi.',{p:'FP',n:'FP',ref:'IT2013:FP',capo:0,piano:1}),
 f('fdi',2012,3,'cambia','Tre fondatori in una sala d’hotel','A pochi giorni dal Natale chi non vuole i tecnici al governo esce dal partito unico e raccoglie la destra che c’era già. Il nome viene dall’inno.',{p:'PL',n:'PL',ref:'IT2013:PL',piano:1}),
 f('civica',2013,0,'nasce','Il professore si candida','Doveva solo rimettere a posto i conti. Poi ha preso in braccio un cagnolino in televisione, e i voti sono sembrati possibili.',{n:'CR',ref:'IT2013:CR',v:7.5,mp:0,da:{NM:.45},casa:1,se:()=>E().debt>95||(S.gov&&S.gov.pm==='TEC'),non:'Con i conti a posto nessuno chiama i professori, e i professori non fondano partiti.',fino:4}),
 f('riv',2013,0,'cambia','Rivoluzione, ma civica','Il partito del magistrato mette in lista un altro magistrato.',{p:'IDV',n:'RIV',ref:'IT2013:RIV',piano:1}),
 f('riv14',2014,1,'muore','Fine della rivoluzione','Due per cento, nessun eletto. Il candidato torna a fare il magistrato, poi l’avvocato, poi un altro partito.',{p:'RIV',verso:{MC:.4,AVS:.3},piano:1}),
 f('lega17',2017,3,'cambia','Sparisce la parola «Nord»','Il nuovo capo ha scoperto che gli arrabbiati stanno anche a Foggia. Dal simbolo spariscono il Nord e l’indipendenza della Padania.',{p:'LN',n:'LEGA',ref:'IT2018:LEGA',si:'Chiedere voti fino a Lampedusa',no2:'Restare il partito del Nord',guad:1.7,perd:1}),
 f('europa',2017,3,'cambia','Più Europa, controvento','Mentre tutti se la prendono con Bruxelles, i radicali mettono l’Europa nel nome.',{p:'MR',n:'PE',ref:'IT2018:PE',piano:1}),
 f('viva',2019,2,'scinde','Un’altra telefonata del rottamatore','Ha appena fatto nascere un governo con gli avversari di sempre. Il giorno dopo il giuramento telefona al premier: esco dal partito.',{p:'PDP',n:'IR',da:{PDP:.13},ref:'IT:IR',casa:1}),
 f('azione',2019,3,'cambia','Dai professori a un ministro solo','Il partito dei tecnici è ridotto a una sigla. La rileva un ex ministro che scrive molto, soprattutto la sera.',{p:'CR',n:'CR',ref:'IT2022:CR',piano:1}),
 f('generale',2026,0,'scinde','Il generale si mette in proprio','Un libro venduto a centinaia di migliaia di copie, un posto da vice, poi la rottura. Adesso ha il suo partito.',{p:'LEGA',n:'FN',da:{LEGA:.4},ref:'IT:FN',v:3,casa:1,fino:2})];
/* ---------- fatti d'epoca: gli anni che gli scenari non coprivano ---------- */
const X={};
const EV=A.leggi('sgit',`@1950|2|eco|Una cassa per il Mezzogiorno|Metà del Paese non ha fogne. Si propone un ente speciale, fuori dai ministeri, con mille miliardi da spendere in dieci anni tra acquedotti, strade e bonifiche.|200
-Un ente autonomo, con i tecnici al comando|5|t.35x16 gp+.12|agr+4 rur+3 pre+2 imp-1|Gli ingegneri lavorano quattordici ore al giorno. In qualche paese l’acqua esce dal rubinetto e la gente applaude il rubinetto.
-Soldi ai ministeri e ai deputati del posto|2|t.35x16 gp+.03 ch+.1|agr+2 dip+3 cet-2|Ogni collegio ha la sua strada. Alcune portano da qualche parte.
-Prima le fabbriche del Nord|-3|gp+.08|imp+4 agr-5 pre-3|I treni per Torino e Milano partono pieni. Tornano a Natale, con le valigie di cartone.
@1953|0|leg|Un premio a chi supera la metà|Il governo propone che la lista alleata oltre il cinquanta per cento prenda quasi due terzi dei seggi. L’opposizione la chiama legge truffa e in Senato volano i cassetti dei banchi.|200
-Approvarla, costi quel che costi|-5|ur+9 ch-.12|stu-4 lav-4 imp+2|Passa a notte fonda, tra senatori contusi. Alle prossime elezioni chi supera la metà dei voti con gli alleati prende il premio.
-Lasciar perdere|3|ur-3 ch+.02|lav+2 cet+1|Il testo finisce in un cassetto, uno di quelli ancora interi.
-Farla votare ai cittadini|1|ur+2|stu+3 cet+1|Un referendum sulla legge elettorale non si è mai visto. La maggioranza prende tempo, e il tempo prende la legge.
@1954|0|soc|La televisione è arrivata|Da gennaio si trasmette ogni sera. Un apparecchio costa sei mesi di stipendio e ci si ritrova in trenta davanti a quello del bar.|001
-Un canale di Stato che insegni a leggere|5|cost+.02|pre+4 agr+3 stu+2|Un maestro con il gesso in mano, alle sette di sera, insegna l’alfabeto a un milione di adulti.
-Che non dia fastidio a nessuno|-1|ch+.05|cet-1 stu-3 pen+2|Le ballerine portano calzamaglie nere e spesse. Il telegiornale apre con le inaugurazioni.
-Aprire subito ai privati|0|dem+.1|imp+4 cet+1 pre-1|Tre industriali chiedono la licenza lo stesso giorno. Uno vende dentifricio.
@1956|3|est|I carri a Budapest|Gli operai ungheresi hanno costruito barricate contro i carri sovietici. A Roma centouno intellettuali comunisti hanno firmato una lettera che il loro giornale non pubblica.|102
-Accogliere i profughi|4|t.04x6 us+4 ru-6|cet+3 stu+3|Quattromila ungheresi scendono dai treni con una coperta. Chi li ospita non chiede che tessera avessero.
-Una nota di condanna|1|us+2 ru-3|cet+1|La nota è ferma, chiara e viene archiviata lo stesso pomeriggio.
-Fuori i comunisti dagli uffici pubblici|-4|ur+6 us+5|lav-5 stu-3 imp+3|Si licenziano maestri e ferrovieri. Le liste le fanno in fretta, e si vede.
@1957|0|est|Sei firme in Campidoglio|Piove, e per la fretta alcuni fogli del trattato sono ancora bianchi. Sei Paesi abolirebbero i dazi tra loro nel giro di dodici anni.|200
-Firmare|5|gp+.2 us+4|imp+5 cet+3 agr+1|I frigoriferi italiani invadono la Germania. Nessuno, quel giorno di pioggia, se l’era immaginato.
-Firmare, ma proteggendo l’agricoltura|3|gp+.12|agr+5 imp+2 cet+1|Si ottiene una clausola sul grano e una sulle arance. Quella sulle arance la scrivono male.
-Restare fuori|-4|gp-.15|agr+3 imp-6 lav+1|Gli altri cinque firmano lo stesso. Al confine le code dei camion si allungano da una parte sola.
@1958|2|eco|Il miracolo|Le fabbriche assumono, le lambrette riempiono le strade, il lavoro si trova. In dieci anni nove milioni di persone cambieranno provincia. Servono case, treni, scuole.|011
-Case popolari per chi arriva|6|t.4x12 gp+.05|lav+5 pre+4 imp-1|Palazzi grigi in fondo al tram, con il bagno in casa. Per molti è il primo.
-Autostrade|4|t.4x12 gp+.14|imp+4 cet+3 rur-1|Settecentocinquantacinque chilometri in otto anni. Sotto si vedono paesi che non ci si ferma più a guardare.
-Lasciar fare a chi costruisce|-2|gp+.08 cost-.1|imp+5 pre-4 stu-2|Si costruisce ovunque, anche dove c’era un parco. Su chi ha dato i permessi non si indaga.
@1960|2|gov|Le magliette a strisce|A Genova, città della Resistenza, la destra nazionale ha convocato il suo congresso. I portuali hanno le magliette a strisce e i ganci in mano. In altre città la polizia ha già sparato.|021
-Vietare il congresso|3|ur-8|lav+4 stu+4 rur-3|Il teatro resta vuoto, la piazza si svuota cantando. La destra parla di resa.
-Difendere il congresso con la polizia|-7|ur+16 ch-.3|lav-7 stu-6 rur+3|Cinque morti a Reggio Emilia. Una canzone ne ricorderà i nomi più a lungo di qualsiasi inchiesta.
-Spostarlo in un’altra città|0|ur+3|cet+1 lav-1|Nessuna città lo vuole. Dopo tre rifiuti si rinuncia per stanchezza.
@1962|3|eco|La luce è di tutti?|Un terzo delle campagne è ancora al buio e milleduecento aziende elettriche fanno ognuna il suo prezzo. La sinistra chiede un ente unico di Stato.|002
-Nazionalizzare e indennizzare le aziende|4|cost+.1 gp+.06|lav+4 agr+5 imp-7 pre+3|Nasce l’ente nazionale. La lampadina arriva nelle cascine; i miliardi degli indennizzi, invece, prendono altre strade.
-Tariffe uguali per tutti, aziende private|2|gp+.03|agr+3 imp-2 cet+2|Un compromesso senza nemici, e quindi senza titoli di giornale.
-Lasciare le cose come stanno|-3|dem+.1|imp+5 agr-5 pre-2|La Borsa sale. Nelle valli si compra ancora petrolio per le lampade.
@1962|0|soc|Una scuola uguale fino a quattordici anni|A undici anni si decide chi farà il latino e chi il garzone. La proposta è una scuola media unica, obbligatoria e gratuita.|001
-Unica, e per tutti|6|cost+.12 gp+.1|pre+5 lav+5 stu+4 imp-1|Mancano diecimila aule e trentamila professori. Si comincia lo stesso, a turni, anche in corridoio.
-Unica, ma con il latino facoltativo|3|cost+.1 gp+.07|cet+3 lav+2 stu+1|Il latino resta, a richiesta. Lo chiederanno sempre meno.
-Lasciare l’avviamento al lavoro|-4|gp-.03|imp+2 pre-5 stu-4|A undici anni si impara un mestiere. Spesso quello del padre.
@1963|3|soc|L’onda sopra la diga|Una montagna è scivolata nel lago artificiale. L’onda ha scavalcato la diga e in quattro minuti ha cancellato Longarone. Quasi duemila morti. Una giornalista lo scriveva da anni, e l’avevano denunciata.|011
-Processo ai responsabili e case nuove|4|t.25x8 ch+.05|stu+3 cet+3 imp-3|Il processo si sposta lontano, all’Aquila. La sentenza arriva a quindici giorni dalla prescrizione.
-Risarcire in fretta, in silenzio|-4|t.2x4 ch-.1|cet-3 imp+2 stu-4|Ai sopravvissuti si fa firmare un foglio. Alcuni non sanno leggere che cosa firmano.
-Commissione d’inchiesta in Parlamento|2|t.15x6|stu+2 cet+2|Tre relazioni diverse per tre colori politici. I fatti, però, sono gli stessi in tutte e tre.
@1963|3|gov|La stanza dei bottoni|I socialisti hanno rotto con i comunisti da anni e chiedono di entrare al governo con i cattolici. Il Vaticano è freddo, Washington ha detto di sì, le banche spostano capitali in Svizzera.|002
-Socialisti al governo, con un programma|3|dem-.2 ur-3|lav+4 pre+3 stu+2 imp-5|Scuola, pensioni, elettricità: le riforme entrano nel programma. Il leader socialista si affaccia nella stanza dei bottoni e scopre che i bottoni non ci sono.
-Solo un appoggio in Parlamento|1||lav+1 imp-1|Votano le leggi una per una. È un fidanzamento con gli avvocati presenti.
-Mai con i socialisti|-1|ur+3|imp+4 cet+1 lav-3|Le borse festeggiano. I socialisti tornano a parlare con i comunisti.
@1966|3|soc|L’Arno in Santa Croce|Sei metri d’acqua, nafta e fango nel centro di Firenze. Un milione di libri sotto. Arrivano ragazzi da mezzo mondo, in autostop, a passarsi i volumi di mano in mano.|011
-Esercito e fondi speciali subito|4|t.3x4|cet+4 stu+2|I camion arrivano al terzo giorno. I ragazzi c’erano dal primo.
-Un corpo civile per le emergenze|3|cost+.03|stu+4 gio+3|L’idea viene a tutti quella settimana. Diventerà legge, ma tra ventisei anni e altri terremoti.
-Aspettare le stime dei danni|-5|ch-.12|cet-4 stu-3|Il sindaco chiede pane e stivali alla radio. Le stime arrivano a Natale.
@1968|1|soc|Le università occupate|A Roma studenti e polizia si sono scontrati sulla scalinata di Architettura. Chiedono esami diversi, professori diversi, un mondo diverso.|012
-Aprire l’università a tutti|2|cost+.12 ur-5 gp+.03|stu+6 gio+5 pre+3 pen-3|Chiunque abbia un diploma può iscriversi. Le aule si riempiono, i professori restano gli stessi.
-Trattare con le assemblee|0|ur-3|stu+3 cet-1 pen-2|La riunione comincia alle nove di sera. Alle quattro si vota se votare.
-Sgomberare|-3|ur+11|pen+4 rur+3 stu-8 gio-6|Le facoltà tornano in ordine. Il movimento si sposta davanti alle fabbriche, che è peggio.
@1969|3|soc|L’autunno caldo|Un milione e mezzo di metalmeccanici sciopera insieme: aumenti uguali per tutti, quaranta ore, assemblee in fabbrica.|012
-Dalla parte dei contratti|2|gp-.05 shock+.8 ur-7|lav+8 pre+3 imp-6|Quaranta ore e il sabato libero. Gli industriali firmano a Natale, con la penna del ministro.
-Uno Statuto dei lavoratori|5|ur-5 shock+.3|lav+7 stu+3 imp-4|«La Costituzione entra nelle fabbriche», si dice. Non si potrà più licenziare chi ha la tessera sbagliata.
-Dalla parte delle imprese|-6|ur+13 gp+.04|imp+6 lav-8 stu-4|Le fabbriche si fermano a singhiozzo per un anno. La paga la decide chi resiste di più.
@1969|3|sic|La banca di piazza Fontana|Venerdì pomeriggio, una bomba sotto il tavolo di una banca affollata di agricoltori: diciassette morti. Si arrestano gli anarchici. Uno cade dalla finestra della questura.|012
-Indagare in ogni direzione, servizi compresi|2|ur+3|stu+5 cet+2 rur-3|Si scopre che qualcuno, dentro lo Stato, sapeva. I processi dureranno trentasei anni.
-La pista anarchica|-3|ur+9|rur+4 pen+2 stu-7|I colpevoli erano già sui giornali della sera. Non erano loro.
-Leggi speciali|-1|ur+6 cost+.03|rur+4 cet+1 stu-5|Fermo di polizia e perquisizioni. La stagione delle bombe, però, è appena cominciata.
@1970|1|gov|Quindici Regioni sulla carta|La Costituzione le prevede da ventidue anni. Il Centro teme una fascia rossa da Bologna a Perugia; i sindaci chiedono di decidere da soli.|012
-Farle nascere, con poteri veri|4|cost+.08 ur-3|cet+3 rur+2 dip+3|A giugno si vota. Tre Regioni diventano subito rosse, e gli ospedali cominciano a dipendere da loro.
-Farle nascere, ma senza soldi propri|1|cost+.05|dip+3 cet+1|Hanno un presidente, un palazzo e una carta intestata. Per il resto, chiedere a Roma.
-Rimandare ancora|-3|ur+4 ch-.05|cet-2 rur-2 dip-1|Un altro anno, dite. È la stessa frase del 1948.
@1970|3|soc|Il divorzio|Dopo diciotto ore di seduta si vota. Ci sono un milione di coppie separate che per la legge non esistono. Il Vaticano ha scritto due volte.|012
-Approvarlo|2|ur+3|stu+6 gio+5 cet+3 pen-5 agr-4|Passa all’alba. Fuori, qualcuno balla e qualcuno comincia a raccogliere firme per abolirlo.
-Libertà di coscienza|1||cet+1 stu+2 pen-2|Passa lo stesso, ma nessuno può dire che sia colpa tua. Né merito.
-Fermarlo|-3|ur+5|pen+5 agr+4 stu-7 gio-6|Il testo torna in commissione. Le coppie separate tornano nella clandestinità.
@1974|1|soc|Sì vuol dire No|Si vota per abolire il divorzio: chi lo vuole tenere deve scrivere No. È il primo referendum da quando c’è la Repubblica.|011
-Campagna per il No: il divorzio resta|4||stu+6 gio+5 cet+3 pen-4|.
-Campagna per il Sì: abolirlo|-4||pen+5 agr+4 stu-7 gio-5|.
-Ciascuno voti come crede|0||cet+1|.
@1975|0|soc|Un’altra famiglia, un altro elettore|Due riforme insieme: marito e moglie con gli stessi diritti, e il voto a diciotto anni invece che a ventuno.|001
-Tutte e due|5|ur-3|gio+6 stu+5 cet+3 pen-2|Sparisce la parola «capofamiglia». Tre milioni di ragazzi ricevono il certificato elettorale.
-Solo la famiglia|1||cet+3 stu+2 gio-4|Le mogli possono scegliere la residenza. I figli diciottenni, il militare.
-Aspettare tempi più calmi|-4|ur+4|pen+3 gio-6 stu-5|Tempi più calmi non sono in programma.
@1978|3|soc|Un medico per tutti|Oggi la cura dipende dalla cassa mutua: ce ne sono centinaia, e tre milioni di persone non ne hanno nessuna.|001
-Un servizio sanitario nazionale|7|cost+.45 rev+.2 gp+.05|pre+6 pen+5 lav+4 imp-2|Dal primo gennaio si va dal medico senza mostrare il libretto di lavoro. È la riforma che nessuno, in quarant’anni, oserà abolire a voce alta.
-Allargare le mutue a chi non le ha|3|cost+.2|pen+3 lav+2 cet+1|Una mutua anche per chi non lavora. Gli sportelli, intanto, restano centinaia.
-Costa troppo|-5|ch-.1|imp+3 pre-6 pen-4|I conti tirano un sospiro. Chi non ha la mutua no.
@1980|3|soc|Fate presto|Novanta secondi, una domenica sera, in Irpinia. Quasi tremila morti. I soccorsi arrivano dopo due giorni, e il Presidente lo dice in televisione.|011
-Commissario unico e controlli sui soldi|4|t.6x10 pul+.08|cet+3 stu+3 agr+3|Si ricostruisce più piano, si ruba meno. Qualche assessore si lamenta di entrambe le cose.
-Soldi ai Comuni, subito|2|t.9x12 pul-.1|agr+5 rur+2 cet-3|I Comuni terremotati erano trecento. Con i fondi diventano seicentottantasette.
-Militari e città nuove|0|t.7x8|agr+1 cet+1|Prefabbricati allineati in cima alla collina. Qualcuno ci festeggerà i trent’anni.
@1981|1|scan|Novecentosessantadue nomi|In una villa d’Arezzo si è trovata la lista di una loggia segreta: ministri, generali, capi dei servizi, editori. Anche nomi della maggioranza.|012
-Pubblicarla e sciogliere la loggia|4|pul+.14 ch-.05|stu+5 cet+4 imp-1|I giornali stampano due pagine di nomi in corpo piccolo. Si dimettono in molti, si ricordano di tutto in pochi.
-Una commissione, con calma|0|pul+.05|cet+1 stu-2|Lavora tre anni e scrive centoventi volumi. Li leggono in quattro.
-Minimizzare|-7|pul-.1 ch-.3 ur+5|stu-6 cet-5|«Una burla», dite. Il governo dura altre tre settimane di titoli.
@1984|0|eco|Tre punti di contingenza|Le buste paga salgono da sole insieme ai prezzi, e i prezzi insieme alle buste paga. Il governo può tagliare lo scatto per decreto, contro metà del sindacato.|200
-Tagliare per decreto|1|shock-2.2 ur+7 gp+.06|lav-6 imp+6 cet+2|Un milione di persone a Roma. L’anno dopo un referendum chiede di tornare indietro, e perde. L’inflazione scende.
-Un patto con tutti i sindacati|3|shock-1.1 cost+.1|lav+1 imp+2 cet+2|Meno scatti in cambio di meno tasse. Firmano tutti, dopo sei notti.
-La scala mobile non si tocca|-1|shock+.5|lav+5 imp-5 pen-3|Il punto è salvo. Anche l’inflazione.
@1987|3|eco|Diciotto mesi dopo Černobyl’|Tre referendum chiedono di fatto se tenere le centrali nucleari. Quattro sono costruite, altre ordinate.|001
-Chiuderle|3|cost+.12 gp-.03|stu+5 gio+4 imp-4|Si spengono in tre anni. La corrente che manca si compra in Francia, dove la fanno con il nucleare.
-Tenerle, più sicure|-3|gp+.04 ur+4|imp+4 stu-5 gio-3|I cittadini hanno votato per chiuderle. Voi dite che la domanda era un’altra.
-Fermare solo quelle nuove|1|cost+.05|cet+1 stu+1 imp-1|Le vecchie finiscono la loro vita. Nessuno contento, nessuno in piazza.
@1993|1|leg|Il Sì alle nuove regole|Al referendum l’ottantadue per cento ha detto che con questa legge elettorale non vuole votare più. Il Parlamento, dove siede chi con quella legge è stato eletto, deve scriverne un’altra.|000
-Collegi uninominali per tre quarti|4||cet+3 imp+2 stu+1|.
-Proporzionale con soglia al 5%|-2||lav+1 cet-1|.
-Tenere la legge di sempre|-8|ur+9 ch-.25|cet-4 stu-4|I partiti si salvano la sedia. Fuori dal Palazzo le monetine costano poco.
@1997|1|eco|Una tassa per l’Europa|Per entrare nella moneta unica il deficit deve scendere sotto il tre per cento entro dicembre. Mancano migliaia di miliardi di lire.|001
-Un contributo straordinario, da restituire|1|t-.6x4 prem-40 eu+4|cet-1 imp+2 lav-2|Si paga una volta sola e una parte torna indietro. A Bruxelles non ci credevano.
-Tagliare le spese|-3|cost-.3 dem-.2 prem-30 eu+2|dip-5 pen-4 imp+3|Turni scoperti e treni più vecchi. Il numero magico, però, si avvicina.
-Entrare dopo, con calma|-2|prem+45 eu-6|imp-3 rur+2|I tassi sul debito risalgono in una mattina. Calma, dicono, è una parola che i mercati non traducono.
@2001|2|sic|Genova, luglio|Gli otto capi più potenti del mondo in una zona rossa di grate alte cinque metri. Fuori trecentomila persone, quasi tutte pacifiche. Un ragazzo di ventitré anni è morto in piazza Alimonda.|001
-Inchiesta sulla polizia e sulla scuola Diaz|2|ur-4|stu+6 gio+5 rur-4|Sangue sui termosifoni di una scuola dove si dormiva. Le condanne arriveranno dopo undici anni.
-Con le forze dell’ordine, sempre|-1|ur+7|rur+5 pen+2 stu-7 gio-5|Medaglie e promozioni. Una corte europea, un giorno, userà la parola tortura.
-Tutti colpevoli, nessun colpevole|-2|ur+3|cet+1 stu-3|Una commissione d’indagine, non d’inchiesta: la differenza la capiscono solo i commissari.
@2005|3|leg|Una legge fatta in tre mesi|A pochi mesi dal voto la maggioranza vuole tornare al proporzionale, con un premio a chi arriva primo e liste bloccate. Il ministro che l’ha scritta la chiamerà, in televisione, «una porcata».|120
-Approvarla|-4||imp+1 cet-3 stu-3|.
-Tenere i collegi|2||cet+2|Si voterà come le ultime tre volte. I partiti piccoli tengono il broncio.
-Proporzionale puro con soglia al 3%|-1||lav+1 cet-1|.
@2016|3|gov|Un Senato di sindaci|La riforma toglie al Senato la fiducia e quasi tutte le leggi: non più eletti ma sindaci e consiglieri regionali. A dicembre decide un referendum, e il premier ha detto che se perde va a casa.|002
-Metterci la faccia|-2||cet+1 stu-2|.
-Spiegarla, senza minacciare dimissioni|1||cet+2|.
-Ritirarla prima del voto|0|ch-.08|cet-1 imp-1|Due anni di lavoro in un cassetto. Almeno il cassetto è solido.
@2017|3|leg|Ancora una legge elettorale|La Corte ha bocciato la legge del 2005 e pure quella dopo. Ne serve una prima del voto.|100
-Un terzo collegi, due terzi liste|0||cet+1|.
-Proporzionale con soglia al 3%|1||lav+1 stu+1|.
-Tornare ai collegi|2||cet+2 imp+1|.
@2020|2|gov|Seicento poltrone|Togliere trecentoquarantacinque parlamentari su novecentoquarantacinque. Il Parlamento ha già detto sì quattro volte, adesso tocca ai cittadini.|002
-Sì al taglio|5||cet+3 rur+4 stu-2|.
-No: meno eletti, meno voce|-6||stu+4 cet-2 rur-3|.
-Libertà di voto|1||cet+1|.`,X);
/* l'apertura a sinistra: dal dicembre 1963 i socialisti al governo con i cattolici */
const apre=m=>()=>{const p=L('PSU'),P=S.gov&&S.gov.pm;if(!p||!P||P===p||ingov('PSU')&&m!=='no')return;if(m==='no'){try{bump(P,p,-10)}catch(e){}return}
 if(p===S.me&&P!==S.me){const id='sgit_invito';if(S.modal)S.queue.push({kind:'evq',id,ek:'x'});else openEvent(evById(id),'x');return}['cab','sup'].forEach(k=>S.gov[k]=S.gov[k].filter(x=>x!==p));S.gov[m].push(p);S.gov.psat[p]=62;try{bump(P,p,14)}catch(e){}
 const l=L('PLN');if(m==='cab'&&l&&l!==S.me&&l!==P&&ingov('PLN')){['cab','sup'].forEach(k=>S.gov[k]=S.gov[k].filter(x=>x!==l));delete S.gov.psat[l];logm(S.P[l].name+' lascia il governo: con i socialisti non ci sta.')}logm(S.P[p].name+(m==='cab'?' entra al governo.':' appoggia il governo da fuori.'))};
const entra=m=>{const P=S.gov&&S.gov.pm,p=S.me;if(!P||P===p)return;['cab','sup'].forEach(k=>S.gov[k]=S.gov[k].filter(x=>x!==p));S.gov[m].push(p);S.gov.psat[p]=62;try{bump(P,p,14)}catch(e){}};
GEV.push({id:'sgit_invito',cat:'gov',cond:()=>false,t:'La stanza dei bottoni',tx:()=>'Il governo ti offre quello che nessun socialista ha mai avuto in quindici anni: ministri. Metà della direzione ha già scelto il vestito, l’altra metà prepara la scissione.',ch:[
 ['Entrare al governo',()=>{entra('cab');S.unity=clamp(S.unity-8,0,100);ch(S.me,.15);logm(me().name+' entra al governo.');return 'Giurate in una sera di dicembre. Vi affacciate nella stanza dei bottoni, e i bottoni non ci sono. Da ora ogni legge è anche colpa vostra.'}],
 ['Votare le leggi buone da fuori',()=>{entra('sup');logm(me().name+' appoggia il governo da fuori.');return 'Nessun ministro, molte telefonate. Le riforme si contrattano una per una.'}],
 ['No: si resta con i lavoratori',()=>{S.unity=clamp(S.unity+6,0,100);const P=S.gov&&S.gov.pm;if(P)try{bump(P,S.me,-8)}catch(e){}return 'La sala si alza in piedi. Il Cavallo di Troia, dite, resta fuori dalle mura.'}]]});
X['sgit19633b:0']=apre('cab');X['sgit19633b:1']=apre('sup');X['sgit19633b:2']=apre('no');
/* 1957: la Comunità europea */
const cee=()=>{if(window.JOIN92&&!intlIn('eu'))JOIN92('eu')};X['sgit19570:0']=cee;X['sgit19570:1']=cee;
const premia=()=>S.gov&&S.gov.pm===S.me;
const legge=(k,s)=>{S.elaw=k;S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS[k].name.toLowerCase()+'.');return s};
X['sgit19530:0']=()=>{S.elaw='pr53';S.saga.pr53=1;logm('Nuova legge elettorale: premio a chi supera la metà dei voti.')};
/* il referendum del 1974: 59,3% di No; pesa la campagna del tuo partito e di chi governa */
const ref=(no,f)=>{const w=(S.gov.pm===S.me?.22:.1)*(computeShares().nat[S.gov.pm]||0);return clamp(no+f*w+gauss()*.02,.3,.75)};
const div=f=>()=>{const n=ref(.593,f);logm('Referendum sul divorzio: No '+pct(n)+', Sì '+pct(1-n)+'.');if(f)ch(S.gov.pm,(f>0)===(n>.5)?.12:-.18);if(n>.5){satG({stu:3,gio:3});return 'Vince il No con il '+pct(n)+': il divorzio resta. Il Paese era cambiato prima dei suoi partiti.'}satG({stu:-5,gio:-4,pen:3});return 'Vince il Sì con il '+pct(1-n)+': il divorzio è abolito. Chi aveva già la sentenza in tasca la incornicia.'};
X['sgit19741:0']=div(.35);X['sgit19741:1']=div(-.35);X['sgit19741:2']=div(0);
X['sgit19931:0']=()=>legge('matt','Tre quarti dei seggi a chi vince nel collegio, un quarto con le liste. Da domani contano le alleanze prima del voto, non dopo.');
X['sgit19931:1']=()=>legge('pr5','Restano le liste, ma sotto il cinque per cento si sta fuori. Chi aveva votato Sì si sente preso in giro a metà.');
X['sgit20053:0']=()=>legge('porc','Premio a chi arriva primo, liste bloccate: i nomi li decidono i capi dei partiti. La Corte la boccerà, ma tra otto anni.');
X['sgit20053:2']=()=>legge('pr3','Niente collegi e niente premi: ognuno si conta. Le alleanze si faranno dopo, come una volta.');
X['sgit20173:0']=()=>legge('rosat','Un terzo dei seggi nei collegi, il resto con le liste. Per capire la scheda serve una guida, e la guida la stampano in tre versioni.');
X['sgit20173:1']=()=>legge('pr3','Ognuno per sé, sopra il tre per cento. Il governo lo si saprà un mese dopo il voto. O due.');
X['sgit20173:2']=()=>legge('matt','Si torna alla legge degli anni Novanta, che tutti rimpiangono senza ricordarsela bene.');
/* 4 dicembre 2016: 59,1% di No */
const sen=(k,ris)=>()=>{const own=premia()?.2*(computeShares().nat[S.me]||0):.03,no=clamp(.591+k-own+(48-approval())*.002+gauss()*.02,.38,.7);logm('Referendum costituzionale: No '+pct(no)+', Sì '+pct(1-no)+'.');
 if(no<=.5){S.const.sen='regioni';ch(S.gov.pm,.3);return 'Vince il Sì con il '+pct(1-no)+'. Dalla prossima legislatura una sola Camera dà la fiducia. Cade il lavoro di cinquant’anni di commissioni: era riuscito a voi.'}
 ch(S.gov.pm,ris?-.55:-.12);if(ris){partnersSat(-14);if(premia())S.unity=clamp(S.unity-14,0,100)}return 'Vince il No con il '+pct(no)+'. '+(ris?'A mezzanotte e un quarto, con la voce rotta: «Ho perso io». Gli alleati fanno già i conti.':'Il Senato resta com’è. Il governo pure, un po’ ammaccato.')};
X['sgit20163:0']=sen(.02,1);X['sgit20163:1']=sen(-.03,0);
/* settembre 2020: 69,96% di Sì */
const taglio=k=>()=>{const si=clamp(.6996+k+gauss()*.015,.45,.85);logm('Referendum sul taglio dei parlamentari: Sì '+pct(si)+'.');if(si>.5){S.saga.taglio=1;return 'Vince il Sì con il '+pct(si)+'. Alle prossime elezioni si eleggeranno quattrocento deputati e duecento senatori. Alla Camera si fanno già i conti su chi resta in piedi.'}S.saga.taglio=0;return 'Vince il No con il '+pct(1-si)+', contro ogni previsione. Le seicento poltrone restano dove sono: novecentoquarantacinque.'};
X['sgit20202:0']=taglio(.01);X['sgit20202:1']=taglio(-.12);X['sgit20202:2']=taglio(0);
EV.forEach(e=>{if(e.id==='sgit19633b')e.se=()=>!!L('PSU')&&S.gov&&S.gov.pm!==L('PSU')&&!ingov('PSU');if(e.id==='sgit19931')e.se=()=>S.elaw==='prpur'||S.elaw==='pr53';if(e.id==='sgit20053')e.se=()=>S.elaw==='matt';if(e.id==='sgit20173')e.se=()=>S.elaw==='porc'||S.elaw==='matt';if(e.id==='sgit20163')e.se=()=>S.const.sen==='perfetto'});
/* la legge del 1953: chi supera la metà dei voti con gli alleati prende il 65% dei seggi della Camera */
if(!ELAWS.pr53)ELAWS.pr53={...ELAWS.prpur,name:'Proporzionale con premio oltre la metà dei voti',desc:'Seggi in proporzione ai voti. La lista o l’alleanza che supera il 50% prende un premio fino a 380 deputati.',prem:{thr:.5,b:[110,0],cap:[380,237]}};
const TG=['it92_decreto'];
SAGA171.add('IT',{nome:'Italia',da:1948,
 cap:[['IT1948',-311],['IT1976',-198],['IT1992',-135],['IT1994',-128],['IT2008',-71],['IT2013',-52],['IT2018',-32],['IT2022',-13],['IT',0]],
 gov0:{UCD:.03},monB:MON135.ERA.IT1994,
 /* k = quanto valeva allora un euro di oggi, in lire; PIL in miliardi di lire. 1963, 1970, 1980, 1985, 2001: stime dai valori nominali */
 mon:[[-311,{k:25,gdp:7500}],[A.Q(1963),{k:45,gdp:33000}],[A.Q(1970),{k:65,gdp:67000}],[-198,{k:150,gdp:187000}],[A.Q(1980),{k:290,gdp:390000}],[A.Q(1985),{k:560,gdp:830000}],[-135,{k:930,gdp:1567000}],[-128,{k:1000,gdp:1776000}],[A.Q(2001),{k:1200,gdp:2420000}],[-71,{k:1500,gdp:3290000}],[0,{k:1936,gdp:4350000}]],
 econ:[[1955,{gpot:5.6,ustar:7.5,pit:3,rn:4.5}],[1961,{gpot:6,ustar:5,pit:3,rn:4}],[1969,{gpot:5.2,ustar:5.4,pit:3.5,rn:5}],[1973,{gpot:4,ustar:5.8,pit:9,rn:8}],[1980,{gpot:2.6,ustar:7.4,pit:15,rn:14}],[1986,{gpot:2.5,ustar:9.4,pit:6,rn:10}],[2000,{gpot:1.5,ustar:9.5,pit:2.3,rn:3}]],
 camere:[[1963,0,'IT1976'],[2006,0,'IT2008'],[2022,1,'IT2022',()=>S.saga.taglio!==0]],
 voti:[[1948,1,{UCD:40,FL:36,US:6,BN:4.5,PNM:3,PRI:2.5,UQ:2,MSI:2,ALT:3.5}],
 [1953,1,{UCD:40.1,PCL:22.6,PSU:12.7,PNM:6.9,MSI:5.8,SDI:4.5,US:4.5,PLN:3,PRI:1.6}],[1958,1,{UCD:42.4,PCL:22.7,PSU:14.2,MSI:4.8,SDI:4.6,PLN:3.5,PMP:2.6,PNM:2.2,PRI:1.4,MR:.3}],
 [1963,1,{UCD:38.3,PCL:25.3,PSU:13.8,PLN:7,SDI:6.1,MSI:5.1,PNM:1.8,PRI:1.4,MR:.2}],[1968,1,{UCD:39.1,PCL:26.9,PSU:14.5,PLN:5.8,MSI:4.5,UP:4.5,PRI:2,PNM:1.3,MR:.2}],
 [1972,1,{UCD:38.7,PCL:27.1,PSU:9.6,MSI:8.7,SDI:5.1,PLN:3.9,PRI:2.9,UP:1.9,MR:.3}],[1976,1,{UCD:38.7,PCL:34.4,PSU:9.6,MSI:6.1,SDI:3.4,PRI:3.1,PLN:1.3,SP:1.5,MR:1.1}],
 [1979,1,{UCD:38.3,PCL:30.4,PSU:9.8,MSI:5.3,SDI:3.8,MR:3.5,PRI:3,PLN:1.9,SP:2.2}],[1983,1,{UCD:32.9,PCL:29.9,PSU:11.4,MSI:6.8,PRI:5.1,SDI:4.1,PLN:2.9,MR:2.2,SP:1.5}],
 [1987,1,{UCD:34.3,PCL:26.6,PSU:14.3,MSI:5.9,PRI:3.7,SDI:3,MR:2.6,VER:2.5,PLN:2.1,SP:1.7,LN:.5}],
 [1992,1,{UCD:29.7,PSD:16.1,PCL:21,PSU:13.6,LN:8.7,RP:5.6,MSI:5.4,PRI:4.4,PLN:2.9,VER:2.8,SDI:2.7,RET:1.9,MR:1.2}],
 [1994,0,{MA:21,PSD:20.4,AT:13.5,MSI:10,PPC:11.1,UCD:24,LN:8.4,RP:6,PR:4.7,MR:3.5,VER:2.7,CC:2.5,SOC:2.2,RET:1.9,PRI:.8}],
 [1996,1,{PSD:21.1,MA:20.6,AT:15.7,LN:10.1,RP:8.6,PPC:6.8,CC:5.8,VER:2.5,MR:1.9,SOC:1,PRI:.6}],[2001,1,{MA:29.4,PSD:16.6,PPC:14.5,AT:12,RP:5,LN:3.9,IDV:3.9,CC:3.2,NM:3.2,MR:2.2,VER:2.2,CI:1.7,SOC:1,PRI:.5}],
 [2006,1,{MA:24,PSD:18.5,PPC:12.5,AT:12.3,CC:6.8,NM:6.8,RP:5.8,LN:4.6,MR:1.4,SOC:1.2,CI:2.3,IDV:2.3,VER:2.1,PRI:.4}],
 [2008,1,{FP:37.4,MA:28,AT:10,PDP:33.2,PSD:20,PPC:12,LN:8.3,NM:5.6,IDV:4.4,AVS:3.1,PL:2.4,MR:.4,PRI:.3}],
 [2013,0,{PDP:25.4,MC:25.6,FP:21.6,CR:8.3,LN:4.1,AVS:3.2,RIV:2.2,PL:2,NM:1.8,MR:.4,PRI:.2}],[2018,0,{MC:32.7,PDP:18.8,LEGA:17.4,LN:8,FP:14,PL:4.4,AVS:3.4,PE:2.6,NM:1.3,CR:.8,PRI:.1}],
 [2022,3,{PL:26,PDP:19.1,MC:15.4,LEGA:8.8,LN:6,FP:8.1,CR:5,AVS:3.6,IR:2.8,PE:2.8,NM:.9,PRI:.1}],[2026,0,{PL:29,PDP:20.6,MC:12.6,FP:7.2,AVS:6.2,FN:4,LEGA:7,CR:3.1,IR:2.2,PE:1.3,NM:1.1}]],
 /* storia viva: la stessa sigla vale di più o di meno secondo come sta il Paese */
 spinta:{LN:()=>.7+(E().debt>90?.25:0)+(S.unrest||0)*.006,MC:()=>.7+Math.max(0,55-approval())*.025+Math.max(0,E().u-7)*.05,PCL:()=>.8+(S.unrest||0)*.006+Math.max(0,E().u-6)*.03,MSI:()=>.8+(S.unrest||0)*.008,UCD:()=>1.1-A.gov('UCD')*.12},
 /* debito in % del PIL: dal 2005 la serie annuale di it.wikipedia (MEF, Banca d'Italia, Istat); prima sono stime arrotondate */
 debito:[[1955,33],[1963,29],[1970,38],[1980,56],[1985,80],[2000,109],[2005,106.6],[2007,103.9],[2009,116.6],[2012,126.5],[2014,135.4],[2020,154.1],[2025,136.7]],
 volti:[[1954,2,'UCD','Amilcare Fantoni'],[1959,1,'UCD','Alvise Mori'],[1964,2,'PCL','Luigi Longhi'],[1969,3,'UCD','Arnaldo Forlini'],[1972,1,'PCL','Ernesto Lancisi'],[1976,2,'PSU','Bruno Cassani'],[1982,1,'UCD','Ciro De Mitri'],[1984,2,'PCL','Alessio Natti'],[1987,3,'MSI','Gianfranco Serra'],[1988,2,'PCL','Achille Montanari'],[1989,0,'UCD','Armando Fornari'],[2001,3,'PSD','Piero Fassari'],[2009,3,'PDP','Pier Lorenzo Bassani'],[2013,3,'PDP','Lorenzo Galvani'],[2013,3,'LN','Riccardo Bassi'],[2017,2,'MC','Luigi Esposito'],[2021,0,'PDP','Enrico Lettieri'],[2021,2,'MC','Giuseppe Contini'],[2023,0,'PDP','Elena Ferraris'],
  /* v176: in fondo, perché le partite salvate ricordano la posizione */[1964,0,'PSU','Fabrizio De Martis'],[1970,1,'PSU','Giacinto Mancinelli'],[1972,3,'PSU','Fabrizio De Martis'],[1950,0,'MSI','Augusto Marsani'],[1954,3,'MSI','Armando Michelucci'],[1969,2,'MSI','Arturo Michelotti'],[1949,0,'PRI','Orazio Realino'],[1965,0,'PRI','Ugo Lamarca'],[1979,2,'PRI','Giovanni Spadaro'],[1949,1,'PLN','Bruno Villabianca'],[1954,1,'PLN','Giovanni Malagutti'],[1972,3,'PLN','Agostino Bignami'],[1986,1,'PLN','Renato Altieri'],[1978,3,'SDI','Pietro Lunghi'],[1985,3,'SDI','Franco Nicolini']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga dell’Italia','Alcuni bivi si possono evitare. La grande inchiesta del 1992 arriva se cattolici o socialisti hanno governato quasi sempre: l’alternanza e le scelte pulite del 1980 e del 1981 la tengono lontana. Senza inchiesta non nascono il partito del Cavaliere né quello del magistrato. La Lega nasce se il debito e la protesta sono alti e lo Stato non è federale. I socialisti si spaccano solo se vanno al governo.']]});
/* senza la grande inchiesta, il decreto che voleva chiuderla non serve */
SC166.E.forEach(e=>{if(!TG.includes(e.id))return;const s=e.sc;Object.defineProperty(e,'sc',{get(){return S&&S.saga&&!S.saga.tg?'—':s}})});
})();
