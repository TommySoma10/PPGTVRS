/* ===== v187: Lussemburgo, Islanda, Andorra e Malta — come si assegnano i seggi ===== */
(function(){
const live=()=>S.plist.filter(p=>!S.P[p].np&&!S.P[p].noseat&&!S.P[p].fixed&&!S.P[p].abst);
const zero=()=>{const z={};S.plist.forEach(p=>z[p]=0);return z};
const naz=(sh,R)=>{const t=R.reduce((a,r)=>a+r.seats,0),n={};S.plist.forEach(p=>n[p]=R.reduce((a,r)=>a+(sh.reg[r.id][p]||0)*r.seats,0)/t);return n};
/* Andorra: due seggi per parrocchia alla prima lista; quattordici nazionali con quoziente di Hare e resti, solo per chi ha almeno un quoziente */
function andorra(sh){const R=CO().regions.filter(r=>!r.fixed),L=live(),o=zero(),n=naz(sh,R),tot=R.reduce((a,r)=>a+r.seats,0),nz=tot-2*R.length;
 R.forEach(r=>{let b=null,bv=-1;L.forEach(p=>{const x=(sh.reg[r.id][p]||0)*Math.exp(gauss()*.12);if(x>bv){bv=x;b=p}});if(b)o[b]+=2});
 const v=L.reduce((a,p)=>a+n[p],0)||1;let q=L.filter(p=>n[p]/v>=1/nz);if(!q.length)q=L.slice().sort((a,b)=>n[b]-n[a]).slice(0,1);
 const w={};q.forEach(p=>w[p]=n[p]);addTo(o,largestRem(w,nz));return o}
/* Lussemburgo: D'Hondt dentro ogni circoscrizione, solo per le liste vere. Islanda: 54 seggi nelle circoscrizioni e nove di compensazione per chi supera il 5% */
function lussemburgo(sh){const o=zero(),L=live();CO().regions.filter(r=>!r.fixed).forEach(r=>{const v={};L.forEach(p=>{const x=(sh.reg[r.id][p]||0)*Math.exp(gauss()*.05);if(x>0)v[p]=x});addTo(o,divisor(v,r.seats,z=>z+1))});return o}
function islanda(sh){const R=CO().regions.filter(r=>!r.fixed),L=live(),o=zero(),n=naz(sh,R),tot=R.reduce((a,r)=>a+r.seats,0),lev=LAW().lev||Math.round(tot*9/63),rw={};R.forEach(r=>rw[r.id]=r.seats);const d=largestRem(rw,tot-lev);
 R.forEach(r=>{const v={};L.forEach(p=>{const x=(sh.reg[r.id][p]||0)*Math.exp(gauss()*.06);if(x>0)v[p]=x});addTo(o,divisor(v,d[r.id],z=>z+1))});
 let q=L.filter(p=>n[p]>=LAW().thr);if(!q.length)q=L;for(let i=0;i<lev;i++){let b=q[0];q.forEach(p=>{if(n[p]/(o[p]+1)>n[b]/(o[b]+1))b=p});o[b]++}return o}
/* Malta: un terzo partito entra solo dove supera circa un sesto dei voti di un distretto; se entrano solo i due grandi, 67 seggi in proporzione tra loro e sei ciascuno per l'equilibrio di genere */
function malta(sh){const R=CO().regions.filter(r=>!r.fixed),L=live(),o=zero(),n=naz(sh,R),tot=R.reduce((a,r)=>a+r.seats,0),S2=L.slice().sort((a,b)=>n[b]-n[a]),big=S2.slice(0,2);let terzi=0;
 S2.slice(2).forEach(p=>R.forEach(r=>{const d=Math.max(1,Math.round(r.seats/6.1));for(let k=0;k<d;k++){const x=(sh.reg[r.id][p]||0)*Math.exp(gauss()*.18),s=Math.floor(x*1.08*(LAW().terzo||1)/(1/6));if(s>0){const g=Math.min(4,s);o[p]+=g;terzi+=g}}}));
 const gen=terzi||LAW().nogen?0:Math.round(tot*12/79),w={};big.forEach(p=>w[p]=Math.max(n[p],1e-6));
 if(LAW().nomag&&big[1])w[big[0]]*=Math.exp(gauss()*.05);addTo(o,largestRem(w,Math.max(0,tot-terzi-gen)));if(gen){const m=Math.floor(gen/2);o[big[0]]+=gen-m;if(big[1])o[big[1]]+=m;else o[big[0]]+=m}
 return o}
const _al=allocate;allocate=function(sh,rng){const o=_al.apply(this,arguments),l=LAW();if(!o||!o.seats||!l.p187)return o;const old=RNG;if(rng)RNG=rng;try{o.seats=({lu:lussemburgo,is:islanda,ad:andorra,mt:malta})[l.p187](sh)}finally{RNG=old}return o};
/* Malta vota per famiglie: dal 1981 nessuno dei due grandi ha superato il 56%. Sopra il 56 a 44 tra i due conta solo un quarto dello scarto in più */
const _cs=computeShares;computeShares=function(){const r=_cs.apply(this,arguments);try{if(!r||!r.nat||!S||CID()!=='MT'||S.saga||CO().city||!S.P.MPL||!S.P.MPN)return r;const a=r.nat.MPL||0,b=r.nat.MPN||0,t=a+b;if(t<.6)return r;const k=a/t,x=Math.abs(k-.5);if(x<=.06)return r;
 const k2=.5+Math.sign(k-.5)*(.06+(x-.06)*.25),f=o=>{const u=o.MPL||0,v=o.MPN||0,q=u+v;if(q<=0)return;const A=u*k2/k,B=v*(1-k2)/(1-k),z=q/(A+B);o.MPL=A*z;o.MPN=B*z};r.nat={...r.nat};f(r.nat);if(r.reg){const R={};Object.keys(r.reg).forEach(i=>{R[i]={...r.reg[i]};f(R[i])});r.reg=R}}catch(e){}return r};
window.PS187={lussemburgo,islanda,andorra,malta};
})();
/* il tribunale che decide gli scontri con i territori era sempre quello tedesco */
Object.keys(C).forEach(k=>{if(!C[k].city&&k!=='DE'&&COURT[k]==='Corte costituzionale federale'&&CCN[k])COURT[k]=CCN[k].n});
