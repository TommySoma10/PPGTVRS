/* v144: in segreteria e in carriera perdere il partito non chiude la partita, e il congresso anticipato conta anche lì */
(function(){
if(typeof S==='undefined')return;
const seg=()=>S&&S.seg?S.seg:null,avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0;
const sh=()=>(computeShares().nat||{})[S.me]||0;
const reg=r=>{try{return (computeShares().reg[r]||{})[S.me]||0}catch(e){return .1}};
/* chi guida la segreteria ricomincia: fiducia nuova, congresso ordinario tra due anni e mezzo */
function fresh(conf){const g=seg();if(!g)return;g.on=true;g.sus=0;g.conf=conf;g.low=0;g.warned=0;g.cong=S.t+10;g.base0=null;g.prevSh=sh();g.evalT=S.lastRes?S.lastRes.t:-1}
function split(k){const g=seg();if(!g)return;const f=clamp(k,.05,.6);g.mem=Math.max(5,Math.round(g.mem*f));g.funds=2;CO().regions.filter(r=>!r.fixed).forEach(r=>{g.loc[r.id]=Math.round(clamp(reg(r.id)*140+6,5,70));g.lq[r.id]=50});fresh(70)}
/* sfiducia, congresso ordinario e dimissioni passano dalla stessa porta della sconfitta */
function door(why,k){if(!window.loseLead||!MIN125.can())return;initRival();S.over=null;S.screen=S.gov&&S.gov.pm===S.me?'gov':'ai';S.modal=null;loseLead(why,{n:S.rival.name,k})}
const _a=act;act=function(a,v){
 if(!seg())return _a.apply(this,arguments);
 const me0=S.me,ov=!!S.over,wd=!!S.dopo125,wm=!!S.min125,mod=S.modal,t0=S.stats&&S.stats.lost125||0,seats0=S.seats[S.me]||0,mk=mod&&mod.kind,done=mod&&mod.res;
 const r=_a.apply(this,arguments);
 try{
  if(!seg())return r;
  if(a==='seg'&&!ov&&S.over&&!S.over.by){door(S.over.why,/dimess/.test(S.over.why)?'lascia':'cong');render()}
  if(S.min125){if(seg().on){seg().on=false;seg().sus=1}}
  else if((wd||wm)&&!S.dopo125&&!S.over){if(S.me!==me0&&!wm)split((S.seats[S.me]||0)/Math.max(1,seats0));else fresh(wm?66:58);if(S.car&&S.car.phase==='nat'){S.car.name=me().leader;S.car.cand=null}render()}
  /* un congresso straordinario vinto rassicura la direzione */
  else if((mk==='sfida'||mk==='cong130')&&!done&&mod.res&&!S.dopo125&&!S.over&&S.rival&&S.rival.str<=20){const g=seg();g.conf=clamp(g.conf+14,0,100);g.low=0;g.cong=Math.max(g.cong,S.t+8)}
 }catch(e){console.log('132',e.message)}
 return r};
const _ps=window.passa125;if(_ps)window.passa125=function(){const r=_ps.apply(this,arguments);if(seg())fresh(62);return r};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);h=h.replace(/La carriera finisce se il partito ti sfiducia,[^.]*\./,'Se il partito ti sfiducia, se perdi tre elezioni di fila o se uno sfidante interno ti batte al congresso perdi la guida, ma scegli tu come continuare. La partita finisce solo se il tuo partito resta senza seggi per due elezioni.');return h.replace(/(<b>Perdere il partito non è la fine<\/b>[\s\S]*?<p class="note"[^>]*>)/,'$1Vale anche per chi gioca da segretario o in carriera, dopo una sfiducia o un congresso perso. ')};
window.SEG132={fresh,split,door};
})();
