/* ===== v147: come vota il tuo gruppo — sì, astensione o no su ogni legge: tue, del governo, dell'opposizione ===== */
(function(){
const ls={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const E_=s=>esc(s),SN={y:'Sì',a:'Astensione',n:'No'},SP={y:1,a:0,n:-1},f1=v=>(v>0?'+':'−')+String(Math.abs(v)).replace('.',',');
const seats=()=>((S.seats&&S.seats[S.me])||0)+((S.sseats&&S.sseats[S.me])||0);
/* chi non ha seggi non vota, ma il Parlamento lavora lo stesso */
const live=()=>!!(S&&S.P&&S.P[S.me]&&(S.screen==='gov'||S.screen==='ai')&&S.gov&&!S.preview&&!S.over&&!S.hot&&!S.min125&&!S.dopo125);
const on=()=>live()&&seats()>0;
const pmMe=()=>!!(S.gov&&S.gov.pm===S.me),part=()=>!!(S.gov&&!pmMe()&&[...S.gov.cab,...S.gov.sup].includes(S.me));
const MODE={all:'Sempre',dec:'Solo se cambia l’esito',no:'Mai: segui la linea'};
const mode=()=>S.askv||(S.askv=MODE[ls.get('pp_askv')]?ls.get('pp_askv'):'all');
/* ---------- la linea naturale del partito e il conto dei voti ---------- */
function free(l,f){const o=S.vover&&S.vover[l.id];if(o)delete S.vover[l.id];try{return f()}finally{if(o)S.vover[l.id]=o}}
const nat=(l,p)=>free(l,()=>{const s=support(S.me,l,p);return s>1?'y':s<-1?'n':'a'});
const itOf=m=>(m.src==='pipe'||m.src==='conv')?(S.pipe||[]).find(x=>x.id===m.id):m.src==='apipe'?(S.apipe||[]).find(x=>x.id===m.id):m.src==='ob'?(S.obill&&S.obill.id===m.id?S.obill:null):{};
const OWN={pipe:1,conv:1,cost:1,mia:1};
function count(m){const l=m.l,it=itOf(m);
 if(m.src==='pipe'){const ks=CID()==='IT'?chamberKeys():null;return voteLaw(l,null,ks?{prev:true,only:[ks[Math.min(((it&&it.rd)||1)-1,ks.length-1)]]}:{prev:true})}
 if(m.src==='conv')return voteLaw(l,null,{prev:true,fid:true});
 if(m.src==='cost')return cVotePreview(l);
 if(m.src==='mia')return voteLaw(l,S.me,m.opp?{opp:true,prev:true}:{prev:true});
 if(m.src==='ob')return voteLaw(l,m.p,m.ally?{prev:true}:{opp:true,prev:true});
 if(m.src==='apipe'&&it){S.apress=S.apress||{};const o=S.apress[l.id];S.apress[l.id]=it.press;try{return voteLaw(l,null,{prev:true})}finally{if(o)S.apress[l.id]=o;else delete S.apress[l.id]}}
 return voteLaw(l)}
function fore(m){const l=m.l,us=S.us?JSON.stringify(S.us):null,ly=S._lastYes;S.vover=S.vover||{};const old=S.vover[l.id],r={};
 ['y','a','n'].forEach(k=>{if(k===m.nt)delete S.vover[l.id];else S.vover[l.id]=k;try{r[k]=count(m)}catch(e){r[k]=null}});
 if(old)S.vover[l.id]=old;else delete S.vover[l.id];if(us)S.us=JSON.parse(us);S._lastYes=ly;return r}
const decisive=F=>!!(F.y&&F.n&&(F.y.pass!==F.n.pass||(F.a&&F.a.pass!==F.y.pass)));
/* ---------- che cosa costa ogni scelta ---------- */
function groups(l,sg){const g=expandG(l.g||{}),L=GROUPS.map(x=>[x.id,(g[x.id]||0)*sg]).filter(x=>Math.abs(x[1])>=1).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1]));
 const up=L.filter(x=>x[1]>0).slice(0,3),dn=L.filter(x=>x[1]<0).slice(0,3);return {up,dn}}
const nm=a=>a.map(x=>GN[x[0]].name.toLowerCase().replace(/\biva\b/,'IVA')).join(', ');
function fx(m,k,F){const l=m.l,own=OWN[m.src],R=[],add=(t,c,f)=>R.push({t,c,f}),U=v=>add('Unità '+f1(v),v>0?'up':'dn',()=>{S.unity=clamp(S.unity+v,0,100)}),
  C=v=>add('Credibilità '+f1(v),v>0?'up':'dn',()=>{if(window.ORG121)ORG121.add(S.me,'cre',v)}),
  RL=(p,v)=>{if(S.P[p]&&p!=='TEC'&&p!==S.me)add('Rapporti con '+lab(p)+' '+f1(v),v>0?'up':'dn',()=>{S.rel[p]=(S.rel[p]||0)+v})},
  PS=(ps,v,t)=>{ps=ps.filter(p=>S.gov.psat[p]!=null&&p!==S.me);if(ps.length)add(t+' '+f1(v),v>0?'up':'dn',()=>ps.forEach(p=>S.gov.psat[p]=clamp(S.gov.psat[p]+v,0,100)))},
  GR=(sg,q)=>{const G=groups(l,sg);if(G.up.length)add('Piace a '+nm(G.up),'up',()=>G.up.forEach(x=>gm(S.me,x[0],Math.min(.03,(.008+.003*Math.abs(x[1]))*q))));if(G.dn.length)add('Scontenta '+nm(G.dn),'dn',()=>G.dn.forEach(x=>gm(S.me,x[0],-Math.min(.03,(.008+.003*Math.abs(x[1]))*q))))};
 const dev=Math.abs(SP[k]-SP[m.nt]),pivot=v=>F&&F[k]&&F[v]&&F[k].pass!==F[v].pass;
 if(own){
  if(k==='y'){if(dev)U(-1.5*dev);return R}
  const mine=m.nt==='y';
  if(k==='a'){U(mine?-3:-1);C(-4);if(pmMe())PS(govPartners(),-2,'Alleati')}
  else{U(mine?-7:-2);C(-8);ch0(-.3);if(pmMe())PS(govPartners(),-4,'Alleati');GR(-1,1)}
  function ch0(v){add('Il leader perde autorevolezza','dn',()=>ch(S.me,v))}
  return R}
 if(dev)U(dev>1?-3.5:-1.5);
 if(k!=='a')GR(k==='y'?1:-1,.8);
 if(m.src==='ob'){
  if(m.ally){if(k==='y')PS([m.p],5,'Alleato '+lab(m.p));else PS([m.p],k==='n'?-8:-4,'Alleato '+lab(m.p))}
  else{if(k==='y'){RL(m.p,pmMe()?6:4);if(pmMe()){const no=govPartners().filter(p=>F&&F.y&&F.y.by&&F.y.by[p]==='n');PS(no,-3,'Alleati contrari')}}else if(k==='n'&&!pmMe())RL(m.p,-4)}
  return R}
 const pm=S.gov.pm;
 if(part()){if(k==='n'){RL(pm,-8);PS(govPartners(),-2,'Altri alleati');if(F&&F.n&&!F.n.pass&&F.y&&F.y.pass)add('Il governo va sotto per colpa tua','dn',()=>{S.rel[pm]=(S.rel[pm]||0)-8;ch(pm,-.1)})}else if(k==='a')RL(pm,-4)}
 else if(k==='y'){RL(pm,F&&F.n&&F.y&&F.y.pass&&!F.n.pass?8:3);if(m.nt!=='y')C(-2)}
 else if(F&&F.y&&F[k]&&F.y.pass&&!F[k].pass)add('Fai cadere il testo: colpo al governo','up',()=>{ch(pm,-.08);ch(S.me,.06);S.rel[pm]=(S.rel[pm]||0)-2});
 return R}
/* ---------- la decisione ---------- */
const pend=f=>(S.modal&&S.modal.kind==='voto136'&&f(S.modal))||(S.queue||[]).some(x=>x.kind==='voto136'&&f(x));
function clear(l){if(S.vdec)delete S.vdec[l.id];if(S.vover)delete S.vover[l.id]}
/* già scelto dall'Aula, oppure le preferenze dicono di non chiedere; altrimenti si apre la finestra */
function ask(m){m.kind='voto136';m.nt=nat(m.l,m.src==='mia'?S.me:m.p);
 const d=S.vdec&&S.vdec[m.l.id];if(d)return cast(m,d);
 const md=mode();if(md==='no')return cast(m,m.nt);
 if(md==='dec'&&!decisive(fore(m)))return cast(m,m.nt);
 if(!pend(x=>x.src===m.src&&x.id===m.id))openModal(m)}
function force(l,k,nt){S.vover=S.vover||{};if(k===nt)delete S.vover[l.id];else S.vover[l.id]=k}
let CAP=null;const _vl=voteLaw;voteLaw=function(){const r=_vl.apply(this,arguments);if(CAP)CAP.vt=r;return r};
const wkT=f=>{const t0=S.t,w=S.wkmode!=='q'&&(S.wk||0)>0&&S.t%1===0;if(w)S.t=t0+S.wk/13;try{return f()}finally{if(w)S.t=t0}};
function cast(m,k){const l=m.l,F=fore(m),R=fx(m,k,F),it=itOf(m);if(!it)return clear(l);
 R.forEach(x=>{try{x.f()}catch(e){console.log('136',e.message)}});S.stats&&(S.stats.voti136=(S.stats.voti136||0)+1);
 if(k!==m.nt)logm('Il tuo gruppo '+(k==='a'?'si astiene':k==='y'?'vota sì':'vota no')+' su «'+lawName(l)+'», contro la linea del partito.');
 force(l,k,m.nt);
 try{
  if(m.src==='pipe'){it.vch=k;it.vnt=m.nt;it.vr=it.rounds||0;wkT(()=>_pv(it))}
  else if(m.src==='conv'){it.vch=k;wkT(()=>_pc(it))}
  else if(m.src==='cost')_cs(m.id);
  else if(m.src==='mia')_oa(m.act,m.id);
  else if(m.src==='elec')see(m,k,()=>_pa(l));
  else if(m.src==='apipe')see(m,k,()=>{const all=S.apipe;S.apipe=[it];it.due=Math.min(it.due,S.t);try{_as()}finally{S.apipe=all.filter(x=>x!==it)}});
  else if(m.src==='ob')runOb(it,k,R)}
 finally{clear(l)}}
/* i voti sui testi altrui non avevano un esito visibile: ora sì */
function see(m,k,f){const c=CAP={};const had=(S.passed||[]).length;try{f()}finally{CAP=null}
 if(mode()==='no')return;const l=m.l;
 if(!c.vt){openModal({kind:'msg',kick:'Parlamento',t:'Il voto non si tiene',tx:(S.log[0]&&S.log[0].s)||''});return}
 const ok=c.vt.pass&&(l.elec||(S.passed||[]).length>had||S.passed.includes(l.id));
 if(S.vover)S.vover[l.id]=k;openModal({kind:'vote',l:l.id,vt:ok===c.vt.pass?c.vt:{...c.vt,pass:false},lname:lawName(l),note:'Il tuo gruppo: '+SN[k].toLowerCase()+'. '+(ok?'Il testo del governo diventa legge.':c.vt.pass?'Approvata in aula, ma il testo non entra in vigore.':(c.vt.note||'Il governo non trova i voti.'))})}
/* ---------- le leggi del tuo governo ---------- */
const _pv=pipeVote;pipeVote=function(it){if(!on()||!pmMe()||!it||!it.l)return _pv.apply(this,arguments);
 if(it.vch&&it.vr===(it.rounds||0)){force(it.l,it.vch,it.vnt);try{return _pv(it)}finally{clear(it.l)}}
 ask({src:'pipe',id:it.id,l:it.l})};
const _pc=pipeConvert;pipeConvert=function(it){if(!on()||!pmMe()||!it||!it.l)return _pc.apply(this,arguments);ask({src:'conv',id:it.id,l:it.l})};
const _cs=costitStep;costitStep=function(id){const l=getLaw(id),st=(S.costit&&S.costit[id])||{stage:1};
 if(!on()||!pmMe()||!l||S.cap<(l.cap||2)||['ref','refc','wait','next','ratify'].includes(st.stage)||(CID()==='IT'&&st.stage===2&&S.t<=st.t)||(S.modal&&S.modal.kind==='voto136'))return _cs.apply(this,arguments);
 let vt=null;try{vt=cVotePreview(l)}catch(e){}if(!vt||!vt.ch||!vt.ch.length)return _cs.apply(this,arguments);
 ask({src:'cost',id,l})};
/* ---------- le tue proposte dai banchi dell'opposizione, o da alleato ---------- */
const _oa=oppAction;oppAction=function(k,arg){
 if(on()&&(k==='oppbill'||k==='demand')&&S.cap>=(k==='oppbill'?2:1)){const l=draftOf(arg);if(k==='oppbill'||support(S.gov.pm,l)>4)return ask({src:'mia',id:arg,l,act:k,opp:k==='oppbill'})}
 return _oa.apply(this,arguments)};
/* ---------- i testi del governo altrui ---------- */
const _as=apipeStep;apipeStep=function(){
 if(!on()||pmMe()||!(S.apipe||[]).length)return _as.apply(this,arguments);
 const due=S.apipe.filter(it=>it.pm===S.gov.pm&&S.t>=it.due),rest=S.apipe.filter(it=>!due.includes(it));
 S.apipe=rest;_as();S.apipe=S.apipe.concat(due);
 due.forEach(it=>ask({src:'apipe',id:it.id,l:it.sc!==1?pScale(it.l,it.sc):it.l,p:null,by:it.pm}))};
const _pa=proposeLawAI;proposeLawAI=function(l){if(on()&&!pmMe()&&l&&l.elec){ask({src:'elec',id:l.id,l,by:S.gov.pm});return false}return _pa.apply(this,arguments)};
/* ---------- nuove: le proposte degli altri partiti arrivano davvero in aula ---------- */
function draftBill(sure){if(!live()||S.obill||(S.regime&&S.regime!=='dem')||(S.elecT!=null&&S.elecT-S.t<2)||(!sure&&(S.ob0||[]).length&&RNG()>.75))return;
 const gp=[S.gov.pm,...govPartners()],ok=p=>p!==S.me&&p!=='TEC'&&!S.P[p].np&&!S.P[p].abst&&!S.P[p].indep&&(S.seats[p]||0)>0;
 const al=pmMe()?govPartners().filter(ok):[],op=PIDS().filter(p=>ok(p)&&!gp.includes(p)),ally=al.length>0&&(!op.length||RNG()<.35),L=ally?al:op;if(!L.length)return;
 let r=RNG()*L.reduce((a,p)=>a+Math.sqrt(S.seats[p]),0),p=L[0];for(const q of L){r-=Math.sqrt(S.seats[q]);if(r<=0){p=q;break}}
 const busy=id=>(S.apipe||[]).some(x=>x.id===id)||(S.pipe||[]).some(x=>x.id===id||(x.l0&&x.l0.id===id)||(x.l&&x.l.id===id))||(S.ob0||[]).includes(id);
 const c=LAWS.filter(l=>lawAvail(l)&&!S.passed.includes(l.id)&&!l.ct&&!l.elec&&!l.br&&!l.rep&&l.g&&!S.blocked[l.id]&&!busy(l.id)).map(l=>({l,s:support(p,l,p)+RNG()*2})).sort((a,b)=>b.s-a.s).slice(0,8);
 if(!c.length||c[0].s<6)return;const b=c[Math.floor(RNG()*c.length)].l,l=aiDraft(b,p);
 S.obill={id:l.id,l,p,ally:ally?1:0,t0:S.t,due:S.t+1};S.ob0=[l.id,...(S.ob0||[])].slice(0,12);
 logm(pn(p)+' porta in Parlamento «'+lawName(l)+'». Si vota alla fine del prossimo trimestre: '+(on()?'decidi il voto del tuo gruppo dall’Aula.':'non hai seggi, quindi non voti.'));newsAdd('event',{t:pn(p)+' presenta una legge in Parlamento',c:lawName(l)},1)}
function stepBill(){const b=S.obill;if(!b)return;if(!S.gov||!S.P[b.p]||S.passed.includes(b.id)||(b.ally?!(pmMe()&&govPartners().includes(b.p)):[S.gov.pm,...govPartners()].includes(b.p))){S.obill=null;return}
 if(S.t>=b.due&&live()&&!on())return runOb(b,'a',[]);
 if(S.t>=b.due&&on())ask({src:'ob',id:b.id,l:b.l,p:b.p,ally:b.ally})}
function runOb(b,k,R){const l=b.l,vt=voteLaw(l,b.p,b.ally?{real:true}:{opp:true,real:true});S.obill=null;{const c=vt.ch[0];S.obh=[{n:lawName(l),p:b.p,ally:b.ally,t:S.t,ok:vt.pass?1:0,y:c.yes,no:c.no},...(S.obh||[])].slice(0,8)}let n='Il tuo gruppo: '+SN[k].toLowerCase()+'. ';
 if(vt.pass){applyLaw(l,false);afterPass(l);ch(b.p,.12);if(!b.ally)ch(S.gov.pm,-.08);n+=b.ally?'La proposta di '+pn(b.p)+' diventa legge.':'Passa una legge che il governo non aveva scritto.';logm('Passa la proposta di '+pn(b.p)+': '+lawName(l)+'.');newsAdd('event',{t:'Passa la legge di '+S.P[b.p].name,c:lawName(l)},1.6)}
 else{n+=vt.note||('La proposta di '+pn(b.p)+' è respinta.');logm('Respinta la proposta di '+pn(b.p)+' su «'+lawName(l)+'».')}
 if(mode()==='no'||!on())return;if(S.vover)S.vover[l.id]=k;openModal({kind:'vote',l:l.id,vt,lname:lawName(l),note:n})}
const _q=quarterPendLaws;quarterPendLaws=function(){const r=_q.apply(this,arguments);try{stepBill();draftBill()}catch(e){console.log('136q',e.message)}return r};
/* ---------- la finestra ---------- */
const stale=()=>{const m=S&&S.modal;if(!m||m.kind!=='voto136')return false;return !on()||!itOf(m)||((m.src==='pipe'||m.src==='conv'||m.src==='cost')&&!pmMe())||((m.src==='apipe'||m.src==='elec')&&S.gov.pm!==m.by)};
const who=m=>m.src==='conv'?'Decreto del tuo governo da convertire':m.src==='cost'?'Riforma costituzionale del tuo governo':m.src==='pipe'?'Legge del tuo governo':m.src==='mia'?'La tua proposta':m.src==='ob'?'Proposta di '+pn(m.p)+(m.ally?', tuo alleato':', opposizione'):'Testo del governo · '+pn(m.by);
const modeRow=()=>`<div class="note" style="margin-top:14px">Quando vuoi decidere tu il voto?</div><div class="row wrapr" style="gap:6px;margin-top:6px">${Object.keys(MODE).map(k=>`<button class="btn sm ${mode()===k?'on pri':''}" data-a="vmode136" data-v="${k}">${MODE[k]}</button>`).join('')}</div>`;
function win(){const m=S.modal,l=m.l,F=fore(m),d=decisive(F),sz=(S.seats[S.me]||0),b=getLaw(l.id)||l;
 const k=SN[m.sel]?m.sel:m.nt,v=F[k],R=fx(m,k,F);
 const seg=x=>{const w=F[x];return `<button class="vs143 ${x} ${x===k?'on':''}" data-a="vsel136" data-v="${x}" aria-pressed="${x===k}"><b>${SN[x]}</b><small>${w?(w.pass?'passa':'non passa'):'—'}</small></button>`};
 return `<div class="kick">Aula · voto · ${E_(who(m))}</div><h2>${E_(lawName(l))}</h2><div class="tx143" style="margin:4px 0 0">${E_(b.d||l.d||'')}</div>${v?window.hemi143(v,{prev:1}):''}<div class="tx143" style="margin-top:6px">È una previsione: qualche voto può cambiare.</div><div class="st143"><div style="margin-bottom:8px"><b>Come vota il tuo gruppo?</b> <span class="tx143">${sz} ${sz===1?'seggio':'seggi'} · ${d?'<b>decidono l’esito</b>':'l’esito non cambia'}</span></div><div class="vg143" role="group" aria-label="Come vota il tuo gruppo">${['y','a','n'].map(seg).join('')}</div><div class="tx143" style="margin:8px 0">${k===m.nt?'<b>Linea del partito.</b> ':''}${R.length?R.map(x=>E_(x.t)).join(' · '):'Nessuna conseguenza interna.'}</div><button class="btn pri" data-a="voto136" data-v="${k}" style="width:100%">Vota: ${SN[k]}</button></div>${m.src==='mia'||m.src==='cost'?'<button class="btn" data-a="mclose" style="width:100%;margin-top:8px">Ripensaci: non si vota</button>':''}${modeRow()}`}
/* se il disegno della previsione non riesce, si vota lo stesso: la finestra non deve mai bloccare la partita */
function sicura(){try{return win()}catch(e){window.ERR136=e.stack;const m=S.modal;return `<div class="kick">Aula · voto</div><h2>${E_(lawName(m.l))}</h2><p class="lead" style="margin:10px 0 14px">Per questo voto la previsione non è disponibile.</p><div class="stack" style="gap:8px">${['y','a','n'].map(k=>`<button class="btn ${k===m.nt?'pri':''}" data-a="voto136" data-v="${k}">Vota: ${SN[k]}${k===m.nt?' · linea del partito':''}</button>`).join('')}</div>`}}
const _rm=renderModal;renderModal=function(){if(stale()){popModal();return renderModal()}return S&&S.modal&&S.modal.kind==='voto136'?'<div class="modal" role="dialog" aria-modal="true"><div class="box">'+sicura()+'</div></div>':_rm.apply(this,arguments)};
const _a=act;act=function(a,v){
 if(a==='voto136'){const m=S.modal;if(m&&m.kind==='voto136'&&SN[v]){S.modal=null;if(!(!on()||!itOf(m)))cast(m,v);if(!S.modal)popModal()}render();return}
 if(a==='vsel136'){if(S.modal&&S.modal.kind==='voto136'&&SN[v])S.modal.sel=v;render();return}
 if(a==='vmode136'){if(MODE[v]){S.askv=v;ls.set('pp_askv',v)}render();return}
 if(a==='vstance'&&S&&on()){const i=String(v).lastIndexOf(':'),id=v.slice(0,i),k=v.slice(i+1),it=(S.pipe||[]).concat(S.apipe||[],S.obill?[S.obill]:[]).find(x=>(x.l||x.l0||{}).id===id),l=it?it.l||it.l0:getLaw(id);if(!l||!SN[k])return;
  const nt=nat(l,S.obill&&S.obill.id===id?S.obill.p:null);S.vdec=S.vdec||{};S.vdec[id]=k;force(l,k,nt);if(it){delete it.vch}render();return}
 return _a.apply(this,arguments)};
/* ---------- scheda Aula ---------- */
const obHist=()=>{const H=S.obh||[];return H.length?`<table class="tbl"><tbody>${H.map(x=>`<tr><td>${E_(x.n)}<br><small class="muted">${E_(S.P[x.p]?pn(x.p):'')}${x.ally?' · alleato':' · opposizione'} · ${E_(seasonLabel(x.t))}</small></td><td class="r"><b class="${x.ok?'ok':'ko'}">${x.ok?'Approvata':'Respinta'}</b><br><small>${x.y} sì · ${x.no} no</small></td></tr>`).join('')}</tbody></table>`:''};
const OBT='<h3 style="margin:16px 0 8px">Proposte degli altri partiti</h3>';
function obCard(){const b=S.obill;if(!b||!S.P[b.p])return OBT+`<p class="note">${S.elecT!=null&&S.elecT-S.t<2?'Nessuna: a ridosso del voto il Parlamento non esamina altri testi.':'Nessuna in esame adesso. Quando un partito ne presenta una, la trovi qui e in «Da fare ora».'}</p>`+obHist();const m={src:'ob',id:b.id,l:b.l,p:b.p,ally:b.ally};m.nt=nat(b.l,b.p);const F=fore(m),k=(S.vdec&&S.vdec[b.id])||m.nt,v=F[k],bs=getLaw(b.id)||b.l;
 return OBT+`<div class="card" style="margin-bottom:10px"><div class="row sp wrapr"><b>${E_(lawName(b.l))}</b><span class="chip">Si vota entro ${E_(seasonLabel(b.due).toLowerCase())}</span></div><div class="note">${E_(bs.d||'')}</div><div class="row wrapr" style="gap:5px;margin:6px 0"><span class="chip">${E_(pn(b.p))}${b.ally?' · alleato':' · opposizione'}</span>${v?`<span class="chip ${v.pass?'up':'dn'}">Previsione: ${v.pass?'passa':'non passa'}</span>`:''}</div>${v?voteBar(v):''}<div class="row wrapr" style="gap:6px;margin-top:8px;align-items:center"><span class="note">Il tuo gruppo vota:</span>${['y','a','n'].map(x=>`<button class="btn sm ${k===x?'on pri':''}" data-a="vstance" data-v="${b.id}:${x}">${SN[x]}</button>`).join('')}</div><p class="note" style="margin-top:6px">${fx(m,k,F).map(x=>E_(x.t)).join(' · ')||'Nessuna conseguenza interna.'}</p></div>`+obHist()}
const _au=window.aulaTab;window.aulaTab=function(){const h=_au.apply(this,arguments);if(!on()){const o=S&&S.obill,x=live()?(o&&S.P[o.p]?OBT+`<div class="card"><b>${E_(lawName(o.l))}</b><p class="note">${E_(pn(o.p))} · si vota entro ${E_(seasonLabel(o.due).toLowerCase())}. Non hai seggi in Parlamento, quindi non voti.</p></div>`+obHist():obCard()):'';const i=h.lastIndexOf('<h3 style="margin:16px 0 8px">Ultimi voti');return i<0?h+x:h.slice(0,i)+x+h.slice(i)}const i=h.lastIndexOf('<h3 style="margin:16px 0 8px">Ultimi voti');const x=obCard();
 return `<div class="card" style="margin-bottom:10px"><h3>Il voto del tuo gruppo</h3><p class="note">Prima di ogni voto scegli tra sì, astensione e no. Se decidi già qui sotto, la finestra non si apre.</p>${modeRow()}</div>`+(i<0?h+x:h.slice(0,i)+x+h.slice(i))};
if(typeof calItems==='function'){const _ci=calItems;calItems=function(){const L=_ci.apply(this,arguments);const b=S&&S.obill;if(b&&S.P[b.p]&&b.due>=S.t){L.push({t:b.due,k:'Aula',txt:'Voto sulla proposta di '+pn(b.p)+': '+lawName(b.l)});L.sort((x,y)=>x.t-y.t)}return L}}
window.VOTO136={live,nat,fore,fx,on,mode,ask,draftBill,stepBill,decisive};
GUIDE131.push(()=>[['Come vota il tuo gruppo: sì, astensione, no','Prima di ogni voto in aula si apre una finestra con l’emiciclo: ogni puntino è un parlamentare, verde se vota sì, rosso se vota no, grigio se si astiene o è assente. Nel voto segreto si vedono i numeri, non chi ha votato. L’arco esterno mostra i partiti, il tuo è più spesso. Tocca Sì, Astensione o No per vedere come cambia l’aula, poi conferma. La finestra vale per le leggi del tuo governo, per le tue proposte dall’opposizione, per i testi del governo altrui, per le riforme costituzionali e per le proposte che gli altri partiti portano in Parlamento. Per ogni scelta vedi se il testo passa e che cosa ti costa. La «linea del partito» è il voto che i tuoi si aspettano: andarci contro toglie unità. Votare contro una legge tua si può, ma alleati e giornali non lo capiranno. Se sei alleato di governo, un no guasta i rapporti con chi lo guida; se sei all’opposizione e i tuoi voti fanno cadere un testo, il colpo è tutto tuo. Dalla scheda Aula puoi decidere in anticipo e scegliere quando essere avvisato: sempre, solo se i tuoi voti cambiano l’esito, oppure mai. Sulla questione di fiducia il tuo gruppo vota sempre sì, perché un no farebbe cadere il tuo governo: per lasciare ci sono le dimissioni.']]);
})();
