/* ===== v56: competenze regionali e scissioni negli alleati ===== */
const REGCAT=['sal','ist','inf','amb','soc'];
function oppRegionShare(){
 try{const R=govRegions();if(!R.length)return 0;const mine=govParties?govParties():[];
  let n=0;R.forEach(r=>{const p=regParty(r.id);if(p&&!mine.includes(p))n++});return n/R.length}catch(e){return 0}}
const cr56=ccRisk;
ccRisk=function(l){
 const R=cr56(l);
 try{if(l&&REGCAT.includes(l.cat)&&S&&S.gov&&S.gov.pm===S.me&&!l.elec&&!l.ct){
   const sh=oppRegionShare();
   if(sh>=.25){const w=clamp((sh-.15)*.16,0,.1);
    const r=clamp(1-(1-R.r)*(1-w),0,.9);
    const why=R.why.concat([{nm:'Ricorso delle regioni governate dall’opposizione ('+Math.round(sh*100)+'% delle regioni)',w}]).sort((a,b)=>b.w-a.w).slice(0,4);
    return {r,why}}}}catch(e){}
 return R};

/* scissioni negli alleati di governo: succede se sono molto scontenti */
const qp56=quarterPendLaws;
quarterPendLaws=function(){qp56();
 try{if(!S||!S.gov||S.gov.pm!==S.me||!S.gov.psat)return;
  const sh=computeShares().nat;
  const cand=govPartners().filter(p=>{const P=S.P[p];return P&&!P.np&&!P.fixed&&!P.split&&S.gov.psat[p]!=null&&S.gov.psat[p]<28&&(sh[p]||0)>=.04});
  if(!cand.length)return;
  const p=cand[0],P=S.P[p];
  if(RNG()>.07+(28-S.gov.psat[p])*.004)return;
  const pos=[...P.pos];const ax=Math.floor(RNG()*3);pos[ax]=clamp(pos[ax]+(RNG()<.5?-3:3),-10,10);
  const id=splitParty(p,{name:pickSplitName(),leader:LEADN[Math.floor(RNG()*LEADN.length)],pos,frac:.25});
  S.gov.psat[p]=clamp(S.gov.psat[p]+12,0,100);
  logm('Scissione nell’alleato '+P.name+': nasce '+S.P[id].name+' con '+S.seats[id]+' parlamentari.');
  S.modal?(S.queue=S.queue||[]).push({kind:'msg',kick:'Scissione',t:'Si spacca '+P.name,tx:'Il malcontento nella tua maggioranza esplode: '+S.P[id].leader+' guida l’uscita di '+S.seats[id]+' parlamentari e fonda '+S.P[id].name+'.'}):openModal({kind:'msg',kick:'Scissione',t:'Si spacca '+P.name,tx:'Il malcontento nella tua maggioranza esplode: '+S.P[id].leader+' guida l’uscita di '+S.seats[id]+' parlamentari e fonda '+S.P[id].name+'. Controlla se hai ancora i numeri.'});
 }catch(e){}};
