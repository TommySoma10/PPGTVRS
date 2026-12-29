/* v179: ogni partito di ogni scenario ha una descrizione, tre correnti sue con tema e base validi, e le leggi le muovono */
require('../th.js')(process.argv[2]||'index.html',`
let ok=0,no=0;const T=(c,m)=>{if(c)ok++;else{no++;if(no<40)console.log('NO',m)}};
const K=Object.keys(C).filter(k=>/^[A-Z]{2}([0-9]{4})?$/.test(k)),firme={},gen={};let np=0,mano=0;
const G=GROUPS.map(g=>g.id);
PARTITI195.RIGHE.forEach(r=>{T(K.some(k=>k.slice(0,2)===r.cc&&C[k].parties.some(p=>p.id===r.id))||(SAGA171.DATI[r.cc]||{fatti:[]}).fatti.some(f=>f.n===r.id),r.cc+' '+r.id+' riga senza partito')});
K.forEach(k=>C[k].parties.filter(p=>!p.np&&!p.fixed&&p.id!=='ALT').forEach(p=>{np++;const y=2026+Math.floor((C[k].t0||0)/4),d=PARTITI195.carta(k,p.id,p,y);if(d.mano)mano++;else gen[d.k]=(gen[d.k]||0)+1;
 T(d.x&&d.c.length===3,k+p.id+' carta');d.c.forEach(c=>T(c.n&&c.v&&VALS[c.t]&&c.g.length===2&&c.g.every(g=>G.includes(g)),k+' '+p.id+' corrente '+c.n));
 T(new Set(d.c.map(c=>c.n)).size===3,k+p.id+' nomi doppi');const f=d.c.map(c=>c.n).join('/');(firme[f]=firme[f]||new Set()).add(k.slice(0,2)+p.id);
 if(d.k==='altri')console.log('senza famiglia:',k,p.id,p.fam)}));
console.log(np,'partiti;',mano,'scritti a mano;',Object.keys(firme).length,'terne diverse; la piu ripetuta',Math.max(...Object.values(firme).map(s=>s.size)));console.log(JSON.stringify(gen));
/* nessuna descrizione contiene un nome di fantasia: con i nomi reali accesi resterebbe sullo schermo */
{const N={};K.forEach(k=>C[k].parties.forEach(p=>{const c=k.slice(0,2);(N[c]=N[c]||new Set()).add(p.name);if(p.leader)N[c].add(p.leader)}));PARTITI195.RIGHE.forEach(r=>{const t=(r.x+' | '+r.c.map(o=>o.n+' | '+o.v).join(' | ')).toLowerCase();N[r.cc].forEach(n=>T(n.length<5||!t.includes(n.toLowerCase()),r.cc+' '+r.id+' contiene il nome '+n))})}
/* in partita */
K.forEach(k=>{const L=C[k].parties.filter(p=>!p.np&&!p.fixed&&p.id!=='ALT');const p=L[0].id;try{newGame(k,p,C[k].scen?'camp':'now');render();T(S.cur.every(c=>c.t&&c.g&&!/Ala moderata|Ala radicale|Ala identitaria|Area del leader/.test(c.name)),k+' correnti in partita '+S.cur.map(c=>c.name));
 T(Math.abs(S.cur.reduce((a,c)=>a+c.w,0)-1)<.01,k+' pesi');L.forEach(q=>{const h=PARTITI195.identikit(q.id,1);T(h.includes('Lo votano')&&!/undefined|NaN/.test(h),k+' '+q.id+' identikit')});T(!/undefined|NaN/.test(partyTab()),k+' scheda')}catch(e){T(0,k+' '+e.message)}});
/* effetti */
newGame('IT','PDP','now');S.gov.pm='PDP';S.gov.cab=['PDP'];let mosse=0,su=0,giu=0,n=0;LAWS.filter(l=>!l.elec&&!l.inst).forEach(l=>{n++;const e=S.cur.map(c=>PARTITI195.effetto(c,l));T(e.every(x=>x>=-5&&x<=4),'limiti '+l.id);if(e.some(x=>Math.abs(x)>=.5))mosse++;e.forEach(x=>{if(x>.5)su++;if(x<-.5)giu++})});
console.log(n,'leggi; muovono almeno una corrente:',mosse,'· su',su,'giu',giu);T(mosse>n*.5,'poche leggi muovono');
/* spazio: una volta l'anno alla base */
S.cap=9;const g0=JSON.stringify(S.mood&&S.mood.PDP||S.gm&&S.gm.PDP||{});partyAction('concedi','rad');T(S.cur195c&&S.cur195c.rad===S.t,'concedi');
/* vecchio salvataggio: senza campi nuovi */
{const s=JSON.parse(JSON.stringify(S));S.preview=null;delete s.cur195;delete s.cur195c;s.cur=s.cur.map(({t,g,v,u,...c})=>({...c,name:'Ala moderata'}));S=s;PARTITI195.vesti();T(S.cur.every(c=>c.t&&c.name!=='Ala moderata'),'vecchio salvataggio')}
/* scissione */
{const c=S.cur.find(x=>x.id==='rad');const id=splitParty(S.me,{leader:c.lead,pos:c.pos,share:.2,name:'Prova scissa'});console.log('scissione',id,id&&S.P[id]&&S.P[id].fam)}
/* storia lunga: le correnti seguono il partito mentre cambia negli anni */
Object.keys(SAGA171.DATI).forEach(c=>{const da=SAGA171.DATI[c].da,k=C[da]?da:Object.keys(C).filter(x=>x.slice(0,2)===c&&/[0-9]{4}$/.test(x)).sort()[0];try{const pid=C[k].parties.filter(p=>!p.np&&!p.fixed&&p.id!=='ALT').sort((a,b)=>b.tgt-a.tgt)[0].id;
 Object.assign(SETUP,{cid:k,pid,mode:'camp',diff:'arc',saga:c,tut:false});act('start');T(!!S.saga,c+' storia lunga non partita');const viste=new Set();const t0=S.t;[0,30,60,100,140,180,220,260].forEach(d=>{S.t=t0+d;if(S.t>0)return;PARTITI195.vesti();viste.add(S.cur.map(x=>x.name).join());T(S.cur.length===3&&S.cur.every(x=>x.t&&x.v),c+' storia '+d);S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&p!=='ALT').forEach(p=>T(!/undefined|NaN/.test(PARTITI195.identikit(p,1)),c+' '+p))});console.log('storia',c,pid,viste.size,'epoche')}catch(e){T(0,c+' storia '+e.message)}});
console.log('CONTROLLI',ok+no,'FALLITE',no);if(no)process.exitCode=1;
`);
