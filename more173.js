/* ===== v170: la storia lunga della Spagna, 1977–oggi =====
   Percentuali elettorali: Wikipedia (en), raccolte il 25/12/2026; date dei partiti principali confrontate con le schede di Wikipedia il 26/12/2026; le altre e i fatti d’epoca a memoria. Nomi e volti di fantasia; quelli veri stanno nell'Excel («ESLUNGA» e capitoli).
   PIL, prezzi e debito tra un capitolo e l'altro sono stime. */
(function(){
const A=SAGA171,L=A.loc,q=k=>L(k)?A.quota(L(k)):0,ingov=k=>{const p=L(k);return !!(p&&S.gov&&(S.gov.pm===p||S.gov.cab.includes(p)||S.gov.sup.includes(p)))},capo=k=>S.gov&&S.gov.pm===L(k);
const U=d=>S.unrest=clamp((typeof S.unrest==='number'?S.unrest:8)+d,0,100),hit=(k,m)=>{const p=L(k);if(p)A.metti(p,A.quota(p)*m)};
const f=(id,y,q,k,h,x,o)=>({id,y,q,k,h,x,...o});
const FATTI=[
 f('es_psp',1978,1,'fonde','I professori entrano nel partito','La campagna è costata troppo e i debiti sono più dei deputati. {PSV} si scioglie dentro {PSE}: il vecchio professore avrà la candidatura a sindaco di Madrid.',{a:'PSE',b:'PSV',n:'PSE',tieni:.9,piano:1}),
 f('es_abertzale',1978,1,'nasce','Una sigla per chi dice no a tutto','Nei Paesi Baschi quattro gruppi della sinistra indipendentista fanno una lista sola. Prende voti, elegge deputati e li lascia a casa.',{n:'AE',ref:'ES1982:AE',reg:1,o:{leader:'Telmo Zabaleta'},v:.9,piano:1}),
 f('es_andalus',1979,0,'nasce','Anche il Sud vuole un partito suo','Se ce l’hanno i catalani, dicono a Siviglia, perché noi no. Verde e bianco, garofano all’occhiello e molta collera per i treni.',{n:'PSA',reg:1,o:{name:'Partido Andaluz',leader:'Alejandro Rosas',fam:'Regionalisti andalusi',color:'#1f8a4c',pos:[-3,-2,-4],only:['AN'],sg:'PSA'},da:{PSE:.03},v:1.7,piano:1}),
 f('es_camicie',1979,0,'nasce','I nostalgici si contano','Un notaio in camicia blu promette che «loro» torneranno. Un seggio, a Madrid.',{n:'FNU',o:{name:'Fuerza y Tradición',leader:'Blas Pinares',fam:'Nostalgici della dittatura',color:'#27304f',pos:[3,9,9],sg:'UN'},da:{UP:.12},v:2,piano:1}),
 f('es_ucd',1982,0,'colpo','Il partito della transizione va in pezzi','Democristiani, liberali e socialdemocratici stavano insieme per fare una Costituzione. La Costituzione è fatta. Ogni settimana un deputato cambia gruppo.',{se:()=>!!L('UD')&&q('UD')>.12&&(A.gov('UD')>.12||ingov('UD')),non:'I centristi non hanno governato abbastanza a lungo per litigare: il partito della transizione resta in piedi.',fino:3,f:()=>{const p=L('UD');hit('UD',p===S.me?.62:.36);S.P[p].ch=clamp(S.P[p].ch-1.2,0,10);if(p===S.me)S.unity=clamp(S.unity-14,0,100)}}),
 f('es_cds',1982,2,'scinde','L’uomo della transizione se ne va','L’ex premier lascia il partito che ha fondato. Un tavolo, dodici sedie e la sua fotografia: ricomincia da lì.',{p:'UD',n:'CDS',da:{UD:.24},ref:'ES1982:CDL',v:2.8,casa:1,se:()=>S.saga.f.es_ucd===1,non:''}),
 f('es_camicie82',1982,3,'muore','Il notaio spegne la luce','Un seggio perso e pochi soldi. Gli iscritti più giovani restano a cantare davanti alla porta chiusa.',{p:'FNU',verso:{UP:.7},piano:1}),
 f('es_ucd83',1983,0,'muore','I centristi chiudono','Sei anni fa governavano. Adesso vendono i mobili per pagare i debiti con le banche.',{p:'UD',verso:{UP:.6,CDS:.25,UC:.04},se:()=>q('UD')<.12&&!capo('UD'),non:'I centristi hanno ancora voti e sedi: nessuno chiude.',fino:4}),
 f('es_iu',1986,1,'cambia','Dopo il No alla NATO','Chi ha fatto campagna contro l’alleanza militare resta insieme. I comunisti ci mettono le sedi, gli altri il nome nuovo.',{p:'PC',n:'PC',ref:'ES2011:PC',o:{leader:'Gerardo Iglesuela',color:'#a31d2d'},guad:1.15,si:'Aprire a ecologisti e pacifisti',no2:'Restare soltanto comunisti'}),
 f('es_popolari',1989,0,'cambia','La destra si sposta di due passi','Il vecchio ministro ha capito che con lui non si vince. Cambia il nome, cerca un erede giovane e gli consegna una lettera di dimissioni senza data. L’erede la strappa.',{p:'UP',n:'UP',ref:'ES2011:UP',o:{leader:'José María Azcona',pos:[5,4,1]},guad:1.22,si:'Un partito popolare, europeo',no2:'Tenere il nome e i vecchi amici',perd:.93}),
 f('es_cds94',1994,2,'muore','Il centro non esiste più','Diciannove seggi, poi quattordici, poi nessuno. L’uomo della transizione era già andato a casa.',{p:'CDS',verso:{UP:.55,PSE:.25},piano:1}),
 f('es_erc',1996,3,'colpo','Barcellona, un’altra generazione','A sinistra gli indipendentisti litigano, espellono e ricominciano. Quando finiscono sono più giovani e non hanno più pazienza.',{piano:1,se:()=>!!L('EC'),non:'',f:()=>{const p=L('EC');S.P[p].ch=clamp(S.P[p].ch+1,0,10)}}),
 f('es_batasuna',2003,0,'colpo','Fuori legge','Il Tribunale supremo scioglie la sinistra indipendentista basca: non ha mai condannato un attentato. Alle prossime elezioni la scheda si vota lo stesso, in bianco.',{se:()=>!!L('AE')&&L('AE')!==S.me,non:'',piano:1,f:()=>hit('AE',.25)}),
 f('es_upyd',2007,2,'nasce','Una deputata scomoda','Ha lasciato i socialisti dopo trent’anni. Vuole uno Stato solo, una legge elettorale nuova e l’ultima parola.',{n:'UPD',ref:'ES2011:UD',da:{PSE:.02,UP:.01},v:1.2,casa:1}),
 f('es_vox',2013,3,'scinde','Chi pensa che la destra sia diventata molle','Un ex consigliere basco, cresciuto con la scorta, lascia i popolari. Alla prima conferenza stampa i giornalisti sono nove.',{p:'UP',n:'AVZ',da:{UP:.012},ref:'ES2016:AVZ',v:.3,casa:1}),
 f('es_podemos',2014,0,'nasce','Professori con la coda di cavallo','Tre anni fa occupavano la piazza e dicevano: «Non ci rappresentano». Adesso si candidano loro, dopo una campagna fatta quasi tutta nei salotti televisivi.',{n:'AC',ref:'ES2016:AC',da:{PSE:.14,PC:.3},v:9,casa:1,se:()=>E().u>12||approval()<44||(S.unrest||0)>24,non:'Le piazze si erano riempite e poi svuotate. Senza rabbia da raccogliere, i professori tornano a insegnare.',fino:6}),
 f('es_ciudadanos',2014,3,'nasce','Da Barcellona al resto del Paese','Un avvocato che si era spogliato su un manifesto elettorale per farsi notare. Ora si veste benissimo e promette di ripulire tutto senza rompere niente.',{n:'CS',ref:'ES2016:CDL',da:{PSE:.03,UP:.05,UPD:.5},v:5,casa:1}),
 f('es_andalus15',2015,2,'muore','Il partito del Sud chiude','Dopo cinquant’anni di congressi, l’ultimo dura una mattina. Il Sud continua ad aspettare i treni.',{p:'PSA',verso:{PSE:.5},piano:1}),
 f('es_conv',2016,2,'cambia','Un nome che scotta','Conti in Svizzera del fondatore, sedi sequestrate. I nazionalisti catalani cambiano nome e, già che ci sono, idea: adesso vogliono andarsene.',{p:'UC',n:'UC',ref:'ES2016:UC',o:{leader:'Francesc Homet'},piano:1}),
 f('es_unidos',2016,1,'fonde','Il patto delle bottiglie','I capi delle due sinistre si abbracciano per strada davanti a due birre. Insieme, dicono, si supera il partito socialista.',{a:'AC',b:'PC',n:'AC',ref:'ES2016:AC',tieni:.85}),
 f('es_upyd16',2016,1,'muore','L’ultima parola','Il partito della deputata scomoda ha perso tutto in un anno, soprattutto verso chi gli assomigliava troppo.',{p:'UPD',verso:{CS:.7,UP:.2},piano:1}),
 f('es_cs23',2023,1,'muore','Gli arancioni saltano un giro','Quattro anni fa valevano quattro milioni di voti e non vollero governare. Alle elezioni di luglio non si presentano nemmeno.',{p:'CS',verso:{UP:.75,PSE:.1},se:()=>q('CS')<.09,non:'Gli arancioni hanno ancora voti da difendere: si presentano.',fino:3}),
 f('es_sumar',2023,1,'cambia','La ministra del lavoro somma','Quindici sigle in dieci giorni di trattative, compresa quella che le aveva dato il posto. Firma tardi e senza sorridere.',{p:'AC',n:'PC',ref:'ES:PC',o:{leader:'Jimena Daza'},si:'Entrare nella nuova piattaforma',no2:'Restare con il proprio simbolo',perd:.85})];
/* ---------- fatti d'epoca ---------- */
const X={};
const EV=A.leggi('sges',`@1977|3|eco|Quattro giorni alla Moncloa|I prezzi salgono del ventisei per cento e gli scioperi non si contano più. Si potrebbero chiudere tutti i partiti in una stanza, comunisti compresi, e uscirne con un patto: meno aumenti di salario, più diritti.|000
-Un patto con tutti|6|shock-3 ur-7 cost+.15 gp+.05|cet+4 imp+3 lav+1 pen+2|Firmano quasi tutti. Il capo comunista offre una sigaretta all’ex ministro della dittatura, che non fuma.
-Stretta sui salari per decreto|-3|shock-3.5 ur+8|imp+5 lav-7|I prezzi rallentano. Le fabbriche pure, perché sono ferme.
-Niente patto: decide il mercato|-4|shock+1.5 dem+.3|imp+2 lav-2 pen-4|A Natale un chilo di patate costa come un’ora di lavoro. Si ricomincia a contrattare, ma arrabbiati.
@1978|3|gov|Una Costituzione per tutti|Sette deputati hanno discusso per un anno, qualche volta a cena. Una monarchia che non comanda, diritti per tutti, e una parola che ha richiesto più tempo delle altre: «nazionalità».|001
-In campagna per il Sì|7||cet+4 stu+4 lav+2 rur-1|.
-Sì, ma senza le «nazionalità»|-1|ur+4|rur+4 pen+2 stu-2|.
-Libertà di voto|0||cet-1|.
@1979|2|gov|Chi comanda a Barcellona e a Bilbao|I catalani vogliono indietro il governo che la dittatura aveva abolito, i baschi anche le tasse. I generali leggono le bozze con la matita rossa.|001
-Statuti larghi, a chi li chiede|4|cost+.1 ur-4 mi-7|cet+2 rur-1 stu+2|Due referendum, due Sì. A Madrid un generale chiede se adesso serve il passaporto per la Diagonale.
-Le stesse competenze per tutti, piano|2|cost+.12 mi-2|cet+2 dip+3|«Caffè per tutti», dice un ministro. Diciassette governi, diciassette televisioni.
-Un decentramento soltanto amministrativo|-4|ur+9 mi+6|rur+4 stu-4|Le caserme brindano. A Bilbao gli scioperi durano un mese.
@1980|1|sic|Una bara ogni quattro giorni|Quest’anno i terroristi baschi hanno già ucciso più che in tutta la dittatura: guardie, militari, un barbiere. Ai funerali si grida contro il governo.|001
-Polizia e giudici, dentro la legge|2|cost+.05 mi-4|cet+2 stu+3 rur-2|Lento, noioso e pieno di sconfitte. Tra trent’anni si dirà che ha funzionato.
-Mano libera ai servizi|-5|ur+6 mi+6 ch-.12 pul-.1|rur+5 stu-6 cet-2|Oltre confine qualcuno comincia a sparare anche da questa parte. Le ricevute delle spese, purtroppo, verranno conservate.
-Offrire una via d’uscita a chi lascia le armi|3|ur-3 mi-8|stu+3 cet+1 rur-5|Una delle due bande si scioglie. L’altra risponde con una bomba.
@1981|0|gov|Tutti a terra|Durante il voto di fiducia un colonnello con il tricorno è entrato in Aula e ha sparato al soffitto. A Valencia ci sono i carri armati in strada. In tre non si sono buttati sotto i banchi. È notte e nessuno sa con chi stiano le caserme.|000
-Resistere e chiamare i generali uno per uno|6||stu+4 cet+4 rur-1|.
-Trattare la resa, senza vendette|0||cet+1 stu-3 rur+3|.
-La piazza davanti al Parlamento|2|ur+10|stu+6 lav+4 pen-2|.
@1981|2|soc|Si può divorziare|Per quarant’anni il matrimonio è durato quanto la dittatura e anche di più. I vescovi hanno scritto a ogni deputato.|002
-Approvare il divorzio|3|ur+1|stu+5 gio+5 cet+3 pen-3 agr-2|I giudici si aspettavano una valanga. Arrivano soprattutto coppie che non si parlano dal 1960.
-Solo in casi gravi|1||cet+2 pen+1 stu-2|Bisogna dimostrare la colpa. Gli investigatori privati assumono.
-Rimandare|-3||pen+3 agr+2 stu-5 gio-5|Il testo dorme in commissione. Chi può divorzia in Messico, per posta.
@1981|3|est|Entrare nella NATO?|Il premier vuole firmare subito, prima delle elezioni: chi viene dopo potrebbe non volere. Nei quartieri compare una scritta: «NATO, di entrata No».|100
-Entrare subito|-2|nato ur+6|imp+3 stu-6 lav-3 cet+1|In maggio siete il sedicesimo membro. L’opposizione promette un referendum. Se ne pentirà.
-Aspettare il voto dei cittadini|3|us-7|stu+4 lav+2|A Washington prendono nota. Le basi americane, intanto, restano dove sono dal 1953.
-Neutrali|1|us-14 ru+4 mi-6|stu+5 lav+3 imp-3|I pacifisti festeggiano. Chi tratta l’ingresso in Europa scopre che le due porte hanno la stessa maniglia.
@1985|2|soc|Tre casi in cui non è reato|Trecentomila donne l’anno abortiscono a Londra o in una cucina. La legge permetterebbe tre soli casi: violenza, malattia, pericolo per la madre.|002
-I tre casi|2|ur+3|stu+5 gio+4 cet+1 pen-4 agr-3|I medici che accettano si contano sulle dita. Le donne imparano quali città chiamare.
-Libera nelle prime dodici settimane|-1|ur+6|stu+7 gio+5 pen-6 agr-5|La legge più larga d’Europa e i vescovi più arrabbiati.
-Lasciare tutto com’è|-2||pen+4 agr+3 stu-6 gio-5|L’aereo del venerdì per Londra resta pieno.
@1988|3|eco|Il giorno in cui si spense la televisione|I sindacati hanno rotto con il governo sul lavoro dei giovani. Alla mezzanotte del 14 dicembre un tecnico ha tolto la corrente alla televisione di Stato: è cominciato lo sciopero più riuscito della storia.|012
-Ritirare il piano e aprire la borsa|3|cost+.35 ur-8|lav+6 gio+5 pen+4 imp-3|Pensioni e sussidi crescono. I sindacati, che non credevano di vincere, non sanno che cosa chiedere dopo.
-Trattare, senza ritirare|0|cost+.12 ur-2|lav+1 cet+1|Sei mesi di tavoli. Alla fine tutti firmano qualcosa che nessuno rivendica.
-Tenere duro|-6|ur+9 gp+.05|lav-7 gio-6 imp+4|Otto milioni a casa e il governo che parla di normalità. L’amicizia col sindacato fondato dallo stesso tipografo è finita.
@1992|0|eco|L’anno di tutte le feste|Un’Olimpiade a Barcellona, un’Esposizione universale a Siviglia, un treno ad alta velocità tra due città che si odiavano. Mancano poche settimane e parecchi cantieri.|001
-Finire tutto, bene|5|t.4x4 gp+.05|cet+4 imp+3 gio+3|La freccia dell’arciere accende il braciere. O così sembra dalla tribuna.
-Finire tutto, e in fretta|1|t.6x4 gp+.03 pul-.08|imp+4 cet+1|Il padiglione delle scoperte ha preso fuoco e la replica di una caravella è affondata al varo. Il resto riesce benissimo.
-Tagliare le spese per le feste|-5|t-.2x3|cet-4 gio-4 pen+1|I conti ringraziano. Il mondo viene lo stesso, e trova le impalcature.
@1992|3|eco|La peseta sotto assedio|Un finanziere a Londra ha già fatto cadere la sterlina e la lira. La peseta è la prossima. La disoccupazione è al venti per cento.|000
-Svalutare e ripartire|1|shock+1 dem+1.2 gp+.1|imp+3 lav+1 pen-2|Tre svalutazioni in nove mesi. Le arance tornano convenienti, i viaggi a Londra no.
-Difendere il cambio|-4|dem-1.2 prem+30|imp-4 lav-3 cet-1|Si brucia metà delle riserve per difendere una cifra. Cade comunque, a novembre.
-Svalutare, e insieme cambiare il lavoro|-1|shock+1 dem+.8 gp+.22 ur+6|imp+6 gio-5 lav-5|Nascono i contratti a termine per tutti. I giovani trovano lavoro ogni sei mesi.
@1994|1|scan|Il capo della polizia è scappato|Il primo civile a comandare la Guardia civile è sparito con due valigie. Aveva preso percentuali anche sulle caserme. Intanto un giudice riapre il fascicolo sugli squadroni della morte.|100
-Dimissioni e carte ai giudici|2|pul+.15 ch-.05|cet+4 stu+4|Lo trovano dopo dieci mesi, in un aeroporto del Laos o forse a Bangkok: anche la consegna è un imbroglio.
-Una commissione d’inchiesta|0|pul+.05|cet+1 stu-1|Sei mesi di sedute. Tutti hanno saputo dai giornali.
-«Non ne sapevo niente»|-7|ch-.25 pul-.12 ur+4|cet-5 stu-5|Per anni il Paese risponderà così anche a chi chiede l’ora.
@1997|2|sic|Quarantotto ore|I terroristi hanno rapito un consigliere comunale di ventinove anni che suonava la batteria. Se entro sabato alle quattro i detenuti baschi non tornano vicino a casa, lo uccidono.|000
-Non trattare, e chiamare la gente in piazza|5|ur-4|cet+5 rur+4 stu+3|Sei milioni di persone con le mani dipinte di bianco. Lo uccidono lo stesso. Quel sabato, però, comincia la loro sconfitta.
-Guadagnare tempo con un gesto|0|mi-5|stu+1 rur-4 cet-1|Due trasferimenti annunciati, nessuno creduto. Lo uccidono lo stesso.
-Leggi speciali|-1|ur+3 dem+.1 mi+4|rur+4 stu-4|Passano in una settimana, sull’onda del lutto. Alcune le annulleranno a Strasburgo.
@2002|3|soc|Fili di plastilina|Una petroliera vecchia di ventisei anni si è rotta al largo della Galizia. Un porto le ha detto di no, un altro anche. Ora affonda a duecentocinquanta chilometri, e la costa è nera per centinaia.|001
-Esercito, scienziati e verità|5|t.3x5 ch+.04|agr+5 cet+3 stu+3|Tute bianche e pale. I volontari arrivano prima dei soldati, ma almeno qualcuno porta i panini.
-«Escono solo dei piccoli fili»|-8|ch-.3 ur+6|agr-6 stu-6 cet-3|Il ministro parla di plastilina. I fili pesano sessantamila tonnellate.
-Risarcire subito i pescatori|2|t.35x4|agr+6 cet+1 stu-2|Assegni in un mese, quasi un record europeo. Qualcuno dice che è per farli stare zitti.
@2003|0|est|La foto delle Azzorre|Stati Uniti e Regno Unito invadono l’Iraq e cercano compagnia. Una foto su un’isola portoghese costa poco. Nove spagnoli su dieci, dicono i sondaggi, non vogliono la guerra.|210
-Nella foto, e con i soldati|-9|us+12 eu-5 ur+9 cost+.03|imp+1 rur+1 stu-9 gio-8 cet-4|Tre uomini in giacca scura sorridono al vento. Nelle capitali europee la foto è appesa accanto alle freccette.
-Appoggio a parole|-2|us+3|stu-3 cet-1|Una dichiarazione firmata da otto governi. I manifestanti non notano la differenza.
-No alla guerra|7|us-12 eu+5|stu+7 gio+6 cet+3 rur-2|L’ambasciatore americano annulla una cena. In piazza ballano.
@2004|0|sic|Dieci zaini|Tre giorni prima delle elezioni, dieci bombe su quattro treni di pendolari: centonovantatré morti. Al governo converrebbe che fossero stati i baschi. In un furgone la polizia ha trovato un nastro in arabo.|001
-Dire quello che si sa, ora per ora|6||cet+5 stu+5 rur+1|.
-Insistere sulla pista basca|-9||stu-8 cet-6 gio-6 rur+2|.
-Sospendere la campagna e tacere|0||cet+1 stu-1|.
@2005|2|soc|«Cittadini più decorosi»|Il Codice civile cambierebbe di poche parole: il matrimonio ha gli stessi effetti, dello stesso sesso o no. Sarebbe il terzo Paese al mondo.|002
-Matrimonio per tutti, con le adozioni|5|ur+3|stu+7 gio+7 cet+2 pen-3 agr-2|Si sposano a migliaia il primo anno. Al Paese, il lunedì dopo, non è successo niente.
-Unioni civili|1||cet+2 stu-2 gio-2 pen+1|Gli stessi diritti con un nome diverso. È il nome, però, che volevano.
-Rinviare|-3||pen+3 agr+2 stu-6 gio-6|I vescovi in piazza ringraziano con gli striscioni.
@2006|1|gov|Nazione, nel preambolo|Il Parlamento catalano ha votato uno Statuto nuovo: più tasse in casa, più tribunali, e la parola «nazione». In Aula se ne discute fino alle virgole.|112
-Approvarlo, quasi intero|1|cost+.08 ur-2|cet+1 stu+2 rur-5|Il referendum passa. Quattro anni dopo i giudici ne cancelleranno un pezzo, e un milione di persone scenderà in strada.
-Approvarlo dopo averlo limato|2|cost+.04|cet+2 rur-2|Lo limano di notte, alla Moncloa, fumando. «Nazione» finisce nel preambolo, dove non fa male a nessuno.
-Respingerlo|-2|ur+7|rur+5 stu-3 cet-1|Applausi a Madrid. A Barcellona chi parlava di autonomia comincia a parlare d’altro.
@2007|1|eco|Il mattone|Si costruiscono più case che in Francia, Germania e Italia messe insieme. Le città finiscono in campi di gru. La banca centrale scrive note preoccupate che nessuno legge.|112
-Frenare i mutui e il suolo facile|-4|dem-.8 gp+.12 cost-.05|imp-6 cet-3 gio+4|I costruttori vi tolgono il saluto. Tra due anni, chi sa contare, ve lo ridarà.
-Mettere da parte l’avanzo|1|t-.5x6|cet+1 gio-1|Il cassetto è pieno. Non basterà, ma ce l’avevano in pochi.
-Finché dura|4|dem+.9 gp-.12 ur-2|imp+5 lav+3 gio-2|Ai cantieri si guadagna più che all’università. Un aeroporto apre senza aerei.`,X);
const naz=(b,k)=>clamp(b+k+gauss()*.015,.4,.97);
const cost=(si,k)=>()=>{const y=naz(.918,k);logm('Referendum sulla Costituzione: Sì '+pct(y)+'.');ch(S.gov.pm,si?.1:-.05);U(-4);return 'Il 6 dicembre vince il Sì con il '+pct(y)+'. Nei Paesi Baschi più della metà resta a casa. In un’intervista chiedono a un pastore che cosa cambia: «Domani mungo lo stesso, ma se mi va lo dico».'};
X['sges19783:0']=cost(1,.01);X['sges19783:1']=cost(0,-.05);X['sges19783:2']=cost(0,-.02);
/* 23 febbraio 1981: decide quanto le caserme si fidano della democrazia */
const golpe=(b,w)=>()=>{const m=S.mil==null?55:S.mil,ok=RNG()<clamp(b+m*.004-w*.002*(S.unrest||0),.6,.985);if(ok){S.mil=clamp(m+12,5,98);ch(S.gov.pm,.18);logm('Il colpo di Stato fallisce.');return 'All’una e un quarto il re compare in televisione in uniforme: gli ordini sono di difendere la Costituzione. A mezzogiorno i deputati escono, stropicciati. Il colonnello firma la resa sul cofano di una Land Rover.'}
 S.mil=clamp(m-14,5,98);U(14);satG({stu:-4,cet:-3});ch(S.gov.pm,-.2);logm('Il colpo di Stato si chiude con un patto oscuro.');return 'Finisce all’alba, ma con un foglio di condizioni che nessuno vi mostra. I carri rientrano. Le caserme hanno imparato che si può chiedere.'};
X['sges19810:0']=golpe(.72,1);X['sges19810:1']=golpe(.62,0);X['sges19810:2']=golpe(.6,1);
const atocha=(k,t)=>()=>{const p=S.gov.pm;ch(p,k);if(k<0)A.metti(p,A.quota(p)*(1+k*.45));else A.metti(p,A.quota(p)*(1+k*.2));U(k<0?6:-3);return t};
X['sges20040:0']=atocha(.25,'Ogni tre ore un ministro dice che cosa si è trovato, anche quando smentisce quello di prima. La gente piange e fa la fila per donare il sangue. Alla fine vi credono.');
X['sges20040:1']=atocha(-.6,'Sabato notte migliaia di messaggi rimbalzano tra i telefoni: «Vogliamo la verità. Passalo». La mattina dopo la verità è su tutti i giornali del mondo, tranne sulle vostre dichiarazioni.');
X['sges20040:2']=atocha(-.08,'I palchi si smontano in silenzio. Il silenzio, dopo due giorni, comincia a sembrare una risposta.');
EV.forEach(e=>{if(e.id==='sges19813')e.se=()=>!intlIn('nato');if(e.id==='sges19923')e.se=()=>!isEuro();if(e.id==='sges19792')e.se=()=>S.const.terr!=='fed'});
A.add('ES',{nome:'Spagna',da:1977,solo:1,
 cap:[['ES1977',-195],['ES1982',-173],['ES2011',-57],['ES2016',-38],['ES',0]],euro:1999,
 chi:{'ES1982:CDL':'CDS','ES2011:UD':'UPD','ES2016:CDL':'CS'},
 veti:{FNU:['*'],CS:['AC','EC','AE'],UPD:['AE','EC'],CDS:['AE']},
 gov0:{UD:.04},monB:MON135.ERA.ES1982,
 /* k = quanto valeva allora un euro di oggi, in pesete; PIL in miliardi di pesete */
 mon:[[-195,{k:17,gdp:9200}],[-173,{k:35,gdp:19700}],[A.Q(1986),{k:47,gdp:32300}],[A.Q(1991),{k:62,gdp:56000}],[A.Q(1996),{k:78,gdp:78000}],[A.Q(2001),{k:95,gdp:113000}],[0,{k:166.386,gdp:280000}]],
 econ:[[1980,{gpot:1.8,ustar:11,pit:13,rn:14}],[1987,{gpot:3.8,ustar:15.5,pit:5,rn:9}],[1994,{gpot:2.6,ustar:17,pit:4,rn:8}],[2000,{gpot:3.4,ustar:11.5,pit:3,rn:3}],[2006,{gpot:3.1,ustar:9.5,pit:3,rn:3}]],
 voti:[[1977,1,{UD:34.4,PSE:29.3,PC:9.3,UP:8.2,PSV:4.5,UC:3.6,PNE:1.7,EC:.8,AE:.5}],
 [1979,0,{UD:34.8,PSE:30.4,PC:10.8,UP:6.1,UC:2.7,FNU:2.1,PSA:1.8,PNE:1.7,AE:1,EC:.7}],[1982,3,{PSE:48.1,UP:26.4,UD:6.8,PC:4,CDS:2.9,UC:3.7,PNE:1.9,AE:1,EC:.7,PSA:.4,FNU:.5}],
 [1986,1,{PSE:44.1,UP:26,UD:4,CDS:9.2,UC:5,PC:4.6,PNE:1.5,AE:1.2,PSA:.5,EC:.4}],[1989,3,{PSE:39.6,UP:25.8,PC:9.1,CDS:7.9,UC:5,PNE:1.2,AE:1.1,PSA:1,EC:.4}],
 [1993,1,{PSE:38.8,UP:34.8,PC:9.6,UC:4.9,CDS:1.8,PNE:1.2,AE:.9,EC:.8,PSA:.4}],[1996,0,{UP:38.8,PSE:37.6,PC:10.5,UC:4.6,PNE:1.3,AE:.7,EC:.7,PSA:.5,CDS:.5}],
 [2000,0,{UP:44.5,PSE:34.2,PC:5.4,UC:4.2,PNE:1.5,EC:.8,PSA:.9,AE:.6}],[2004,0,{PSE:42.6,UP:37.7,PC:5,UC:3.2,EC:2.5,PNE:1.6,PSA:.7,AE:.4}],
 [2008,0,{PSE:43.9,UP:39.9,PC:3.8,UC:3,PNE:1.2,EC:1.2,UPD:1.2,AE:.4,PSA:.3}],[2011,3,{UP:44.6,PSE:28.8,PC:6.9,UPD:4.7,UC:4.2,AE:1.4,PNE:1.3,EC:1.1,AVZ:.2,CS:1,AC:4}],
 [2015,3,{UP:28.7,PSE:22,AC:20.7,PC:3.7,CS:13.9,EC:2.4,UC:2.2,PNE:1.2,AE:.9,UPD:.6,AVZ:.2}],[2016,1,{UP:33,PSE:22.6,AC:21.2,PC:4,CS:13.1,EC:2.7,UC:2,PNE:1.2,AE:.8,AVZ:.2}],
 [2019,1,{PSE:28.7,UP:16.7,CS:15.9,AC:14.3,PC:4,AVZ:10.3,EC:3.9,UC:1.9,PNE:1.5,AE:1}],[2019,3,{PSE:28,UP:20.8,AVZ:15.1,AC:15.3,PC:4,CS:6.8,EC:3.6,UC:2.2,PNE:1.6,AE:1.1}],
 [2023,2,{UP:33.1,PSE:31.7,AVZ:12.4,PC:12.3,AC:12.3,CS:1.5,EC:1.9,UC:1.6,AE:1.4,PNE:1.1}],[2026,0,{UP:33.5,PSE:27,AVZ:17.5,PC:8,AC:8,EC:2,UC:1.5,AE:1.4,PNE:1.1}]],
 spinta:{AC:()=>.7+Math.max(0,E().u-10)*.03+Math.max(0,50-approval())*.015,AVZ:()=>.8+(S.unrest||0)*.007,UD:()=>S.saga.f.es_ucd===1?1:Math.max(1,1.55-A.gov('UD')*.4)},
 debito:[[1980,17],[1986,43],[1990,43],[1996,65],[2000,58],[2004,45],[2007,36],[2010,60],[2014,105],[2020,119],[2025,101]],
 volti:[[1980,1,'UC','Miquel Rovira'],[1980,1,'PNE','Xabier Arzano'],[1982,3,'PC','Gerardo Iglesuela'],[1987,0,'UP','Antonio Hernán Mancilla'],[1988,0,'PC','Julio Anguía'],[1990,1,'UP','José María Azcona'],[1996,3,'EC','Josep Lluís Carol'],[1997,2,'PSE','Joaquín Almendro'],[2000,2,'PSE','José Luis Zapatería'],[2000,3,'PC','Gaspar Llamas'],[2003,2,'UP','Mariano Roldán'],[2004,0,'UC','Josep Antoni Durán Lleó'],[2004,0,'PNE','Josu Erkizia'],[2008,3,'PC','Cayo Larrea'],[2011,2,'PSE','Alfredo Pons'],[2014,2,'PSE','Javier Lucena'],[2018,2,'UP','Pablo Casares'],[2021,1,'AC','Jimena Daza'],[2022,1,'UP','Alberto Morales']],
 fatti:FATTI,eventi:EV,
 guida:[['La storia lunga della Spagna','Il partito della transizione si sbriciola solo se ha governato a lungo: se lo guidi tu, il colpo è più leggero. Nel febbraio 1981 conta quanto le caserme si fidano di te. I professori delle piazze nascono se c’è molta disoccupazione, poco consenso o molta protesta. Nella NATO si entra solo se lo decidi, nella Comunità europea nel 1986.']]});
})();
