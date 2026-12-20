/* ===== v92: campagna con effetto reale + dibattiti e duelli TV interattivi ===== */
(function(){
/* 1) peso della campagna: durante la campagna i punti accumulati (comizi, spot, attacchi, dibattiti, …)
      contano di più, per tutti i partiti. Prima un giocatore che non faceva nulla perdeva 0,06 punti
      rispetto a uno che giocava bene: la campagna era una formalità. */
window.CAMPK=2.6;
window.CK=function(){return (typeof S!=='undefined'&&S&&S.screen==='campaign'&&S.camp)?window.CAMPK:1};

if(typeof document==='undefined'){}
const E=s=>esc(s);
const clampN=(x,a,b)=>Math.max(a,Math.min(b,x));
const pol=()=>S.camp&&S.camp.polls||computeShares().nat;
const salShare=i=>{const t=Object.values(S.issues||{}).reduce((a,b)=>a+b,0)||1;return (S.issues&&S.issues[i]||1)/t};
const align=(ax)=>{let a=0,w=0;GROUPS.forEach(g=>{const k=g.w[ax];a+=k*(1-Math.abs(g.ideal[ax]-me().pos[ax])/10);w+=k});return a/w};
const rivalsFor=n=>{const sh=pol();const cl=(typeof myCoal==='function'?myCoal():[S.me]);
 return S.plist.filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&p!=='ALT'&&p!=='TEC'&&!cl.includes(p)).sort((a,b)=>(sh[b]||0)-(sh[a]||0)).slice(0,n)};
function snap(){const o={};GROUPS.forEach(g=>o[g.id]=(S.P[S.me].gm[g.id]||0));return o}

function openTV(mode,riv){
 const idx=[...DEB.keys()].sort(()=>RNG()-.5);const qs=[];const ax=new Set();
 idx.forEach(i=>{if(qs.length<3&&(!ax.has(DEB[i].a)||qs.length>=2||ax.size>=3)){qs.push(i);ax.add(DEB[i].a)}});
 while(qs.length<3)qs.push(idx.find(i=>!qs.includes(i)));
 const order=AGENDA.map((a,i)=>[i,salShare(i)]).sort((a,b)=>b[1]-a[1]);
 const strong=AGENDA.map((a,i)=>[i,align(a[1])]).sort((a,b)=>b[1]-a[1]).find(x=>!order.slice(0,2).some(o=>o[0]===x[0]));
 const topics=[order[0][0],order[1][0],(strong||order[2])[0]];
 S.modal={kind:'tv',mode,riv,st:'topic',i:0,qs,topics,tp:null,sc:0,rs:Object.fromEntries(riv.map(r=>[r,0])),rounds:[],snap0:snap(),res:null,pos:null}}
window.openTV=openTV;window.rivalsFor=rivalsFor;
openDebate=function(){const riv=rivalsFor(3);if(riv.length<1)return;openTV('debate',riv)};

const _c2=campAction2;
campAction2=function(kind,arg){
 if(kind!=='duel')return _c2.apply(this,arguments);
 const c=S.camp;if(c.act<1)return;c.act--;const o=S.P[arg];const sh=c.polls||{};c.duels=c.duels||{};c.duels[arg]=1;
 if((sh[arg]||0)>(sh[S.me]||0)+.04&&RNG()<.6){GROUPS.forEach(g=>gm(arg,g.id,-.004));c.wlog.push(pn(arg)+' rifiuta il duello televisivo: «non ho tempo da perdere». Qualcuno lo accusa di scappare.');return}
 openTV('duel',[arg])};

/* ---------- logica ---------- */
function posEffect(q,oi){const v=q.o[oi][1],a=q.a;let tot=0;
 GROUPS.forEach(g=>{const e=clampN(.05*(1-Math.abs(v-g.ideal[a])/8),-.05,.05)*g.w[a];gm(S.me,g.id,e*.4);tot+=e});
 let note='Risposta in linea con il tuo programma.',pen=0;
 if(Math.abs(v-me().pos[a])>6){ch(S.me,-.25);pen=.6;note='La risposta stride con il tuo programma: gli avversari ti accusano di incoerenza.'}
 return {tot,note,pen}}
const TONES={
 emp:{n:'Con calore',d:'Parli alla pancia e alle storie delle persone. Funziona con pensionati, lavoratori, provincia.',g:['pen','lav','rur','pre']},
 dat:{n:'Con i dati',d:'Cifre, grafici, competenza. Funziona con ceto medio, imprese, dipendenti pubblici.',g:['cet','imp','dip','agr']},
 att:{n:'All’attacco',d:'Ti rivolgi a un avversario e lo metti in difficoltà. Rischi la gaffe, ma i suoi elettori ti guardano.',g:[]}};
function rivalAnswer(r,q){const p=S.P[r].pos[q.a];let best=0,bd=99;q.o.forEach((o,i)=>{const d=Math.abs(o[1]-p);if(d<bd){bd=d;best=i}});return best}
function applyTone(m,tone,target){
 const P=me();let s=0,txt='';
 if(tone==='emp'){const k=.012*(1+(hasT(S.me,'orat')||hasT(S.me,'social')?.6:0));TONES.emp.g.forEach(g=>gm(S.me,g,k));s=.25+(hasT(S.me,'orat')?.3:0);txt='Il tono caldo arriva al pubblico a casa.'}
 if(tone==='dat'){const k=.012*(1+(hasT(S.me,'tecn')?.8:0));TONES.dat.g.forEach(g=>gm(S.me,g,k));s=.25+(hasT(S.me,'tecn')?.35:0)-(hasT(S.me,'pop')?.1:0);txt='Le cifre convincono chi ha tempo di ascoltarle.'}
 if(tone==='att'&&target){const af=atkAff(target);const k=.012*(hasT(S.me,'duro')?1.3:1);GROUPS.forEach(g=>{gm(target,g.id,-k);gm(S.me,g.id,k*af*.8)});m.rs[target]=(m.rs[target]||0)-.5;bump(S.me,target,-4);s=.1+(hasT(S.me,'duro')?.2:0);txt='Attacchi '+pn(target)+(af>=.45?': i suoi elettori, che ti sono vicini, ti ascoltano.':'.');
  if(hasT(S.me,'gaff')&&RNG()<.4){s-=.9;ch(S.me,-.1);txt+=' Ma scivoli in una gaffe e ti ridono dietro.'}}
 return {s,txt}}
function resolveRound(m,tone,target){
 const q=DEB[m.qs[m.i]];const pe=m.pe;const tn=applyTone(m,tone,target);
 const perf=gauss()*.25+(me().ch-5)*.04+trDeb(S.me);ch(S.me,perf*.4);
 const mine=pe.tot/1.1-pe.pen+perf+tn.s;
 // risposta e prestazione dei rivali
 const lines=[];const rr={};
 m.riv.forEach(r=>{const ai=rivalAnswer(r,q);const v=q.o[ai][1];let e=0;GROUPS.forEach(g=>{e+=clampN(.05*(1-Math.abs(v-g.ideal[q.a])/8),-.05,.05)*g.w[q.a]});
  const sc=e/1.1+gauss()*.25+(S.P[r].ch-5)*.04+trDeb(r);m.rs[r]=(m.rs[r]||0)+sc;rr[r]=sc;
  lines.push({r,t:q.o[ai][0],same:ai===m.pos})});
 m.sc+=mine;
 m.rounds.push({q:q.q,mine,ans:q.o[m.pos][0],tone,note:pe.note,tx:tn.txt,lines});
 m.st='res'}
const SLOG=[
 {t:'Il lavoro prima di tutto',g:['lav','pre','dip'],ax:[-4,1,3]},
 {t:'Meno tasse, più libertà per chi produce',g:['imp','cet','pre'],ax:[6,2,1]},
 {t:'Sicurezza, famiglia, radici',g:['pen','rur','agr'],ax:[0,5,5]},
 {t:'Il futuro è dei giovani',g:['gio','stu','pre'],ax:[-3,-6,-4]},
 {t:'Serietà e competenza per far ripartire il Paese',g:['cet','dip','pen'],ax:[1,0,0]}];
window.SLOG=SLOG;
function closingEffect(m,i){const s=SLOG[i];const P=me();let d=0;[0,1,2].forEach(a=>d+=Math.abs(P.pos[a]-s.ax[a]));const coh=clampN(1-d/18,0,1);
 const k=.018*(.4+coh)*(1+(hasT(S.me,'orat')?.4:0));s.g.forEach(g=>gm(S.me,g,k));let note='Le parole arrivano a: '+s.g.map(g=>GN[g].name.toLowerCase()).join(', ')+'.';let sc=.5*coh-.1;
 if(coh<.35){ch(S.me,-.1);sc-=.3;note+=' Ma suonano poco credibili con la tua linea.'}else if(coh>.7)note+=' E sono coerenti con la tua linea.';return {note,sc}}
function verdict(m){
 const names={me:me().leader};const ids=['me',...m.riv];const raw={me:m.sc};m.riv.forEach(r=>raw[r]=m.rs[r]||0);
 const T=1.1;const ex={};let tot=0;ids.forEach(i=>{ex[i]=Math.exp(raw[i]/T);tot+=ex[i]});const share={};ids.forEach(i=>share[i]=ex[i]/tot);
 const win=ids.slice().sort((a,b)=>raw[b]-raw[a])[0];const second=ids.filter(i=>i!==win).sort((a,b)=>raw[b]-raw[a])[0];
 const margin=raw[win]-raw[second];const k=Math.min(.03,.008+.01*Math.max(0,margin))*(1+(CPB()-1)*.6);
 if(win==='me'){GROUPS.forEach(g=>{gm(S.me,g.id,k);m.riv.forEach(r=>gm(r,g.id,-k*(r===second?.7:.35)))});ch(S.me,.12)}
 else{GROUPS.forEach(g=>{gm(win,g.id,k);gm(S.me,g.id,-k*.5)});ch(win,.08);ch(S.me,-.05)}
 const now=snap();const moves=GROUPS.map(g=>[g.id,(now[g.id]||0)-(m.snap0[g.id]||0)]).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4);
 m.res={share,win,raw,moves,margin};
 const wn=win==='me'?'vinci tu':'vince '+S.P[win].leader+' ('+pn(win)+')';
 S.camp.wlog.push((m.mode==='duel'?'Duello TV con '+S.P[m.riv[0]].leader:'Dibattito TV')+': secondo il sondaggio lampo '+wn+' ('+Math.round(share[win]*100)+'%).');
 m.st='verdict'}

const _act=act;
act=function(a,v){
 const m=S&&S.modal&&S.modal.kind==='tv'?S.modal:null;
 if(m&&/^tv/.test(a)){
  if(a==='tvtopic'){const i=+v;m.tp=i;const ax=AGENDA[i][1];bumpIssue(i,.25);S.sal[ax]=Math.min(1.7,S.sal[ax]+.08);const al=align(ax);m.sc+=(al-.5)*1.2;
   m.topicNote='Apri su «'+AGENDA[i][0].toLowerCase()+'»: '+(al>=.6?'è un terreno favorevole, i tuoi elettori ti seguono.':al>=.45?'un tema che divide, dovrai convincere.':'un tema scomodo per te: gli avversari ne approfittano.');m.st='q'}
  else if(a==='tvans'){m.pos=+v;m.pe=posEffect(DEB[m.qs[m.i]],m.pos);m.st='tone'}
  else if(a==='tvtone'){if(v==='att'){if(m.riv.length>1){m.st='target';m.tone='att'}else resolveRound(m,'att',m.riv[0])}else resolveRound(m,v,null)}
  else if(a==='tvtarget'){resolveRound(m,m.tone,v)}
  else if(a==='tvnext'){if(m.i<2){m.i++;m.st='q';m.pos=null}else m.st='close'}
  else if(a==='tvclose'){const e=closingEffect(m,+v);m.sc+=e.sc;m.closeNote=e.note;m.closeIdx=+v;verdict(m)}
  else if(a==='tvend'){const mm=S.modal;S.modal=null;logm('Dibattito TV concluso.');popModal();}
  render();return}
 return _act.apply(this,arguments)};

/* ---------- interfaccia ---------- */
const bar=(v)=>{const w=clampN((v+1.5)/3,0,1)*100;const c=v>=0?'var(--good)':'var(--bad)';return `<span class="tvbar" aria-hidden="true"><i style="width:${w}%;background:${c}"></i></span>`};
const lab2=v=>v>.6?'Applausi':v>.1?'Bene':v>-.3?'Tiepido':v>-.8?'Fatica':'Fischi';
function stage(m){const chips=[`<span class="tvp me">${sym(S.me)} <b>${E(me().leader)}</b><small>tu · ${E(pn(S.me))}</small></span>`].concat(m.riv.map(r=>`<span class="tvp">${sym(r)} <b>${E(S.P[r].leader)}</b><small>${E(pn(r))}</small></span>`));
 return `<div class="tvstage">${chips.join('')}</div>`}
function steps(m){const st=['Tema','Domande','Parole','Verdetto'];const cur=m.st==='topic'?0:(m.st==='close'?2:(m.st==='verdict'?3:1));
 return `<div class="tvsteps" aria-label="Fasi del dibattito">${st.map((s,i)=>`<span class="${i===cur?'on':i<cur?'ok':''}">${i+1}. ${s}</span>`).join('')}</div>`}
function tvHTML(m){
 const head=`<div class="kick">${m.mode==='duel'?'Duello TV':'Dibattito TV'}${m.st==='q'||m.st==='tone'||m.st==='target'||m.st==='res'?` · domanda ${m.i+1} di 3`:''}</div>`;
 let h=head+steps(m)+stage(m);
 if(m.st==='topic'){
  h+=`<h2>Su quale tema apri?</h2><p class="note">Il conduttore ti lascia scegliere il tema d’apertura. Un tema caldo e favorevole ti dà il vantaggio fin dall’inizio.</p><div class="stack" style="margin-top:10px">`+
  m.topics.map(i=>{const ax=AGENDA[i][1];const al=align(ax);const hot=Math.round(salShare(i)*100);return `<button class="btn" data-a="tvtopic" data-v="${i}"><b>${E(AGENDA[i][0])}</b><span>Caldo ora: ${hot}% del dibattito · ${al>=.6?'terreno favorevole per te':al>=.45?'terreno incerto':'terreno scomodo'}</span></button>`}).join('')+`</div>`}
 if(m.st==='q'){const q=DEB[m.qs[m.i]];
  h+=(m.topicNote&&m.i===0?`<p class="note">${E(m.topicNote)}</p>`:'')+`<h2>${E(q.q)}</h2><p class="note">Scegli la tua posizione. I tuoi elettori e quelli indecisi la giudicano subito; se stona con il tuo programma passi per incoerente.</p><div class="stack" style="margin-top:10px">`+
  q.o.map((o,i)=>`<button class="btn" data-a="tvans" data-v="${i}"><b>${E(o[0])}</b><span>${E(AXLAB[q.a][o[1]>0?1:0])}</span></button>`).join('')+`</div>`}
 if(m.st==='tone'){const q=DEB[m.qs[m.i]];
  h+=`<h2>Come lo dici?</h2><p class="note">Hai risposto: <b>«${E(q.o[m.pos][0])}»</b>. Ora scegli il tono: parla a pubblici diversi.</p><div class="stack" style="margin-top:10px">`+
  Object.entries(TONES).map(([k,t])=>`<button class="btn" data-a="tvtone" data-v="${k}"><b>${E(t.n)}</b><span>${E(t.d)}</span>${t.g.length?`<span class="mono">Parli a: ${E(t.g.map(g=>GN[g].name.toLowerCase()).join(', '))}</span>`:''}</button>`).join('')+`</div>`}
 if(m.st==='target'){h+=`<h2>Chi attacchi?</h2><div class="stack" style="margin-top:10px">`+m.riv.map(r=>{const af=atkAff(r);return `<button class="btn" data-a="tvtarget" data-v="${r}"><b>${E(S.P[r].leader)} · ${E(pn(r))}</b><span>${af>=.45?'I suoi elettori ti sono vicini: guadagni di più':af>=.25?'Effetto medio':'I suoi elettori sono lontani da te: guadagni poco'}</span></button>`}).join('')+`</div>`}
 if(m.st==='res'){const R=m.rounds[m.rounds.length-1];
  h+=`<h2>Come è andata</h2><div class="tvres"><p><b>Tu:</b> «${E(R.ans)}» · <i>${E(TONES[R.tone].n.toLowerCase())}</i></p><p class="note">${E(R.note)} ${E(R.tx)}</p><div class="tvrow"><span>Pubblico in studio</span>${bar(R.mine)}<b>${lab2(R.mine)}</b></div></div>`+
  R.lines.map(l=>`<div class="tvres"><p><b>${E(S.P[l.r].leader)}</b> risponde: «${E(l.t)}» ${l.same?'<span class="chip">come te</span>':'<span class="chip dn">posizione diversa</span>'}</p></div>`).join('')+
  `<button class="btn pri" data-a="tvnext" style="width:100%;margin-top:12px">${m.i<2?'Prossima domanda':'Passa alle parole finali'}</button>`}
 if(m.st==='close'){h+=`<h2>Le tue parole finali</h2><p class="note">Un minuto per chiudere: la frase che sceglierai arriva a gruppi diversi di elettori. Se non è coerente con la tua linea, suona falsa.</p><div class="stack" style="margin-top:10px">`+
  SLOG.map((s,i)=>`<button class="btn" data-a="tvclose" data-v="${i}"><b>«${E(s.t)}»</b><span>Parla a: ${E(s.g.map(g=>GN[g].name.toLowerCase()).join(', '))}</span></button>`).join('')+`</div>`}
 if(m.st==='verdict'){const R=m.res;const ids=['me',...m.riv].sort((a,b)=>R.share[b]-R.share[a]);
  h+=`<h2>Il voto finale del pubblico</h2><p class="note">Sondaggio lampo subito dopo la trasmissione: «Chi ha convinto di più?»</p><div class="stack" style="gap:8px;margin:10px 0">`+
  ids.map(i=>`<div class="tvv ${i==='me'?'me':''}"><div class="row sp"><b>${E(i==='me'?me().leader+' (tu)':S.P[i].leader)}</b><span class="mono">${Math.round(R.share[i]*100)}%</span></div><span class="tvbar big"><i style="width:${R.share[i]*100}%;background:${i==='me'?'var(--accent)':'var(--muted)'}"></i></span></div>`).join('')+`</div>`+
  `<p class="lead ${R.win==='me'?'ok':'ko'}"><b>${R.win==='me'?'Hai vinto il confronto.':E(S.P[R.win].leader)+' vince il confronto.'}</b></p>`+
  (m.closeNote?`<p class="note">${E(m.closeNote)}</p>`:'')+
  `<div class="lbl" style="margin-top:8px">Dove sono cambiati gli umori degli elettori</div><div class="row wrapr" style="gap:6px;margin:6px 0">${R.moves.map(([g,d])=>`<span class="chip ${d>=0?'up':'dn'}">${E(GN[g].name)} ${d>=.05?'▲▲':d>=.012?'▲':d<=-.05?'▼▼':d<=-.012?'▼':'='}</span>`).join('')}</div>`+
  `<button class="btn pri" data-a="tvend" style="width:100%;margin-top:10px">Torna alla campagna</button>`}
 return `<div class="modal" role="dialog" aria-modal="true"><div class="box tvbox">${h}</div></div>`}
const _rm=renderModal;
renderModal=function(){if(S&&S.modal&&S.modal.kind==='tv')return tvHTML(S.modal);return _rm.apply(this,arguments)};

if(typeof document!=='undefined'){const st=document.createElement('style');st.id='tvstyle';st.textContent=`
.tvbox .tvsteps{display:flex;gap:4px;margin:6px 0 10px;font-size:11.5px}
.tvbox .tvsteps span{flex:1;text-align:center;padding:4px 2px;border-radius:6px;background:var(--line);color:var(--muted)}
.tvbox .tvsteps span.on{background:var(--accent);color:var(--accent-ink);font-weight:700}
.tvbox .tvsteps span.ok{background:color-mix(in srgb,var(--good) 25%,var(--surface));color:var(--ink)}
.tvstage{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 12px}
.tvp{display:flex;align-items:center;gap:6px;padding:5px 9px;border:1px solid var(--line);border-radius:8px;background:var(--raised);font-size:13px}
.tvp small{display:block;color:var(--muted);font-size:11px}
.tvp.me{border-color:var(--accent);background:color-mix(in srgb,var(--accent) 10%,var(--surface))}
.tvres{margin:8px 0;padding:10px 12px;border:1px solid var(--line);border-radius:8px;background:var(--raised)}
.tvrow{display:flex;align-items:center;gap:10px;margin-top:6px;font-size:13px}
.tvbar{display:block;flex:1;height:10px;border-radius:5px;background:var(--line);overflow:hidden}
.tvbar.big{height:14px}
.tvbar i{display:block;height:100%;border-radius:5px}
.tvv.me b{color:var(--accent)}`;document.head.appendChild(st)}
})();
