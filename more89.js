/* ===== v93: il consenso dipende davvero da ciò che fai (campagna, opposizione, governo) ===== */
(function(){
window.CONS={camp:3.0,opp:4,tv:1.5,dec:.82,role:.02,law:.03};
let MUL=1;
const mine=p=>typeof S!=='undefined'&&S&&p===S.me;
const _camp=camp,_gm=gm;
camp=function(p,r,v){return _camp(p,r,mine(p)?v*MUL:v)};
gm=function(p,g,v){return _gm(p,g,mine(p)?v*MUL:v)};
const withMul=(m,f,t,a)=>{const o=MUL;MUL=m;try{return f.apply(t,a)}finally{MUL=o}};
const _ca=campAction;campAction=function(){return withMul(CONS.camp,_ca,this,arguments)};
if(typeof takeOpp==='function'){const _to=takeOpp;takeOpp=function(){return withMul(CONS.camp,_to,this,arguments)}}
const _oa=oppAction;oppAction=function(){return withMul(CONS.opp,_oa,this,arguments)};
/* il decadimento del consenso costruito dal giocatore è più lento: il lavoro di mesi non svanisce in un trimestre */
const _eq=endQuarter;
endQuarter=function(){
 let sv=null;try{const P=S.P[S.me];sv={c:{...P.camp},g:{...P.gm}}}catch(e){}
 const r=_eq.apply(this,arguments);
 try{if(sv){const P=S.P[S.me];if(P){Object.keys(sv.c).forEach(k=>{P.camp[k]=(P.camp[k]||0)+sv.c[k]*(CONS.dec-.6)});Object.keys(sv.g).forEach(k=>{P.gm[k]=(P.gm[k]||0)+sv.g[k]*(CONS.dec-.6)})}}}catch(e){}
 return r};
/* chi governa risponde della soddisfazione dei gruppi più di prima */
const _ut=util;
util=function(p,g,r){return _ut(p,g,r)+govRole(p.id)*(S.sat[g.id]-50)*CONS.role};
/* chi governa raccoglie consenso dai gruppi che le sue leggi aiutano (e lo perde da chi colpiscono) */
const _ap=afterPass;
afterPass=function(l){const r=_ap.apply(this,arguments);
 try{if(S.gov&&(S.gov.pm===S.me||S.gov.cab.includes(S.me))&&l&&l.g){Object.entries(l.g).forEach(([g,v])=>{if(S.P[S.me])_gm(S.me,g,CONS.law*(v>0?1:1.8)*Math.max(-8,Math.min(6,v)))})}}catch(e){}
 return r};
const _act=act;
act=function(a,v){
 if(typeof S!=='undefined'&&S&&S.screen!=='setup'&&!S.preview){
  if(/^tv/.test(a))return withMul(CONS.tv,_act,this,arguments);
  if(a!=='endq'&&a!=='endw'&&S.screen!=='campaign'&&a!=='law'&&a!=='itervote')return withMul(CONS.opp,_act,this,arguments)}
 return _act.apply(this,arguments)};
})();
