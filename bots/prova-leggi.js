/* Leggi: ogni proposta in ogni scenario, storico o di oggi. Uso: node bots/prova-leggi.js index.html [LISTA=1]
   Controlla: tema esistente, effetti entro limiti plausibili, conti coerenti con il tipo di legge, niente regali senza costo,
   epoca giusta, doppioni, approvazione e abrogazione che tornano al punto di partenza. */
const path=require('path');const F=path.resolve(process.argv[2]||'index.html'),LISTA=/LISTA=1/.test(process.argv.join(' '));
require(path.join(__dirname,'..','th.js'))(F,`{const LISTA=${LISTA};const err={},ex={};const bad=(k,t)=>{err[k]=(err[k]||0)+1;(ex[k]=ex[k]||new Set()).add(t)};
let sc=0,n=0;const seen=new Set();const W=WIN174,cats=CATS.map(c=>c[0]);
Object.keys(C).filter(c=>!C[c].city).forEach(cid=>{SETUP.cid=cid;SETUP.pid=(C[cid].gov&&C[cid].gov.pm)||Object.keys(C[cid].parties)[0];SETUP.mode='now';try{act('start')}catch(e){bad('partita non avviata',cid+' '+e.message);return}sc++;
 const y=2026+Math.floor(S.t/4),PP=POP();const L=LAWS.filter(l=>!l.ct&&!l.rep&&!l.base&&!l.elec&&lawAvail(l));
 if(L.length<200)bad('troppo poche leggi',cid+' '+L.length);if(!LAWS.some(l=>l.base&&S.passed.includes(l.id)))bad('nessuna legge in vigore',cid);
 LAWS.filter(l=>l.base&&S.passed.includes(l.id)&&l.y0>1).forEach(l=>{if(l.y0>y)bad('in vigore prima del tempo',cid+' '+l.id+' '+l.y0)});
 const nm={};L.forEach(l=>{n++;seen.add(l.id);const T=l.id+' «'+l.name+'»';const k=l.name.toLowerCase();if(nm[k])bad('due leggi con lo stesso nome',T);nm[k]=1;
  if(!cats.includes(l.cat))bad('tema che non esiste',T+' '+l.cat);
  const w=W[l.id];if(w&&w.da&&y<w.da)bad('fuori epoca',cid+' '+T);
  let B;try{B=composeLaw(l,parOf(l)?defLv(l):null,[],AMD[l.id]?emDef(l.id):null)}catch(e){bad('errore',T+' '+e.message);return}
  const c=(B.cost||0)-(B.rev||0),x=B.x||{};
  if(![c,...Object.values(x),...Object.values(B.g||{})].every(isFinite))bad('valore non numerico',T);
  if(Math.abs(c)>(l.id==='nato'?3.3:2.2))bad('conti oltre 2,2 punti di PIL',T+' '+c.toFixed(2));
  if(Math.abs(x.gpot||0)>.16)bad('crescita troppo mossa',T+' '+x.gpot);if(Math.abs(x.ustar||0)>.6)bad('disoccupazione troppo mossa',T+' '+x.ustar.toFixed(2));if(Math.abs(x.infl||0)>1)bad('prezzi troppo mossi',T);
  let s=0;const vs=Object.entries(B.g||{});vs.forEach(([g,v])=>s+=(PP[g]||0)*v);const tot=Object.values(PP).reduce((a,b)=>a+b,0)||1;s/=tot;
  if(Math.abs(s)>3.2)bad('piace o dispiace troppo a tutti',cid+' '+T+' '+s.toFixed(2));
  /* una riforma storica o nuova con costo alto non può essere gratis e viceversa: chi piace a tutti deve costare qualcosa */
  if(c<.0005&&s>1.6&&!vs.some(v=>v[1]<=-1))bad('regalo senza costo',T+' '+s.toFixed(2));
  if(AMD[l.id])AMD[l.id].it.forEach(i=>{if(!i.nm||i.nm.length<4||/undefined|NaN/.test(i.nm))bad('voce senza testo',T);if(!i.tg||!/^n\\d$/.test(i.k))return;const d=emDef(l.id),Z=composeLaw(l,parOf(l)?defLv(l):null,[],{...d,[i.k]:1}),z=(Z.cost||0)-(Z.rev||0);if(Math.abs(c)>.003&&Math.sign(z)===-Math.sign(c)&&Math.abs(z)>.003)bad('voce che ribalta i conti',T+' '+i.nm);const mv=Math.max(0,...Object.keys(Z.g).map(g=>Math.abs((Z.g[g]||0)-((B.g||{})[g]||0))));if(mv<.2)bad('voce che non si sente',T+' '+i.nm)})})});
/* approvare e abrogare: i conti e l’economia tornano come prima */
['IT','IT1948','ES1977','DE','US'].forEach(cid=>{SETUP.cid=cid;SETUP.pid=C[cid].gov.pm;SETUP.mode='now';act('start');LAWS.filter(l=>!l.ct&&!l.rep&&!l.base&&!l.elec&&!l.inst&&lawAvail(l)&&(W[l.id]||l.x&&l.x.ustar)).forEach(l=>{const a=JSON.stringify(S),m0={...M()},gr0=S.gr||0;try{const B=composeLaw(l,parOf(l)?defLv(l):null,[],AMD[l.id]?emDef(l.id):null);applyLaw(B,false);if(!S.passed.includes(l.id))S.passed.push(l.id);if(lawAvail(l)===false)bad('sparisce una legge approvata',l.id);
  (TW174[l.id]||[]).forEach(i=>{const t=LAWS.find(q=>q.id===i);if(t&&lawAvail(t))bad('doppione ancora proponibile',l.id+' '+i)});
  revertLaw({...l,...B},1);if(Math.abs((S.gr||0)-gr0)>.0006)bad('abrogata ma la crescita resta in arrivo',cid+' '+l.id);['gpot','ustar','prem','cost','rev'].forEach(k=>{if(Math.abs((M()[k]||0)-(m0[k]||0))>.0006)bad('abrogata ma l’effetto resta',cid+' '+l.id+' '+k+' '+((M()[k]||0)-(m0[k]||0)).toFixed(4))})}catch(e){bad('errore nell’approvazione',l.id+' '+e.message)}S=JSON.parse(a)})});
if(CHK174.miss.length)bad('riferimento a legge che non c’è',CHK174.miss.join());
console.log('PROVA LEGGI: scenari',sc,'· controlli',n,'· leggi diverse',seen.size,'· nuove',CHK174.n,'· mai proponibili oggi',LAWS.filter(l=>W[l.id]&&!seen.has(l.id)).map(l=>l.id).join()||'nessuna');
Object.entries(err).forEach(([k,v])=>console.log('##',k,v,'\\n   '+[...ex[k]].slice(0,LISTA?400:12).join('\\n   ')));
console.log('FALLITE',Object.values(err).reduce((a,b)=>a+b,0));}`);
