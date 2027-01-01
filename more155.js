/* ===== v163: la scalata ha un'aria che tira, un rivale e tre alleati che ricordano; chi eri prima della politica ti dà una mossa tutta tua ===== */
(function(){
const E_=s=>esc(s),N=()=>MIN125,A=()=>N().A(),LD=()=>N().LD(),pick=a=>a[Math.floor(RNG()*a.length)],share=p=>computeShares().nat[p]||0,on=()=>{const a=A();return a&&a.scal?a:null},D=()=>S.diff||'norm';
/* passo = quanto rende ogni mossa, mod = quanto è aperto il partito, riv = passo del rivale, giu = quanto perdi nel momento sbagliato, perdi = quanto resta dopo un congresso perso, cala = iscritti che si raffreddano ogni trimestre */
const T155=window.T155={arc:{passo:.33,mod:0,riv:.3,giu:.2,perdi:.95,cala:.5,im:.6,ce:.5,cp:14},easy:{passo:.205,mod:-.2,riv:.6,giu:.7,perdi:.85,cala:.5,im:.5,ce:.36,cp:14},norm:{passo:.225,mod:-.18,riv:1.15,giu:1.3,perdi:.75,cala:.9,im:.6,ce:.25,cp:16},hard:{passo:.225,mod:-.18,riv:1.6,giu:2.6,perdi:.6,cala:1.9,im:.35,ce:.17,cp:16}};
const T=()=>T155[D()]||T155.norm;

/* ---------- l'aria che tira: ogni trimestre c'è una mossa giusta e una sbagliata ---------- */
const CL={
 calo:['Nei sondaggi il partito perde terreno. In sede si cercano i responsabili, a voce bassa.','critica','leale'],
 vola:['Il partito cresce, e nei corridoi sorridono tutti. Chi si lamenta passa per invidioso.','leale','critica'],
 tess:['È il mese del tesseramento: le sedi sono piene fino a tardi e tutti vogliono vedere una faccia.','giro','aula'],
 mano:['In Parlamento si discute la manovra. Le telecamere sono tutte in aula, nelle sedi non c’è nessuno.','aula','giro'],
 nomi:['Si avvicinano le nomine interne e le correnti contano i voti. Un litigio adesso chiude tutte le porte.','patto','critica'],
 stan:['Gli iscritti sono stanchi di accordi presi a cena. Nelle assemblee applaudono chi parla di unità.','leale','patto'],
 inda:['Un dirigente è finito sui giornali per un appalto. Chi stringe mani in privato si fa notare, e non in bene.','aula','patto'],
 comu:['Nei comuni si preparano le liste e servono volontari, non dichiarazioni.','giro','critica']};
function aria(a){if(a.ar&&a.ar.t===Math.floor(S.t))return a.ar;const d=share(a.p)-a.v0,q=Math.floor(S.t)%4;let L=['tess','nomi','stan','inda','comu'];if(q===3&&!a.out)L=['mano'];else if(d<-.006&&RNG()<.5)L=['calo'];else if(d>.006&&RNG()<.5)L=['vola'];
 L=L.filter(k=>!(a.out&&CL[k][1]==='aula')&&(!a.ar||a.ar.k!==k));if(!L.length)L=['tess'];return a.ar={t:Math.floor(S.t),k:pick(L)}}

/* ---------- gli alleati: tre persone, tre caratteri, buona memoria ---------- */
const RL={vet:['Tiene i conti di trecento tessere','patto leale','critica'],gio:['Guida i giovani del partito','giro critica','patto'],agg:['Siede accanto a te in commissione','aula leale','critica']};
const al=(a,k)=>(a.all||[]).find(x=>x.k===k&&!x.via),fid=(a,k,v)=>{const x=al(a,k);if(x)x.t=clamp(x.t+v,0,100)},vivi=a=>(a.all||[]).filter(x=>!x.via);
const umore=x=>x.via?'Passato con l’avversario':x.t>=68?'Pronto a tutto per te':x.t>=45?'Dalla tua parte':x.t>=28?'Ha dei dubbi':'Sta per andarsene';
function init(a){if(a.riv&&a.all)return a;const us=new Set([a.you.nm,LD().leader]),nn=()=>{let n,g=0;do{n=newName()}while(us.has(n)&&g++<20);us.add(n);return n};
 a.riv={n:nn(),ch:clamp(5+gauss()*.7,3.5,7),f:12+RNG()*4,cd:S.t+6};a.all=['vet','gio','agg'].map(k=>({k,n:nn(),t:50}));a.bg=a.bg||(SETUP.me154&&SETUP.me154.bg)||'sin';return a}
/* al congresso conta chi ti è rimasto vicino, e pesa chi vuole lo stesso posto */
const peso=a=>vivi(a).reduce((s,x)=>s+(x.t-50)*.0011,0)-(a.all||[]).filter(x=>x.via).length*.04-Math.max(0,a.riv.f-20)*.005+(share(a.p)>.2?-.01:share(a.p)<.08?.06:0);
const chiudi=(a,t,r)=>{S.modal={kind:'dopo125',t,res:r,kk:'Nel partito'}};
function trim(){const a=on();if(!a||a.tr===Math.floor(S.t))return;init(a);a.tr=Math.floor(S.t);a.f=clamp(a.f+2.5-T().cala,3,90);const r=a.riv,k=T().riv;
 r.f=clamp(r.f+(.55+RNG()*1.1)*k-(a.f>r.f+15?.5:0),5,60);aria(a);
 vivi(a).forEach(x=>{if(x.t>=68)a.f=clamp(a.f+.35,3,90)});
 const v=vivi(a).find(x=>x.t<20);if(v&&!S.modal){v.via=1;a.f=clamp(a.f-5,3,90);r.f=clamp(r.f+4,5,60);chiudi(a,v.n+' passa con '+r.n,'Lo scopri dai giornali. Con '+v.n+' se ne va una parte dei tuoi, e adesso votano per '+r.n+'.');return}
 if(!S.modal&&r.f>=34&&S.t>=r.cd){r.cd=S.t+7;a.vuole=1;const s=EP.find(x=>x.id==='r_sfida');S.modal={kind:'scn125',s:s.id,tx:s.tx(a)}}}
function rivale(a,x){const r=a.riv,o=LD(),p=clamp(.32+(r.f-34)*.012+(r.ch-o.ch)*.05+x+clamp((a.v0-share(a.p))*2,-.1,.12),.08,.85);
 if(RNG()<p){const v=o.leader;o.leader=r.n;o.ch=r.ch;const nn=newName();a.riv={n:nn,ch:clamp(5+gauss()*.7,3.5,7),f:10,cd:S.t+8};a.v0=share(a.p);logm(r.n+' vince il congresso di '+o.name+' e prende il posto di '+v+'.');newsAdd('leader',{n:o.name,a:r.n,b:v,pm:!!(S.gov&&S.gov.pm===a.p)},2);return r.n+' vince. Da stasera è lì che dovrai arrivare. '+nn+' si è già messo in fila dietro di te.'}
 r.f=clamp(r.f*.55,5,60);return o.leader+' resta alla guida e '+r.n+' lascia la sala senza parlare con nessuno.'}

/* ---------- episodi nuovi ---------- */
const nAl=(a,k)=>(al(a,k)||{n:'un tuo alleato'}).n,EP=[
 {id:'r_sfida',ok:()=>false,t:'Qualcuno arriva prima di te',tx:a=>a.riv.n+' chiede il congresso contro '+LD().leader+'. Tutti vogliono sapere con chi stai.',ch:[['Con chi sfida',a=>{const n=a.riv.n,s=rivale(a,.12);if(LD().leader===n){a.f+=5;a.mod+=.03}else{a.un-=5;a.f-=4}return s}],['Con chi guida il partito',a=>{const n=a.riv.n,s=rivale(a,-.12);if(LD().leader!==n){a.un+=5;a.f+=5}else a.f-=5;return s}],['Resti in silenzio',a=>{const s=rivale(a,0);a.f-=1.5;return s+' Il tuo silenzio lo hanno notato tutti e due.'}]]},
 {id:'r_sala',t:'Stessa sala, stessa sera',tx:a=>a.riv.n+' ha prenotato il tuo teatro per il giorno del tuo incontro. Per sbaglio, dice.',ch:[['Proponi un confronto dal palco',a=>{if(RNG()<clamp(.5+(a.you.ch-a.riv.ch)*.16,.15,.88)){a.f+=7;a.riv.f=clamp(a.riv.f-5,5,60);a.you.ch=clamp(a.you.ch+.15,0,10);return 'Alla seconda domanda '+a.riv.n+' guarda l’orologio. Tu no.'}a.f-=5;a.riv.f+=3;return a.riv.n+' ha portato il pubblico da casa. Tu hai portato le idee.'}],['Vai in una sede di periferia',a=>{a.f+=2.5;fid(a,'gio',8);return 'Quaranta persone in piedi. Quasi tutte prendono la tessera.'}]]},
 {id:'r_dossier',t:'Una busta senza mittente',tx:a=>'Dentro ci sono le spese private di '+a.riv.n+'. Sembrano vere.',ch:[['Falla arrivare ai giornali',a=>{if(RNG()<.5){a.riv.f=clamp(a.riv.f*.5,5,60);fid(a,'agg',-18);return 'Due giorni di titoli. '+nAl(a,'agg')+' capisce da dove è partita, e non ti saluta più come prima.'}a.f-=9;a.un-=6;a.riv.f+=5;return 'Il giornale scopre chi ha spedito la busta. Sei tu il titolo.'}],['Restituiscila a chi riguarda',a=>{a.riv.f=clamp(a.riv.f-2,5,60);a.riv.cd+=3;fid(a,'agg',10);return a.riv.n+' ti guarda a lungo. Per qualche mese non ti darà fastidio.'}]]},
 {id:'r_patto',t:'Un caffè lontano dalla sede',ok:a=>a.riv.f>=18,tx:a=>a.riv.n+' propone di non farvi la guerra finché '+LD().leader+' è al suo posto.',ch:[['Accetta',a=>{a.riv.cd+=6;a.un+=3;a.riv.f+=2;return 'Una stretta di mano, nessun testimone. Vale finché conviene a tutti e due.'}],['Rifiuta',a=>{a.f+=3;a.riv.f-=1;return '«Allora ci vediamo in assemblea», dice, e lascia il conto a te.'}]]},
 {id:'a_conto',t:'Una promessa ricordata',ok:a=>a.deb>0&&!!al(a,'vet'),tx:a=>nAl(a,'vet')+' apre un taccuino: «Mi avevi detto che quel posto era per noi».',ch:[['Mantieni la parola',a=>{a.deb=Math.max(0,a.deb-1);a.f-=2;fid(a,'vet',22);return 'Il posto va a suo cognato. Qualcuno mugugna, ma la tua parola adesso vale.'}],['Prendi tempo',a=>{fid(a,'vet',-24);return 'Chiude il taccuino senza scrivere niente. È un brutto segno.'}]]},
 {id:'a_giovani',t:'La sede occupata',ok:a=>!!al(a,'gio'),tx:a=>nAl(a,'gio')+' e altri trenta ragazzi occupano la sede: vogliono votare il programma, non solo applaudirlo.',ch:[['Siediti per terra con loro',a=>{a.f+=4;a.un-=3;fid(a,'gio',20);fid(a,'vet',-8);return 'Alle due di notte si vota davvero. '+LD().leader+' lo viene a sapere alle due e cinque.'}],['Chiedi di uscire',a=>{a.un+=4;fid(a,'gio',-22);fid(a,'vet',6);return 'Escono in fila, senza guardarti.'}]]},
 {id:'a_collega',t:'Un voto difficile',ok:a=>!a.out&&!!al(a,'agg'),tx:a=>nAl(a,'agg')+' non vuole votare una legge del partito, e ti chiede di non lasciar cadere il suo nome da solo.',ch:[['Vota allo stesso modo',a=>{a.un-=4;a.f+=3;fid(a,'agg',22);return 'Siete in due sul tabellone. Due è già un gruppo.'}],['Vota con il partito',a=>{a.un+=3;fid(a,'agg',-20);return 'Sul tabellone c’è una luce sola, e non è la tua.'}]]},
 {id:'a_malato',t:'Una telefonata dall’ospedale',ok:a=>!!al(a,'vet'),tx:a=>nAl(a,'vet')+' è in ospedale. Lo stesso giorno c’è l’assemblea che aspettavi da mesi.',ch:[['Vai in ospedale',a=>{fid(a,'vet',26);a.f-=1.5;return 'Parlate di calcio per due ore. All’assemblea legge un messaggio tuo, e basta quello.'}],['Vai all’assemblea',a=>{a.f+=5;fid(a,'vet',-22);return 'L’intervento va bene. In corsia hanno tenuto accesa la televisione.'}]]},
 {id:'n_elenco',t:'L’elenco degli iscritti',tx:a=>'Un impiegato ti offre gli indirizzi di tutti gli iscritti. Non potrebbe.',ch:[['Chiedilo per le vie ufficiali',a=>{a.un+=3;a.f+=2;return 'Arriva dopo tre settimane, con la firma giusta e due errori.'}],['Prendi l’elenco',a=>{if(RNG()<.55){a.f+=8;return 'Mille lettere in due giorni. Nessuno chiede come.'}a.f-=8;a.un-=5;return 'Il garante apre un fascicolo. '+a.riv.n+' ne ha già una copia.'}]]},
 {id:'n_lista',t:'Le liste per le elezioni',ok:a=>S.elecT-S.t<=4&&!a.out,tx:a=>LD().leader+' ti offre un collegio sicuro. In cambio devi lasciare fuori due dei tuoi.',ch:[['Rifiuta il collegio sicuro',a=>{a.f+=6;['gio','agg'].forEach(k=>fid(a,k,12));return 'Corri dove si può perdere. I tuoi lo raccontano in ogni sede.'}],['Accetta',a=>{a.you.ch=clamp(a.you.ch+.1,0,10);a.mod+=.02;['gio','agg'].forEach(k=>fid(a,k,-16));return 'Il tuo posto è al sicuro. A cena siete due in meno.'}]]},
 {id:'n_sindaco',t:'Un sindaco in difficoltà',tx:a=>'Un sindaco del partito è rimasto senza maggioranza. Ti chiede di metterci la faccia.',ch:[['Vai e media',a=>{if(RNG()<.6){a.f+=6;a.un+=3;return 'Alle quattro del mattino c’è un accordo. Il sindaco piange, tu dormi in macchina.'}a.f-=3;return 'La giunta cade lo stesso, con te seduto in prima fila.'}],['Consiglia le dimissioni',a=>{a.f-=2;a.un+=1;return 'Ti ringrazia per la franchezza. Non richiama più.'}]]},
 {id:'n_libro',t:'Un libro con il tuo nome',tx:a=>'Un editore vuole un libro sul partito. In sede sperano che sia noioso.',ch:[['Scrivi quello che pensi',a=>{a.you.ch=clamp(a.you.ch+.3,0,10);a.un-=5;a.f+=2;return 'Tre ristampe. '+LD().leader+' dice di non averlo letto, e cita pagina ottanta.'}],['Scrivi un libro prudente',a=>{a.un+=3;a.mod+=.015;return 'Vende poco e non offende nessuno. In politica è un genere apprezzato.'}]]},
 {id:'b_sin',bg:'sin',t:'La tua città chiama',tx:a=>'Il fiume è uscito dagli argini dove facevi il sindaco. Il nuovo sindaco non risponde al telefono.',ch:[['Parti subito',a=>{a.f+=7;a.you.ch=clamp(a.you.ch+.2,0,10);return 'Stivali, pala, tre giorni. Nessuno ti chiede a quale titolo sei lì.'}],['Coordina da lontano',a=>{a.f-=2;return 'Le telefonate sono state utili. Le foto le hanno fatte agli altri.'}]]},
 {id:'b_pro',bg:'pro',t:'Un errore nei conti',tx:a=>'La proposta di punta del partito ha un buco da due miliardi. Te ne accorgi solo tu.',ch:[['Avverti chi guida il partito',a=>{a.un+=6;a.mod+=.05;fid(a,'agg',8);return 'La proposta viene corretta di notte. Il giorno dopo ti danno la commissione bilancio.'}],['Dillo in pubblico',a=>{a.f+=5;a.un-=7;a.you.ch=clamp(a.you.ch+.15,0,10);return 'Hai ragione tu, con due decimali. Il partito impiega un mese a perdonartelo.'}]]},
 {id:'b_tv',bg:'tv',t:'Il tuo vecchio programma',tx:a=>'La rete ti rivuole per una sera: ascolti sicuri, domande scomode.',ch:[['Torna in studio',a=>{a.you.ch=clamp(a.you.ch+.35,0,10);a.f+=2;fid(a,'vet',-10);return 'Quattro milioni di spettatori. In sede qualcuno dice che sei rimasto un presentatore.'}],['«Adesso faccio un altro mestiere»',a=>{a.f+=5;fid(a,'vet',12);return 'La frase gira tra gli iscritti più anziani. È la prima volta che ti chiamano compagno di strada.'}]]},
 {id:'b_dir',bg:'dir',t:'L’archivio della sede',tx:a=>'Conosci ogni verbale degli ultimi vent’anni. In uno, '+LD().leader+' votava il contrario di quello che dice oggi.',ch:[['Leggilo in assemblea',a=>{a.f+=6;a.un-=5;return 'Leggi la data, poi la firma. Il resto lo fa il silenzio.'}],['Mostralo in privato',a=>{a.mod+=.05;a.un+=3;return LD().leader+' lo rilegge due volte. Da quel giorno le tue telefonate passano subito.'}]]},
 {id:'b_att',bg:'att',t:'Una fabbrica che chiude',tx:a=>'Quattrocento lettere di licenziamento. Molti operai ti conoscono per nome.',ch:[['Dormi davanti ai cancelli',a=>{a.f+=7;a.un-=3;fid(a,'gio',10);return 'Dopo undici notti riapre la trattativa. Il tuo sacco a pelo finisce in una foto.'}],['Tratta con l’azienda',a=>{if(RNG()<.55){a.you.ch=clamp(a.you.ch+.3,0,10);a.f+=4;return 'Trecento posti salvi. Gli altri cento sanno dove abiti.'}a.f-=4;return 'L’azienda ascolta, prende appunti e chiude.'}]]}
];

/* ---------- una mossa tutta tua, diversa secondo chi eri ---------- */
/* s = nella scalata, c = in campagna, g = al governo o all'opposizione */
const cas=()=>{const L=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r));return L.find(r=>r.id===me().home)||L.sort((a,b)=>b.seats-a.seats)[0]},spin=(ids,v)=>ids.split(' ').forEach(x=>gm(S.me,x,v)),forza=()=>1.1*(CPB()/1.7);
/* dove una regione vale mezzo Paese, la stessa piazza non può valere mezzo Paese */
const raro=r=>{const T=CO().regions.reduce((a,x)=>a+(x.seats||0),0)||1;return clamp(.07/Math.max(.01,r.seats/T),.12,1)};
const partn=v=>{if(S.gov&&S.gov.psat)govPartners().forEach(p=>{if(p!==S.me&&S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]+v,0,100)})};
const MIO={
 sin:['Rimetti la fascia da sindaco','Torni dove hai governato: rende dove ti conoscono',
  a=>{a.f+=6;a.un+=1;return 'Il barista ti dà ancora del tu. Metà della sala prende la tessera prima del caffè.'},
  ()=>{const r=cas();if(!r)return '';camp(S.me,r.id,.42*forza()*raro(r));spin('rur agr',.03*forza());return 'In '+r.name+' ti fermano per strada per parlarti di un semaforo. È il comizio migliore dell’anno.'},
  ()=>{const r=cas();if(r)camp(S.me,r.id,.12*raro(r));spin('rur agr',.03);S.unity=clamp(S.unity+3,0,100);return 'Cento sindaci in una palestra. Escono con un numero di telefono che risponde.'},'Più voti in casa tua e nella provincia','Più voti in casa tua, nella provincia e un po’ di unità'],
 pro:['Metti i conti sul tavolo','Un dossier firmato da te: convince chi decide',
  a=>{a.f+=2.5;a.mod+=.035;fid(a,'agg',6);return 'Quaranta pagine e una tabella che nessuno riesce a smentire. Chi conta nel partito l’ha letta davvero.'},
  ()=>{spin('cet dip stu pen',.075*forza());return 'Alla terza domanda sui numeri il giornalista posa la penna. Hai risposto a tutte.'},
  ()=>{S.dos155=S.t;spin('cet dip',.02);return 'Il dossier gira nei gruppi parlamentari. Per tre mesi le tue proposte convincono di più gli altri partiti.'},'Più voti tra ceto medio, dipendenti pubblici, studenti e pensionati','Per un trimestre le tue leggi convincono di più gli altri partiti'],
 tv:['Vai in prima serata','Può cambiarti la carriera o rovinarti la settimana',
  a=>{if(RNG()<clamp(.42+(a.you.ch-3)*.1,.3,.88)){a.f+=9;a.you.ch=clamp(a.you.ch+.3,0,10);return 'Conosci il tempo di una pausa. Il giorno dopo ne parlano anche dal parrucchiere.'}a.f-=5;return 'La domanda sul partito era semplice. La risposta è durata quattro minuti.'},
  ()=>{if(RNG()<clamp(.36+(me().ch-3)*.09,.3,.85)){GROUPS.forEach(g=>gm(S.me,g.id,.06*forza()));ch(S.me,.12);return 'Sette milioni di spettatori, e uno solo in studio che sapeva dove guardare: tu.'}GROUPS.forEach(g=>gm(S.me,g.id,-.02));return 'Il conduttore ha portato un vecchio filmato. C’eri tu, e dicevi il contrario.'},
  ()=>{if(RNG()<clamp(.36+(me().ch-3)*.09,.3,.85)){GROUPS.forEach(g=>gm(S.me,g.id,.02));ch(S.me,.12);return 'Una serata riuscita vale dieci comunicati. In sede lo ammettono a fatica.'}S.unity=clamp(S.unity-5,0,100);return 'Hai parlato molto di te e poco del partito. In sede lo hanno cronometrato.'},'Se va bene cresci ovunque, se va male perdi un po’','Se va bene cresci ovunque, se va male il partito si irrita'],
 dir:['Telefona a tutte le sezioni','Le conosci una per una',
  a=>{a.f+=4.5;a.un+=3;fid(a,'vet',8);a.riv.f=clamp(a.riv.f-1.5,5,60);return 'Duecento telefonate. Sai chi ha un figlio all’università e chi non sopporta il segretario di zona.'},
  ()=>{CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r)).forEach(r=>camp(S.me,r.id,.045*forza()));S.unity=clamp(S.unity+4,0,100);return 'In una sera riaprono sedi chiuse da un anno. Qualcuno ha dovuto cercare le chiavi.'},
  ()=>{S.unity=clamp(S.unity+9,0,100);initRival();S.rival.str=clamp(S.rival.str-9,0,100);return 'Dopo tre giorni al telefono sai chi trama e chi si sente solo. Spesso è la stessa persona.'},'Un po’ di voti in tutte le regioni e più unità','Più unità, e chi vuole il tuo posto perde forza'],
 att:['Porta la gente in piazza','I lavoratori ti seguono, i moderati meno',
  a=>{a.f+=6.5;a.un-=3;fid(a,'gio',8);return 'Pullman da nove province. '+LD().leader+' guarda la piazza dalla finestra e conta.'},
  ()=>{spin('lav pre',.17*forza());spin('imp',-.05);return 'Il palco è un camion. Per i lavoratori è più che sufficiente, per gli imprenditori è fin troppo.'},
  ()=>{spin('lav pre',.045);spin('imp',-.02);partn(pmIo()?-3:-6);return pmIo()?'Una piazza piena a favore di chi governa. Gli alleati la guardano con qualche inquietudine.':'La piazza arriva fin sotto il ministero. Tra gli alleati del governo c’è chi non risponde più al telefono.'},'Molti voti tra lavoratori e precari, qualcuno in meno tra gli imprenditori','Più voti tra lavoratori e precari, e gli alleati del governo si innervosiscono']};
const pmIo=()=>!!(S.gov&&S.gov.pm===S.me),bgIo=()=>S&&S.io154&&S.io154.bg&&MIO[S.io154.bg]?S.io154.bg:null;
const vivo=()=>!!(S&&!S.preview&&!S.over&&!S.min125&&bgIo()&&S.P[S.me]);
/* quando si può usare: una volta per campagna, altrimenti una volta l'anno */
const stato=()=>{if(!vivo())return null;const x=S.io154,c=S.screen==='campaign'&&S.camp;if(c)return {c:1,no:c.mio155?'Già usata in questa campagna':c.act<1?'Ti serve un’azione':''};if(S.screen!=='gov'&&S.screen!=='ai')return null;return {c:0,no:S.t<(x.cd||-1e9)?'Di nuovo disponibile in '+seasonLabel(Math.floor(x.cd)).toLowerCase():S.cap<1?'Ti serve un punto di capitale':''}};
let usa=function(){const s=stato();if(!s||s.no||S.modal)return;const m=MIO[bgIo()];let r;if(s.c){S.camp.act--;S.camp.mio155=1;r=m[3]()}else{S.cap--;S.io154.cd=S.t+4;r=m[4]()}logm(r);S.modal={kind:'mio155',t:m[0],res:r}};
if(window.brake115)usa=brake115(usa);
const carta=()=>{const s=stato();if(!s)return '';const m=MIO[bgIo()],b=SC154.BG[bgIo()];return `<div class="card" id="mio155" style="margin:12px 0"><h3>La tua mossa</h3><p class="note" style="margin-bottom:8px">${E_(b[0])}: ${E_((s.c?m[5]:m[6]).replace(/^./,x=>x.toLowerCase()))}. ${s.c?'Una volta per campagna.':'Una volta l’anno.'}</p><button class="btn" data-a="mio155" ${s.no?'disabled':''}><b>${E_(m[0])} · 1${s.c?' azione':''}</b>${s.no?`<span>${E_(s.no)}</span>`:''}</button></div>`};
const _sup=support;support=function(p,l,pr){const v=_sup.apply(this,arguments);return S&&S.dos155!=null&&S.t-S.dos155<1&&pr===S.me&&p!==S.me&&typeof v==='number'?v+.7:v};

/* ---------- la scalata usa tutto questo ---------- */
const X154=SC154;
/* al congresso c'è sempre una quota di imprevisto: im = quanto pesa, ce = verso dove tira, cp = trimestri di attesa dopo una sconfitta */
window.IMPR155=p=>p+(T().ce-p)*T().im;
X154.passo=(f0,f)=>f>f0?f0+(f-f0)*T().passo:f;
const _list=X154.list;X154.list=S0=>{const a=on();return [..._list(S0),...EP.filter(s=>!s.bg||a&&a.bg===s.bg)]};
const _MV=N().MV;/* non compare nella minoranza di chi ha perso il partito */Object.defineProperty(_MV,'mio',{enumerable:false,value:['La tua mossa','',a=>{const m=MIO[a.bg]||MIO.sin;a.mioT=S.t+4;return m[2](a)},a=>!a.scal]});
['giro','critica','patto','aula','leale','mio'].forEach(k=>{const f=_MV[k][2];_MV[k][2]=a=>{if(!a.scal)return f(a);init(a);const q=aria(a),c=CL[q.k],r=f(a);
 Object.entries(RL).forEach(([z,x])=>{if(x[1].split(' ').includes(k))fid(a,z,4);else if(x[2]===k)fid(a,z,-7)});
 if(k===c[1]){a.f+=3.2;return r+' Era il momento giusto.'}
 if(k===c[2]){a.f=Math.min(a.f,a.f0155)-T().giu;a.riv.f=clamp(a.riv.f+1.5,5,60);return r+' Ma non era il momento: più d’uno ha guardato '+a.riv.n+'.'}return r}});
const _pr=N().prob;
/* la probabilità del congresso legge a.mod: qui ci entrano alleati e rivale, solo per la durata del calcolo */
const conMod=f=>function(){const a=on();if(!a||a.dentro)return f.apply(this,arguments);init(a);const m0=a.mod;a.mod=m0+peso(a);a.dentro=1;try{return f.apply(this,arguments)}finally{delete a.dentro;a.mod=m0}};
N().prob=conMod(_pr);
const _scr=X154.screen;X154.screen=conMod(function(){const a=A();let h=_scr.apply(this,arguments);const q=aria(a),B=N().B,m=MIO[a.bg]||MIO.sin;
 const at=a.mioT!=null&&S.t<a.mioT;
 h=h.replace(/(<h3>Che cosa fai in questo trimestre<\/h3>)/,`$1<p id="aria155" style="margin:4px 0 10px;padding:8px 10px;border-left:3px solid var(--accent);background:var(--raised)">${E_(CL[q.k][0])}</p>`).replace(/(<div class="stack">)(<button[^>]*data-v="mv:giro")/,(_,x,y)=>x+B('mv:mio',E_(m[0]),E_(at?'Di nuovo in '+seasonLabel(Math.floor(a.mioT)).toLowerCase():m[1]+'. Una volta l’anno'),at||a.n<1||a.did.mio)+y);
 const r=a.riv,bar=(v,c)=>`<div class="meter"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></div>`;
 const c=`<div class="card" id="gente155" style="margin-top:12px"><h3>Chi conta per te</h3><div style="padding:8px 0"><div class="row sp"><span><b>${E_(r.n)}</b><br><span class="note">Vuole lo stesso posto</span></span><b class="mono">${Math.round(r.f)}%</b></div>${bar(r.f,'var(--bad,#b3261e)')}</div>${a.all.map(x=>`<div class="row sp" style="padding:8px 0;border-top:1px solid var(--line);gap:10px"><span style="flex:1"><b>${E_(x.n)}</b><br><span class="note">${E_(RL[x.k][0])}</span></span><span class="chip ${x.via||x.t<28?'dn':x.t>=68?'up':''}">${umore(x)}</span></div>`).join('')}</div>`;
 const i=h.indexOf('<div class="card" style="margin-top:12px"><h3>Intanto nel Paese</h3>');return i>=0?h.slice(0,i)+c+h.slice(i):h});
const _sp=X154.speak;X154.speak=function(k){const a=on();if(!a||!S.modal||S.modal.kind!=='cong125'||S.modal.res)return _sp.apply(this,arguments);init(a);const f0=a.f,all=JSON.parse(JSON.stringify(a.all)),bg=a.bg,per=a.perse,m0=a.mod;a.mod+=peso(a);a.dentro=1;let r;try{r=_sp.apply(this,arguments)}finally{delete a.dentro;a.mod=m0}
 if(A()===a){if(a.perse>per)a.f=clamp(f0*T().perdi,8,60);return r}
 /* hai vinto: chi c'era resta con te, e chi hai tradito pure, ma dall'altra parte */
 S.io154={t:S.t,old:S.rival&&S.rival.name,bg};const ok=all.filter(x=>!x.via&&x.t>=60),ko=all.filter(x=>x.via||x.t<32);S.unity=clamp(S.unity+ok.length*3-ko.length*4,20,90);
 try{if(window.PPL124){const L=PPL124.list();all.forEach(x=>{const p=PPL124.add(x.n,{tr:x.k==='vet'?'pru':x.k==='gio'?'pia':'leal',sk:3});p.b=x.via?18:Math.round(x.t);if(x.via)p.plot=35;if(!L.some(q=>q.n===x.n)){if(L.length>=8)L.pop();L.unshift(p)}})}}catch(e){console.log('155',e.message)}
 if(S.modal&&S.modal.res)S.modal.res+=(ok.length?' '+ok.map(x=>x.n).join(' e ')+(ok.length>1?' sono':' è')+' in prima fila.':'')+(ko.length?' '+ko.map(x=>x.n).join(' e ')+(ko.length>1?' non applaudono.':' non applaude.'):'');return r};

/* ---------- dopo il voto: chi forma il governo cerca prima chi è cresciuto ---------- */
/* att = quanti punti bisogna guadagnare perché ti cerchino, p = quanto pesa ogni punto in più o in meno, w = pazienza degli alleati, g = la stessa pazienza con un partito che partiva sopra il 20% */
const CB=window.CB155={arc:{att:-.5,p:5,w:24,g:13},easy:{att:1.6,p:4,w:16,g:-3},norm:{att:.8,p:4,w:5,g:-6},hard:{att:1,p:5,w:-1,g:-14}};
const cb=()=>CB[D()]||CB.norm,cresci=()=>{const v=S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:0,b=S.cs155!=null?S.cs155:v;return (v-b)*100};
/* da dove eri partito: serve anche quando la campagna è già archiviata */
const _ew=endWeek;endWeek=function(){try{if(S.camp){const i=S.camp.start!=null?S.camp.start:share(S.me);S.cs155=i;if(S.camp.p155==null){const n=computeShares().nat;S.camp.p155=i>=.2&&!PIDS().some(q=>q!==S.me&&S.P[q]&&!S.P[q].np&&!S.P[q].fixed&&(n[q]||0)>(n[S.me]||0))?1:0}S.cs155p=S.camp.p155}}catch(e){}return _ew.apply(this,arguments)};
window.CERCA155=mem=>{try{return mem.includes(S.me)?-clamp(cb().p*(cresci()-cb().att),-24,24):0}catch(e){return 0}};
/* chi si dichiara pronto a governare: conta quanto è cresciuto */
window.ENTRA155=()=>clamp(({arc:.95,easy:.95,norm:.56,hard:.2}[D()])+.09*(cresci()-cb().att),.03,.97);
/* in Arcade e in facile anche un'esclusione di principio cede davanti a un partito che ha appena vinto le elezioni */
const _ve=vetoed;vetoed=function(a,b){const v=_ve.apply(this,arguments);if(!v||!S||(a!==S.me&&b!==S.me)||!/^(arc|easy)$/.test(S.diff||'')||!/^(results|formation)$/.test(S.screen))return v;return grande()||cresci()<(S.diff==='arc'?1:4)};
const grande=()=>(S.cs155!=null?S.cs155:share(S.me))>=.2,paz=()=>grande()?cb().g:cb().w;
/* chi partiva primo e in campagna perde terreno trova le porte chiuse; chi conferma il vantaggio le trova aperte */
const PR=window.PR155={arc:0,easy:.03,norm:.07,hard:-.02};
const primo=()=>{const b=S.cs155;if(b==null||!S.cs155p)return 0;return clamp((cresci()/100/b-PR[D()])*200,-36,0)};
/* farsi guidare da un partito sotto il 15% costa agli altri: entrano volentieri, ma con un nome loro */
const sotto=()=>{const v=S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:share(S.me);return v<.15?-(.15-v)*100*({arc:3.5,easy:1.3,norm:.6,hard:.4}[D()]):0};
const _fw=formW;formW=function(){const r=_fw.apply(this,arguments);if(r&&typeof r.w==='number'&&r.w>=0){r.w=clamp(r.w+paz(),0,100);if(r.w<44&&S.screen==='formation'&&!/^(voleva|rapporti)/.test(r.reason||'')){if(cresci()<-.5&&primo()<-6)r.reason='in campagna hai perso terreno: non vuole legarsi a chi scende';else if(sotto()<-5)r.reason='non si fa guidare da un partito così piccolo'}}return r};
const _wi=willing;willing=function(p,f){const w=_wi.apply(this,arguments);return w&&p===S.me&&f!==S.me&&S.screen!=='gov'?clamp(w+Math.max(0,paz()),0,100):w&&f===S.me&&p!==S.me&&S.screen==='formation'?clamp(w+primo()+sotto(),0,100):w};

/* ---------- agganci ---------- */
const _rm=conMod(renderModal);renderModal=function(){const m=S&&S.modal;if(m&&m.kind==='mio155')return N().box('La tua mossa',E_(m.t),`<p class="lead" style="margin:10px 0">${E_(m.res)}</p><button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`);return _rm.apply(this,arguments)};
const _rg=renderGov;renderGov=function(){return metti(_rg.apply(this,arguments))};const _ra=renderAI;renderAI=function(){const h=_ra.apply(this,arguments);return on()?h:metti(h)};
const metti=h=>{try{if(!vivo()||S.tab!=='pan'||typeof h!=='string')return h;const c=carta(),i=h.indexOf('Contro il governo</h3>')>0?h.lastIndexOf('<div class="card',h.indexOf('Contro il governo</h3>')):h.lastIndexOf('<div class="dock"');return i>0?h.slice(0,i)+c+h.slice(i):h}catch(e){return h}};
const _rc=renderCampaign;renderCampaign=function(){const h=_rc.apply(this,arguments);try{if(!vivo()||S.screen!=='campaign'||(CM().tab||'az')!=='az')return h;const i=h.indexOf('<div class="grid g2">');return i>=0?h.slice(0,i)+carta()+h.slice(i):h}catch(e){return h}};
const _a=act;act=function(a,v){if(a==='mio155'){usa();render();return}
 if(a==='d125'&&on()&&/^mv:/.test(String(v))){const q=on();init(q);q.f0155=q.f;if(v==='mv:mio'&&q.mioT!=null&&S.t<q.mioT)return}
 const r=_a.apply(this,arguments);
 try{if(a==='start'&&S&&!S.preview){if(S.io154&&!S.io154.bg&&S.io154.t!=null&&SETUP.me154)S.io154.bg=SETUP.me154.bg;const q=on();if(q){q.mod=T().mod;init(q);q.tr=Math.floor(S.t)}}else if(on())trim()}catch(e){console.log('155',e.message)}
 if(a==='start'||a==='d125'||a==='endq')try{if(on()&&typeof render==='function')render()}catch(e){}return r};
window.SC155={CL,aria,EP,RL,MIO,stato,peso,carta,init,umore,trim,usa:()=>usa()};
GUIDE131.push(()=>[['La scalata: aria, rivale, alleati','Prima delle mosse leggi che aria tira: ogni trimestre c’è una mossa che rende di più e una che ti fa perdere iscritti. Un altro deputato vuole lo stesso posto e può arrivarci prima di te. Tre persone ti accompagnano: ciascuna approva certe mosse e ne detesta altre, e ricorda come ti sei comportato negli episodi. Chi si fida porta iscritti e voti al congresso, chi si sente tradito passa con l’avversario. Se vinci, le ritrovi nel partito con la stessa memoria. Al congresso c’è sempre una quota di imprevisto: nessuno parte sicuro e nessuno è spacciato. Se perdi, prima di riprovarci aspetti tre anni e mezzo in Arcade e in Facile, quattro in Normale e in Difficile.'],['Chi ti vuole alla guida','Dopo il voto gli altri partiti guardano com’è andata la campagna. Se partivi primo e hai perso terreno, entrano meno volentieri e si astengono meno, quindi è più difficile anche un governo di minoranza. Sotto il 15% dei voti ti accettano come alleato, molto meno come guida.'],['La tua mossa','Se giochi con il tuo nome o parti da deputato, quello che facevi prima ti dà una mossa che gli altri non hanno: il sindaco rende in casa sua, il professore convince gli altri partiti sulle leggi, il volto televisivo rischia in prima serata, il dirigente riunisce le sezioni, il sindacalista riempie le piazze. Una volta per campagna, oppure una volta l’anno tra un voto e l’altro.']]);
})();
