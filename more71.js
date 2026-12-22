/* more71 — Sfida del giorno, modalità opposizione, sfida a due sullo stesso telefono */
(function(){
const wrapModal=(h,st)=>`<div class="modal" role="dialog" aria-modal="true"${st?` style="${st}"`:''}><div class="box">${h}</div></div>`;
const sgn=v=>{const r=Math.round(v*10)/10;return (r>0?'+':'')+fmt1(r===0?0:r)};
const MD={open:null};
const HOTF={cid:'IT',a:'',b:''};
const DK='palazzo-daily';

/* ---------- utilità ---------- */
function dayKey(){const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
function countriesPlain(){return Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city)}
function dailyCfg(key){
 const r=mulberry(hash(key+'·palazzo'));const cs=countriesPlain().sort();const cid=cs[Math.floor(r()*cs.length)];
 const ps=C[cid].parties.filter(p=>!p.np&&!p.fixed);const pid=ps[Math.floor(r()*ps.length)].id;
 return {key,cid,pid,seed:hash(key)};
}
function dailyStore(){try{return JSON.parse(localStorage.getItem(DK)||'{}')}catch(e){return {}}}
function dailySave(o){try{localStorage.setItem(DK,JSON.stringify(o))}catch(e){}}
function dateIt(key){const [y,m,d]=key.split('-').map(Number);return d+' '+['gen','feb','mar','apr','mag','giu','lug','ago','set','ott','nov','dic'][m-1]+' '+y}
function streak(st){let n=0;const d=new Date();for(let i=0;i<400;i++){const k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');if(st[k]){n++}else if(i>0)break;d.setDate(d.getDate()-1)}return n}
function cntName(cid){return C[cid].name}
function partyName(cid,pid){const p=C[cid].parties.find(x=>x.id===pid);return p?p.name:pid}
function startWith(cid,pid,mode,seed){
 if(seed!=null)RNG=mulberry(seed);else RNG=Math.random;
 newGame(cid,pid,mode);S.diff='norm';S.opt={...OPTD};S.cap=OPT('cap',3);S.tut=null;
}

/* ---------- pannello nella schermata iniziale ---------- */
function panelHtml(){
 const cfg=dailyCfg(dayKey());const st=dailyStore();const today=st[cfg.key];
 let h='<div class="card stack" style="margin-bottom:12px"><h3>Altri modi di giocare</h3><div class="opts">'+
 `<button class="btn ${MD.open==='daily'?'on':''}" data-a="mdopen" data-v="daily"><b>Sfida del giorno</b><span>${esc(dateIt(cfg.key))} · ${esc(cntName(cfg.cid))} · ${esc(partyName(cfg.cid,cfg.pid))}${today?' · punteggio '+today.best:''}</span></button>`+
 `<button class="btn ${MD.open==='hot'?'on':''}" data-a="mdopen" data-v="hot"><b>Sfida a due</b><span>Due giocatori, un telefono: campagna a turni, vince chi prende più voti</span></button></div>`;
 if(MD.open==='daily'){
  h+=`<p class="note">Ogni giorno c’è uno scenario uguale per tutti: stesso Paese, stesso partito, stessi eventi. Una campagna di otto settimane e poi il voto. Il punteggio combina seggi, voti e quanto hai migliorato rispetto ai sondaggi di partenza. Serie di giorni consecutivi: <b>${streak(st)}</b>.</p>${today?`<p class="note">Miglior punteggio di oggi: <b>${today.best}</b> in ${today.runs} tentativ${today.runs===1?'o':'i'}.</p>`:''}<button class="btn pri" data-a="dailygo">Gioca la sfida di oggi</button>`;
 }
 if(MD.open==='hot'){
  const ps=C[HOTF.cid].parties.filter(p=>!p.np&&!p.fixed);if(!ps.find(p=>p.id===HOTF.a))HOTF.a=ps[0].id;if(!ps.find(p=>p.id===HOTF.b)||HOTF.b===HOTF.a)HOTF.b=(ps.find(p=>p.id!==HOTF.a)||ps[0]).id;
  const sel=(k,v,opts)=>`<select data-hotf="${k}" style="width:100%;min-height:42px;border:1px solid var(--line);border-radius:5px;padding:6px 8px;background:var(--raised);color:var(--ink);font:inherit">${opts.map(([id,n])=>`<option value="${esc(id)}" ${id===v?'selected':''}>${esc(n)}</option>`).join('')}</select>`;
  h+=`<p class="note">Il primo giocatore gioca le sue tre azioni, poi passa il telefono al secondo. A fine settimana le altre forze politiche si muovono. Dopo otto settimane si vota: vince chi ottiene più seggi, a parità più voti. Non c’è il dibattito TV.</p><div class="lbl">Paese</div>${sel('cid',HOTF.cid,countriesPlain().map(k=>[k,C[k].name]))}<div class="lbl">Giocatore 1</div>${sel('a',HOTF.a,ps.map(p=>[p.id,p.name+' · '+p.leader]))}<div class="lbl">Giocatore 2</div>${sel('b',HOTF.b,ps.map(p=>[p.id,p.name+' · '+p.leader]))}<button class="btn pri" data-a="hotgo">Avvia la sfida</button>`;
 }
 return h+'</div>';
}
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof h!=='string'||SETUP.ed)return h;
 const k='<div class="card stack"><h3>1 · Scegli il Paese';const i=h.indexOf(k);if(i<0)return h;return h.slice(0,i)+panelHtml()+h.slice(i)};
if(typeof document!=='undefined')document.addEventListener('change',e=>{const k=e.target&&e.target.dataset&&e.target.dataset.hotf;if(!k)return;HOTF[k]=e.target.value;if(k==='cid'){HOTF.a='';HOTF.b=''}render()});

/* ---------- sfida del giorno ---------- */
function dailyScore(){
 const me_=S.me,tot=totalSeats()||1,seats=S.lastRes.seats[me_]||0,vote=(S.lastRes.nat||{})[me_]||0;
 const start=typeof S.startShare==='number'?S.startShare:((S.P[me_].tgt||0)/100);
 const gain=vote-start;
 return {score:Math.max(0,Math.round(seats/tot*1000+vote*500+gain*3000)),seats,tot,vote,start,gain};
}
const _re=runElection;
runElection=function(){
 const wasDaily=S&&S.daily&&!S.daily.done,wasHot=S&&S.hot&&!S.hot.done;
 _re.apply(this,arguments);
 try{
  if(S&&S.screen==='results'&&S.lastRes&&S.lastRes.t===S.t){
   if(wasDaily){S.daily.done=1;const r=dailyScore();const st=dailyStore();const e=st[S.daily.key]||{best:0,runs:0};e.runs++;e.best=Math.max(e.best,r.score);st[S.daily.key]=e;dailySave(st);openModal({kind:'daily',r,best:e.best,runs:e.runs,key:S.daily.key,cid:S.cid,pid:S.me})}
   if(wasHot){S.hot.done=1;const [a,b]=S.hot.p;const T=totalSeats()||1;const row=p=>({p,seats:S.lastRes.seats[p]||0,vote:(S.lastRes.nat||{})[p]||0});const A=row(a),B=row(b);
    const w=A.seats!==B.seats?(A.seats>B.seats?A:B):(A.vote>=B.vote?A:B);S.me=a;
    openModal({kind:'hotres',A,B,w:w.p,T})}
  }
 }catch(e){console.log('mode',e&&e.message)}
};
function dailyHtml(m){
 const r=m.r;
 return `<div class="kick">Sfida del giorno · ${esc(dateIt(m.key))}</div><h2>Punteggio ${r.score}</h2><p class="lead" style="margin:8px 0 12px">${esc(S.P[m.pid].name)} ottiene ${pct(r.vote)} dei voti (partiva da ${pct(r.start)}, ${sgn(r.gain*100)} punti) e ${r.seats} seggi su ${r.tot}.</p><div class="kpis"><div class="kpi"><div class="lbl">Punteggio</div><div class="n">${r.score}</div></div><div class="kpi"><div class="lbl">Il tuo migliore oggi</div><div class="n">${m.best}</div></div><div class="kpi"><div class="lbl">Tentativi oggi</div><div class="n">${m.runs}</div></div></div><p class="note" style="margin-top:10px">Formula: 1000 × quota di seggi + 500 × quota di voti + 3000 × variazione rispetto alla partenza.</p><div class="stack" style="margin-top:12px"><button class="btn" data-a="dailyshare">Copia il risultato da condividere</button><button class="btn pri" data-a="mclose">Continua</button></div>`;
}
function dailyShareText(m){
 const r=m.r;return 'Palazzo e Piazza · Sfida del giorno '+m.key+'\n'+cntName(m.cid)+' · '+partyName(m.cid,m.pid)+'\nPunteggio '+r.score+' · '+(r.vote*100).toFixed(1).replace('.',',')+'% dei voti · '+r.seats+'/'+r.tot+' seggi';
}
function copyText(t){try{if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).catch(()=>{});return true}}catch(e){}
 try{const ta=document.createElement('textarea');ta.value=t;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();return true}catch(e){return false}}

/* ---------- opposizione: far cadere il governo senza farsi dare la colpa ---------- */
const isOpp=()=>!!(S&&S.gov&&S.gov.pm!==S.me&&!S.gov.cab.includes(S.me)&&!S.gov.sup.includes(S.me));
function oppInit(){if(!S.opp)S.opp={blame:30,tries:0}}
function fragility(){
 const ps=govPartners().filter(p=>p!==S.me);const avg=ps.length?ps.reduce((a,p)=>a+(S.gov.psat[p]??50),0)/ps.length:50;
 let f=(100-avg)*.7+(50-approval())*.5;
 try{const vt=confidence(S.gov.pm,S.gov.cab,S.gov.sup);if(vt&&vt.yes!=null&&(vt.yes+vt.no)>0){const mg=(vt.yes-vt.no)/(vt.yes+vt.no+(vt.abs||0));f+=clamp(15-mg*100,0,25)}}catch(e){}
 f+=breakers().length?15:-10;
 return clamp(Math.round(f),0,100);
}
function oppCard(){
 oppInit();const f=fragility();const b=Math.round(S.opp.blame);const pr=Math.round(clamp((f-35)/110,.03,.5)*(breakers().length?1:.4)*100);
 const bar=(v,col)=>`<div class="meter"><i style="width:${v}%;background:${col}"></i></div>`;
 const B=(k,t,c,d)=>`<button class="btn" data-a="opp2" data-v="${k}" ${S.cap<c?'disabled':''}><b>${t}${c?' · '+c:''}</b><span>${d}</span></button>`;
 return `<div class="card" style="margin-bottom:12px;border-color:var(--accent)"><div class="lbl">Missione dell’opposizione</div><h3 style="margin:4px 0 6px">Far cadere il governo, senza farti dare la colpa</h3><p class="note">Se il governo cade mentre gli elettori ti vedono come un partito responsabile, guadagni consensi. Se cade mentre ti accusano di averlo voluto a ogni costo, li perdi. Governi fatti cadere finora: <b>${(S.stats&&S.stats.opp)||0}</b>.</p><div class="stack" style="gap:8px;margin:8px 0"><div><div class="row sp"><span>Fragilità del governo</span><b class="mono">${f}</b></div>${bar(f,f>60?'var(--good)':'var(--accent)')}</div><div><div class="row sp"><span>Colpa che ti attribuiscono</span><b class="mono ${b>50?'ko':''}">${b}</b></div>${bar(b,b>50?'var(--bad)':'var(--warn)')}<small class="muted">Sopra 50 un governo caduto ti costa voti.</small></div></div><div class="opts">${B('mozione','Mozione di sfiducia',2,'Probabilità di successo circa '+pr+'%. Se fallisce, ti accusano di strumentalità')}${B('proposta','Proposta alternativa credibile',1,'Cala la colpa che ti attribuiscono')}${B('appello','Appello ai partner di governo',1,'Indebolisci l’alleato più fragile')}${B('piazza','Manifestazione di piazza',1,'Mobiliti lavoratori e pensionati, ma sale la colpa')}</div></div>`;
}
function breakers(){return govPartners().filter(p=>p!==S.me).filter(p=>{try{const cab=S.gov.cab.filter(x=>x!==p),sup=S.gov.sup.filter(x=>x!==p);return !confidence(S.gov.pm,cab,sup).pass}catch(e){return false}})}
function weakestPartner(){const ps=govPartners().filter(p=>p!==S.me);return ps.sort((a,b)=>(S.gov.psat[a]??50)-(S.gov.psat[b]??50))[0]||null}
function oppAct2(k){
 if(!isOpp())return;oppInit();const O=S.opp;
 if(k==='proposta'&&S.cap>=1){S.cap--;O.blame=clamp(O.blame-10,0,100);nearG().forEach(g=>gm(S.me,g,.02));S.unity=clamp(S.unity+1,0,100);logm('Presenti una proposta alternativa credibile: la colpa che ti attribuiscono cala.')}
 else if(k==='appello'&&S.cap>=1){const w=weakestPartner();if(!w)return;S.cap--;S.gov.psat[w]=clamp((S.gov.psat[w]??50)-6,0,100);S.rel[w]=(S.rel[w]||0)+6;O.blame=clamp(O.blame+3,0,100);logm('Appello a '+pn(w)+': l’alleato più fragile vacilla.')}
 else if(k==='piazza'&&S.cap>=1){S.cap--;['lav','pen','pre'].forEach(g=>gm(S.me,g,.02));ch(S.gov.pm,-.1);partnersSat(-2);O.blame=clamp(O.blame+5,0,100);logm('Manifestazione dell’opposizione: la piazza è piena, i giornali ne parlano.')}
 else if(k==='mozione'&&S.cap>=2){
  S.cap-=2;O.tries++;const f=fragility();const br=breakers().sort((a,b)=>(S.gov.psat[a]??50)-(S.gov.psat[b]??50));const pr=clamp((f-35)/110,.03,.5)*(br.length?1:.4);const w=br[0]||weakestPartner();const pm=S.gov.pm;
  if(w&&RNG()<pr){
   logm('Mozione di sfiducia: '+pn(w)+' ritira il sostegno al governo.');partnerLeaves(w);
   const fell=!S.gov||S.gov.pm!==pm||(S.modal&&S.modal.after==='aiCrisis');
   if(fell){
    if(O.blame<=50){S.stats.opp=(S.stats.opp||0)+1;GROUPS.forEach(g=>gm(S.me,g.id,.03));ch(S.me,.3);S.unity=clamp(S.unity+4,0,100);logm('Il governo cade e gli elettori non ti rimproverano: ne esci rafforzato.');openModal({kind:'msg',kick:'Opposizione',t:'Governo caduto, senza colpe',tx:'Il governo è caduto e agli occhi degli elettori l’opposizione ha fatto il suo dovere. Guadagni consensi.'})}
    else{GROUPS.forEach(g=>gm(S.me,g.id,-.025));S.unity=clamp(S.unity-4,0,100);ch(S.me,-.2);logm('Il governo cade, ma gli elettori ti accusano di aver cercato solo la crisi.');openModal({kind:'msg',kick:'Opposizione',t:'Governo caduto, ma ti fanno pagare',tx:'Il governo è caduto, ma l’opinione pubblica ti ritiene responsabile dell’instabilità. Perdi consensi.'})}
    O.blame=30;
   } else {O.blame=clamp(O.blame+4,0,100);logm('Il governo regge anche senza '+pn(w)+'.')}
  } else {O.blame=clamp(O.blame+8,0,100);ch(S.me,-.1);logm('La mozione di sfiducia fallisce: la maggioranza tiene e ti accusano di strumentalità.')}
 }
}
function nearG(){const P=me();return GROUPS.map(g=>({id:g.id,d:g.ideal.reduce((a,x,i)=>a+Math.abs(P.pos[i]-x),0)})).sort((a,b)=>a.d-b.d).slice(0,4).map(x=>x.id)}
const _ra=renderAI;
renderAI=function(){let h=_ra.apply(this,arguments);if(typeof h!=='string'||!S.gov||S.tab!=='pan'||!isOpp())return h;
 const k='<div class="grid g2"><div class="card"><h3>Le tue mosse</h3>';const i=h.indexOf(k);return i<0?h:h.slice(0,i)+oppCard()+h.slice(i)};
const _oa=oppAction;
oppAction=function(k,arg){const c0=S.cap;_oa.apply(this,arguments);if(isOpp()&&S.cap<c0){oppInit();const O=S.opp;
 if(k==='obstr')O.blame=clamp(O.blame+8,0,100);else if(k==='attack')O.blame=clamp(O.blame+2,0,100);else if(['bill','oppbill','demand'].includes(k))O.blame=clamp(O.blame-4,0,100)}};
const _eq=endQuarter;
endQuarter=function(){if(S&&S.opp&&isOpp()){S.opp.blame=clamp(S.opp.blame+(30-S.opp.blame)*.15+(S.obstr===S.t?4:0),0,100)}return _eq.apply(this,arguments)};
const _cs=careerScore;careerScore=function(){return _cs.apply(this,arguments)+((S&&S.stats&&S.stats.opp)||0)*150};

/* ---------- sfida a due ---------- */
const HK=['act','funds','visits','wlog','pick','cm','big','shield','style'];
const cl=x=>x===undefined?undefined:JSON.parse(JSON.stringify(x));
function hotSave(i){const c=S.camp,r={};HK.forEach(k=>r[k]=cl(c[k]));r.unity=S.unity;r.progDraft=cl(S.progDraft||[]);S.hot.res[i]=r}
function hotLoad(i){const c=S.camp,r=S.hot.res[i];HK.forEach(k=>{if(r[k]===undefined)delete c[k];else c[k]=cl(r[k])});S.unity=r.unity;S.progDraft=cl(r.progDraft||[]);S.me=S.hot.p[i];S.hot.cur=i;if(S.ui)S.ui.opick=null}
function hotName(i){return S.P[S.hot.p[i]].leader+' ('+S.P[S.hot.p[i]].name+')'}
function hotGo(){
 const ps=C[HOTF.cid].parties.filter(p=>!p.np&&!p.fixed);if(!HOTF.a||!HOTF.b||HOTF.a===HOTF.b||!ps.find(p=>p.id===HOTF.a)||!ps.find(p=>p.id===HOTF.b))return;
 startWith(HOTF.cid,HOTF.a,'camp',null);if(!S.camp)return;
 const sh=computeShares().nat;const c=S.camp;c.debate=999;
 S.hot={p:[HOTF.a,HOTF.b],cur:0,res:[null,null],done:0};
 hotSave(0);
 const r1=cl(S.hot.res[0]);r1.funds=Math.round(4+(sh[HOTF.b]||0)*40);r1.act=3;r1.wlog=[];r1.visits=undefined;r1.cm=undefined;r1.pick=null;r1.unity=65;r1.progDraft=[];
 S.hot.res[1]=r1;
 openModal({kind:'hotpass',to:0,first:1});
}
function hotFin(i){const H=S.hot,c=S.camp,r=H.res[i];const sh=(c.polls&&c.polls[H.p[i]])||.1;const cm=r.cm;
 const inc=Math.round((.5+sh*14)*(cm&&cm.staff&&cm.staff.fin?1.3:1)*10)/10;let exp=0;
 if(cm&&cm.staff)Object.keys(cm.staff).forEach(k=>{const s=CM_STAFF.find(x=>x[0]===k);if(s)exp+=s[4]});
 r.funds=Math.max(0,Math.round(((r.funds||0)+inc-exp)*10)/10);
 if(cm){Object.keys(cm.med||{}).forEach(k=>cm.med[k]*=.7);cm.en=Math.min(10,(cm.en||0)+3);const P=S.P[H.p[i]];Object.entries(cm.org||{}).forEach(([rg,o])=>{if(o>0)P.camp[rg]=(P.camp[rg]||0)+.004*o*(.5+(r.unity||60)/100)})}
 if(cm&&cm.staff&&cm.staff.capo)r.act=(r.act||0)+1;
}
function hotEnd(){
 const H=S.hot;if(!H||H.done)return;const c=S.camp;
 if(H.cur===0){hotSave(0);hotLoad(1);openModal({kind:'hotpass',to:1});return}
 hotSave(1);
 const r0=H.res[0];if(r0.wlog&&r0.wlog.length)logm('Settimana '+c.week+' ('+S.P[H.p[0]].leader+'): '+r0.wlog.join(' '));
 hotFin(0);
 endWeek();
 if(S.screen==='campaign'&&S.hot&&!S.hot.done){
  hotSave(1);const r1=S.hot.res[1];
  S.hot.res[0].act=3+((S.hot.res[0].cm&&S.hot.res[0].cm.staff&&S.hot.res[0].cm.staff.capo)?1:0);S.hot.res[0].wlog=[];S.hot.res[0].pick=null;
  hotLoad(0);openModal({kind:'hotpass',to:0});
 }
}
function hotPassHtml(m){
 const n=hotName(m.to);
 return `<div class="kick">Sfida a due${m.first?'':' · settimana '+S.camp.week+' di '+S.camp.N}</div><h2>Passa il telefono a ${esc(S.P[S.hot.p[m.to]].leader)}</h2><p class="lead" style="margin:10px 0 16px">${esc(n)}: tocca a te. Prima di continuare, chi ha appena giocato deve distogliere lo sguardo.</p><button class="btn pri" data-a="hotok" style="width:100%">Sono ${esc(S.P[S.hot.p[m.to]].leader)}: continua</button>`;
}
function hotResHtml(m){
 const row=(R,i)=>`<tr><td>${sym(R.p)} <b>${esc(S.P[R.p].leader)}</b><br><span class="note">${esc(S.P[R.p].name)}</span></td><td class="r">${pct(R.vote)}</td><td class="r">${R.seats}</td></tr>`;
 return `<div class="kick">Sfida a due</div><h2>Vince ${esc(S.P[m.w].leader)}</h2><p class="lead" style="margin:8px 0 12px">${esc(S.P[m.w].name)} chiude davanti: ${m.w===m.A.p?m.A.seats:m.B.seats} seggi su ${m.T}.</p><table class="tbl"><thead><tr><th>Giocatore</th><th class="r">Voti</th><th class="r">Seggi</th></tr></thead><tbody>${row(m.A,0)}${row(m.B,1)}</tbody></table><p class="note" style="margin-top:10px">Da qui la partita prosegue normalmente con il primo giocatore.</p><button class="btn pri" data-a="mclose" style="width:100%;margin-top:10px">Continua</button>`;
}
const _rc=renderCampaign;
renderCampaign=function(){let h=_rc.apply(this,arguments);
 if(typeof h!=='string'||!S.hot||S.hot.done||S.screen!=='campaign')return h;
 const H=S.hot,c=S.camp;const nxt=H.cur===0?'Fine turno: passa a '+S.P[H.p[1]].leader:(c.week===c.N?'Vai al voto':'Chiudi la settimana');
 h=h.replace(/data-a="endweek">[^<]*</,'data-a="hotend">'+esc(nxt)+'<');
 return `<div class="card" style="margin-bottom:12px;border-color:var(--accent)"><div class="lbl">Sfida a due · giocatore ${H.cur+1}</div><b>Turno di ${esc(hotName(H.cur))}</b></div>`+h};

/* ---------- modali e azioni ---------- */
const _rm=renderModal;
renderModal=function(){
 if(S&&S.modal){const m=S.modal;
  if(m.kind==='daily')return wrapModal(dailyHtml(m));
  if(m.kind==='hotpass'&&S.hot)return wrapModal(hotPassHtml(m),'background:var(--bg)');
  if(m.kind==='hotres'&&S.hot)return wrapModal(hotResHtml(m));
 }
 return _rm.apply(this,arguments);
};
const _act=act;
act=function(a,v){
 if(a==='mdopen'){MD.open=MD.open===v?null:v;render();return}
 if(a==='dailygo'){const cfg=dailyCfg(dayKey());startWith(cfg.cid,cfg.pid,'camp',cfg.seed);S.daily={key:cfg.key,cid:cfg.cid,pid:cfg.pid,seed:cfg.seed};render();window.scrollTo({top:0});return}
 if(a==='dailyshare'){const m=S.modal;if(m&&m.kind==='daily'){copyText(dailyShareText(m));m.copied=1}render();return}
 if(a==='hotgo'){hotGo();render();window.scrollTo({top:0});return}
 if(a==='hotend'){hotEnd();render();window.scrollTo({top:0});return}
 if(a==='hotok'){popModal();render();window.scrollTo({top:0});return}
 if(a==='opp2'){oppAct2(v);render();return}
 return _act.apply(this,arguments);
};
window.MODES71={dailyCfg,dailyKey:dayKey,HOTF};
})();
