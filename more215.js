/* ===== v187: Lussemburgo, Islanda, Andorra e Malta hanno regole e guai propri =====
   Leggi che lì non hanno senso (caccia in Islanda, pesca ad Andorra), eventi del posto, limite dei mandati ad Andorra, referendum sull'Europa in Islanda. */
(function(){
const QUI=['LU','IS','AD','MT'];
const qui=c=>!!(S&&S.cid===c);
/* ---------- leggi fuori luogo ---------- */
const via=(cc,ids)=>{const X=new Set(ids.split(' '));LAWS.forEach(l=>{if(X.has(l.id))l.not=[...new Set((l.not||[]).concat(cc))]})};
via(['LU','IS','AD','MT'],'altavel portaerei lavsud scorie trenninotte federalfisc idrovie mafia ergostativo voliCorti rs_nucl');
via(['IS','AD'],'nato servmil stradesic paghemil riservisti difesa f35 spesadif esercitoeu industriadif fondoeuropei euro servgio');
via(['AD','MT'],'basi');
via(['IS','AD','MT'],'ferroregionali logistica merci accessib rs_treni nucl pedaggi acciaio');
via(['IS'],'rigassif siccita trivelle');
via(['LU','AD'],'ong rigassif porti spiagge mareplastica pesca eolico trivelle salvaisole grandinavi br_lib');
via(['AD'],'aeroporti metro ucraina smr abolprov');
via(['MT'],'lupi smr f35 geotermia');
const _la=lawAvail;lawAvail=function(l){const k=S&&C[S.cid]&&(C[S.cid].scen?C[S.cid].base||(SCENX[S.cid]||SCEN[S.cid]||{}).base:S.cid);if(l&&l.not&&QUI.includes(k)&&l.not.includes(k))return false;return _la.apply(this,arguments)};

/* ---------- eventi del posto ---------- */
const E1=[
/* Lussemburgo */
['LU','lu187a','eco','Bloccata la strada dei frontalieri',()=>'Un cantiere e due incidenti fermano l’autostrada verso la Francia. Ogni giorno dall’estero arriva quasi metà di chi lavora nel Paese: gli uffici restano mezzi vuoti e Metz chiede di dividere le tasse.',[
 ['Paga treni e parcheggi oltre confine',()=>{tempCost(.12,4);satG({imp:3,lav:3,cet:-1});M().gpot+=.001;return 'I sindaci francesi ringraziano. Qui qualcuno chiede perché si spenda di là.'}],
 ['Più lavoro da casa, d’accordo con i vicini',()=>{satG({cet:3,lav:2,imp:-2});E().g-=.05;return 'Le strade respirano, i bar intorno agli uffici no.'}],
 ['Nessun soldo ai Comuni stranieri',()=>{satG({rur:3,pen:2,imp:-3});return 'Applausi in casa. Le imprese faticano ad assumere.'}]]],
['LU','lu187b','ist','Metà del Paese non vota',()=>'Quasi un residente su due è straniero e alle politiche non può votare. Un comitato chiede di riaprire la questione, chiusa nel 2015 da un referendum perso quattro a uno.',[
 ['Passaporto più facile da ottenere',()=>{satG({gio:3,stu:3,imp:1,rur:-3,pen:-2});return 'Chi aspettava da anni presenta la domanda. Nei villaggi si brontola.'}],
 ['Più voce nei Comuni, non in Parlamento',()=>{satG({cet:1,gio:1});return 'Un passo che non fa arrabbiare nessuno e non entusiasma nessuno.'}],
 ['Il referendum ha già risposto',()=>{satG({pen:2,rur:3,stu:-3,gio:-2});return 'La questione torna nel cassetto, insieme al comitato.'}]]],
['LU','lu187c','scan','Trecento società nella stessa palazzina',()=>'Un’inchiesta internazionale racconta un palazzo di quattro piani con trecento cassette della posta e nessun impiegato. I giornali stranieri scrivono «paradiso fiscale».',[
 ['Controlli veri: chi non ha uffici chiude',()=>{M().rev-=.04;S.eu.rel+=5;satG({cet:3,stu:3,imp:-4});return 'Duecento targhe spariscono in un mese, con il loro gettito.'}],
 ['Un registro pubblico dei proprietari',()=>{S.eu.rel+=2;satG({cet:2,stu:2,imp:-2});return 'Chiunque può leggere i nomi. Alcuni sono sorprendenti.'}],
 ['Difendi la piazza finanziaria',()=>{S.eu.rel-=5;satG({imp:3,cet:-3,stu:-3,gio:-1});return 'Le banche tirano il fiato. A Bruxelles prendono nota.'}]]],
/* Islanda */
['IS','is187a','nat','La terra si apre vicino a Grindavík',()=>'Una nuova eruzione nella penisola di Reykjanes: il paese è evacuato, la lava è a poche centinaia di metri dalla centrale che scalda la regione.',[
 ['Argini di terra e case pagate dallo Stato',()=>{tempCost(.35,4);satG({rur:4,lav:2,cet:1});ch(S.me,.1);return 'Le ruspe lavorano giorno e notte accanto alla lava. L’argine regge.'}],
 ['Proteggi la centrale, poi si vedrà',()=>{tempCost(.12,2);satG({imp:2,rur:-2});return 'L’acqua calda arriva ancora. Gli sfollati aspettano una risposta.'}],
 ['Chiudi il paese per sempre',()=>{tempCost(.2,3);satG({rur:-4,cet:1,imp:1});return 'Una decisione che gli esperti capiscono e chi abitava lì no.'}]]],
['IS','is187b','geo','Lo sgombro che non firma nessuno',()=>'Le navi europee e quelle islandesi pescano lo stesso sgombro. Ogni Paese si assegna la quota da solo e la somma supera quello che il mare può dare. Bruxelles minaccia di chiudere i porti.',[
 ['Accetta una quota più bassa',()=>{S.eu.rel+=5;M().gpot-=.0015;satG({stu:3,gio:2,rur:-4,imp:-2});return 'Lo sgombro respira. I pescatori dell’Est molto meno.'}],
 ['Tratta con Norvegia e Fær Øer',()=>{if(ROLL()<.5){satG({rur:3,imp:2,cet:1});return 'Accordo a tre: la quota scende poco, le sanzioni non arrivano.'}satG({rur:-1});return 'Mesi di riunioni e nessuna firma.'}],
 ['Ognuno pesca nel suo mare',()=>{S.eu.rel-=8;M().gpot-=.0005;satG({rur:4,imp:2,stu:-3});return 'Nei porti si festeggia. In Europa il pesce islandese paga un dazio in più.'}]]],
['IS','is187c','eco','Il bollitore più affollato del mondo',()=>'I turisti sono sei volte gli abitanti. I sentieri si consumano, gli affitti a Reykjavík salgono e il soccorso alpino, fatto di volontari, minaccia di fermarsi.',[
 ['Un biglietto per i luoghi più visitati',()=>{M().rev+=.05;satG({cet:3,stu:2,imp:-3});return 'Le cascate incassano. Le agenzie protestano in quattro lingue.'}],
 ['Paga i soccorritori e limita gli affitti brevi',()=>{tempCost(.06,4);satG({gio:4,lav:2,rur:1,imp:-3});return 'I volontari restano. Qualche appartamento torna a chi ci abita.'}],
 ['Finché arrivano, va bene così',()=>{E().dem+=.1;satG({imp:3,gio:-3,rur:-1});return 'I conti sorridono. La fila al geyser pure.'}]]],
/* Andorra */
['AD','ad187a','soc','In piazza per un affitto',()=>'Gli stipendi si fermano a metà mese e un monolocale costa più di uno stipendio. Migliaia di persone sfilano ad Andorra la Vella: per il Principato è una folla enorme.',[
 ['Blocca gli affitti per altri due anni',()=>{satG({gio:5,lav:4,pen:1,imp:-4,cet:-1});M().gpot-=.0015;return 'Chi ha un contratto respira. Chi cerca casa non trova più annunci.'}],
 ['Case pubbliche sui terreni dei Comuni',()=>{tempCost(.3,6);satG({gio:3,lav:3,imp:1});M().gpot+=.001;return 'Le prime chiavi fra due anni. I cònsols litigano sul posto.'}],
 ['Chi compra da fuori paghi di più',()=>{M().rev+=.05;satG({gio:2,lav:2,cet:1,imp:-3});return 'Gli chalet vuoti diventano un po’ meno convenienti.'}]]],
['AD','ad187b','geo','L’accordo con l’Europa divide le valli',()=>'L’accordo di associazione con l’Unione europea è stato firmato a ottobre del 2026, ma deve ancora passare dal referendum. Gli albergatori lo vogliono, i commercianti temono la concorrenza, e nelle valli si litiga in famiglia.',[
 ['Spiegalo paese per paese',()=>{if(ROLL()<.55){S.eu.rel+=5;satG({imp:2,cet:2,stu:2});return 'Sale piene e domande difficili. Alla fine i favorevoli crescono.'}satG({imp:1,pre:-1});return 'Sale piene, teste scosse. Nessuno ha cambiato idea.'}],
 ['Chiedi più eccezioni a Bruxelles',()=>{S.eu.rel-=4;satG({cet:2,pre:2,imp:-1,stu:-1});return 'Vent’anni in più sul tabacco, qualche sorriso in meno.'}],
 ['Mettilo da parte',()=>{S.eu.rel-=7;satG({pre:2,rur:3,stu:-4,imp:-2});return 'Gli studenti che vogliono lavorare fuori prendono la residenza altrove.'}]]],
['AD','ad187c','nat','La montagna chiude la strada',()=>'Una frana blocca la strada per la Francia nel pieno della stagione. Resta quella per la Spagna: colonne di dodici chilometri e scaffali vuoti.',[
 ['Gallerie paramassi, subito',()=>{tempCost(.3,4);satG({imp:3,rur:3,cet:1});return 'Un cantiere difficile. L’inverno dopo la strada resta aperta.'}],
 ['Un tavolo con Parigi e Madrid',()=>{if(ROLL()<.5){satG({imp:2,rur:1});return 'I vicini pagano metà dei lavori. I due coprìncipi si prendono il merito.'}satG({imp:-2,rur:-1});return 'Il tavolo si riunisce quando la neve è già sciolta.'}],
 ['Aspetta che la tolgano',()=>{E().g-=.15;satG({imp:-4,rur:-2});return 'Tre settimane. Gli alberghi fanno i conti delle stanze vuote.'}]]],
/* Malta */
['MT','mt187a','geo','Una nave chiede un porto',()=>'Una nave di soccorso con novanta persone a bordo aspetta al largo. Roma dice che tocca a La Valletta, La Valletta dice che tocca a Roma.',[
 ['Falli sbarcare',()=>{tempCost(.05,2);S.eu.rel+=4;satG({stu:4,gio:2,rur:-3,pen:-3});return 'Scendono in silenzio. Tre Paesi promettono di prenderne una parte.'}],
 ['Solo chi sta male, gli altri quando c’è un accordo',()=>{satG({cet:1,stu:-1});return 'Undici giorni in mare. Poi l’accordo arriva.'}],
 ['Nessuno entra',()=>{S.eu.rel-=6;satG({rur:3,pen:3,stu:-5,gio:-2});return 'La nave cambia rotta. Le fotografie restano.'}]]],
['MT','mt187b','scan','Crolla una palazzina accanto a un cantiere',()=>'Un edificio è venuto giù mentre scavavano le fondamenta di quello vicino. C’è una vittima. La famiglia chiede un’inchiesta pubblica, i costruttori finanziano tutti i partiti.',[
 ['Inchiesta pubblica e cantieri fermi',()=>{E().g-=.12;satG({cet:4,gio:3,stu:3,imp:-5});ch(S.me,.1);return 'Per un mese sull’isola si sentono di nuovo i passeri.'}],
 ['Regole nuove, cantieri aperti',()=>{satG({cet:1,imp:-1});return 'Un ispettore ogni cento gru. È già qualcosa, dicono.'}],
 ['È materia per il tribunale',()=>{ch(S.me,-.2);satG({cet:-4,gio:-3,stu:-3,imp:2});return 'La madre della vittima parla ogni sera davanti al Parlamento.'}]]],
['MT','mt187c','eco','Agosto senza corrente',()=>'Quaranta gradi e mezza isola al buio: i cavi sotto le strade si sono fusi. I ristoranti buttano il cibo, gli anziani dormono sui balconi.',[
 ['Cambia tutta la rete e raddoppia il cavo con la Sicilia',()=>{tempCost(.35,5);M().gpot+=.002;satG({imp:2,pen:2,cet:1});return 'Strade aperte per due anni. L’estate dopo la luce resta accesa.'}],
 ['Rimborsi a famiglie e negozi',()=>{tempCost(.1,1);satG({pen:3,pre:3,cet:1});return 'I soldi arrivano. I cavi sono sempre quelli.'}],
 ['Colpa del caldo eccezionale',()=>{satG({pen:-4,pre:-3,cet:-3});return 'Il caldo eccezionale torna anche la settimana dopo.'}]]]
];
E1.forEach(([c,id,cat,t,tx,ch])=>GEV.push({id,cat,t,tx,ch,cond:()=>qui(c)&&!CO().city&&evOn(cat)}));
/* nel sorteggio pesano di più: sono i guai di casa */
const _pe=pickEv;pickEv=function(pool,gap){if(S&&QUI.includes(S.cid)&&pool&&pool.length>6&&RNG()<.22){const P=pool.filter(e=>/^(lu|is|ad|mt)187/.test(e.id));if(P.length){const r=_pe.call(this,P,gap);if(r)return r}}return _pe.apply(this,arguments)};

/* ---------- Islanda: il 29 agosto 2026 gli elettori hanno detto no alla ripresa dei negoziati. Si può riprovare, ma decidono loro ---------- */
const siEU=()=>clamp(.475+(approval()-50)*.002+(S.eu?(S.eu.rel-55)*.0015:0)+(E().inf>4?.02:0),.3,.66);
window.SIEU187=siEU;
const _ev={id:'is187eu',cat:'geo',t:'L’Europa, di nuovo',cond:()=>qui('IS')&&evOn('geo')&&S.t>=7&&!(S.intl&&S.intl.eu)&&!S.intlPend&&S.t-(S.is187||-99)>10,
 tx:()=>'Nell’agosto 2026 gli elettori hanno detto no alla ripresa dei negoziati con l’Unione europea, 53 a 47. Chi vuole l’euro e mutui meno cari chiede un altro voto. I sondaggi danno il sì al '+Math.round(siEU()*100)+'%.',
 ch:[['Convoca un altro referendum',()=>{S.is187=S.t;const y=clamp(siEU()+gauss()*.03,.25,.72);if(y>.5){S.eu.rel+=8;satG({imp:3,cet:2,stu:4,gio:2,rur:-5,agr:-4});if(window.APRI92)APRI92('eu');return 'Vince il sì con il '+(Math.round(y*1000)/10+'').replace('.',',')+'%. I negoziati ripartono; sull’accordo finale si voterà di nuovo.'}ch(S.me,-.25);satG({rur:3,agr:2,stu:-3});return 'Il sì si ferma al '+(Math.round(y*1000)/10+'').replace('.',',')+'%. Per qualche anno non se ne parla più.'}],
  ['Il no va rispettato',()=>{S.is187=S.t;satG({rur:3,agr:2,pen:1,stu:-3,imp:-1});return 'La questione torna nel cassetto. Il cassetto non ha la chiave.'}],
  ['Euro senza Unione: fai uno studio',()=>{S.is187=S.t;tempCost(.01,1);satG({imp:1,cet:1});return 'Trecento pagine per dire che conviene, ma che da soli non si può.'}]]};
GEV.push(_ev);

/* ---------- Andorra: il capo del governo non può fare più di due mandati interi di fila ---------- */
function mandati(){if(!qui('AD')||CO().city||!S.gov||S.ad187v===S.elecT)return;S.ad187v=S.elecT;const p=S.gov.pm,P=S.P[p];if(!P)return;
 if(!S.ad187)S.ad187={p:'ADA',n:1,l:S.P.ADA&&S.P.ADA.leader};const A=S.ad187;
 if(A.p===p&&A.l===P.leader)A.n++;else{A.p=p;A.l=P.leader;A.n=1}
 if(A.n<2)return;const old=P.leader;A.n=0;
 if(p===S.me){S.ad187d=1;ch(p,-.35);S.unity=clamp(S.unity-4,0,100);logm(old+' ha già governato due mandati interi: la Costituzione vieta il terzo di fila. '+P.name+' indica un altro nome per il governo e tu guidi la campagna da segretario.');newsAdd&&newsAdd('event',{t:'Terzo mandato',c:'vietato: serve un altro nome'},2)}
 else{newLeader(p,'');A.l=P.leader;logm(old+' ha già governato due mandati interi e non può candidarsi di nuovo: '+P.name+' sceglie '+P.leader+'.')}}
const _st=startCampaign;startCampaign=function(N,T){const r=_st.apply(this,arguments);try{mandati()}catch(e){console.log('215',e.message)}return r};
window.MANDATI187=mandati;

/* chi sta in quale organismo va saputo dal primo giorno, non dal primo trimestre */
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);if(S&&QUI.includes(S.cid)&&!S.intl&&!CO().city&&window.INTL92)INTL92();return r};

/* ---------- guida ---------- */
GUIDE131.push(()=>[['Lussemburgo, Islanda, Andorra e Malta','Quattro Paesi piccoli, con regole proprie. In Lussemburgo si eleggono 60 deputati in quattro collegi, e chi vale meno del 4% di solito resta fuori. In Islanda 54 seggi si assegnano nei collegi e 9 servono a correggere: per quelli serve il 5% nel Paese. Ad Andorra metà dei 28 consiglieri si elegge in tutto il Principato e metà nelle sette parrocchie, dove la lista più votata prende i due seggi; il capo del governo non può fare più di due mandati interi di fila. A Malta contano quasi solo due partiti, e chi ha più voti riceve sempre la maggioranza dei seggi. Dove l’economia è piccola le cifre sono in milioni. Andorra usa l’euro ma non è nell’Unione europea; in Islanda sull’ingresso decidono gli elettori con un referendum.']]);
})();
