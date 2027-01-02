/* ===== v191: Australia, Nuova Zelanda, Albania e San Marino — seggi, leggi fuori posto, eventi del posto ===== */
(function(){
const QUI=['AU','NZ','AL','SM'],qui=c=>!!(S&&S.cid===c);
const live=()=>S.plist.filter(p=>!S.P[p].np&&!S.P[p].noseat&&!S.P[p].fixed&&!S.P[p].abst);
const zero=()=>{const z={};S.plist.forEach(p=>z[p]=0);return z},regs=()=>CO().regions.filter(r=>!r.fixed);
const naz=(sh,R)=>{const t=R.reduce((a,r)=>a+r.seats,0),n={};S.plist.forEach(p=>n[p]=R.reduce((a,r)=>a+(sh.reg[r.id][p]||0)*r.seats,0)/t);return n};
/* Albania: D'Hondt dentro ogni contea, per chi supera l'1% nel Paese */
function albania(sh){const R=regs(),o=zero(),n=naz(sh,R),L=live().filter(p=>n[p]>=.01);R.forEach(r=>{const v={};L.forEach(p=>{const x=(sh.reg[r.id][p]||0)*Math.exp(gauss()*.05);if(x>0)v[p]=x});addTo(o,divisor(v,r.seats,z=>z+1))});return o}
/* Nuova Zelanda: 120 seggi secondo il voto di partito (Sainte-Laguë, 5% o un collegio), 71 collegi, e i collegi vinti in più si aggiungono */
function nuovazelanda(sh){const R=regs(),L=live(),n=naz(sh,R),tot=R.reduce((a,r)=>a+r.seats,0),base=Math.round(tot*120/130),w=zero(),F=L.slice().sort((a,b)=>n[b]-n[a]),top=F[0];
 const TR={};L.forEach(p=>TR[p]=p===F[0]||p===F[1]?1:.42);
 R.forEach(r=>{const m=r.id==='MRI',k=m?r.seats:Math.round(r.seats*64/123);for(let i=0;i<k;i++){let b=null,bv=-1;L.forEach(p=>{const q=(sh.reg[r.id][p]||0)*(m?1:TR[p]*(S.P[p].pos&&S.P[p].pos[0]>2&&(p===F[0]||p===F[1])?1.18:1))*(m&&p==='MAO'?4:1)*Math.exp(gauss()*(m?.35:.3));if(q>bv){bv=q;b=p}});if(b)w[b]++}});
 const v={};let q=L.filter(p=>n[p]>=LAW().thr||w[p]>0);if(!q.length)q=L;q.forEach(p=>v[p]=n[p]);const o=zero();addTo(o,divisor(v,base,z=>2*z+1));L.forEach(p=>{if(w[p]>o[p])o[p]=w[p]});return o}
/* Australia: gli indipendenti concentrano i voti in pochi collegi e lì vincono; gli altri collegi si decidono con le preferenze */
function australia(sh,o){const R=regs(),n=naz(sh,R),tot=R.reduce((a,r)=>a+r.seats,0);if(!S.P.IND||S.P.IND.np||CO().scen)return o;
 const k=Math.min(Math.round(tot*n.IND*(.95+gauss()*.12)),Math.round(tot*.3)),d=k-(o.IND||0);if(d<=0)return o;const r={...o},L=live().filter(p=>p!=='IND'&&o[p]>0),v={};L.forEach(p=>v[p]=o[p]);const c=largestRem(v,d);L.forEach(p=>r[p]-=c[p]||0);r.IND=k;return r}
/* nei collegi australiani restano sempre in due, e le schede sono ordinate per intero: le preferenze seguono la vicinanza, ma chi arriva primo nel collegio parte avanti */
{const _tw=window.trWinner;window.trWinner=function(xs,elig){if(!LAW().irv)return _tw.apply(this,arguments);xs.sort((a,b)=>b[1]-a[1]);if(xs.length<2)return xs[0][0];const Q=xs.slice(0,2).map(q=>({i:q[0],v:q[1],l:elig(S.coal[q[0]])[0]}));
 xs.slice(2).forEach(([j,x])=>{const o=elig(S.coal[j])[0];if(!o)return;const w=Q.map(s=>s.l?1/(3+dist(o,s.l)):.0001),W=w[0]+w[1];Q.forEach((s,k)=>s.v+=x*w[k]/W)});Q.forEach(s=>s.v*=Math.exp(gauss()*.05));return Q[0].v>=Q[1].v?Q[0].i:Q[1].i}}
const _al=allocate;allocate=function(sh,rng){const o=_al.apply(this,arguments),l=LAW();if(!o||!o.seats||!(l.p220||l.irv))return o;const old=RNG;if(rng)RNG=rng;try{o.seats=l.irv?australia(sh,o.seats):l.p220==='nz'?nuovazelanda(sh):albania(sh)}finally{RNG=old}return o};
/* Albania: tra i due partiti storici si passa poco, da una parte all'altra si sposta meno della metà dei voti che altrove si sposterebbero */
const _cs=computeShares;computeShares=function(){const r=_cs.apply(this,arguments);try{if(!r||!r.nat||!S||S.cid!=='AL'||S.saga||!S.P.PSA||!S.P.PDA)return r;const a=r.nat.PSA||0,b=r.nat.PDA||0,t=a+b;if(t<.5)return r;const k=a/t,k0=.506,k2=k0+(k-k0)*.4,
 f=o=>{const u=o.PSA||0,v=o.PDA||0,q=u+v;if(q<=0)return;const A=u*k2/k,B=v*(1-k2)/(1-k),z=q/(A+B);o.PSA=A*z;o.PDA=B*z};r.nat={...r.nat};f(r.nat);if(r.reg){const R={};Object.keys(r.reg).forEach(i=>{R[i]={...r.reg[i]};f(R[i])});r.reg=R}}catch(e){}return r};
Object.assign(window.PS187,{australia,nuovazelanda,albania});

/* quanto un partito piccolo fatica a farsi notare, in questi Paesi (sotto zero: la sua campagna rende di più) */
window.ECO139={AU:{easy:.25,norm:.35,hard:.55},NZ:{easy:-1,norm:-1.35,hard:-1.1},AL:{easy:.2,norm:.15,hard:.5},SM:{easy:-.2,norm:-.5,hard:-.5}};
/* Dove i blocchi sono alla pari, chi gioca rincorre più avversari insieme: qui le campagne dei rivali pesano meno, solo in Normale e Difficile */
{const K={AU:{norm:.6,hard:.4},NZ:{norm:.75,hard:.55},AL:{norm:.9,hard:.65}},_d=DIFF;DIFF=function(){const d=_d.apply(this,arguments),k=S&&S.cid&&K[S.cid]&&!S.saga&&K[S.cid][S.diff];return k?{...d,ai:d.ai*k}:d}}

/* ---------- leggi fuori luogo ---------- */
const via=(cc,ids)=>{const X=new Set(ids.split(' '));LAWS.forEach(l=>{if(X.has(l.id))l.not=[...new Set((l.not||[]).concat(cc))]})};
via(QUI,'sorteggiocsm fondoeuropei euro esercitoeu ergostativo federalfisc mafia scorie');
via(['NZ','AL','SM'],'portaerei altavel');
via(['AU','NZ'],'caporalato lavsud abolprov');
via(['SM'],'altavel trenninotte idrovie voliCorti rs_nucl nucl smr nato servmil stradesic paghemil riservisti difesa f35 spesadif industriadif servgio basi ferroregionali logistica merci rs_treni pedaggi acciaio ong rigassif porti spiagge mareplastica pesca eolico trivelle salvaisole grandinavi aeroporti metro abolprov br_lib geotermia lavsud');
via(['AL'],'f35 smr');
const _la=lawAvail;lawAvail=function(l){const k=S&&C[S.cid]&&(C[S.cid].scen?C[S.cid].base||(SCENX[S.cid]||SCEN[S.cid]||{}).base:S.cid);if(l&&l.not&&QUI.includes(k)&&l.not.includes(k))return false;return _la.apply(this,arguments)};

/* ---------- eventi del posto ---------- */
const E1=[
['AU','au220a','nat','Un’estate di fuoco',()=>'Quarantacinque gradi e vento da nord. Brucia la costa del Nuovo Galles del Sud, il fumo copre Sydney e i vigili del fuoco, quasi tutti volontari, sono in piedi da tre giorni.',[
 ['Manda l’esercito e paga i volontari',()=>{tempCost(.12,2);satG({rur:4,lav:2,cet:1});ch(S.me,.15);return 'Gli elicotteri arrivano in tempo per due paesi su tre. Chi li ha visti arrivare se lo ricorda.'}],
 ['Aiuti alle famiglie e boschi puliti prima della prossima estate',()=>{tempCost(.18,5);satG({rur:3,pen:2,stu:1});return 'Un piano di cinque anni. La prima estate tranquilla nessuno lo nota.'}],
 ['Sono affari degli Stati',()=>{ch(S.me,-.3);satG({rur:-5,lav:-2,cet:-2});return 'Una donna sfollata ti volta le spalle davanti alle telecamere. Gira per una settimana.'}]]],
['AU','au220b','geo','Ferro, carbone e buon vicinato',()=>'Pechino compra un terzo di quello che l’Australia vende all’estero. Una nave militare cinese passa al largo di Sydney, e Canberra deve decidere come rispondere.',[
 ['Protesta ufficiale e più pattuglie',()=>{E().dem-=.12;satG({pen:3,rur:-1,imp:-3});return 'Gli alleati applaudono. Il vino e l’orzo restano fermi in dogana.'}],
 ['Una telefonata, nessun comunicato',()=>{satG({imp:2,cet:1,pen:-1});return 'La nave riparte. Il dubbio se abbia capito, no.'}],
 ['Cerca nuovi mercati in India e Giappone',()=>{tempCost(.04,4);M().gpot+=.001;satG({imp:1,cet:1});return 'Ci vorranno anni, ma il primo carico salpa a primavera.'}]]],
['AU','au220c','eco','Tre candidati in fila per un bilocale',()=>'A Sydney una visita a un appartamento in affitto dura sei minuti e fuori ci sono quaranta persone. Chi ha trent’anni chiede perché i genitori avevano una casa e lui no.',[
 ['Meno visti agli studenti stranieri',()=>{M().rev-=.05;satG({rur:3,pen:2,lav:1,stu:-4,imp:-2});return 'Gli affitti rallentano. Le università fanno i conti delle aule vuote.'}],
 ['Costruisci sui parcheggi pubblici',()=>{tempCost(.2,6);satG({gio:4,stu:2,lav:2,cet:-1});M().gpot+=.001;return 'Seimila alloggi in quattro anni. I vicini raccolgono firme contro l’ombra.'}],
 ['Aumenta gli affitti solo una volta l’anno, e con un tetto',()=>{satG({gio:4,pre:3,imp:-4,cet:-1});M().gpot-=.001;return 'Chi è dentro respira. Gli annunci diminuiscono.'}]]],
['NZ','nz220a','ist','Un governo che non nasce',()=>'Dal voto del 7 novembre 2026 destra e sinistra hanno gli stessi seggi e in mezzo c’è un partito nuovo che non si decide. Il governo in carica sbriga solo gli affari correnti, e il dollaro scende.',[
 ['Offri al partito di mezzo le sue tre riforme',()=>{const o=S.P.OPP?'OPP':null;if(o&&o!==S.me)ch(o,.3);satG({cet:2,stu:2,imp:-1});E().dem+=.05;return 'Le trattative si sbloccano in parte. I tuoi alleati leggono il testo due volte.'}],
 ['Cerca un accordo per le leggi urgenti, con chi ci sta',()=>{satG({cet:3,lav:1,pen:1});ch(S.me,.1);return 'Bilancio e ospedali passano con voti di tutti. Il resto aspetta.'}],
 ['Aspetta che cedano gli altri',()=>{E().g-=.1;satG({imp:-3,cet:-2});return 'Settimane. I bambini a scuola imparano la parola «incaricato per l’ordinario».'}]],()=>S.t<=6],
['NZ','nz220b','nat','La terra trema a Hawke’s Bay',()=>'Un terremoto di magnitudo 6,8 scuote la costa orientale: strade interrotte, frane, case lesionate. La cassa pubblica per i terremoti dice che i soldi bastano per metà dei danni.',[
 ['Lo Stato paga tutto quello che manca',()=>{tempCost(.5,4);satG({rur:4,pen:3,lav:2});ch(S.me,.15);return 'Le prime case sono pronte prima dell’inverno. Il debito sale.'}],
 ['Paga, ma chi vive nelle zone a rischio si sposta',()=>{tempCost(.35,4);satG({rur:-2,cet:2,imp:1});return 'I geologi approvano. Un paese intero discute se andare via.'}],
 ['Un contributo una tantum da chi guadagna di più',()=>{M().rev+=.05;tempCost(.3,4);satG({pre:2,rur:2,imp:-4,cet:-2});return 'I conti tengono. Gli industriali la chiamano una seconda scossa.'}]]],
['NZ','nz220c','dir','In marcia fino a Wellington',()=>'Una hīkoi parte dall’estremo nord: nove giorni a piedi, quarantamila persone quando arriva davanti al Parlamento. Chiedono che il trattato di Waitangi non si tocchi.',[
 ['Esci e ascolta',()=>{satG({stu:4,gio:3,pre:3,rur:-3,agr:-1});const m=S.P.MAO?'MAO':null;if(m&&m!==S.me)ch(m,.1);return 'Una haka lunga tre minuti. Poi un’ora di discorsi, e tu prendi appunti.'}],
 ['Promuovi un comitato con i capi delle tribù',()=>{tempCost(.02,4);satG({cet:2,stu:1,pre:1});return 'Il comitato lavora con calma. È già più di prima.'}],
 ['Il Parlamento non decide per strada',()=>{satG({rur:3,agr:2,pen:1,stu:-5,gio:-4,pre:-2});return 'Le foto della piazza fanno il giro del mondo. La tua risposta pure.'}]]],
['AL','al220a','scan','La procura bussa al municipio',()=>'All’alba gli agenti della procura speciale portano via il sindaco di una grande città: appalti, tangenti e un conto in Svizzera. È del tuo schieramento, e nega tutto.',[
 ['La giustizia faccia il suo corso',()=>{S.eu.rel+=4;satG({stu:4,cet:3,lav:2});S.unity=clamp(S.unity-5,0,100);return 'A Bruxelles annotano. Nel partito qualcuno smette di salutarti.'}],
 ['Sospendilo e chiedi un processo veloce',()=>{satG({cet:2,lav:1});return 'Il sindaco perde la tessera e guadagna un’intervista.'}],
 ['È un attacco politico',()=>{S.eu.rel-=7;satG({stu:-5,cet:-4,gio:-3});S.unity=clamp(S.unity+4,0,100);return 'Il partito si stringe. Le ambasciate telefonano.'}]]],
['AL','al220b','amb','Torri sulla laguna',()=>'Un fondo straniero vuole costruire diecimila stanze accanto alla laguna di Zvërnec, dove si fermano i fenicotteri. Promette lavoro e quattro miliardi.',[
 ['Firma, l’economia ne ha bisogno',()=>{E().dem+=.15;M().gpot+=.002;S.eu.rel-=3;satG({imp:5,lav:2,stu:-5,gio:-2});return 'Arrivano le ruspe. I fenicotteri quell’anno si fermano in Grecia.'}],
 ['Metà stanze e lontano dall’acqua',()=>{E().dem+=.06;satG({imp:2,cet:1,stu:-1});return 'Il fondo brontola e resta. Gli ambientalisti contano i metri.'}],
 ['La laguna non si tocca',()=>{S.eu.rel+=4;satG({stu:5,gio:3,imp:-5,lav:-1});return 'Un biologo piange in diretta. Il fondo sposta i soldi in Montenegro.'}]]],
['AL','al220c','soc','Il medico parte sabato',()=>'Nell’ospedale di Kukës resta un solo cardiologo, e ha appena firmato un contratto in Germania. Ogni anno il Paese perde l’equivalente di una cittadina, quasi tutta sotto i quarant’anni.',[
 ['Stipendio doppio a chi resta in provincia',()=>{tempCost(.15,6);satG({pen:4,rur:4,dip:3,imp:-1});return 'Il cardiologo disfa la valigia. Altri chiedono le stesse condizioni.'}],
 ['Chi studia medicina qui lavora qui tre anni',()=>{satG({pen:3,rur:3,stu:-5,gio:-4});return 'Gli studenti occupano la facoltà. Le corsie sono meno vuote.'}],
 ['Non si può fermare chi parte',()=>{satG({pen:-3,rur:-4,gio:1});M().gpot-=.001;return 'Sabato parte l’autobus per Monaco. È pieno.'}]]],
['SM','sm220a','geo','L’Europa bussa al Titano',()=>'L’accordo con l’Unione europea è stato firmato a Bruxelles il 19 ottobre 2026. Il governo vuole farlo votare dal Consiglio; l’opposizione raccoglie firme per un referendum.',[
 ['Lo vota il Consiglio, subito',()=>{S.eu.rel+=6;satG({imp:4,stu:2,cet:1,pen:-3,rur:-3});return 'Passa di misura. Davanti al Palazzo Pubblico c’è chi fischia e chi brinda.'}],
 ['Che decidano i cittadini',()=>{if(ROLL()<.58){S.eu.rel+=5;satG({pen:2,rur:2,imp:2,stu:2});ch(S.me,.15);return 'Vince il sì, e nessuno può più dire che gliel’hanno imposto.'}S.eu.rel-=6;satG({rur:3,pen:2,imp:-5,stu:-4});return 'Vince il no per ottocento voti. A Bruxelles cercano sulla carta dov’è San Marino.'}],
 ['Prendi tempo',()=>{S.eu.rel-=4;satG({imp:-2,rur:1,cet:-1});return 'Una commissione studia. L’aveva già fatto per dieci anni.'}]]],
['SM','sm220b','eco','I conti della banca di Stato',()=>'Nel bilancio della banca più grande ci sono crediti vecchi di quindici anni che nessuno pagherà. Gli ispettori chiedono altri capitali pubblici, in un Paese che ha già il debito delle banche sulle spalle.',[
 ['Nuovi soldi, e fuori i nomi dei debitori',()=>{tempCost(1,2);satG({lav:4,stu:4,cet:2,imp:-3});return 'La lista occupa due pagine di giornale. La leggono tutti, anche quelli che ci sono dentro.'}],
 ['Cerca un socio straniero',()=>{if(ROLL()<.5){satG({imp:3,cet:2});return 'Arriva una banca austriaca con un assegno e molte condizioni.'}satG({imp:-2,cet:-1});return 'Guardano i conti, ringraziano e vanno a pranzo a Rimini.'}],
 ['Spalma le perdite su vent’anni',()=>{M().spend+=.08;satG({cet:-2,pen:-1});return 'Il problema diventa piccolo e molto lungo.'}]]],
['SM','sm220c','lav','Settemila persone alla dogana',()=>'Ogni mattina settemila lavoratori salgono da Rimini: un posto su tre. Un accordo fiscale con l’Italia scade e le code sulla superstrada arrivano a Serravalle.',[
 ['Rinnova l’accordo e paga di più',()=>{tempCost(.3,4);satG({imp:4,lav:1,rur:-2});return 'Le fabbriche respirano. Qualcuno chiede perché non si assumono i residenti.'}],
 ['Autobus e treno fino a Rimini',()=>{tempCost(.45,6);M().gpot+=.001;satG({stu:4,lav:2,imp:2,gio:2});return 'Rispunta il progetto della vecchia ferrovia, chiusa nel 1944. Stavolta c’è un tratto che si muove davvero.'}],
 ['Prima chi abita qui',()=>{E().g-=.1;satG({lav:3,rur:3,pre:2,imp:-5});return 'I residenti disoccupati sono quattrocento. I posti scoperti, millesettecento.'}]]]
];
E1.forEach(([c,id,cat,t,tx,ch,se])=>GEV.push({id,cat,t,tx,ch,cond:()=>qui(c)&&!CO().city&&evOn(cat)&&(!se||se())}));
const _pe=pickEv;pickEv=function(pool,gap){if(S&&QUI.includes(S.cid)&&pool&&pool.length>6&&RNG()<.22){const P=pool.filter(e=>/^(au|nz|al|sm)220/.test(e.id));if(P.length){const r=_pe.call(this,P,gap);if(r)return r}}return _pe.apply(this,arguments)};
/* chi sta in quale organismo va saputo dal primo giorno */
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);if(S&&QUI.includes(S.cid)&&!S.intl&&!CO().city&&window.INTL92)INTL92();return r};
GUIDE131.push(()=>[['Australia, Nuova Zelanda, Albania e San Marino','Quattro Paesi fuori dall’Unione europea. In Australia si vota in 150 collegi mettendo i candidati in ordine: se nessuno arriva a metà, contano le seconde scelte, quindi conviene non farsi odiare da nessuno. In Nuova Zelanda i seggi seguono il voto di partito, sopra il 5%, ma ai sette collegi māori basta vincere lì per entrare: a volte la Camera si allarga. In Albania i 140 seggi si dividono in dodici contee, e in quelle piccole solo i due grandi partiti ce la fanno. A San Marino si eleggono sessanta consiglieri con una soglia del 3,5%; non c’è un capo del governo, e a rappresentare la maggioranza è il segretario agli Esteri; i due Capitani Reggenti cambiano ogni sei mesi. Australia e Nuova Zelanda votano ogni tre anni: il tempo per governare è poco. L’Albania può chiedere l’ingresso nell’Unione dalla scheda Esteri; San Marino usa l’euro senza farne parte.']]);
})();
