/* v184: gli indicatori dei partiti, in ogni Paese e scenario: numeri giusti, coerenti col gioco, nessun effetto sulla partita.
   node bots/prova-indicatori.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`(function(){let ok=0,ko=0;const ex={};const T=(c,m,x)=>{if(c)ok++;else{ko++;ex[m]=ex[m]||[];if(ex[m].length<5)ex[m].push(x)}};
const Q=INDIC202,K=Object.keys(C).filter(k=>!C[k].city&&!/^U/.test(k)||k.slice(0,2)==='US'||k.slice(0,2)==='UK'),bad=h=>/\\b(undefined|NaN|Infinity|null)\\b/.test(String(h).replace(/<[^>]*>/g,' ')),bal=h=>['div','details','p','span','small'].every(t=>(h.match(new RegExp('<'+t+'[ >]','g'))||[]).length===(h.match(new RegExp('</'+t+'>','g'))||[]).length);
let np=0;const quote=[],diverse=new Set();
K.forEach(cid=>{const c=C[cid],L=c.parties.filter(p=>!p.np&&!p.fixed&&p.id!=='ALT');if(!L.length)return;
 const prima={};L.forEach(p=>{Object.assign(SETUP,{cid,pid:p.id});const h=Q.scelta(cid,p,c.parties);T(h&&!bad(h)&&bal(h),'scheda alla scelta',cid+' '+p.id);prima[p.id]=[(/Radicamento<\\/b><span>(\\d+)/.exec(h)||[])[1],(/Credibilità<\\/b><span>(\\d+)/.exec(h)||[])[1]]});
 const me0=L[0].id;try{newGame(cid,me0,c.scen?'camp':'now')}catch(e){T(0,'non parte',cid);return}
 const foto=()=>{const {org,cur195,...z}=S;return JSON.stringify(z)},f0=foto(),gov=S.gov;
 L.filter(p=>S.P[p.id]).forEach(({id:p})=>{np++;const h=Q.html(p);T(h&&!bad(h)&&bal(h),'scheda in partita',cid+' '+p);const o=ORG121.get(p);
  T(prima[p][0]==Math.round(o.rad),'radicamento annunciato = quello vero',cid+' '+p+' '+prima[p][0]+' '+o.rad);if(prima[p][1])T(prima[p][1]==Math.round(o.cre),'credibilità annunciata = quella vera',cid+' '+p+' '+prima[p][1]+' '+o.cre);
  const G=Q.gente(p);T(Math.abs(G.reduce((a,x)=>a+x.v,0)-1)<1e-6&&Math.abs(G.reduce((a,x)=>a+x.m,0)-1)<1e-6,'gli elettori fanno 100',cid+' '+p);
  T(Q.contesi(p).every(x=>x.q!==p&&isFinite(x.x)),'concorrenti',cid+' '+p);const V=Q.vicini(p);T(V.every((x,i)=>!i||x[1]>=V[i-1][1]),'vicinanza in ordine',cid+' '+p);
  const A=Q.aula(p);T(A.n>100&&A.si+A.no<=A.n&&A.cat.every(x=>x.v>=0&&x.v<=1),'voto in aula',cid+' '+p+' '+A.n);quote.push(A.si/A.n);T(!A.su.some(l=>A.giu.includes(l)),'volute e respinte diverse',cid+' '+p);
  diverse.add(A.su.map(l=>l.id).join()+cid)});
 T(S.gov===gov&&foto()===f0,'guardare non cambia la partita',cid);
 const c1=Q.carta();T(c1&&!bad(c1)&&bal(c1),'carta d’identità',cid);T(!bad(partyTab()),'scheda Partito',cid);try{T(!bad(rapTab()),'scheda Rapporti',cid)}catch(e){T(0,'Rapporti',cid+' '+e.message)}});
/* i conti rispondono al gioco */
newGame('IT','PL','now');{const a=Q.html('PDP');T(/Il partito|il segno vuoto sei tu/.test(a)&&!/segno vuoto/.test(Q.html('PL')),'confronto solo per gli altri','IT');
 const g=S.gov;const s0=Q.aula('PL').si;S.t++;S.gov={...g,pm:'PDP',cab:['PDP'],sup:[]};T(Q.aula('PL').si===s0,'il voto per convinzione non dipende dal governo','IT');S.gov=g;
 S.t++;const r0=ORG121.get('PL').rad;ORG121.add('PL','rad',8);T(Q.html('PL').includes('Radicamento</b><span>'+Math.round(r0+8)),'il radicamento segue la partita','IT');
 S.t++;const p0=S.P.PL.pos.slice();S.P.PL.pos=[-8,-8,-8];T(Q.html('PL').includes('molto più Stato')&&Q.vicini('PL')[0][0]!=='LEGA','le idee seguono la linea','IT');S.P.PL.pos=p0;
 S.screen='gov';for(let i=0;i<5;i++){S.modal=null;S.queue=[];S.elecT=S.t+9;endQuarter()}T(/in un anno/.test(S.plist.map(p=>Q.html(p)).join('')),'variazione in un anno','IT')}
/* partito creato e partita salvata */
S=JSON.parse(JSON.stringify(S));T(!bad(Q.html('PL')),'dopo il salvataggio','IT');
quote.sort((a,b)=>a-b);const q=x=>Math.round(quote[Math.floor(x*(quote.length-1))]*100);
console.log(K.length,'Paesi e scenari ·',np,'partiti · leggi votate per convinzione: minimo',q(0),'% · metà',q(.5),'% · massimo',q(1),'%');
Object.keys(ex).forEach(k=>console.log('NO',k,ex[k].join(' | ')));console.log('CONTROLLI',ok+ko,'FALLITE',ko);if(ko)process.exitCode=1})()`);
