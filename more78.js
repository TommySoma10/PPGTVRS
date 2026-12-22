/* ===== v78: salvataggi (slot, file), avviso errori, accessibilità ===== */
(function(){
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v);return true}catch(e){return false}},del:k=>{try{localStorage.removeItem(k)}catch(e){}}};
const SLOTS=[1,2,3],SK=n=>'palazzo-slot-'+n;
const info=raw=>{try{const s=JSON.parse(raw);if(!s||!s.P||!C[s.cid])return null;return {name:(C[s.cid].name||'Scenario')+' · '+(s.P[s.me]?s.P[s.me].name:''),when:seasonLabel(s.t),ts:s.ts||0}}catch(e){return null}};
window.V78={info,slots:()=>SLOTS.map(n=>({n,i:ls.get(SK(n))?info(ls.get(SK(n))):null}))};
/* avviso se il salvataggio automatico non riesce (memoria piena o modalità privata) */
window.SAVEFAIL=false;
const _save=save;
save=function(){const r=_save.apply(this,arguments);
 try{if(S&&!S.preview){const ok=ls.set('palazzo-save-probe',String(S.ts||1));const fail=!ok;if(fail!==window.SAVEFAIL){window.SAVEFAIL=fail;const el=document.getElementById('savewarn');if(el)el.style.display=fail?'block':'none'}}}catch(e){}
 return r};
/* dimensione del testo */
const FS='pp_fs';const applyFs=()=>{const v=+ls.get(FS)||100;document.documentElement.style.fontSize=v+'%'};
if(typeof document!=='undefined')applyFs();
/* scheda salvataggi nella schermata iniziale */
const card=()=>{const sl=V78.slots();const cur=loadSave();
 const rows=sl.map(({n,i})=>`<div class="row sp wrapr" style="gap:6px;margin-top:6px"><span><b>Slot ${n}</b> · ${i?esc(i.name)+' · '+esc(i.when):'<span class="muted">vuoto</span>'}</span><span class="row" style="gap:6px"><button class="btn sm" data-a="slsave" data-v="${n}" ${cur&&cur.screen&&cur.screen!=='over'?'':'disabled'}>Salva qui</button><button class="btn sm" data-a="slload" data-v="${n}" ${i?'':'disabled'}>Carica</button><button class="btn sm" data-a="sldel" data-v="${n}" ${i?'':'disabled'} aria-label="Svuota lo slot ${n}">✕</button></span></div>`).join('');
 const fs=+ls.get(FS)||100;
 return `<div class="card" id="savebox" style="margin-top:12px"><h3>Salvataggi e accessibilità</h3><p class="note">La partita si salva da sola ad ogni mossa. Qui puoi tenerne fino a tre copie, oppure esportarla in un file.</p>${rows}<div class="row wrapr" style="gap:6px;margin-top:10px"><button class="btn sm" data-a="slexp" ${cur?'':'disabled'}>Esporta in un file</button><label class="btn sm" style="cursor:pointer">Importa da file<input type="file" id="slimp" accept=".json,application/json" style="display:none"></label></div><p class="note ok" id="slmsg" role="status" aria-live="polite" style="min-height:1.2em"></p><div class="row sp wrapr" style="gap:6px;margin-top:6px"><span>Dimensione del testo: <b>${fs}%</b></span><span class="row" style="gap:6px"><button class="btn sm" data-a="fsdn" aria-label="Riduci il testo">A−</button><button class="btn sm" data-a="fs0" aria-label="Testo normale">A</button><button class="btn sm" data-a="fsup" aria-label="Ingrandisci il testo">A+</button></span></div></div>`};
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof SETUP!=='undefined'&&SETUP.ed)return h;const k='<div class="card stack"><h3>1 · Scegli il Paese';const i=h.indexOf(k);return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
const msg=t=>{const m=document.getElementById('slmsg');if(m)m.textContent=t};
const afterMsg=t=>{render();setTimeout(()=>msg(t),0)};
const download=(name,text)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([text],{type:'application/json'}));a.download=name;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},500)};
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a^="sl"],[data-a^="fs"]');if(!b)return;const a=b.getAttribute('data-a'),n=+b.getAttribute('data-v');
  if(a==='fsdn'||a==='fsup'||a==='fs0'){let v=+ls.get(FS)||100;v=a==='fs0'?100:Math.max(80,Math.min(150,v+(a==='fsup'?10:-10)));ls.set(FS,String(v));applyFs();render();return}
  if(a==='slsave'){const raw=ls.get('palazzo-save');if(raw&&info(raw)){if(ls.set(SK(n),raw))afterMsg('Partita copiata nello slot '+n+'.');else afterMsg('Memoria del browser piena: slot non salvato.')}return}
  if(a==='slload'){const raw=ls.get(SK(n));const s=raw&&info(raw)&&JSON.parse(raw);if(s){s.ts=Date.now();ls.set('palazzo-save',JSON.stringify(s));if(window.CLOUD)CLOUD.save=null;S=loadSave();render()}return}
  if(a==='sldel'){ls.del(SK(n));afterMsg('Slot '+n+' svuotato.');return}
  if(a==='slexp'){const raw=ls.get('palazzo-save');if(raw){download('palazzo-e-piazza-salvataggio.json',raw);msg('File esportato.')}return}
 },true);
 document.addEventListener('change',e=>{const f=e.target;if(!f||f.id!=='slimp'||!f.files[0])return;const r=new FileReader();r.onload=()=>{const t=String(r.result);if(info(t)){const s=JSON.parse(t);s.ts=Date.now();if(ls.set('palazzo-save',JSON.stringify(s))){if(window.CLOUD)CLOUD.save=null;afterMsg('Salvataggio importato: premi «Continua».')}else afterMsg('Memoria del browser piena: importazione non riuscita.')}else{importData(t);if(S&&S.screen&&!S.preview&&S.screen!=='setup'){if(window.CLOUD)CLOUD.save=null;render()}else{const x=EXMSG;EXMSG='';afterMsg(x||'File non valido: non è un salvataggio di Palazzo e Piazza.')}}};r.readAsText(f.files[0])},true)}
/* accessibilità: annuncio schermo lettore, focus sul modale, avviso di salvataggio */
let LM=null;
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{const app=document.getElementById('app');if(!app)return r;
  if(!document.getElementById('srlive')){const d=document.createElement('div');d.id='srlive';d.setAttribute('role','status');d.setAttribute('aria-live','polite');d.style.cssText='position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden';document.body.appendChild(d);
   const w=document.createElement('div');w.id='savewarn';w.setAttribute('role','alert');w.style.cssText='display:none;position:fixed;left:8px;right:8px;bottom:8px;z-index:99;background:#b3261e;color:#fff;padding:10px 12px;border-radius:10px;font-size:.9rem';w.textContent='Attenzione: il browser non riesce a salvare la partita (memoria piena o navigazione privata). Esporta un file dalla schermata iniziale.';document.body.appendChild(w)}
  const box=app.querySelector('.modal .box');const key=box?(S&&S.modal?S.modal.kind+':'+(S.modal.id||S.modal.k||'')+':'+(S.modal.res?1:0):''):null;
  if(key!==LM){LM=key;if(box){const t=box.querySelector('h2,h3');document.getElementById('srlive').textContent=t?t.textContent:'';if(!box.hasAttribute('tabindex'))box.setAttribute('tabindex','-1');try{box.focus({preventScroll:true})}catch(e){}}}
 }catch(e){}
 return r};
})();
