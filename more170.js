/* ===== v167: schermate più pulite sul telefono =====
   Non cambia nessuna regola: sposta, ripiega e mette in fila quello che c'era già. */
(function(){
if(typeof document==='undefined')return;
const st=document.createElement('style');st.id='st170';st.textContent=`
.wrap>.card+.grid,.wrap>.grid+.card,.wrap>.grid+.grid,.grid>.card+.card{margin-top:0}
.wrap>.grid+.card{margin-top:12px!important}
/* spiegazioni che si aprono quando servono */
.why170{margin-top:4px}.why170>summary{cursor:pointer;list-style:none;display:inline-flex;align-items:center;gap:6px;min-height:40px;font-size:13.5px;color:var(--muted);text-decoration:underline;text-underline-offset:3px;text-decoration-color:var(--line)}
.why170>summary::-webkit-details-marker{display:none}.why170>summary::before{content:'?';flex:none;width:18px;height:18px;border-radius:50%;border:1px solid currentColor;font-size:12px;line-height:17px;text-align:center;text-decoration:none;display:inline-block}
/* riquadri che si aprono: in chiusura resta il dato che conta */
.fc170>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:10px;min-height:44px}
.fc170>summary::-webkit-details-marker{display:none}.fc170>summary h3{margin:0!important;flex:1;min-width:0}
.fc170>summary .v170{font-size:13.5px;color:var(--muted);text-align:right}.fc170>summary::after{content:'›';flex:none;font-size:20px;color:var(--muted);transition:transform .15s}.fc170[open]>summary::after{transform:rotate(90deg)}
.card:has(>.fc170){padding-top:8px;padding-bottom:8px}.fc170[open]{padding-bottom:8px}
/* scenari: in fila per nome */
.sf170{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}.sf170 .btn{min-height:40px;padding:6px 11px}
.sr170{border-top:1px solid var(--line)}.sr170>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;min-height:46px}
.sr170>summary::-webkit-details-marker{display:none}.sr170>summary b{flex:1;min-width:0;font-size:15.5px}.sr170>summary small{font-size:12.5px;color:var(--muted);text-align:right}
.sr170>summary::after{content:'›';flex:none;font-size:20px;color:var(--muted);transition:transform .15s}.sr170[open]>summary::after{transform:rotate(90deg)}
.sr170.on>summary b{color:var(--accent)}.sr170>div{padding:0 0 14px}.sr170>div p{margin:0 0 8px;line-height:1.45;font-size:14.5px}
.mi170>summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;min-height:44px}.mi170>summary::-webkit-details-marker{display:none}.mi170>summary>span{flex:1;min-width:0}.mi170>summary b,.mi170>summary small{display:block}.mi170>summary small{font-size:13px;color:var(--muted)}.mi170>summary em{font-style:normal;font-size:12.5px;color:var(--muted);text-align:right;max-width:96px}.mi170>summary em.ko{color:var(--bad,#b3261e)}.mi170>summary::after{content:'›';font-size:20px;color:var(--muted)}.mi170[open]>summary::after{transform:rotate(90deg)}
.card .card:has(>.mi170){padding:4px 10px!important}.mi170[open]{padding-bottom:8px}
/* azioni della campagna: per famiglia, due per riga */
.ag170{grid-column:1/-1;margin:10px 0 0}.opts.a170{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px}.a170>.btn{padding:9px 10px;min-height:58px;align-content:start}.a170>.btn>span{font-size:12.5px;line-height:1.35}.nod170>.btn>b~span:not([class]){display:none}.nod170>.btn{min-height:46px;align-content:center}
.a170 .cost{float:none;display:table;margin:3px 0 2px}
@media(min-width:760px){.opts.a170{grid-template-columns:repeat(4,minmax(0,1fr))!important}}
@media(prefers-reduced-motion:reduce){.fc170>summary::after,.sr170>summary::after{transition:none}}
/* testata: metà altezza, stessi pulsanti */
@media(max-width:480px){
 .wrap>.top{display:grid!important;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:6px 8px!important;padding:9px 12px 10px!important;border-radius:14px!important}
 .wrap>.top .brand{font-size:19px!important;line-height:1.15;white-space:nowrap}
 .wrap>.top .brand small{display:none}
 .wrap>.top .when{margin:0!important;font-size:12px!important;letter-spacing:.02em!important;text-align:right;grid-row:1;grid-column:2;justify-self:end;line-height:1.25;overflow-wrap:anywhere}
 .wrap>.top .hdr{grid-column:1/-1;grid-row:2;margin:0!important}
 .wrap>.top .hdr .btn{min-height:38px!important}
 .wrap>.strip{margin:6px 0!important;height:6px!important}
 .gh170{margin-bottom:8px!important;gap:6px!important}.gh170 .lbl{font-size:12px;letter-spacing:.03em}.gh170 h2{font-size:23px!important;line-height:1.1!important;margin:0!important}
 .gh170>div:first-child .note{background:none!important;border:0!important;padding:0!important;margin:2px 0 0!important;font-size:13px!important;line-height:1.35!important}
 .gh170 .hd113{width:100%;justify-content:space-between;gap:8px 12px!important;flex-wrap:nowrap}.gh170 .hd113 .big{font-size:22px!important;line-height:1.1}.gh170 .hd113>div{min-width:0}
 .gtabs{margin-bottom:8px!important}.gtabs .tab{padding-top:4px!important;padding-bottom:5px!important;min-height:50px!important}.gtabs .gic{font-size:17px!important;line-height:1.2!important}
 .subtabs{margin-bottom:10px!important}
 .op170{padding:2px 0 4px!important;border:0!important;background:none!important;box-shadow:none!important;margin-bottom:6px!important}
 .hid170{display:none}
 .dock{padding-top:6px!important}.dock .btn.pri{min-height:46px}
}`;document.head.appendChild(st);
const el=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
/* quello che hai aperto resta aperto finché giochi; non entra nel salvataggio */
const OP=window.OP170={};
const keep=(d,k)=>{if(OP[k])d.open=true;d.addEventListener('toggle',()=>{OP[k]=d.open});return d};

/* ---------- scenari ---------- */
const F={tutti:['Tutti',()=>1],vecchi:['Prima del 1990',y=>y<1990],novanta:['1990–2007',y=>y>=1990&&y<2008],crisi:['2008–2015',y=>y>=2008&&y<2016],oggi:['Dal 2016',y=>y>=2016],debito:['Trattative sul debito',(y,k)=>!!(window.TAV168&&TAV168.T[k])]};
const yr=k=>+(k.match(/\d{4}$/)||[0])[0];
const diff=k=>{const d=((window.SC166||{}).DIF||{})[k];return d&&d[0]>=0?'da primo '+d[0]+'/10':''};
const _sp=scenPanel;window.scenPanel=scenPanel=function(){
 const src=_sp.apply(this,arguments);if(!SETUP.sshow)return src;
 const all={...SCEN,...SCENX},keys=Object.keys(all),f=F[SETUP.sf170]?SETUP.sf170:'tutti';
 const hd=src.slice(0,src.indexOf('</button></div>')+15);
 const det=k=>{const m=new RegExp('data-v="'+k+'"[^>]*>.*?</b>(.*?)</button>','s').exec(src);return m?m[1].replace(/<span class="note"[^>]*>/g,'<p>').replace(/<span>/,'<p>').replace(/<\/span>/g,'</p>'):'<p>'+esc(all[k].sub)+'</p>'};
 const by={};keys.filter(k=>F[f][1](yr(k),k)).forEach(k=>{(by[all[k].base]=by[all[k].base]||[]).push(k)});
 const nm=b=>C[b]?C[b].name:b;
 return hd+'<div class="sf170" role="group" aria-label="Filtra gli scenari">'+Object.keys(F).map(x=>'<button class="btn sm '+(x===f?'on':'')+'" aria-pressed="'+(x===f)+'" data-a="sf170" data-v="'+x+'">'+F[x][0]+'</button>').join('')+'</div>'
 +Object.keys(by).sort((a,b)=>nm(a).localeCompare(nm(b))).flatMap(b=>by[b].sort((x,y)=>all[x].t0-all[y].t0)).map(k=>'<details class="sr170 '+(SETUP.cid===k?'on':'')+'" name="sr170"><summary>'+(window.flagSVG?flagSVG(all[k].base,13):'')+'<b>'+esc(all[k].label)+'</b><small>'+diff(k)+'</small></summary><div>'+det(k)+'<button class="btn pri" data-a="setc" data-v="'+k+'">Gioca '+esc(all[k].label)+'</button></div></details>').join('')};
const _a=act;act=function(a,v){
 if(a==='sf170'){SETUP.sf170=v;render();return}
 if(a==='nod170'){const z=!nod();OP.nod=z;try{localStorage.setItem('pp_nod170',z?'1':'0')}catch(e){}render();return}
 if(a==='setc'){SETUP.sshow=false;const o=SETUP.op||(SETUP.op={});o.altri=!!(v&&C[v]&&C[v].city);o.paese=false;const r=_a.apply(this,arguments);
  try{const h=document.querySelector('#app .det119[data-k="scen"]')||[...document.querySelectorAll('#app .stepn')][1];if(h&&h.scrollIntoView)h.scrollIntoView({block:'start'})}catch(e){}return r}
 return _a.apply(this,arguments)};
/* scelto il Paese, la griglia si chiude: si riapre con un tocco */
function setup(w){const c=[...w.querySelectorAll('.o2.lean')].find(o=>o.querySelector('[data-a="setc"]'));if(!c||!SETUP.cid||!C[SETUP.cid]||c.closest('details'))return;
 const ld=w.querySelector('.hero .lead');if(ld)ld.classList.add('hid170');
 const o=SETUP.op||(SETUP.op={}),b=C[C[SETUP.cid].cc||C[SETUP.cid].base||((SCEN[SETUP.cid]||SCENX[SETUP.cid]||{}).base)||SETUP.cid]||C[SETUP.cid];
 const d=el('<details class="det119" data-k="paese"'+(o.paese?' open':'')+'><summary><span><b>'+esc(b.name)+'</b> <small>· cambia Paese</small></span></summary></details>');c.before(d);d.appendChild(c);d.addEventListener('toggle',()=>{o.paese=d.open})}

/* ---------- spiegazioni fisse ---------- */
const WHY=/^(In forma: comizi|Ogni canale parla|Le entrate crescono con i sondaggi|Una sede locale|Assumere costa una volta|Fai raccogliere informazioni|Il debito si rinnova|A politiche invariate|Valori in percentuale del PIL|Spalma le variazioni|La spesa in infrastrutture|Le regole europee fissano|Le agenzie rivedono|Sotto [\d,]+ i sindacati|Cala con scandali|Ogni cerchio è un partito|Il peso dei gruppi sociali|I temi in cima|Stime del modello|La linea di ogni giornale|Ogni istituto ha un suo|Sostituire un ministro costa|Tasso, cambio e acquisti|Da quanto un partito|Struttura semplificata|Confederazione, Cantone|Ogni intervento costa|Buoni rapporti con|Distacco della tua coalizione|Concentrare il potere|Le forme democratiche|Telegiornali e licenze)/;
function why(w){w.querySelectorAll('.card p.note,.card div.note').forEach(n=>{const t=n.textContent.trim();if(t.length<95||!WHY.test(t)||n.closest('.why170')||n.querySelector('button,input'))return;
 const d=keep(el('<details class="why170"><summary>Come funziona</summary></details>'),'w'+t.slice(0,24));n.before(d);d.appendChild(n)})}

/* ---------- riquadri di secondo piano ---------- */
const val=(c,rx)=>{const r=[...c.querySelectorAll('tr,.row')].find(x=>rx.test(x.textContent));if(!r)return '';const k=r.children;return k.length?k[k.length-1].textContent.trim():''};
const tot=(c,rx)=>{const r=[...c.querySelectorAll('tr')].find(x=>rx.test(x.textContent));return r&&r.children[1]?r.children[1].textContent.trim():''};
const FG=[[/^(Sondaggi per fasce|Istituti di sondaggio)/,()=>''],[/^Come cambia il Paese/,()=>''],[/^Sedi e volontari/,()=>'regione per regione']];
const FC={eco:[[/^Conti pubblici/,c=>'deficit '+val(c,/^\s*Deficit/).split('·')[0].trim()],[/^Mercati e regole/,c=>val(c,/^\s*Giudizio medio/)],[/^Parti sociali/,c=>{const x=[...c.querySelectorAll('tr')].slice(0,2).map(t=>t.lastElementChild.textContent.trim());return x.length===2?'sindacati '+x[0]+' · imprese '+x[1]:''}],[/^Come funziona/,()=>'']],
 bil:[[/^Debito e interessi/,()=>'debito '+fmt1(E().debt)+'%'],[/^Proiezione triennale/,()=>'tre anni'],[/^Tempi di attuazione/,c=>(c.querySelector('.btn.on')||{}).textContent||''],[/^Titoli di Stato/,()=>'rende '+fmt1(E().yld)+'%']],
 tes:[[/^Entrate/,c=>tot(c,/^\s*Entrate totali/)],[/^Uscite/,c=>tot(c,/^\s*Uscite totali/)],[/^Sostenibilità/,()=>'debito '+fmt1(E().debt)+'%'],[/^Imposte/,()=>'aliquote e soglie'],[/^Interventi sui conti/,()=>'tagli, evasione, vendite']],
 ele:[[/^Bussola politica/,()=>'']]};
function box(c,t,v){const h=c.querySelector(':scope>h3');if(!h)return;const d=keep(el('<details class="fc170"><summary><span class="v170"></span></summary></details>'),'f'+t);d.querySelector('.v170').textContent=v;const s=d.firstElementChild;[...c.childNodes].forEach(n=>{if(n!==h)d.appendChild(n)});s.prepend(h);c.appendChild(d)}
function fold(w){const L=FG.concat(S.screen==='campaign'?[]:FC[S.tab]||[]);w.querySelectorAll('.card').forEach(c=>{const h=c.querySelector(':scope>h3');if(!h)return;const f=L.find(x=>x[0].test(h.textContent.trim()));if(!f)return;let v='';try{v=f[1](c)}catch(e){}
 box(c,h.textContent.trim(),v.replace(/undefined|NaN/g,''))})}

/* ---------- azioni della campagna ---------- */
const nod=()=>{try{return localStorage.getItem('pp_nod170')==='1'}catch(e){return !!OP.nod}};
const AG=[['Tra la gente',/^(Comizio|Porta a porta|Tour in pullman|Cerca un sostegno|Mobilitazione finale)/],['Televisione e social',/^(Spot TV|Annunc|Tema della settimana|Campagna social|Sfida a duello|Duello|Volantin|Manifest)/],['Contro gli avversari',/^(Attacca|Risposta rapida|Sondaggio riservato)/],['Partito e soldi',/./]];
function camp(w){const c=[...w.querySelectorAll('.card')].find(x=>/^Azioni della settimana/.test((x.querySelector('h3')||{}).textContent||''));if(!c)return;const o=[...c.querySelectorAll('.opts')].find(x=>x.querySelectorAll(':scope>[data-a="cpick"]').length>6);if(!o)return;
 o.classList.add('a170');const b=[...o.children],g=AG.map(()=>[]);b.forEach(x=>{const t=((x.querySelector('b')||x).textContent||'').trim();g[AG.findIndex(a=>a[1].test(t))].push(x)});
 const hid=nod();o.classList.toggle('nod170',hid);o.appendChild(el('<div class="ag170" style="margin:0"><button class="btn sm" data-a="nod170" aria-pressed="'+hid+'">'+(hid?'Mostra':'Nascondi')+' che cosa fanno</button></div>'));
 g.forEach((L,i)=>{if(!L.length)return;o.appendChild(el('<div class="lbl ag170">'+AG[i][0]+'</div>'));L.forEach(x=>o.appendChild(x))});
 /* prima si decide e si agisce, poi il resto */
 const card=rx=>[...w.querySelectorAll('.card')].find(x=>rx.test((x.querySelector('h3')||{}).textContent||''));
 const occ=card(/^Occasioni/),tema=card(/^Il tema caldo/),lead=card(/^Il leader/),dia=card(/^Diario/);const par=c.parentNode;
 if(tema&&tema.parentNode===par)par.insertBefore(c,tema.nextSibling);
 if(occ&&occ.parentNode===par)c.after(occ);if(lead&&lead.parentNode===par)(occ&&occ.parentNode===par?occ:c).after(lead);
 if(dia)box(dia,'Diario','')}

/* i ministri in fila: nome e rischio; al tocco il resto e i sostituti */
function mini(w){if(S.screen==='campaign'||S.tab!=='min')return;w.querySelectorAll('.card .card').forEach(c=>{const top=c.querySelector(':scope>.row.sp'),b=top&&top.querySelector('b');if(!b||!c.querySelector('[data-a="minrep"]'))return;
 const who=top.querySelector('.note'),risk=c.querySelector('.meter+.mono'),st=((top.querySelector('.mono')||{}).textContent.match(/★/g)||[]).length;
 const d=keep(el('<details class="mi170"><summary><span><b></b><small></small></span><em></em></summary></details>'),'m'+b.textContent);
 d.querySelector('b').textContent=b.textContent;d.querySelector('small').innerHTML=who?who.innerHTML:'';const e=d.querySelector('em');e.innerHTML='capacità '+st+'/5<br>rischio '+(risk?esc(risk.textContent.trim()):'–');if(risk&&parseFloat(risk.textContent)>=50)e.className='ko';
 [...c.childNodes].forEach(n=>d.appendChild(n));b.parentNode.style.display='none';c.appendChild(d)})}

const _r=render;render=function(){const r=_r.apply(this,arguments);
 try{const w=document.querySelector('#app .wrap');if(!w||w.dataset.p170||window.NO170)return r;w.dataset.p170=1;
  if(w.querySelector(':scope>.hero')){if(typeof SETUP!=='undefined'&&!SETUP.ed)setup(w);return r}
  if(!S)return r;
  const g=w.querySelector('.hd113')||w.querySelector('.pips');const gh=g&&g.closest('.row.sp');if(gh)gh.classList.add('gh170');
  if(['gov','ai','campaign'].includes(S.screen)){why(w);fold(w);mini(w);[...w.children].forEach(c=>{if(c.classList.contains('card')&&/^\s*Sei all’opposizione/.test(c.textContent)&&!c.querySelector('button'))c.classList.add('op170')});if(S.screen==='campaign')camp(w)}
 }catch(e){console.log('p170',e.message)}
 return r};
if(typeof GUIDE131!=='undefined'&&GUIDE131.push)GUIDE131.push(()=>[['Schermate','I riquadri con la freccia si aprono con un tocco: da chiusi mostrano il dato che conta. Le spiegazioni stanno sotto «Come funziona». Nella schermata iniziale gli scenari storici sono in fila per nome e si filtrano per epoca; «da primo 7/10» vuol dire che, giocando bene a livello Normale con il partito in testa, si guida il governo circa 7 volte su 10.']]);
})();
