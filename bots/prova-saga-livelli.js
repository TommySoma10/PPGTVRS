/* Guardia della storia lunga: rancori che sbiadiscono, zoccolo dei piccoli, conteggio dei seggi dopo una fusione con una minoranza, tre legislature per livello.
   node bots/prova-saga-livelli.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`(function(){let ko=0;const ok=(t,c,x)=>{if(!c)ko++;console.log((c?'ok ':'NO ')+t+' · '+x)};
const D=['arc','easy','norm','hard'];let sd=5;RNG=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
const via=(p,d,saga)=>{Object.assign(SETUP,{cid:'IT1948',pid:p,mode:'now',diff:d,saga:saga?'IT':null});act('start');S.wkmode='q';S.diff=d;let g=0;while(!/^(gov|ai)$/.test(S.screen)&&g++<60){S.modal=null;S.queue=[];if(S.screen==='campaign')endWeek();else if(S.screen==='results')startFormation();else act('giveup')}S.modal=null;S.queue=[]};
const passa=n=>{for(let i=0;i<n;i++){if(S.screen==='campaign'||S.over)return;S.elecT=Math.max(S.elecT,S.t+3);S.modal=null;S.queue=[];endQuarter();S.modal=null;S.queue=[]}};
/* memoria */
const m={};D.forEach(d=>{let t=0;for(let i=0;i<3;i++){via('US',d,1);S.rel.FL=-300;passa(8);t+=S.rel.FL}m[d]=t/3});ok('i rancori sbiadiscono, più in fretta ai livelli facili',D.every(d=>m[d]>-60)&&m.arc>m.hard,D.map(d=>d+' '+Math.round(m[d])).join(', '));
via('US','norm',0);S.rel.FL=-300;passa(8);ok('nella partita normale nulla cambia',S.rel.FL<-150,Math.round(S.rel.FL));
/* zoccolo */
const z={};D.forEach(d=>{let t=0;for(let i=0;i<4;i++){via('PRI',d,1);S.lastRes={nat:{PRI:.04},t:S.t};S.P.PRI.base-=1.2;passa(16);t+=SAGA171.quota('PRI')}z[d]=t/4});ok('un partito piccolo non evapora',z.arc>z.hard&&z.arc>.02,D.map(d=>d+' '+(z[d]*100).toFixed(1)+'%').join(', '));
/* fusione con una minoranza linguistica */
for(const c of ['IT','IT2018','IT1948']){newGame(c,C[c].parties[0].id,'now');const p=S.plist.find(p=>S.P[p].minority)||S.plist.find(p=>!S.P[p].np&&p!==S.me);S.P[p].minority=true;delete S.P[p].only;let e='';try{const sh=computeShares();qualify(sh.nat,sh.reg,ELAWS[S.elaw])}catch(x){e=x.message}ok('seggi dopo la fusione con una minoranza, '+c,!e,e||'conteggio riuscito')}
/* stanchezza del potere: chi governa a lungo scende, ma non sotto il venti per cento; il ricambio di leader e l'opposizione la fanno passare */
const st={};D.forEach(d=>{via('UCD',d,1);S.gov.pm='UCD';const o=STANCA171[d],q0=SAGA171.quota('UCD');S.saga.pot={UCD:10};const w0=(S.screen='formation',willing('PRI','UCD')),z=S.saga.pot;S.saga.pot={};const w1=willing('PRI','UCD');S.saga.pot=z;S.screen='gov';const n0=S.P.UCD.base;for(let i=0;i<12;i++)SAGA171.stanca();const giu=n0-S.P.UCD.base;const p1=S.saga.pot.UCD;S.gov.pm='FL';for(let i=0;i<8;i++)SAGA171.stanca();st[d]={giu,all:w1-w0,p1,p2:S.saga.pot.UCD||0,q:SAGA171.quota('UCD')};S.gov.pm='UCD'});
ok('il potere stanca: niente in Arcade, sempre di più salendo',st.arc.giu===0&&st.easy.giu>0&&st.norm.giu>st.easy.giu&&st.hard.giu>=st.easy.giu,D.map(d=>d+' '+st[d].giu.toFixed(2)).join(', '));
ok('gli alleati si raffreddano',st.arc.all<=0&&st.norm.all>0,D.map(d=>d+' '+Math.round(st[d].all)).join(', '));
ok('all’opposizione passa',D.every(d=>st[d].p2<=st[d].p1-3.9),D.map(d=>d+' '+st[d].p1+'→'+st[d].p2).join(', '));
via('UCD','norm',1);S.gov.pm='UCD';S.saga.pot={UCD:16};for(let i=0;i<400;i++)SAGA171.stanca();ok('non si scende nel nulla',SAGA171.quota('UCD')>.17,(SAGA171.quota('UCD')*100).toFixed(1)+'%');
S.screen='gov';S.tab='pan';S.saga.pot={UCD:12};ok('si legge nel Quadro',/Stanchezza del potere/.test(renderGov()),'scheda');
/* un partito medio: chi vince prova prima senza di lui (Normale e Difficile), ma se i numeri non bastano lo chiama lo stesso */
/* si fissano i seggi di Camera e Senato: se al Senato mancano i voti quel governo non può nascere, ed è giusto, ma qui si guarda solo chi viene chiamato */
const con=(d,r,S0)=>{via('UQ',d,1);Object.keys(S.seats).forEach(p=>S.seats[p]=S0[p]||0);chambersList().forEach(c=>{if(c.k==='C')return;const n=Object.values(S0).reduce((x,y)=>x+y,0);Object.keys(c.seats).forEach(p=>c.seats[p]=Math.round((S0[p]||0)*c.tot/n))});S.cs155=.12;S.lastRes={t:S.t,nat:{}};S.saga.fuo={e:S.t,r};const x=aiCoalition('UCD',[]);return x?(/"UQ"/.test(JSON.stringify(x))?'dentro':'fuori'):'nessuno'};
const MIN={UCD:230,UQ:80,US:70,FL:194},SOLI={UCD:230,UQ:80,FL:264};
/* v181: anche in Facile può succedere, ma più di rado. Con un sorteggio sempre più alto restano fuori sempre meno livelli */
{const R=r=>D.map(d=>con(d,r,MIN)).join(', '),F=[0,.24,.26,.39,.41,.59,.61].map(R),V=['dentro, fuori, fuori, fuori','dentro, fuori, fuori, fuori','dentro, dentro, fuori, fuori','dentro, dentro, fuori, fuori','dentro, dentro, dentro, fuori','dentro, dentro, dentro, fuori','dentro, dentro, dentro, dentro'],N=con('hard',0,SOLI),K2=con('hard',.999,SOLI);ok('un partito medio può restare fuori: mai in Arcade, 1 volta su 4 in Facile, 40% in Normale, 60% in Difficile',F.every((x,i)=>x===V[i]),F.join(' | '));ok('se i numeri non bastano lo chiamano',N==='dentro'&&K2==='dentro',N+' / '+K2)}
/* Svizzera (v173): il collegio lo guida il primo per seggi, da Normale in su; negli scenari singoli come prima */
{const G=(d,saga)=>{SETUP.diff=d;if(saga){act('saga171','CH');SETUP.pid='UDC';act('start')}else newGame('CH1947','UDC','now');S.diff=d;S.modal=null;S.queue=[];['PSS','PLR','CEN','UDC','AdI'].forEach((p,i)=>S.seats[p]=[56,47,43,22,7][i]);startFormation();return S.gov.pm+(S.gov.pm==='UDC'||S.gov.cab.includes('UDC')?' dentro':' fuori')};
 const A=['arc','easy','norm','hard'].map(d=>G(d,1)),B=G('hard',0);ok('Svizzera: chi guida',A[0]==='UDC dentro'&&A[1]==='UDC dentro'&&A[2]==='PSS dentro'&&A[3]==='PSS dentro'&&B==='UDC dentro',A.join(', ')+' · scenario singolo '+B)}
console.log('FALLITE',ko)})()`)
