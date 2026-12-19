require('./th.js')(process.argv[2],`
let errs=[];
for(const k of ['IT','FR','UK','DE']){newGame(k,C[k].gov.pm,'now');S.cap=9;
 for(const e of GEV53){try{S.rng=undefined;e.ch.forEach((c,i)=>{const s0=JSON.stringify(S.sat);const r=c[1]();if(typeof r!=='string')errs.push('ev ret '+e.id);if(/NaN/.test(JSON.stringify(S.sat)+JSON.stringify(E())))errs.push('NaN '+e.id+i)});e.tx();}catch(x){errs.push(k+' '+e.id+' '+x.message)}}
 for(let q=0;q<14&&S.screen!=='over';q++){
  try{const c=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&!(S.pipe||[]).some(x=>x.id===l.id)).map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s)[0];
   openIter(c.l);if(S.modal&&S.modal.kind==='iter')iterVote(q%4===0?'dec':'now');S.modal=null;
   (S.pipe||[]).forEach(it=>{if(it.stage==='comm'&&it.ready)act('pipeok',it.id);if(it.stage==='rinvio')act('pipeq',it.id+':mod')});
   for(const t of ['sta','cal','leg','pan','cos']){S.tab=t;const h=render2();if(/NaN|undefined/.test(h))errs.push(k+' ui '+t+' q'+q)}
   S.modal=null;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
   let g=0;while(S.screen==='campaign'&&g++<14)act('endweek');if(S.screen==='results'||S.screen==='formation')break;
  }catch(e){errs.push(k+' q'+q+' '+e.stack.slice(0,250));break}}
 console.log(k,JSON.stringify(S.itst));
}
// costituzione
newGame('IT','PM'in C.IT?'PM':C.IT.gov.pm,'now');
const ids=['refvinc','acquapub','digvot','animali','pareggiob','bicamerino','sfiducia','premier','regionistat','proced','carcere','pm','secolarita','radicicrist','lavorodir','ambientemin','privacy','difesa','naz','mandatocap'];
console.log('ERRS',JSON.stringify(errs.slice(0,8)));
`.replace('render2()','(S.screen==="gov"?renderGov():renderAI())'));
