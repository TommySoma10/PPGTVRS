/* ===== v115: navigazione a gruppi, «Da fare ora» per tutti, primi passi ===== */
(function(){
const E_=s=>esc(s);
const GROUPSN=[['oggi','Oggi',['pan','cal','not']],['gov','Governo',['dec','min','est']],['parl','Parlamento',['leg','aula','cos']],['conti','Economia',['eco','bil','imp','tes','mon']],['pol','Politica',['par','rap','med','ele']]];
window.groupTabs=function(list){
 list=list.filter(t=>t[0]!=='sta'&&t[0]!=='sto').map(t=>t[0]==='ele'?['ele','Dati']:t);const by={};list.forEach(t=>by[t[0]]=t[1]);
 const groups=GROUPSN.map(([k,n,ts])=>({k,n,tabs:ts.filter(t=>by[t]!=null)})).filter(g=>g.tabs.length);
 const rest=list.map(t=>t[0]).filter(t=>!GROUPSN.some(g=>g[2].includes(t)));
 if(rest.length)groups[groups.length-1].tabs.push(...rest);
 const act_=groups.find(g=>g.tabs.includes(S.tab))||groups[0];
 const badge=g=>g.tabs.some(t=>/\(\d+\)/.test(by[t]))?'<i class="gdot" aria-label="da vedere"></i>':'';
 let h=`<div class="tabs gtabs" role="tablist">${groups.map(g=>`<button class="tab ${g===act_?'on':''}" role="tab" aria-selected="${g===act_}" data-a="tab" data-g="${g.k}" data-v="${g===act_?S.tab:g.tabs[0]}"><i class="gic" aria-hidden="true">${({oggi:'📌',parl:'🏛️',gov:'🖋️',conti:'💶',pol:'🤝',arch:'📊'})[g.k]}</i>${g.n}${badge(g)}</button>`).join('')}</div>`;
 if(act_.tabs.length>1)h+=`<div class="subtabs" role="tablist">${act_.tabs.map(t=>`<button class="stab ${S.tab===t?'on':''}" role="tab" aria-selected="${S.tab===t}" data-a="tab" data-v="${t}">${t==='pan'&&by[t]==='Panoramica'?'Situazione':by[t]}</button>`).join('')}</div>`;
 return h};
if(typeof document!=='undefined'&&!document.getElementById('nav101')){const st=document.createElement('style');st.id='nav101';st.textContent=`
.gtabs{overflow:visible;-webkit-mask-image:none;mask-image:none}.gtabs .tab{flex:1 1 auto;padding-left:6px;padding-right:6px;text-align:center}
@media(max-width:430px){.gtabs .tab{font-size:11px;letter-spacing:0;padding-left:3px;padding-right:3px}}
.subtabs{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 12px}
.stab{border:1px solid var(--line);background:var(--card);color:var(--ink);border-radius:999px;padding:8px 14px;min-height:40px;font:inherit;font-size:14px;cursor:pointer}
.stab.on{background:var(--accent);border-color:var(--accent);color:#fff;font-weight:600}
.gdot{display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--bad);margin-left:5px;vertical-align:super}`;document.head.appendChild(st)}
/* --- «Da fare ora»: voci nuove e versione per l'opposizione --- */
const _ti=todoItems;
todoItems=function(){
 let out=_ti();if(!S||!S.gov)return out;const pm=S.gov.pm===S.me;
 const add=(k,t,tab,l)=>out.unshift([k,t,tab,l]);
 if(pm){
  const w=(S.pipe||[]).filter(x=>x.stage==='wait').length;if(w)out.push(['ok',w+(w>1?' testi sono pronti':' testo è pronto')+' per il voto in aula: puoi portarlo al voto subito.','aula','Vai in Aula']);
  if(E().def>4.5)out.push(['','Il deficit è al '+fmt1(E().def)+'% del PIL: i mercati possono reagire.','tes','Vai ai Conti']);
 }else{
  const a=(S.apipe||[]).length;if(a)out.push(['dn',a+(a>1?' testi del governo sono':' testo del governo è')+' in commissione: puoi contrastarli o emendarli.','leg','Vai a Leggi']);
  if(S.cap>0)out.push(['ok','Hai '+S.cap+' punti di capitale: usali per farti vedere prima di chiudere il trimestre.','pan','Vai alle Azioni']);
  if(S.elecT&&S.elecT-S.t<=2&&S.elecT>=S.t)out.push(['',S.elecT===S.t?'Si vota questo trimestre.':'Elezioni tra '+(S.elecT-S.t)+(S.elecT-S.t===1?' trimestre.':' trimestri.'),'ele','Vai alle Elezioni']);
 }
 if((S.unrest||0)>65)add('dn','Le piazze sono in ebollizione ('+Math.round(S.unrest)+'/100).','par','Vai a Partito');
 return out};
const _ra=renderAI;
renderAI=function(){let h=_ra.apply(this,arguments);if(typeof h!=='string'||!S.gov||S.tab!=='pan'||S.gov.pm===S.me)return h;
 const i=h.indexOf('</div>',h.indexOf('class="subtabs"'));return i>0?h.slice(0,i+6)+todoCard()+h.slice(i+6):h};
/* --- primi passi --- */
const seen=()=>{try{return localStorage.getItem('pp_intro')==='1'}catch(e){return true}};
function intro(){return `<div class="card" style="margin-bottom:12px;border-color:var(--accent)"><div class="lbl">Primi passi</div><h3>Come si gioca</h3><ol style="margin:6px 0 10px;padding-left:20px;line-height:1.5"><li><b>Oggi</b>: qui trovi le cose urgenti («Da fare ora»).</li><li><b>Parlamento</b>: proponi leggi, voti in Aula, riforme costituzionali.</li><li><b>Economia</b>: bilancio, conti dello Stato e imposte.</li><li><b>Governo</b>: le mosse che non passano dal Parlamento, i ministri e gli esteri.</li><li><b>Politica</b>: partito, alleati, media e dati su sondaggi, elettori e storia della partita.</li><li>Spendi i punti di capitale, poi premi <b>Chiudi il trimestre</b> (in basso) per far avanzare il tempo.</li></ol><button class="btn pri sm" data-a="intro101">Ho capito</button></div>`}
const _gp=govPan;govPan=function(){const h=_gp();return S&&S.tab==='pan'&&!seen()?intro()+h:h};
const _act=act;
act=function(a,v){if(a==='intro101'){try{localStorage.setItem('pp_intro','1')}catch(e){}render();return}return _act.apply(this,arguments)};
})();
