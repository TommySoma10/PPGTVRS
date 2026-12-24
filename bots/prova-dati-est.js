/* Dati di Norvegia, Cechia e Romania contro le fonti ufficiali, e tassi credibili dove c'è moneta propria.
   node bots/prova-dati-est.js index.html
   Fonti: Eurostat (gov_10a_main, gov_10a_exp, gov_10a_taxag, gov_10dd_edpt1, une_rt_a), previsioni della Commissione per il 2026,
   voto nei distretti romeni: consigli provinciali 2024 e presidenziali 2025. */
require('../th.js')(process.argv[2]||'index.html',`
let bad=0;const ok=(c,t)=>{console.log((c?'OK ':'NO ')+t);if(!c)bad++},sum=o=>Object.values(o).reduce((a,x)=>a+x,0);
/* entrate, spesa con interessi, sanità, istruzione, disoccupazione, debito; null = non confrontabile (il gioco toglie il petrolio dalle entrate norvegesi) */
const F={NO:[null,49.4,7.2,4.7,4.5,null],CZ:[41.1,43.3,9,4.5,3.1,45.9],RO:[35.6,43.4,5.2,4,6.7,60.7],CZ1998:[37.5,41.6,null,null,null,13.9],CZ2006:[39.3,41.5,null,null,null,27.6],RO1996:[29.6,33.2,null,null,null,10.6],RO2020:[32.7,42,null,null,null,47.2]};
for(const k in F){const c=C[k],e=c.econ,v=[sum(c.tax),sum(c.spend)+e.avgR*e.debt/100,c.spend.san,c.spend.ist,e.u,e.debt],L=[.6,2.1,.6,.6,.3,.6],w=F[k].map((x,i)=>x==null?0:Math.abs(v[i]-x)-L[i]);ok(w.every(x=>x<=0),k+' conti: '+v.map((x,i)=>x.toFixed(1)+'/'+(F[k][i]??'-')).join(' '))}
{newGame('RO','RPS','now');const x=computeShares(),R={BUC:[29,18,11.2,20],MUN:[37.4,27.7,16.4,8.6],OLT:[36.8,31.4,14.9,6.9],DOB:[43.6,18.3,20.1,11.3],MOL:[35.6,24.8,18.4,9.8],TRA:[36.1,17.8,18.1,13.5],SIC:[22.7,12.5,9.6,7],CRI:[27,17.2,20.7,7],BAN:[38.6,17.6,17.7,13.8]};let s=0,n=0,mx=0;for(const z in R)['RAU','RPS','RPN','RUS'].forEach((p,i)=>{const d=Math.abs(x.reg[z][p]*100-R[z][i]);s+=d;n++;mx=Math.max(mx,d)});ok(s/n<1.2&&mx<3,'Romania, forza nei distretti: scarto medio '+(s/n).toFixed(1)+' punti, massimo '+mx.toFixed(1))}
for(const [k,imin,imax] of [['RO',1.5,5],['CZ',1,3.5],['NO',.8,3.5],['UK',.8,3.5],['US',.8,3.5],['JP',.6,3.5]]){let i=0,p=0,g=0,n=0,al=0;for(let r=0;r<10;r++){newGame(k,C[k].gov.pm,'now');initPrel();for(let q=0;q<16&&!S.over;q++){S.modal=null;S.queue=[];while(S.screen==='campaign'){S.modal=null;act('endweek')}if(S.screen==='results')act('toform');if(S.screen==='formation')act('propose');S.modal=null;act('endq');if(q>7){i+=E().i;p+=E().pol;g+=E().gap;n++;if(E().pol>E().i+6)al++}}}
 ok(i/n>=imin&&i/n<=imax&&al/n<.08&&g/n>-1.4,k+' terzo e quarto anno: prezzi '+(i/n).toFixed(1)+'%, tassi '+(p/n).toFixed(1)+'%, divario '+(g/n).toFixed(1)+', tassi fuori misura '+Math.round(al/n*100)+'% dei trimestri')}
console.log('FALLITE '+bad);
`)
