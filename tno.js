/* Norvegia: seggi di livellamento, Storting che non si scioglie, fondo petrolifero, leggi proprie, partite intere con quattro partiti */
require('./th.js')(process.argv[2],`
const errs=[],bad=(c,t)=>{if(!c)errs.push(t)};
newGame('NO','NAP','now');
bad(isMonarchy(),'monarchia');bad(!isEU(),'fuori UE');bad(S.elecT===14,'voto estate 2029');bad(Math.abs(E().def)<1.5,'conti in pari: '+E().def);bad(S.passed.length>=50,'leggi in vigore '+S.passed.length);
{const real={NAP:28.02,NFP:23.85,NHO:14.65,NSV:5.63,NSP:5.59,NRO:5.32,NMG:4.74,NKF:4.2,NVE:3.69,ALT:4.3},seat={NAP:53,NFP:47,NHO:24,NSV:9,NSP:9,NRO:9,NMG:8,NKF:7,NVE:3};
 const w=(v,L=300)=>{const sh=computeShares(),reg={};CO().regions.forEach(r=>{const o={};let t=0;Object.keys(sh.reg[r.id]).forEach(p=>{o[p]=(sh.reg[r.id][p]||0)*(v[p]||0)/((sh.nat[p]||1e-9)*100);t+=o[p]});Object.keys(o).forEach(p=>o[p]/=t);reg[r.id]=o});
  const a={};for(let i=0;i<L;i++){const x=NO156.norv({reg});let t=0;Object.keys(x).forEach(p=>{a[p]=(a[p]||0)+x[p]/L;t+=x[p]});if(t!==169)errs.push('totale '+t)}return a};
 const a=w(real);let d=0;Object.keys(seat).forEach(p=>{d+=Math.abs(a[p]-seat[p]);bad(Math.abs(a[p]-seat[p])<=5,'seggi '+p+' '+a[p].toFixed(1)+' invece di '+seat[p])});console.log('voto 2025: scarto totale',d.toFixed(1),'seggi su 169');
 const hi=w({...real,NVE:4.2,ALT:3.8}).NVE;bad(hi>a.NVE+3,'soglia del 4%: '+a.NVE.toFixed(1)+' → '+hi.toFixed(1));console.log('Liberali sotto e sopra il 4%:',a.NVE.toFixed(1),hi.toFixed(1))}
{const L=LAWS.filter(l=>/^no_/.test(l.id));bad(L.length===8,'otto leggi');L.forEach(l=>bad((emItems(l.id)||[]).length>=4,'emendamenti '+l.id));}
{newGame('NO','NAP','now');S.cap=6;const r=M().rev,c=S.cap;act('fondo156','0.1');bad(M().rev>r&&S.cap===c-1,'fondo: più entrate');const r2=M().rev;act('fondo156','0.1');bad(M().rev===r2,'una volta a trimestre');S.no156.t=-9;act('fondo156','-0.1');bad(Math.abs(M().rev-r)<.03,'fondo: si torna indietro');S.tab='bil';bad(/fondo petrolifero/.test(renderGov()),'scheda fondo');newGame('SE',C.SE.gov.pm,'now');S.tab='bil';bad(!/fondo petrolifero/.test(renderGov()),'solo in Norvegia')}
{newGame('NO','NAP','now');const id=cReforms()[0];S.cap=9;S.P.NAP.pos=[...S.P.NAP.pos];const T0=S.seats;S.seats={...T0};PIDS().forEach(p=>S.seats[p]=p==='NAP'?169:0);costitStep(id);act('voto136','y');const st=S.costit[id];bad(st&&st.stage==='next','riforma: prima il deposito, poi le elezioni '+JSON.stringify(st));
 S.modal=null;if(st)st.stage='next2';S.cap=9;costitStep(id);act('voto136','y');const v=S.modal&&S.modal.vt;bad(v&&/due terzi/.test(S.modal.note||'')&&v.pass,'due terzi del nuovo Storting '+(S.modal&&S.modal.note))}
let early=0,votes=0,falls=0;for(const me of ['NAP','NFP','NSP','NVE'])for(let r=0;r<2;r++){try{newGame('NO',me,'now');for(let q=0;q<34&&S.screen!=='over';q++){S.modal=null;S.queue=[];
  if(S.gov&&S.screen!=='formation'&&S.screen!=='campaign'){for(const t of ['pan','eco','bil','leg','rap','par','ele','cos','aula','est']){S.tab=t;const h=renderGov();if(/NaN|undefined/.test(h))errs.push(me+' '+t)}
   if(S.gov.pm===S.me){if(q%7===3){act('askSnap');if(!S.modal||!/non si scioglie/.test(S.modal.t))errs.push('scioglimento');S.modal=null}
    const p=S.gov.sup[0]||S.gov.cab[0];if(q%9===5&&p){falls++;partnerLeaves(p);if(S.modal&&S.modal.kind==='crisis'){if(/data-v="vote"/.test(renderModal()))errs.push('bottone voto');act('crisis','vote')}}}}
  let g=0;if(S.screen==='campaign'){votes++;if(Math.floor(S.t)%16!==14)early++}while(S.screen==='campaign'&&g++<16){S.modal=null;act('endweek')}if(S.screen==='results')act('toform');
  g=0;while(S.screen==='formation'&&g++<8){act('propose');if(S.modal)act('mclose');if(S.screen==='formation'&&g>4)playerGiveUp()}
  S.modal=null;if(S.screen!=='campaign')act('endq')}}catch(e){errs.push(me+' '+e.stack.slice(0,300))}}
bad(!early,'voti anticipati '+early);console.log('elezioni',votes,'anticipate',early,'crisi provocate',falls);
console.log('ERRS',JSON.stringify([...new Set(errs)].slice(0,6)));
`);
