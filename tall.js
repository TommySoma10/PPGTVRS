const part=+process.argv[3],tot=+process.argv[4];
require('./th.js')(process.argv[2],`
const errs=[];let done=0;const ids=CITYIDS.filter((k,i)=>i%${tot}===${part});
for(const id of ids){const c=C[id];const ps=c.parties.filter(p=>!p.np&&p.id!==c.gov.pm).sort((a,b)=>b.seats-a.seats);
 for(const me of [c.gov.pm,ps[0]&&ps[0].id]){ if(!me)continue;
 try{newGame(id,me,'now');S.cap=6;let el=0;
  for(let q=0;q<12&&S.screen!=='over';q++){
   if(S.screen==='gov'&&S.gov.pm===S.me){const l=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)).map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s)[0];if(l){try{openIter(l.l);if(S.modal&&S.modal.kind==='iter')iterVote('now')}catch(e){errs.push(id+me+' law '+e.message)}}}
   if(q<2)for(const t of ['pan','leg','par','ele']){S.tab=t;try{const h=renderGov();if(/NaN|undefined/.test(h))errs.push(id+me+' ui '+t+' '+(h.match(/.{30}(NaN|undefined).{30}/)||[''])[0])}catch(e){errs.push(id+me+' render '+t+' '+e.message)}}
   S.modal=null;if(S.queue)S.queue.length=0;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
   let g=0;while(S.screen==='campaign'&&g++<14)act('endweek');
   if(S.screen==='results'){el++;const tt=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tt!==c.seats)errs.push(id+' seats '+tt);act('toform')}
   g=0;while(S.screen==='formation'&&g++<12){act('propose');S.modal=null}}
  done++}catch(e){errs.push(id+me+' '+e.stack.slice(0,250))}}}
console.log('part ${part} done',done,'cities',ids.length,'ERRS',JSON.stringify(errs.slice(0,12)),errs.length);
`);
