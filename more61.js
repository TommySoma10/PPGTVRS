/* ===== v61: emendamenti in aula, collegi, corruzione e accordi di voto, modalità segretario ===== */
(function(){
const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const f2=x=>(Math.round(x*100)/100).toString().replace('.',',');

/* ---------- A) Manovra: esame in aula voce per voce ---------- */
function bdaItems(m){
 const items=[];if(m.man0&&S.pbd)S.pbd={...S.pbd,man:{...m.man0},meas:[...m.meas0]};const eff=bdEff();
 BL.forEach(l=>{const dl=+(eff[l.k]-bdCur(l)).toFixed(3);if(Math.abs(dl)>=.005)items.push({id:'l:'+l.k,t:'line',k:l.k,nm:l.nm,dl,src:'gov',push:0,st:'in'})});
 bdMeas().forEach(id=>items.push({id:'m:'+id,t:'meas',k:id,nm:BMK[id].nm,src:'gov',push:0,st:'in'}));
 (m.dem||[]).forEach((x,i)=>{const gov=x.acc===true;/* v186: in aula arrivano anche quelli dell’opposizione che non hai accolto */if(gov||x.op)items.push({id:'d:'+i,t:'dem',i,k:x.k,amt:x.amt,ch:x.n186?MAN206.righe(x):null,mid:x.t==='misura'?x.id:null,nm:'Emendamento di '+pn(x.p)+': '+demLabel(x),src:x.p,gov,push:0,st:'in'})});
 if((m.dem||[]).some(x=>x.n186))return items;
 const inGov=govParties().concat(S.gov.sup||[]);
 PIDS().filter(p=>p!==S.me&&!inGov.includes(p)&&!S.P[p].np&&!S.P[p].fixed&&(S.seats[p]||0)/CS()>=.06).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0)).slice(0,3).forEach(p=>{
  const P=S.P[p];const pool=P.pos[0]<=-2?BL.filter(l=>['wel','san','ist','pen'].includes(l.agg)):P.pos[0]>=3?BL.filter(l=>TAX[l.agg]):BL.filter(l=>SPEND[l.agg]);
  if(!pool.length)return;const l=pool[Math.floor(RNG()*pool.length)];const sg=TAX[l.agg]?-1:1;const dl=+(sg*(.1+Math.floor(RNG()*3)*.05)).toFixed(2);
  items.push({id:'o:'+p+':'+l.k,t:'line',k:l.k,nm:'Emendamento di '+pn(p)+': '+l.nm,dl,src:p,push:0,st:'in'})});
 return items}
function bdaPv(it,m){const sv=S.pbd,si=S.inSubmit;S.inSubmit=true;const ph=sv&&sv.phase;
 try{
  if(it.t==='dem'&&it.ch){const man={};it.ch.forEach(([k,v])=>{const l=BL.find(x=>x.k===k);if(l)man[k]=+(bdCur(l)+v).toFixed(3)});S.pbd={man,meas:[],phase:ph};return budgetPreview(bdDraft())}
  if(it.t==='dem'){const d={...S.budget};d[it.k]=clamp(+(d[it.k]+it.amt).toFixed(2),-2,2);S.pbd={man:{},meas:[],phase:ph};return budgetPreview(d)}
  const l=it.t==='line'?BL.find(x=>x.k===it.k):null;
  S.pbd=it.t==='line'?{man:{[it.k]:+(bdCur(l)+it.dl).toFixed(3)},meas:[],phase:ph}:{man:{},meas:[it.k],phase:ph};
  return budgetPreview(bdDraft())
 }finally{S.pbd=sv;S.inSubmit=si}}
function bdaVote(it,m,real){const pv=bdaPv(it,m);const gv=it.src==='gov'||it.gov;const pm=S.gov.pm;const bias={};
 if(it.push){const f=it.push*1.5;[pm].concat(S.gov.cab||[],S.gov.sup||[]).forEach(p=>bias[p]=(bias[p]||0)+f)}
 S.bdem=Object.keys(bias).length?bias:null;
 try{return voteLaw(pv.law,gv?null:it.src,{real:!!real,prev:!real})}finally{S.bdem=null}}
window.bdAulaModal=function(m){
 const done=!!m.res;
 let h=`<div class="kick">Sessione di bilancio</div><h2>${done?'Esito dei voti sugli emendamenti':'Esame in aula, voce per voce'}</h2>`;
 if(!done){
  h+=`<p class="lead" style="margin:10px 0">Ogni voce della manovra e ogni emendamento si vota da solo. Le voci bocciate escono dal testo, quelle approvate restano. Poi si vota il testo finale. Per gli emendamenti dell’opposizione puoi chiedere alla maggioranza di sostenerli o di contrastarli.</p><div class="stack" style="gap:8px">`;
  m.items.forEach((it,i)=>{const vt=it.st==='in'?bdaVote(it,m,false):null;const own=it.src==='gov'||it.gov;
   h+=`<div style="border:1px solid var(--line);border-radius:6px;padding:10px;${it.st==='out'?'opacity:.5':''}"><b>${esc(it.nm)}</b>${it.t==='line'?`<div class="note">${it.dl>0?'+':''}${f2(it.dl)}% del PIL (${mld(Math.abs(it.dl))})</div>`:''}`;
   if(vt)h+=`<div class="note" style="margin-top:4px">Previsione: ${vt.yes} sì · ${vt.no} no · <b class="${vt.pass?'':'ko'}">${vt.pass?'passa':'non passa'}</b>${it.push?` · la maggioranza ${it.push>0?'sostiene':'contrasta'}`:''}</div>`;
   else h+=`<div class="note">Ritirato</div>`;
   h+=`<div class="row wrapr" style="gap:6px;margin-top:6px">${own?`<button class="btn sm" data-a="bda" data-v="out:${i}">${it.st==='out'?'Rimetti in aula':'Ritira'}</button><button class="btn sm ${it.push>0?'on':''}" data-a="bda" data-v="push:${i}:1">Spingi gli alleati</button>`:`<button class="btn sm ${it.push>0?'on':''}" data-a="bda" data-v="push:${i}:1">Sostieni</button><button class="btn sm ${it.push<0?'on':''}" data-a="bda" data-v="push:${i}:-1">Contrasta</button>`}</div></div>`});
  if(!m.items.length)h+='<p class="note">Non hai modificato nessuna voce: c’è solo il voto sul testo.</p>';
  h+=`</div><div class="stack" style="margin-top:12px"><button class="btn pri" data-a="bda" data-v="run" ${S.cap<2?'disabled':''}>Vota gli emendamenti, poi il testo · 2</button><button class="btn" data-a="bda" data-v="back">Torna alla bozza</button></div>`}
 else{
  h+=`<div class="stack" style="gap:6px;margin:10px 0">${m.res.map(r=>`<div class="row sp" style="gap:8px"><span style="min-width:0">${esc(r.nm)}</span><span class="chip ${r.pass?'up':'dn'}">${r.pass?'Approvato':'Bocciato'} ${r.yes}-${r.no}</span></div>`).join('')}</div><p class="note">${m.res.filter(r=>r.pass).length} voci approvate su ${m.res.length}. Il testo emendato va al voto finale.</p><button class="btn pri" data-a="bda" data-v="final" style="width:100%">Voto finale sul testo</button>`}
 return h};
function bdaAct(v){const p=v.split(':');const m=S.modal;
 if(p[0]==='open'){if(!m||m.kind!=='manovra'||S.cap<2||S.budgetTry===S.t)return;S.modal={kind:'bdaula',mm:m,items:bdaItems(m),res:null};render();return}
 if(!m||m.kind!=='bdaula')return;
 if(p[0]==='back'){S.modal=m.mm;render();return}
 if(p[0]==='out'){const it=m.items[+p[1]];it.st=it.st==='out'?'in':'out';render();return}
 if(p[0]==='push'){const it=m.items[+p[1]];it.push=it.push===+p[2]?0:+p[2];render();return}
 if(p[0]==='run'){if(S.cap<2||S.budgetTry===S.t)return;S.cap--;
  const res=[];const keepMeas=[];const man={};const dem=m.mm.dem;const delta={};
  m.items.forEach(it=>{if(it.st!=='in')return;const vt=bdaVote(it,m,true);res.push({nm:it.nm,pass:vt.pass,yes:vt.yes,no:vt.no});
   if(it.t==='dem'){dem[it.i].acc=vt.pass;return}if(!vt.pass)return;
   if(it.t==='line')delta[it.k]=(delta[it.k]||0)+it.dl;else if(it.t==='meas')keepMeas.push(it.k)});
  m.items.forEach(it=>{if(it.st==='out'&&it.t==='dem')dem[it.i].acc=dem[it.i].op?null:false});
  BL.forEach(l=>{if(delta[l.k]!=null)man[l.k]=+(bdCur(l)+delta[l.k]).toFixed(3)});
  S.pbd={man,meas:keepMeas,phase:S.pbd&&S.pbd.phase};if(m.mm.man0){m.mm.man0={...man};m.mm.meas0=[...keepMeas]}
  const si=S.inSubmit;S.inSubmit=true;try{m.mm.d=bdDraft()}finally{S.inSubmit=si}
  /* gli alleati che si vedono bocciare un emendamento ci rimangono male */
  m.items.forEach((it,i)=>{if(it.dem&&res.length){}});
  m.res=res;logm('Esame in aula della manovra: '+res.filter(r=>r.pass).length+' voci approvate su '+res.length+'.');render();return}
 if(p[0]==='final'){S.modal=m.mm;budgetFinal(false);return}
}
window.bdaAct=bdaAct;
const _mm=manovraModal;manovraModal=function(m){let h=_mm.apply(this,arguments);return h.replace('<button class="btn" data-a="mclose">Torna alla bozza</button>',`<button class="btn" data-a="bda" data-v="open" ${S.cap<2?'disabled':''}>Esame in aula voce per voce · 2 <span class="muted">(ogni voce e ogni emendamento ha il suo voto)</span></button><button class="btn" data-a="mclose">Torna alla bozza</button>`)};

/* ---------- B) Collegi uninominali e gerrymandering ---------- */
function colPlan(d){const c=CO();const rs=d.mode==='pop'?popDist(d.sizeC-(d.estC||0),'C'):d.rsC;const regs=c.regions.filter(r=>!r.fixed);
 const rw={};const multi=[];regs.forEach(r=>{const n=rs[r.id]!=null?rs[r.id]:r.seats;if(n>1){rw[r.id]=n;multi.push(r)}});
 const tot=Object.values(rw).reduce((a,b)=>a+b,0);const nUni=Math.round(tot*d.uni/100);return {rw,nUni,multi,auto:nUni?largestRem(rw,nUni):{}}}
window.colPlan=colPlan;window.colFix=function(col,rw,nUni){const o={};let s=0;Object.keys(rw).forEach(r=>{o[r]=clamp(Math.round(col[r]||0),0,rw[r]);s+=o[r]});
 let g=0;while(s>nUni&&g++<500){const r=Object.keys(o).sort((a,b)=>o[b]-o[a])[0];if(!o[r])break;o[r]--;s--}
 g=0;while(s<nUni&&g++<500){const r=Object.keys(o).filter(x=>o[x]<rw[x]).sort((a,b)=>(rw[b]-o[b])-(rw[a]-o[a]))[0];if(!r)break;o[r]++;s++}
 return o};
window.gerryAdj=function(v,rid,law){const g=law.gm&&law.gm[rid];if(!g)return v;const o={...v};(g.up||[]).forEach(p=>{if(o[p]!=null)o[p]*=1+.09*g.i});(g.dn||[]).forEach(p=>{if(o[p]!=null)o[p]*=1-.08*g.i});return o};
const GM=['none','me','gov','opp'];const GML={none:'Neutro',me:'A favore del mio partito',gov:'A favore della maggioranza',opp:'Contro il primo partito rivale'};
window.colPanel=function(d,c){if(!(d.uni>0))return '';const pl=colPlan(d);if(!pl.nUni||!pl.multi.length)return '';
 const col=colFix(d.col||pl.auto,pl.rw,pl.nUni);const gm=d.gm||{};
 return `<div class="sep"></div><b>Collegi uninominali</b><p class="note">I ${pl.nUni} collegi sono ripartiti tra le ${unitN(true).toLowerCase()}: puoi spostarli. Per ognuna puoi anche ridisegnare i confini a favore di una parte. Un disegno di parte porta seggi, ma l’opposizione protesta e la Corte costituzionale può annullarlo.</p><div class="scroll"><table class="tbl"><thead><tr><th>${esc(unitN())}</th><th class="r">Collegi</th><th>Disegno dei confini</th></tr></thead><tbody>${pl.multi.map(r=>{const g=gm[r.id]||{m:'none',i:2};return `<tr><td>${esc(r.name)}</td><td class="r" style="white-space:nowrap"><button class="btn sm" data-a="colset" data-v="${r.id}:-1">−</button> <b class="mono">${col[r.id]}</b> <button class="btn sm" data-a="colset" data-v="${r.id}:1">+</button></td><td><button class="btn sm ${g.m!=='none'?'on':''}" data-a="gmset" data-v="${r.id}:cyc">${GML[g.m]}</button>${g.m!=='none'?` <button class="btn sm" data-a="gmset" data-v="${r.id}:int">Intensità ${g.i}/3</button>`:''}</td></tr>`}).join('')}</tbody></table></div>`};
function x61act(a,v){const d=S.ui&&S.ui.ld;if(!d)return;const p=v.split(':');const pl=colPlan(d);
 if(a==='colset'){const r=p[0],dl=+p[1];const col=colFix(d.col||pl.auto,pl.rw,pl.nUni);
  if(dl>0){if(col[r]>=pl.rw[r])return;const from=Object.keys(col).filter(x=>x!==r&&col[x]>0).sort((a,b)=>col[b]-col[a])[0];if(!from)return;col[from]--;col[r]++}
  else{if(col[r]<=0)return;const to=Object.keys(col).filter(x=>x!==r&&col[x]<pl.rw[x]).sort((a,b)=>(pl.rw[b]-col[b])-(pl.rw[a]-col[a]))[0];if(!to)return;col[r]--;col[to]++}
  d.col=col}
 if(a==='gmset'){d.gm=d.gm||{};const g=d.gm[p[0]]||{m:'none',i:2};if(p[1]==='cyc')g.m=GM[(GM.indexOf(g.m)+1)%GM.length];else g.i=g.i%3+1;d.gm[p[0]]=g}
 render()}
window.x61act=x61act;
const _id=initDraft;initDraft=function(){const d=_id.apply(this,arguments);const L=LAW();d.col=L.col?{...L.col}:null;d.gm={};return d};
const _bl=buildLaw;buildLaw=function(d){const L=_bl.apply(this,arguments);
 if(d.col)L.col={...d.col};
 const gm={};const mine=(S.coal&&S.coal.find(cl=>cl.includes(S.me)))||[S.me];const gp=govParties().concat(S.gov?S.gov.sup||[]:[]);
 const riv=PIDS().filter(p=>!gp.includes(p)&&p!==S.me&&!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];
 const rivC=riv?((S.coal&&S.coal.find(cl=>cl.includes(riv)))||[riv]):[];
 Object.keys(d.gm||{}).forEach(r=>{const g=d.gm[r];if(!g||g.m==='none')return;gm[r]=g.m==='me'?{up:mine.slice(),dn:[],i:g.i}:g.m==='gov'?{up:gp.slice(),dn:[],i:g.i}:{up:[],dn:rivC.slice(),i:g.i}});
 if(Object.keys(gm).length){L.gm=gm;L.desc=(L.desc||'')+' Confini dei collegi ridisegnati in '+Object.keys(gm).length+' aree.'}
 return L};
const _apL=applyLaw;applyLaw=function(l,byPlayer){const r=_apL.apply(this,arguments);
 try{if(l&&l.elec){const L=LAWK(l.elec);if(L&&L.gm&&Object.keys(L.gm).length){const g=Object.values(L.gm).reduce((a,x)=>a+x.i,0);
  ch(S.me,-.04*g);newsAdd('event',{t:'Collegi ridisegnati: è gerrymandering?',c:'Le opposizioni gridano allo scandalo'},2.2);logm('Il disegno dei collegi fa discutere: «Confini fatti su misura».');
  S.gcourt={key:l.elec,t:S.t+2,risk:clamp(.07*g,.1,.65)}}}}catch(e){}return r};

/* ---------- C) Corruzione, accordi di voto, destabilizzazione ---------- */
const _sup=support;support=function(p,l,pr,o){let s=_sup.apply(this,arguments);
 if(S&&S.vd&&S.vd.length&&l){const meSide=pr===S.me||(pr==null&&S.gov&&S.gov.pm===S.me);if(meSide){const d=S.vd.find(x=>x.p===p&&x.until>=S.t);if(d)s+=d.b}}return s};
const _neg=negotiate;negotiate=function(k,p){if(k!=='vscambio'&&k!=='corr'&&k!=='destab')return _neg.apply(this,arguments);
 initPrel();if(!S.P[p]||S.negT[p]===S.t)return;const cost=k==='vscambio'?1:2;if(S.cap<cost)return;
 S.cap-=cost;S.negT[p]=S.t;S.crepe=S.crepe||{};S.heat=S.heat||0;S.vd=S.vd||[];const w=willing(p,S.me);const P=S.P[p];
 if(k==='vscambio'){
  if(RNG()*100<w*.7+4){S.vd=S.vd.filter(d=>d.p!==p);S.vd.push({p,until:S.t+3,b:3});const dem=demandFor(p);if(dem&&!S.deals.some(d=>d.p===p&&d.type==='law'))S.deals.push({p,type:'law',id:dem,until:S.t+6});bump(p,S.me,5);
   logm('Accordo di voto con '+pn(p)+': per tre trimestri sosterrà le tue leggi e la manovra'+(dem?'; in cambio ti sei impegnato su «'+lawName(getLaw(dem))+'»':'')+'.')}
  else{bump(p,S.me,-3);logm(P.leader+' ('+pn(p)+') rifiuta l’accordo di voto.')}return}
 if(k==='corr'){
  const seats=S.seats[p]||0;if(seats<2){S.cap+=cost;return}
  const pr=clamp(.5-w/300+(S.crepe[p]||0)*.08,.15,.8);const n=Math.min(seats-1,1+Math.floor(RNG()*2));
  if(RNG()<pr){S.seats[p]-=n;S.seats[S.me]=(S.seats[S.me]||0)+n;syncMPs();S.heat+=1.6*n;bump(p,S.me,-9);ch(p,-.08);
   logm(n+(n===1?' deputato lascia ':' deputati lasciano ')+pn(p)+' e passa'+(n===1?'':'no')+' con te.');
   newsAdd('event',{t:'Cambio di casacca: '+n+(n===1?' deputato':' deputati')+' da '+pn(p)+' a '+pn(S.me),c:'Si parla di promesse di incarichi e denaro'},2.4);
   openModal({kind:'msg',kick:'Mercato dei parlamentari',t:'Hai convinto '+n+(n===1?' deputato':' deputati'),tx:'Incarichi, collegi sicuri e qualche favore: '+n+(n===1?' parlamentare di ':' parlamentari di ')+pn(p)+(n===1?' passa':' passano')+' al tuo gruppo. Il rischio che la procura se ne accorga cresce: il rischio scandalo è ora del '+Math.round(clamp(S.heat*.07,0,.6)*100)+'% a trimestre.'})}
  else{S.heat+=.8;bump(p,S.me,-12);logm('Tentativo di comprare deputati di '+pn(p)+' fallito: la cosa trapela e i rapporti si guastano.')}return}
 if(k==='destab'){
  S.crepe[p]=Math.min(4,(S.crepe[p]||0)+1);ch(p,-.06);
  if(RNG()<.25){bump(p,S.me,-14);ch(S.me,-.12);S.heat+=.5;newsAdd('event',{t:pn(p)+' accusa '+pn(S.me)+' di manovre per dividerlo',c:'Dossier e fughe di notizie'},1.8);logm('La manovra per dividere '+pn(p)+' viene scoperta: ti accusano di giocare sporco.')}
  else logm('Alimenti i dissidenti di '+pn(p)+': il partito comincia a scricchiolare.');return}
};
const _rt=rapTab;rapTab=function(){let h=_rt.apply(this,arguments);const m=/data-v="polem:([A-Za-z0-9_]+)"/.exec(h);if(!m)return h;const sel=m[1];const done=S.negT[sel]===S.t;const vd=(S.vd||[]).find(d=>d.p===sel&&d.until>=S.t);
 const btns=`<button class="btn sm" data-a="neg" data-v="vscambio:${sel}" ${done||S.cap<1||vd?'disabled':''}><b>Accordo di voto · 1</b><span>${vd?'Attivo fino a '+seasonLabel(vd.until).toLowerCase():'Vota con te per tre trimestri; tu ti impegni su una sua legge'}</span></button>${(S.seats[sel]||0)>=2?`<button class="btn sm" data-a="neg" data-v="corr:${sel}" ${done||S.cap<2?'disabled':''}><b>Compra deputati · 2</b><span>Incarichi e denaro: alcuni passano con te. Rischio di scandalo (ora ${Math.round(clamp((S.heat||0)*.07,0,.6)*100)}% a trimestre)</span></button>`:''}<button class="btn sm" data-a="neg" data-v="destab:${sel}" ${done||S.cap<2?'disabled':''}><b>Fomenta le divisioni · 2</b><span>Aiuti i dissidenti del suo partito: può arrivare una scissione${(S.crepe||{})[sel]?' (tensione '+S.crepe[sel]+'/4)':''}</span></button>`;
 return h.replace('<button class="btn sm" data-a="neg" data-v="polem:'+sel,btns+'<button class="btn sm" data-a="neg" data-v="polem:'+sel)};

/* ---------- D) Modalità segretario di partito ---------- */
const _ng=newGame;newGame=function(cid,pid,mode){const seg=mode==='seg';const r=_ng.call(this,cid,pid,seg?'now':mode);if(seg&&S)segInit();return r};
function regShare(r){try{return (computeShares().reg[r]||{})[S.me]||0}catch(e){return .2}}
function segInit(){const sh=(computeShares().nat||{})[S.me]||.15;const loc={},lq={};CO().regions.filter(r=>!r.fixed).forEach(r=>{loc[r.id]=Math.round(clamp(regShare(r.id)*140+8,8,85));lq[r.id]=50});
 S.seg={on:true,mem:Math.round(40+sh*1100),funds:8,loc,lq,conf:62,low:0,cong:S.t+10,prevSh:sh,act:{},evalT:S.lastRes?S.lastRes.t:-1,warned:0,hist:[]};
 logm('Sei il segretario di '+me().name+'. La direzione può sfiduciarti: tieni d’occhio fiducia, iscritti e conti.')}
function segCards(){const g=S.seg;const regs=CO().regions.filter(r=>!r.fixed);const can=k=>S.cap>=1&&g.act[k]!==S.t;
 const bar=(v,c)=>`<div class="meter"><i style="width:${clamp(v,0,100)}%;background:${c}"></i></div>`;
 const cc=g.conf<30?'var(--bad)':g.conf<50?'var(--warn,#c90)':'var(--accent)';
 return `<div class="card span"><h3>Segreteria</h3><div class="row sp"><span>Fiducia della direzione</span><b class="mono ${g.conf<30?'ko':g.conf<50?'wa':''}">${Math.round(g.conf)}</b></div>${bar(g.conf,cc)}<p class="note">${g.conf<30?'Rischio concreto di sfiducia: se resta bassa la direzione si riunisce e ti manda a casa.':'Dipende da sondaggi, unità del partito, conti e risultati elettorali. Sotto 30 per due trimestri la direzione vota la sfiducia.'}</p><div class="row sp wrapr" style="margin-top:6px"><span>Iscritti: <b>${g.mem}.000</b></span><span>Fondi: <b class="${g.funds<0?'ko':''}">${f2(g.funds)} mln</b></span><span>Prossimo congresso: <b>${seasonLabel(g.cong).toLowerCase()}</b></span></div>
 <div class="lbl" style="margin-top:10px">Azioni di partito</div><div class="opts">
 <button class="btn sm" data-a="seg" data-v="tess" ${can('tess')?'':'disabled'}><b>Campagna di tesseramento · 1</b><span>Più iscritti e radicamento. Costa 1 mln</span></button>
 <button class="btn sm" data-a="seg" data-v="festa" ${can('festa')?'':'disabled'}><b>Festa nazionale · 1</b><span>Unità del partito, qualche incasso</span></button>
 <button class="btn sm" data-a="seg" data-v="fondi" ${can('fondi')?'':'disabled'}><b>Raccolta fondi · 1</b><span>Entrano soldi. C’è sempre il rischio di finanziamenti opachi</span></button>
 <button class="btn sm" data-a="seg" data-v="quadri" ${can('quadri')?'':'disabled'}><b>Scuola di formazione · 1</b><span>Candidati più preparati. Costa 1 mln</span></button>
 <button class="btn sm" data-a="seg" data-v="l_rad" ${S.cap>=2&&g.act.liste!==S.t?'':'disabled'}><b>Liste: candidati radicati · 2</b><span>Più voti sul territorio, la base apprezza</span></button>
 <button class="btn sm" data-a="seg" data-v="l_civ" ${S.cap>=2&&g.act.liste!==S.t?'':'disabled'}><b>Liste: volti civici e di bandiera · 2</b><span>Più voti nelle città, ma i quadri storici protestano</span></button>
 <button class="btn sm" data-a="seg" data-v="l_fed" ${S.cap>=2&&g.act.liste!==S.t?'':'disabled'}><b>Liste: i fedelissimi · 2</b><span>Compatti e leali, ma meno competitivi</span></button></div></div>
 <div class="card"><h3>Sul territorio</h3><div class="stack" style="gap:6px">${regs.map(r=>`<div><div class="row sp"><span>${esc(r.name)}</span><span class="mono">${g.loc[r.id]} · liste ${Math.round(g.lq[r.id])}</span></div>${bar(g.loc[r.id],'var(--accent)')}</div>`).join('')}</div><p class="note">Radicamento della struttura e qualità delle liste per ${esc(unitN(true).toLowerCase())}. Le liste pesano nel voto.</p></div>`}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);if(S&&S.seg&&S.seg.on)h=h.replace('<div class="grid g2">','<div class="grid g2">'+segCards());return h};
function segAct(v){const g=S.seg;if(!g||!g.on)return;const p=v.split(':');const k=p[0];
 const spend=(n,key)=>{if(S.cap<n||(key&&g.act[key]===S.t))return false;S.cap-=n;if(key)g.act[key]=S.t;return true};
 if(k==='tess'&&spend(1,'tess')){g.funds-=1;const x=Math.round(g.mem*(.05+RNG()*.07));g.mem+=x;Object.keys(g.loc).forEach(r=>g.loc[r]=clamp(g.loc[r]+2+RNG()*3,0,95));logm('La campagna di tesseramento porta '+x+'.000 nuovi iscritti.')}
 else if(k==='festa'&&spend(1,'festa')){g.funds+=1.5;S.unity=clamp(S.unity+4,0,100);ch(S.me,.05);g.conf=clamp(g.conf+3,0,100);logm('La festa nazionale rinsalda il partito.')}
 else if(k==='fondi'&&spend(1,'fondi')){const x=2+RNG()*4;g.funds+=x;logm('Raccolta fondi: entrano '+f2(x)+' mln €.');if(RNG()<.18){ch(S.me,-.25);g.conf=clamp(g.conf-6,0,100);S.heat=(S.heat||0)+1.2;newsAdd('event',{t:pn(S.me)+': dubbi sui finanziatori',c:'Una testata pubblica l’elenco dei donatori'},2);logm('Un’inchiesta giornalistica mette in dubbio alcuni finanziamenti.')}}
 else if(k==='quadri'&&spend(1,'quadri')){g.funds-=1;Object.keys(g.lq).forEach(r=>g.lq[r]=clamp(g.lq[r]+4,0,100));S.unity=clamp(S.unity+1,0,100);logm('La scuola di formazione prepara una nuova classe dirigente.')}
 else if(k.startsWith('l_')&&spend(2,'liste')){const t=k;Object.keys(g.lq).forEach(r=>{g.lq[r]=clamp(g.lq[r]+(t==='l_rad'?10:t==='l_civ'?12:-6),0,100)});
  if(t==='l_rad'){S.unity=clamp(S.unity+2,0,100);g.conf=clamp(g.conf+2,0,100)}
  if(t==='l_civ'){S.unity=clamp(S.unity-4,0,100);ch(S.me,.08)}
  if(t==='l_fed'){S.unity=clamp(S.unity+6,0,100);g.conf=clamp(g.conf+4,0,100)}
  logm('Hai deciso le liste: '+(t==='l_rad'?'candidati radicati nei territori':t==='l_civ'?'volti civici e di bandiera':'solo fedelissimi')+'.')}
 else if(k==='dir'){segDirDecide(p[1])}
 else if(k==='cong'){segCongDecide(p[1])}
 render()}
window.segAct=segAct;
/* probabilità: si leggono sui pulsanti, e dipendono da come hai guidato il partito */
const locM=()=>avg(Object.values(S.seg.loc));
const segCongP=c=>{const g=S.seg,R=(initRival(),S.rival);return clamp(.5+(g.conf-45)/85+(locM()-45)/250-(R.str-20)/160+(c==='uni'?.04:.09),.08,.95)};
const segDirP=c=>{const g=S.seg,R=(initRival(),S.rival);return c==='fight'?clamp(g.conf/100+(S.unity-50)/200-R.str/400+.08,.05,.88):clamp(.3+locM()/200+(S.unity-50)/250+g.mem/4000-R.str/400,.08,.85)};
window.SEGP={cong:segCongP,dir:segDirP};
function segDirDecide(c){const g=S.seg;const m=S.modal;
 if(c==='resign'){S.over={why:'Ti sei dimesso da segretario di '+me().name+'.'};S.screen='over';S.modal=null;return}
 const R=(initRival(),S.rival);let pw;
 if(c==='fight')pw=segDirP('fight');
 else{if(S.cap<2)return;S.cap-=2;pw=segDirP('cong')}
 const ok=RNG()<pw;
 if(ok){g.conf=clamp(g.conf+24,0,100);g.low=0;S.unity=clamp(S.unity+4,0,100);S.modal={kind:'segm',k:'res',t:'Resisti',tx:(c==='fight'?'La direzione ti conferma con il voto di '+Math.round(pw*100)+'% dei consiglieri: per ora sei ancora segretario.':'La base ti dà ragione al congresso: per ora sei ancora segretario.')+' La fiducia risale.'};logm('Superi il voto di sfiducia.')}
 else{S.over={why:c==='fight'?'La direzione nazionale ti ha sfiduciato: non sei più segretario di '+me().name+'.':'Il congresso straordinario ti ha mandato a casa: non sei più segretario di '+me().name+'.'};S.screen='over';S.modal=null}}
function segCongDecide(c){const g=S.seg;const R=(initRival(),S.rival);
 const pw=segCongP(c);
 if(c==='open'){if(S.cap<1)return;S.cap--}
 const ok=RNG()<pw;g.cong=S.t+12;
 if(ok){g.conf=clamp(g.conf+15,0,100);R.str=Math.max(8,R.str-15);S.unity=clamp(S.unity+(c==='open'?3:5),0,100);S.modal={kind:'segm',k:'res',t:'Vinci il congresso',tx:'Il congresso ti conferma alla segreteria con il '+Math.round(pw*100)+'% dei delegati. Il partito è più unito.'};logm('Rieletto segretario al congresso.')}
 else{S.over={why:'Hai perso il congresso: '+R.name+' è il nuovo segretario di '+me().name+'.'};S.screen='over';S.modal=null}}
window.segModal=function(m){
 if(m.k==='res')return `<div class="kick">Partito</div><h2>${esc(m.t)}</h2><p class="lead" style="margin:10px 0">${esc(m.tx)}</p><button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`;
 if(m.k==='dir'){const g=S.seg;return `<div class="kick">Direzione nazionale</div><h2>Mozione di sfiducia al segretario</h2><p class="lead" style="margin:10px 0">Dopo i risultati e le tensioni interne, la minoranza raccoglie le firme per chiedere le tue dimissioni. Fiducia attuale: ${Math.round(g.conf)} su 100, unità del partito ${Math.round(S.unity)}.</p><div class="stack"><button class="btn" data-a="seg" data-v="dir:fight"><b>Affronta la direzione</b><span>Possibilità di farcela: circa ${Math.round(segDirP('fight')*100)}%. Conta la fiducia</span></button><button class="btn" data-a="seg" data-v="dir:cong" ${S.cap<2?'disabled':''}><b>Appellati ai militanti · 2</b><span>Possibilità di farcela: circa ${Math.round(segDirP('cong')*100)}%. Conta il radicamento</span></button><button class="btn" data-a="seg" data-v="dir:resign"><b>Dimettiti</b><span>Lasci la guida, poi scegli tu come continuare</span></button></div>`}
 if(m.k==='cong'){const g=S.seg;return `<div class="kick">Congresso nazionale</div><h2>Si vota per la segreteria</h2><p class="lead" style="margin:10px 0">Ogni tre anni i delegati scelgono il segretario. Sfida ${esc((initRival(),S.rival).name)}, forte del ${Math.round(S.rival.str)} per cento nella sua area. Fiducia: ${Math.round(g.conf)}, radicamento medio ${Math.round(avg(Object.values(g.loc)))}.</p><div class="stack"><button class="btn" data-a="seg" data-v="cong:uni"><b>Mozione unitaria</b><span>Possibilità di vincere: circa ${Math.round(segCongP('uni')*100)}%. Unità +5</span></button><button class="btn" data-a="seg" data-v="cong:open" ${S.cap<1?'disabled':''}><b>Sfida aperta con la base · 1</b><span>Possibilità di vincere: circa ${Math.round(segCongP('open')*100)}%. Unità +3</span></button></div>`}
 return ''};
const _sc=startCampaign;startCampaign=function(){if(S&&S.seg&&S.seg.on){const aq=avg(Object.values(S.seg.lq));S.P[S.me].base+=(aq-50)/800;const lm=avg(Object.values(S.seg.loc));S.P[S.me].base+=(lm-45)/1600;logm('Le liste e la struttura sul territorio pesano sul voto: liste '+Math.round(aq)+', radicamento '+Math.round(lm)+'.')}return _sc.apply(this,arguments)};

/* ---------- aggancio trimestrale ---------- */
const _qp=quarterPendLaws;quarterPendLaws=function(){_qp.apply(this,arguments);
 try{
  /* accordi di voto, tensioni e scandali */
  if(S.vd)S.vd=S.vd.filter(d=>d.until>=S.t&&S.P[d.p]);
  if(S.crepe){Object.keys(S.crepe).forEach(p=>{const u=S.crepe[p];if(!S.P[p]||!u)return;
   if((S.seats[p]||0)>=6&&RNG()<.1*u){const P=S.P[p];const pos=P.pos.map(x=>clamp(x+Math.round(gauss()*2),-10,10));const id=splitParty(p,{name:pickSplitName(),leader:newName(),pos,frac:.12+.05*u});
    logm('Scissione in '+pn(p)+': i dissidenti fondano '+S.P[id].name+'.');newsAdd('event',{t:'Scissione in '+pn(p),c:'Nasce '+S.P[id].name},2.4);S.crepe[p]=0}
   else S.crepe[p]=u*.75})}
  if(S.heat){if(RNG()<clamp(S.heat*.07,0,.6)){const n=Math.ceil(S.heat/2);ch(S.me,-.35-.05*n);S.unity=clamp(S.unity-6,0,100);if(S.gov&&S.gov.psat)govPartners().forEach(p=>{if(p!==S.me&&S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]-7,0,100)});
    newsAdd('event',{t:'La procura indaga su presunte compravendite di parlamentari',c:'Nel mirino '+pn(S.me)},2.6);logm('Scandalo: la procura apre un’inchiesta sulle promesse fatte ai parlamentari.');
    openModal({kind:'msg',kick:'Giustizia',t:'Inchiesta sul mercato dei parlamentari',tx:'Intercettazioni e testimonianze raccontano incarichi e denaro in cambio di voti. La tua credibilità ne risente e il partito è scosso.'});S.heat=S.heat*.4}
   else S.heat*=.75;if(S.heat<.2)S.heat=0}
  /* collegi: ricorso alla Corte */
  if(S.gcourt&&S.t>=S.gcourt.t){const gc=S.gcourt;S.gcourt=null;const L=LAWK(gc.key);
   if(L&&L.gm&&RNG()<gc.risk){L.gm=null;ch(S.me,-.2);newsAdd('event',{t:'La Corte annulla il disegno dei collegi',c:'«Confini di parte»'},2.4);logm('La Corte costituzionale annulla il disegno dei collegi: tornano quelli neutri.');openModal({kind:'msg',kick:'Corte costituzionale',t:'Collegi annullati',tx:'I giudici ritengono i confini disegnati per favorire una parte: il vantaggio sparisce e la credibilità del tuo partito ne esce ammaccata.'})}
   else logm('Il ricorso contro il disegno dei collegi viene respinto.')}
  /* segretario */
  const g=S.seg;if(g&&g.on&&S.screen!=='over'){
   const sh=(computeShares().nat||{})[S.me]||0;
   g.mem=Math.max(5,Math.round(g.mem*(1+(sh-g.prevSh)*3+gauss()*.008)));g.prevSh=sh;
   const govr=S.gov&&(S.gov.pm===S.me||(S.gov.cab||[]).includes(S.me));
   g.funds+=g.mem*.0035+(govr?1.4:.2)-2.4-((S.camp)?3:0);
   CO().regions.filter(r=>!r.fixed).forEach(r=>{g.loc[r.id]=clamp(g.loc[r.id]+.08*(regShare(r.id)*140+8-g.loc[r.id]),5,95);g.lq[r.id]=clamp(g.lq[r.id]+(50-g.lq[r.id])*.02,0,100)});
   const R=(initRival(),S.rival);
   let tgt=50+(sh-(g.base0==null?(g.base0=sh):g.base0))*220+(S.unity-50)*.35+(g.funds<0?-12:g.funds>6?4:0)-(R.str-40)*.12+(govr?(approval()-45)*.35:0);
   if(S.lastRes&&g.evalT!==S.lastRes.t){g.evalT=S.lastRes.t;const pv=(S.lastRes.prev&&S.lastRes.prev[S.me])||0;const d=(S.seats[S.me]||0)-pv;const rel=pv?d/pv:0;g.conf=clamp(g.conf+(rel<-.1?-18:rel<0?-8:rel>.05?10:2),0,100);logm('La direzione analizza il voto: '+(rel<0?'è una sconfitta.':'si respira.'));g.base0=sh}
   g.conf=clamp(g.conf+.3*(clamp(tgt,0,100)-g.conf),0,100);
   if(g.conf<30){g.low++;if(g.low===1&&!g.warned){logm('Nel partito si parla di congresso anticipato: la tua posizione è debole.')}}else g.low=0;
   if(!S.modal&&(g.low>=2||g.conf<15)){g.low=0;S.modal={kind:'segm',k:'dir'}}
   else if(!S.modal&&S.t>=g.cong&&!(S.camp)){S.modal={kind:'segm',k:'cong'}}}
 }catch(e){}};
/* patch dell'interfaccia tramite le azioni già esistenti */
})();
