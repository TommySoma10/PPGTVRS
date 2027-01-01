/* ===== v186 (3): le tue riforme, anno dopo anno =====
   Per ogni legge approvata: quanto è costata o ha reso finora, quanta crescita ha portato, chi ne è contento e chi no.
   Dopo un anno la si può rivendicare davanti al Paese: conviene solo se ha funzionato. */
window.MLD207=v=>mld(v);
(function(){
const E_=s=>esc(String(s)),n2=v=>Math.abs(v).toFixed(Math.abs(v)<.095?2:1).replace('.',','),n3=v=>Math.abs(v).toFixed(2).replace('.',',');
/* sotto il decimo di miliardo non si scrive «0,0» */
const mld=v=>{const t=window.MLD207(v);return /^0(,0)?(\s|\u00a0)/.test(t)?'meno di '+t.replace(/^0(,0)?/,'0,1'):t};
const gn=g=>{const x=GROUPS.find(q=>q.id===g);return x?x.name.toLowerCase().replace(/\biva\b/,'IVA'):g},elenco=L=>L.join(', ').replace(/, ([^,]*)$/,' e $1');
const nota=()=>S.rif207||(S.rif207={});
const foto=()=>{const e=E();return {g:+(e.g||0).toFixed(2),u:+(e.u||0).toFixed(2),d:+(e.debt||0).toFixed(1)}};
let nuovo=0;const _ng=newGame;newGame=function(){nuovo++;try{return _ng.apply(this,arguments)}finally{nuovo--}};
const crea=(t,pm)=>({t,pm,c:0,r:0,gp:0,us:0,g:{},s:0,e:foto()});
/* ---------- si registra da sola quando una legge entra in vigore o cambia ---------- */
const _al=applyLaw;applyLaw=function(l){if(nuovo||!S||!S.gov||S.preview||!l||l.elec||l._pop||l.inst)return _al.apply(this,arguments);const m=M(),a=[m.cost,m.rev,m.gpot+(S.gr||0),m.ustar],r=_al.apply(this,arguments);
 try{if(S.passed.includes(l.id)){const R=nota(),x=R[l.id]&&!R[l.id].f?R[l.id]:R[l.id]=crea(S.t,S.gov.pm);x.c+=m.cost-a[0];x.r+=m.rev-a[1];x.gp+=m.gpot+(S.gr||0)-a[2];x.us+=m.ustar-a[3];Object.entries(expandG(l.g||{})).forEach(([k,v])=>x.g[k]=+((x.g[k]||0)+v).toFixed(2));x.n=lawName(l).replace(/^Modifica: /,'')}}catch(e){console.log('207',e.message)}return r};
const _rl=revertLaw;revertLaw=function(l,f){const r=_rl.apply(this,arguments);try{const x=!nuovo&&l&&nota()[l.id];if(x){if(f&&f<1){['c','r','gp','us'].forEach(k=>x[k]*=1-f)}else x.f=S.t}}catch(e){}return r};
/* salvataggi vecchi: le leggi già approvate si ricostruiscono da quello che il gioco sapeva */
function vecchie(){if(!S||S.rif207||!S.lawDates)return;const R=nota();Object.entries(S.lawDates).forEach(([id,d])=>{const f=S.lawFx&&S.lawFx[id];if(!f||!S.passed.includes(id)||!getLaw(id))return;const q=Math.max(0,S.t-d.t),x=f.x||{};R[id]={t:d.t,pm:d.by,c:f.cost||0,r:f.rev||0,gp:x.gpot||0,us:x.ustar||0,g:expandG(f.g||{}),s:((f.rev||0)-(f.cost||0))*q/4,n:lawName(getLaw(id)),v:1};if(S.lawLv&&S.lawLv[id]!=null)try{R[id].n=lawName(lawInst(getLaw(id),S.lawLv[id]))}catch(e){}})}
/* la crescita arriva a poco a poco: il 14% di quello che manca a ogni trimestre */
const quota=x=>x.gp>0?1-Math.pow(.86,Math.max(0,S.t-x.t)):1;
const _eq=endQuarter;endQuarter=function(){try{if(S&&S.gov)vecchie()}catch(e){}const r=_eq.apply(this,arguments);try{if(S&&!S.over&&S.rif207){Object.values(S.rif207).forEach(x=>{if(x.f)return;x.s+=(x.r-x.c)/4;if(S.t-x.t===4&&x.pm===S.me&&S.gov&&S.gov.pm===S.me&&(Math.abs(x.r-x.c)>=.08||x.gp>=.04))logm('Un anno dopo «'+x.n+'»: '+racconto(x)+'.')})}}catch(e){console.log('207q',e.message)}return r};
const soldi=x=>{const n=x.r-x.c;return Math.abs(n)<.004?'non pesa sui conti':(n>0?'rende ':'costa ')+mld(Math.abs(n))+' l’anno'};
const finora=x=>Math.abs(x.s)<.004?'':(x.s>0?'finora ha portato ':'finora è costata ')+mld(Math.abs(x.s));
const umore=x=>{const L=Object.entries(x.g).filter(y=>Math.abs(y[1])>=.5&&GN[y[0]]).sort((a,b)=>b[1]-a[1]);return {su:L.filter(y=>y[1]>0).slice(0,3).map(y=>y[0]),giu:L.filter(y=>y[1]<0).reverse().slice(0,3).map(y=>y[0])}};
function racconto(x){const u=umore(x),p=[soldi(x)];const f=finora(x);if(f)p.push(f);if(Math.abs(x.gp)>=.004)p.push(x.gp>0?'dà +'+n2(x.gp*quota(x))+' punti di crescita l’anno':'toglie '+n2(x.gp)+' punti di crescita l’anno');if(u.su.length)p.push('contenti '+elenco(u.su.slice(0,2).map(gn)));if(u.giu.length)p.push('scontenti '+elenco(u.giu.slice(0,2).map(gn)));return p.join(', ')}
/* ---------- rivendicarla ---------- */
const puo=x=>x.pm===S.me&&S.gov&&S.gov.pm===S.me&&!x.f&&!x.riv&&S.t-x.t>=4;
const riposo=()=>Math.max(0,2-(S.t-(S.riv207??-9999)));
function prob(x){const P=POP();let b=0;Object.entries(x.g).forEach(([k,v])=>b+=v*(P[k]||0));return clamp(.45+b*.09+x.gp*quota(x)*1.6-Math.max(0,x.us)*.5+Math.max(0,-x.us)*.6+(approval()-45)*.006+((me().ch||5)-5)*.02,.1,.9)}
function rivendica(id){const x=nota()[id];if(!x||!puo(x)||riposo()||S.cap<1)return;S.cap--;x.riv=1;S.riv207=S.t;const u=umore(x),ok=RNG()<prob(x);
 if(ok){u.su.slice(0,2).forEach(g=>gm(S.me,g,.025));ch(S.me,.12);x.msg='Ha funzionato: '+(u.su.length?'te la riconoscono '+elenco(u.su.slice(0,2).map(gn)):'il Paese ti riconosce il merito')+'.'}
 else{u.giu.slice(0,2).forEach(g=>gm(S.me,g,-.015));ch(S.me,-.08);x.msg='È andata male: '+(u.giu.length?'in sala hanno parlato solo '+elenco(u.giu.slice(0,2).map(gn)):'nessuno si è accorto della differenza')+'.'}
 logm('Rivendichi «'+x.n+'» davanti al Paese. '+x.msg)}
/* ---------- la scheda ---------- */
function riga(id,x){const ap=S.ui.rf207===id,n=x.r-x.c,yy=seasonLabel(x.t).toLowerCase();
 const c=[];if(Math.abs(n)>=.004)c.push(`<span class="chip ${n>0?'up':'dn'}">${n>0?'rende':'costa'} ${mld(Math.abs(n))} l’anno</span>`);if(Math.abs(x.gp)>=.004)c.push(`<span class="chip ${x.gp>0?'up':'dn'}">crescita ${x.gp>0?'+':'−'}${n2(x.gp)}</span>`);
 let h=`<div style="border-top:1px solid var(--line);padding:6px 0"><button type="button" data-a="rf207" data-v="${E_(id)}" aria-expanded="${ap}" style="display:block;width:100%;text-align:left;background:none;border:0;padding:6px 0;color:inherit;font:inherit;min-height:44px;cursor:pointer"><b>${E_(x.n)}</b> <small class="muted">· ${x.f?'abrogata, era di '+yy:yy}</small><span class="row wrapr" style="gap:5px;margin-top:4px">${c.join('')||'<span class="chip">non pesa sui conti</span>'}</span></button>`;
 if(ap){const u=umore(x),q=quota(x),e=E(),r=(a,b)=>`<div class="row sp" style="gap:10px;padding:3px 0"><span>${a}</span><b class="mono" style="text-align:right">${b}</b></div>`;
  h+=(finora(x)?r(x.s>0?'Ha portato finora':'È costata finora',mld(Math.abs(x.s))):'')+(x.gp>=.004?r('Crescita già arrivata','+'+n3(x.gp*q)+' punti su '+n3(x.gp)):'')+(Math.abs(x.us)>=.008?r('Disoccupazione',(x.us<0?'−':'+')+n2(x.us)+' punti'):'');
  if(u.su.length||u.giu.length)h+=(u.su.length?`<p style="margin:4px 0"><b class="ok">Contenti:</b> ${E_(elenco(u.su.map(gn)))}.</p>`:'')+(u.giu.length?`<p style="margin:4px 0"><b class="ko">Scontenti:</b> ${E_(elenco(u.giu.map(gn)))}.</p>`:'');
  if(x.e&&S.t>x.t&&!x.f)h+=`<p class="note">Il Paese da allora: crescita da ${fmt1(x.e.g)}% a ${fmt1(e.g)}%, disoccupazione da ${fmt1(x.e.u)}% a ${fmt1(e.u)}%, debito da ${fmt0(x.e.d)}% a ${fmt0(e.debt)}%. Non dipende solo da questa legge.</p>`;
  if(x.msg)h+=`<p class="note">${E_(x.msg)}</p>`;
  if(!x.f)h+=`<div class="row wrapr" style="gap:6px;margin:6px 0">${puo(x)?`<button class="btn sm pri" data-a="rv207" data-v="${E_(id)}" ${S.cap<1||riposo()?'disabled':''}>${riposo()?'Rivendicala dal prossimo trimestre':'Rivendicala davanti al Paese · 1'}</button><span class="note">Riesce ${Math.round(prob(x)*100)} volte su 100</span>`:x.pm===S.me&&!x.riv&&S.gov.pm===S.me?`<span class="note">Si può rivendicare dopo un anno.</span>`:''}</div>`}
 return h+'</div>'}
function scheda(){vecchie();const R=Object.entries(S.rif207||{}).filter(([id])=>getLaw(id)),mie=R.filter(([,x])=>x.pm===S.me),altre=R.filter(([,x])=>x.pm!==S.me);if(!R.length)return S.gov&&S.gov.pm===S.me?'<div class="card span" id="rif207"><h3>Le tue riforme</h3><p class="note">Quando una tua legge passa, qui vedi quanto costa o rende, quanta crescita porta e chi ne è contento.</p></div>':'';
 const di=S.ui.rd207||(mie.length?'mie':'altre'),L=(di==='mie'?mie:altre).sort((a,b)=>!!a[1].f-!!b[1].f||b[1].t-a[1].t),V=L.filter(([,x])=>!x.f),t=V.reduce((a,[,x])=>({n:a.n+x.r-x.c,s:a.s+x.s,g:a.g+x.gp,q:a.q+x.gp*quota(x)}),{n:0,s:0,g:0,q:0}),tut=S.ui.rt207,M=tut?L:L.slice(0,5);
 let h=`<div class="card span" id="rif207"><h3>${di==='mie'?'Le tue riforme':'Le riforme degli altri governi'}</h3>`;
 if(mie.length&&altre.length)h+=`<div class="row wrapr" style="gap:6px;margin:6px 0"><button class="btn sm ${di==='mie'?'on pri':''}" data-a="rd207" data-v="mie">Tue (${mie.length})</button><button class="btn sm ${di!=='mie'?'on pri':''}" data-a="rd207" data-v="altre">Degli altri (${altre.length})</button></div>`;
 if(!L.length)return h+'<p class="note">Ancora nessuna.</p></div>';
 h+=`<p>${V.length===1?'Una legge in vigore':V.length+' leggi in vigore'}. Insieme ${Math.abs(t.n)<.004?'non pesano sui conti':(t.n>0?'<b class="ok">rendono ':'<b class="ko">costano ')+mld(Math.abs(t.n))+'</b> l’anno'}${Math.abs(t.g)>=.004?` e valgono <b class="${t.g>0?'ok':'ko'}">${t.g>0?'+':'−'}${n3(t.g)} punti</b> di crescita${t.g>0&&t.q<t.g*.97?`, di cui ${n3(Math.max(0,t.q))} già arrivati`:''}`:''}.</p>`+M.map(([id,x])=>riga(id,x)).join('');
 if(L.length>5)h+=`<div style="margin-top:8px"><button class="btn sm" data-a="rt207" data-v="1">${tut?'Mostra solo le ultime':'Mostra tutte ('+L.length+')'}</button></div>`;return h+'</div>'}
if(typeof ecoTab==='function'){const _et=ecoTab;ecoTab=function(){const h=_et.apply(this,arguments);try{if(!S||!S.gov||(C[S.cid]||{}).city)return h;return h+scheda()}catch(e){console.log('207s',e.message);return h}}}
const _ac=act;act=function(a,v){if(a==='rf207'){S.ui.rf207=S.ui.rf207===v?null:v;render();return}if(a==='rd207'){S.ui.rd207=v;S.ui.rf207=null;render();return}if(a==='rt207'){S.ui.rt207=!S.ui.rt207;render();return}if(a==='rv207'){rivendica(v);render();return}return _ac.apply(this,arguments)};
window.RIF207={scheda,racconto,prob,rivendica,quota,umore,nota};
GUIDE131.push(()=>[['Le tue riforme','In Economia, in fondo, c’è l’elenco delle leggi che hai fatto passare. Per ognuna vedi quanto costa o rende ogni anno, quanto è costata finora, quanta crescita ha già portato, chi ne è contento e chi no. Dopo un anno puoi rivendicarla davanti al Paese: se ha funzionato guadagni consensi tra chi ne ha avuto vantaggio, altrimenti ricordi a tutti chi ci ha perso. Prima vedi la probabilità. Ci sono anche le riforme fatte dagli altri governi.']]);
})();
