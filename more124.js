/* ===== v138: persone, non numeri — fino a dieci figure del partito con carattere, ambizione e memoria ===== */
(function(){
const E_=s=>esc(s),pick=a=>a[Math.floor(RNG()*a.length)];
const on=()=>!!(S&&S.P&&S.P[S.me]&&(S.screen==='gov'||S.screen==='ai')&&!S.preview&&!S.over&&!S.hot&&!S.min125&&!CO().city&&!(S.car&&S.car.phase==='loc'));
const TR={leal:['Lealtà di ferro','Frena chi trama contro di te e pesa a tuo favore in un congresso'],amb:['Grande ambizione','Cresce in fretta. Se si sente fuori dai giochi, punta al tuo posto'],omb:['Gioco d’ombra','Sa tutto di tutti: utile se è con te, un pericolo se non lo è'],
 tec:['Testa da tecnico','Porta credibilità, ma non firma quello in cui non crede'],pia:['Voce di piazza','Porta radicamento, ma parla senza chiedere permesso'],pru:['Passo prudente','Tiene unito il partito'],pri:['Principi saldi','Porta credibilità e non perdona le promesse tradite']};
const KEYS=Object.keys(TR);
const G=(k,v)=>k.split(' ').forEach(x=>gm(S.me,x,v)),UN=v=>S.unity=clamp(S.unity+v,0,100),CR=v=>window.ORG121&&ORG121.add(S.me,'cre',v),RA=v=>window.ORG121&&ORG121.add(S.me,'rad',v),RV=v=>{initRival();S.rival.str=clamp(S.rival.str+v,0,100)};
const bo=(p,v)=>{p.b=clamp(p.b+v,0,100)},pl=(p,v)=>{p.plot=clamp(p.plot+v,0,100)},st=(p,v)=>{p.st=clamp(p.st+v,0,100);p.x=clamp((p.x||0)+v*.6,-15,22)};
const mpOf=p=>(S.mps||[]).find(m=>m.n===p.n),minOf=p=>S.gov&&S.gov.team?Object.values(S.gov.team).find(x=>x.nm===p.n&&x.p===S.me):null;
const roleTx=p=>{const x=minOf(p),m=mpOf(p);return x?'Ministero: '+MINN[x.m]:m&&m.role?MPROLE[m.role]:m?'In Parlamento':'Dirigente del partito'};
const busy=p=>!!(minOf(p)||(mpOf(p)||{}).role);
const mk=(n,o)=>{const L=S.ppl||[],cnt=k=>L.filter(x=>x.tr===k).length,free=KEYS.filter(k=>cnt(k)<2);const tr=o.tr||pick(L.length<7?KEYS.filter(k=>!cnt(k)):free.length?free:KEYS);
 return {n,tr,am:tr==='amb'?4+Math.floor(RNG()*2):tr==='leal'?1+Math.floor(RNG()*2):1+Math.floor(RNG()*5),b:clamp(Math.round((o.loy||3)*11+15+gauss()*7),20,80),st:clamp(Math.round(14+(o.sk||3)*6+RNG()*12),10,60),sk:o.sk||3,plot:0}};
function fill(){if(!S.ppl)S.ppl=[];try{syncMPs()}catch(e){}const has=n=>n===me().leader||S.ppl.some(p=>p.n===n)||(S.rival&&S.rival.name===n);const cap=clamp(S.seats[S.me]||0,4,10);
 const cand=[...(S.gov&&S.gov.team?Object.values(S.gov.team).filter(x=>x.p===S.me).map(x=>({n:x.nm,sk:x.comp,loy:x.loy,w:20+x.comp})):[]),...(S.mps||[]).map(m=>({n:m.n,sk:m.sk,loy:m.loy,w:(m.role?30:0)+(m.star?6:0)+m.sk}))].filter(c=>c.n&&!has(c.n)).sort((a,b)=>b.w-a.w);
 while(S.ppl.length<cap&&cand.length){const c=cand.shift();if(!has(c.n))S.ppl.push(mk(c.n,c))}
 let k=0;while(S.ppl.length<4&&k++<200){const n=newName();if(!has(n)&&n!==me().leader)S.ppl.push(mk(n,{}))}return S.ppl}
const ppl=()=>S.ppl&&S.ppl.length?S.ppl:fill();
const by=n=>(S.ppl||[]).find(p=>p.n===n);
const heir=()=>(S.ppl||[]).find(p=>p.her);
const plotter=()=>(S.ppl||[]).filter(p=>p.plot>=40).sort((a,b)=>b.plot-a.plot)[0];
/* quanto pesano le persone in un congresso */
const allies=()=>{let v=0;(S.ppl||[]).forEach(p=>{if(p.tr==='leal'&&p.b>=55)v+=.035;if(p.her&&p.b>=55)v+=.03;if(p.tr==='omb')v+=p.b>=65?.025:p.b<35?-.035:0;if(p.plot>=60)v-=.02});return clamp(v,-.1,.1)};
window.PPL124={list:ppl,heir,allies,TR,add:mk,by,loyal:()=>ppl().filter(p=>p.b>=58&&p.plot<50),bond:()=>{const L=ppl();return L.reduce((a,p)=>a+p.b,0)/L.length}};
const _cp=window.congP;window.congP=()=>clamp(_cp()+allies(),.05,.9);

/* ---------- ogni trimestre ---------- */
function tick(){if(!on())return;ppl();const fall=(()=>{const l=S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:S.startShare||0,v=computeShares().nat[S.me]||0;return l?clamp(1-v/l,0,.5):0})(),D={arc:.5,easy:.7,norm:1,hard:1.25}[S.diff||'norm'];
 S.ppl.forEach(p=>{const x=minOf(p),r=busy(p);
  if(p.min&&!x&&S.gov&&S.gov.pm===S.me){bo(p,-16);pl(p,10)}p.min=!!x;
  bo(p,(S.unity-60)*.03+(r?.8:p.st>52?-1.2:-.5)-fall*3+(p.her?.8:0));
  const top=28+p.sk*8+(r?12:0)+(p.tr==='amb'?8:0)+(p.her?14:0)+(p.x||0);p.st=clamp(p.st+clamp((top-p.st)*(p.her?.11:.07),-.8,3),0,100);
  const ang=p.tr!=='leal'&&p.am>=3&&p.b<48;pl(p,ang?(p.am*1.1+(48-p.b)*.22+fall*22+(p.tr==='omb'?2:0))*D:-5);
  if(p.pr){if(r){p.pr=null;bo(p,8);pl(p,-15);logm('Promessa mantenuta: '+p.n+' ha un incarico.')}else if(S.t>=p.pr){p.pr=null;bo(p,-26);pl(p,p.tr==='leal'?0:22);CR(-2);logm(p.n+' aspettava un incarico che non è arrivato.');openModal({kind:'msg',kick:'Il tuo partito',t:'Una promessa dimenticata',tx:'Avevi promesso un incarico a '+p.n+'. Il tempo è passato e il telefono non è squillato. Adesso ne parla con chiunque voglia ascoltare.'})}}
  if(p.b>=57){if(p.tr==='tec'||p.tr==='pri')CR(.25);if(p.tr==='pia')RA(.25);if(p.tr==='pru')UN(.3);if(p.tr==='leal')RV(-.6);if(p.tr==='omb'&&p.b>=65)RV(-.6)}});
 const low=S.ppl.find(p=>p.tr==='leal'&&p.b>=50);if(low)S.ppl.forEach(p=>{if(p!==low)pl(p,-1.2)});
 /* chi trama esce allo scoperto */
 const c=S.t>=(S.outT||-99)+6?S.ppl.filter(p=>p.plot>=92&&p.st>=30).sort((a,b)=>b.plot+b.st-a.plot-a.st)[0]:null;if(c&&!S.queue.some(m=>m.kind==='sfida')){initRival();const o=S.rival;S.outT=S.t;S.ppl=S.ppl.filter(p=>p!==c);S.ppl.forEach(p=>pl(p,-45));if(!S.ppl.some(p=>p.n===o.name)){const q=mk(o.name,{sk:3,loy:2});q.b=38;S.ppl.push(q)}
  S.rival={name:c.n,ch:clamp(3.6+c.sk*.38+c.st*.016,0,9.5),str:clamp(Math.max(o.str,44)+10+(S.unity<45?12:0),0,100),pos:me().pos.map(x=>clamp(x+Math.round(gauss()*1.6),-10,10)),tr:c.tr};UN(-4);
  logm(c.n+' esce allo scoperto e si candida contro di te.');newsAdd('event',{t:c.n+' sfida '+me().leader+' per la guida di '+me().name,c:'Mesi di incontri riservati'},2.2);
  openModal({kind:'msg',kick:'Il tuo partito',t:c.n+' esce allo scoperto',tx:'Mesi di cene e telefonate, poi una lettera a tutti gli iscritti: «Si può fare meglio». Da oggi è '+c.n+' a guidare chi ti vuole sostituire. Forza della sua area: '+Math.round(S.rival.str)+' su 100.'})}
 fill();if(!S.queue.some(m=>/^(pers124|sfida|ult122|resa122|crisis)$/.test(m.kind))&&RNG()<(S.screen==='gov'?.42:.32))scene()}

/* ---------- scene: ognuna nasce dal carattere delle persone ---------- */
const free=f=>S.ppl.filter(f)[0]&&pick(S.ppl.filter(f));
const SC=[
{id:'avviso',c:()=>{const x=plotter(),l=S.ppl.find(p=>p.tr==='leal'&&p.b>=45&&p!==x);return x&&l&&!x.kn?{a:l.n,b:x.n}:null},t:c=>'«Ti devo dire una cosa»',tx:c=>c.a+' ti ferma in corridoio e parla piano: «'+c.b+' ha cenato con otto dei nostri. Non hanno parlato di calcio».',ch:c=>[
 ['Affronta subito '+c.b,'Può fermare tutto o accelerare la rottura',()=>{const p=by(c.b);p.kn=1;if(ROLL()<clamp(.5+(me().ch-5)*.08,.2,.8)){pl(p,-55);bo(p,6);return 'Dieci minuti a porte chiuse. '+c.b+' esce con lo sguardo basso e per un po’ disdice le cene.'}pl(p,18);bo(p,-10);return '«Hai bisogno di qualcuno che ti faccia la spia?» La porta sbatte.'}],
 ['Prepara le contromosse in silenzio','Più lento, più sicuro',()=>{const p=by(c.b);p.kn=1;pl(p,-28);RV(-6);bo(by(c.a),5);return 'Sposti due incarichi e fai tre telefonate. Alla cena successiva si presentano in tre.'}],
 ['«Non credo alle voci»',c.a+' ci resta male',()=>{bo(by(c.a),-12);return 'Scrolli le spalle. '+c.a+' non aggiunge altro.'}]]},
{id:'posto',c:()=>{const p=free(p=>p.am>=4&&!busy(p)&&!p.pr&&p.st>=30);return p?{a:p.n}:null},t:c=>c.a+' vuole di più',tx:c=>'In un’intervista '+c.a+' dice che «il partito spreca i suoi talenti». Tutti capiscono di chi parla.',ch:c=>[
 ['Promettigli un incarico entro un anno'.replace('Promettigli','Prometti'),'Se poi non lo dai, se lo ricorderà',()=>{const p=by(c.a);p.pr=S.t+4;bo(p,16);pl(p,-25);return 'Una stretta di mano. '+c.a+' smette di dare interviste.'}],
 ['Riconosci in pubblico il suo valore','Statura in crescita',()=>{const p=by(c.a);st(p,9);bo(p,7);return 'La sala applaude. '+c.a+' ringrazia, e prende nota.'}],
 ['«Le scelte le faccio io»','Autorità, ma ti fai un nemico',()=>{bo(by(c.a),-16);UN(3);return 'Il messaggio arriva a tutti. Soprattutto a '+c.a+'.'}]]},
{id:'tv',c:()=>{const p=free(p=>p.tr==='pia');return p?{a:p.n}:null},t:c=>'Fuori copione',tx:c=>'In diretta '+c.a+' promette qualcosa che non avevate deciso: «Lo faremo nei primi cento giorni». Il pubblico applaude, i tuoi collaboratori meno.',ch:c=>[
 ['Fai tua la proposta','Piace a lavoratori e precari, meno alle imprese',()=>{const p=by(c.a);G('lav pre',.025);G('imp cet',-.012);st(p,7);bo(p,10);return 'La mattina dopo lo dici anche tu. '+c.a+' ti manda un messaggio con un cuore.'}],
 ['Correggi in pubblico','Credibilità, ma lo prende come uno schiaffo'.replace('lo prende','la prende'),()=>{const p=by(c.a);CR(3);bo(p,-14);return 'Due righe di comunicato. '+c.a+' annulla gli impegni della settimana.'}],
 ['Lascia correre','La confusione resta',()=>{UN(-2);CR(-1);G('lav',.008);return 'Per tre giorni ti chiedono chi comanda.'}]]},
{id:'conti',c:()=>{const p=free(p=>p.tr==='tec');return p?{a:p.n,m:minOf(p)?minOf(p).m:null}:null},t:c=>'«Questi numeri non tornano»',tx:c=>c.a+' ti lascia sul tavolo un foglio pieno di segni rossi: '+(c.m?'con questi conti il ministero non va avanti. «Così io non firmo.»':'il programma promette più di quanto si possa pagare. «Così non ci metto il nome.»'),ch:c=>[
 ['Correggi secondo i suoi numeri','Credibilità, meno entusiasmo',()=>{CR(5);GROUPS.forEach(g=>gm(S.me,g.id,-.006));bo(by(c.a),12);return 'Tagli due promesse. Il foglio torna senza segni rossi.'}],
 ['«Decide la politica»',c.m?'Può dimettersi':'Rischi di perdere una firma credibile',()=>{const p=by(c.a);bo(p,-20);GROUPS.forEach(g=>gm(S.me,g.id,.006));if(c.m&&S.gov.team&&S.gov.team[c.m]&&p.b<42){const n=replaceMin(c.m);p.min=false;CR(-4);return c.a+' si dimette con una lettera di quattro righe. Al ministero arriva '+n.nm+'.'}CR(-2);return c.a+' riprende il foglio e lo piega in quattro. «Poi non dire che non lo sapevi.»'}]]},
{id:'coscienza',c:()=>{const p=free(p=>p.tr==='pri');return p?{a:p.n}:null},t:c=>'Un voto che pesa',tx:c=>'Domani il gruppo vota compatto su un compromesso. '+c.a+' ti chiama la sera prima: «Io questo non lo posso votare».',ch:c=>[
 ['Lascia libertà di voto','Rispetto, ma il gruppo sembra diviso',()=>{UN(-2);CR(2);bo(by(c.a),13);return 'In aula '+c.a+' vota contro e spiega perché. Lo ascoltano anche gli altri.'}],
 ['Chiedi disciplina','Il gruppo tiene, il rapporto no',()=>{UN(3);bo(by(c.a),-17);return c.a+' vota con il gruppo, senza guardarti.'}],
 ['Cambia il testo','Costa un’azione, ma fa contenti quasi tutti',()=>{CR(3);bo(by(c.a),9);UN(1);return 'Una notte di emendamenti. All’alba il testo è migliore, e più corto.'},1]]},
{id:'dossier',c:()=>{const p=free(p=>p.tr==='omb');initRival();return p&&S.rival.str>=18?{a:p.n,b:S.rival.name}:null},t:c=>'Una cartellina senza nome',tx:c=>c.a+' appoggia una cartellina sulla scrivania: vecchie storie su '+c.b+', che vuole il tuo posto. «Fanne quello che vuoi. Io non sono mai stato qui.»'.replace('Io non sono mai stato qui','Questa conversazione non c’è mai stata'),ch:c=>[
 ['Fai uscire la storia','Colpisce chi ti sfida, sporca anche te',()=>{RV(-22);CR(-6);bo(by(c.a),9);if(RNG()<.3){UN(-6);CR(-4);return 'La storia esce, e due giorni dopo esce anche da chi arrivava.'}return 'Un sito pubblica tutto. '+c.b+' passa un mese a smentire.'}],
 ['Restituisci la cartellina','Credibilità',()=>{CR(3);bo(by(c.a),-7);return '«Come vuoi.» La cartellina torna in borsa. Prima o poi servirà a qualcun altro.'}],
 ['Avverti '+c.b,'Un gesto che spiazza tutti',()=>{RV(-10);UN(4);bo(by(c.a),-24);return c.b+' ascolta in silenzio, poi ringrazia. '+c.a+' lo viene a sapere prima di sera.'}]]},
{id:'lite',c:()=>{const L=S.ppl.filter(p=>p.am>=3&&p.tr!=='leal').sort(()=>RNG()-.5);return L.length>1?{a:L[0].n,b:L[1].n}:null},t:c=>'O io o l’altro'.replace('O io o l’altro','Porte che sbattono'),tx:c=>c.a+' e '+c.b+' non si parlano più. La lite è finita sui giornali e tutti e due aspettano di sapere da che parte stai.',ch:c=>[
 ['Dai ragione a '+c.a,'',()=>{bo(by(c.a),12);st(by(c.a),4);bo(by(c.b),-15);return c.b+' lascia la riunione prima della fine.'}],
 ['Dai ragione a '+c.b,'',()=>{bo(by(c.b),12);st(by(c.b),4);bo(by(c.a),-15);return c.a+' spegne il telefono per due giorni.'}],
 ['Chiudili in una stanza','Nessuno dei due vince, il partito sì',()=>{UN(4);bo(by(c.a),3);bo(by(c.b),3);return 'Escono dopo quattro ore, con un comunicato di tre righe e una pizza fredda.'},1]]},
{id:'erede',c:()=>{const p=heir();return p&&p.st>=50?{a:p.n}:null},t:c=>'Il tempo dell’erede',tx:c=>'«Dicono che sarò io, un giorno. Ma quando?» '+c.a+' non lo chiede con rabbia. Forse è peggio.',ch:c=>[
 ['Falle spazio: il discorso di apertura è suo'.replace('Falle spazio','Fai spazio'),'La sua statura cresce, la tua un po’ meno',()=>{const p=by(c.a);st(p,14);bo(p,12);ch(S.me,-.08);return 'Venti minuti senza leggere. Alla fine applaudi anche tu, e non per educazione.'}],
 ['«Ogni cosa a suo tempo»','Il rapporto si raffredda',()=>{const p=by(c.a);bo(p,-14);if(p.am>=4)pl(p,14);return c.a+' annuisce. Quella sera cena con altri.'}]]},
{id:'offerta',c:()=>{const p=free(p=>p.st>=40&&p.tr!=='leal'&&!minOf(p)),q=PIDS().filter(q=>q!==S.me&&!S.P[q].np&&!S.P[q].fixed&&(S.seats[q]||0)>5&&dist(q,S.me)<6)[0];return p&&q?{a:p.n,q}:null},t:c=>'Un’offerta per '+c.a,tx:c=>pn(c.q)+' offre a '+c.a+' un posto in prima fila. La notizia ti arriva da un giornalista, non da '+c.a+'.',ch:c=>[
 ['Convincilo a restare'.replace('Convincilo','Convinci '+c.a),'Dipende dal vostro rapporto',()=>{const p=by(c.a);if(ROLL()<clamp(p.b/90,.15,.9)){bo(p,10);return 'Una passeggiata lunga, senza telefoni. '+c.a+' resta.'}return go(c)},1],
 ['Prometti un incarico','Se poi non lo dai, se lo ricorderà',()=>{const p=by(c.a);p.pr=S.t+4;bo(p,14);return c.a+' chiama '+S.P[c.q].leader+': «Ci ho ripensato».'}],
 ['Lascia andare','Un seggio in meno, una minaccia in meno',()=>go(c)]]},
{id:'guaio',c:()=>{const p=free(p=>p.b>=52);return p?{a:p.n}:null},t:c=>'Un amico nei guai'.replace('Un amico','Una persona fidata'),tx:c=>'Un giornale scopre che '+c.a+' ha usato l’auto di servizio per le vacanze. Poca cosa, ma la foto è ovunque.',ch:c=>[
 ['Difendi '+c.a,'Chi ti sta vicino se lo ricorda, gli elettori pure',()=>{bo(by(c.a),16);S.ppl.forEach(p=>{if(p.tr==='leal')bo(p,5)});CR(-4);return '«Ha sbagliato, ha pagato, resta con noi.» Il partito apprezza più del Paese.'}],
 ['Chiedi un passo indietro','Credibilità, ma tutti prendono nota',()=>{CR(4);const p=by(c.a);bo(p,-20);st(p,-10);S.ppl.forEach(x=>{if(x!==p)bo(x,-3)});return c.a+' si scusa e sparisce dalle riunioni. Gli altri si chiedono a chi toccherà poi.'}]]}
];
function go(c){const p=by(c.a);S.ppl=S.ppl.filter(x=>x!==p);const m=(S.mps||[]).find(x=>x.n===c.a);if(m&&(S.seats[S.me]||0)>1){S.mps=S.mps.filter(x=>x!==m);S.seats[S.me]--;S.seats[c.q]=(S.seats[c.q]||0)+1}UN(-3);GROUPS.forEach(g=>gm(S.me,g.id,-.004));logm(c.a+' lascia il partito e passa a '+pn(c.q)+'.');return c.a+' passa a '+pn(c.q)+'. In sala stampa ti chiedono chi sarà il prossimo.'}
window.PPL124.SC=SC;
const ctxOk=c=>!!c&&['a','b'].every(k=>!c[k]||by(c[k])||(S.rival&&S.rival.name===c[k]));
function scene(){const L=SC.filter(s=>!(S.scS||[]).slice(-5).includes(s.id)).map(s=>[s,s.c()]).filter(x=>x[1]);if(!L.length)return;const pr=L.find(x=>x[0].id==='avviso'),[s,c]=pr||pick(L);S.scS=(S.scS||[]).concat(s.id).slice(-8);openModal({kind:'pers124',s:s.id,c,res:null})}
const box=(k,t,b)=>`<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">${k}</div><h2>${t}</h2>${b}</div></div>`;
const res=m=>`<p style="margin:10px 0">${m.lab?`<b>${E_(m.lab)}.</b> `:''}${E_(m.res)}</p>${m.fx?`<div class="row wrapr" style="gap:6px;margin-bottom:10px">${m.fx}</div>`:''}<button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`;
const opt=(a,v,t,d,n,dis)=>`<button class="btn" style="text-align:left" data-a="${a}" data-v="${v}" ${dis||S.cap<(n||0)?'disabled':''}><b>${E_(t)}${n?' · '+n:''}</b>${d?`<span>${E_(d)}${n&&S.cap<n?' · azioni insufficienti':''}</span>`:''}</button>`;
function scModal(){const m=S.modal,s=SC.find(x=>x.id===m.s);if(m.res!=null)return box('Il tuo partito',E_(m.t),res(m));const p=by(m.c.a);
 return box('Il tuo partito',E_(s.t(m.c)),`<p class="lead" style="margin:10px 0 12px">${E_(s.tx(m.c))}</p>${p?`<p class="note" style="margin-bottom:10px">${E_(p.n)}: ${E_(TR[p.tr][0].toLowerCase())} · ${E_(roleTx(p).toLowerCase())}</p>`:''}<div class="stack">${s.ch(m.c).map((o,i)=>opt('pers124',i,o[0],o[1],o[3])).join('')}</div>`)}
const snap=()=>({f:window.FX123?FX123.read():null,p:(S.ppl||[]).map(p=>[p.n,p.b]),r:S.rival?S.rival.str:0});
const chips=(a)=>{const b=snap();let h=a.f?FX123.chips(a.f,b.f):'';b.p.forEach(([n,v])=>{const o=a.p.find(x=>x[0]===n);if(o&&Math.abs(v-o[1])>=2.5)h+=`<span class="chip ${v>o[1]?'up':'dn'}">${E_(n)} ${v>o[1]?'+':'−'}${Math.round(Math.abs(v-o[1]))}</span>`});if(Math.abs(b.r-a.r)>=1)h+=`<span class="chip ${b.r<a.r?'up':'dn'}">Forza di chi ti sfida ${b.r>a.r?'+':'−'}${Math.round(Math.abs(b.r-a.r))}</span>`;return h};
function scDo(i){const m=S.modal;if(!m||m.kind!=='pers124'||m.res!=null)return;const s=SC.find(x=>x.id===m.s),o=s.ch(m.c)[i];if(!o||S.cap<(o[3]||0))return;const a=snap();S.cap-=o[3]||0;m.t=s.t(m.c);m.lab=o[0];m.res=o[2]();m.fx=chips(a);logm(m.t+': '+o[0].toLowerCase()+'.')}

/* ---------- parlare con una persona ---------- */
const bw=p=>p.b>=70?'Si fida di te':p.b>=52?'È con te':p.b>=38?'Ti osserva':p.b>=22?'Ha preso le distanze':'Non ti sopporta più';
const clue=p=>p.plot>=70?'Cene riservate, telefonate a tarda ora: sta raccogliendo firme.':p.plot>=40?(p.kn?'Sai che si muove contro di te.':'Da qualche settimana evita il tuo sguardo.'):p.pr?'Aspetta l’incarico promesso entro '+seasonLabel(p.pr).toLowerCase()+'.':p.her?(p.st>=60?'Può prendere il tuo posto: il partito ci conta.':'Cresce al tuo fianco.'):p.st>=65&&!busy(p)?'Il partito comincia a parlarne: vuole spazio.':p.b>=70&&p.tr==='leal'?'Ti copre le spalle.':'';
function talk(){const m=S.modal,p=by(m.n);if(!p)return box('Il tuo partito','Non è più qui',res({res:'Questa persona ha lasciato il partito.'}));
 const hd=`<p class="note" style="margin:8px 0">${E_(TR[p.tr][0])}: ${E_(TR[p.tr][1].charAt(0).toLowerCase()+TR[p.tr][1].slice(1))}. ${E_(roleTx(p))}, statura ${Math.round(p.st)} su 100, rapporto con te ${Math.round(p.b)}.${clue(p)?' '+E_(clue(p)):''}</p>`;
 if(m.res!=null)return box('A colloquio',E_(p.n),res(m));
 const mp=mpOf(p),i=mp?S.mps.indexOf(mp):-1,fr=Object.keys(MPROLE).some(r=>!S.mps.some(x=>x.role===r));
 return box('A colloquio',E_(p.n),hd+`<div class="stack">${opt('per124','asc','Ascolta','Il rapporto migliora'+(p.b>=55||p.tr==='leal'?', e ti dirà chi trama':'')+'',1,p.at===S.t)}${busy(p)?'':opt('per124','pro','Prometti un incarico entro un anno',p.pr?'Lo hai già promesso':'Calma le ambizioni. Se non lo mantieni, se lo ricorderà',0,!!p.pr)}${mp&&!mp.role?opt('per124','inc','Affida un incarico nel partito',fr?'Portavoce, capogruppo o economia':'Tutti gli incarichi sono occupati',1,!fr):''}${opt('per124','ere',p.her?'Non è più l’erede':'Indica come erede',p.her?'Il rapporto ne risente':'Cresce in fretta, chi ha ambizione se la prende'+(heir()?'. Prende il posto di '+heir().n:''),0,p.eT===S.t)}${p.her&&p.st>=55?opt('per124','pas','Passa il testimone','Lasci la guida: continui la partita nei suoi panni',0,!window.passa125):''}${p.plot>=40?opt('per124','str','Metti alle strette','Può fermarsi, oppure rompere del tutto',1):''}${minOf(p)?'':opt('per124','all','Allontana dal partito','Unità −'+Math.max(2,Math.round(p.st/11))+(p.tr==='leal'?', e gli altri si chiedono chi sarà il prossimo':''),0)}<button class="btn" data-a="mclose">Un’altra volta</button></div>`)}
function talkDo(k){const m=S.modal;if(!m||m.kind!=='parla124'||m.res!=null)return;const p=by(m.n);if(!p)return;const a=snap();
 if(k==='asc'){if(S.cap<1||p.at===S.t)return;S.cap--;p.at=S.t;bo(p,9);pl(p,-10);const x=plotter();if((p.b>=55||p.tr==='leal')&&x&&x!==p){x.kn=1;m.res='Un’ora di chiacchiere, poi la frase che conta: «Guardati da '+x.n+'».'}else m.res=pick(['Un’ora di chiacchiere, niente telefoni. A volte basta.','Parla più di quanto ti aspettassi. Ascolti, prendi due appunti.','Un caffè lungo. Alla fine sorride.'])}
 else if(k==='pro'){if(p.pr||busy(p))return;p.pr=S.t+4;bo(p,14);pl(p,-24);m.res='«Entro un anno.» '+p.n+' annuisce. Hai tempo fino a '+seasonLabel(p.pr).toLowerCase()+': serve un incarico nel partito o un ministero.'}
 else if(k==='inc'){const mp=mpOf(p);if(!mp||mp.role||S.cap<1)return;S.modal=null;act('mp','promo:'+S.mps.indexOf(mp));return}
 else if(k==='ere'){if(p.eT===S.t)return;p.eT=S.t;if(p.her){p.her=0;bo(p,-15);m.res='Il partito capisce che la partita è di nuovo aperta.'}else{const o=heir();if(o){o.her=0;bo(o,-15);if(o.am>=3)pl(o,15)}p.her=1;bo(p,14);pl(p,-30);const J=S.ppl.filter(x=>x!==p&&x.am>=4&&x.tr!=='leal');J.forEach(x=>bo(x,-7));m.res='Lo dici davanti a tutti: quando toccherà a qualcun altro, toccherà a '+p.n+'.'+(J.length?' '+J.slice(0,2).map(x=>x.n).join(' e ')+(J.length===1?' non applaude.':' non applaudono.'):'');logm('Indichi '+p.n+' come erede.')}}
 else if(k==='str'){if(S.cap<1)return;S.cap--;p.kn=1;if(ROLL()<clamp(.52+(me().ch-5)*.08,.2,.85)){pl(p,-50);bo(p,-4);m.res='Elenchi nomi, giorni e ristoranti. '+p.n+' capisce che sai tutto e si ferma.'}else{pl(p,15);bo(p,-14);m.res='Nega, poi alza la voce. Ora sa che sai.'}}
 else if(k==='all'){if(minOf(p))return;UN(-Math.max(2,Math.round(p.st/11)));S.ppl=S.ppl.filter(x=>x!==p);if(p.tr==='leal')S.ppl.forEach(x=>bo(x,-8));const mp=mpOf(p);if(mp){mp.loy=1;mp.role=null}if(p.plot>=40&&RNG()<.35)RV(8);m.t=p.n;m.gone=1;logm(p.n+' lascia gli organi del partito.');m.res=p.n+' svuota la scrivania in un’ora.'+(p.plot>=40?' Le cene riservate finiscono.':' Molti chiedono perché.');fill();S.modal={kind:'msg',kick:'A colloquio',t:p.n,tx:m.res};return}
 else if(k==='pas'){if(window.passa125)passa125(p);return}
 m.fx=chips(a)}

/* ---------- scheda ---------- */
const sm='font-size:13px;line-height:1.35;color:var(--muted)';
function row(p){const c=clue(p),col=p.b>=52?'var(--good,var(--accent))':p.b>=30?'var(--warn)':'var(--bad)';return `<div style="border-top:1px solid var(--line);padding-top:9px"><div class="row sp" style="gap:8px;align-items:center"><div style="min-width:0"><b>${E_(p.n)}</b>${p.her?' <span class="chip up">Erede</span>':''}<div style="${sm}">${E_(TR[p.tr][0])} · ${E_(roleTx(p))}</div></div><button class="btn sm" data-a="per124" data-v="apri:${E_(p.n)}" aria-label="Parla con ${E_(p.n)}">Parla</button></div><div class="meter" style="margin-top:6px"><i style="width:${Math.round(p.b)}%;background:${col}"></i></div><div class="row sp" style="${sm};margin-top:3px"><span>${bw(p)}</span><span>statura ${Math.round(p.st)}</span></div>${c?`<div style="${sm};margin-top:3px;${p.plot>=40?'color:var(--bad);font-weight:600':'color:inherit'}">${E_(c)}</div>`:''}</div>`}
function card(){if(!on())return '';const L=ppl().slice().sort((a,b)=>(b.plot>=40?60:0)+(b.her?40:0)+(b.pr?20:0)+b.st*.5-((a.plot>=40?60:0)+(a.her?40:0)+(a.pr?20:0)+a.st*.5)),al=S.ui&&S.ui.ppl124,V=al?L:L.slice(0,4);const w=allies();
 return `<div class="card"><h3>Le persone intorno a te</h3><p class="note" style="margin-bottom:8px">Ognuna ha un carattere e un’ambizione. In un congresso oggi ti ${w>=.005?'porterebbero +'+Math.round(w*100)+' punti':w<=-.005?'toglierebbero '+Math.round(-w*100)+' punti':'lascerebbero in pari'} di possibilità.</p><div class="stack" style="gap:10px">${V.map(row).join('')}</div>${L.length>4?`<button class="btn sm" data-a="per124" data-v="tutti" style="margin-top:10px">${al?'Mostra meno':'Mostra tutte · '+L.length}</button>`:''}</div>`}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);try{const c=card();if(c){const i=h.indexOf('<div class="card"><h3>Il tuo sfidante interno');h=i>=0?h.slice(0,i)+c+h.slice(i):h}}catch(e){console.log('124',e.message)}return h};
const _td=todoItems;todoItems=function(){const L=_td.apply(this,arguments);try{if(on()){const p=(S.ppl||[]).find(p=>p.plot>=70);if(p)L.push(['wa',p.n+' prepara la tua sostituzione','par','Partito']);const q=(S.ppl||[]).find(p=>p.pr&&p.pr-S.t<=1&&!busy(p));if(q)L.push(['wa','Hai promesso un incarico a '+q.n+': il tempo sta per scadere','par','Partito'])}}catch(e){}return L};
/* sfidante: anche chi ti sfida ha un carattere, e la lista non può contenerlo due volte */
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(on()){if(S.rival&&S.ppl)S.ppl=S.ppl.filter(p=>p.n!==S.rival.name);tick()}}catch(e){console.log('124',e.message,(e.stack||'').split('\n')[1])}return r};
const stale=()=>S&&S.modal&&S.modal.kind==='pers124'&&S.modal.res==null&&(!on()||!ctxOk(S.modal.c));
const _pm=popModal;popModal=function(){const r=_pm.apply(this,arguments);let n=0;while(n++<5&&stale())_pm();return r};
const _rm=renderModal;renderModal=function(){if(stale()){popModal();return renderModal()}const k=S&&S.modal&&S.modal.kind;return k==='pers124'?scModal():k==='parla124'?talk():_rm.apply(this,arguments)};
const _ac=act;act=function(a,v){if(a==='pers124'){scDo(+v);render();return}
 if(a==='per124'){v=String(v);if(v==='tutti'){S.ui=S.ui||{};S.ui.ppl124=!S.ui.ppl124}else if(v.startsWith('apri:')){if(!S.modal)openModal({kind:'parla124',n:v.slice(5),res:null})}else talkDo(v);render();return}
 return _ac.apply(this,arguments)};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>Il partito ti giudica</b>');if(i>=0)h=h.slice(0,i)+'<div><b>Le persone intorno a te</b><p class="note" style="margin-top:2px">Nella scheda Partito trovi fino a dieci figure con un carattere, un’ambizione e una memoria. Chi si sente ascoltato ti copre le spalle, chi ha ambizione e nessun incarico comincia a tramare: gli indizi si leggono sotto il nome. Puoi parlare, promettere un incarico (va mantenuto entro un anno), affidarne uno, indicare un erede o allontanare. Chi trama fino in fondo diventa chi ti sfida per la guida del partito. Un erede cresciuto abbastanza può prendere il tuo posto, e la partita continua.</p></div>'+h.slice(i);return h};
})();
