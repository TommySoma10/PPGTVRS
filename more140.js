/* ===== v150: le trattative con gli altri partiti funzionano, si vede com'è andata, la scheda resta sotto gli occhi ===== */
(function(){
const TI={meet:'Incontro riservato',pact:'Accordo programmatico',oppact:'Patto d’opposizione',sup:'Appoggio esterno',cab:'Offerta di un ministero',alle:'Alleanza elettorale',des:'Patto di desistenza',vscambio:'Accordo di voto',corr:'Compra deputati',destab:'Fomenta le divisioni',polem:'Polemica pubblica'};
const sg=v=>(v>0?'+':v<0?'−':'')+Math.abs(v);
/* ---------- l'esito, scritto dove hai toccato ---------- */
const _n=negotiate;negotiate=function(k,p){if(!S||!S.P[p])return _n.apply(this,arguments);initPrel();
 const r0=Math.round(rel2(p,S.me)),c0=S.cap,s0=S.seats[S.me]||0,L0=S.log[0],gone=S.negT[p]===S.t,out=_n.apply(this,arguments),i=L0?S.log.indexOf(L0):S.log.length,tx=S.log.slice(0,i<0?1:i).map(x=>x.s).reverse();
 const did=S.cap!==c0||tx.length;S.ui.neg140={p,k,t:S.t,tx:did?tx:[gone?'Avete già trattato in questo trimestre.':'Ora non è possibile: servono più capitale politico o condizioni diverse.'],r:Math.round(rel2(p,S.me))-r0,c:S.cap-c0,s:(S.seats[S.me]||0)-s0};return out};
const res=p=>{const x=S.ui.neg140;if(!x||x.p!==p||x.t!==S.t)return '';const ch=(v,t)=>v?`<span class="chip ${v>0?'up':'dn'}">${t} ${sg(v)}</span>`:'';
 return `<div class="res140" role="status"><div class="lbl">Com’è andata · ${TI[x.k]||'Trattativa'}</div><p>${x.tx.map(esc).join(' ')}</p><div class="row wrapr" style="gap:6px">${ch(x.r,'Rapporto')}${ch(x.s,'Seggi')}${x.c?`<span class="chip">Capitale ${sg(x.c)}</span>`:''}</div></div>`};
const _rt=rapTab;rapTab=function(){let h=_rt.apply(this,arguments);try{const p=S.ui.rapSel,k='<div class="rd128" >',i=h.indexOf(k);if(!p||i<0||!S.P[p])return h;
  const w=Math.round(willing(p,S.me)),done=S.negT[p]===S.t,why=done?'Avete già trattato in questo trimestre: potrai riprovare nel prossimo.':S.cap<1?'Hai finito il capitale politico: torna con il prossimo trimestre.':S.cap<2?'Ti resta 1 punto di capitale: le trattative da 2 sono spente.':'';
  let d=h.slice(i+k.length).replace(/isponibilità ≥(\d+)%/g,(m,n)=>m+(w>=+n?' (ora '+w+'%: accetta)':' (ora '+w+'%: rifiuta)')).replace(/(<div class="lbl"[^>]*>Trattative) (?:· già trattato questo trimestre)?<\/div>/,(m,a)=>a+'</div>'+(why?`<p class="note" style="margin:4px 0 8px">${why}</p>`:''));
  return h.slice(0,i+k.length)+res(p)+d}catch(e){console.log('140',e.message);return h}};
/* ---------- la scheda non scappa quando se ne apre un'altra ---------- */
const btn=p=>typeof document!=='undefined'&&document.querySelector&&document.querySelector('[data-a="rapsel"][data-v="'+p+'"]');
const put=(p,y)=>{const b=btn(p);if(b&&b.getBoundingClientRect)window.scrollBy(0,b.getBoundingClientRect().top-y)};
const _a=act;act=function(a,v){const p=a==='rapsel'?v:a==='neg'&&/:/.test(v)?v.split(':')[1]:null;if(!p||!S||!S.ui)return _a.apply(this,arguments);
 const b=btn(p),y=b&&b.getBoundingClientRect?b.getBoundingClientRect().top:null,r=_a.apply(this,arguments);if(y!=null&&S&&!(a==='neg'&&S.modal))put(p,a==='neg'?90:S.ui.rapSel===p?Math.min(y,160):y);return r};
if(typeof document!=='undefined'&&document.head&&document.createElement){const st=document.createElement('style');st.textContent='.res140{border:1px solid var(--accent);border-radius:8px;padding:10px 12px;margin-bottom:12px;background:color-mix(in srgb,var(--accent) 9%,transparent)}.res140 p{margin:4px 0 8px;font-size:15px;line-height:1.4}';document.head.appendChild(st)}
/* ---------- Costituzione: senza titolo l'articolo non si aggiunge, e ora lo dice ---------- */
const _cx=constTab;constTab=function(){let h=_cx.apply(this,arguments);if(S.ui.cxe)h=h.replace('<button class="btn pri" data-a="cxadd"','<p class="ko" role="alert" id="cx-err">Scrivi prima il titolo dell’articolo.</p><button class="btn pri" data-a="cxadd"');return h};
const _b=act;act=function(a){if(a==='cxadd'&&S&&S.ui){const d=S.ui.cxd;if(!d||!String(d.name||'').trim()){S.ui.cxe=1;render();const e=typeof document!=='undefined'&&document.getElementById&&document.getElementById('cx-name');if(e&&e.focus){e.focus({preventScroll:true});if(e.scrollIntoView)e.scrollIntoView({block:'center'})}return}}
 if(S&&S.ui&&S.ui.cxe)S.ui.cxe=0;return _b.apply(this,arguments)};
GUIDE131.push(()=>[['Trattare con gli altri partiti','In Rapporti tocca un partito e scegli una trattativa. L’esito compare subito sotto il suo nome, con quanto è cambiato il rapporto e quanto capitale hai speso. Con ogni partito puoi trattare una volta a trimestre. Dove serve una disponibilità minima, il pulsante ti dice già se accetterebbe.']]);
})();
