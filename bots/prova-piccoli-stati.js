/* Lussemburgo, Islanda, Andorra, Malta: node bots/prova-piccoli-stati.js index.html [PAESE] — seggi, schermate, eventi, leggi fuori posto, mandati, partite intere. Senza PAESE li prova tutti insieme. */
const cp=require('child_process'),f=process.argv[2]||'index.html',one=process.argv[3];
if(!one){const fs=require('fs'),D=require('path').resolve(__dirname,'..'),K={};fs.readdirSync(D).filter(x=>/^cities64\w\.txt$/.test(x)).forEach(x=>fs.readFileSync(D+'/'+x,'utf8').split('\n').forEach(l=>{const m=/^(\w+)#([^#]+)#/.exec(l);if(m)(K[m[1]]=K[m[1]]||[]).push(m[2])}));const dup=Object.entries(K).filter(x=>x[1].length>1);if(dup.length){console.log('ERRORI due città con la stessa sigla: '+JSON.stringify(dup));console.log('FALLITE '+dup.length);process.exit(1)}
const R=[];let n=0;const T=['LU','IS','AD','MT'];T.forEach(c=>{const p=cp.spawn(process.execPath,[__filename,f,c]);let o='';p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);p.on('close',k=>{R.push(k);console.log(o.trim());if(++n===T.length){console.log('FALLITE '+R.filter(x=>x!==0).length);process.exit(R.every(x=>x===0)?0:1)}})});return}
require(require('path').resolve(__dirname,'../th.js'))(f,`
const c='${one}',ERR=[];const bad=x=>{if(ERR.length<25)ERR.push(x)};const H={LU:60,IS:63,AD:28,MT:65};
const txt=h=>String(h).replace(/<[^>]*>/g,' ').replace(/\\s+/g,' ');
const look=(w,h)=>{const t=txt(h),m=/.{0,50}(undefined|NaN|Infinity|\\bnull\\b|\\[object).{0,30}/.exec(t);if(m)bad(w+': '+m[0]);if(!S.intl.nato&&/vertice NATO/i.test(t))bad(w+': NATO');if(!S.intl.eu&&/procedura per deficit|Consiglio europeo|deficit sotto il 3%/i.test(t))bad(w+': UE '+(/.{40}(rocedura per deficit|onsiglio europeo).{20}/.exec(t)||[''])[0]);return t};
const P0=C[c].parties.filter(p=>!p.np).map(p=>p.id);let wins=0,quart=0;const visti={};
const TAB=['pan','eco','bil','leg','rap','par','ele','est','sto','agg','med','min','cor'];
newGame(c,P0[0],'now');
/* 1. i seggi sommano alla Camera vera */
const V={LU:['lussemburgo',{LCS:29.2,LDP:18.7,LSA:18.9,LAD:9.3,LGR:8.5,LPI:6.7,LLE:3.9,ALT:4.8},{LCS:21,LDP:14,LSA:11,LAD:5,LGR:4,LLE:2,LPI:3}],IS:['islanda',{ISF:20.8,ISJ:19.4,IVI:15.8,IFF:13.8,IMI:12.1,IFR:7.8,ISO:4,IPI:3,IVG:2.3,ALT:1},{ISF:15,ISJ:14,IVI:11,IFF:10,IMI:8,IFR:5}],
AD:['andorra',{ADA:32.7,ACO:21.4,APS:21.1,AEN:16,AAC:5.8,ALT:3},{ADA:16,ACO:5,APS:3,AEN:3,AAC:1}],MT:['malta',{MPL:51.77,MPN:44.68,MMO:1.6,MAD:1.3,MAM:.6,ALT:.1},{MPL:42,MPN:37}]}[c];
const seggi=v=>{const sh=computeShares(),reg={};CO().regions.forEach(r=>{const o={};let t=0;Object.keys(sh.reg[r.id]).forEach(p=>{o[p]=(sh.reg[r.id][p]||0)*(v[p]||0)/((sh.nat[p]||1e-9)*100);t+=o[p]});Object.keys(o).forEach(p=>o[p]/=t);reg[r.id]=o});const T=CO().regions.reduce((x,r)=>x+r.seats,0);seggi.n={};PIDS().forEach(p=>seggi.n[p]=CO().regions.reduce((x,r)=>x+(reg[r.id][p]||0)*r.seats,0)/T);return PS187[V[0]]({reg})};
{const a={};for(let i=0;i<200;i++){const x=seggi(V[1]);let t=0;Object.keys(x).forEach(p=>{a[p]=(a[p]||0)+x[p]/200;t+=x[p]});if(t!==CO().seats)bad('seggi '+t+' invece di '+CO().seats)}Object.keys(a).forEach(p=>{if(Math.abs(a[p]-(V[2][p]||0))>3)bad('voti veri: a '+p+' vanno '+a[p].toFixed(1)+' seggi, nella realtà '+(V[2][p]||0))})}
/* 2. nessuna legge sballata per un Paese piccolo, anche nelle versioni di destra e di sinistra */
LAWS.forEach(l=>{if(l.base||l.rep||!lawAvail(l))return;PIDS().filter(p=>S.P[p].pos).forEach(p=>{let x;try{x=composeLaw(l,null,clsOf(l.id),emDef(l.id,p)||undefined)}catch(e){return}if(Math.abs(x.cost||0)>4||Math.abs(x.rev||0)>6)bad('legge '+l.id+' costa '+(x.cost||0).toFixed(1)+' incassa '+(x.rev||0).toFixed(1))});
 if(!/^br_/.test(l.id)&&/Alta velocità|portaerei|sesta generazione/i.test(lawName(l)))bad('legge fuori posto: '+lawName(l));if((c==='IS'||c==='AD')&&!/^br_/.test(l.id)&&/militar[ei] obbligatorio|carriere dei militari|Esercito comune/i.test(lawName(l)))bad('senza esercito: '+lawName(l))});
/* 3. gli eventi del posto: ogni scelta */
GEV.filter(e=>new RegExp('^'+c.toLowerCase()+'187').test(e.id)).forEach(e=>{for(let i=0;i<e.ch.length;i++){newGame(c,P0[0],'now');S.screen='gov';S.t=12;S.elecT=18;look(e.id,e.t+' '+e.tx());S.modal=null;openEvent(e,'g');look(e.id,renderModal());eventChoose(i);look(e.id+'/'+i,renderModal());popModal();econDerived();visti[e.id]=1}});
if(Object.keys(visti).length<3)bad('pochi eventi del posto');
/* 4. partite intere con ogni partito */
const win=()=>{let j=0;while(S.modal&&j++<14){const h=renderModal();if(!S.modal)break;look(S.modal.kind+':'+(S.modal.id||S.modal.t||''),h);if(S.modal.kind==='event'&&S.modal.res==null){const e=evById(S.modal.id);eventChoose(Math.floor(Math.random()*e.ch.length));look('esito '+e.id,renderModal())}popModal()}S.modal=null};
P0.slice(0,5).forEach((p,ip)=>{newGame(c,p,'now');S.names=ip%2?'real':S.names;
 for(let q=0;q<20&&S.screen!=='over';q++){let g=0;win();while(S.screen==='campaign'&&g++<16){act('endweek');win()}if(S.screen==='results'){look('risultati',renderResults?renderResults():'');act('toform')}g=0;while(S.screen==='formation'&&g++<8){act('propose');if(S.modal)act('mclose');if(S.screen==='formation'&&g>4)playerGiveUp()}S.modal=null;
  if(S.gov&&S.screen!=='campaign'&&S.screen!=='over'){if(S.gov.pm===S.me)wins++;if(q%3===0)for(const t of TAB){S.tab=t;try{look('scheda '+t,renderGov())}catch(e){bad('scheda '+t+' '+e.message)}}}
  const n=Object.values(S.seats).reduce((a,b)=>a+b,0);if(n<H[c]||n>H[c]+(c==='MT'?24:0))bad('Camera di '+n);if(Math.abs(E().def)>14||E().debt>140||E().debt<0)bad(p+' t'+S.t+' deficit '+E().def.toFixed(1)+' debito '+E().debt.toFixed(0));
  act('endq');quart++;win()}});
/* 5. regole proprie */
if(c==='AD'){newGame('AD','ACO','now');const l=S.P.ADA.leader;S.gov={...S.gov,pm:'ADA'};startCampaign(6,S.t+2);if(S.P.ADA.leader===l)bad('Andorra: terzo mandato di fila permesso');newGame('AD','ADA','now');const m=S.P.ADA.leader;startCampaign(6,S.t+2);if(!S.ad187d||S.P.ADA.leader!==m)bad('Andorra: mandati del giocatore');if(isEU())bad('Andorra risulta nell’Unione')}
if(c==='IS'){let si=0,no=0;for(let i=0;i<60;i++){newGame('IS','ISF','now');S.screen='gov';S.t=12;S.modal=null;openEvent(evById('is187eu'),'g');eventChoose(0);S.intlPend&&S.intlPend.k==='eu'?si++:no++}if(!si||!no)bad('Islanda: referendum sempre uguale '+si+'/'+no);visti.ref=si+' sì e '+no+' no'}
if(c==='MT'){for(let i=0;i<60;i++){const a=47+Math.random()*6;newGame('MT','MPL','now');const o=seggi({MPL:a,MPN:98-a,MMO:1,MAD:1,MAM:0,ALT:0});if((o.MPL>o.MPN)!==(seggi.n.MPL>seggi.n.MPN))bad('Malta: più voti, meno seggi')}}
console.log(c,quart,'trimestri,',wins,'al governo,',LAWS.filter(l=>lawAvail(l)&&!l.rep).length,'leggi, eventi',JSON.stringify(visti),ERR.length?'ERRORI '+ERR.length+': '+ERR.join(' | '):'nessun errore');
if(ERR.length)process.exit(1);
`);
