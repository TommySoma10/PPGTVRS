/* ===== v137: vicende dell'opposizione — storie a più tappe che ricordano le scelte e muovono seggi, alleati, regioni e referendum ===== */
(function(){
const pick=a=>a[Math.floor(RNG()*a.length)],E_=s=>esc(s);
const W=()=>S.t*13+(S.wk||0);
const isOpp=()=>!!(S&&S.gov&&S.gov.pm&&S.gov.pm!==S.me&&S.P[S.gov.pm]&&!S.gov.cab.includes(S.me)&&!S.gov.sup.includes(S.me));
const on=()=>!!(S&&S.P&&S.screen==='ai'&&!S.preview&&!S.over&&!S.hot&&!S.min125&&!CO().city&&!(S.car&&S.car.phase)&&isOpp());
/* ---------- scorciatoie per gli effetti ---------- */
const all=v=>GROUPS.forEach(g=>gm(S.me,g.id,v)),g=(k,v)=>k.split(' ').forEach(x=>gm(S.me,x,v));
const UN=v=>S.unity=clamp(S.unity+v,0,100),CR=v=>window.ORG121&&ORG121.add(S.me,'cre',v),RA=v=>window.ORG121&&ORG121.add(S.me,'rad',v),CH=v=>ch(S.me,v);
const cre=()=>window.ORG121?ORG121.get(S.me).cre:54,rad=()=>window.ORG121?ORG121.get(S.me).rad:50;
const BL=v=>{S.opp=S.opp||{blame:30,tries:0};S.opp.blame=clamp(S.opp.blame+v,0,100)};
const PM=v=>{ch(S.gov.pm,-v);GROUPS.forEach(x=>gm(S.gov.pm,x.id,-v*.06))};
const PS=(p,v)=>{if(S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]+v,0,100)};
const partners=()=>govPartners().filter(p=>p!==S.gov.pm&&p!==S.me&&S.P[p]);
const weak=()=>partners().sort((a,b)=>(S.gov.psat[a]??50)-(S.gov.psat[b]??50))[0];
const allPS=v=>partners().forEach(p=>PS(p,v));
const lead=p=>S.P[p].leader,mins=()=>Object.values(S.gov.team||{});
const move=(p,n)=>{n=Math.min(n,(S.seats[p]||0)-1);if(n<1)return 0;S.seats[p]-=n;S.seats[S.me]=(S.seats[S.me]||0)+n;syncMPs();return n};
const maj=()=>govParties().concat(S.gov.sup).reduce((a,p)=>a+(S.seats[p]||0),0);
const majTx=()=>{const d=maj()-majority();return d<0?' Adesso il governo non ha più la maggioranza: gli mancano '+(-d)+' voti.':d<6?' La maggioranza si regge su '+(d+1)+' voti.':''};
/* effetti visibili: stessi numeri prima e dopo una scelta */
window.FX123={read:()=>({v:(computeShares().nat[S.me]||0)*100,un:S.unity,cr:cre(),ra:rad(),ch:me().ch,bl:S.opp?S.opp.blame:30,se:S.seats?S.seats[S.me]||0:0,al:S.gov&&isOpp()?Math.min(100,...partners().map(p=>S.gov.psat[p]??50)):null}),
 chips:(a,b)=>{const o=[],s=(d,t,k,inv)=>{if(d==null||isNaN(d)||Math.abs(d)<k)return;const up=inv?d<0:d>0;o.push(`<span class="chip ${up?'up':'dn'}">${t} ${d>0?'+':'−'}${fmt1(Math.abs(d))}</span>`)};
  s(b.v-a.v,'Voti',.05);s(b.se-a.se,'Seggi',.5);s(b.un-a.un,'Unità',.4);s(b.cr-a.cr,'Credibilità',.4);s(b.ra-a.ra,'Radicamento',.4);s(b.ch-a.ch,'Carisma',.04);s(b.bl-a.bl,'Colpa',.5,1);if(a.al!=null&&b.al!=null)s(b.al-a.al,'Fiducia dell’alleato più debole',.5,1);return o.join('')}};
const NG={lav:'operai delle fabbriche in crisi',dip:'insegnanti e infermieri',agr:'agricoltori con i trattori',stu:'studenti',pen:'pensionati',pre:'precari e rider',imp:'piccoli imprenditori',rur:'cittadini dei paesi senza servizi',gio:'giovani senza casa',cet:'famiglie strozzate dai mutui'};
const angry=()=>{const L=GROUPS.filter(x=>NG[x.id]).sort((a,b)=>S.sat[a.id]-S.sat[b.id]);return L[Math.floor(RNG()*3)].id};

/* ---------- le vicende ----------
   ogni tappa: t titolo, tx testo, ch scelte [titolo, spiegazione, fn -> [testo, tappa successiva|null, settimane], costo, condizione] */
const ARC=[
{id:'dossier',cond:()=>mins().some(x=>x.p!==S.me),ctx:()=>{const x=mins().filter(x=>x.p!==S.me).sort((a,b)=>b.risk-a.risk)[Math.floor(RNG()*3)]||mins()[0];return {m:x.m,nm:x.nm,p:x.p,ok:RNG()<.4+x.risk*.5}},stages:[
 {t:c=>'Una busta sulla scrivania',tx:c=>'Dentro ci sono carte su '+c.nm+' ('+MINN[c.m]+'): consulenze pagate ad amici, a quanto pare. Nessuno ha firmato la lettera. Non sai se è tutto vero.',ch:c=>[
  ['Fai verificare le carte','Servono alcune settimane, poi saprai la verità',()=>['Due avvocati e un giornalista fidato si mettono al lavoro.',1,4],1],
  ['Vai in televisione stasera','Se sono vere colpisci subito, se sono false ne paghi tu il prezzo',()=>{if(c.ok){all(.018);PM(.2);return ['Le carte sono autentiche. Il ministero balbetta, la notizia apre tutti i telegiornali.',2,3]}all(-.018);CR(-8);CH(-.15);return ['In diretta va tutto bene. La mattina dopo un perito dimostra che le firme sono false.',3,2]}],
  ['Consegna tutto ai magistrati','Nessun vantaggio subito, ma credibilità',()=>{CR(3);c.mag=1;return ['Lasci la busta in procura e lo fai sapere con due righe.',c.ok?2:4,8]}]]},
 {t:c=>c.ok?'Le carte sono autentiche':'Le carte sono false',tx:c=>c.ok?'La verifica non lascia dubbi: '+c.nm+' ha pagato consulenze inutili a tre amici. Adesso decidi come usarle.':'Qualcuno voleva farti fare una brutta figura: firme copiate, timbri sbagliati. Per ora lo sai solo tu.',ch:c=>c.ok?[
  ['Interrogazione in aula, carte alla mano','Colpisci il governo e guadagni credibilità',()=>{CR(4);PM(.2);all(.012);return ['Leggi i nomi uno per uno. In aula cala il silenzio.',2,3]}],
  ['Mostrale prima agli alleati del governo',partners().length?'Semini il dubbio nella maggioranza':'Il governo non ha alleati',()=>{allPS(-9);PM(.1);return ['Gli alleati chiedono spiegazioni a porte chiuse. La maggioranza scricchiola prima ancora che la notizia esca.',2,3]},0,()=>partners().length>0]]:[
  ['Buttale via','Eviti la trappola',()=>{CR(1.5);return ['La busta finisce nel tritacarte. Chi l’ha spedita aspetta invano.',null]}],
  ['Usale lo stesso','Può andare bene, ma se si scopre è un disastro',()=>{if(ROLL()<.35){PM(.25);all(.015);return ['Nessuno controlla davvero. Il ministero passa settimane a difendersi.',null]}CR(-13);all(-.02);return ['Un quotidiano ricostruisce tutto: sapevi che erano false.',3,2]}]]},
 {t:c=>c.nm+' vacilla',tx:c=>(c.mag?'I magistrati hanno aperto un fascicolo, e adesso lo sanno tutti. ':'La storia non esce dalle prime pagine. ')+'Il ministero è fermo e '+lead(S.gov.pm)+' evita le domande.',ch:c=>{const v=S.gov.team&&S.gov.team[c.m]?motionVote(c.m,true):null;return [
  ['Chiedi la sfiducia individuale','Voti previsti '+(v?v.yes+', ne servono '+v.need:'incerti')+'. Se fallisce il governo si ricompatta',()=>{const r=motionVote(c.m);if(r.pass){const n=replaceMin(c.m);all(.03);PM(.15);CH(.15);PS(c.p,-8);return ['Con '+r.yes+' voti '+c.nm+' perde il ministero. Al suo posto arriva '+n.nm+'. È una vittoria piena.',null]}allPS(4);BL(5);all(.006);return ['Solo '+r.yes+' voti, ne servivano '+r.need+'. '+c.nm+' resta e la maggioranza applaude in piedi.',null]},0,()=>!!v],
  ['Lascia che si consumi','Meno gloria, nessuna colpa',()=>{if(RNG()<.55){const n=replaceMin(c.m);all(.015);PM(.1);return ['Dopo tre settimane '+c.nm+' si dimette «per senso delle istituzioni». Arriva '+n.nm+'.',null]}PM(.05);return ['La polemica si spegne da sola. Resta l’imbarazzo.',null]}],
  ['Tratta il tuo silenzio','Fondi per i territori dove sei forte, ma se si sa perdi credibilità',()=>{const R=CO().regions.filter(r=>!r.fixed).sort((a,b)=>(computeShares().reg[b.id][S.me]||0)-(computeShares().reg[a.id][S.me]||0)).slice(0,2);R.forEach(r=>camp(S.me,r.id,.08));CR(-7);UN(2);return ['Arrivano strade e scuole in '+R.map(r=>rname(r.id)).join(' e ')+'. Qualcuno si chiede perché hai smesso di parlarne.',null]}]]}},
 {t:c=>'Era un falso',tx:c=>c.nm+' ti chiede le scuse in diretta e annuncia querela. I tuoi parlamentari guardano il pavimento.',ch:c=>[
  ['Chiedi scusa','Recuperi credibilità, perdi un po’ di carisma',()=>{CR(5);CH(-.1);return ['Poche parole, senza scuse per te. Il caso si chiude.',null]}],
  ['Rilancia: «Le domande restano»','La base ti segue, gli altri no',()=>{UN(3);CR(-5);g('cet pen',-.015);return ['I tuoi applaudono. Tutti gli altri cambiano canale.',null]}]]},
 {t:c=>'I magistrati archiviano',tx:c=>'Le carte erano false. In procura ti ringraziano per non averle date ai giornali.',ch:c=>[
  ['Raccontalo','«Ecco come si fa opposizione»',()=>{CR(5);g('cet dip',.015);return ['Un editoriale ti prende a esempio. '+c.nm+' ti stringe la mano in aula.',null]}],
  ['Non dire niente','Ti fai un amico nel governo',()=>{CR(2);S.rel[c.p]=(S.rel[c.p]||0)+8;return ['La voce gira lo stesso: '+pn(c.p)+' ti deve un favore.',null]}]]}]},

{id:'casacca',cond:()=>govParties().some(p=>p!==S.me&&(S.seats[p]||0)>=8),ctx:()=>{const p=govParties().filter(p=>p!==S.me&&(S.seats[p]||0)>=8).sort((a,b)=>(S.gov.psat[a]??60)-(S.gov.psat[b]??60))[0];return {p,n:clamp(Math.round((S.seats[p]||0)*.04),2,7),nm:newName()}},stages:[
 {t:c=>'Un messaggio a mezzanotte',tx:c=>c.nm+' siede in Parlamento con '+pn(c.p)+' e parla anche per altri '+(c.n-1)+(c.n===2?' collega':' colleghi')+': «Lì dentro non si respira più. Possiamo vederci, lontano dalle telecamere?»',ch:c=>[
  ['Incontro riservato','Senti che cosa vogliono',()=>['Una cucina in periferia, telefoni spenti, caffè pessimo.',1,2],1],
  ['Accoglienza davanti ai fotografi','Seggi subito, ma il partito protesta e il governo ti attacca',()=>{const n=move(c.p,c.n);UN(-4);CR(-3);BL(6);S.rel[c.p]=(S.rel[c.p]||0)-15;c.k=n;return [n+' seggi in più, tra flash e bandiere.'+majTx(),2,3]}],
  ['«Non compro nessuno»','Nessun seggio, più credibilità',()=>{CR(5);CH(.05);return ['La frase fa il giro dei giornali. '+c.nm+' resta dov’era, più a disagio di prima.',null]}]]},
 {t:c=>'Che cosa vogliono',tx:c=>'Il gruppo di '+c.nm+' è pronto, ma chiede garanzie per il futuro.',ch:c=>{const k=[0,1,2].map(a=>[a,Math.abs(S.P[c.p].pos[a]-me().pos[a])]).sort((a,b)=>b[1]-a[1])[0][0];return [
  ['Posti sicuri nelle liste','+'+c.n+' seggi, ma chi era in fila si arrabbia (unità −6)',()=>{const n=move(c.p,c.n);UN(-6);c.k=n;return [n+' seggi in più. I dirigenti locali scoprono dai giornali che il loro posto è di un altro.'+majTx(),2,3]}],
  ['Un punto del programma','+'+c.n+' seggi, ma la linea si sposta su '+AXES[k].toLowerCase(),()=>{const n=move(c.p,c.n);me().pos[k]=clamp(me().pos[k]+Math.sign(S.P[c.p].pos[k]-me().pos[k]),-10,10);CR(-2);c.k=n;return [n+' seggi in più. Il programma cambia di una riga, che tutti notano.'+majTx(),2,3]}],
  ['Nessuna promessa','Può bastare la rabbia, o forse no',()=>{if(RNG()<.42){const n=move(c.p,Math.max(1,Math.round(c.n/2)));CR(3);c.k=n;return ['Alcuni se ne vanno. '+n+(n===1?' resta':' restano')+' con te, senza chiedere nulla.'+majTx(),2,3]}return ['Silenzio, poi qualcuno si alza. Nessuno di loro cambierà partito.',null]}]]}},
 {t:c=>'La risposta di '+pn(c.p),tx:c=>lead(c.p)+' convoca la stampa: «È il mercato delle poltrone». Il governo prova a fare quadrato.',ch:c=>[
  ['«Erano liberi di scegliere»','Tieni il punto',()=>{PS(c.p,-6);return ['La polemica dura una settimana. I seggi restano.',null]}],
  ['Affonda: «La maggioranza si sfalda»','Colpisci il governo, ma sale la colpa',()=>{PM(.12);allPS(-5);BL(7);all(.01);return ['Ogni voto in aula diventa una conta. Tra gli alleati cresce il nervosismo.',null]}],
  ['Offri una tregua','Ricuci il rapporto',()=>{S.rel[c.p]=(S.rel[c.p]||0)+12;CR(1);return ['Una telefonata tra leader. «Finisce qui», dite entrambi.',null]}]]}]},

{id:'piazza',ctx:()=>({g:angry(),nm:newName()}),stages:[
 {t:c=>'La piazza chiama',tx:c=>'Migliaia di persone contro il governo: '+NG[c.g]+'. '+c.nm+', alla testa del corteo, ti chiede di esserci.',ch:c=>[
  ['In prima fila','Conquisti il loro voto, ma rispondi anche di quello che succede',()=>{g(c.g,.055);BL(5);return ['Cammini tra gli striscioni per tre chilometri. Molti si fermano a stringerti la mano.',1,1]}],
  ['Porta le loro richieste in aula','Meno applausi, più credibilità',()=>{g(c.g,.028);CR(3);return ['Una delegazione entra in Parlamento con te. Il ministro prende appunti.',2,5]}],
  ['Resta fuori','Rassicuri i moderati, deludi la piazza',()=>{g(c.g,-.02);g('cet',.015);return ['Mandi un messaggio di solidarietà. In piazza lo leggono e fischiano.',null]}]]},
 {t:c=>'Scontri nella notte',tx:c=>'A corteo finito un gruppo a volto coperto assalta le vetrine. Quattordici feriti. Tutti i microfoni sono per te.',ch:c=>[
  ['Condanna netta','Credibilità, ma una parte della piazza si sente tradita',()=>{CR(4);g(c.g,-.018);g('cet pen',.018);return ['«Chi rompe una vetrina non parla per noi.» '+c.nm+' annuisce, altri no.',2,5]}],
  ['«Il governo non li ascolta da mesi»','La piazza si stringe a te, i moderati no',()=>{g(c.g,.03);g('cet pen',-.02);BL(9);return ['La frase viene ripetuta per giorni, da chi ti ama e da chi ti detesta.',2,5]}],
  ['Vai in ospedale dai feriti','Manifestanti e agenti, senza telecamere',()=>{CH(.12);all(.007);return ['Una foto rubata da un infermiere vale più di dieci comizi.',2,5]},1]]},
 {t:c=>'Il governo apre un tavolo',tx:c=>'Dopo settimane di pressione '+lead(S.gov.pm)+' riceve i rappresentanti dei manifestanti e concede qualcosa.',ch:c=>[
  ['Rivendica il risultato','Se la gente ci crede, il merito è tuo',()=>{if(ROLL()<.6){all(.016);g(c.g,.02);return ['«Senza di noi non si sarebbero mossi.» Stavolta quasi tutti sono d’accordo.',null]}GROUPS.forEach(x=>gm(S.gov.pm,x.id,.012));return ['I titoli dicono: «Il governo risolve la vertenza». Il tuo nome è a pagina nove.',null]}],
  ['«Non basta», rilancia','Puoi mettere il governo alle corde o perdere la piazza',()=>{if(ROLL()<.45){PM(.2);allPS(-6);g(c.g,.02);return ['Il corteo torna il doppio più grande. Tra gli alleati volano accuse.',null]}g(c.g,-.03);UN(-2);return ['In piazza sono in pochi. La gente voleva tornare a casa con qualcosa, e l’ha avuto.',null]}],
  ['Candida '+c.nm,'Radicamento e voti di quella categoria',()=>{RA(6);g(c.g,.03);UN(-2);return [c.nm+' accetta. Nei circoli arrivano facce mai viste prima.',null]},1]]}]},

{id:'patto',cond:()=>{const w=weak();return !!w&&S.const&&S.const.head!=='pres'&&(S.gov.psat[w]??60)<62&&maj()-(S.seats[w]||0)<majority()},ctx:()=>({p:weak()}),stages:[
 {t:c=>'Una cena mai avvenuta',tx:c=>lead(c.p)+', che con '+pn(c.p)+' sostiene il governo, ti parla sottovoce: «Potremmo staccare la spina. Ma ho bisogno di sapere che dopo ci sarete anche voi».',ch:c=>[
  ['Accetta il patto','Il governo comincia a perdere un pezzo, in segreto',()=>{PS(c.p,-14);return ['Una stretta di mano. Nessuno scrive niente.',1,4]}],
  ['Chiedi prima un gesto pubblico','Più sicuro, ma può tirarsi indietro',()=>{if(RNG()<.55){PS(c.p,-10);PM(.1);return ['Il giorno dopo '+pn(c.p)+' vota contro il governo su un emendamento. Il segnale è arrivato.',1,4]}return ['«Troppo rischio.» La cena non è mai avvenuta davvero.',null]}],
  ['Racconta tutto ai giornali','Fai esplodere il caso adesso, ma ti fai un nemico',()=>{PS(c.p,-7);PM(.12);CR(2);S.rel[c.p]=(S.rel[c.p]||0)-25;return ['La maggioranza litiga in pubblico. '+lead(c.p)+' non ti saluterà più per un pezzo.',null]}]]},
 {t:c=>'Qualcuno ha parlato',tx:c=>'Un giornale scrive di «contatti segreti» tra te e '+pn(c.p)+'. '+lead(S.gov.pm)+' vuole risposte entro stasera.',ch:c=>[
  ['Nega tutto','Se la bugia regge il patto continua',()=>{if(ROLL()<.6){PS(c.p,-5);return ['Neghi con un sorriso. Regge.',2,4]}CR(-7);PS(c.p,8);return ['Spunta una foto del ristorante. '+pn(c.p)+' torna di corsa dal premier.',null]}],
  ['Stringi i tempi','Convinci gli indecisi del suo partito',()=>{PS(c.p,-13);return ['Una notte di telefonate. La mattina dopo i numeri ci sono, o quasi.',2,1]},1],
  ['Lascia perdere','Nessun rischio',()=>{S.rel[c.p]=(S.rel[c.p]||0)-8;return ['«Non era il momento.» Dall’altra parte del telefono, silenzio.',null]}]]},
 {t:c=>'È il momento',tx:c=>{const i=window.sfiducia117?sfiducia117():null;return pn(c.p)+' è pronto. '+(i?'Oggi la mozione avrebbe circa il '+Math.round(i.pr*100)+'% di possibilità; con il patto la fiducia di '+pn(c.p)+' nel governo è ai minimi.':'La maggioranza è appesa a un filo.')},ch:c=>{const i=window.sfiducia117?sfiducia117():null;return [
  ['Presenta la mozione di sfiducia',!i||i.used?'Già presentata in questo trimestre':'Si vota subito',()=>{PS(c.p,-100);S.modal=null;sfiduciaGo();return null},2,()=>!!i&&!i.used&&(!i.cons||!!i.alt)],
  ['Aspetta che si logorino','Meno rischi, meno risultato',()=>{PS(c.p,-9);PM(.12);return ['Il governo resta in piedi, ma ogni settimana costa di più.',null]}],
  ['Rompi il patto','Ti tieni le mani libere',()=>{CR(-2);PS(c.p,6);S.rel[c.p]=(S.rel[c.p]||0)-15;return [lead(c.p)+' scopre di essere solo. Non lo dimenticherà.',null]}]]}}]},

{id:'firme',cond:()=>firmeL().length>0,ctx:()=>({L:firmeL().slice(0,2)}),stages:[
 {t:c=>'Centomila firme',tx:c=>'I circoli vogliono un referendum per cancellare una legge del governo. Le firme si raccolgono ai banchetti: conta quanto il partito è radicato (oggi '+Math.round(rad())+' su 100).',ch:c=>[...c.L.map(id=>['Contro «'+lawName(getLaw(id))+'»','Consenso stimato per la legge: '+Math.round(lawSupportShare(getLaw(id))*100)+'%',()=>{c.id=id;c.f=rad()*.6;RA(2);return ['I primi banchetti aprono nelle piazze dei capoluoghi.',1,4]},1]),
  ['Non ora','I circoli ci restano male',()=>{UN(-2);return ['«La prossima volta», dici. L’hanno già sentito.',null]}]]},
 {t:c=>'A metà raccolta',tx:c=>'Siete al '+Math.round(clamp(c.f*.8+8,15,75))+'% delle firme e il tempo stringe.',ch:c=>[
  ['Ci metti la faccia, piazza per piazza','Molte più firme',()=>{c.f+=30;CH(.05);RA(2);return ['Quaranta banchetti in venti giorni. Hai perso la voce.',2,4]},1],
  ['Chiedi aiuto ai sindacati','Più firme, ma le imprese si allontanano',()=>{c.f+=22;g('imp',-.02);g('lav',.015);return ['I delegati portano i moduli in fabbrica.',2,4]}],
  ['Continua così','Contano solo i circoli',()=>{c.f+=8;return ['I volontari fanno quello che possono.',2,4]}]]},
 {t:c=>c.f>=52?'Le firme ci sono':'Le firme non bastano',tx:c=>c.f>=52?'Le scatole arrivano su tre furgoni. Il referendum su «'+lawName(getLaw(c.id))+'» si farà.':'Alla conta finale ne mancano troppe. La legge «'+lawName(getLaw(c.id))+'» resta dov’è.',ch:c=>c.f>=52?[
  ['Deposita le firme','Si vota in primavera',()=>{const t=nextSpring(S.t);if(!S.refs.some(r=>r.id===c.id)&&S.passed.includes(c.id))S.refs.push({id:c.id,t,by:S.me});PM(.1);UN(4);all(.01);logm('Il tuo partito deposita le firme: referendum su «'+lawName(getLaw(c.id))+'» in '+seasonLabel(t).toLowerCase()+'.');return ['La foto dei furgoni è su tutti i giornali. Si voterà in '+seasonLabel(t).toLowerCase()+'.',null]}],
  ['Usale per trattare','Rinunci al voto e il governo ti ascolta su altro',()=>{CR(-3);BL(-8);all(.014);UN(-2);return ['Il governo promette modifiche. I volontari ti chiedono a cosa sono serviti.',null]}]]:[
  ['Ringrazia i volontari','Il lavoro nei territori resta',()=>{RA(5);CH(-.05);return ['Una cena in ogni circolo. Molti di quei moduli diventano tessere.',null]}],
  ['Dai la colpa alle regole','La base ti crede, gli altri meno',()=>{UN(3);CR(-3);return ['«Hanno reso impossibile firmare.» Il giorno dopo nessuno ne parla più.',null]}]]}]},

{id:'regione',cond:()=>feudi().length>0,ctx:()=>{const r=feudi()[0];return {r:r.r,p:r.p,b:r.b}},stages:[
 {t:c=>'Dimissioni in '+rname(c.r),tx:c=>'La giunta di '+pn(c.p)+' cade per uno scandalo e si torna a votare. Nei sondaggi siete a '+fmt1(Math.abs(c.b)*100)+' punti '+(c.b<0?'di distanza':'di vantaggio')+'. Chi candidi?',ch:c=>[
  ['Una figura del partito','La base si mobilita',()=>{c.s=.02+rad()*.0012;UN(3);c.nm=newName();return [c.nm+' gira la regione da vent’anni e conosce ogni sindaco.',1,3]}],
  ['Un volto civico','Convince i moderati, il partito mugugna',()=>{c.s=.1;UN(-3);c.nm=newName();return [c.nm+' dirige un ospedale e non ha mai avuto una tessera.',1,3]}],
  ['Non ti ci metti','Nessun rischio',()=>{RA(-2);return ['I vostri elettori in '+rname(c.r)+' restano a casa.',null]}]]},
 {t:c=>'L’ultima settimana in '+rname(c.r),tx:c=>c.nm+' è in rimonta. I giornali nazionali hanno mandato gli inviati: ormai è un voto sul governo.',ch:c=>[
  ['Vai tu, ogni giorno','Aumenti le possibilità, ma se si perde perdi anche tu',()=>{c.s+=.1;c.me=1;return ['Dormi in macchina, parli in dodici piazze.',2,1]},1],
  ['Fallo diventare un voto sul governo','Funziona se il governo è impopolare (gradimento '+Math.round(approval())+')',()=>{c.s+=clamp((50-approval())/130,-.08,.14);BL(2);return ['Sui manifesti non c’è più il nome della regione, ma quello di '+lead(S.gov.pm)+'.',2,1]}],
  ['Parla solo di ospedali e treni','Un piccolo aiuto, senza rischi',()=>{c.s+=.04;CR(2);return ['Campagna porta a porta, niente telecamere.',2,1]}]]},
 {go:c=>{c.w=RNG()<clamp(.42+c.b*2.2+c.s*1.6,.08,.92)?1:0;if(c.w){S.regColor[c.r]=S.me;initGovs();S.govs[c.r]={p:S.me,name:c.nm,pop:58};camp(S.me,c.r,.1);all(.012)}else{camp(S.me,c.r,-.03);if(c.me)CH(-.18)}logm((c.w?'Vittoria in ':'Sconfitta in ')+rname(c.r)+': '+c.nm+(c.w?' guida la regione.':' si ferma a un passo.'))},
  t:c=>c.w?rname(c.r)+' è vostra':'Persa '+rname(c.r),tx:c=>c.w?c.nm+' vince e in sede si balla fino alle tre. Da domani governate una regione che era di '+pn(c.p)+'.':'Lo scarto è di pochi punti. '+c.nm+' saluta i volontari uno per uno.',ch:c=>c.w?[
  ['«È l’avviso di sfratto»','Attacchi il governo nazionale',()=>{PM(.18);allPS(-6);return ['Nella maggioranza comincia il processo. Qualcuno chiede un rimpasto.',null]}],
  ['«Adesso governiamo bene»','Credibilità e radicamento',()=>{CR(4);RA(5);return ['La prima delibera riguarda le liste d’attesa. Se ne accorgono anche gli altri.',null]}]]:[
  ['Riconosci la sconfitta','Credibilità',()=>{CR(3);return ['Telefoni a chi ha vinto. Il partito si rimette al lavoro.',null]}],
  ['«Il candidato era sbagliato»','Ti salvi tu, il partito si divide',()=>{UN(-5);CH(.06);return [c.nm+' ti risponde a mezzo stampa. Nei circoli si litiga per settimane.',null]}]]}]},

{id:'ombra',stages:[
 {t:c=>'Il governo ombra',tx:c=>'I sondaggi dicono che molti ti ascoltano, ma pochi ti vedono a Palazzo. Qualcuno propone di presentare una squadra pronta a governare.',ch:c=>[
  ['Una squadra di esperti','Più credibilità, il partito si sente messo da parte',()=>{CR(5);UN(-4);c.k='esp';return ['Un’economista, un primario, un ex prefetto. I dirigenti applaudono a denti stretti.',1,4]}],
  ['I volti del partito','Il partito si compatta',()=>{UN(5);CR(1);c.k='par';return ['Tutte le correnti hanno una poltrona, anche se finta.',1,4]}],
  ['Meglio di no','«Porta sfortuna»',()=>['L’idea finisce in un cassetto.',null]]]},
 {t:c=>'La contromanovra',tx:c=>'La tua squadra deve scrivere una legge di bilancio alternativa. La domanda è una sola: chi paga?',ch:c=>[
  ['Ogni spesa ha la sua copertura','Meno entusiasmo, molta credibilità',()=>{CR(c.k==='esp'?7:5);g('cet imp',.022);return ['Quaranta pagine di tabelle. Un istituto indipendente dice che i conti tornano.',2,4]},1],
  ['Promesse per tutti','Voti subito, ma qualcuno farà i conti',()=>{all(.024);c.bug=1;return ['Meno tasse, più pensioni, più scuole. I titoli sono bellissimi.',2,4]}],
  ['Una sola grande proposta','Punti tutto sul tuo tema',()=>{const v=(me().val||[])[0];all(.012);CR(2);return ['Un’idea sola, ripetuta ovunque'+(v&&VALS[v]?': '+VALS[v][0].toLowerCase():'')+'. Se la ricordano.',2,4]}]]},
 {t:c=>c.bug?'«Mancano i soldi»':'Il confronto in diretta',tx:c=>c.bug?'Un quotidiano somma le tue promesse: mancano '+mld(1.4)+'. '+lead(S.gov.pm)+' legge l’articolo in aula.':lead(S.gov.pm)+' accetta un confronto pubblico tra la sua squadra e la tua.',ch:c=>c.bug?[
  ['Correggi il piano','Ammetti l’errore',()=>{CR(2);all(-.01);return ['Tagli tre promesse. Il resto diventa più credibile.',null]}],
  ['«Il giornale è di parte»','Non arretri',()=>{CR(-7);UN(2);return ['La tua base annuisce. Per gli altri sei uno come tanti.',null]}]]:[
  ['Manda la tua squadra','Dipende dalla credibilità ('+Math.round(cre())+')',()=>{if(ROLL()<clamp(.3+cre()*.006,.3,.85)){all(.02);PM(.12);CR(2);return ['I tuoi rispondono con i numeri, i ministri con gli slogan. Si vede.',null]}all(-.008);return ['Un collegamento che salta, una cifra sbagliata. Peccato.',null]}],
  ['Vai tu contro il premier','Dipende dal carisma ('+fmt1(me().ch)+')',()=>{if(ROLL()<clamp(.5+(me().ch-S.P[S.gov.pm].ch)*.09,.15,.85)){all(.022);CH(.15);PM(.1);return ['«Lei governa da anni e parla come se fosse arrivato ieri.» La battuta è ovunque.',null]}CH(-.12);return [lead(S.gov.pm)+' stavolta era più in forma di te.',null]}]]}]},

{id:'casa',ctx:()=>({r:pickRegion(),nm:newName()}),w:()=>window.ORG121&&ORG121.get(S.me).fin==='don'?2:1,stages:[
 {t:c=>'Un arresto all’alba',tx:c=>'In '+rname(c.r)+' finisce in manette '+c.nm+', assessorato ai lavori pubblici, tessera del tuo partito da quindici anni. L’accusa è corruzione.',ch:c=>[
  ['Fuori dal partito, oggi stesso','Credibilità, ma sul territorio perdi pezzi',()=>{CR(4);UN(-3);RA(-3);camp(S.me,c.r,-.02);return ['Il comunicato è di due righe. Nei circoli di '+rname(c.r)+' c’è chi restituisce la tessera.',null]}],
  ['Aspettiamo i giudici','Garantismo: può finire bene o male',()=>{if(RNG()<.42){CR(2);UN(2);return ['Dopo un mese '+c.nm+' torna in libertà: era un errore. Hai avuto ragione ad aspettare.',null]}return ['Le settimane passano e le carte dell’inchiesta escono una alla volta.',1,5]}],
  ['«Lo conosco appena»','Se nessuno trova le foto, il caso si spegne',()=>{if(RNG()<.4)return ['I giornali passano ad altro.',null];c.lie=1;return ['Una foto vi mostra insieme alla festa del partito, abbracciati.',1,2]}]]},
 {t:c=>'Le intercettazioni',tx:c=>'In una telefonata '+c.nm+' parla di «quelli di su, che sanno tutto». '+(c.lie?'E tu avevi detto di non conoscere chi parlava.':'Tutti si chiedono chi siano.'),ch:c=>[
  ['Apri gli archivi del partito','Fa male adesso, meno dopo',()=>{CR(c.lie?-2:3);all(-.008);return ['Conti, bonifici, verbali: tutto online. Trovano disordine, nessun reato.',null]}],
  ['«È un complotto»','La base si stringe, i moderati se ne vanno',()=>{UN(4);CR(-9);g('cet dip stu',-.025);return ['Il partito ti difende compatto. Fuori dal partito, nessuno.',null]}],
  ['Azzera la sezione di '+rname(c.r),'Radicamento in cambio di pulizia',()=>{RA(-6);CR(4);UN(-2);return ['Commissariamento, serrature cambiate, tessere rifatte da zero.',null]},1]]}]},

{id:'emergenza',ctx:()=>({r:pickRegion(),k:pick(['alluvione','cyber','incendi'])}),stages:[
 {t:c=>({alluvione:'Acqua fino ai primi piani',cyber:'Ospedali al buio',incendi:'Fuoco alle porte della città'}[c.k]),tx:c=>({alluvione:'In '+rname(c.r)+' una notte di pioggia ha sommerso tre province.',cyber:'Un attacco informatico blocca gli ospedali di mezzo Paese, a cominciare da '+rname(c.r)+'.',incendi:'In '+rname(c.r)+' si evacuano interi quartieri.'}[c.k])+' '+lead(S.gov.pm)+' ti telefona: «Oggi ho bisogno anche dei vostri voti».',ch:c=>[
  ['Sì, senza condizioni','Senso dello Stato: meno colpa, più credibilità, ma il governo ne esce bene',()=>{CR(4);BL(-12);GROUPS.forEach(x=>gm(S.gov.pm,x.id,.01));return ['Il decreto passa all’unanimità. Una foto vi mostra insieme tra i soccorritori.',1,8]}],
  ['Sì, ma con una commissione di controllo','Potrai sapere come vengono spesi i soldi',()=>{CR(2);BL(-5);c.com=1;return ['La commissione si farà. '+lead(S.gov.pm)+' firma senza sorridere.',1,8]}],
  ['No: «Pagano la loro incuria»','Può convincere chi è arrabbiato o sembrare cinico',()=>{if(ROLL()<.38){all(.02);PM(.15);return ['Tiri fuori il piano di prevenzione mai finanziato. Hai ragione, e la gente lo capisce.',null]}CR(-7);all(-.014);BL(12);return ['Mentre parli, dietro di te passano le ambulanze. L’immagine è terribile.',null]}]]},
 {t:c=>'Dove sono finiti i soldi?',tx:c=>'Due mesi dopo, in '+rname(c.r)+' molti dormono ancora in palestra. '+(c.com?'La commissione che hai voluto ha i documenti: è stato speso un euro su quattro.':'Si dice che gli aiuti siano fermi, ma nessuno ha i numeri.'),ch:c=>[
  ['Denuncia in aula',c.com?'Hai le prove':'Senza prove è un rischio',()=>{if(c.com||ROLL()<.5){PM(.25);all(.024);camp(S.me,c.r,.06);return ['Leggi le cifre una per una. Per una sera il governo non ha risposte.',null]}CR(-4);return ['Il ministero risponde con una tabella. Avevi torto, o almeno così sembra.',null]}],
  ['Vai sul posto e organizza gli aiuti','Radicamento e voti in '+rname(c.r),()=>{RA(4);camp(S.me,c.r,.12);CH(.05);return ['I volontari del partito montano le cucine. Nessuno chiede per chi voti.',null]},1],
  ['Taci per il bene del Paese','I tuoi non capiscono',()=>{UN(-3);CR(2);return ['Un ministro ti ringrazia in privato. In pubblico, niente.',null]}]]}]},

{id:'editore',ctx:()=>({nm:newName()}),stages:[
 {t:c=>'L’offerta dell’editore',tx:c=>'Il gruppo di '+c.nm+' possiede due reti e un quotidiano. L’invito a pranzo è gentile, la proposta anche: copertura amichevole fino al voto.',ch:c=>[
  ['Accetta','Voti subito, un debito da pagare',()=>{all(.026);return ['Da domani le tue interviste durano il doppio e le domande sono la metà.',1,7]}],
  ['Rifiuta con garbo','Credibilità, qualche titolo cattivo',()=>{CR(4);all(-.005);return ['«Capisco», dice. Il giorno dopo il suo quotidiano scopre i tuoi difetti.',null]}],
  ['Raccontalo in pubblico','Credibilità e un nemico potente',()=>{CR(7);CH(.1);all(-.014);UN(2);return ['«Non siamo in vendita.» Applausi, e tre mesi di servizi contro di te.',null]}]]},
 {t:c=>'Il conto',tx:c=>c.nm+' chiama: in Parlamento sta per arrivare una tassa sulla pubblicità televisiva. «Sono sicuro che voterete contro.»',ch:c=>[
  ['Voti contro','Tieni la copertura, ma tutti capiscono perché',()=>{CR(-9);g('imp',.02);all(.008);return ['La tassa non passa. Un sito pubblica la lista delle tue interviste e poi quella dei voti.',null]}],
  ['Voti secondo coscienza','Perdi l’appoggio e riguadagni credibilità',()=>{CR(5);all(-.022);return ['Il telefono non squilla più. Le telecamere si spostano altrove.',null]}],
  ['Proponi un compromesso','Può funzionare con un buon carisma',()=>{if(ROLL()<.5){CR(-2);return ['Tassa ridotta per le reti locali. Nessuno è contento, nessuno grida.',null]}CR(-4);all(-.012);return ['Il gruppo si sente tradito, i giornali parlano di favore. Scontenti tutti.',null]}]]}]},
{id:'alleanza',cond:()=>!!amico(),ctx:()=>({q:amico()}),stages:[
 {t:c=>'«Divisi non andiamo da nessuna parte»',tx:c=>lead(c.q)+' ('+pn(c.q)+') ti propone una sola opposizione, con le stesse battaglie in aula. Insieme oggi valete il '+Math.round(((computeShares().nat[S.me]||0)+(computeShares().nat[c.q]||0))*100)+'%.',ch:c=>[
  ['Sì, a partire dal programma','Lento, ma credibile',()=>{CR(3);S.rel[c.q]=(S.rel[c.q]||0)+14;c.k='pro';return ['Tre tavoli, dodici temi, moltissimo caffè.',1,4]}],
  ['Sì, e la guida la sceglie la gente','Primarie: conta il tuo carisma ('+fmt1(me().ch)+' contro '+fmt1(S.P[c.q].ch)+')',()=>{S.rel[c.q]=(S.rel[c.q]||0)+8;c.k='pri';return ['Si vota nei gazebo tra un mese.',1,4]}],
  ['No, noi corriamo da soli','I tuoi sono contenti, l’altro leader no',()=>{UN(4);S.rel[c.q]=(S.rel[c.q]||0)-14;return ['«Non siamo la ruota di scorta di nessuno.» In sala applaudono.',null]}]]},
 {t:c=>c.k==='pri'?'La domenica dei gazebo':'Il punto che divide',tx:c=>c.k==='pri'?'File davanti ai gazebo. Tu o '+lead(c.q)+': stasera uno dei due farà un passo indietro.':'Siete d’accordo su undici temi. Il dodicesimo è '+AXES[c.a=[0,1,2].sort((x,y)=>Math.abs(S.P[c.q].pos[y]-me().pos[y])-Math.abs(S.P[c.q].pos[x]-me().pos[x]))[0]].toLowerCase()+', e nessuno cede.',ch:c=>c.k==='pri'?[
  ['Ultimo comizio, voce rotta','Un’azione in cambio di qualche possibilità in più',()=>prim(c,.12),1],
  ['Aspetta i risultati in sede','Decide il carisma',()=>prim(c,0)]]:[
  ['Cedi tu','L’intesa nasce, la tua linea si sposta',()=>{me().pos[c.a]=clamp(me().pos[c.a]+Math.sign(S.P[c.q].pos[c.a]-me().pos[c.a])*2,-10,10);S.rel[c.q]=(S.rel[c.q]||0)+18;all(.018);UN(-3);return ['Firmate davanti ai fotografi. La penna passa di mano due volte.',2,5]}],
  ['Lasciatelo fuori dal testo','Un’intesa a metà',()=>{S.rel[c.q]=(S.rel[c.q]||0)+8;CR(-2);all(.008);return ['Il documento ha undici capitoli e una pagina bianca.',2,5]}],
  ['Rompi','Meglio soli',()=>{S.rel[c.q]=(S.rel[c.q]||0)-10;CR(1);UN(2);return ['«Le idee non si pesano sulla bilancia.» Ognuno per la sua strada.',null]}]]},
 {t:c=>'La prima prova insieme',tx:c=>'In aula arriva un provvedimento difficile per '+lead(S.gov.pm)+'. Se votate allo stesso modo, si sentirà.',ch:c=>[
  ['Tutti contro, senza eccezioni','Governo in difficoltà',()=>{PM(.18);allPS(-5);BL(3);all(.01);return ['Un solo intervento, un solo voto. Nei banchi del governo si conta due volte.',null]}],
  ['Proponete un testo alternativo','Più credibilità, meno rumore',()=>{CR(5);BL(-4);g('cet dip',.018);return ['Per la prima volta i giornali scrivono «l’alternativa» senza virgolette.',null]}]]}]},

{id:'corrente',cond:()=>!!(S.rival&&S.rival.name)&&S.unity<78,ctx:()=>({nm:S.rival.name}),stages:[
 {t:c=>'La lettera dei quaranta',tx:c=>'Quaranta dirigenti, guidati da '+c.nm+', scrivono che «così non si vince». La lettera arriva ai giornali prima che a te.',ch:c=>[
  ['Invitali tutti a cena','Ricuci, ma concedi posti',()=>{UN(6);RV(5);return ['A mezzanotte siete ancora lì. Due incarichi cambiano nome.',null]}],
  ['«Contiamoci»','Decide l’unità del partito ('+Math.round(S.unity)+')',()=>{if(ROLL()<clamp(S.unity/100+.05,.2,.85)){UN(9);RV(-18);return ['La direzione vota: è una valanga a tuo favore. I quaranta diventano undici.',null]}UN(-7);RV(12);return ['Vinci di otto voti. Da oggi tutti sanno che il partito è spaccato.',1,4]}],
  ['Fai finta di niente','Può spegnersi da sola',()=>RNG()<.5?['Dopo una settimana i giornali parlano d’altro.',null]:['I quaranta diventano settanta.',1,3]]]},
 {t:c=>'La porta è aperta',tx:c=>c.nm+' prenota un teatro e invita «chi crede ancora in un’altra strada». C’è già un simbolo pronto.',ch:c=>[
  ['Vai in quel teatro','Un gesto che nessuno si aspetta',()=>{if(ROLL()<clamp(.42+(me().ch-5)*.08,.2,.8)){UN(10);RV(-10);CH(.12);return ['Entri dal fondo della sala. Il silenzio dura dieci secondi, l’applauso un minuto.',null]}UN(-4);CH(-.1);return ['Ti lasciano parlare, poi riprendono come se non ci fossi.',null]},1],
  ['Offri la vicepresidenza','Pace, ma il tuo sfidante si rafforza',()=>{UN(7);RV(14);return ['La foto è bella. '+c.nm+' adesso ha un ufficio accanto al tuo.',null]}],
  ['«Chi vuole andare, vada»','Perdi seggi e voti, resta chi ti è fedele',()=>{const f=clamp((78-S.unity)/300,.05,.16),k=Object.assign([],me().pos);k[1]=clamp(k[1]+(RNG()<.5?-2:2),-10,10);const se=S.seats[S.me]||0;splitParty(S.me,{name:sname(),leader:c.nm,pos:k,frac:f});syncMPs();S.rival=null;UN(14);return ['Se ne vanno in '+Math.max(0,se-(S.seats[S.me]||0))+' in Parlamento, con '+c.nm+' in testa. Chi resta, resta davvero.',null]}]]}]},

{id:'aula',stages:[
 {t:c=>'La notte più lunga',tx:c=>lead(S.gov.pm)+' vuole un voto prima dell’alba. I tuoi ti guardano: si può restare in aula a parlare per trenta ore.',ch:c=>[
  ['Si resta, a oltranza','I provvedimenti del governo rallentano, ma sale la colpa',()=>{S.obstr=S.t;UN(5);BL(8);return ['Alle quattro del mattino si leggono ricette e poesie. Il voto slitta.',1,1]}],
  ['Un solo discorso, il tuo','Decide il carisma',()=>{if(ROLL()<clamp(.45+(me().ch-5)*.1,.2,.85)){CH(.14);all(.012);return ['Ventidue minuti senza fogli. Il video lo vedono in milioni.',null]}return ['Un buon discorso, alle tre di notte, davanti a sessanta persone.',null]},1],
  ['Votate contro e andate a dormire','Nessun rischio',()=>{CR(1);UN(-1);return ['Il provvedimento passa. Domani è un altro giorno.',null]}]]},
 {t:c=>'L’alba',tx:c=>'Dopo ventisei ore il governo offre uno scambio: via due articoli, se vi fermate.',ch:c=>[
  ['Accetta lo scambio','Un risultato vero, da raccontare',()=>{CR(4);BL(-6);const k=angry();g(k,.03);return ['Salta il taglio che colpiva '+NG[k]+'. Tornate a casa con qualcosa in mano.',null]}],
  ['Avanti fino alla fine','O crolla il governo, o crollate voi',()=>{if(ROLL()<.4){PM(.2);allPS(-7);all(.014);return ['Il governo ritira tutto. In aula si canta.',null]}UN(-4);BL(8);all(-.008);return ['Alle undici mancano dodici dei tuoi. Il voto passa e il titolo è: «Tempo perso».',null]}]]}]},

{id:'valigia',ctx:()=>({k:pick(['Mosca','Pechino','un’emittente del Golfo','un fondo di Washington']),nm:newName()}),stages:[
 {t:c=>'Un amico molto generoso',tx:c=>c.nm+' rappresenta '+(/^un/.test(c.k)?c.k:'una fondazione vicina a '+c.k)+'. Offre «sostegno culturale»: convegni, spot, una sede nuova. Non chiede nulla. Per ora.',ch:c=>[
  ['Accetta in silenzio','Voti e sedi, con un segreto da custodire',()=>{all(.028);RA(4);return ['I manifesti sono i più belli che il partito abbia mai avuto.',1,8]}],
  ['Accetta, ma pubblica tutto','Meno soldi, nessun segreto',()=>{all(.008);CR(2);g('stu dip',-.01);return ['La cifra è online il giorno stesso. '+c.nm+' dimezza l’assegno.',null]}],
  ['Avverti i servizi','Credibilità',()=>{CR(6);if(S.opp)BL(-4);return ['Due persone gentili ti ascoltano per un’ora. '+c.nm+' lascia il Paese.',null]}]]},
 {t:c=>'La prima richiesta',tx:c=>c.nm+' ti invita a cena: tra un mese in aula si vota su un accordo che riguarda '+(/^un/.test(c.k)?'i suoi soci':c.k)+'. «Basterebbe un’astensione.»',ch:c=>[
  ['Astieniti','Il sostegno continua, il rischio cresce',()=>{all(.014);if(RNG()<.55)return ['Passa quasi inosservato. Quasi.',2,4];return ['Nessuno collega le due cose.',null]}],
  ['Vota come avresti votato','Il sostegno finisce',()=>{CR(2);RA(-3);if(RNG()<.35)return ['La sede nuova chiude. E qualcuno, per dispetto, comincia a parlare.',2,3];return ['Le telefonate smettono. Tiri un sospiro.',null]}],
  ['Racconta tutto adesso','Meglio da te che da altri',()=>{CR(-3);CH(.06);all(-.01);return ['«Ho sbagliato a non dirlo prima.» La notizia dura quattro giorni.',null]}]]},
 {t:c=>'I bonifici',tx:c=>'Un consorzio di giornalisti pubblica le ricevute: sedi, spot e convegni pagati da '+c.k+'. '+lead(S.gov.pm)+' parla di «interessi stranieri».',ch:c=>[
  ['Restituisci tutto e scusati','Danno grave, ma si chiude',()=>{CR(-7);all(-.022);return ['Vendete la sede. I volontari tornano nel vecchio scantinato.',null]}],
  ['«È una macchinazione»','O ci credono, o è un disastro',()=>{if(ROLL()<.3){UN(5);CR(-4);return ['La base ti crede, gli altri si stancano prima di capire.',null]}CR(-14);all(-.035);UN(-4);return ['Il giorno dopo esce anche la registrazione della cena.',null]}]]}]}
];
function amico(){const G=govParties().concat(S.gov.sup);return PIDS().filter(p=>p!==S.me&&!G.includes(p)&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&!S.P[p].abst&&(S.seats[p]||0)>4&&dist(p,S.me)<5.5&&(S.rel[p]||0)>-25).sort((a,b)=>dist(a,S.me)-dist(b,S.me))[0]}
function prim(c,x){const w=ROLL()<clamp(.5+(me().ch-S.P[c.q].ch)*.11+x,.12,.88);S.rel[c.q]=(S.rel[c.q]||0)+(w?6:14);if(w){CH(.25);all(.03);return ['Vinci con il 57%. '+lead(c.q)+' ti alza il braccio sul palco.',2,5]}CH(-.2);UN(-5);all(.012);return ['Vince '+lead(c.q)+'. Sul palco sorridi e batti le mani.',2,5]}
function RV(v){if(S.rival)S.rival.str=clamp((S.rival.str||0)+v,0,100)}
function sname(){const L=['Alternativa Popolare Nuova','Movimento per il Cambiamento','Idee in Comune','Rinascita Civica','Fronte Democratico Libero'].filter(n=>!Object.values(S.P).some(p=>p.name===n));return pick(L.length?L:['Nuova Alternativa'])}

function firmeL(){try{return (S.passed||[]).filter(id=>{const l=getLaw(id);return l&&!l.ct&&!l.elec&&!l.reg&&!(S.refs||[]).some(r=>r.id===id)&&!S.dlq.some(d=>d.id===id)&&support(S.me,l,null,{norl:1})<-1.5&&refChance(l)>0}).sort((a,b)=>lawSupportShare(getLaw(a))-lawSupportShare(getLaw(b)))}catch(e){return []}}
function feudi(){try{if(!S.regColor||CID()==='DE')return [];const sh=computeShares().reg,G=govParties().concat(S.gov.sup);return govRegions().map(r=>{const p=regParty(r.id),v=sh[r.id]||{};if(!p||!G.includes(p)||!(v[S.me]>.1))return null;return {r:r.id,p,b:(v[S.me]||0)-Math.max(0,...Object.keys(v).filter(q=>q!==S.me&&S.P[q]&&!S.P[q].np).map(q=>v[q]))}}).filter(x=>x&&x.b>-.14&&x.b<.1).sort((a,b)=>b.b-a.b)}catch(e){return []}}
window.ARC123=ARC;

/* ---------- motore ---------- */
const arcOf=()=>S.arc&&ARC.find(x=>x.id===S.arc.id);
const govKey=()=>S.gov?S.gov.pm+'|'+(S.gov.since==null?'':S.gov.since):'';
const valid=()=>{const a=S.arc;return !!(a&&isOpp()&&a.gk===govKey()&&(!a.ctx.p||S.P[a.ctx.p])&&(!a.ctx.m||(S.gov.team&&S.gov.team[a.ctx.m]&&(S.gov.team[a.ctx.m].nm===a.ctx.nm))))};
const stop=()=>{S.arc=null;S.arcN=W()+6+Math.floor(RNG()*8)};
function start(){const L=ARC.filter(x=>!(S.arcS||[]).slice(-9).includes(x.id)&&(!x.cond||x.cond()));if(!L.length){S.arcN=W()+8;return}
 const P=L.flatMap(x=>Array(x.w?x.w():1).fill(x)),x=pick(P);S.arcS=(S.arcS||[]).concat(x.id).slice(-12);S.arc={id:x.id,i:0,w:W(),gk:govKey(),ctx:x.ctx?x.ctx():{},hist:[]}}
function tick(){if(!on()){if(S&&S.arc&&S.screen!=='campaign'&&!isOpp())S.arc=null;return}
 const w=W();if(S.arcW===w)return;S.arcW=w;if(S.arcN==null)S.arcN=w+3+Math.floor(RNG()*5);
 if(S.arc&&!valid())stop();
 if(S.elecT-S.t<=.35)return;
 if(!S.arc&&w>=S.arcN)start();
 if(S.arc&&w>=S.arc.w&&!S.queue.some(m=>m.kind==='arc123')&&!(S.modal&&S.modal.kind==='arc123')){const st=arcOf().stages[S.arc.i];if(st.go&&!S.arc.done){S.arc.done=1;st.go(S.arc.ctx)}openModal({kind:'arc123',res:null});return true}}
function choose(i){const m=S.modal,a=S.arc,x=arcOf();if(!m||m.kind!=='arc123'||m.res!=null||!x)return;if(!valid()){stop();popModal();return}
 const st=x.stages[a.i],c=a.ctx,T=st.t(c),o=st.ch(c)[i];if(!o||(o[4]&&!o[4]())||S.cap<(o[3]||0))return;
 const b0=FX123.read();if(o[2]&&o[0]!=='Presenta la mozione di sfiducia')S.cap-=o[3]||0;const r=o[2]();
 a.hist.push(T+': '+o[0].toLowerCase());logm(T+': '+o[0].toLowerCase()+'.');newsAdd('event',{t:T,c:o[0]},1.4);
 if(!r){stop();return}
 m.t=T;m.lab=o[0];m.res=r[0];m.fx=FX123.chips(b0,FX123.read());
 if(r[1]==null){stop();m.end=1}else{a.i=r[1];a.w=W()+(r[2]||3)}
 try{econDerived()}catch(e){}}
const box=(k,t,b)=>`<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">${k}</div><h2>${t}</h2>${b}</div></div>`;
function modal(){const m=S.modal,a=S.arc,x=arcOf();
 if(m.res!=null)return box(m.end?'Vicenda chiusa':'Vicenda in corso',E_(m.t),`<p style="margin:10px 0"><b>${E_(m.lab)}.</b> ${E_(m.res)}</p>${m.fx?`<div class="row wrapr" style="gap:6px;margin-bottom:10px">${m.fx}</div>`:''}${!m.end&&a?`<p class="note" style="margin-bottom:10px">La storia continua tra ${a.w-W()<=1?'una settimana':(a.w-W())+' settimane'}.</p>`:''}<button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`);
 const st=x.stages[a.i],c=a.ctx,T=st.t(c);
 return box('Vicenda'+(a.hist.length?' · tappa '+(a.hist.length+1):''),E_(T),`<p class="lead" style="margin:10px 0 12px">${E_(st.tx(c))}</p>${a.hist.length?`<p class="note" style="margin-bottom:10px">Finora: ${E_(a.hist.join('; '))}.</p>`:''}<div class="stack">${st.ch(c).map((o,i)=>`<button class="btn" style="text-align:left" data-a="arc123" data-v="${i}" ${(o[4]&&!o[4]())||S.cap<(o[3]||0)?'disabled':''}><b>${E_(o[0])}${o[3]?' · '+o[3]:''}</b><span>${E_(o[1])}${o[3]&&S.cap<o[3]?' · azioni insufficienti':''}</span></button>`).join('')}</div>`)}
const stale=()=>S&&S.modal&&S.modal.kind==='arc123'&&S.modal.res==null&&!valid();
const _pm=popModal;popModal=function(){const r=_pm.apply(this,arguments);let n=0;while(n++<5&&stale()){S.arc=null;_pm()}return r};
const _rm=renderModal;renderModal=function(){if(stale()){popModal();return renderModal()}return S&&S.modal&&S.modal.kind==='arc123'?modal():_rm.apply(this,arguments)};
const safe=()=>{try{return tick()}catch(e){console.log('123',e.message,e.stack&&e.stack.split('\n')[1])}};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);if(S&&!S.over&&S.wkmode!=='w')safe();return r};
closeWeek=window.closeWeek=(f=>function(){const r=f.apply(this,arguments);if(safe())render();return r})(closeWeek);
const _ac=act;act=function(a,v){if(a==='arc123'){choose(+v);render();return}
 const w0=S&&S.t!=null?W():null,r=_ac.apply(this,arguments);if(a==='endq'&&w0!=null&&S&&S.t!=null&&S.wkmode==='w'&&W()!==w0&&safe())render();return r};
/* scheda e avvisi */
const line=()=>{const a=S.arc,x=arcOf();if(!a||!x||!a.hist.length||!valid())return '';const d=a.w-W();return `<div><b>${E_(a.hist[0].split(':')[0])}</b><div class="note">${d>0?'Continua tra '+(d===1?'una settimana':d+' settimane'):'Da decidere ora'} · ${E_(a.hist[a.hist.length-1])}</div></div>`};
const _dc=dossierCard;dossierCard=function(){const h=_dc.apply(this,arguments);let l='';try{l=line()}catch(e){}if(!l)return h;return h?h.replace('<div class="stack" style="gap:8px">','<div class="stack" style="gap:8px">'+l):`<div class="card"><h3>Vicenda aperta</h3><div class="stack" style="gap:8px">${l}</div></div>`};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>All’opposizione</b>');if(i>=0){const j=h.indexOf('</div>',i)+6;h=h.slice(0,j)+'<div><b>Le vicende dell’opposizione</b><p class="note" style="margin-top:2px">Fuori dal governo ti capitano storie a più tappe: un dossier anonimo, parlamentari che vogliono cambiare partito, una piazza, un patto segreto con un alleato del governo, una regione da conquistare. Ogni scelta apre strade diverse, la storia ricorda che cosa hai fatto e dopo ogni decisione leggi gli effetti. Alcune spostano seggi, regioni o fanno partire un referendum.</p></div>'+h.slice(j)}return h};
/* l'evento «Un deputato della maggioranza bussa alla porta» prometteva un voto in più, ma il seggio non si muoveva */
const tr=OEV.find(e=>e.id==='o7transfuga');if(tr)tr.ch[0]=['Accoglilo',()=>{gm(S.me,'cet',-.01);S.unity-=3;const p=S.gov&&govParties().filter(p=>p!==S.me&&(S.seats[p]||0)>1).sort((a,b)=>(S.gov.psat[a]??60)-(S.gov.psat[b]??60))[0];return p&&move(p,1)?'Un seggio in più per te, uno in meno per '+pn(p)+'. Il partito non è contento.':'Il cambio di casacca salta all’ultimo momento.'}];
})();
