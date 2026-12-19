require('./th.js')(process.argv[2],`
const REAL={IT2018:{MC:227,PDP:112,LEGA:125,FP:104,PL:32,AVS:14},IT2013:{PDP:292,FP:97,MC:109,CR:45,LEGA:18,AVS:37},DE2005:{SDA:222,CU:226,LFP:61,GRU:51,LINKE:54},ES2016:{UP:137,PSE:85,AC:71,CDL:32},GR2015:{SY:149,ND:76,EF:17,PA:13,KK:15,EE:13,NR:17},UK2017:{CON:317,LAB:262,LIB:12,SIP:35,CYM:4,GRN:1},UK1997:{LAB:418,CON:165,LIB:46,SIP:6,CYM:4},UK2010:{CON:306,LAB:258,LIB:57,SIP:6,CYM:3,GRN:1},DE1998:{SDA:298,CU:245,GRU:47,LFP:43,LINKE:36},DE2021:{SDA:206,CU:196,GRU:118,LFP:92,HP:83,LINKE:39},ES2011:{UP:186,PSE:110,UD:5,PC:11,UC:16,EC:3,PNE:5,AE:7},PT2015:{AS:107,PP:86,BR:19,CD:17,PN:1},NL2017:{LVP:33,PVN:20,CDV:19,DP:19,GLA:14,SVP:14,PVA:9,CP:8,PDN:5,SV:3,FN:2},PL2015:{PIO:235,KOE:138,KUK:42,NOW:28,SL:16},AT2017:{CU:62,SDA:52,HP:51,LFP:10,PIL:8},SE2018:{S:100,M:70,SD:62,C:31,V:28,KD:22,L:20,MP:16},BE2010:{NVA:27,PS:26,CDV:17,MR:18,VRU:13,VLD:13,VB:12,EN:9,ECO:8,GRN:5},IE2011:{FG:76,LAB:37,FF:20,SF:14,PBP:2,IND:14},CA2015:{LIB:184,CON:99,NDP:44,BQ:10,GRN:1},JP2009:{CDP:308,LDP:119,KMT:21,JCP:9,REW:7,MIN:5},IT2008:{FP:276,LEGA:60,PDP:217,IDV:29,NM:36},IT2022:{PL:119,PDP:69,MC:52,LEGA:66,FP:45,CR:21,AVS:12,PE:2,NM:7}};
const errs=[];const keys=Object.keys(C).filter(k=>C[k].scen&&!(typeof NEWSCEN!=='undefined'&&NEWSCEN.includes(k)));
for(const k of keys){const R=REAL[k]||{};const c=C[k];const acc={};let runs=0,oks=0;const me=(c.parties.filter(p=>!p.fixed&&!p.np).sort((a,b)=>b.seats-a.seats)[0]||{}).id;
 for(let r=0;r<5;r++){try{newGame(k,me,'camp');S.opt={};S.cap=3;S.modal=null;let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;if(S.queue)S.queue.length=0;act('endweek')}
  if(S.screen!=='results'){errs.push(k+' no results screen '+S.screen);continue}
  const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tot!==c.seats)errs.push(k+' seats '+tot+' vs '+c.seats);
  Object.entries(S.seats).forEach(([p,v])=>acc[p]=(acc[p]||0)+v);runs++;
  // formazione e 3 trimestri
  act('toform');let h=0;while(S.screen==='formation'&&h++<12){act('propose');S.modal=null}
  for(let q=0;q<4&&S.screen!=='over';q++){S.modal=null;if(S.queue)S.queue.length=0;for(const t of ['pan','par','leg','ele','rap']){S.tab=t;try{const x=renderGov();if(/NaN|undefined/.test(x)&&r==0&&q==0)errs.push(k+' ui '+t+' '+(x.match(/.{30}(NaN|undefined).{30}/)||[''])[0])}catch(e){errs.push(k+' render '+t+' '+e.message)}}act('endq')}
  oks++}catch(e){errs.push(k+' '+e.stack.split('\\n').slice(0,3).join('|'))}}
 let dev=0,line=[];Object.keys(R).forEach(p=>{const m=Math.round((acc[p]||0)/Math.max(1,runs));line.push(p+' '+m+'/'+R[p]);dev+=Math.abs(m-R[p])});
 console.log(k,'runs',oks,'dev%',Math.round(dev/2/c.seats*100),'|',line.join(' '))}
console.log('ERRS',JSON.stringify(errs.slice(0,15)),errs.length);
`);
