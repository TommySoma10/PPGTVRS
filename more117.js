/* ===== v134: l'opposizione — una sola scheda, una mozione con i voti contati, un impegno da mantenere con il partito ===== */
(function(){
const DD=()=>({arc:.5,easy:.7,norm:1,hard:1.25}[S.diff||'norm']);
const q1=()=>Math.floor(S.t);
const isOpp=()=>!!(S&&S.gov&&S.gov.pm!==S.me&&!S.gov.cab.includes(S.me)&&!S.gov.sup.includes(S.me));
const blame=d=>{if(!S.opp)S.opp={blame:30,tries:0};S.opp.blame=clamp(S.opp.blame+d,0,100);return S.opp.blame};

/* ---------- mozione di sfiducia: chi vota che cosa ---------- */
/* le opposizioni votano sì se non hanno un buon rapporto con il partito del premier; gli alleati possono cedere quando la loro fiducia è bassa */
window.sfiducia117=function(){
 if(!isOpp()||!S.const||S.const.head==='pres'||(window.collegial110&&collegial110()))return null;const pm=S.gov.pm,need=majority(),gp=govPartners();let sure=0;const may=[],i0=!!S.const.constr;
 const frag=window.OPP71?OPP71.fragility():50;const alt=i0?aiCoalition(S.me,[pm]):null,ally=alt?[S.me,...alt.cab,...(alt.sup||[])]:[];
 PIDS().forEach(p=>{const n=S.seats[p]||0;if(!n||p===pm||S.P[p].abst)return;
  if(gp.includes(p)){const s=S.gov.psat[p]??50;may.push({p,n,s,pr:clamp(.62*(50-s)/50+(frag-50)/250,.02,.65)})}
  else if(p===S.me){sure+=n}
  /* chi è più vicino al premier che a te vota la tua mozione solo a volte */
  else if(ally.includes(p))sure+=n;
  /* nella sfiducia costruttiva si elegge un nuovo governo: chi ha un veto verso uno degli alleati non lo vota */
  else if(i0&&ally.some(q=>vetoed(p,q)))may.push({p,n,opp:1,s:0,pr:.03});
  else{const near=pm!=='TEC'&&S.P[pm]?(typeof rel2==='function'&&S.prel?rel2(p,pm)>=45:false)||dist(p,pm)<dist(p,S.me)*.95:false;if(near)may.push({p,n,opp:1,s:0,pr:i0?.12:.3});else sure+=n}});
 /* probabilità esatta: ogni alleato decide per conto suo */
 let d={0:1};may.forEach(x=>{const e={};Object.keys(d).forEach(k=>{e[k]=(e[k]||0)+d[k]*(1-x.pr);const j=+k+x.n;e[j]=(e[j]||0)+d[k]*x.pr});d=e});
 let pr=0;Object.keys(d).forEach(k=>{if(sure+ +k>=need)pr+=d[k]});
 const cons=i0;if(cons&&!alt)pr=0;
 const used=!!(S.opp&&S.opp.mq===q1()&&S.opp.mg===S.gov.since);
 return {need,sure,may:may.sort((a,b)=>b.pr-a.pr),pr,cons,alt,used,direct:S.const.premier==='direct'}};
window.sfiduciaGo=function(){
 const i=sfiducia117();if(!i||S.cap<2||i.used)return;S.cap-=2;blame(0);S.opp.tries++;S.opp.mq=q1();S.opp.mg=S.gov.since;
 const defect=i.may.filter(x=>RNG()<x.pr),yes=i.sure+defect.reduce((a,x)=>a+x.n,0),names=defect.map(x=>pn(x.p)).join(', ');
 if(yes<i.need||(i.cons&&!i.alt)){const b=blame(8);ch(S.me,-.15);
  logm('La mozione di sfiducia viene respinta ('+yes+' sì, ne servivano '+i.need+').');
  openModal({kind:'msg',kick:i.cons?'Sfiducia costruttiva':'Sfiducia',t:'Mozione respinta',tx:(yes>=i.need?'I voti contro il governo sarebbero '+yes+', ma bisogna eleggere nello stesso voto un nuovo capo del governo e attorno a te non c’è una maggioranza.':'La maggioranza tiene: '+yes+' voti a favore, ne servivano '+i.need+'.')+(defect.length?' Hanno votato con te: '+names+'.':'')+' La colpa che ti attribuiscono sale a '+Math.round(b)+'.'});return}
 let good=S.opp.blame<=50,tail;
 if(good){S.stats.opp=(S.stats.opp||0)+1;GROUPS.forEach(g=>gm(S.me,g.id,.03));ch(S.me,.3);S.unity=clamp(S.unity+4,0,100);tail=' Agli occhi degli elettori hai fatto il tuo dovere: guadagni consensi.'}
 else{GROUPS.forEach(g=>gm(S.me,g.id,-.025));ch(S.me,-.2);S.unity=clamp(S.unity-4,0,100);tail=' Ma molti elettori ti accusano di aver cercato solo la crisi: perdi consensi.'}
 S.opp.blame=30;newsAdd('event',{t:'Passa la mozione di sfiducia',c:'Il governo cade'},2.5);
 const who=defect.length?' Determinanti: '+names+'.':' L’opposizione aveva già i numeri.';
 if(i.cons){logm('Sfiducia costruttiva approvata: '+me().leader+' è il nuovo capo del governo.');openModal({kind:'msg',kick:'Sfiducia costruttiva',t:'Sei il nuovo capo del governo',tx:'La mozione passa con '+yes+' voti.'+who+tail});formGov(S.me,i.alt.cab,i.alt.sup||[]);return}
 logm('Passa la mozione di sfiducia!'+who);
 if(i.direct){S.modal={kind:'msg',kick:'Premierato',t:'Il governo cade, si vota',tx:'La mozione passa con '+yes+' voti.'+who+tail+' Con il premierato non nasce un altro governo: si torna alle urne.',after:'snap'};return}
 S.modal={kind:'msg',kick:'Sfiducia',t:'Il governo cade',tx:'La Camera approva la tua mozione con '+yes+' voti.'+who+tail+' Si aprono le consultazioni.',after:'aiCrisis'}};
const _oa=oppAction;oppAction=function(k,arg){
 if(k==='nocon'){sfiduciaGo();return}
 const c0=S.cap,r=_oa.apply(this,arguments);
 if(k==='piazza'&&S.cap<c0&&isOpp()){ch(S.gov.pm,-.1);partnersSat(-2);blame(5)}
 return r};

/* ---------- una sola scheda ---------- */
function motionText(i){
 if(i.used)return 'Già presentata in questo trimestre';
 if(i.cons&&!i.alt)return 'Serve un nuovo capo del governo con una maggioranza: attorno a te oggi non c’è';
 const w=i.may.filter(x=>!x.opp&&x.pr>.05).slice(0,2),n=i.may.filter(x=>x.opp).sort((a,b)=>b.n-a.n).slice(0,2);
 return `Voti sicuri ${i.sure}, ne servono ${i.need}. `+(i.sure>=i.need?'I numeri ci sono':[w.length?'Può cedere '+w.map(x=>lab(x.p)+' (fiducia '+Math.round(x.s)+')').join(' o '):govPartners().length>1?'Nessun alleato del governo vacilla':'',n.length?'Incerti: '+n.map(x=>lab(x.p)+' ('+x.n+')').join(', '):''].filter(Boolean).join('. '))+` · riuscita circa ${Math.round(i.pr*100)}%`}
function oppMoves(old){
 const all=(old.match(/<button\b[\s\S]*?<\/button>/g)||[]).map(b=>({b,k:(/data-v="([^":]*)/.exec(b)||[])[1],a:(/data-a="([^"]*)"/.exec(b)||[])[1]}));
 const take=k=>{const i=all.findIndex(x=>x.k===k&&x.a!=='semidiss');return i<0?'':all.splice(i,1)[0].b};
 const B=(k,t,c,d)=>`<button class="btn" data-a="opp2" data-v="${k}" ${S.cap<c?'disabled':''}><b>${t} · ${c}</b><span>${d}</span></button>`;
 let mz=take('nocon');const i=sfiducia117();
 if(mz&&!i)mz='';if(mz){mz=mz.replace(/<span>[\s\S]*?<\/span>/,'<span>'+esc(motionText(i))+'</span>');if((i.used||(i.cons&&!i.alt))&&!/\sdisabled/.test(mz))mz=mz.replace('<button ','<button disabled ')}
 const w=window.OPP71&&OPP71.weakest();
 const g1=take('attack')+(w?B('appello','Appello ai partner di governo',1,'Indebolisci '+esc(pn(w))+' (fiducia '+Math.round(S.gov.psat[w]??50)+')'):'')+take('obstr')+take('mozmin')+take('inchiesta')+take('piazza').replace(/<b>[^<]*<\/b><span>[^<]*<\/span>/,'<b>Manifestazione nazionale · 2</b><span>Porti in piazza un gruppo sociale e scuoti gli alleati del governo, ma sale la colpa</span>')+mz;
 const g2=take('tour')+take('bill')+take('talk')+B('proposta','Proposta alternativa credibile',1,'Cala la colpa che ti attribuiscono e cresce l’unità');
 return `<div class="lbl" style="margin:10px 0 6px">Contro il governo</div><div class="opts">${g1}</div><div class="lbl" style="margin:12px 0 6px">Per il tuo partito</div><div class="opts">${g2}${all.map(x=>x.b).join('')}</div>`}
function meters(){
 const f=OPP71.fragility(),b=Math.round((S.opp||{blame:30}).blame),bar=(v,c)=>`<div class="meter"><i style="width:${v}%;background:${c}"></i></div>`;
 return `<p class="note">Fai cadere il governo senza farti dare la colpa: sopra 50 di colpa, un governo caduto ti costa voti. Governi fatti cadere: <b>${(S.stats&&S.stats.opp)||0}</b>.</p><div class="grid g2" style="gap:10px;margin:8px 0"><div><div class="row sp"><span>Fragilità del governo</span><b class="mono">${f}</b></div>${bar(f,f>60?'var(--good)':'var(--accent)')}</div><div><div class="row sp"><span>Colpa che ti attribuiscono</span><b class="mono ${b>50?'ko':''}">${b}</b></div>${bar(b,b>50?'var(--bad)':'var(--warn)')}</div></div>`}
const _ra=renderAI;renderAI=function(){let h=_ra.apply(this,arguments);
 try{if(typeof h!=='string'||S.tab!=='pan'||!isOpp())return h;
  const k='<div class="grid g2"><div class="card"><h3>Le tue mosse</h3>',i=h.indexOf(k);if(i<0)return h;
  let rest=h.slice(i+k.length);
  if(!S.ui.opick&&rest.startsWith('<div class="opts">')){const e=rest.indexOf('</div>')+6;rest=oppMoves(rest.slice(0,e))+rest.slice(e)}
  return h.slice(0,i)+'<div class="grid g2"><div class="card"><h3>La tua opposizione</h3>'+(S.ui.opick?'':contoLine()+meters())+rest}catch(e){console.log('opp117',e.message);return h}};

/* ---------- l'impegno con il partito: chi sta fuori dal governo deve dire dove vuole arrivare ---------- */
const lastV=()=>S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:(S.startShare||0);
const asked=()=>!!(isOpp()&&S.screen==='ai'&&S.elecT!=null&&!S.seg&&!S.hot&&!(CO().city)&&((S.startShare||0)>=.12||(S.stats.qPM||0)>0));
/* il partito ricorda: il metro è anche il miglior risultato delle ultime tre elezioni, così non si può scivolare un po' alla volta */
const ref=()=>{const a=(S.res117||[]).slice(-3);return Math.max(...a,a.length<3?(S.startShare||0):0)};
const goalOf=k=>k==='cre'?Math.max(lastV()+Math.max(.02,lastV()*.1),ref()*.9):Math.max(lastV()*.95,ref()*.8);
const locked=k=>k==='ric'?((S.stats.out||0)>=2||S.contoLast==='ric'):k==='cre'?S.contoLast==='cre':false;
const NMC={gov:'Torniamo al governo',cre:'Cresciamo',ric:'Ricostruiamo'};
const E_=x=>fmt1(x*100)+'%';
function contoText(c){return c.k==='gov'?'dopo le prossime elezioni il partito deve essere al governo':'alle prossime elezioni serve almeno il '+E_(c.goal)+', oppure il governo'}
function onTrack(c){return c.k==='gov'?null:computeShares().nat[S.me]>=c.goal}
function contoLine(){const c=S.conto;if(!c)return '';const t=onTrack(c);
 return `<div class="row sp wrapr" style="gap:6px;padding:8px 10px;border:1px solid var(--line);border-radius:8px;margin-bottom:8px"><span><b>Impegno con il partito: «${NMC[c.k]}»</b><br><small class="muted">${esc(contoText(c)[0].toUpperCase()+contoText(c).slice(1))}</small></span><span class="mono ${t===false?'ko':''}">oggi ${E_(computeShares().nat[S.me]||0)}</span></div>`}
/* con chi si può governare con i seggi di oggi */
function friends(){try{const a=aiCoalition(S.me,[]);if(S.const.head==='pres')return 'Il governo si conquista vincendo le presidenziali.';if(a)return 'Con i seggi di oggi potresti guidare un governo '+(a.cab.length?'con '+a.cab.map(pn).join(', '):'da solo')+'.';
 const L=PIDS().filter(p=>p!==S.me&&!S.P[p].np&&(S.seats[p]||0)>0&&!vetoed(p,S.me)).map(p=>({p,w:willing(p,S.me)})).filter(x=>x.w<44).sort((a,b)=>(S.seats[b.p]*(b.w+20))-(S.seats[a.p]*(a.w+20))).slice(0,3);
 return 'Con i seggi di oggi non hai una maggioranza.'+(L.length?' Lavora sui possibili alleati: '+L.map(x=>pn(x.p)+' (disponibilità '+Math.round(x.w)+'%, ne serve 44)').join(', ')+'.':' Chi è disposto a governare con te non basta: servono più seggi.')}catch(e){return ''}}
function contoCard(){const c=S.conto;if(!c)return '';return `<div class="card" style="border-color:var(--accent)"><h3>L’impegno con il partito</h3>${contoLine()}<p class="note">${esc(friends())}</p><p class="note">Se lo mantieni il partito si ricompatta e il tuo sfidante perde forza. Se lo manchi di molto si va al congresso${(S.contoFail||0)>=1?', e stavolta senza accordi possibili':''}.</p></div>`}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);try{if(S.conto){const i=h.indexOf('<div class="card"><h3>Il tuo sfidante interno');if(i>=0)h=h.slice(0,i)+contoCard()+h.slice(i)}}catch(e){}return h};
window.contoAsk=()=>{if(!asked()||S.conto||S.elecT-S.t<3||(S.modal&&S.modal.kind==='conto')||S.queue.some(m=>m.kind==='conto'))return;openModal({kind:'conto'})};
function contoModal(){const v=lastV(),o=(k,d,e)=>`<button class="btn" data-a="conto" data-v="${k}" ${locked(k)?'disabled':''}><b>${NMC[k]}</b><span>${locked(k)?(k==='ric'?'Il partito ha già aspettato: stavolta non basta':'L’hai già promesso la volta scorsa: stavolta serve di più'):d+' '+e}</span></button>`;
 return `<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">Direzione del partito</div><h2>Che cosa prometti al partito?</h2><p style="margin:10px 0">Siete fuori dal governo${(S.stats.out||0)>=2?' da '+S.stats.out+' elezioni':''}. La direzione vuole un obiettivo per le prossime elezioni, e su quello ti giudicherà. ${esc(friends())}</p><div class="stack">${o('gov','Unità +6, il tuo sfidante perde forza.','Dopo il voto devi essere al governo, da capo o da alleato.')}${o('cre','Nessun effetto subito.','Obiettivo: almeno il '+E_(goalOf('cre'))+' (l’ultima volta '+E_(v)+(ref()>v*1.1?', ma il partito ricorda il '+E_(ref()):'')+').')}${o('ric','Unità −4, il tuo sfidante prende forza.','Obiettivo: almeno il '+E_(goalOf('ric'))+'.')}</div><p class="note" style="margin-top:10px">Entrare al governo vale sempre come obiettivo raggiunto. Se lo manchi di molto si va al congresso; se lo sfiori, o se gli elettori ti premiano ma gli altri ti escludono, il partito aspetta una volta.</p></div></div>`}
function contoSet(k){if(!S.modal||S.modal.kind!=='conto'||locked(k)||!NMC[k])return;initRival();S.conto={k,t:S.t,goal:k==='gov'?null:goalOf(k),v0:lastV()};S.contoLast=k;
 if(k==='gov'){S.unity=clamp(S.unity+6,0,100);S.rival.str=clamp(S.rival.str-12,0,100)}
 if(k==='ric'){S.unity=clamp(S.unity-4,0,100);S.rival.str=clamp(S.rival.str+6,0,100)}
 logm('Impegno con il partito: «'+NMC[k]+'». '+(contoText(S.conto)[0].toUpperCase()+contoText(S.conto).slice(1))+'.');popModal()}
/* da 0 a 1: quanto è grave aver mancato l'impegno */
const gravita=window.GRAV117=(c,v)=>{if(c.k==='gov'){const d=(v-(c.v0!=null?c.v0:v))*100;return clamp(.75-.25*d,.25,1)}return clamp((c.goal-v)/Math.max(.02,c.goal*.15),.12,1)};
function verdict(ok,v){const c=S.conto;S.conto=null;initRival();const R=S.rival,k=DD();
 if(ok){S.contoFail=0;const b=c.k==='gov'?10:c.k==='cre'?8:4;S.unity=clamp(S.unity+b,0,100);R.str=clamp(R.str-(c.k==='ric'?8:18),0,100);if(c.k!=='ric')ch(S.me,.1);
  if(govRole(S.me)>=.5)S.contoLast=null;
  logm('Impegno mantenuto: «'+NMC[c.k]+'».');openModal({kind:'msg',kick:'Direzione del partito',t:'Impegno mantenuto',tx:(govRole(S.me)>=.5?'Il partito è al governo':'Avete preso il '+E_(v)+', l’obiettivo era il '+E_(c.goal))+'. Il partito si ricompatta attorno a te: unità +'+b+', '+R.name+' perde forza.'});return}
 /* il conto è proporzionato: conta di quanto hai mancato l'obiettivo e se gli elettori ti hanno premiato lo stesso */
 const gr=gravita(c,v);
 if(gr<.45&&!(S.contoFail>0)){S.contoFail=.5;S.unity=clamp(S.unity-7*k*gr,0,100);R.str=clamp(R.str+14*k*gr,0,100);if(window.ORG121)ORG121.add(S.me,'cre',-7*gr);logm('Obiettivo sfiorato: «'+NMC[c.k]+'». Il partito ti lascia al tuo posto.');
  openModal({kind:'msg',kick:'Direzione del partito',t:'Obiettivo sfiorato',tx:(c.k==='gov'?'Il partito è ancora fuori dal governo, ma gli elettori vi hanno dato di più: dal '+E_(c.v0)+' al '+E_(v)+'. Le porte le hanno chiuse gli altri.':'Serviva il '+E_(c.goal)+', avete preso il '+E_(v)+'. Mancava poco.')+' Nessun congresso, ma la prossima volta non basterà arrivarci vicino.'});return}
 S.contoFail=Math.floor(S.contoFail||0)+1;const last=S.contoFail>=2,g2=last?Math.max(gr,.8):gr;S.unity=clamp(S.unity-7*k*g2,0,100);R.str=clamp(Math.max(R.str+20*k*g2,(c.k==='gov'?70:66)-(1-g2)*20),0,100);if(window.ORG121)ORG121.add(S.me,'cre',7*(1-g2));
 if(last)S.viceT=S.lastRes?S.lastRes.t:-1;
 logm('Impegno mancato: «'+NMC[c.k]+'». Il partito va al congresso.');
 openModal({kind:'msg',kick:'Direzione del partito',t:'Impegno mancato',tx:(c.k==='gov'?'Avevi promesso di tornare al governo e il partito è ancora fuori.':'Serviva il '+E_(c.goal)+', avete preso il '+E_(v)+'.')+' '+R.name+' raccoglie le firme per il congresso.'+(last?' È la seconda volta di fila: nessuno accetta più un accordo.':'')});
 openModal({kind:'sfida',res:null})}
const _fg=formGov;formGov=function(){const r=_fg.apply(this,arguments);
 try{if(S.lastRes&&S.lastRes.nat&&S.lastRes.t===S.t&&S.res117T!==S.t){S.res117T=S.t;(S.res117=S.res117||[]).push(lastV());if(S.res117.length>6)S.res117.shift()}
  if(S.conto&&!S.over){if(govRole(S.me)>=.5)verdict(true,lastV());else if(S.lastRes&&S.lastRes.t===S.t&&S.lastRes.t>S.conto.t)verdict(S.conto.k!=='gov'&&lastV()>=S.conto.goal,lastV())}}catch(e){console.log('conto',e.message)}
 return r};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);
 try{if(S&&!S.over&&S.screen==='ai'){contoAsk();const c=S.conto;if(c&&c.k!=='gov'&&S.elecT-S.t<=6){const d=c.goal-(computeShares().nat[S.me]||0);if(d>.03){initRival();S.rival.str=clamp(S.rival.str+1.5*DD(),0,100)}}}}catch(e){}
 return r};
const _ti=todoItems;todoItems=function(){const o=_ti.apply(this,arguments);try{const c=S&&S.conto;if(c&&isOpp()){const f=onTrack(c)===false;o.splice(f?0:Math.min(1,o.length),0,[f?'dn':'','Hai promesso al partito: '+contoText(c)+'. Oggi sei al '+E_(computeShares().nat[S.me]||0)+'.','par','Vai a Partito'])}}catch(e){}return o};
const _act=act;act=function(a,v){if(a==='conto'){contoSet(v);render();return}return _act.apply(this,arguments)};
const _rm=renderModal;renderModal=function(){return S&&S.modal&&S.modal.kind==='conto'?contoModal():_rm.apply(this,arguments)};
})();
