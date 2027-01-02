/* Parole di un altro Paese (v145): gioca in ogni Paese, legge schermate e finestre e segnala le istituzioni sbagliate.
   Uso: node bots/prova-parole.js [CS=DE,ES,…] [Q=trimestri] [TUTTO=1 mostra le frasi] */
const {chromium}=require('playwright');const path=require('path');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):(process.env[k]||d)};
/* parola → Paesi in cui è giusta */
const R=[['Quirinale|Palazzo Chigi|Montecitorio|Palazzo Madama|\\bConsulta\\b|\\bCsm\\b|\\bCSM\\b|\\bINPS\\b|\\bInps\\b|\\bISTAT\\b|\\bIstat\\b|\\bIrpef\\b|\\bIRPEF\\b|\\bCgil\\b|\\bCGIL\\b|Confindustria|[Cc]arabinier\\w+|\\bMezzogiorno\\b|legge 194|\\bCnel\\b|\\bPnrr\\b|\\bPNRR\\b|\\bLep\\b',['IT']],
 ['Assembleia',['PT']],['Bundestag|Bundesrat|Länder|Cancellier\\w+',['DE','AT']],['Congreso|Senado|Cortes\\b',['ES']],['Assemblée|Eliseo|Matignon',['FR']],['\\bLord\\b|Westminster|Parliament Act|Downing',['UK']],['\\bVouli\\b',['GR']],['\\bSejm\\b',['PL']],['Tweede|Eerste',['NL']],['Riksdag',['SE']],['Folketing',['DK']],['Eduskunta',['FI']],['Storting',['NO']],['Dáil|Seanad|Taoiseach',['IE']],
 ['Camera e Senato|Camera e del Senato|due Camere|entrambe le Camere',['IT','US']],['Presidente della Repubblica',['AL','IT','DE','GR','PT','FR','PL','AT','IE','FI','CZ','RO','IS','MT']],['\\bIl Re\\b|\\bil Re\\b|\\bdel Re\\b|\\bal Re\\b',['AU','NZ','ES','UK','NL','BE','SE','DK','NO','CA']],['Bruxelles|Commissione europea|Unione europea|procedura d’infrazione|fondi europei|\\bBCE\\b|\\bBce\\b',['AL','SM','DE','ES','FR','GR','PT','NL','PL','SE','AT','BE','IE','DK','FI','CZ','RO','NO','UK','CH','IT','LU','IS','AD','MT']],['\\beuro\\b',['SM','IT','DE','ES','FR','GR','PT','NL','AT','BE','IE','FI','LU','AD','MT']]];
(async()=>{const b=await chromium.launch();const cs=arg('CS','DE,ES,FR,UK,GR,PT,NL,PL,SE,AT,BE,IE,DK,FI,NO,CZ,CA,JP,US,CH,LU,IS,AD,MT,AU,NZ,AL,SM').split(','),Q=+arg('Q','14');
const run=async L=>{const p=await b.newPage({viewport:{width:390,height:844}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));const o={hit:{},n:0,win:0};
 for(const c of L)for(const g of [1,0]){const r=await p.evaluate(({c,g,Q,R})=>{const o={hit:{},n:0,win:0};const RX=R.filter(x=>!x[1].includes(c)).map(x=>new RegExp(x[0]));
  const see=(w,tx)=>{tx.split(/\n+|(?<=[.!?])\s/).forEach(s=>RX.forEach(rx=>{const m=s.match(rx);if(m){const k=m[0];(o.hit[k]=o.hit[k]||{})[w+' ¦ '+s.trim().slice(0,170)]=c}}))};
  const inn=[C[c].gov.pm,...C[c].gov.cab,...(C[c].gov.sup||[])];const q=C[c].parties.filter(p=>!p.np&&!p.fixed&&!inn.includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0]||C[c].parties[1];
  SETUP.cid=c;SETUP.pid=g?C[c].gov.pm:q.id;SETUP.mode='now';act('start');S.tut=null;
  const wins=()=>{let n=0;while((S.modal||(S.queue&&S.queue.length))&&n++<30){if(!S.modal){S.modal=S.queue.shift();render();if(!S.modal)continue}const k=S.modal.kind,m=S.modal;const el=document.querySelector('.modal');if(el){see('finestra '+k,el.innerText);o.win++;const B=[...el.querySelectorAll('button:not([disabled])')].filter(x=>!/^(home|menu)$/.test(x.dataset.a||''));if(B.length&&n<20)B[Math.floor(Math.random()*B.length)].click();else S.modal=null}else S.modal=null;if(S.modal===m&&n>12)S.modal=null}S.modal=null;render()};
  wins();
  for(let i=0;i<Q&&!S.over;i++){if(i%4===0||i===1){const tabs=[...new Set([...document.querySelectorAll('[data-a=tab]')].map(x=>x.dataset.v))];tabs.forEach(t=>{S.tab=t;render();const a=document.getElementById('app');a.querySelectorAll('details').forEach(d=>d.open=true);see(t,a.innerText);o.n++})}
   if(S.cap>0&&i%2===0){const cand=[...document.querySelectorAll('#app button[data-a=propose]:not([disabled]),#app button[data-a=creform]:not([disabled]),#app button[data-a=oact]:not([disabled])')];if(cand.length){cand[Math.floor(Math.random()*cand.length)].click();wins()}}
   S.form=null;endQuarter();render();wins();if(S.camp){let h=0;while(S.camp&&h++<14){see('campagna',document.getElementById('app').innerText);endWeek();render();wins()}}
   if(S.form||!S.gov){if(S.form)see('formazione',document.getElementById('app').innerText);S.form=null;if(!S.gov){const t=[...S.plist].sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];formGov(t,[],[])}S.screen=S.gov.pm===S.me?'gov':'ai';render();wins()}}
  S.log.forEach(x=>see('cronaca',window.MON135?MON135.part(x.s):x.s));return o},{c,g,Q,R});
  o.n+=r.n;o.win+=r.win;for(const k in r.hit){o.hit[k]=o.hit[k]||{};for(const s in r.hit[k])(o.hit[k][s]=o.hit[k][s]||new Set()).add(r.hit[k][s])}}
 return {o,er}};
const N=4,P=await Promise.all([...Array(N)].map((_,i)=>run(cs.filter((_,j)=>j%N===i))));await b.close();
const H={};let n=0,w=0;P.forEach(x=>{n+=x.o.n;w+=x.o.win;for(const k in x.o.hit){H[k]=H[k]||{};for(const s in x.o.hit[k])(H[k][s]=H[k][s]||[]).push(...x.o.hit[k][s])}});
let bad=0;for(const k of Object.keys(H).sort()){const S=Object.keys(H[k]);bad+=S.length;if(arg('TUTTO','1')==='1'){console.log('## '+k+' — '+S.length+' frasi');S.slice(0,+arg('MAX','8')).forEach(s=>console.log('   ['+[...new Set(H[k][s])].join(',')+'] '+s))}}
const er=P.flatMap(x=>x.er);console.log((bad?'NO  ':'OK  ')+'parole di un altro Paese · '+bad+' frasi in '+n+' schermate e '+w+' finestre');console.log((er.length?'NO  ':'OK  ')+'nessun errore · '+er.slice(0,3).join(' | '));console.log('FALLITE '+((bad?1:0)+(er.length?1:0)))})();
