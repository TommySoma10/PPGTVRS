/* ===== v86: programma elettorale più chiaro ===== */
(function(){
if(typeof document==='undefined')return;
const css=`
.pg{--g:var(--accent)}
.pg .pgh{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}
.pg .pgcount{font-family:var(--f-display);font-weight:800;font-size:26px;line-height:1}
.pg .pgcount small{font-family:var(--f-body);font-weight:500;font-size:13px;color:var(--muted);margin-left:4px}
.pg .pips2{display:flex;gap:4px;margin:8px 0 2px}
.pg .pips2 i{flex:1;height:8px;border-radius:4px;background:var(--line)}
.pg .pips2 i.on{background:var(--g)}
.pg .how{margin:10px 0;padding-left:0;list-style:none;display:grid;gap:6px;font-size:14px}
.pg .how li{display:flex;gap:8px}
.pg .how b{flex:0 0 22px;height:22px;border-radius:50%;background:var(--g);color:var(--accent-ink);display:flex;align-items:center;justify-content:center;font-size:12px}
.pg .sel{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
.pg .pchip{display:inline-flex;align-items:center;gap:6px;max-width:100%;padding:5px 6px 5px 10px;border-radius:99px;border:1px solid var(--g);background:color-mix(in srgb,var(--g) 12%,var(--surface));color:var(--ink);font-size:13px;cursor:pointer}
.pg .pchip span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:240px}
.pg .pchip i{font-style:normal;width:20px;height:20px;border-radius:50%;background:var(--g);color:var(--accent-ink);display:flex;align-items:center;justify-content:center;font-size:13px;line-height:1}
.pg details{margin-top:10px;border:1px solid var(--line);border-radius:10px;overflow:hidden;background:var(--surface)}
.pg summary{cursor:pointer;font-weight:700;padding:12px 14px;display:flex;justify-content:space-between;align-items:center;gap:10px;list-style:none;background:var(--raised)}
.pg summary::-webkit-details-marker{display:none}
.pg summary::after{content:"▾";color:var(--muted);transition:transform .15s}
.pg details[open] summary::after{transform:rotate(180deg)}
.pg summary .cnt{margin-left:auto;font-weight:600;font-size:12px;padding:2px 8px;border-radius:99px;background:var(--line);color:var(--ink)}
.pg summary .cnt.has{background:var(--g);color:var(--accent-ink)}
.pg .sbody{padding:4px 12px 10px}
.pg .sdesc{font-size:13px;color:var(--muted);margin:8px 0 2px}
.pg .pr2{display:block;margin:8px 0;border:1.5px solid var(--line);border-radius:10px;padding:10px 12px;background:var(--surface);cursor:pointer}
.pg .pr2.on{border-color:var(--g);border-left-width:7px;background:color-mix(in srgb,var(--g) 16%,var(--surface));box-shadow:0 0 0 1px var(--g)}
.pg .pr2 .bdg{display:inline-block;margin-left:8px;padding:1px 8px;border-radius:99px;background:var(--g);color:var(--accent-ink);font-size:11px;font-weight:700;letter-spacing:.03em;vertical-align:2px}
.pg .sub{flex-wrap:wrap}
.pg .rev{flex:1 0 100%;order:-1}
.pg .rev summary{padding:6px 2px;background:none;font-size:13px;font-weight:600;color:var(--accent)}
.pg .rev summary::after{content:"▴"}
.pg .rev[open] summary::after{content:"▾";transform:none}
.pg .rev .list{max-height:38vh;overflow:auto;display:grid;gap:6px;padding:4px 0 8px}
.pg .rev .list button{display:flex;justify-content:space-between;align-items:center;gap:10px;text-align:left;width:100%;padding:8px 10px;border-radius:8px;border:1px solid var(--g);background:color-mix(in srgb,var(--g) 12%,var(--surface));color:var(--ink);font:inherit;font-size:13.5px;cursor:pointer}
.pg .rev .list b{flex:0 0 auto;font-size:12px;color:var(--accent)}
.pg .pr2.off{opacity:.55;cursor:not-allowed}
.pg .pr2 .r1{display:flex;gap:12px;align-items:flex-start}
.pg .pr2 input[type=checkbox]{width:22px;height:22px;flex:0 0 22px;margin:1px 0 0;accent-color:var(--g)}
.pg .pr2 .nm{font-weight:600;font-size:15px;line-height:1.3}
.pg .pr2 .lk{font-size:12.5px;color:var(--muted);margin-top:3px}
.pg .pr2 .sl{display:flex;gap:12px;align-items:center;margin:10px 0 0 34px}
.pg .pr2 .sl input{flex:1;min-width:0;accent-color:var(--g)}
.pg .pr2 .sl .val{min-width:84px;text-align:right;font-weight:700;font-size:14px;font-variant-numeric:tabular-nums}
.pg .pr2 .sl-hint{font-size:12px;color:var(--muted);margin:2px 0 0 34px}
.pg .cats{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0 4px}
.pg .sub{position:sticky;bottom:calc(86px + env(safe-area-inset-bottom,0px));z-index:5;margin:14px -4px 0;padding:10px;border-radius:12px;background:var(--surface);border:1px solid var(--line);box-shadow:0 -4px 14px rgba(0,0,0,.14);display:flex;align-items:center;gap:10px;justify-content:space-between}
.pg .sub .t{font-size:13px;line-height:1.3}
.pg .sub .t b{display:block;font-size:15px}
.pg .sub .btn{white-space:nowrap}
.pg .warn2{font-size:13px;color:var(--warn);margin-top:6px}
`;
const st=document.createElement('style');st.id='pgstyle';st.textContent=css;document.head.appendChild(st);
const E=esc;
const getDet=k=>{S.ui.pdet=S.ui.pdet||{};return S.ui.pdet[k]};
progRow=function(key,name,g,extra){
 const d=S.progDraft||[];const on=d.find(x=>pkey(x)===key);const r=pRange(key);
 const val=S.ui.pv&&S.ui.pv[key]!=null?S.ui.pv[key]:(r?r.def:null);
 const id=on||pid(key,val);const gg=expandG(promG(id));
 const top=Object.entries(gg).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,3).map(x=>GN[x[0]]?GN[x[0]].name.toLowerCase():'').filter(Boolean).join(', ');
 const full=!on&&d.length>=PROG_MAX;
 const nm=E(promName(id));
 return `<label class="pr2 ${on?'on':''} ${full?'off':''}"><span class="r1"><input type="checkbox" data-pr="${E(key)}" ${on?'checked':''} ${full?'disabled':''} aria-label="${nm}"><span><span class="nm">${nm}${on?'<span class="bdg">✓ SCELTA</span>':''}</span>${top?`<span class="lk" style="display:block">Piace a: ${E(top)}</span>`:''}${extra?`<span class="lk" style="display:block">${extra}</span>`:''}</span></span>${(r&&on)?`<span class="sl"><input type="range" data-prv="${E(key)}" min="${r.min}" max="${r.max}" step="${r.step}" value="${val}" aria-label="Entità: ${nm}"><span class="val">${E(r.fmt(val))}</span></span><span class="sl-hint" style="display:block">Trascina per scegliere di quanto: più è grande, più piace e più costa.</span>`:(r?`<span class="sl-hint" style="display:block">Dopo aver spuntato potrai scegliere l’entità.</span>`:'')}</label>`};
programCard=function(){const pr=S.prog;
 if(pr&&pr.t===S.t)return `<div class="card span pg"><h3>Il tuo programma è stato presentato</h3><div class="sel">${pr.list.map(id=>`<span class="pchip" style="cursor:default"><span>${E(promName(id))}</span></span>`).join('')}</div><p class="note" style="margin-top:8px">Se andrai al governo, alla fine della legislatura gli elettori conteranno le promesse mantenute e quelle tradite. Chi ne beneficia ti premia ora, in proporzione a quanto quei temi pesano nel dibattito.</p></div>`;
 const d=S.progDraft||[];const c=S.ui.pcat||'';const ls=progCands();const lim=S.ui.pmore?80:14;
 const cnt=keys=>d.filter(x=>keys(pkey(x))).length;
 const sec=(k,t,desc,body,open,n)=>{const o=getDet(k);const isOpen=o==null?open:o;return `<details data-det="${k}" ${isOpen?'open':''}><summary><span>${t}</span><span class="cnt ${n?'has':''}">${n?n+(n===1?' scelta':' scelte'):'nessuna'}</span></summary><div class="sbody"><p class="sdesc">${desc}</p>${body}</div></details>`};
 const fixed=['tax_no'].map(k=>progRow(k,PFIX[k].name)).join('')+Object.keys(SPEND).map(k=>progRow('spendN:'+k)).join('')+Object.keys(TAX).map(k=>progRow('taxcut:'+k)).join('');
 const goals=['unemp','growth','infl','def','debt'].map(k=>progRow('goal:'+k)).join('');
 const chips=`<div class="cats"><button class="btn sm ${!c?'on':''}" data-a="pcat" data-v="">Tutte</button>${CATS.map(([k,n])=>`<button class="btn sm ${c===k?'on':''}" data-a="pcat" data-v="${k}">${E(n)}</button>`).join('')}</div>`;
 const laws=chips+ls.slice(0,lim).map(([l,s])=>progRow('law:'+l.id,'',null,'Gradimento tra i tuoi elettori: '+(s>0?'+':'')+Math.round(s))).join('')+(ls.length>lim?`<button class="btn sm" style="margin-top:8px" data-a="pmore" data-v="1">Mostra tutte (${ls.length})</button>`:'');
 const refs=S.const?cReforms().filter(id=>{try{return support(S.me,getLaw(id))>0}catch(e){return false}}).slice(0,8).map(id=>progRow(id)).join(''):'';
 const nF=cnt(k=>/^(tax_no|spendN:|taxcut:)/.test(k)),nG=cnt(k=>/^goal:/.test(k)),nL=cnt(k=>/^law:/.test(k)),nR=d.length-nF-nG-nL;
 const pips=Array.from({length:PROG_MAX},(_,i)=>`<i class="${i<d.length?'on':''}"></i>`).join('');
 const left=PROG_MAX-d.length;
 return `<div class="card span pg"><div class="pgh"><h3>Programma elettorale</h3><div class="pgcount" aria-live="polite">${d.length}<small>di ${PROG_MAX} promesse</small></div></div>
 <div class="pips2" aria-hidden="true">${pips}</div>
 <ol class="how"><li><b>1</b><span>Apri una sezione e <strong>spunta</strong> le promesse che vuoi fare (al massimo ${PROG_MAX}).</span></li><li><b>2</b><span>Se compare un cursore, scegli <strong>di quanto</strong>: promesse più grandi piacciono di più, costano di più e, se le tradisci, fanno perdere più credibilità.</span></li><li><b>3</b><span>Premi <strong>Presenta il programma</strong>: gli elettori che ne beneficiano ti premiano subito, ma se governi dovrai mantenerle.</span></li></ol>
 ${d.length?`<div class="lbl">Le tue promesse (tocca per toglierle)</div><div class="sel">${d.map(id=>`<button class="pchip" data-rm="${E(pkey(id))}" aria-label="Togli: ${E(promName(id))}"><span>${E(promName(id))}</span><i aria-hidden="true">×</i></button>`).join('')}</div>`:''}
 ${sec('fix','Conti pubblici: tasse e spesa','Quanto spendere e quali tasse tagliare.',fixed,false,nF)}
 ${sec('goal','Obiettivi economici','Traguardi su disoccupazione, crescita, prezzi, deficit e debito.',goals,false,nG)}
 ${sec('law','Leggi che prometti di approvare','Ordinate per gradimento tra i tuoi elettori. Se governi, dovrai farle approvare.',laws,false,nL)}
 ${refs?sec('ref','Riforme costituzionali','Cambiamenti alle istituzioni che i tuoi elettori vedono bene.',refs,false,nR):''}
 <div class="sub">${d.length?`<details class="rev" data-det="rev" ${getDet('rev')?'open':''}><summary>${d.length===1?'Rivedi la tua scelta':'Rivedi le tue '+d.length+' scelte'}</summary><div class="list">${d.map(id=>`<button data-rm="${E(pkey(id))}" aria-label="Togli: ${E(promName(id))}"><span>${E(promName(id))}</span><b>Togli ✕</b></button>`).join('')}</div></details>`:''}<div class="t"><b>${d.length?`${d.length} ${d.length===1?'promessa scelta':'promesse scelte'}`:'Nessuna promessa scelta'}</b>${left>0?`Ne puoi aggiungere ancora ${left}.`:'Hai raggiunto il massimo: togline una per sceglierne un’altra.'}</div>${d.length&&d.length<PROG_MAX?'<p class="note wa">Dopo averlo presentato non si può più cambiare.</p>':''}<button class="btn pri" data-a="progok" ${d.length?'':'disabled'}>Presenta il programma (${d.length} su ${PROG_MAX})</button></div></div>`};
document.addEventListener('toggle',e=>{const t=e.target;if(t&&t.matches&&t.matches('.pg details[data-det]')&&typeof S!=='undefined'&&S){S.ui.pdet=S.ui.pdet||{};S.ui.pdet[t.getAttribute('data-det')]=t.open}},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-rm]');if(!b||typeof S==='undefined'||!S)return;const k=b.getAttribute('data-rm');S.progDraft=(S.progDraft||[]).filter(x=>pkey(x)!==k);const y=window.scrollY;render();window.scrollTo(0,y)},true);
})();
