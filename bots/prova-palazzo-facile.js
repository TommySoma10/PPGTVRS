/* v177: gli aiuti di Arcade e Facile valgono solo per chi guida il governo; Normale e Difficile restano com'erano. node bots/prova-palazzo-facile.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]),`(function(){let ko=0,n=0;const va=(c,...x)=>{n++;if(!c){ko++;console.log('NO',...x)}};
const via=(d,pm)=>{newGame('DE',C.DE.gov.pm,'now');S.diff=d;S.screen='gov';S.modal=null;S.queue=[];if(!pm){S.gov.pm=S.plist.find(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed);S.screen='ai'}};
for(const d of ['norm','hard','arc','easy'])for(const pm of [1,0]){const aiuto=pm&&/arc|easy/.test(d),w=d+(pm?' premier':' opposizione');via(d,pm);
 GROUPS.forEach(g=>S.sat[g.id]=60);satAll(-10);va(aiuto?S.sat.gio>50.5:Math.abs(S.sat.gio-50)<1e-9,w,'satAll',S.sat.gio);S.sat.gio=60;satG({gio:-10});va(aiuto?S.sat.gio>50.5:S.sat.gio<50.5,w,'satG',S.sat.gio);S.sat.gio=50;satG({gio:4});va(Math.abs(S.sat.gio-54)<1e-9,w,'i premi non cambiano',S.sat.gio);
 va(Math.abs(VERSO194(3,40)-.24)<1e-9===!aiuto,w,'tendenza',VERSO194(3,40));va(OPT('cap',3)===(d==='arc'&&pm?4:3),w,'capitale',OPT('cap',3));
 if(pm){S.t=3;S.cap=5;S.budgetT=-99;S.budgetTry=null;const v=voteLaw;voteLaw=function(){const r=v.apply(this,arguments);r.pass=false;return r};submitBudget({...S.budget});voteLaw=v;S.modal=null;va(/Sessione di bilancio: la manovra/.test(budgetTab())===aiuto,w,'manovra bocciata da ripresentare')}}
console.log('controlli',n,'palazzo-facile FALLITE',ko)})()`);
