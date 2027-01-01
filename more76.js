/* ===== v76: percorso di carriera — episodi con scelte e conseguenze ===== */
(function(){
const up=(o,x)=>{const c=S.car;if(c)c[o]=clamp(c[o]+x,0,100)};
const R=(a,b,p)=>RNG()<p?a:b;
const E=(id,t,min,tx,ch,cond)=>({id,cat:'car',t,tx:()=>tx,cond:()=>false,_c:cond||(()=>true),_min:min,ch});
const CAREV=[
E('k_sez','Il segretario di sezione si ritira',0,'Il segretario della tua sezione lascia per motivi di salute. Gli iscritti guardano a te, ma c’è anche un candidato della vecchia guardia.',[
 ['Ti candidi a segretario di sezione',()=>R((up('base',8),up('rep',3),'Vinci il congresso di sezione: la base è tua.'),(up('ally',-4),up('rep',-1),'Vince la vecchia guardia di misura. Ti resta la stima dei più giovani.'),.55)],
 ['Sostieni un candidato di mediazione',()=>{up('ally',6);return 'Il mediatore passa e ti deve un favore.'}],
 ['Resti a guardare',()=>{up('media',-2);return 'Nessuno ti nota. Nessuno ti attacca.'}]]),
E('k_corr','Una corrente ti corteggia',1,'I capicorrente del partito ti propongono un posto in lista in cambio del tuo appoggio al prossimo congresso.',[
 ['Accetti l’accordo',()=>{up('ally',10);up('rep',2);up('base',-3);return 'Hai una poltrona sicura, ma una parte della base ti giudica un uomo di apparato.'}],
 ['Rifiuti: «Non mi compro»',()=>R((up('media',8),up('rep',4),'Il rifiuto fa notizia e ti rende popolare tra gli iscritti.'),(up('ally',-6),up('rep',-2),'Le correnti ti isolano: niente posti per te, per ora.'),.5)],
 ['Prendi tempo',()=>{up('ally',2);return 'Né sì né no: la proposta resta sul tavolo.'}]]),
E('k_prog','Il bando per un’opera in città',0,'Il Comune apre una gara per un’opera contestata. I comitati ti chiedono di prendere posizione.',[
 ['Stai con i comitati',()=>{up('base',5);up('media',4);up('ally',-3);return 'Le piazze ti applaudono; l’assessore competente non te lo perdona.'}],
 ['Sostieni il progetto',()=>{up('ally',4);up('rep',2);up('base',-4);return 'Ti schieri con l’amministrazione: i comitati ti accusano di fare da portavoce.'}],
 ['Proponi un referendum consultivo',()=>R((up('rep',4),up('media',3),'La proposta spiazza tutti e ti fa guadagnare rispetto.'),(up('rep',-1),'Nessuno la prende sul serio.'),.5)]]),
E('k_gaf','Una frase fuori posto',0,'Una tua battuta in un’assemblea finisce online fuori contesto e rimbalza sui siti locali.',[
 ['Chiedi scusa subito',()=>{up('media',-1);up('rep',1);return 'Le scuse chiudono il caso in due giorni.'}],
 ['Rivendichi tutto',()=>R((up('base',6),up('media',6),'La base apprezza la franchezza e ti difende.'),(up('rep',-5),up('ally',-4),'Il caso si gonfia e il partito prende le distanze.'),.4)],
 ['Fai finta di niente',()=>{up('media',-3);return 'Il polverone si posa da solo, ma qualcuno ricorda.'}]]),
E('k_inch','L’inchiesta del giornale locale',3,'Un cronista locale chiede conto di una consulenza affidata a un tuo ex collaboratore. Non c’è nulla di illegale, ma l’effetto è pessimo.',[
 ['Documenti alla mano, conferenza stampa',()=>R((up('rep',3),up('media',5),'Chiarisci tutto: la vicenda si sgonfia.'),(up('rep',-4),'Qualche dettaglio non torna e il caso si trascina.'),.65)],
 ['Querela il giornale',()=>{up('media',3);up('rep',-3);return 'Tutti parlano di te, ma non per i motivi che volevi.'}],
 ['Ti autosospendi dagli incarichi',()=>{up('rep',-2);up('ally',3);up('base',2);return 'Il gesto è apprezzato. Torni dopo qualche settimana.'}]],()=>S.car.rep>=25),
E('k_ass','Ti offrono un assessorato',2,'Il sindaco, o il capogruppo, ti propone una delega di peso: più visibilità, ma anche più responsabilità se qualcosa va storto.',[
 ['Accetti subito',()=>{up('rep',5);up('media',4);up('ally',-2);return 'Entri nella giunta ombra del partito: ora rispondi anche degli errori.'}],
 ['Chiedi una delega più pesante',()=>R((up('rep',7),up('ally',2),'Ottieni quello che chiedevi.'),(up('ally',-4),'L’offerta viene ritirata: troppo ambizioso.'),.4)],
 ['Rifiuti e resti libero',()=>{up('media',2);up('ally',-2);return 'Mantieni l’indipendenza. L’occasione però non tornerà presto.'}]],()=>S.car.rep>=30),
E('k_bil','Il bilancio comunale va in aula',1,'Il bilancio è in aula e i numeri sono tirati. Il tuo voto, o il tuo intervento, può pesare.',[
 ['Voto con il gruppo',()=>{up('ally',4);up('rep',1);return 'Il gruppo ti ringrazia: è la disciplina che si ricorda.'}],
 ['Presenti un emendamento sulla spesa sociale',()=>R((up('rep',4),up('base',3),'L’emendamento passa a sorpresa e finisce sui giornali.'),(up('rep',-1),up('media',1),'Bocciato, ma resta agli atti.'),.45)],
 ['Voti contro il gruppo',()=>R((up('media',8),up('rep',2),'Ti fai notare come voce libera.'),(up('ally',-8),up('rep',-3),'Il capogruppo ti toglie la parola in aula.'),.35)]]),
E('k_gio','I giovani del partito ti vogliono leader',1,'L’organizzazione giovanile chiede un tuo intervento al loro raduno nazionale.',[
 ['Vai e parli di futuro',()=>{up('base',6);up('media',4);return 'Un discorso applaudito: arrivano decine di nuove tessere.'}],
 ['Mandi un videomessaggio',()=>{up('media',2);return 'Un gesto discreto: nessun danno, nessun vantaggio.'}],
 ['Proponi una consulta giovanile cittadina',()=>R((up('rep',4),up('ally',3),'L’idea piace anche ai dirigenti: nasce la consulta.'),(up('base',1),'Ne parlano per una settimana.'),.5)]]),
E('k_ali','Una lista civica ti propone un’alleanza',2,'Un movimento civico di quartiere vuole correre con te alle comunali, ma chiede un posto in giunta.',[
 ['Accetti l’alleanza',()=>{up('base',7);up('ally',-3);up('media',3);return 'Il tuo bacino si allarga, ma ora ci sono più cuochi in cucina.'}],
 ['Offri un patto di programma, senza posti',()=>R((up('rep',3),up('base',3),'I civici accettano e si fidano di te.'),(up('media',-1),'Se ne vanno dall’alleanza.'),.5)],
 ['Rifiuti',()=>{up('ally',3);up('base',-2);return 'Il partito apprezza la fedeltà, i civici meno.'}]]),
E('k_cris','La crisi in giunta',3,'Un partner minaccia di far cadere la giunta. Il sindaco ti chiede di fare da pompiere.',[
 ['Ti offri come mediatore',()=>R((up('rep',6),up('ally',5),'La giunta regge e il merito è anche tuo.'),(up('rep',-3),'La mediazione fallisce e ti ritrovi coinvolto.'),.55)],
 ['Chiedi il voto anticipato',()=>{up('media',8);up('ally',-6);up('rep',1);return 'La mossa sorprende tutti, ma il partito la considera avventata.'}],
 ['Stai fuori dalla trattativa',()=>{up('rep',-1);return 'Eviti di bruciarti. Ma non conti.'}]],()=>S.car.rep>=35),
E('k_tv','Una tv locale ti invita',0,'Un’emittente locale ti offre mezz’ora in prima serata per parlare della città.',[
 ['Prepari un dossier di dati',()=>R((up('media',8),up('rep',3),'Un intervento solido: ti fai un nome come competente.'),(up('media',3),'Il dossier è troppo tecnico: nessuno lo ricorda.'),.5)],
 ['Vai a braccio e fai battute',()=>R((up('media',10),up('base',3),'La sala ride con te: il clip gira.'),(up('media',2),up('rep',-3),'Qualche battuta cade male.'),.5)],
 ['Declini: «Parlo in sezione»',()=>{up('base',3);return 'La base apprezza la coerenza, la città non ti conosce meglio.'}]]),
E('k_cong','Si avvicina il congresso provinciale',2,'Il congresso provinciale decide gli equilibri. Hai voti da spostare e qualcuno ti chiede di schierarti.',[
 ['Con il candidato favorito',()=>{up('ally',8);up('rep',1);return 'Sali sul carro del vincitore: nel partito te ne sono grati.'}],
 ['Con lo sfidante',()=>R((up('ally',9),up('rep',5),'Lo sfidante vince e ti nomina nella segreteria.'),(up('ally',-8),up('rep',-2),'Perde, e ti ritrovi ai margini.'),.35)],
 ['Presenti una mozione autonoma',()=>{up('media',5);up('rep',2);up('ally',-2);return 'Ti conti: il risultato è onorevole.'}]],()=>S.car.rep>=30),
E('k_fam','Le polemiche sui rimborsi',4,'Un esposto anonimo contesta rimborsi spese del tuo gruppo. Il tuo nome compare tra quelli citati.',[
 ['Restituisci tutto e pubblichi gli scontrini',()=>{up('rep',2);up('media',4);up('ally',-2);return 'Gesto costoso ma chiaro: la polemica si spegne.'}],
 ['Ti difendi per vie legali',()=>R((up('rep',2),'L’archiviazione arriva dopo qualche mese: ne esci pulito.'),(up('rep',-6),up('media',-2),'La vicenda dura troppo: la fiducia cala.'),.5)],
 ['Lasci fare al partito',()=>{up('ally',3);up('rep',-3);return 'Il partito ti protegge, ma l’ombra resta.'}]],()=>S.car.rep>=45),
E('k_nat','Il segretario nazionale ti convoca',4,'Il segretario nazionale vuole sondarti per un ruolo di rilievo nella segreteria.',[
 ['Accetti l’incontro e ti mostri leale',()=>{up('ally',8);up('rep',3);return 'Esci dall’incontro con una promessa e qualche obbligo.'}],
 ['Chiedi garanzie sulle liste',()=>R((up('ally',5),up('rep',4),'Ottieni impegni concreti.'),(up('ally',-3),'Il segretario non ama le pretese.'),.5)],
 ['Rinvii',()=>{up('media',-1);return 'Si offende un poco, ma resti ancora in gioco.'}]],()=>S.car.rep>=50)
];
CAREV.forEach(e=>OEV.push(e));
window.V76_CAREV=CAREV.length;
const rk=()=>{const r=S.car.rep;return r>=65?3:r>=45?2:r>=25?1:0};
const _qs=quarterStories;
quarterStories=function(){_qs.apply(this,arguments);
 try{const c=S.car;if(!c||c.phase!=='loc'||c.pri||S.screen==='over')return;
  if(S.t-(c.lastEv??-9999)<1||RNG()>.75)return;
  const pool=CAREV.filter(e=>rk()>=e._min&&e._c());
  const un=window.evUnseen?evUnseen(pool):pool;if(!un.length)return;
  const ev=un[Math.floor(RNG()*un.length)];S.evSeen=S.evSeen||{};S.evSeen[ev.id]=S.t;c.lastEv=S.t;
  if(S.modal)S.queue.push({kind:'evq',id:ev.id,ek:'k'});else openEvent(ev,'k')}catch(e){}};
})();
