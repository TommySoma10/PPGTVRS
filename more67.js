/* ===== v65: collegio elettorale USA e scenari presidenziali (USA e Francia) ===== */
(function(){
/* ---------- collegio elettorale ---------- */
const STS={};
'AL:9:-25.4:SE;AK:3:-10:WE;AZ:11:.3:WE;AR:6:-27.6:SC;CA:54:29.2:CA;CO:10:13.5:WE;CT:7:20.1:NE;DE:3:19:NE;DC:3:86.8:NE;FL:30:-3.4:SE;GA:16:.2:SE;HI:4:29.5:WE;ID:4:-30.8:WE;IL:19:17:MW;IN:11:-16.1:MW;IA:6:-8.2:MW;KS:6:-14.6:MW;KY:8:-25.9:SE;LA:8:-18.6:SC;ME:4:9.1:NE;MD:10:33.2:NE;MA:11:33.5:NE;MI:15:2.8:MW;MN:10:7.1:MW;MS:6:-16.5:SE;MO:10:-15.4:MW;MT:4:-16.4:WE;NE:5:-19.1:MW;NV:6:2.4:WE;NH:4:7.4:NE;NJ:14:16:NE;NM:5:10.8:SC;NY:28:23.2:NE;NC:16:-1.3:SE;ND:3:-33.4:MW;OH:17:-8:MW;OK:7:-33.1:SC;OR:8:16.1:WE;PA:19:1.2:NE;RI:4:20.8:NE;SC:9:-11.7:SE;SD:3:-26.2:MW;TN:11:-23.2:SE;TX:40:-5.6:SC;UT:6:-20.5:WE;VT:3:35.1:NE;VA:13:10.1:SE;WA:12:19.2:WE;WV:4:-38.9:SE;WI:10:.6:MW;WY:3:-43.4:WE'.split(';').forEach(x=>{const [k,ev,m,r]=x.split(':');STS[k]={ev:+ev,m:+m,r}});
const TILE={AK:[0,0],ME:[10,0],VT:[9,1],NH:[10,1],WA:[0,2],ID:[1,2],MT:[2,2],ND:[3,2],MN:[4,2],IL:[5,2],WI:[6,2],MI:[7,2],NY:[8,2],RI:[9,2],MA:[10,2],OR:[0,3],NV:[1,3],WY:[2,3],SD:[3,3],IA:[4,3],IN:[5,3],OH:[6,3],PA:[7,3],NJ:[8,3],CT:[9,3],CA:[0,4],UT:[1,4],CO:[2,4],NE:[3,4],MO:[4,4],KY:[5,4],WV:[6,4],VA:[7,4],MD:[8,4],DE:[9,4],AZ:[1,5],NM:[2,5],KS:[3,5],AR:[4,5],TN:[5,5],NC:[6,5],SC:[7,5],DC:[8,5],OK:[3,6],LA:[4,6],MS:[5,6],AL:[6,6],GA:[7,6],HI:[0,7],TX:[3,7],FL:[7,7]};
const RM={};Object.keys(STS).forEach(k=>{const s=STS[k];const o=RM[s.r]=RM[s.r]||{ev:0,w:0};o.ev+=s.ev;o.w+=s.ev*s.m});Object.keys(RM).forEach(r=>RM[r].m=RM[r].w/RM[r].ev);
let TOTEV=Object.values(STS).reduce((a,s)=>a+s.ev,0);
/* v182: nella storia lunga i grandi elettori di ogni Stato sono quelli del censimento di allora */
const EV0=Object.values(STS).map(s=>s.ev);let EVA=null;
window.USEC={STS,TILE,TOTEV,set:t=>{if(EVA===t)return;EVA=t;const L=t?t.split(',').map(Number):EV0;Object.values(STS).forEach((s,i)=>s.ev=L[i]);TOTEV=L.reduce((a,b)=>a+b,0)}};
function ecCalc(res,noise){const reg=computeShares();const nat=reg.nat;const rg=reg.reg;const c=CO();const cands=Object.keys(res.r1);
 const sc=c.ec||{};const pol=sc.pol??1,bias=sc.bias||0,off=sc.off||{};
 let sn=0;cands.forEach(p=>sn+=nat[p]||0);const m={};cands.forEach(p=>m[p]=res.r1[p]/Math.max(1e-6,(nat[p]||1e-6)/sn));
 const ev={};const st={};const mg={};cands.forEach(p=>ev[p]=0);
 Object.keys(STS).forEach(k=>{const s=STS[k];const r=rg[s.r]||rg.NE;let b={};let t=0;cands.forEach(p=>{b[p]=Math.max(.003,(r[p]||0)*m[p]);t+=b[p]});cands.forEach(p=>b[p]/=t);
  let d=((s.m-RM[s.r].m)*pol+bias+(off[k]||0))/100;if(noise)d+=gauss()*.011;
  if(b.ADA!=null&&b.PCN!=null){const x=Math.max(-b.PCN+.01,Math.min(b.ADA-.01,d/2));const sp=cands.length>2?1:1;b.ADA+=x;b.PCN-=x}
  let w=cands[0];cands.forEach(p=>{if(b[p]>b[w])w=p});ev[w]+=s.ev;st[k]=w;const srt=cands.slice().sort((a,z)=>b[z]-b[a]);mg[k]=(b[srt[0]]-(srt[1]?b[srt[1]]:0))*100});
 return {ev,st,mg}}
const _dv=directVote;
directVote=function(two){if(CID()!=='US')return _dv.apply(this,arguments);const sv={};S.plist.forEach(p=>{sv[p]=S.P[p].ch;S.P[p].ch=5+(S.P[p].ch-5)*.3});let res;try{res=_dv.apply(this,arguments)}finally{S.plist.forEach(p=>{S.P[p].ch=sv[p]})}
 const pvw=res.win;const e=ecCalc(res,true);const cands=Object.keys(e.ev);let w=cands.sort((a,b)=>e.ev[b]-e.ev[a])[0];
 res.ec=e;res.pvWin=pvw;res.win=w;res.cl=[w];return res};
const _ngu=newGame;newGame=function(cid){const r=_ngu.apply(this,arguments);if(S&&S.cid!=='US'&&C[S.cid]&&C[S.cid].scen&&CID()==='US'){S.sseats={};C[S.cid].parties.forEach(p=>S.sseats[p.id]=p.s||0);S.us={midT:(C[S.cid].t0||0)+8,vetoes:0,ovr:0}}return r};
const _db=directBox;
directBox=function(d){let h=_db.apply(this,arguments);if(!d.ec)return h;
 const e=d.ec;const ord=Object.keys(e.ev).filter(p=>e.ev[p]>0).sort((a,b)=>e.ev[b]-e.ev[a]);
 const sz=24;let svg=`<svg viewBox="0 0 ${11*sz} ${8*sz}" style="width:100%;max-width:340px;height:auto;display:block;margin:8px auto" role="img" aria-label="Collegio elettorale">`;
 Object.keys(TILE).forEach(k=>{if(!STS[k].ev)return;const [x,y]=TILE[k];svg+=`<rect x="${x*sz+1}" y="${y*sz+1}" width="${sz-2}" height="${sz-2}" rx="3" fill="${col(e.st[k])}"/><text x="${x*sz+sz/2}" y="${y*sz+sz/2+3}" text-anchor="middle" font-size="8" font-family="IBM Plex Mono, monospace" fill="#fff">${k}</text>`});svg+='</svg>';
 const close=Object.keys(e.mg).filter(k=>STS[k].ev).sort((a,b)=>e.mg[a]-e.mg[b]).slice(0,5);
 const odd=d.pvWin&&d.pvWin!==d.win;
 h+=`<div class="stack" style="margin-top:10px"><div class="lbl">Collegio elettorale · ${STS&&TOTEV} grandi elettori, ne servono ${Math.floor(TOTEV/2)+1}</div>${ord.map(p=>`<div class="row sp"><span class="row" style="gap:6px">${sym(p)}${esc(S.P[p].leader)}</span><b class="mono">${e.ev[p]}</b></div>`).join('')}${svg}<p class="note">Stati più contesi: ${close.map(k=>k+' ('+lab(e.st[k])+' +'+fmt1(e.mg[k])+')').join(', ')}.</p>${odd?`<p class="note wa">${esc(S.P[d.win].leader)} vince il collegio elettorale pur avendo meno voti popolari di ${esc(S.P[d.pvWin].leader)}.</p>`:''}</div>`;
 return h};
window.ecCalc=ecCalc;
})();
/* ---------- scenari USA e Francia ---------- */
(function(){
const RC='#c8202e',DC='#2d6fb8';
const US=(o)=>o;
const NEW={
US1948:{base:'US',label:'Stati Uniti 1948',sub:'Un giornale di Chicago ha già stampato il titolo con il vincitore sbagliato. Il presidente uscente, dato per spacciato, ha girato il Paese in treno facendo trecento discorsi dal vagone di coda. Il suo partito si è spezzato in tre, e lui rischia di vincere lo stesso.',
 t0:-309,gdp:275,seats:435,elaw:'fptp',rating:1,turn:.52,
 econ:{gpot:4,ustar:4,g:4.1,u:3.8,i:7.7,debt:93,avgR:2.2,pol:1.3,base:1.6,basePrem:0,rn:1.8,pit:2.5},keep:['ALT'],keepv:{ALT:{tgt:.6,seats:1,s:0}},alias:{DIX:'PCN',PRG:'GRN'},amul:{DIX:0,PRG:0},
 bx:{ADA:{NE:-0.05,MW:0.02,SE:-0.0,SC:0.18,CA:-0.04,WE:0.04},PCN:{NE:0.06,MW:0.06,SE:-0.31,SC:-0.49,CA:0.04,WE:0.01},DIX:{NE:-3,MW:-3,SE:1.93,SC:1.66,CA:-3,WE:-3},PRG:{NE:0.55,MW:-0.85,SE:-1.43,SC:-2.04,CA:0.69,WE:0.03}},
 parties:[['ADA','Alleanza Democratica d’America','Harold Truesdale','Riformisti e Sud conservatore',DC,[-4,1,-3],5.2,49.5,263,56],
  ['PCN','Partito Conservatore Nazionale','Thomas Dewhurst','Conservatori moderati',RC,[4,2,1],4.2,45.1,171,44],
  ['DIX','Democratici per i Diritti degli Stati','Stroman Thurlow','Segregazionisti del Sud','#8a6d1c',[1,9,8],4.4,2.4,0,0],
  ['PRG','Nuovo Partito Progressista','Henry Wallis','Pacifisti e sinistra','#2f8a3c',[-8,-7,-6],4,2.4,0,0]],
 veto:{DIX:['PRG'],PRG:['DIX']},gov:{pm:'ADA',cab:[],sup:[],sat:40},ec:{pol:0,bias:0,off:{}}},
US1992:{base:'US',label:'Stati Uniti 1992',sub:'Un presidente reduce dalla vittoria nella guerra del Golfo vede crollare i consensi per la recessione. Il governatore dell’Arkansas promette “cambiamento” e un miliardario texano corre da indipendente: si vota con tre candidati veri.',
 t0:-133,gdp:6500,seats:435,elaw:'fptp',rating:1,turn:.55,
 econ:{gpot:2.6,ustar:5.6,g:3,u:7.5,i:3,debt:63,avgR:6,pol:3.5,base:3.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:.6,seats:1,s:0}},alias:{RIF:'LBR'},amul:{RIF:0},
 parties:[['PCN','Partito Conservatore Nazionale','George Hartley','Conservatori al governo',RC,[4,4,3],3.5,37,167,44],
  ['ADA','Alleanza Democratica d’America','William Carlisle','Democratici centristi',DC,[-2,-2,-3],6,42,267,56],
  ['RIF','Lista Riformista','Ross Peyton','Populisti contro il deficit','#7e57c2',[1,1,2],5,17,0,0],
  ['LBR','Alleanza Libertaria','Andrew Marlow','Liberali radicali','#f0b324',[9,-6,-3],3.5,.3,0,0]],
 veto:{},gov:{pm:'PCN',cab:[],sup:[],sat:30},ec:{pol:.5,bias:1,off:{AR:22,WV:28,KY:12,TN:10,LA:12,GA:6,MO:8,OK:6,MT:8,CO:4,NH:3,NV:3,OH:3,CA:-3,TX:-3,SD:-6,ND:-4}}},
US2000:{base:'US',label:'Stati Uniti 2000',sub:'Otto anni di prosperità e un vicepresidente che deve scrollarsi di dosso gli scandali del suo capo. Lo sfidante repubblicano è il governatore del Texas; un candidato verde può togliere voti decisivi in Florida.',
 t0:-101,gdp:10250,seats:435,elaw:'fptp',rating:0,turn:.51,
 econ:{gpot:3.2,ustar:5,g:3.9,u:4,i:3.4,debt:57,avgR:6.2,pol:6.5,base:3.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:2.5,seats:1,s:0}},
 parties:[['PCN','Partito Conservatore Nazionale','George Whitaker','Conservatori compassionevoli',RC,[4,4,3],4.5,46.5,223,55],
  ['ADA','Alleanza Democratica d’America','Albert Gordon','Democratici moderati al governo',DC,[-2,-2,-3],4,46,211,45],
  ['GRN','Verdi d’America','Ralph Nadir','Verdi e consumatori','#59a52c',[-7,-8,-5],5,4,0,0],
  ['LBR','Alleanza Libertaria','Harry Brownell','Liberali radicali','#f0b324',[9,-6,-3],3.5,.7,0,0]],
 veto:{},gov:{pm:'ADA',cab:[],sup:[],sat:55},ec:{pol:.55,bias:1,off:{WV:22,AR:12,TN:8,KY:8,LA:8,MO:4,OK:4,NH:-6,NV:-5,OH:2,CA:-4,NY:-3,MA:-4,IL:-2,CO:-4,MT:-2}}},
US2008:{base:'US',label:'Stati Uniti 2008',sub:'Due guerre, una crisi finanziaria che esplode a ottobre e un presidente uscente ai minimi. Un giovane senatore dell’Illinois sfida un eroe di guerra: per la prima volta potrebbe vincere un candidato afroamericano.',
 t0:-69,gdp:14700,seats:435,elaw:'fptp',rating:0,turn:.58,
 econ:{gpot:2.4,ustar:5,g:1,u:6,i:3.8,debt:65,avgR:3,pol:2,base:3,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:1.2,seats:1,s:0}},
 parties:[['PCN','Partito Conservatore Nazionale','John McKendrick','Conservatori al governo',RC,[3,3,2],4,43,199,49],
  ['ADA','Alleanza Democratica d’America','Marcus Ellison','Democratici in ascesa',DC,[-3,-3,-4],7,48.5,235,51],
  ['LBR','Alleanza Libertaria','Robert Barnett','Liberali radicali','#f0b324',[9,-6,-3],3.5,1.2,0,0],
  ['GRN','Verdi d’America','Cynthia McMillan','Verdi','#59a52c',[-7,-8,-5],3,.8,0,0]],
 veto:{},gov:{pm:'PCN',cab:[],sup:[],sat:20},ec:{pol:.75,bias:.5,off:{WV:14,AR:8,KY:6,TN:3,LA:2,IN:2,MT:2,NC:1}}},
US2016:{base:'US',label:'Stati Uniti 2016',sub:'La prima donna candidata di un grande partito sfida un miliardario televisivo senza esperienza politica. Sondaggi favorevoli a lei, ma gli Stati industriali del Nord sono in bilico.',
 t0:-37,gdp:18700,seats:435,elaw:'fptp',rating:0,turn:.6,
 econ:{gpot:2,ustar:4.7,g:1.8,u:4.9,i:1.3,debt:105,avgR:1.3,pol:.5,base:2,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:1.8,seats:0,s:0}},
 parties:[['PCN','Partito Conservatore Nazionale','Dalton Trask','Destra populista',RC,[3,6,8],6.5,41,247,54],
  ['ADA','Alleanza Democratica d’America','Helen Clayton','Democratici al governo',DC,[-3,-4,-3],4,45,188,46],
  ['LBR','Alleanza Libertaria','Gary Jonsen','Liberali radicali','#f0b324',[9,-6,-3],4,7.5,0,0],
  ['GRN','Verdi d’America','Jill Stone','Verdi','#59a52c',[-7,-8,-5],3,2.5,0,0]],
 veto:{},gov:{pm:'ADA',cab:[],sup:[],sat:46},ec:{pol:.95,bias:-5.5,off:{}}},
US2020:{base:'US',label:'Stati Uniti 2020',sub:'Una pandemia, una recessione improvvisa e un presidente uscente che attacca il voto per posta. Lo sfida un ex vicepresidente di settantasette anni.',
 t0:-21,gdp:21000,seats:435,elaw:'fptp',rating:0,turn:.66,
 econ:{gpot:1.8,ustar:4.4,g:-3.5,u:7.9,i:1.2,debt:128,avgR:.1,pol:.1,base:1.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:1.5,seats:0,s:0}},
 parties:[['PCN','Partito Conservatore Nazionale','Dalton Trask','Destra populista al governo',RC,[3,6,8],5.5,43,200,53],
  ['ADA','Alleanza Democratica d’America','Joseph Bidwell','Democratici di centro',DC,[-3,-3,-3],4.5,50.5,235,47],
  ['LBR','Alleanza Libertaria','Joan Jorgenson','Liberali radicali','#f0b324',[9,-6,-3],3.5,1.5,0,0],
  ['GRN','Verdi d’America','Howard Hawke','Verdi','#59a52c',[-7,-8,-5],3,.7,0,0]],
 veto:{},gov:{pm:'PCN',cab:[],sup:[],sat:38},ec:{pol:1,bias:.5,off:{}}},
US2024:{base:'US',label:'Stati Uniti 2024',sub:'L’anziano presidente rinuncia alla ricandidatura e la sua vice raccoglie il testimone a pochi mesi dal voto. Lo sfida il predecessore, già condannato in un processo, per una rivincita decisa in sette Stati in bilico.',
 t0:-5,gdp:29000,seats:435,elaw:'fptp',rating:0,turn:.64,
 econ:{gpot:2,ustar:4.2,g:2.8,u:4.2,i:2.9,debt:120,avgR:4.5,pol:5.3,base:3.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:.7,seats:0,s:0}},
 parties:[['PCN','Partito Conservatore Nazionale','Dalton Trask','Destra populista',RC,[3,6,8],5.5,49.8,222,49],
  ['ADA','Alleanza Democratica d’America','Kendra Harlan','Democratici al governo',DC,[-3,-4,-3],5,48.3,213,51],
  ['LBR','Alleanza Libertaria','Chase Olsen','Liberali radicali','#f0b324',[9,-6,-3],3,.6,0,0],
  ['GRN','Verdi d’America','Jill Stone','Verdi','#59a52c',[-7,-8,-5],3,.6,0,0]],
 veto:{},gov:{pm:'ADA',cab:[],sup:[],sat:40},ec:{pol:1,bias:-3.5,off:{}}}
};
const FRV={FN:['*'],RP:['*']};
const NEWF={
FR2002:{base:'FR',label:'Francia 2002',sub:'Coabitazione da cinque anni: presidente gollista e governo socialista. Si vota per l’Eliseo e poi per l’Assemblea, con un’estrema destra in crescita e una sinistra frammentata in otto candidature.',
 t0:-95,gdp:1500,seats:577,elaw:'tr2',rating:0,turn:.68,
 econ:{gpot:2,ustar:7.8,g:1.1,u:8.9,i:1.9,debt:58,avgR:3.3,pol:3.3,base:2.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:2,seats:3}},
 alias:{RR:'LRU',FN:'RP',UDF:'MDC',VER:'VU',PCF:'GC',EXT:'FRB',MRC:'ALT',CPN:'ALT'},amul:{EXT:.6,MRC:.2,CPN:.2},
 parties:[['RR','Rassemblement Républicain','Jacques Chardin','Gollisti',  '#2f6db3',[5,3,3],4,26,160],
  ['PSD','Parti Socialiste Démocrate','Lionel Jospart','Socialisti al governo','#e0457b',[-3,-3,-4],4.5,24,250],
  ['FN','Front Patriotique','Jean-Marie Le Penne','Destra radicale','#1b2f5e',[2,6,9],6.5,11,1],
  ['UDF','Union des Démocrates','François Bayrot','Centristi','#f08a24',[3,-1,-5],4,8,113],
  ['VER','Verts de France','Noël Mamerre','Ecologisti','#3e9b3e',[-5,-7,-5],3.5,5,7],
  ['PCF','Parti Communiste','Robert Huet','Comunisti','#b71c1c',[-8,-1,2],3.5,4,36],
  ['EXT','Extrême Gauche','Olivier Besancenet','Sinistra rivoluzionaria','#8b1a4a',[-9,-6,1],4.5,6,0],
  ['MRC','Pôle Républicain','Jean-Pierre Chevènes','Sovranisti di sinistra','#2a9d8f',[-3,2,5],3,5,7],
  ['CPN','Chasse Pêche Nature','Jean Saint-Josue','Ruralisti','#8b5a2b',[1,3,2],3,3.5,0]],
 veto:{FN:['*'],EXT:['*']},gov:{pm:'PSD',cab:['PCF','VER','MRC'],sup:[],sat:36},
 semiScen:{party:'RR',name:'Jacques Chardin'},far:['FN'],coat:{k:.25,mul:{FN:.7,EXT:.5,MRC:.5,CPN:.4,PCF:.9}}},
FR2007:{base:'FR',label:'Francia 2007',sub:'Il presidente uscente lascia dopo dodici anni. Il ministro dell’Interno della destra sfida la prima donna candidata dei socialisti, mentre un centrista sale nei sondaggi promettendo di superare destra e sinistra.',
 t0:-75,gdp:1900,seats:577,elaw:'tr2',rating:0,turn:.62,
 econ:{gpot:1.9,ustar:7.5,g:2.4,u:8.4,i:1.6,debt:64,avgR:4.0,pol:3.8,base:3,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:3,seats:7}},
 alias:{RR:'LRU',MDC:'MDC',FN:'RP',EXT:'FRB',PCF:'GC',VER:'VU',MPF:'UD'},amul:{EXT:.6,MPF:.5},
 parties:[['RR','Rassemblement Républicain','Nicolas Sarcelles','Destra di governo','#2f6db3',[5,4,2],6,29,365],
  ['PSD','Parti Socialiste Démocrate','Ségolène Royer','Socialisti','#e0457b',[-3,-3,-4],5.5,25,150],
  ['MDC','Mouvement Démocrate','François Bayrot','Centristi','#f08a24',[2,-1,-5],5,14,29],
  ['FN','Front Patriotique','Jean-Marie Le Penne','Destra radicale','#1b2f5e',[2,6,9],4.5,10.5,0],
  ['EXT','Extrême Gauche','Olivier Besancenet','Sinistra rivoluzionaria','#8b1a4a',[-9,-6,1],4,5,0],
  ['PCF','Parti Communiste','Marie-Georgette Bouffet','Comunisti','#b71c1c',[-8,-1,2],3.5,3,21],
  ['VER','Verts de France','Dominique Voyant','Ecologisti','#3e9b3e',[-5,-7,-5],3.5,2.5,3],
  ['MPF','Mouvement pour la Patrie','Philippe de Valliers','Sovranisti di destra','#5c6bc0',[3,5,7],3,2.5,1]],
 veto:{FN:['*'],EXT:['*']},gov:{pm:'RR',cab:[],sup:[],sat:24},
 semiScen:{party:'RR',name:'Jacques Chardin'},far:['FN'],coat:{k:-.08,mul:{FN:.45,EXT:.8,MDC:.45,MPF:.5}}},
FR2012:{base:'FR',label:'Francia 2012',sub:'Cinque anni di crisi del debito: il presidente uscente è molto impopolare e lo sfida il leader socialista, mentre l’estrema destra e la sinistra radicale cercano di rubargli il secondo turno.',
 t0:-55,gdp:2000,seats:577,elaw:'tr2',rating:0,turn:.66,
 econ:{gpot:1.4,ustar:8,g:.3,u:9.7,i:2.1,debt:90,avgR:2.5,pol:1.2,base:2.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:3,seats:12}},
 alias:{RR:'LRU',PSD:'PSD',FN:'RP',FRB:'FRB',MDC:'MDC',VER:'VU'},amul:{},
 parties:[['RR','Rassemblement Républicain','Nicolas Sarcelles','Destra al governo','#2f6db3',[5,4,2],4.5,26.5,313],
  ['PSD','Parti Socialiste Démocrate','François Hollandais','Socialisti','#e0457b',[-2,-3,-4],5,29,200],
  ['FN','Front Patriotique','Marine Le Penne','Destra radicale','#1b2f5e',[1,6,9],6.5,16,0],
  ['FRB','Front de Gauche','Jean-Luc Mélanchet','Sinistra radicale','#b71c1c',[-8,-4,2],6.5,10,15],
  ['MDC','Mouvement Démocrate','François Bayrot','Centristi','#f08a24',[2,-1,-5],4,8,3],
  ['VER','Europe Écologie','Eva Joliet','Ecologisti','#3e9b3e',[-5,-7,-5],3.5,3.5,15]],
 veto:{FN:['*']},gov:{pm:'RR',cab:[],sup:[],sat:28},
 semiScen:{party:'RR',name:'Nicolas Sarcelles'},far:['FN'],coat:{k:-.32,mul:{FN:.75,FRB:.65,MDC:.5}}},
FR2017:{base:'FR',label:'Francia 2017',sub:'Un presidente socialista rinuncia alla rielezione. Un ex ministro fonda un movimento “né di destra né di sinistra”, il candidato gollista è travolto da un’inchiesta e le due estreme guadagnano terreno.',
 t0:-35,gdp:2300,seats:577,elaw:'tr2',rating:0,turn:.62,
 econ:{gpot:1.4,ustar:8,g:1.2,u:9.6,i:1,debt:98,avgR:.1,pol:0,base:2.2,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:3,seats:25}},
 alias:{REC:'RP'},amul:{REC:.6},
 parties:[['REN','Renouveau','Emmanuel Marcel','Centro liberale in movimento','#00a6a6',[3,-3,-7],6.5,23,0],
  ['PSD','Parti Socialiste Démocrate','Benoît Hamel','Socialisti al governo','#e0457b',[-3,-4,-5],4,10,280],
  ['LRU','Les Républicains Unis','François Fillard','Destra gollista','#2f6db3',[6,5,2],4,22,200],
  ['RP','Rassemblement Patriote','Marine Le Penne','Destra radicale','#1b2f5e',[1,6,9],6,21,2],
  ['FRB','France Rebelle','Jean-Luc Mélanchet','Sinistra radicale','#b71c1c',[-8,-5,3],6.5,14,10],
  ['VU','Les Verts Unis','Yannick Jadet','Ecologisti','#3e9b3e',[-5,-7,-6],3.5,3,17],
  ['MDC','Mouvement Démocrate','François Bayrot','Centristi','#f08a24',[1,-1,-6],3.5,4,2],
  ['UD','Debout la République','Nicolas Dupont-Aignand','Sovranisti di destra','#5c6bc0',[3,5,7],3,2,1]],
 veto:{RP:['*']},gov:{pm:'PSD',cab:['VU'],sup:[],sat:20},
 semiScen:{party:'PSD',name:'François Hollandais'},far:['RP'],coat:{k:-.07,mul:{RP:.62,FRB:.55,LRU:.8,PSD:.75,VU:.4}}},
FR2022:{base:'FR',label:'Francia 2022',sub:'Il presidente uscente si ricandida a guerra scoppiata in Ucraina. Tre blocchi quasi pari, destra e sinistra storiche ridotte ai minimi e un polemista di estrema destra che divide il campo sovranista.',
 t0:-15,gdp:2600,seats:577,elaw:'tr2',rating:0,turn:.67,
 econ:{gpot:1.3,ustar:7.5,g:2.6,u:7.4,i:5.2,debt:112,avgR:1.5,pol:.5,base:2.5,basePrem:0},keep:['ALT'],keepv:{ALT:{tgt:3,seats:22}},
 alias:{REC:'RP'},amul:{REC:.6},
 parties:[['REN','Renouveau','Emmanuel Marcel','Centro liberale al governo','#00a6a6',[3,-3,-7],5.5,27,310],
  ['RP','Rassemblement Patriote','Marine Le Penne','Destra radicale','#1b2f5e',[1,6,9],6,22,8],
  ['FRB','France Rebelle','Jean-Luc Mélanchet','Sinistra radicale','#b71c1c',[-8,-5,3],6.5,17,17],
  ['REC','Renaître','Éric Zémaire','Destra identitaria','#3a3a3a',[4,8,9],5,8,0],
  ['LRU','Les Républicains Unis','Valérie Pécrain','Destra gollista','#2f6db3',[6,5,2],3,8.5,100],
  ['VU','Les Verts Unis','Yannick Jadet','Ecologisti','#3e9b3e',[-5,-7,-6],3.5,5,25],
  ['PSD','Parti Socialiste Démocrate','Anne Hidalgot','Socialisti','#e0457b',[-3,-4,-5],3,3,28],
  ['GC','Gauche Communiste','Fabien Rousselet','Comunisti','#8b1a4a',[-8,-1,1],3.5,2.5,16],
  ['UD','Debout la République','Nicolas Dupont-Aignand','Sovranisti di destra','#5c6bc0',[3,5,7],3,2,1]],
 veto:{RP:['*'],REC:['*']},gov:{pm:'REN',cab:[],sup:[],sat:30},
 semiScen:{party:'REN',name:'Emmanuel Marcel'},far:['RP','REC'],coat:{k:-.13,mul:{RP:.8,REC:.25,LRU:1.9,PSD:1.9,FRB:1.05}}}
};
const reg=(NEW,withS2)=>Object.keys(NEW).forEach(k=>{const s=NEW[k];if(s.turn!=null){TURN[k]=s.turn;delete s.turn}SCENX[k]=s;try{buildScenX(k)}catch(e){console.error('scen',k,e.message);delete SCENX[k];return}
 const c=C[k];const tot=c.seats;let sum=c.parties.reduce((a,p)=>a+(p.seats||0),0);
 if(sum>tot){const w={};c.parties.forEach(p=>{if((p.seats||0)>0)w[p.id]=p.seats});const r=largestRem(w,tot);c.parties.forEach(p=>{if(w[p.id]!=null)p.seats=r[p.id]||0})}
 else if(sum<tot){const alt=c.parties.find(p=>p.id==='ALT')||c.parties.slice().sort((a,b)=>b.seats-a.seats)[0];alt.seats=(alt.seats||0)+tot-sum}
 if(s.base==='US'){const s2=c.parties.reduce((a,p)=>a+(p.s||0),0);const alt=c.parties.find(p=>p.id==='ALT');if(s2!==100&&alt)alt.s=(alt.s||0)+100-s2;c.ec=s.ec}
 if(s.semiScen){c.semiScen=s.semiScen;c.far=s.far;c.coat=s.coat}
 if(s.coal)c.coal=JSON.parse(JSON.stringify(s.coal));else c.coal=null});
reg(NEW);reg(NEWF);
window.NEWSCEN2=Object.keys(NEW).concat(Object.keys(NEWF)).filter(k=>C[k]);
/* ---------- Francia: presidenziali + legislative ---------- */
const _ng=newGame;newGame=function(cid,pid,mode){const r=_ng.apply(this,arguments);const c=C[cid];
 if(c&&c.semiScen&&S&&S.cid===cid){const sp=S.P[c.semiScen.party];S.semi={party:c.semiScen.party,name:c.semiScen.name,t:-8,lastDiss:-9999};S.semiT=null;S.pres={name:c.semiScen.name,pos:[...sp.pos],until:99999,elected:true};S.preFirst=true;S.coatD={}}
 return r};
const _dv=directVote;
directVote=function(two){const res=_dv.apply(this,arguments);const c=CO();if(!c.far||!res.r2)return res;
 const [A,B]=Object.keys(res.r2);const fa=c.far.includes(A),fb=c.far.includes(B);if(fa!==fb){const far=fa?A:B,o=fa?B:A;const sh=Math.min(.08,res.r2[far]-.05);if(sh>0){res.r2[far]-=sh;res.r2[o]+=sh}res.win=res.r2[A]>=res.r2[B]?A:B;res.cl=[res.win]}
 return res};
const _re=runElection;runElection=function(){const c=CO();
 if(c.semiScen&&S.preFirst){S.preFirst=false;const res=directVote(true);const w=res.win;
  S.semi={party:w,name:S.P[w].leader,t:S.t,lastDiss:-9999};S.semiT=S.t+20;S.pres={name:S.P[w].leader,pos:[...S.P[w].pos],until:99999,elected:true};
  newsAdd('direct',{n:S.P[w].leader,role:'Presidente della Repubblica',x:(res.r2?'Ballottaggio vinto con il '+pct(res.r2[w]):'Vittoria al primo turno con il '+pct(res.r1[w]))},3);
  logm(S.P[w].leader+' ('+pn(w)+') è eletto Presidente della Repubblica'+(res.r2?' al ballottaggio con il '+pct(res.r2[w]):' al primo turno con il '+pct(res.r1[w]))+'.');
  S.preRes=res;
  const ct=c.coat||{k:.2,mul:{}};Object.keys(S.P).forEach(p=>{let m=1;if(p===w)m*=1+ct.k;if(ct.mul&&ct.mul[p]!=null)m*=ct.mul[p];const d=Math.log(m);if(Math.abs(d)>1e-4){S.P[p].base+=d;S.coatD[p]=d}});
  openModal({kind:'direct',res,role:'Presidente della Repubblica',cohab:false,semi:true})}
 return _re.apply(this,arguments)};
const _qp=quarterPendLaws;quarterPendLaws=function(){_qp.apply(this,arguments);try{if(S&&S.coatD){Object.keys(S.coatD).forEach(p=>{const d=S.coatD[p];const x=d*.12;if(S.P[p]){S.P[p].base-=x;S.coatD[p]=d-x}})}}catch(e){}};
})();
