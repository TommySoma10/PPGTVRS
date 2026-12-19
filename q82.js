require('./th.js')('palazzo_v65.html',`
const REAL={US1992:{ADA:370,PCN:168},US2000:{ADA:266,PCN:271},US2008:{ADA:365,PCN:173},US2016:{ADA:232,PCN:306},US2020:{ADA:306,PCN:232},US2024:{ADA:226,PCN:312}};
const errs=[];
Object.keys(REAL).forEach(k=>{const c=C[k];const acc={ADA:0,PCN:0};let runs=0,wins={},pvw=0,odd=0;
 ['ADA','PCN'].forEach(me=>{for(let r=0;r<5;r++){try{newGame(k,me,'camp');S.opt={};S.cap=3;S.modal=null;let g=0;while(S.screen==='campaign'&&g++<25){S.modal=null;if(S.queue)S.queue.length=0;act('endweek')}
  if(S.screen!=='results'){errs.push(k+' noresults');continue}
  const d=S.direct;if(!d||!d.ec){errs.push(k+' noec');continue}acc.ADA+=d.ec.ev.ADA||0;acc.PCN+=d.ec.ev.PCN||0;runs++;wins[d.win]=(wins[d.win]||0)+1;if(d.pvWin!==d.win)odd++;
  const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tot!==c.seats)errs.push(k+' house '+tot);const st=Object.values(S.sseats||{}).reduce((a,b)=>a+b,0);if(st!==100)errs.push(k+' senate '+st);
  act('toform');let h=0;while(S.screen==='formation'&&h++<12){act('propose');S.modal=null}
  for(let q=0;q<4&&S.screen!=='over';q++){S.modal=null;if(S.queue)S.queue.length=0;for(const t of ['pan','par','leg','ele','rap']){S.tab=t;const x=renderGov();if(/NaN|undefined/.test(x)&&r==0&&q==0)errs.push(k+' ui '+t)}act('endq')}
 }catch(e){errs.push(k+' '+e.stack.split('\\n').slice(0,3).join('|'))}}});
 console.log(k,'runs',runs,'EV ADA',Math.round(acc.ADA/runs),'/',REAL[k].ADA,'PCN',Math.round(acc.PCN/runs),'/',REAL[k].PCN,'wins',JSON.stringify(wins),'odd',odd)});
console.log('ERRS',JSON.stringify(errs.slice(0,10)),errs.length);
`);
