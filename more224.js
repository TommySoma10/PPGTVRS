/* ===== v195: Brasile, Corea del Sud, Argentina — come si elegge il Presidente, come si rinnova il Congresso, come lo si manda a casa ===== */
(function(){
const QUI=['BR','KR','AR'],qui=c=>!!(S&&CO()&&!CO().city&&(c?CID()===c:QUI.includes(CID())))&&!!(S.const&&S.const.head==='pres')&&(!S.regime||S.regime==='dem');
const vivi=()=>S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed),som=o=>Object.values(o).reduce((a,b)=>a+(b||0),0),E_=s=>esc(String(s));
const G=()=>{if(!S.p224)S.p224={imp:null,fidi:-9,lim:{},meta:null,prox:CID()==='KR'?9:CID()==='AR'?15:null,ult:-9};return S.p224};
const DU={BR:{n:'Procuratore generale',corte:'Senato',quota:2/3,doc:'Camera e Senato, due terzi ciascuno'},KR:{corte:'Corte costituzionale',quota:2/3,doc:'due terzi dell’Assemblea, poi la Corte costituzionale'},AR:{corte:'Senato',quota:2/3,doc:'due terzi della Camera e del Senato'}};
/* ---------- il voto per il Presidente ---------- */
/* si candidano in pochi: chi ha i voti per arrivare in fondo, e sempre chi gioca. Gli altri partiti scelgono da che parte stare, e i loro elettori li seguono a modo loro */
function candidati(nat){const V=vivi().filter(p=>(nat[p]||0)>.004).sort((a,b)=>nat[b]-nat[a]),A=V[0],L=[A];if(!A)return [];
 const X=V.slice(1).filter(p=>CID()!=='BR'||dist(p,A)>4),B=(X.length?X:V.slice(1)).sort((a,b)=>forza(b,nat,A)-forza(a,nat,A))[0];if(B)L.push(B);
 V.forEach(p=>{if(!L.includes(p)&&(p===S.me||CID()!=='BR'&&nat[p]>=.03||CID()==='BR'&&nat[p]>=.12&&L.every(q=>dist(p,q)>5)))L.push(p)});if(CID()==='BR'&&L.length<3){const t=V.filter(p=>!L.includes(p)).sort((a,b)=>terzo(b,L,nat)-terzo(a,L,nat))[0];if(t)L.push(t)}return L.slice(0,7)}
const terzo=(p,L,nat)=>Math.min(...L.map(q=>dist(p,q)))*.05+(S.P[p].ch-5)*.1+Math.min(nat[p],.1);
/* il secondo candidato è quello che raccoglie di più lontano dal primo, non semplicemente il secondo partito */
function forza(p,nat,A){return vivi().reduce((a,q)=>a+(nat[q]||0)*(q===p?3:dist(q,p)<dist(q,A)?.5/(1+dist(q,p)*.35):0),0)+(S.P[p].ch-5)*.02}
/* chi non è tra i primi due raccoglie poco fuori dal suo partito: il voto utile */
const c3=p=>p!==S.me||S.P[p].ch<5;
const nuovo=p=>!!G().lim[p];/* il Presidente uscente non può ricandidarsi: il suo partito corre con un nome meno noto */
const car=p=>nuovo(p)?Math.min(S.P[p].ch,4.6):S.P[p].ch;
Object.assign(window.ECO139=window.ECO139||{},{BR:{easy:.4,norm:.15,hard:0},KR:{easy:.55,norm:.35,hard:.35},AR:{easy:.15,norm:.1,hard:0}});
/* chi gioca fa campagna in prima persona: quanto sposta gli indecisi dipende dal livello e da quanto il suo partito parte avanti */
const SPINTA=window.SPINTA224={BR:{PLI:{arc:0.06,easy:0.06,norm:0.07,hard:0.11},PTB:{arc:0.018,easy:0.018,norm:0.041,hard:0.029},UPR:{arc:0.0,easy:0.147,norm:0.147,hard:0.147}},KR:{PPP:{arc:0.02,easy:0.1,norm:0.14,hard:0.17},DPK:{arc:0.066,easy:0.102,norm:0.126,hard:0.15}},AR:{PJU:{arc:-0.088,easy:-0.105,norm:-0.115,hard:-0.135},LLA:{arc:0.029,easy:0.072,norm:0.094,hard:0.093}}};
const spinta=p=>p===S.me?((SPINTA[CID()]||{})[p]||{})[S.diff||'norm']||0:0;
function primo(nat){const C=candidati(nat),v={},pm=S.gov&&S.gov.pm,ap=approval();C.forEach(p=>v[p]=0);
 Object.keys(nat).forEach(q=>{const n=nat[q]||0;if(!n)return;if(C.includes(q)){v[q]+=n;return}const P=S.P[q],w=C.map(c=>P&&!P.np?Math.exp(-dist(q,c)*.42+(car(c)-5)*.18+(S.gov&&(S.gov.cab.includes(q)||S.gov.sup.includes(q))&&c===pm?.7:0))*(vetoed(q,c)?.25:1):Math.max(.02,nat[c]||0)).map((x,i)=>i>1&&c3(C[i])?x*.3:x),t=som(w);C.forEach((c,i)=>v[c]+=n*w[i]/t)});
 C.forEach(c=>{let k=Math.exp((car(c)-5)*.1+spinta(c));if(c===pm)k*=Math.exp(clamp((ap-42)*.006,-.16,.16));v[c]*=k});const t=som(v)||1;C.forEach(c=>v[c]/=t);return v}
function secondo(r,A,B){let a=r[A],b=r[B];Object.keys(r).forEach(o=>{if(o===A||o===B)return;const wa=Math.exp(-dist(o,A)*.4)*(vetoed(o,A)?.35:1),wb=Math.exp(-dist(o,B)*.4)*(vetoed(o,B)?.35:1);a+=r[o]*.8*wa/(wa+wb);b+=r[o]*.8*wb/(wa+wb)});a*=Math.exp(spinta(A));b*=Math.exp(spinta(B));return {[A]:a/(a+b),[B]:b/(a+b)}}
function presidenziali(nat,rumore){const v=primo(nat),C=Object.keys(v);if(rumore){let t=0;C.forEach(c=>{v[c]*=Math.exp(gauss()*.045);t+=v[c]});C.forEach(c=>v[c]/=t)}
 const o=C.slice().sort((a,b)=>v[b]-v[a]),x=v[o[0]],y=o[1]?v[o[1]]:0,k=CID(),basta=o.length<2||k==='KR'||x>.5||k==='AR'&&(x>=.45||x>=.4&&x-y>=.1);
 if(basta)return {r1:v,r2:null,win:o[0]};const r2=secondo(v,o[0],o[1]);if(rumore){const d=gauss()*.016;r2[o[0]]=clamp(r2[o[0]]+d,0,1);r2[o[1]]=1-r2[o[0]]}return {r1:v,r2,win:r2[o[0]]>=.5?o[0]:o[1]}}
const _dv=directVote;directVote=function(){if(!qui())return _dv.apply(this,arguments);const r=presidenziali((S.lastRes&&S.lastRes.t===S.t&&S.lastRes.nat)||computeShares().nat,true);return {...r,cl:[r.win],t:S.t}};
/* ---------- il Congresso ---------- */
const META={LLA:64,PJU:44,PRV:8,PRO:3,UCR:3,FED:5,FIT:3,ALT:0};/* seggi vinti nel 2025 e validi fino al 2029: stima dai risultati provincia per provincia */
let forzaTutti=false;
function meta(){const g=G();if(!g.meta){g.meta={};let t=0;S.plist.forEach(p=>{g.meta[p]=Math.min(META[p]||0,S.seats[p]||0);t+=g.meta[p]});const d=128-t;if(d>0){const L=S.plist.slice().sort((a,b)=>(S.seats[b]-g.meta[b])-(S.seats[a]-g.meta[a]));for(let i=0,k=d;k>0&&i<400;i++){const p=L[i%L.length];if((S.seats[p]||0)>g.meta[p]){g.meta[p]++;k--}}}}return g.meta}
/* le sigle minori raccolgono seggi davvero, in Brasile una trentina: il riparto generale non le conta */
function minori(o,sh){const k=CID();if(k!=='BR'&&k!=='KR')return;const n=CO().seats,q=Math.round(n*((sh&&sh.nat&&sh.nat.ALT)||0)*(k==='BR'?.75:.45)),d=q-(o.ALT||0);if(d<=0)return;const v={};S.plist.forEach(p=>{if(p!=='ALT'&&o[p]>0)v[p]=o[p]});const c=largestRem(v,d);Object.keys(v).forEach(p=>o[p]-=c[p]||0);o.ALT=q}
const _al=allocate;allocate=function(sh){const o=_al.apply(this,arguments);if(o&&o.seats&&S&&S.P&&S.P.ALT&&['BR','KR'].includes(S.cid)&&!CO().city)minori(o.seats,sh);if(forzaTutti||!o||!o.seats||!S||!S.P||!S.seats||!qui('AR')||som(S.seats)!==CO().seats)return o;
 /* Argentina: metà Camera resta, l'altra metà si vota */
 const m=meta(),n=CO().seats-som(m),v={};S.plist.forEach(p=>v[p]=o.seats[p]||0);const h=largestRem(v,n),r={};S.plist.forEach(p=>r[p]=(m[p]||0)+(h[p]||0));o.seats=r;o.meta224=h;return o};
function rinnova(s,h){const g=G();if(CID()==='AR'){const m=meta(),x={};S.plist.forEach(p=>x[p]=Math.max(0,(s[p]||0)-(m[p]||0)));g.meta=x}}
const _re=runElection;runElection=function(){if(!qui())return _re.apply(this,arguments);const g=G(),k=CID(),pm=S.gov&&S.gov.pm,prima={...S.seats};
 const r=_re.apply(this,arguments);
 if(k==='KR'){/* il giorno delle presidenziali l'Assemblea non si vota */S.seats=prima;if(S.lastRes){S.lastRes.seats={...prima};S.lastRes.prev={...prima}}syncMPs('con')}
 if(k==='AR')rinnova(S.seats);
 const w=S.direct&&S.direct.win;if(w){const n=(g.n||{})[w]||0;g.n={[w]:w===pm&&!g.cade?n+1:1};S.direct.lim={...(g.lim||{})};g.cade=0;g.lim={}}
 if(w){const d=S.direct,c=S.direct.lim[w]&&w===S.me?'il candidato di '+pn(w):S.P[w].leader,x=pct((d.r2||d.r1)[w])+(d.r2?' al ballottaggio':' al primo turno');S.nq=(S.nq||[]).filter(z=>z.type!=='election');S.nq.push({type:'pres224',d:{n:c,x,p:pn(w)},w:9});try{makeFrontPages()}catch(e){}}
 g.imp=null;return r};
/* elezioni di metà mandato in Argentina, legislative in Corea */
function legislative(){const g=G(),k=CID(),sh=computeShares(),prima={...S.seats},pm=S.gov&&S.gov.pm,al=allocate(sh);S.prevSeats=prima;S.seats=al.seats;if(k==='AR')rinnova(al.seats);
 try{syncMPs('con')}catch(e){}S.stats.elections++;const ord=S.plist.filter(p=>(S.seats[p]||0)>0).sort((a,b)=>S.seats[b]-S.seats[a]),d=p=>{const x=(S.seats[p]||0)-(prima[p]||0);return x?' ('+(x>0?'+':'−')+Math.abs(x)+')':''},mag=govSeats()>=majority(),n=k==='KR'?'Elezioni legislative':'Elezioni di metà mandato';
 logm(n+': '+ord.slice(0,4).map(p=>pn(p)+' '+S.seats[p]).join(', ')+'.');newsAdd('event',{t:n,c:pn(ord[0])+' ha '+S.seats[ord[0]]+' seggi'},2.6);try{chron('ele',n+': '+ord.slice(0,4).map(p=>pn(p)+' '+S.seats[p]+' seggi').join(', ')+'.')}catch(e){}
 const mio=(S.seats[S.me]||0)-(prima[S.me]||0);S.unity=clamp(S.unity+clamp(mio/CO().seats*120,-7,7),0,100);
 openModal({kind:'msg',kick:n,t:mag?'Il Presidente ha i numeri':'Il Presidente è in minoranza',tx:(k==='AR'?'Si è votato per metà della Camera. ':'Il mandato del Presidente non si tocca: si è votato solo per l’Assemblea. ')+'Ora i seggi sono: '+ord.map(p=>pn(p)+' '+S.seats[p]+d(p)).join(', ')+'. '+(mag?'La maggioranza c’è, per adesso.':'Da domani ogni legge ha bisogno di voti presi fuori dal governo.')})}
/* ---------- dopo il voto: il Presidente cerca una base ---------- */
function base(w){const o=vivi().filter(p=>p!==w&&p!==S.me&&(S.seats[p]||0)>0&&willing(p,w)>=46).sort((a,b)=>willing(b,w)-willing(a,w)||S.seats[b]-S.seats[a]),L=[];let n=S.seats[w]||0;for(const p of o){if(n>=majority())break;if(L.some(q=>vetoed(p,q)))continue;L.push(p);n+=S.seats[p]}return L}
const _sf=startFormation;startFormation=function(ex){if(!qui()||!S.direct||!S.lastRes||S.lastRes.t!==S.t||ex||S.direct.fatto)return _sf.apply(this,arguments);
 const w=S.direct.win;S.direct.fatto=1;S.presNote=null;if(!(S.seats[w]>=0))S.seats[w]=0;
 if(w===S.me){S.form={order:[w],i:0,exclude:[],roles:{},offers:{},tries:0,msg:null,invite:null,failed:[],pres224:1};S.screen='formation';return}
 const cab=CID()==='KR'?base(w).filter(p=>willing(p,w)>=62):base(w),sonoDentro=willing(S.me,w)>=56+(CID()==='AR'?{easy:5,norm:17,hard:23}[S.diff]||0:0)&&!vetoed(S.me,w)&&(S.seats[S.me]||0)>0&&S.seats[w]<majority();
 if(sonoDentro){S.form={order:[w],i:0,exclude:[],roles:{},offers:{},tries:0,msg:null,failed:[],invite:{f:w,cab:cab.concat(S.me)},pres224:1};S.screen='formation';return}
 S.form=null;formGov(w,cab,[])};
const _gu=playerGiveUp;playerGiveUp=function(){if(S.form&&S.form.pres224&&qui()){S.form=null;formGov(S.me,[],[]);return}return _gu.apply(this,arguments)};
const _ia=inviteAnswer;inviteAnswer=function(si){if(S.form&&S.form.pres224&&qui()){const v=S.form.invite;S.form=null;if(!si)S.rel[v.f]=(S.rel[v.f]||0)-10;formGov(v.f,si?v.cab:v.cab.filter(p=>p!==S.me),[]);return}return _ia.apply(this,arguments)};
{const T=[d=>[d.n+' è Presidente',d.x],d=>['Presidenziali: vince '+d.n,d.x],d=>['Le urne scelgono '+d.n,d.p+': '+d.x]];HL.pres224=(d,st)=>T[((st|0)+1+d.x.length)%3](d)}
/* la schermata dei risultati dice prima di tutto chi è il Presidente */
const _db4=directBox;directBox=function(d){let h=_db4.apply(this,arguments);if(!qui())return h;Object.keys(d.lim||{}).forEach(p=>{if(p===S.me&&S.P[p])h=h.split(esc(S.P[p].leader)).join('Candidato di '+esc(p))});return h.replace('Elezione diretta','Elezione del Presidente')};
const _rr4=renderResults;renderResults=function(){let h=_rr4.apply(this,arguments);if(!qui()||!S.direct||S.direct.t!==S.t)return h;const d=S.direct,w=d.win,v=(d.r2||d.r1)[w],lim=(d.lim||{})[w],P=S.P[w],i=h.indexOf('<h3>Il tuo risultato</h3>');if(i<0)return h;
 const io=w===S.me,t=(io?(lim?'Il tuo candidato è Presidente':'Sei Presidente'):esc(P.leader)+' è Presidente'),x=(d.r2?'Ballottaggio vinto con il ':'Eletto con il ')+pct(v)+(d.r2?'':CID()==='KR'?', in un turno solo':', al primo turno')+'. '+(CID()==='KR'?'L’Assemblea non si rinnovava: i seggi restano quelli di prima.':io?'Il mandato è tuo; per le leggi servono i voti della Camera.':esc(P.name)+' forma il governo.');
 return h.slice(0,i)+`<h3>Presidente eletto</h3><p class="lead"><b>${t}</b></p><p class="note" style="margin-bottom:14px">${x}</p>`+h.slice(i)};
/* ---------- mandati: uno solo in Corea, due di fila altrove ---------- */
function limiti(){const g=G(),p=S.gov&&S.gov.pm;if(!p||!S.P[p]||g.limT===S.elecT)return;g.limT=S.elecT;if(!g.n)g.n={[p]:CID()==='BR'?2:1};const n=g.n[p]||1;if(CID()!=='KR'&&n<2)return;
 const old=S.P[p].leader,N=S.P[p].name;if(p===S.me){g.lim={[p]:1};logm('La Costituzione non permette a '+old+' di ricandidarsi. '+N+' sceglie un altro nome per la presidenza, e tu guidi la campagna.');newsAdd('event',{t:'Mandato finito',c:N+' cerca un altro candidato'},2);openModal({kind:'msg',kick:'Fine mandato',t:'Serve un altro nome',tx:(CID()==='KR'?'In Corea del Sud il Presidente governa cinque anni e poi basta. ':'Dopo due mandati di fila la Costituzione chiede una pausa. ')+'Resti alla guida del partito e della campagna, ma sulla scheda ci sarà qualcun altro: parte meno conosciuto di te.'})}
 else{newLeader(p,'');logm(old+' non può ricandidarsi: '+N+' sceglie '+S.P[p].leader+'.')}}
const _sc=startCampaign;startCampaign=function(){const r=_sc.apply(this,arguments);try{if(qui())limiti()}catch(e){console.log('224',e.message)}return r};
/* ---------- messa in stato d'accusa ---------- */
const serve=()=>Math.ceil(CO().seats*2/3);
/* chi voterebbe contro il Presidente: l'opposizione quasi tutta, gli alleati solo se il gradimento crolla */
function conta(forza){const pm=S.gov.pm,ap=approval();let y=0,L=[];S.plist.forEach(p=>{const n=S.seats[p]||0;if(!n)return;let q;if(p===pm)q=clamp((24-ap)/40,0,.4);else if(p===S.me&&forza)q=1;else if(S.P[p].np)q=clamp((34-ap)/22,0,1);else{const al=govPartners().includes(p),d=dist(p,pm);q=al?clamp((26-ap)/24+(45-(S.gov.psat[p]==null?50:S.gov.psat[p]))/90,0,.85):clamp((vetoed(p,pm)?.72:.22)+(d-4)*.05+(36-ap)/26,0,1)}const v=Math.round(n*q);y+=v;if(v)L.push([p,v,n])});return {y,L:L.sort((a,b)=>b[1]-a[1]),need:serve()}}
function accusa(chi){const g=G(),c=conta(chi===S.me),pm=S.gov.pm,k=CID(),nome=S.P[pm].leader;g.ult=S.t;const ok=c.y>=c.need;
 logm('Messa in stato d’accusa del Presidente '+nome+': '+c.y+' sì, ne servivano '+c.need+'.');
 if(!ok){if(chi===S.me){ch(S.me,-.08);S.unity=clamp(S.unity-2,0,100)}S.rel[pm]=(S.rel[pm]||0)-4;if(S.gov.pm===S.me){ch(S.me,.08);satG({cet:1})}openModal({kind:'msg',kick:'Stato d’accusa',t:'Mancano i voti',tx:c.y+' sì: ne servivano '+c.need+'. Il Presidente resta, e per un anno sarà difficile riprovarci.'});return false}
 g.imp={t:S.t+(k==='KR'?2:1),pm,y:c.y};newsAdd('crisis',{n:nome},3);openModal({kind:'msg',kick:'Stato d’accusa',t:pm===S.me?'Il Congresso ti mette sotto accusa':'Il Presidente è sotto accusa',tx:c.y+' sì su '+CO().seats+'. '+(k==='KR'?'I poteri passano al primo ministro; entro centottanta giorni decide la Corte costituzionale. Se conferma, si vota di nuovo.':'Adesso tocca al Senato. Se conferma, il vice prende il posto del Presidente e il mandato continua.')+(pm===S.me?' Hai un trimestre per recuperare gradimento: il verdetto ne tiene conto.':'')});S.cap=Math.min(S.cap,1);return true}
function verdetto(){const g=G(),i=g.imp;if(!i||S.t<i.t)return;g.imp=null;if(!S.gov||S.gov.pm!==i.pm)return;const k=CID(),pm=i.pm,ap=approval(),nome=S.P[pm].leader,p=clamp(.5+(30-ap)*.035+(k==='KR'?.05:.08),.08,.95);
 if(RNG()>=p){ch(pm,.25);satG({cet:1.5,imp:1});logm((k==='KR'?'La Corte costituzionale':'Il Senato')+' assolve il Presidente '+nome+'.');openModal({kind:'msg',kick:'Il verdetto',t:'Assolto',tx:(k==='KR'?'La Corte costituzionale respinge l’accusa':'Al Senato mancano i due terzi')+': '+nome+' torna al suo posto con qualche voto in più di prima.'});return}
 logm((k==='KR'?'La Corte costituzionale destituisce':'Il Senato destituisce')+' il Presidente '+nome+'.');newsAdd('crisis',{n:nome},4);try{chron('cri','Destituito il Presidente '+nome+'.')}catch(e){}ch(pm,-.7);satAll(-2);S.unrest=clamp((S.unrest||0)+6,0,100);
 if(pm!==S.me)newLeader(pm,'');else S.unity=clamp(S.unity-14,18.5,100);
 if(k==='KR'){g.cade=1;openModal({kind:'msg',kick:'Il verdetto',t:pm===S.me?'Destituito':'Il Presidente è destituito',tx:'Otto giudici, una lettura di ventidue minuti in diretta. Si vota per il nuovo Presidente entro sessanta giorni.',after:'snap'});return}
 /* il vice: in Brasile fino al 2030 è del PSB, come Geraldo Alckmin; dopo, del partito alleato più grande; in Argentina dello stesso partito */
 const al=S.gov.cab.filter(q=>S.P[q]&&!S.P[q].np).sort((a,b)=>S.seats[b]-S.seats[a]),v=k==='AR'?pm:pm==='PTB'&&S.elecT===19&&S.P.PSB&&!S.P.PSB.np?'PSB':al[0]||pm,T=S.elecT;
 if(v===pm){openModal({kind:'msg',kick:'Il verdetto',t:'Cambia il Presidente',tx:'Il vice è dello stesso partito: giura in venti minuti, davanti a telecamere più numerose dei sostenitori.'+(pm===S.me?' Tu resti a capo del partito, lui deve governare con i tuoi: il mandato va avanti, ma il consenso riparte da sotto.':'')});return}
 const resto=S.gov.cab.filter(q=>q!==v),nuovi=vivi().filter(q=>q!==v&&q!==S.me&&!resto.includes(q)&&q!==pm&&willing(q,v)>=52&&S.seats[q]>0);
 if(v===S.me){S.direct=null}formGov(v,[...resto,...nuovi].filter(q=>q!==pm&&!vetoed(q,v)),[]);S.elecT=T;g.n={[v]:1};
 if(S.modal&&S.modal.kind==='msg'){S.modal.kick='Il vice diventa Presidente';S.modal.tx='Il Senato ha destituito '+nome+'. '+S.P[v].leader+' ('+pn(v)+') era il vice: giura per il resto del mandato. Si vota alla data prevista, '+seasonLabel(T).toLowerCase()+'.'}}
function passo(){if(!qui()||!S.gov||S.over)return;const g=G(),k=CID();
 if(g.prox!=null&&S.t>=g.prox&&S.screen!=='campaign'){if(S.elecT-S.t>0||k==='KR')legislative();g.prox+=16}
 if(g.imp){verdetto();return}
 if(S.t-g.ult<4||S.t-(S.gov.since||0)<3||S.elecT-S.t<3)return;const ap=approval(),c=conta(false);if(ap<27&&c.y>=c.need*.94&&RNG()<(S.gov.pm===S.me?[.1,.16,.24][['easy','norm','hard'].indexOf(S.diff)]||.04:.2))accusa(null)}
const _eq=endQuarter;endQuarter=function(){const t0=S&&S.t,r=_eq.apply(this,arguments);try{if(S&&S.t!==t0)passo()}catch(e){console.log('224',e.message)}return r};
/* ---------- fondi ai collegi: voti in cambio di opere ---------- */
const COSTO=.07,nF={BR:'Emendamenti di bilancio ai deputati',KR:'Opere nei collegi dei deputati',AR:'Trasferimenti ai governatori'};
const _su=support;support=function(pid,l){let s=_su.apply(this,arguments);try{if(S&&S.p224&&S.p224.fidi>=S.t&&S.gov&&S.gov.pm!==pid&&qui()&&S.P[pid]&&!S.P[pid].np&&!vetoed(pid,S.gov.pm)&&(!arguments[2]||arguments[2]===S.gov.pm))s+=1.5}catch(e){}return s};
function fondi(){const g=G();if(!S.gov||S.gov.pm!==S.me||S.cap<1||g.fidi>=S.t)return;S.cap--;g.fidi=S.t+1;tempCost(COSTO,1);satG({cet:-1,stu:-1,rur:1});partnersSat(3);logm(nF[CID()]+': per due trimestri il Congresso ascolta con più attenzione.');newsAdd('event',{t:nF[CID()],c:'Voti in cambio di opere'},1.2)}
const mld=x=>{const v=x/100*C[CID()].gdp;return v>=1000?String(Math.round(v/100)/10).replace('.',',')+' mila miliardi':Math.round(v)+' miliardi'};
/* ---------- la scheda: Il Presidente e il Congresso ---------- */
function scheda(){if(!qui()||!S.gov)return '';const g=G(),io=S.gov.pm===S.me,n=govSeats(),m=majority(),c=conta(!io),k=CID(),ap=approval(),y=Math.min(c.y,CO().seats);
 const bar=(v,tot,seg,col)=>`<div style="position:relative;height:12px;border-radius:6px;background:var(--line);margin:6px 0 4px"><i style="position:absolute;left:0;top:0;bottom:0;width:${(v/tot*100).toFixed(1)}%;background:${col};border-radius:6px"></i><i style="position:absolute;left:${(seg/tot*100).toFixed(1)}%;top:-3px;bottom:-3px;width:2px;background:var(--ink,currentColor)"></i></div>`;
 let h=`<div class="card span" id="pres224"><h3>Il Presidente e ${k==='KR'?"l’Assemblea":"il Congresso"}</h3><div class="row sp"><span>Voti per le leggi</span><b class="mono" style="white-space:nowrap">${n} · servono ${m}</b></div>${bar(n,CO().seats,m,'var(--ok,#2f9e44)')}<div class="row sp" style="margin-top:10px"><span>Stato d’accusa</span><b class="mono" style="white-space:nowrap">${y} · servono ${c.need}</b></div>${bar(y,CO().seats,c.need,'var(--bad,#c8242f)')}<p class="note">Servono ${DU[k].doc}. Il numero sale quando il gradimento scende${ap<30?': oggi è al '+Math.round(ap)+'%':''}.</p>`;
 if(g.imp)h+=`<p class="note wa"><b>${E_(k==='KR'?'La Corte costituzionale decide':'Il Senato vota')} ${seasonLabel(g.imp.t).toLowerCase()}.</b></p>`;
 if(g.prox!=null&&g.prox>S.t)h+=`<p class="note">${k==='KR'?'Prossime legislative':'Prossimo rinnovo di metà Camera'}: ${seasonLabel(Math.min(g.prox,k==='AR'&&S.elecT<g.prox?S.elecT:g.prox)).toLowerCase()}.</p>`;
 if(io)h+=`<button class="btn" data-a="pr224" data-v="fondi" style="margin-top:8px" ${S.cap<1||g.fidi>=S.t?'disabled':''}><b>${nF[k]} · 1</b><span>${g.fidi>=S.t?'Già promessi: l’effetto dura fino a '+seasonLabel(g.fidi).toLowerCase():'Costa '+mld(COSTO)+' di '+CO().cur+'. Per due trimestri chi non ti è nemico vota più volentieri le tue leggi'}</span></button>`;
 else if(!g.imp)h+=`<button class="btn" data-a="pr224" data-v="accusa" style="margin-top:8px" ${S.cap<2||S.t-g.ult<4||govPartners().includes(S.me)?'disabled':''}><b>Chiedi la messa in stato d’accusa · 2</b><span>${govPartners().includes(S.me)?'Prima devi uscire dal governo':S.t-g.ult<4?'Ci hanno provato da poco: di nuovo '+seasonLabel(g.ult+4).toLowerCase():c.y>=c.need?'I voti ci sono. Il verdetto, poi, è un’altra cosa':'Oggi mancano '+(c.need-c.y)+' voti'}</span></button>`;
 return h+'</div>'}
const dentro=h=>{const c=scheda();if(!c)return h;const i=h.indexOf('<div class="grid g2">');return i<0?c+h:h.slice(0,i+21)+c+h.slice(i+21)};
const _gp=govPan;govPan=function(){const h=_gp.apply(this,arguments);return S&&S.tab==='dec'&&S.gov&&S.gov.pm===S.me&&typeof h==='string'?dentro(h):h};
const _ra=renderAI;renderAI=function(){const h=_ra.apply(this,arguments);if(!S||S.tab!=='dec'||typeof h!=='string'||!S.gov||S.gov.pm===S.me)return h;const c=scheda(),i=h.indexOf('<div class="card span"><h3>Le decisioni del governo');return c&&i>=0?h.slice(0,i)+c+h.slice(i):h};
const _ac=act;act=function(a,v){if(a!=='pr224')return _ac.apply(this,arguments);if(v==='fondi')fondi();else if(v==='accusa'&&S.gov&&S.gov.pm!==S.me&&S.cap>=2&&S.t-G().ult>=4&&!G().imp&&!govPartners().includes(S.me)){S.cap-=2;accusa(S.me)}render()};
/* chi è in quale organismo; i numeri di partenza */
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);if(S&&QUI.includes(S.cid)){if(!S.intl&&!CO().city&&window.INTL92)INTL92();if(!CO().city)G()}return r};
window.PRES224={qui,G,presidenziali,primo,secondo,candidati,conta,accusa,verdetto,legislative,limiti,base,fondi,scheda,passo,meta,tutti:f=>{forzaTutti=true;try{return f()}finally{forzaTutti=false}}};

/* ---------- leggi fuori luogo ---------- */
const via=(cc,ids)=>{const X=new Set(ids.split(' '));LAWS.forEach(l=>{if(X.has(l.id))l.not=[...new Set((l.not||[]).concat(cc))]})};
via(QUI,'sorteggiocsm fondoeuropei euro esercitoeu ergostativo mafia scorie nato spesadif');
via(['KR'],'caporalato lavsud');
via(['BR','AR'],'servmil');
const _la=lawAvail;lawAvail=function(l){const k=S&&C[S.cid]&&(C[S.cid].base||S.cid);if(l&&l.not&&QUI.includes(k)&&l.not.includes(k))return false;return _la.apply(this,arguments)};
/* ---------- eventi del posto ---------- */
const C1=()=>S.gov.cab.map(q=>S.P[q]).filter(p=>p&&!p.np),E1=[
['BR','br223a','ist','Il Centro presenta il conto',()=>'Alla Camera si vota un testo che ti serve. I capigruppo dei partiti di centro non dicono di no: dicono che i loro sindaci aspettano da mesi due ministeri e qualche ponte.',[
 ['Un ministero in più e i ponti',()=>{tempCost(.08,3);partnersSat(8);satG({cet:-3,stu:-3,rur:2});G().fidi=S.t+1;return 'Il testo passa all’una di notte. La foto della cena esce su tutti i giornali.'}],
 ['I ponti sì, i ministeri no',()=>{tempCost(.05,2);partnersSat(1);satG({rur:1,cet:-1});return 'Passa per undici voti. Qualcuno era in bagno, e non per caso.'}],
 ['Fai i nomi in televisione',()=>{partnersSat(-10);satG({cet:4,stu:4,lav:1});ch(S.me,.15);return 'Applausi dal Paese. In aula, per un mese, manca sempre il numero legale.'}]]],
['BR','br223b','nat','Il fumo arriva a San Paolo',()=>'Duemila roghi in un giorno, quasi tutti accesi. Alle tre del pomeriggio a San Paolo si accendono i lampioni, e il fiume Madeira è così basso che le barche restano in secca.',[
 ['Pompieri, esercito e arresti',()=>{tempCost(.06,2);satG({stu:5,gio:3,agr:-4,rur:-1});return 'Cinquantadue arresti. Uno era assessore all’agricoltura.'}],
 ['Aiuti ai villaggi isolati, prima di tutto',()=>{tempCost(.07,2);satG({pre:4,rur:3,stu:1});return 'L’acqua arriva in elicottero. Il fumo resta tre settimane.'}],
 ['È la siccità, non si può comandare la pioggia',()=>{satG({agr:3,stu:-6,gio:-4,cet:-2});return 'I satelliti mostrano le linee dritte dei roghi. La pioggia non c’entra.'}]]],
['BR','br223c','eco','Il caffè costa come una medicina',()=>'Gelate a Minas, siccità a San Paolo: il mezzo chilo di caffè è raddoppiato in un anno. Al bar qualcuno lo allunga, al supermercato lo chiudono a chiave.',[
 ['Togli i dazi sul caffè importato',()=>{M().rev-=.02;satG({lav:2,pre:2,agr:-4});return 'Il Brasile importa caffè. I nonni scuotono la testa.'}],
 ['Vendi le scorte pubbliche',()=>{tempCost(.03,1);satG({pre:3,lav:2,pen:1});return 'I sacchi bastano per sette settimane. Poi torna il sole, per fortuna.'}],
 ['Aspetta il prossimo raccolto',()=>{satG({agr:3,pre:-4,lav:-3});return 'Le signore in fila hanno un’opinione precisa su di te.'}]]],
['BR','br223d','geo','Il telefono da Washington',()=>'La Casa Bianca minaccia dazi del 40% su acciaio, succo d’arancia e carne se non cambi le regole per le piattaforme digitali.',[
 ['Dazi uguali, e un ricorso',()=>{E().dem-=.15;satG({lav:3,stu:3,imp:-4,agr:-3});ch(S.me,.15);return 'Le arance restano sul molo di Santos. La tua popolarità no.'}],
 ['Tratta settore per settore',()=>{E().dem-=.05;satG({imp:2,agr:1,stu:-1});return 'Si salva il succo d’arancia. L’acciaio aspetta.'}],
 ['Vendi di più a Pechino',()=>{satG({agr:3,imp:1,pen:-1});S.fp&&(S.fp.cn=clamp((S.fp.cn||50)+4,0,100));return 'Le navi cambiano rotta. Ora dipendi da un cliente solo, ma un altro.'}]]],
['KR','kr223a','geo','Un missile nel mare dell’Est',()=>'Alle 6 e 14 il Nord lancia un missile che cade a trecento chilometri dalla costa. I telefoni suonano tutti insieme, in metropolitana la gente guarda lo schermo e poi torna a dormire.',[
 ['Manovre con gli americani',()=>{satG({pen:4,rur:2,stu:-3});M().prem+=4;return 'Una portaerei a Busan. Il Nord promette «conseguenze», come a marzo.'}],
 ['Una telefonata, non una parata',()=>{satG({stu:3,lav:1,pen:-3});if(ROLL()<.35){ch(S.me,.2);return 'Dopo undici squilli qualcuno risponde. È la prima volta in tre anni.'}return 'Il telefono squilla a vuoto, due volte al giorno, per una settimana.'}],
 ['Più soldi alla difesa antimissile',()=>{tempCost(.12,4);satG({pen:3,imp:1,stu:-1});return 'I radar arrivano in un villaggio di coltivatori di meloni. I coltivatori hanno delle domande.'}]]],
['KR','kr223b','soc','Una scuola con un solo alunno',()=>'In un’isola del Sud suona la campanella per un bambino e due maestre. Ogni donna ha in media meno di un figlio, e quest’anno chiudono altre quarantanove scuole.',[
 ['Un bonus di cento milioni di won per figlio',()=>{tempCost(.3,5);satG({gio:4,lav:2,stu:-1});M().gpot+=.001;return 'Le nascite salgono del 4%. Le maestre restano.'}],
 ['Uffici che chiudono alle sei',()=>{satG({gio:5,lav:4,stu:2,imp:-5});return 'Alle sei e cinque i computer si spengono da soli. Alle sei e dieci qualcuno li riaccende.'}],
 ['Più visti a chi vuole venire',()=>{M().gpot+=.002;satG({imp:4,stu:2,pen:-3,rur:1,lav:-1});return 'Nelle campagne metà dei matrimoni è già così. In città se ne parla come di una novità.'}]]],
['KR','kr223c','eco','Il gigante dei chip sciopera',()=>'Trentamila operai della prima azienda del Paese incrociano le braccia: vogliono una parte dei profitti record. Ogni giorno fermo vale un decimo delle esportazioni.',[
 ['Arbitrato d’urgenza',()=>{satG({imp:4,lav:-5,gio:-2});return 'Si torna alle linee. Gli avvocati no, quelli cominciano adesso.'}],
 ['Porta tutti e due a un tavolo',()=>{if(ROLL()<.6){satG({lav:4,imp:1,cet:1});ch(S.me,.15);return 'Accordo alle quattro del mattino: il dieci e mezzo per cento dei profitti, scritto.'}E().dem-=.15;satG({imp:-3,lav:1});return 'Diciannove giorni di sciopero. I clienti americani imparano nomi nuovi.'}],
 ['Sono affari loro',()=>{E().dem-=.12;satG({imp:-3,cet:-2,lav:2});return 'L’azienda cede da sola, dopo due settimane. La borsa ci mette di più.'}]]],
['KR','kr223d','dir','Candele in piazza Gwanghwamun',()=>'Ogni sabato la piazza si riempie: da una parte candele e canzoni, dall’altra bandiere coreane e americane. In mezzo, quattromila poliziotti e un venditore di castagne.',[
 ['Scendi a parlare',()=>{S.unrest=clamp(S.unrest-5,0,100);satG({stu:3,gio:3,pen:-2});return 'Ti ascoltano per nove minuti. Il video dura di più.'}],
 ['Un’indagine indipendente su quello che chiedono',()=>{S.unrest=clamp(S.unrest-3,0,100);satG({cet:2,stu:2});S.unity=clamp(S.unity-4,0,100);return 'La commissione lavora sul serio. Nel tuo partito qualcuno sperava di no.'}],
 ['Limiti alle manifestazioni nei giorni di scuola',()=>{S.unrest=clamp(S.unrest+6,0,100);satG({pen:3,imp:1,stu:-5,gio:-4});return 'Il sabato dopo sono il doppio. Il venditore di castagne assume il cognato.'}]]],
['AR','ar223a','eco','Corsa al dollaro',()=>'Martedì mattina il peso perde il 7% e i negozi di elettrodomestici tolgono i cartellini. La gente fa quello che ha imparato da bambina: compra dollari e non si fida.',[
 ['Chiedi un anticipo al Fondo monetario',()=>{M().prem-=40;satG({imp:3,cet:1,lav:-3,dip:-3});return 'Arrivano i soldi e un elenco di tagli. Il peso respira, tu meno.'}],
 ['Alza i tassi',()=>{E().dem-=.3;M().prem-=15;satG({imp:-2,cet:1,lav:-2});return 'Chi deve comprare dollari aspetta. Chi deve comprare una lavatrice pure.'}],
 ['Limiti agli acquisti',()=>{M().prem+=60;satG({cet:-5,imp:-5,lav:1,pre:1});return 'Il cambio ufficiale è fermo. Quello vero si conosce al bar.'}]]],
['AR','ar223b','soc','Il mercoledì dei pensionati',()=>'Anche questa settimana qualche centinaio di anziani cammina intorno al Congresso. Stavolta con loro ci sono i tifosi di nove squadre di calcio, che di solito non vanno d’accordo.',[
 ['Un assegno straordinario',()=>{tempCost(.25,2);satG({pen:6,lav:2,imp:-3});return 'I tifosi cantano fino a sera. I pensionati tornano mercoledì prossimo, per abitudine.'}],
 ['Farmaci gratuiti come prima',()=>{tempCost(.1,4);satG({pen:4,pre:1});return 'In farmacia si torna senza calcolatrice.'}],
 ['Applica il divieto di bloccare le strade',()=>{S.unrest=clamp(S.unrest+6,0,100);satG({pen:-5,stu:-4,lav:-3,imp:2,cet:1});return 'Un fotografo viene colpito. La foto che stava scattando la vede tutto il mondo.'}]]],
['AR','ar223c','ist','I governatori chiedono un incontro',()=>'Arrivano in undici, di partiti diversi, con lo stesso foglio: i soldi delle strade, quelli delle casse pensioni provinciali, e una parte dell’imposta sui carburanti.',[
 ['Firma, e chiedi i loro deputati',()=>{tempCost(.18,4);G().fidi=S.t+2;satG({rur:4,dip:2,imp:-2});return 'Foto di gruppo sulla scalinata. Alla Camera, il giorno dopo, trentadue voti in più.'}],
 ['Metà subito, metà se votano il bilancio',()=>{tempCost(.08,2);G().fidi=S.t+1;satG({rur:1,imp:1});return 'Uno solo se ne va sbattendo la porta. Torna per la foto.'}],
 ['I conti prima di tutto',()=>{M().prem-=10;satG({imp:3,rur:-4,dip:-3});return 'I mercati salgono. I governatori si danno appuntamento senza di te.'}]]],
['AR','ar223d','ener','Il petrolio di Vaca Muerta',()=>'A Neuquén un pozzo nuovo ogni quattro giorni, affitti come a Parigi e una sola strada, piena di camion. Le compagnie vogliono un oleodotto fino al mare e chiedono garanzie.',[
 ['Garanzie dello Stato per l’oleodotto',()=>{tempCost(.1,4);M().gpot+=.004;satG({imp:4,lav:2,stu:-3});return 'La prima petroliera carica dopo quattordici mesi.'}],
 ['Prima strade, scuole e acqua a Neuquén',()=>{tempCost(.12,4);M().gpot+=.002;satG({rur:4,lav:2,imp:-1});return 'I camion rallentano. Chi ci vive comincia a pensare di restarci.'}],
 ['Una quota dei profitti a un fondo per domani',()=>{M().rev+=.06;satG({cet:2,stu:2,imp:-3});return 'Il fondo c’è. Adesso bisogna resistere a usarlo.'}]]]
];
E1.forEach(([c,id,cat,t,tx,ch])=>GEV.push({id,cat:cat==='ener'?'eco':cat,t,tx,ch,cond:()=>!!(S&&S.cid===c)&&!CO().city&&evOn(cat==='ener'?'eco':cat)}));
const _pe=pickEv;pickEv=function(pool,gap){if(S&&QUI.includes(S.cid)&&pool&&pool.length>6&&RNG()<.24){const P=pool.filter(e=>/^(br|kr|ar)223/.test(e.id));if(P.length){const r=_pe.call(this,P,gap);if(r)return r}}return _pe.apply(this,arguments)};
GUIDE131.push(()=>[['Brasile, Corea del Sud e Argentina','Tre repubbliche presidenziali: il capo del governo lo scelgono gli elettori, non il Parlamento, e nessuna sfiducia può mandarlo via. In cambio può ritrovarsi solo. In Brasile si vota a due turni insieme alla Camera, dove siedono una ventina di partiti e nessuno arriva a un quarto dei seggi: senza ministeri al centro le leggi non passano. In Corea del Sud si vota in un turno solo, per un mandato di cinque anni che non si ripete; l’Assemblea si rinnova in un’altra data, la prossima volta nella primavera del 2028. In Argentina al primo turno basta il 45%, oppure il 40% con dieci punti di vantaggio, e la Camera cambia per metà ogni due anni.'],['Presidente, Congresso e stato d’accusa','Nella scheda Governo, alla voce Mosse o Decisioni, due barre dicono quanti voti ha il Presidente per le leggi e quanti ne avrebbe contro in un voto di stato d’accusa: servono i due terzi. Il secondo numero cresce quando il gradimento crolla. All’opposizione puoi chiedere il voto con due punti di capitale; al governo puoi comprare tempo con opere nei collegi, che costano e fanno storcere il naso al ceto medio. Se il Presidente cade, in Brasile gli succede il vice, che di solito viene da un partito alleato; in Argentina il vice è del suo stesso partito. In Corea decide la Corte costituzionale, e poi si torna a votare.']]);
/* ---------- gli eventi comuni nei Paesi fuori dall'Unione o lontani dall'Europa: stesse scelte, parole giuste ---------- */
{const LONTANI=['US','CA','JP','AU','NZ','BR','KR','AR'],cc=()=>{const c=C[S.cid];return c&&c.cc||S.cid.slice(0,2)};
const FUORI=[[/Protesta ufficiale alla UE/g,'Protesta ufficiale'],[/Bruxelles media, i camion/g,'Un mediatore ci lavora, i camion'],[/agli altri Paesi UE/g,'ai Paesi vicini'],[/negli altri Paesi UE/g,'nei Paesi vicini'],[/gli altri Paesi UE/g,'i Paesi vicini'],[/con l’UE/g,'con gli altri Paesi colpiti'],[/Chiedi all’Europa/g,'Chiedi ai Paesi vicini']];
const LONTANO=[[/in tutta Europa/g,'in mezzo mondo'],[/ai confini d(ell’|’)Europa/g,'dall’altra parte del mondo'],[/Gli alleati europei/g,'Gli alleati'],[/auto e vino europei/g,'auto e vino'],[/il fronte europeo/g,'il fronte comune'],[/difesa comune europea/g,'difesa comune con gli alleati']];
const txt=s=>{if(typeof s!=='string'||!S||!S.cid)return s;if(S.intl?!S.intl.eu:typeof isEU==='function'&&!isEU())FUORI.forEach(([a,b])=>{s=s.replace(a,b)});if(LONTANI.includes(cc()))LONTANO.forEach(([a,b])=>{s=s.replace(a,b)});return s};
window.FUORIUE=txt;
const _ec=eventChoose;eventChoose=function(){const m=S.modal,r=_ec.apply(this,arguments);if(m&&m.res)m.res=txt(m.res);(S.nq||[]).forEach(x=>{if(x.d){x.d.c=txt(x.d.c);x.d.t=txt(x.d.t)}});const L=S.log&&S.log[0],Z=S.log&&S.log[S.log.length-1];[L,Z].forEach(x=>{if(x&&typeof x==='object')Object.keys(x).forEach(k=>{x[k]=txt(x[k])})});return r};
const _rm=renderModal;renderModal=function(){const h=_rm.apply(this,arguments);return S&&S.modal&&S.modal.kind==='event'?txt(h):h}}
})();
