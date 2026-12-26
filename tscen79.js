require('./th.js')(process.argv[2],`
const REAL={AT1945:{CU:85,SDA:76,KPO:4},BE1946:{CDV:92,PS:69,KPB:23,VLD:17},CA1945:{LIB:118,PCD:66,NDP:28,SOC:13,BPQ:2,COM:1},FR1958:{RR:189,CNI:132,MRP:57,PSD:40,RAD:37,PCF:10,POU:1},DE1949:{CU:139,SDA:131,LFP:52,KOM:15,BP:17,DP:17,ZEN:10,WAV:12,NPD:5},ES1977:{UD:165,PSE:118,PC:20,UP:16,UC:13,PNE:8,PSV:6,EC:1},PT1976:{PP:107,AS:73,CDS:42,CD:40,UPO:1},GR1974:{ND:220,EK:60,PA:12,KK:8,EDE:0},IT1992:{UCD:206,PSD:107,PSU:92,LN:55,RP:35,MSI:34,PRI:27,PLN:17,VER:16,SDI:16,RET:12},UK1945:{LAB:393,CON:197,LIB:12,LNA:11,COM:2},CA1993:{LIB:177,BQ:54,RFM:52,NDP:9,PCD:2},DE1972:{SDA:230,CU:225,LFP:41},UK1979:{CON:339,LAB:269,LIB:11,SIP:2,CYM:2},ES1982:{PSE:202,UP:107,UD:11,PC:4,CDL:2,UC:12,PNE:8,AE:2,EC:1},NO1993:{NAP:67,NSP:32,NHO:28,NSV:13,NKF:13,NFP:10,NVE:1,NRO:1},NO2021:{NAP:48,NHO:36,NSP:28,NFP:21,NSV:13,NRO:8,NVE:8,NMG:3,NKF:3},CZ1998:{CSD:74,COD:63,CSC:24,CKD:20,CUS:19},CZ2006:{COD:81,CSD:74,CSC:26,CKD:13,CVE:6},RO1996:{RCD:122,RPS:91,RSD:53,RUD:25,RPM:19,RPU:18,RMI:15},RO2020:{RPS:110,RPN:93,RUS:55,RAU:33,RUD:21,RMI:18},SE2022:{S:107,SD:73,M:68,V:24,C:24,KD:19,MP:18,L:16},AT2019:{CU:71,SDA:40,HP:31,GRU:26,LFP:15},GR2012:{ND:129,SY:71,PA:33,EL:20,KA:17,FL:18,KK:12},PT2011:{AS:108,PP:74,LM:24,CD:16,BR:8},NL2012:{LVP:41,GLA:38,PVN:15,SVP:15,CDV:13,DP:12,CP:5},CA2019:{LIB:157,CON:121,BQ:32,NDP:24,GRN:3},JP2012:{LDP:294,CDP:57,ISH:54,KMT:31,MIN:18,JCP:8},DK2011:{VE:47,SU:44,DF:22,RV:17,VG:16,EL:12,LA:9,KF:8},DK2019:{SU:48,VE:43,DF:16,RV:16,VG:14,EL:13,KF:12,AL:5,NB:4,LA:4},FI2011:{NK:44,SDF:42,PF:39,CE:35,SV:14,VL:10,SW:9,KR:6},FI2019:{SDF:40,PF:39,NK:38,CE:31,VL:20,SV:16,SW:9,KR:5,RB:0},CH2003:{UDC:55,PSS:52,PLR:36,CEN:28,VER:13,PLS:4,UDF:2},CH2019:{UDC:53,PSS:39,PLR:29,VER:28,CEN:25,VLB:16,PBD:3,PEV:3,UDF:1},IE2020:{SF:37,FF:38,FG:35,GRN:12,LAB:6,SD:6,PBP:5,AON:1}};
const errs=[];
for(const k of Object.keys(REAL)){const c=C[k];if(!c){errs.push('manca '+k);continue}const acc={};let runs=0,gov={};
 const me=c.parties.filter(p=>!p.np&&!p.fixed).sort((a,b)=>b.seats-a.seats)[0].id;
 for(let r=0;r<10;r++){try{newGame(k,me,'camp');S.opt={};S.cap=3;let g=0;while(S.screen==='campaign'&&g++<20){S.modal=null;if(S.queue)S.queue.length=0;act('endweek')}
  if(S.screen!=='results'){errs.push(k+' no results '+S.screen);continue}
  const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tot!==c.seats)errs.push(k+' seggi '+tot+' vs '+c.seats);
  if(c.bicam&&/^IT(19|200|201)/.test(k)){const st=Object.values(S.sseats||{}).reduce((a,b)=>a+b,0);if(Math.abs(st-c.seats2)>1)errs.push(k+' senato '+st+' vs '+c.seats2)}
  Object.entries(S.seats).forEach(([p,v])=>acc[p]=(acc[p]||0)+v);runs++;
  act('toform');let h=0;while(S.screen==='formation'&&h++<12){act('propose');S.modal=null}
  if(S.gov)gov[S.gov.pm]=(gov[S.gov.pm]||0)+1;
  for(let q=0;q<4&&S.screen!=='over';q++){S.modal=null;if(S.queue)S.queue.length=0;S.cap=4;for(const t of ['pan','par','leg','ele','rap']){S.tab=t;try{const x=renderGov();if(/NaN|undefined/.test(x)&&r==0&&q==0)errs.push(k+' ui '+t)}catch(e){errs.push(k+' render '+t)}}act('endq');S.modal=null}
 }catch(e){errs.push(k+' '+e.stack.split('\\n').slice(0,3).join('|'))}}
 const R=REAL[k];console.log(k,'sim/reale:',Object.keys(R).map(p=>p+' '+Math.round((acc[p]||0)/Math.max(1,runs))+'/'+R[p]).join(' '),'| governi',JSON.stringify(gov))}
console.log('ERRS',JSON.stringify(errs.slice(0,12)),errs.length);
`);
