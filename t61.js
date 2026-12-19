require('./th.js')(process.argv[2],`
const errs=[];const T=(n,f)=>{try{f()}catch(e){errs.push(n+': '+e.message+' '+(e.stack||'').split('\\n')[1])}};
const pm=C.IT.gov.pm;newGame('IT',pm,'now');S.cap=9;S.t=S.t;
// A budget aula
T('A',()=>{
 act('budget');console.log('modal',S.modal&&S.modal.kind);
 S.ui.bdraft={...S.budget};const l0=BL.find(x=>SPEND[x.agg]);S.ui.bdraft[l0.k]=+(S.ui.bdraft[l0.k]+.2).toFixed(2);
 S.modal={kind:'manovra',d:{...S.ui.bdraft},dem:budgetDemands()};S.modal.dem.forEach(x=>x.acc=true);
 const h=manovraModal(S.modal);console.log('btn',/data-v="open"/.test(h),/NaN|undefined/.test(h));
 act('bda','open');console.log('kind',S.modal.kind,'items',S.modal.items.length);
 const h2=render&&bdAulaModal(S.modal);console.log('html ok',!/NaN|undefined/.test(h2),h2.length);
 S.modal.items[0].push=1;act('bda','out:1');act('bda','out:1');
 const c0=S.cap;act('bda','run');console.log('res',S.modal.res&&S.modal.res.map(r=>r.pass?'Y':'N').join(''),'cap',c0,'->',S.cap);
 console.log('html2 ok',!/NaN|undefined/.test(bdAulaModal(S.modal)));
 act('bda','final');console.log('after final modal',S.modal&&S.modal.kind,'cap',S.cap,'budgetTry',S.budgetTry===S.t);
});
// B collegi
T('B',()=>{
 newGame('IT',pm,'now');S.cap=9;const d=initDraft();d.uni=37;S.ui.ld=d;
 const pl=colPlan(d);console.log('nUni',pl.nUni,'regs',pl.multi.length);
 const h=colPanel(d,CO());console.log('panel',h.length>200,!/NaN|undefined/.test(h));
 x61act('colset',pl.multi[0].id+':1');x61act('colset',pl.multi[1].id+':-1');
 const col=colFix(d.col,pl.rw,pl.nUni);console.log('col sum',Object.values(col).reduce((a,b)=>a+b,0));
 x61act('gmset',pl.multi[0].id+':cyc');x61act('gmset',pl.multi[0].id+':int');x61act('gmset',pl.multi[2].id+':cyc');x61act('gmset',pl.multi[2].id+':cyc');
 const L=buildLaw(d);console.log('L.col',!!L.col,'gm',JSON.stringify(L.gm));
 const sh=computeShares();
 for(const lw of [L,{...L,gm:null}]){let tot=0;const base=[];for(let k=0;k<30;k++){const a=allocGen(sh,lw,'C');const s=Object.values(a.seats).reduce((x,y)=>x+y,0);tot+=s;base.push(a.seats[S.me]||0)}console.log('avg total',tot/30,'me',base.reduce((x,y)=>x+y)/30)}
 console.log('designer html ok',!/NaN|undefined/.test(designer()));
});
// C corruzione
T('C',()=>{
 newGame('IT',pm,'now');S.cap=9;initPrel();
 const opp=PIDS().filter(p=>p!==S.me&&!S.P[p].np&&(S.seats[p]||0)>=8)[0];
 const h=(S.ui.rapSel=opp,rapTab());console.log('rap btns',/vscambio/.test(h),/corr:/.test(h),/destab/.test(h),!/NaN|undefined/.test(h));
 let ok=0,tot=0;for(let k=0;k<40;k++){S.negT={};S.cap=9;const s0=S.seats[S.me];negotiate('corr',opp);if(S.seats[S.me]>s0)ok++;tot++;if(S.modal)S.modal=null;if(S.queue)S.queue.length=0}
 console.log('corr succ',ok,'/',tot,'seatsMe',S.seats[S.me],'heat',S.heat);
 const sum=Object.values(S.seats).reduce((a,b)=>a+b,0);console.log('seat sum',sum,'mps',S.mps&&Object.keys(S.mps).length);
 S.negT={};S.cap=9;negotiate('vscambio',opp);S.negT={};negotiate('vscambio',opp);console.log('vd',JSON.stringify(S.vd));
 for(let k=0;k<6;k++){S.negT={};S.cap=9;negotiate('destab',opp)}console.log('unrest',JSON.stringify(S.unrest));
 for(let q=0;q<10;q++){S.modal=null;if(S.queue)S.queue.length=0;act('endq');if(S.screen==='results')act('toform')}console.log('after 10q t',S.t,'unrest',JSON.stringify(S.unrest),'heat',S.heat,'screen',S.screen);
});
// D segretario
T('D',()=>{
 for(const cid of ['IT','US','UK']){const p=C[cid].gov.pm;newGame(cid,p,'seg');console.log(cid,'seg',!!S.seg,S.seg&&JSON.stringify({m:S.seg.mem,f:S.seg.funds,c:S.seg.conf}));
  S.tab='par';const h=renderGov();console.log(' par',/Segreteria/.test(h),!/NaN|undefined/.test(h));
  S.cap=9;for(const k of ['tess','festa','fondi','quadri','l_rad']){segAct(k)}
  let q=0;for(;q<60&&S.screen!=='over';q++){S.cap=3;let g=0;while(S.modal&&g++<5){const m=S.modal;if(m.kind==='segm'&&m.k==='dir')segAct('dir:fight');else if(m.kind==='segm'&&m.k==='cong')segAct('cong:uni');else S.modal=null}
   if(S.queue)S.queue.length=0;act('endq');if(S.screen==='results')act('toform');if(S.screen==='form'||S.screen==='setup')break}
  console.log(' ended q',q,'screen',S.screen,S.over&&S.over.why,'conf',S.seg&&S.seg.conf.toFixed(1))}
});
console.log('ERRS',JSON.stringify(errs));
`);
