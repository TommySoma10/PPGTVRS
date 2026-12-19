require('./th.js')(process.argv[2],`
const errs=[];const cases=[['IT','PDP','MIL'],['DE','SDA','BER'],['FR','PSD','PAR'],['ES','PSE','BCN'],['UK','LAB','LON'],['US','ADA','NYC'],['JP','LDP','TYO'],['CA','NDP','YUL'],['IE','FF','DUB'],['PL','PO',null],['SE','S','STO'],['GR','ND','ATH'],['BE','PS','BRU'],['AT','SDA',null],['NL','GLA','AMS'],['PT','PS','LIS']];
for(const [cc,pid,city] of cases){try{
 if(!C[cc]){errs.push('no '+cc);continue}
 const pp=C[cc].parties.some(p=>p.id===pid)?pid:C[cc].parties.filter(p=>!p.np)[0].id;
 SETUP.cid=cc;SETUP.pid=pp;SETUP.car=city;SETUP.mode='car';
 newGame(cc,pp,'car');S.opt={};S.cap=5;
 if(!S.car){errs.push(cc+' no car');continue}
 let won=0,lost=0,tr=0;const hist=[];
 for(let q=0;q<30&&S.screen!=='over';q++){
  S.modal=null;if(S.queue)S.queue.length=0;
  if(S.car.phase==='loc'){S.cap=5;
   if(S.car.pri){['p_tour','p_tv','p_acc'].forEach(k=>carAct(k))}else{['inc','soc','circ','moz','cena'].forEach(k=>carAct(k))}
   if(S.car.rep>=55&&S.car.phase==='loc')carAct('pri')}
  else{S.cap=5;['prog:lav','prog:gio','cand:civ'].forEach(k=>carAct(k))}
  const tabs=['par'];for(const t of tabs){S.tab=t;const h=renderGov?renderGov():'';if(/NaN|undefined/.test(h))errs.push(cc+' ui '+t+' ph '+S.car.phase+' '+(h.match(/.{40}(NaN|undefined).{40}/)||[''])[0])}
  S.modal=null;if(S.queue)S.queue.length=0;
  try{act('endq')}catch(e){errs.push(cc+' endq '+e.stack.slice(0,200));break}
  // gestisci modali di carriera
  for(let z=0;z<4;z++){const m=S.modal;if(!m)break;if(m.kind==='carm'&&m.k==='win'){carAct('go:'+(q%2?'cand':'seg'));tr++;hist.push('NAZ@'+q)}else if(m.kind==='carm'&&m.k==='offer'){carAct('pri');}else S.modal=null}
  let g=0;while(S.screen==='campaign'&&g++<14)act('endweek');
  if(S.screen==='results')act('toform');
  g=0;while(S.screen==='formation'&&g++<12){act('propose');S.modal=null}
  S.modal=null;
 }
 console.log(cc,C[S.cid].name,'phase',S.car&&S.car.phase,'role',S.car&&S.car.role,'rep',S.car&&Math.round(S.car.rep),'t',S.t,'screen',S.screen,'seg',!!(S.seg&&S.seg.on),hist.join(','),'cid',S.cid)
}catch(e){errs.push(cc+' '+e.stack.slice(0,400))}}
console.log('CAR ERRS',JSON.stringify(errs.slice(0,12)));
`);
