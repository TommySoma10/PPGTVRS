/* La scalata da deputato: quante volte si arriva alla guida entro 8 anni, giocando con la testa o a caso.
   node bots/prova-scalata.js [index.html] [N=100] [DIFF=arc,easy,norm,hard] [ST=ragiona,caso] [JOBS=4] [DA=0, partite nuove] [TUN={norm:{passo:.3}}]
   Chi ragiona legge che aria tira (e ogni tanto si sbaglia), prova a mente le risposte agli episodi, chiede il congresso solo se conviene. */
const path=require('path'),cp=require('child_process'),arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
const FILE=path.resolve(process.argv.slice(2).find(a=>/\.html$/.test(a))||path.join(__dirname,'..','index.html')),K=+arg('JOBS',4),N=+arg('N',100),DF=arg('DIFF','arc,easy,norm,hard'),ST=arg('ST','ragiona,caso');
if(!process.env.SCAL){const R=[];let run=K;for(let w=0;w<K;w++){let o='';const c=cp.spawn(process.execPath,[__filename,...process.argv.slice(2)],{env:{...process.env,SCAL:String(w)},stdio:['ignore','pipe','inherit']});c.stdout.on('data',x=>o+=x);c.on('exit',()=>{const l=o.split('\n').find(x=>x.startsWith('RIS '));if(l)R.push(...JSON.parse(l.slice(4)));else console.log('LAVORO FALLITO',o.slice(-500));if(!--run)fine()})}
 const fine=()=>{const T={},T2={},pc=(g,f)=>g.length?Math.round(100*g.filter(f).length/g.length):0;let err=[];R.forEach(x=>x.err&&err.push(x.err));
  DF.split(',').forEach(d=>ST.split(',').forEach(s=>{const g=R.filter(x=>x.d===d&&x.s===s),w=g.filter(x=>x.w);if(!g.length)return;const m=f=>(g.reduce((a,x)=>a+f(x),0)/g.length).toFixed(1),q=k=>(pc(g.filter(x=>x.z===k),x=>x.w)*.24).toFixed(1);
   T[d+' '+s]={partite:g.length,'entro 8 anni %':pc(g,x=>x.w),'su 24':(pc(g,x=>x.w)*.24).toFixed(1),'grandi':q('g'),'medi':q('m'),'piccoli':q('p'),'anni':w.length?(w.reduce((a,x)=>a+x.y,0)/w.length).toFixed(1):'-','congressi persi':m(x=>x.pe),'arriva prima il rivale':m(x=>x.riv),'alleati persi':m(x=>x.via),episodi:m(x=>x.ep)};
   ['dir','sin','tv','pro','att'].forEach(b=>(T2[b]=T2[b]||{})[d+' '+s]=pc(g.filter(x=>x.b===b),x=>x.w))}));console.table(T);console.log('riuscita % per provenienza');console.table(T2);console.log('errori '+err.length+' '+[...new Set(err)].slice(0,5).join(' ; '));process.exitCode=err.length?1:0};
}else require('../th.js')(FILE,`
if(window.T155){const X=${arg('TUN','{}')};Object.keys(X).forEach(k=>Object.assign(T155[k],X[k]))}
const W=${+process.env.SCAL},K=${K},OUT=[];const seme=n=>{let s=n>>>0;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}};
const Q=[['IT','PDP','now'],['DE','SDA','camp'],['UK','CON','now'],['RO','RPN','now'],['ES','PSE','now']];
/* un partito grande, uno medio e uno piccolo in ogni Paese */
const CC='IT,DE,UK,ES,FR,PL,NL,SE,RO,CZ,NO,CA'.split(','),P={g:[],m:[],p:[]};CC.forEach(c=>{const L=C[c].parties.filter(p=>!p.np&&!p.fixed&&(p.seats||0)>=3);newGame(c,L[0].id,'now');const n=computeShares().nat;L.forEach(p=>{const v=n[p.id]||0;(v>=.2?P.g:v>=.08?P.m:P.p).push([c,p.id])})});
const BB=['dir','sin','tv','pro','att'],nuovo=!!window.SC155;let J=0;
function vale(){const a=S.min125;if(!a)return 0;return MIN125.prob()+a.f*.012+(nuovo&&a.all?a.all.filter(x=>!x.via).length*.03-a.riv.f*.003:0)}
function scegli(n,sem){if(sem)return Math.floor(RNG()*n);let b=0,bv=-9;const js=JSON.stringify(S),mr=Math.random;for(let i=0;i<n;i++){let v=0;for(let k=0;k<2;k++){seme(k*7717+5);act('d125','sc:'+i);v+=vale();S=JSON.parse(js)}if(v>bv){bv=v;b=i}}Math.random=mr;return b}
function partita(c,p,diff,sem,bg,k,z){seme(k*7919+c.charCodeAt(0)*31+c.charCodeAt(1));const o={d:diff,s:sem?'caso':'ragiona',z,b:bg,w:0,y:0,pe:0,riv:0,via:0,ep:0};
 SETUP.cid=c;SETUP.pid=p;SETUP.mode='now';SETUP.who='dep';SETUP.diff=diff;SETUP.me154={n:'',age:41,bg};act('start');initPrel();const t0=S.t;let ld=S.P[p].leader,via=0;
 while(S.min125&&!S.over&&S.t-t0<32){let g=0;while(S.modal&&S.min125&&g++<12){const m=S.modal;if(/NaN|undefined/.test(renderModal()))throw Error('testo '+(m.s||m.kind));
   if(m.kind==='cong125'&&!m.res){const L=MIN125.SP(),x=sem?L[Math.floor(RNG()*L.length)]:L.sort((a,b)=>b[2]-a[2])[0];act('d125','disc:'+x[0]);if(S.min125)o.pe++}
   else if(m.kind==='scn125'&&!m.res){o.ep++;const n=(renderModal().match(/data-v="sc:/g)||[]).length;act('d125','sc:'+scegli(n,sem))}else act('mclose')}
  if(!S.min125)break;const a=S.min125,q=nuovo?SC155.aria(a):null,cl=q&&SC155.CL[q.k];if(S.P[a.p]&&S.P[a.p].leader!==ld){ld=S.P[a.p].leader;o.riv++}
  if(J++%4===0&&/NaN|undefined/.test(SC154.screen()))throw Error('schermata');
  const dn=computeShares().nat[a.p]<a.v0-.004,K5=['giro','critica','patto','aula','leale'];let L;
  if(sem)L=(nuovo?[...K5,'mio']:K5).sort(()=>RNG()-.5);else{L=a.deb?['critica','giro','aula','leale','patto']:['patto','giro','critica','aula','leale'];L=L.filter(x=>x!=='critica'||dn);if(cl&&RNG()<.8)L=[cl[1],...L.filter(x=>x!==cl[1]&&x!==cl[2])];if(nuovo)L.splice(1,0,'mio')}
  for(const x of L.filter(x=>!(x==='aula'&&a.out)&&!(x==='critica'&&a.min)))if(S.min125.n>0)act('d125','mv:'+x);
  if(SC154.libero(a)){const b=Math.max(...MIN125.SP().map(x=>x[2]));if(sem?RNG()<.5:MIN125.prob(b)>=.5||(S.t-t0>27&&MIN125.prob(b)>.25)){act('d125','congr');continue}}
  const va=(a.all||[]).filter(x=>x.via).length;via=Math.max(via,va);act('d125','avanti')}
 o.via=via;if(!S.min125){o.w=1;o.y=(S.t-t0)/4;let g=0;while(S.modal&&g++<5)act('mclose');for(let k=0;k<3&&!S.over;k++){S.modal=null;S.queue=[];if(S.screen==='gov'||S.screen==='ai'){S.tab='pan';const h=S.screen==='gov'?renderGov():renderAI();if(/NaN|undefined/.test(h))throw Error('dopo');if(nuovo&&!/id="mio155"/.test(h))throw Error('manca la mossa');act('endq')}else break}}return o}
let ix=0;for(const d of '${DF}'.split(','))for(const s of '${ST}'.split(','))for(let i=0;i<${N};i++){if(ix++%K!==W)continue;const z=['g','m','p'][i%3],L=P[z],q=L[Math.floor(i/3)%L.length];try{OUT.push(partita(q[0],q[1],d,s==='caso',BB[Math.floor(i/3)%5],i+${+arg('DA',0)},z))}catch(e){OUT.push({d,s,z,w:0,y:0,pe:0,riv:0,via:0,ep:0,err:q[0]+' '+d+' '+e.message+' '+String(e.stack).split('\\n')[1]})}}
console.log('RIS '+JSON.stringify(OUT));`);
