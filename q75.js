require('./th.js')('palazzo_v65.html',`
const REAL={FR2002:{RR:355,PSD:140,UDF:29,PCF:21,VER:3},FR2007:{RR:313,PSD:186,MDC:3,PCF:15,VER:4},FR2012:{PSD:280,RR:194,FN:2,FRB:10,MDC:2,VER:17},FR2017:{REN:308,LRU:112,PSD:30,FRB:17,RP:8,MDC:42},FR2022:{REN:245,FRB:131,RP:89,LRU:61,PSD:28,VU:23}};
const PRES={FR2002:'RR',FR2007:'RR',FR2012:'PSD',FR2017:'REN',FR2022:'REN'};
const errs=[];
Object.keys(REAL).forEach(k=>{const c=C[k];const acc={};let pw={},pv={},runs=0;const me=c.parties.filter(p=>!p.fixed&&!p.np).sort((a,b)=>b.seats-a.seats)[0].id;
 for(let r=0;r<12;r++){try{newGame(k,me,'camp');S.opt={};S.cap=3;S.modal=null;let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;if(S.queue)S.queue.length=0;act('endweek')}
  if(S.screen!=='results'){errs.push(k+' no results '+S.screen);continue}
  const w=S.semi&&S.semi.party;pw[w]=(pw[w]||0)+1;const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tot!==c.seats)errs.push(k+' seats '+tot);
  Object.entries(S.seats).forEach(([p,v])=>acc[p]=(acc[p]||0)+v);
  const pr=S.preRes;if(pr){const o=Object.keys(pr.r1).sort((a,b)=>pr.r1[b]-pr.r1[a]).slice(0,3).map(p=>p+Math.round(pr.r1[p]*100)).join(' ');pv[o]=1}
  runs++;
  act('toform');let h=0;while(S.screen==='formation'&&h++<12){act('propose');S.modal=null}
  for(let q=0;q<3&&S.screen!=='over';q++){S.modal=null;if(S.queue)S.queue.length=0;for(const t of ['pan','par','leg','ele','rap']){S.tab=t;try{const x=renderGov();if(/NaN|undefined/.test(x)&&r==0&&q==0)errs.push(k+' ui '+t)}catch(e){errs.push(k+' render '+t+' '+e.message)}}act('endq')}
 }catch(e){errs.push(k+' '+e.stack.split('\\n').slice(0,3).join('|'))}}
 const R=REAL[k];let line=[];Object.keys(R).forEach(p=>line.push(p+' '+Math.round((acc[p]||0)/Math.max(1,runs))+'/'+R[p]));
 console.log(k,'pres',JSON.stringify(pw),'real',PRES[k],'|',line.join(' '));console.log('  1st rd e.g.',Object.keys(pv).slice(0,2).join(' ; '))});
console.log('ERRS',JSON.stringify(errs.slice(0,12)),errs.length);
`);
