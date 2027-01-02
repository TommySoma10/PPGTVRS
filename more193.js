/* ===== v176: la storia lunga da un anno a scelta =====
   Si sceglie una delle elezioni vere del Paese e la partita comincia da quella campagna. Il gioco ripercorre in silenzio gli anni prima, con ogni fatto
   avvenuto come nei libri, e fotografa il Paese: partiti, leader, seggi del voto precedente, legge elettorale, leggi, moneta, conti, organismi internazionali.
   La fotografia prende il posto del capitolo in C[...] solo finché si sceglie il partito e si parte; poi C torna com'era. */
(function(){
const A=SAGA171,D=A.DATI,Q=A.Q,J=o=>JSON.parse(JSON.stringify(o));
/* il governo in carica quando si andò a votare: anno.trimestre partito del capo + alleati / appoggio esterno. TEC = tecnico o affari correnti.
   Mancano gli anni in cui comincia un capitolo: lì il governo è già scritto nello scenario. */
const GOV={
IT:'1953.1 UCD+PRI;1958.1 UCD;1963.1 UCD+SDI+PRI;1968.1 UCD+PSU+PRI;1972.1 UCD;1979.1 UCD+PRI+SDI;1983.1 UCD+PSU+SDI+PLN;1987.1 UCD;1996.1 TEC/PSD+PPC+LN;2001.1 PSD+PPC+VER+CI+SOC;2006.1 MA+AT+NM+LN',
ES:'1979.0 UD;1986.1 PSE;1989.3 PSE;1993.1 PSE;1996.0 PSE;2000.0 UP/UC;2004.0 UP;2008.0 PSE/PC;2015.3 UP;2019.1 PSE;2019.3 PSE;2023.2 PSE+AC+PC/EC+PNE+AE',
PT:'1979.3 TEC/PP+AS;1980.3 AS+CDS;1983.1 AS+CDS;1985.3 PP+AS;1987.2 AS;1991.3 AS;1995.3 AS;1999.3 PP;2002.0 PP;2005.0 AS+CDS;2009.2 PP;2019.3 PP/BR+CD;2022.0 PP;2024.0 PP;2025.1 AS+CDS',
GR:'1977.3 ND;1981.3 ND;1985.1 PA;1989.1 PA;1990.1 TEC/ND+PA+SYN;1993.3 ND;1996.2 PA;2000.1 PA;2004.0 PA;2007.2 ND;2009.3 ND;2015.2 SY+EE;2019.2 SY;2023.1 ND',
FR:'1962.3 RR+RI;1967.0 RR+RI;1968.1 RR+RI;1973.0 RR+RI+CDM;1978.0 UDF+RR;1981.1 UDF+RR;1986.0 PSD+MRG;1988.1 RR+UDF;1993.0 PSD+MRG;1997.1 RR+UDF;2024.1 REN+MDC+HOR',
DE:'1953.2 CU+LFP+DP;1957.2 CU+DP;1961.2 CU;1965.2 CU+LFP;1969.2 CU+SDA;1976.3 SDA+LFP;1980.3 SDA+LFP;1983.0 CU+LFP;1987.0 CU+LFP;1990.3 CU+LFP;1994.3 CU+LFP;1998.2 CU+LFP;2002.2 SDA+GRU;2009.2 CU+SDA;2013.2 CU+LFP;2017.2 CU+SDA;2025.0 SDA+GRU',
UK:'1950.0 LAB;1951.3 LAB;1955.1 CON+LNA;1959.3 CON+LNA;1964.3 CON+LNA;1966.0 LAB;1970.1 LAB;1974.0 CON;1974.3 LAB;1983.1 CON;1987.1 CON;1992.1 CON;2001.1 LAB;2005.1 LAB;2015.1 CON+LIB;2019.3 CON;2024.2 CON',
AT:'1949.3 CU+SDA;1953.0 CU+SDA;1956.1 CU+SDA;1959.1 CU+SDA;1962.3 CU+SDA;1966.0 CU+SDA;1970.0 CU;1971.3 SDA;1975.3 SDA;1979.1 SDA;1983.1 SDA;1986.3 SDA+HP;1990.3 SDA+CU;1994.3 SDA+CU;1995.3 SDA+CU;1999.3 SDA+CU;2002.3 CU+HP;2006.3 CU+BZO;2008.2 SDA+CU;2013.2 SDA+CU;2024.2 CU+GRU',
BE:'1949.1 PS+CDV;1950.1 CDV+VLD;1954.1 CDV;1958.1 PS+VLD;1961.0 CDV+VLD;1965.1 CDV+PS;1968.0 CDV+EN+VLD;1971.3 CDV+EN+PS;1974.0 PS+CDV+EN+VLD+MR;1977.1 CDV+EN+VLD+MR;1978.3 CDV+EN+PS+VRU+NVA+FDF;1981.3 CDV+EN+PS+VRU;1985.3 CDV+EN+VLD+MR;1987.3 CDV+EN+VLD+MR;1991.3 CDV+EN+PS+VRU;1995.1 CDV+EN+PS+VRU;1999.1 CDV+EN+PS+VRU;2003.1 VLD+MR+PS+VRU+ECO+GRN;2007.1 VLD+MR+PS+VRU;2014.1 PS+CDV+VLD+MR+VRU+EN;2019.1 MR+CDV+VLD;2024.1 VLD+PS+VRU+MR+CDV+ECO+GRN',
CA:'1949.1 LIB;1953.2 LIB;1957.1 LIB;1958.0 PCD;1962.1 PCD;1963.1 PCD;1965.3 LIB;1968.1 LIB;1972.3 LIB;1974.2 LIB;1979.1 LIB;1980.0 PCD;1984.2 LIB;1988.3 PCD;1997.1 LIB;2000.3 LIB;2004.1 LIB;2006.0 LIB;2008.3 CON;2011.1 CON;2021.2 LIB;2025.1 LIB',
CH:'1951.3 PLR+CEN+UDC+PSS;1955.3 PLR+CEN+UDC;1959.3 PLR+CEN+UDC;*1963 PLR+CEN+PSS+UDC;2011.3 PLR+PSS+CEN+PBD+UDC;2015.3 PLR+PSS+CEN+PBD+UDC;2023.3 PLR+PSS+UDC+CEN',
DK:'1947.3 VE;1950.2 SU;1953.1 VE+KF;1953.2 VE+KF;1957.1 SU;1960.3 SU+RV+RET;1964.2 SU+RV;1966.3 SU;1968.0 SU;1971.2 RV+VE+KF;1973.3 SU;1975.0 VE;1977.0 SU;1979.3 SU+VE;1981.3 SU;1984.0 KF+VE+CED+KRI;1987.2 KF+VE+CED+KRI;1988.1 KF+VE+CED+KRI;1990.3 KF+VE+RV;1994.2 SU+RV+CED+KRI;1998.0 SU+RV;2001.3 SU+RV;2005.0 VE+KF/DF;2007.3 VE+KF/DF;2015.1 SU+RV;2022.3 SU/RV+VG+EL',
CZ:'1992.1 OFO+CKD+CDA;1996.1 COD+CKD+CDA;2002.1 CSD;2010.1 TEC/COD+CSD;2013.3 TEC/CSD;2017.3 CSD+CAN+CKD;2021.3 CAN+CSD/CSC;2025.3 COD+CST+CTO+CKD',
FI:'1948.2 SV+SDF+CE+SW;1951.2 CE+SDF+SW+LIB;1954.0 TEC/NK+SW+LIB;1958.2 TEC/CE+SDF;1962.0 CE;1966.0 CE+NK+SW+LIB;1970.0 SDF+CE+SV+TPS+SW;1972.0 TEC/SDF+CE;1975.2 TEC/SDF+CE;1979.0 SDF+CE+SV+LIB;1983.0 SDF+CE+SW+LIB;1987.0 SDF+CE+SW+SMP;1991.0 NK+SDF+SW;1995.0 CE+NK+SW;1999.0 SDF+NK+SV+SW+VL;2003.0 SDF+NK+SV+SW;2007.0 CE+SDF+SW;2015.1 NK+SDF+SW+KR;2023.1 SDF+CE+VL+SV+SW',
IE:'1951.1 FG+LAB+CNP+CNT;1954.1 FF;1957.0 FG+LAB+CNT;1961.3 FF;1965.1 FF;1969.1 FF;1973.0 FF;1977.1 FG+LAB;1981.1 FF;1982.0 FG+LAB;1982.3 FF;1987.0 FG;1989.1 FF;1992.3 FF;1997.1 FG+LAB+DL;2002.1 FF+PD;2007.1 FF+PD;2016.0 FG+LAB;2024.3 FG+FF+GRN',
LU:'1954.1 LCS+LSA;1959.0 LCS+LSA;1964.1 LCS+LDP;1968.3 LCS+LSA;1979.1 LDP+LSA;1984.1 LCS+LDP;1989.1 LCS+LSA;1994.1 LCS+LSA;1999.1 LCS+LSA;2004.1 LCS+LDP;2009.1 LCS+LSA;2018.3 LDP+LSA+LGR;2023.3 LDP+LSA+LGR',
IS:'1949.3 IAL+ISJ+IFR;1953.1 IFR+ISJ;1956.1 ISJ+IFR;1959.1 IAL/ISJ;1959.3 IAL/ISJ;1963.1 ISJ+IAL;1967.1 ISJ+IAL;1971.1 ISJ+IAL;1974.1 IFR+ISL+IUN;1978.1 ISJ+IFR;1979.3 IAL/ISJ;1983.1 ISJ+ISL+IFR;1987.1 IFR+ISJ;1991.1 IFR+IAL+ISL+IBG;1995.1 ISJ+IAL;1999.1 ISJ+IFR;2003.1 ISJ+IFR;2007.1 ISJ+IFR;2013.1 ISF+IVG;2017.3 ISJ+IVI+IBF;2021.2 IVG+ISJ+IFR;2024.3 ISJ+IFR',
AD:'1997.0 ALB;2001.0 ALB;2005.1 ALB;2009.1 ALB;2019.1 ADA;2023.1 ADA/ALI',
MT:'1966.0 MPN;1971.1 MPN;1976.2 MPL;1981.3 MPL;1992.0 MPN;1996.3 MPN;1998.2 MPL;2008.0 MPN;2013.0 MPN;2017.1 MPL;2022.0 MPL',
JP:'*1958 LDP;1986.2 LDP+NLC;1996.3 LDP+REW+SAK;*2000 LDP+KMT',
NL:'1948.2 KVP+PVA;1952.1 PVA+KVP+CHU+LVP;1956.1 PVA+KVP+ARP+CHU;1959.0 KVP+ARP+CHU;1963.1 KVP+ARP+CHU+LVP;1967.0 ARP+KVP;1971.1 KVP+ARP+CHU+LVP;1972.3 ARP+KVP+CHU+LVP;1977.1 PVA+CDV+PPR+DP;1981.1 CDV+LVP;1982.2 CDV+DP;1986.1 CDV+LVP;1989.2 CDV+LVP;1994.1 CDV+PVA;1998.1 PVA+LVP+DP;2002.1 PVA+LVP+DP;2003.0 CDV+LPF+LVP;2006.3 CDV+LVP;2010.1 CDV+CP;2021.0 LVP+CDV+DP+CP;2023.3 LVP+CDV+DP+CP;2025.3 TEC/LVP+BBP',
NO:'*1949 NAP;1969.2 NSP+NHO+NVE+NKF;1973.2 NKF+NSP+NVE;1977.2 NAP;1981.2 NAP;1985.2 NHO+NKF+NSP;1989.2 NAP;1997.2 NAP;2001.2 NAP;2005.2 NKF+NHO+NVE;2009.2 NAP+NSV+NSP;2013.2 NAP+NSV+NSP;2017.2 NHO+NFP/NKF+NVE;2025.2 NAP/NSP+NSV',
PL:'1993.2 UDM+KLD+WAK;1997.2 NLD+SL;2001.2 AWS;2005.2 NLD;2007.3 PIO;2011.3 KOE+SL;2019.3 PIO;2023.3 PIO',
SE:'1952.2 S+C;1956.2 S+C;*1958 S;1979.2 L;1982.2 C+L;*1985 S;1994.2 M+L+C+KD;1998.2 S;2002.2 S/V+MP;2006.2 S/V+MP;2010.2 M+L+C+KD;2014.2 M+L+C+KD',
RO:'1992.2 TEC/RPS;2000.3 RCD+RSD+RUD;2004.3 RPS/RUD;2008.3 RPN+RUD;2012.3 RPS+RPN;2016.3 TEC/RPN+RPS;2024.3 RPS+RPN',
US:'1952.3 ADA;1956.3 PCN;1960.3 PCN;1964.3 ADA;1968.3 ADA;1972.3 PCN;1976.3 PCN;1980.3 ADA;1984.3 PCN;1988.3 PCN;1996.3 ADA;2000.3 ADA;2004.3 PCN;2012.3 ADA;2020.3 PCN;2024.3 ADA'};
/* liste e coalizioni dove la legge le premia */
const COAL={IT:{1953.1:[['UCD','SDI','PLN','PRI']],1996.1:[['PSD','PPC','VER','PRI','SOC'],['MA','AT','CC']],2001.1:[['MA','AT','LN','NM'],['PSD','PPC','VER','CI','SOC']],2006.1:[['MA','AT','NM','LN'],['PSD','PPC','RP','VER','IDV','CI','SOC']]}};
/* leggi elettorali nate da una scelta del governo di allora, non da un fatto */
const LEGGE={IT:{1953.1:'pr53'},FR:{1986:'pr5'}},DOPO={IT:[[1993,2,'matt'],[2005,3,'porc'],[2017,3,'rosat']],CZ:[[2001,0,'cz06'],[2021,2,'cz5']],BE:[[2003,0,'be5']]};
/* partiti che i libri contano già divisi e che allora erano ancora uno solo */
const UNITI={BE:{1968:['CDV','EN']},/* nel 1994 i socialisti avevano ancora il vecchio nome */IT:{1994:['PSU','SOC']}};
const votiDi=(c,t)=>{const o={...D[c].voti.find(x=>x[0]===t)[1]},u=(UNITI[c]||{})[chiave(t)];if(u){o[u[0]]=(o[u[0]]||0)+(o[u[1]]||0);delete o[u[1]]}return o};
/* chi è al Quirinale e all'Eliseo */
const QUIR=[[1948,1],[1955,1],[1962,1],[1964,3],[1971,3],[1978,2],[1985,1],[1992,1],[1999,1],[2006,1],[2013,1],[2015,0],[2022,0],[2029,0]];
const ELISEO={1962:['RR','Charles de Garonne',1965,3],1967:['RR','Charles de Garonne',1972,3],1968:['RR','Charles de Garonne',1972,3],1973:['RR','Georges Pompignan',1976,1],1978:['UDF','Valéry Giscourt',1981,1],1981:['UDF','Valéry Giscourt'],1986:['PSD','François Mitteraud',1988,1],1988:['PSD','François Mitteraud'],1993:['PSD','François Mitteraud',1995,1],1997:['RR','Jacques Chardin',2002,1],2024:['REN','Emmanuel Marcel',2027,1]};
/* da quando si è dentro: [unione, uscita], NATO */
const UE={LU:[-272],MT:[-87],IT:[-272],FR:[-272],DE:[-272],BE:[-272],NL:[-272],DK:[-212],UK:[-212,-24],IE:[-212],GR:[-180],ES:[-160],PT:[-160],AT:[-124],FI:[-124],CZ:[-87],PL:[-87],SE:[-124],RO:[-76]},
 NATO={LU:-307,IS:-307,IT:-307,FR:-307,UK:-307,BE:-307,NL:-307,DK:-307,NO:-307,PT:-307,CA:-307,GR:-296,DE:-283,ES:-175,CZ:-107,PL:-107,FI:-11,RO:-88,SE:-7,US:-307};
/* voti che non erano elezioni politiche (servono solo a tracciare la rotta) */
const NOVOTO={GR:[2024.25],PL:[2025.75]};
const anno=t=>2026+Math.floor(t/4),chiave=t=>anno(t)+(t-4*Math.floor(t/4))/10;
/* il voto e il momento in cui si comincia: se un capitolo parte entro un trimestre, si comincia da lui */
const capT=(c,t)=>{const k=D[c].cap.find(x=>x[1]<0&&(x[1]===t||x[1]===t+1));return k?k[1]:t};
const anni=c=>{const d=D[c],no=NOVOTO[c]||[],L=[];d.voti.forEach(([t],i)=>{if(t>=0||no.includes(2026+t/4)||d.cap.some(x=>x[0]===c&&x[1]<=t))return;const s=i?capT(c,t):d.cap[0][1];L.push({v:t,t:s,y:anno(t),primo:!i})});
 L.forEach(x=>x.n=x.y+(L.filter(z=>z.y===x.y).length>1?' '+['inverno','primavera','estate','autunno'][x.v-4*Math.floor(x.v/4)]:''));return L};
function governo(c,t){const k=chiave(t);let r=null;(GOV[c]||'').split(';').forEach(z=>{const m=/^(\*?)([\d.]+) ([^/]+)(?:\/(.+))?$/.exec(z);if(!m)return;if(m[1]?anno(t)>=+m[2]:Math.abs(+m[2]-k)<.05)r={pm:m[3].split('+')[0],cab:m[3].split('+').slice(1),sup:m[4]?m[4].split('+'):[]}});return r}
/* ---------- il giro silenzioso ---------- */
/* mio: all'inizio vera e propria un partito creato, o ritoccato da te, tiene la quota che gli hai dato e gli altri si dividono il resto */
function calibra(o,mio){const ids=S.plist.filter(p=>!S.P[p].fixed);ids.forEach(p=>S.P[p].base=clamp(S.P[p].base||0,-12,12));const T={};let sm=0;ids.forEach(p=>{const v=o[A.conc(p)];T[p]=v==null?(S.P[p].minority?.5:S.P[p].np?.3:.05):Math.max(v,.05);sm+=T[p]});if(mio){const cu=loadCustom()||{},fx={};ids.forEach(p=>{const z=S.P[p].custom?+S.P[p].tgt:cu[p]&&typeof cu[p].tgt==='number'?cu[p].tgt:null;if(z>0)fx[p]=clamp(z,.3,45)});const f=Object.keys(fx),q=Math.min(85,f.reduce((a,p)=>a+fx[p],0));if(f.length){const al=ids.filter(p=>!(p in fx)).reduce((a,p)=>a+T[p],0)||1;f.forEach(p=>T[p]=fx[p]*al/(100-q));sm=ids.reduce((a,p)=>a+T[p],0)}}
 for(let i=0;i<16;i++){const n=computeShares().nat;ids.forEach(p=>S.P[p].base+=.9*Math.log(T[p]/sm/Math.max(n[p],1e-6)))}}
const locali=L=>[...new Set(L.map(A.loc).filter(Boolean))];
function unisci(L){L.forEach(g=>{const x=locali(g);if(x.length<2)return;S.coal=S.coal.map(z=>z.filter(p=>!x.includes(p))).filter(z=>z.length);S.coal.push(x)})}
function capCoal(k){const q=C[k].coal;return q?q.map(z=>z.map(p=>A.conC(k,p))):null}
function fatto(f){const s=A.sg(),k=f.k,chi=k==='lista'||k==='fonde'?[A.loc(f.a),A.loc(f.b)]:f.p?[A.loc(f.p)]:[0];
 const ci=k==='lista'?chi[0]&&chi[1]:k==='fonde'?(chi[0]||chi[1])&&chi[0]!==chi[1]:chi[0]!==null,gia=f.n&&k!=='cambia'&&k!=='fonde'&&A.loc(f.n);
 s.f[f.id]=1;if(!ci||gia)return;if(k==='colpo'&&f.se){let ok=true;try{ok=f.se()}catch(e){ok=false}/* le leggi elettorali cambiano comunque */if(!ok&&!/elaw/.test(String(f.f)))return}
 A.esegui(f)}
const memo={};
/* il Paese alla vigilia del voto: tutto quello che serve a cominciare da lì */
function foto(c,v){const id=c+v;if(memo[id])return memo[id];const d=D[c],v0=S,T=capT(c,v),k0=d.cap[0][0];let r=null;
 smonta();const aC=addCustomParties,aP=applyCustom,om=openModal;addCustomParties=()=>{};applyCustom=()=>{};
 try{newGame(k0,C[k0].parties.find(p=>!p.np&&!p.fixed).id,'camp');S.preview=1;A.avvia(c);S.camp=null;S.screen='ai';S.modal=null;S.queue=[];
  /* nessuno di questi partiti è il tuo */
  S.P.__={...J(S.P[S.me]),id:'__',name:'',base:-20};S.me='__';openModal=()=>{};
  let prima=d.voti[0][0],da=0,prima0=null;const g=A.sg().g,scr=(L,n)=>{for(const x in g)g[x]*=Math.pow(.99,n);L.forEach(p=>g[p]=1-(1-(g[p]||0))*Math.pow(.99,n))};
  const vota=t=>{const o=votiDi(c,t);calibra(o);const kc=d.cap.find(x=>x[1]===capT(c,t)),cl=(COAL[c]||{})[chiave(t)]||kc&&capCoal(kc[0]);prima0=S.coal;if(cl)unisci(cl);const le=(LEGGE[c]||{})[chiave(t)];if(le)S.elaw=le;
   return o};
  const seggi=()=>{const a=allocate(computeShares());S.seats=a.seats;if(a.sseats)S.sseats=a.sseats};
  /* contano solo il voto che ha eletto i seggi di oggi e quello che sta per cominciare */
  const PV=d.voti.map(x=>x[0]).filter(x=>x<v&&!(NOVOTO[c]||[]).includes(2026+x/4)).pop(),cs=computeShares;const muto=x=>{A.muto(x);computeShares=x?()=>({nat:Object.fromEntries(S.plist.map(p=>[p,.05])),reg:Object.fromEntries(C[S.cid].regions.map(q=>[q.id,Object.fromEntries(S.plist.map(p=>[p,.05]))]))}):cs};
  try{if(PV===prima){vota(prima);seggi()}muto(true);
  for(let t=prima;t<=T;t++){S.t=t;A.capitolo();A.camere();
   for(const f of d.fatti)if(f.t<=t&&!A.sg().f[f.id])try{fatto(f)}catch(e){console.log('193 '+f.id,e.message)}
   A.volti();const e=t>prima&&d.voti.find(x=>x[0]===t);
   (DOPO[c]||[]).forEach(([y,q,l])=>{if(Q(y,q)===t)S.elaw=l});if(e){const gv=governo(c,t);if(gv)scr([gv.pm,...gv.cab],t-da);da=t;if(t===PV){muto(false);A.scena();vota(t);seggi();S.coal=prima0.map(z=>z.filter(p=>S.plist.includes(p)));muto(true)}}
   S.modal=null;S.queue=[]}
  }finally{muto(false)}A.scena();
  S.t=T;const o=vota(v),kc=d.cap.find(x=>x[1]===T),k=S.cid,q=C[k];
  /* i seggi alla vigilia: dallo scenario, se si comincia insieme a lui, se no dal voto precedente rifatto con la legge di allora */
  let seats=S.seats,ss=S.sseats;if(kc){const m={},n={};q.parties.forEach(p=>{const l=A.loc(A.conC(k,p.id));if(l){m[l]=p.seats||0;n[l]=p.s||0}});seats=m;if(ss)ss=n;}
  let gv=governo(c,v);if(kc){const z=q.gov,f=p=>p==='TEC'?p:A.conC(k,p);gv={pm:f(z.pm),cab:z.cab.map(f),sup:z.sup.map(f)}}
  const l=p=>p==='TEC'?p:A.loc(p);gv={pm:l(gv.pm),cab:locali(gv.cab),sup:locali(gv.sup)};if(!gv.pm)gv.pm=gv.cab.shift()||S.plist.slice().sort((a,b)=>(seats[b]||0)-(seats[a]||0))[0];
  /* resta chi quell'anno era sulla scheda o ha ancora seggi; chi manca dai libri di allora non c'è */
  const tieni=p=>{const P=S.P[p];if((p==='TEC'||p==='SVA')&&!q.parties.some(x=>x.id===p))return false;return P.fixed||P.np||P.minority||o[A.conc(p)]!=null||(seats[p]||0)>0||[gv.pm,...gv.cab,...gv.sup].includes(p)};
  const ids=S.plist.filter(tieni),via=S.plist.filter(p=>!ids.includes(p));const al={...A.sg().al};via.forEach(p=>delete al[p]);
  const chi=[gv.pm,...gv.cab],qv=t=>{const x=d.voti.find(z=>z[0]===t)[1];return chi.reduce((a,p)=>a+(x[p==='TEC'?'':(A.sg().al[p]||p)]||0),0)},pi=d.voti.findIndex(x=>x[0]===v);
  const sat=kc?q.gov.sat:Math.round(clamp(45+(pi>0&&gv.pm!=='TEC'?(qv(v)-qv(d.voti[pi-1][0]))*1.1:-6),30,60));
  const parties=ids.map(p=>{const P=J(S.P[p]);['base','camp','gm','tr','val','age','home','bio','sty','homeB','tgt','prof'].forEach(x=>delete P[x]);const v=o[A.conc(p)];return {...P,tgt:v==null?(P.np||P.minority?.5:.1):v,seats:seats[p]||0,s:ss&&ss[p]||0}}).sort((a,b)=>(a.np?1:0)-(b.np?1:0)||b.tgt-a.tgt);
  /* i seggi di chi non c'è più siedono tra le altre liste */
  const tot=parties.reduce((a,p)=>a+p.seats,0),alt=parties.find(p=>p.id==='ALT');if(kc&&alt&&tot<q.seats)alt.seats+=q.seats-tot;
  const f={};d.fatti.forEach(x=>{if(x.t<=T)f[x.id]=1});
  const s={...J(A.sg()),al,f,st:[],t0:T,da:anno(v),v:J(A.sg().v||{})};['pot','capo','capoT','ap','ap2','ril','mossa','mio'].forEach(x=>delete s[x]);if(c==='FR'&&T>-104)s.quin=1;if(c==='FR'&&chiave(v)===1986)s.prop=1;
  /* il debito dell'anno: quello dei libri */
  r={c,v,t:T,k,cap:kc?1:0,parties,gov:{...gv,sat},coal:S.coal.map(z=>z.filter(p=>ids.includes(p))).filter(z=>z.length),elaw:S.elaw,regions:J(C[k].regions.map(x=>({b:x.b,seats:x.seats,sen:x.sen}))),veto:J(C[k].veto),
   seats:C[k].seats,seats2:C[k].seats2,est:C[k].est,sva:C[k].sva,mon:J(C[k].mon||null),econ:J(C[k].econ),debt:A.debito(T),landGov:C[k].landGov?Object.fromEntries(Object.entries(C[k].landGov).map(([x,z])=>[x,z.filter(p=>ids.includes(p))])):null,s}}
 catch(e){console.log('193 foto',c,v,e.stack||e.message)}
 finally{addCustomParties=aC;applyCustom=aP;openModal=om;A.pulisci();S=v0}
 return memo[id]=r}
/* ---------- la fotografia al posto del capitolo, solo nel menu ---------- */
let su=null;
function smonta(){if(!su)return;const c=C[su.k];su.n.forEach(k=>{if(su.o[k]===undefined)delete c[k];else c[k]=su.o[k]});c.regions.forEach((r,i)=>{const q=su.r[i];r.b=q.b;r.seats=q.seats;if(q.sen!=null)r.sen=q.sen});su=null}
/* chi governa alla vigilia, in una riga */
const chi=F=>{const N=L=>L.map(p=>nome(F,p)).reduce((a,x,i,A)=>a+(i?(i===A.length-1?' e ':', '):'')+x,''),pm=F.gov.pm,b=F.gov.cab,s=F.gov.sup;return pm==='TEC'?'Al governo ci sono i tecnici'+(s.length?', sostenuti da '+N(s):'')+'.':'Al governo c’è '+nome(F,pm)+(b.length?' con '+N(b):'')+(s.length?', con l’appoggio di '+N(s):'')+'.'};
const nome=(F,p)=>p==='TEC'?'un governo tecnico':(F.parties.find(x=>x.id===p)||{}).name||p;
function monta(F){smonta();A.pulisci();const c=C[F.k],Y=anno(F.v),tr=F.econ,n={parties:J(F.parties),gov:J(F.gov),coal:J(F.coal),elaw:F.elaw,t0:F.t,elecT:F.t,veto:F.veto,seats:F.seats,seats2:F.seats2,est:F.est,sva:F.sva,mon:F.mon||undefined,now:null,label:D[F.c].nome+' '+Y,name:D[F.c].nome+' '+Y,regColor:c.regColor,landGov:F.landGov||undefined};
 if(!F.cap){/* i conti di quell'anno; con un capitolo che comincia adesso ci sono già quelli dello scenario */const e=J(tr);e.g=+(e.gpot).toFixed(1);e.u=+(e.ustar).toFixed(1);e.i=+(e.pit).toFixed(1);e.debt=Math.round(F.debt);e.pol=+clamp(e.rn,0,18).toFixed(1);n.econ=e}else n.econ={...J(tr)};
 if(c.bicam){const i=QUIR.reduce((a,x,j)=>Q(...x)<F.t?j:a,0);n.presName=F.t<=Q(1948,1)?c.presName:'il Presidente eletto nel '+QUIR[i][0];n.presUntil=Math.max(F.t+1,Q(...QUIR[i+1]))}
 const el=F.c==='FR'&&ELISEO[Y];if(el)n.semiScen={party:(F.parties.find(p=>(F.s.al[p.id]||p.id)===el[0])||{id:F.gov.pm}).id,name:el[1]};
 const L=ELAWS[F.elaw]||{};n.sys='Nel '+Y+' si vota così: '+(L.name||'').toLowerCase()+'. '+(L.desc||L.d||'');
 su={k:F.k,n:Object.keys(n),o:{},r:c.regions.map(r=>({b:r.b,seats:r.seats,sen:r.sen}))};su.n.forEach(k=>{su.o[k]=c[k];if(n[k]===undefined)delete c[k];else c[k]=n[k]});c.regions.forEach((r,i)=>{const q=F.regions[i];r.b=J(q.b);r.seats=q.seats;if(q.sen!=null)r.sen=q.sen})}
/* ---------- si parte ---------- */
function parti(F){const c=F.c,Y=anno(F.v),T=F.t;S.saga=J(F.s);S.intl={eu:UE[c]&&T>=UE[c][0]&&!(UE[c][1]&&T>=UE[c][1])?1:0,euro:D[c].euro||c==='IT'?(T>=Q(D[c].euro||1999,0)?1:0):0,nato:NATO[c]!=null&&T>=NATO[c]?1:0,wto:1};S.intlPend=null;S.dirs=[];S.dirN=0;S.dirNext=S.t+1;S.in153={eu:S.intl.eu?1:undefined,nato:S.intl.nato?1:undefined};
 /* le leggi in vigore quell'anno */
 S.passed=S.passed.filter(id=>{const l=LAWS.find(x=>x.id===id);return !(l&&l.base)});LAWS.forEach(l=>{if(l.base&&l.cc===CID()&&l.y0<=Y&&(!l.y1||Y<=l.y1)&&!S.passed.includes(l.id))S.passed.push(l.id)});S.blKey=CID()+':'+Y;S.v145=1;
 /* le scelte degli anni prima le ha già fatte chi c'era */
 S.v165=S.v165||{};(D[c].eventi||[]).forEach(q=>{if(q.t<T)S.v165[q.id]='storia'});
 if(c==='FR'&&S.semi){const e=ELISEO[Y];if(e&&e[2]){S.preFirst=false;S.semiT=Q(e[2],e[3])}else if(e){S.preFirst=true;S.semiT=null}}
 A.scena();econDerived();calibra(votiDi(c,F.v),1);pollNow();S.startShare=computeShares().nat[S.me]||0;S.share0={...computeShares().nat};S.startDebt=E().debt;S.startU=E().u;S.econ0={...S.econ0,debt:E().debt,def:E().def};
 if(S.camp){S.camp.start=S.startShare;S.camp.v171=null}
 if(window.REALRESET)REALRESET()}
const scelto=()=>typeof SETUP!=='undefined'&&SETUP.saga&&SETUP.anno171!=null?SETUP.anno171:null;
function scegli(v){const c=SETUP.saga,x=anni(c).find(z=>z.v===v);if(!x)return;const vecchio=SETUP.pid,conc=su&&scelto()!=null?(foto(c,scelto()).s.al[vecchio]||vecchio):vecchio;
 if(x.primo){smonta();SETUP.anno171=null;SETUP.cid=D[c].cap[0][0];SETUP.pid=null}
 else{const F=foto(c,v);if(!F)return;monta(F);SETUP.anno171=v;SETUP.cid=F.k;const p=F.parties.find(p=>!p.np&&(F.s.al[p.id]||p.id)===conc);SETUP.pid=p?p.id:null}if(window.REALRESET)REALRESET()}
const _ac=act;act=function(a,v){
 if(a==='dec193'){SETUP.dec193=+v;render();return}
 if(a==='anno171'){scegli(+v);if(typeof UX!=='undefined'&&UX)UX.showP=0;render();return}
 if(a==='setc'||a==='saga171'||a==='resume'||a==='newgame'||a==='edopen'){smonta();if(typeof SETUP!=='undefined')SETUP.anno171=null,SETUP.dec193=null;return _ac.apply(this,arguments)}
 if(a==='start'&&scelto()!=null){const c=SETUP.saga,F=foto(c,scelto()),v0=S;if(!F||!SETUP.pid)return;monta(F);SETUP.saga=null;const rd=render;render=()=>{};
  try{_ac.apply(this,arguments)}finally{render=rd;SETUP.saga=c;smonta()}
  if(S&&S!==v0){parti(F);SETUP.anno171=null;SETUP.cid=D[c].cap[0][0]}render();return}
 const r=_ac.apply(this,arguments);if(su&&S&&!S.preview&&S.screen&&S.screen!=='setup')smonta();return r};
/* ---------- la scelta sullo schermo ---------- */
function box(){const c=typeof SETUP!=='undefined'&&SETUP.saga;if(!c||!D[c])return '';const L=anni(c),v=scelto(),on=x=>v==null?x.primo:x.v===v,dec={};L.forEach(x=>{const k=Math.floor(x.y/10)*10;(dec[k]=dec[k]||[]).push(x)});const q=L.find(on)||L[0],n=Math.max(0,2026-q.y),d0=Math.floor(q.y/10)*10,kd=dec[SETUP.dec193]?SETUP.dec193:d0;
 return '<div class="a193" id="a193"><h3>Da che anno cominci</h3><p class="l171">Ogni anno è una vera elezione. Trovi i partiti, i leader, i seggi, le leggi e la moneta di allora; gli anni prima sono andati come nei libri.</p>'+'<div class="d193" role="group" aria-label="Decennio">'+Object.keys(dec).map(k=>'<button class="btn sm '+(k==kd?'on':'')+'" aria-pressed="'+(k==kd)+'" data-a="dec193" data-v="'+k+'">'+(k<2000?'Anni ’'+String(k).slice(2):'Dal '+k)+'</button>').join('')+'</div><div class="d193 y" role="group" aria-label="Anno">'+dec[kd].map(x=>'<button class="btn sm '+(on(x)?'on':'')+'" aria-pressed="'+on(x)+'" data-a="anno171" data-v="'+x.v+'">'+x.n+'</button>').join('')+'</div>'+'<p class="l171" role="status"><b>Si comincia dal '+q.y+'.</b> '+(v!=null?esc(chi(foto(c,v)))+' ':'')+(n>1?'Mancano '+n+' anni a oggi, poi si va oltre.':'Un anno appena e sei a oggi, poi si va oltre.')+'</p></div>'}
const _rs=renderSetup;renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof h!=='string'||SETUP.ed||!SETUP.saga)return h;const m=h.indexOf('2 · Scegli il tuo partito');if(m<0)return h;const i=h.lastIndexOf('<h3',m),j=h.lastIndexOf('<div class="row sp wrapr"',i),z=j>=0&&i-j<120?j:i;return h.slice(0,z)+box()+h.slice(z)};
const st=typeof document!=='undefined'&&document.createElement?document.createElement('style'):null;
if(st&&document.head){st.textContent='.a193{border:1.5px solid var(--accent);border-radius:14px;padding:12px;margin:8px 0 14px}.a193 h3{margin:0}.d193{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.d193.y{border-top:1px solid var(--line);padding-top:8px}#a193 .d193 .btn.sm{min-height:44px;min-width:62px;justify-content:center;font-variant-numeric:tabular-nums}';document.head.appendChild(st)}
GUIDE131.push(()=>[['Cominciare da un anno a scelta','Nella storia lunga, dopo il Paese, scegli da quale elezione cominciare: gli anni proposti sono quelli in cui si votò davvero. Gli anni prima si considerano andati come nei libri: trovi i partiti, i leader, i seggi del voto precedente, il governo uscente, la legge elettorale, le leggi in vigore, la moneta e il debito di allora. Da quel voto in poi la storia è tua e segue le stesse regole di chi comincia dal primo anno: fatti, scelte, vento della storia e stanchezza del potere.']]);
window.ANNO193={anni,foto,monta,smonta,parti,scegli,governo,su:()=>su,voti:votiDi,GOV,chiave};
/* la sigla vera di allora */
if(window.REALAB&&window.REALEP){const _ab=REALAB;window.REALAB=p=>REALEP(p)||_ab(p)}
})();
