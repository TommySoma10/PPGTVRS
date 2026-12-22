// Carriera, segretario, sfida storica: partite cliccando i pulsanti veri nel browser. Uso: node bots/prova-pulsanti.js
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const run=async(n,set)=>{const p=await b.newPage({viewport:{width:390,height:844}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+require('path').join(__dirname,'..','index.html'));
 const r=await p.evaluate(({set})=>{let s=7;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296};eval(set);S.tut=null;const seen={},bad=[];let n=0,last='',stuck=0;const t0=Date.now();
  while(n++<900&&Date.now()-t0<45000&&S&&S.screen!=='over'){const m=S.modal?S.modal.kind:null;const k=S.screen+(m?'/'+m:'');seen[k]=(seen[k]||0)+1;
   const app=document.getElementById('app');const tx=app.innerText;if(/undefined|NaN|\[object|null punti/.test(tx)&&bad.length<6)bad.push(k+': '+(tx.match(/.{0,40}(undefined|NaN|\[object).{0,30}/)||[''])[0]);
   if(document.documentElement.scrollWidth>392&&bad.length<6)bad.push(k+' largo '+document.documentElement.scrollWidth);
   const sig=[S.t,S.wk,S.screen,m,JSON.stringify(S.modal||0).length,S.camp&&S.camp.week,S.car&&JSON.stringify(S.car).length].join();if(sig===last)stuck++;else stuck=0;last=sig;if(stuck>12){bad.push('fermo in '+k+' '+[...document.querySelectorAll('.modal button,.dock button')].map(x=>x.dataset.a).join(','));break}
   const box=document.querySelector('.modal .box');const pool=box?[...box.querySelectorAll('button:not([disabled])')]:[...document.querySelectorAll('.dock button:not([disabled])')].filter(x=>x.dataset.a!=='rhythm');
   if(!pool.length){bad.push('nessun pulsante in '+k);break}const pri=pool.filter(x=>x.classList.contains('pri'));const q=box?(stuck>2?pool[Math.floor(Math.random()*pool.length)]:(pri[0]||pool[Math.floor(Math.random()*pool.length)])):(pri[0]||pool[pool.length-1]);
   if(!box&&S.screen==='formation'&&stuck>1){const a=[...document.querySelectorAll('#app [data-a]:not([disabled])')].filter(x=>!x.closest('.top'));a[Math.floor(Math.random()*a.length)].click();continue}q.click()}
  return {n,t:S&&S.t,screen:S&&S.screen,over:S&&S.over&&S.over.why,car:!!(S&&S.car),seen,bad}},{set});console.log(n,JSON.stringify(r),er.slice(0,4));await p.close()};
await Promise.all([run('carriera',"SETUP.cid='IT';SETUP.pid=C.IT.gov.pm;SETUP.mode='car';act('start')"),run('carDE',"SETUP.cid='DE';SETUP.pid=C.DE.gov.pm;SETUP.mode='car';act('start')"),run('segr',"SETUP.cid='IT';SETUP.pid=C.IT.gov.pm;SETUP.mode='seg';act('start')"),run('sfida',"act('sfida','es2011')")]);await b.close()})();
