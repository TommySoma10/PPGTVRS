/* La commissione: emendamenti di alleati e opposizione, scelte del giocatore, testi del governo altrui.
   node bots/prova-commissione.js index.html [CS=IT,DE] [N=40 leggi per Paese] [ES=6 esempi] */
const path=require('path');const F=path.resolve(process.argv[2]||'index.html'),arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
require(path.join(__dirname,'..','th.js'))(F,`{const CS='${arg('CS','IT,DE,FR,ES,UK,US,GR2012,IT1948,SE,PL,JP,BE,CH,RO,IT1992,NL')}'.split(','),N=${+arg('N','40')},NE=${+arg('ES','6')};let seed=7;RNG=()=>{seed=(seed*1103515245+12345)%2147483648;return seed/2147483648};
const err={},ex={};const bad=(k,t)=>{err[k]=(err[k]||0)+1;(ex[k]=ex[k]||new Set()).add(t)};let ck=0;const ok=(c,k,t)=>{ck++;if(!c)bad(k,t)};
const T={leggi:0,al:0,op:0,zero:0,tipi:{},testi:new Set(),pass:{niente:0,prometti:0,tutto:0,alleati:0,scelti:0}},EX=[],R={testi:0,mie:0,pr:0,altri:0};
const fin=l=>{for(const k of ['cost','rev'])if(l[k]!=null&&!isFinite(l[k]))return false;return ['g','x','pos'].every(k=>Object.values(l[k]||{}).every(isFinite))};
const start=(c,p)=>{SETUP.cid=c;SETUP.pid=p;SETUP.mode='now';act('start');S.modal=null};
CS.forEach(c=>{if(!C[c]){bad('paese assente',c);return}start(c,C[c].gov.pm);if(!S.gov||S.gov.pm!==S.me)return;
 const L=LAWS.filter(l=>!l.ct&&!l.rep&&!l.base&&!l.elec&&lawAvail(l)&&!S.passed.includes(l.id)).sort(()=>RNG()-.5).slice(0,N),S0=JSON.stringify(S);
 L.concat(LAWS.filter(l=>/^(pn|sp|cr)_/.test(l.id)&&lawAvail(l))).forEach(l0=>{S=JSON.parse(S0);const b=composeLaw(l0,parOf(l0)?defLv(l0):null,[],AMD[l0.id]?emDef(l0.id):null);
  try{pipeEnter(b)}catch(e){bad('errore alla presentazione',c+' '+l0.id+' '+e.message);return}const it=S.pipe[0];if(!it){bad('non arriva in commissione',c+' '+l0.id);return}S.modal=null;
  T.leggi++;const A=it.ams;if(!A.length)T.zero++;A.forEach(a=>{a.cor?T.cor=(T.cor||0)+1:a.op?T.op++:T.al++;T.tipi[a.type]=(T.tipi[a.type]||0)+1;T.testi.add(a.txt);
   ok(a.txt&&a.txt.length>8&&!/undefined|NaN|\\bnull\\b/.test(a.txt+a.why),'testo rotto',c+' '+l0.id+' '+a.txt+' / '+a.why);ok(a.cor?a.p===S.me&&!a.op&&!!a.cn&&S.cur.some(z=>z.id===a.cor):a.op?govRole(a.p)<=0:govPartners().includes(a.p),'partito dalla parte sbagliata',c+' '+a.p);ok(!!S.P[a.p]&&S.seats[a.p]>0,'partito senza seggi',a.p)});
  const kk=A.filter(a=>a.type==='voce').map(a=>a.k+':'+a.to);ok(new Set(kk).size===kk.length,'due richieste uguali',c+' '+l0.id);
  ok(A.filter(a=>a.type==='opp').length<2,'frase generica ripetuta',l0.id);
  if(EX.length<NE&&A.length>4&&RNG()<.25)EX.push(c+' «'+lawName(b)+'» depositati '+it.n204+'\\n'+A.map(a=>'   '+(a.cor?'mio '+a.cn+' · ':a.op?'opp ':'all ')+pn(a.p)+(a.con?'+'+a.con.map(pn).join('+'):'')+': '+a.txt+' ('+a.why+') +'+a.bonus).join('\\n'));
  let h='';try{h=pipeCard(it);S.ui.em204=it.id+':0';h+=pipeCard(it)}catch(e){bad('scheda rotta',c+' '+l0.id+' '+e.message)}ok(!/undefined|NaN/.test(h),'scheda con testo rotto',c+' '+l0.id+' '+(h.match(/.{40}(undefined|NaN).{20}/)||[''])[0]);if(A.length)ok(/Tocca una richiesta/.test(h),'emendamenti non mostrati',c+' '+l0.id);
  const vota=()=>{const l=pipeLaw(it);ok(fin(l),'conti rotti',c+' '+l0.id);return voteLaw(l,null,{prev:true}).pass};
  const base=pipeLaw(it),so=p=>support(p,pipeLaw(it));
  it.acc={};const v0=vota();if(v0)T.pass.niente++;
  A.forEach((a,i)=>{it.acc={};const s0=so(a.p);it.acc={[i]:true};const L1=pipeLaw(it),s1=support(a.p,L1),d=Math.abs(((L1.cost||0)-(L1.rev||0))-((base.cost||0)-(base.rev||0)));ok(s1>=s0-.01||a.type==='opp'||a.cor&&s1>=s0-2.5,'accogliere fa arrabbiare chi lo chiede',c+' '+l0.id+' '+a.p+' '+a.txt+' '+(s1-s0).toFixed(2));ok(d<1.2,'emendamento che sfonda i conti',c+' '+l0.id+' '+a.txt+' '+d.toFixed(2));
   it.acc={[i]:'odg'};const s2=so(a.p);ok(s2>=s0,'promessa che peggiora',l0.id);ok(JSON.stringify(pipeLaw(it).g)===JSON.stringify(base.g),'la promessa cambia il testo',l0.id)});
  it.acc={};A.forEach((a,i)=>it.acc[i]='odg');if(vota())T.pass.prometti++;
  it.acc={};act('em204',it.id+':x:all');if(vota())T.pass.alleati++;
  it.acc={};A.forEach((a,i)=>act('em204',it.id+':'+i+':si'));if(vota())T.pass.tutto++;const ks=A.filter((a,i)=>a.type==='voce'&&it.acc[i]===true).map(a=>a.k);ok(new Set(ks).size===ks.length,'stessa voce cambiata due volte',l0.id);
  it.acc={};let y=(()=>{const q=voteLaw(pipeLaw(it),null,{prev:true}).ch[0];return q.yes-q.no})();A.forEach((a,i)=>{it.acc[i]=true;const q=voteLaw(pipeLaw(it),null,{prev:true}).ch[0];if(q.yes-q.no>y+.5)y=q.yes-q.no;else it.acc[i]=false});if(vota())T.pass.scelti++;
  it.dec204=1;try{pipeClose(it,true);ok(it.stage==='wait'&&fin(it.l),'chiusura rotta',l0.id);if(it.l.em&&AMD[l0.id])applyLaw(it.l,true)}catch(e){bad('errore alla chiusura',c+' '+l0.id+' '+e.message)}
 });
 /* quando governano altri */
 S=JSON.parse(S0);const gv=govPartners().filter(p=>p!==S.me&&S.seats[p]>0&&!S.P[p].np).slice(0,2),pp=gv.concat(PIDS().filter(p=>p!==S.me&&S.seats[p]>0&&!S.P[p].np&&govRole(p)<=0).sort((a,b)=>S.seats[b]-S.seats[a]).slice(0,3));pp.forEach(p=>{try{start(c,p)}catch(e){return}if(!S.gov||S.gov.pm===S.me||!S.P[S.me])return;const Z=JSON.stringify(S);
  LAWS.filter(l=>!l.ct&&!l.rep&&!l.base&&!l.elec&&lawAvail(l)&&!S.passed.includes(l.id)).sort(()=>RNG()-.5).slice(0,12).forEach(l0=>{S=JSON.parse(Z);S.cap=9;S.apipe=[];proposeLawAI(l0);const it=(S.apipe||[])[0];if(!it)return;R.testi++;R.altri+=(it.al204||[]).length;
   try{S.ui.ae204=it.id;const h=apipePanel();ok(!/undefined|NaN/.test(h),'pannello con testo rotto',c+' '+l0.id);ok(!/Emenda e indebolisci/.test(h),'bottone vecchio ancora visibile',c);R[govRole(S.me)>0?'da alleato':'da opposizione']=(R[govRole(S.me)>0?'da alleato':'da opposizione']||0)+1;ok(/Scrivi un emendamento/.test(h),'manca il bottone',c+' '+p+' '+l0.id);
    const M=COMM204.mie(it);R.mie+=M.length?1:0;if(M.length){const z=govRole(S.me)>0?'pa':'po';R[z]=(R[z]||0)+M.reduce((a,x)=>a+x.p,0)/M.length;R[z+'n']=(R[z+'n']||0)+1}M.forEach(x=>{R.pr+=x.p/M.length;ok(x.p>=.05&&x.p<=.9,'probabilità fuori scala',x.p)});if(M.length){const n=S.cap;act('ae204',it.id+':0');ok(S.cap===n-1&&it.done.amend===1,'emendamento non presentato',c+' '+l0.id);ok(fin(it.l),'testo rotto dopo il tuo emendamento',l0.id)}
    S.t=it.due;apipeStep();apipePanel()}catch(e){bad('errore dall’opposizione',c+' '+l0.id+' '+e.message)}})})});
const pc=x=>Math.round(100*x/T.leggi)+'%';
console.log('leggi',T.leggi,'· emendamenti per legge: alleati',(T.al/T.leggi).toFixed(1),'opposizione',(T.op/T.leggi).toFixed(1),'correnti',((T.cor||0)/T.leggi).toFixed(2),'· senza',pc(T.zero),'· testi diversi',T.testi.size,'·',JSON.stringify(T.tipi));
console.log('passano: respingendo tutto',pc(T.pass.niente),'· promettendo',pc(T.pass.prometti),'· accogliendo gli alleati',pc(T.pass.alleati),'· accogliendo tutto (anche le correnti)',pc(T.pass.tutto),'· scegliendo bene',pc(T.pass.scelti));
console.log('testi di altri governi',R.testi,'· con un emendamento per te',R.mie,'(da alleato '+(R['da alleato']||0)+', da opposizione '+(R['da opposizione']||0)+') · probabilità media: alleato',((R.pa||0)/(R.pan||1)).toFixed(2),'opposizione',((R.po||0)/(R.pon||1)).toFixed(2),'· degli altri partiti',(R.altri/Math.max(1,R.testi)).toFixed(1));
EX.forEach(e=>console.log(e));Object.entries(err).forEach(([k,v])=>console.log('##',k,v,'\\n   '+[...ex[k]].slice(0,6).join('\\n   ')));
console.log('CONTROLLI',ck,'FALLITE',Object.values(err).reduce((a,b)=>a+b,0));}`);
