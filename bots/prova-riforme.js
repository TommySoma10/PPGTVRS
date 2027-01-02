/* Grandi riforme: tre decreti, nodi, rinvii, fermate, eredità tra governi, conti che tornano quando si abroga. Uso: node bots/prova-riforme.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`
const errs=[],bad=(c,t)=>{if(!c)errs.push(t)};let fin=0;
const RS=LAWS.filter(l=>/^rs_/.test(l.id));bad(RS.length>=20,'almeno venti riforme');
RS.forEach(l=>{const r=RS214.R[l.id];bad(r&&r.d.length===3&&r.o.length===3&&r.t&&r.x,'testi '+l.id);bad((AMD[l.id]||{it:[]}).it.length>=4,'emendamenti '+l.id);bad(l.cap===3,'costo '+l.id)});
const PAESI=Object.keys(C).filter(k=>!C[k].city&&!/\\d/.test(k)&&C[k].parties);
/* ogni Paese ne ha almeno dieci */
PAESI.forEach(c=>{const p=C[c].parties.find(x=>!x.np&&!x.fixed);newGame(c,p.id,'now');const n=RS.filter(l=>lawAvail(l)).length;bad(n>=10,c+' solo '+n+' riforme')});
const premier=(c,p)=>{newGame(c,p,'now');S.seats={...S.seats};const t=Object.values(S.seats).reduce((a,b)=>a+b,0);Object.keys(S.seats).forEach(k=>S.seats[k]=k===p?t:0);S.gov={...S.gov,pm:p,cab:[],sup:[],psat:{}};S.screen='gov';S.elecT=S.t+40;S.queue=[];S.modal=null;S.cap=9};
const passa=id=>applyLaw(composeLaw(getLaw(id),null,[]),true);
/* ---------- fino in fondo, con ogni stile; poi si abroga e i conti tornano com'erano ---------- */
const gov=[['IT','PDP'],['DE',C.DE.parties[0].id],['LU','LCS'],['IS','ISF'],['MT','MPL'],['AD','ADA'],['AU','ALP'],['NZ','NNP'],['AL','PSA'],['SM','DCS'],['BR','PTB'],['KR','DPK'],['AR','LLA'],['FR',C.FR.parties[0].id],['RO',C.RO.parties[0].id]];
let w=0;RS.forEach((l,i)=>[0,1,2,3].forEach(stile=>{const [c,p]=gov[(i+stile)%gov.length];try{premier(c,p);const m0={...M()},g0=S.gr||0;passa(l.id);const x=S.rs214[l.id];bad(x&&x.f===.2,'parte al 20% '+l.id);
 const f0=M().cost-m0.cost-(M().rev-m0.rev);let nodi=0;
 for(let q=0;q<34&&x.s==='corso';q++){S.t++;S.cap=5;S.modal=null;S.queue=[];RS214.passo();if(S.modal&&S.modal.id==='rs214'){w++;const h=renderModal();bad(!/undefined|NaN|\\bnull\\b/.test(h),'finestra '+l.id+' '+(h.match(/.{30}(undefined|NaN|\\bnull\\b).{20}/)||[''])[0]);const ev=evById('rs214');if(S.rs214c.nodo)nodi++;eventChoose(Math.min(stile,ev.ch.length-1));bad(typeof S.modal.res==='string'&&S.modal.res.length>20&&!/undefined|NaN/.test(S.modal.res),'esito '+l.id+': '+S.modal.res);const h2=renderModal();bad(!/undefined|NaN/.test(h2),'dopo '+l.id)}S.tab='eco';const k=ecoTab();bad(!/undefined|NaN/.test(k)&&/id="rs214"/.test(k),'scheda '+l.id)}
 bad(x.s==='fatta','non finisce '+l.id+' stile '+stile+' '+JSON.stringify([x.k,x.t,S.t]));bad(Math.abs(x.f-1)<.01,'somma parti '+x.f);bad(nodi>=1,'nodo mai visto '+l.id);if(stile===1)bad(x.q>.5,'con cura resta '+x.q);fin++;
 revertLaw(getLaw(l.id),1);const d={c:M().cost-m0.cost,r:M().rev-m0.rev,g:M().gpot+(S.gr||0)-m0.gpot-g0,u:M().ustar-m0.ustar};Object.entries(d).forEach(([k,v])=>bad(Math.abs(v)<.02,'abrogata '+l.id+' resta '+k+' '+v.toFixed(3)))}catch(e){errs.push(l.id+' '+e.stack.slice(0,250))}}));
/* ---------- la fretta costa, la cura rende ---------- */
{const q={};[0,1,3].forEach(s=>{premier('IT','PDP');passa('rs_contratto');const x=S.rs214.rs_contratto;for(let i=0;i<24&&x.s==='corso';i++){S.t++;S.cap=5;S.modal=null;S.queue=[];RS214.passo();if(S.modal&&S.modal.id==='rs214')eventChoose(S.rs214c.nodo?1:Math.min(s,evById('rs214').ch.length-1))}q[s]=x.q});bad(q[1]>q[0]&&q[0]>q[3]-.001,'cura '+q[1]+' fretta '+q[0]+' rinvii '+q[3]);console.log('quanto resta: con cura',q[1].toFixed(2),'in fretta',q[0].toFixed(2),'rinviando',q[3].toFixed(2))}
/* ---------- più di due insieme: parte più debole ---------- */
{premier('IT','PDP');['rs_contratto','rs_casa','rs_codici'].forEach(passa);bad(S.rs214.rs_codici.q<.9&&S.rs214.rs_casa.q===1,'terza riforma più debole');}
/* ---------- fermarla ---------- */
{premier('IT','PDP');passa('rs_casa');act('rs214n','rs_casa');bad(/rs214f/.test(ecoTab()),'conferma');act('rs214f','rs_casa');bad(S.rs214.rs_casa.s==='ferma','fermata');S.t+=5;S.modal=null;RS214.passo();bad(!S.modal,'ferma: nessun decreto')}
/* ---------- governi degli altri, e chi arriva dopo ---------- */
{const o={};for(let i=0;i<60;i++){premier('IT','PDP');const a=PIDS().find(p=>p!=='PDP');S.gov.pm=a;passa(RS[i%RS.length].id);const x=S.rs214[RS[i%RS.length].id];for(let q=0;q<24&&x.s==='corso';q++){S.t++;S.modal=null;S.queue=[];RS214.passo();if(S.modal)errs.push('finestra a chi non governa')}o[x.s]=(o[x.s]||0)+1}console.log('governi degli altri',JSON.stringify(o));bad(o.fatta>=50,'gli altri finiscono')}
[0,1,2].forEach(k=>{premier('IT','PDP');const a=PIDS().find(p=>p!=='PDP');S.gov.pm=a;passa('rs_vita');S.gov.pm='PDP';S.t++;S.modal=null;RS214.passo();bad(S.modal&&S.modal.id==='rs214e','eredità');const h=renderModal();bad(!/undefined|NaN/.test(h),'eredità testo');eventChoose(k);const x=S.rs214.rs_vita;bad(k===0?x.pm==='PDP'&&x.s==='corso':k===1?x.s==='ferma':x.s==='via'&&!S.passed.includes('rs_vita'),'eredità scelta '+k)});
/* ---------- il salvataggio tiene tutto ---------- */
{premier('IT','PDP');passa('rs_casa');const z=JSON.parse(JSON.stringify(S.rs214));bad(z.rs_casa.e.cost>0,'salvataggio')}
console.log('riforme portate in fondo',fin,'finestre',w);
console.log('ERRS',JSON.stringify([...new Set(errs)].slice(0,8)),errs.length);if(errs.length)process.exitCode=1;
`);
