/* Scheda Governo: tutte le mosse, tutte le scelte, in tutti i Paesi e scenari; emergenze, vendite, ricorsi, limiti, cambio di governo.
   node bots/prova-mosse.js index.html [PARTE=1/2] */
const P=(process.argv.find(a=>a.startsWith('PARTE='))||'PARTE=1/1').slice(6).split('/').map(Number);global.PARTE=P;
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`(function(){let ok=0,ko=0;const ex={};const T=(c,m,x)=>{if(c)ok++;else{ko++;ex[m]=ex[m]||[];if(ex[m].length<4)ex[m].push(x)}};
const D=GOV222,[pa,di]=global.PARTE,K=Object.keys(C).filter(k=>!C[k].city).filter((_,i)=>i%di===pa-1);
const bad=h=>/\\b(undefined|NaN|null|Infinity)\\b/.test(String(h).replace(/<[^>]*>/g,' ')),testo=h=>String(h).replace(/<[^>]*>/g,' ');
const finiti=()=>GROUPS.every(g=>isFinite(S.sat[g.id])&&S.sat[g.id]>=0&&S.sat[g.id]<=100)&&isFinite(E().def)&&isFinite(E().u)&&isFinite(S.unity)&&Object.values(S.gov.psat||{}).every(isFinite);
const pulito=()=>{S.modal=null;S.queue=[];S.screen='gov';S.over=null};
/* i testi, una volta sola */
if(pa===1){const id=new Set();D.D.forEach(x=>{T(!id.has(x.id),'doppione',x.id);id.add(x.id);T(x.o.length>=2&&x.o.length<=3,'due o tre scelte',x.id);T(MINS.some(m=>m[0]===x.m),'ministero',x.id);
 T(!x.cc||x.cc.slice(1).split(',').every(c=>C[c]),'Paesi esistenti',x.id+x.cc);
 x.o.forEach((o,i)=>{const g=Object.values(o.f.g);T(o.n&&o.e&&/[.!?]$/.test(o.e),'testo completo',x.id+i);T(g.every(v=>isFinite(v)&&Math.abs(v)<=3.2),'effetti piccoli',x.id+i);T(!(g.length&&g.every(v=>v>0)&&!o.f.c&&!o.f.ris&&!o.f.uni&&!o.f.un),'niente regali: solo vantaggi e nessun prezzo',x.id+i)})})}
let firmate=0,paesi=0;const viste=new Set();
K.forEach(cid=>{let pm;try{pm=C[cid].gov&&C[cid].gov.pm||C[cid].parties[0].id;Object.assign(SETUP,{cid,pid:pm,mode:'now',saga:null});newGame(cid,pm,'now')}catch(e){T(0,'avvio',cid+e.message);return}
 if(!S.gov)return;paesi++;S.screen='gov';S.gov.pm=S.me;pulito();S.ui={};
 act('tab','dec');let h=renderGov();T(S.tab==='dec'&&/data-v="dec">Mosse/.test(h)&&/Ministri/.test(h)&&/Esteri/.test(h)&&!bad(h),'scheda',cid);T(['tavolo','summit','media','reshuffle'].every(k=>h.includes('data-a="gact" data-v="'+k+'"')),'le mosse di prima ci sono tutte',cid);
 act('tab','pan');h=renderGov();T(/Vai alle mosse di governo/.test(h)&&!/<h3>Azioni di governo/.test(h)&&!bad(h),'Situazione rimanda alle mosse',cid);T((h.match(/<div\\b/g)||[]).length===(h.match(/<\\/div>/g)||[]).length,'Situazione: riquadri chiusi',cid);
 act('tab','min');T(/I ministri|Nessun governo/.test(renderGov()),'ministri',cid);act('tab','est');T(!bad(renderGov()),'esteri',cid);act('tab','dec');
 const V=D.D.filter(D.qui);T(V.length>=(S.t<-200?10:20),'abbastanza mosse',cid+' '+V.length);
 V.forEach(x=>{viste.add(x.id);S.ui.decm=x.m;S.ui.dec=x.id;const hh=D.decTab();T(!bad(hh)&&x.o.every(o=>hh.includes(esc(o.n))),'mossa aperta',cid+x.id);
  x.o.forEach((o,i)=>{const d=D.G();d.q={t:-1e9,k:0};d.cd={};d.n={};S.cap=3;pulito();const s0={...S.sat},def0=E().def;const r=D.fai(x.id,i);firmate++;T(r&&S.cap===2,'firma: costa un punto',cid+x.id+i);T(finiti(),'valori sani',cid+x.id+i);
   Object.entries(o.f.g).forEach(([g,v])=>{const a=S.sat[g]-s0[g];if(s0[g]>5&&s0[g]<95)T(a*v>0,'chi ci guadagna e chi ci perde',cid+x.id+i+g+a)});if(o.f.c>=.04)T(E().def>def0,'il costo va nei conti',cid+x.id+i);if(o.f.r>=.04)T(E().def<def0,'le entrate vanno nei conti',cid+x.id+i);
   T(!D.fai(x.id,i),'non si ripete subito',cid+x.id);T(o.f.una?!d.L.some(z=>z.id===x.id):d.L[0]&&d.L[0].id===x.id,'in vigore',cid+x.id+i);T(!bad(D.decTab()),'dopo la firma',cid+x.id+i)})});
 /* al massimo tre, mai senza capitale */
 {const d=D.G();d.q={t:-1e9,k:0};d.cd={};d.n={};S.cap=9;const n=V.filter(x=>D.fai(x.id,0)).length;T(n===3&&S.cap===6,'tre a trimestre',cid+n);d.q.t=-1e9;d.cd={};S.cap=0;T(!D.fai(V[0].id,0),'senza capitale niente',cid)}
 /* ritirare */
 {const d=D.G();S.cap=2;const n=d.L.length;act('decvia','0');T(d.L.length===n-1&&S.cap===1&&finiti(),'ritirare',cid)}
 /* un ministro bravo rende di più e sbaglia meno */
 {const x=V.find(x=>x.o.some(o=>o.f.ris))||V[0],m=S.gov.team&&S.gov.team[x.m];if(m){const c=m.comp;m.comp=1;const a=D.resa(x),r1=D.rischio({ris:20},x.m);m.comp=5;T(D.resa(x)>a&&D.rischio({ris:20},x.m)<r1,'conta il ministro',cid);m.comp=c}}
 /* emergenze e vendite */
 for(let i=0;i<3;i++){const d=D.G(),c=D.calamita();if(c){d.cal={k:c[0],n:c[1],x:c[2],r:CO().regions.filter(r=>!r.fixed)[0].id,t:Math.floor(S.t)};S.cap=2;const h=D.decTab();T(/Aspetta la tua firma/.test(h)&&!bad(h)&&todoItems().some(x=>x[2]==='dec'),'emergenza a schermo',cid+c[0]);act('decurg','cal:'+i);T(!d.cal&&S.cap===1&&finiti()&&!bad(D.decTab()),'emergenza decisa',cid+i)}
  d.off={c:'il porto principale',h:'Un fondo americano',t:Math.floor(S.t)};S.cap=2;T(!bad(D.decTab()),'vendita a schermo',cid);act('decurg','off:'+i);T(!d.off&&S.cap===1&&finiti(),'vendita decisa',cid+i)}
 /* dodici trimestri da capo del governo, poi si passa la mano */
 const me_=S.me;for(let q=0;q<4;q++){pulito();S.gov.pm=me_;S.elecT=S.t+9;S.cap=4;V.slice(q*3,q*3+3).forEach(x=>D.fai(x.id,0));try{endQuarter()}catch(e){T(0,'trimestre',cid+e.message);break}pulito();if(!S.gov)break;T(finiti(),'trimestre sano',cid+q)}
 if(S.gov){S=JSON.parse(JSON.stringify(S));pulito();const alt=CO().parties.find(p=>p.id!==me_&&S.P[p.id]&&!S.P[p.id].np);if(alt){S.gov.pm=me_;D.passo();const sat0={...S.sat};S.gov.pm=alt.id;S.gov.cab=[];S.gov.sup=[];S.screen='ai';D.passo();T(!D.G().L.length,'il nuovo governo riparte da zero',cid);T(finiti(),'passaggio sano',cid);
  for(let q=0;q<14&&D.G().ai.length<2;q++){S.t++;D.passo()}act('tab','dec');render();const h=renderAI();T(S.tab==='dec'&&/Decisioni/.test(h)&&/Le decisioni del governo/.test(h)&&!bad(h),'scheda all’opposizione',cid);T((h.match(/<div\\b/g)||[]).length===(h.match(/<\\/div>/g)||[]).length,'opposizione: riquadri chiusi',cid);
  act('tab','min');render();{const m=renderAI();T(S.tab==='min'&&/I ministri|Nessun governo/.test(m)&&!bad(m),'ministri all’opposizione',cid)}act('tab','dec');
  const a=D.G().ai[0];if(a){a.ris=.5;S.cap=3;const n=D.G().ai.length;pulito();S.screen='ai';S.gov.pm=alt.id;act('decric','0');T(S.cap===2&&(D.G().ai.length===n-1||a.fatto),'ricorso',cid);T(!bad(D.altri()),'dopo il ricorso',cid)}}}
});
if(di===1)D.D.forEach(x=>T(viste.has(x.id),'mossa mai disponibile',x.id));
console.log('PROVA MOSSE: parte',pa+'/'+di,'Paesi e scenari',paesi,'mosse',D.D.length,'firme',firmate,'controlli',ok+ko,'FALLITE',ko,JSON.stringify(ex).slice(0,1500))})()`);
