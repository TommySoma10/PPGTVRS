/* ===== v190: la storia lunga — Lussemburgo, 1945–oggi, e Malta, 1962–oggi =====
   Risultati elettorali, capi e governi: schede di Wikipedia (en) delle singole elezioni, lette il 2/1/2027. In Lussemburgo nel 1948 e nel 1951 si rinnovò solo
   mezza Camera: quelle due tornate non sono contate. Dettagli d'epoca a memoria; PIL, prezzi, disoccupazione e debito tra un capitolo e l'altro sono stime.
   Nomi e volti di fantasia; quelli veri nell'Excel («LULUNGA», «MTLUNGA» e capitoli). */
(function(){
ELAWS.mt62={...ELAWS.mt87,name:'Voto trasferibile, senza correzioni',desc:'Modello maltese fino al 1986: cinque deputati per distretto, scelti in ordine di preferenza. Nessuno corregge il risultato: chi ha più voti può ritrovarsi con meno seggi. Un terzo partito entra con più facilità di oggi.',nogen:1,nomag:1,terzo:1.9};
const NEW={
LU1945:{base:'LU',label:'Lussemburgo 1945',sub:'Il Nord è in macerie, millenni di foresta tagliati a colpi di cannone. La granduchessa è tornata dall’esilio, i ragazzi arruolati a forza dai tedeschi no, non tutti. I vecchi partiti si presentano con nomi nuovi e le stesse facce.',
 t0:-321,gdp:11,seats:51,elaw:'lu',rating:0,turn:.9,
 econ:{gpot:4.2,ustar:.8,g:6,u:.8,i:6,debt:55,avgR:3,pol:2.5,base:3.2,basePrem:30,rn:3,pit:3},keep:['ALT'],keepv:{ALT:{tgt:2.4,seats:2}},alias:{LKP:'LLE'},amul:{},
 parties:[['LCS','Unione Popolare Lussemburghese','Émile Reuland','Cattolici sociali, al governo da prima della guerra','#e07b1a',[2,7,-5],5,41.4,24],
  ['LSA','Partito Operaio Lussemburghese','Michel Rascher','Socialisti','#d6202b',[-6,-2,-3],4.5,26,17],
  ['LDP','Gruppo dei Patrioti','Lucien Durand','Liberali e uomini della Resistenza','#1b66c9',[4,-2,-3],4,16.7,7],
  ['LKP','Comunisti Lussemburghesi','Dominique Urbain','Comunisti delle acciaierie','#8f1226',[-10,-1,5],4.5,13.5,1]],
 veto:{LKP:[]},gov:{pm:'LCS',cab:['LSA'],sup:['LDP'],sat:46}},
MT1962:{base:'MT',label:'Malta 1962',sub:'Da quattro anni comanda un governatore inglese. Per il vescovo, votare laburista è peccato mortale, e lo si legge in chiesa. Chi vince dovrà chiedere a Londra l’indipendenza, e a tutti gli altri di che cosa vivrà un’isola che vive di una base navale.',
 t0:-256,gdp:.046,seats:50,elaw:'mt62',rating:3,turn:.91,
 econ:{gpot:3,ustar:6.5,g:.5,u:7.5,i:1,debt:12,avgR:4,pol:4,base:5,basePrem:60,rn:4.5,pit:1.8},keep:['ALT'],keepv:{ALT:{tgt:.6,seats:0}},alias:{MCW:'MPL',MDN:'MPN',MPC:'MPN'},amul:{MCW:.3,MDN:.3,MPC:.3},
 parties:[['MPN','Unione Nazionale Maltese','George Borg Olivari','Cattolici e avvocati, per l’indipendenza','#1b66c9',[3,7,-2],5,42,21],
  ['MPL','Movimento Laburista Maltese','Dominic Mintoni','Laburisti in lite con la Chiesa','#c8102e',[-7,-3,4],6.5,33.8,29],
  ['MCW','Lavoratori Cristiani Maltesi','Toni Pellegrino','Laburisti che vanno a messa','#8a5a2b',[-4,6,0],4,9.5,0],
  ['MDN','Nazionali Democratici','Herbert Ganardo','Nazionalisti prudenti','#4a86b8',[2,6,1],4,9.3,0],
  ['MPC','Costituzionali Progressisti','Mabel Strickling','Amici di Londra','#7a3b6b',[4,3,-3],4,4.8,0]],
 veto:{MPL:['MPN','MCW','MDN','MPC'],MPN:['MPL'],MCW:['MPL'],MDN:['MPL'],MPC:['MPL']},gov:{pm:'TEC',cab:[],sup:['MPN'],sat:36}}
};
window.SCEN217ADD=function(NEW,M,DEF,DIF){Object.keys(NEW).forEach(k=>{const s=NEW[k];TURN[k]=s.turn;delete s.turn;SCENX[k]=s;try{buildScenX(k)}catch(e){console.error('scen',k,e.message);delete SCENX[k];return}
 const c=C[k],w={};let n=0;c.parties.forEach(p=>{n+=p.seats||0;if(p.seats)w[p.id]=p.seats});if(n!==c.seats){const r=largestRem(w,c.seats);c.parties.forEach(p=>{if(w[p.id])p.seats=r[p.id]||0})}
 C[k].mon=M[k];C[k].cur='€';C[k].euro=false});
 Object.assign(DEFSTART,DEF);if(window.SC166&&SC166.DIF)Object.assign(SC166.DIF,DIF||{});window.NEWSCEN=(window.NEWSCEN||[]).concat(Object.keys(NEW).filter(k=>C[k]));window.SCEN217=(window.SCEN217||[]).concat(Object.keys(NEW))};
const ML={k:3,gdp:11,rate:40.3399,sym:'F',word:'franchi',mark:'F',name:'Franco lussemburghese',sub:'centesimi',bc:'Banca nazionale del Belgio',era:1},
 MM={k:.045,gdp:.046,rate:.4293,sym:'Lm',word:'lire maltesi',mark:'Lm',name:'Lira maltese',sub:'centesimi',bc:'Banca centrale di Malta',era:1};
SCEN217ADD(NEW,{LU1945:ML,MT1962:MM},{LU1945:4,MT1962:1.5},{LU1945:[8,1],MT1962:[10,0]});
if(C.MT1962&&!C.MT1962.parties.some(p=>p.id==='TEC'))C.MT1962.parties.push({id:'TEC',name:'Governo del governatore',leader:'Sir Hugh Grantley',fam:'Amministrazione britannica',color:'#4d5866',pos:[3,-1,-6],ch:5.5,tgt:0,seats:0,s:0,np:true,fixed:true});
/* il Lussemburgo entra nella Comunità europea nel 1958 e nella NATO nel 1949, Malta in Europa nel 2004 */
const A=SAGA171,Q=A.Q,L=A.loc,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
/* ---------- Lussemburgo ---------- */
const FL=[
 f('lu_dp',1955,0,'cambia','Liberali, si può dire','Dieci anni da patrioti, poi da «gruppo democratico». La Resistenza è finita e i circoli di campagna chiedono che cosa c’è scritto sulla tessera. Il congresso sceglie la parola più semplice: liberali.',{p:'LDP',n:'LDP',o:{name:'Liberali del Granducato',leader:'Eugène Schaub',fam:'Liberali',color:'#1b66c9',pos:[5,-3,-5]},perd:.5,guad:.8,si:'Chiamarsi liberali',no2:'Restare patrioti'}),
 f('lu_mip',1963,3,'nasce','I ragazzi del 1942','Diecimila lussemburghesi furono arruolati a forza nell’esercito tedesco. Chi è tornato non ha mai avuto un risarcimento: per Bonn sono soldati come gli altri. Un avvocato li mette in lista con commercianti e contadini arrabbiati.',{n:'LMI',o:{name:'Movimento Indipendente',leader:'François Servatius',fam:'Arruolati a forza e ceti medi',color:'#7b6a3a',pos:[3,3,3],sg:'MPI'},da:{LCS:.05,LDP:.16,LSA:.04},v:6}),
 f('lu_mip67',1967,1,'muore','Due seggi e una fusione','Il movimento degli arruolati ha portato a casa due deputati e qualche promessa. I liberali offrono una stanza più grande.',{p:'LMI',verso:{LDP:.65,LCS:.2},piano:1}),
 f('lu_psd',1971,1,'scinde','Il sindaco che non vuole i comunisti','Nelle città dell’acciaio i socialisti amministrano con i comunisti. Il presidente del partito ne fa una questione di principio, perde il congresso e se ne va con mezzo gruppo parlamentare e quasi tutti i sindaci in cravatta.',{p:'LSA',n:'LPS',ref:'LU1974:LPS',da:{LSA:.24,LDP:.04},mp:.33,v:9.2,casa:1}),
 f('lu_edf',1979,0,'nasce','Trentaquattro anni dopo','Gli arruolati a forza hanno i capelli grigi e la pazienza finita. Si presentano da soli, con una lista che è già tutto il programma: il nome di quello che gli è successo.',{n:'LEF',o:{name:'Lista degli Arruolati a Forza',leader:'Jos Weirach',fam:'Reduci senza pensione',color:'#6a6a6a',pos:[0,3,0],sg:'EdF'},da:{LCS:.04,LDP:.06,LSA:.05},v:4.4}),
 f('lu_edf83',1983,1,'muore','La Germania paga','Dopo quarant’anni arriva una fondazione comune, e i soldi. La lista ha finito il suo lavoro: è l’unico partito della storia del Paese a sciogliersi perché ha vinto.',{p:'LEF',verso:{LCS:.45,LSA:.3,LDP:.15},piano:1}),
 f('lu_gap',1983,2,'nasce','Il treno per Remerschen','Ex studenti, insegnanti e vignaioli che anni fa hanno fermato una centrale nucleare si ritrovano in una sala parrocchiale. Uno propone di non avere un capo, e litigano su chi debba metterlo a verbale.',{n:'LGR',ref:'LU2013:LGR',o:{leader:'Jean Hussard',fam:'Ecologisti',pos:[-5,-8,-1]},da:{LSA:.06,LKP:.2,LPS:.2,LDP:.04},v:5.2}),
 f('lu_psd84',1984,0,'muore','I sindaci tornano a casa','I socialdemocratici hanno governato i loro comuni e quasi niente altro. Il fondatore si ritira; gli altri si guardano, e si accorgono che la vecchia casa è ancora aperta.',{p:'LPS',verso:{LSA:.5,LCS:.25,LDP:.2},piano:1}),
 f('lu_adr',1987,1,'nasce','Cinque sesti','Chi ha lavorato per lo Stato va in pensione con cinque sesti dell’ultimo stipendio, chi ha lavorato in fabbrica con molto meno. Un comitato chiede una cosa sola, cinque sesti per tutti, e la scrive pure sulla scheda.',{n:'LAD',ref:'LU2013:LAD',o:{name:'Comitato Cinque Sesti',leader:'Gast Gilbertz',fam:'Pensioni uguali per tutti',pos:[-1,4,3]},da:{LCS:.07,LSA:.07,LDP:.08,LKP:.1},v:7.3}),
 f('lu_adr92',1992,3,'cambia','Dalle pensioni a tutto il resto','Il comitato ha quattro deputati e un problema: ha quasi vinto. Per restare in vita gli serve un’idea su tutto: le tasse, la lingua, l’Europa, i lupi.',{p:'LAD',n:'LAD',ref:'LU2013:LAD',o:{leader:'Gast Gilbertz',fam:'Conservatori e pensionati',pos:[2,5,4]},guad:1.2,perd:.7,si:'Diventare un partito vero',no2:'Solo le pensioni'}),
 f('lu_lenk',1999,0,'cambia','Una sinistra con gli apostrofi','L’acciaio ha chiuso quasi tutti i forni e il partito che ci viveva dentro ha perso l’ultimo deputato. Ex comunisti, ex trotskisti e una nuova leva di insegnanti fanno una lista sola.',{p:'LKP',n:'LLE',ref:'LU2013:LLE',o:{leader:'André Hoffner'},guad:1.9,perd:.6,si:'Una sinistra sola',no2:'Restare comunisti'}),
 f('lu_pir',2009,3,'nasce','Il partito della chiavetta','Hanno ventidue anni in media e si sono conosciuti su un server. Vogliono salvare la rete dai governi, e cominciano compilando a mano quattrocento moduli di carta.',{n:'LPI',ref:'LU2013:LPI',da:{LGR:.06,LLE:.14,LDP:.05,LSA:.02},v:2.5})];
const EL=A.leggi('sglu',`@1945|3|inf|Un Nord di macerie|La battaglia delle Ardenne si è combattuta qui, casa per casa. A Clervaux, Wiltz, Diekirch un tetto su tre non c’è più, e arriva l’inverno. Nei campi le mine valgono più delle patate.|120
-Ricostruire tutto, pagano i danni di guerra|4|cost+.5 gp+.12 debt+2|rur+6 lav+3 imp+1|Ogni famiglia compila un modulo di dodici pagine. Le case tornano in sei anni, i moduli si conservano ancora.
-Prima le acciaierie e i treni|1|gp+.18 cost+.2|imp+4 lav+3 rur-4|L’acciaio riparte in otto mesi. Nell’Ösling il secondo inverno si passa nelle baracche.
-Prestiti alle famiglie, senza interessi|2|cost+.2 debt+1|rur+3 cet+3|Chi ha un terreno costruisce. Chi non l’aveva resta dal cognato.
@1949|1|est|Neutrali due volte, invasi due volte|La Costituzione diceva «neutralità perpetua». È durata fino al maggio del 1940, poi si è visto. Gli americani offrono un’alleanza; l’esercito, per intero, entra in uno stadio.|011
-Firmare il patto|3|nato us+8 ru-6|cet+3 imp+3 stu-1|La firma dura un minuto. Nella foto il ministro lussemburghese è nell’angolo, ma c’è.
-Firmare, e tenere la leva corta|2|nato us+4|gio+3 cet+1|Un anno di servizio, metà del quale in cucina.
-Tornare neutrali|-4|us-8 ru+4 prem+10|lav+2 stu+2 imp-3|Gli uffici di Bruxelles telefonano per sapere se è uno scherzo.
@1952|2|est|La capitale provvisoria|Sei Paesi hanno messo insieme carbone e acciaio e da tre giorni litigano su dove mettere gli uffici. Alle cinque del mattino un ministro lussemburghese, che si era addormentato, si sveglia e propone casa sua.|000
-Offrire tutto: palazzi, strade e un teatro|5|eu+9 cost+.15 gp+.06|imp+4 cet+3|«In via provvisoria», si legge nel verbale. Sono ancora qui.
-Solo per qualche mese|2|eu+4|cet+1|I funzionari arrivano con una valigia, poi con la famiglia, poi comprano casa.
-No: troppi stranieri, affitti alle stelle|-4|eu-6|rur+2 imp-3|La sede va a Liegi, e per vent’anni ve lo ricorderanno.
@1961|2|eco|I vignaioli italiani|Mancano braccia ovunque: cantieri, altiforni, vigne. Arrivano in treno da Gubbio e da Gualdo Tadino, con un contratto di un anno e il pane fatto in casa. Dormono in sei per stanza.|010
-Case, scuola e ricongiungimento delle famiglie|3|cost+.1 gp+.06 un-2|lav+3 stu+3 rur-2|A Dudelange un quartiere intero parla umbro. I loro nipoti siederanno in Parlamento.
-Contratti brevi, poi a casa|0|gp+.03|imp+3 rur+2 stu-2|Il contratto dura un anno, e si rinnova per trent’anni.
-Meno stranieri, più macchine|-1|gp-.05|rur+3 imp-4|Le macchine arrivano. Chi le monta è di Gubbio.
@1967|1|sic|L’esercito di un anno|Seicento reclute, undici cannoni e un generale. Gli alleati dicono che serve, i genitori dicono che no. Nessun Paese della NATO ha mai abolito la leva.|001
-Abolirla: solo volontari|5|cost-.06 us-3|gio+7 stu+4 pen-1|Il primo Paese dell’alleanza a farlo. L’esercito, adesso, entra in metà stadio.
-Dimezzarla|1|cost-.02|gio+3|Sei mesi: il tempo di imparare a fare il letto.
-Tenerla|-3|us+2|gio-5 pen+2|Il generale ringrazia. Le reclute meno.
@1979|1|dir|La ghigliottina in cantina|La pena di morte c’è ancora, scritta nel codice. L’ultima esecuzione è del 1949. Un deputato chiede dove sia finita la ghigliottina: è a Treviri, in prestito.|001
-Abolirla|2|eu+2 dem+.2|stu+4 cet+2 pen-2|La legge passa a maggio. La ghigliottina resta a Treviri, che non la restituisce.
-Abolirla solo in tempo di pace|0|dem+.05|cet+1|Una formula prudente, per un Paese con un esercito di volontari.
-Lasciarla nel codice, senza usarla|0|eu-2|pen+2 rur+2 stu-3|Nessuno la usa. Nessuno la toglie. È quasi un’abitudine nazionale.
@1982|0|eco|La svalutazione del vicino|Franco belga e franco lussemburghese sono la stessa moneta da sessant’anni. Domenica Bruxelles l’ha svalutata dell’otto e mezzo per cento. Ha avvisato dopo.|120
-Restare uniti al Belgio, e protestare|-1|eu+2 shock+.1|imp+2 cet-2 pen-3|La protesta è durissima e dura un pranzo. I risparmi valgono l’otto per cento in meno.
-Preparare di nascosto una moneta propria|2|prem+15 dem-.1|cet+3 pen+2 imp-2|Le banconote si stampano in segreto e restano in un caveau dell’esercito. Non serviranno mai, e per questo sono bellissime.
-Scala mobile rinviata, per limitare i danni|-4|cost-.15 ur+4|lav-6 imp+4|Primo sciopero generale dal 1942. Allora si scioperava contro i tedeschi.
@1984|0|dir|La lingua che si parla in casa|Lo Stato scrive in francese, la stampa in tedesco e tutti, a cena, parlano una terza lingua che non ha mai avuto una grammatica ufficiale. Una legge potrebbe chiamarla «lingua nazionale».|010
-Lingua nazionale, e a scuola|4|cost+.02 un-3|rur+4 pen+4 stu+2|Una commissione discute due anni su come si scrive «piselli».
-Lingua nazionale, ma le leggi restano in francese|3|un-2|cet+3 pen+2 imp+1|Le tre lingue hanno ciascuna un compito. Chi viene da fuori le impara in quest’ordine: la quarta, l’inglese.
-Lasciare stare|-2|eu+1|rur-3 pen-2|Resta una lingua che ufficialmente non esiste, e nella quale si litiga benissimo.
@1985|1|est|Un battello a Schengen|Cinque Paesi vogliono togliere le frontiere. Serve un posto neutrale, piccolo e con un molo: un villaggio di vignaioli dove si toccano tre Stati. Non viene nessun ministro importante: nessuno ci crede.|000
-Ospitare e firmare|3|eu+8 gp+.05|imp+4 gio+3 cet+2|Il paese aveva un semaforo. Ora ha un museo e la sua firma è su mezzo miliardo di passaporti.
-Firmare, ma tenere i controlli sui camion|1|eu+3|imp-1 rur+1|I camion aspettano. I vignaioli vendono vino a chi aspetta.
-Solo con Belgio e Olanda|-1|eu-4|rur+2 imp-2|Le sbarre con la Germania e con la Francia restano. Anche le code del venerdì.
@1986|0|sic|Le bombe ai tralicci|Da due anni qualcuno fa saltare i tralicci della corrente, poi l’aeroporto, poi il palazzo di giustizia. Chiede soldi, e non va mai a prenderli. L’esplosivo viene da una cava dello Stato, e pare che anche chi lo mette conosca i turni della polizia.|011
-Indagare anche dentro la gendarmeria|3|ur+2 dem+.2|stu+3 cet+2|Spariscono ottantotto reperti e un’auto. Il processo comincerà ventisette anni dopo.
-Taglia, pattuglie e coprifuoco nei cantieri|1|cost+.05 ur+1|pen+3 rur+1|Diecimila telefonate. Una era di un marito geloso.
-Non allarmare|-5|dem-.2|pen-3 cet-3|«Un petardo», dice il ministro. Il traliccio è per terra dietro di lui.
@1991|2|eco|La banca di tutti i dittatori|Un banchiere pakistano aveva scelto il Lussemburgo per la sede, perché qui chiedevano poco. La sua banca custodiva i soldi di trafficanti, spie e di un paio di presidenti. Oggi l’hanno chiusa in sette Paesi insieme: il buco è di dieci miliardi di dollari.|010
-Un’autorità di controllo vera|3|eu+5 cost+.03 prem-5|cet+3 imp-2|I banchieri chiamano i nuovi ispettori «gli svizzeri». Non è un complimento, ma quasi.
-Collaborare con i giudici, regole invariate|0|eu+1|imp+1 cet-1|Il caso è chiuso con un assegno. Il prossimo sarà dello stesso colore.
-Il segreto bancario non si tocca|-3|eu-6 gp+.04|imp+4 cet-2 stu-3|Arrivano altri depositi. Nessuno chiede di chi.
@2000|1|sic|L’asilo di Wasserbillig|Un uomo armato di pistola, coltello e benzina è chiuso da ieri in un asilo con venticinque bambini e tre maestre. Vuole un aereo per la Libia. Fuori ci sono i genitori e quaranta telecamere.|010
-Trattare, e un finto operatore televisivo|4|ur-1|pen+4 cet+4|Esce per farsi intervistare. La pistola era nella telecamera: lo feriscono, i bambini escono tutti. I giornalisti protestano per il travestimento.
-Dargli l’aereo|-3|dem-.1|pen-2 cet-3|La pista è pronta, ma prima di salire si addormenta. Tutti salvi, e nessuno che lo racconti volentieri.
-Irruzione subito|-1|ur+1|pen-1 cet-1|Un minuto e quaranta. Una maestra ferita, i bambini illesi. Il minuto e quaranta resta.
@2005|2|est|Il primo ministro si gioca il posto|Francia e Olanda hanno appena bocciato la Costituzione europea. Qui il referendum è fra un mese, e il capo del governo ha detto che, se vince il No, se ne va. Lo ha detto lui. Nessuno glielo aveva chiesto.|010
-Votare lo stesso|3|eu+7|cet+3 stu+1 lav-2|Vince il Sì con il cinquantasei per cento. È una Costituzione che non entrerà mai in vigore, approvata benissimo.
-Rinviare: il testo è morto|0|eu-2|lav+1 cet-1|Ragionevole. In Europa nessuno se ne accorge.
-Votare, senza giocarsi il posto|1|eu+3 dem-.1|cet+1 pen+1|«Ho cambiato idea», dice. Il Sì passa per mille schede.
@2008|3|ist|Il granduca non firma|La Camera ha votato la legge sull’eutanasia. Il granduca, cattolico, dice che in coscienza non può approvarla. Senza la sua firma nessuna legge esiste. Novant’anni fa, per molto meno, si votò se tenere la monarchia.|001
-Cambiare la Costituzione: promulga e basta|5|dem+.2|stu+5 cet+4 pen-2|Si toglie una parola, «approva». Il granduca resta, la coscienza pure, la legge entra in vigore.
-Aspettare che cambi idea|-3|dem-.1|stu-4 rur+2 pen+2|Non cambia idea. Passa l’inverno.
-Ritirare la legge|-6|dem-.3|pen+3 rur+3 stu-6 gio-4|Il vescovo ringrazia. Settanta malati avevano già scritto una lettera.
@2020|0|inf|Gratis|Autobus, tram e treni senza biglietto in tutto il Paese, per chiunque, turisti compresi. È il primo Stato al mondo. Ogni mattina duecentomila persone entrano in auto dalla Francia, dal Belgio e dalla Germania, e sono ferme.|012
-Gratis per tutti|4|t.05x8|gio+5 pre+4 cet+1|I controllori diventano accompagnatori. Il traffico cala del due per cento: le auto hanno una loro idea.
-Gratis, e raddoppiare i binari verso Metz|4|t.18x8 gp+.05|lav+4 imp+2 gio+3|Il cantiere durerà otto anni. In coda si legge l’avviso dei lavori.
-Meglio abbassare la benzina|0|cost+.08|rur+4 stu-4|Era già la più bassa d’Europa. Ora anche i belgi hanno un motivo in più per mettersi in fila.
@2022|0|soc|Il tavolo a tre, di nuovo|La scala mobile è scattata due volte in un anno: salari più cinque per cento. Le imprese dicono che così chiudono, i sindacati che una cosa di cinquant’anni non si tocca adesso. Il gas costa il quadruplo.|010
-Rinviare lo scatto e compensare con le tasse|1|cost+.3 ur+2|imp+3 pre+2 lav-3|Il sindacato più grande non firma. Un anno dopo lo chiamano di nuovo, e firma.
-Scatto pieno, aiuti alle imprese|3|cost+.45 debt+.5|lav+5 pen+4 imp+1|Lo scatto arriva puntuale. Il conto pure.
-Abolire la scala mobile|-8|ur+9 gp+.05|lav-9 imp+5 pen-5|In piazza non c’era tanta gente dal 1982. Alcuni hanno lo stesso striscione.`);
A.add('LU',{nome:'Lussemburgo',da:1945,solo:1,cap:[['LU1945',-321],['LU1974',-207],['LU2013',-49],['LU',0]],euro:1999,
 nom:{},veti:{LKP:['LCS','LDP','LPS'],LPS:['LKP','LSA'],LLE:['LAD','LCS'],LGR:['LAD'],LAD:['LGR','LLE']},gov0:{LCS:12},monB:ML,
 /* k = quanti franchi valeva allora un euro di oggi; PIL in miliardi di franchi */
 mon:[[-321,{k:3,gdp:11}],[Q(1955),{k:3.7,gdp:19}],[Q(1965),{k:4.7,gdp:35}],[-207,{k:8,gdp:97}],[Q(1985),{k:16.5,gdp:230}],[Q(1999),{k:22.5,gdp:830}],[0,{k:40.3399,gdp:3700}]],
 econ:[[1955,{gpot:3.5,ustar:.4,pit:1.6,rn:3}],[1965,{gpot:3.6,ustar:.3,pit:3,rn:4}],[1979,{gpot:2.4,ustar:1.4,pit:5.5,rn:6}],[1986,{gpot:5,ustar:1.6,pit:2,rn:5}],[2000,{gpot:5.2,ustar:2.6,pit:2.2,rn:3.5}],[2009,{gpot:2.2,ustar:5,pit:2.1,rn:2}]],
 camere:[[1954,0,'LU1945#52'],[1964,0,'LU1945#56'],[1974,0,'LU1974'],[1984,0,'LU1974#64'],[1989,0,'LU2013']],
 voti:[[1945,3,{LCS:41.4,LSA:26,LDP:16.7,LKP:13.5}],[1954,1,{LCS:42.4,LSA:35.1,LDP:10.8,LKP:8.9}],[1959,0,{LCS:36.9,LSA:34.9,LDP:18.5,LKP:9.1}],[1964,1,{LSA:37.7,LCS:33.3,LKP:12.5,LDP:10.6,LMI:6}],[1968,3,{LCS:35.3,LSA:32.3,LDP:16.6,LKP:15.5}],[1974,1,{LSA:29.1,LCS:27.9,LDP:22.2,LKP:10.5,LPS:9.2}],
 [1979,1,{LCS:34.5,LSA:24.3,LDP:21.3,LPS:6,LKP:5.8,LEF:4.5}],[1984,1,{LCS:34.9,LSA:33.6,LDP:18.7,LGR:5.2,LKP:5}],[1989,1,{LCS:31.7,LSA:27.2,LDP:16.2,LGR:8.3,LAD:7.3,LKP:5.1}],[1994,1,{LCS:29.7,LSA:26.7,LDP:18.4,LGR:10.2,LAD:8.2,LKP:1.9}],[1999,1,{LCS:29.7,LSA:23.7,LDP:21.6,LAD:10.4,LGR:9.1,LLE:3.8}],[2004,1,{LCS:35.8,LSA:25.4,LDP:14.9,LGR:11.5,LAD:9,LLE:2}],
 [2009,1,{LCS:37.3,LSA:23,LDP:14.3,LGR:11.5,LAD:7.7,LLE:3.6}],[2013,3,{LCS:33.7,LSA:20.3,LDP:18.2,LGR:10.1,LAD:6.6,LLE:4.9,LPI:2.9}],[2018,3,{LCS:28.3,LSA:17.6,LDP:16.9,LGR:15.1,LAD:8.3,LPI:6.4,LLE:5.5}],[2023,3,{LCS:29.2,LSA:18.9,LDP:18.7,LAD:9.3,LGR:8.6,LPI:6.7,LLE:3.9}],[2026,0,{LCS:29,LSA:20,LDP:18,LAD:10.5,LGR:8.5,LPI:6,LLE:4}]],
 spinta:{LKP:()=>.9+Math.max(0,50-approval())*.004,LAD:()=>.9+Math.max(0,50-approval())*.004},
 debito:[[1950,42],[1960,28],[1970,18],[1985,12],[1995,8],[2000,7],[2007,8],[2010,20],[2019,22],[2021,25]],
 volti:[[1954,0,'LCS','Joseph Bechel'],[1954,0,'LSA','Victor Bodding'],[1954,0,'LDP','Eugène Schaub'],[1958,1,'LCS','Pierre Friedrich'],[1959,1,'LCS','Pierre Werling'],[1959,3,'LSA','Henri Cravenne'],[1969,0,'LDP','Gaston Thoss'],[1970,3,'LSA','Antoine Wehrhahn'],[1974,3,'LCS','Jacques Santel'],[1974,3,'LSA','Lydie Schmidt-Weis'],[1977,1,'LKP','René Urbain'],[1980,3,'LDP','Colette Fleschner'],[1984,0,'LSA','Jacques Poost'],[1994,0,'LDP','Lydie Polfert'],[1994,0,'LGR','Jup Webel'],[1995,0,'LCS','Jean-Claude Junker-Weis'],[1999,0,'LSA','Robert Gobbels'],[1999,3,'LSA','Jean Asselmann'],[2004,3,'LDP','Claude Meischel'],[2014,0,'LCS','Claude Wieseler'],[2019,3,'LCS','Frank Engelmann'],[2020,0,'LSA','Paulette Lennert'],[2021,1,'LCS','Claude Wieseler']],
 fatti:FL,eventi:EL,
 guida:[['La storia lunga del Lussemburgo','Si parte dall’ottobre del 1945. Nel 1948 e nel 1951 si rinnovò solo mezza Camera, perciò quegli anni non si possono scegliere. I deputati sono 51, poi 52, 56, 59, 64 e infine 60 dal 1989. Governa quasi sempre una coppia di partiti: la domanda è quale dei due grandi sceglie l’altro, e quando i due più piccoli riescono a farne a meno. Dal 1999 si paga in euro.']]});
/* ---------- Malta ---------- */
const nuova=(da,a)=>()=>{if(!da.includes(S.elaw))return;S.elaw=a;S.elawPend=null;logm('Nuova legge elettorale: '+ELAWS[a].name.toLowerCase()+'.')};
const FM=[
 f('mt_wp66',1966,1,'muore','Il partito di mezzo, in mezzo','Troppo cattolici per i laburisti, troppo operai per gli altri. Avevano quattro deputati quando serviva un ponte; poi il ponte non è servito più.',{p:'MCW',verso:{MPL:.55,MPN:.35},piano:1}),
 f('mt_dn66',1966,1,'muore','I prudenti rientrano','Il loro capo scriveva libri bellissimi sull’isola di quando era ragazzo. Gli elettori li hanno comprati, e hanno votato per il partito grande.',{p:'MDN',verso:{MPN:.85},piano:1}),
 f('mt_pc71',1972,0,'muore','Una signora inglese in meno','Il partito che voleva restare amico di Londra aveva un giornale, una villa e una sola deputata: la padrona di tutti e due. Gli inglesi, intanto, stanno facendo i bagagli.',{p:'MPC',verso:{MPN:.8},piano:1}),
 f('mt_mdp',1985,2,'nasce','I terzi','In un Paese dove anche le bande musicali sono due per villaggio, un gruppo di professori fonda un terzo partito. Alla prima riunione ne arrivano trenta. Ventinove chiedono che non si dica in giro.',{n:'MDE',ref:'MT1987:MDE',da:{MPN:.003,MPL:.002},v:.4,piano:1}),
 f('mt_regola87',1987,0,'colpo','Chi ha più voti governa','Dopo cinque anni di Parlamento vuoto e di sedie tirate, i due partiti si sono messi d’accordo su una riga: se chi ha la maggioranza dei voti resta con meno seggi, ne riceve altri. In cambio la neutralità entra nella Costituzione. Due firme, due penne diverse.',{piano:1,se:()=>S.elaw==='mt62',non:'',fino:24,f:nuova(['mt62'],'mt87')}),
 f('mt_ad',1989,2,'cambia','Laburisti espulsi, ecologisti di ritorno','Un deputato laburista ha denunciato la corruzione del suo partito ed è stato messo fuori. Trova i trenta del terzo partito, che nel frattempo sono sessanta, e insieme piantano un albero.',{p:'MDE',n:'MAD',ref:'MT2003:MAD',o:{leader:'Wenzu Mintini'},guad:3,perd:1,si:'Diventare verdi',no2:'Restare i terzi'}),
 f('mt_pd',2016,2,'nasce','Due volte fuori','Una deputata è uscita dai laburisti, poi dal governo, poi ha fatto un partito contro la corruzione. Colore: arancione. Sede: il salotto.',{n:'MPD',o:{name:'Democratici Arancioni',leader:'Marlene Farrugiani',fam:'Contro la corruzione',color:'#e88a1a',pos:[0,-2,-5],sg:'PD'},da:{MPN:.025,MAD:.1,MPL:.005},v:1.5}),
 f('mt_adpd',2020,3,'fonde','Verde più arancione','Insieme fanno il due per cento. Separati lo facevano anche prima, ma in due sale.',{a:'MAD',b:'MPD',n:'MAD',ref:'MT:MAD',tieni:.9}),
 f('mt_genere',2021,3,'colpo','Dodici sedie in più','In Parlamento le donne sono nove su sessantasette. La riforma aggiunge fino a dodici seggi per il sesso meno presente, se entrano solo due partiti. Gli uomini hanno votato a favore: le sedie si aggiungono, nessuna si toglie.',{piano:1,se:()=>S.elaw==='mt87',non:'',fino:20,f:nuova(['mt87','mt62'],'mtv')}),
 f('mt_mom',2025,0,'nasce','Un professore e il suo slancio','Era già stato verde, indipendente e quasi europarlamentare. Ha ottant’anni, un partito nuovo e nessuna intenzione di moderare i toni.',{n:'MMO',ref:'MT:MMO',da:{MPN:.03,MAD:.3,MPL:.01},v:2.5})];
const EM=A.leggi('sgmt',`@1962|2|dir|Peccato mortale|Dal pulpito lo leggono ogni domenica: chi vota laburista, chi legge il loro giornale, chi va ai comizi commette peccato mortale. I morti dell’opposizione si seppelliscono in un campo senza croci che la gente chiama «l’immondezzaio».|101
-Chiedere alla Chiesa di fermarsi|2|ur-4 dem+.2|lav+5 stu+4 rur-4 pen-3|L’arcivescovo riceve la delegazione in piedi. La pace arriverà sette anni dopo, con una lettera di Roma.
-Non è affare dello Stato|-1|ur+2|rur+2 lav-3|Ai comizi laburisti le campane suonano a distesa, per ore.
-Dare ragione al vescovo|-3|dem-.3 ur+5|rur+5 pen+5 lav-7 stu-4|In un matrimonio si sposano in sacrestia, di sera, per punizione. Se lo ricorderanno tutti.
@1964|1|est|Indipendenti, ma come|Londra è d’accordo ad andarsene. Restano tre domande: se tenere la regina, se tenere la base e che cosa farà la Chiesa nella Costituzione. Si vota un referendum con la risposta già stampata.|100
-Indipendenza, regina e base per dieci anni|3|us+4 eu+3 gp+.05|cet+4 imp+3 lav-2|La notte del 21 settembre l’asta non vuole girare e la bandiera inglese resta su un minuto di più. Poi scende.
-Indipendenza piena, niente base|-1|us-6 gp-.15 dem+.1|stu+4 lav+2 imp-4|Libertà completa. E dodicimila stipendi inglesi in meno.
-Integrarsi nel Regno Unito|-4|us+5 eu+1|lav+1 rur-4 stu-3|Tre deputati maltesi a Westminster: l’idea era già fallita una volta. Fallisce di nuovo, con più educazione.
@1967|0|lav|La marina chiude il rubinetto|Londra taglia: un marinaio su tre se ne va, e con lui chi gli lavava le camicie e gli vendeva la birra. I bacini lavorano tre giorni a settimana.|001
-Alberghi al posto delle caserme|3|gp+.1 cost+.1|imp+4 gio+3 lav+1|Arrivano i primi turisti. Sono inglesi anche loro, ma pagano la camera.
-Tassare le navi inglesi finché non pagano|1|us-5 rev+.1|lav+5 imp-2|Le navi restano ferme davanti al porto per tre settimane. Poi Londra rallenta i licenziamenti.
-Biglietti per l’Australia|-3|gp-.08 un-5|gio-4 rur-2|In dieci anni parte un maltese su dieci. Al molo suona la banda.
@1971|2|est|L’affitto della base|Gli inglesi pagano cinque milioni di sterline l’anno per il porto migliore del Mediterraneo. Il governo ne chiede trenta, e intanto riceve un aereo libico pieno di tecnici. La NATO consulta la carta geografica.|001
-Trenta milioni, o fuori entro Natale|4|rev+.9 us-6 ru+2|lav+6 stu+2 imp-2|Si chiude a quattordici, il triplo di prima. Gli inglesi avevano già caricato i pianoforti.
-Dieci milioni e una data d’uscita|2|rev+.4 us-1|cet+3 lav+2|Un accordo da gentiluomini, con una calcolatrice sul tavolo.
-Lasciare l’affitto com’è|-3|us+5|imp+2 lav-5|A Londra brindano alla solida amicizia fra i due popoli.
@1974|3|ist|Da regina a repubblica|Dieci anni dopo l’indipendenza, sulle monete c’è ancora una signora che vive a Windsor. Con due terzi del Parlamento si può fare da soli.|000
-Repubblica, votata da tutti e due i partiti|4|dem+.2 us-1|lav+4 cet+3 stu+3|Il governatore diventa presidente: stesso palazzo, stesso ufficio, targa nuova. La regina manda gli auguri.
-Repubblica, ma prima un referendum|2|dem+.1|cet+2|Vince il Sì. Molti hanno chiesto se sulle monete ci andava il primo ministro.
-Tenere la regina|-2|us+3|pen+2 lav-4 stu-3|Costa poco e non disturba mai. È l’argomento migliore, e anche il peggiore.
@1977|2|soc|Medici fuori dalla porta|I giovani medici rifiutano due anni obbligatori in ospedale. Il governo li ha chiusi fuori e ha chiamato colleghi libici, palestinesi e cechi. Le corsie parlano sei lingue.|120
-Trattare e richiamarli|3|cost+.1|cet+4 pen+4 dip+4|Tornano in corsia dopo dieci settimane. I cechi restano un altro anno: trovano il mare.
-Resistere con i medici stranieri|-4|ur+4 cost+.05|cet-5 lav+2 dip-5|Va avanti per dieci anni. Metà di una generazione di medici lavora a Londra.
-Due anni pagati bene|1|cost+.2|cet+1 dip+2 pen+2|Firmano in settanta. Gli altri dicono che era una questione di principio, e poi chiedono quanto.
@1979|0|est|L’ultima nave|A mezzanotte del 31 marzo il contratto scade. Per la prima volta in centosettantanove anni, e per la prima volta dai Fenici, qui non ci sarà un soldato straniero. Né lo stipendio che portava.|001
-Festa grande e neutralità|4|us-3 dem+.1|lav+7 rur+2 imp-1|Un marinaio inglese e un pescatore si stringono la mano: ora è un monumento. L’opposizione non è venuta.
-Chiedere all’Italia di garantire la neutralità|4|eu+4 rev+.15|cet+3 imp+2|Roma paga e promette. Passa l’estate a chiedersi che cosa ha promesso.
-Affittare il porto al miglior offerente|-3|rev+.4 us-9 ru+5|imp-3 stu-2|I sovietici ci mettono il petrolio. L’ammiraglio americano, una nota.
@1979|3|sic|Il giornale in fiamme|Dopo un presunto attentato al primo ministro, una folla ha bruciato la redazione del giornale più antico dell’isola e devastato la casa del capo dell’opposizione. La polizia guardava.|011
-Arrestare chi ha appiccato il fuoco|3|ur-2 dem+.3|cet+5 stu+3 lav-3|Il giornale esce anche il giorno dopo: quattro pagine, stampate dalla concorrenza.
-«Gesto da condannare, ma comprensibile»|-7|dem-.5 ur+5|cet-7 lav+2 stu-5|La seconda metà della frase resta nei libri di scuola.
-Vietare le manifestazioni|-2|dem-.3 ur-1|cet-2 lav-2|Tre mesi senza cortei. Si va allo stadio, dove succede lo stesso.
@1980|2|eco|La piattaforma e la cannoniera|Una piattaforma italiana cerca petrolio per Malta a cento chilometri da qui. È arrivato un sommergibile libico: smettere, o si spara. I libici sono gli amici che regalavano il petrolio.|100
-Fermarsi e andare alla Corte dell’Aia|3|us+3 eu+2 un-2|cet+3 stu+2|La Corte impiega cinque anni a tirare una riga sul mare. Sotto la riga, finora, niente.
-Chiedere navi all’Italia|1|eu+5|cet+2 lav-1|Arrivano una fregata e due elicotteri. I libici si ricordano di un impegno altrove.
-Scusarsi con Tripoli|-4|ru+1 rev+.1|lav-1 cet-4 stu-3|Il petrolio resta a sconto. Lo sconto si vede in faccia a tutti.
@1984|2|soc|O gratis, o niente|Il governo vuole che le scuole cattoliche smettano di far pagare la retta, o chiudano. Trentamila bambini a casa, messe all’aperto, maestre che fanno lezione in garage. Lo slogan dell’arcivescovo è uno solo: «Siamo una cosa sola».|101
-Gratis, e paga lo Stato|4|cost+.25 ur-3|pre+5 lav+3 pen+2 cet+2|I preti insegnano, lo Stato versa. Nessuno ha perso, e tutti e due dicono di avere vinto.
-Chiuderle finché non cedono|-6|ur+7 dem-.2|lav+2 rur-7 cet-6|Le lezioni continuano nei salotti. Un ministro manda i figli in quello accanto.
-Lasciarle com’erano|-1|ur-1|cet+4 rur+4 lav-5|La retta resta. Anche la fila di chi non può pagarla.
@1985|3|sic|Un aereo a Luqa|Un Boeing egiziano dirottato è fermo in pista da ieri con novanta persone. Ogni quarto d’ora il capo dei dirottatori chiede carburante e, per averlo, spara a un passeggero. Al Cairo hanno un commando già in volo.|111
-Dare il carburante|0|us-4|pen+1 cet-1|L’aereo riparte. Atterra altrove, con lo stesso problema e meno ostaggi.
-Trattare ancora una notte|2||cet+2 stu+1|All’alba i dirottatori ne fanno scendere undici. Il resto è fatica, e non finisce su nessun manifesto.
-Lasciar fare al commando egiziano|-7|us+1 ur+2|cet-5 pen-5|Entrano dalla stiva con troppo esplosivo. Sessanta morti in pochi minuti, quasi tutti per il fumo.
@1998|1|gov|Il vecchio e il molo|Un solo seggio di maggioranza, e su quel seggio siede l’ex capo del partito: ha ottantadue anni, la voce di sempre e un’opinione su un porticciolo di lusso a casa sua. Ha parlato sei ore. Voterà contro.|010
-Ritirare il porticciolo|1|gp-.03|lav+2 imp-3|Il vecchio vince. Il porticciolo si farà lo stesso, con altri, l’anno dopo.
-Farne una questione di fiducia|-5|un-10 ur+2|lav-4 cet+1|Cade tutto: il porto, il governo e una legislatura di ventidue mesi.
-Cederne metà al quartiere|3|un-4 cost+.03|lav+3 imp-1|Un molo per gli yacht e uno per le barche dei nonni. Lo inaugurano in due giorni diversi.
@2011|1|dir|L’ultimo Paese senza divorzio|In Europa il divorzio manca solo qui e in Vaticano. Un deputato del partito di governo ha presentato la proposta senza avvisare nessuno. Il primo ministro dice che voterà secondo coscienza, e la coscienza dice No.|001
-Referendum, e si rispetta il risultato|4|dem+.3 ch+.05|stu+5 gio+5 cet+2 rur-3|Vince il Sì con il cinquantatré per cento. Dopo quattro anni di separazione si può ricominciare.
-Referendum, ma in aula si vota No|-5|ch-.1|gio-5 stu-5 rur+4 pen+2|La legge passa lo stesso. Il capo del governo resta nella foto, dalla parte sbagliata della parola «storico».
-Rinviare|-2|dem-.1|rur+3 stu-4 gio-3|Chi può va a divorziare a Londra. È un viaggio di nozze al contrario.
@2014|0|eco|Passaporti in vendita|Un passaporto europeo per seicentocinquantamila euro, senza obbligo di abitare qui. Hanno già telefonato russi, cinesi e un fabbricante di yacht. Bruxelles chiede se la cittadinanza si possa mettere in vetrina.|121
-Venderli, con un anno di residenza|-1|rev+.6 eu-7|imp+5 stu-3 cet-1|Gli appartamenti in affitto ai milionari hanno la luce sempre spenta. Undici anni dopo la Corte europea dirà basta.
-Venderli in silenzio|-4|rev+.8 eu-12 dem-.2|imp+5 stu-5 cet-3|La lista dei nomi doveva restare segreta. La pubblica un giornale, in ordine alfabetico.
-Non si vendono|3|eu+5|cet+3 stu+4 imp-4|Il broker fa le valigie e prende casa a Cipro.
@2017|3|scan|Una macchina bianca a Bidnija|La giornalista che scriveva di tangenti, società a Panama e petrolio è morta nella sua auto, per una bomba sotto il sedile. Mezz’ora prima aveva pubblicato l’ultima riga: «Ci sono truffatori ovunque guardi. La situazione è disperata».|012
-Un’inchiesta pubblica e indipendente|4|dem+.3 eu+4 ur+1|stu+5 cet+4 lav-2|Ci vorranno quattro anni. Il rapporto dirà che lo Stato aveva creato un clima di impunità, con questa parola.
-Una taglia da un milione|0|eu-1|cet+1|In dieci arrestati, tre erano quelli giusti. Chi li ha pagati non c’è.
-«Era una mia avversaria, ma»|-7|dem-.3 eu-5|stu-7 cet-5|Ogni notte qualcuno porta fiori davanti al tribunale. Ogni mattina qualcuno li fa togliere.
@2021|2|eco|La lista grigia|È il primo Paese dell’Unione europea a finirci: controlli deboli sul denaro sporco. Le banche straniere chiudono i conti, e una su quattro delle società di scommesse guarda gli affitti a Dubai.|010
-Nuove leggi e processi veri|3|eu+6 cost+.05 prem-10|cet+4 imp-1|Fuori dalla lista in un anno esatto: un record. Anche questo finisce nei dépliant.
-Uscirne con il minimo|1|eu+1 prem+5|imp+2|Spuntate cinquantotto caselle su cinquantotto. Nella cinquantanovesima c’era la domanda.
-È una congiura dei concorrenti|-4|eu-7 prem+30|imp-3 cet-3|I concorrenti ringraziano.`);
A.add('MT',{nome:'Malta',da:1962,solo:1,cap:[['MT1962',-256],['MT1987',-155],['MT2003',-91],['MT',0]],euro:2008,
 nom:{},veti:{MPL:['MPN','MCW','MDN','MPC'],MPN:['MPL'],MCW:['MPL'],MDN:['MPL'],MPC:['MPL'],MPD:['MPL']},gov0:{},monB:MM,
 /* k = quante lire valeva allora un euro di oggi; PIL in miliardi di lire */
 mon:[[-256,{k:.045,gdp:.046}],[Q(1971),{k:.056,gdp:.09}],[Q(1976),{k:.082,gdp:.18}],[Q(1981),{k:.115,gdp:.46}],[-155,{k:.13,gdp:.66}],[-91,{k:.24,gdp:1.95}],[0,{k:.4293,gdp:11.4}]],
 econ:[[1966,{gpot:6,ustar:5.5,pit:2,rn:4.5}],[1975,{gpot:9,ustar:4.5,pit:5.5,rn:4.5}],[1982,{gpot:2,ustar:8.5,pit:2.5,rn:5}],[1994,{gpot:5,ustar:5.8,pit:3.3,rn:5}],[2009,{gpot:3,ustar:6.5,pit:2.2,rn:2.5}],[2016,{gpot:6.2,ustar:4,pit:1.8,rn:1.5}]],
 camere:[[1971,0,'MT1962#55'],[1976,1,'MT1987'],[2021,3,'MT']],
 voti:[[1962,0,{MPN:42,MPL:33.8,MCW:9.5,MDN:9.3,MPC:4.8}],[1966,0,{MPN:47.9,MPL:43.1,MCW:6,MPC:1.4,MDN:1.3}],[1971,1,{MPL:50.8,MPN:48.1,MPC:1}],[1976,2,{MPL:51.5,MPN:48.5}],[1981,3,{MPN:50.9,MPL:49.1}],[1987,1,{MPN:50.9,MPL:48.9,MDE:.2}],[1992,0,{MPN:51.8,MPL:46.5,MAD:1.7}],[1996,3,{MPL:50.7,MPN:47.8,MAD:1.5}],[1998,2,{MPN:51.8,MPL:47,MAD:1.2}],[2003,1,{MPN:51.8,MPL:47.5,MAD:.7}],
 [2008,0,{MPN:49.3,MPL:48.8,MAD:1.3}],[2013,0,{MPL:54.8,MPN:43.3,MAD:1.8}],[2017,1,{MPL:55,MPN:42.1,MPD:1.6,MAD:.8}],[2022,0,{MPL:55.1,MPN:41.7,MAD:1.6}],[2026,0,{MPL:50,MPN:45,MMO:2.5,MAD:1.5}]],
 spinta:{},debito:[[1971,18],[1980,9],[1992,32],[1998,53],[2008,62],[2012,66],[2019,40],[2021,54]],
 volti:[[1977,1,'MPN','Edward Fenech Azzopardi'],[1984,3,'MPL','Carmelo Mifsud Borg'],[1992,1,'MPL','Alfred Santucci'],[1999,3,'MAD','Harry Vassallini'],[2004,0,'MPN','Lawrence Gonzini'],[2008,1,'MPL','Joseph Muscatelli'],[2008,2,'MAD','Arnold Cassar'],[2009,3,'MAD','Michael Brigugli'],[2013,1,'MPN','Simon Busuttini'],[2013,3,'MAD','Arnold Cassar'],[2017,2,'MPN','Adrian Delicata'],[2017,2,'MAD','Carmel Cacopardi'],[2020,0,'MPL','Robert Abelli'],[2020,3,'MPN','Bernard Grechi']],
 fatti:FM,eventi:EM,
 guida:[['La storia lunga di Malta','Si parte dal febbraio del 1962, quando l’isola torna ad avere un suo Parlamento, due anni prima dell’indipendenza. I primi anni hanno cinque partiti, poi ne restano due: da allora si vince per qualche migliaio di schede. Fino al 1987 chi ha più voti può perdere; poi la regola cambia. I deputati sono 50, poi 55, 65 e, dal 2022, 79 con i seggi per l’equilibrio fra uomini e donne. In Europa si entra nel 2004, con l’euro dal 2008.']]});
})();
