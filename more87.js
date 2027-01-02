/* ===== v93: testi territoriali per Paese + fascicolo "a sviluppo" per i disegni di legge ===== */
(function(){
/* 1) "Mezzogiorno" / "Sud" valgono solo per l'Italia: negli altri Paesi si parla delle aree in ritardo di quel Paese */
const AREA={DE:['i','Länder orientali'],UK:['il','Nord dell’Inghilterra'],PL:['la','Polonia orientale'],ES:['il','Sud'],US:['il','Sud'],
 FR:['le','periferie e l’oltremare'],GR:['le','isole e periferie'],PT:['l’','Interior'],JP:['le','aree rurali'],
 IE:['le','contee dell’Ovest'],CA:['i','territori del Nord'],AT:['le','aree rurali'],BE:['la','Vallonia'],NL:['le','province periferiche'],
 SE:['il','Norrland'],FI:['la','Finlandia orientale e settentrionale'],DK:['le','aree periferiche'],NO:['il','Nord'],CZ:['le','regioni del carbone'],BR:['la','Amazzonia'],KR:['il','Gangwon'],AR:['il','Nord-ovest'],AU:['la','Tasmania'],NZ:['i','collegi māori'],AL:['il','Nord-est'],SM:['i','castelli di confine'],LU:['il','Nord'],IS:['i','fiordi occidentali'],AD:['le','valli alte'],MT:['l’','isola di Gozo'],RO:['la','Moldavia e l’Oltenia']};
const PRE={il:['del','al','nel'],la:['della','alla','nella'],le:['delle','alle','nelle'],'l’':['dell’','all’','nell’'],i:['dei','ai','nei'],gli:['degli','agli','negli']};
function base(){try{const c=(typeof S!=='undefined'&&S&&S.screen!=='setup'&&!S.preview&&S.cid)||(typeof SETUP!=='undefined'&&SETUP.cid)||'IT';const all=Object.assign({},typeof SCEN!=='undefined'?SCEN:{},typeof SCENX!=='undefined'?SCENX:{});return (C[c]&&C[c].base)||(all[c]&&all[c].base)||c.slice(0,2)}catch(e){return 'IT'}}
function rep(s,c){if(!/Mezzogiorno|Sud\b|aree interne/.test(s))return s;const a=AREA[c]||['le','aree in ritardo'];const ar=a[0],n=a[1],sp=ar==='l’'?'':' ';const P=PRE[ar];
 const NP=ar+sp+n,DI=P[0]+sp+n,AL=P[1]+sp+n,IN=P[2]+sp+n;
 return s.replace(/Priorità al Mezzogiorno e alle aree interne/g,'Priorità '+AL)
  .replace(/Fondo per il Sud e le aree interne/g,'Fondo per '+NP)
  .replace(/Fondo di perequazione per il Sud e le isole/g,'Fondo di perequazione per '+NP)
  .replace(/studenti del Sud/g,'studenti '+DI).replace(/Maggiorazione al Sud/g,'Maggiorazione '+AL)
  .replace(/Quota del 40% al Sud/g,'Quota del 40% '+AL).replace(/Copertura prima al Sud/g,'Copertura prima '+IN)
  .replace(/per il Mezzogiorno/g,'per '+NP).replace(/del Mezzogiorno/g,DI).replace(/al Mezzogiorno/g,AL).replace(/il Mezzogiorno/g,NP).replace(/Mezzogiorno/g,n)
  .replace(/per il Sud\b(?!-)/g,'per '+NP).replace(/(?<!Paesi )(?<!Corea )del Sud\b(?!-)/g,DI).replace(/al Sud\b(?!-)/g,AL).replace(/nel Sud\b(?!-)/g,IN)}
window.terrApply=function(root){const c=base();if(c==='IT'||typeof document==='undefined'||!root)return 0;let n=0;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const pe=x.parentElement;if(pe&&pe.closest('script,style,textarea'))continue;const o=x.nodeValue;if(!/Mezzogiorno|Sud\b|aree interne/.test(o))continue;
  const r=rep(o,c);if(r!==o){x.nodeValue=r;n++}}return n};
window.terrRep=rep;

/* 2) fascicolo del disegno di legge: schermata a sviluppo in 5 fasi */
const STEPS=[['Idea','Di che cosa si tratta'],['Misure','Livello e voci'],['Clausole','Emendamenti'],['Impatto','Costi, gruppi, voti'],['Presenta','Via al Parlamento']];
const cat=l=>{const c=(typeof CATS!=='undefined'?CATS:[]).find(x=>x[0]===l.cat);return c?c[1]:''};
const E=s=>typeof esc==='function'?esc(s):s;
function slider(l0){const P=parOf(l0);if(!P)return '';const v=curLv(l0.id);
 return `<label class="sl"><span class="note">${E(MON135.un(P.u))}: <b style="color:var(--ink)">${MON135.num(v,P.u)}</b></span><span class="d">${MON135.num(P.min,P.u)}–${MON135.num(P.max,P.u)}</span><input type="range" id="lv-${l0.id}" data-lv="${l0.id}" min="${P.min}" max="${P.max}" step="${P.step}" value="${v}"></label>`}
function draftPage(){
 const id=S.ui.dr;const l0=LAWS.find(x=>x.id===id);if(!l0){S.ui.dr=null;return null}
 const st=S.ui.drs||0;const l=composeLaw(l0,parOf(l0)?curLv(l0.id):null,clsOf(l0.id));
 const nav=`<div class="drsteps" role="tablist">${STEPS.map((s,i)=>`<button class="drst ${i===st?'on':''} ${i<st?'dn':''}" role="tab" aria-selected="${i===st}" data-a="drstep" data-v="${i}"><i>${i<st?'✓':i+1}</i><b>${s[0]}</b><small>${s[1]}</small></button>`).join('')}</div>`;
 let body='';
 const fxAll=Object.entries(l.g||{}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E(GN[g].name)}</span>`).join('');
 if(st===0){const sp=(()=>{try{return support(S.me,l0)}catch(e){return 0}})();
  body=`<div class="card"><h3>${E(lawName(l))}</h3><p>${E(l0.d)}</p><div class="row wrapr" style="gap:6px"><span class="chip">${E(cat(l0))}</span><span class="chip ${sp>1?'up':sp<-1?'dn':''}">${sp>3?'Molto vicina al tuo programma':sp>1?'Vicina al tuo programma':sp<-1?'Lontana dal tuo programma':'Neutra rispetto al tuo programma'}</span></div></div><div class="card"><h3>A chi parla</h3><div class="row wrapr" style="gap:5px">${fxAll||'<span class="note">Nessun gruppo toccato in modo marcato.</span>'}</div><p class="note" style="margin-top:8px">Più avanti potrai regolare il livello della misura e scrivere gli emendamenti: ogni scelta cambia costi, consensi e voti.</p></div>`}
 else if(st===1){const sl=slider(l0);const em=typeof emUI==='function'?emUI(l0):'';
  body=`<div class="card"><h3>Misure della legge</h3>${sl||''}${em||''}${(!sl&&!em)?'<p class="note">Questa legge non ha parametri regolabili: passa direttamente alle clausole.</p>':''}</div>`}
 else if(st===2){body=`<div class="card"><h3>Clausole ed emendamenti</h3><p class="note">Aggiungi clausole per ottenere più voti o per orientare la legge. Quelle scelte sono elencate sotto il pulsante.</p>${clauseUI(l0)}</div>`}
 else if(st===3){const vt=voteLaw(l);const money=(l.cost?`<span class="chip">${l.cost>0?'Costa':'Risparmia'} ${fmt1(Math.abs(l.cost))}% PIL</span>`:'')+(l.rev?`<span class="chip">${l.rev>0?'Gettito +':'Gettito −'}${fmt1(Math.abs(l.rev))}% PIL</span>`:'');
  body=`<div class="card"><h3>Conti</h3><div class="row wrapr" style="gap:6px">${money||'<span class="note">Nessun impatto diretto sul bilancio.</span>'}</div>${window.ecoFx174?ecoFx174(l):''}</div><div class="card"><h3>Gruppi sociali</h3><div class="row wrapr" style="gap:5px">${fxAll||'<span class="note">Nessun effetto marcato.</span>'}</div></div><div class="card"><h3>Previsione di voto</h3>${voteBar(vt)}<p class="note" style="margin-top:6px">${vt.pass?'Con queste scelte la legge passerebbe.':'Con queste scelte la legge non avrebbe i numeri: cambia livello, clausole o cerca alleati.'}</p></div>`}
 else{body=`<div class="card"><h3>Pronta per il Parlamento</h3><p class="note">Alla presentazione vedi le richieste degli alleati e scegli se seguire l’iter ordinario, usare un decreto o porre la fiducia.</p></div>`+lawCardInner(l,'pm','').replace(/<button class="btn sm" data-a="law" data-v="[^"]*:(dl|fid)"[^>]*>[^<]*<\/button>/g,'').replace(/(data-v="[^"]*:ddl"[^>]*>)(Disegno di legge|Presenta) ·/,'$1Presenta al Parlamento ·')}
 const prev=st>0?`<button class="btn" data-a="drstep" data-v="${st-1}">← Indietro</button>`:'<span></span>';
 const next=st<STEPS.length-1?`<button class="btn pri" data-a="drstep" data-v="${st+1}">Avanti: ${STEPS[st+1][0]} →</button>`:'';
 return `<div class="drpage"><div class="row sp wrapr" style="margin:10px 0"><button class="btn sm" data-a="drclose">← Tutte le leggi</button><span class="note">Fascicolo del disegno di legge · fase ${st+1} di ${STEPS.length}</span></div>${nav}<div class="stack">${body}</div><div class="row sp" style="margin:14px 0 70px;gap:8px">${prev}${next}</div></div>`}
const _rg=renderGov;
renderGov=function(){if(typeof S!=='undefined'&&S.ui&&S.ui.dr){const p=draftPage();if(p)return govHeader()+p}return _rg.apply(this,arguments)};
const _lc=lawCard;
lawCard=function(l0,mode){
 if(mode==='pm'&&!S.passed.includes(l0.id)&&!(CO().bicam&&l0.ct)){
  const P=parOf(l0);const l=composeLaw(l0,P?curLv(l0.id):null,clsOf(l0.id));const vt=voteLaw(l);const cl=clsOf(l0.id).length;
  const fx=Object.entries(l.g||{}).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,3).map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E(GN[g].name)}</span>`).join('');
  return `<div class="law"><div><b>${E(lawName(l))}</b><div class="note">${E(l0.d)}</div></div><div class="row wrapr" style="gap:5px">${fx}${l.cost?`<span class="chip">${l.cost>0?'Costa':'Risparmia'} ${fmt1(Math.abs(l.cost))}% PIL</span>`:''}${cl?`<span class="chip">${cl} clausol${cl===1?'a':'e'}</span>`:''}</div><div class="row sp wrapr"><span class="note">${vt.pass?'Passerebbe':'Non passerebbe'} oggi</span><button class="btn pri sm" data-a="dropen" data-v="${l0.id}">Apri il fascicolo →</button></div></div>`}
 return _lc.apply(this,arguments)};
const _act=act;
act=function(a,v){
 if(a==='dropen'){S.ui.dr=v;S.ui.drs=0;render();window.scrollTo(0,0);return}
 if(a==='drstep'){S.ui.drs=+v;render();window.scrollTo(0,0);return}
 if(a==='drclose'){S.ui.dr=null;render();return}
 const was=S&&S.ui&&S.ui.dr;const r=_act.apply(this,arguments);
 if(was&&a==='law'&&String(v).split(':')[0]===was&&S.ui.dr){S.ui.dr=null;render()}
 return r};
const _r=render;
render=function(){const r=_r.apply(this,arguments);try{if(typeof terrApply==='function')terrApply(document.getElementById('app'))}catch(e){}return r};
if(typeof document!=='undefined'&&!document.getElementById('dr87')){const st=document.createElement('style');st.id='dr87';st.textContent=`
.drsteps{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px;margin-bottom:12px}
.drst{display:flex;flex-direction:column;align-items:center;gap:2px;padding:8px 4px;border:1px solid var(--line);border-radius:10px;background:var(--card);color:var(--ink);font:inherit;cursor:pointer;text-align:center}
.drst i{font-style:normal;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--line);font-weight:700;font-size:13px}
.drst b{font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis}.drst small{font-size:11px;color:var(--mut,#666);display:none}
.drst.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}.drst.on i,.drst.dn i{background:var(--accent);color:#fff}
@media(min-width:700px){.drst small{display:block}}`;document.head.appendChild(st)}
})();
