/* Monete (v146): gioca nei Paesi e negli scenari senza euro, apre ogni scheda, ogni legge e ogni finestra
   e segnala gli importi scritti nella moneta sbagliata.
   Uso: node bots/prova-monete.js [CS=IT1948,…] [Q=trimestri] [SOMME=1 elenca le somme senza moneta] */
const {chromium}=require('playwright');const path=require('path');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):(process.env[k]||d)};
const cs=arg('CS','IT1948,IT1976,IT1994,DE1998,JP,SE,DK,NO,CZ,PL,UK,US,CA,CH,IS').split(','),Q=+arg('Q','6');
(async()=>{const b=await chromium.launch();
const run=async L=>{const p=await b.newPage({viewport:{width:390,height:844}});const er=[];p.on('pageerror',e=>er.push(e.message));await p.goto('file://'+path.join(__dirname,'..','index.html'));const o=[];
 for(const c of L)for(const g of [1,0])o.push(await p.evaluate(({c,g,Q})=>{const o={c,bad:{},free:{},n:0,win:0,law:0,big:0,fas:0};
  const OWN={IT:'lire|lira',DE:'DM|marchi|marco|pfennig',JP:'¥|yen',SE:'kr|corone|corona',DK:'kr|corone|corona',NO:'kr|corone|corona',CZ:'Kč|corone|corona',RO:'lei|leu',IS:'kr|corone|corona',PL:'zł|złoty|grosz',UK:'£|sterlin[ae]|pence',US:'\\$|dollar[io]|centesimi',CA:'C\\$|dollar[io]|centesimi',CH:'CHF|franch?[io]|centesimi',LU:'F|franch[io]|centesimi',MT:'Lm|lir[ae] maltes[ei]|lir[ae]|centesimi',BR:'(?:R\\$|real|reais|centavos)',KR:'₩|won',AR:'(?:AR)?\\$|pesos?|centavos',AU:'A?\\$|dollar[io]|centesimi',NZ:'(?:NZ)?\\$|dollar[io]|centesimi',AL:'L|lek|qindark[aë]',SM:'€|euro|centesimi',AD:c==='AD1993'?'pta|peset[ae]|centesimi|franchi':'€|euro|centesimi'}[c.slice(0,2)];
  const ALL='pta\\b|peset[ae]\\b|€|euro\\b|lire\\b|\\bDM\\b|marchi\\b|pfennig|¥|\\byen\\b|\\bkr\\b|corone\\b|Kč|\\blei\\b|zł|grosz|£|sterline\\b|pence\\b|\\$|dollari\\b|centesimi\\b|CHF|franchi\\b';
  /* numero + moneta (o viceversa) che non è quella del Paese; e il simbolo € ovunque */
  const X=new RegExp('[\\d.,]+ ?(?:mila |mln |mld |milion[ei] di |miliard[oi] di )?('+ALL+')','g'),me=new RegExp('^('+OWN+')$'),F=/[\d.,]+ (milioni|milione|miliardi|miliardo|mln)(?! (di )?(lire|marchi|DM|¥|yen|kr|coro|zł|£|ster|C?\$|doll|CHF|fran))[^.;·]{0,30}/g;
  const see=(w,tx)=>{tx.split(/\n+|(?<=[.!?])\s/).forEach(s=>{let m;X.lastIndex=0;while(m=X.exec(s))if(!me.test(m[1]))o.bad[m[1]+' ¦ '+w+' ¦ '+s.trim().slice(0,150)]=1;if((c.startsWith('AD')?/\{c\}|NaN|undefined/:/€|\{c\}|NaN|undefined/).test(s))o.bad['€ ¦ '+w+' ¦ '+s.trim().slice(0,150)]=1;if(c.startsWith('IT1')||c==='DE1998')if(/\bBCE\b|Banca centrale europea/.test(s)&&S.t<-108)o.bad['BCE ¦ '+w+' ¦ '+s.trim().slice(0,150)]=1;(s.match(F)||[]).forEach(f=>o.free[f.replace(/[\d.,]+/,'N').trim()]=1)})};
  const wide=w=>{const a=document.getElementById('app');if(a.scrollWidth>391){o.big++;const e=[...a.querySelectorAll('*')].find(x=>x.getBoundingClientRect().right>391&&getComputedStyle(x).position!=='fixed'&&!x.closest('.tabs,.gtabs,[style*=overflow]'));if(e)o.bad['LARGO ¦ '+w+' ¦ '+e.innerText.slice(0,80)]=1}};
  const inn=[C[c].gov.pm,...C[c].gov.cab,...(C[c].gov.sup||[])];const q=C[c].parties.filter(p=>!p.np&&!p.fixed&&!inn.includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0]||C[c].parties[1];
  SETUP.cid=c;SETUP.pid=g&&C[c].gov.pm!=='TEC'?C[c].gov.pm:q.id;SETUP.mode='now';render();document.querySelectorAll('#app details').forEach(d=>d.open=true);see('prima di iniziare',document.getElementById('app').innerText.replace(/[^\n]*(1999|2002)[^\n]*/g,''));act('start');S.tut=null;
  const wins=()=>{let n=0;while((S.modal||(S.queue&&S.queue.length))&&n++<30){if(!S.modal){S.modal=S.queue.shift();render();if(!S.modal)continue}const k=S.modal.kind;const el=document.querySelector('.modal');if(el){see('finestra '+k,el.innerText);o.win++;const B=[...el.querySelectorAll('button:not([disabled])')].filter(x=>!/^(home|menu)$/.test(x.dataset.a||''));if(B.length&&n<20)B[Math.floor(Math.random()*B.length)].click();if(!B.length||n>=20){S.modal=null;render()}}else{S.modal=null}}};
  const tabs=()=>{[...new Set([...document.querySelectorAll('[data-a=tab]')].map(x=>x.dataset.v))].forEach(t=>{S.tab=t;render();const a=document.getElementById('app');a.querySelectorAll('details').forEach(d=>d.open=true);see(t,a.innerText);wide(t);o.n++})};
  wins();tabs();
  /* ogni legge, con tutte le voci aperte */
  LAWS.filter(l=>lawAvail(l)).forEach(l=>{S.ui.emo={[l.id]:1};S.ui.open={[l.id]:1};const d=document.createElement('div');let h='';try{h='<b>'+esc((parOf(l)?lawInst(l,defLv(l)):l).name)+'</b><p>'+esc(l.d||'')+'</p>'+lawCard(l,'pm')}catch(e){o.bad['ERRORE ¦ '+l.id+' '+e.message]=1}d.innerHTML=MON135.tx(h);d.style.position='absolute';d.style.left='-9999px';d.querySelectorAll('details').forEach(x=>x.open=true);see('legge '+l.id,d.innerHTML.replace(/<[^>]+>/g,' ⁣').replace(/\s+/g,' '));o.law++});S.ui.emo={};S.ui.open={};
  /* il fascicolo: le leggi con importi, in tutte e cinque le fasi, come si vedono al governo */
  if(g){const s0=S;S=JSON.parse(JSON.stringify(S));try{S.camp=null;S.form=null;S.modal=null;S.queue=[];S.over=null;if(!S.gov||S.gov.pm!==S.me){formGov(S.me,[],[]);S.modal=null;S.queue=[]}S.screen='gov';S.tab='leg';
   LAWS.filter(l=>lawAvail(l)&&(parOf(l)||AMD[l.id])&&/€|cent|zł|kr|¥|£|\$|euro|mil/i.test(JSON.stringify([parOf(l),AMD[l.id]]))).slice(0,45).forEach(l=>{for(let i=0;i<5;i++){S.ui.dr=l.id;S.ui.drs=i;render();const a=document.getElementById('app');if(i===0&&!a.querySelector('.drpage')){o.bad['fascicolo chiuso ¦ '+l.id]=1;break}see('fascicolo '+l.id+' '+(i+1),a.innerText);wide('fascicolo '+l.id+' '+(i+1));o.fas++}})}finally{S=s0;render()}}
  [...GEV,...OEV].forEach(e=>{try{if(e.id==='euro99'&&!C[c].mon?.era)return;const x=e.ctx?e.ctx():{};evt('evento '+e.id,part(String(e.t)+'. '+(typeof e.tx==='function'?e.tx(x):e.tx)+' '+(typeof e.ch==='function'?e.ch(x):e.ch).map(y=>y[0]).join('. ')))}catch(q){}});
  function evt(w,tx){if(!/undefined|NaN/.test(tx))see(w,tx)}
  function part(t){return MON135.part(t)}
  S.modal={kind:'help'};render();see('guida',document.querySelector('.modal').innerText.replace(/Tasse e moneta[\s\S]*?(?=\n\n|$)/,''));S.modal=null;render();
  for(let i=0;i<Q&&!S.over;i++){if(S.cap>0){const cand=[...document.querySelectorAll('#app button[data-a=propose]:not([disabled]),#app button[data-a=creform]:not([disabled]),#app button[data-a=oact]:not([disabled])')];if(cand.length){cand[Math.floor(Math.random()*cand.length)].click();wins()}}
   S.form=null;const t0=S.t;endQuarter();if(c==='DE1998'&&S.t>=-108){render();wins();if(!S.camp)break}render();wins();if(S.camp){let h=0;while(S.camp&&h++<14){see('campagna',document.getElementById('app').innerText);wide('campagna');[...document.querySelectorAll('[data-a=cmtab],[data-a=ctab]')].map(x=>[x.dataset.a,x.dataset.v]).forEach(([a,v])=>{act(a,v);see('campagna '+v,document.getElementById('app').innerText);wide('campagna '+v)});endWeek();render();wins()}}
   if(S.form||!S.gov){if(S.form)see('formazione',document.getElementById('app').innerText);S.form=null;if(!S.gov){const t=[...S.plist].sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];formGov(t,[],[])}S.screen=S.gov.pm===S.me?'gov':'ai';render();wins()}}
  tabs();return o},{c,g,Q}));
 return {o,er}};
const N=4,P=await Promise.all([...Array(N)].map((_,i)=>run(cs.filter((_,j)=>j%N===i))));await b.close();
const A=P.flatMap(x=>x.o),er=P.flatMap(x=>x.er);let bad=0;const H={};A.forEach(x=>Object.keys(x.bad).forEach(k=>(H[k]=H[k]||new Set()).add(x.c)));
Object.keys(H).sort().forEach((k,i)=>{bad++;if(i<+arg('MAX','60'))console.log('   ['+[...H[k]].join(',')+'] '+k)});
if(arg('SOMME','')){const F={};A.forEach(x=>Object.keys(x.free).forEach(k=>(F[k]=F[k]||new Set()).add(x.c)));console.log('## somme senza moneta');Object.keys(F).sort().forEach(k=>console.log('   ['+[...F[k]].slice(0,4).join(',')+'] '+k))}
const s=k=>A.reduce((a,x)=>a+x[k],0);
console.log((bad?'NO  ':'OK  ')+'ogni importo nella moneta del Paese e dell’epoca · '+bad+' casi in '+s('n')+' schermate, '+s('law')+' leggi aperte, '+s('fas')+' pagine di fascicolo, '+s('win')+' finestre, '+cs.length+' Paesi e scenari');
console.log((er.length?'NO  ':'OK  ')+'nessun errore · '+er.slice(0,3).join(' | '));console.log('FALLITE '+((bad?1:0)+(er.length?1:0)))})();
