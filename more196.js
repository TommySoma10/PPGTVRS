/* ===== v180: il finale della storia lunga =====
   Quando la partita arriva a oggi si apre il racconto: chi ha vinto e chi ha governato da te e nei libri, i conti, le istituzioni, le svolte in cui
   le due storie si sono separate, e un epilogo tra dodici. Si rilegge in ogni momento dal Quadro e a fine partita. I finali scoperti restano nel Menu. */
(function(){
const A=SAGA171,D=A.DATI,Q=A.Q,X=x=>esc(String(x==null?'':x)),sg=()=>A.sg(),anno=t=>2026+Math.floor(t/4),p1=v=>fmt1(v*100)+'%',io=()=>A.conc(S.me);
/* ---------- il diario della partita ---------- */
function diario(){const s=sg();if(!s||S.preview||!S.gov)return null;const f=s.fin=s.fin||{da:S.t,v:[],g:[],q0:A.quota(S.me),d0:E().debt};
 const L=S.lastRes;if(L&&L.nat&&L.t>=f.da&&!f.v.some(x=>x[0]===L.t)){const w=S.plist.filter(p=>S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&L.nat[p]>0).sort((a,b)=>L.nat[b]-L.nat[a])[0];
  if(w)f.v.push([L.t,A.conc(w),S.P[w].name,+L.nat[w].toFixed(4),+(L.nat[S.me]||0).toFixed(4),(L.seats||{})[S.me]||0,me().name])}
 if(!f.g.length||S.screen==='gov'||S.screen==='ai'){const pm=S.gov.pm,k=pm==='TEC'||!S.P[pm]?'TEC':A.conc(pm),r=govRole(S.me)>=1?1:govRole(S.me)>0?.5:0,u=f.g[f.g.length-1],n=k==='TEC'?'Governi tecnici':S.P[pm].name;
  /* chi ha il voto in calendario e non ha ancora un governo conta ancora come prima */
  if(!u||u[1]!==k||u[3]!==(pm===S.me?1:r?.5:0))f.g.push([S.t,k,n,pm===S.me?1:r?.5:0])}
 return f}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&!S.over)diario()}catch(e){console.log('196',e.message)}return r};
/* ---------- quello che dicono i libri ---------- */
function nomeVero(c,k,t){if(k==='TEC')return 'Governi tecnici';const L=D[c].cap.slice().sort((a,b)=>(a[1]<=t?t-a[1]:1e4+a[1]-t)-(b[1]<=t?t-b[1]:1e4+b[1]-t));for(const [z] of L){const r=A.refC(z,k);if(r&&r.name)return r.name}const f=D[c].fatti.find(f=>f.n===k&&f.o&&f.o.name);if(f)return f.o.name;const p=A.loc(k);return p&&S.P[p]?S.P[p].name:null}
const NO={GR:[2024.25],PL:[2025.75]},voti=c=>D[c].voti.filter(x=>x[0]<0&&!(NO[c]||[]).includes(2026+x[0]/4));
const primo=o=>Object.keys(o).filter(k=>k!=='ALT').sort((a,b)=>o[b]-o[a])[0];
/* il partito del capo del governo, da quando (anno.trimestre, 0 = inverno): la successione vera, compresi i cambi tra un voto e l'altro */
const VERI={
IT:'1948.0 UCD;1981.2 PRI;1982.3 UCD;1983.2 PSU;1987.1 UCD;1992.2 PSU;1993.1 TEC;1994.1 MA;1995.0 TEC;1996.1 PPC;1998.3 PSD;2001.1 MA;2006.1 PPC;2007.3 PDP;2008.1 FP;2011.3 TEC;2013.1 PDP;2018.1 MC;2021.0 TEC;2022.3 PL',
ES:'1977.0 UD;1982.3 PSE;1996.1 UP;2004.1 PSE;2011.3 UP;2018.1 PSE',
PT:'1976.0 PP;1978.2 TEC;1980.0 AS;1983.1 PP;1985.3 AS;1995.3 PP;2002.1 AS;2005.0 PP;2011.1 AS;2015.3 PP;2024.1 AS',
LU:'1945.3 LCS;1974.1 LDP;1979.2 LCS;2013.3 LDP;2023.3 LCS',
MT:'1962.0 TEC;1962.1 MPN;1971.1 MPL;1987.1 MPN;1996.3 MPL;1998.2 MPN;2013.0 MPL',
IS:'1946.1 ISJ;1947.0 IAL;1949.3 ISJ;1950.0 IFR;1953.2 ISJ;1956.2 IFR;1958.3 IAL;1959.3 ISJ;1971.2 IFR;1974.2 ISJ;1978.2 IFR;1979.3 IAL;1980.0 ISJ;1983.1 IFR;1987.2 ISJ;1988.2 IFR;1991.1 ISJ;2004.2 IFR;2006.1 ISJ;2009.0 ISF;2013.1 IFR;2017.0 ISJ;2017.3 IVG;2024.1 ISJ;2024.3 ISF',
AD:'1993.3 AGR;1994.3 ALB;2009.1 APS;2011.1 ADA',
GR:'1974.2 ND;1981.3 PA;1989.2 ND;1989.3 TEC;1990.1 ND;1993.3 PA;2004.0 ND;2009.3 PA;2011.3 TEC;2012.1 ND;2015.0 SY;2019.2 ND',
FR:'1958.1 RR;1976.2 UDF;1981.1 PSD;1986.0 RR;1988.1 PSD;1993.1 RR;1997.1 PSD;2002.1 RR;2012.1 PSD;2017.1 REN;2024.2 LRU;2024.3 MDC;2025.2 REN',
DE:'1949.0 CU;1969.3 SDA;1982.3 CU;1998.3 SDA;2005.3 CU;2021.3 SDA;2025.1 CU',
UK:'1945.0 CON;1945.2 LAB;1951.3 CON;1964.3 LAB;1970.1 CON;1974.0 LAB;1979.1 CON;1997.1 LAB;2010.1 CON;2024.2 LAB',
AT:'1945.0 SDA;1946.0 CU;1970.1 SDA;2000.0 CU;2007.0 SDA;2017.3 CU;2019.1 TEC;2020.0 CU',
BE:'1946.0 PS;1949.2 CDV;1954.1 PS;1958.2 CDV;1973.0 PS;1974.1 CDV;1999.2 VLD;2008.0 CDV;2011.3 PS;2014.3 MR;2020.3 VLD;2025.0 NVA',
CA:'1945.0 LIB;1957.1 PCD;1963.1 LIB;1979.1 PCD;1980.0 LIB;1984.2 PCD;1993.3 LIB;2006.0 CON;2015.3 LIB',
DK:'1945.0 SU;1945.3 VE;1947.3 SU;1950.3 VE;1953.2 SU;1968.0 RV;1971.3 SU;1973.3 VE;1975.0 SU;1982.2 KF;1993.0 SU;2001.3 VE;2011.3 SU;2015.1 VE;2019.1 SU',
CZ:'1990.0 OFO;1992.2 COD;1998.0 TEC;1998.2 CSD;2006.2 COD;2009.1 TEC;2010.2 COD;2013.2 TEC;2014.0 CSD;2017.3 CAN;2021.3 COD;2025.3 CAN',
FI:'1945.0 NK;1946.0 SV;1948.2 SDF;1950.0 CE;1953.3 TEC;1954.1 SW;1954.3 CE;1956.0 SDF;1957.1 CE;1957.3 TEC;1958.2 SDF;1959.0 CE;1963.3 TEC;1964.2 CE;1966.1 SDF;1970.1 TEC;1970.2 CE;1971.3 TEC;1972.0 SDF;1975.1 TEC;1975.3 CE;1977.1 SDF;1987.1 NK;1991.1 CE;1995.1 SDF;2003.1 CE;2011.1 NK;2015.1 CE;2019.1 SDF;2023.1 NK',
IE:'1948.0 FF;1948.1 FG;1951.1 FF;1954.1 FG;1957.0 FF;1973.0 FG;1977.2 FF;1981.2 FG;1982.0 FF;1982.3 FG;1987.0 FF;1994.3 FG;1997.1 FF;2011.0 FG;2020.1 FF;2022.3 FG;2025.0 FF',
JP:'1955.0 JDP;1955.3 LDP;1993.2 NIH;1994.1 SHN;1994.2 JSP;1996.0 LDP;2009.2 CDP;2012.3 LDP',
NL:'1946.0 PVA;1946.2 KVP;1948.2 PVA;1958.3 KVP;1966.3 ARP;1967.1 KVP;1971.2 ARP;1973.1 PVA;1977.3 CDV;1994.2 PVA;2002.2 CDV;2010.3 LVP;2024.2 TEC;2026.0 DP',
NO:'1945.0 NAP;1965.3 NSP;1971.0 NAP;1972.3 NKF;1973.3 NAP;1981.3 NHO;1986.1 NAP;1989.3 NHO;1990.3 NAP;1997.3 NKF;2000.0 NAP;2001.3 NKF;2005.3 NAP;2013.3 NHO;2021.3 NAP',
PL:'1991.0 KLD;1991.3 PC;1992.2 UDM;1993.3 SL;1995.0 NLD;1997.3 AWS;2001.3 NLD;2005.3 PIO;2007.3 KOE;2015.3 PIO;2023.3 KOE',
SE:'1948.0 S;1976.3 C;1978.3 L;1979.3 C;1982.3 S;1991.3 M;1994.3 S;2006.3 M;2014.3 S;2022.3 M;2026.0 S',
RO:'1990.0 RPS;1991.3 TEC;1992.3 RPS;1996.3 RCD;2000.3 RPS;2004.3 RPN;2008.3 RSD;2012.0 TEC;2012.1 RPS;2015.3 TEC;2017.0 RPS;2019.3 RPN;2023.2 RPS;2025.2 RPN;2026.0 RPS',
US:'1948.0 ADA;1953.0 PCN;1961.0 ADA;1969.0 PCN;1977.0 ADA;1981.0 PCN;1993.0 ADA;2001.0 PCN;2009.0 ADA;2017.0 PCN;2021.0 ADA;2025.0 PCN'};
const serie=c=>(VERI[c]||'').split(';').filter(Boolean).map(z=>{const [d,p]=z.split(' ');return [Q(+d.slice(0,4),+d[5]),p]});
function tratti(c,da,a){const S_=serie(c);if(!S_.length)return [];return S_.map(([t,k],i)=>[Math.max(t,da),Math.min(i<S_.length-1?S_[i+1][0]:a,a),k]).map((x,i)=>i===0?[da<x[0]?da:x[0],x[1],x[2]]:x).filter(x=>x[1]>x[0])}
const mieiTratti=(f,a)=>f.g.map((x,i)=>[x[0],i<f.g.length-1?f.g[i+1][0]:a,x[1],x[2],x[3]]).filter(x=>x[1]>x[0]);
const somma=(L,f)=>{const o={};L.forEach(x=>{const k=f(x);o[k]=(o[k]||0)+x[1]-x[0]});return o};
/* ---------- i conti del racconto ---------- */
function conti(){const f=diario();if(!f)return null;const s=sg(),c=s.c,a=Math.min(S.t,Math.max(0,S.t)),T=Math.min(S.t,0),da=f.da,M=mieiTratti(f,S.t),B=tratti(c,da,T);
 const me_=M.filter(x=>x[4]===1).reduce((n,x)=>n+x[1]-x[0],0)/4,in_=M.filter(x=>x[4]>0).reduce((n,x)=>n+x[1]-x[0],0)/4,durata=Math.max(.25,(S.t-da)/4);
 /* quanti trimestri il governo era di un altro partito rispetto ai libri */
 let div=0,tot=0;const pmA=t=>{const x=M.find(z=>t>=z[0]&&t<z[1]);return x&&x[2]},pmB=t=>{const x=B.find(z=>t>=z[0]&&t<z[1]);return x&&x[2]};
 for(let t=da;t<T;t++){const x=pmA(t),y=pmB(t);if(!x||!y)continue;tot++;if(x!==y)div++}
 const st=s.st.filter(x=>D[c].fatti.some(z=>z.id===x.i)),no=st.filter(x=>!x.ok),V=voti(c);
 /* voto per voto: accanto a ogni tua elezione, quella vera più vicina */
 const E_=f.v.map(x=>{const r=V.slice().sort((p,q)=>Math.abs(p[0]-x[0])-Math.abs(q[0]-x[0]))[0],k=r&&primo(r[1]);return {t:x[0],w:x[1],wn:x[2],ws:x[3],m:x[4],s:x[5],r:r&&Math.abs(r[0]-x[0])<=10?{t:r[0],k,n:nomeVero(c,k,r[0]),v:r[1][k]/100}:null}});
 const cv=E_.filter(x=>x.r),dv=cv.length?cv.filter(x=>x.r.k!==x.w).length/cv.length:0;
 const dist=Math.round(100*clamp(.5*(tot?div/tot:0)+.3*dv+.2*(st.length?no.length/st.length:0),0,1));
 const deb=E().debt,dl=S.t<=0?A.debito(S.t):null;
 return {f,c,da,M,B,durata,me:me_,in:in_,E:E_,st,no,dist,deb,dl,q0:f.q0,q:A.quota(S.me),max:Math.max(f.q0,...f.v.map(x=>x[4]),0),nel:B.filter(x=>x[2]===io()).reduce((n,x)=>n+x[1]-x[0],0)/4,vinte:f.v.filter(x=>x[1]===io()).length}}
/* ---------- gli epiloghi ---------- */
const reg=()=>!!S.regime&&S.regime!=='dem';
const FIN=[
 ['regime','L’uomo solo al comando','Finire la storia con un regime al posto della democrazia',k=>reg()&&k.in>0,k=>'Sei arrivato a oggi, ma le regole con cui eri partito non ci sono più. I manuali di scuola li approva un ufficio del governo; quelli stampati all’estero raccontano un’altra cosa.'],
 ['padre','Padre della patria','Guidare il governo per più di vent’anni',k=>k.me>=20,k=>'Hai guidato il governo per '+Math.round(k.me)+' anni. Intere generazioni hanno votato soltanto pro o contro di te. Ti intitoleranno una piazza, e qualcuno di notte ne cambierà la targa.'],
 ['epoca','Un’epoca con il tuo nome','Guidare il governo tra dieci e vent’anni',k=>k.me>=10,k=>'Dieci anni e più a capo del governo bastano perché i giornali aggiungano «-ismo» al tuo nome. Metà del Paese lo dice con affetto.'],
 ['ribalta','Il sorpasso','Vincere le elezioni partendo da un partito sotto il 10%',k=>k.q0<.1&&k.vinte>0,k=>'All’inizio vi contavate in una sala. Poi, una notte di elezioni, il partito di cui nessuno sapeva la sigla è arrivato primo.'],
 ['ago','L’ago della bilancia','Stare al governo oltre dodici anni quasi sempre da alleato',k=>k.in>=12&&k.in>=2*k.me,k=>'Hai governato per '+Math.round(k.in)+' anni e quasi mai da solo in cima. I capi del governo passavano; al tavolo della maggioranza la tua sedia restava.'],
 ['meteora','La meteora','Toccare il 25% e chiudere sotto il 10%',k=>k.max>=.25&&k.q<.1,k=>'C’è stato un anno in cui sembravate destinati a tutto. Chi c’era conserva ancora i manifesti. Oggi restano pochi iscritti e un bel ricordo.'],
 ['crescita','Da corrente a partito vero','Raddoppiare i voti senza arrivare a guidare il governo',k=>k.me===0&&k.q>=k.q0*2&&k.q>=.05,k=>'Non hai mai avuto le chiavi del governo, ma i tuoi voti sono raddoppiati. Molte delle cose che dicevate da soli oggi le dicono tutti.'],
 ['stagione','Una stagione al governo','Guidare il governo per meno di dieci anni',k=>k.me>0,k=>'Hai avuto la tua occasione e l’hai usata: '+durata(k.me)+' alla guida del governo. Il resto l’hai passato a difendere quello che avevi fatto.'],
 ['ministri','Uomini e donne di governo','Entrare al governo senza mai guidarlo',k=>k.in>0,k=>'Il tuo partito ha avuto ministri, mai il capo del governo. Nelle foto ufficiali siete in seconda fila, ma ci siete.'],
 ['tramonto','La sede si svuota','Perdere due terzi dei voti senza mai governare',k=>k.q<k.q0/3,k=>'Gli elettori se ne sono andati un poco alla volta, senza rumore. In sede c’è ancora la bandiera del primo congresso.'],
 ['coscienza','La coscienza critica','Restare sempre all’opposizione, con i propri voti',k=>k.durata>=20,k=>'Sempre all’opposizione, per '+Math.round(k.durata)+' anni. Avete detto di no a tutti, e qualche volta avevate ragione prima degli altri.'],
 ['breve','Un capitolo breve','Arrivare a oggi con una storia corta',()=>true,k=>'La tua storia è durata poco, ma è arrivata fino a oggi. Le pagine migliori sono ancora bianche.']];
const durata=a=>a<1.5?(a<.9?Math.max(1,Math.round(a*4))*3+' mesi':'un anno'):Math.round(a)+' anni';
const finale=k=>FIN.find(x=>x[3](k));
const DIST=n=>n<20?['Quasi come nei libri','Chi confronta le due storie deve cercare le differenze nelle note.']:n<45?['La stessa strada, altre curve','Le grandi linee sono quelle dei libri, ma più di una volta il Paese ha girato dall’altra parte.']:n<70?['Un altro Paese','Gli stessi anni, spesso con altri al governo. Chi arriva dalla storia vera farebbe fatica a orientarsi.']:['Una storia tutta tua','Dei libri resta poco più del calendario.'];
/* ---------- l'albo dei finali scoperti ---------- */
const K='palazzo-finali',albo=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return {}}};
function segna(k){const x=finale(k),a=albo(),n=!a[x[0]];const s=sg();if(s.finOk!==x[0]){s.finOk=x[0];(a[x[0]]=a[x[0]]||[]).unshift(D[k.c].nome+' '+anno(k.da)+' · '+me().name);a[x[0]]=a[x[0]].slice(0,3);try{localStorage.setItem(K,JSON.stringify(a))}catch(e){}}return n}
function alboHTML(ora){const a=albo(),n=FIN.filter(x=>a[x[0]]).length;return '<details class="d171"><summary>I finali scoperti <small>'+n+' su '+FIN.length+'</small></summary>'+FIN.map(x=>'<div class="r171"><b>'+(a[x[0]]?X(x[1]):'Ancora da scoprire')+'</b>'+(ora===x[0]?' <span class="chip">questa partita</span>':'')+'<br><small>'+X(a[x[0]]?a[x[0]][0]:x[2]+'.')+'</small></div>').join('')+'</details>'}
/* ---------- la pagina ---------- */
function barre(L,tot){return L.length?L.map(([n,v,mio])=>'<div class="b196"><span>'+X(n)+(mio?' <small>(tu)</small>':'')+'</span><b>'+durata(v/4)+'</b><i><u style="width:'+Math.max(2,Math.round(100*v/tot))+'%'+(mio?'':';opacity:.5')+'"></u></i></div>').join(''):'<p class="l171">Ancora nessun governo da raccontare.</p>'}
function chiHaGovernato(k){const nm={};k.M.forEach(x=>nm[x[2]]=x[3]);const a=somma(k.M,x=>x[2]),b=somma(k.B,x=>x[2]),ord=o=>Object.keys(o).sort((x,y)=>o[y]-o[x]).slice(0,5),tot=Math.max(1,S.t-k.da);
 return '<div class="g196"><div><h4>Da te</h4>'+barre(ord(a).map(x=>[nm[x],a[x],x===io()]),tot)+'</div><div><h4>Nei libri</h4>'+(k.B.length?barre(ord(b).map(x=>[nomeVero(k.c,x,k.B.filter(z=>z[2]===x).pop()[0])||'Altri',b[x],x===io()]),tot):'<p class="l171">In Svizzera il governo è collegiale: i partiti maggiori siedono insieme nel Consiglio federale e non c’è un solo capo.</p>')+'</div></div><p class="l171 pic">Anni alla guida del governo, per partito del capo del governo.</p>'}
/* le svolte: i momenti in cui le due storie si separano */
function svolte(k){const L=[];k.E.filter(x=>x.r&&x.r.k!==x.w&&x.r.n).forEach(x=>L.push([x.t,Math.abs(x.ws-x.r.v)+(x.w===io()?.4:.1),x.wn+' arriva al primo posto con il '+p1(x.ws)+'.','Nei libri, '+(anno(x.r.t)===anno(x.t)?'quell’anno':'nel '+anno(x.r.t))+', '+x.r.n+' con il '+p1(x.r.v)+'.']));
 k.no.forEach(x=>{const f=D[k.c].fatti.find(z=>z.id===x.i);L.push([x.t,.22,'«'+f.h+'» non è andata come nei libri'+(x.x?': '+A.testo(x.x).replace(/\.+$/,''):'')+'.','Nella realtà: '+seasonLabel(f.t).toLowerCase()+'.'])});
 const p=k.M.find(x=>x[4]===1);if(p){const v=k.B.find(z=>p[0]>=z[0]&&p[0]<z[1]);if(v&&v[2]!==io())L.push([p[0],.5,me().name+' prende la guida del governo.','Nei libri il governo era di '+(v[2]==='TEC'?'tecnici':nomeVero(k.c,v[2],p[0])||'altri')+'.'])}
 return L.sort((a,b)=>b[1]-a[1]).slice(0,5).sort((a,b)=>a[0]-b[0])}
function istituzioni(k){const L=[],i=S.intl||{};
 if(reg())L.push('La democrazia è stata sospesa.');
 if(i.eu===0&&D[k.c].euro)L.push('Il Paese oggi è fuori dall’Unione europea.');else if(i.eu&&['NO','CH','UK'].includes(k.c))L.push('Il Paese oggi è nell’Unione europea: nei libri ne è fuori.');
 if(D[k.c].euro&&S.t>=Q(D[k.c].euro,0)&&!isEuro())L.push('Si paga ancora con la moneta nazionale.');
 if(!L.length)L.push('Costituzione, moneta e alleanze sono quelle che conosciamo.');return L}
function pagina(k,fine){const x=finale(k),d=DIST(k.dist),sv=svolte(k),oggi=S.t>=0,q=k.q-k.q0;
 const deb=k.dl==null?null:k.deb-k.dl;
 return '<div class="f196">'+(fine?'<h2>'+X(x[1])+'</h2><p class="lead">'+X(x[4](k))+'</p>':'<h2>La tua storia fin qui</h2><p class="lead">Dal '+anno(k.da)+' al '+anno(S.t)+'. Se la partita finisse oggi, il titolo sarebbe «'+X(x[1])+'».</p>')
 +'<div class="kpis"><div class="kpi"><div class="lbl">Voti del tuo partito</div><div class="n">'+p1(k.q)+'</div><small>'+(Math.abs(q)<.005?'come all’inizio':(q>0?'+':'−')+fmt1(Math.abs(q)*100)+' punti dall’inizio')+'</small></div><div class="kpi"><div class="lbl">Alla guida del governo</div><div class="n">'+(k.me?durata(k.me):'mai')+'</div><small>'+(!k.B.length?'in un governo collegiale':'nei libri '+(k.nel?durata(k.nel):'mai'))+'</small></div><div class="kpi"><div class="lbl">Elezioni</div><div class="n">'+k.f.v.length+'</div><small>al primo posto '+(k.vinte===1?'una volta':k.vinte?k.vinte+' volte':'mai')+'</small></div></div>'
 +'<h3>Quanto è lontana dalla storia vera</h3><div class="m196" role="img" aria-label="Distanza dalla storia vera: '+k.dist+' su 100"><u style="width:'+Math.max(2,k.dist)+'%"></u></div><p class="l171"><b>'+d[0]+' ('+k.dist+' su 100).</b> '+d[1]+'</p>'
 +(sv.length?'<h3>Le svolte</h3>'+sv.map(z=>'<div class="r171"><b>'+seasonLabel(z[0])+'.</b> '+X(z[2])+'<br><small>'+X(z[3])+'</small></div>').join(''):'<h3>Le svolte</h3><p class="l171">Finora nessuna: i voti e i partiti hanno seguito i libri.</p>')
 +'<h3>Chi ha governato</h3>'+chiHaGovernato(k)
 +(k.E.length?'<details class="d171"><summary>Voto per voto <small>'+k.E.length+'</small></summary><table class="tbl"><thead><tr><th>Anno</th><th>Primo da te</th><th>Primo nei libri</th><th class="r">Tu</th></tr></thead><tbody>'+k.E.map(z=>'<tr><td>'+anno(z.t)+'</td><td>'+X(z.wn)+' '+p1(z.ws)+'</td><td>'+(z.r&&z.r.n?X(z.r.n)+' '+p1(z.r.v)+(anno(z.r.t)!==anno(z.t)?' <small>('+anno(z.r.t)+')</small>':''):'—')+'</td><td class="r">'+p1(z.m)+'</td></tr>').join('')+'</tbody></table></details>':'')
 +'<h3>Il Paese che lasci</h3><p class="l171">Debito al '+Math.round(k.deb)+'% del PIL'+(deb==null?'':Math.abs(deb)<4?', come nei libri':', '+Math.round(Math.abs(deb))+' punti '+(deb>0?'più':'meno')+' che nei libri')+'. Disoccupazione al '+fmt1(E().u)+'%, prezzi al '+fmt1(E().i)+'% l’anno. '+istituzioni(k).map(X).join(' ')+'</p>'
 +(k.da>sg().t0+4?'<p class="l171 pic">Il diario di questa partita comincia nel '+anno(k.da)+': gli anni prima li hai giocati con una versione precedente.</p>':'')+(fine?alboHTML(x[0]):'')+'</div>'}
/* ---------- quando si apre ---------- */
window.FINE196={serie,conti,pagina,finale,FIN,diario,albo,apri:()=>{const k=conti();if(!k)return false;segna(k);openModal({kind:'msg',fine196:1,kick:'Sei arrivato a oggi',t:'La tua storia e quella vera',tx:'Da qui in avanti il futuro è scritto solo da te.'});return true}};
const _rm=renderModal;renderModal=function(){const m=S&&S.modal;if(!m||!m.fine196&&!m.fin196)return _rm.apply(this,arguments);
 try{const k=conti();return '<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">'+(m.fine196?'Sei arrivato a oggi':'La storia lunga')+'</div>'+pagina(k,!!m.fine196)+(m.fine196?'<p class="l171">Da qui in avanti il futuro è scritto solo da te.</p>':'')+'<div class="stack" style="margin-top:12px"><button class="btn pri" data-a="mclose" style="justify-content:center">'+(m.fine196?'Continua oltre oggi':'Torna al gioco')+'</button>'+(m.fine196?'<button class="btn" data-a="fine196" style="justify-content:center">Chiudi qui la partita</button>':'')+'</div></div></div>'}catch(e){console.log('196m',e.message);return _rm.apply(this,arguments)}};
const _ac=act;act=function(a,v){
 if(a==='storia196'){if(S&&!S.modal&&conti())S.modal={kind:'msg',fin196:1,kick:'La storia lunga',t:'La tua storia fin qui',tx:''};render();return}
 if(a==='fine196'){S.modal=null;S.queue=[];S.over={why:'La storia è arrivata a oggi, e tu hai deciso di fermarti qui.'};S.screen='over';render();return}
 const r=_ac.apply(this,arguments);if(a==='start')try{diario()}catch(e){console.log('196',e.message)}return r};
const _ro=renderOver;renderOver=function(){let h=_ro.apply(this,arguments);try{const k=sg()&&sg().fin&&S.gov?conti():null;if(k&&k.durata>=2){if(!sg().finOk)segna(k);h+='<div class="card" style="max-width:640px;margin-top:12px"><div class="lbl">La tua storia e quella vera</div>'+pagina(k,true)+'</div>'}}catch(e){console.log('196o',e.message)}return h};
const st=typeof document!=='undefined'&&document.createElement?document.createElement('style'):null;
if(st&&document.head){st.textContent='.f196 h3{margin:18px 0 6px}.f196 h4{margin:4px 0}.f196 .kpi small{display:block;color:var(--muted);line-height:1.3}.f196 .kpis{margin:12px 0}.g196{display:grid;grid-template-columns:1fr 1fr;gap:14px}@media(max-width:480px){.g196{grid-template-columns:1fr}}.b196{display:grid;grid-template-columns:1fr auto;gap:2px 8px;margin:6px 0;line-height:1.3}.b196 i{grid-column:1/-1;height:8px;border-radius:4px;background:var(--line);overflow:hidden}.b196 u,.m196 u{display:block;height:100%;background:var(--accent);border-radius:inherit}.m196{height:12px;border-radius:6px;background:var(--line);overflow:hidden;margin:6px 0}';document.head.appendChild(st)}
GUIDE131.push(()=>[['Il finale','Quando la storia lunga arriva a oggi il gioco la mette a confronto con quella vera: chi ha vinto e chi ha governato, le svolte, i conti, le istituzioni. Ci sono '+FIN.length+' finali, secondo come hai giocato; quelli scoperti restano segnati anche nelle partite dopo. Puoi continuare oltre oggi o chiudere lì. Prima di arrivarci, nel Quadro, «La tua storia fin qui» mostra il confronto fino a quel momento.']]);
})();
