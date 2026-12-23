/* Giocatori automatici: usano gli stessi comandi dei pulsanti (act) e rispondono a tutte le finestre.
   Uso:  node bots/gioca.js [index.html] [LEG=2] [SEEDS=4] [DIFF=easy,norm,hard] [ST=stili] [CS=paesi] [SZ=grande,piccolo,opposizione] [RITMO=w|q] [OUT=file.json]
   MODO=seg: si gioca da segretario.
   TRATTA=si|compra: usa ogni trimestre la scheda Rapporti (accordi e incontri, oppure compra deputati appena può).
   INIZIO=min|new|succ: la partita comincia con la guida del partito già persa.
   DAK=6: comincia dalla settima partita (per aggiungerne altre a una misura già fatta).
   SPORCO=1: chi gioca usa notizie inventate e profili falsi ogni volta che può.
   Stili: inerte, competente, spendaccione, impopolare, ripetitivo, opportunista. */
const path=require('path'),fs=require('fs'),cp=require('child_process'),os=require('os');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):(process.env[k]||d)};
const FILE=path.resolve(process.argv.slice(2).find(a=>/\.html$/.test(a))||path.join(__dirname,'..','index.html'));
const J={leg:+arg('LEG','2'),seeds:+arg('SEEDS','4'),cs:arg('CS','IT,DE,UK,ES,FR,PL').split(','),ritmo:arg('RITMO','w'),inizio:arg('INIZIO',''),modo:arg('MODO','now'),sporco:+arg('SPORCO','0'),tratta:arg('TRATTA',''),da:+arg('DAK','0')};
const DIFF=arg('DIFF','easy,norm,hard').split(','),ST=arg('ST','inerte,competente,spendaccione,impopolare,ripetitivo,opportunista').split(','),SZ=arg('SZ','grande,piccolo').split(',');

if(process.env.BOT_JOB){const job=JSON.parse(process.env.BOT_JOB);global.JOB=job;
 global.console.error=()=>{};const log=console.log;global.SEND=x=>fs.writeFileSync(job.out,JSON.stringify(x));
 const body=fs.readFileSync(path.join(__dirname,'cervello.js'),'utf8');
 require(path.join(__dirname,'..','th.js'))(FILE,body);
}else{
 const jobs=[];DIFF.forEach(d=>ST.forEach(s=>SZ.forEach(z=>J.cs.forEach(c=>jobs.push({...J,cs:[c],diff:d,st:s,sz:z})))));
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'bots-'));const res=[],slow=[];let i=0,run=0;const N=+arg('N',os.cpus().length);const t0=Date.now();
 const next=()=>{while(run<N&&i<jobs.length){const j=jobs[i],t1=Date.now();j.out=path.join(tmp,i+'.json');i++;run++;
   const c=cp.spawn(process.execPath,['--max-old-space-size=900',__filename,FILE],{env:{...process.env,BOT_JOB:JSON.stringify(j)},stdio:['ignore','ignore','pipe']});let e='';c.stderr.on('data',x=>e+=x);
   c.on('exit',()=>{run--;slow.push([Math.round((Date.now()-t1)/1000),j.st,j.sz,j.diff,j.cs[0]].join(' '));try{res.push({j,r:JSON.parse(fs.readFileSync(j.out,'utf8'))})}catch(x){console.log('LAVORO FALLITO',j.st,j.diff,j.sz,j.cs[0],e.slice(0,300))}next()})}
  if(!run&&i>=jobs.length)fine()};
 const fine=()=>{const T={};const all=[];
  DIFF.forEach(d=>ST.forEach(s=>SZ.forEach(z=>{const g=res.filter(x=>x.j.diff===d&&x.j.st===s&&x.j.sz===z).flatMap(x=>x.r);if(!g.length)return;all.push(...g.map(x=>({d,s,z,...x})));
   const n=g.length,av=f=>g.reduce((a,x)=>a+(+f(x)||0),0)/n,pc=f=>Math.round(100*g.filter(f).length/n);const L1=g.filter(x=>x.el.length);const why={};g.filter(x=>x.over).forEach(x=>{const k=x.over.slice(0,26);why[k]=(why[k]||0)+1});
   const lv=(f)=>L1.length?(L1.reduce((a,x)=>a+f(x),0)/L1.length):NaN;
   T[`${d} ${s} ${z}`]={n,'voti inizio':(av(x=>x.sh0)*100).toFixed(1),'1ª elez.':(lv(x=>x.el[0].v)*100).toFixed(1),'ultima':(lv(x=>x.el[x.el.length-1].v)*100).toFixed(1),'guida dopo 1ª %':Math.round(100*L1.filter(x=>x.el[0].pm).length/(L1.length||1)),'camp ±':(lv(x=>x.el[0].v-x.el[0].c0)*100).toFixed(1),'gradim':Math.round(av(x=>x.app)),'min-max':Math.round(av(x=>x.amin))+'-'+Math.round(av(x=>x.amax)),'cade %':pc(x=>x.fell),'PERSE %':pc(x=>x.over||x.lost),'anni':g.some(x=>x.over||x.lost)?(g.filter(x=>x.over||x.lost).reduce((a,x)=>a+(x.y1!=null?x.y1:x.yrs),0)/g.filter(x=>x.over||x.lost).length).toFixed(1):'-','finite %':pc(x=>x.over),'dopo':['min','new','succ'].map(k=>g.reduce((a,x)=>a+((x.dopo||{})[k]||0),0)).join('/'),'tornati':g.reduce((a,x)=>a+(x.back||0),0),'persone':(av(x=>x.pers||0)).toFixed(1),'colpi':av(x=>x.colpi||0).toFixed(1),'sventati':av(x=>x.sven||0).toFixed(1),'voci':av(x=>x.voci||0).toFixed(1),'scoperti':av(x=>x.scop||0).toFixed(1),'impegni':av(x=>x.conti).toFixed(1),'mancati':av(x=>x.rotti).toFixed(1),'vicende':(av(x=>x.arc||0)).toFixed(1),'ultim.':av(x=>x.ult).toFixed(1),'resa':av(x=>x.resa).toFixed(1),'sfide':av(x=>x.sfide).toFixed(1),'leggi':av(x=>x.laws).toFixed(0),'senza risp.':g.reduce((a,x)=>a+x.unans,0),'err':g.reduce((a,x)=>a+x.err.length,0)};
   if(Object.keys(why).length)T[`${d} ${s} ${z}`]['perché']=Object.entries(why).map(x=>x[0]+':'+x[1]).join('|')})));
  console.table(T);const er={};all.forEach(x=>x.err.forEach(e=>er[e]=(er[e]||0)+1));const un={};all.forEach(x=>x.unk.forEach(e=>un[e]=(un[e]||0)+1));
  if(Object.keys(er).length)console.log('ERRORI',er);if(Object.keys(un).length)console.log('FINESTRE SENZA RISPOSTA',un);
  console.log(all.length+' partite, '+all.reduce((a,x)=>a+x.win,0)+' finestre risposte, '+Math.round((Date.now()-t0)/1000)+' s');
  console.log('più lente: '+slow.sort((a,b)=>parseInt(b)-parseInt(a)).slice(0,5).join(' | '));const o=arg('OUT','');if(o)fs.writeFileSync(o,JSON.stringify(all))};
 next()}
