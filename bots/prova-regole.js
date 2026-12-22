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
{go('IT',false,'norm');initRival();const sv=JSON.stringify(S);let w=0,p=0;const N=600;for(let i=0;i<N;i++){S=JSON.parse(sv);S.rival.str=75;R0(i*7919+1);p=congP();S.modal={kind:'sfida',res:null};sfidaChoose('cong');if(!S.over&&!S.dopo125)w++}ok('la probabilità scritta è quella vera',Math.abs(w/N-p)<.05,'scritta '+Math.round(p*100)+'%, ottenuta '+Math.round(w/N*100)+'%')}
/* 2. vicende dell'opposizione: ogni scelta di ogni tappa, in quattro Paesi */
{const cov={},tot={},no=[];let n=0,seen=0,chips=0,chn=0;const T0=Date.now();const need=()=>Object.keys(tot).filter(k=>!cov[k]).length;
 const play=(cid,x,force)=>{clear();const inn=S.t;S.cap=9;if(x.cond&&!force&&!x.cond())return false;let c;try{c=x.ctx?x.ctx():{}}catch(e){return false}if(x.cond&&force&&!x.cond())return false;
  S.arc={id:x.id,i:0,w:0,gk:S.gov.pm+'|'+(S.gov.since==null?'':S.gov.since),ctx:c,hist:[]};let g=0;
  while(S.arc&&g++<6){const st=x.stages[S.arc.i];if(st.go)st.go(S.arc.ctx);S.cap=9;S.modal={kind:'arc123',res:null};const h=renderModal(),L=st.ch(S.arc.ctx);if(/undefined|NaN|>null|null<|\\[object/.test(h))no.push(x.id+S.arc.i+' testo');if(L.length<2)no.push(x.id+S.arc.i+' una sola scelta');
   if(!L.some(o=>!o[3]&&(!o[4]||o[4]())))no.push(x.id+S.arc.i+' nessuna scelta gratuita');
   L.forEach((o,i)=>tot[x.id+S.arc.i+i+o[0].split(' ')[0]]=1);const f=L.map((o,i)=>[i,(cov[x.id+S.arc.i+i+o[0].split(' ')[0]]||0)+(o[4]&&!o[4]()?999:0)+Math.random()*.5]).sort((a,b)=>a[1]-b[1])[0][0];
   const k=x.id+S.arc.i+f+L[f][0].split(' ')[0],m=S.modal;act('arc123',String(f));cov[k]=(cov[k]||0)+1;n++;
   if(S.modal===m){if(typeof m.res!=='string'||!m.res)no.push(k+' senza esito');else{chn++;if(m.fx)chips++;const r=renderModal();if(/undefined|NaN|\\[object/.test(r))no.push(k+' esito');if(!m.end&&S.arc&&!x.stages[S.arc.i])no.push(k+' tappa inesistente')}}
   if(S.screen!=='ai')break;clear()}
  S.arc=null;return true};
 const met={};for(let k=0;k<6;k++)['IT','ES','DE','GR'].forEach(cid=>{go(cid,false,'norm',11+k*7);const base=JSON.stringify(S);ARC123.forEach(x=>{for(let j=0;j<4;j++){S=JSON.parse(base);if(j>1){S.unity=50;if(!S.rival)S.rival={name:newName(),ch:6,str:40,pos:[...me().pos]};govPartners().forEach(p=>{if(S.gov.psat[p]!=null)S.gov.psat[p]=35})}if(play(cid,x))met[x.id]=(met[x.id]||0)+1}})});
 ok('vicende: tutte incontrate',ARC123.every(x=>met[x.id]),ARC123.filter(x=>!met[x.id]).map(x=>x.id).join(',')||ARC123.length+' vicende');
 ok('vicende: ogni scelta risponde e ha testo',!no.length,[...new Set(no)].slice(0,6).join(' | ')||n+' scelte premute, '+Object.keys(cov).length+' diverse');
 ok('vicende: nessuna scelta mai provata',need()===0,Object.keys(tot).filter(k=>!cov[k]).join(' | ').slice(0,200));
 ok('vicende: gli effetti si leggono dopo la scelta',chips/chn>.6,Math.round(100*chips/chn)+'% con effetti immediati')}
{/* i seggi si spostano davvero e il totale non cambia */
 go('IT',false,'norm');const a=Object.values(S.seats).reduce((x,y)=>x+y,0),m0=S.seats[S.me];const x=ARC123.find(q=>q.id==='casacca'),c=x.ctx();S.arc={id:'casacca',i:0,w:0,gk:S.gov.pm+'|'+(S.gov.since==null?'':S.gov.since),ctx:c,hist:[]};S.modal={kind:'arc123',res:null};act('arc123','1');ok('casacca: i seggi si spostano e il totale resta',S.seats[S.me]===m0+c.n&&Object.values(S.seats).reduce((x,y)=>x+y,0)===a,m0+' → '+S.seats[S.me])}
/* 3. persone: caratteri, promesse, trame, scene */
{let dup=0,few=0,n=0;Object.keys(C).filter(c=>C[c].gov&&!C[c].city&&!C[c].scen).slice(0,14).forEach(c=>[1,0].forEach(g=>{go(c,!!g,'norm');const L=PPL124.list();n++;if(new Set(L.map(p=>p.n)).size!==L.length)dup++;if(L.length<4||new Set(L.map(p=>p.tr)).size<4)few++}));ok('persone: nomi unici e caratteri diversi',!dup&&!few,n+' partite')}
{go('IT',true,'norm');const L=PPL124.list(),p=L.find(x=>!Object.values(S.gov.team).some(t=>t.nm===x.n)&&(S.mps.find(m=>m.n===x.n)||{}).role==null);p.pr=S.t+1;p.b=60;const b0=p.b;endQuarter();endQuarter();ok('persone: la promessa tradita si paga',p.b<b0-15&&!p.pr,f(b0)+' → '+f(p.b))}
{go('IT',true,'norm');const L=PPL124.list(),p=L.find(x=>x.tr!=='leal');S.rival={name:'Vecchio Sfidante',ch:5,str:30,pos:[0,0,0]};p.plot=99;p.am=5;p.b=5;p.st=55;endQuarter();ok('persone: chi trama fino in fondo ti sfida',S.rival.name===p.n&&S.rival.str>=50&&!S.ppl.some(x=>x.n===p.n),S.rival.name+' '+f(S.rival.str))}
{go('IT',true,'norm');S.unity=42;initRival();S.rival.str=60;PPL124.list().forEach(p=>{p.b=70;p.plot=0});const a=congP();S.ppl.forEach(p=>{p.b=20});const b=congP();ok('persone: contano in un congresso',a>b+.03,f(b)+' → '+f(a))}
{const cov={},no=[];let n=0;for(let k=0;k<10;k++)['IT','DE','ES'].forEach(cid=>[1,0].forEach(g=>{go(cid,!!g,'norm',40+k*3);PPL124.list();S.ppl[0].plot=60;S.ppl[0].tr='amb';S.ppl[0].am=5;S.ppl[1].tr='leal';S.ppl[1].b=70;S.ppl[2].her=1;S.ppl[2].st=70;S.ppl[3].tr='tec';S.ppl[3].b=30;initRival();S.rival.str=40;const base=JSON.stringify(S);
 PPL124.SC.forEach(s=>{for(let i=0;i<3;i++){S=JSON.parse(base);const c=s.c();if(!c)continue;const o=s.ch(c)[i];if(!o)continue;S.cap=5;S.modal={kind:'pers124',s:s.id,c,res:null};const h=renderModal(),m=S.modal;act('pers124',String(i));n++;cov[s.id+i]=1;if(/undefined|NaN|>null|null</.test(h)||S.modal!==m||typeof m.res!=='string'||/undefined|NaN/.test(renderModal()))no.push(s.id+i)}})}));
 const all=PPL124.SC.flatMap(s=>[0,1,2].map(i=>s.id+i)),mis=PPL124.SC.filter(s=>!cov[s.id+0]).map(s=>s.id);ok('persone: ogni scena e ogni scelta rispondono',!no.length&&!mis.length,no.concat(mis).slice(0,6).join(' | ')||n+' scelte, '+Object.keys(cov).length+' diverse')}
{/* i colloqui */go('IT',true,'norm');const no=[];let n=0;const base0=(PPL124.list(),S.ppl.forEach(p=>{p.plot=50}),JSON.stringify(S));['asc','pro','inc','ere','str','all'].forEach(k=>S.ppl.map((p,i)=>i).forEach(i=>{S=JSON.parse(base0);const p=S.ppl[i];S.cap=5;act('per124','apri:'+p.n);const h=renderModal();if(/undefined|NaN/.test(h))no.push('testo '+p.n);if(!new RegExp('data-v="'+k+'" >').test(h))return;act('per124',k);n++;const r=renderModal();if(/undefined|NaN/.test(r)||!S.modal)no.push(k)}));ok('persone: ogni colloquio risponde',!no.length&&n>20,no.slice(0,5).join(' | ')||n+' colloqui')}
/*ALTRE*/
console.log('FALLITE '+bad);`);
