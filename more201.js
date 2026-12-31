/* ===== v183: scaglioni variabili nell'imposta sul reddito =====
   Nella «Riforma dell'imposta sul reddito» il numero di scaglioni non è più fisso: si dividono, si tolgono, fino all'aliquota unica (da 1 a 10).
   Le voci della legge restano nt (soglia esente), r0, t0, r1, t1…; la novità è ns, il numero di scaglioni. Senza ns valgono quelli di oggi:
   così le partite salvate prima non cambiano. */
(function(){
const MAX=10,E=s=>esc(String(s));
const nB=()=>taxBase().b.length,num=v=>v&&v.ns!=null?clamp(Math.round(v.ns),1,MAX):nB();
const passo=t=>t>100000?5000:t>=5000?500:t>=500?50:5,tondo=(x,p)=>Math.round(x/p)*p;
const base=()=>taxSch(Object.fromEntries(taxItems().map(i=>[i.k,i.n])));
taxSch=function(v){const B=taxBase(),n=num(v);return {nt:v.nt,ph:B.ph,b:Array.from({length:n},(_,i)=>[i<n-1?v['t'+i]:null,v['r'+i]])}};
/* aliquota che si paga oggi su quel reddito: ogni scaglione, anche nuovo, può muoversi di 15 punti da lì */
const oggi=y=>{const s=base();for(const [hi,r] of s.b)if(hi==null||y<hi)return r;return 0};
const lista=v=>{const n=num(v);return Array.from({length:n},(_,i)=>({lo:i?v['t'+(i-1)]:0,hi:i<n-1?v['t'+i]:null,r:v['r'+i]}))};
const limiti=x=>{const m=x.hi==null?(x.lo||taxBase().med*1.2):(x.lo+x.hi)/2,o=oggi(m);return {o,min:Math.min(x.r,Math.max(0,o-15)),max:Math.max(x.r,Math.min(Math.max(65,o),o+15))}};
const metti=(v,L)=>{const o={nt:v.nt};L.forEach((x,i)=>{o['r'+i]=x.r;if(i<L.length-1)o['t'+i]=x.hi});o.ns=L.length;return o};
/* dove si può tagliare in due uno scaglione */
const taglio=(v,i)=>{const L=lista(v),x=L[i],B=taxBase();if(!x||L.length>=MAX)return null;const lo=Math.max(x.lo,v.nt||0);if(x.hi==null){const m=Math.max(lo*2,B.med*2),p=passo(m);return tondo(m,p)}const m=(lo+x.hi)/2,p=passo(m),t=tondo(m,p);return t>x.lo+p*.9&&t<x.hi-p*.9&&t>lo?t:null};
const dividi=(v,i)=>{const t=taglio(v,i);if(t==null)return v;const L=lista(v);L.splice(i,1,{...L[i],hi:t},{...L[i],lo:t});return metti(v,L)};
/* chi sta nello scaglione tolto paga l'aliquota di quello sotto; se era il primo, quella del secondo */
const togli=(v,i)=>{const L=lista(v);if(L.length<2||!L[i])return v;if(i)L[i-1].hi=L[i].hi;else L[1].lo=0;L.splice(i,1);return metti(v,L)};
/* aliquota unica che rende quanto oggi, al mezzo punto */
const unica=v=>{let a=0,b=75;const g=r=>taxSim({nt:v.nt,r0:r,ns:1}).rev;for(let i=0;i<14;i++){const m=(a+b)/2;if(g(m)<0)a=m;else b=m}return metti(v,[{lo:0,hi:null,r:clamp(tondo((a+b)/2,.5),5,60)}])};
window.SCAG201={MAX,num,lista,dividi,togli,unica,taglio,limiti};
const _ed=emDef;emDef=function(id){const o=_ed.apply(this,arguments);if(id==='irpef'&&o)o.ns=nB();return o};
const _tf=taxFx;taxFx=function(v,l){const r=_tf.apply(this,arguments),L=lista(v),B=taxBase(),p=x=>fmt1(x).replace(',0','')+'%',u=L.every(x=>x.r===L[0].r);
 l.name=B.nm+': '+(u?p(L[0].r)+' per tutti':L.map(x=>p(x.r)).join(' · '))+(v.nt!==B.nt?' · esenzione '+MON135.num(Math.round(v.nt),'€'):'');return r};
/* ---------- la scheda ---------- */
const EU=x=>MON135.num(Math.round(x),'€');
const _ui=emUI;emUI=function(l0){
 if(l0.id!=='irpef')return _ui.apply(this,arguments);
 const id='irpef';if(S.ui.dr===id&&S.ui.drs===1&&!(S.ui.emo&&id in S.ui.emo))(S.ui.emo=S.ui.emo||{})[id]=true;
 const v=curEm(id),L=lista(v),n=L.length,B=taxBase(),nt0=taxItems()[0],b0=nB();
 if(!(S.ui.emo&&S.ui.emo[id])){const d=emDef(id),k=['nt','ns',...L.flatMap((_,i)=>['r'+i,'t'+i])].filter(k=>v[k]!=null&&v[k]!==d[k]&&!(k==='t'+(n-1))).length;return `<div><button class="btn sm" data-a="emopen" data-v="${id}">✎ Scaglioni e aliquote${k?' ('+k+')':''}</button></div>`}
 const sl=(k,nm,val,min,max,st,sub)=>`<label class="sl"><span class="note">${nm}: <b style="color:var(--ink)">${val}</b>${sub||''}</span><input type="range" data-em="${id}:${k}" min="${min}" max="${max}" step="${st}" value="${v[k]}" aria-label="${E(nm)}"></label>`;
 const pz=x=>fmt1(x).replace(',0','')+'%';
 const cu=' '+CO().cur,ap=S.ui.sca;
 const righe=L.map((x,i)=>{const da=Math.max(x.lo,v.nt),vuoto=x.hi!=null&&x.hi<=v.nt,m=limiti(x),nx=L[i+1],op=n===1||ap===i;
  const dove=vuoto?'tutto sotto la soglia esente':n===1?(v.nt>0?'su quello che supera '+EU(v.nt)+cu:'su tutto il reddito'):x.hi!=null?'da '+EU(da)+' a '+EU(x.hi)+cu:'oltre '+EU(da)+cu;
  const testa=`<span><b>${n===1?'Aliquota unica':(i+1)+'° scaglione'}</b><small>${dove}</small></span><b class="mono">${pz(x.r)}</b>`;
  if(!op)return `<div class="sca"><button class="scat" data-a="sca201" data-v="apri:${i}" aria-expanded="false">${testa}</button></div>`;
  const t=x.hi!=null?(()=>{const p=passo(x.hi),mn=x.lo+p,mx=nx.hi!=null?nx.hi-p:Math.max(x.hi,tondo((B.b.length>1?B.b[B.b.length-2][0]:B.med*3)*2.5,p));return sl('t'+i,'Finisce a',EU(x.hi)+cu,Math.min(mn,x.hi),Math.max(mx,x.hi),p)})():'';
  return `<div class="sca on"><button class="scat" data-a="sca201" data-v="apri:${i}" aria-expanded="true">${testa}</button>
   ${sl('r'+i,'Aliquota',pz(x.r),n===1?Math.min(5,x.r):m.min,n===1?Math.max(60,x.r):m.max,.5,n>1&&m.o!==x.r?` <span class="muted">(oggi ${pz(m.o)})</span>`:'')}${t}${n>1&&x.lo>B.med*14?'<small>Quasi nessuno guadagna così tanto: è più un segnale che un’entrata.</small>':''}
   <div class="row wrapr" style="gap:6px;margin-top:6px"><button class="btn sm" data-a="sca201" data-v="div:${i}" ${taglio(v,i)==null?'disabled':''}>Dividi in due</button>${n>1?`<button class="btn sm" data-a="sca201" data-v="via:${i}">Togli</button>`:''}</div></div>`}).join('');
 return `<div class="emb"><div class="row sp"><b>Scaglioni e aliquote</b><button class="btn sm" data-a="emopen" data-v="${id}">Chiudi</button></div>${String(ccLineFor(id,v)||'')}
  <p style="margin:10px 0 0"><b>${n===1?'Aliquota unica':n+' scaglioni'}</b><span class="muted">${n!==b0?' · oggi '+(b0===1?'uno solo':'sono '+b0):''}${n>1?' · toccane uno per cambiarlo':''}</span></p>${L.some((x,i)=>i&&x.r===L[i-1].r)?'<small class="scan">Due scaglioni vicini hanno la stessa aliquota: finché non ne cambi una, per chi paga non cambia niente.</small>':''}${L.some((x,i)=>i&&x.r<L[i-1].r)?'<small class="scan wa">Attento: più in alto si paga un’aliquota più bassa.</small>':''}
  <div class="scal">${righe}</div>
  ${sl('nt','Soglia esente',EU(v.nt)+cu,nt0.min,nt0.max,nt0.step,v.nt!==nt0.n?` <span class="muted">(oggi ${EU(nt0.n)})</span>`:'')}
  <div class="row wrapr" style="gap:6px;margin-top:10px"><button class="btn sm" data-a="sca201" data-v="su:0" ${n>=MAX?'disabled':''}>＋ Scaglione per i redditi più alti</button>${n>1?'<button class="btn sm" data-a="sca201" data-v="uno:0">Aliquota unica</button>':''}</div>
  ${taxInfo(v)}<div class="row wrapr" style="gap:6px;margin-top:8px"><button class="btn sm" data-a="emreset" data-v="${id}">Ripristina</button><button class="btn sm" data-a="empre" data-v="${id}:sx">Versione di sinistra</button><button class="btn sm" data-a="empre" data-v="${id}:dx">Versione di destra</button></div></div>`};
const _act=act;act=function(a,x){
 if(a!=='sca201')return _act.apply(this,arguments);
 const [k,i]=String(x).split(':'),v=curEm('irpef');let w=v;
 if(k==='apri'){S.ui.sca=S.ui.sca===+i?null:+i;render();return}
 if(k==='div'){w=dividi(v,+i);if(w!==v)S.ui.sca=+i+1}if(k==='via'){w=togli(v,+i);S.ui.sca=null}if(k==='uno'){w=unica(v);S.ui.sca=null}
 if(k==='su'){w=dividi(v,num(v)-1);if(w!==v)w['r'+(w.ns-1)]=Math.min(limiti(lista(w)[w.ns-1]).max,w['r'+(w.ns-1)]+3);S.ui.sca=w.ns-1}
 S.ui.em=S.ui.em||{};S.ui.em.irpef=w;const y=typeof window!=='undefined'?window.scrollY:0;render();try{window.scrollTo(0,y)}catch(e){}};
if(typeof document!=='undefined'&&document.head){const st=document.createElement('style');st.textContent='.scal{border:1px solid var(--line);border-radius:12px;margin:8px 0 12px;overflow:hidden}.sca+.sca{border-top:1px solid var(--line)}.sca.on{padding-bottom:12px}.sca.on>*:not(.scat){margin-left:12px;margin-right:12px}.scat{display:flex;width:100%;justify-content:space-between;align-items:center;gap:10px;padding:10px 12px;min-height:48px;background:none;border:0;color:inherit;font:inherit;text-align:left;cursor:pointer}.scat small,.scan{display:block;opacity:.75;font-size:13px}';document.head.appendChild(st)}
GUIDE131.push(()=>[['Scaglioni dell’imposta sul reddito','Apri la «Riforma dell’imposta sul reddito», poi «Misure». Tocca uno scaglione per aprirlo: ha un’aliquota e un punto in cui finisce. «Dividi in due» ne crea uno nuovo: all’inizio le due metà pagano uguale, poi cambi quella che vuoi. «Togli» lo elimina, e chi ci stava paga l’aliquota dello scaglione sotto. Puoi arrivare a dieci scaglioni o scendere all’aliquota unica. La tabella sotto dice subito chi ci guadagna, chi ci perde e quanto cambia il gettito. Anche nella scheda Imposte, con «Cambia soglie e scaglioni», ognuno si può dividere o togliere.']]);
})();
