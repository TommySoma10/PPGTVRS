/* Con i nomi reali accesi, nessun nome o sigla di fantasia deve restare sullo schermo: ogni scheda, le finestre, gli avvisi,
   la formazione del governo, la campagna e i risultati, anche dopo che tutti i partiti hanno cambiato leader.
   Uso: NODE_PATH=$(npm root -g) node bots/prova-nomi.js index.html [CS=IT,GR] [Q=trimestri] */
const path=require('path'),{chromium}=require('playwright');const A=Object.fromEntries(process.argv.slice(3).map(x=>x.split('=')));
(async()=>{const br=await chromium.launch(),er=[];const url='file://'+path.resolve(process.argv[2]||'index.html');
const p0=await br.newPage();await p0.goto(url);const all=await p0.evaluate(()=>Object.keys(C).filter(k=>!C[k].city&&!C[k].custom));await p0.close();const cs=A.CS?A.CS.split(','):all,Q=+(A.Q||3);
let bad=0,seen=0,fake=0,lead=0;const out=[],senza=[];const queue=cs.slice();
const work=async()=>{const cx=await br.newContext({viewport:{width:390,height:844}}),p=await cx.newPage();p.on('pageerror',e=>er.push(e.message));await p.addInitScript(()=>localStorage.setItem('pp_realnames_on','1'));
 while(queue.length){const c=queue.shift();await p.goto(url);const r=await p.evaluate(async([c,Q])=>{let sd=7;Math.random=()=>{sd=(sd*1664525+1013904223)%4294967296;return sd/4294967296};
  const o={},wait=()=>new Promise(r=>setTimeout(r,0));let n=0,fk=0,ld=0;const fkL=[];const G=C[c],pid=G.gov&&G.gov.pm!=='TEC'?G.gov.pm:G.parties[0].id;SETUP.cid=c;SETUP.pid=pid;SETUP.mode='now';render();document.querySelectorAll('#app details').forEach(d=>d.open=true);await wait();const t0=document.body.innerText;act('start');S.tut=null;S.wkmode='q';
  const real=new Set(realMap().map(x=>x[1].toLowerCase())),F=realMap().filter(x=>!x[2]&&x[0].length>5&&![...real].some(y=>y.includes(x[0].toLowerCase()))).map(x=>x[0]);const own=new Set(Object.values(S.P).filter(x=>!x.np).flatMap(x=>[x.name,x.leader]).concat(Object.keys(S.P).flatMap(x=>BENCH137.all(x)),BENCH137.all('IND')));
  const N=F.filter(x=>own.has(x)),ids=G.parties.filter(x=>!x.np&&x.id.length>1&&REALAB(x.id)&&REALAB(x.id)!==x.id&&!G.parties.some(y=>REALAB(y.id)===x.id)&&!/^(CON|SU|AL|PIL)$/.test(x.id)/* parole italiane in maiuscolo */&&!(G.regions||[]).some(r=>r.id===x.id)&&![...real].some(y=>(' '+y+' ').includes(' '+x.id.toLowerCase()+' '))).map(x=>x.id);
  const see=async(w,tx)=>{await wait();n++;const t=tx||document.body.innerText,l=t.toLowerCase();if(l.includes('sono di fantasia'))(o['«sono di fantasia»']=o['«sono di fantasia»']||new Set()).add(w);N.forEach(x=>{const i=l.indexOf(x.toLowerCase());if(i>=0&&!/\p{L}/u.test(l[i-1]||''))(o[x]=o[x]||new Set()).add(w+' «'+t.slice(Math.max(0,i-25),i+x.length+15).replace(/\s+/g,' ')+'»')});ids.forEach(i=>{const m=new RegExp('(^|[^\\p{L}’-])'+i+'([^\\p{L}’-]|$)','u').exec(t);if(m)(o['sigla '+i]=o['sigla '+i]||new Set()).add(w+' «'+t.slice(Math.max(0,m.index-18),m.index+18).replace(/\s+/g,' ')+'»')})};
  const tabs=async t0=>{for(const t of [...new Set([...document.querySelectorAll('[data-a=tab]')].map(x=>x.dataset.v))]){S.tab=t;render();document.querySelectorAll('#app details').forEach(d=>d.open=true);await see(t0+t)}};
  const wins=async()=>{let k=0;while(S.modal&&k++<12){render();await see('finestra '+S.modal.kind);popModal();render()}};
  await see('schermata iniziale',t0);render();await see('inizio');await wins();await tabs('');
  for(let q=0;q<Q;q++){Object.keys(S.P).forEach(x=>{const P=S.P[x];if(!P.np&&!P.fixed&&x!==S.me&&x!=='TEC'&&BENCH137.free(x).length)newLeader(x,'')});endQuarter();render();await wins();if(S.screen!=='gov'&&S.screen!=='ai')break;await tabs('dopo ')}
  Object.values(S.P).forEach(x=>{if(!x.np&&x.leader&&x.leader!=='—'){ld++;if(realText(x.leader)===x.leader&&!real.has(x.leader.toLowerCase())){fk++;fkL.push(c+' '+x.id)}}});
  /* da premier e dall'opposizione, trattative, campagna e risultati */
  try{S.modal=null;S.queue=[];S.screen=S.gov&&S.gov.pm===S.me?'ai':'gov';if(S.gov){const o0=S.gov.pm;S.gov.pm=S.me;S.gov.cab=S.gov.cab.filter(x=>x!==S.me);S.screen='gov';S.cap=5;render();await see('governo');if(window.PM137&&PM137.ok()){act('pm137','apri');await see('scelta premier');S.modal=null}S.gov.pm=o0}}catch(e){}
  try{startFormation();S.form=S.form||null;if(S.form){S.form.invite=null;S.screen='formation';S.modal=null;render();await see('trattative')}}catch(e){}
  try{S.modal=null;S.queue=[];startCampaign(5,S.t+1);render();await see('campagna');await wins();await tabs('campagna ');let k=0;while(S.screen==='campaign'&&k++<9){S.modal=null;S.queue=[];act('endweek');render();await see('settimana');S.modal=null}S.modal=null;render();await see('risultati')}catch(e){o['errore '+e.message]=new Set(['campagna'])}
  return {n,fk,ld,fkL,o:Object.entries(o).map(([k,v])=>k+' ← '+[...v].slice(0,4).join(' | '))}},[c,Q]);
  seen+=r.n;fake+=r.fk;senza.push(...r.fkL);lead+=r.ld;bad+=r.o.length;if(r.o.length)out.push('## '+c+'\n   '+r.o.slice(0,12).join('\n   '))}await cx.close()};
await Promise.all([1,2,3].map(work));await br.close();
out.forEach(x=>console.log(x));console.log('PROVA NOMI: Paesi e scenari '+cs.length+', schermate lette '+seen+', nomi o sigle di fantasia rimasti '+bad+'; leader senza un nome vero '+fake+' su '+lead+(senza.length?' ('+senza.join(', ')+')':'')+'; errori '+er.length+(er.length?' '+er[0]:''));
console.log(bad||er.length?'FALLITE 1':'FALLITE 0')})();
