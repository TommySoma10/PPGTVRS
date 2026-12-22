/* ===== v122: il regime — l’esito dipende da come lo si esercita ===== */
(function(){
const on=()=>!!(S&&S.regime&&S.regime!=='dem'&&S.gov&&S.gov.pm===S.me);
const c01=v=>clamp(v,0,100);
function R_(){if(!S.reg)S.reg={control:c01((S.auth||50)*.45),fear:10,resist:c01(Math.max(25,(S.unrest||20)+10)),elite:c01(S.mil??55),grudge:0,done:{},q:{},use:{},stable:0,total:false,t0:Math.floor(S.t),last:[]};return S.reg}
window.regState=R_;
const eu=d=>{if(S.eu&&window.intlIn&&intlIn('eu'))S.eu.rel=c01(S.eu.rel+d)};
const us=d=>{if(S.fp)S.fp.us=c01(S.fp.us+d)};
const add=(r,o)=>{['control','fear','resist','elite','grudge'].forEach(k=>{if(o[k])r[k]=c01(r[k]+o[k])})};
/* ripetere la stessa mossa rende sempre meno */
const wear=(r,id)=>Math.pow(.7,r.use[id]||0);
const A={
 unico:{g:'s',n:'Partito unico e fine delle elezioni',c:3,d:'Controllo molto più alto; l’opposizione passa in clandestinità e l’Europa rompe.',fx(r){add(r,{control:18,resist:10,elite:4,grudge:8});S.elecT=S.t+400;eu(-25);us(-10);M().prem+=60;satG({stu:-5,cet:-4,gio:-4})}},
 polizia:{g:'s',n:'Polizia politica',c:2,d:'Molta paura e più controllo. Costa, e anche l’apparato comincia a temerla.',fx(r){add(r,{control:14,fear:22,resist:-6,elite:-6,grudge:6});M().cost+=.6;eu(-10)}},
 censura:{g:'s',n:'Censura su stampa e rete',c:2,d:'Il malcontento si vede meno; l’economia perde idee e investimenti.',fx(r){add(r,{control:14,resist:-8,fear:5,grudge:3});M().gpot-=.15;satG({stu:-4,gio:-4,cet:-2});eu(-8)}},
 scuola:{g:'s',n:'Scuola e organizzazioni di partito',c:2,d:'Lento ma duraturo: il controllo cresce ogni trimestre.',fx(r){add(r,{control:6});M().cost+=.3;satG({dip:-3,stu:-3,pen:1})}},
 arresti:{g:'r',n:'Arresti degli oppositori',c:1,d:'Spegne le proteste adesso, lascia rancore che torna più tardi.',fx(r){const w=wear(r,'arresti');add(r,{fear:10*w,resist:-12*w,grudge:9,control:2});M().prem+=20;eu(-5);us(-4)}},
 propaganda:{g:'r',n:'Grande campagna di propaganda',c:1,d:'Consenso in più, ma ogni volta convince meno.',fx(r){const w=wear(r,'propaganda');satAll(4*w);add(r,{control:4*w,resist:-4*w});M().cost+=.2}},
 pane:{g:'r',n:'Sussidi, case e prezzi calmierati',c:1,d:'Compra consenso vero, a spese dei conti.',fx(r){satG({lav:5,pre:5,pen:4,rur:3});add(r,{resist:-7,grudge:-2});M().cost+=.8}},
 nemico:{g:'r',n:'Indica un nemico esterno',c:1,d:'Compatta il Paese per un po’ e isola dal mondo.',fx(r){const w=wear(r,'nemico');satAll(4*w);add(r,{resist:-8*w,elite:4*w});us(-12);M().prem+=30;E().dem-=.3}},
 apparato:{g:'r',n:'Privilegi a militari e apparato',c:1,d:'Più fedeltà dei vertici, più corruzione e rancore.',fx(r){add(r,{elite:10*wear(r,'apparato'),resist:3,grudge:2});S.mil=c01((S.mil??60)+6);M().cost+=.4}},
 amnistia:{g:'o',n:'Amnistia per i detenuti politici',c:1,d:'Scioglie il rancore e riduce la paura: il controllo cala.',fx(r){add(r,{grudge:-15,resist:-6,fear:-12,control:-6});eu(8);M().prem-=15}},
 allenta:{g:'o',n:'Allenta il controllo',c:1,d:'Se la paura è alta, la gente ne approfitta; se è bassa, si calma.',fx(r){add(r,{control:-10,resist:r.fear>30?9:-9,fear:-8});eu(10);M().prem-=20;M().gpot+=.05}},
 transizione:{g:'o',n:'Restituisci il potere agli elettori',c:2,d:'Finisce il regime: elezioni entro un anno. Puoi ancora vincerle.',fx(r){S.regime='dem';S.auth=Math.round((S.auth||0)*.35);S.elecT=S.t+4;S.intlSusp=false;S.authCap=0;S.authMag=0;M().prem=Math.max(0,M().prem-120);eu(25);us(15);satG({cet:6,stu:6,gio:5});ch(S.me,.3);S.reg=null;logm('Il regime si chiude: elezioni libere entro un anno.')}}
};
window.REGACT=A;
const level=r=>r.total?'Stato totalitario':(r.done.unico&&r.done.polizia&&r.done.censura&&r.control>=70)?'Regime totalitario':r.done.polizia?'Regime di polizia':S.regime==='junta'?'Giunta militare':'Regime autoritario';
function doit(id){
 const a=A[id];if(!a||!on())return;const r=R_();
 if(a.g==='s'&&r.done[id])return;
 if(r.q[id]===Math.floor(S.t)){r.msg='Questa mossa è già stata fatta in questo trimestre.';return}
 if(S.cap<a.c){r.msg='Serve '+a.c+' di capitale politico.';return}
 S.cap-=a.c;a.fx(r);if(!S.reg){openModal({kind:'msg',kick:'Fine del regime',t:'Si torna al voto',tx:'Restituisci il potere: le elezioni si terranno entro un anno.'});return}
 r.q[id]=Math.floor(S.t);r.use[id]=(r.use[id]||0)+1;if(a.g==='s')r.done[id]=1;
 r.msg=a.n+': fatto.';logm(a.n+'.');econDerived()}
function end(why){S.over={why};S.screen='over';S.modal=null}
function tick(){
 const r=R_(),e=E(),ap=approval();
 const hard=Math.max(0,e.u-9)*.5+Math.max(0,e.i-6)*.4+Math.max(0,-e.g)*1.2;
 r.control=c01(r.control-1.6+(r.done.polizia?.6:0)+(r.done.censura?.5:0)+(r.done.scuola?1.4:0)+(r.done.unico?.5:0));
 r.fear=c01(r.fear*.85+(r.done.polizia?4:0));
 r.grudge=c01(r.grudge*.97);
 r.resist=c01(r.resist+.22*Math.max(0,55-ap)+hard+r.grudge*.09-r.control*.045-r.fear*.05-(ap>55?2:0));
 r.elite=c01(r.elite+(55-r.elite)*.04-hard*.5-(r.done.polizia?.7:0)-(M().prem>250?1.5:0));
 r.use=Object.fromEntries(Object.entries(r.use).map(([k,v])=>[k,Math.max(0,v-.25)]));
 S.unrest=c01(r.resist);
 /* rivolta */
 if(r.resist>72&&RNG()<(r.resist-68)/55){
  if(r.elite>55&&r.control>55){add(r,{resist:-28,fear:18,grudge:20,elite:-12});M().prem+=80;eu(-15);us(-10);
   openModal({kind:'msg',kick:'Il regime',t:'Rivolta repressa',tx:'L’apparato resta dalla tua parte e la rivolta viene schiacciata. Il rancore è enorme e una parte dei vertici comincia a dubitare.'})}
  else return end('La piazza si solleva e l’apparato non ti difende. Il regime cade'+(r.done.polizia?': gli archivi della polizia politica diventano le prove del processo contro di te.':' e vieni messo sotto accusa.'))}
 /* congiura di palazzo */
 if(r.elite<28&&RNG()<(32-r.elite)/70)return end('I tuoi stessi uomini ti abbandonano. Una congiura di palazzo ti destituisce e apre le trattative per tornare alla democrazia.');
 /* avvisi */
 if(r.resist>60)r.msg='Attenzione: la resistenza è alta. Sopra 72 può scoppiare la rivolta.';else if(r.elite<38)r.msg='Attenzione: i vertici sono inquieti. Sotto 28 rischi una congiura.';
 /* consolidamento */
 r.stable=(r.control>=75&&r.resist<30&&r.done.unico&&r.done.polizia&&r.done.censura)?r.stable+1:0;
 if(!r.total&&r.stable>=6){r.total=true;M().gpot-=.3;M().prem+=60;S.authCap=(S.authCap||0)+1;
  openModal({kind:'msg',kick:'Il regime',t:'Lo Stato totalitario è consolidato',tx:'Non c’è più un’opposizione visibile e decidi tutto tu. Il Paese però si chiude: chi può emigra, gli investimenti fuggono, la crescita si spegne. Nessun regime di questo tipo è al sicuro per sempre.'})}
 if(r.total){add(r,{grudge:1.5,elite:-.5})}}
const _eq=endQuarter;endQuarter=function(){const was=on();const r=_eq.apply(this,arguments);try{if(was&&on()&&S.screen!=='over'){tick();render()}}catch(x){console.log('reg',x.message)}return r};
const _act=act;act=function(a,v){if(a==='reg'){doit(v);render();return}return _act.apply(this,arguments)};
function card(){
 if(!on())return '';const r=R_();
 const bar=(n,v,bad,hint)=>`<div style="margin:8px 0"><div class="row sp"><span>${n}</span><b class="mono ${bad(v)?'ko':''}">${Math.round(v)}</b></div><div class="meter"><i style="width:${Math.round(v)}%;background:${bad(v)?'var(--bad)':'var(--accent)'}"></i></div><span class="muted" style="font-size:12.5px">${hint}</span></div>`;
 const grp=(g,t)=>`<div class="lbl" style="margin-top:10px">${t}</div><div class="opts">${Object.entries(A).filter(([,a])=>a.g===g).map(([k,a])=>{const d=g==='s'&&r.done[k],used=r.q[k]===Math.floor(S.t);return `<button class="btn ${d?'on':''}" data-a="reg" data-v="${k}" ${d||used||S.cap<a.c?'disabled':''}><b>${a.n}${d?' · attivo':' · '+a.c}</b><span>${a.d}</span></button>`}).join('')}</div>`;
 return `<div class="card span" style="margin-bottom:12px;border-color:var(--bad)"><div class="lbl">Il regime</div><h3>${level(r)}</h3>
 ${bar('Controllo sulla società',r.control,v=>v<25,'Scende da solo se non lo alimenti.')}
 ${bar('Resistenza',r.resist,v=>v>60,'Cresce con crisi, malcontento e rancore. Sopra 72: rischio di rivolta.')}
 ${bar('Fedeltà dei vertici',r.elite,v=>v<38,'Se crolla, ti rovesciano i tuoi.')}
 ${bar('Paura',r.fear,v=>v>70,'Frena le proteste finché dura.')}
 ${bar('Rancore accumulato',r.grudge,v=>v>40,'Alimenta la resistenza per molti trimestri.')}
 ${r.msg?`<p class="note wa">${esc(r.msg)}</p>`:''}${grp('s','Strutture (una volta sola)')}${grp('r','Mosse di governo')}${grp('o','Via d’uscita')}</div>`}
window.regCard=card;
const _td=todoCard;todoCard=function(){return card()+_td.apply(this,arguments)};
})();
