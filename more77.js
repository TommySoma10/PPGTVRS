/* ===== v77: nomi reali, solo in locale =====
   Il gioco resta fittizio. Chi vuole può scrivere nel proprio browser
   una tabella «nome del gioco = nome reale» (una per riga): viene salvata
   solo in localStorage e applicata al testo mostrato. Nulla viene inviato
   né incluso nel file. */
(function(){
const KEY='pp_realnames',ON='pp_realnames_on';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const parse=t=>(t||'').split(/\n/).map(l=>l.split('=')).filter(a=>a.length===2&&a[0].trim()&&a[1].trim()).map(a=>[a[0].trim(),a[1].trim()]).sort((a,b)=>b[0].length-a[0].length);
window.realMap=()=>ls.get(ON)==='1'?parse(ls.get(KEY)):[];
window.realApply=function(root){const m=realMap();if(!m.length||typeof document==='undefined'||!root)return 0;let n=0;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let x;while(x=w.nextNode()){const pe=x.parentElement;if(pe&&(pe.closest('textarea,script,style,#realbox')))continue;let s=x.nodeValue,o=s;for(const [a,b] of m)if(s.includes(a))s=s.split(a).join(b);if(s!==o){x.nodeValue=s;n++}}return n};
const card=()=>{const on=ls.get(ON)==='1';return `<div class="card" id="realbox" style="margin-top:12px"><div class="row sp wrapr"><b>Nomi reali (solo su questo dispositivo)</b><button class="btn sm ${on?'on':''}" data-a="realtog">${on?'Attivi':'Spenti'}</button></div><p class="note">Facoltativo. Scrivi una riga per nome nel formato <span class="mono">nome nel gioco = nome reale</span>. La tabella resta nel tuo browser e non viene inviata né salvata nel gioco.</p><textarea id="realtxt" rows="4" style="width:100%;font:inherit;border-radius:8px;padding:8px" placeholder="Giuliana Melloni = ...">${esc(ls.get(KEY)||'')}</textarea><div class="row" style="gap:6px;margin-top:6px"><button class="btn sm" data-a="realsave">Salva tabella</button></div></div>`};
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof SETUP!=='undefined'&&SETUP.ed)return h;return h.replace('</p></div>','</p></div>'+card())};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a^="real"]');if(!b)return;
 const a=b.getAttribute('data-a');
 if(a==='realtog')ls.set(ON,ls.get(ON)==='1'?'0':'1');
 else if(a==='realsave'){const t=document.getElementById('realtxt');if(t)ls.set(KEY,t.value)}
 else return;render()},true);
const _r=render;
render=function(){const r=_r.apply(this,arguments);try{realApply(document.getElementById('app'))}catch(e){}return r};
})();
