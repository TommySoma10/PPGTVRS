/* ===== v158: Romania — soglia alternativa, minoranze, premier indipendente, scioglimento ===== */
(function(){
/* contee dove il partito supera il 20%, a seconda di quanto prende nella zona: Harghita, Covasna, Mureș; Satu Mare, Bihor, Sălaj */
const HU={SIC:[[.12,1],[.2,2],[.34,3]],CRI:[[.07,1],[.11,2],[.18,3]]};
const dem=()=>!!(S&&S.const&&CID()==='RO'&&!CO().city&&S.const.head==='parl'&&S.const.premier==='parl'&&(!S.regime||S.regime==='dem'));
function ro(sh){const regs=CO().regions.filter(r=>!r.fixed),live=S.plist.filter(p=>!S.P[p].np&&!S.P[p].noseat&&!S.P[p].fixed&&!S.P[p].abst),tot=regs.reduce((a,r)=>a+r.seats,0),o={},nat={},rest={};
 S.plist.forEach(p=>{o[p]=0;nat[p]=regs.reduce((a,r)=>a+(sh.reg[r.id][p]||0)*r.seats,0)/tot});CO().regions.forEach(r=>{if(r.fixed)o[r.fixed]=(o[r.fixed]||0)+r.seats});
 const four=p=>S.P[p].fam==='Minoranza ungherese'&&Object.keys(HU).reduce((a,k)=>{const v=(sh.reg[k]&&sh.reg[k][p])||0;return a+HU[k].reduce((n,x)=>v>=x[0]?x[1]:n,0)},0)>=4;
 let q=live.filter(p=>nat[p]>=LAW().thr||four(p));if(!q.length)q=live.filter(p=>nat[p]>0);let left=0;
 regs.forEach(r=>{let V=0;const v={};S.plist.forEach(p=>{if(S.P[p].fixed)return;const x=(sh.reg[r.id][p]||0)*r.seats*Math.exp(gauss()*.05);V+=x;if(q.includes(p))v[p]=x});if(!V)return left+=r.seats;let u=0;q.forEach(p=>{const n=Math.floor(v[p]/V*r.seats+1e-9);o[p]+=n;u+=n;rest[p]=(rest[p]||0)+v[p]-n*V/r.seats});left+=r.seats-u});
 if(left>0)addTo(o,divisor(Object.fromEntries(q.map(p=>[p,Math.max(1e-6,rest[p]||0)])),left,k=>k+1));return o}
const _al=allocate;allocate=function(sh,rng){const o=_al.apply(this,arguments);if(!o||!o.seats||!LAW().ro)return o;const old=RNG;if(rng)RNG=rng;try{o.seats=ro(sh)}finally{RNG=old}return o};

/* le minoranze nazionali appoggiano ogni governo, chiunque lo guidi; il premier di oggi non ha tessera */
const _fg=formGov;formGov=function(pm,cab,sup,off){sup=sup||[];if(dem()&&S.P.RMI&&(S.seats.RMI||0)>0&&!sup.includes('RMI')&&!cab.includes('RMI')&&!/estrema/i.test(S.P[pm].fam||''))sup=[...sup,'RMI'];return _fg.call(this,pm,cab,sup,off)};
/* e contano già nel voto di fiducia, non solo a governo nato */
const _cf=confidence;confidence=function(pm,cab,sup){const A=[...arguments];if(dem()&&S.P.RMI&&(S.seats.RMI||0)>0&&S.P[pm]&&!(sup||[]).includes('RMI')&&!(cab||[]).includes('RMI'))A[2]=[...(sup||[]),'RMI'];return _cf.apply(this,A)};
const calm=()=>{if(S&&S.gov&&S.gov.psat&&S.gov.sup.includes('RMI'))S.gov.psat.RMI=Math.max(60,S.gov.psat.RMI||0)};
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{if(S&&S.cid==='RO'&&S.gov&&S.gov.pm==='RPS'&&!S.gov.pmn){S.gov.pmn={n:'Lucian Nicorescu',t:'ind',p:'RPS',sk:4,since:S.t};calm()}}catch(e){console.log('158',e.message)}return r};
const _eq=endQuarter;endQuarter=function(){try{if(dem())calm()}catch(e){}const r=_eq.apply(this,arguments);try{if(dem())calm()}catch(e){}return r};

/* scioglimento: solo se in sessanta giorni il Parlamento boccia due governi */
const TX='In Romania il Presidente può sciogliere il Parlamento solo se in sessanta giorni vengono bocciati almeno due governi. Né il premier né la maggioranza possono chiederlo. Dopo una crisi si cerca prima un altro governo.';
const _sb=window.snapBlock;window.snapBlock=()=>dem()?{t:'Il Parlamento non si scioglie a richiesta',tx:TX}:_sb?_sb():null;
const _a=act;act=function(a,v){if(dem()){if(a==='askSnap'&&S.gov&&S.gov.pm===S.me){S.modal={kind:'msg',kick:'Costituzione',t:'Il Parlamento non si scioglie a richiesta',tx:TX};render();return}if(a==='crisis'&&v==='vote')v='new'}return _a.call(this,a,v)};
const _rm=renderModal;renderModal=function(){let h=_rm.apply(this,arguments);if(S&&S.modal&&S.modal.kind==='crisis'&&dem())h=h.replace(/<button class="btn" data-a="crisis" data-v="vote">.*?<\/button>/,'<p class="note">Si torna a votare solo se il Parlamento boccia due governi: prima se ne cerca un altro.</p>');return h};
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>CID()==='RO'?[['Romania: soglia, minoranze e scioglimento','Serve il '+Math.round(LAW().thr*100)+'% nel Paese, oppure il 20% in quattro circoscrizioni: così entra anche il partito degli ungheresi. Le minoranze nazionali hanno '+((CO().regions.find(r=>r.fixed)||{}).seats||19)+' seggi fissi e sostengono quasi ogni governo. Il premier non può chiedere elezioni anticipate: si vota prima solo se nessun governo ottiene la fiducia. La Costituzione cambia con i due terzi e poi con un referendum.']]:[]);
window.RO158={ro,dem};
})();
