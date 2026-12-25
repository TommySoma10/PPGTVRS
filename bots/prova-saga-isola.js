/* Dopo una storia lunga gli scenari e la partita di oggi devono restare identici. Uso: node bots/prova-saga-isola.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`(function(){
const SC=['IT1948','IT1994','IT2013','IT','ES1977','ES2011','ES','PT1976','PT2015','PT','GR1974','GR2015','GR'];
const foto=()=>{const o={};Object.keys(C).filter(k=>/^(IT|ES|PT|GR)/.test(k)&&!C[k].city).forEach(k=>{const c=C[k];o[k]=JSON.stringify([c.seats,c.sseats,c.senate,c.name,c.gdp,c.econ,c.regions,c.parties,c.parl,c.gov,c.ref])});return o};
const via=(c,saga)=>{let s=9;RNG=()=>{s=(s*1103515245+12345)%2147483648;return s/2147483648};Object.assign(SETUP,{cid:c,pid:C[c].parties[0].id,mode:'camp',diff:'norm',saga:saga||null});act('start');S.wkmode='q'};
const gira=n=>{let g=0;const t=S.t;while(S.t<t+n&&g++<900){if(S.modal){const m=S.modal;if(m.kind==='event'&&m.res==null)eventChoose(0);act('mclose');if(S.modal===m){S.modal=null;if(S.queue.length)popModal()}continue}if(S.screen==='campaign')act('endweek');else if(S.screen==='results')startFormation();else if(S.screen==='formation')act('giveup');else if(S.screen==='over')break;else endQuarter()}};
const a=foto(),imp=c=>{via(c);render();gira(6);return JSON.stringify([S.seats,S.P,S.econ,S.gov,computeShares().nat])};const S1={};SC.forEach(c=>S1[c]=imp(c));
for(const c of Object.keys(SAGA171.DATI)){via(SAGA171.DATI[c].cap[0][0],c);gira(130);console.log('saga arrivata a',2026+S.t/4,S.cid);act('home');act('menu')}
act('home');act('menu');const S2={};let k=0;SC.forEach(c=>{const x=imp(c);if(x!==S1[c]){k++;let i=0;while(x[i]===S1[c][i])i++;console.log('DIVERSO',c,S1[c].slice(i-60,i+60),'||',x.slice(i-60,i+60))}});
const b=foto();Object.keys(a).forEach(c=>{if(a[c]!==b[c]){k++;let i=0;while(a[c][i]===b[c][i])i++;console.log('DATI CAMBIATI',c,a[c].slice(i-50,i+50),'||',b[c].slice(i-50,i+50))}});console.log('isolamento FALLITE',k)})()`)
