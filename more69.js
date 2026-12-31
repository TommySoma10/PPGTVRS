/* more69 — interfaccia più chiara: contrasto, testata compatta, schede scorrevoli, setup a passi, accessibilità */
(function(){
if(typeof document==='undefined'||!document.head||!document.documentElement||!document.documentElement.setAttribute)return;
const UXK='palazzo-ux';
let UX={fs:0,hc:0,hm:0,showC:0,showP:0,go:null};
try{const o=JSON.parse(localStorage.getItem(UXK)||'{}');UX.fs=o.fs|0;UX.hc=o.hc|0}catch(e){}
function uxSave(){try{localStorage.setItem(UXK,JSON.stringify({fs:UX.fs,hc:UX.hc}))}catch(e){}}
function uxAttrs(){const r=document.documentElement;r.setAttribute('data-fs',UX.fs);r.setAttribute('data-hc',UX.hc)}
uxAttrs();

const css=`
:root{--muted:#46535f}
@media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--muted:#aebbc7;--line:#33455a}}
:root[data-theme="dark"]{--muted:#aebbc7;--line:#33455a}
.lbl{font-size:12px;letter-spacing:.07em}
.btn span{font-size:13.5px}
.btn.sm{font-size:14px}
.tbl th{font-size:12px}
.when{font-size:12.5px}
.chip{font-size:13px}
.note{line-height:1.5}
@media (max-width:640px){
 body{font-size:16px}
 .brand{font-size:20px}
 .top{gap:8px;padding-block:4px 6px}
 .top .when{order:3;width:100%;font-size:12px}
 .top .hdr{gap:6px;width:100%}
 .top .hdr .btn{flex:1 1 auto;justify-content:center;text-align:center}
 .top .hdr[data-hm="0"] .sec{display:none}
 .dock .btn.pri{min-width:0;flex:1}
 .guide-c{padding:12px}
}
@media (min-width:641px){.top .uxmore{display:none}}
.top .hdr .home{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);font-weight:600}
.tabs{position:relative;scroll-snap-type:x proximity;-webkit-overflow-scrolling:touch;gap:2px;border-bottom:1px solid var(--line)}
.tab{font-size:13px;padding:11px 14px;scroll-snap-align:center;min-height:44px}
.tab.on{font-weight:600;background:var(--surface);border-radius:6px 6px 0 0}
@media (max-width:640px){.tabs{-webkit-mask-image:linear-gradient(90deg,#000 88%,transparent);mask-image:linear-gradient(90deg,#000 88%,transparent);padding-right:28px}}
@media (min-width:900px){.tabs{flex-wrap:wrap;overflow:visible}}
.cost{font-style:normal;float:right;font-family:var(--f-mono);font-size:12px;font-weight:500;background:var(--surface);border:1px solid var(--line);border-radius:3px;padding:1px 7px;margin-left:8px;white-space:nowrap}
.btn:not(.pri):not(.sm):not(.on):hover{background:var(--surface)}
.btn[disabled] b{text-decoration:none}
.uxsum{background:var(--raised);border:1px solid var(--accent);border-radius:6px;padding:10px 12px}
.uxsum b{font-size:17px}
.btn.pri[data-a="start"]{position:sticky;bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:6;box-shadow:0 8px 22px rgba(0,0,0,.28);min-height:52px;font-size:16px}
.stepn{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:var(--accent);color:var(--accent-ink);font:600 13px var(--f-mono);margin-right:8px;vertical-align:middle}
html[data-fs="1"] #app{zoom:1.1}
html[data-fs="2"] #app{zoom:1.22}
html[data-fs="3"] #app{zoom:1.36}
html[data-hc="1"]{--ink:#000;--muted:#2b3640;--line:#7b8794;--accent:#00514c;--bg:#fff;--raised:#eef1f4}
html[data-hc="1"][data-theme="dark"]{--ink:#fff;--muted:#dbe3ea;--line:#8aa0b5;--accent:#6fe0d6;--bg:#000;--surface:#0a0f14;--raised:#131b24}
html[data-hc="1"] .btn,html[data-hc="1"] .card{border-width:2px}
html[data-hc="1"] .pri{outline:2px solid var(--ink)}
`;
const st=document.createElement('style');st.id='ux69';st.textContent=css;document.head.appendChild(st);

const NUMW=['Zero','Uno','Due','Tre','Quattro','Cinque','Sei','Sette','Otto','Nove','Dieci','Undici','Dodici','Tredici','Quattordici','Quindici','Sedici','Diciassette','Diciotto','Diciannove','Venti'];

function el(h){const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild}

function uxPost(){
 const app=document.getElementById('app');if(!app)return;
 const inSetup=!S||S.screen==='setup'||S.preview;
 /* --- testata partita --- */
 const hdr=app.querySelector('.top .row.wrapr');
 if(hdr&&!inSetup){
  hdr.classList.add('hdr');hdr.setAttribute('data-hm',UX.hm?'1':'0');
  hdr.querySelectorAll('[data-a]').forEach(b=>{const a=b.dataset.a;if(a==='home')b.classList.add('home');else if(['slots','cusopen','help','optopen'].includes(a))b.classList.add('sec')});
  if(!hdr.querySelector('.uxmore')){
   const m=el('<button class="btn sm uxmore" data-a="uxh">'+(UX.hm?'✕ Chiudi':'☰ Altro')+'</button>');
   const th=hdr.querySelector('[data-a="theme"]');hdr.insertBefore(m,th||null);
   hdr.insertBefore(el('<button class="btn sm sec" data-a="uxfs" title="Dimensione del testo" aria-label="Dimensione del testo">Aa'+(UX.fs?' +'+UX.fs:'')+'</button>'),th||null);
   hdr.insertBefore(el('<button class="btn sm sec" data-a="uxhc" title="Contrasto alto" aria-label="Contrasto alto">Contrasto'+(UX.hc?': sì':'')+'</button>'),th||null);
  }
  if(UX.hm){const t=hdr.querySelector('[data-a="theme"]');if(t)t.classList.add('sec')}
 }
 /* --- scheda attiva visibile nella barra --- */
 app.querySelectorAll('.tabs').forEach(t=>{const on=t.querySelector('.tab.on');if(on&&t.scrollWidth>t.clientWidth+4){const x=on.offsetLeft-(t.clientWidth-on.offsetWidth)/2;t.scrollLeft=Math.max(0,x)}});
 /* --- costi delle azioni in evidenza --- */
 app.querySelectorAll('.card .btn:not(.pri):not(.sm) > b').forEach(b=>{
  if(b.children.length)return;const tx=b.textContent;const i=tx.lastIndexOf(' · ');if(i<0)return;
  const tail=tx.slice(i+3);if(!/^(\d+([.,]\d+)?\s*(mln|azion[ei]?|milioni)|gratis|\d+\s*az)/i.test(tail))return;
  b.textContent=tx.slice(0,i);const c=document.createElement('em');c.className='cost';c.textContent=tail;b.appendChild(c)});
 /* --- schermata iniziale a passi --- */
 if(inSetup){
  const lead=app.querySelector('.hero .lead');
  if(lead){const n=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city).length;lead.textContent=lead.textContent.replace(/(Sedici|Diciassette|Quindici|Diciotto) Paesi/,(NUMW[n]||n)+' Paesi')}
  const card=[...app.querySelectorAll('.card.stack')].find(c=>{const h=c.querySelector('h3');return h&&/^1 ·/.test(h.textContent)});
  if(card&&SETUP&&SETUP.cid){
   const h3s=[...card.querySelectorAll('h3')];
   const copts=card.querySelector('.opts');
   const c0=C[SETUP.cid];
   if(copts&&!UX.showC&&!/^U/.test(SETUP.cid)&&!c0.scen&&!c0.city){
    copts.style.display='none';
    const sm=el(`<div class="row sp wrapr uxsum"><div><div class="lbl">Paese scelto</div><b>${esc(c0.name)}</b> <span class="muted">· ${esc(c0.chamber)} · ${c0.seats} seggi</span></div><button class="btn sm" data-a="uxc">Cambia</button></div>`);
    copts.parentNode.insertBefore(sm,copts)}
   else if(copts&&UX.showC){copts.parentNode.insertBefore(el('<div class="row" style="justify-content:flex-end"><button class="btn sm" data-a="uxc">Chiudi elenco</button></div>'),copts)}
   const h2=h3s.find(h=>/^2 ·/.test(h.textContent));
   if(h2){const po=h2.parentElement.nextElementSibling;
    if(po&&po.classList.contains('opts')&&SETUP.pid&&!UX.showP){
     [...po.children].forEach(b=>{if(!b.classList.contains('on')&&b.id!=='ind202')b.style.display='none'});
     const bt=el('<button class="btn sm" data-a="uxp" style="margin-top:2px">Cambia partito</button>');po.parentNode.insertBefore(bt,po.nextSibling)}
    else if(po&&po.classList.contains('opts')&&SETUP.pid&&UX.showP){po.parentNode.insertBefore(el('<div class="row" style="justify-content:flex-end"><button class="btn sm" data-a="uxp">Chiudi elenco</button></div>'),po)}}
   h3s.forEach(h=>{const m=/^(\d) · (.*)$/.exec(h.textContent);if(m){h.innerHTML='<span class="stepn">'+m[1]+'</span>'+esc(m[2])}});
  }
  if(UX.go){const g=UX.go;UX.go=null;const t=[...app.querySelectorAll('h3')].find(h=>h.querySelector('.stepn')&&h.querySelector('.stepn').textContent===g);if(t)setTimeout(()=>t.scrollIntoView({behavior:'smooth',block:'start'}),60)}
 }
 /* --- guida compatta --- */
 app.querySelectorAll('.card[style*="border-color:var(--accent)"]').forEach(c=>c.classList.add('guide-c'));
}

const _render=render;render=function(){_render.apply(this,arguments);try{uxPost()}catch(e){console.log('ux',e)}};

const _act=act;act=function(a,v){
 if(a==='uxh'){UX.hm=!UX.hm;render();return}
 if(a==='uxc'){UX.showC=!UX.showC;render();return}
 if(a==='uxp'){UX.showP=!UX.showP;render();return}
 if(a==='uxfs'){UX.fs=(UX.fs+1)%4;uxSave();uxAttrs();render();return}
 if(a==='uxhc'){UX.hc=UX.hc?0:1;uxSave();uxAttrs();render();return}
 if(a==='setc'){UX.showC=0;UX.showP=0;UX.go='2'}
 if(a==='setp'){UX.showP=0;UX.go='3'}
 return _act.apply(this,arguments)};
window.UX69=UX;
})();
