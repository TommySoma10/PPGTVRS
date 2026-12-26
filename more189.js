/* ===== v174: le leggi muovono l'economia — domanda subito, riforme nel tempo ===== */
(function(){
const law=id=>LAWS.find(l=>l.id===id);
/* ---------- 1. le riforme che fanno crescere pesano di più (ma arrivano a poco a poco) ---------- */
const NO=/^(flat|nato|superbonus|spesadif|f35|basi|portaerei|pens68|rejoin|privat)$/;
LAWS.forEach(l=>{if(!l.base&&!l.rep&&!l.loc&&!NO.test(l.id)&&l.x&&l.x.gpot>0&&l.x.gpot<=.08)l.x={...l.x,gpot:+(l.x.gpot*1.7).toFixed(4)}});
/* ---------- 2. spesa e tasse decise per legge arrivano nelle tasche di famiglie e imprese ---------- */
/* quanto PIL muove un punto di spesa, tema per tema; le tasse muovono meno della spesa */
const MU={inf:.9,amb:.7,lav:.7,soc:.6,sic:.5,ist:.5,dir:.5,eco:.6};
const stato=()=>{const g=E().gap||0,d=E().dem||0;return d<-.8||g<-.8?1.4:d>1||g>1?.6:1};
const impulso=l=>{const c=l.cost||0,r=l.rev||0;return clamp(((MU[l.cat]||.6)*c-.4*r)*stato(),-1.6,1.6)};
window.IMP174=impulso;
/* ---------- 3. la crescita di lungo periodo arriva in tre o quattro anni ---------- */
const _ap=applyLaw,_rv=revertLaw;
applyLaw=function(l){const m=M(),g0=m.gpot,c0=m.cost,r0=m.rev,r=_ap.apply(this,arguments);
 try{const d=m.gpot-g0;if(d>0){m.gpot-=d;S.gr=(S.gr||0)+d}E().dem+=impulso({cat:l.cat,cost:m.cost-c0,rev:m.rev-r0})}catch(e){}return r};
revertLaw=function(l){const m=M(),g0=m.gpot,c0=m.cost,r0=m.rev,r=_rv.apply(this,arguments);
 try{const d=m.gpot-g0;if(d<0&&S.gr>0){const t=Math.min(S.gr,-d);S.gr-=t;m.gpot+=t}E().dem+=impulso({cat:l.cat,cost:m.cost-c0,rev:m.rev-r0})}catch(e){}return r};
const _es=econStep;econStep=function(){try{if(S.gr>0){const t=S.gr<.002?S.gr:S.gr*.14;S.gr-=t;M().gpot+=t}}catch(e){}return _es.apply(this,arguments)};
/* tante riforme insieme rendono sempre meno: nessun Paese ricco raddoppia la crescita a colpi di leggi */
const _gp=gpotEff;gpotEff=function(){const g=_gp.apply(this,arguments),m=M().gpot;return m>.5?g-m+.5+1.1*(1-Math.exp(-(m-.5)/1.1)):g};
/* ---------- 4. si vede: ogni legge dice che cosa fa all'economia ---------- */
const n2=v=>Math.abs(v).toFixed(Math.abs(v)<.095?2:1).replace('.',',');
window.ecoFx174=l=>{const x=l.x||{},o=[];let i=0;try{i=impulso(l)}catch(e){}
 const c=(v,up,t,good)=>o.push(`<span class="chip ${good?'up':'dn'}">${v>0?'▲':'▼'} ${t}</span>`);
 if(Math.abs(i)>=.05)c(i,0,`PIL ${i>0?'+':'−'}${n2(i)}% nel primo anno`,i>0);
 if(Math.abs(x.gpot||0)>=.004)c(x.gpot,0,`Crescita ${x.gpot>0?'+':'−'}${n2(x.gpot)} punti l’anno${x.gpot>0?', a regime in 3–4 anni':''}`,x.gpot>0);
 if(Math.abs(x.ustar||0)>=.008)c(x.ustar,0,`Disoccupazione ${x.ustar>0?'+':'−'}${n2(x.ustar)} punti`,x.ustar<0);
 if(Math.abs(x.infl||0)>=.015)c(x.infl,0,`Prezzi ${x.infl>0?'+':'−'}${n2(x.infl)}%`,x.infl<0);
 if(Math.abs(x.debt||0)>=.05)c(x.debt,0,`Debito ${x.debt>0?'+':'−'}${n2(x.debt)}% del PIL, una volta`,x.debt<0);
 return o.length?`<div class="lbl" style="margin-top:10px">Effetti sull’economia</div><div class="row wrapr" style="gap:5px">${o.join('')}</div>`:''};
window.ecoOk174=(k,V,l)=>{const x=V.x||{};if(k==='cre')return (x.gpot||0)>=.004||impulso({cat:l.cat,cost:V.cost,rev:V.rev})>=.1;if(k==='lav')return (x.ustar||0)<=-.008;if(k==='pre')return (x.infl||0)<=-.005;return true};
if(typeof ecoTab==='function'){const _et=ecoTab;ecoTab=function(){const h=_et.apply(this,arguments);try{if(!S||!S.gov||(C[S.cid]||{}).city)return h;
 const gr=S.gr||0;return h+`<div class="card" id="cre174"><h3>Far crescere l’economia</h3><p class="note">Spesa e tagli di tasse aiutano subito ma pesano sul deficit. Le riforme aiutano per sempre, ma ci mettono 3–4 anni.${gr>=.01?` Dalle leggi già approvate devono ancora arrivare <b>+${n2(gr)} punti</b> di crescita l’anno.`:''}</p><div class="row wrapr" style="gap:6px"><button class="btn" data-a="cre174" data-v="cre">Leggi per la crescita</button><button class="btn" data-a="cre174" data-v="lav">Leggi per il lavoro</button><button class="btn" data-a="cre174" data-v="pre">Leggi contro i prezzi</button></div></div>`}catch(e){return h}}}
const _ac=act;act=function(a,v){if(a==='cre174'){S.ui.lcat='';S.ui.lo=null;S.ui.lmore=0;S.ui.lf={eco:v,sort:v==='cre'?'cre':''};return _ac('tab','leg')}return _ac.apply(this,arguments)};
GUIDE131.push(()=>[['Far crescere l’economia','Ci sono due strade. Spesa e tagli di tasse muovono l’economia subito, di più in recessione e di meno quando corre già; ma fanno salire deficit e debito, e i tagli frenano. Le riforme come ricerca, energia, concorrenza, formazione e meno burocrazia alzano la crescita per sempre, però l’effetto pieno arriva in tre o quattro anni. In Economia un pulsante porta alle leggi per la crescita, per il lavoro e contro i prezzi; ogni legge dice quanto muove il PIL, la crescita e la disoccupazione.']]);
})();
