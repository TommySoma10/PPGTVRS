/* v177: gli aiuti di Arcade e Facile valgono solo per chi guida il governo; Normale e Difficile restano com'erano. node bots/prova-palazzo-facile.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]),`(function(){let ko=0,n=0;const va=(c,...x)=>{n++;if(!c){ko++;console.log('NO',...x)}};
const via=(d,pm)=>{newGame('DE',C.DE.gov.pm,'now');S.diff=d;S.screen='gov';S.modal=null;S.queue=[];if(!pm){S.gov.pm=S.plist.find(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed);S.screen='ai'}};
for(const d of ['norm','hard','arc','easy'])for(const pm of [1,0]){const aiuto=pm&&/arc|easy/.test(d),w=d+(pm?' premier':' opposizione');via(d,pm);
 GROUPS.forEach(g=>S.sat[g.id]=60);satAll(-10);va(aiuto?S.sat.gio>50.5:Math.abs(S.sat.gio-50)<1e-9,w,'satAll',S.sat.gio);S.sat.gio=60;satG({gio:-10});va(aiuto?S.sat.gio>50.5:S.sat.gio<50.5,w,'satG',S.sat.gio);S.sat.gio=50;satG({gio:4});va(Math.abs(S.sat.gio-54)<1e-9,w,'i premi non cambiano',S.sat.gio);
 /* il voto non deve accorgersi degli aiuti: stessa partita, stessi colpi, stesse quote di Normale */
 {const q=dd=>{via(dd,pm);for(let i=0;i<12;i++){satAll(-3);satG({gio:-4,pen:2,lav:-1});GROUPS.forEach(g=>S.sat[g.id]=clamp(S.sat[g.id]+VERSO194(3,S.sat[g.id],g.id),0,100))}return {v:computeShares().nat[C.DE.gov.pm],a:approval()}},x=q(d),y=q('norm');va(Math.abs(x.v-y.v)<1e-9,w,'gli aiuti spostano il voto',x.v,y.v);va(aiuto?x.a>y.a+5:Math.abs(x.a-y.a)<1e-9,w,'gradimento',x.a,y.a);via(d,pm)}
 va(Math.abs(VERSO194(3,40)-.24)<1e-9===!aiuto,w,'tendenza',VERSO194(3,40));va(OPT('cap',3)===(d==='arc'&&pm?5:3),w,'capitale',OPT('cap',3));
 if(pm){S.t=3;S.cap=5;S.budgetT=-99;S.budgetTry=null;const v=voteLaw;voteLaw=function(){const r=v.apply(this,arguments);r.pass=false;return r};submitBudget({...S.budget});voteLaw=v;S.modal=null;va(/Sessione di bilancio: la manovra/.test(budgetTab())===aiuto,w,'manovra bocciata da ripresentare')}}
console.log('controlli',n,'palazzo-facile FALLITE',ko)})()`);
