/* ===== v156: Norvegia — seggi di livellamento, Storting che non si scioglie, fondo petrolifero ===== */
(function(){
/* ---------- seggi: 150 nelle contee, 19 di livellamento ---------- */
const SL=k=>k?2*k+1:1.4;
function norv(sh){const regs=CO().regions.filter(r=>!r.fixed),live=S.plist.filter(p=>!S.P[p].np&&!S.P[p].noseat&&!S.P[p].fixed&&!S.P[p].abst);
 const tot=regs.reduce((a,r)=>a+r.seats,0),lev=LAW().levn||Math.round(tot*19/169),seats={};S.plist.forEach(p=>seats[p]=0);
 const rw={};regs.forEach(r=>rw[r.id]=r.seats);const dir=largestRem(rw,tot-lev),nat={};S.plist.forEach(p=>nat[p]=regs.reduce((a,r)=>a+(sh.reg[r.id][p]||0)*r.seats,0)/tot);
 regs.forEach(r=>{const n=dir[r.id],kd=Math.max(1,Math.min(n,r.ks||Math.round(n/8))),b=Math.floor(n/kd);let left=n-b*kd;
  for(let d=0;d<kd;d++){const v={};live.forEach(p=>{const x=(sh.reg[r.id][p]||0)*Math.exp(gauss()*.08);if(x>0)v[p]=x});addTo(seats,divisor(v,b+(left-->0?1:0),SL))}});
 let q=live.filter(p=>nat[p]>=.04);if(!q.length)q=live.filter(p=>nat[p]>0);
 for(let g=0;g<12;g++){const pool=tot-live.filter(p=>!q.includes(p)).reduce((a,p)=>a+seats[p],0),v={};q.forEach(p=>v[p]=nat[p]);const w=divisor(v,pool,SL),over=q.filter(p=>seats[p]>(w[p]||0));
  if(!over.length||over.length===q.length){q.forEach(p=>seats[p]=Math.max(seats[p],w[p]||0));break}q=q.filter(p=>!over.includes(p))}
 return seats}
const _al=allocate;allocate=function(sh,rng){const o=_al.apply(this,arguments);if(!o||!o.seats||!LAW().lev)return o;const old=RNG;if(rng)RNG=rng;try{o.seats=norv(sh)}finally{RNG=old}return o};

/* ---------- lo Storting non si scioglie: resta in carica quattro anni ---------- */
const fixed=()=>!!(S&&S.const&&CID()==='NO'&&!CO().city&&S.const.head==='parl'&&S.const.premier==='parl'&&(!S.regime||S.regime==='dem'));
window.fixed156=fixed;
const TX='In Norvegia lo Storting resta in carica quattro anni: nessuno può scioglierlo prima. Se un governo cade, ne nasce un altro nello stesso Parlamento.';
const _sb=window.snapBlock;window.snapBlock=()=>fixed()?{t:'Lo Storting non si scioglie',tx:TX}:_sb?_sb():null;
const _nf=nextFormateur;nextFormateur=function(){if(fixed())S.noMaj=1;return _nf.apply(this,arguments)};
const _sc=startCampaign;startCampaign=function(N,t){if(fixed()&&S.t<S.elecT&&t<S.elecT){S.modal=null;S.gov=null;logm('Niente voto anticipato: lo Storting resta in carica e si cerca un altro governo.');startFormation();return}return _sc.apply(this,arguments)};
const _a=act;act=function(a,v){if(fixed()&&(a==='askSnap'||(a==='crisis'&&v==='vote'))){if(a==='askSnap'){S.modal={kind:'msg',kick:'Costituzione',t:'Lo Storting non si scioglie',tx:TX};render();return}v='new'}return _a.call(this,a,v)};
const _rm=renderModal;renderModal=function(){let h=_rm.apply(this,arguments);if(S&&S.modal&&S.modal.kind==='crisis'&&fixed())h=h.replace(/<button class="btn" data-a="crisis" data-v="vote">.*?<\/button>/,'<p class="note">Lo Storting non si può sciogliere: un nuovo governo deve nascere in questo Parlamento.</p>');return h};
const _rg=renderGov;renderGov=function(){let h=_rg.apply(this,arguments);if(fixed())h=h.replace(/<button class="btn"[^>]*data-a="askSnap"[^>]*>.*?<\/button>/g,'');return h};

/* ---------- il fondo petrolifero ----------
   f = valore in % del PIL, w = quanto se ne usa ogni anno (%). La regola di bilancio dice 3%.
   Il bilancio di partenza è già in pareggio grazie al 2,8% che si usa oggi: conta solo la differenza */
const F0=380,W0=2.8,isNO=()=>!!(S&&S.P&&CID()==='NO'&&!CO().city&&S.cid!=='NO1993');
const fd=()=>S.no156||(S.no156=S.cid==='NO2021'?{f:286,w:3,t:-9}:{f:F0,w:W0,t:-9});
const n1=x=>(+x).toFixed(1).replace('.',',');
function move(d){const o=fd();if(!isNO()||!S.gov||S.gov.pm!==S.me||o.t===Math.floor(S.t))return;const w=+clamp(o.w+d,2,4).toFixed(1);if(w===o.w)return;const c=w>3&&d>0?2:1;if(S.cap<c)return;S.cap-=c;o.t=Math.floor(S.t);
 const r=(w-o.w)*o.f/100;M().rev+=r;o.w=w;
 if(d>0){satG({pen:1,lav:1,dip:1});if(w>3){satG({cet:-2,imp:-2});M().prem+=4;logm('Il governo preleva dal fondo petrolifero più di quanto consente la regola del 3%: gli economisti protestano.')}else logm('Sale il prelievo dal fondo petrolifero: '+n1(w)+'% l’anno.')}
 else{satG({cet:1,imp:1,dip:-1});if(M().prem>0)M().prem-=2;logm('Scende il prelievo dal fondo petrolifero: '+n1(w)+'% l’anno.')}
 econDerived()}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(isNO()&&!S.over){const o=fd();o.f=clamp(o.f*(1+(4.2-o.w-(E().g||1.5)*.6)/400+gauss()*.012),120,600);if(o.w>3)E().shockI+=(o.w-3)*.25}}catch(e){console.log('156',e.message)}return r};
function card(){if(!isNO())return '';const o=fd(),me=S.gov&&S.gov.pm===S.me,used=o.t===Math.floor(S.t),b=(d,t,s)=>{const w=+(o.w+d).toFixed(1),c=w>3&&d>0?2:1,r=Math.abs(d)*o.f/100;return `<button class="btn" data-a="fondo156" data-v="${d}" ${used||S.cap<c||w>4||w<2?'disabled':''}><b>${t}</b><span>${s.replace('#',n1(r))} · ${c===1?'1 azione':'2 azioni'}</span></button>`};
 return `<div class="card span"><h3>Il fondo petrolifero</h3><p class="note" style="margin-bottom:8px">I guadagni del petrolio stanno in un fondo investito all’estero. Il bilancio ne usa una piccola parte ogni anno: la regola dice al massimo il 3%.</p>
 <table class="tbl"><tbody><tr><td>Quanto vale</td><td style="text-align:right"><b>${Math.round(o.f)}% del PIL</b></td></tr><tr><td>Quanto se ne usa</td><td style="text-align:right"><b style="color:${o.w>3?'var(--bad)':'var(--good)'}">${n1(o.w)}% l’anno</b></td></tr></tbody></table>
 ${me?`<div class="opts" style="margin-top:10px">${b(.1,'Preleva di più','+#% del PIL in bilancio')}${b(-.1,'Risparmia di più','−#% del PIL in bilancio')}</div>${used?'<p class="note" style="margin-top:6px">Per questo trimestre hai già deciso.</p>':'<p class="note" style="margin-top:6px">Oltre il 3% i prezzi salgono e gli investitori si fidano meno.</p>'}`:'<p class="note" style="margin-top:6px">Decide chi governa.</p>'}</div>`}
const _bt=budgetTab;budgetTab=function(){const h=_bt.apply(this,arguments),c=card();return c?'<div class="grid" style="margin-bottom:12px">'+c+'</div>'+h:h};
const _a2=act;act=function(a,v){if(a==='fondo156'){move(+v);render();return}return _a2.apply(this,arguments)};
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>CID()==='NO'&&S&&S.cid==='NO1993'?[['Lo Storting non si scioglie','Si vota ogni quattro anni, sempre. Se il governo cade, se ne forma un altro senza elezioni. Con la legge di questi anni i seggi di livellamento sono solo otto.']]:CID()==='NO'?[['Norvegia: fondo petrolifero e Storting','In Economia, scheda Bilancio, decidi quanta parte del fondo petrolifero usare: ogni decimo di punto vale quasi lo 0,4% del PIL. Fino al 3% va bene; oltre salgono i prezzi e cala la fiducia di imprese e risparmiatori. Lo Storting non si può sciogliere: se il governo cade, se ne forma un altro senza votare. I partiti sotto il 4% non prendono i 19 seggi di livellamento, ma possono vincere qualche seggio nelle contee.']]:[]);
window.NO156={fd,move,card,norv,fixed};
})();
