/* ===== v102: piazza, proteste anche violente, tensione sociale e colpi di Stato ===== */
(function(){
const clampN=(x,a,b)=>Math.max(a,Math.min(b,x));
const PROT={
 pac:{n:'Manifestazione pacifica',cap:1,un:4,viol:.03,g:.03,sat:-.3,d:'Corteo autorizzato: bassa tensione, piace ai moderati.'},
 mass:{n:'Sciopero generale e mobilitazione di massa',cap:2,un:9,viol:.12,g:.05,sat:-.8,d:'Paralizza il Paese e mette sotto pressione il governo.'},
 dura:{n:'Blocchi e occupazioni',cap:2,un:16,viol:.5,g:.04,sat:-1.5,d:'Scontri probabili: i radicali ti seguono, i moderati si allontanano.'},
 viol:{n:'Rivolta violenta',cap:3,un:28,viol:1,g:.06,sat:-2.5,d:'Sommossa di piazza: può far cadere il governo o finire in una repressione.'}};
const RADIC=['lav','pre','gio','stu'],MODER=['cet','imp','pen'];
function init(){if(S.unrest==null)S.unrest=8;if(S.mil==null)S.mil=62;if(!S.coup)S.coup={prep:0,foreign:null,sounded:false};if(!S.regime)S.regime='dem'}
const pm=()=>S.gov&&S.gov.pm===S.me;
const appr=()=>approval()/100;
function econStress(){const e=E();return clampN(Math.max(0,-(e.g||0))*.03+Math.max(0,(e.u||0)-10)*.008+Math.max(0,(e.def||0)-5)*.01,0,.12)}
function netBonus(){let b=0;try{if(window.intlIn&&intlIn('nato'))b-=.03;if(window.intlIn&&intlIn('eu'))b-=.04}catch(e){}return b}
function coupParts(kind){const c=S.coup,leg=appr();
 const common={econ:econStress(),net:netBonus(),inst:(S.auth||0)<30?-.04:0,hist:Math.min(.09,.03*(S.coupHist||0)),res:leg>.6?-.08:0,semi:S.const&&S.const.head==='semi'?-.04:0,prep:c.prep*.06,fore:c.foreign?(kind==='auto'?.06:.08):0};
 const core=kind==='auto'?.05+.30*(S.mil-40)/60+.1*(1-leg):.03+.35*Math.max(0,60-S.mil)/60+.25*S.unrest/100+.12*(1-leg);
 return {core,...common}}
function coupP(kind){const q=coupParts(kind);return clampN(q.core+q.econ+q.net+q.inst+q.hist+q.res+q.semi+q.prep+q.fore,.02,.8)}
function protest(k){init();const P=PROT[k];if(S.cap<P.cap)return;S.cap-=P.cap;
 const RN=RNG();const viol=RN<P.viol;let txt='';
 S.unrest=clampN(S.unrest+P.un,0,100);satAll(P.sat);
 const gs=k==='dura'||k==='viol'?RADIC:['lav','dip','pre','gio','stu'];
 gs.forEach(g=>gm(S.me,g,P.g));
 if(S.gov&&S.gov.pm!==S.me)gm(S.gov.pm,'cet',-P.g*.5);
 if(viol){
  GROUPS.forEach(g=>{if(MODER.includes(g.id))gm(S.me,g.id,-P.g*1.2)});ch(S.me,-.25);S.unrest=clampN(S.unrest+8,0,100);
  const crush=RNG()<clampN(.35+(S.mil-50)/120-S.unrest/250,.1,.8);
  if(k==='viol'&&!crush&&S.unrest>=60&&S.gov&&S.gov.pm!==S.me){txt='La rivolta vince: il governo cede e si dimette.';logm('Rivolta di piazza: cade il governo.');S.unrest=clampN(S.unrest-30,0,100);S.modal={kind:'msg',kick:'Piazza',t:'Il governo cade sotto la pressione della piazza',tx:'Le proteste violente costringono il governo alle dimissioni. Si aprono le consultazioni.',after:'aiCrisis'}}
  else if(crush){txt='Scontri con la polizia: feriti e arresti. La repressione ti costa credibilità tra i moderati ma i tuoi si compattano.';S.unrest=clampN(S.unrest-6,0,100);if(S.cap>0)S.cap--;ch(S.me,-.3);if(S.gov&&S.gov.pm!==S.me)S.rel[S.gov.pm]=(S.rel[S.gov.pm]||0)-6}
  else txt='Scontri violenti in diverse città: il Paese è sotto shock.';
  logm('Piazza: '+P.n.toLowerCase()+' con scontri. '+txt)}
 else{txt='La giornata si chiude senza incidenti gravi.';logm('Piazza: '+P.n.toLowerCase()+'. '+txt)}
 S.ui.unrestMsg=P.n+': '+txt+' Tensione sociale '+Math.round(S.unrest)+'/100.'}
function sound(){init();if(S.cap<1||S.coup.sounded)return;S.cap--;S.coup.sounded=true;S.mil=clampN(S.mil+gauss()*8,5,95);S.ui.unrestMsg='Contatti con i vertici militari: lealtà verso il governo '+Math.round(S.mil)+'/100.'}
function foreign(who){init();if(S.cap<1)return;S.cap--;initForeign();const rel=S.fp[who];
 if(rel>=55){S.coup.foreign=who;S.ui.unrestMsg='Una potenza straniera è disposta a chiudere un occhio.'}else{S.ui.unrestMsg='Nessun appoggio: i rapporti non bastano.';S.fp[who]=clampN(S.fp[who]-4,0,100)}}
function prep(){init();if(S.cap<1||S.coup.prep>=3)return;S.cap--;S.coup.prep++;S.unrest=clampN(S.unrest+(pm()?0:6),0,100);S.ui.unrestMsg='Preparativi: '+S.coup.prep+'/3.'}
function launch(){init();const auto=pm();const p=coupP(auto?'auto':'op');if(S.cap<3)return;S.cap-=3;
 const ok=RNG()<p;logm((auto?'Autogolpe':'Colpo di Stato')+' tentato (probabilità stimata '+Math.round(p*100)+'%).');
 if(ok)takeover(auto);
 else{S.over={why:auto?'L’autogolpe fallisce: i vertici militari non ti seguono e il Parlamento ti destituisce. Finisci sotto processo.':'Il colpo di Stato fallisce: vieni arrestato e il tuo partito è messo fuori legge.'};S.screen='over'}}
function purge(){init();if(S.cap<2)return;S.cap-=2;S.mil=clampN(S.mil+12,5,98);ch(S.me,-.1);S.unrest=clampN(S.unrest+4,0,100);S.coup.prep=Math.max(0,S.coup.prep-1);S.ui.unrestMsg='Epurazione dei vertici: più lealtà ('+Math.round(S.mil)+'/100), ma il malumore sale.'}
function transition(){if(S.regime!=='junta'||S.cap<2)return;S.cap-=2;S.regime='dem';S.auth=Math.round((S.auth||0)*.4);S.elecT=S.t+4;M().prem=Math.max(0,M().prem-120);if(S.eu)S.eu.rel=clamp(S.eu.rel+20,0,100);S.intlSusp=false;satG({cet:5,stu:5,gio:4});logm('La giunta restituisce il potere: elezioni tra un anno.');S.ui.unrestMsg='Transizione avviata: elezioni tra quattro trimestri, sanzioni in parte revocate.'}
function takeover(auto){S.coupHist=(S.coupHist||0)+1;
 S.regime='junta';S.coup={prep:0,foreign:null,sounded:false};S.auth=Math.max(S.auth||0,92);
 const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);
 if(!auto||!S.gov||S.gov.pm!==S.me)formGov(S.me,[],[]);
 Object.keys(S.seats).forEach(k=>S.seats[k]=0);S.seats[S.me]=tot;
 S.elecT=S.t+120;E().dem-=3;M().prem+=250;satAll(-6);satG({cet:-8,stu:-8,gio:-6,imp:-4,pen:3,rur:2});S.unrest=clampN(S.unrest+15,0,100);
 initForeign();S.fp.us=clamp(S.fp.us-30,0,100);S.fp.ru=clamp(S.fp.ru+(S.coup.foreign==='ru'?15:0),0,100);if(S.eu)S.eu.rel=0;
 if(S.intl){S.intlSusp=true}
 logm('Colpo di Stato: '+me().name+' prende il potere. Parlamento sospeso, elezioni rinviate.');newsAdd('event',{t:'Colpo di Stato',c:'riuscito'},3);
 openModal({kind:'msg',kick:'Colpo di Stato',t:'Hai preso il potere',tx:'Le Camere sono sospese e le elezioni rinviate. Sanzioni internazionali, mercati in fuga e un Paese diviso: ora devi reggere il potere, con il rischio di un controcolpo ogni trimestre.'})}
/* dinamica della tensione sociale */
function tickQ(){init();
 const ap=approval();S.unrest=clampN(S.unrest*.85+Math.max(0,50-ap)*.18+Math.max(0,E().u-10)*.3,0,100);
 S.mil=clampN(S.mil+.06*(62-S.mil)+(S.regime==='junta'?-.5:0)+(pm()&&ap<35?-1.5:0),5,98);
 if(S.regime==='junta'){const pc=.03+S.unrest*.0012+Math.max(0,60-S.mil)*.001;if(RNG()<pc){S.over={why:'Un controcolpo militare ti rovescia: la giunta cade e vieni arrestato.'};S.screen='over';return}}
 if(pm()&&S.unrest>55&&RNG()<.5&&!S.modal&&S.regime!=='junta'){const ev=GEV.find(x=>x.id==='rivolta');if(ev)openEvent(ev,'g')}
 if(!pm()&&S.gov&&S.unrest>50){satAll(-.6);gm(S.gov.pm,'cet',-.02)}}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&S.gov&&S.screen!=='over')tickQ()}catch(e){}return r};
if(!GEV.find(x=>x.id==='rivolta'))GEV.push({id:'rivolta',t:'Il Paese in rivolta',cond:()=>false,tx:()=>'Cortei, scioperi e scontri in tutte le città: la tensione sociale è a '+Math.round(S.unrest)+'/100. Come rispondi?',
 ch:[['Dialogo e concessioni',()=>{S.unrest=clampN(S.unrest-18,0,100);satAll(2);M().cost+=.08;partnersSat(-2);return 'Apri un tavolo e cedi su alcune richieste: la piazza si svuota, il bilancio ne risente.'}],
  ['Ordine pubblico',()=>{S.unrest=clampN(S.unrest-8,0,100);ch(S.me,-.25);satG({gio:-3,stu:-3,lav:-2,pre:-2});if(RNG()<.3){S.unrest=clampN(S.unrest+10,0,100);return 'La polizia disperde i cortei, ma gli scontri provocano feriti e nuove proteste.'}return 'La polizia ristabilisce l’ordine, a un costo politico.'}],
  ['Stato di emergenza',()=>{S.unrest=clampN(S.unrest-25,0,100);S.auth=(S.auth||0)+8;satG({cet:-4,stu:-5,gio:-5});if(S.eu)S.eu.rel=clamp(S.eu.rel-8,0,100);S.mil=clampN(S.mil+4,0,98);return 'Coprifuoco e poteri speciali: il Paese si calma, ma l’Europa e gli elettori più giovani non perdonano.'}]]});
/* interfaccia: scheda "Piazza e potere" */
function card(){
 init();const un=Math.round(S.unrest);
 const prot=!pm()?`<div class="lbl">Mobilitazione</div><div class="opts">${Object.entries(PROT).map(([k,p])=>`<button class="btn" data-a="protest" data-v="${k}" ${S.cap<p.cap?'disabled':''}><b>${p.n} · ${p.cap}</b><span>${p.d}</span></button>`).join('')}</div>`:'<p class="note">Da capo del governo subisci la piazza: se la tensione supera 55 puoi trovarti a gestire rivolte.</p>';
 const auto=pm();const p=coupP(auto?'auto':'op');const cp=S.coup;
 const coup=`<div class="lbl" style="margin-top:10px">${auto?'Autogolpe':'Colpo di Stato'}</div><p class="note">Lealtà dei militari verso il governo: ${cp.sounded?Math.round(S.mil)+'/100':'<i>sconosciuta</i>'} · preparativi ${cp.prep}/3 · appoggio estero: ${cp.foreign?cp.foreign.toUpperCase():'nessuno'}. Probabilità di riuscita stimata: <b>${Math.round(p*100)}%</b>. Se fallisce, la partita finisce.</p>
 <div class="row wrapr" style="gap:6px"><button class="btn sm" data-a="coupsound" ${S.cap<1||cp.sounded?'disabled':''}>Sondare i vertici · 1</button><button class="btn sm" data-a="coupprep" ${S.cap<1||cp.prep>=3?'disabled':''}>Preparare · 1</button><button class="btn sm" data-a="coupfor" data-v="us" ${S.cap<1?'disabled':''}>Appoggio USA · 1</button><button class="btn sm" data-a="coupfor" data-v="ru" ${S.cap<1?'disabled':''}>Appoggio Russia · 1</button><button class="btn sm" data-a="coupfor" data-v="cn" ${S.cap<1?'disabled':''}>Appoggio Cina · 1</button><button class="btn sm" data-a="coupurge" ${S.cap<2?'disabled':''}>Epura i vertici · 2</button><button class="btn pri sm" data-a="couplaunch" ${S.cap<3||S.regime==='junta'?'disabled':''}>Lancia il colpo · 3</button>${S.regime==='junta'?`<button class="btn sm" data-a="couptrans" ${S.cap<2?'disabled':''}>Restituisci il potere · 2</button>`:''}</div>`;
 return `<div class="card span"><h3>Piazza e potere</h3><div class="row sp"><span class="note">Tensione sociale</span><b class="mono ${un>60?'ko':''}">${un}/100</b></div><div class="meter"><i style="width:${un}%;background:${un>60?'var(--bad)':un>35?'var(--warn)':'var(--accent)'}"></i></div>${S.regime==='junta'?'<p class="note ko">Regime militare in carica: ogni trimestre rischi un controcolpo.</p>':''}${prot}${coup}${S.ui.unrestMsg?`<p class="note" style="margin-top:6px">${esc(S.ui.unrestMsg)}</p>`:''}</div>`}
const _pt=partyTab;partyTab=function(){const h=_pt.apply(this,arguments);const i=h.lastIndexOf('</div>');return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
const _act=act;
act=function(a,v){
 if(a==='protest'){protest(v);render();return}
 if(a==='coupsound'){sound();render();return}
 if(a==='coupprep'){prep();render();return}
 if(a==='coupfor'){foreign(v);render();return}
 if(a==='couplaunch'){launch();render();return}
 if(a==='coupurge'){purge();render();return}
 if(a==='couptrans'){transition();render();return}
 return _act.apply(this,arguments)};
})();
