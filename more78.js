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
/* le copie del vecchio riquadro (3 posti) passano una volta sola nell'elenco unico; gli originali restano dove sono */
const migrate=()=>{SLOTS.forEach(n=>{const raw=ls.get(SK(n));if(!raw||ls.get(SK(n)+'-ok')===String(raw.length))return;const i=info(raw);if(!i)return;const d=JSON.parse(raw);Object.values(d.P).forEach(p=>delete p.logo);d.modal=null;d.queue=[];
 if(slotWrite({id:'v78-'+n+'-'+(d.ts||0),name:i.name+' · '+i.when+' (copia '+n+')',ts:d.ts||Date.now(),cid:d.cid,me:d.me,pname:d.P[d.me].name,t:d.t,screen:d.screen,json:JSON.stringify(d)}))ls.set(SK(n)+'-ok',String(raw.length))})};
const card=()=>{try{migrate()}catch(e){}const cur=loadSave(),ok=!!(cur&&cur.screen&&cur.screen!=='over'),n=slotsAll().length,fs=+ls.get(FS)||100;
 return `<div class="card" id="savebox"><h3>Salvataggi e file</h3><p class="note">La partita si salva da sola a ogni mossa. Qui puoi tenerne delle copie (fino a ${SLOTMAX}) o passarla a un altro dispositivo con un file, insieme alle personalizzazioni dei partiti.</p><div class="row wrapr" style="gap:6px;margin:10px 0"><button class="btn sm" data-a="slnew" ${ok&&n<SLOTMAX?'':'disabled'}>Salva una copia</button><button class="btn sm" data-a="export">Esporta in un file</button><label class="btn sm" style="cursor:pointer">Importa da file<input type="file" accept="application/json,.json" data-imp="1" hidden></label></div>${EXMSG||SLOTMSG?`<p class="note ok" role="status">${esc(EXMSG||SLOTMSG)}</p>`:''}${n?slotRows(false,SETUP.slotDel):''}${window.claude?'':'<p class="note">Versione offline: partite e personalizzazioni restano in questo browser.</p>'}</div><div class="card" id="fsbox"><div class="row sp wrapr" style="gap:6px"><span>Dimensione del testo: <b>${fs}%</b></span><span class="row" style="gap:6px"><button class="btn sm" data-a="fsdn" aria-label="Riduci il testo">A−</button><button class="btn sm" data-a="fs0" aria-label="Testo normale">A</button><button class="btn sm" data-a="fsup" aria-label="Ingrandisci il testo">A+</button></span></div></div>`};
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof SETUP!=='undefined'&&SETUP.ed)return h;const k='<div class="card stack"><h3>1 · Scegli il Paese';const i=h.indexOf(k);return i<0?h+card():h.slice(0,i)+card()+h.slice(i)};
if(typeof document!=='undefined'){
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-a^="sl"],[data-a^="fs"]');if(!b)return;const a=b.getAttribute('data-a'),n=+b.getAttribute('data-v');
  if(a==='fsdn'||a==='fsup'||a==='fs0'){let v=+ls.get(FS)||100;v=a==='fs0'?100:Math.max(80,Math.min(150,v+(a==='fsup'?10:-10)));ls.set(FS,String(v));applyFs();render();return}
  if(a==='slnew'){const cur=loadSave();if(cur){const o=S;S=cur;try{slotSave(null,'')}finally{S=o}EXMSG='';render()}return}
 },true);}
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
