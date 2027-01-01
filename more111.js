/* ===== v124: forma dello Stato — ogni forma raggiungibile da qualsiasi punto ===== */
(function(){
const TERR0={DE:'fed',AT:'fed',BE:'fed',CH:'fed',US:'fed',CA:'fed',IT:'reg',ES:'reg'};
const C_=()=>{const c=S.const;if(c.mon==null)c.mon=MONARCHIE.includes(CID());if(!c.terr)c.terr=TERR0[CID()]||'uni';return c};
const _ic=initConst;initConst=function(){_ic.apply(this,arguments);C_()};
const TERR={uni:{n:'Stato unitario',cost:0,gp:0,d:'Decide il centro. Le Regioni eseguono.'},
 reg:{n:'Stato regionale',cost:.1,gp:0,d:'Regioni con competenze proprie, dentro uno Stato unico.'},
 fed:{n:'Stato federale',cost:.25,gp:.02,d:'Stati membri con poteri garantiti dalla Costituzione. Costa di più, calma le spinte autonomiste.'},
 conf:{n:'Confederazione',cost:-.2,gp:-.12,d:'Stati quasi sovrani con pochi compiti comuni. Il centro spende meno ma conta meno.'}};
const GOV={parl:{n:'Repubblica o monarchia parlamentare',s:'Parlamentare',d:'Il governo vive finché ha la fiducia del Parlamento.',inst:{head:'parl',premier:'parl',dir:false}},
 premier:{n:'Premierato',s:'Premierato',d:'Il capo del governo è eletto dai cittadini insieme al Parlamento.',inst:{head:'parl',premier:'direct',dir:false}},
 semi:{n:'Semipresidenzialismo',s:'Semipresidenziale',d:'Presidente eletto e governo responsabile davanti al Parlamento.',inst:{head:'semi',premier:'parl',dir:false}},
 pres:{n:'Presidenzialismo',s:'Presidenziale',d:'Il Presidente eletto guida il governo e non ha bisogno della fiducia.',inst:{head:'pres',premier:'parl',dir:false}},
 dir:{n:'Governo direttoriale',s:'Direttoriale',d:'Un collegio di sette membri dei quattro partiti maggiori, senza sfiducia.',inst:{head:'parl',premier:'parl',dir:true}}};
const govNow=()=>{const c=S.const,h=(c.pend&&c.pend.head)||c.head,p=(c.pend&&c.pend.premier)||c.premier;return h==='pres'?'pres':h==='semi'?'semi':p==='direct'?'premier':c.dir?'dir':'parl'};
const capoTx=()=>{const c=C_();if(S.regime&&S.regime!=='dem'&&c.tipo)return TIPI[c.tipo].capo;const g=govNow();return g==='pres'||g==='semi'?'Presidente eletto dai cittadini':c.mon?'Monarchia':g==='dir'?'Collegio direttoriale':CID()==='AD'?'Coprincipato: il vescovo di Urgell e il Presidente francese':['IS','IE','FI','AT','PT','PL','RO'].includes(CID())||CID()==='CZ'&&YR0()>=2013?'Repubblica con Presidente eletto dai cittadini':'Repubblica con Presidente eletto dal Parlamento'};
/* --- le riforme --- */
function law(key){const [a,v]=key.split(':');const c=C_();
 const L={id:'C:f:'+key,ct:true,cap:2,pos:{},party:{},g:{},inst:{},fund:true};
 const each=f=>S.plist.forEach(p=>{if(!S.P[p].np&&!S.P[p].fixed)L.party[p]=clamp(f(S.P[p].pos,p),-6,6)});
 const sh=computeShares().nat;
 if(a==='mon'){const on=v==='1';L.name=on?'Restaurazione della monarchia':'Proclamazione della Repubblica';
  L.d=on?'Il Capo dello Stato torna a essere un sovrano ereditario, senza poteri di governo. La forma di governo diventa parlamentare.':'La monarchia finisce. Il Capo dello Stato è un Presidente eletto dal Parlamento.';
  L.pos={s:on?6:-5,v:on?2:-1};L.g=on?{pen:3,rur:3,gio:-5,stu:-5}:{gio:4,stu:4,pen:-4,rur:-3};
  each(p=>on?(p[1]>=4?2:-3):(p[1]<=-2?3:p[1]>=4?-3:-1));L.inst=on?{mon:true,head:'parl',premier:'parl'}:{mon:false}}
 if(a==='gov'){const G=GOV[v];L.name='Forma di governo: '+G.s.toLowerCase();L.d=G.d+' Se cambia il modo di eleggere chi governa, si applica dalle prossime elezioni.';
  const strong=v==='pres'||v==='premier'||v==='semi';L.pos=strong?{s:3,v:4}:{s:-3,v:-3};
  each((p,id)=>strong?(sh[id]>=.18?2:sh[id]<.06?-3:-.5):v==='dir'?(sh[id]>=.08?1.5:-1):(sh[id]>=.18?-1:1.5));
  L.inst={...G.inst};if(strong&&v!=='premier'&&c.mon){L.inst.mon=false;L.name+=' (fine della monarchia)'}}
 if(a==='terr'){const T=TERR[v];L.name=T.n;L.d=T.d;const dec=v==='fed'||v==='conf';L.pos={e:v==='conf'?3:0,v:dec?-1:1};
  each((p,id)=>{const reg=/autonom|region|indipend|secess|nazionalismo (catal|basco)/i.test((S.P[id].fam||'')+' '+S.P[id].name);return reg?(dec?5:-6):v==='conf'?(p[0]>=5?1:-3):v==='uni'?(p[2]>=4?2:-1):.5});
  L.g=dec?{imp:2,rur:2}:{dip:2};L.inst={terr:v}}
 if(a==='dd'){const on=v==='1';L.name=on?'Democrazia diretta: referendum e iniziative popolari':'Fine della democrazia diretta';
  L.d=on?'Le leggi contestate vanno al voto popolare e i cittadini possono proporne di nuove.':'Le leggi tornano a passare solo dal Parlamento.';
  L.pos={s:-2,v:on?2:-2};each((p,id)=>on?(sh[id]<.15?2:-1.5):(sh[id]>=.15?1.5:-2));L.g=on?{lav:2,gio:2,rur:1}:{lav:-2,gio:-2};L.inst={dd:on}}
 return L}
const _cl=constLaw;constLaw=function(k){return k.startsWith('f:')?law(k.slice(2)):_cl.apply(this,arguments)};
const _cr=cReforms;cReforms=function(){
 const L=_cr.apply(this,arguments).filter(x=>!/^C:(premier=|head=|back=)/.test(x));const c=C_(),g=govNow(),P=c.pend||{};const out=[];
 const busy=P.head!=null||P.premier!=null;
 if(!busy)Object.keys(GOV).filter(k=>k!==g&&!(k==='premier'&&S.costit&&S.costit['C:premier=direct'])).forEach(k=>out.push('C:f:gov:'+k));
 out.push('C:f:mon:'+(c.mon?0:1));
 Object.keys(TERR).filter(k=>k!==c.terr).forEach(k=>out.push('C:f:terr:'+k));
 out.push('C:f:dd:'+(c.dd?0:1));
 return [...out,...L]};
const _ai=applyInst;applyInst=function(inst){
 const c=C_(),o={mon:c.mon,terr:c.terr,dir:!!c.dir};
 _ai.apply(this,arguments);
 if('head' in inst&&inst.head==='semi'){c.dir=false}
 if(inst.terr&&inst.terr!==o.terr){const A=TERR[o.terr],B=TERR[inst.terr];M().cost+=B.cost-A.cost;M().gpot+=B.gp-A.gp;
  const rank={uni:0,reg:1,fed:2,conf:3};S.unrest=clamp((S.unrest||0)+(rank[inst.terr]>rank[o.terr]?-6:8),0,100);
  logm('Lo Stato cambia assetto territoriale: '+B.n.toLowerCase()+'.')}
 if(inst.mon!=null&&inst.mon!==o.mon){setHead(inst.mon)}
 if(inst.dir&&!o.dir&&S.gov){S.chF=null;logm('Il governo diventa un collegio direttoriale.')}
 if(inst.head&&inst.head!=='parl'||inst.premier==='direct')c.dir=false};
/* capo dello Stato dopo il cambio */
function setHead(mon){
 if(mon){if(S.pres){S.pres={name:'Il nuovo sovrano',pos:[0,3,0],until:99999,elected:false}}S.semi=null;S.semiT=null;logm('Torna la monarchia: il nuovo sovrano presta giuramento.')}
 else{if(CO().bicam){S.pres={name:(S.pres&&S.pres.name!=='Il nuovo sovrano'?S.pres.name:'Il Presidente provvisorio'),pos:[0,-1,-4],until:S.t+2,elected:false}}logm('La monarchia è finita: nasce la Repubblica.')}
 if(S.modal&&S.modal.kind==='presStart')S.modal=null}
const _sp=startPresElection;startPresElection=function(){if(S.const&&S.const.mon){if(S.pres)S.pres.until=99999;return}return _sp.apply(this,arguments)};
const _hos=window.hosU;window.hosU=()=>{const c=S&&S.const;if(!c||c.mon==null)return _hos();const was=MONARCHIE.includes(CID());return c.mon?'Il Re':was?'Il Presidente della Repubblica':_hos()};
const _ph=pipeHead;pipeHead=function(){return S.const&&S.const.mon&&!MONARCHIE.includes(CID())?'Re':_ph.apply(this,arguments)};
const _qc=quirinaleCard;quirinaleCard=function(){const c=S&&S.const;if(!c)return _qc.apply(this,arguments);C_();const was=MONARCHIE.includes(CID());
 if(c.mon!==was||(c.tipo&&S.regime!=='dem'))return `<div class="card"><h3>Capo dello Stato</h3><b>${esc(capoTx())}</b><p class="note" style="margin-top:6px">${c.mon?'Il sovrano firma le leggi e rappresenta lo Stato.':'La Repubblica ha sostituito la monarchia.'}</p></div>`;
 return _qc.apply(this,arguments)};
/* riepilogo nella scheda Costituzione */
function summary(){const c=C_(),r=S.regime&&S.regime!=='dem';
 const row=(a,b)=>`<div class="row sp" style="margin:4px 0"><span class="muted">${a}</span><b style="text-align:right">${esc(b)}</b></div>`;
 return `<div class="card span" style="margin-bottom:12px"><h3>Forma dello Stato</h3>${row('Capo dello Stato',capoTx())}${row('Governo',r?'Regime senza fiducia parlamentare':GOV[govNow()].s+(c.pend&&(c.pend.head||c.pend.premier)?' (dalle prossime elezioni)':''))}${row('Territorio',TERR[c.terr].n)}${row('Democrazia diretta',c.dd?'Sì':'No')}${row('Regime',r?(c.tipo?TIPI[c.tipo].n:S.regime==='junta'?'Giunta militare':'Autoritario'):'Democrazia')}<p class="note" style="margin-top:8px">Le forme democratiche si cambiano con le riforme qui sotto. Quelle non democratiche si scelgono dalla scheda Oggi, dopo aver preso poteri straordinari o con un colpo di Stato.</p></div>`}
const _ct=constTab;constTab=function(){return summary()+_ct.apply(this,arguments)};
/* --- tipi di regime --- */
const TIPI={
 junta:{n:'Giunta militare',capo:'Presidente della giunta',d:'Comandano i militari: ordine duro, vertici fedeli finché pagati.',go:{control:10,elite:15,resist:4},q:{control:.5,elite:.6},cost:.5,gp:-.1},
 socialista:{n:'Partito unico socialista',capo:'Segretario del partito',d:'Il partito guida l’economia: consenso tra i lavoratori, crescita più lenta.',go:{control:12,elite:4},q:{control:.8},cost:1,gp:-.35,g:{lav:8,pre:6,imp:-12,cet:-6}},
 nazionale:{n:'Partito unico nazionalista',capo:'Capo della nazione',d:'Mobilitazione, nemici esterni e isolamento.',go:{control:10,fear:8,resist:-6},q:{control:.6,grudge:.5},cost:.6,gp:-.2,g:{rur:5,pen:4,stu:-6,gio:-4}},
 assoluta:{n:'Monarchia assoluta',capo:'Sovrano assoluto',d:'Il potere passa per la corte e le grandi famiglie.',go:{elite:12,resist:8},q:{elite:.4,resist:.6},cost:.3,gp:-.15,g:{pen:3,rur:4,gio:-6,cet:-5},mon:true},
 teocrazia:{n:'Teocrazia',capo:'Guida religiosa',d:'La legge segue la religione: coesione forte e rotture profonde nella società.',go:{control:14,resist:8,fear:6},q:{control:.7,grudge:.6},cost:.4,gp:-.3,g:{pen:4,rur:5,gio:-10,stu:-10,cet:-6}},
 tecnocrazia:{n:'Tecnocrazia autoritaria',capo:'Presidente del direttorio tecnico',d:'Governano gli esperti: conti in ordine, consenso freddo.',go:{control:6,elite:6},q:{},cost:-.6,gp:.15,g:{imp:5,cet:2,lav:-8,pen:-5}}};
window.TIPI_REGIME=TIPI;
const regOn=()=>!!(S&&S.regime&&S.regime!=='dem'&&S.gov&&S.gov.pm===S.me&&window.regState);
function choose(id){const T=TIPI[id];const c=C_();if(!T||!regOn()||c.tipo===id)return;
 if(S.cap<3){regState().msg='Serve 3 di capitale politico.';return}
 S.cap-=3;const r=regState();const old=c.tipo&&TIPI[c.tipo];if(old){M().cost-=old.cost;M().gpot-=old.gp;r.resist=clamp(r.resist+10,0,100);r.elite=clamp(r.elite-12,0,100)}
 else c.monPrima=c.mon;
 Object.entries(T.go).forEach(([k,v])=>r[k]=clamp(r[k]+v,0,100));M().cost+=T.cost;M().gpot+=T.gp;if(T.g)satG(T.g);
 const m=T.mon?true:(old&&old.mon?!!c.monPrima:c.mon);if(m!==c.mon){c.mon=m;setHead(m)}
 c.tipo=id;S.regime=id==='junta'?'junta':'autoritario';logm('Il regime prende forma: '+T.n.toLowerCase()+'.');r.msg=T.n+': fatto.';econDerived()}
const _act=act;act=function(a,v){if(a==='regtipo'){choose(v);render();return}return _act.apply(this,arguments)};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);
 try{if(S.const&&S.const.tipo){if(regOn()){const x=regState();Object.entries(TIPI[S.const.tipo].q).forEach(([k,v])=>x[k]=clamp(x[k]+v,0,100))}
   else if(S.regime==='dem'){const T=TIPI[S.const.tipo];M().cost-=T.cost;M().gpot-=T.gp;S.const.tipo=null;logm('Con la fine del regime cadono le sue istituzioni.')}}}catch(e){console.log('forma',e.message)}
 return r};
const _rc=window.regCard;
const _td=todoCard;todoCard=function(){const h=_td.apply(this,arguments);if(!regOn())return h;const c=C_();
 return h+`<div class="card span" style="margin-bottom:12px"><h3>Forma del regime</h3><p class="note">Scegli che Stato costruire. Cambiare dopo la prima scelta costa fedeltà e ordine.</p><div class="opts">${Object.entries(TIPI).map(([k,t])=>`<button class="btn ${c.tipo===k?'on':''}" data-a="regtipo" data-v="${k}" ${c.tipo===k||S.cap<3?'disabled':''}><b>${t.n} · 3</b><span>${t.d}</span></button>`).join('')}</div></div>`};
/* campagna per il referendum di uscita */
const _a2=act;act=function(a,v){if(a==='exitpush'){const p=S.intlPend;if(p&&p.kind==='exit'&&S.cap>=1&&p.pt!==Math.floor(S.t)){S.cap--;p.pt=Math.floor(S.t);p.push=(p.push||0)+.025;p.est=Math.min(.95,(p.est||.5)+.025);logm('Campagna per l’uscita in vista del referendum.')}render();return}return _a2.apply(this,arguments)};
const _td2=todoCard;todoCard=function(){const h=_td2.apply(this,arguments),p=S.intlPend;if(!p||p.kind!=='exit'||p.est==null||!S.gov||S.gov.pm!==S.me)return h;const y=Math.round(p.est*100);
 return `<div class="card span" style="margin-bottom:12px"><h3>Referendum di uscita</h3><div class="row sp"><span>Sì stimato ${y}%</span><span class="muted">serve più del 50%</span></div><div class="meter"><i style="width:${y}%"></i></div><button class="btn sm" data-a="exitpush" ${S.cap<1||p.pt===Math.floor(S.t)?'disabled':''} style="margin-top:8px">Campagna per l’uscita · 1</button><p class="note">Una volta a trimestre, fino al voto.</p></div>`+h};
window.formaState=()=>({capo:capoTx(),gov:govNow(),terr:C_().terr,mon:C_().mon,dd:!!C_().dd,tipo:C_().tipo||null});
})();
