/* ===== v142: campagna viva — piani degli altri leader, voci e colpi di scena fino all'ultima settimana; avversari che giocano meglio ===== */
(function(){
const P6=PLAN126,I7=INF127,E_=s=>esc(s),pick=a=>a[Math.floor(RNG()*a.length)],CT=P6.CT,SK=P6.SK;
const on=()=>P6.inC()&&P6.on();
const L_=p=>S.P[p].leader,all=v=>GROUPS.forEach(g=>gm(S.me,g.id,v)),ALL=(p,v)=>GROUPS.forEach(g=>gm(p,g.id,v)),near=(n,v)=>P6.near(n).forEach(g=>gm(S.me,g,v));
const UN=v=>S.unity=clamp(S.unity+v,0,100),CR=(v,p)=>window.ORG121&&ORG121.add(p||S.me,'cre',v),cre=()=>window.ORG121?ORG121.get(S.me).cre:54,RE=(p,v)=>S.rel[p]=clamp((S.rel[p]||0)+v,-60,60);
const real=p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&!S.P[p].abst&&p!=='TEC',nat=()=>computeShares().nat,PC=x=>Math.round(clamp(x,0,1)*100)+'%';
const left=()=>S.camp.N-S.camp.week,riv=()=>{const sh=nat();return PIDS().filter(p=>p!==S.me&&real(p)&&sh[p]>=.02).sort((a,b)=>sh[b]-sh[a])};
const ally=p=>(S.coal||[]).some(c=>c.includes(S.me)&&c.includes(p)),MLN=()=>' mln '+CO().cur;
const RN=r=>(CO().regions.find(x=>x.id===r)||{name:''}).name;
/* probabilità legate al leader e alla credibilità, sempre scritte sul pulsante */
const pCh=(b,k)=>clamp(b+(me().ch-5)*(k||.09)+((S.unity??60)-60)*.0015,.1,.9),pCr=(b,k)=>clamp(b+(cre()-54)*(k||.007),.1,.92);

/* ---------- gli obiettivi di campagna ---------- */
/* la regione in cui hai più da perdere, dove quel partito è presente */
const land=p=>{const rs=computeShares().reg,L=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r)&&regionPresent(S.P[p],r));return (L.map(r=>[r.id,((rs[r.id]||{})[S.me]||0)*r.seats*(.6+((rs[r.id]||{})[p]||0)*2)]).sort((a,b)=>b[1]-a[1])[0]||[])[0]};
const mate=p=>{const sh=nat();return riv().filter(q=>q!==p&&!ally(q)&&sh[q]>=.04).sort((a,b)=>dist(a,p)-dist(b,p))[0]};
const lead_=()=>{const sh=nat(),o=riv()[0];return (sh[S.me]||0)-(o?sh[o]:0)};
Object.assign(P6.PL,{
cter:{n:'Prendersi la regione dove sei più forte',camp:1,c:p=>!ally(p)&&!!land(p),w:{aggr:2,pop:3,dial:2,tec:1},tg:p=>({r:land(p)}),
 fit:p=>{const x=closeRegs().find(y=>y.r.id===land(p));return x?1-Math.abs(x.gap)/.15:.3},
 i:[x=>'Lo staff di '+L_(x.p)+' prenota sale e palchi per tre settimane. Nessuno dice dove.',x=>L_(x.p)+' punta tutto su una tua regione, '+RN(x.r)+': sedi nuove, volontari e un grande comizio.'],
 ctr:x=>['Presidia '+RN(x.r),'Consenso nella regione, il piano arretra',()=>{camp(S.me,x.r,.07);x.pr-=CT();return 'Due giorni tra sedi, mercati e furgoni. Chi arriva dopo trova i muri già occupati.'}],
 hit:{t:x=>'Assalto a: '+RN(x.r),tx:x=>'Pullman da tutto il Paese, la piazza più grande e un solo messaggio: «Qui cambia tutto». '+L_(x.p)+' gioca la sua campagna in casa tua.',ch:x=>[
  ['Riempi un’altra piazza, la stessa sera','Possibilità di reggere: '+PC(pCh(.5)),()=>{if(RNG()<pCh(.5)){camp(x.p,x.r,.05);camp(S.me,x.r,.04);return 'Le telecamere inquadrano due piazze. La tua fa più rumore.'}camp(x.p,x.r,.26);camp(S.me,x.r,-.14);return 'Il confronto tra le due foto è impietoso, e non a tuo favore.'},1],
  ['Tappezza la regione di pubblicità','Costa 3'+MLN()+': limiti i danni',()=>{S.camp.funds=Math.max(0,Math.round((S.camp.funds-3)*10)/10);camp(x.p,x.r,.1);camp(S.me,x.r,-.03);return 'Nessuna piazza, ma il tuo volto è su ogni autobus.'},0,()=>S.camp.funds>=3],
  ['Lascia quella regione e gioca altrove','Perdi lì, cresci nelle due regioni più in bilico',()=>{camp(x.p,x.r,.22);camp(S.me,x.r,-.16);closeRegs().filter(y=>y.r.id!==x.r).slice(0,2).forEach(y=>camp(S.me,y.r.id,.1));return 'Mentre l’avversario festeggia, tu sei da un’altra parte a stringere mani.'}]]}},
cutl:{n:'Convincere i tuoi che il voto per te è sprecato',camp:1,c:p=>{const sh=nat();return !ally(p)&&sh[p]>(sh[S.me]||0)*1.25&&dist(p,S.me)<9},w:{pop:1,aggr:2,dial:3,tec:2},tg:()=>({}),
 fit:()=>1-(nat()[S.me]||0)/.18,
 i:[x=>L_(x.p)+' ripete in ogni intervista la stessa parola: «utile».',x=>L_(x.p)+' vuole convincere chi sceglie te che il voto andrà sprecato.'],
 ctr:x=>['Spiega a che cosa serve il voto per te','Consensi tra chi ti è vicino, il piano arretra',()=>{near(3,.03);x.pr-=CT();return 'Tre esempi, tre risultati, nessun insulto. Chi era in dubbio ascolta fino in fondo.'}],
 hit:{t:x=>'«Non sprecate il voto»',tx:x=>'In prima serata '+L_(x.p)+' mostra due schede: una vince, sull’altra c’è il tuo simbolo. «Scegliete quella che conta.»',ch:x=>[
  ['«Decidono gli elettori, non i sondaggi»','Possibilità che funzioni: '+PC(pCh(.48)),()=>{if(RNG()<pCh(.48)){all(.008);ch(S.me,.08);return 'La frase finisce sulle magliette. Il ricatto non attacca.'}all(-.034);return 'Bella frase. Ma in molti hanno già fatto i conti.'},1],
  ['Racconta che cosa hai ottenuto','Conta la tua credibilità: '+PC(pCr(.5)),()=>{if(RNG()<pCr(.5)){all(-.004);CR(2);return 'Un elenco breve, verificabile. Chi ti ha scelto resta.'}all(-.028);return 'L’elenco è corto, e qualcuno controlla. Non torna tutto.'}],
  ['Proponi un accordo per il dopo voto','Perdi meno voti, ma il partito non gradisce',()=>{RE(x.p,10);UN(-6);all(-.012);return 'Dici che il tuo voto servirà a quel governo. I tuoi dirigenti lo scoprono in televisione.'}]]}},
cdib:{n:'Tenderti una trappola nel dibattito TV',camp:1,c:()=>S.camp.week<S.camp.debate,w:{tec:3,aggr:2,dial:1,pop:1},tg:()=>({}),
 fit:()=>(70-cre())/45,
 i:[x=>'Qualcuno vicino a '+L_(x.p)+' ha chiesto l’archivio di tutti i tuoi interventi.',x=>L_(x.p)+' prepara una domanda per il dibattito: una tua frase di qualche anno fa, che oggi suona molto male.'],
 ctr:x=>['Prova le risposte con lo staff','Arrivi in studio con qualcosa da dire',()=>{x.rd=1;x.pr-=CT();return 'Quattro ore di domande cattive in una stanza senza finestre. Alla fine sai che cosa rispondere.'}],
 hit:{t:x=>'La domanda che non aspettavi',tx:x=>'A metà del dibattito '+L_(x.p)+' tira fuori un foglio e legge. «Questa frase è tua.» In studio cala il silenzio.'+(x.rd?' Ma tu hai già preparato la risposta.':''),ch:x=>[
  ['«Ho cambiato idea, e spiego perché»','Credibilità in salita, '+(x.rd?'e la risposta è pronta':'qualche voto in meno'),()=>{CR(4);all(x.rd?.006:-.01);return 'Nessun giro di parole. Metà studio annuisce, l’altra metà prende appunti.'}],
  ['«È tagliata a metà»','Possibilità che ti credano: '+PC(pCr(.34+(x.rd?.3:0))),()=>{if(RNG()<pCr(.34+(x.rd?.3:0))){all(.012);ALL(x.p,-.012);return 'Leggi la frase intera. Il foglio dell’avversario torna in tasca.'}CR(-6);all(-.03);return 'In regia trovano il video completo. Dice esattamente quello.'}],
  ['Rispondi con una battuta','Possibilità che funzioni: '+PC(pCh(.45)),()=>{if(RNG()<pCh(.45)){ch(S.me,.12);all(.008);return 'Ridono anche i tecnici. La domanda resta lì, senza risposta, ma non importa più a nessuno.'}ch(S.me,-.15);all(-.018);return 'Non ride nessuno. Il silenzio dura quattro secondi, in televisione sono tantissimi.'}]]}},
cpat:{n:'Mettersi d’accordo contro di te',camp:1,c:p=>!ally(p)&&riv().indexOf(p)<4&&(nat()[S.me]||0)>=.12&&!!mate(p),w:{dial:3,tec:2,aggr:2,pop:1},tg:p=>({q:mate(p)}),
 fit:()=>.35+lead_()/.12,
 i:[x=>L_(x.p)+' e '+L_(x.q)+' non si attaccano più da giorni.',x=>L_(x.p)+' e '+L_(x.q)+' hanno un patto: fino al voto parlano male soltanto di te.'],
 ctr:x=>['Telefona a '+L_(x.q),'Rapporto migliore, il patto si indebolisce',()=>{RE(x.q,8);x.pr-=CT();return 'Una chiacchierata senza testimoni. Il giorno dopo '+L_(x.q)+' cambia tono, ma solo un po’.'}],
 hit:{t:x=>'Due contro uno',tx:x=>'Stessa sera, due canali diversi, le stesse parole. '+L_(x.p)+' e '+L_(x.q)+' raccontano un Paese in cui l’unico problema sei tu.',ch:x=>[
  ['Accetta lo scontro','I tuoi si compattano, gli incerti si allontanano',()=>{UN(6);near(3,.035);GROUPS.filter(g=>!P6.near(3).includes(g.id)).forEach(g=>gm(S.me,g.id,-.045));return 'I comizi si riempiono di gente convinta. Chi non lo era cambia canale.'}],
  ['Mostra che si sono messi d’accordo','Possibilità che ti credano: '+PC(pCr(.45)),()=>{if(RNG()<pCr(.45)){ALL(x.p,-.02);ALL(x.q,-.02);all(.006);return 'Metti in fila le frasi uguali, parola per parola. L’effetto è comico, per loro molto meno.'}CR(-2);all(-.032);return '«Fa la vittima», rispondono insieme. Anche questa volta con le stesse parole.'}],
  ['Parla d’altro','Perdi poco e scegli tu il tema',()=>{all(-.017);const a=axis();S.sal[a]=Math.min(1.7,S.sal[a]+.1);return 'Non li nomini mai. Porti il discorso su '+AXES[a].toLowerCase()+', e un po’ alla volta ti seguono.'}]]}}
});
/* l'asse su cui la tua posizione è più vicina agli elettori rispetto agli altri */
const axis=()=>{const PP=POP(),d=(p,a)=>GROUPS.reduce((s,g)=>s+(PP[g.id]||0)*Math.abs(g.ideal[a]-S.P[p].pos[a]),0),R=riv().slice(0,3);return [0,1,2].map(a=>[a,R.reduce((s,p)=>s+d(p,a),0)/Math.max(1,R.length)-d(S.me,a)]).sort((x,y)=>y[1]-x[1])[0][0]};
const okC=x=>P6.okp(x)&&(!x.q||real(x.q))&&(!x.r||!!RN(x.r));

/* ---------- ogni settimana ---------- */
const st=()=>S.camp.v129||(S.camp.v129={tw:0,hits:0});
const DF=()=>({arc:.55,easy:.75,norm:.92,hard:1.05}[S.diff||'norm']),MAXP=()=>({arc:1,easy:1,norm:2,hard:3}[S.diff||'norm']);
const busy=()=>(S.modal&&S.modal.kind!=='msg'?1:0)+(S.queue||[]).filter(m=>m.kind!=='msg').length;
function start(){if(!on())return;const v=st();if(v.on)return;v.on=1;
 /* chi stava lavorando contro di te non smette perché si vota: cambia bersaglio */
 P6.plans().slice().forEach(x=>{if(okC(x)){x.pr=Math.min(x.pr,45);x.cl=x.pr>=30?x.cl:0}else{S.plans=S.plans.filter(y=>y!==x);const K=['cpat','cter','cutl'].filter(k=>P6.PL[k].c(x.p)&&!P6.plans().some(y=>y.k===k));if(K.length&&P6.plans().length<MAXP()&&!P6.plans().some(y=>y.p===x.p)){const k=K[0];S.plans.push({p:x.p,k,pr:Math.min(x.pr*.4,28),cl:0,t:S.t,...P6.PL[k].tg(x.p)})}}});
 S.plans=P6.plans().slice(0,MAXP());
 while(P6.plans().length<Math.max(1,MAXP()-1)){const n=P6.plans().length;P6.addPlan();if(P6.plans().length===n)break}}
const pace=()=>8/Math.max(4,S.camp.N);
function weekPlans(){const c=S.camp,D=DF();P6.plans().slice().forEach(x=>{if(!okC(x))S.plans=S.plans.filter(y=>y!==x)});
 if(P6.plans().length<MAXP()&&left()>=2&&RNG()<.3+SK()*.25)P6.addPlan();
 let free=2-busy();
 P6.plans().slice().sort((a,b)=>b.pr-a.pr).forEach(x=>{x.pr+=(11+(S.P[x.p].ch||5)*1.1+RNG()*10)*D*pace();
  if(x.pr<=0){P6.foil(x);return}
  const k=x.pr>=58?2:x.pr>=28?1:0;if(k>x.cl){x.cl=k;logm('Voci di campagna. '+P6.PL[x.k].i[k-1](x))}
  const due=x.k==='cdib'?c.week===c.debate&&x.pr>=45:x.pr>=100||(left()<=0&&x.pr>=72);
  if(x.k==='cdib'&&c.week>c.debate){P6.end(x,3);return}
  if(due&&free>0){free--;P6.end(x,3);S.planS=(S.planS||0)+1;st().hits++;openModal({kind:'colpo126',x,res:null})}})}
/* le voci: più veloci che tra un voto e l'altro, e chi attacca sceglie il momento */
function weekVoice(){const i=I7.I(),v=i.v,c=S.camp,D=DF()*pace();
 i.ris=Math.max(0,i.ris-.8);if(i.net){P6.near(3).forEach(g=>gm(S.me,g,I7.marked()?.003:.008));I7.CL(.6);i.ris=clamp(i.ris+3,0,100)}
 if(v){const x=I7.vo(v);
  if(v.lie){if(RNG()<(.05+i.cl*.0005+(v.src?.04:0)+(left()<=1?.06:0))*D){v.lie=0;v.out=1;openModal({kind:'voce127',out:1,res:null});return}}
  else{v.st+=gauss()*7-3+i.cl*.06+(v.src&&!v.src2?4:0)-(I7.shield()?5:0);I7.dmg(x,v.st*.00011);if(v.st<14){logm('La voce si è spenta da sola: '+x.t.replace(/[«»]/g,'').toLowerCase()+'.');i.v=null;i.cd=I7.T()+.02}else if(v.st>=76&&!v.ex){v.ex=1;openModal({kind:'voce127',ex:1,res:null})}}}
 else if(I7.T()>=(i.cd>S.t+.5?0:i.cd)&&(i.cw||0)<2&&busy()<2&&RNG()<(.09+i.cl*.0013+((S.plans||[]).some(y=>y.k==='imm')?.14:0)+(left()<=2?SK()*.12:0))*D)I7.born();
 if(i.ris>4&&RNG()<i.ris*.0017)openModal({kind:'exp127',res:null})}
/* gli obiettivi che valgono solo in campagna finiscono con il voto */
const clean=()=>{if(S&&S.plans)S.plans=S.plans.filter(x=>P6.PL[x.k]&&P6.PL[x.k].camp!==1);if(S&&S.inf127)S.inf127.cw=0};

/* ---------- colpi di scena delle ultime settimane ----------
   c condizione, x contesto, t titolo, tx testo, ch scelte [titolo, spiegazione, effetto, azioni, condizione] */
const small=()=>{const sh=nat();return riv().filter(p=>sh[p]>=.02&&sh[p]<=.065&&(!S.coal||!ally(p))).sort((a,b)=>dist(a,S.me)-dist(b,S.me))};
const top=()=>riv()[0];
const PRC=()=>{const l=(S.prog&&S.prog.list||[]).map(id=>getLaw(id)).filter(Boolean),k=l.reduce((a,x)=>a+Math.max(0,(x.cost||0)-(x.rev||0)),0),b=l.slice().sort((a,b)=>((b.cost||0)-(b.rev||0))-((a.cost||0)-(a.rev||0)))[0];return {l,k,b}};
const TW=[
{id:'ritiro',c:()=>small().length>0,x:()=>({p:small()[0],v:nat()[small()[0]]}),t:c=>'Un simbolo in meno',tx:c=>L_(c.p)+' rinuncia a pochi giorni dal voto: «Non ce la facciamo, scegliete voi». '+pn(c.p)+' valeva il '+fmt1(c.v*100)+'%, e adesso quei voti sono di tutti.',ch:c=>{const go=()=>ALL(c.p,-1.9);return [
  ['Offri un posto nella squadra a '+L_(c.p),'Porti a casa una parte dei voti, ma il partito mugugna',()=>{go();near(4,.05);UN(-5);RE(c.p,12);return 'Una foto insieme, due sorrisi un po’ tirati. Una parte di quei voti arriva, i tuoi candidati contano i posti rimasti.'}],
  ['Vai a parlare ai suoi elettori','Possibilità di convincerli: '+PC(pCh(.5)),()=>{go();if(RNG()<pCh(.5)){near(5,.06);return 'Entri nella loro sede con le sedie ancora in cerchio. Esci tre ore dopo con molti numeri di telefono.'}near(5,-.01);return 'Ti ascoltano in silenzio. Sembri lì per i voti, ed è vero.'},1],
  ['Non chiedere niente','Nessun rischio, un po’ di rispetto',()=>{go();CR(3);return 'Ringrazi '+L_(c.p)+' e basta. In giorni così, la misura si nota.'}]]}},
{id:'segreto',c:()=>!S.pact129&&riv().some(p=>nat()[p]>=.04&&!ally(p)&&dist(p,S.me)<8&&!vetoed(p,S.me)),x:()=>({p:riv().filter(p=>nat()[p]>=.04&&!ally(p)&&dist(p,S.me)<8&&!vetoed(p,S.me)).sort((a,b)=>dist(a,S.me)-dist(b,S.me))[0]}),t:c=>'Una telefonata a mezzanotte',tx:c=>L_(c.p)+' ti chiama da un numero che non conosci. «Dopo il voto posso stare con te. Voglio un ministero, e voglio saperlo adesso.»',ch:c=>[
  ['«D’accordo, ma resta tra noi»','Più facile averli al governo. Se si viene a sapere, paghi',()=>{S.pact129={p:c.p,t:S.t};RE(c.p,10);if(RNG()<.28){all(-.028);CR(-5);return 'Due giorni dopo la registrazione è su tutti i telefoni. L’accordo resta, la figuraccia pure.'}return 'Nessuna firma, nessun testimone. Dopo il voto '+pn(c.p)+' risponderà alla tua chiamata.'}],
  ['Annuncialo tu, davanti a tutti','Chiarezza: credibilità su, qualche elettore se ne va',()=>{S.pact129={p:c.p,t:S.t};RE(c.p,4);CR(4);all(-.012);gm(c.p,'cet',-.02);return 'Dici con chi vuoi governare e perché. Qualcuno se ne va, chi resta sa che cosa sceglie.'}],
  ['«Ne parliamo dopo il voto»','Mani libere, ma se lo ricorderà',()=>{RE(c.p,-9);return 'Dall’altra parte un silenzio, poi la linea cade.'}]]},
{id:'conti',c:()=>PRC().l.length>=2&&PRC().k>=.4,x:()=>{const q=PRC();return {k:q.k,b:q.b.id,n:q.b.n||''}},t:c=>'I conti del tuo programma',tx:c=>'Un gruppo di economisti pubblica una tabella di mezza pagina: le tue promesse costano il '+fmt1(c.k)+'% del PIL all’anno. In fondo, una domanda: «Chi paga?».',ch:c=>[
  ['Rispondi con i numeri','Conta la tua credibilità: '+PC(pCr(.55-c.k*.08)),()=>{if(RNG()<pCr(.55-c.k*.08)){CR(4);all(.012);return 'Una lavagna, sette righe, nessuno slogan. Alla fine è l’intervistatore a fare confusione.'}CR(-3);all(-.03);return 'Alla terza domanda le cifre non tornano. Il video dura ventidue secondi e gira ovunque.'}],
  ['Rinuncia alla promessa più cara','Esce «'+lawName(getLaw(c.b))+'»: deludi chi la aspettava',()=>{const l=getLaw(c.b);S.prog.list=S.prog.list.filter(x=>x!==c.b);Object.entries(expandG(l.g||{})).filter(x=>x[1]>1).forEach(x=>gm(S.me,x[0],-.03));CR(5);return 'Dici che quella promessa oggi non si può mantenere. Qualcuno fischia, molti si fidano di più.'}],
  ['«Pagheranno i furbi»','Applausi subito, dubbi dopo',()=>{near(3,.02);CR(-6);return 'La sala applaude. Gli economisti anche, ma ironicamente.'}]]},
{id:'testa',c:()=>{const sh=nat(),t=top();return t&&!ally(t)&&Math.abs((sh[t]||0)-(sh[S.me]||0))<.03},x:()=>({p:top()}),t:c=>'Testa a testa',tx:c=>'L’ultimo sondaggio prima del silenzio: tu e '+pn(c.p)+' siete pari. Resta tempo per un solo messaggio.',ch:c=>[
  ['«Tutti a votare»: chiama i tuoi','Conta l’unità del partito ('+Math.round(S.unity)+')',()=>{const u=S.unity;if(RNG()<clamp(.2+u*.007,.2,.9)){near(4,.055);return 'Telefonate, passaggi in macchina, nonni accompagnati al seggio. La macchina gira.'}near(4,-.01);return 'Metà delle sezioni non risponde. I volontari aspettano indicazioni che non arrivano.'}],
  ['Parla agli indecisi','Conta il carisma: '+PC(pCh(.45)),()=>{if(RNG()<pCh(.45)){all(.026);return 'Cinque minuti guardando in camera, senza nominare nessuno. Funziona.'}all(-.012);return 'Cerchi di piacere a tutti, e i tuoi non ti riconoscono.'}],
  ['Svuota i partiti più piccoli','Attiri i voti dei vicini, che se lo ricorderanno',()=>{small().slice(0,2).forEach(p=>{ALL(p,-.09);RE(p,-10)});near(3,.02);return '«Solo noi possiamo vincere.» Qualche partito vicino al tuo sparisce dai sondaggi, e tiene il conto.'}]]},
{id:'malore',c:()=>riv().length>0,x:()=>({p:pick(riv().slice(0,3))}),t:c=>'Una sirena sotto il palco',tx:c=>L_(c.p)+' ha un malore durante un comizio. Non è grave, ma per una sera la politica si ferma. Quasi tutta.',ch:c=>[
  ['Sospendi la campagna per due giorni','Perdi un’azione la prossima settimana, guadagni rispetto',()=>{S.camp.v129.no=1;CR(5);RE(c.p,14);all(.006);return 'Spegni il palco e mandi un messaggio privato. Che poi diventa pubblico, non per colpa tua.'}],
  ['Un messaggio di auguri, poi si riparte','La via di mezzo',()=>{CR(1);RE(c.p,4);return 'Due righe gentili. Il giorno dopo ricomincia tutto da dove si era fermato.'}],
  ['Tieni il comizio lo stesso','Hai il campo libero, ma si nota',()=>{if(RNG()<.45){all(.02);RE(c.p,-10);return 'Per un giorno le telecamere sono tutte tue. Pochi hanno da ridire.'}all(-.022);CR(-3);RE(c.p,-16);return 'Il titolo è uno solo: «Senza cuore».'}]]},
{id:'interno',c:()=>S.rival&&S.rival.str>=28,x:()=>({n:S.rival.name}),t:c=>'«Se si perde, si cambia»',tx:c=>c.n+', che vuole il tuo posto nel partito, rilascia un’intervista a una settimana dal voto. Il titolo parla già del dopo.',ch:c=>[
  ['Offri un ruolo dopo il voto','La polemica si spegne, ma il tuo sfidante conta di più',()=>{S.rival.str=clamp(S.rival.str+7,0,100);UN(5);return 'Una stretta di mano davanti ai fotografi. Il prezzo lo vedrai dopo.'}],
  ['Rispondi in pubblico','Possibilità di zittire tutti: '+PC(pCh(.5)),()=>{if(RNG()<pCh(.5)){S.rival.str=clamp(S.rival.str-14,0,100);ch(S.me,.1);return '«Io penso a vincere, qualcuno pensa a perdere.» In sede parte un applauso, lungo.'}UN(-8);all(-.02);return 'Per tre giorni si parla solo del vostro litigio.'}],
  ['Non commentare','Il partito resta diviso',()=>{UN(-5);all(-.007);S.rival.str=clamp(S.rival.str+4,0,100);return 'Dici che non hai letto l’intervista. Non ci crede nessuno.'}]]},
{id:'mercati',c:()=>E().debt>=85,x:()=>({}),t:c=>'I mercati hanno paura del voto',tx:c=>'Gli interessi sul debito salgono per il quinto giorno di fila. Un quotidiano economico scrive: «Dipende da chi vince».',ch:c=>[
  ['Prometti conti in ordine','Imprese e ceto medio con te, meno chi aspetta nuove spese',()=>{gm(S.me,'imp',.06);gm(S.me,'cet',.04);gm(S.me,'lav',-.025);gm(S.me,'pre',-.025);M().prem=Math.max(0,(M().prem||0)-6);return 'Due impegni scritti e una data. Gli interessi scendono un po’, gli applausi anche.'}],
  ['«Qui decide chi vota, non la Borsa»','Piace a molti, ma gli interessi salgono',()=>{gm(S.me,'lav',.05);gm(S.me,'pre',.045);gm(S.me,'rur',.03);gm(S.me,'imp',-.05);gm(S.me,'cet',-.03);M().prem=(M().prem||0)+12;return 'La piazza è in piedi. Chi compra il debito pubblico, seduto, vende.'}],
  ['Lascia parlare chi si occupa di economia','Nessun rischio, poco da guadagnare',()=>{CR(1);all(-.004);return 'Un’intervista tecnica a pagina diciotto. La leggono in pochi, ma quelli giusti.'}]]},
{id:'hacker',c:()=>true,x:()=>({}),t:c=>'Il sito delle elezioni non risponde',tx:c=>'Per sei ore nessuno riesce a sapere dove votare. Gira la parola «brogli», e qualcuno dice che è stata una potenza straniera.',ch:c=>[
  ['«Il voto è al sicuro, andate alle urne»','Credibilità su, clima più calmo per tutti',()=>{CR(4);I7.CL(-6);return 'Lo dici insieme agli altri leader, nella stessa sala. Succede una volta ogni dieci anni.'}],
  ['«Qualcuno vuole rubarci il voto»','I tuoi si mobilitano, il clima peggiora',()=>{near(3,.04);CR(-6);I7.CL(9);if(RNG()<.35){all(-.02);return 'Il guasto era un tubo rotto. La tua frase resta nei titoli molto più del tubo.'}return 'I tuoi corrono a controllare i seggi. Gli altri scuotono la testa.'}],
  ['Chiedi conto a chi governa',S.gov&&S.gov.pm===S.me?'Governi tu: colpa dei tecnici':'Colpisci il governo',()=>{if(S.gov&&S.gov.pm===S.me){CR(-3);all(-.008);return 'Dai la colpa a chi gestisce i sistemi. Che lavora per te.'}if(S.gov&&S.gov.pm&&S.P[S.gov.pm])ALL(S.gov.pm,-.022);return '«Non sanno tenere acceso un sito.» La battuta gira più del sito.'}]]},
{id:'blocco',c:()=>{const r=riv();return r.length>=3&&!ally(r[0])&&!ally(r[1])},x:()=>{const r=riv();return {a:r[0],b:r.slice(1).sort((x,y)=>dist(x,r[0])-dist(y,r[0]))[0]}},t:c=>'Governeranno insieme',tx:c=>L_(c.a)+' e '+L_(c.b)+' annunciano che dopo il voto governeranno insieme. «Adesso sapete che cosa scegliete.» Tocca a te rispondere.',ch:c=>{const boost=()=>{ALL(c.a,.018);ALL(c.b,.012)};return [
  ['Presenta anche tu la tua alleanza','Rapporto migliore con i vicini, ma fai promesse a tutti',()=>{boost();riv().filter(p=>p!==c.a&&p!==c.b).sort((x,y)=>dist(x,S.me)-dist(y,S.me)).slice(0,2).forEach(p=>RE(p,9));all(.016);UN(-4);return 'Due proposte di governo, una contro l’altra. Il voto diventa una scelta semplice.'}],
  ['Attacca il più debole dei due','Conta il carisma: '+PC(pCh(.5)),()=>{boost();if(RNG()<pCh(.5)){ALL(c.b,-.06);all(.012);return 'Chiedi a '+L_(c.b)+' tre cose su cui non sono d’accordo. Non arriva nemmeno una risposta.'}ALL(c.b,.012);all(-.012);return L_(c.b)+' risponde punto per punto, e ne esce meglio di te.'},1],
  ['«Noi non facciamo ammucchiate»','I tuoi apprezzano, gli altri meno',()=>{boost();near(3,.028);riv().slice(0,5).forEach(p=>RE(p,-5));return 'Applausi nella tua sede. Nelle altre prendono nota.'}]]}}];
function twist(){const c=S.camp,v=st(),l=left();if(l>2||v.tw>=2||c.week<3)return;if(!(l<=1&&!v.tw)&&RNG()>(v.tw?.3:.5))return;
 const old=S.tw129||(S.tw129=[]);let L=TW.filter(x=>{try{return !old.includes(x.id)&&x.c()}catch(e){return false}});if(!L.length){S.tw129=old.slice(-2);L=TW.filter(x=>{try{return !S.tw129.includes(x.id)&&x.c()}catch(e){return false}})}if(!L.length)return;
 const x=pick(L);v.tw++;S.tw129.push(x.id);if(S.tw129.length>6)S.tw129.shift();const ctx=x.x();newsAdd('event',{t:x.t(ctx).replace(/[«»]/g,''),c:'Mancano '+(l<=0?'pochi giorni':l+(l===1?' settimana':' settimane'))+' al voto'},2);openModal({kind:'scena129',id:x.id,c:ctx,res:null})}
const fx=f=>{const a=window.FX123?FX123.read():null,r=f();return [r,a?FX123.chips(a,FX123.read()):'']};
const box=(k,t,b)=>`<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">${k}</div><h2>${t}</h2>${b}</div></div>`;
function sceneModal(){const m=S.modal,x=TW.find(y=>y.id===m.id);if(m.res!=null)return box('Colpo di scena',E_(m.t),`<p style="margin:10px 0"><b>${E_(m.lab)}.</b> ${E_(m.res)}</p>${m.fx?`<div class="row wrapr" style="gap:6px;margin-bottom:10px">${m.fx}</div>`:''}<button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`);
 return box('Colpo di scena · '+(left()<=0?'ultima settimana':'settimana '+S.camp.week+' di '+S.camp.N),E_(x.t(m.c)),`<p class="lead" style="margin:10px 0 12px">${E_(x.tx(m.c))}</p><div class="stack">${x.ch(m.c).map((o,i)=>{const n=o[3]||0,d=S.camp.act<n||(o[4]&&!o[4]());return `<button class="btn" style="text-align:left" data-a="sc129" data-v="${i}" ${d?'disabled':''}><b>${E_(o[0])}${n?' · '+n:''}</b><span>${E_(o[1])}${n&&S.camp.act<n?' · azioni insufficienti':''}</span></button>`}).join('')}</div>`)}
function doScene(i){const m=S.modal;if(!m||m.kind!=='scena129'||m.res!=null||!S.camp)return;const x=TW.find(y=>y.id===m.id),o=x.ch(m.c)[i];if(!o)return;const n=o[3]||0;if(S.camp.act<n||(o[4]&&!o[4]()))return;P6.PAY(n);m.t=x.t(m.c);m.lab=o[0];[m.res,m.fx]=fx(o[2]);logm(m.t.replace(/[«»]/g,'')+': '+o[0].replace(/[«»]/g,'').toLowerCase()+'.')}
/* il patto segreto pesa quando si forma il governo; chi lo tradisce lo paga */
const live=()=>S.pact129&&S.lastRes&&S.pact129.t===S.lastRes.t&&S.P[S.pact129.p];
const _fw=formW;formW=function(p){const r=_fw.apply(this,arguments);try{if(live()&&S.pact129.p===p&&r&&typeof r.w==='number')r.w=clamp(r.w+18,0,100)}catch(e){}return r};
const _fg=formGov;formGov=function(){const r=_fg.apply(this,arguments);try{if(live()){const p=S.pact129.p;S.pact129=null;if(S.gov&&S.gov.pm===S.me&&!S.gov.cab.includes(p)){RE(p,-28);CR(-7);logm(L_(p)+' racconta l’accordo che non hai rispettato.');openModal({kind:'msg',kick:'La promessa',t:'«Avevamo un accordo»',tx:L_(p)+' racconta ai giornali la telefonata di quella notte: un ministero promesso, e poi niente. Rapporto −28, credibilità −7.'})}}}catch(e){console.log('129f',e.message)}return r};

/* ---------- avversari che giocano meglio ----------
   Stesse mosse e stesse regole del giocatore: cambia quanto sono scelte bene. Facile: a istinto. Difficile: leggono i dati, si dividono il territorio e rispondono a te. */
const _ac0=aiCampaign;aiCampaign=function(){const c=S.camp,k=SK();if(!on())return _ac0.apply(this,arguments);
 const rs=computeShares(),sh=rs.nat,PP=POP(),v=st(),used={},focus={},D=DIFF().ai;
 /* che cosa hai fatto questa settimana: regioni e gruppi su cui hai puntato */
 const g0=v.g0||{},r0=v.r0||{},P=S.P[S.me],up=(o,b)=>Object.keys(o).map(x=>[x,(o[x]||0)-(b[x]||0)]).filter(x=>x[1]>.015).sort((a,b)=>b[1]-a[1]).map(x=>x[0]),myR=up(P.camp,r0),myG=up(P.gm,g0);
 const _c=camp,_g=gm;let who=null,first={};
 /* il territorio: niente ammucchiate nella stessa regione, più attenzione a quelle che contano per quel partito */
 camp=function(p,r,val){if(p===S.me||val<=0||!S.P[p]||S.P[p].np)return _c(p,r,val);who=p;
  const reg=x=>CO().regions.find(y=>y.id===x),ok=CO().regions.filter(y=>!y.fixed&&regionPresent(S.P[p],y));if(ok.length<2)return _c(p,r,val);
  const w=y=>{const q=rs.reg[y.id]||{},mine=q[p]||0,riv_=Math.max(...Object.keys(q).filter(o=>o!==p&&S.P[o]&&!S.P[o].np).map(o=>q[o]),0),close=1+Math.max(0,.1-Math.abs(mine-riv_))*6,chase=myR.includes(y.id)&&!ally(p)&&dist(p,S.me)<9?1+k*.9:1;
   return Math.pow(y.seats,.75)*(.35+mine/Math.max(.01,sh[p]||.01))*close*chase*Math.pow(.62,used[y.id]||0)*Math.pow(.6,(first[p]||{})[y.id]||0)*(1-(1-k)*.45+RNG()*(1-k*.6)*.9)};
  const y=ok.map(z=>[z,w(z)]).sort((a,b)=>b[1]-a[1])[0][0];used[y.id]=(used[y.id]||0)+1;(first[p]=first[p]||{})[y.id]=1;(focus[p]=focus[p]||[]).push(y.name);return _c(p,y.id,val)};
 let r;try{r=_ac0.apply(this,arguments)}finally{camp=_c;gm=_g}
 /* il diario racconta le regioni davvero scelte */
 (c.alog||[]).forEach(x=>{const f=(focus[x.p]||[]).slice();x.t=x.t.map(s=>/^comizio in /.test(s)&&f.length?'comizio in '+f.shift():s)});
 if(k>0)try{smart(k,sh,PP,myG,D)}catch(e){console.log('129s',e.message)}
 return r};
/* le mosse ragionate: quante e quanto buone dipende dalla difficoltà */
function smart(k,sh,PP,myG,D){const c=S.camp,R=riv().filter(p=>!ally(p)),mine=sh[S.me]||0,L=x=>(c.alog||[]).find(y=>y.p===x),say=(p,t)=>{const y=L(p);if(y&&y.t.length<5)y.t.push(t)};
 const d3=(p,g)=>[0,1,2].reduce((a,i)=>a+Math.abs(g.ideal[i]-S.P[p].pos[i]),0)/3;
 const gov=S.gov&&(S.gov.pm===S.me||(S.gov.cab||[]).includes(S.me));
 /* 1. chi ti è vicino ti segue sui gruppi a cui hai parlato tu */
 R.filter(p=>dist(p,S.me)<8.5).slice(0,3).forEach(p=>{const G=myG.map(id=>GROUPS.find(g=>g.id===id)).filter(g=>g&&d3(p,g)<7)[0];if(G&&RNG()<k*.75){gm(p,G.id,.05*D*k);say(p,'ti insegue tra '+G.name.toLowerCase())}});
 /* 2. se governi, l'avversario più forte parla ai gruppi scontenti di te */
 if(gov){const p=R[0],B=GROUPS.slice().sort((a,b)=>(S.sat[a.id]-50)*(PP[a.id]||0)-(S.sat[b.id]-50)*(PP[b.id]||0)).slice(0,3).filter(g=>S.sat[g.id]<50).sort((a,b)=>p?d3(p,a)-d3(p,b):0)[0];if(p&&B&&RNG()<k*.8){gm(p,B.id,.05*D*k);gm(S.me,B.id,-.035*D*k);say(p,'incontra chi è scontento del governo: '+B.name.toLowerCase())}}
 /* 3. chi è in testa finisce nel mirino di tutti: vale per te e per gli altri */
 const T=[S.me,...R].sort((a,b)=>(sh[b]||0)-(sh[a]||0)),t=T[0],gap=(sh[t]||0)-(sh[T[1]]||0);const H=R.filter(p=>p!==t).slice(0,3);const pr=clamp(.25+gap*5,.15,.8)*k;H.forEach(p=>{if(RNG()<pr*(S.P[p].sty==='aggr'?1.2:.7)){ALL(t,-.016*D*(t===S.me&&c.shield?.5:1));GROUPS.filter(g=>d3(p,g)<5).forEach(g=>gm(p,g.id,.01*D));say(p,t===S.me?'ti attacca perché sei in testa':'attacca chi è in testa: '+pn(t));if(t===S.me&&L(p))L(p).me=true}});
 /* 4. il tema: spostano il dibattito dove la tua linea è più lontana dagli elettori */
 const q=R[0];if(q&&RNG()<k*.6){const d=(p,a)=>GROUPS.reduce((s,g)=>s+(PP[g.id]||0)*Math.abs(g.ideal[a]-S.P[p].pos[a]),0),a=[0,1,2].map(a=>[a,d(S.me,a)-d(q,a)]).sort((x,y)=>y[1]-x[1])[0];if(a[1]>.3){S.sal[a[0]]=Math.min(1.7,S.sal[a[0]]+.07*k);say(q,'porta il dibattito su '+AXES[a[0]].toLowerCase())}}
 /* 5. ultime due settimane: chiamano a raccolta i loro */
 if(left()<=1)R.slice(0,4).forEach(p=>{if(RNG()<k*.7){GROUPS.slice().sort((a,b)=>d3(p,a)-d3(p,b)).slice(0,3).forEach(g=>gm(p,g.id,.03*D*k));say(p,'mobilitazione finale')}})}
const mark=()=>{const v=st(),P=S.P[S.me];v.g0={...P.gm};v.r0={...P.camp}};

/* ---------- la settimana ---------- */
const _ew=endWeek;endWeek=function(){let a=false;try{a=on();if(a)start()}catch(e){console.log('129a',e.message)}const r=_ew.apply(this,arguments);
 try{if(a&&on()){weekPlans();weekVoice();twist();mark();const v=st();if(v.no){v.no=0;S.camp.act=Math.max(1,S.camp.act-1)}}else if(a)clean()}catch(e){console.log('129',e.message,(e.stack||'').split('\n')[1])}return r};
/* le vecchie notizie false generiche tacciono se in questa campagna ne gira già una vera e propria */
CEV.filter(e=>['fakenews','fake','c5fake'].includes(e.id)).forEach(e=>{const o=e.cond;e.cond=()=>!(S.inf127&&S.inf127.cw)&&(!o||o())});
const _rc=renderCampaign;renderCampaign=function(){try{if(on())start()}catch(e){console.log('129r',e.message)}let h=_rc.apply(this,arguments);try{if(on()&&(CM().tab==='az'||!CM().tab)){const i=h.indexOf('<div class="grid g2">');if(i>=0)h=h.slice(0,i)+watch()+h.slice(i)}}catch(e){console.log('129r',e.message)}return h};
const _av=cmTabAvv;cmTabAvv=function(){let h=_av.apply(this,arguments);try{if(on()){const k='<div class="grid g2">',i=h.indexOf(k);if(i>=0)h=h.slice(0,i+k.length)+P6.card()+I7.card()+h.slice(i+k.length)}}catch(e){console.log('129v',e.message)}return h};
/* da tenere d'occhio: due righe al massimo, in cima alle azioni */
const sm='font-size:13px;line-height:1.35;color:var(--muted)';
const when=x=>x.k==='cdib'?'Succederà nel dibattito TV, settimana '+S.camp.debate+'.':(()=>{const w=Math.max(1,Math.ceil((100-x.pr)/((16+(S.P[x.p].ch||5)*1.1)*DF()*pace())));return w>left()+1?'Forse non farà in tempo prima del voto.':'Se nessuno fa nulla, si muoverà tra circa '+(w===1?'una settimana':w+' settimane')+'.'})();
function watch(){const L=P6.plans().filter(okC).filter(x=>x.cl>0||x.kn).sort((a,b)=>b.pr-a.pr).slice(0,2),v=I7.I().v,o=[];
 if(v&&!v.lie)o.push([v.st>=50?'dn':'wa','Gira una voce su di te',I7.vo(v).t,'in127','c:voce','Rispondi']);
 L.forEach(x=>{const k=x.cl>=2||x.kn;o.push([x.pr>=58?'dn':'wa',L_(x.p),k?P6.PL[x.k].n+'. '+when(x):P6.PL[x.k].i[0](x),'pi126','apri:'+x.p,k?'Rispondi':'Indaga'])});
 if(!o.length)return '';return `<div class="card" style="margin-bottom:12px"><h3>Da tenere d’occhio</h3>${o.slice(0,3).map(x=>`<div class="row td128"><span><span class="chip ${x[0]}">${x[0]==='dn'?'Attenzione':'Da seguire'}</span> <b>${E_(x[1])}</b><br><span style="${sm}">${E_(x[2])}</span></span><button class="btn sm" data-a="${x[3]}" data-v="${E_(x[4])}" aria-label="${E_(x[5]+': '+x[1])}">${x[5]}</button></div>`).join('')}</div>`}
const _rm=renderModal;renderModal=function(){return S&&S.modal&&S.modal.kind==='scena129'?sceneModal():_rm.apply(this,arguments)};
/* una finestra di campagna rimasta in coda dopo il voto non ha più senso */
const stale=()=>S&&S.modal&&S.modal.kind==='scena129'&&S.modal.res==null&&!on();
const _pm=popModal;popModal=function(){const r=_pm.apply(this,arguments);let n=0;while(n++<5&&stale())_pm();return r};
const _ac=act;act=function(a,v){if(a!=='sc129')return _ac.apply(this,arguments);doScene(+v);render()};
/* in difficile le mosse del giocatore valgono come in normale: a fare la differenza sono gli avversari */
CONS.dm.hard=CONS.dm.norm;BR.camp.hard=BR.camp.norm;const _cp=CPB;CPB=function(){return S&&S.diff==='hard'?1.7:_cp()};
const _di=DIFF;DIFF=function(){const d=_di.apply(this,arguments);return S&&S.diff==='hard'?{...d,ai:d.ai/1.2}:d};
const _sc=startCampaign;startCampaign=function(){const r=_sc.apply(this,arguments);try{if(S.camp&&S.diff==='hard')S.camp.funds+=1}catch(e){}return r};
const _a0=act;act=function(a){const r=_a0.apply(this,arguments);if(a==='start'&&S&&S.camp&&S.camp.week===1&&S.diff==='hard')S.camp.funds+=1;return r};
window.CAMP129={TW,when,start,weekPlans,weekVoice,twist,watch,st,on,smart,axis,land,mate};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>Le persone intorno a te</b>');if(i>=0)h=h.slice(0,i)+'<div><b>Una campagna fino all’ultimo giorno</b><p class="note" style="margin-top:2px">I piani degli altri leader e le voci su di te continuano in campagna: li trovi in «Da tenere d’occhio» e nella scheda Avversari. Un leader può puntare alla tua regione più forte, convincere i tuoi che il voto è sprecato, prepararti una trappola nel dibattito TV o accordarsi con un altro contro di te. Le contromosse costano un’azione. Nelle ultime tre settimane arriva almeno un colpo di scena: un partito che si ritira, una telefonata segreta, i conti del tuo programma. Le probabilità sono scritte sui pulsanti.</p></div><div><b>Che cosa cambia con la difficoltà</b><p class="note" style="margin-top:2px">In campagna le tue mosse valgono uguale in normale e in difficile, in facile un po’ di più. Cambiano gli avversari: in facile vanno a istinto e ne hai contro uno alla volta; in normale due; in difficile tre, leggono i dati, ti seguono nelle regioni e tra i gruppi a cui parli, attaccano chi è in testa e mirano ai tuoi punti deboli. Tra un voto e l’altro, in difficile il partito ha meno pazienza, alleati e mercati sono più nervosi e in una legislatura si cresce al massimo di circa cinque punti, contro sette in normale e dieci in facile.</p></div>'+h.slice(i);return h};
})();
