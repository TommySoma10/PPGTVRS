// Coalizioni: tipo di governi formati dopo le elezioni, per Paese. Uso: node tco.js index.html [partite per Paese]
const N=+process.argv[3]||6;
require('./th.js')(process.argv[2],`
const ids=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city);const res={};let cur=null;
const _fg=formGov;formGov=function(pm,cab,sup,off){if(cur){const sh=S.seats||{};const tot=Object.values(sh).reduce((a,b)=>a+b,0);const maj=Math.floor(tot/2)+1;
  const cs=[pm,...cab].filter(p=>p!=='TEC').reduce((a,p)=>a+(sh[p]||0),0),ss=[pm,...cab,...(sup||[])].filter(p=>p!=='TEC').reduce((a,p)=>a+(sh[p]||0),0);
  cur.g++;if(pm==='TEC'){cur.tec++}else{if(cs>=maj)cur.maj++;else if(ss>=maj)cur.sup++;else cur.min++;if(!cab.length)cur.single++;cur.parties+=1+cab.length}}
 return _fg(pm,cab,sup,off)};
const _lm=logm;logm=function(s){if(cur){if(/Nessuna maggioranza possibile/.test(s))cur.stallo++;if(/governo di minoranza/.test(s))cur.forzato++}return _lm.apply(this,arguments)};
for(const id of ids){const c=C[id];const r=res[id]={g:0,maj:0,sup:0,min:0,tec:0,single:0,parties:0,stallo:0,forzato:0,err:0,games:0};
 const opp=c.parties.filter(p=>!p.np&&p.id!==c.gov.pm).sort((a,b)=>b.seats-a.seats)[0];
 for(let g=0;g<${N};g++){const me=g%2?opp.id:c.gov.pm;
  try{newGame(id,me,'now');S.cap=6;cur=null;let el=0;r.games++;
   for(let q=0;q<80&&S.screen!=='over'&&el<4;q++){
    S.modal=null;if(S.queue)S.queue.length=0;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
    let k=0;while(S.screen==='campaign'&&k++<14){act('endweek');S.modal=null;if(S.queue)S.queue.length=0}
    if(S.screen==='results'){el++;cur=r;act('toform');k=0;
     while(S.screen==='formation'&&k++<12){const F=S.form;if(F.invite){inviteAnswer(true)}else{const co=aiCoalition(S.me,[]);F.roles={};if(co){co.cab.forEach(p=>F.roles[p]='cab');(co.sup||[]).forEach(p=>F.roles[p]='sup');playerPropose();if(S.screen==='formation'&&S.form===F)playerGiveUp()}else playerGiveUp()}S.modal=null}
     cur=null}}
  }catch(e){r.err++;if(r.err<2)console.log('ERR',id,e.message.slice(0,140))}}}
console.log('Paese  gov  magg%  supp%  minor%  tecn  1partito  partiti/gov  stalli  forzati');
for(const id in res){const r=res[id];const n=r.g||1,nt=r.g-r.tec||1;console.log(id.padEnd(5),String(r.g).padStart(3),String(Math.round(r.maj/n*100)).padStart(6),String(Math.round(r.sup/n*100)).padStart(6),String(Math.round(r.min/n*100)).padStart(7),String(r.tec).padStart(5),String(r.single).padStart(8),(r.parties/nt).toFixed(1).padStart(10),String(r.stallo).padStart(7),String(r.forzato).padStart(7),r.err?'ERR'+r.err:'')}
`);
