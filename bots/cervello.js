/* scarto nel voto per il Presidente, in logaritmo: sopra zero si vince */
function scarto(){const d=S.direct;if(!d||!d.r1)return null;const o=d.r2&&d.r2[S.me]!=null?d.r2:d.r1,m=o[S.me];if(!m)return null;return +Math.log(m/Math.max(...Object.keys(o).filter(p=>p!==S.me).map(p=>o[p]))).toFixed(3)}
/* eseguito dentro il gioco (th.js): qui si vedono S, act, LAWS… */
/* stesso seme = stessa partita: anche l'orologio e il caso interno del gioco sono controllati */
{let ora=1767000000000;Date.now=()=>ora+=1000}
const R0=sd=>{RNG=()=>Math.random();let s=sd>>>0;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}};
const decode=s=>s.replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>');
/* pulsanti attivi di un pezzo di pagina */
const btns=h=>[...String(h||'').matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/g)].map(m=>{const at=m[1];if(/\sdisabled(\s|=|>|$)/.test(at))return null;const g=k=>{const x=new RegExp('data-'+k+'="([^"]*)"').exec(at);return x?decode(x[1]):undefined};const a=g('a');return a?{a,v:g('v'),t:m[2].replace(/<[^>]+>/g,' ').replace(/\s+/g,' ').trim()}:null}).filter(Boolean);
let X;const mine=()=>computeShares().nat[S.me]||0;
const clone=()=>JSON.stringify(S);
const pop=()=>{const P=POP();return P};
const val=l=>{const g=expandG(l.g||{}),P=pop();return GROUPS.reduce((a,x)=>a+(g[x.id]||0)*(P[x.id]||0),0)};
const cost=l=>(l.cost||0)-(l.rev||0);
const pmMe=()=>!!(S.gov&&S.gov.pm===S.me);
/* ragiona = competente, ma in campagna decide liste, stile, slogan e programma e sceglie la mossa che rende di più */
/* crescita = ragiona, ma al governo sceglie le leggi che fanno correre l'economia: serve a vedere se è una scorciatoia */
const cre=JOB.st==='crescita',ecoV=l=>{let i=0;try{i=window.IMP174(l)}catch(e){}const x=l.x||{};return (x.gpot||0)*8-(x.ustar||0)*2+i*.5},rag=JOB.st==='ragiona'||cre,st=rag?'competente':JOB.st,smart=st==='competente'||st==='opportunista';
/* valore della situazione: voti, più un po' di unità interna e tenuta della maggioranza */
const score=()=>{if(S.screen==='over')return -9;const low=pmMe()?Math.min(60,...govPartners().filter(p=>p!==S.me).map(p=>S.gov.psat[p]??60)):60;return mine()+S.unity*.0004+Math.min(0,(low-32))*.001+(pmMe()?approval()*.0003:0)};
const tryAct=(b)=>{const keep=clone(),rnd=Math.random;let sc=0;try{for(let k=1;k<=2;k++){R0(k*999331);act(b.a,b.v);sc+=score()/2;S=JSON.parse(keep)}}catch(e){sc=-5}S=JSON.parse(keep);Math.random=rnd;return sc};
const NAV=new Set(['close','tab','stab','mode','rhythm','help','opts','home','newgame','lopen','clopen','guide','goto','sty','noop','share','replay','resign']);
const sig=()=>S.modal?S.modal.kind+'|'+JSON.stringify(S.modal).length+'|'+JSON.stringify(S.modal):'';
function windows(){let g=0;const seen={};
 while(S.modal&&g++<60&&S.screen!=='over'){const m=S.modal,k=m.kind;let h='';try{h=renderModal()}catch(e){X.err.push('finestra '+k+': '+e.message)}if(window.ERR136){X.err.push('voto136 '+window.ERR136.slice(0,600)+' ## '+S.cid+' t'+S.t+' '+JSON.stringify({src:m.src,id:m.id,nt:m.nt,p:m.p,by:m.by})+' '+JSON.stringify(S.seats));window.ERR136=null}if(S.modal!==m)continue;/* finestra superata dai fatti: il gioco l'ha già chiusa */
  let B=btns(h).filter(b=>!NAV.has(b.a));if(m.kind==='sfida'&&!m.res)X.sfide++;if(m.kind==='segm'&&m.k!=='res')X.sfide++;
  if(m.kind==='event'&&m.res==null&&B.length>1)B=B.filter(b=>b.a!=='mclose');
  const s0=sig();const key=b=>s0+b.a+b.v;let P=B.filter(b=>(seen[key(b)]||0)<1);
  if(k==='manovra'&&TR()!=='vecchio'&&m.dem){trattaMan(m);P=B.filter(b=>b.a==='bvote');P=P.length?[P[P.length-1].t.includes('non passa')||S.cap<3?P[0]:P[P.length-1]]:B.filter(b=>b.a==='mclose')}
  else if(k==='manovra'){const d=B.find(b=>b.a==='bdem'&&/:1$/.test(b.v||'')&&!seen['d'+b.v]);if(d&&st!=='impopolare'){seen['d'+d.v]=1;P=[d]}else{const v=B.filter(b=>b.a==='bvote');P=v.length?[v[v.length-1].t.includes('non passa')||S.cap<3?v[0]:v[v.length-1]]:B.filter(b=>b.a==='mclose')}}
  if(k==='squad'){const c=B.filter(b=>/conferma|giur|procedi|forma/i.test(b.t));if(c.length)P=c}
  if(k==='sfida'&&!m.res){const w=st==='impopolare'||st==='ripetitivo'?'cong':'vice';P=B.filter(b=>(b.v||'')===w).concat(P)}
  if(k==='conto')X.conti=(X.conti||0)+1;if(k==='msg'&&m.t==='Impegno mancato')X.rotti=(X.rotti||0)+1;
  if(k==='conto'&&smart){/* dopo un impegno mancato sceglie il più prudente */const o=(S.contoFail||0)>0?['ric','cre','gov']:['cre','gov','ric'];const w=o.map(v=>B.find(b=>b.v===v)).find(Boolean);if(w)P=[w]}
  if(k==='confirmRetire'||k==='confirmSnap')P=B.filter(b=>b.a==='mclose');
  P=P.filter(b=>!/^lascia |:lascia |resign$|retire/.test((b.v||'')+' '+b.a)||P.length===1);
  if(k==='arc123'&&m.res==null)X.arc=(X.arc||0)+1;if(k==='ult122'&&!m.res)X.ult=(X.ult||0)+1;if(k==='resa122'&&!m.res)X.resa=(X.resa||0)+1;
  if((k==='ult122'||k==='resa122')&&smart&&!m.res){const w=['ult:rimpasto','ult:passo','resa:svolta','resa:cong'].map(v=>P.find(b=>b.v===v)).find(Boolean);if(w)P=[w]}
  if(k==='pers124'&&m.res==null)X.pers=(X.pers||0)+1;
  /* voto del gruppo: chi sa giocare segue la linea, salvo quando un no fa cadere un testo del governo altrui; gli altri a volte sbagliano */
  if(k==='voto136'){X.voti=(X.voti||0)+1;X.vsrc=X.vsrc||{};X.vsrc[m.src]=(X.vsrc[m.src]||0)+1;const n=B.find(b=>b.a==='voto136'&&b.v===m.nt);P=['y','a','n'].map(v=>({a:'voto136',v,t:''}));if(n&&(st==='competente'||Math.random()<.7))P=[n]}
  if(k==='pm137'||k==='rot137'){X.premier=(X.premier||0)+1;const pb=B.filter(b=>b.a==='pm137');const w=k==='rot137'?'rispetta':'io';const n=pb.find(b=>b.v===w);P=n&&(st==='competente'||st==='opportunista'||Math.random()<.7)?[n]:pb.length?pb:P}
  if(k==='att144'&&m.res==null)X.att=(X.att||0)+1;if(k==='sf144'&&m.res==null)X.sf=(X.sf||0)+1;
  if(k==='colpo126'&&m.res==null)X.colpi=(X.colpi||0)+1;if(k==='scena129'&&m.res==null)X.scene=(X.scene||0)+1;if(k==='voce127'&&m.res==null&&!m.out&&!m.gia){m.gia=1;X.voci=(X.voci||0)+1}if(k==='exp127'&&m.res==null)X.scop=(X.scop||0)+1;
  if(k==='voce127'&&m.res==null&&!m.out&&smart){/* verifica se può, poi dice la verità */const v=S.inf127.v,w=!v.kn&&(S.camp?S.camp.act:S.cap)>1?'ver':v.kn?(v.tr?'amm':'den'):(v.h?'amm':'den'),b=B.find(b=>b.v===w);if(b)P=[b]}
  if(k==='dopo125'&&!m.res){if(X.y1==null)X.y1=(S.t-X.t0)/4;/* a rotazione: minoranza, nuovo partito, successore */const w=m.st==='new'?['fonda']:JOB.inizio&&!X.ini?[JOB.inizio]:[['min','new','succ'],['new','succ','min'],['succ','min','new']][((JOB.k||0)+(S.stats.lost125||0))%3];const c=w.map(v=>B.find(b=>b.v===v)).find(Boolean);if(c){P=[c];if(m.st!=='new')X.ini=1;if(m.st!=='new')X.dopo[c.v]=(X.dopo[c.v]||0)+1}}
  if(!P.length){X.unans++;X.unk.push(k+(k==='msg'?' «'+String(m.t).slice(0,50)+'»':'')+(m.k?':'+m.k:'')+(m.st?':'+m.st:'')+(m.id?':'+m.id:'')+' '+B.map(b=>b.a+'='+b.v).join(',').slice(0,60));popModal();continue}
  let b;if(P.length===1||k==='manovra'||k==='sfida')b=P[0];
  else if(smart&&P.length<=6&&['event','story','arc123','colpo126','att144','sf144','scena129','conflitto','inchiesta','mozione','comunali','mid','council','crisis','tv','debate','hotpass','cons'].includes(k)){let best=-99;P.forEach(q=>{const v=tryAct(q);if(v>best){best=v;b=q}})}
  else b=P[Math.floor(Math.random()*P.length)];
  if(!b)b=P[0];
  if((m.id==='pr208'||m.id==='pr208_o')&&JOB.prot!=null&&m.res==null){const q=B[Math.min(JOB.prot,B.length-1)];if(q)b=q}
  if(m.id==='pr208'||m.id==='pr208_o'){if(m.res==null)conta(m.id+':'+b.t.replace(/[:(].*/,'').slice(0,28))}
  seen[key(b)]=(seen[key(b)]||0)+1;X.win++;try{act(b.a,b.v)}catch(e){X.err.push(k+' '+b.a+': '+e.message);popModal()}
 }
 if(S.modal&&S.screen!=='over'){X.unans++;X.unk.push('ciclo '+S.modal.kind);popModal()}}
const avail=()=>LAWS.filter(l=>lawAvail(l)&&!l.ct&&!l.br&&!S.passed.includes(l.id)&&!S.blocked[l.id]&&l.g&&!(S.pipe||[]).some(x=>x.id===l.id||(x.l0&&x.l0.id===l.id)));
const passes=l=>{try{return voteLaw(l,S.me).pass}catch(e){return false}};
function law(filter,sort){if(S.cap<1||(S.pipe||[]).length>=3)return false;const c=avail().filter(filter).sort(sort).slice(0,12).find(passes);if(!c)return false;S.cap--;try{pipeEnter(draftOf(c.id))}catch(e){X.err.push('legge '+c.id+': '+e.message)}windows();return true}
/* come si tratta in commissione e sulla manovra. JOB.com: vecchio = come prima della 186, tratta = emendamento per emendamento, si, no, caso */
const TR=()=>typeof COMM204==='undefined'?'vecchio':JOB.com||'vecchio',conta=(k,n)=>{X.tr=X.tr||{};X.tr[k]=(X.tr[k]||0)+(n==null?1:n)};
/* quanto vale un testo per chi governa: passa? piace? costa? */
const vale=l=>{let y=-20;try{const v=voteLaw(l,null,{prev:true});y=(v.pass?20:0)+clamp((v.ch[0].yes-v.ch[0].no)/CO().seats*40,-12,6)}catch(e){}return y+val(l)*3-cost(l)*(E().def>3?14:7)+(l.x&&l.x.gpot||0)*12};
function tratta204(it){if(it.bot)return;it.bot=1;const T=TR();conta('leggi');if(T==='no'){it.ams.forEach((a,i)=>{act('em204',it.id+':'+i+':no');conta('no')});return}
 if(T==='si'||T==='caso'){it.ams.forEach((a,i)=>{const o=T==='si'?'si':['si','no','odg'][Math.floor(Math.random()*3)];act('em204',it.id+':'+i+':'+o);conta(o)});return}
 it.acc={};let u=vale(pipeLaw(it));const u0=u;it.ams.forEach((a,i)=>{const k={...it.acc};act('em204',it.id+':'+i+':si');const w=vale(pipeLaw(it)),p=a.cor?(S.unity<62?4:2):a.rossa?4:a.op?(S.unity<65?-3:-1.2):(S.gov.psat[a.p]??60)<50?2.5:1;if(w+p>u){u=w;conta('si')}else{it.acc=k;if(a.cor||!a.op){act('em204',it.id+':'+i+':odg');conta('odg')}else{act('em204',it.id+':'+i+':no');conta('no')}}});conta('guadagno',u-u0)}
function trattaMan(m){if(m.bot)return;m.bot=1;const T=TR();conta('manovre');m.dem.forEach((x,i)=>{let o;if(T==='no')o='0';else if(T==='si')o='1';else if(T==='caso')o=['1','0','odg'][Math.floor(Math.random()*3)];else{const v=()=>{const b=budgetPreview(budgetWithDem(m));return -(E().def>2.5?b.defChange*9:b.defChange*4)};const a=v();act('bdem',i+':1');const g=MAN206.gru(MAN206.righe(x)),P=pop(),u=v()-a+GROUPS.reduce((q,z)=>q+(g[z.id]||0)*(P[z.id]||0),0)*3+(x.cor?(S.unity<62?1.2:.5):x.rossa?1.5:x.op?(S.unity<65?-1.5:-.6):.4);o=u>0?'1':x.op?'0':'odg'}act('bdem',i+':'+o);conta(o==='1'?'msi':o==='0'?'mno':'modg')})}
/* dall'opposizione: un emendamento ai testi degli altri, se ha buone probabilità */
function emenda(){if(TR()==='vecchio'||TR()==='no'||S.cap<1)return;const min=TR()==='tratta'?.45:0;
 for(const it of (S.apipe||[])){if(it.pm!==S.gov.pm||(it.done&&it.done.amend))continue;let L=[];try{L=COMM204.mie(it)}catch(e){X.err.push('mie '+e.message)}let b=-1;L.forEach((x,i)=>{if(x.p>=min&&(b<0||x.p>L[b].p))b=i});if(b>=0){act('ae204',it.id+':'+b);conta('miei');if((it.mio204||[]).some(x=>x.ok))conta('mieiok');return}}
 const m=S.man206;if(m&&!m.ok&&m.t===S.t&&!m.n){const L=MAN206.mie(m);let b=-1;L.forEach((x,i)=>{if(x.p>=min&&(b<0||x.p>L[b].p))b=i});if(b>=0){act('ma206',''+b);conta('mman');if(m.mio.some(x=>x.ok))conta('mmanok')}}}
/* pulsante della commissione: sceglie sempre, come farebbe una persona */
function pipeline(){if(TR()!=='vecchio')(S.pipe||[]).filter(i=>i.stage==='comm'&&i.ams&&i.ams.length).forEach(tratta204);(S.pipe||[]).filter(i=>i.stage==='comm'&&i.ready).forEach(()=>{let g=0;while(g++<8){const it=(S.pipe||[]).find(i=>i.stage==='comm'&&i.ready);if(!it)return;let h='';try{h=typeof pipeCard==='function'?pipeCard(it):lawsTab()}catch(e){return}
  const B=btns(h).filter(b=>/^(it|pipe|pp|iter)/.test(b.a)&&!NAV.has(b.a));const am=(TR()==='vecchio'&&B.find(b=>/accetta|accogli/i.test(b.t)))||B.find(b=>/aula/i.test(b.t));if(!am)return;const s=JSON.stringify(S.pipe);act(am.a,am.v);windows();if(JSON.stringify(S.pipe)===s)return}})}
function budget(){if(QT4(S.t)!==3||S.budgetT===S.t||S.budgetTry===S.t||S.cap<1||!pmMe())return;S.tab='bil';const d={...S.budget};
 if(st==='spendaccione')['san','wel','pen','ist'].forEach(k=>{if(k in d)d[k]=clamp(d[k]+.4,-2,2)});
 if(st==='impopolare')['san','wel','pen','ist'].forEach(k=>{if(k in d)d[k]=clamp(d[k]-.4,-2,2)});
 if(smart&&E().def>3.2){const ex=Math.min(.6,(E().def-3)/3);['dif','inf'].forEach(k=>{if(k in d)d[k]=clamp(d[k]-ex/2,-2,2)})}
 S.ui.bdraft=d;const h=budgetTab();const b=btns(h).find(x=>/manovra|parlamento|aula|presenta|voti/i.test(x.t)&&/^b|man/.test(x.a));if(!b){X.err.push('bilancio: nessun pulsante');return}
 act(b.a,b.v);windows()}
/* l'opportunista prova tutte le mosse una volta a trimestre, poi ricontrolla solo le migliori */
function best(tabs){const s0=score();let M=moves(tabs);const key=m=>m.a+m.v;if(X.rk&&X.rk.t===S.t&&X.rk.s===S.screen)M=M.filter(m=>X.rk.k.includes(key(m)));
 const R=M.map(m=>({m,v:tryAct(m)-s0})).sort((a,b)=>b.v-a.v);if(!X.rk||X.rk.t!==S.t||X.rk.s!==S.screen)X.rk={t:S.t,s:S.screen,k:R.slice(0,6).map(x=>key(x.m))};
 return R[0]&&R[0].v>.0006?R[0].m:null}
/* tutte le mosse da una schermata: pulsanti con un costo «· n» */
const moves=tabs=>tabs.flatMap(t=>{const k=S.tab;S.tab=t;let h='';try{h=S.screen==='gov'?renderGov():renderAI()}catch(e){X.err.push('scheda '+t+': '+e.message)}S.tab=k;return btns(h).filter(b=>/· \d/.test(b.t)&&!NAV.has(b.a)&&!/retire|resign|snap|secess|golpe|coup|fg:|uscita/i.test(b.a+b.v+b.t))});
/* chi gioca bene legge gli indizi e parla con chi trama */
function people(){if(!smart||S.cap<2)return;const p=(S.ppl||[]).filter(p=>p.plot>=40).sort((a,b)=>b.plot-a.plot)[0];if(!p||X.pt===S.t)return;X.pt=S.t;act('per124','apri:'+p.n);if(S.modal&&S.modal.kind==='parla124'){act('per124',p.plot>=60?'str':'asc');act('mclose')}windows()}
/* chi gioca bene risponde ai piani più avanzati */
function plans(){if(!smart||S.cap<2||X.pl===S.t)return;const x=(S.plans||[]).filter(x=>x.cl>0&&x.pr>=45).sort((a,b)=>b.pr-a.pr)[0];if(!x)return;X.pl=S.t;act('pi126','apri:'+x.p);if(S.modal&&S.modal.kind==='piano126'){act('pi126',x.cl>=2||x.kn?'c':'s');windows()}}
/* SPORCO=1: una notizia inventata quasi ogni trimestre e i profili falsi accesi */
function dirty(){if(!JOB.sporco||X.di===S.t||S.cap<2)return;X.di=S.t;S.modal=null;if(!INF127.I().net)act('in127','c:net');if(Math.random()<.7){act('in127','c:att');if(S.modal&&S.modal.kind==='att127'){const b=/data-v="(t:[A-Za-z0-9_]+)"/.exec(renderModal());if(b){act('in127',b[1]);act('in127','a:fal')}}}windows()}
function tratta(){if(!JOB.tratta||X.tr===S.t||S.cap<2)return;X.tr=S.t;S.tab='rap';const R=PIDS().filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&(S.seats[p]||0)>0),pm=S.gov&&S.gov.pm===S.me,W=p=>willing(p,S.me);let v=null;
 if(JOB.tratta==='compra'){const p=R.filter(p=>(S.seats[p]||0)>=3).sort((a,b)=>W(b)-W(a))[0];if(p)v='corr:'+p}
 else if(pm){const part=govPartners().filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np),n=[S.me,...part].reduce((s,p)=>s+(S.seats[p]||0),0),out=R.filter(p=>!part.includes(p)).sort((a,b)=>W(b)-W(a)),lo=part.slice().sort((a,b)=>(S.gov.psat[a]??50)-(S.gov.psat[b]??50))[0];v=n<majority()+5&&out[0]&&W(out[0])>=50?'sup:'+out[0]:lo?'meet:'+lo:out[0]?'vscambio:'+out[0]:null}
 else{const p=R.slice().sort((a,b)=>W(b)-W(a))[0],o=R.filter(p=>p!==(S.gov&&S.gov.pm)&&!(S.deals||[]).some(d=>d.p===p&&d.type==='opp')).sort((a,b)=>W(b)-W(a))[0];v=o&&Q()%2===0?'oppact:'+o:p?'meet:'+p:null}
 if(v){const c=S.cap;act('neg',v);X.tn=(X.tn||0)+(S.cap!==c?1:0);windows()}}
function rival(){people();plans();dirty();tratta();if(S.rival&&X.rt!==S.t){X.rt=S.t;X.rq=(X.rq||0)+1;X.rs=(X.rs||0)+S.rival.str;if(S.rival.str>=40)X.r40=(X.r40||0)+1}if(S.rival&&S.rival.str>(smart&&window.RIV130?36:45)&&S.cap>=1&&st!=='impopolare'&&st!=='inerte'){try{if(smart&&window.RIV130&&RIV130.can()&&congP()>=.84){act('cong130','apri');act('cong130','si');X.cong=(X.cong||0)+1}else if(!window.RIV130||RIV130.gain('coinv')>=4||S.unity<55)act('rival','coinv');else act('rival','isola')}catch(e){rivalAct('coinv')}windows()}}
const Q=()=>(S.wk||0);
/* rivendica le riforme riuscite, se le probabilità sono buone */
function vanta(){if(typeof RIF207==='undefined'||TR()==='vecchio'||!smart||S.cap<2||S.t-(S.riv207??-9999)<2)return;const L=Object.entries(S.rif207||{}).filter(([,x])=>x.pm===S.me&&!x.f&&!x.riv&&S.t-x.t>=4).map(([id,x])=>[id,RIF207.prob(x)]).sort((a,b)=>b[1]-a[1])[0];if(L&&L[1]>=.6){act('rv207',L[0]);conta('rivendica');if(/^Ha/.test(S.rif207[L[0]].msg||''))conta('rivendicaok')}}
/* le mosse di governo senza Parlamento. Chi sa giocare risponde sempre alle emergenze; JOB.mosse: 'si' = con il capitale che avanza, 'molte' = prima delle leggi, tre ogni trimestre */
function firme(){const D=window.GOV222;if(!D||!S.gov||S.gov.pm!==S.me||CO().city)return;const d=D.G();if(smart&&S.cap>=1){if(d.cal){D.firma('cal',E().def>4?1:0);conta('emergenze')}if(d.off&&S.cap>=1){D.firma('off',1);conta('vendite')}}
 if(!JOB.mosse)return;let g=0;while(S.cap>=1&&D.rest()>0&&g++<3){let b=null,bv=.6;D.D.forEach(x=>{if(!D.qui(x)||(d.cd[x.id]||-1e9)>Math.floor(S.t))return;x.o.forEach((o,i)=>{const v=Object.entries(o.f.g).reduce((a,[k,z])=>a+z,0)*D.resa(x)-(o.f.c||0)*(E().def>3?25:8)+(o.f.r||0)*(E().def>3?15:4)-D.rischio(o.f,x.m)*3+(o.f.uni||0)*.1;if(v>bv){bv=v;b=[x.id,i]}})});if(!b)break;if(!D.fai(b[0],b[1]))break;conta('mosse');windows()}}
function govern(){if(JOB.mosse==='molte')firme();govern0();firme()}
function govern0(){pipeline();budget();if(st==='inerte')return;vanta();
 if(st==='duro'){/* riforme dure: cerca i risparmi anche se fanno protestare */if(Q()%2===0)law(l=>{try{return PROT208.adatta(l)&&!!PROT208.dura(draftOf(l.id))}catch(e){return val(l)<0}},(a,b)=>cost(a)-cost(b));return}
 if(st==='ripetitivo'){if(Q()===0||Q()===6)act('gact','media');windows();return}
 const low=Math.min(100,...govPartners().filter(p=>p!==S.me).map(p=>S.gov.psat[p]??60));
 if(low<45&&S.cap>=1&&!X.summit[S.t]){X.summit[S.t]=1;act('gact','summit');windows()}
 if(st!=='impopolare')rival();if(QT4(S.t)===3&&S.budgetT!==S.t&&S.cap<=1)return;
 if(st==='novizio'){/* chi gioca senza leggere i numeri: due leggi a caso ogni trimestre, tra quelle che piacciono almeno a qualcuno */for(let i=0;i<2;i++)if(S.cap>=1)law(l=>true,()=>Math.random()-.5);return}
 if(st==='spendaccione'){law(l=>val(l)>0&&cost(l)>.1,(a,b)=>val(b)-val(a));return}
 if(st==='impopolare'){law(l=>val(l)<0,(a,b)=>val(a)-val(b));return}
 if(st==='competente'){if(Q()%3===0)law(l=>val(l)>0&&cost(l)<=.15&&(S.unity>60||S.unity+partyCost(l)*3>40)&&(!cre||ecoV(l)>.1),(a,b)=>cre?ecoV(b)-ecoV(a):val(b)-val(a));if(Q()%4===2&&S.cap>=2){const k=['media','tavolo'][Math.floor(Q()/4)%2];act('gact',k);windows()}return}
 if(st==='opportunista'){if(Q()%2)return;let g=0;while(S.cap>=1&&g++<3){if(Q()%2===0&&law(l=>val(l)>0,(a,b)=>val(b)-val(a)))continue;const b=best([window.GOV222?'dec':'pan','pan','med','est']);if(!b)break;act(b.a,b.v);windows()}}}
function minority(){const k=['giro','critica','patto','aula','leale'],a=S.min125,falling=(computeShares().nat[a.p]||0)<a.v0-.004;const L=smart?[...(falling?['critica']:[]),...(a.deb<1?['patto']:[]),'giro','leale']:[0,1].map(()=>k[Math.floor(Math.random()*5)]);L.slice(0,2).forEach(x=>act('d125','mv:'+x));windows();act('d125','avanti');X.minq=(X.minq||0)+1;windows()}
function oppose(){if(st==='inerte'||!S.gov)return;if(st==='ripetitivo'){if(Q()===0||Q()===6){act('oact','attack');windows()}return}
 if(st==='impopolare'){if(S.cap>=2){const o=['oact','nocon'];act(...o);windows()}return}
 emenda();rival();if(S.cap<1)return;
 if(st==='opportunista'){if(Q()%2)return;let g=0;while(S.cap>=1&&g++<3){const b=best(['pan','med']);if(!b)break;act(b.a,b.v);windows()}return}
 if(Q()%3===0){const M=moves(['pan']).filter(b=>/^oact|^miss|^opp/.test(b.a)&&!/nocon|sfid/i.test(b.v+b.t));if(M.length){const b=M[Math.floor(Math.random()*M.length)];act(b.a,b.v);windows();if(S.ui&&S.ui.pick)S.ui.pick=null}}}
/* chi gioca a caso: preme pulsanti a caso, senza guardare a che cosa servono */
function casoCamp(c){const regs=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r)),any=L=>L[Math.floor(Math.random()*L.length)],riv=PIDS().filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed);let g=0;while(S.camp&&S.screen==='campaign'&&c.act>0&&g++<8){const k=Math.floor(Math.random()*5);try{k===0?campAction('rally',[any(regs).id,false]):k===1?campAction('theme',Math.floor(Math.random()*3)):k===2?campAction('attack',any(riv)):k===3?campAction2('door',any(regs).id):campAction('spot',any(GROUPS).id)}catch(e){}windows()}}
/* prova una mossa su una copia della partita e dice quanti voti sposta */
const rende=(f,j)=>{const js=j||clone(),rnd=Math.random;let v=-9;try{R0(77);f();v=mine()}catch(e){}S=JSON.parse(js);Math.random=rnd;return v};
const meglio=L=>{let b=null,bv=-9;const j=clone();L.forEach(x=>{const v=rende(x,j);if(v>bv){bv=v;b=x}});return {f:b,v:bv}};
const mineOf=p=>computeShares().nat[p]||0;
function ragCamp(c){if(!c.rag){c.rag=1;for(const G of [['con','rin','fed'].map(k=>()=>act('lists',k)),['pos','agg','ter','med','dig'].map(k=>()=>act('camp2','style:'+k)),[0,1,2,3,4,5].map(k=>()=>act('cmslog',String(k)))]){meglio(G).f();windows()}
  const L=progCands().map(x=>typeof x==='string'?x:x.id||x.key).filter(Boolean).sort(()=>Math.random()-.5).slice(0,10),v=L.map(k=>[k,rende(()=>commitProgram([k]))]).sort((a,b)=>b[1]-a[1]).slice(0,5).map(x=>x[0]);if(v.length)try{commitProgram(v)}catch(e){X.err.push('programma '+e.message)}windows()}
 if(window.SC155){act('mio155');windows()}
 /* una volta a settimana confronta le mosse e poi gioca le migliori */
 const regs=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r)).sort((a,b)=>b.seats-a.seats),cr=closeRegs().slice(0,3).map(x=>x.r.id),R=[...new Set([...cr,regs[c.week%regs.length].id,regs[0].id])].slice(0,4),riv=PIDS().filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed).sort((x,y)=>mineOf(y)-mineOf(x))[0],j=clone();
 const M=[...R.map(r=>()=>campAction('rally',[r,S.camp.funds>=3])),()=>campAction2('door',R[0]),()=>campAction('theme',c.week%3),()=>campAction('attack',riv)].map(f=>[f,rende(f,j)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
 let g=0;while(S.camp&&S.screen==='campaign'&&S.camp.act>0&&g<M.length){M[g++]();windows()}
 if(S.camp&&S.camp.funds>=2){const b=meglio([0,1,2].map(i=>GROUPS[(i*3+c.week)%GROUPS.length]).map(x=>()=>campAction('spot',x.id)));if(b.f)b.f();windows()}}
function campaign(){const c=S.camp;if(!c)return;if(X.c0==null)X.c0=mine();if(st==='inerte')return;if(st==='caso')return casoCamp(c);if(rag)return ragCamp(c);let g=0;
 if(smart&&c.act>1&&X.cw!==S.t+'/'+c.week){X.cw=S.t+'/'+c.week;const x=(S.plans||[]).filter(x=>x.cl>0&&x.pr>=40).sort((a,b)=>b.pr-a.pr)[0];if(x){act('pi126','apri:'+x.p);if(S.modal&&S.modal.kind==='piano126'){act('pi126',x.cl>=2||x.kn?'c':'s')}windows()}}
 const regs=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r));
 while(S.camp&&S.screen==='campaign'&&c.act>0&&g++<8){const a=c.act;let r=regs[0].id;
  if(st==='ripetitivo'||st==='impopolare')r=regs[0].id;
  else if(st==='opportunista'){let best=-9;regs.slice(0,12).forEach(q=>{const k=clone();campAction('rally',[q.id,c.funds>=3]);const v=mine();S=JSON.parse(k);if(v>best){best=v;r=q.id}});S.camp.act=S.camp.act}
  else{const cr=closeRegs()[g%3];r=cr?cr.r.id:regs[g%regs.length].id}
  campAction('rally',[r,S.camp.funds>=3]);windows();if(!S.camp||S.camp.act===a)break}
 if(S.camp&&S.camp.funds>=2&&smart){try{campAction('spot',GROUPS[(S.camp.week||0)%GROUPS.length].id)}catch(e){}windows()}}
function formation(){const F=S.form;if(!F){return}
 /* chi e' invitato prova prima a chiedere la guida, come farebbe una persona; se va male entra lo stesso */
 if(F.invite){X.inv=(X.inv||0)+1;if(!F.invite.tec&&!F.b137&&(st!=='caso'||Math.random()<.5)){act('pm137','inv:me');if(!S.form||!S.form.invite||S.screen!=='formation'){X.lead=(X.lead||0)+1;return}}act('invite',st==='caso'&&Math.random()<.5?'0':'1');return}
 if((F.order&&F.order[F.i]!==S.me)){nextFormateur();return}
 if(F.tries>=2){act('giveup');return}
 const maj=majority();let have=S.seats[S.me]||0;const c=PIDS().filter(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed&&S.seats[p]>0&&!vetoed(p,S.me)).map(p=>({p,w:formW(p).w})).filter(x=>x.w>=46).sort((a,b)=>b.w-a.w);F.roles={};if(st==='caso'){/* propone un governo a partiti scelti a caso, senza guardare numeri e rapporti */PIDS().filter(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed&&S.seats[p]>0&&Math.random()<.4).forEach(p=>F.roles[p]='cab');c.length=0}
 for(const x of c){if(have>=maj)break;const bad=Object.keys(F.roles).some(q=>vetoed(q,x.p));if(bad)continue;F.roles[x.p]='cab';have+=S.seats[x.p]}
 const t=F.tries;act('propose');windows();if(S.screen==='formation'&&S.form===F&&F.tries===t)act('giveup')}
const out=[];
JOB.cs.forEach(cid=>{for(let k=(JOB.da||0)+1;k<=(JOB.da||0)+JOB.seeds;k++){JOB.k=k;R0(k*7919+cid.charCodeAt(0)*31+cid.charCodeAt(1)*7);
 if(JOB.st==='caso')R0(k*104729+cid.charCodeAt(0)*17+cid.charCodeAt(1)*3);const ps=C[cid].parties.filter(p=>!p.np&&!p.fixed);const og=C[cid].gov,fuori=ps.filter(p=>p.id!==og.pm&&!og.cab.includes(p.id)&&!(og.sup||[]).includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0];const pid=JOB.pid||(JOB.sz==='grande'?(ps.some(p=>p.id===og.pm)?og.pm:[...ps].sort((a,b)=>b.tgt-a.tgt)[0].id):JOB.sz==='opposizione'&&fuori?fuori.id:(ps.filter(p=>p.tgt>=4&&p.tgt<9&&p.id!==C[cid].gov.pm)[0]||ps[ps.length-1]).id);
 X={dopo:{},sfide:0,err:[],unk:[],unans:0,win:0,summit:{},c0:null};const el=[];let fell=false,aS=0,aN=0,amin=100,amax=0,t0,sh0;
 try{SETUP.cid=cid;SETUP.pid=pid;SETUP.saga=JOB.saga||null;SETUP.mode=JOB.modo||'now';SETUP.diff=JOB.diff;if(JOB.anno!=null){act('saga171',JOB.saga);act('anno171',String(JOB.anno));SETUP.pid=pid;SETUP.mode=JOB.modo||'camp';SETUP.diff=JOB.diff}act('start');S.diff=JOB.diff;if(JOB.stato){S=JSON.parse(global.STATO(JOB.stato));S.diff=JOB.diff;S.modal=null;if(S.saga)SAGA171.scena();if(global.DOPO)global.DOPO()}S.wkmode=JOB.ritmo;S.wk=0;S.ui.tut=null;S.ui.intro101=0;t0=S.t;X.t0=t0;if(JOB.inizio)loseLead('Prova.',{k:'cong'});if(JOB.inizio==='new')windows();sh0=mine();
  let g=0,last=null;while(g++<9000&&S.screen!=='over'){
   windows();if(S.screen==='over')break;if(S.min125){minority();continue}
   if(S.screen==='gov'||S.screen==='ai'){if(last&&last.pm==null){last.pm=pmMe();last.in=govRole(S.me)>0;last.s=S.seats[S.me]||0;last.g=S.gov.pm+'+'+S.gov.cab.join('+')+'/'+(S.gov.sup||[]).join('+');last.ss={...S.seats};if(el.length>=JOB.leg)break}
    if(pmMe()){const a=approval();aS+=a;aN++;amin=Math.min(amin,a);amax=Math.max(amax,a);govern()}else{if(aN&&!el.length)fell=true;X.qo=(X.qo||0)+1;oppose()}
    windows();if(S.screen==='gov'||S.screen==='ai')act('endq')}
   else if(S.screen==='campaign'){if(JOB.foto&&S.camp&&X.fotoT!==S.elecT){X.fotoT=S.elecT;(global.FOTO=global.FOTO||[]).push(JSON.stringify(S))}campaign();windows();if(S.screen==='campaign')endWeek()}
   else if(S.screen==='results'){if(!last||last.t!==S.t){last={t:S.t,d:scarto(),v:S.lastRes.nat[S.me]||0,c0:X.c0||0,pm:null,me:S.me+(S.stats&&S.stats.lost125?'/persi'+S.stats.lost125:'')};el.push(last);X.c0=null}else if(S.lastRes&&S.lastRes!==last.r)last.v=S.lastRes.nat[S.me]||0;last.r=S.lastRes;if(window.DISP152&&DISP152.can())act('disp152',st==='caso'?['si','att','no'][Math.floor(Math.random()*3)]:'si');startFormation()}
   else if(S.screen==='formation'){formation()}
   else{X.err.push('schermata '+S.screen);break}
  }}catch(e){X.err.push('partita: '+e.message+' '+String(e.stack).split('\n')[1])}
 out.push({cid,sh0,el:el.map(e=>({me:e.me,d:e.d,v:e.v,c0:e.c0,pm:e.pm,in:e.in,s:e.s,g:e.g,ss:e.ss})),pid,inv:X.inv||0,lead:X.lead||0,over:S.screen==='over'?S.over.why:null,yrs:(S.t-t0)/4,app:aN?aS/aN:0,amin:aN?amin:0,amax,fell,sfide:X.sfide,conti:X.conti||0,rotti:X.rotti||0,arc:X.arc||0,pers:X.pers||0,voti:X.voti||0,tn:X.tn||0,vsrc:X.vsrc||{},premier:X.premier||0,att:X.att||0,sf:X.sf||0,colpi:X.colpi||0,sven:(S&&S.planF)||0,voci:X.voci||0,rq:X.rq||0,rs:X.rs||0,r40:X.r40||0,scene:X.scene||0,scop:X.scop||0,lost:(S.stats&&S.stats.lost125)||0,back:(S.stats&&S.stats.back)||0,founded:(S.stats&&S.stats.founded)||0,y1:X.y1,dopo:X.dopo,score:(()=>{try{return careerScore()}catch(e){return 0}})(),ult:X.ult||0,resa:X.resa||0,laws:S.stats.laws,saga:S.saga?{st:S.saga.st,cap:S.cid,g:S.saga.g,me:S.P[S.me]&&S.P[S.me].name}:null,qpm:S.stats.qPM,unans:X.unans,unk:X.unk,tr:X.tr||{},win:X.win,err:X.err.slice(0,5)})}});
SEND(out);
