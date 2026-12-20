/* ===== v88: scenari storici sotto il Paese a cui appartengono ===== */
(function(){
[SCEN,SCENX].forEach(o=>Object.keys(o).forEach(k=>{if(!o[k].base&&C[k.slice(0,2)])o[k].base=k.slice(0,2)}));
if(typeof document==='undefined')return;
const css=`.cscn{margin:10px 0 4px;padding:10px 12px;border:1.5px solid var(--accent);border-radius:10px;background:color-mix(in srgb,var(--accent) 7%,var(--surface))}
.cscn .lbl{margin:0 0 6px;color:var(--ink);font-weight:700}
.cscn .opts{margin-top:6px}`;
const st=document.createElement('style');st.id='cscnstyle';st.textContent=css;document.head.appendChild(st);
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{const app=document.getElementById('app');if(!app||!app.querySelector('.hero')||typeof SETUP==='undefined'||!SETUP.cid||/^U/.test(SETUP.cid))return r;
  const all={...SCEN,...SCENX};const cur=SETUP.cid;const b=(C[cur]&&C[cur].base)||(all[cur]&&all[cur].base)||cur;if(!C[b]||C[b].scen||C[b].city)return r;
  const keys=Object.keys(all).filter(k=>all[k].base===b).sort((x,y)=>all[x].t0-all[y].t0);if(!keys.length)return r;
  const row=[...app.querySelectorAll('[data-a="setsg"]')].map(x=>x.closest('.row')).find(Boolean);if(!row||app.querySelector('.cscn'))return r;
  const fl=window.flagSVG?flagSVG(b,13):'';
  const btn=(k,t,s,on)=>`<button class="btn ${on?'on':''}" data-a="setc" data-v="${k}"><b>${esc(t)}</b><span>${esc(s)}</span></button>`;
  const d=document.createElement('div');d.className='cscn';
  d.innerHTML=`<div class="lbl">${fl} ${esc(C[b].name)}: oggi e scenari storici</div><div class="opts">`+btn(b,C[b].name+' oggi',C[b].chamber+' · '+C[b].seats+' seggi',cur===b)+keys.map(k=>btn(k,all[k].label,all[k].sub,cur===k)).join('')+`</div>`;
  row.parentNode.insertBefore(d,row);
  const l=row.querySelector('.lbl');if(l)l.textContent='Scenari storici di altri Paesi';
 }catch(e){}
 return r};
})();
