// Rimpasti e crisi lampo in partite simulate. Uso: node tcrisi.js index.html [partite per Paese]
const N=+process.argv[3]||4;
require('./th.js')(process.argv[2],`
let rimp=0,lampo=0,games=0,q=0;const per={};
const _lm=logm;logm=function(s){if(/^Rimpasto di governo/.test(s)){rimp++;per.r=(per.r||0)+1}return _lm.apply(this,arguments)};
const _oe=openEvent;openEvent=function(ev,k){const r=_oe(ev,k);if(ev&&ev.id==='e7lampo')lampo++;return r};
for(const id of ['IT','ES','DE','SE','FR','NL','PT','BE']){const c=C[id];
 for(let g=0;g<${N};g++){const opp=c.parties.filter(p=>!p.np&&p.id!==c.gov.pm).sort((a,b)=>b.seats-a.seats)[0];const me=g%2?opp.id:c.gov.pm;
  try{newGame(id,me,'now');S.cap=6;games++;let el=0;
   for(let t=0;t<70&&S.screen!=='over'&&el<3;t++){q++;S.modal=null;if(S.queue)S.queue.length=0;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
    let k=0;while(S.screen==='campaign'&&k++<14){act('endweek');S.modal=null;if(S.queue)S.queue.length=0}
    if(S.screen==='results'){el++;act('toform');k=0;while(S.screen==='formation'&&k++<12){const F=S.form;if(F.invite)inviteAnswer(true);else{const co=aiCoalition(S.me,[]);F.roles={};if(co){co.cab.forEach(p=>F.roles[p]='cab');(co.sup||[]).forEach(p=>F.roles[p]='sup');playerPropose();if(S.screen==='formation'&&S.form===F)playerGiveUp()}else playerGiveUp()}S.modal=null}}}
  }catch(e){console.log('ERR',id,e.message.slice(0,120))}}}
console.log('partite',games,'trimestri',q,'rimpasti IA',rimp,'(uno ogni',(q/Math.max(1,rimp)).toFixed(0),'trimestri) crisi lampo giocate',lampo);
`);
