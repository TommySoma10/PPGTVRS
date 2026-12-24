/* ===== v60: calibrazione 2026, Stati Uniti presidenziali, regole di Canada/Giappone/Belgio ===== */
(function(){
const PP=(cid,pid,o)=>{const p=C[cid].parties.find(x=>x.id===pid);if(p)Object.assign(p,o);else console.log('cal60: manca',cid,pid)};
/* --- Svezia: elezioni del 13 settembre 2026 --- */
[['S',99,28.0],['M',70,19.9],['SD',62,17.5],['V',30,8.4],['C',25,7.0],['KD',22,6.2],['MP',22,6.1],['L',19,5.3]].forEach(x=>PP('SE',x[0],{seats:x[1],tgt:x[2]}));
Object.assign(C.SE,{elecT:18,gdp:6900,gov:{pm:'S',cab:['MP'],sup:['V','C'],sat:42}});
Object.assign(C.SE.econ,{pol:1.75,avgR:2.0,u:8.5,i:1.8,g:2.0,debt:34});
/* --- Austria: sondaggi dicembre 2026, seggi 2024 --- */
[['HP',39.9],['CU',19.1],['SDA',15.7],['GRU',13.1],['LFP',5.4],['ALT',6.8]].forEach(x=>PP('AT',x[0],{tgt:x[1]}));
Object.assign(C.AT,{elecT:14,gdp:500,gov:{pm:'CU',cab:['SDA','LFP'],sup:[],sat:30}});C.AT.econ.debt=82;
/* --- Belgio --- */
Object.assign(C.BE,{elecT:13,gdp:640});C.BE.econ.debt=107;C.BE.gov.sat=30;
/* --- Irlanda: sondaggio Irish Times/Ipsos, settembre 2026 --- */
[['SF',23],['FF',18],['FG',17],['SD',8],['AON',5],['LAB',4],['GRN',3],['PBP',3],['IND',18],['ALT',1]].forEach(x=>PP('IE',x[0],{tgt:x[1]}));
Object.assign(C.IE,{elecT:13,gdp:560});
/* --- Canada: media sondaggi dicembre 2026 --- */
[['LIB',44.6],['CON',31.9],['NDP',11.0],['BQ',6.2],['GRN',2.7],['ALT',3.6]].forEach(x=>PP('CA',x[0],{tgt:x[1]}));
Object.assign(C.CA,{elecT:15,gdp:3150,gov:{pm:'LIB',cab:[],sup:[],sat:48}});Object.assign(C.CA.econ,{debt:107,pol:2.25,avgR:3.0});
/* --- Giappone --- */
C.JP.gov.sat=55;
/* --- Stati Uniti: Congresso eletto a novembre 2026 --- */
PP('US','PCN',{seats:210,s:46,tgt:46.2});PP('US','ADA',{seats:225,s:54,tgt:51.0});PP('US','LBR',{seats:0,s:0,tgt:1.0});PP('US','GRN',{seats:0,s:0,tgt:.8});PP('US','ALT',{seats:0,s:0,tgt:1.0});
Object.assign(C.US,{term:4,elecT:11,gdp:31000,gov:{pm:'PCN',cab:[],sup:[],sat:38},
 sys:'Maggioritario secco in 435 collegi per la Camera e 100 senatori. Il Presidente è eletto ogni quattro anni, guida il governo e ha il potere di veto. A novembre 2026 i democratici hanno conquistato Camera e Senato: governo diviso.'});
Object.assign(C.US.econ,{g:2.0,u:4.5,ustar:4.3,i:2.9,pol:3.5,base:4.2,avgR:3.8,debt:122});
CONST_DEF.US={head:'pres',premier:'parl',sen:'none',constr:true,age16:false,refProp:false,quorum:true};
CPROC_TXT.US='Servono due terzi di Camera e Senato e poi la ratifica di tre quarti degli Stati (38 su 50).';
DLC.US='Ordine esecutivo';
Object.assign(GOVT,{AT:'Landeshauptmann',SE:'presidente regionale',BE:'ministro-presidente',IE:'presidente regionale',CA:'premier provinciale',JP:'governatore',US:'governatore'});

/* --- Stati Uniti: Senato, filibuster, veto, midterm --- */
const US_STATES={NE:11,MW:12,SE:10,SC:4,CA:1,WE:12};
const _dlt=dlTerm;dlTerm=function(){return CID()==='US'?'Il Congresso deve convalidarlo con un voto della Camera':_dlt()};
const _ng=newGame;newGame=function(cid){const r=_ng.apply(this,arguments);if(S&&S.cid==='US'){S.sseats={};C.US.parties.forEach(p=>S.sseats[p.id]=p.s||0);S.us={midT:19,vetoes:0,ovr:0}}return r};
const _cl=chambersList;chambersList=function(){const L=_cl.apply(this,arguments);if(CID()==='US'&&S.sseats)L.push({k:'S',name:'Senato',seats:S.sseats,tot:100});return L};
const _vl=voteLaw;voteLaw=function(l,proposer,opts){
 const r=_vl.apply(this,arguments);opts=opts||{};
 if(CID()!=='US'||r.pres||opts.cons||!S.gov)return r;
 const pres=S.gov.pm,sponsor=proposer||pres,CL=chambersList();
 const h=r.ch.find(x=>x.k==='C'),sn=r.ch.find(x=>x.k==='S');if(!h)return r;
 /* polarizzazione: chi non è del partito che propone vota contro se la legge non lo convince davvero */
 r.ch.forEach(x=>{const cl=CL.find(c=>c.k===x.k);if(!cl)return;PIDS().forEach(p=>{if(p===sponsor||(p===S.me&&S.vover&&S.vover[l.id]==='a')||S.P[p].abst||S.P[p].np||r.by[p]!=='a'||opts.dl)return;const n=cl.seats[p]||0;if(!n)return;if(support(p,l,proposer,opts)<.8){x.abs-=n;x.no+=n;if(x.pv)x.pv[p]=[0,n,0]}});
  x.pass=opts.absMaj?x.yes>=Math.floor(x.tot/2)+1:x.yes>x.no;x.two=x.yes>=Math.ceil(x.tot*2/3)});
 let pass=h.pass,note=null;
 if(sn&&!(opts.only&&!opts.only.includes('S'))){
  const rec=!!(l.cost||l.rev||l.money);
  sn.pass=rec?sn.yes>sn.no:sn.yes>=60;
  pass=h.pass&&sn.pass;
  if(h.pass&&!sn.pass)note='Alla Camera passa, ma al Senato '+(rec?'non ha la maggioranza':'servono 60 voti per superare l’ostruzionismo')+': '+sn.yes+' sì, '+sn.no+' no.';
  if(pass&&!opts.dl&&proposer&&proposer!==pres){
   const ps=support(pres,l,proposer,opts),vp=clamp(.06*dist(pres,proposer)*(ps<2?1.4:1)*(ps<-1?2:1),.04,.85);
   if(opts.prev){if(vp>=.2)note='Il Presidente potrebbe porre il veto (circa '+Math.round(vp*100)+'%): servirebbero i due terzi di Camera e Senato.'}
   else if(RNG()<vp){
    const ovr=h.yes>=Math.ceil(h.tot*2/3)&&sn.yes>=2*Math.ceil(100/3);
    if(ovr){note='Il Presidente pone il veto, ma Camera e Senato lo superano con i due terzi.';S.us.vetoes++;S.us.ovr++}
    else{pass=false;note='Il Presidente '+S.P[pres].leader+' pone il veto. Per superarlo servono i due terzi di Camera e Senato.';S.us.vetoes++}}}
 }
 r.pass=pass;if(note)r.note=note;r.yes=h.yes;r.no=h.no;r.abs=h.abs;r.two=r.ch.every(x=>x.two);return r};
function usSen(houseSeats){const tot=Object.values(houseSeats).reduce((a,b)=>a+b,0)||1,old=S.sseats,ids=Object.keys(old);
 const raw={};ids.forEach(p=>{const tg=100*(houseSeats[p]||0)/tot;raw[p]=(old[p]||0)+(tg-(old[p]||0))/3});
 const out={};let used=0;ids.forEach(p=>{out[p]=Math.floor(raw[p]);used+=out[p]});
 ids.slice().sort((a,b)=>(raw[b]-out[b])-(raw[a]-out[a])).slice(0,100-used).forEach(p=>out[p]++);return out}
const _al=allocate;allocate=function(){const out=_al.apply(this,arguments);if(CID()==='US'&&out&&out.seats&&S.sseats&&Object.keys(S.sseats).length)out.sseats=usSen(out.seats);return out};
function usMidterm(){
 const sh=computeShares();const al=allocate(sh);const prev={...S.seats},prevS={...S.sseats};
 S.prevSeats=prev;S.seats=al.seats;if(al.sseats)S.sseats=al.sseats;
 const me=S.me,pres=S.gov&&S.gov.pm,hm=S.seats[me]||0,hp=S.seats[pres]||0;
 const winner=PIDS().slice().sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];
 const sw=Object.keys(S.sseats).slice().sort((a,b)=>(S.sseats[b]||0)-(S.sseats[a]||0))[0];
 const div=winner!==pres;
 logm('Elezioni di metà mandato: Camera a '+pn(winner)+' ('+S.seats[winner]+' seggi), Senato a '+pn(sw)+' ('+S.sseats[sw]+' seggi).');
 newsAdd('event',{t:'Elezioni di metà mandato',c:pn(winner)+' vince la Camera con '+S.seats[winner]+' seggi'},2.4);
 S.stats.elections++;
 openModal({kind:'msg',kick:'Elezioni di metà mandato',t:div?'Governo diviso':'Il Presidente tiene il Congresso',
  tx:'Camera: '+PIDS().filter(p=>(S.seats[p]||0)>0).map(p=>pn(p)+' '+S.seats[p]).join(', ')+'. Senato: '+Object.keys(S.sseats).filter(p=>S.sseats[p]>0).map(p=>pn(p)+' '+S.sseats[p]).join(', ')+'. '+(div?'Il Presidente non ha più la maggioranza in uno dei due rami: ogni legge dipende dall’opposizione e il veto diventa un’arma.':'Il partito del Presidente mantiene il controllo del Congresso.')})}
function usStatesYes(l){const reg=computeShares().reg;let yes=0;Object.keys(US_STATES).forEach(r=>{const v=reg[r]||{};let s=0,t=0;Object.keys(v).forEach(p=>{if(S.P[p]&&!S.P[p].np){t+=v[p];if(support(p,l)>1)s+=v[p]}});const f=t?s/t:0;yes+=Math.round(US_STATES[r]*clamp((f-.38)/.24,0,1))});return yes}
window.usStatesYes=usStatesYes;
/* --- Canada: formula 7/50 --- */
const CA_PROV={ON:[1,38],QC:[1,22],BC:[1,14],AB:[1,12],PR:[2,7],AT:[4,6.5]};
function caFormula(l){const reg=computeShares().reg;let n=0,pop=0;Object.keys(CA_PROV).forEach(r=>{const v=reg[r]||{};let s=0,t=0;Object.keys(v).forEach(p=>{if(S.P[p]&&!S.P[p].np){t+=v[p];if(support(p,l)>1)s+=v[p]}});if(t&&s/t>.5){n+=CA_PROV[r][0];pop+=CA_PROV[r][1]}});return {n,pop,ok:n>=7&&pop>=50}}
window.caFormula=caFormula;
/* --- Belgio: formazione lunga --- */
const _fg=formGov;formGov=function(pm,cab,sup,offers){const after=!!(S.lastRes&&S.lastRes.t===S.t);const r=_fg.apply(this,arguments);
 if(CID()==='BE'&&S.gov){const d=after?1+Math.floor(RNG()*3):1;S.beCare={from:S.t,until:S.t+d+1};S.cap=0;
  logm('Governo in affari correnti per '+d+(d===1?' trimestre':' trimestri')+' in attesa del giuramento.');
  openModal({kind:'msg',kick:'Belgio',t:'Governo in affari correnti',tx:'Fiandre, Vallonia e Bruxelles devono accordarsi sul programma: l’accordo richiede '+d+(d===1?' trimestre':' trimestri')+'. Nel frattempo non puoi presentare leggi. Per ricordare: nel 2024-25 servirono 240 giorni.'})}
 return r};
/* --- Giappone: scioglimento a sorpresa --- */
const _se=snapElection;snapElection=function(){if(CID()==='JP'&&S.gov&&S.gov.pm===S.me){const b=clamp((approval()-42)/120,0,.1);if(b>0){S.P[S.me].base+=b;logm('Sciogli la Camera al momento giusto: con il gradimento alto il tuo partito parte in vantaggio.')}}return _se.apply(this,arguments)};
const _ht=headText;headText=function(){let t=_ht.apply(this,arguments);if(CID()==='US'&&S.us&&S.gov){const hw=PIDS().slice().sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0],sw=Object.keys(S.sseats).sort((a,b)=>(S.sseats[b]||0)-(S.sseats[a]||0))[0];t+=' · Camera: '+pn(hw)+', Senato: '+pn(sw)+((hw!==S.gov.pm||sw!==S.gov.pm)?' · governo diviso':' · governo unificato')+' · veti '+S.us.vetoes+' (superati '+S.us.ovr+')'}return t};
/* --- aggancio trimestrale --- */
const _qp=quarterPendLaws;quarterPendLaws=function(){_qp.apply(this,arguments);
 if(CID()==='US'&&S.us){if(S.t===S.us.midT&&S.elecT-S.t>1){usMidterm();S.us.midT+=16}}
 if(CID()==='BE'&&S.beCare&&S.t<S.beCare.until)S.cap=0;
 if(CID()==='BE'&&S.beCare&&S.t>=S.beCare.until){logm('Il governo belga ottiene la fiducia: finisce la formazione.');S.beCare=null}};
})();
