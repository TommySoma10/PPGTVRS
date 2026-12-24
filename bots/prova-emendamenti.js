/* Controllo di TUTTE le leggi e di TUTTI gli emendamenti, Paese per Paese.
   Uso: node bots/prova-emendamenti.js [index.html] [CS=IT,DE,...] [LISTA=1 stampa voci e problemi]
   Per ogni legge proponibile guarda: ogni voce ha un effetto, sta nei suoi limiti, non ribalta i conti, non è un doppione,
   parla del Paese giusto; il costo scritto nell'elenco è quello vero; l'abrogazione ha effetti opposti alla legge. */
const a=process.argv.slice(2),F=a.find(x=>/\.html$/.test(x))||'index.html';const O=Object.fromEntries(a.filter(x=>x.includes('=')).map(x=>x.split('=')));
const CS=(O.CS||'IT,DE,FR,ES,UK,US,PL,NL,GR,PT,JP,CA,CH,SE,DK,FI,AT,BE,IE,NO,CZ,RO,cIT_roma*,cDE*,cUS*,cUK*,cFR*,cJP*').split(',');
require(require('path').resolve(__dirname,'../th.js'))(require('path').resolve(F),`{const PCS=${JSON.stringify(CS)},LISTA=${+O.LISTA||0};
const err={},ex={};const bad=(t,x)=>{err[t]=(err[t]||0)+1;(ex[t]=ex[t]||[]).push(x)};let nl=0,nv=0,nc=0,np=0,minV=99;const VISTE=new Set();
const nz=s=>String(s).toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'');
const cities=Object.keys(C).filter(k=>C[k].city);const list=PCS.flatMap(k=>/\\*$/.test(k)?cities.filter(c=>String(C[c].cc)===k.slice(1,3)).slice(0,2):[k]).filter(k=>C[k]);
const near=(x,m,s)=>Math.abs((x-m)/s-Math.round((x-m)/s))<1e-3;
list.forEach(cid=>{SETUP.cid=cid;SETUP.pid=(C[cid].gov&&C[cid].gov.pm)||Object.keys(C[cid].parties||{})[0];SETUP.mode='now';try{act('start')}catch(e){bad('partita non avviata',cid+' '+e.message);return}if(!S)return;np++;
 const cc=C[cid].cc||C[cid].base||cid.slice(0,2),eu=C[cid].city?!/^(UK|US|JP|CA|CH|NO)$/.test(cc):!!isEU()&&!(S.intl&&S.intl.eu===0);
 const laws=LAWS.filter(l=>!l.ct&&!l.base&&!l.elec&&(lawAvail(l)||l.rep&&(!l.only||l.only.includes(cid))&&S.passed.includes(l.rep)));
 laws.forEach(l=>{nl++;VISTE.add(l.id);const T=cid+' '+l.id+' '+l.name.slice(0,40);const its=emItems(l.id)||[],irp=l.id==='irpef';if(its.length<minV)minV=its.length;
  if(its.length<3)bad('meno di tre voci',T);const d=emDef(l.id)||{},lv=parOf(l)?defLv(l):null,B=composeLaw(l,lv,[],d);
  const P=parOf(l);if(P){if(lv<P.min-1e-9||lv>P.max+1e-9)bad('livello di base fuori scala',T);if(!near(lv,P.min,P.step))bad('livello di base fuori scatto',T+' '+lv+' '+P.min+'/'+P.step)}
  /* costo mostrato = costo applicato */
  {const n=(B.cost||0)-(B.rev||0),h=moneyTag96(l),m=h.match(/(Costa|Risparmia|Rende|Meno entrate) (meno di )?([\\d.,]+)% PIL/);if(Math.abs(n)>=.004){if(!m)bad('costo non mostrato',T);else{const v=+m[3].replace(',','.');if(Math.abs(v-Math.abs(n))>.0501||(n>0)!==/Costa|Meno/.test(m[1]))bad('costo mostrato diverso da quello vero',T+' '+h.replace(/<[^>]*>/g,'')+' vero '+n.toFixed(3))}}else if(m)bad('costo mostrato ma nullo',T)}
  const s0=Math.sign(+((B.cost||0)-(B.rev||0)).toFixed(4));
  if(!irp&&!Object.values(B.g||{}).some(x=>Math.abs(x)>=.3))bad('legge che non tocca nessun gruppo',T);
  Object.entries(B.g||{}).forEach(([g,x])=>{if(!isFinite(x))bad('effetto non numerico',T+' '+g);if(Math.abs(x)>9.5)bad('gruppo mosso troppo',T+' '+g+' '+x.toFixed(1))});
  if(Math.abs((B.cost||0)-(B.rev||0))>3.6)bad('conti oltre 3,6 punti di PIL',T+' '+(B.cost||0)+' '+(B.rev||0));
  const names=new Set();
  if(!irp)its.forEach(it=>{nv++;const N=(window.terrRep||(x=>x))(it.nm+(it.u?' ['+it.u+']':''),cc),t=T+' «'+N+'»';
   const nn=nz(it.nm);if(names.has(nn))bad('voce doppia',t);names.add(nn);if(it.nm.length<4||/\\b(undefined|NaN)\\b/.test(it.nm)||it.tg&&/(:|fino a|salvo|invece)$/.test(it.nm.trim()))bad('testo incompleto',t);
   if(cc!=='IT'&&/ISEE|Isee|Mezzogiorno|\\bSsn\\b|\\bCsm\\b|questore|\\bInps\\b|2 per mille/.test(N))bad('istituto italiano in un altro Paese',t);
   if(!eu&&/europe|\\bBCE\\b|Schengen|\\bUE\\b/i.test(N)&&!/^ch_|rejoin|indyref|f35|dell.Europa|con l.Europa/.test(l.id+N))bad('Unione europea fuori dall’Unione',t);
   if(/^(DE|AT|US|CH|JP)$/.test(cc)&&/alle Regioni|Regioni/.test(N))bad('regioni dove non ci sono',t);
   if(l.rep&&!/^ab_/.test(it.k))bad('voce non da abrogazione',t);
   let La,Lb;if(it.tg){La=composeLaw(l,lv,[],{...d,[it.k]:0});Lb=composeLaw(l,lv,[],{...d,[it.k]:1})}
   else{if(!(it.min<it.max))bad('cursore senza corsa',t);const v=it.d!=null?it.d:it.n;if(v<it.min-1e-9||v>it.max+1e-9)bad('valore di base fuori scala',t+' '+v+' ['+it.min+'-'+it.max+']');if(!near(v,it.min,it.step)||!near(it.max,it.min,it.step))bad('valore fuori scatto',t+' '+v+' '+it.min+'-'+it.max+'/'+it.step);La=composeLaw(l,lv,[],{...d,[it.k]:it.min});Lb=composeLaw(l,lv,[],{...d,[it.k]:it.max})}
   let mx=0;new Set([...Object.keys(La.g||{}),...Object.keys(Lb.g||{})]).forEach(g=>{mx=Math.max(mx,Math.abs(((Lb.g||{})[g]||0)-((La.g||{})[g]||0)))});
   const mo=Math.abs((Lb.cost||0)-(Lb.rev||0)-(La.cost||0)+(La.rev||0)),ot=['reg','party','x','soft'].some(k=>JSON.stringify(La[k]||0)!==JSON.stringify(Lb[k]||0));
   if(mx<.1&&mo<.0002&&!ot)bad('voce senza effetto',t);else if(mx<.1&&mo<.0005&&!ot&&!(it.k==='_int'))bad('voce che non si sente',t+' '+mx.toFixed(3));
   if(mx>8.5&&it.k!=='_int')bad('voce che muove troppo un gruppo',t+' '+mx.toFixed(1));
   [La,Lb].forEach(L=>{const n=(L.cost||0)-(L.rev||0);if(s0&&Math.sign(+n.toFixed(4))===-s0&&Math.abs(n)>.003&&!/^(spesadif|nato|immig|flussi|catasto|irpef|fumo|de_kohle|cedolare|laicita|voliCorti)$/.test(l.id))bad('una voce ribalta i conti',t+' '+((B.cost||0)-(B.rev||0)).toFixed(3)+'→'+n.toFixed(3))});
   if(LISTA===2)console.log('V',cid,l.id,'|',N)});
  const cl=CLAUSES.filter(c=>!c.ok||c.ok(B));nc+=cl.length;cl.forEach(c=>{const L=composeLaw(l,lv,[c.id],d);if(!isFinite(L.cost||0)||!isFinite(L.rev||0))bad('clausola con conti rotti',T+' '+c.id);const n=(L.cost||0)-(L.rev||0),n0=(B.cost||0)-(B.rev||0);const M=Math.max(Math.abs(n0),Math.abs(B.cost||0),Math.abs(B.rev||0));if(Math.abs(n)>M*1.6+.004)bad('clausola troppo cara per la legge',T+' '+c.id+' '+n0.toFixed(4)+'→'+n.toFixed(4))});
  if(l.rep&&cl.some(c=>/^(sunset|sper|sud|fam|naz|loc|pmi|ctrl|cop)$/.test(c.id)))bad('clausola fuori posto in un’abrogazione',T);
  if(l.loc&&cl.some(c=>/^(sud|loc)$/.test(c.id)))bad('clausola nazionale in città',T);
  if(l.rep&&l.q134){const p=LAWS.find(x=>'base_'+cid+'_'+x.id===l.rep||l.id==='br_'+cid+'_'+x.id&&x!==l);if(p&&p.g){let s=0;Object.keys(p.g).forEach(g=>s+=(p.g[g]||0)*((l.g||{})[g]||0));if(s>0&&Object.keys(p.g).length)bad('abrogazione con lo stesso segno della legge',T)}}
 })});
/* partite salvate prima della v152: le voci tolte dagli elenchi continuano a contare come prima */
{SETUP.cid='IT';SETUP.pid=C.IT.gov.pm;SETUP.mode='now';act('start');let n=0;LAWS.filter(l=>AMD[l.id]&&!l.ct&&l.id!=='irpef').forEach(l=>{const old=AMD[l.id].it.filter(i=>/^m_|^grad$|^part$/.test(i.k));if(!old.length)return;const v={...emDef(l.id)};old.forEach(i=>v[i.k]=i.tg?1:i.max);n++;try{const L=composeLaw(l,parOf(l)?defLv(l):null,['cop'],v);if(!isFinite(L.cost||0)||!isFinite(L.rev||0)||Object.values(L.g||{}).some(x=>!isFinite(x)))bad('partita salvata: conti rotti',l.id)}catch(e){bad('partita salvata: errore',l.id+' '+e.message)}});if(n<100)bad('partita salvata: voci vecchie sparite',String(n))}
if(LISTA)console.log('----');
console.log('PROVA EMENDAMENTI: Paesi e città',np,'· leggi controllate',nl,'(diverse '+VISTE.size+') · voci',nv,'· clausole',nc,'· minimo di voci per legge',minV);
Object.entries(err).forEach(([k,n])=>{console.log('##',k,n);const u=[...new Set(ex[k].map(x=>LISTA?x:x.replace(/^\\S+ /,'')))];console.log('   '+u.slice(0,LISTA?200:8).join('\\n   ')+(u.length>8?'\\n   … diverse '+u.length:''))});
console.log('FALLITE',Object.values(err).reduce((a,b)=>a+b,0));}`);
