/* ===== v123: Svizzera — formula magica, nessuna sfiducia, referendum e iniziative popolari ===== */
(function(){
const coll=()=>!!(S&&S.const&&S.const.dir&&S.const.head==='parl'&&S.const.premier==='parl');
window.collegial110=coll;
const dd=()=>!!(S&&S.const&&S.const.dd);
const is=()=>coll()||dd();
const main=()=>S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed);
const top4=()=>main().sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0)).slice(0,4);
const calm=()=>{if(S.gov)govPartners().forEach(p=>S.gov.psat[p]=Math.max(70,S.gov.psat[p]??70))};
/* dopo le elezioni i quattro partiti maggiori entrano tutti in Consiglio federale */
const _sf=startFormation;
startFormation=function(ex){
 if(!coll())return _sf.apply(this,arguments);
 const t=top4(),pm=t.includes(S.me)&&!(S.saga&&(S.diff==='norm'||S.diff==='hard'))?S.me:t[0];/* v173: nella storia lunga, da Normale in su, il collegio lo guida il primo partito */S.presNote=null;S.form=null;
 const nat=computeShares().nat;S.chF=[...t].sort((a,b)=>(nat[b]||0)-(nat[a]||0));formGov(pm,t.filter(p=>p!==pm),[]);calm();
 if(S.modal&&S.modal.kick==='Giuramento')S.modal.tx='Il Parlamento elegge il governo collegiale secondo la formula proporzionale: entrano '+t.map(pn).join(', ')+'. '+(t.includes(S.me)?(pm===S.me?'Il tuo partito è dentro.':'Il tuo partito è dentro con i suoi ministri; il collegio lo guida '+pn(pm)+', che ha più seggi.'):'Il tuo partito resta fuori: servono più seggi per entrare tra i primi quattro.')};
const _ic=initConst;
initConst=function(){_ic.apply(this,arguments);if(CID()==='CH'){S.const.dir=true;S.const.dd=true}};
const _ng=newGame;
newGame=function(){const r=_ng.apply(this,arguments);
 try{if(coll()&&S.gov){if(S.gov.cab.includes(S.me)){S.gov.cab=[S.gov.pm,...S.gov.cab.filter(p=>p!==S.me)];S.gov.pm=S.me;if(S.screen==='ai')S.screen='gov'}calm();const tg=id=>(CO().parties.find(p=>p.id===id)||{}).tgt||0;S.chF=[S.gov.pm,...S.gov.cab].sort((a,b)=>tg(b)-tg(a))}}catch(x){}
 return r};
/* --- voto popolare --- */
function share(l,boost){const PP=POP();let y=0,n=0;const g=expandG(l.g||{});GROUPS.forEach(x=>{const v=g[x.id]||0;y+=PP[x.id]*clamp(.5+v*.07+(S.sat[x.id]-50)*.002,.08,.92);n+=PP[x.id]});return clamp(y/(n||1)+(boost||0),.05,.95)}
window.chShare=share;
/* le iniziative partono in salita: nella realtà ne passa una su dieci */
const ini=x=>x.kind==='ini'&&CID()==='CH'?INI110.k:0;window.INI110={k:.11};
const st=()=>S.ch_||(S.ch_={log:[],pending:[],next:Math.floor(S.t)+2});
const _ap=afterPass;
afterPass=function(l){const r=_ap.apply(this,arguments);
 try{if(dd()&&l&&l.id&&l.g&&!l.ct&&!l._pop&&!/^br_/.test(l.id)){const s=st();const sh=share(l,0);
  const p=clamp((.62-sh)*2.2,.04,.75);
  if(!s.pending.some(x=>x.id===l.id)&&RNG()<p){s.pending.push({id:l.id,kind:'ref',due:Math.floor(S.t)+1,push:0,lv:S.lawLv?S.lawLv[l.id]:null});logm('Raccolte le firme: «'+lawName(l)+'» va al referendum.')}}}catch(x){}
 return r};
const law=x=>{const b=LAWS.find(q=>q.id===x.id);if(!b)return null;return x.lv!=null?lawInst(b,x.lv):b};
function initiative(){
 const s=st();if(s.pending.some(x=>x.kind==='ini'))return;
 const cand=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!l.br&&!S.passed.includes(l.id)&&!S.blocked[l.id]&&l.g&&share(l,0)>.49);
 if(!cand.length)return;const l=cand[Math.floor(RNG()*cand.length)];s.pending.push({id:l.id,kind:'ini',due:Math.floor(S.t)+2,push:0,lv:null});logm('Iniziativa popolare depositata: «'+lawName(l)+'». Si voterà tra sei mesi.')}
function resolve(x){
 const l=law(x);if(!l)return '';
 const yes=clamp(share(l,x.push-ini(x))+gauss()*.035,.05,.95),cc=x.kind==='ini'&&window.cant133?cant133(l,yes,1):null,ok=yes>.5&&(!cc||cc.ok),pct=Math.round(yes*100),ct=cc?' e '+cantTx133(cc).replace('Cantoni a favore: ','Cantoni a favore ').replace(', ne servono',' (ne servono')+')':'';
 if(x.kind==='ref'){if(!ok&&S.passed.includes(l.id)){revertLaw(l,1);S.passed=S.passed.filter(i=>i!==l.id);ch(S.gov.pm,-.1)}
  return 'Referendum su «'+lawName(l)+'»: '+pct+'% di sì. '+(ok?'La legge resta.':'La legge è cancellata.')}
 if(ok&&!S.passed.includes(l.id)){const c={...l,_pop:1};applyLaw(c);if(!S.passed.includes(l.id))S.passed.push(l.id);econDerived()}
 return 'Iniziativa «'+lawName(l)+'»: '+pct+'% di sì'+ct+'. '+(ok?(cc?'Popolo e Cantoni la approvano: è legge.':'Il popolo la approva: è legge.'):cc&&yes>.5?'Il popolo dice sì, ma i Cantoni la fermano.':'Respinta.')}
const _eq=endQuarter;
endQuarter=function(){const r=_eq.apply(this,arguments);
 try{if(is()&&S.gov&&S.screen!=='over'){if(coll())calm();const s=st(),t=Math.floor(S.t);
  const due=s.pending.filter(x=>x.due<=t);s.pending=s.pending.filter(x=>x.due>t);
  if(due.length){const out=due.map(resolve).filter(Boolean);out.forEach(m=>logm(m));s.log=[...out,...s.log].slice(0,6);openModal({kind:'msg',kick:'Voto popolare',t:'I cittadini hanno votato',tx:out.join(' ')})}
  if(dd()&&t>=s.next){s.next=t+3+Math.floor(RNG()*3);initiative()}
  render()}}catch(x){console.log('ch',x.message)}
 return r};
const _act=act;
act=function(a,v){
 if(dd()&&a==='chpush'){const [id,dir]=String(v).split(':');const x=st().pending.find(q=>q.id===id);
  if(x&&S.cap>=1&&x.t!==Math.floor(S.t)){S.cap--;x.t=Math.floor(S.t);x.push+=+dir*.04;logm('Campagna '+(+dir>0?'per il sì':'per il no')+' in vista del voto popolare.')}render();return}
 if(coll()&&(a==='askResign'||a==='askSnap'||a==='resignGo'||(a==='oact'&&v==='nocon'))){openModal({kind:'msg',kick:'Costituzione',t:'Governo direttoriale',tx:'Il governo collegiale non si dimette per una sfiducia e il Parlamento non si scioglie in anticipo.'});render();return}
 return _act.apply(this,arguments)};
function card(){
 if(!is())return '';const s=st();if(!S.chF&&S.gov)S.chF=[S.gov.pm,...S.gov.cab];
 return `<div class="card span" style="margin-bottom:12px"><h3>${dd()?'Voto popolare':'Governo direttoriale'}</h3>${coll()?`<p class="note">${CID()==='CH'?'Consiglio federale':'Direttorio'} (7 seggi): ${(S.chF||[]).map((p,i)=>esc(pn(p))+' '+(i<3?2:1)).join(' · ')}${window.presTx133&&presTx133()?'<br>'+esc(presTx133()):''}</p>`:''}${!dd()?'':s.pending.length?s.pending.map(x=>{const l=law(x);if(!l)return '';const sh=Math.round(share(l,x.push-ini(x))*100),used=x.t===Math.floor(S.t)||S.cap<1;return `<div style="margin:8px 0;padding-bottom:8px;border-bottom:1px solid var(--line)"><div class="lbl">${x.kind==='ref'?'Referendum contro la legge':'Iniziativa popolare'}</div><b>${esc(lawName(l))}</b><div class="row sp" style="margin:6px 0"><span>Sì stimato ${sh}%</span><span class="muted">si vota tra ${Math.max(1,x.due-Math.floor(S.t))} trim.</span></div><div class="meter"><i style="width:${sh}%"></i></div>${x.kind==='ini'&&window.cant133&&cant133(l,share(l,x.push-ini(x)))?`<p class="note">${cantTx133(cant133(l,share(l,x.push-ini(x))))}: servono tutte e due le maggioranze.</p>`:''}<div class="row" style="gap:6px;margin-top:6px"><button class="btn sm" data-a="chpush" data-v="${x.id}:1" ${used?'disabled':''}>Campagna per il sì · 1</button><button class="btn sm" data-a="chpush" data-v="${x.id}:-1" ${used?'disabled':''}>Campagna per il no · 1</button></div></div>`}).join(''):'<p class="note">Nessun voto in programma. Le leggi contestate possono finire a referendum, e i cittadini possono depositare iniziative.</p>'}${s.log.length?'<div class="lbl" style="margin-top:6px">Ultimi voti</div>'+s.log.slice(0,3).map(m=>`<p class="muted" style="margin:4px 0;font-size:13px">${esc(m)}</p>`).join(''):''}</div>`}
window.chCard=card;
const _td=todoCard;todoCard=function(){return _td.apply(this,arguments)+card()};
/* niente pulsanti per dimissioni, voto anticipato o sfiducia */
const _r=render;
render=function(){const r=_r.apply(this,arguments);try{if(coll())document.querySelectorAll('#app [data-a="askResign"],#app [data-a="askSnap"],#app [data-v="nocon"]').forEach(e=>e.remove())}catch(x){}return r};
})();
