// Eventi: dimensione dei pool e ripetizioni nelle prime 3 legislature. Uso: node tev.js index.html [partite per Paese]
const N=+process.argv[3]||3;
require('./th.js')(process.argv[2],`
const out={pools:{G:GEV.length,C:CEV.length,O:OEV.length,EU:EUEV.length}};
let games=0,rep=0,tot=0,legs3=0;const per={};
const _oe=openEvent;let log=null;openEvent=function(ev,k){const r=_oe(ev,k);if(log)log.push({id:(S.modal&&S.modal.kind==='event'?S.modal.id:ev.id),leg:S.__leg||0,k});return r};
const ids=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city);
for(const id of ids){const c=C[id];const opp=c.parties.filter(p=>!p.np&&p.id!==c.gov.pm).sort((a,b)=>b.seats-a.seats)[0];
 for(let g=0;g<${N};g++){const me=g%2?(opp?opp.id:c.gov.pm):c.gov.pm;try{newGame(id,me,'now');log=[];S.__leg=0;S.cap=6;
  for(let q=0;q<60&&S.screen!=='over'&&S.__leg<3;q++){
   S.modal=null;if(S.queue)S.queue.length=0;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
   let k=0;while(S.screen==='campaign'&&k++<14){act('endweek');S.modal=null;if(S.queue)S.queue.length=0}
   if(S.screen==='results'){S.__leg++;act('toform')}
   k=0;while(S.screen==='formation'&&k++<12){act('propose');S.modal=null}}
  const seen={};let r=0;for(const e of log){if(seen[e.id]){r++;(global.RID=global.RID||{})[e.id+'/'+e.k]=(global.RID[e.id+'/'+e.k]||0)+1}seen[e.id]=1}
  games++;rep+=r;tot+=log.length;if(S.__leg>=3)legs3++;per[id]=(per[id]||0)+r}catch(e){console.log('ERR',id,e.message.slice(0,120))}}}
console.log(JSON.stringify(out),'partite',games,'con3leg',legs3,'eventi',tot,'ripetuti',rep,'media/partita',(tot/games).toFixed(1));
console.log('ID ripetuti',JSON.stringify(global.RID||{}));console.log('rip per Paese',JSON.stringify(per));
`);
