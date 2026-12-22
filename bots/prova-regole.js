/* Prove esatte delle regole nuove (v136 e seguenti): situazioni costruite, risultato atteso.
   Uso: node bots/prova-regole.js [index.html] */
const path=require('path');const FILE=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));
require(path.join(__dirname,'..','th.js'))(FILE,`
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'OK  ':'NO  ')+n+(x!=null?' · '+x:''))};
const R0=n=>{let s=n>>>0;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}};
const opp=cid=>{const inn=[C[cid].gov.pm,...C[cid].gov.cab,...(C[cid].gov.sup||[])];return C[cid].parties.filter(p=>!p.np&&!p.fixed&&!inn.includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0].id};
const go=(cid,gov,diff,seed)=>{R0(seed||5);SETUP.cid=cid;SETUP.pid=gov?C[cid].gov.pm:opp(cid);SETUP.mode='now';SETUP.diff=diff||'norm';act('start');S.diff=diff||'norm';S.wkmode='q';S.modal=null;S.queue=[];S.elecT=S.t+14};
const clear=()=>{S.modal=null;S.queue=[]};const f=x=>Math.round(x*100)/100;
const kinds=()=>[S.modal,...S.queue].filter(Boolean).map(m=>m.kind);
/* abbassa i sondaggi del giocatore fino alla quota voluta */
const drop=q=>{const l=S.lastRes?S.lastRes.nat[S.me]:S.startShare;for(let i=0;i<40;i++){const v=computeShares().nat[S.me];if(Math.abs(v-l*q)<.002)break;const d=Math.log(l*q/v)*.6;GROUPS.forEach(g=>me().gm[g.id]=(me().gm[g.id]||0)+d)}};
const quarters=(n,q,a)=>{const seen=[];for(let i=0;i<n;i++){drop(q);if(a!=null)GROUPS.forEach(g=>S.sat[g.id]=a);S.unity=60;if(S.rival)S.rival.str=10;endQuarter();kinds().forEach(k=>seen.push(k));if(kinds().includes('ult122'))return {i:i+1,seen};if(S.screen!=='gov')return {i:-1,seen};clear()}return {i:0,seen}};
/* 1. chi governa male */
{const r={};['easy','norm','hard'].forEach(d=>{go('IT',true,d);r[d]=quarters(6,.55,48).i});ok('voti dimezzati: arriva l’ultimatum',r.easy>=2&&r.norm>=2&&r.hard>=2&&r.easy>=r.norm,JSON.stringify(r))}
{let n=0;['IT','DE','ES','UK','PL'].forEach(c=>{go(c,true,'norm');if(quarters(6,1,50).i>0)n++});ok('chi va bene non riceve ultimatum',n===0,n+' su 5')}
{go('IT',true,'norm');const r=quarters(6,1,27);ok('gradimento crollato: ultimatum anche con voti buoni',r.i>0,r.i)}
{let n=0,k=0;Object.keys(C).filter(c=>C[c].gov&&!C[c].city&&!C[c].scen).forEach(c=>{go(c,true,'norm');if(S.const.head==='pres'){k++;if(quarters(5,.5,25).i>0)n++}});ok('un presidente eletto non si sfiducia in direzione',n===0,k+' Paesi presidenziali')}
{go('IT',true,'norm');drop(.6);openModal({kind:'ult122'});act('gv122','ult:passo');const u={...S.ult};act('mclose');S.modal=null;S.queue=[];ok('promessa: obiettivo raggiungibile ma non regalato',u.gv>computeShares().nat[S.me]&&u.gv<S.startShare&&u.due>S.t,f(computeShares().nat[S.me]*100)+'% -> '+f(u.gv*100)+'% entro '+(u.due-S.t)+' trimestri');
 const sv=JSON.stringify(S);let g=0;while(S.ult&&S.screen==='gov'&&g++<6){drop(.6);GROUPS.forEach(x=>S.sat[x.id]=30);S.unity=60;endQuarter();if(kinds().includes('sfida'))break;clear()}ok('promessa mancata: congresso',kinds().includes('sfida')&&S.ult==null,'dopo '+g+' trimestri');
 S=JSON.parse(sv);g=0;let un=0;while(S.ult&&S.screen==='gov'&&g++<6){drop(.95);GROUPS.forEach(x=>S.sat[x.id]=50);S.unity=60;S.rival.str=20;endQuarter();un=S.unity;clear()}ok('promessa mantenuta: il partito si ricompatta',S.ult==null&&un>=63,'dopo '+g+' trimestri, unità '+f(un))}
{go('IT',true,'norm');openModal({kind:'ult122'});const a=Object.values(S.gov.team).map(x=>x.comp).reduce((x,y)=>x+y,0);act('gv122','ult:rimpasto');const b=Object.values(S.gov.team).map(x=>x.comp).reduce((x,y)=>x+y,0);const h=(S.modal=null,openModal({kind:'ult122'}),renderModal());ok('rimpasto: ministri migliori, una volta sola per governo',b>a&&/ult:rimpasto" disabled/.test(h),'competenza totale '+a+' -> '+b)}
{const t=(d,role,pre)=>{go('IT',true,'norm');S.pre122={pm:pre.pm,r:pre.r,v:.3};const o=C.IT.parties.find(p=>p.id===opp('IT')).id;S.lastRes={t:S.t,nat:{...computeShares().nat,[S.me]:.3*d}};clear();formGov(o,role?[S.me]:[],[]);return kinds().includes('resa122')};
 ok('perdi governo e voti: resa dei conti',t(.8,0,{pm:1,r:1}));ok('perdi il governo ma non i voti: nessuna resa',!t(1.02,0,{pm:1,r:1}));ok('perdi voti ma resti al governo: nessuna resa',!t(.8,1,{pm:1,r:1}));ok('eri all’opposizione: vale l’impegno, non la resa',!t(.6,0,{pm:0,r:0}))}
{go('IT',false,'norm');initRival();openModal({kind:'resa122',d:.75,v:.2,p:.27,pm:1});act('gv122','resa:svolta');ok('cambio di linea: obiettivo scritto',S.conto&&S.conto.goal>.2,f(S.conto.goal*100)+'%');S.stats.elections=(S.stats.elections||0)+1;clear();openModal({kind:'resa122',d:.75,v:.2,p:.27,pm:1});ok('la volta dopo non si può ripetere',/resa:svolta" disabled/.test(renderModal()))}
{go('IT',false,'norm');initRival();const sv=JSON.stringify(S);let w=0,p=0;const N=600;for(let i=0;i<N;i++){S=JSON.parse(sv);S.rival.str=75;R0(i*7919+1);p=congP();S.modal={kind:'sfida',res:null};sfidaChoose('cong');if(!S.over)w++}ok('la probabilità scritta è quella vera',Math.abs(w/N-p)<.05,'scritta '+Math.round(p*100)+'%, ottenuta '+Math.round(w/N*100)+'%')}
/*ALTRE*/
console.log('FALLITE '+bad);`);
