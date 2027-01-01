/* ===== v116: realismo — ciclo nei conti e grandi crisi storiche alla loro data ===== */
(function(){
OPTS[0][1].push(['real','Storia economica',0,1,1,'Negli anni fino al 2025 arrivano le grandi crisi alla loro data (2008-09, debito europeo 2011-12, pandemia 2020, inflazione 2022).',v=>v?'attiva':'spenta']);
OPTD.real=1;
const SOUTH=['IT','ES','PT','GR','IE'],EU=['IT','DE','FR','LU','MT','ES','GR','PT','NL','PL','AT','SE','BE','IE','DK','FI','CZ','RO','UK'];
/* [anno, trimestre (0=inverno), domanda, inflazione, chi, messaggio, disoccupazione, spesa straordinaria] */
const SH=[[2001,1,-1,0,null],
[2008,2,-2.2,0,null,'La crisi finanziaria arriva nell’economia reale.',.5],[2008,3,-3.5,0,null,null,.8],[2009,0,-2.5,0,null,null,1,[1.8,8]],[2009,1,0,0,null,null,.8],[2009,2,1,0,null,null,.4],[2009,3,1.2,0,null],
[2011,2,-1.5,0,EU,'La crisi del debito sovrano colpisce l’Europa.'],[2011,3,-2,0,SOUTH,null,.5],[2012,0,-2,0,SOUTH,null,.8],[2012,1,-1,0,SOUTH,null,.8],[2012,2,-1,0,SOUTH,null,.6],[2013,0,-.8,0,SOUTH,null,.5],
[2020,0,-4,0,null,'La pandemia ferma l’economia.',.3,[6,6]],[2020,1,-7,0,null,null,1],[2020,2,6,0,null],[2021,0,3,0,null,null,0,[4,4]],[2021,1,2,0,null],
[2022,0,-.8,2.5,null,'Energia e guerra: i prezzi salgono in fretta.'],[2022,2,-.8,2.5,null],[2022,3,0,1.5,null]];
/* quanto il mercato del lavoro di ciascun Paese risente delle crisi */
const UW={US:1.3,ES:1.8,GR:2,IE:1.6,PT:1.2,IT:.8,DE:.15,AT:.3,NL:.5,JP:.3};
window.HSHOCK=SH;
const _es=econStep;
econStep=function(){
 try{if(OPT('real')>0){const e=E(),y=2026+Math.floor(S.t/4),q=((Math.floor(S.t)%4)+4)%4;
  SH.forEach(([sy,sq,d,p,who,msg,du,tc])=>{if(sy!==y||sq!==q||(who&&!who.includes(CID())))return;e.dem+=d;e.shockI+=p;
   if(du)e.u=clamp(e.u+du*(UW[CID()]??.6),1.5,30);if(tc)S.temp.push({c:tc[0],q:tc[1]});if(msg)logm(msg)})}}catch(x){}
 const r=_es.apply(this,arguments);
 /* area euro: con spread altissimo interviene il fondo salva-Stati e il costo medio del debito smette di salire */
 try{const e=E();if(isEuro()&&e.yld>5&&e.avgR>4)e.avgR=Math.max(4,e.avgR-.06*(e.yld-5))}catch(x){}
 return r};
/* stabilizzatori automatici: in recessione le entrate calano e il deficit sale */
const _ed=econDerived;
econDerived=function(){_ed.apply(this,arguments);
 try{const e=E();e.cyc=clamp(.4*(e.g-gpotEff()),-5,2.5);if(!isFinite(e.cyc))e.cyc=0;e.rev+=e.cyc;e.def-=e.cyc}catch(x){}};
})();
