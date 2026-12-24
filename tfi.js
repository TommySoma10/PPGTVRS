require('./th.js')(process.argv[2],`
let errs=[];
try{newGame('FI','NK','now')}catch(e){console.log('NEWGAME ERR',e.stack.slice(0,400))}
console.log(S&&S.cid,S&&S.me,S&&S.gov&&S.gov.pm,S&&Object.keys(S.P).join(','),S&&S.seats&&JSON.stringify(S.seats));
if(S&&S.cid==='FI'){
 for(const me of ['NK','PF','SDF']){
  try{newGame('FI',me,'now');S.cap=6;
   for(let q=0;q<24&&S.screen!=='over';q++){
    if(S.screen==='gov'){const c=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&!(S.pipe||[]).some(x=>x.id===l.id)).map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s)[0];
     if(c){openIter(c.l);if(S.modal&&S.modal.kind==='iter')iterVote('now')}S.modal=null;
     for(const t of ['pan','eco','bil','leg','cos','ele','par','sta','cal','not','med']){S.tab=t;const h=renderGov?renderGov():'';if(/NaN|undefined/.test(h))errs.push(me+' ui '+t+' q'+q)}}
    S.modal=null;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
    let g=0;while(S.screen==='campaign'&&g++<14)act('endweek');if(S.screen==='results')act('toform');
    {let k=0;while(S.screen==='formation'&&k++<8){act('propose');if(S.modal)act('mclose');if(S.screen==='formation'&&k>4)playerGiveUp()}}}
   console.log(me,'ok screen',S.screen,'t',S.t,'passed',S.passed.length)}catch(e){errs.push(me+' '+e.stack.slice(0,300))}}}
console.log('ERRS',JSON.stringify(errs.slice(0,4)));
`);
