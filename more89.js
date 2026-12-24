/* ===== v93: il consenso dipende davvero da ciò che fai (campagna, opposizione, governo) ===== */
(function(){
window.CONS={camp:3.0,dm:{arc:.23,easy:.193,norm:.168,hard:.147},theme:.5,opp:4,tv:1.5,dec:.82,role:.02,law:.03};
let MUL=1;
const mine=p=>typeof S!=='undefined'&&S&&p===S.me;
const _camp=camp,_gm=gm;
camp=function(p,r,v){return _camp(p,r,mine(p)?v*MUL:v)};
gm=function(p,g,v){return _gm(p,g,mine(p)?v*MUL:v)};
const withMul=(m,f,t,a)=>{const o=MUL;MUL=m;try{return f.apply(t,a)}finally{MUL=o}};
/* un partito piccolo è una novità: ogni mossa di campagna convince in proporzione di più */
const small=()=>{try{const c=S.camp;if(!c)return 1;const b=c.start!=null?c.start:(c.start=computeShares().nat[S.me]||0);return 1+1.3*Math.max(0,1-b/.18)}catch(e){return 1}};
const DM=()=>(CONS.dm[(S&&S.diff)||'norm']||1)*small();
/* v132: ogni mossa sposta poco, così contano tutte le settimane e non solo le prime */
const _ca=campAction;campAction=function(k){const s0=k==='theme'?[...S.sal]:null;const r=withMul(CONS.camp*DM(),_ca,this,arguments);if(s0)S.sal=S.sal.map((x,i)=>x>s0[i]?s0[i]+(x-s0[i])*CONS.theme:x);return r};
/* punti che una spinta m porta nella regione, stimati come il modello di voto */
window.campEst=function(r,m){const P=S.P[S.me],o=P.camp[r];let f=1;try{const i=brakeInfo();if(i)f=i.f}catch(e){}
 try{const a=(computeShares().reg[r]||{})[S.me]||0;P.camp[r]=(o||0)+m*CONS.camp*DM()*f;return (((computeShares().reg[r]||{})[S.me]||0)-a)*100}finally{if(o===undefined)delete P.camp[r];else P.camp[r]=o}};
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

/* v106: la difficoltà facile non regala più la campagna */
(function(){const _C=CPB;CPB=function(){return ({arc:2.1,easy:1.85,norm:1.7,hard:1.35})[(S&&S.diff)||'norm']};
const _D=DIFF;DIFF=function(){const d=_D(),e=S&&/^(arc|easy)$/.test(S.diff);return e?{ai:d.ai*1.12,mk:d.mk*1.15,ins:d.ins*1.15}:d};
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{if(S&&S.camp&&S.diff==='easy'&&S.camp.funds>0)S.camp.funds=Math.max(1,S.camp.funds-1)}catch(e){}return r}})();
