/* v189: gli otto scenari storici di Lussemburgo, Islanda, Andorra e Malta: seggi veri, monete, ingresso in Europa, fatti d'epoca, partite lunghe.
   Uso: node bots/prova-scenari-piccoli.js [index.html] */
const path=require('path');
require(path.join(__dirname,'..','th.js'))(path.resolve(process.argv[2]||path.join(__dirname,'..','index.html')),`
let bad=0;const ok=(t,c,x)=>{if(!c)bad++;console.log((c?'OK ':'NO ')+t+(x!=null?' · '+x:''))};
const V={LU1974:{LSA:17,LCS:18,LDP:14,LKP:5,LPS:5},LU2013:{LCS:23,LSA:13,LDP:13,LGR:6,LAD:3,LLE:2},IS2009:{ISF:20,ISJ:16,IVG:14,IFR:9,IBO:4},IS2016:{ISJ:21,IVG:10,IPI:10,IFR:8,IVI:7,IBF:4,ISF:3},AD2011:{ADA:20,APS:6,AUL:2},AD2015:{ADA:15,ALI:8,APS:3,ASP:2},MT1987:{MPN:33,MPL:32},MT2003:{MPN:35,MPL:30}};
for(const k in V){const m={},n=40;for(let i=0;i<n;i++){newGame(k,C[k].parties[i%2].id,'now');const a=allocate(computeShares()).seats;Object.keys(a).forEach(p=>m[p]=(m[p]||0)+a[p]/n)}
 const d=Math.max(...[...new Set([...Object.keys(V[k]),...Object.keys(m)])].map(p=>Math.abs((m[p]||0)-(V[k][p]||0))));ok('seggi veri '+k,d<=1.6,'scarto massimo '+d.toFixed(1));
 ok('Parlamento uscente completo '+k,C[k].parties.reduce((a,p)=>a+(p.seats||0),0)===C[k].seats);
 const q=SC166.E.filter(x=>x.sc===k).length;ok('fatti propri '+k,q>=3,q)}
const intl=k=>{newGame(k,C[k].parties[0].id,'now');return ['eu','euro','nato'].filter(x=>intlIn(x)).join()};
ok('organismi di allora',intl('LU1974')==='eu,nato'&&intl('LU2013')==='eu,euro,nato'&&intl('IS2009')==='nato'&&intl('AD2011')==='euro'&&intl('MT1987')===''&&intl('MT2003')==='');
const malta=(pm)=>{let eu=0,eur=0;const N=12;for(let i=0;i<N;i++){newGame('MT2003','MAD','now');S.gov={...S.gov,pm,cab:[],sup:[]};S.screen='ai';for(let q=0;q<22;q++){S.modal=null;S.queue=[];if(S.gov)S.gov.pm=pm;if(S.elecT<=S.t+1)S.elecT=S.t+9;endQuarter();if(!S.gov||S.over)break;if(S.screen==='campaign')S.screen='ai'}eu+=intlIn('eu')?1:0;eur+=intlIn('euro')?1:0}return [eu/N,eur/N]};
const a=malta('MPN'),b=malta('MPL');ok('Malta entra in Europa con i nazionalisti',a[0]>.9,a);ok('passa all’euro nel 2008',a[1]>.8);ok('con i laburisti resta fuori',b[0]===0,b);
let err=0,tr=0;for(const k in V)for(const p of C[k].parties.filter(x=>!x.np).slice(0,3).map(x=>x.id)){try{newGame(k,p,'camp');for(let q=0;q<30&&!S.over&&S.screen!=='over';q++){S.modal=null;
  if(S.screen==='campaign'){let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;S.queue=[];act('endweek')}act('toform')}for(let h=0;S.screen==='formation'&&h<16;h++){S.modal=null;act('propose')}
  const m=(S.queue||[]).filter(x=>x&&x.kind==='evq');S.queue=[];m.forEach(x=>{const e=evById(x.id);if(e){const c=e.ch[Math.floor(Math.random()*e.ch.length)];if(!c[2]||c[2]())c[1]()}});
  for(const t of ['pan','par','leg','ele','rap','eco','pol']){S.tab=t;const h=S.screen==='campaign'?renderCampaign():renderGov();if(/NaN|undefined/.test(h)){err++;console.log('testo rotto',k,t,(h.match(/.{60}(NaN|undefined).{20}/s)||[])[0])}}
  endQuarter();tr++;const e=E();if(![e.g,e.u,e.i,e.debt].every(Number.isFinite)||e.i>25||e.debt>260){err++;console.log('economia',k,S.t,e.g,e.u,e.i,e.debt);break}}}catch(x){err++;console.log('errore',k,p,x.message)}}
ok('partite lunghe senza errori',!err,tr+' trimestri');console.log('FALLITE '+bad)`);
