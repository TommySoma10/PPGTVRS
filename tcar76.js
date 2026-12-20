require('./th.js')(process.argv[2],`
const errs=[];let opened={},tot=0,nch=0;
for(const [cc,pid,city] of [['IT','PDP','MIL'],['DE','SDA','BER'],['FR','PSD','PAR'],['UK','LAB','LON'],['ES','PSE','BCN'],['US','ADA','NYC']]){
 for(let g=0;g<4;g++){try{
  SETUP.cid=cc;SETUP.pid=C[cc].parties.some(p=>p.id===pid)?pid:C[cc].parties.filter(p=>!p.np)[0].id;SETUP.car=city;SETUP.mode='car';
  newGame(cc,SETUP.pid,'car');S.opt={};
  for(let q=0;q<40&&S.screen!=='over';q++){
   S.modal=null;S.queue.length=0;S.cap=5;
   if(S.car.phase==='loc'&&!S.car.pri)['inc','soc','circ','moz','cena'].forEach(k=>carAct(k));
   act('endq');
   for(let z=0;z<5;z++){const m=S.modal;if(!m)break;
    if(m.kind==='event'&&m.ek==='k'){opened[m.id]=(opened[m.id]||0)+1;tot++;const ev=evById(m.id);const i=Math.floor(RNG()*ev.ch.length);eventChoose(i);nch++;
      const h=renderGov();if(/NaN|undefined/.test(h))errs.push(m.id+' ui');if(!m.res||/undefined|NaN/.test(m.res))errs.push(m.id+' res '+m.res);S.modal=null}
    else if(m.kind==='carm'&&m.k==='win'){carAct('go:cand')}else S.modal=null}
   let k=0;while(S.screen==='campaign'&&k++<14)act('endweek');
   if(S.screen==='results')act('toform');
   k=0;while(S.screen==='formation'&&k++<12){act('propose');S.modal=null}
   if(!(S.car.rep>=0)||!(S.car.ally>=0)||!(S.car.base>=0))errs.push('NaN car');
  }}catch(e){errs.push(cc+' '+e.stack.slice(0,300))}}}
console.log('V76',window.V76_CAREV,'episodi giocati',tot,'scelte',nch,'distinti',Object.keys(opened).length,'ERRS',JSON.stringify(errs.slice(0,8)));
`);
