/* ===== v96: profili dei leader negli scenari storici e modificabili prima di giocare ===== */
(function(){
const RAW=__RAW__;
(function(){let k=null;RAW.split('\n').forEach(l=>{l=l.trim();if(!l)return;if(l.startsWith('## ')){k=l.slice(3).trim();if(!LD[k])LD[k]={};return}const f=l.split('|');if(f.length<7||!k)return;if(LD[k][f[0]])return;
 LD[k][f[0]]={age:+f[1],sty:f[2],tr:f[3].split(',').filter(x=>TRAITS[x]),val:f[4].split(',').filter(x=>VALS[x]),home:f[5]||null,bio:f.slice(6).join('|')}})})();
const STY={aggr:['Aggressivo','Attacca e polarizza'],dial:['Dialogante','Cerca accordi e compromessi'],pop:['Popolare','Parla alla pancia del Paese'],tec:['Tecnico','Punta su competenza e dossier']};
const applyCus=()=>{try{const cus=loadCustom();Object.keys(cus).forEach(p=>{const P=S.P[p],c=cus[p];if(!P||!c)return;if(c.age)P.age=c.age;if(c.home)P.home=c.home;if(c.sty)P.sty=c.sty;if(c.home)homeB(P)})}catch(e){}};
const _ap=applyProfiles;applyProfiles=function(){const r=_ap.apply(this,arguments);applyCus();return r};
const _rp=refreshProfiles;refreshProfiles=function(){const r=_rp.apply(this,arguments);applyCus();return r};
const _ed=cusTraitEditor;
cusTraitEditor=function(p){const h=_ed.apply(this,arguments);if(S.ui.cusTr!==p)return h;const P=S.P[p];
 const regs=(CO().regions||[]).filter(r=>!r.fixed);
 const blk=`<div style="margin-top:8px"><div class="lbl">Età del leader</div><div class="row wrapr" style="gap:5px;margin:4px 0 8px"><button class="btn sm" data-a="cusage" data-v="${p}:-5" aria-label="Meno cinque anni">−5</button><button class="btn sm" data-a="cusage" data-v="${p}:-1" aria-label="Meno un anno">−1</button><b style="min-width:54px;text-align:center">${P.age||'?'} anni</b><button class="btn sm" data-a="cusage" data-v="${p}:1" aria-label="Più un anno">+1</button><button class="btn sm" data-a="cusage" data-v="${p}:5" aria-label="Più cinque anni">+5</button></div>
 <div class="lbl">Stile in campagna</div><div class="row wrapr" style="gap:5px;margin:4px 0 8px">${Object.entries(STY).map(([k,[n,d]])=>`<button class="btn sm ${P.sty===k?'pri':''}" data-a="cussty" data-v="${p}:${k}" title="${esc(d)}">${n}</button>`).join('')}</div>
 <div class="lbl">Regione d’origine</div><div class="row wrapr" style="gap:5px;margin:4px 0 4px"><select data-cushome="${p}" aria-label="Regione d’origine"><option value="">Nessuna</option>${regs.map(r=>`<option value="${r.id}" ${P.home===r.id?'selected':''}>${esc(r.name)}</option>`).join('')}</select></div></div>`;
 const i=h.lastIndexOf('<button class="btn sm pri" data-a="custrO"');return i<0?h+blk:h.slice(0,i)+blk+h.slice(i)};
const _act=act;
act=function(a,v){
 if(a==='cusage'){const [p,d]=v.split(':');const P=S.P[p];if(P){setCustom(p,'age',Math.max(30,Math.min(88,(P.age||50)+ +d)))}render();return}
 if(a==='cussty'){const [p,k]=v.split(':');if(S.P[p])setCustom(p,'sty',k);render();return}
 return _act.apply(this,arguments)};
if(typeof document!=='undefined'&&document.addEventListener)document.addEventListener('change',e=>{const s=e.target&&e.target.closest&&e.target.closest('select[data-cushome]');if(!s)return;const p=s.getAttribute('data-cushome');if(S&&S.P[p]){setCustom(p,'home',s.value||null);homeB(S.P[p]);render()}},true);
})();
