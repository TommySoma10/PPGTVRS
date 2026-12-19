/* ===== v54: livelli di difficoltà, effetti delle nuove riforme, reazioni delle categorie ===== */
OPTD.rinv=1;
OPTS[1][1].push(['rinv','Rigore del Quirinale',0,2,.25,'Quanto spesso il Capo dello Stato rinvia le leggi e rifiuta i decreti dubbi.',v=>v===1?'normale':v<1?(v===0?'mai':'più morbido'):'più rigoroso']);
const PRESETS=[
 ['Semplice','Più tempo, alleati docili, Quirinale morbido.',{ins:.5,aiAgg:.75,mkt:.75,pollErr:.5,evFreq:.75,scand:.5,cap:4,rinv:.25}],
 ['Realistico','Il ritmo di default.',{ins:1,aiAgg:1,mkt:1,pollErr:1,evFreq:1,scand:1,cap:3,rinv:1}],
 ['Duro','Maggioranze fragili, mercati nervosi, Quirinale rigoroso.',{ins:1.5,aiAgg:1.25,mkt:1.5,pollErr:1.5,evFreq:1.25,scand:1.25,cap:3,rinv:1.5}]];
const oc54=optControls;
optControls=function(src){
 return `<h3 style="margin:6px 0">Livello di difficoltà</h3><div class="row wrapr" style="gap:6px;margin-bottom:6px">${PRESETS.map((p,i)=>`<button class="btn sm" data-a="optpreset" data-v="${i}" title="${esc(p[1])}">${p[0]}</button>`).join('')}</div><p class="note" style="margin:0 0 6px">I livelli impostano in un colpo solo i cursori qui sotto, che restano regolabili.</p>`+oc54(src)};
const m54a=act;act=function(a,v){
 if(a==='optpreset'){const p=PRESETS[+v];if(!p)return;const tgt=(S&&S.modal&&S.modal.kind==='opts')?(S.opt=S.opt||{...OPTD}):(SETUP.opt=SETUP.opt||{});Object.assign(tgt,p[2]);
  if(S&&S.modal&&S.modal.kind==='opts'){render();return}
  if(typeof document==='undefined'){return}const d=document.querySelector('details');const op=d&&d.open;render();if(op){const d2=document.querySelector('details');if(d2)d2.open=true}return}
 return m54a(a,v)};

/* ---- effetti delle nuove riforme ---- */
Object.assign(CX2MOD,{x5_refvinc:{cost:.02},x5_digvot:{cost:.03},x5_regionistat:{rev:.05},x5_proced:{cost:.06},x5_ambientemin:{cost:.05},x5_privacy:{cost:.03},x5_difesa:{cost:.12},x5_secolarita:{cost:.01}});
Object.assign(CX2SAT,{x5_refvinc:{gio:.1,stu:.08,cet:.08},x5_digvot:{gio:.08,stu:.06},x5_regionistat:{rur:-.12,cet:.08},x5_proced:{imp:.08,cet:.08},x5_pm:{imp:.06,cet:-.1,dip:-.06},x5_secolarita:{gio:.1,stu:.1,pen:-.15,rur:-.1},x5_radicicrist:{pen:.15,rur:.1,gio:-.08,stu:-.08},x5_ambientemin:{cet:.1,gio:.08,imp:-.1},x5_privacy:{cet:.1,gio:.06,imp:-.04},x5_difesa:{cet:.04,gio:.04,pen:-.06},x5_mandatocap:{cet:.08,gio:.05}});
const cq54=cxQuarter;
cxQuarter=function(){cq54();if(!S||!S.const)return;
 if(S.const.x5_bicamerino&&S.gov&&S.gov.psat)partnersSat(.6);
 if(S.const.x5_difesa&&S.eu)S.eu.rel=clamp(S.eu.rel+.5,0,100);
 if(S.const.x5_regionistat&&S.t%4===0)M().gpot+=.00005;
 if(S.const.x5_proced&&S.t%4===0)M().gpot+=.0001;
 if(S.const.x5_mandatocap&&S.gov&&S.gov.psat)partnersSat(.2)};
/* i pubblici ministeri sotto l'esecutivo riducono gli scandali giudiziari ma li rendono più costosi */
{const sc=GEV.find(e=>e.id==='scan');if(sc){const c0=sc.cond;sc.cond=()=>!(S.const&&S.const.x5_pm&&RNG()<.45)&&(!c0||c0())}}

/* ---- reazioni delle categorie alle leggi del giocatore ---- */
const GNAME={lav:'i sindacati',imp:'Confindustria e le associazioni di categoria',pen:'le associazioni dei pensionati',gio:'i movimenti giovanili',stu:'gli studenti',dip:'i dipendenti pubblici',rur:'i comuni e le aree interne',agr:'le associazioni agricole',cet:'le associazioni civiche',pre:'le associazioni dei precari'};
const ap54=afterPass;
afterPass=function(l){ap54(l);
 try{
  if(!S||!S.gov||S.gov.pm!==S.me||!l||!l.g||S.t<1)return;
  const sorted=Object.entries(l.g).filter(([k,v])=>GNAME[k]).sort((a,b)=>a[1]-b[1]);
  const worst=sorted[0];if(!worst||worst[1]>-4)return;
  const seed=pHash?pHash(l.id+S.t):0;
  if(((seed%100)/100)>(.25+Math.min(.3,(-worst[1]-4)*.06)))return;
  const k=worst[0],strong=-worst[1]>=7;
  satG({[k]:-(strong?2:1)});
  logm('Mobilitazione: '+GNAME[k]+' scendono in piazza contro «'+lawName(l)+'».');
  newsAdd('event',{t:'Mobilitazione contro «'+lawName(l)+'»: '+GNAME[k]+' in piazza',c:'La protesta continua'},1.2);
  if(strong)ch(S.me,-.1);
 }catch(e){}};
