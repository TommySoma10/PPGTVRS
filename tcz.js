/* Repubblica Ceca: riparto nelle 14 regioni, soglia, scioglimento e Costituzione con i tre quinti, partite intere con quattro partiti */
require('./th.js')(process.argv[2],`
const errs=[],bad=(c,t)=>{if(!c)errs.push(t)};
newGame('CZ','CAN','now');bad(!isMonarchy(),'repubblica');bad(isEU()&&!isEuro(),'nella UE, senza euro');bad(S.elecT===15,'voto autunno 2029');bad(Math.abs(E().def-2.2)<1,'deficit '+E().def);bad(S.passed.length>=45,'leggi '+S.passed.length);bad(/cechi/.test(bondName()),'titoli');
{const real={CAN:34.52,COD:23.36,CST:11.23,CPI:8.97,CSP:7.78,CMO:6.77,CSC:4.31,ALT:3.06},seat={CAN:80,COD:52,CST:22,CPI:18,CSP:15,CMO:13,CSC:0};const sh=computeShares(),reg={};CO().regions.forEach(r=>{const o={};let t=0;Object.keys(sh.reg[r.id]).forEach(p=>{o[p]=(sh.reg[r.id][p]||0)*(real[p]||0)/((sh.nat[p]||1e-9)*100);t+=o[p]});Object.keys(o).forEach(p=>o[p]/=t);reg[r.id]=o});
 const a={};for(let i=0;i<300;i++){const x=CZ157.cz({reg});let t=0;Object.keys(x).forEach(p=>{a[p]=(a[p]||0)+x[p]/300;t+=x[p]});if(t!==200)errs.push('totale '+t)}let d=0;Object.keys(seat).forEach(p=>{d+=Math.abs(a[p]-seat[p]);bad(Math.abs(a[p]-seat[p])<=3,'seggi '+p+' '+a[p].toFixed(1)+' invece di '+seat[p])});console.log('voto 2025: scarto totale',d.toFixed(1),'seggi su 200')}
LAWS.filter(l=>/^cz_/.test(l.id)).forEach(l=>bad((emItems(l.id)||[]).length>=4,'emendamenti '+l.id));bad(LAWS.filter(l=>/^cz_/.test(l.id)).length===8,'otto leggi');
{const b=snapBlock,h0=computeShares;const s0={...S.seats};S.seats={...s0,CAN:119,CSP:0,CMO:0,CST:0,COD:81,CPI:0,CKD:0,CTO:0};S.gov.cab=[];S.modal=null;act('askSnap');bad(S.modal&&/tre quinti/.test(S.modal.t),'119 non bastano a sciogliere');S.seats={...S.seats,CAN:120,COD:80};bad(!window.snapBlock(),'120 bastano')}
{const f=n=>{newGame('CZ','CAN','now');const id=cReforms()[0];S.cap=9;S.seats={...S.seats};PIDS().forEach(p=>S.seats[p]=0);S.seats.CAN=n;S.seats.CPI=200-n;costitStep(id);act('voto136','y');const v=S.modal&&S.modal.vt;return v&&v.ch[0].need===120?v.pass:'x '+(S.modal&&S.modal.note)};const a=f(200),b=f(110);bad(a===true,'costituzione con 200: '+a);bad(b===true||b===false,'soglia 120: '+b);console.log('riforma con 200 deputati:',a,'· con 110 più i Pirati:',b)}
let early=0,votes=0,falls=0;for(const me of ['CAN','CST','COD','CPI'])for(let r=0;r<2;r++){try{newGame('CZ',me,'now');for(let q=0;q<34&&S.screen!=='over';q++){S.modal=null;S.queue=[];
  if(S.gov&&S.screen!=='formation'&&S.screen!=='campaign'){for(const t of ['pan','eco','bil','leg','rap','par','ele','cos','aula','est']){S.tab=t;const h=renderGov();if(/NaN|undefined/.test(h))errs.push(me+' '+t)}
   if(S.gov.pm===S.me){const p=S.gov.sup[0]||S.gov.cab[0];if(q%9===5&&p){falls++;partnerLeaves(p);if(S.modal&&S.modal.kind==='crisis'){renderModal();act('crisis',S.modal.ok?'keep':'new')}}}}
  let g=0;if(S.screen==='campaign'){votes++;if(Math.floor(S.t)%16!==15)early++}while(S.screen==='campaign'&&g++<16){S.modal=null;act('endweek')}if(S.screen==='results')act('toform');
  g=0;while(S.screen==='formation'&&g++<8){act('propose');if(S.modal)act('mclose');if(S.screen==='formation'&&g>4)playerGiveUp()}
  S.modal=null;if(S.screen!=='campaign')act('endq')}}catch(e){errs.push(me+' '+e.stack.slice(0,300))}}
console.log('elezioni',votes,'anticipate',early,'crisi provocate',falls);
console.log('ERRS',JSON.stringify([...new Set(errs)].slice(0,6)));
`);
