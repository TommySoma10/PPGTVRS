/* Quote di riuscita per livello e per grandezza del partito, alle prime elezioni.
   node bots/quote.js [index.html] [N=100] [DIFF=arc,easy,norm,hard] [ST=competente,caso] [CL=primo,insegue,medio,piccolo] [MODO=camp] [JOBS=4] [LEG=1] [DA=0] [OUT=file.json]
   DA = da quale partita si parte: per controllare la taratura usare partite mai usate (DA=500). PAESI=1 divide per Paese. SC=IT1948,UK1979 gioca questi scenari.
   Traguardi: grande (oltre 20%) guida il governo; medio (8-20%) entra al governo; piccolo (sotto l'8%) ha seggi e cresce di un terzo.
   «Grande» si divide in chi parte primo e chi insegue. Le partite girano su tutti i Paesi con un sistema parlamentare. */
const path=require('path'),fs=require('fs'),cp=require('child_process'),os=require('os');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
const FILE=path.resolve(process.argv.slice(2).find(a=>/\.html$/.test(a))||path.join(__dirname,'..','index.html'));
if(process.env.Q_CL){global.CLOUT=x=>fs.writeFileSync(process.env.Q_CL,JSON.stringify(x));
 require('../th.js')(FILE,`const o={primo:[],insegue:[],medio:[],piccolo:[]};for(const c of (${JSON.stringify(process.env.Q_SC||'')}||'IT,DE,UK,ES,FR,PL,NL,SE,RO,CZ,NO,CA,PT,GR,AT,BE,DK,FI,IE,JP').split(',')){const ps=C[c].parties.filter(p=>!p.np&&!p.fixed);newGame(c,ps[0].id,'camp');const n=computeShares().nat;ps.map(p=>[p.id,n[p.id]||0]).sort((a,b)=>b[1]-a[1]).forEach(([p,v],i)=>{if(v>=.2)o[i?'insegue':'primo'].push([c,p,v]);else if(v>=.08)o.medio.push([c,p,v]);else if(v>=.025)o.piccolo.push([c,p,v])})}CLOUT(o)`);
}else if(process.env.Q_JOB){const L=JSON.parse(fs.readFileSync(process.env.Q_JOB,'utf8')),out=process.env.Q_OUT,body=fs.readFileSync(path.join(__dirname,'cervello.js'),'utf8');
 const code='const RIS=[];for(const J0 of global.LAV){global.JOB=J0;global.SEND=o=>RIS.push(...o.map(x=>({...x,j:J0})));eval(global.CORPO)}global.FINE(RIS);';
 global.LAV=L;global.console.error=()=>{};global.FINE=r=>fs.writeFileSync(out,JSON.stringify(r));
 global.CORPO='(function(){'+body+'})()';require('../th.js')(FILE,code);
}else{
 const N=+arg('N','100'),DF=arg('DIFF','easy,norm,hard').split(','),ST=arg('ST','competente').split(','),CL=arg('CL','primo,insegue,medio,piccolo').split(','),K=+arg('JOBS','4'),MODO=arg('MODO','camp'),LEG=+arg('LEG','1'),DA=+arg('DA','0');
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'quote-'));
 /* elenco dei partiti per classe, dal voto di partenza */
 const lf=path.join(tmp,'cl.json');cp.execFileSync(process.execPath,[__filename,FILE],{stdio:['ignore','ignore','inherit'],env:{...process.env,Q_CL:lf,Q_SC:arg('SC','')}});
 const P=JSON.parse(fs.readFileSync(lf,'utf8')),jobs=[];
 DF.forEach(d=>ST.forEach(s=>CL.forEach(z=>{for(let i=0;i<(P[z].length?N:0);i++){const q=P[z][i%P[z].length];jobs.push({leg:LEG,seeds:1,da:DA+Math.floor(i/P[z].length),cs:[q[0]],pid:q[1],sz:z,st:s,diff:d,modo:MODO,ritmo:'w',inizio:'',sporco:0,tratta:'',com:arg('COM',''),mosse:arg('MOSSE',''),v:q[2]})}})));
 const t0=Date.now(),res=[];let run=0;for(let w=0;w<K;w++){const f=path.join(tmp,w+'.json'),o=path.join(tmp,w+'.out');fs.writeFileSync(f,JSON.stringify(jobs.filter((_,i)=>i%K===w)));run++;
  const c=cp.spawn(process.execPath,['--max-old-space-size=1200',__filename,FILE],{env:{...process.env,Q_JOB:f,Q_OUT:o},stdio:['ignore','ignore','pipe']});let e='';c.stderr.on('data',x=>e+=x);c.on('exit',()=>{try{res.push(...JSON.parse(fs.readFileSync(o,'utf8')))}catch(x){console.log('LAVORO FALLITO',e.slice(0,600))}if(!--run)fine()})}
 const fine=()=>{const T={},er={};DF.forEach(d=>ST.forEach(s=>CL.forEach(z=>{const g=res.filter(x=>x.j.diff===d&&x.j.st===s&&x.j.sz===z),e=g.filter(x=>x.el.length),n=e.length;if(!n)return;
  const ok=x=>{const l=x.el[0];return z==='medio'?!!l.in:z==='piccolo'?(l.s||0)>0&&l.v>=x.sh0*4/3:!!l.pm},m=f=>(e.reduce((a,x)=>a+f(x),0)/n),q=e.filter(ok).length/n;
  T[`${d} ${s} ${z}`]={partite:n,'riesce %':Math.round(q*100),'su 24':(q*24).toFixed(1),'parte da':(m(x=>x.sh0)*100).toFixed(1),'voto ±':(m(x=>x.el[0].v-x.sh0)*100).toFixed(1),'guida %':Math.round(m(x=>x.el[0].pm?100:0)),...(LEG>1?{['guida entro '+LEG+' voti %']:Math.round(m(x=>x.el.some(l=>l.pm)?100:0))}:{}),'al governo %':Math.round(m(x=>x.el[0].in?100:0))}})));
  console.table(T);{const Q={};res.forEach(z=>Object.entries(z.tr||{}).forEach(([k,v])=>Q[k]=+((Q[k]||0)+v).toFixed(1)));if(Object.keys(Q).length)console.log('trattative',JSON.stringify(Q))}if(arg('PAESI','')){const Z={};res.filter(x=>x.el.length&&x.j.st===ST[0]).forEach(x=>{const k=x.cid;(Z[k]=Z[k]||{});const q=x.j.diff,a=(Z[k][q]=Z[k][q]||[0,0]);a[1]++;const l=x.el[0],z=x.j.sz;if(z==='medio'?l.in:z==='piccolo'?(l.s||0)>0&&l.v>=x.sh0*4/3:l.pm)a[0]++});Object.keys(Z).forEach(k=>Object.keys(Z[k]).forEach(q=>Z[k][q]=Math.round(100*Z[k][q][0]/Z[k][q][1])+'% su '+Z[k][q][1]));console.log('per Paese, '+ST[0]);console.table(Z)}res.forEach(x=>x.err.forEach(e=>er[e]=(er[e]||0)+1));console.log('errori',Object.keys(er).length,JSON.stringify(er).slice(0,400));console.log(res.length+' partite, '+Math.round((Date.now()-t0)/1000)+' s');const o=arg('OUT','');if(o)fs.writeFileSync(o,JSON.stringify(res));fs.rmSync(tmp,{recursive:true,force:true})}}
