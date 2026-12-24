/* ===== v157: Repubblica Ceca — riparto in due tempi, scioglimento con i tre quinti ===== */
(function(){
/* primo tempo: quota Imperiali in ogni regione; secondo tempo: seggi e voti avanzati, a livello nazionale */
function cz(sh){const regs=CO().regions.filter(r=>!r.fixed),live=S.plist.filter(p=>!S.P[p].np&&!S.P[p].noseat&&!S.P[p].fixed&&!S.P[p].abst),tot=regs.reduce((a,r)=>a+r.seats,0),o={},rest={},nat={};
 S.plist.forEach(p=>{o[p]=0;nat[p]=regs.reduce((a,r)=>a+(sh.reg[r.id][p]||0)*r.seats,0)/tot});let q=live.filter(p=>nat[p]>=LAW().thr);if(!q.length)q=live.filter(p=>nat[p]>0);let left=0;
 regs.forEach(r=>{const K=r.ks||[r.seats],s0=K.reduce((a,b)=>a+b,0);let done=0;K.forEach((k,i)=>{const n=i===K.length-1?r.seats-done:Math.round(k/s0*r.seats);done+=n;if(n<1)return;const v={};let V=0;q.forEach(p=>{const x=(sh.reg[r.id][p]||0)*n*Math.exp(gauss()*.05);v[p]=x;V+=x});if(!V)return left+=n;
  if(LAW().cz===2){addTo(o,divisor(Object.fromEntries(q.filter(p=>v[p]>0).map(p=>[p,v[p]])),n,k=>k+1));return}
  const quo=V/(n+2),g={};let u=0;q.forEach(p=>{g[p]=Math.floor(v[p]/quo+1e-9);u+=g[p]});while(u>n){const w=q.filter(p=>g[p]).sort((a,b)=>(v[a]%quo)-(v[b]%quo))[0];g[w]--;u--}
  q.forEach(p=>{o[p]+=g[p];rest[p]=(rest[p]||0)+Math.max(0,v[p]-g[p]*quo)});left+=n-u})});
 if(left>0){const T=q.reduce((a,p)=>a+(rest[p]||0),0),w={};if(T){const quo=T/(left+1);let u=0;q.forEach(p=>{w[p]=Math.floor(rest[p]/quo+1e-9);u+=w[p]});const L=[...q].sort((a,b)=>(rest[b]/quo%1)-(rest[a]/quo%1));for(let i=0;u<left;i++){w[L[i%L.length]]++;u++}while(u>left){const x=[...q].filter(p=>w[p]).sort((a,b)=>(rest[a]/quo%1)-(rest[b]/quo%1))[0];w[x]--;u--}addTo(o,w)}else addTo(o,largestRem(Object.fromEntries(q.map(p=>[p,nat[p]])),left))}
 return o}
const _al=allocate;allocate=function(sh,rng){const o=_al.apply(this,arguments);if(!o||!o.seats||!LAW().cz)return o;const old=RNG;if(rng)RNG=rng;try{o.seats=cz(sh)}finally{RNG=old}return o};

/* la Camera si scioglie da sola con i tre quinti: vota sì il governo e chi, coi sondaggi di oggi, ci guadagna */
const _sb=window.snapBlock;window.snapBlock=()=>{if(CID()!=='CZ'||CO().city||!S.gov)return _sb?_sb():null;const now=computeShares().nat,G=govParties(),tot=totalSeats(),need=Math.ceil(tot*.6);
 const yes=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&(S.seats[p]||0)>0&&(G.includes(p)||(now[p]||0)>=Math.max(.05,(S.seats[p]||0)/tot)*1.02)),n=yes.reduce((a,p)=>a+S.seats[p],0);
 return n>=need?null:{t:'Servono i tre quinti della Camera',tx:'Né il governo né il Presidente possono sciogliere la Camera da soli: servono '+need+' deputati su '+tot+'. Oggi direbbero sì in '+n+': '+yes.map(pn).join(', ')+'. Gli altri nei sondaggi perderebbero seggi e votano no.'}};
const _a=act;act=function(a,v){if(a==='askSnap'&&S&&S.gov&&S.gov.pm===S.me&&CID()==='CZ'){const b=window.snapBlock();if(b){S.modal={kind:'msg',kick:'Scioglimento',t:b.t,tx:b.tx};render();return}}return _a.apply(this,arguments)};
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>CID()==='CZ'?[['Repubblica Ceca: soglia e scioglimento','Chi resta sotto il 5% non prende nessun seggio e i suoi posti vanno agli altri, soprattutto ai partiti grandi. La Camera si scioglie solo con i tre quinti dei deputati: vota sì chi nei sondaggi ha da guadagnare. Con gli stessi tre quinti si cambia la Costituzione.']]:[]);
window.CZ157={cz};
})();
