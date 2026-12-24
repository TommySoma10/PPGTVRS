/* ===== v139: avversari con un piano — ogni leader rivale vuole qualcosa, lascia indizi e si può anticipare ===== */
(function(){
const E_=s=>esc(s),pick=a=>a[Math.floor(RNG()*a.length)];
const inC=()=>!!(S&&S.screen==='campaign'&&S.camp);/* v142: anche in campagna */
const CAP=()=>inC()?S.camp.act:S.cap,PAY=n=>{if(!n)return;if(inC()){S.camp.act-=n;try{CM().en=Math.max(0,CM().en-n)}catch(e){}}else S.cap-=n},T=()=>inC()?S.t+S.camp.week/100:S.t;
const on=()=>!!(S&&S.P&&S.P[S.me]&&(((S.screen==='gov'||S.screen==='ai')&&S.gov&&S.gov.pm)||inC())&&!S.preview&&!S.over&&!S.dopo125&&!S.min125&&!S.hot&&!CO().city&&!(S.car&&S.car.phase==='loc')&&(!S.regime||S.regime==='dem'));
const pm=()=>!!S.gov&&S.gov.pm===S.me,L_=p=>S.P[p].leader,all=v=>GROUPS.forEach(g=>gm(S.me,g.id,v)),UN=v=>S.unity=clamp(S.unity+v,0,100),CR=v=>window.ORG121&&ORG121.add(S.me,'cre',v),cre=()=>window.ORG121?ORG121.get(S.me).cre:54;
const PS=(p,v)=>{if(S.gov&&S.gov.psat&&S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]+v,0,100)},RE=(p,v)=>S.rel[p]=clamp((S.rel[p]||0)+v,-60,60);
const real=p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&!S.P[p].abst&&p!=='TEC';
const CT=()=>30+Math.round(RNG()*20);
const GN=g=>(GROUPS.find(x=>x.id===g)||{}).name||'';
const partners=()=>S.gov?govPartners().filter(p=>p!==S.me&&p!==S.gov.pm&&real(p)):[];
const weak=()=>partners().sort((a,b)=>(S.gov.psat[a]??50)-(S.gov.psat[b]??50))[0];
/* il gruppo sociale che il rivale può strapparti: vicino a entrambi */
const groupOf=p=>GROUPS.map(g=>({g:g.id,d:[0,1,2].reduce((a,i)=>a+Math.abs(g.ideal[i]-S.P[p].pos[i])+Math.abs(g.ideal[i]-me().pos[i]),0)+RNG()*5})).sort((a,b)=>a.d-b.d)[0].g;
const clean=()=>{const r={};PIDS().forEach(p=>{if(real(p)&&p!==S.me)r[p]=1});return r};

/* ---------- gli obiettivi ----------
   n nome, c condizione, w peso per stile, tg bersaglio, i indizi (vago, chiaro), hit colpo finale {t,tx,ch}, ctr contromossa specifica */
const PL={
cad:{n:'Far cadere il tuo governo',fit:()=>(58-(S.gov.psat[weak()]??50))/25,c:p=>pm()&&!govPartners().includes(p)&&!!weak(),w:{aggr:3,pop:2,dial:1,tec:1},tg:()=>({q:weak()}),
 i:[x=>'Tre visite in un mese: '+L_(x.p)+' frequenta la sede di un partito della tua maggioranza.',x=>L_(x.p)+' offre a '+L_(x.q)+' un posto sicuro se '+pn(x.q)+' ti toglie la fiducia.'],
 ctr:x=>['Rassicura '+pn(x.q),'Fiducia di '+pn(x.q)+' +8, il piano arretra',()=>{PS(x.q,8);x.pr-=CT();return 'Una lunga telefonata con '+L_(x.q)+'. Qualche garanzia, molta pazienza.'}],
 hit:{t:x=>'Un alleato sulla porta',tx:x=>'Mesi di incontri tra '+L_(x.p)+' e '+L_(x.q)+' arrivano al dunque: '+pn(x.q)+' annuncia che «così non si può andare avanti».',ch:x=>[
  ['Concedi quello che chiede','La maggioranza regge, il tuo partito mugugna',()=>{PS(x.q,-4);UN(-6);all(-.006);return pn(x.q)+' resta. Nel tuo partito c’è chi conta quanto è costato.'}],
  ['«Chi vuole andare, vada»','Il partito è con te, l’alleato no',()=>{PS(x.q,-26);UN(5);ch(S.me,.08);return 'I tuoi applaudono. '+L_(x.q)+' non risponde più al telefono.'}],
  ['Chiama gli altri alleati','Costa un’azione: isoli chi tradisce',()=>{PS(x.q,-14);partners().forEach(q=>{if(q!==x.q)PS(q,6)});return 'Gli altri si stringono attorno a te. '+pn(x.q)+' resta in mezzo, più debole.'},1]]}},
all:{n:'Portarti via un alleato',fit:p=>.5-(S.rel[friend(p)]||0)/80,c:p=>!pm()&&!govParties().includes(p)&&!!friend(p),w:{dial:3,tec:2,pop:1,aggr:1},tg:p=>({q:friend(p)}),
 i:[x=>L_(x.p)+' ha smesso di criticare '+pn(x.q)+'. Non succedeva da anni.',x=>L_(x.p)+' prepara un accordo con '+pn(x.q)+': vuole presentarsi al voto al posto tuo.'],
 ctr:x=>['Invita '+L_(x.q)+' a pranzo','Il rapporto migliora, il piano arretra',()=>{RE(x.q,9);x.pr-=CT();return 'Tre ore, due bottiglie d’acqua e un programma scritto a metà.'}],
 hit:{t:x=>'Una foto a due',tx:x=>L_(x.p)+' e '+L_(x.q)+' si fanno fotografare insieme. Il titolo è facile: «Nasce l’alternativa». Tu non sei nella foto.',ch:x=>[
  ['Rilancia con una proposta migliore','Serve carisma',()=>{if(ROLL()<clamp(.45+(me().ch-5)*.09,.15,.85)){RE(x.q,6);all(.008);return L_(x.q)+' torna a parlarti. La foto invecchia in fretta.'}RE(x.q,-14);all(-.012);return 'La proposta arriva tardi. L’accordo è già firmato.'},1],
  ['«Auguri a tutti e due»','Perdi un amico, non la faccia',()=>{RE(x.q,-16);RE(x.p,-6);CR(2);UN(3);return 'La battuta fa ridere anche loro. Il partito capisce che si corre da soli.'}]]}},
vot:{n:'Prendersi i tuoi elettori',fit:p=>1-dist(p,S.me)/9,camp:2,c:()=>true,w:{pop:3,aggr:2,dial:1,tec:1},tg:p=>({g:groupOf(p)}),
 i:[x=>L_(x.p)+' gira il Paese senza avvisare i giornalisti.',x=>L_(x.p)+' prepara una campagna su misura per un gruppo che oggi vota te: '+GN(x.g).toLowerCase()+'.'],
 ctr:x=>['Parla tu a questo gruppo','Consensi tra: '+GN(x.g).toLowerCase(),()=>{gm(S.me,x.g,.03);x.pr-=CT();return 'Arrivi prima. Le stesse sedie, le stesse domande, ma stavolta rispondi tu.'}],
 hit:{t:x=>'Caccia ai tuoi elettori',tx:x=>'Manifesti, comizi, promesse: '+L_(x.p)+' punta tutto su un solo pubblico, '+GN(x.g).toLowerCase()+'. E funziona.',ch:x=>[
  ['Rincorri con una promessa più grande','Limiti i danni, perdi credibilità',()=>{gm(S.P[x.p]?x.p:S.me,x.g,.04);gm(S.me,x.g,-.015);CR(-5);return 'Prometti il doppio. Molti restano, qualcuno fa i conti.'}],
  ['Resta sulle tue idee','Perdi voti in quel gruppo, guadagni credibilità',()=>{gm(x.p,x.g,.08);gm(S.me,x.g,-.07);CR(4);return 'Non insegui nessuno. Alcuni se ne vanno, chi resta si fida di più.'}],
  ['Vai a parlare con loro','Costa un’azione',()=>{gm(x.p,x.g,.03);if(ROLL()<.6){gm(S.me,x.g,.015);return 'Due settimane di incontri. '+L_(x.p)+' trova le sale mezze vuote.'}gm(S.me,x.g,-.025);return 'Ti ascoltano con educazione. Hanno già deciso.'},1]]}},
imm:{n:'Rovinare la tua immagine',fit:()=>(66-cre())/36,camp:2,c:()=>true,w:{aggr:3,tec:2,pop:2,dial:0},tg:()=>({}),
 i:[x=>'Due persone vicine a '+L_(x.p)+' fanno domande sul tuo passato.',x=>L_(x.p)+' prepara una campagna contro di te: vecchie frasi, vecchie foto, qualche invenzione.'],
 ctr:x=>['Prepara la risposta','Documenti pronti, il piano arretra',()=>{x.pr-=CT();x.rd=1;return 'Una cartella con date, ricevute e testimoni. Speri di non aprirla mai.'}],
 hit:{t:x=>'La campagna contro di te',tx:x=>'In una sera la tua faccia è ovunque, con frasi tagliate a metà. Dietro c’è '+L_(x.p)+'.'+(x.rd?' Per fortuna avevi preparato la risposta.':''),ch:x=>[
  ['Rispondi punto per punto','Conta la tua credibilità ('+Math.round(cre())+')',()=>{if(RNG()<clamp(.2+cre()*.006+(x.rd?.25:0),.2,.92)){CR(3);gm(x.p,'cet',-.03);all(.006);return 'Ogni frase torna intera, con la data. '+L_(x.p)+' cambia argomento.'}CR(-7);all(-.03);return 'Spieghi troppo. Il giorno dopo tutti ricordano solo l’accusa.'}],
  ['Non rispondere','Il rumore passa, qualcosa resta',()=>{CR(-3);all(-.016);return 'Dopo due settimane non ne parla quasi più nessuno. Quasi.'}]]}},
opp:{n:'Diventare il volto dell’opposizione',fit:p=>.5+(S.P[p].ch-me().ch)*.15,c:p=>!pm()&&!govParties().includes(p)&&!govParties().includes(S.me)&&(S.seats[p]||0)>=(S.seats[S.me]||0)*.3,w:{pop:3,aggr:2,tec:1,dial:1},tg:()=>({}),
 i:[x=>L_(x.p)+' chiede sempre la parola un minuto prima di te.',x=>L_(x.p)+' vuole prendere il tuo posto alla testa dell’opposizione: prepara un grande evento.'],
 ctr:x=>['Occupa tu la scena','Un appuntamento pubblico, prima del suo',()=>{all(.007);x.pr-=CT();return 'Il tuo evento esce sui giornali il giorno prima del suo.'}],
 hit:{t:x=>'Chi guida l’opposizione?',tx:x=>L_(x.p)+' riempie la piazza più grande della capitale e dal palco dice: «L’opposizione siamo noi».',ch:x=>[
  ['Accetta un confronto pubblico','Il tuo carisma '+fmt1(me().ch)+' contro '+fmt1(S.P[x.p].ch),()=>{if(ROLL()<clamp(.5+(me().ch-S.P[x.p].ch)*.1,.12,.88)){all(.028);ch(S.me,.12);return 'Dopo mezz’ora la domanda non se la fa più nessuno.'}GROUPS.forEach(g=>gm(x.p,g.id,.018));all(-.01);return 'Stavolta il pubblico ha scelto l’altro palco.'},1],
  ['Lascia correre','La piazza conta, ma passa',()=>{GROUPS.forEach(g=>gm(x.p,g.id,.018));all(-.013);return 'I giornali parlano di «sorpasso» per dieci giorni.'}],
  ['Proponi di lavorare insieme','Rapporto migliore, meno protagonismo',()=>{RE(x.p,12);GROUPS.forEach(g=>gm(x.p,g.id,.007));UN(-3);return 'Due palchi, una sola locandina. Nel partito c’è chi storce il naso.'}]]}},
iso:{n:'Lasciarti senza alleati',fit:()=>.35,c:p=>!pm()&&!govParties().includes(S.me)&&p===S.gov.pm,w:{dial:2,tec:3,aggr:2,pop:1},tg:()=>({}),
 i:[x=>L_(x.p)+' riceve uno alla volta gli altri leader. Tutti tranne te.',x=>L_(x.p)+' offre qualcosa a ogni partito, purché nessuno firmi con te.'],
 ctr:x=>['Fai il giro dei leader','Rapporti migliori con gli altri partiti',()=>{others(x.p).slice(0,3).forEach(q=>RE(q,5));x.pr-=CT();return 'Tre incontri in tre giorni. Nessuno promette, tutti ascoltano.'}],
 hit:{t:x=>'Il cordone',tx:x=>'Alla conferenza dei gruppi nessuno appoggia le tue richieste. '+L_(x.p)+' ha parlato con tutti prima di te.',ch:x=>[
  ['«Siamo gli unici fuori dal gioco»','Un’occasione, se sei credibile',()=>{others(x.p).forEach(q=>RE(q,-7));if(ROLL()<.5){all(.016);UN(5);return 'La frase funziona: chi è stanco di tutti guarda verso di te.'}UN(2);return 'Suona bene, ma in aula resti senza voti.'}],
  ['Ricuci con i più vicini','Costa un’azione',()=>{const L=others(x.p).sort((a,b)=>dist(a,S.me)-dist(b,S.me));L.slice(0,2).forEach(q=>RE(q,8));L.slice(2).forEach(q=>RE(q,-6));return 'Due porte si riaprono. Le altre restano chiuse.'},1],
  ['Tratta con '+L_(x.p),'Meno isolamento, meno opposizione',()=>{RE(x.p,10);UN(-5);all(-.008);return 'Un caffè a Palazzo. I tuoi elettori lo vengono a sapere.'}]]}},
pes:{n:'Contare di più nella maggioranza',fit:p=>(60-S.unity)/30,c:p=>pm()&&govPartners().includes(p),w:{dial:2,tec:2,aggr:2,pop:2},tg:()=>({}),
 i:[x=>L_(x.p)+' vota con te, ma ogni volta aggiunge un «però».',x=>L_(x.p)+' aspetta il momento giusto per chiederti qualcosa di grosso.'],
 ctr:x=>['Ascolta '+L_(x.p)+' adesso','Fiducia +7, il piano arretra',()=>{PS(x.p,7);x.pr-=CT();return 'Meglio un’ora oggi che una notte il mese prossimo.'}],
 hit:{t:x=>'Il conto dell’alleato',tx:x=>'Alla vigilia di un voto importante '+L_(x.p)+' ti mette davanti un foglio: «O così, o i nostri voti non ci sono».',ch:x=>[
  ['Firma','Fiducia alta, ma il tuo partito protesta',()=>{PS(x.p,12);UN(-6);partners().forEach(q=>{if(q!==x.p)PS(q,-4)});return 'I voti ci sono. Anche il conto, da oggi.'}],
  ['Tratta sul prezzo','Dipende dal carisma',()=>{if(ROLL()<clamp(.5+(me().ch-5)*.09,.2,.85)){PS(x.p,3);UN(-1);return 'Alle due di notte il foglio è mezza pagina più corto.'}PS(x.p,-10);return 'Trattativa fallita. I voti arrivano lo stesso, i sorrisi no.'},1],
  ['Strappa il foglio','Il partito esulta, l’alleato no',()=>{PS(x.p,-20);UN(6);ch(S.me,.1);return 'Il rumore della carta lo sentono tutti. '+pn(x.p)+' vota, per stavolta.'}]]}}
};
function friend(p){return PIDS().filter(q=>q!==S.me&&q!==p&&real(q)&&!govParties().includes(q)&&(S.seats[q]||0)>1&&dist(q,S.me)<6).sort((a,b)=>(S.rel[b]||0)-(S.rel[a]||0)||dist(a,S.me)-dist(b,S.me))[0]}
function others(p){return PIDS().filter(q=>q!==S.me&&q!==p&&real(q)&&(S.seats[q]||0)>0)}

/* ---------- motore ---------- */
const plans=()=>S.plans||(S.plans=[]);
/* camp: 1 solo in campagna, 2 sempre, assente solo tra un voto e l'altro */
const ph=k=>PL[k].camp===2||!!PL[k].camp===inC();
/* quanto un obiettivo colpisce un punto debole vero (0-1): gli avversari abili lo guardano, gli altri vanno a istinto */
const SK=()=>({arc:0,easy:0,norm:.2,hard:.8}[S.diff||'norm']),fit=(k,p)=>{try{return clamp(PL[k].fit?PL[k].fit(p):.3,0,1)}catch(e){return .3}};
const okp=x=>S.P[x.p]&&real(x.p)&&x.p!==S.me&&PIDS().includes(x.p)&&PL[x.k]&&ph(x.k)&&PL[x.k].c(x.p,x)&&(!x.q||(real(x.q)&&(x.k!=='cad'||govPartners().includes(x.q))));
function addPlan(){const L=plans(),sh=computeShares().nat,busy=L.map(x=>x.p),cool=S.planC||{};const P=PIDS().filter(p=>p!==S.me&&real(p)&&!busy.includes(p)&&!(cool[p]>T())&&(sh[p]>=.035||partners().includes(p)));if(!P.length)return;
 const w=p=>(sh[p]||0)*(S.gov&&p===S.gov.pm?1.6:1)+(partners().includes(p)&&!inC()?.05:0)+Math.max(0,5-dist(p,S.me))*.02+RNG()*.09;const p=P.sort((a,b)=>w(b)-w(a))[0],sty=S.P[p].sty||'dial';
 const K=Object.keys(PL).filter(k=>ph(k)&&PL[k].c(p)&&!L.some(x=>x.k===k)&&(S.planL||{})[p]!==k).flatMap(k=>Array(Math.round((PL[k].w[sty]||0)*2*(1-SK()*.5+SK()*2*fit(k,p)))).fill(k));if(!K.length)return;const k=pick(K);L.push({p,k,pr:inC()?6+RNG()*18:4+RNG()*8,cl:0,t:S.t,...PL[k].tg(p)});S.planL=S.planL||{};S.planL[p]=k}
const end=(x,c)=>{S.plans=plans().filter(y=>y!==x);S.planC=S.planC||{};S.planC[x.p]=inC()?T()+c/100:S.t+c};
function tick(){if(!on()||inC()){return}const D={arc:.5,easy:.72,norm:1,hard:1.28}[S.diff||'norm'];
 plans().slice().forEach(x=>{if(!okp(x))S.plans=S.plans.filter(y=>y!==x)});
 if(S.elecT-S.t<=1)return;
 if(plans().length<3&&S.t>=(S.planN||0)){addPlan();S.planN=S.t+1}
 plans().slice().forEach(x=>{x.pr+=(7+(S.P[x.p].ch||5)*.75+RNG()*7)*D;
  if(x.pr<=0){foil(x);return}
  const c=x.pr>=62?2:x.pr>=30?1:0;if(c>x.cl){x.cl=c;const tx=PL[x.k].i[c-1](x);logm('Voci di corridoio. '+tx);if(c===2)newsAdd('event',{t:L_(x.p)+' prepara una mossa',c:tx},1.2)}
  if(x.pr>=100&&!S.queue.some(m=>m.kind==='colpo126')){end(x,4);S.planS=(S.planS||0)+1;openModal({kind:'colpo126',x,res:null})}})}
function foil(x){end(x,3);ch(x.p,-.1);CR(2);S.planF=(S.planF||0)+1;logm('Il piano di '+L_(x.p)+' è andato in fumo. L’obiettivo era: '+PL[x.k].n.toLowerCase()+'.')}
const box=(k,t,b)=>`<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">${k}</div><h2>${t}</h2>${b}</div></div>`;
const res=m=>`<p style="margin:10px 0">${m.lab?`<b>${E_(m.lab)}.</b> `:''}${E_(m.res)}</p>${m.fx?`<div class="row wrapr" style="gap:6px;margin-bottom:10px">${m.fx}</div>`:''}<button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`;
const B=(v,t,d,n,dis)=>`<button class="btn" style="text-align:left" data-a="pi126" data-v="${v}" ${dis||CAP()<(n||0)?'disabled':''}><b>${E_(t)}${n?' · '+n:''}</b>${d?`<span>${E_(d)}${n&&CAP()<n?' · azioni insufficienti':''}</span>`:''}</button>`;
const fx=f=>{const a=window.FX123?FX123.read():null,r=f();return [r,a?FX123.chips(a,FX123.read()):'']};
function hitModal(){const m=S.modal,x=m.x,h=PL[x.k].hit;if(m.res!=null)return box('La mossa di '+E_(L_(x.p)),E_(m.t),res(m));return box('La mossa di '+E_(L_(x.p)),E_(h.t(x)),`<p class="lead" style="margin:10px 0 12px">${E_(h.tx(x))}</p><div class="stack">${h.ch(x).map((o,i)=>B('h:'+i,o[0],o[1],o[3],o[4]&&!o[4]())).join('')}</div>`)}
function doHit(i){const m=S.modal;if(!m||m.kind!=='colpo126'||m.res!=null)return;const x=m.x,h=PL[x.k].hit,o=h.ch(x)[i];if(!o||CAP()<(o[3]||0)||(o[4]&&!o[4]()))return;PAY(o[3]||0);m.t=h.t(x);m.lab=o[0];[m.res,m.fx]=fx(o[2]);logm(m.t+': '+o[0].toLowerCase()+'.')}
/* contromosse */
const antP=x=>clamp(.3+cre()*.005+(x.cl>=2||x.kn?.12:-.12),.15,.85);
function planModal(){const m=S.modal,x=plans().find(y=>y.p===m.p);if(m.res!=null)return box('I piani degli altri leader',E_(m.t),res(m));if(!x)return box('I piani degli altri leader','Niente in vista',res({res:'Per ora questo leader non prepara nulla contro di te.'}));
 const kn=x.cl>=2||x.kn,c=PL[x.k].ctr(x);
 return box('I piani degli altri leader',E_(L_(x.p)),`<p class="lead" style="margin:10px 0">${E_(kn?PL[x.k].n+'. '+PL[x.k].i[1](x):x.cl?PL[x.k].i[0](x)+' Che cosa vuole, ancora non lo sai.':'Qualcosa si muove, ma non sai che cosa.')}</p><div class="meter" style="margin-bottom:10px"><i style="width:${Math.round(kn||x.cl?x.pr:12)}%;background:${x.pr>=62?'var(--bad)':'var(--warn)'}"></i></div><div class="stack">${kn?B('c',c[0],c[1],1,x.ct===T()):B('s','Scopri che cosa prepara','Saprai l’obiettivo e il tempo che resta',1)}${kn?B('a','Rivela il piano in pubblico','Possibilità che ti credano: circa '+Math.round(antP(x)*100)+'%. Se funziona il piano salta, se no perdi credibilità',0,x.at===T()):''}<button class="btn" data-a="mclose">Lascia fare, per ora</button></div>`)}
function doPlan(k){const m=S.modal;if(!m||m.kind!=='piano126'||m.res!=null)return;const x=plans().find(y=>y.p===m.p);if(!x)return;const kn=x.cl>=2||x.kn;
 if(k==='s'&&!kn){if(CAP()<1)return;PAY(1);x.kn=1;m.t=L_(x.p);m.lab=PL[x.k].n;m.res=PL[x.k].i[1](x)+' '+when(x)}
 else if(k==='c'&&kn){if(CAP()<1||x.ct===T())return;PAY(1);x.ct=T();const c=PL[x.k].ctr(x);m.t=L_(x.p);m.lab=c[0];[m.res,m.fx]=fx(c[2]);if(x.pr<=12){foil(x);m.res+=' Il piano di '+L_(x.p)+' è saltato.'}else m.res+=' Il piano rallenta, ma non è finito.';logm('Contromossa: '+c[0].toLowerCase()+'.')}
 else if(k==='a'&&kn){if(x.at===T())return;x.at=T();m.t=L_(x.p);m.lab='Rivela il piano in pubblico';if(RNG()<antP(x)){[m.res,m.fx]=fx(()=>{gm(x.p,'cet',-.02);all(.006);foil(x);return 'Racconti tutto prima che accada. '+L_(x.p)+' nega, e intanto il piano salta.'})}else{[m.res,m.fx]=fx(()=>{CR(-4);x.pr+=9;return '«Complottismo», rispondono. Le prove non bastano e adesso '+L_(x.p)+' sa che sai.'})}}}
const when=x=>{if(inC())return window.CAMP129?CAMP129.when(x):'';const q=Math.max(1,Math.ceil((100-x.pr)/(10.5+(S.P[x.p].ch||5)*.75)));return x.pr>=100?'È questione di giorni.':'Se nessuno fa nulla, si muoverà tra circa '+(q===1?'un trimestre':q+' trimestri')+'.'};
const sm='font-size:13px;line-height:1.35;color:var(--muted)';
function card(){if(!on())return '';const L=plans().filter(okp).sort((a,b)=>b.pr-a.pr);
 return `<div class="card span" style="margin-bottom:12px"><h3>I piani degli altri leader</h3>${L.length?`<div class="stack" style="gap:10px">${L.map(x=>{const kn=x.cl>=2||x.kn;return `<div style="border-top:1px solid var(--line);padding-top:9px"><div class="row sp" style="gap:8px;align-items:center"><div style="min-width:0"><b>${E_(L_(x.p))}</b> <span style="${sm}">${E_(lab(x.p))}</span><div style="${sm}">${E_(kn?PL[x.k].n+'. '+when(x):x.cl?PL[x.k].i[0](x):'Tutto tranquillo. Forse troppo.')}</div></div><button class="btn sm" data-a="pi126" data-v="apri:${x.p}" aria-label="Rispondi al piano di ${E_(L_(x.p))}">${kn?'Rispondi':'Indaga'}</button></div>${kn||x.cl?`<div class="meter" style="margin-top:6px"><i style="width:${Math.round(clamp(x.pr,3,100))}%;background:${x.pr>=62?'var(--bad)':'var(--warn)'}"></i></div>`:''}</div>`}).join('')}</div>`:'<p>Nessuno sembra preparare qualcosa contro di te. Non durerà.</p>'}${S.planS||S.planF?`<p style="${sm};margin-top:10px">Finora: ${S.planF||0} ${S.planF===1?'piano sventato':'piani sventati'}, ${S.planS||0} ${S.planS===1?'andato':'andati'} a segno.</p>`:''}</div>`}
window.PLAN126={PL,plans,tick,addPlan,foil,end,okp,SK,fit,on,inC,CAP,PAY,T,card,CT,groupOf,near:(n)=>GROUPS.map(g=>({g:g.id,d:[0,1,2].reduce((a,i)=>a+Math.abs(g.ideal[i]-me().pos[i])*g.w[i],0)})).sort((a,b)=>a.d-b.d).map(x=>x.g).slice(0,n)};
const _rt=rapTab;rapTab=function(){let h=_rt.apply(this,arguments);try{h=card()+h}catch(e){console.log('126',e.message)}return h};
const _td=todoItems;todoItems=function(){const L=_td.apply(this,arguments);try{if(on()){const x=plans().filter(okp).sort((a,b)=>b.pr-a.pr)[0];if(x&&x.pr>=58&&(x.cl>=2||x.kn))L.push(['wa',L_(x.p)+': '+PL[x.k].n.toLowerCase()+'. Puoi ancora rispondere','rap','Rapporti'])}}catch(e){}return L};
const stale=()=>S&&S.modal&&S.modal.kind==='colpo126'&&S.modal.res==null&&(!on()||!okp(S.modal.x));
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(on())tick()}catch(e){console.log('126',e.message,(e.stack||'').split('\n')[1])}return r};
const _pm=popModal;popModal=function(){const r=_pm.apply(this,arguments);let n=0;while(n++<5&&stale())_pm();return r};
const _rm=renderModal;renderModal=function(){if(stale()){popModal();return renderModal()}const k=S&&S.modal&&S.modal.kind;return k==='colpo126'?hitModal():k==='piano126'?planModal():_rm.apply(this,arguments)};
const _ac=act;act=function(a,v){if(a!=='pi126')return _ac.apply(this,arguments);v=String(v);if(v.startsWith('apri:')){if(!S.modal)openModal({kind:'piano126',p:v.slice(5),res:null})}else if(v.startsWith('h:'))doHit(+v.slice(2));else doPlan(v);render()};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>Le persone intorno a te</b>');if(i>=0)h=h.slice(0,i)+'<div><b>I piani degli altri leader</b><p class="note" style="margin-top:2px">Fino a tre leader alla volta, anche tra i tuoi alleati, lavorano a un obiettivo: far cadere il tuo governo, portarti via un alleato, prendersi i tuoi elettori, rovinare la tua immagine, prendere il tuo posto alla testa dell’opposizione, isolarti o contare di più nella tua maggioranza. In Politica → Rapporti leggi gli indizi. Con un’azione scopri che cosa vogliono, con un’altra fai la contromossa: se arriva presto il piano salta, se arriva tardi rallenta soltanto. Puoi anche rivelare tutto in pubblico, ma devi essere credibile. Se nessuno li ferma, la mossa arriva e devi decidere sul momento.</p></div>'+h.slice(i);return h};
})();
