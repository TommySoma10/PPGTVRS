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
console.log('FALLITE',ko)})()`)
