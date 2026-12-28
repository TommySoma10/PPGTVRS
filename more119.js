/* ===== v135: schermata iniziale corta — prima si gioca, il resto si apre quando serve ===== */
(function(){
if(typeof document==='undefined')return;
const st=document.createElement('style');st.id='home119';st.textContent=`
#app .o2,#app .o3{gap:8px}#app .o2{grid-template-columns:repeat(2,minmax(0,1fr))!important}#app .o3{grid-template-columns:repeat(3,minmax(0,1fr))!important}
@media(min-width:760px){#app .o2{grid-template-columns:repeat(4,minmax(0,1fr))!important}}
.o2>.btn,.o3>.btn{min-height:46px;padding:8px 10px;overflow-wrap:anywhere;hyphens:auto}
.o2.lean>.btn>span,.o3.lean>.btn>span{display:none}
.det119>summary,.det118>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:8px;list-style:none}
.det119>summary::-webkit-details-marker,.det118>summary::-webkit-details-marker{display:none}
.det119>summary::before,.det118>summary::before{content:'▸';flex:none;transition:transform .15s}.det119[open]>summary::before,.det118[open]>summary::before{transform:rotate(90deg)}
.det119>summary small{color:var(--muted);font-weight:400}
.card>.det119:only-child{margin:-6px 0}
.hero .bigflag{float:right;margin:0 0 0 10px!important}
.wrap:has(>.hero) .hero{padding-bottom:14px}
.mkparty.slim{padding:8px 12px;min-height:46px}.mkparty.slim small,.mkparty.slim span span,.mkparty.slim p{display:none}
`;document.head.appendChild(st);
const op=()=>SETUP.op||(SETUP.op={});
const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
/* racchiude dei nodi in una voce che si apre; ricorda se era aperta */
function fold(key,title,sub,nodes,before){nodes=nodes.filter(Boolean);if(!nodes.length)return null;
 const d=el(`<details class="det119" data-k="${key}" ${op()[key]?'open':''}><summary><span><b>${title}</b>${sub?' <small>· '+sub+'</small>':''}</span></summary></details>`);
 (before||nodes[0]).parentNode.insertBefore(d,before||nodes[0]);nodes.forEach(n=>d.appendChild(n));
 d.addEventListener('toggle',()=>{op()[key]=d.open});return d}
const h3=(root,rx)=>[...root.querySelectorAll('h3')].find(h=>rx.test(h.textContent));
const cardOf=(w,rx)=>[...w.children].find(c=>c.classList.contains('card')&&rx.test((c.querySelector('h3,summary')||{}).textContent||''));
/* griglia compatta: la spiegazione si legge solo per la scelta attiva */
function lean(o,cls){if(!o)return;o.classList.add(cls,'lean');const on=o.querySelector('.btn.on>span');if(on&&on.textContent.trim())o.insertAdjacentHTML('afterend','<p class="note lean119">'+esc(on.textContent)+'</p>')}
function shape(w){
 const hero=w.querySelector(':scope>.hero'),lead=hero.querySelector('.lead');const n=BASEC.length;
 if(lead)lead.textContent=`Vinci le elezioni, costruisci una maggioranza e governa: ${n} Paesi, oltre duecento città e gli scenari storici. Partiti e leader sono di fantasia.`;
 const main=cardOf(w,/Scegli il Paese/),altri=cardOf(w,/^Altri modi/),storiche=cardOf(w,/Sfide storiche/),trag=cardOf(w,/^Traguardi/),save=w.querySelector('#savebox'),fs=w.querySelector('#fsbox'),real=w.querySelector('#realbox');
 const mk=w.querySelector(':scope>.mkparty');
 if(main){
  if(altri)w.insertBefore(main,altri);
  const all=[...main.querySelectorAll('[data-a="setc"]')][0];const co=all&&all.closest('.opts');
  if(co&&!co.closest('.cscn'))co.classList.add('o2','lean');
  const cid=SETUP.cid,base=cid&&C[cid]?(C[cid].base||(SCEN[cid]||SCENX[cid]||{}).base||cid):null;
  const cs=main.querySelector('.cscn');
  if(cs){const k=cs.querySelectorAll('[data-a="setc"]').length-1,on=cs.querySelector('.btn.on b');fold('scen','Oggi o uno scenario storico',(on?esc(on.textContent):'')+(k>0?' · '+k+(k>1?' scenari':' scenario'):''),[cs])}
  /* altri scenari, scenari creati, città */
  const rs=[...main.querySelectorAll('[data-a="setsg"]')].map(x=>x.closest('.row')).find(Boolean);const mine=[...main.querySelectorAll('[data-a="edopen"]')].map(x=>x.closest('.row')).find(Boolean);
  const nodes=[];let sys=null;
  if(rs){let x=rs;while(x&&!(x.querySelector&&(x.querySelector('.stepn')))&&x.tagName!=='H3'){const nx=x.nextElementSibling;if(x.tagName==='P'&&x.classList.contains('note')&&cid&&x.textContent===C[cid].sys)sys=x;else if(x.classList.contains('mkparty')||x.classList.contains('det119')||x.classList.contains('a193')){}else nodes.push(x);x=nx}}
  fold('altri','Altri scenari e città',SETUP.cid&&C[SETUP.cid].city?esc(C[SETUP.cid].name):'storici, tuoi, comunali',nodes);
  if(sys)fold('sys','Come funziona il sistema politico','',[sys]);
  /* partito: i due pulsanti facevano la stessa cosa */
  const cp=[...main.querySelectorAll('.btn.sm[data-a="cusprev"]')];if(cp.length>1){cp[0].textContent='Modifica o aggiungi partiti';cp.slice(1).forEach(x=>x.remove())}
  const m2=main.querySelector('.mkparty');if(m2)m2.classList.add('slim');
  lean((main.querySelector('[data-a="setm"]')||{parentNode:null}).parentNode,'o2');
  lean((main.querySelector('[data-a="setd"]')||{parentNode:null}).parentNode,'o2')}
 if(mk){mk.classList.add('slim');if(main)main.after(mk)}
 if(altri){const o=altri.querySelector('.opts');if(o)o.classList.add('o2');
  if(storiche){const d=storiche.querySelector('details');if(d){d.classList.add('det119');d.open=!!op().sfide;d.addEventListener('toggle',()=>{op().sfide=d.open});altri.appendChild(d);storiche.remove()}}}
 const body=(c,k,t,s)=>{if(!c)return;const h=c.querySelector('h3');if(h)h.remove();fold(k,t,s,[...c.children])};
 if(trag){const p=(trag.querySelector('.note')||{}).textContent||'';body(trag,'trag','Traguardi e carriere',esc((/^(\d+) traguardi su (\d+)/.exec(p)||[]).slice(1).join(' su ')))}
 if(save){const k=slotsAll().length;if(EXMSG||SLOTMSG||SETUP.slotDel)op().save=true;body(save,'save','Salvataggi e file',k?k+(k>1?' copie':' copia'):'')}
 /* impostazioni in un solo riquadro */
 if(fs&&real){real.appendChild(el('<div class="sep" style="margin:12px 0"></div>'));[...fs.children].forEach(x=>real.appendChild(x));fs.remove()}
}
const _act=act;act=function(a){if(a==='slnew')return;return _act.apply(this,arguments)};
const _r=render;render=function(){const r=_r.apply(this,arguments);
 try{const app=document.getElementById('app'),w=app&&app.querySelector('.wrap');if(w&&w.querySelector(':scope>.hero')&&!w.dataset.h119&&typeof SETUP!=='undefined'&&!SETUP.ed){w.dataset.h119=1;shape(w)}}catch(e){console.log('home119',e.message)}
 return r};
})();
