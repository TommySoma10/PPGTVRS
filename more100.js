/* ===== v113: imposte dettagliate (scaglioni sul reddito, IVA, imposta sulle imprese) ===== */
(function(){
const E_=s=>esc(s);
/* TAXDATA */
const TXD={
IT:{y:2026,med:22000,br:[[0,0],[8500,23],[28000,33],[50000,43]],vat:[22,10],corp:24},
DE:{y:2025,med:36000,br:[[0,0],[12100,14],[17400,24],[68500,42],[277800,45]],vat:[19,7],corp:30},
FR:{y:2025,med:23000,br:[[0,0],[11500,11],[29300,30],[83800,41],[180300,45]],vat:[20,5.5],corp:25},
ES:{y:2025,med:21000,br:[[0,0],[5550,19],[12450,24],[20200,30],[35200,37],[60000,45],[300000,47]],vat:[21,10],corp:25},
UK:{y:2025,med:29000,br:[[0,0],[12570,20],[50270,40],[125140,45]],vat:[20,5],corp:25,cur:'£'},
US:{y:2025,med:45000,br:[[0,0],[15750,10],[27675,12],[64225,22],[119100,24],[213050,32],[266250,35],[642100,37]],vat:null,corp:21,cur:'$'},
GR:{y:2026,med:13000,br:[[0,9],[10000,20],[20000,26],[30000,34],[40000,39],[60000,44]],vat:[24,13],corp:22},
PT:{y:2025,med:13000,br:[[0,13],[8060,16.5],[12160,22],[17230,25],[22310,32],[28400,35.5],[41630,43.5],[83700,48]],vat:[23,13],corp:20},
NL:{y:2025,med:38000,br:[[0,36],[38400,37.5],[76800,49.5]],vat:[21,9],corp:25.8},
PL:{y:2025,med:65000,br:[[0,0],[30000,12],[120000,32]],vat:[23,8],corp:19,cur:'zł'},
AT:{y:2025,med:30000,br:[[0,0],[13300,20],[21600,30],[35800,40],[69200,48],[103000,50],[1000000,55]],vat:[20,10],corp:23},
SE:{y:2025,med:360000,br:[[0,0],[25000,32],[625800,52]],vat:[25,12],corp:20.6,cur:'kr'},
BE:{y:2025,med:28000,br:[[0,0],[10900,25],[16300,40],[28800,45],[49800,50]],vat:[21,6],corp:25},
IE:{y:2025,med:40000,br:[[0,0],[20000,20],[44000,40]],vat:[23,13.5],corp:12.5},
DK:{y:2025,med:390000,br:[[0,8],[51600,40],[611800,52]],vat:[25,25],corp:22,cur:'DKK'},
FI:{y:2025,med:33000,br:[[0,0],[21000,20],[33000,30],[52000,42],[150000,52]],vat:[25.5,14],corp:20},
CA:{y:2025,med:48000,br:[[0,0],[16100,20],[57400,30],[114750,38],[177900,43],[253400,50]],vat:[5,0],corp:26.5,cur:'C$'},
LU:{y:2026,med:58000,br:[[0,0],[13230,8],[30000,22],[54000,39],[117450,40],[234870,42]],vat:[17,8],corp:23.9},
BR:{y:2026,med:38000,br:[[0,0],[60000,15],[88000,27.5]],vat:[26,10],corp:34,cur:'R$'},
KR:{y:2026,med:42000000,br:[[0,6],[14000000,15],[50000000,24],[88000000,35],[150000000,38],[300000000,40],[500000000,42],[1000000000,45]],vat:[10,0],corp:25,cur:'₩'},
AR:{y:2026,med:22000000,br:[[0,0],[42000000,15],[57000000,27],[120000000,35]],vat:[21,10.5],corp:35,cur:'AR$'},
AU:{y:2026,med:72000,br:[[0,0],[18200,15],[45000,30],[135000,37],[190000,45]],vat:[10,0],corp:30,cur:'A$'},
NZ:{y:2026,med:61000,br:[[0,10.5],[15600,17.5],[53500,30],[78100,33],[180000,39]],vat:[15,15],corp:28,cur:'NZ$'},
AL:{y:2026,med:900000,br:[[0,0],[360000,13],[2400000,23]],vat:[20,6],corp:15,cur:'L'},
SM:{y:2026,med:29000,br:[[0,9],[10000,13],[18000,17],[28000,21],[38000,25],[50000,28],[65000,31],[80000,35]],vat:[17,6],corp:18},
IS:{y:2026,med:9600000,br:[[0,0],[2480000,31.5],[5980000,38],[16790000,46.3]],vat:[24,11],corp:20,cur:'kr'},
AD:{y:2026,med:28500,br:[[0,0],[24000,5],[40000,10]],vat:[4.5,1],corp:10},
MT:{y:2026,med:24500,br:[[0,0],[12000,15],[16000,25],[60000,35]],vat:[18,7],corp:35},
RO:{y:2026,med:60000,br:[[0,10]],vat:[21,11],corp:16,cur:'lei'},
CZ:{y:2026,med:546000,br:[[0,0],[205000,15],[1763000,23]],vat:[21,12],corp:21,cur:'Kč'},
NO:{y:2025,med:610000,br:[[0,0],[100000,8],[200500,31],[306000,34],[697000,43],[942400,46],[1410700,47]],vat:[25,15],corp:22,cur:'kr'},
CH:{y:2025,med:84300,br:[[0,0],[18500,5],[50000,14],[100000,23],[200000,30],[750000,34]],vat:[8.1,2.6],corp:14.4,cur:'CHF'},
 JP:{y:2025,med:3200000,br:[[0,15],[1950000,20],[3300000,30],[6950000,33],[9000000,43],[18000000,50],[40000000,55]],vat:[10,8],corp:30,cur:'¥'}
};
const GP={stu:.12,pre:.2,gio:.3,agr:.32,rur:.38,pen:.4,lav:.48,dip:.58,cet:.78,imp:.88};
const cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const base=()=>TXD[CID()]||TXD.IT;
const clone=x=>({br:x.br.map(b=>[...b]),vat:x.vat?[...x.vat]:null,corp:x.corp});
const cur=()=>S.fisc||clone(base());
const cy=()=>base().cur||'€';
/* quantili della distribuzione lognormale dei redditi */
function qn(p){const a=[-39.6968302866538,220.946098424521,-275.928510446969,138.357751867269,-30.6647980661472,2.50662827745924],b=[-54.4760987982241,161.585836858041,-155.698979859887,66.8013118877197,-13.2806815528857],c=[-7.78489400243029e-3,-.322396458041136,-2.40075827716184,-2.54973253934373,4.37466414146497,2.93816398269878],d=[7.78469570904146e-3,.32246712907004,2.445134137143,3.75440866190742];
 if(p<.02425){const q=Math.sqrt(-2*Math.log(p));return(((((c[0]*q+c[1])*q+c[2])*q+c[3])*q+c[4])*q+c[5])/((((d[0]*q+d[1])*q+d[2])*q+d[3])*q+1)}
 if(p>.97575)return -qn(1-p);const q=p-.5,r=q*q;return(((((a[0]*r+a[1])*r+a[2])*r+a[3])*r+a[4])*r+a[5])*q/(((((b[0]*r+b[1])*r+b[2])*r+b[3])*r+b[4])*r+1)}
/* lognormale fino al 95° percentile, poi coda di Pareto */
const inc=p=>p<=.95?base().med*Math.exp(.85*qn(p)):base().med*Math.exp(.85*qn(.95))*Math.pow(.05/(1-p),1/1.9);
const GRID=[];for(let i=0;i<190;i++)GRID.push([(i+.5)/200,1/200]);for(let i=0;i<50;i++){const u=.05*Math.pow(.88,i),l=i===49?0:u*.88;GRID.push([1-(u+l)/2,u-l])}
function taxOf(br,y){let t=0;for(let i=0;i<br.length;i++){const lo=br[i][0],hi=i+1<br.length?br[i+1][0]:Infinity;if(y>lo)t+=(Math.min(y,hi)-lo)*br[i][1]/100}return t}
function mtr(br,y){let r=0;br.forEach(b=>{if(y>b[0])r=b[1]});return r/100}
/* gettito, con reazione dell'imponibile alle aliquote marginali */
function pitRev(br){const b0=base().br;let t=0;GRID.forEach(([p,w])=>{let y=inc(p);const m0=mtr(b0,y),m1=mtr(br,y);y*=Math.pow((1-m1)/(1-m0),.3);t+=w*taxOf(br,y)});return t}
const vatRev=v=>{const v0=base().vat;const f=(x,x0,w)=>w*x*Math.pow((100+x0)/(100+x),1.2)*(x>x0?1-Math.min(.5,(x-x0)*.012):1);return f(v[0],v0[0],.7)+f(v[1],v0[1],.3)};
const corpRev=r=>r*Math.pow((100-r)/(100-base().corp),1.1);
const MEMO={};
function delta(f){const mk=CID()+S.cid+JSON.stringify(f);return MEMO[mk]||(MEMO[mk]=delta0(f))}
function delta0(f){const c=CO(),b=base();
 const pit=c.tax.tl*.5*(pitRev(f.br)/pitRev(b.br)-1);
 const vat=b.vat&&f.vat?c.tax.iva*(b.vat[0]<=10?.3:.65)*(vatRev(f.vat)/vatRev(b.vat)-1):0;
 const corp=c.tax.ti*.85*(corpRev(f.corp)/corpRev(b.corp)-1);
 return {pit,vat,corp,tot:pit+vat+corp}}
window.FISC={delta,data:TXD,taxOf,cur,base,clone};
/* effetti sui gruppi: quanto cambia il reddito disponibile di un gruppo tipico */
function groupFx(a,b){const g={};Object.entries(GP).forEach(([k,p])=>{const y=inc(p);let v=-(taxOf(b.br,y)-taxOf(a.br,y))/y*100*1.6;
  if(a.vat&&b.vat){const w=p<.45?1:.7;v-=((b.vat[0]-a.vat[0])*.45+(b.vat[1]-a.vat[1])*.35)*w*.9}
  const dc=b.corp-a.corp;if(k==='imp')v-=dc*.8;else if(k==='cet')v-=dc*.2;else if(k==='lav'||k==='dip')v+=dc*.12;
  if(Math.abs(v)>.05)g[k]=cl(v,-12,12)});return g}
function preview(d){const now=cur();const g=groupFx(now,d);const dT=delta(d).tot-delta(now).tot;
 const rate=(f,p)=>taxOf(f.br,inc(p))/inc(p)*100;const prog=(rate(d,.9)-rate(now,.9))-(rate(d,.25)-rate(now,.25));
 const govE=S.gov?S.P[S.gov.pm].pos[0]:0;const right=cl(-dT*1.5-prog*.5-(d.corp-now.corp)*.2,-4,4);
 return {g,dT,prog,law:{id:'_fisc',money:true,pos:{e:cl(govE+2.5*right,-10,10)},g}}}
/* --- conti --- */
const _ed=econDerived;
econDerived=function(){_ed.apply(this,arguments);try{if(S.fisc){const e=E();e.fiscD=delta(S.fisc).tot;e.rev+=e.fiscD;e.def=e.interest-(e.rev-e.spend)}else E().fiscD=0}catch(x){}};
/* --- scheda --- */
const num=x=>Number(x).toLocaleString('it-IT',{maximumFractionDigits:1});
const money=x=>Math.round(x).toLocaleString('it-IT')+' '+cy();
const sgn=(x,d)=>(x>0?'+':x<0?'−':'')+Math.abs(x).toLocaleString('it-IT',{maximumFractionDigits:d??2,minimumFractionDigits:d??2});
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const stepper=(a,i,val,dis)=>dis?`<b class="mono">${val}</b>`:`<span class="row" style="gap:4px;flex-wrap:nowrap"><button class="btn sm" data-a="tax" data-v="${a}:${i}:-1" aria-label="Diminuisci">−</button><b class="mono" style="min-width:64px;text-align:center">${val}</b><button class="btn sm" data-a="tax" data-v="${a}:${i}:1" aria-label="Aumenta">+</button></span>`;
window.taxCard=function(){
 if(!S.gov)return '';const pm=S.gov.pm===S.me;const now=cur();const d=pm&&S.ui.fd?S.ui.fd:now;const b=base();const scen=!!CO().scen;
 const line=(l,c)=>`<div class="row sp" style="gap:8px;padding:5px 0;border-bottom:1px solid var(--line);flex-wrap:wrap"><span>${l}</span>${c}</div>`;
 let h=`<div class="card span"><h3>Imposte</h3><p class="note">${scen?'Negli scenari storici la struttura è quella di oggi, semplificata: non sono le aliquote dell’epoca.':(CID()==='CH'?'Confederazione, Cantone e Comune insieme, come media indicativa: ogni Cantone ha le sue aliquote. ':'')+'Struttura semplificata sul sistema del '+b.y+': non comprende detrazioni, contributi e addizionali.'}</p>`+(window.IRPEF205?IRPEF205.sezione(pm):'');
 h+=`<div class="lbl" style="margin-top:14px">Consumi e imprese</div>`;
 const ivaL=S.passed.includes('iva')?(S.lawLv&&S.lawLv.iva!=null?+S.lawLv.iva:2):0;if(d.vat)h+=line('IVA ordinaria'+(ivaL?` <span class="note">· di cui −${num(ivaL)} per la legge approvata</span>`:''),stepper('v',0,num(Math.max(0,d.vat[0]-ivaL))+'%',!pm))+line('IVA ridotta',stepper('v',1,num(d.vat[1])+'%',!pm));
 else h+=line('IVA','<span class="note">Non esiste un’IVA nazionale</span>');
 h+=line('Imposta sui profitti delle imprese',stepper('c',0,num(d.corp)+'%',!pm));
 const tot=delta(now).tot;if(Math.abs(tot)>.005)h+=`<p class="note">Rispetto al punto di partenza, IVA e imposta sulle imprese valgono ${sgn(tot)}% del PIL di entrate.</p>`;
 if(pm){
  if(same(d,now))h+=`<p class="note" style="margin-top:8px">Cambia IVA o imposta sulle imprese: vedrai gettito, gruppi colpiti e voto, poi le porti in Parlamento.</p>`;
  else{const pv=preview(d);const vt=voteLaw(pv.law);const wait=4-(S.t-(S.fiscT??-9999));
   const fx=Object.entries(pv.g).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).map(([k,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E_(GN[k]?GN[k].name:k)} ${num(Math.abs(v))}</span>`).join('');
   h+=`<div class="sep" style="margin:12px 0"></div><p><b>Gettito: ${sgn(pv.dT)}% del PIL (${pv.dT>=0?'+':'−'}${mld(Math.abs(pv.dT))})</b></p><div class="row wrapr" style="gap:5px">${fx}</div>${voteBar(vt)}<div class="row wrapr" style="gap:6px;margin-top:10px"><button class="btn pri" data-a="tax" data-v="send:0:0" ${S.cap<2||wait>0?'disabled':''}>Porta IVA e imprese in Parlamento · 2</button><button class="btn" data-a="tax" data-v="reset:0:0">Annulla</button></div>${wait>0?`<p class="note wa">IVA e imprese si toccano una volta all’anno: si può di nuovo tra ${wait===1?'un trimestre':wait+' trimestri'}.</p>`:''}`}}
 return h+'</div>'};
const _act=act;
act=function(a,v){
 if(a!=='tax')return _act.apply(this,arguments);
 if(!S.gov||S.gov.pm!==S.me){render();return}
 const [k,is,ss]=String(v).split(':');const i=+is,s=+ss;const d=S.ui.fd?clone(S.ui.fd):clone(cur());
 if(k==='v'&&d.vat){d.vat[i]=cl(d.vat[i]+s,0,30);if(d.vat[1]>d.vat[0])d.vat[i]=d.vat[1-i]}
 if(k==='c')d.corp=cl(d.corp+s,0,50);
 if(k==='reset'){S.ui.fd=null;render();return}
 if(k==='send'){if(S.cap<2||S.t-(S.fiscT??-9999)<4||same(d,cur())){render();return}
  const pv=preview(d);const vt=voteLaw(pv.law);const c=vt.ch[0]||{yes:0,no:0,abs:0};S.cap-=2;S.fiscT=S.t;
  S.vlog=S.vlog||[];S.vlog.unshift({n:'IVA e imposta sulle imprese',pass:!!vt.pass,y:c.yes,no:c.no,a:c.abs,t:S.t,me:''});S.vlog.length=Math.min(S.vlog.length,15);
  if(vt.pass){S.fisc=d;satG(pv.g);E().dem-=pv.dT*.5;M().gpot-=0;econDerived();S.ui.fd=null;logm('Approvate le nuove aliquote di IVA e imprese: gettito '+sgn(pv.dT)+'% del PIL.');newsAdd('law',{n:'la riforma di IVA e imprese',gov:true},1.3);
   openModal({kind:'msg',kick:'Parlamento',t:'IVA e imposta sulle imprese: approvate',tx:'Passa con '+c.yes+' sì e '+c.no+' no. Il gettito cambia di '+sgn(pv.dT)+'% del PIL.'})}
  else{S.unity=Math.max(0,S.unity-4);logm('Bocciate in Parlamento le nuove aliquote di IVA e imprese.');openModal({kind:'msg',kick:'Parlamento',t:'IVA e imposta sulle imprese: bocciate',tx:'Solo '+c.yes+' sì contro '+c.no+' no: le aliquote restano com’erano.'})}
  render();return}
 S.ui.fd=same(d,cur())?null:d;render()};
})();
