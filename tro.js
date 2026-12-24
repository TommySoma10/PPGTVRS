/* Romania: riparto, soglia alternativa, 19 seggi delle minoranze, premier senza tessera, referendum col quorum, partite intere con cinque partiti */
require('./th.js')(process.argv[2],`
const errs=[],bad=(c,t)=>{if(!c)errs.push(t)};
newGame('RO','RPS','now');bad(!isMonarchy(),'repubblica');bad(isEU()&&!isEuro(),'nella UE, senza euro');bad(S.elecT===11,'voto autunno 2028');bad(E().def>5,'deficit '+E().def);bad(S.passed.length>=38,'leggi '+S.passed.length);bad(/romeni/.test(bondName()),'titoli');bad(PMN()==='Lucian Nicorescu','premier senza tessera '+PMN());bad(lab('RMI')==='Minoranze','etichetta '+lab('RMI'));bad(S.seats.RMI===19&&S.gov.sup.includes('RMI'),'minoranze');
{const real={RPS:21.96,RAU:18.01,RPN:13.20,RUS:12.40,RSO:7.36,RPO:6.46,RUD:6.33,ALT:14.28},seat={RPS:86,RAU:63,RPN:49,RUS:40,RSO:28,RPO:24,RUD:22,RMI:19};const sh=computeShares(),reg={};CO().regions.forEach(r=>{if(r.fixed)return;const o={};let t=0;Object.keys(sh.reg[r.id]).forEach(p=>{o[p]=(sh.reg[r.id][p]||0)*(real[p]||0)/((sh.nat[p]||1e-9)*100);t+=o[p]});Object.keys(o).forEach(p=>o[p]/=t);reg[r.id]=o});
 const a={};for(let i=0;i<300;i++){const x=RO158.ro({reg});let t=0;Object.keys(x).forEach(p=>{a[p]=(a[p]||0)+x[p]/300;t+=x[p]});if(t!==331)errs.push('totale '+t)}let d=0;Object.keys(seat).forEach(p=>{d+=Math.abs(a[p]-seat[p]);bad(Math.abs(a[p]-seat[p])<=12,'seggi '+p+' '+a[p].toFixed(1)+' invece di '+seat[p])});console.log('voto 2024: scarto totale',d.toFixed(1),'seggi su 331')}
/* le minoranze contano nella fiducia: 147 seggi più 19 bastano, 146 no */
[[147,true],[146,false]].forEach(([n,w])=>{newGame('RO','RPN','now');Object.keys(S.seats).forEach(p=>S.seats[p]=0);Object.assign(S.seats,{RAU:n,RMI:19,RPN:60,RUS:331-79-n});bad(confidence('RAU',[],[]).pass===w,'fiducia con '+n+' seggi');bad(!!aiCoalition('RAU',null)===w,'governo con '+n+' seggi')});
newGame('RO','RPS','now');
/* sotto il 5% gli ungheresi entrano con il 20% in quattro circoscrizioni; un altro partito con gli stessi voti no */
{const sh=computeShares(),x=RO158.ro(sh);bad(sh.nat.RUD<.05&&x.RUD>8,'soglia alternativa: '+x.RUD);bad(!x.RSO&&!x.RPO,'sotto il 5% fuori: '+x.RSO+' '+x.RPO);bad(x.RMI===19,'19 seggi fissi')}
LAWS.filter(l=>/^ro_/.test(l.id)).forEach(l=>bad((emItems(l.id)||[]).length>=4,'emendamenti '+l.id));bad(LAWS.filter(l=>/^ro_/.test(l.id)).length===8,'otto leggi');
{S.modal=null;act('askSnap');bad(S.modal&&/non si scioglie/.test(S.modal.t),'nessuno scioglimento a richiesta');bad(S.screen!=='campaign','niente campagna')}
{const f=n=>{newGame('RO','RPS','now');const id=cReforms()[0];S.cap=9;PIDS().forEach(p=>S.seats[p]=0);S.seats.RPS=n;S.seats.RAU=331-n;costitStep(id);act('voto136','y');const v=S.modal&&S.modal.vt;return v&&v.ch[0].need===221?[v.pass,(S.costit[id]||{}).stage]:'x '+(S.modal&&S.modal.note)};const a=f(331),b=f(120);bad(a[0]===true&&a[1]==='ref','costituzione: '+a);console.log('riforma con 331 deputati:',a,'· con 120:',b);
 let ok=0,nul=0;for(let i=0;i<200;i++){newGame('RO','RPS','now');const id=cReforms()[0];S.costit[id]={stage:'ref',t:S.t};S.modal=null;S.queue=[];runConfRef(id,S.costit[id]);const m=S.modal||S.queue[0];if(!m||m.kind!=='cant133'){errs.push('referendum '+(m&&m.kind));break}if(i<3)renderModal();if(m.turn<.3){nul++;if(m.pass)errs.push('nullo ma approvato')}if(m.pass)ok++}console.log('referendum: approvati',ok,'nulli',nul,'su 200')}
let early=0,votes=0,falls=0;for(const me of ['RPS','RAU','RPN','RUS','RUD'])for(let r=0;r<2;r++){try{newGame('RO',me,'now');for(let q=0;q<34&&S.screen!=='over';q++){S.modal=null;S.queue=[];
  if(S.gov&&S.screen!=='formation'&&S.screen!=='campaign'){for(const t of ['pan','eco','bil','leg','rap','par','ele','cos','aula','est']){S.tab=t;const h=renderGov();if(/NaN|undefined/.test(h))errs.push(me+' '+t)}
   if(S.gov.pm===S.me){const p=S.gov.sup[0]||S.gov.cab[0];if(q%9===5&&p){falls++;partnerLeaves(p);if(S.modal&&S.modal.kind==='crisis'){renderModal();act('crisis',S.modal.ok?'keep':'new')}}}}
  let g=0;if(S.screen==='campaign'){votes++;if(Math.floor(S.t)%16!==11)early++}while(S.screen==='campaign'&&g++<16){S.modal=null;act('endweek')}if(S.screen==='results')act('toform');
  g=0;while(S.screen==='formation'&&g++<8){act('propose');if(S.modal)act('mclose');if(S.screen==='formation'&&g>4)playerGiveUp()}
  S.modal=null;if(S.screen!=='campaign')act('endq')}}catch(e){errs.push(me+' '+e.stack.slice(0,300))}}
console.log('elezioni',votes,'anticipate',early,'crisi provocate',falls);
console.log('ERRS',JSON.stringify([...new Set(errs)].slice(0,6)));
`);
