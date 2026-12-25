/* ===== v130: il tempo e i riscontri — la settimana si aggiorna sempre, «Avanza», avvisi dopo ogni mossa, scadenze che si vedono ===== */
(function(){
const EPS=1e-9,wk=()=>S.wk||0,weekly=()=>S&&S.wkmode==='w';
const playing=()=>!!(S&&(S.screen==='gov'||S.screen==='ai'));
const E_=s=>esc(String(s));
const wl=n=>n+(n===1?' settimana':' settimane');
const weeksTo=t=>Math.max(0,Math.ceil((t-S.t)*13-wk()-EPS));
const when=t=>weekly()?(weeksTo(t)<=0?'questa settimana':'tra '+wl(weeksTo(t))):(t<=S.t?'questo trimestre':t-S.t<=1?'il prossimo trimestre':'tra '+Math.ceil(t-S.t)+' trimestri');

/* ---------- 1) scadenze: tutto quello che ha una data finisce in Agenda e in «Da fare ora» ---------- */
function nextIn(list,cyc,from){for(let t=from;t<from+24;t++)if(list.some(e=>t>=e.t&&(t-e.t)%cyc===0))return {t,r:list.filter(e=>t>=e.t&&(t-e.t)%cyc===0).flatMap(e=>e.r)};return null}
const _ci=calItems;
calItems=function(){const o=_ci.apply(this,arguments);if(!S||!S.gov)return o;
 try{
  const pm=S.gov.pm===S.me,add=(t,k,txt,u)=>o.push({t:Math.max(S.t,Math.floor(t+EPS)),k,txt,u});
  if(pm&&S.t%4===3&&S.budgetT!==S.t)add(S.t,'Bilancio','La manovra va approvata '+(weekly()?'entro '+wl(13-wk()):'entro il trimestre')+', altrimenti scatta l’esercizio provvisorio',true);
  else{let t=S.t+1;while(t%4!==3)t++;if(t<S.elecT||!S.elecT)add(t,'Bilancio',pm?'Sessione di bilancio: serve almeno 1 punto di capitale':'Il governo presenta la manovra',false)}
  if(S.intl&&S.intl.eu)(S.dirs||[]).forEach(d=>{const l=getLaw(d.id);if(l&&!S.passed.includes(d.id))add(d.due,'Direttiva UE','«'+lawName(l)+'» va recepita '+when(d.due)+(pm?': dopo arrivano multa e tensioni con Bruxelles (scheda Esteri)':' dal governo'),pm&&d.due-S.t<=1.05)});
  if(CO().rcal&&!CO().city){const n=nextIn(CO().rcal,CO().rcyc,S.t+1);if(n&&n.t-S.t<=6)add(n.t,'Territori','Si vota in '+(n.r.length>4?n.r.length+' territori':n.r.map(rname).join(', ')),n.t-S.t<=1)}
  if(!CO().city){let t=S.t+1;while(t%4!==1)t++;if(CITIES[CID()]&&S.elecT-t>1)add(t,'Comunali','Elezioni in due grandi città',false)}
  if(CO().bicam&&S.pres&&S.pres.until&&(!S.const||S.const.head==='parl')&&S.pres.until-S.t<=6)add(S.pres.until,'Quirinale','Il Parlamento elegge il Presidente della Repubblica',S.pres.until-S.t<=1);
  if(S.prog&&!S.prog.done&&pm){const n=promLeft();if(n)add(S.elecT,'Promesse',n+(n===1?' promessa ancora da mantenere':' promesse ancora da mantenere')+' prima del voto',S.elecT-S.t<=3)}
  o.sort((a,b)=>a.t-b.t);
 }catch(e){}
 return o};
function promLeft(){try{return S.prog.list.filter(x=>{const k=typeof pkey==='function'?pkey(x):x;return LAWS.some(l=>l.id===k)&&!S.passed.includes(k)&&!(S.prog.broken||{})[x]}).length}catch(e){return 0}}
const _ti=todoItems;
todoItems=function(){
 let o=_ti.apply(this,arguments);if(!S||!S.gov)return o;const pm=S.gov.pm===S.me;
 o=o.map(x=>{let t=x[1];
  t=t.replace('L’unità della maggioranza è bassa','L’unità del tuo partito è bassa').replace('i voti in aula diventano rischiosi','aumentano i ribelli in aula e, sotto 18, il partito ti sfiducia');
  if(weekly())t=t.replace(/ ?prima di chiudere il trimestre/,'').replace(/Elezioni tra \d+ trimestr[ei]( trimestri)?/,'Elezioni tra '+wl(weeksTo(S.elecT))).replace('Si vota questo trimestre','Si vota '+when(S.elecT));
  if(/capitale/.test(t)&&/^Hai/.test(t))t='Hai '+S.cap+(S.cap===1?' punto':' punti')+' di capitale da usare'+(weekly()&&S.cap>=CAPMAX()?': sei al massimo, quelli nuovi vanno persi.':'.');
  return [x[0],t,x[2],x[3]]});
 if(S.unity<30&&!o.some(x=>/unità del tuo partito/.test(x[1])))o.unshift(['dn','L’unità del tuo partito è a '+Math.round(S.unity)+': sotto 18 il partito ti sfiducia e la partita finisce.','par','Vai a Partito']);
 if(S.rival&&S.rival.str>=50)o.push(['dn',S.rival.name+' prepara la sfida interna (forza '+Math.round(S.rival.str)+' su 100, da 65 chiede il congresso).','par','Vai a Partito']);
 if((S.stats.lossStreak||0)>=2)o.push(['dn','Due elezioni perse di fila: se perdi voti anche la prossima volta, il partito cambia leader.','ele','Vai a Dati']);
 /* l'urgente prima, il disponibile per ultimo */
 const rk={dn:0,'':1,ok:2};return o.map((x,i)=>[x,i]).sort((a,b)=>(rk[a[0][0]]??1)-(rk[b[0][0]]??1)||a[1]-b[1]).map(x=>x[0])};
window.CAPMAX=()=>7;

/* ---------- 2) avviso dopo ogni mossa: cosa è successo e che cosa è cambiato ---------- */
const NAV=/^(tab|stab|setc|setp|setm|start|resume|home|opts|help|close|clopen|lopen|lcat|pick|theme|zoom|hc|share|replay|save|load|rhythm|setcs|intro101|tut|guide|qsoff|mapmode|goto|dcat|pcat|pmore|lmore|flt|sort)/;
let toastT=null;
function meter(){if(!S||!S.P||!S.me||!S.P[S.me])return null;try{return {sh:computeShares().nat[S.me]||0,ap:S.gov?approval():null,cap:S.cap,un:S.unity,scr:S.screen,l0:S.log[0]||null,wn:S.camp?S.camp.wlog.length:0,camp:S.camp||null,act:S.camp?S.camp.act:null,fu:S.camp?S.camp.funds:null,ps:S.gov?{...S.gov.psat}:{},reg:null}}catch(e){return null}}
const sg=(d,n)=>(d>0?'+':'−')+Math.abs(d).toFixed(n).replace('.',',');
function diff(a,b){const c=[];const push=(n,d,min,dec,inv)=>{if(Math.abs(d)>=min)c.push(`<span class="tc ${(inv?-d:d)>0?'up':'dn'}">${n} ${sg(d,dec)}</span>`)};
 push('Voti',(b.sh-a.sh)*100,.05,1);if(a.ap!=null&&b.ap!=null)push('Gradimento',b.ap-a.ap,.5,0);push('Unità',b.un-a.un,.5,0);
 const pd=Object.keys(b.ps).filter(p=>p!==S.me&&a.ps[p]!=null&&S.P[p]).map(p=>[p,b.ps[p]-a.ps[p]]).filter(x=>Math.abs(x[1])>=1).sort((x,y)=>Math.abs(y[1])-Math.abs(x[1])).slice(0,2);pd.forEach(([p,d])=>push('Fiducia '+(typeof lab==='function'?lab(p):p),d,1,0));
 return c}
function show(lines,chips,cls){const E1=window.ETA165&&ETA165.tx;if(E1&&Array.isArray(lines))lines=lines.map(x=>typeof x==='string'?E1(x):x);if(typeof document==='undefined'||!document.body||(!lines.length&&!chips.length))return;let t=document.getElementById('toast113');if(!t){t=document.createElement('div');t.id='toast113';t.setAttribute('role','status');t.setAttribute('aria-live','polite');t.addEventListener('click',()=>t.classList.remove('on'));document.body.appendChild(t)}
 t.innerHTML=MON135.tx(lines.map(x=>'<p>'+E_(x)+'</p>').join(''))+(chips.length?'<div>'+chips.join('')+'</div>':'');t.className='on '+(cls||'');t.dataset.s=S.screen;clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),Math.min(9000,3600+lines.join('').length*32))}
window.toast113=show;
function newLog(a){const out=[];for(const x of S.log){if(x===a.l0)break;out.push(x.s);if(out.length>=12)break}return out}
let depth=0;
const _act=act;
act=function(a,v){
 if(depth||NAV.test(a)||!S||typeof document==='undefined')return _act.apply(this,arguments);
 const pre=meter();depth++;let r;try{r=_act.apply(this,arguments)}finally{depth--}
 try{after(a,pre)}catch(e){}
 return r};
function after(a,pre){if(!pre||!S)return;
 if(S.modal){const m=S.modal;if(a==='evc'&&m.kind==='event'&&m.res!=null&&m.fx==null){const n=meter();if(n){m.fx=diff(pre,n).map(x=>x.replace('class="tc ','class="chip ').replace(/>([^<]*)</,'>$1<')).join('')||'<span class="note">Nessun effetto immediato sui sondaggi</span>';render()}}return}
 const now=meter();if(!now||now.scr!==pre.scr)return;
 if(playing()){const L=newLog(pre);if(a==='endq'||a==='avanza113')return;const ch=diff(pre,now);if(L.length||ch.length)show(L.slice(0,2),ch)}
 else if(S.screen==='campaign'&&S.camp===pre.camp&&a!=='endweek'){const L=S.camp.wlog.slice(pre.wn);const ch=diff(pre,now);if(L.length||now.act!==pre.act)show(L.slice(-2),ch)}}

/* ---------- 3) «Avanza»: salta le settimane vuote e si ferma quando c'è qualcosa per te ---------- */
function stopWhy(b){
 if(S.over||S.screen!==b.scr)return 'x';if(S.modal)return 'x';
 if((S.pipe||[]).filter(pipeNeedsMe).length>b.need)return 'Un provvedimento aspetta una tua decisione.';
 if(S.passed.length!==b.pass)return 'Il Parlamento ha votato.';
 const pm=S.gov&&S.gov.pm===S.me;
 if(pm&&S.t%4===3&&S.budgetT!==S.t){if(wk()===9)return 'Mancano 4 settimane per approvare il bilancio.';if(wk()===12)return 'Ultima settimana per approvare il bilancio: poi scatta l’esercizio provvisorio.'}
 if(S.cap>=CAPMAX()&&b.cap<CAPMAX())return 'Hai il massimo di capitale politico: usalo.';
 if((S.dirs||[]).length>b.dirs&&pm)return 'È arrivata una direttiva europea da recepire.';
 if(S.unity<30&&b.un>=30)return 'L’unità del tuo partito è scesa sotto 30.';
 return ''}
function avanza(){const l0=S.log[0]||null,p0=meter(),t0=S.t;let n=0,w='';
 while(n<13){const b={scr:S.screen,need:(S.pipe||[]).filter(pipeNeedsMe).length,pass:S.passed.length,cap:S.cap,dirs:(S.dirs||[]).length,un:S.unity};const q=S.t;QUIET=true;try{closeWeek()}finally{QUIET=false}n++;w=stopWhy(b);if(w||S.t!==q)break}
 render();if(!S.modal&&playing()){const L=[];for(const x of S.log){if(x===l0)break;L.push(x.s);if(L.length>=3)break}show([(n===1?'È passata una settimana. ':'Sono passate '+n+' settimane. ')+(w&&w!=='x'?w:'')].concat(L.slice(0,2)),diff(p0,meter()))}}
let QUIET=false;
const _render=render;
render=function(){if(QUIET)return;const r=_render.apply(this,arguments);try{deco()}catch(e){}return r};
const _act2=act;
act=function(a,v){
 if(a==='avanza113'){if(playing()&&weekly()&&!S.modal)avanza();return}
 if(a==='endq'&&weekly()&&playing()){const p0=meter(),l0=S.log[0]||null;const r=_act2.apply(this,arguments);if(!S.modal&&playing()){const L=[];for(const x of S.log){if(x===l0)break;L.push(x.s);if(L.length>=2)break}show(L.length?L:['Settimana tranquilla: nessuna novità.'],diff(p0,meter()))}return r}
 return _act2.apply(this,arguments)};

/* ---------- 4) barra in basso e intestazione ---------- */
function deco(){if(typeof document==='undefined'||!S)return;const d=document.querySelector('.dock .in');
 if(d){const rb=d.querySelector('[data-a=rhythm]');
  if(rb){rb.remove();const hd=document.querySelector('.hdr'),th=hd&&hd.querySelector('[data-a=theme]');if(hd&&playing()&&!hd.querySelector('[data-a=rhythm]')){rb.classList.add('sec');rb.textContent=weekly()?'Ritmo: settimane':'Ritmo: trimestri';hd.insertBefore(rb,th)}}
  if(playing()&&weekly()){
   if(!d.querySelector('[data-a=avanza113]')){const b=document.createElement('button');b.className='btn sm';b.setAttribute('data-a','avanza113');b.innerHTML='Avanza ▸▸';b.title='Fa passare le settimane finché non succede qualcosa';if(S.modal)b.disabled=true;d.insertBefore(b,d.querySelector('[data-a=endq]'))}}
  }
 const t=document.getElementById('toast113');if(t){const k=document.querySelector('.dock');if(k)t.style.bottom=(k.offsetHeight+8)+'px';if(S.modal||t.dataset.s!==S.screen)t.classList.remove('on')}}
/* il capitale si vede tutto, e il tuo partito compare sempre accanto al gradimento */
const _gh=govHeader;govHeader=function(){let h=_gh.apply(this,arguments);try{
 const mx=CAPMAX();h=h.replace(/<div class="pips">[\s\S]*?<\/div>/,`<div class="pips" title="${S.cap} su ${mx}">${Array.from({length:Math.max(3,S.cap)},(_,i)=>`<i class="${i<S.cap?'f':''}"></i>`).join('')}</div>`);
 const sh=(computeShares().nat[S.me]||0)*100,el=S.lastRes&&S.lastRes.nat?(S.lastRes.nat[S.me]||0)*100:null,d=el!=null?sh-el:null;
 const i=h.lastIndexOf('</div></div>');h=h.slice(0,i)+`<div><div class="lbl">Il tuo partito</div><b class="big" style="font-size:30px">${fmt1(sh)}%</b>${d!=null&&Math.abs(d)>=.05?` <span class="mono ${d>0?'ok':'ko'}" style="font-size:12px" title="rispetto alle ultime elezioni">${d>0?'▲':'▼'}${fmt1(Math.abs(d))}</span>`:''}</div>`+h.slice(i);h=h.replace(/<div class="row"( style="[^"]*")?>(\s*<div>\s*<div class="lbl">[^<]*<\/div>\s*<div class="pips")/,'<div class="row hd113"$1>$2')}catch(e){}return h};

if(typeof document!=='undefined'&&!document.getElementById('st113')){const st=document.createElement('style');st.id='st113';st.textContent=`
#toast113{position:fixed;left:12px;right:12px;bottom:calc(112px + env(safe-area-inset-bottom,0px));z-index:45;max-width:560px;margin:0 auto;background:var(--ink);color:var(--surface);border-radius:14px;padding:10px 14px;font-size:14px;line-height:1.35;box-shadow:0 10px 30px rgba(0,0,0,.28);opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .2s,transform .2s}
#toast113.on{opacity:1;transform:none;pointer-events:auto}#toast113 p{margin:0 0 4px}#toast113 div{display:flex;flex-wrap:wrap;gap:6px}
#toast113 .tc{border-radius:999px;padding:2px 9px;font-weight:700;font-size:12.5px;background:color-mix(in srgb,var(--surface) 18%,transparent)}
#toast113 .tc.up::before{content:'▲ '}#toast113 .tc.dn::before{content:'▼ '}
@media (prefers-reduced-motion:reduce){#toast113{transition:none}}`;document.head.appendChild(st)}
})();
