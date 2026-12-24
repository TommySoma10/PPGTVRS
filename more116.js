/* ===== v131: capire perché si vince o si perde, voglia di rigiocare, campagna senza dimenticanze ===== */
(function(){
const E=s=>esc(s);
const f1=x=>fmt1(Math.abs(x)),sg=x=>(x>0?'+':x<0?'−':'')+f1(x);
/* fotografia del voto: quota del tuo partito in totale e in ogni gruppo sociale */
function photo(){const c=CO(),PL=S.plist.map(id=>S.P[id]);const gs={},gw={};let W=0,tot=0;GROUPS.forEach(g=>{gs[g.id]=0;gw[g.id]=0});
 c.regions.forEach(r=>{if(r.fixed)return;const mix=mixOf(r),ps=PL.filter(p=>regionPresent(p,r)),k=ps.findIndex(p=>p.id===S.me);W+=r.seats;
  GROUPS.forEach(g=>{gw[g.id]+=r.seats*mix[g.id];if(k<0)return;const us=ps.map(p=>util(p,g,r)),mx=Math.max(...us),ex=us.map(u=>Math.exp(u-mx));const v=ex[k]/ex.reduce((a,b)=>a+b,0);gs[g.id]+=r.seats*mix[g.id]*v;tot+=r.seats*mix[g.id]*v})});
 const o={t:S.t,v:tot/W,g:{},s:{...S.sat},ch:me().ch,role:S.gov?govRole(S.me):0,pm:S.gov?S.gov.pm:null,nat:computeShares().nat};GROUPS.forEach(g=>o.g[g.id]=[gs[g.id]/W,gw[g.id]/W]);return o}
window.voteoPhoto=photo;
const slim=o=>{const x={...o};x.nat=Object.fromEntries(Object.entries(o.nat).filter(q=>q[1]>.004).map(q=>[q[0],+q[1].toFixed(4)]));return x};
/* le tue leggi approvate dopo il voto precedente che hanno toccato di più quel gruppo */
function lawFor(g,sign,t0){let best=null;Object.entries(S.lawDates||{}).forEach(([id,d])=>{if(d.by!==S.me||d.t<t0||!S.passed.includes(id))return;const l=getLaw(id);const v=l&&l.g&&l.g[g];if(v&&v*sign>0&&(!best||Math.abs(v)>Math.abs(best.v)))best={id,v,n:lawName(l)}});return best}
function whyG(g,d,a){const sign=d>0?1:-1;const ds=(a.end.s[g]||50)-(a.prev.s[g]||50),camp=a.c0?(a.end.g[g][0]-a.c0.g[g][0])*100:0;
 if(a.end.role>0){const l=lawFor(g,sign,a.prev.t);if(l&&ds*sign>0)return (sign>0?'hanno apprezzato «':'hanno pagato «')+l.n+'»';if(Math.abs(ds)>=3&&ds*sign>0)return 'soddisfazione da '+Math.round(a.prev.s[g])+' a '+Math.round(a.end.s[g])}
 if(camp*sign>.15&&Math.abs(camp)>Math.abs(d)*.5)return sign>0?'convinti in campagna elettorale':'persi durante la campagna';
 if(a.end.role===0&&a.end.pm&&S.P[a.end.pm]){const u=(a.end.s[g]||50)<46;return sign>0?(u?'scontenti del governo '+S.P[a.end.pm].leader.split(' ').pop():'attratti dall’opposizione'):(u?'scontenti, ma hanno scelto altri partiti':'soddisfatti del governo in carica')}
 return sign>0?'più vicini alle tue posizioni':'attratti da altri partiti'}
function analyse(prev,c0,end,res){const a={prev,c0,end};const rows=GROUPS.map(g=>({g:g.id,w:end.g[g.id][1],d:(end.g[g.id][0]-(prev.g[g.id]?prev.g[g.id][0]:0))*100})).sort((x,y)=>y.d-x.d);
 const up=rows.filter(x=>x.d>.08).slice(0,3),dn=rows.filter(x=>x.d<-.08).slice(-3).reverse();
 const mk=x=>({g:x.g,d:+x.d.toFixed(2),y:whyG(x.g,x.d,a)});
 let gain=null;Object.keys(res).forEach(p=>{if(p===S.me||!S.P[p]||S.P[p].np||S.P[p].fixed)return;const d=(res[p]||0)-((prev.nat||{})[p]||0);if(!gain||d>gain.d)gain={p,d}});
 const v=res[S.me]||0,b=c0?c0.v:end.v;
 let tip=null;const k=dn[0]||rows.slice().sort((x,y)=>(end.s[x.g]||50)-(end.s[y.g]||50))[0];
 if(k){const l=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!S.passed.includes(l.id)&&(l.g||{})[k.g]>=3&&support(S.me,l)>1).sort((x,y)=>y.g[k.g]-x.g[k.g])[0];tip={g:k.g,w:Math.round(k.w*100),l:l?lawName(l):null}}
 return {v:+v.toFixed(4),tot:+((v-prev.v)*100).toFixed(1),pre:+((b-prev.v)*100).toFixed(1),camp:+((v-b)*100).toFixed(1),up:up.map(mk),dn:dn.map(mk),gain:gain&&gain.d>.004?{p:gain.p,d:+(gain.d*100).toFixed(1)}:null,tip,role:end.role}}
const ensure=()=>{if(S&&S.P&&S.plist&&S.me&&!S.preview&&!S.ra&&S.screen!=='setup'){S.ra={prev:slim(photo()),h:[]}}};
const _sc=startCampaign;startCampaign=function(){try{ensure()}catch(e){}const r=_sc.apply(this,arguments);try{ensure();S.ra.c0=slim(photo())}catch(e){}return r};
const _re=runElection;runElection=function(){let end=null;try{ensure();end=slim(photo())}catch(e){}
 const r=_re.apply(this,arguments);
 try{if(end&&S.lastRes&&S.lastRes.nat){const an=analyse(S.ra.prev,S.ra.c0,end,S.lastRes.nat);S.lastRes.an=an;S.ra.h.push({t:S.t,v:an.v,d:an.tot,s:S.lastRes.seats[S.me]||0,y:(an.tot<0?an.dn[0]:an.up[0])||null});if(S.ra.h.length>20)S.ra.h.shift();end.v=an.v;S.ra.prev=end;S.ra.c0=null}}catch(e){console.log('analisi',e.message)}
 return r};
function anCard(R){const a=R.an;if(!a)return '';
 const row=x=>`<div class="row sp" style="gap:8px;padding:5px 0;border-bottom:1px solid var(--line)"><span style="min-width:0"><b>${E(GN[x.g].name)}</b><br><span class="note">${E(x.y)}</span></span><span class="mono ${x.d>0?'ok':'ko'}" style="white-space:nowrap">${sg(x.d)}</span></div>`;
 return `<div class="card span"><h3>Perché è andata così</h3><p class="lead"><b>${Math.abs(a.tot)<.05?'Stesso risultato':sg(a.tot)+' punti'}</b> rispetto al punto di partenza${a.prev?'':''}: ${sg(a.pre)||'0'} prima della campagna, ${sg(a.camp)||'0'} in campagna.${a.gain?' Chi cresce di più: '+E(pn(a.gain.p))+' ('+sg(a.gain.d)+').':''}</p><div class="grid g2" style="margin-top:8px">${a.up.length?`<div><div class="lbl">Dove hai guadagnato</div>${a.up.map(row).join('')}</div>`:''}${a.dn.length?`<div><div class="lbl">Dove hai perso</div>${a.dn.map(row).join('')}</div>`:''}</div><p class="note" style="margin-top:8px">I numeri sono punti sul totale dei voti.${a.tip?` Per la prossima volta: ${a.tip.w}% degli elettori sono «${E(GN[a.tip.g].name.toLowerCase())}»${a.tip.l?`, e «${E(a.tip.l)}» è una legge vicina a te che apprezzano`:''}.`:''}</p></div>`}
const _rr=renderResults;renderResults=function(){let h=_rr.apply(this,arguments);try{
 const m=h.match(/<div class="card span"><h3>Il tuo risultato<\/h3>[\s\S]*?<\/p><\/div>/);
 if(m){h=h.replace(m[0],'');const i=h.indexOf('<div class="grid g2">');if(i>=0)h=h.slice(0,i)+'<div class="stack" style="margin-bottom:12px">'+m[0]+anCard(S.lastRes)+'</div>'+h.slice(i)}}catch(e){}return h};

/* ---------- momenti decisivi: la causa è la mossa o il fatto che ha spostato di più i voti in quella stagione ---------- */
window.noteMove=function(d,lab){if(!S||Math.abs(d)<.0008||!lab)return;S.mv=S.mv||{};const k=S.t,a=S.mv[k]=S.mv[k]||[];const s=String(lab).replace(/^Settimana \d+: /,'');const x=a.find(q=>q.s===s);if(x)x.d+=d;else a.push({s:s.slice(0,130),d});
 a.sort((p,q)=>Math.abs(q.d)-Math.abs(p.d));S.mv[k]=a.slice(0,4);const ks=Object.keys(S.mv);if(ks.length>80)delete S.mv[ks[0]]};
window.momentWhy=function(t,v){const a=[...((S.mv||{})[t-1]||[]),...((S.mv||{})[t]||[])].filter(x=>x.d*v>0).sort((p,q)=>Math.abs(q.d)-Math.abs(p.d))[0];
 if(a)return a.s;const e=(S.ra&&S.ra.h||[]).find(x=>x.t===t||x.t===t-1);if(e&&e.y&&e.y.d*v>0)return GN[e.y.g].name+': '+e.y.y;
 return v>0?'Andamento lento dell’opinione pubblica a tuo favore':'Logoramento: nessun singolo fatto, una discesa continua'};
const NOISE=/Sondaggio della settimana|mancano \d+ settimane|Mancano \d+ settimane/;
const top=l0=>{for(const x of S.log){if(x===l0)break;if(!NOISE.test(x.s))return x.s}return null};
const watch=fn=>function(){let a=null,l0=null;try{if(S&&S.P&&(S.screen==='gov'||S.screen==='ai')){ensure();a=computeShares().nat[S.me]||0;l0=S.log[0]}}catch(e){}
 const r=fn.apply(this,arguments);try{if(a!=null&&S&&(S.screen==='gov'||S.screen==='ai'))noteMove((computeShares().nat[S.me]||0)-a,top(l0))}catch(e){}return r};
closeWeek=window.closeWeek=watch(closeWeek);

/* ---------- fine partita: tre modi di ripartire ---------- */
const _act=act;let inside=0;
act=function(a,v){
 if(a==='start'){const su={cid:SETUP.cid,pid:SETUP.pid,mode:SETUP.mode,diff:SETUP.diff||'norm'};const r=_act.apply(this,arguments);try{if(S){S.su=su;ensure()}}catch(e){}return r}
 if(a==='again'){const u=S&&S.su;if(!u)return _act.call(this,'newgame');SETUP.cid=u.cid;SETUP.mode=u.mode;SETUP.pid=u.pid;SETUP.diff=u.diff;
  if(v==='opp'){SETUP.pid=rivalOf();SETUP.mode='now'}if(v==='hard')SETUP.diff={arc:'easy',easy:'norm',norm:'hard'}[u.diff]||'hard';if(v==='easy')SETUP.diff={hard:'norm',norm:'easy',easy:'arc'}[u.diff]||'arc';
  const r=act('start');if(typeof window.scrollTo==='function')window.scrollTo(0,0);return r}
 if(a==='endweek'&&S&&S.camp&&S.screen==='campaign'&&S.camp.week===1&&!S.camp.chk){S.camp.chk=1;const L=missing().filter(x=>x.once);if(L.length&&typeof document!=='undefined'){S.modal={kind:'chk116'};render();return}}
 if(a==='chkgo'){S.modal=null;const cm=CM();cm.tab='pro';render();window.scrollTo(0,0);return}
 if(a==='chkend'){S.modal=null;return act('endweek')}
 if(inside||!S||!S.P||!(S.screen==='gov'||S.screen==='ai')||/^(tab|sub|lopen|lf|lcat|lmore|lsub|dropen|drstep|drclose|home|theme|mclose|avanza113|endq)$/.test(a))return _act.apply(this,arguments);
 inside++;let s0=null,l0=S.log[0];try{s0=computeShares().nat[S.me]||0}catch(e){}
 try{const r=_act.apply(this,arguments);if(s0!=null&&S&&S.P&&(S.screen==='gov'||S.screen==='ai'))noteMove((computeShares().nat[S.me]||0)-s0,top(l0));return r}finally{inside--}};
/* il partito più forte che non era al governo con te */
function rivalOf(){const me_=S.su.pid;const l=S.plist.filter(p=>p!==me_&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&(C[S.su.cid].parties||[]).some(q=>(q[0]||q.id)===p));const g=C[S.su.cid].gov||{};const o=l.filter(p=>g.pm!==p&&!(g.cab||[]).includes(p));const nat=S.lastRes&&S.lastRes.nat||computeShares().nat;const P=(o.length?o:l).sort((a,b)=>(S.P[b].tgt||nat[b]||0)-(S.P[a].tgt||nat[a]||0));return P[0]||me_}
const DN={arc:'arcade',easy:'facile',norm:'normale',hard:'difficile'};
function againCard(){const u=S.su;if(!u||!C[u.cid])return '';const riv=rivalOf(),harder=u.diff!=='hard';const bad=(S.stats.won||0)===0;
 const b=(v,t,d,p)=>`<button class="btn ${p?'pri':''}" data-a="again" data-v="${v}"><b>${t}</b><span>${d}</span></button>`;
 return `<div class="lbl" style="margin-top:8px">Ci riprovi?</div><div class="stack" style="gap:8px">${b('same','Ricomincia da qui',E(pn(u.pid)||'')+' · '+E(C[u.cid].name)+' · '+DN[u.diff],1)}${riv&&riv!==u.pid?b('opp','Passa dall’altra parte','Guida '+E(pn(riv))+' nello stesso Paese'):''}${harder&&!bad?b('hard','Più difficile','Stesso partito, livello '+DN[{arc:'easy',easy:'norm',norm:'hard'}[u.diff]]):u.diff!=='arc'?b('easy','Più facile','Stesso partito, livello '+DN[{hard:'norm',norm:'easy',easy:'arc'}[u.diff]]):''}</div>`}
function electCard(){const h=(S.ra&&S.ra.h)||[];if(!h.length)return '';
 return `<div class="lbl" style="margin-top:8px">Le tue elezioni</div><table class="tbl"><tbody>${h.map(x=>`<tr><td>${E(seasonLabel(x.t))}${x.y?`<br><span class="note">${E(GN[x.y.g].name)}: ${E(x.y.y)}</span>`:''}</td><td class="r">${pct(x.v)}<br><span class="note">${x.s} seggi</span></td><td class="r ${x.d>0?'ok':'ko'}">${sg(x.d)}</td></tr>`).join('')}</tbody></table>`}
const _ro=renderOver;renderOver=function(){let h=_ro.apply(this,arguments);try{
 h=h.replace(/(<p class="lead">[\s\S]*?<\/p>)/,(m)=>m+againCard()).replace('<div class="lbl">La tua parabola nei sondaggi</div>',electCard()+'<div class="lbl">La tua parabola nei sondaggi</div>').replace('data-a="newgame">Nuova partita','data-a="newgame">Scegli un altro Paese')}catch(e){}return h};

/* ---------- campagna: che cosa resta da decidere ---------- */
function missing(){const c=S.camp,cm=CM(),L=[];if(!c)return L;const w1=c.week===1;
 if(w1&&!c.lists)L.push({n:'Le liste',d:'chi candidi in Parlamento',once:1});
 if(w1&&!c.style)L.push({n:'Lo stile della campagna',d:'cambia il rendimento di tutte le azioni',once:1});
 if(cm.slog==null)L.push({n:'Lo slogan',d:'rende un po’ ogni settimana',once:1});
 if(!(S.prog&&S.prog.t===S.t))L.push({n:'Il programma',d:'fino a '+PROG_MAX+' promesse agli elettori',once:1});
 if(w1&&S.coal&&myCoal().length<2)L.push({n:'La coalizione',d:'puoi proporre un’alleanza, costa un’azione'});
 return L}
function todoCamp(){const L=missing();if(!L.length)return '';const c=S.camp;
 return `<div class="card" style="margin-bottom:12px;border-color:var(--accent)"><h3>Da decidere${c.week===1?' questa settimana':''}</h3>${L.map(x=>`<div class="row sp" style="gap:8px;padding:4px 0"><span><b>${x.n}</b> <span class="note">· ${x.d}</span></span></div>`).join('')}<button class="btn sm pri" style="margin-top:8px" data-a="cmtab" data-v="pro">Vai a «Programma»</button></div>`}
const _rc=renderCampaign;renderCampaign=function(){let h=_rc.apply(this,arguments);try{if(CM().tab==='az'||!CM().tab){const i=h.indexOf('<div class="grid g2">');if(i>=0)h=h.slice(0,i)+todoCamp()+h.slice(i)}}catch(e){}return h};
const _rm=renderModal;renderModal=function(){
 if(S&&S.modal&&S.modal.kind==='chk116'){const L=missing().filter(x=>x.once);
  return `<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">Campagna</div><h2>Ti manca qualcosa</h2><p style="margin:10px 0">Queste scelte sono gratuite. Liste e stile si decidono solo questa settimana.</p><div class="stack" style="gap:6px">${L.map(x=>`<div><b>${x.n}</b> <span class="note">· ${x.d}</span></div>`).join('')}</div><button class="btn pri" data-a="chkgo" style="width:100%;margin-top:14px">Torna a decidere</button><button class="btn" data-a="chkend" style="width:100%;margin-top:8px">Chiudi lo stesso la settimana</button></div></div>`}
 let h=_rm.apply(this,arguments);
 try{const m=S&&S.modal;
  if(m&&m.kind==='event'&&m.res!=null&&m.fx)h=h.replace('<button class="btn pri" data-a="mclose"',`<div class="row wrapr fx116" style="gap:6px;margin-top:10px">${m.fx}</div><button class="btn pri" data-a="mclose"`);
  if(m&&m.kind==='refcamp')h=refPoll(m,h)}catch(e){}
 return h};
/* ---------- referendum: sondaggio prima di schierarsi ---------- */
function refBase(m){const l=getLaw(m.rt==='conf'?m.id:m.r.id);if(!l)return null;const L2=lawSupportShare(l,m.r&&m.r.by);
 if(m.rt==='conf')return {y:clamp(L2-(window.CAM133?CAM133.wary(l):0)+(approval()-50)*.005,.2,.8),t:.535,dt:.085};
 if(m.rt==='prop')return {y:clamp(L2+.03,.15,.85),t:.44,dt:.11};
 return {y:clamp(1-L2,.2,.85),t:clamp(.44+(.5-L2)*.12,.12,.75),dt:.08}}
function refPoll(m,h){const b=refBase(m);if(!b)return h;const I=refInfo(m),strong=!!S.ui.refStrong&&S.cap>=1;const e=s=>refEffect({side:s,strong},b.y,b.t);const p=x=>Math.round(x*100)+'%';
 const box=`<div class="lbl" style="margin-top:10px">Sondaggio</div><p style="margin:4px 0"><b>Sì ${p(b.y)}</b> · No ${p(1-b.y)} · affluenza attesa ${p(Math.max(.05,b.t-b.dt))}–${p(b.t+b.dt)}</p><p class="note">Margine di errore: circa 6 punti. Sotto ogni scelta c’è la stima con il tuo impegno.</p>`;
 h=h.replace('<div class="lbl" style="margin-top:10px">La tua posizione</div>',box+'<div class="lbl" style="margin-top:10px">La tua posizione</div>');
 const add=(k,t)=>{h=h.replace(new RegExp('(data-a="refside" data-v="'+k+'"><b>[^<]*</b><span>)([^<]*)'),'$1$2 · '+t)};
 add('y','Sì al '+p(e('y')[0]));add('n','Sì al '+p(e('n')[0]));if(I.q)add('abst','affluenza '+p(e('abst')[1]));return h}
if(typeof document!=='undefined'&&document.head&&!document.getElementById('st116')){const st=document.createElement('style');st.id='st116';st.textContent='html[data-fs] .modal .box{max-height:100%!important}.note:empty{background:none!important;border:0!important;padding:0!important;margin:0!important;min-height:0!important;box-shadow:none!important}.hd113{flex-wrap:wrap;row-gap:6px}html[data-fs="2"] .hd113,html[data-fs="3"] .hd113{gap:12px!important}html[data-fs="3"] .row.sp,html[data-fs="2"] .row.sp{flex-wrap:wrap}.lh .lm .chip{white-space:nowrap}html[data-fs="2"] .lrow>button.lh,html[data-fs="3"] .lrow>button.lh{flex-wrap:wrap}html[data-fs="2"] .lh .ln,html[data-fs="3"] .lh .ln{flex:1 1 70%}html[data-fs="2"] .chip,html[data-fs="3"] .chip{white-space:normal!important}html[data-fs="2"] .card .row,html[data-fs="3"] .card .row{flex-wrap:wrap!important}';document.head.appendChild(st)}
})();
