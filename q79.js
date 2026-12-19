require('./th.js')('palazzo_v65.html',`
const out=[];const errs=[];
// scenari comunali
Object.keys(CSCEN).forEach(k=>{const sc=CSCEN[k];try{SETUP.cs=k;newGame(sc.city,C[sc.city].parties.find(p=>!p.np).id,'camp');
 if(!S.log.some(l=>/Scenario storico/.test(l.s)))errs.push(k+' non applicato');
 const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tot!==C[sc.city].seats)errs.push(k+' seats '+tot);
 let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;if(S.queue)S.queue.length=0;act('endweek')}
 if(S.screen!=='results')errs.push(k+' noresults');
 const top=Object.keys(S.seats).filter(p=>!S.P[p].np).sort((a,b)=>S.seats[b]-S.seats[a])[0];out.push(k+' -> '+top+' '+S.seats[top]+'/'+tot+(S.direct?' sindaco '+S.direct.win:''));
 act('toform');let h=0;while(S.screen==='formation'&&h++<12){act('propose');S.modal=null}
 for(let q=0;q<3&&S.screen!=='over';q++){S.modal=null;if(S.queue)S.queue.length=0;for(const t of ['pan','par','leg','ele','rap']){S.tab=t;const x=renderGov();if(/NaN|undefined/.test(x))errs.push(k+' ui '+t)}act('endq')}
 }catch(e){errs.push(k+' '+e.stack.split('\\n').slice(0,3).join('|'))}});
SETUP.cs=null;
// negoziazione
['MIL','LON','NYC','PAR'].forEach(k=>{try{newGame(k,C[k].gov.pm,'now');S.tab='par';let x=partyTab();if(!/Governo nazionale e Regione/.test(x))errs.push(k+' nocard');['fondi','patto','progetto','scontro','comp'].forEach(v=>{S.cap=5;S.neg.nat=70;S.neg.reg=70;S.neg.last={};act('neg',v)});act('endq');act('endq')}catch(e){errs.push('neg '+k+' '+e.stack.split('\\n').slice(0,3).join('|'))}});
console.log('@@@'+out.join('\\n')+'\\nERRS '+JSON.stringify(errs));
`);
