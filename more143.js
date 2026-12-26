/* ===== v153: l'emiciclo del voto (verde chi vota sì, rosso chi vota no) e le proposte dell'opposizione ben visibili ===== */
(function(){
const E=s=>esc(s);
/* posti dell'emiciclo: stessa disposizione della scheda Parlamento */
const GEO=new Map();
function geo(n){if(GEO.has(n))return GEO.get(n);const R=n>500?11:n>380?9:n>130?8:n<=24?2:n<=60?3:n<=95?4:5,r0=n>130?.4:R<4?.55:.47,T=180,rows=[];let q=0;for(let i=0;i<R;i++){const r=r0+(1-r0)*i/(R-1);rows.push(r);q+=r}
 const c=rows.map(r=>Math.round(n*r/q));c[R-1]+=n-c.reduce((a,b)=>a+b,0);const P=[];rows.forEach((r,i)=>{for(let j=0;j<c[i];j++)P.push({a:Math.PI*(1-(c[i]===1?.5:j/(c[i]-1))),r})});P.sort((x,y)=>y.a-x.a||x.r-y.r);
 const d=Math.min(T*(1-r0)/(R-1)*.86,T*Math.PI/Math.max(8,c[R-1])*.86,24),o={d,P:P.map(p=>[(200+Math.cos(p.a)*T*p.r).toFixed(1),(206-Math.sin(p.a)*T*p.r).toFixed(1)])};GEO.set(n,o);return o}
const V=['y','a','n'],VN={y:'sì',a:'astenuti',n:'no'};
/* i voti di ogni gruppo, dissidenti compresi; se una regola speciale ha cambiato i totali, i conti tornano comunque */
function split(c){
 if(c.lands)return c.lands.map(([id,n,y])=>({nm:rname(id),y:y?n:0,a:0,n:y?0:n}));
 const L=order().filter(p=>c.pv&&c.pv[p]).map(p=>({p,nm:pn(p),y:c.pv[p][0],n:c.pv[p][1],a:c.pv[p][2]}));Object.keys(c.pv||{}).forEach(p=>{if(!L.some(x=>x.p===p))L.push({p,nm:pn(p),y:c.pv[p][0],n:c.pv[p][1],a:c.pv[p][2]})});
 const s=k=>L.reduce((a,x)=>a+x[k],0);return L.length&&!L.some(x=>x.y<0||x.n<0||x.a<0)&&s('y')===c.yes&&s('n')===c.no&&s('a')===(c.abs||0)?L:null}
const arc=(a,b,r)=>{const f=x=>[(200+Math.cos(x)*r).toFixed(1),(206-Math.sin(x)*r).toFixed(1)].join(' ');return `M${f(a)}A${r} ${r} 0 0 1 ${f(b)}`};
function one(c,o){const n=c.yes+c.no+(c.abs||0);if(!n)return '';const G=geo(n);let L=o.sec?null:split(c);const party=!!L;if(!L)L=[{nm:'',y:c.yes,a:c.abs||0,n:c.no}];
 let i=0,h='',ring='';L.forEach((x,j)=>{const i0=i;V.forEach(k=>{if(!x[k])return;let d='';for(let z=0;z<x[k];z++){const p=G.P[i++];if(!p)break;d+='M'+p[0]+' '+p[1]+'h.01'}h+=`<path class="h${k}" d="${d}" stroke-width="${G.d.toFixed(1)}"${o.anim?` style="animation-delay:${(j*.09).toFixed(2)}s"`:''}><title>${E(x.nm?x.nm+': ':'')}${x[k]} ${VN[k]}</title></path>`});
  if(party&&i>i0){const g=.006,a=Math.PI*(1-i0/n)-g,b=Math.PI*(1-i/n)+g,me=x.p===S.me;if(a>b)ring+=`<path d="${arc(a,b,me?197:195)}" stroke="${x.p?col(x.p):'var(--muted)'}" stroke-width="${me?9:4}"/>`;
   if(me){const m=(a+b)/2;ring+=`<text x="${(200+Math.cos(m)*212).toFixed(1)}" y="${(210-Math.sin(m)*211).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="700" fill="var(--ink)">tu</text>`}}});
 const T=(x,v,k,t)=>`<text x="${x}" y="190" text-anchor="middle" font-family="Big Shoulders Display, sans-serif" font-weight="800" font-size="29" fill="var(--v${k})">${v}</text><text x="${x}" y="205" text-anchor="middle" font-size="12.5" fill="var(--muted)">${t}</text>`;
 return `<div class="hw143">${o.head?`<div class="row sp"><span class="lbl">${E(c.name)}</span><b class="${c.pass?'ok':'ko'}" style="font-size:12px">${c.pass?'passa':'non passa'}</b></div>`:''}<svg class="hemi hv143 ${o.anim?'an':''}" viewBox="-20 -16 440 ${Math.round(226+G.d/2)}" role="img" aria-label="${E(c.name||'Aula')}: ${c.yes} sì, ${c.no} no, ${c.abs||0} astenuti"><g fill="none">${ring.replace(/<text[\s\S]*?<\/text>/g,'')}</g><g fill="none" stroke-linecap="round">${h}</g>${(ring.match(/<text[\s\S]*?<\/text>/g)||[]).join('')}${T(171,c.yes,'y','sì')}${T(229,c.no,'n','no')}</svg>${c.abs||c.need?`<div class="tx143" style="text-align:center">${[c.abs?`<i class="dt143"></i>${c.abs} ${c.abs===1?'astenuto o assente':'astenuti o assenti'}`:'',c.need?'servono '+c.need+' sì':''].filter(Boolean).join(' · ')}</div>`:''}</div>`}
function hemi143(vt,o){o=o||{};const sec=!!(vt.sec&&!o.prev),many=vt.ch.length>1;
 const D={};vt.ch.forEach(c=>{if(c.pv)Object.keys(c.pv).forEach(p=>{const b=vt.by[p],v=c.pv[p],x=D[p]=D[p]||{y:0,n:0,a:0};if(b!=='y')x.y+=v[0];if(b!=='n')x.n+=v[1];if(b!=='a')x.a+=v[2]})});
 const leg=sec?'<div class="tx143" style="margin-top:8px">Voto segreto: si vede quanti hanno votato sì e no, non chi. Queste erano le posizioni dichiarate.</div>':'';
 const more=p=>{const x=D[p];if(sec||!x)return '';const t=[x.y?x.y+' sì':'',x.n?x.n+' no':'',x.a?x.a+' ast.':''].filter(Boolean);return t.length?` <small class="muted">(${t.join(', ')})</small>`:''};
 return `<div class="hs143">${vt.ch.map((c,i)=>o.aula&&i?`<div class="row sp tx143"><span>${E(c.name)}: ${c.yes} sì, ${c.no} no${c.abs?', '+c.abs+' ast.':''}</span><b class="${c.pass?'ok':'ko'}">${c.pass?'passa':'non passa'}</b></div>`:one(c,{sec,anim:o.anim,head:many})).join('')}</div>${leg}<div class="legend" style="margin-top:8px">${order().filter(p=>vt.by[p]&&((S.seats[p]||0)+((S.sseats&&S.sseats[p])||0))>0).map(p=>`<span>${sym(p)}${E(lab(p))} <b class="${vt.by[p]==='y'?'ok':vt.by[p]==='n'?'ko':'muted'}">${{y:'sì',n:'no',a:'ast.'}[vt.by[p]]}</b>${more(p)}</span>`).join('')}</div>`}
window.hemi143=hemi143;window.split143=split;
/* nelle finestre di voto e in Aula l'emiciclo prende il posto della barra; negli elenchi delle leggi resta la barra, più breve */
let BIG=null;const _vb=voteBar;voteBar=function(vt){return BIG&&vt&&vt.ch&&vt.ch.length?hemi143(vt,BIG):_vb.apply(this,arguments)};
const big=(o,f)=>{const b=BIG;BIG=o;try{return f()}finally{BIG=b}};
let SEEN=null;const _rm=renderModal;renderModal=function(){const m=S&&S.modal,a=arguments;if(!m)SEEN=null;if(!m||m.kind==='voto136')return _rm.apply(this,a);const v=m.kind==='vote';const an=v&&SEEN!==m.vt;if(v)SEEN=m.vt;return big({prev:v?0:1,anim:an},()=>_rm.apply(this,a))};
const _at=window.aulaTab;window.aulaTab=function(){return big({prev:1,aula:1},()=>_at.apply(this,arguments))};try{aulaTab=window.aulaTab}catch(e){}

/* ---------- le proposte dell'opposizione ---------- */
/* chi governa non sostiene i testi dell'opposizione solo perché governa: vota sì soltanto se li condivide davvero */
const collegial=()=>!!(window.collegial110&&collegial110());
const OB={si:3.75,forse:3};window.OB143=OB;
const _su=support;support=function(pid,l,pr){const s=_su.apply(this,arguments),b=S&&S.obill;
 if(!b||b.ally||!l||l.id!==b.id||pr!==b.p||pid===b.p||!S.gov||collegial()||(S.vover&&S.vover[l.id]&&pid===S.me))return s;
 const g=pid===S.gov.pm?6:S.gov.cab.includes(pid)?2.5*clamp((S.gov.psat[pid]||0)/60,0,1.4):S.gov.sup.includes(pid)?1.2:null;if(g==null)return s;
 const x=s-g;return x>OB.si?(pid===S.me?3:9):x>OB.forse?(pid===S.me?0:1.5):-3};
const has=()=>!!(S&&S.gov&&S.obill&&S.P[S.obill.p]&&window.VOTO136&&VOTO136.on());
const _ti=todoItems;todoItems=function(){const L=_ti.apply(this,arguments);if(!has()||(S.vdec&&S.vdec[S.obill.id]))return L;const b=S.obill,i=L.findIndex(x=>x[0]==='ok');L.splice(i<0?L.length:i,0,['',pn(b.p)+(b.ally?', tuo alleato,':', all’opposizione,')+' propone «'+lawName(b.l)+'». Decidi come vota il tuo gruppo.','aula','Vai in Aula']);return L};
const _tb=tabs;tabs=function(list){return _tb(has()?list.map(t=>t[0]==='aula'?[t[0],'Aula (1)']:t):list)};
/* la prima proposta arriva subito, a inizio partita */
const _a=act;act=function(a){const r=_a.apply(this,arguments);if(a==='start'&&S&&!S.preview&&!S.obill&&!(S.ob0||[]).length&&window.VOTO136&&VOTO136.live()){try{VOTO136.draftBill(1);if(S.obill&&typeof render==='function')render()}catch(e){console.log('143',e.message)}}return r};
if(typeof document!=='undefined'&&document.createElement&&document.head){const st=document.createElement('style');st.id='st143';st.textContent=`:root{--vy:#1f8a43;--vn:#d0281e}
@media (prefers-color-scheme:dark){:root:not([data-theme=light]){--vy:#4fd07a;--vn:#ff5a4d}}:root[data-theme=dark]{--vy:#4fd07a;--vn:#ff5a4d}
.hv143 .hy{stroke:var(--vy)}.hv143 .hn{stroke:var(--vn)}.hv143 .ha{stroke:var(--muted);opacity:.45}
.hw143{margin:8px auto 0;max-width:560px}.hw143+.hw143{max-width:min(76%,430px)}
.dt143{display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--muted);opacity:.45;margin-right:5px}
.tx143{font-size:14px;line-height:1.4;color:var(--muted)}.tx143 b{color:var(--ink)}.tx143 b.ok{color:var(--good)}.tx143 b.ko{color:var(--bad)}
.st143{position:sticky;bottom:-1px;z-index:2;background:var(--surface);margin:10px 0 0;padding:10px 0 12px;border-top:1px solid var(--line)}
.vg143{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.vs143{min-height:56px;border:2px solid var(--line);border-radius:12px;background:var(--surface);color:var(--ink);font:inherit;padding:8px 4px;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px}.vs143 small{color:var(--muted);font-size:12.5px}.vs143.y.on{border-color:var(--vy);background:color-mix(in srgb,var(--vy) 14%,var(--surface))}.vs143.n.on{border-color:var(--vn);background:color-mix(in srgb,var(--vn) 12%,var(--surface))}.vs143.a.on{border-color:var(--muted);background:color-mix(in srgb,var(--muted) 14%,var(--surface))}
@keyframes vh143{from{stroke:var(--line);opacity:.5}}@media (prefers-reduced-motion:no-preference){.hv143.an path[class]{animation:vh143 .45s ease-out both}}`;document.head.appendChild(st)}
})();
