require('./th.js')(process.argv[2],`
let errs=[];
try{newGame('US','PCN','now')}catch(e){console.log('NEWGAME ERR',e.stack.slice(0,500))}
console.log(S.cid,S.me,S.gov&&S.gov.pm,JSON.stringify(S.seats),JSON.stringify(S.sseats),'elecT',S.elecT,'t',S.t,JSON.stringify(S.us),S.const&&S.const.head);
for(const me of ['PCN','ADA','LBR']){
 try{newGame('US',me,'now');S.cap=6;let midSeen=0,vet=0,ovr=0,elect=0;
  for(let q=0;q<34&&S.screen!=='over';q++){
   if(S.screen==='gov'){const c=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&!(S.pipe||[]).some(x=>x.id===l.id)).map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s)[0];
    if(c){try{if(S.gov&&S.gov.pm===S.me){openIter(c.l);if(S.modal&&S.modal.kind==='iter')iterVote('now')}else{const vt=voteLaw(c.l,null,{real:true});if(vt.note&&/veto/.test(vt.note))vet++}}catch(e){errs.push(me+' law '+e.stack.slice(0,200))}}
    S.modal=null;
    for(const t of ['pan','eco','bil','leg','cos','ele','par','sta','cal','not','med']){S.tab=t;const h=renderGov?renderGov():'';if(/NaN|undefined/.test(h))errs.push(me+' ui '+t+' q'+q)}}
   S.modal=null;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
   let g=0;while(S.screen==='campaign'&&g++<14)act('endweek');if(S.screen==='results'){elect++;act('toform')}
   if(S.screen==='formation'){errs.push(me+' formation q'+q);break}
   if(S.log&&S.log.some(x=>/metà mandato/.test(x.t||x)))midSeen=1}
  console.log(me,'screen',S.screen,'t',S.t,'pres',S.gov&&S.gov.pm,'House',JSON.stringify(S.seats),'Sen',JSON.stringify(S.sseats),'us',JSON.stringify(S.us),'elect',elect,'mid',midSeen,'vetoNotes',vet,'passed',S.passed.length)}catch(e){errs.push(me+' '+e.stack.slice(0,400))}}
console.log('ERRS',JSON.stringify(errs.slice(0,6)));
`);
