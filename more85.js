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
