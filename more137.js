/* ===== v147: chi guida il governo — la scelta del premier, con le regole di ogni Paese ===== */
(function(){
const E_=s=>esc(s),low=()=>CO().pmTitle.toLowerCase(),pct_=x=>Math.round(x*100)+'%',R3=(p,v)=>{if(S.P[p])S.rel[p]=(S.rel[p]||0)+v},U=v=>{S.unity=clamp(S.unity+v,0,100)};
/* t: come si diventa premier lì · ind: può essere un esterno · conv: quanto pesa scavalcare il leader · ai: quanto spesso i partiti dell'IA scelgono un altro nome · rot: staffetta */
const RU={
IT:{t:'Il nome lo propone la maggioranza, ma l’incarico lo dà il Presidente della Repubblica. Non serve essere leader di partito, né parlamentari.',ind:1,conv:1,ai:.2,rot:1},
DE:{t:'Il Bundestag elegge il cancelliere a maggioranza assoluta. Per prassi è il candidato indicato prima del voto: cambiare nome dopo le urne si paga. Un esterno non è mai stato scelto.',ind:0,conv:3,ai:.06},
ES:{t:'Il Re propone un candidato e il Congreso lo vota. Può essere un altro esponente del partito, non un tecnico: non è mai successo.',ind:0,conv:3,ai:.05},
UK:{t:'Il premier è chi ha la fiducia dei Comuni, per consuetudine il leader del partito più forte e sempre un parlamentare.',ind:0,conv:5,ai:.02},
GR:{t:'Il mandato va al leader del primo partito. Il partito può però indicare un altro nome, e nelle crisi la Grecia ha avuto anche premier tecnici.',ind:1,conv:3,ai:.05},
PT:{t:'Il Presidente nomina il premier guardando ai risultati del voto e sentiti i partiti.',ind:0,conv:3,ai:.05},
FR:{t:'Lo nomina il Presidente. Se il Presidente è dei tuoi la scelta è libera, anche fuori dal Parlamento; in coabitazione conta chi ha la maggioranza in Assemblea.',ind:1,conv:0,ai:.3},
NL:{t:'La guida va di solito al primo partito, che può indicare chiunque: nel 2024 la coalizione scelse un alto funzionario senza partito.',ind:1,conv:1,ai:.18},
PL:{t:'Il Presidente nomina, il Sejm dà la fiducia. È frequente che il leader resti a guidare il partito e a palazzo vada un altro.',ind:0,conv:0,ai:.35},
AT:{t:'Il Presidente federale nomina il cancelliere: quasi sempre il leader del partito più forte.',ind:0,conv:3,ai:.06},
SE:{t:'Lo propone il Presidente del Parlamento: passa se la maggioranza assoluta non vota contro. Di regola è un leader di partito.',ind:0,conv:3,ai:.03},
BE:{t:'Il Re incarica un formatore. Il premier nasce dall’accordo tra i partiti e può venire anche da uno dei più piccoli.',ind:0,conv:0,ai:.25},
IE:{t:'Lo elegge il Dáil tra i suoi membri. Gli alleati possono accordarsi su una staffetta a metà mandato.',ind:0,conv:3,ai:.03,rot:1},
CA:{t:'Per consuetudine è il leader del partito che ha la fiducia dei Comuni.',ind:0,conv:5,ai:.02},
JP:{t:'Lo elegge la Dieta tra i suoi membri: di regola è il presidente del partito di maggioranza.',ind:0,conv:4,ai:.03},
LU:{t:'Il Granduca incarica un formatore, di solito il leader del primo partito. Nel 2013 però governarono insieme il secondo, il terzo e il quarto.',ind:0,conv:2,ai:.05},
BR:{t:'Il Presidente è eletto dai cittadini e nomina i ministri da solo. Non gli serve la fiducia, gli servono i voti.',ind:0,conv:0,ai:0},
KR:{t:'Il Presidente è eletto dai cittadini. Il primo ministro lo sceglie lui, e l’Assemblea deve dire di sì.',ind:0,conv:0,ai:0},
AR:{t:'Il Presidente è eletto dai cittadini. Il capo di gabinetto lo nomina lui.',ind:0,conv:0,ai:0},
AU:{t:'Il Governatore generale chiama chi ha la maggioranza alla Camera dei rappresentanti: quasi sempre il capo del partito che ha vinto i collegi.',ind:0,conv:2,ai:.05},
NZ:{t:'Non c’è una scadenza: le trattative possono durare settimane, e intanto il governo uscente resta per l’ordinario.',ind:0,conv:4,ai:.05},
AL:{t:'Il Presidente nomina chi gli indica il partito con più seggi; l’Assemblea vota la fiducia.',ind:0,conv:3,ai:.06},
SM:{t:'I Capitani Reggenti danno l’incarico di formare la maggioranza. Non c’è un capo del governo: il segretario agli Esteri è il primo tra pari.',ind:0,conv:2,ai:.05},
IS:{t:'Il Presidente dà il mandato a chi può mettere insieme una maggioranza nell’Althing: non sempre è il primo partito.',ind:0,conv:2,ai:.12},
AD:{t:'Lo elegge il Consiglio Generale: servono 15 voti su 28. Nessuno può fare più di due mandati pieni di fila.',ind:0,conv:3,ai:.06},
MT:{t:'Il Presidente nomina il deputato che ha la fiducia della maggioranza: è sempre il leader del partito che ha vinto.',ind:0,conv:5,ai:.02},
RO:{t:'Lo incarica il Presidente della Romania dopo aver sentito i partiti: se nessuno ha la maggioranza può essere anche una persona senza tessera, come il premier di oggi.',ind:1,conv:1,ai:.25,rot:1},
CZ:{t:'Lo nomina il Presidente della Repubblica: di regola è il leader del primo partito che ha i voti per la fiducia.',ind:0,conv:1,ai:.12},
NO:{t:'Il Re incarica chi può formare un governo: di regola il leader del partito più forte dello schieramento. Basta che lo Storting non sia contro.',ind:0,conv:3,ai:.04},
DK:{t:'Lo indica la maggioranza dopo le consultazioni: basta che il Folketing non sia contro.',ind:0,conv:2,ai:.05},
FI:{t:'Lo elegge il Parlamento, di solito è il leader del primo partito. Può passare a un altro esponente.',ind:0,conv:2,ai:.1}};
const GEN={t:'Il nome nasce dall’accordo tra i partiti della maggioranza.',ind:0,conv:2,ai:.08};
const rule=()=>RU[CID()]||GEN;
const why=()=>{const c=CO();if(!S||!S.P)return 'x';if(c.city)return 'Il sindaco è eletto direttamente dai cittadini.';if(S.const&&S.const.head==='pres')return 'Qui il capo del governo è il Presidente, eletto dai cittadini: non lo scelgono i partiti dopo il voto.';if(S.const&&S.const.premier==='direct')return 'Il premier è eletto direttamente: il nome lo hanno già scelto gli elettori.';
 if(window.collegial110&&collegial110())return 'Il governo è collegiale: sette membri alla pari eletti dal Parlamento, con la presidenza che ruota ogni anno.';if(S.regime&&S.regime!=='dem')return 'In questo regime la guida del governo non si contende.';return ''};
const ok=()=>!!(S&&S.P&&!S.preview&&!S.over&&!S.hot&&!S.min125&&!S.dopo125&&!(S.car&&S.car.phase==='loc')&&!why());
const pmMe=()=>!!(S.gov&&S.gov.pm===S.me);
/* il nome di chi guida il governo in questo momento */
let PEND=null;
window.PMN=()=>{const g=S.gov;return g?(g.pmn&&g.pmn.n)||(S.P[g.pm]&&S.P[g.pm].leader)||'':''};
/* ---------- i candidati ---------- */
const TRV={pru:4,tec:4,leal:2,pri:2,pia:-2,amb:-3,omb:-3};
function cands(){const F=S.form||S,k=F.c137;if(k&&k.t===S.t&&k.L.every(x=>x.t!=='own'||x.n!==me().leader))return k.L;
 const L=[],has=n=>n===me().leader||L.some(x=>x.n===n),add=(n,o)=>{if(n&&!has(n))L.push({t:'own',n,...o})};
 const bn=(window.BENCH137?BENCH137.free(S.me):[]).slice(0,3),P=(window.PPL124?PPL124.list():[]).slice().sort((a,b)=>(b.sk*8+b.b*.4+b.st*.3-b.plot*.4)-(a.sk*8+a.b*.4+a.st*.3-a.plot*.4));
 bn.forEach((n,i)=>{const p=P.find(x=>x.n===n);add(n,p?{sk:p.sk,tr:p.tr,b:p.b}:{sk:3+Math.floor(RNG()*2)+(i?0:RNG()<.4?1:0),tr:['pru','amb','tec','pri','leal'][Math.floor(RNG()*5)],b:45+Math.round(RNG()*20)})});
 if(!L.length)P.slice(0,3).forEach(p=>add(p.n,{sk:p.sk,tr:p.tr,b:p.b}));
 if(rule().ind)L.push({t:'ind',n:(window.BENCH137&&BENCH137.free('IND')[0])||newName(),sk:4+(RNG()<.35?1:0),b:50,job:['economista','giurista','alto funzionario dello Stato','ex banchiere centrale'][Math.floor(RNG()*4)]});
 F.c137={t:S.t,L};return L}
const cv=(x,i)=>x.t+':'+i;
function opts(cab){const L=[{v:'io',n:me().leader,h:'Tu, leader del partito',x:'Decidi e rispondi di tutto: meriti e colpe sono tuoi per intero.'}];const cn=rule().conv;
 cands().forEach((x,i)=>{if(x.t==='own')L.push({v:cv(x,i),n:x.n,h:'Del tuo partito · capacità '+x.sk+' su 5'+(window.PPL124&&PPL124.TR[x.tr]?' · '+PPL124.TR[x.tr][0].toLowerCase():''),x:'Chiunque scelga dei tuoi, tu resti leader e guidi la maggioranza. Colpe e meriti ti toccano un terzo in meno, ma chi governa cresce e può volere il tuo posto.'+(cn>=3?' Qui la consuetudine vuole il leader: il partito mormora.':'')});
  else L.push({v:cv(x,i),n:x.n,h:'Esterno, '+x.job+' · capacità '+x.sk+' su 5',x:'Rassicura alleati e mercati e ti ripara per metà. Il partito si sente messo da parte, e se il gradimento crolla se ne va.'})});
 cab.filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0)).slice(0,2).forEach(p=>L.push({v:'ally:'+p,n:S.P[p].leader,h:pn(p)+' · leader alleato',x:'Cedi la guida: '+pn(p)+' diventa il primo alleato a volerti bene, tu hai un ministero in più ma non decidi l’agenda. Il tuo partito la prende male.'}));
 if(rule().rot)cab.filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0)).slice(0,1).forEach(p=>L.push({v:'rot:'+p,n:'Staffetta con '+S.P[p].leader,h:'Prima tu, poi '+pn(p),x:'Governi la prima metà della legislatura, poi cedi il posto. L’alleato ci sta volentieri; romperla a metà strada costa caro.'}));
 return L}
/* prima dell'accordo il nome sposta le trattative */
const _fw=formW;formW=function(p){const r=_fw.apply(this,arguments);try{const v=S.form&&S.form.pm137;if(v&&r&&typeof r.w==='number'&&r.w>=0){const [t,x]=v.split(':');let d=0;if(t==='ally')d=x===p?22:-3;else if(t==='rot')d=x===p?14:0;else if(t==='ind')d=8;else if(t==='own')d=TRV[(cands()[+x]||{}).tr]||0;r.w=clamp(r.w+d,0,100)}}catch(e){}return r};
/* ---------- il governo nasce ---------- */
function person(x){if(!window.PPL124||x.t!=='own')return null;let p=PPL124.by(x.n);if(!p){p=PPL124.add(x.n,{sk:x.sk,tr:x.tr});p.b=x.b;PPL124.list().push(p)}return p}
function go(v,cab,sup,off,mid){const [t,a]=String(v).split(':'),cn=rule().conv,F=S.form;if(F)F.ok137=1;const x=t==='own'||t==='ind'?cands()[+a]:null;
 if(t==='ally'&&S.P[a]){const n=S.P[a].leader;PEND=null;delete S._prom;S.extraMin=1;_fg(a,[S.me,...cab.filter(p=>p!==a)],sup||[]);R3(a,20);U(-6);ch(S.me,-.1);if(S.gov.psat[S.me]!=null)S.gov.psat[S.me]=clamp(S.gov.psat[S.me]+8,0,100);
  if(S.modal&&S.modal.kick==='Giuramento')S.modal.tx='Hai lasciato la guida a '+n+' per far nascere questo governo. '+S.modal.tx;logm('Cedi la guida del governo a '+n+' ('+pn(a)+').');return}
 PEND=x?{n:x.n,t:x.t,p:S.me,sk:x.sk,since:S.t}:null;
 if(mid){S.gov.pmn=PEND;PEND=null;return after(x,t,cn)}
 _fg(S.me,cab,sup||[],off);PEND=null;
 if(t==='rot'&&S.P[a]&&S.gov.psat[a]!=null){S.gov.rot={p:a,t:S.t+Math.max(4,Math.round((S.elecT-S.t)/2))};S.gov.psat[a]=clamp(S.gov.psat[a]+14,0,100);logm('Accordo di staffetta: a metà legislatura '+S.P[a].leader+' guiderà il governo.')}
 after(x,t,cn);
 if(x&&S.modal&&S.modal.kick==='Giuramento')S.modal.tx=S.modal.tx.replace('Hai giurato come '+low()+'. ',x.n+' giura come '+low()+'. Tu resti alla guida del partito e della maggioranza. ')}
function after(x,t,cn){if(!x)return;
 if(t==='own'){const p=person(x);U((x.b>=55?2:-1)-cn*.8);if(p){p.st=clamp(p.st+12,0,100);p.b=clamp(p.b+10,0,100);p.plot=clamp(p.plot-15,0,100)}if(cn>=3)ch(S.me,-.1)}
 else{U(-5);govPartners().forEach(p=>{if(S.gov.psat[p]!=null&&p!==S.me)S.gov.psat[p]=clamp(S.gov.psat[p]+6,0,100)});M().prem-=10}
 logm(x.n+' guida il governo come '+low()+'. '+me().leader+' resta alla guida di '+me().name+'.')}
const _fg=formGov;formGov=function(pm,cab,sup,off){
 if(pm===S.me&&S.form&&!S.form.ok137&&ok()){const F=S.form;if(F.pm137&&(!/^(ally|rot):/.test(F.pm137)||cab.includes(F.pm137.split(':')[1])))return go(F.pm137,cab,sup,off);
  S.modal={kind:'pm137',st:'new',cab:[...cab],sup:[...(sup||[])],off:off||{}};return}
 if(pm!==S.me&&pm!=='TEC'&&!PEND&&ok()&&S.P[pm]&&!S.P[pm].np&&RNG()<rule().ai*(S.P[pm].sty==='pop'||S.P[pm].sty==='aggr'?1.3:.8)){const n=S.form&&S.form.alt137||genName(pm);PEND={n,t:'own',p:pm,sk:2+Math.floor(RNG()*4),since:S.t}}
 const r=_fg.apply(this,arguments);
 if(PEND&&PEND.p===pm&&pm!==S.me&&S.modal&&S.modal.kick==='Giuramento')S.modal.tx+=' '+S.P[pm].leader+' resta alla guida di '+pn(pm)+' e lascia il governo a '+PEND.n+'.';
 PEND=null;return r};
/* chi non è a palazzo prende meno meriti e meno colpe */
const _ch=ch;ch=function(p,v){const g=S&&S.gov;if(p===S.me&&g&&g.pm===S.me&&g.pmn&&(S.screen==='gov'))v*=g.pmn.t==='ind'?.5:.67;return _ch(p,v)};
/* ---------- nel tempo ---------- */
function tick(){const g=S.gov;if(!g||!ok()||S.screen!=='gov'&&S.screen!=='ai')return;
 if(g.rot&&pmMe()){if(!govPartners().includes(g.rot.p))delete g.rot;else if(S.t>=g.rot.t){openModal({kind:'rot137',p:g.rot.p});return}}
 const m=g.pmn;if(!m)return;satAll((m.sk-3)*(m.p===S.me?.3:.2));
 if(!pmMe())return;
 if(m.t==='own'){const p=window.PPL124&&PPL124.by(m.n);if(!p){if(window.PPL124){g.pmn=null;logm(m.n+' lascia il partito e la guida del governo: torni tu a palazzo.')}return}
  p.st=clamp(p.st+(approval()>=50?2:.8),0,100);if(p.b<50||p.tr==='amb')p.plot=clamp(p.plot+(p.b<50?3:1.5),0,100);else U(.3)}
 else if(approval()<36&&RNG()<.18){logm(m.n+' si dimette da '+low()+': «Non ci sono più le condizioni».');g.pmn=null;openModal({kind:'pm137',st:'dim',old:m.n,cab:[...g.cab],sup:[...g.sup]})}}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{tick()}catch(e){console.log('137',e.message)}return r};
const cool=()=>Math.max(0,(S.ch137==null?-99:S.ch137)+6-S.t);
function swap(v){const g=S.gov,cur=g.pmn;if(v==='io'&&!cur)return;const cab=[...g.cab],sup=[...g.sup],[t,a]=v.split(':'),x=t==='own'||t==='ind'?cands()[+a]:null;if(x&&cur&&x.n===cur.n)return;
 S.ch137=S.t;const old=PMN();
 GROUPS.forEach(q=>{if(S.sat[q.id]<54)S.sat[q.id]+=(54-S.sat[q.id])*.12});U(-3);
 if(cur&&cur.t==='own'){const p=window.PPL124&&PPL124.by(cur.n);if(p){p.b=clamp(p.b-22,0,100);p.plot=clamp(p.plot+18,0,100)}}
 if(t==='ally'){const k=S.screen;go(v,cab,sup,{},false);return}
 go(v,cab,sup,{},true);logm('Cambio alla guida del governo: '+PMN()+' prende il posto di '+old+'.');newsAdd('leader',{n:me().name,a:PMN(),b:old,pm:true},2);
 S.modal={kind:'msg',kick:'Passaggio di consegne',t:'Governo '+PMN(),tx:PMN()+' prende il posto di '+old+' e ottiene la fiducia della maggioranza. Gli scontenti concedono un po’ di tempo al nuovo volto; il tuo partito digerisce il cambio con fatica. Per un anno e mezzo non se ne potrà fare un altro.'}}
/* ---------- finestre e schermate ---------- */
const list=(cab,cur,a)=>`<div class="stack" style="gap:8px">${opts(cab).filter(o=>a!=='mid'||(!/^rot:/.test(o.v)&&o.n!==cur)).map((o,i,L)=>({...o,rep:L.slice(0,i).some(q=>q.x===o.x)})).map(o=>`<button class="btn" data-a="pm137" data-v="${o.v}" style="text-align:left;display:block;width:100%"><b>${E_(o.n)}</b><span style="display:block">${E_(o.h)}</span>${o.rep?'':`<span style="display:block;margin-top:3px">${E_(o.x)}</span>`}</button>`).join('')}</div>`;
function win(m){const T=E_(CO().pmTitle);
 if(m.kind==='rot137')return `<div class="kick">Staffetta</div><h2>È il turno di ${E_(S.P[m.p].leader)}</h2><p class="lead" style="margin:10px 0 14px">L’accordo diceva: prima metà della legislatura a te, seconda a ${E_(pn(m.p))}. Il giorno è arrivato.</p><div class="stack" style="gap:8px"><button class="btn pri" data-a="pm137" data-v="rispetta"><b>Rispetta l’accordo</b><span>${E_(S.P[m.p].leader)} guida il governo, tu resti primo alleato. Credibilità +6</span></button><button class="btn" data-a="pm137" data-v="rompi"><b>Resta al tuo posto</b><span>Rapporti con ${E_(lab(m.p))} −30, la sua fiducia crolla. Credibilità −12</span></button></div>`;
 return `<div class="kick">${m.st==='new'?'Accordo raggiunto':m.st==='dim'?'Dimissioni':'Guida del governo'}</div><h2>Chi sarà ${T}?</h2><p class="lead" style="margin:10px 0 6px">${m.st==='dim'?E_(m.old)+' ha lasciato. La maggioranza aspetta un nome.':m.st==='mid'?'Oggi guida '+E_(PMN())+'. Cambiare costa 2 punti di capitale e unità.':'La maggioranza c’è. Manca il nome.'}</p><p class="note" style="margin-bottom:12px">${E_(rule().t)}</p>${list(m.cab,PMN(),m.st)}${m.st==='mid'?'<button class="btn" data-a="mclose" style="width:100%;margin-top:8px">Lascia tutto com’è</button>':''}`}
const stale=()=>{const m=S&&S.modal;return !!m&&((m.kind==='pm137'&&(m.st==='new'?!S.form:!pmMe()))||(m.kind==='rot137'&&(!pmMe()||!govPartners().includes(m.p))))};
const _rm=renderModal;renderModal=function(){if(stale()){popModal();return renderModal()}const m=S&&S.modal;return m&&(m.kind==='pm137'||m.kind==='rot137')?'<div class="modal" role="dialog" aria-modal="true"><div class="box">'+win(m)+'</div></div>':_rm.apply(this,arguments)};
const share=i=>(S.seats[S.me]||0)/Math.max(1,S.seats[i.f]||1),need=i=>[i.f,...i.cab].reduce((a,p)=>a+(S.seats[p]||0),0)-(S.seats[S.me]||0)<majority();
const pOther=i=>clamp(.3+.4*share(i)+(need(i)?.1:0),.1,.85),
 /* un partito piccolo ottiene la guida come figura di compromesso: serve ai numeri, o gli altri non si fidano tra loro */
 PME=window.PME137=i=>{const w=[];let x=.03+.33*share(i);if(need(i)){x+=.08;w.push('senza di te non hanno i numeri')}const L=[i.f,...i.cab.filter(p=>p!==S.me)];let bad=null;L.forEach((p,k)=>L.slice(k+1).forEach(q=>{const r=rel2(p,q);if(r<5&&(!bad||r<bad[2]))bad=[p,q,r]}));if(bad){x+=clamp(.06+(5-bad[2])*.003,.06,.16);w.push(E_(pn(bad[0]))+' e '+E_(pn(bad[1]))+' non si fidano tra loro')}
  x+=({arc:.1,easy:.07,norm:0,hard:-.03}[S.diff||'norm']);if(S.disp&&S.lastRes&&S.disp.e===S.lastRes.t&&S.disp.v==='si')x-=.05;/* sotto il 15% dei voti la richiesta convince sempre meno */const vt=S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:.15;if(x>0)x*=Math.pow(clamp(vt/.15,.15,1),1.5);return {p:clamp(x,.01,.55),w}},pMe=i=>PME(i).p;
const _rf=renderFormation;renderFormation=function(){let h=_rf.apply(this,arguments);if(!S.form||!ok())return h;const F=S.form,i=F.invite;
 if(i){if(i.tec)return h;const k='<button class="btn" data-a="invask" data-v="sup">';return h.replace(k,`<button class="btn" data-a="pm137" data-v="inv:altro" ${F.a137?'disabled':''}>Chiedi un altro nome come ${E_(low())} (${pct_(pOther(i))})</button><button class="btn" data-a="pm137" data-v="inv:me" ${F.b137?'disabled':''}>Chiedi la guida per te (${pct_(pMe(i))})</button>`+k)}
 const cab=Object.keys(F.roles).filter(p=>F.roles[p]==='cab'),O=opts(cab);if(F.pm137&&!O.some(o=>o.v===F.pm137))F.pm137=null;const cur=O.find(o=>o.v===F.pm137);
 const c=`<div class="card span"><h3>Chi sarà ${E_(CO().pmTitle)}?</h3><p class="note">${E_(rule().t)} Il nome conta nella trattativa: offrire la guida a un alleato lo avvicina di 22 punti, un esterno avvicina tutti di 8.</p><div class="row wrapr" style="gap:6px;margin-top:8px">${O.map(o=>`<button class="btn sm ${F.pm137===o.v?'on pri':''}" data-a="pm137" data-v="set:${o.v}">${E_(o.v==='io'?'Tu':o.n)}${/^ally/.test(o.v)?' · '+E_(lab(o.v.split(':')[1])):/^ind/.test(o.v)?' · esterno':''}</button>`).join('')}</div><p class="note" style="margin-top:8px">${cur?'<b>'+E_(cur.n)+'</b>. '+E_(cur.h)+'. '+E_(cur.x):'Se non scegli ora, te lo chiedo ad accordo fatto.'}</p></div>`;
 return h.replace('<div class="card span stack">',c+'<div class="card span stack">')};
function card(){if(!pmMe())return '';const w=why(),g=S.gov;if(w)return CO().city?'':`<div class="card"><h3>${E_(CO().pmTitle)}</h3><p class="note">${E_(w)}</p></div>`;if(!ok())return '';
 const m=g.pmn,cd=cool(),low_=Math.min(100,...govPartners().filter(p=>p!==S.me).map(p=>S.gov.psat[p]??60));
 return `<div class="card"><h3>${E_(CO().pmTitle)}</h3><p class="lead"><b>${E_(PMN())}</b>${m?(m.t==='ind'?' · esterno':' · del tuo partito')+' · capacità '+m.sk+' su 5':' · sei tu'}</p><p class="note">${m?(m.t==='ind'?'Meriti e colpe ti toccano per metà.':'Meriti e colpe ti toccano un terzo in meno. Più governa bene, più pesa nel partito.'):'Meriti e colpe del governo ricadono per intero su di te.'}${g.rot?' Staffetta con '+E_(S.P[g.rot.p].leader)+' in '+E_(seasonLabel(g.rot.t).toLowerCase())+'.':''}</p><button class="btn sm" data-a="pm137" data-v="apri" ${S.cap<2||cd||low_<35?'disabled':''}>Cambia guida del governo · 2</button>${cd?`<p class="note" style="margin-top:6px">L’hai cambiata da poco: se ne riparla tra ${cd} trimestr${cd===1?'e':'i'}.</p>`:low_<35?'<p class="note" style="margin-top:6px">Un alleato è troppo scontento per votare la fiducia a un nuovo nome.</p>':''}</div>`}
const _gp=govPan;govPan=function(){const h=_gp.apply(this,arguments);if(!S||S.tab!=='pan'||!S.gov)return h;const c=card();if(!c)return h;const i=h.indexOf('<h3>La maggioranza'),j=i<0?-1:h.lastIndexOf('<div class="card',i);return j<0?h+c:h.slice(0,j)+c+h.slice(j)};
const _a=act;act=function(a,v){if(a!=='pm137')return _a.apply(this,arguments);v=String(v);const F=S.form,m=S.modal;
 if(m&&m.kind==='rot137'){S.modal=null;if(pmMe()&&S.gov.rot){const g=S.gov,p=m.p;delete g.rot;if(v==='rispetta'){if(window.ORG121)ORG121.add(S.me,'cre',6);go('ally:'+p,[...g.cab],[...g.sup]);U(4)}else{R3(p,-30);g.psat[p]=clamp((g.psat[p]??50)-35,0,100);if(window.ORG121)ORG121.add(S.me,'cre',-12);logm('Non rispetti la staffetta: '+pn(p)+' grida al tradimento.')}}if(!S.modal)popModal();render();return}
 if(m&&m.kind==='pm137'){if(!opts(m.cab).some(o=>o.v===v)){render();return}S.modal=null;
  if(m.st==='new'){if(S.form)go(v,m.cab,m.sup,m.off)}else if(m.st==='dim'){if(v!=='io')go(v,[...S.gov.cab],[...S.gov.sup],{},!/^(ally|rot):/.test(v))}else if(S.cap>=2&&!cool()){S.cap-=2;swap(v)}
  if(!S.modal)popModal();render();return}
 if(v==='apri'){if(pmMe()&&ok()&&S.cap>=2&&!cool()&&!S.modal)S.modal={kind:'pm137',st:'mid',cab:[...S.gov.cab],sup:[...S.gov.sup]};render();return}
 if(v.startsWith('set:')&&F){const x=v.slice(4);F.pm137=F.pm137===x?null:x;const [t,p]=x.split(':');if((t==='ally'||t==='rot')&&F.roles[p]!=='cab')F.roles[p]='cab';render();return}
 const i=F&&F.invite;if(i&&!i.tec){
  if(v==='inv:altro'&&!F.a137){F.a137=1;if(RNG()<pOther(i)){F.alt137=genName(i.f);F.invite=null;const cab=[...i.cab];PEND={n:F.alt137,t:'own',p:i.f,sk:3+Math.floor(RNG()*2),since:S.t};formGov(i.f,cab,[]);U(3);if(S.gov.psat[S.me]!=null)S.gov.psat[S.me]=clamp(S.gov.psat[S.me]+6,0,100);R3(i.f,-2);logm(pn(i.f)+' accetta il tuo veto: il governo lo guida '+PMN()+'.')}else{R3(i.f,-4);F.invMsg=pn(i.f)+' non cambia nome: «Il '+low()+' lo scelgono gli elettori del primo partito».'}}
  else if(v==='inv:me'&&!F.b137){F.b137=1;if(RNG()<pMe(i)){F.invite=null;F.ok137=1;const cab=[i.f,...i.cab.filter(p=>p!==S.me)];formGov(S.me,cab,[]);logm(pn(i.f)+' ti cede la guida del governo pur di farlo nascere.');if(S.modal&&S.modal.kick==='Giuramento')S.modal.tx='Senza i tuoi voti non c’era maggioranza, e '+pn(i.f)+' ti ha ceduto la guida. '+S.modal.tx}else{R3(i.f,-5);F.invMsg='La richiesta fa sorridere '+pn(i.f)+': «Con i vostri seggi?». L’offerta di entrare resta valida.'}}
 }
 render()};
window.PM137={take:pm=>PEND&&PEND.p===pm?PEND:null,ok,why,rule,opts,cands,card,tick,RU};
GUIDE131.push(()=>[['Chi guida il governo','Quando la maggioranza è fatta scegli chi sarà a capo del governo: tu, un’altra figura del partito, il leader di un alleato oppure, dove si usa, un esterno. Puoi deciderlo già durante le trattative, perché il nome sposta gli alleati. Se governa un altro dei tuoi, meriti e colpe ti toccano un terzo in meno, ma la sua forza nel partito cresce. Un esterno ti ripara per metà e rassicura i mercati, però se il gradimento crolla se ne va. Cedere la guida a un alleato ti fa entrare come socio: utile quando da solo non ce la fai. In Italia e in Irlanda puoi accordarti su una staffetta. A governo avviato il cambio si fa dalla Panoramica, costa 2 punti di capitale e non si ripete per un anno e mezzo. Se sei tu a essere invitato, puoi chiedere un altro nome o la guida per te.'],['Regole del Paese: il capo del governo',S&&S.cid?(why()||rule().t):'Ogni Paese ha le sue: le trovi qui quando la partita è cominciata.']]);
})();
