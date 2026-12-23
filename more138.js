/* ===== v148: creare un partito — il nome del segretario si sceglie sempre, e quello che scrivi non si perde ===== */
(function(){
const E_=s=>esc(s),IDS=['np-name','np-leader','np-color','np-tgt','np-reg','np-coal','np-npc','np-perm'],el=i=>typeof document!=='undefined'&&document.getElementById?document.getElementById(i):null;
const draft=()=>S.ui.npd||(S.ui.npd={});
const take=x=>{if(S&&S.ui&&x&&IDS.includes(x.id))draft()[x.id]=x.type==='checkbox'?x.checked:x.value};
const takeAll=()=>IDS.forEach(i=>{const x=el(i);if(x&&(typeof x.value==='string'||x.type==='checkbox'))take(x)});
const put=()=>{if(!S||!S.ui||!S.ui.npd)return;IDS.forEach(i=>{const x=el(i),v=S.ui.npd[i];if(!x||v==null)return;if(x.type==='checkbox')x.checked=v;else x.value=v})};
if(typeof document!=='undefined'&&document.addEventListener){['input','change'].forEach(t=>document.addEventListener(t,e=>{const x=e.target;if(!x)return;if(x.id==='carname')SETUP.carname=x.value;else take(x)},true));
 const st=document.createElement('style');st.textContent='.f138{display:block;font-weight:600;margin:2px 0 4px}.f138 span{font-weight:400}.modal input[aria-invalid=true]{border-color:var(--bad,#b3261e)!important;border-width:2px!important}';document.head.appendChild(st)}
/* un nome credibile del Paese, mai già usato */
const taken=()=>new Set(Object.values(S.P||{}).map(p=>p.leader).concat(S.rival?[S.rival.name]:[],(S.ppl||[]).map(p=>p.n)));
window.nome138=not=>{let n='';for(let i=0;i<40;i++){n=genName(S.me,1);if(!taken().has(n)&&n!==not)return n}return n};
/* ---------- il modulo ---------- */
if(typeof newPartyForm==='function'){const _n=newPartyForm;newPartyForm=function(){let h=_n.apply(this,arguments);const er=S.ui.nperr||'';
 const inp=(id,ph)=>{const m=new RegExp('<input type="text" id="'+id+'"[^>]*>').exec(h);return m?[m[0],m[0].replace(/placeholder="[^"]*"/,'placeholder="'+ph+'" maxlength="40" autocomplete="off" value="'+E_((S.ui.npd||{})[id]||'')+'"'+(er.includes(id)?' aria-invalid="true"':'')).replace('style="','style="width:100%;font-size:16px;')]:null};
 const a=inp('np-name','Per esempio: Partito del Sole'),b=inp('np-leader','Nome e cognome');if(!a||!b)return h;
 h=h.replace(a[0],()=>'<div><label class="f138" for="np-name">Nome del partito</label>'+a[1]+'</div>');
 h=h.replace(b[0],()=>'<div><label class="f138" for="np-leader">Nome del segretario <span class="muted">(il leader del partito)</span></label>'+b[1]+'<div class="row wrapr" style="gap:8px;margin-top:6px"><button class="btn sm" data-a="nome138">Proponi un nome</button><span class="muted" style="font-size:13px;flex:1;min-width:150px">'+(S.preview?'Se giochi con questo partito, sei tu.':'Guiderà il partito nel gioco.')+'</span></div>'+(er?'<p class="ko" role="alert" style="margin:8px 0 0"><b>'+(er==='np-name np-leader'?'Scrivi il nome del partito e quello del segretario.':er==='np-name'?'Manca il nome del partito.':'Manca il nome del segretario.')+'</b></p>':'')+'</div>');
 /* dal menu il partito serve proprio per la prossima partita: senza salvarlo spariva all'inizio */
 if(S.preview)h=h.replace(/<label class="row"[^>]*><input type="checkbox" id="np-perm" checked>[^<]*<\/label>/,'<input type="checkbox" id="np-perm" checked hidden>');
 if(S.ui.npnew&&S.preview&&S.P[S.ui.npnew])h=h.replace('<button class="btn pri" data-a="newparty">','<button class="btn pri" data-a="mclose">Gioca con '+E_(S.P[S.ui.npnew].name)+'</button><button class="btn" data-a="newparty">').replace('>Crea il partito<','>Crea un altro partito<');
 return h}}
const _sc=setCustom;setCustom=function(){const r=_sc.apply(this,arguments);if(window.REALRESET)REALRESET();return r};
const _r=render;render=function(){const r=_r.apply(this,arguments);try{put()}catch(e){}return r};
const _a=act;act=function(a,v){
 if(a==='nome138'){takeAll();draft()['np-leader']=nome138(draft()['np-leader']);if(S.ui.nperr)S.ui.nperr=S.ui.nperr.replace('np-leader','').trim();render();return}
 if(a==='newparty'&&S&&S.ui){takeAll();const d=draft(),t=k=>String(d[k]||'').trim(),miss=['np-name','np-leader'].filter(k=>!t(k)).join(' ');S.ui.npnew=null;
  if(miss){S.ui.nperr=miss;S.ui.npmsg='';render();const x=el(miss.split(' ')[0]);if(x&&x.focus){x.focus({preventScroll:true});if(x.scrollIntoView)x.scrollIntoView({block:'center'})}return}
  S.ui.nperr='';const had=new Set(S.plist),npc=!!d['np-npc'],ld=t('np-leader');const r=_a.apply(this,arguments);const id=S.plist.find(p=>!had.has(p));
  if(id){S.ui.npd=null;if(window.REALRESET)REALRESET();S.ui.npmsg=S.P[id].name+' è nato: lo guida '+ld+'. Entra nei sondaggi al '+fmt1(computeShares().nat[id]*100)+'%.';if(S.preview&&!npc){SETUP.pid=id;S.ui.npnew=id;S.ui.npmsg+=' È già scelto come tuo partito.'}render()}
  return r}
 if(a==='delparty'){const r=_a.apply(this,arguments);if(SETUP.pid===v)SETUP.pid=null;if(S&&S.ui&&S.ui.npnew===v)S.ui.npnew=null;if(window.REALRESET)REALRESET();render();return r}
 return _a.apply(this,arguments)};
/* ---------- carriera: il tuo nome, che diventa quello del segretario quando vinci le primarie ---------- */
if(typeof window.carBtn==='function'){const _c=window.carBtn;window.carBtn=function(){const h=_c.apply(this,arguments);if(SETUP.mode!=='car'||!SETUP.cid)return h;
 return h+'<div style="margin-top:10px"><label class="f138" for="carname">Il tuo nome</label><input type="text" id="carname" maxlength="40" autocomplete="off" placeholder="Se lo lasci vuoto lo sceglie il gioco" value="'+E_(SETUP.carname||'')+'" style="width:100%;font-size:16px;min-height:42px;border:1px solid var(--line);border-radius:5px;padding:6px 8px;background:var(--raised);color:var(--ink);font-family:inherit"><p class="note" style="margin-top:6px">Se vincerai le primarie sarà il nome del segretario del partito.</p></div>'}}
const _ng=newGame;newGame=function(cid,pid,mode){const r=_ng.apply(this,arguments);if(mode==='car'&&S.car){const n=String(SETUP.carname||'').trim().slice(0,40);if(n)S.car.name=n;const L=(allCustoms()[S.car.cc]||{}).newp||[];if(L.some(o=>o.id===pid))S.car.natPid=pid}return r};
GUIDE131.push(()=>[['Creare il tuo partito','Dal menu tocca «Crea il tuo partito»: scegli il nome, il segretario, il colore, le idee e quanto vale nei sondaggi. Il segretario è il leader: se giochi con quel partito, sei tu. Se non hai idee, «Proponi un nome» ne trova uno adatto al Paese. Il partito nuovo risulta già scelto e parte senza seggi. Puoi cambiare nome del segretario anche dopo, più in basso, in «Modifica i partiti esistenti». Se perdi il partito e ne fondi un altro durante la partita, scegli di nuovo entrambi i nomi. In carriera il nome che scrivi è il tuo: diventa quello del segretario se vinci le primarie.']]);
})();
