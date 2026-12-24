/* ===== v121: promesse sempre in vista, con lo stato e il peso sul voto ===== */
(function(){
const okSt=st=>st==='kept'||st==='kept?'||st==='partial';
const where=id=>id.startsWith('law:')?['leg','Leggi']:id.startsWith('C:')?['cos','Costituzione']:id.startsWith('goal:')?['eco','Economia']:['bil','Bilancio'];
/* stessa formula del conto di fine legislatura, applicata e poi annullata */
function effect(sts){
 const P=S.P[S.me],gmS={...P.gm},chS=P.ch;const before=computeShares().nat[S.me]||0;let k=0,b=0;
 sts.forEach(([id,ok])=>{const g=expandG(promG(id));const w=window.PESO156?PESO156(id):1;ok?k++:b+=w;Object.entries(g).forEach(([x,v])=>{if(v>0)gm(S.me,x,ok?.025:-.035*w)})});
 ch(S.me,.12*k-.22*b);const after=computeShares().nat[S.me]||0;P.gm=gmS;P.ch=chS;return (after-before)*100}
window.promEffect=()=>S.prog?effect(S.prog.list.map(id=>[id,okSt(promStatus(id))])):0;
const sign=x=>(x>=0?'+':'−')+fmt1(Math.abs(x));
window.promCard=function(){
 const pr=S&&S.prog;if(!pr||pr.done||!pr.list.length)return '';
 const rows=pr.list.map(id=>{const st=promStatus(id);return {id,st,ok:okSt(st)}});
 const kept=rows.filter(r=>r.ok).length,pm=S.gov&&S.gov.pm===S.me;
 const now=effect(rows.map(r=>[r.id,r.ok])),all=effect(rows.map(r=>[r.id,true]));
 const counts=pr.ruled||pm;
 return `<div class="card span" style="margin-bottom:12px"><div class="row sp wrapr" style="gap:8px"><h3 style="margin:0">Le tue promesse</h3><span class="chip ${kept===rows.length?'ok':kept?'':'dn'}">${kept} su ${rows.length} a posto</span></div>
 <div class="meter" style="margin:10px 0"><i style="width:${Math.round(kept/rows.length*100)}%"></i></div>
 ${rows.map(r=>{const [tab,l]=where(r.id);return `<div class="row sp" style="gap:8px;margin:7px 0"><span style="min-width:0">${esc(promName(r.id))}</span><span class="row" style="gap:6px;flex:none"><span class="chip ${r.ok?'ok':'dn'}">${promLabel(r.st)}</span>${!r.ok&&r.st!=='broken'&&pm?`<button class="btn sm" data-a="tab" data-v="${tab}" aria-label="Vai a ${l}">Vai</button>`:''}</span></div>`}).join('')}
 <p class="note ${counts&&now<0?'wa':''}" style="margin:10px 0 0">${counts?`Se il conto arrivasse oggi: <b>${sign(now)} punti</b> nelle intenzioni di voto. Mantenendole tutte: <b>${sign(all)}</b>. Il conto si fa alla fine della legislatura.${window.TESTO156?TESTO156():''}`:'Contano solo se entri nel governo: all’opposizione nessuno te ne chiede conto.'}</p></div>`};
const _td=todoCard;todoCard=function(){return _td.apply(this,arguments)+promCard()};
/* al conto finale: elenco di cosa è stato mantenuto e quanto ha pesato */
const _ev=evalProgram;
evalProgram=function(){
 const pr=S.prog;if(!pr||pr.done||!pr.ruled)return _ev.apply(this,arguments);
 const rows=pr.list.map(id=>{const st=promStatus(id);return [id,st==='kept'||st==='kept?'||st==='partial']}),pts=effect(rows);
 const r=_ev.apply(this,arguments);
 const m=[S.modal,...(S.queue||[])].find(x=>x&&x.kick==='Le promesse');
 if(m)m.tx+=' '+rows.map(([id,ok])=>(ok?'✓ ':'✗ ')+promName(id)).join(' · ')+'. Effetto sulle intenzioni di voto: '+sign(pts)+' punti.'+(window.TESTO156?TESTO156():'');
 return r};
})();
