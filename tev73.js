// Prova di tutti gli eventi (ogni scelta) e della varietà delle notizie. Uso: node tev73.js index.html
require('./th.js')(process.argv[2],`
const errs=[];let n=0,nch=0;
const bad=()=>{for(const g in S.sat)if(!isFinite(S.sat[g]))return 'sat '+g;for(const p in S.P){if(!isFinite(S.P[p].ch))return 'ch '+p}if(S.eu&&!isFinite(S.eu.rel))return 'eu.rel';return ''};
for(const id of ['IT','DE','FR','UK','US','JP','PL','SE']){
 for(const pool of [['G',GEV],['C',CEV],['O',OEV],['EU',EUEV]]){
  const c=C[id];const me=c.gov.pm;
  for(const ev of pool[1]){
   const mk=()=>{newGame(id,me,'now');S.cap=6;if(pool[0]==='C'){let g=0;while(!(S.camp&&S.screen==='campaign')&&g++<80){S.modal=null;if(S.queue)S.queue.length=0;act('endq');S.modal=null;if(S.queue)S.queue.length=0}}let ctx=ev.ctx?ev.ctx():{};if(S.gov&&S.gov.team&&!ev.ctx)ctx={m:Object.keys(S.gov.team)[0]};return ctx};
   let ctx=mk();
   try{const tx=ev.tx(ctx);if(typeof tx!=='string'||!tx.length||/undefined|NaN/.test(tx))errs.push(id+' '+ev.id+' testo '+tx);
    if(typeof ev.t!=='string'||!ev.t)errs.push(ev.id+' titolo');
    for(let i=0;i<ev.ch.length;i++){ctx=mk();
     if(ev.pre)ev.pre();const r=ev.ch[i][1](ctx);nch++;
     const rs=Array.isArray(r)?r[0]:r;if(typeof rs!=='string'||!rs.length||/undefined|NaN/.test(rs))errs.push(id+' '+ev.id+'['+i+'] esito '+rs);
     const b=bad();if(b)errs.push(id+' '+ev.id+'['+i+'] '+b)}
    n++}catch(e){errs.push(id+' '+pool[0]+' '+ev.id+' '+e.message.slice(0,100))}}}}
const NEW=/ (e7|c7|o7|n7|g7|s7|m7|cons_(pesca|dig|ener|all|pat|com|dife|pac|ind|mon))/;const en=errs.filter(e=>NEW.test(' '+e.split(' ').slice(1).join(' ')+' '));const _g={};errs.forEach(e=>{const k=e.split(' ').slice(0,1)+' '+e.split(' ')[2];_g[k]=(_g[k]||0)+1});console.log('GRUPPI',JSON.stringify(_g));console.log('eventi provati',n,'scelte',nch,'errori totali',errs.length,'| sui nuovi',en.length,JSON.stringify(en.slice(0,5)),'| vecchi',JSON.stringify(errs.filter(e=>!en.includes(e)).slice(0,5)));
// notizie: titoli distinti su 3 legislature (IT, 60 trimestri)
const heads=[],mores=[];let games=0;
for(const id of ['IT','DE','UK','FR']){newGame(id,C[id].gov.pm,'now');S.cap=6;
 for(let q=0;q<48&&S.screen!=='over';q++){S.modal=null;if(S.queue)S.queue.length=0;act('endq');S.modal=null;if(S.queue)S.queue.length=0;
  let k=0;while(S.screen==='campaign'&&k++<14){act('endweek');S.modal=null;if(S.queue)S.queue.length=0}
  if(S.screen==='results')act('toform');k=0;while(S.screen==='formation'&&k++<12){act('propose');S.modal=null}
  const p=S.papers&&S.papers[0];if(p&&p.t===S.t-0||p&&p.t===S.t-1||p){const pg=p.pages[0];heads.push(id+'|'+pg.h);pg.more.forEach(m=>mores.push(id+'|'+m))}}}
const uniq=a=>new Set(a).size;
const nz=a=>a.map(x=>x.replace(/\d+([.,]\d+)?/g,'#'));console.log('senza numeri: prime',uniq(nz(heads)),'secondari',uniq(nz(mores)));console.log('prime pagine',heads.length,'distinte',uniq(heads),'| titoli secondari',mores.length,'distinti',uniq(mores));
`);
