/* Misura di realismo: gioca partite lunghe e annota ogni trimestre economia, sondaggi, governi, leggi e leader.
   Uso: node bots/realismo.js [index.html] [LEG=4] [SEEDS=1] [ST=inerte] [SZ=grande] [DIFF=norm] [CS=paesi] [N=3] [OUT=file.json]
   Il riepilogo segnala i valori fuori da intervalli plausibili; gli intervalli sono scelti a mano, non misurati su una fonte. */
const path=require('path'),fs=require('fs'),cp=require('child_process'),os=require('os');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
const FILE=path.resolve(process.argv.slice(2).find(a=>/\.html$/.test(a))||path.join(__dirname,'..','index.html'));
const PRE=`
const TRC=[];let TT=null;
const snap=()=>{const e=S.econ,sh=computeShares().nat,r=x=>Math.round(x*1000)/1000,g=S.gov;const L={};S.plist.forEach(p=>{if(!S.P[p].np)L[p]=S.P[p].leader});
 return {t:S.t,g:r(e.g),u:r(e.u),i:r(e.i),def:r(e.def),debt:r(e.debt),yld:r(e.yld),pol:r(e.pol),ap:g&&S.screen!=='campaign'?Math.round(approval()):null,un:Math.round(S.unity),sh:Object.fromEntries(S.plist.map(p=>[p,r(sh[p]||0)])),pm:g?g.pm:null,me:S.me,cab:g?[...g.cab].sort().join('+'):'',sup:g?g.sup.length:0,sat:g?Object.values(g.psat||{}).map(Math.round):[],law:S.passed.length,L,seats:{...S.seats},scr:S.screen,el:S.elecT,rat:S.rating}};
const _ng0=newGame;newGame=function(){const r=_ng0.apply(this,arguments);if(S&&!S.preview){TT={cid:S.cid,me:S.me,q:[],v:[]};TRC.push(TT)}return r};
/* da dove viene la crescita: quota con i valori di partenza rimessi a me, agli altri, all'umore, ai temi */
const K0=()=>({P:Object.fromEntries(S.plist.map(p=>[p,{ch:S.P[p].ch,gm:{...S.P[p].gm},camp:{...S.P[p].camp},base:S.P[p].base,pos:[...S.P[p].pos]}])),sat:{...S.sat},sal:[...S.sal]});
const cf=(k0,f)=>{const js=JSON.stringify(S);try{f(k0);return Math.round(1000*(computeShares().nat[S.me]||0))/10}finally{S=JSON.parse(js)}};
const cfs=k=>({ora:cf(k,()=>{}),io:cf(k,k=>Object.assign(S.P[S.me],k.P[S.me])),altri:cf(k,k=>S.plist.forEach(p=>{if(p!==S.me&&k.P[p])Object.assign(S.P[p],k.P[p])})),altri_ch:cf(k,k=>S.plist.forEach(p=>{if(p!==S.me&&k.P[p])S.P[p].ch=k.P[p].ch})),umore:cf(k,k=>{S.sat={...k.sat}}),temi:cf(k,k=>{S.sal=[...k.sal]}),pos:cf(k,k=>S.plist.forEach(p=>{if(k.P[p])S.P[p].pos=k.P[p].pos})),nuovi:cf(k,k=>{S.plist=S.plist.filter(p=>k.P[p])}),io_gm:cf(k,k=>{S.P[S.me].gm=k.P[S.me].gm}),io_ch:cf(k,k=>{S.P[S.me].ch=k.P[S.me].ch}),freno:window.brakeInfo&&brakeInfo()?Math.round(1000*brakeInfo().soft)/10:null,base:S.br?Math.round(S.br.b*1000)/10:null});
const _eq0=endQuarter;endQuarter=function(){if(TT&&!TT.q.length){TT.q.push(snap());TT.k0=K0()}const r=_eq0.apply(this,arguments);if(TT&&S&&S.P){const z=snap(),y=TT.q[TT.q.length-1];z.lg=(S.log||[]).filter(x=>x.t>=S.t-1).map(x=>x.x||x.tx||x.m||JSON.stringify(x)).slice(0,40);if(S.screen==='gov'||S.screen==='ai')TT.cf=cfs(TT.k0);TT.q.push(z)}return r};
const _vl0=voteLaw;voteLaw=function(l,p,o){const r=_vl0.apply(this,arguments);if(TT&&o&&(o.real||o.dl)&&!p&&r.ch&&r.ch[0]&&r.ch[0].pv){const b=r.by[S.me],v=r.ch[0].pv[S.me];if(v)TT.v.push([S.t,b,v[0],v[1],v[2],r.pass?1:0,Math.round(S.unity),r.ch[0].yes,r.ch[0].no,S.gov&&S.gov.pm===S.me?1:0])}return r};
`;
if(process.env.BOT_JOB){const job=JSON.parse(process.env.BOT_JOB);global.JOB=job;global.console.error=()=>{};
 const body=fs.readFileSync(path.join(__dirname,'cervello.js'),'utf8');
 global.SEND=x=>{global.__R=x};require(path.join(__dirname,'..','th.js'))(FILE,PRE+body+';fs_out(TRC)'.replace('fs_out(TRC)','global.__T=TRC'));
 fs.writeFileSync(job.out,JSON.stringify(global.__T.map((t,i)=>({...t,k0:0,st:job.st,sz:job.sz,diff:job.diff,r:global.__R&&global.__R[i]}))));
}else{
 const CS=arg('CS','IT,DE,UK,FR,ES,PL,GR,PT,NL,AT,SE,BE,IE,CA,JP,DK,FI,NO,CZ,RO,CH,US').split(','),jobs=[];
 arg('ST','inerte').split(',').forEach(st=>arg('SZ','grande').split(',').forEach(sz=>arg('DIFF','norm').split(',').forEach(diff=>CS.forEach(c=>jobs.push({leg:+arg('LEG','4'),seeds:+arg('SEEDS','1'),da:+arg('DAK','0'),cs:[c],st,sz,diff,ritmo:arg('RITMO','q'),modo:'now',inizio:'',sporco:0,tratta:''})))));
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'real-')),all=[],t0=Date.now();let i=0,run=0;const N=+arg('N','3');
 const next=()=>{while(run<N&&i<jobs.length){const j=jobs[i];j.out=path.join(tmp,i+'.json');i++;run++;
  const c=cp.spawn(process.execPath,['--max-old-space-size=900',__filename,FILE],{env:{...process.env,BOT_JOB:JSON.stringify(j)},stdio:['ignore','ignore','pipe']});let e='';c.stderr.on('data',x=>e+=x);
  c.on('exit',()=>{run--;try{all.push(...JSON.parse(fs.readFileSync(j.out,'utf8')))}catch(x){console.log('LAVORO FALLITO',j.cs[0],j.st,e.slice(0,400))}next()})}
  if(!run&&i>=jobs.length){const o=arg('OUT','');if(o)fs.writeFileSync(o,JSON.stringify(all));report(all);console.log(all.length+' partite, '+Math.round((Date.now()-t0)/1000)+' s')}};
 const report=all=>{const f1=x=>x==null||isNaN(x)?'-':x.toFixed(1),T={};
  all.forEach(t=>{const q=t.q;if(q.length<6)return;const Y=(q[q.length-1].t-q[0].t)/4||1,z=q[q.length-1],a=q[0],rg=k=>{const v=q.map(x=>x[k]).filter(x=>x!=null);return f1(Math.min(...v))+'…'+f1(Math.max(...v))};
   let gov=0,pmc=0,ld=0,jump=0,jp='';for(let i=1;i<q.length;i++){const x=q[i],y=q[i-1];if(x.pm!==y.pm||x.cab!==y.cab)gov++;if(x.pm!==y.pm)pmc++;Object.keys(x.L).forEach(p=>{if(y.L[p]&&y.L[p]!==x.L[p])ld++});Object.keys(x.sh).forEach(p=>{const d=Math.abs(x.sh[p]-(y.sh[p]||0));if(d>jump){jump=d;jp=p}})}
   const big=Object.keys(z.sh).sort((p,r)=>z.sh[r]-z.sh[p]);
   T[t.cid+' '+t.st+' '+t.sz+' '+t.diff]={anni:f1(Y),crescita:rg('g'),disocc:rg('u'),infl:rg('i'),deficit:rg('def'),debito:f1(a.debt)+'→'+f1(z.debt),tassi:rg('yld'),gradim:rg('ap'),'governi/anno':f1(gov/Y),'premier/10a':f1(pmc/Y*10),'leggi/anno':f1((z.law-a.law)/Y),'leader/10a/part.':f1(ld/Y*10/Object.keys(z.L).length),'salto max':f1(jump*100)+' '+jp,'primo ora':big[0]+' '+f1(100*z.sh[big[0]]),fine:t.r&&t.r.over?t.r.over.slice(0,22):''}});
  console.table(T)};
 next()}
