/* ===== v135: personalità che contano e carta d'identità del partito ===== */
(function(){
const E_=s=>esc(s),real=p=>!!(S&&S.P&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&p!=='TEC');
const FIN={isc:['Iscritti e militanti','unità +0,4 a trimestre; i fondi di campagna dipendono dal radicamento'],don:['Grandi donatori','fondi di campagna +50% e 1 mln € in più ogni settimana di campagna, ma perdi lavoratori e precari e sei più esposto alle inchieste'],pub:['Contributi pubblici','nessun vantaggio e nessun debito con qualcuno']};
const GUI={lea:['Un leader solo al comando','campagne più efficaci (+6%), ma se i sondaggi calano il partito si divide e lo sfidante cresce di più'],col:['Direzione collegiale','unità +0,5 a trimestre, campagne un po’ meno incisive (−3%)'],dem:['Primarie e voto della base','credibilità +0,5 a trimestre e sfidante più debole, ma gli altri partiti trattano meno volentieri']};
/* ---------- com'è fatto ogni partito all'inizio: famiglia politica, peso e leader ---------- */
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h/9973};
const segR=p=>{if(p!==S.me||!S.seg||!S.seg.on||!S.seg.lq)return null;const v=Object.values(S.seg.lq);return v.length?clamp(v.reduce((a,b)=>a+b,0)/v.length,0,100):null};
function org(p){S.org=S.org||{};if(S.org[p]){const q=segR(p);if(q!=null)S.org[p].rad=q;return S.org[p]}return S.org[p]=calc(p,S.P[p],S.cid,S.P[p].tr||[])}
/* tr = tratti del leader: serve anche prima di cominciare, quando la partita non c'è ancora */
function calc(p,P,cid,tr){const f=(P.fam||'').toLowerCase(),j=k=>hash(p+k+cid)*14-7;const sh=(P.tgt||5)/100;
 let rad=36+45*Math.sqrt(Math.min(.4,sh))+(/social|comun|cristi|democr|agrar|contad|region|autonom|conserv/.test(f)?9:0)-(/liberal|populis|civic|riform|nuov/.test(f)?9:0)+j('r');
 let cre=54+(P.sty==='tec'?5:P.sty==='pop'?-5:0)+(tr.includes('scand')?-9:0)+(tr.includes('camal')?-5:0)+j('c');
 const e=P.pos[0];const fin=e<=-3?'isc':e>=4?'don':hash(p+'f')<.35?'isc':'pub';
 const gui=(P.sty==='pop'||P.sty==='aggr')&&P.ch>=5.5?'lea':e<=-3||/verd|eco/.test(f)?'dem':'col';
 return {rad:clamp(rad,12,88),cre:clamp(cre,25,80),r0:clamp(rad,12,88),fin,gui}}
const add=(p,k,v)=>{const o=org(p);o[k]=clamp(o[k]+v,0,100)};
window.ORG121={get:org,calc,FIN,GUI,wd:v=>wd(v),wdF:v=>wdF(v),add,inq:p=>(p===S.me&&hasT(p,'scand')?2.6:1)*(real(p)&&org(p).fin==='don'?(p===S.me?2.6:1.6):1)};
/* ---------- temi del leader ---------- */
const THEME={eur:l=>(l.pos||{}).v<=-2,sov:l=>(l.pos||{}).v>=2,fam:l=>(l.pos||{}).s>=2,lib:l=>(l.pos||{}).s<=-2,leg:l=>l.cat==='giu'||(l.id!=='amnistia'&&/corrott|corruz|mafi|evasione|lobby|conflitto di interess|appalt|whistle|magistrat|tribunal|giustizia|processi |confiscat|prescrizion|immunit|illeciti/i.test(l.name||''))};
const themeOf=(l,p)=>{const P=S.P[p];if(!P||!P.val||!l||l.base||l.rep)return null;return P.val.find(v=>VALS[v]&&(VALS[v][1]?VALS[v][1]===l.cat:THEME[v]&&THEME[v](l)))||null};
window.themeOf121=themeOf;
const _su=support;support=function(pid,l){let s=_su.apply(this,arguments);if(S&&S.P[pid]&&(S.P[pid].val||[]).some(v=>!VALS[v]||!VALS[v][1])){const v=themeOf(l,pid);if(v&&!VALS[v][1])s+=s>4?1:s<2?-1:0}return s};
const AG=[['eco'],['lav'],['sov','sic'],['sic','leg'],['dir','lib','fam'],['eur','sov'],['amb'],['soc']];
const onTopic=(p,i)=>i!=null&&AG[i]&&(S.P[p].val||[]).some(v=>AG[i].includes(v));
/* ---------- campagna ---------- */
trM=function(p,k){let m=1;if(k==='rally'){if(hasT(p,'orat'))m*=1.3;if(hasT(p,'stra'))m*=1.15}if(k==='spot'){if(hasT(p,'tv'))m*=1.35;if(hasT(p,'stra'))m*=1.15}
 if(!real(p))return m;const o=org(p);if(k==='rally')m*=.65+.7*o.rad/100;m*=.835+.3*o.cre/100;m*=o.gui==='lea'?1.06:o.gui==='col'?.97:1;return m};
campTraits=function(){const c=S.camp;S.plist.forEach(p=>{const P=S.P[p];if(!real(p)||!P.tr)return;
  if(hasT(p,'pop')){gm(p,'rur',.02);gm(p,'lav',.02);gm(p,'pre',.01);gm(p,'imp',-.012);gm(p,'cet',-.006)}
  if(hasT(p,'social')){gm(p,'gio',.025);gm(p,'stu',.02)}
  if(onTopic(p,c.agenda))GROUPS.forEach(g=>gm(p,g.id,.007));
  {const k=.009*(org(p).rad-55)/50;GROUPS.forEach(g=>gm(p,g.id,k))} /* i militanti porta a porta */
  if(hasT(p,'gaff')&&RNG()<.15){ch(p,-.08);if(p===S.me)c.wlog.push('Una tua battuta infelice fa il giro dei telegiornali.');else{const x=(c.alog||[]).find(y=>y.p===p);if(x)x.t.push('gaffe in diretta')}}});
 if(onTopic(S.me,c.agenda))c.wlog.push('Si parla dei tuoi temi: gli elettori ti ascoltano di più.');
 S.plist.forEach(p=>{if(real(p)&&org(p).fin==='don'){if(p===S.me)c.funds+=1;else if(c.aiF&&c.aiF[p]!=null)c.aiF[p]+=.5}});
 const Y=me().sty;if(Y==='pop'){gm(S.me,'rur',.012);gm(S.me,'lav',.01)}if(Y==='tec'){gm(S.me,'cet',.012);gm(S.me,'imp',.008)}
 if(hasT(S.me,'stak')&&c.week%2===0)c.act++};
const _sc=startCampaign;startCampaign=function(){const r=_sc.apply(this,arguments);try{const c=S.camp;if(c&&!c.o121){c.o121=1;const f=p=>{const o=org(p);return o.fin==='don'?1.5:o.fin==='isc'?.6+.8*o.rad/100:1};c.funds=Math.max(1,Math.round(c.funds*f(S.me)));if(c.aiF)Object.keys(c.aiF).forEach(p=>{if(real(p))c.aiF[p]=Math.max(0,Math.round(c.aiF[p]*f(p)))})}}catch(e){}return r};
const _ca=campAction;campAction=function(k,x){const P=S.P[S.me];if(k==='attack'&&S.P[x]){const f=(hasT(S.me,'duro')?.3:0)+(P.sty==='aggr'?.2:0);const a={...P.gm},b={...S.P[x].gm},n=S.camp.act;const r=_ca.apply(this,arguments);if(f&&S.camp&&S.camp.act<n)GROUPS.forEach(g=>{const d=(P.gm[g.id]||0)-(a[g.id]||0),e=(S.P[x].gm[g.id]||0)-(b[g.id]||0);if(d>0)P.gm[g.id]+=d*f;if(e<0)S.P[x].gm[g.id]+=e*f});return r}
 const n=S.camp?S.camp.act:0;const r=_ca.apply(this,arguments);if(k==='move'&&S.camp&&S.camp.act<n)add(S.me,'cre',hasT(S.me,'camal')?-1:-4);return r};
/* interviste e social nei periodi senza campagna */
const _ma=mediaAction;mediaAction=function(k){const P=S.P[S.me],a={...P.gm},c0=P.ch;const r=_ma.apply(this,arguments);const f=(k==='talk'&&hasT(S.me,'tv')?.4:0)+(k==='social'&&hasT(S.me,'social')?.4:0)+(k==='talk'&&inR('port')?.08*inR('port').sk:0);if(f){Object.keys(P.gm).forEach(g=>{const d=P.gm[g]-(a[g]||0);if(d>0)P.gm[g]+=d*f});if(P.ch>c0)P.ch=clamp(P.ch+(P.ch-c0)*f,0,10)}return r};
/* ---------- trattative ---------- */
const _wi=willing;willing=function(p,f){const w=_wi.apply(this,arguments);if(!w||p===f||!real(p)||!real(f))return w;const o=org(f);return clamp(w+(o.cre-54)*.18-(o.gui==='dem'?3:0)+(S.P[f].sty==='dial'?4:S.P[f].sty==='aggr'?-4:0),0,100)};
/* ---------- ogni trimestre ---------- */
homeB=function(P){P.homeB=P.tr&&P.tr.includes('terr')?.24:.06};
quarterTraits=function(){if(S.org0==null)S.org0=S.t-1;const psat=v=>govPartners().forEach(p=>{if(p!==S.gov.pm&&S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]+v,0,100)});const uni=v=>S.unity=clamp(S.unity+v,0,v>0?Math.max(S.unity,82):100);
 if(S.gov&&S.gov.pm&&S.P[S.gov.pm]){const pm=S.gov.pm;
  if(hasT(pm,'tecn')){M().gpot+=.006;M().prem-=1.5}
  if(hasT(pm,'med'))psat(1.3);if(hasT(pm,'navig'))psat(1);if(hasT(pm,'duro'))psat(-.4);
  if(S.eu){if(hasV(pm,'eur'))S.eu.rel=clamp(S.eu.rel+1,0,100);if(hasV(pm,'sov'))S.eu.rel=clamp(S.eu.rel-1,0,100)}}
 const top=S.agenda?S.agenda.i:null;
 S.plist.forEach(p=>{if(!real(p))return;const o=org(p),P=S.P[p];
  if(hasT(p,'pop')){gm(p,'rur',.018);gm(p,'lav',.018);gm(p,'imp',-.012);gm(p,'cet',-.006)}
  if(hasT(p,'social')){gm(p,'gio',.025);gm(p,'stu',.02)}
  if(onTopic(p,top))GROUPS.forEach(g=>gm(p,g.id,.012));
  if(o.fin==='don'){gm(p,'lav',-.008);gm(p,'pre',-.008)}
  if(hasV(p,'inf')||hasV(p,'aut'))add(p,'rad',.4);if(hasV(p,'ist')||hasV(p,'leg'))add(p,'cre',.4);
  if(o.gui==='dem')add(p,'cre',.5);
  add(p,'cre',.04*(54-o.cre));if(p===S.me)add(p,'rad',o.rad>25?-.5:0);else add(p,'rad',.05*(o.r0-o.rad)+gauss()*.6)});
 const o=org(S.me);uni((hasT(S.me,'fedele')?1.2:0)+(hasT(S.me,'duro')?.9:0)-(hasT(S.me,'debole')?1:0)+(o.fin==='isc'?.4:0)+(o.gui==='col'?.5:0));
 const now=computeShares().nat[S.me]||0,ref=S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:S.startShare||0;if(o.gui==='lea'&&now<ref*.95)uni(-.7);
 S.plist.forEach(p=>{if(p!==S.me&&hasT(p,'debole')&&!(S.gov&&S.gov.pm===p)&&RNG()<.012)newLeader(p,'dopo mesi di contestazione interna')})};
/* un leader nuovo ha uno stile coerente con i suoi tratti e il partito riparte con un po' di credibilità diversa */
const _nl=newLeader;newLeader=function(p){const r=_nl.apply(this,arguments);const P=S.P[p];if(P&&P.tr){const h=t=>P.tr.includes(t),s=P.sty;if(s==='dial'&&h('duro')&&!h('med'))P.sty='aggr';else if(s==='aggr'&&h('med')&&!h('duro'))P.sty='dial';else if(s==='tec'&&h('pop'))P.sty='pop';else if(s==='pop'&&h('tecn'))P.sty='tec';if(real(p)){const o=org(p);o.cre=clamp(o.cre+(54-o.cre)*.5-(h('scand')?6:0),0,100)}}return r};
const _qr=quarterRival;quarterRival=function(){const a=S.rival?S.rival.str:0;const r=_qr.apply(this,arguments);if(S.rival&&S.rival.str>a){const g=org(S.me).gui;S.rival.str=a+(S.rival.str-a)*(g==='lea'?1.3:g==='dem'?.8:1)}return r};
/* lo stakanovista: un'azione in più ogni due trimestri (prima veniva cancellata a fine trimestre) */
const _op=OPT;OPT=function(k){const v=_op.apply(this,arguments);return k==='cap'&&S&&S.P&&S.P[S.me]&&hasT(S.me,'stak')&&Math.floor(S.t)%2===0?v+1:v};
/* un partito radicato trattiene meglio i voti che ha conquistato */
const _eq=endQuarter;endQuarter=function(){const sn={},scr=S.screen;S.plist.forEach(p=>{if(real(p))sn[p]={...S.P[p].gm}});const r=_eq.apply(this,arguments);
 try{if(S.screen===scr&&S.screen!=='campaign')Object.keys(sn).forEach(p=>{if(!real(p))return;const f=.7*(org(p).rad-50)/50,G=S.P[p].gm;Object.keys(G).forEach(g=>{const d=G[g]-(sn[p][g]||0);if(d<0&&d>-.15&&(sn[p][g]||0)>0)G[g]-=d*f})})}catch(e){}return r};
/* ---------- credibilità: si guadagna mantenendo la parola ---------- */
const _al=applyLaw;applyLaw=function(l,by){let d=0,t=null;const mine=S.gov&&S.gov.pm===S.me&&l&&!l._pop;if(by&&mine){d=window.partyCost?partyCost(l):0;t=themeOf(l,S.me)}const r=_al.apply(this,arguments);
 if(by&&mine){if(d<=-6)add(S.me,'cre',-3);if(t&&d>-3){add(S.me,'cre',1.2);S.unity=clamp(S.unity+1.2,0,100)}}return r};
const _lm=logm;logm=function(s){const r=_lm.apply(this,arguments);try{if(S&&S.P&&S.P[S.me]){let m;if(m=/^Bilancio della legislatura: (\d+) promesse mantenute, (\d+) tradite/.exec(s))add(S.me,'cre',4*m[1]-7*m[2]);else if(/^Impegno mantenuto/.test(s))add(S.me,'cre',5);else if(/^Impegno mancato/.test(s))add(S.me,'cre',-7)}}catch(e){}return r};
/* ---------- persone del gruppo parlamentare: incarichi diversi e fedeltà che conta nei voti ---------- */
const ROLE={port:['Portavoce',m=>'ogni trimestre un po’ di consenso in tutti i gruppi e interviste +'+8*m.sk+'%'],capo:['Capogruppo',m=>'meno ribelli nei voti (−'+fmt1(.8*m.sk)+' punti) e unità +'+fmt1(.1*m.sk)+' a trimestre'],eco:['Responsabile economia',m=>'ogni trimestre consenso tra imprese e ceto medio, credibilità +'+fmt1(.1*m.sk)+(S.gov&&S.gov.pm===S.me?' e spread più basso':'')]};
const inR=k=>(S.mps||[]).find(m=>m.role===k);
window.mpReb=()=>{const L=S.mps||[];if(!L.length)return 0;const a=L.reduce((x,m)=>x+m.loy,0)/L.length,c=inR('capo');return clamp((3.5-a)*.03,-.045,.06)-(c?.008*c.sk:0)};
const _qm=quarterMPs;quarterMPs=function(){const r=_qm.apply(this,arguments);let m;if(m=inR('port'))GROUPS.forEach(g=>gm(S.me,g.id,.0025*m.sk));if(m=inR('capo'))S.unity=clamp(S.unity+.1*m.sk,0,Math.max(S.unity,82));
 if(m=inR('eco')){gm(S.me,'imp',.004*m.sk);gm(S.me,'cet',.003*m.sk);add(S.me,'cre',.1*m.sk);if(S.gov&&S.gov.pm===S.me)M().prem-=.3*m.sk}return r};
const roleModal=()=>{const m=S.mps[S.modal.i];if(!m)return '';return `<div class="kick">Gruppo parlamentare</div><h2>Un incarico per ${E_(m.n)}</h2><p class="note" style="margin:8px 0">Capacità ${m.sk} su 5, fedeltà ${m.loy} su 5. Più è capace, più l’incarico rende; se è poco fedele può diventare un rivale.</p><div class="stack">${Object.keys(ROLE).map(k=>{const o=inR(k),t=ROLE[k][1](m);return `<button class="btn" style="text-align:left" data-a="mp" data-v="promo:${S.modal.i}:${k}" ${o||S.cap<1?'disabled':''}><b>${ROLE[k][0]}${o?' · già a '+E_(o.n):' · 1'}</b><span>${E_(t[0].toUpperCase()+t.slice(1))}.</span></button>`}).join('')}<button class="btn" data-a="mclose">Annulla</button></div>`};
const _rm=renderModal;renderModal=function(){return S&&S.modal&&S.modal.kind==='mprole121'?'<div class="modal"><div class="box">'+roleModal()+'</div></div>':_rm.apply(this,arguments)};
const _mc=mpsCard;mpsCard=function(){const h=_mc.apply(this,arguments);const x=Math.round(mpReb()*1000)/10;return h.replace('I meno fedeli sono i primi a ribellarsi','La fedeltà del gruppo '+(Math.abs(x)<.3?'non sposta i':(x<0?'riduce i':'aumenta i'))+' ribelli nei voti'+(Math.abs(x)<.3?'':' ('+(x>0?'+':'−')+fmt1(Math.abs(x))+' punti)')+'. I meno fedeli sono i primi a ribellarsi')};
/* ---------- la scheda ---------- */
const wd=v=>v>=70?'forte':v>=50?'discreto':v>=35?'debole':'molto debole',wdF=v=>v>=70?'alta':v>=50?'discreta':v>=35?'bassa':'molto bassa';
const line=p=>{const o=org(p);return `<p class="note" style="margin-top:6px">Radicamento ${wd(o.rad)} (${Math.round(o.rad)}) · credibilità ${wdF(o.cre)} (${Math.round(o.cre)}) · ${E_(FIN[o.fin][0].toLowerCase())} · ${E_(GUI[o.gui][0].toLowerCase())}</p>`};
const SX={aggr:'attacchi +20%, trattative più difficili (−4)',dial:'trattative più facili (+4)',pop:'in campagna guadagna ogni settimana in provincia e tra i lavoratori',tec:'in campagna guadagna ogni settimana tra ceto medio e imprese'};
const _lb=leaderBlock;leaderBlock=function(p,full){let h=_lb.apply(this,arguments);if(h&&full&&p===S.me){const y=S.P[p].sty;h=h.replace('Sulle leggi di questi temi il partito si schiera con più decisione.','Se il Paese ne parla guadagni voti; se governi e approvi una legge su questi temi crescono unità e credibilità.');if(SX[y])h+=`<p style="margin-top:4px;font-size:.88em;color:var(--muted)"><b>Stile ${E_(STY[y].toLowerCase())}:</b> ${SX[y]}.</p>`}return h&&!full&&real(p)&&S.t!=null&&!window.INDIC202?h+line(p):h};
const free=()=>{if(S.org0==null)S.org0=S.t;return S.t-S.org0<1};
function card(){const o=org(S.me),A=S.orgA||{},cap=S.cap,busy=S.orgT!=null&&S.t-S.orgT<4&&!free(),c=free()?0:2;
 const m=(n,v,w,d,k,b)=>`<div><div class="row sp"><b>${n}</b><span class="mono">${Math.round(v)} · ${w}</span></div><div class="meter"><i style="width:${v}%"></i></div><p class="note" style="margin:4px 0 6px">${d}</p>${k==='rad'&&segR(S.me)!=null?'<p class="note">Dipende dalle sedi locali che curi come segretario.</p>':`<button class="btn sm" data-a="org121" data-v="${k}" ${cap<1||A[k]===S.t?'disabled':''}>${b}${A[k]===S.t?' · già fatto':' · 1'}</button>`}</div>`;
 const up=t=>E_(t[0].toUpperCase()+t.slice(1));
 const ch=(t,k,T)=>`<div style="border-top:1px solid var(--line);padding-top:8px;margin-top:10px"><div class="lbl">${t}</div><b>${E_(T[o[k]][0])}</b><p style="margin:2px 0 6px;font-size:.88em;color:var(--muted)">${up(T[o[k]][1])}.</p>${busy?'':`<details><summary style="cursor:pointer;padding:8px 0;color:var(--accent);font-weight:600">Cambia${c?' · 2':' · gratis'}</summary><div class="stack" style="gap:6px;margin-top:4px">${Object.keys(T).filter(x=>x!==o[k]).map(x=>`<button class="btn" data-a="org121" data-v="${k}:${x}" ${cap<c?'disabled':''} style="text-align:left"><b>${E_(T[x][0])}</b><span>${up(T[x][1])}.</span></button>`).join('')}</div></details>`}</div>`;
 return `<div class="card"><h3>Com’è fatto il partito</h3><div class="stack">${m('Radicamento',o.rad,wd(o.rad),'Circoli e iscritti: in campagna i militanti portano voti ogni settimana e i comizi rendono di più; dopo, i voti conquistati scappano meno. Senza cura cala piano.','rad','Apri nuovi circoli')}${m('Credibilità',o.cre,wdF(o.cre),'Sale con promesse mantenute e leggi sui tuoi temi, scende se cambi linea o tradisci un impegno. Pesa su campagna e alleanze.','cre','Giornata di trasparenza')}</div>${ch('Chi paga','fin',FIN)}${ch('Chi decide','gui',GUI)}<p class="note" style="margin-top:8px">${free()?'Nel primo trimestre puoi cambiare gratis.':busy?'Hai già cambiato le regole quest’anno: si potrà di nuovo tra '+(4-(S.t-S.orgT))+' trimestri.':'Cambiare costa 2 azioni e 5 punti di unità, una volta l’anno.'}</p></div>`}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);try{if(!CO().city&&!(S.car&&S.car.phase==='loc')){const i=h.indexOf('<div class="card"><h3>Il tuo leader');if(i>=0)h=h.slice(0,i)+card()+h.slice(i)}}catch(e){console.log('121',e.message)}return h};
const _ac=act;act=function(a,v){if(a==='mp'&&/^promo:/.test(v)){const [,i,k]=v.split(':'),m=S.mps&&S.mps[+i];if(!m||m.role||S.cap<1)return;if(!k){openModal({kind:'mprole121',i:+i});render();return}
  if(!ROLE[k]||inR(k))return;S.cap--;m.role=k;m.loy=clamp(m.loy+1,1,5);logm('Affidi a '+m.n+' il ruolo di '+ROLE[k][0].toLowerCase()+'.');if(S.modal&&S.modal.kind==='mprole121')popModal();render();return}
 if(a!=='org121')return _ac.apply(this,arguments);
 if(!S||!(S.screen==='gov'||S.screen==='ai')||S.modal)return;const o=org(S.me);S.orgA=S.orgA||{};const [k,x]=String(v).split(':');
 if(!x){if(S.cap<1||S.orgA[k]===S.t||(k==='rad'&&segR(S.me)!=null))return;S.cap--;S.orgA[k]=S.t;if(k==='rad'){const d=6*(1-o.rad/120);add(S.me,'rad',d);logm('Nuovi circoli e tesseramento: radicamento +'+fmt1(d)+'.')}else{const d=5*(1-o.cre/120);add(S.me,'cre',d);logm('Giornata di trasparenza su conti e voti: credibilità +'+fmt1(d)+'.')}render();return}
 const T=k==='fin'?FIN:k==='gui'?GUI:null;if(!T||!T[x]||o[k]===x)return;const f=free();if(!f&&(S.cap<2||S.orgT!=null&&S.t-S.orgT<4))return;if(!f){S.cap-=2;S.unity=clamp(S.unity-5,0,100);S.orgT=S.t}o[k]=x;logm((k==='fin'?'Nuovo finanziamento del partito: ':'Nuove regole interne: ')+T[x][0].toLowerCase()+'.');render()};
/* ---------- descrizioni con gli effetti veri ---------- */
const GD=[['Leader','Ogni leader ha un’età, una storia, uno stile, fino a tre tratti e tre temi. Accanto a ogni tratto leggi l’effetto preciso. Lo stile conta nelle trattative e in campagna: il combattivo attacca meglio ma trova meno alleati, il dialogante il contrario, il populista cresce in provincia e tra i lavoratori, il tecnocrate tra ceto medio e imprese. Quando il Paese parla dei temi del leader il partito guadagna voti; se governi e approvi una legge su quei temi crescono unità e credibilità. Tutto si vede nella scheda Rapporti e si cambia in «Partiti e simboli».'],
 ['Com’è fatto il partito','Nella scheda Partito trovi quattro caratteristiche. Il radicamento porta voti ogni settimana di campagna, rende i comizi più efficaci e trattiene i consensi: cala piano se non apri circoli. La credibilità pesa su campagna e alleanze: sale con le promesse mantenute, scende se cambi linea o manchi un impegno. Chi paga (iscritti, grandi donatori o contributi pubblici) decide fondi, unità e rischio di inchieste. Chi decide (leader, direzione o base) cambia unità, sfidante interno e trattative. Nel primo trimestre scegli gratis, poi costa 2 azioni e 5 punti di unità, una volta l’anno. Anche gli altri partiti hanno queste caratteristiche: le leggi in Rapporti.'],
 ['Parlamentari e referendum','Il tuo gruppo parlamentare è fatto di persone con nome, corrente, capacità e fedeltà. Più il gruppo è fedele, meno voti perdi in aula; i meno fedeli si ribellano o cambiano casacca, e puoi espellerli o perdonarli. Gli incarichi sono tre e diversi: il portavoce porta consenso, il capogruppo tiene compatti i voti, il responsabile economia parla a imprese e ceto medio. Prima del voto scegli come comporre le liste. Nei referendum prendi posizione per il Sì, per il No o per l’astensione, e puoi fare campagna.']];
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const E1=t=>{const i=h.indexOf('<div><b>'+t+'</b>');return i<0?null:[i,h.indexOf('</div>',i)+6]},B=([t,x])=>`<div><b>${t}</b><p class="note" style="margin-top:2px">${x}</p></div>`;
 [[0,[0,1]],[2,[2]]].forEach(([k,ins])=>{const p=E1(GD[k][0]);if(p)h=h.slice(0,p[0])+ins.map(i=>B(GD[i])).join('')+h.slice(p[1])});return h};
const TX={orat:'Comizi +30% e più forte nei dibattiti',tv:'Spot +35%, interviste +40%, più forte nei dibattiti',med:'Gli altri partiti sono più disponibili (+5); da capo del governo gli alleati sono più contenti ogni trimestre (+1,3)',duro:'Unità +0,9 a trimestre e attacchi +30%, ma alleanze più difficili (−5)',tecn:'Da capo del governo abbassa lo spread e aiuta la crescita ogni trimestre',pop:'Ogni trimestre guadagna tra lavoratori e provincia, perde tra imprese e ceto medio',social:'Ogni trimestre e ogni settimana di campagna guadagna tra giovani e studenti',scand:'Rischio di inchieste molto più alto',camal:'Cambiare linea gli costa poco carisma e poca credibilità',fedele:'Unità +1,2 a trimestre, sfidante interno più debole',gaff:'In campagna rischia scivoloni che costano carisma',stra:'Comizi e spot +15%',terr:'Molto forte nella sua regione',navig:'Da capo del governo gli alleati sono più contenti ogni trimestre (+1)',stak:'Un’azione in più ogni due trimestri e ogni due settimane di campagna',debole:'Unità −1 a trimestre, sfidante interno più forte'};
Object.keys(TX).forEach(k=>{if(TRAITS[k])TRAITS[k][1]=TX[k]});
})();
