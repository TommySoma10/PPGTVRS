/* ===== v89: font uniforme nel menu in alto; partito personalizzato giocabile ===== */
(function(){
if(typeof document!=='undefined'){
const st=document.createElement('style');st.id='fix89';st.textContent=`
.top .btn,.top .btn.sec,.top .hdr .btn{font-family:var(--f-body)!important;font-size:13px!important;font-weight:600!important;letter-spacing:normal!important;line-height:1.2}
.top .btn.sec{border-bottom:1px solid var(--line)}
.modal .row.sp{flex-wrap:wrap;gap:6px}
.modal .row.sp .row{flex-wrap:wrap}
.npok{margin:8px 0 0;padding:10px 12px;border-radius:8px;border:1.5px solid var(--good);background:color-mix(in srgb,var(--good) 12%,var(--surface));font-size:14px}`;
document.head.appendChild(st)}
if(typeof newPartyForm==='function'){const _n=newPartyForm;
 newPartyForm=function(){let h=_n.apply(this,arguments);
  if(typeof S!=='undefined'&&S&&!S.preview){return h.replace('<h3>Crea un nuovo partito</h3>','<h3>Crea un nuovo partito concorrente</h3>')}
  h=h.replace('<input type="checkbox" id="np-npc" checked> Solo concorrente: lo gestisce il computer, non puoi sceglierlo come tuo partito','<input type="checkbox" id="np-npc"> Solo concorrente (lo gestisce il computer): se lo lasci spento potrai scegliere questo partito e giocare con lui');
  h=h.replace('<h3>Crea un nuovo partito</h3>','<h3>Crea il tuo partito</h3>');
  return h}}
})();
/* sigla leggibile per i partiti creati (prima compariva «U1») */
(function(){
if(typeof mkParty!=='function')return;
const _m=mkParty;
mkParty=function(o){const r=_m.apply(this,arguments);
 try{const id=(o&&o.id)||(r&&r.id);const p=S.P[id];
  if(p&&/^U\d+$/.test(id)&&!p.ab){const w=String(p.name||o.name||'').replace(/[^\p{L}\p{N} ]/gu,'').split(/\s+/).filter(x=>x.length>2||/^\p{Lu}/u.test(x));
   let ab=(w.length>1?w.slice(0,3).map(x=>x[0]).join(''):String(w[0]||id).slice(0,3)).toUpperCase();
   const used=new Set(Object.keys(S.P).filter(k=>k!==id).map(k=>S.P[k].ab||k));let b=ab,i=2;while(used.has(b))b=ab+(i++);p.ab=b}}catch(e){}
 return r};
})();
/* il proprio partito è riconoscibile nelle liste: sigla in grassetto con «tu» */
(function(){
if(typeof document==='undefined'||typeof render!=='function')return;
const st=document.createElement('style');st.textContent='.pbar.mine>span:first-child{font-weight:800}.pbar.mine>span:first-child::after{content:" · tu";font-weight:600;font-size:11px;color:var(--accent)}';document.head.appendChild(st);
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{if(S&&S.me&&S.P&&S.P[S.me]){const l=lab(S.me);document.querySelectorAll('#app .pbar').forEach(row=>{const f=row.firstElementChild;if(f&&f.textContent.trim()===l)row.classList.add('mine')})}}catch(e){}
 return r};
})();
/* programma: le leggi senza cursore (es. «law:ponte») venivano scambiate per «law» + valore:
   la spunta non si vedeva e ogni tocco aggiungeva un doppione */
(function(){
if(typeof pkey!=='function'||typeof pRange!=='function')return;
const _k=pkey;
pkey=function(id){if(typeof id!=='string')return _k(id);if(PFIX[id]||id==='goal:debt'||id.startsWith('C:'))return id;
 const i=id.lastIndexOf(':');if(i<0)return id;const cand=id.slice(0,i);
 let ok=false;try{ok=!!pRange(cand)}catch(e){}
 return ok?cand:id};
})();
