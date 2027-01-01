/* ===== v186 (2): la manovra con emendamenti veri =====
   Prima gli alleati chiedevano solo «più fondi» a caso e l'opposizione c'era solo nell'esame voce per voce.
   Ora ogni partito legge la bozza e chiede quello che serve ai suoi elettori: più fondi a una voce, meno tasse, togliere un taglio, togliere una misura.
   Chi tiene ai conti dice anche dove prendere i soldi. Vale anche al contrario: in autunno emendi la manovra degli altri. */
(function(){
const E_=s=>esc(String(s)),ST='style="margin:4px 0;font-size:.92em;opacity:.82"',cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const vero=p=>!!(S.P[p]&&!S.P[p].np&&!S.P[p].abst&&!S.P[p].fixed&&p!=='TEC'&&(S.seats[p]||0)>0);
const gn=g=>{const x=GROUPS.find(q=>q.id===g);return x?x.name.toLowerCase().replace(/\biva\b/,'IVA'):g};
const n2=v=>Math.abs(v).toFixed(2).replace('.',',');
const bassa=s=>/^[A-Z]{2}/.test(s)?s:s.replace(/^./,c=>c.toLowerCase());
const sp=l=>!!SPEND[l.agg],corta=l=>l.nm.replace(/\s*\([^)]*\)/,'');
/* ---------- quanto piace a un partito un ritocco: [[voce, quanto], …] ---------- */
function gru(ch){const g={};ch.forEach(([k,v])=>{const l=BLK[k];if(l)Object.entries(l.fx).forEach(([q,w])=>g[q]=(g[q]||0)+w*v)});return expandG(g)}
const netto=ch=>ch.reduce((a,[k,v])=>a+(BLK[k]?(sp(BLK[k])?v:-v):0),0);
function utile(p,ch,g0){const P=S.P[p],g=gru(ch);if(g0)Object.entries(expandG(g0)).forEach(([k,v])=>g[k]=(g[k]||0)+v);let u=0;Object.keys(g).forEach(k=>u+=.35*gAff(p,k)*g[k]);
 const e=(P.pos[0]||0)/10,n=netto(ch);u-=n*5*e;/* chi vuole meno Stato gradisce meno spesa e meno tasse, chi ne vuole di più il contrario */
 ch.forEach(([k,v])=>{const l=BLK[k];if(!l)return;u+=sp(l)?-v*2*e:-v*2.5*e});return u}
function perche(p,ch,g0){const g=gru(ch);if(g0)Object.entries(expandG(g0)).forEach(([k,v])=>g[k]=(g[k]||0)+v);let b=null,m=.02;Object.entries(g).forEach(([k,v])=>{const w=gAff(p,k)*v;if(w>m){m=w;b=k}});return b?['aiuta '+gn(b),b]:netto(ch)<0?['tiene in ordine i conti',null]:['è una sua battaglia',null]}
/* ---------- le coperture: dove prendere i soldi, secondo chi chiede ---------- */
function copri(p,n,liv,evita){if(Math.abs(n)<.005)return null;let b=null,bu=-99;const e=S.P[p].pos[0]||0;
 BL.forEach(l=>{if(evita.includes(l.k))return;const s=sp(l);if(!s&&!['ti','pat','iva'].includes(l.agg))return;if(s&&(bdBase(l)+(liv[l.k]||0)<n*2||(liv[l.k]||0)<-.5))return;if(!s&&(e>4||(liv[l.k]||0)>.35))return;if(!s&&!/ti_big|ti_ires|pat_|iva_tab|iva_amb/.test(l.k))return;
  const v=s?-n:n,u=utile(p,[[l.k,v]])+(s?(e>0?.25:-.15):(e<0?.3:-.3))+RNG()*.35;if(u>bu){bu=u;b=[l.k,+v.toFixed(2)]}});return b}
const TX=(ch,cov)=>{const [k,v]=ch[0],l=BLK[k],q=n2(v)+'% del PIL';let t=sp(l)?(v>0?'Più fondi: ':'Meno spesa: '):(v<0?'Meno tasse: ':'Più entrate: ');t+=bassa(corta(l))+' ('+q+')';
 if(cov){const c=BLK[cov[0]];t+=sp(c)?(sp(l)?', presi da: ':', pagate con tagli a: ')+bassa(corta(c)):', con più entrate da: '+bassa(corta(c))}return t};
/* tutto quello che si può chiedere su una bozza: liv = livello di ogni voce nella bozza, cur = livello di oggi */
function proposte(p,liv,cur,meas,all){const P=S.P[p],e=P.pos[0]||0,L=[],def=E().def,quota=(S.seats[p]||0)/Math.max(1,CS()),q=all?(quota>.12?.15:.1):.1;
 BL.forEach(l=>{const d=(liv[l.k]||0)-(cur[l.k]||0),s=sp(l);
  /* difendere chi viene colpito */
  if(Math.abs(d)>=.04&&(s?d<0:d>0)){const ch=[[l.k,+(-d).toFixed(3)]],u=utile(p,ch);if(u>.1)L.push({t:'difendi',ch,u:u*1.25+.15,txt:(s?'Togliere il taglio a: ':'Togliere l’aumento di: ')+bassa(corta(l))+' ('+n2(d)+'% del PIL)'})}
  if((liv[l.k]||0)>(s?.7:99)||!s&&(liv[l.k]||0)<-.6||!s&&(bdBase(l)+(liv[l.k]||0)<q*1.5||l.k==='tl_irp'))return;
  const v=s?q:-q,ch=[[l.k,v]],u=utile(p,ch)+(s===(e<0)?.12:0);if(u>.12)L.push({t:'piu',ch,u})});
 (meas||[]).forEach(id=>{const m=BMK[id];if(!m||m.o.clause)return;const g={};Object.entries(m.g).forEach(([k,v])=>g[k]=-v*.5);const ch=Object.entries(m.lines).map(([k,v])=>[k,-v]),u=utile(p,ch,g)-((m.o.one||0)+(m.o.ext||0))*1.5;if(u>.25)L.push({t:'misura',id,ch,g,u:u+.1,txt:'Togliere la misura «'+m.nm+'»'})});
 L.sort((a,b)=>b.u-a.u);return L}
const scegli=(L,us)=>{const V=L.filter(x=>!us.has(x.t==='misura'?'m:'+x.id:x.ch[0][0])).slice(0,4);if(!V.length)return null;let r=RNG()*V.reduce((a,x)=>a+x.u,0);for(const x of V){r-=x.u;if(r<=0)return x}return V[0]};
function veste(p,x,liv,all,ev){const def=E().def,e=S.P[p].pos[0]||0,n=netto(x.ch);let cov=null;
 if(x.t==='piu'&&(def>2.8||e>=3||RNG()<.35))cov=copri(p,Math.abs(n),liv,[x.ch[0][0],...(ev||[])]);
 const w=perche(p,x.ch,x.g),[k,amt]=x.ch[0]||[null,0];
 return {n186:1,p,t:x.t,id:x.id,k:k?BLK[k].agg:'alt',line:k,amt,ch:x.ch,cov,txt:x.txt||TX(x.ch,cov),why:w[0],g:w[1],bonus:+clamp((all?1.3:1.2)+x.u*.8,all?1.4:1.2,all?2.6:2.8).toFixed(2),acc:null,con:[]}}
const alleati=()=>[...new Set(govPartners())].filter(p=>p!==S.gov.pm&&vero(p));
const fuori=()=>PIDS().filter(p=>p!==S.gov.pm&&govRole(p)<=0&&vero(p)).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0));
const livelli=()=>{const e=bdEff(),o={};BL.forEach(l=>o[l.k]=e[l.k]);return o},oggi=()=>{const o={};BL.forEach(l=>o[l.k]=bdCur(l));return o};
function scrivi(liv,cur,meas,no){const out=[],us=new Set(),cv=[];const uno=(p,all)=>{const x=scegli(proposte(p,liv,cur,meas,all),us);if(!x)return;
  /* chi vuole difendere la stessa cosa firma insieme */const a=veste(p,x,liv,all,cv);if(a.cov)cv.push(a.cov[0]);a.op=all?0:1;if(all&&x.t!=='piu')a.rossa=x.u>1?1:0;us.add(x.t==='misura'?'m:'+x.id:x.ch[0][0]);
  PIDS().filter(q=>q!==p&&q!==no&&vero(q)&&(govRole(q)>0)===!!all&&!us.has('p'+q)).forEach(q=>{if(a.con.length<2&&utile(q,a.ch,x.g)>.9*x.u&&RNG()<.5){a.con.push(q);us.add('p'+q)}});out.push(a);us.add('p'+p)};
 alleati().filter(p=>p!==no).slice(0,5).forEach(p=>{if(!us.has('p'+p))uno(p,1)});
 const big=alleati().filter(p=>p!==no&&(S.seats[p]||0)/CS()>.15)[0];if(big&&RNG()<.5)uno(big,1);
 let n=0;fuori().filter(p=>p!==no&&(S.seats[p]||0)/CS()>=.04).forEach(p=>{if(n<3&&!us.has('p'+p)){uno(p,0);n++}});return out.sort((a,b)=>a.op-b.op)}
const _bd=budgetDemands;budgetDemands=function(){if(!S.gov)return [];try{const a=[livelli(),oggi(),S.pbd?S.pbd.meas:bdMeas()];return (window.COR209?COR209.manovra(...a):[]).concat(scrivi(...a,S.me))}catch(e){console.log('206',e.message);return _bd.apply(this,arguments)}};
/* ---------- la bozza cambia davvero, voce per voce ---------- */
const righe=x=>x.n186?(x.cov?[...x.ch,x.cov]:x.ch):x.line?[[x.line,x.amt]]:[];
function applica(m){if(!m||!S.pbd)return;if(!m.man0){m.man0={...S.pbd.man};m.meas0=[...S.pbd.meas]}const man={...m.man0};let meas=m.meas0;
 m.dem.forEach(x=>{if(x.acc!==true)return;if(x.t==='misura'){meas=meas.filter(i=>i!==x.id);return}righe(x).forEach(([k,v])=>{const l=BLK[k];if(l)man[k]=+((man[k]!=null?man[k]:bdCur(l))+v).toFixed(4)})});S.pbd={...S.pbd,man,meas}}
const _bw=budgetWithDem;budgetWithDem=function(m){if(!m.dem.some(x=>x.n186))return _bw.apply(this,arguments);applica(m);const d={...m.d};m.dem.forEach(x=>{if(x.acc===true)righe(x).forEach(([k,v])=>{const l=BLK[k];if(l)d[l.agg]=clamp(+(d[l.agg]+v).toFixed(4),-4,4)})});return d};
const _dl=demLabel;demLabel=function(x){return x.n186?x.txt:_dl.apply(this,arguments)};
/* le voci si registrano come sono uscite dall'aula, non come stavano nella bozza */
const _bc=bdCommit;bdCommit=function(){const i=S.inSubmit;S.inSubmit=true;try{return _bc.apply(this,arguments)}finally{S.inSubmit=i;S.ui.bd2={};S.ui.bd2m={}}};
/* il voto: chi è accolto si avvicina, chi riceve una promessa un po' meno, l'alleato respinto si allontana */
const odg=()=>window.COMM204?COMM204.odg():.5;
function umori(m,auto){const o={};m.dem.forEach(x=>{if(x.cor)return;const v=x.acc===true?x.bonus||1.5:x.acc==='odg'?(x.bonus||1.5)*odg():x.op?0:x.acc===false||auto?(x.rossa?-2.2:-1.5):0;if(v)[x.p,...(x.con||[])].forEach((p,i)=>o[p]=(o[p]||0)+v*(i?.8:1))});return o}
budgetFinal=function(fid){const m=S.modal;if(!m||m.kind!=='manovra')return;const need=fid?2:1;if(S.cap<need||S.budgetTry===S.t)return;
 const d=budgetWithDem(m);S.bdem=umori(m,1);let u=0;
 if(window.COR209)COR209.esito(m.dem);
 m.dem.forEach(x=>{if(x.acc==='odg')u++;if(x.cor)return;[x.p,...(x.con||[])].forEach(p=>{const q=S.gov.psat[p];if(!x.op&&q!=null)S.gov.psat[p]=clamp(q+(x.acc===true?3:x.acc==='odg'?-.5:x.rossa?-5:-4),0,100);if(x.op&&x.acc===true)try{bump(p,S.me,5)}catch(e){}})});
 if(u)S.odg204=[...(S.odg204||[]).filter(t=>S.t-t<4),...Array(u).fill(S.t)];
 if(fid){S.cap--;govPartners().forEach(p=>{if(p!==S.me&&S.gov.psat[p]!=null)S.gov.psat[p]=clamp(S.gov.psat[p]-4,0,100)})}
 S.modal=null;const si=m.dem.filter(x=>x.acc===true);submitBudget(d,{fid});S.bdem=null;
 if(si.length&&S.budgetT===S.t)logm('Nella manovra entrano '+si.length+(si.length===1?' emendamento: ':' emendamenti: ')+si.map(x=>bassa(x.txt)+' ('+(x.cor?x.cn:pn(x.p))+')').join('; ')+'.')};
/* ---------- la finestra ---------- */
const vt=(p,l)=>{const s=support(p,l);return s>1?1:s<-1?-1:0},DV={1:'a favore',0:'astensione','-1':'contro'};
function prova(m,i,v){const a=m.dem[i].acc;m.dem[i].acc=v;const d=budgetWithDem(m),pv=budgetPreview(d);S.bdem=umori(m);const o={};PIDS().filter(p=>p!==S.me&&vero(p)).forEach(p=>o[p]=vt(p,pv.law));S.bdem=null;m.dem[i].acc=a;budgetWithDem(m);return {o,def:pv.defChange}}
function riga(m,i){const x=m.dem[i],ap=S.ui.em206===i,b=(v,t,on)=>`<button class="btn sm ${on?'on pri':''}" data-a="bdem" data-v="${i}:${v}">${t}</button>`;
 const st=x.acc===true?'<span class="chip up">Accolto</span>':x.acc==='odg'?'<span class="chip">Promesso</span>':x.acc===false?'<span class="chip dn">Respinto</span>':'<span class="chip">Da decidere</span>';
 let h=`<div style="border-top:1px solid var(--line);padding:8px 0"><button type="button" data-a="bdem" data-v="${i}:apri" aria-expanded="${ap}" style="display:flex;gap:8px;align-items:flex-start;width:100%;text-align:left;background:none;border:0;padding:4px 0;color:inherit;font:inherit;min-height:44px;cursor:pointer"><span style="flex:none">${sym(x.p)}</span><span style="flex:1;min-width:0"><b>${x.cor?E_(x.cn):[x.p,...(x.con||[])].map(p=>E_(pn(p))).join(', ').replace(/, ([^,]*)$/,' e $1')}</b>${x.rossa?' <span class="chip dn">Linea rossa</span>':''}<br>${E_(demLabel(x))}</span><span style="flex:none">${st}</span></button>`;
 if(ap){let c='';try{const A=prova(m,i,false),B=prova(m,i,true),su=[],giu=[];Object.keys(A.o).forEach(p=>{if(B.o[p]>A.o[p])su.push(p);else if(B.o[p]<A.o[p])giu.push(p)});const dd=B.def-A.def,f=(L,k)=>L.map(p=>`<span class="chip ${k}" style="white-space:normal">${E_(pn(p))}: ${DV[B.o[p]]} (${S.seats[p]||0})</span>`).join('');
   c=f(su,'up')+f(giu,'dn')+(!su.length&&!giu.length?'<span class="chip" style="white-space:normal">nessun voto cambia</span>':'')+`<span class="chip ${dd>.004?'dn':dd<-.004?'up':''}">${Math.abs(dd)<.005?'deficit uguale':'deficit '+(dd>0?'+':'−')+n2(dd)+'%'}</span>`}catch(e){}
  h+=`<p ${ST}>${E_(cap(x.why||'è una sua battaglia'))}.${x.rossa?' Se la respingi se la lega al dito.':''}</p><div class="row wrapr" style="gap:5px;margin:6px 0"><span class="note">Se lo accogli:</span>${c}${x.op&&!x.cor&&window.COR209?COR209.chipOp(x):''}</div><div class="row wrapr" style="gap:6px">${b('0','Respingi',x.acc===false)}${b('odg','Prometti',x.acc==='odg')}${b('1','Accogli',x.acc===true)}</div>`}
 return h+'</div>'}
manovraModal=function(m){const d=budgetWithDem(m),pv=budgetPreview(d);S.bdem=umori(m);const v1=voteLaw(pv.law,null,{prev:true}),vf=voteLaw(pv.law,null,{fid:true});S.bdem=null;const nd=E().def+pv.defChange,A=m.dem.map((x,i)=>i).filter(i=>!m.dem[i].op&&!m.dem[i].cor),O=m.dem.map((x,i)=>i).filter(i=>m.dem[i].op),K=m.dem.map((x,i)=>i).filter(i=>m.dem[i].cor);
 const g=(t,L)=>L.length?`<div style="margin:12px 0 4px"><b>${t}</b></div>`+L.map(i=>riga(m,i)).join(''):'';
 return `<div class="kick">Sessione di bilancio</div><h2>La manovra in Parlamento</h2><p class="lead" style="margin:10px 0">${m.dem.length?'Tutti vogliono cambiare qualcosa. Tocca una richiesta per vedere chi conquisti e che cosa fa al deficit.':'Nessuno presenta emendamenti: la manovra va in aula così com’è.'}</p>${g('Il tuo partito',K)}${g('Alleati',A)}${g('Opposizione',O)}
 ${m.dem.length?`<p ${ST}>«Prometti» lascia la manovra com’è e vale ${Math.round(odg()*100)}% di un sì: dopo ogni promessa, per un anno, le altre pesano meno.</p>`:''}
 <div class="row sp" style="margin-top:12px"><span>Deficit stimato</span><b class="mono ${nd>3?'ko':''}">${fmt1(nd)}%</b></div>${voteBar(v1)}${v1.reb?`<p class="note wa">Ribelli attesi: circa ${v1.reb}.</p>`:''}
 <div class="stack" style="margin-top:12px"><button class="btn pri" data-a="bvote" data-v="n" ${S.cap<1?'disabled':''}>Metti ai voti · 1</button>${S.const.head!=='pres'?`<button class="btn" data-a="bvote" data-v="fid" ${S.cap<2?'disabled':''}>Con la questione di fiducia · 2 <span class="muted">(${vf.pass?'passa':'non passa'})</span></button>`:''}<button class="btn" data-a="bda" data-v="open" ${S.cap<2?'disabled':''}>Esame in aula voce per voce · 2 <span class="muted">(ogni voce e ogni emendamento ha il suo voto)</span></button><button class="btn" data-a="mclose">Torna alla bozza</button></div>`};
/* ---------- 2. in autunno la manovra degli altri ---------- */
const autunno=()=>QT4(S.t)===3,attiva=()=>!!(S.gov&&S.gov.pm!==S.me&&!CO().city&&S.P[S.gov.pm]&&(!S.regime||S.regime==='dem')&&S.seats);
/* a saldo zero: sposta soldi, non cambia il deficit. Chi governa dà ai suoi e prende agli altri */
function bozzaAI(){const pm=S.gov.pm,P=S.P[pm],cur=oggi(),q=.1,L=[];if(!P||!P.pos)return null;
 const C1=BL.map(l=>{const s=sp(l),v=s?q:-q,lv=cur[l.k]||0;if(l.k==='tl_irp'||(s?lv>.5:bdBase(l)+lv<.2||lv<-.35))return null;return [l.k,v,utile(pm,[[l.k,v]])+RNG()*.5]}).filter(Boolean).sort((a,b)=>b[2]-a[2]).slice(0,2);
 const C2=BL.map(l=>{const s=sp(l),v=s?-q:q,lv=cur[l.k]||0;if(C1.some(x=>x[0]===l.k)||l.k==='tl_irp'||(s?lv<-.35||bdBase(l)+lv<.3:lv>.4))return null;return [l.k,v,utile(pm,[[l.k,v]])+RNG()*.5]}).filter(Boolean).sort((a,b)=>b[2]-a[2]).slice(0,2);
 C1.concat(C2).forEach(([k,v])=>L.push([k,v]));return L.length===4?L:null}
function presenta(){const L=bozzaAI();if(!L)return;const cur=oggi(),liv={...cur};L.forEach(([k,v])=>liv[k]=(liv[k]||0)+v);let am=[];try{am=scrivi(liv,cur,[],S.me).slice(0,4)}catch(e){console.log('206b',e.message)}
 S.man206={t:S.t,pm:S.gov.pm,v:L,am,mio:[],n:0};logm(pn(S.gov.pm)+' presenta la legge di bilancio: '+frase(L)+'.')}
const frase=L=>{const su=L.filter(([k,v])=>(sp(BLK[k])?v:-v)>0),giu=L.filter(([k,v])=>(sp(BLK[k])?v:-v)<0),n=([k,v])=>(sp(BLK[k])?'':v<0?'meno tasse su ':'più tasse su ')+bassa(corta(BLK[k]));
 const a=su.filter(x=>sp(BLK[x[0]])),b=su.filter(x=>!sp(BLK[x[0]])),c=giu.filter(x=>sp(BLK[x[0]])),e=giu.filter(x=>!sp(BLK[x[0]])),z=[];if(a.length)z.push('più fondi a '+a.map(n).join(' e '));if(b.length)z.push(b.map(n).join(' e '));if(c.length)z.push('tagli a '+c.map(n).join(' e '));if(e.length)z.push(e.map(n).join(' e '));return z.join('; ')};
const probM=(ch,p,all)=>{const pm=S.gov.pm,mg=govPartners().concat(pm).reduce((a,q)=>a+(S.seats[q]||0),0)/Math.max(1,CS());return clamp((all?.48:.22)+utile(pm,ch)*.3-Math.max(0,netto(ch))*1.5+(mg<.53?.12:0)+(all&&(S.gov.psat[p]??55)<40?.12:0)+((S.P[p].ch||5)-5)*.02,.05,.9)};
function unisciV(L,ch){const o={};L.concat(ch).forEach(([k,v])=>o[k]=+((o[k]||0)+v).toFixed(3));return Object.entries(o).filter(x=>Math.abs(x[1])>.004)}
/* una voce non può scendere sotto zero né crescere all'infinito */
const sta=(L,ch)=>unisciV(L,ch).every(([k,v])=>{const t=((S.bl||{})[k]||0)+v;return Math.abs(t)<=1&&bdBase(BLK[k])+t>=.02});
function chiudi(){const m=S.man206;if(!m||m.ok||S.t<=m.t)return;if(!S.gov||S.gov.pm!==m.pm){S.man206=null;return}m.ok=1;
 m.am.forEach(a=>{const ch=a.cov?[...a.ch,a.cov]:a.ch;a.esito=sta(m.v,ch)&&RNG()<probM(ch,a.p,!a.op)?1:0;if(a.esito)m.v=unisciV(m.v,ch)});
 const g=gru(m.v);S.bl=S.bl||{};m.v.forEach(([k,v])=>{const l=BLK[k];S.bl[k]=+((S.bl[k]||0)+v).toFixed(4);if(Math.abs(S.bl[k])<1e-6)delete S.bl[k];S.budget[l.agg]=+(S.budget[l.agg]+v).toFixed(4)});satG(g);econDerived();
 const si=m.am.filter(a=>a.esito);logm('Approvata la legge di bilancio di '+pn(m.pm)+': '+frase(m.v)+'.'+(si.length?' Passano emendamenti di '+[...new Set(si.map(a=>pn(a.p)))].join(', ')+'.':''));newsAdd('event',{t:'Approvata la manovra del governo',c:cap(frase(m.v))},1.2)}
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{if(S&&!S.preview&&S.screen!=='campaign'&&attiva()&&autunno())presenta()}catch(e){console.log('206n',e.message)}return r};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&S.gov&&!S.over&&S.screen!=='campaign'){chiudi();if(attiva()&&autunno()&&(!S.man206||S.man206.t!==S.t))presenta()}}catch(e){console.log('206q',e.message)}return r};
const socio=()=>!!(S.gov&&(S.gov.cab.includes(S.me)||S.gov.sup.includes(S.me)));
function mie(m){if(m.L&&m.Ln===m.n)return m.L;const cur=oggi(),liv={...cur};m.v.forEach(([k,v])=>liv[k]=(liv[k]||0)+v);const fatti=new Set(m.mio.map(x=>x.k));
 m.L=proposte(S.me,liv,cur,[],1).filter(x=>!fatti.has(x.ch[0][0])).slice(0,4).map(x=>{const a=veste(S.me,x,liv,1),ch=a.cov?[...a.ch,a.cov]:a.ch;return {ch,k:x.ch[0][0],txt:a.txt,w:a.why,g:a.g,p:+probM(ch,S.me,socio()).toFixed(2)}});m.Ln=m.n;return m.L}
function pannello(){const m=S.man206;if(!m||!attiva()||m.t!==S.t||m.ok)return '';const ap=S.ui.ma206;
 let h=`<div class="card" id="ma206" style="margin-bottom:12px"><h3>La manovra del governo</h3><p class="note">${E_(cap(frase(m.v)))}. Si vota a fine trimestre.</p>`;
 if(m.am.length)h+=`<div class="lbl" style="margin-top:8px">Gli altri chiedono</div>`+m.am.map(a=>`<p ${ST}><b>${E_(pn(a.p))}</b> (${a.op?'opposizione':'alleato'}): ${E_(bassa(a.txt))}</p>`).join('');
 m.mio.forEach(x=>h+=`<p ${ST}><span class="chip ${x.ok?'up':'dn'}">${x.ok?'Passato':'Respinto'}</span> Il tuo emendamento: ${E_(bassa(x.t))}</p>`);
 if(m.n<2)h+=`<div style="margin-top:8px"><button class="btn sm ${ap?'on':''}" data-a="ma206" data-v="apri" aria-expanded="${!!ap}">Scrivi un emendamento${m.n?' (ultimo)':''}</button></div>`;
 if(ap&&m.n<2){const L=mie(m);h+=L.length?L.map((x,i)=>`<div style="border-top:1px solid var(--line);padding:8px 0"><div>${E_(x.txt)}</div><p ${ST}>${E_(cap(x.w))}. Probabilità: <b>${Math.round(x.p*100)}%</b></p><button class="btn sm" data-a="ma206" data-v="${i}" ${S.cap<1?'disabled':''}>Presenta · 1</button></div>`).join(''):`<p ${ST}>La manovra ti va bene così: non c’è una modifica che ti convenga.</p>`}
 return h+'</div>'}
const _pp=apipePanel;apipePanel=function(){let h='';try{h=pannello()}catch(e){console.log('206p',e.message)}return h+_pp.apply(this,arguments)};
/* ---------- comandi ---------- */
const _ac=act;act=function(a,v){
 if(a==='bdem'){const m=S.modal,[i,o]=String(v).split(':');if(m&&m.kind==='manovra'&&m.dem[+i]){if(o==='apri')S.ui.em206=S.ui.em206===+i?null:+i;else m.dem[+i].acc=o==='1'?true:o==='odg'?'odg':false}render();return}
 if(a==='budget')S.ui.em206=null;
 if(a==='ma206'){const m=S.man206;if(!m||!attiva()){render();return}if(v==='apri'){S.ui.ma206=!S.ui.ma206;render();return}
  const x=mie(m)[+v];if(!x||S.cap<1||m.n>=2){render();return}S.cap--;m.n++;S.ui.ma206=null;const ok=sta(m.v,x.ch)&&RNG()<x.p;m.mio.push({t:x.txt,k:x.k,ok:ok?1:0});
  if(ok){m.v=unisciV(m.v,x.ch);ch(S.me,.1);if(x.g)gm(S.me,x.g,.015);logm('Nella manovra passa il tuo emendamento: '+bassa(x.txt)+'.')}else{ch(S.me,.02);logm('La maggioranza respinge il tuo emendamento alla manovra.')}
  render();return}
 return _ac.apply(this,arguments)};
/* le aliquote stanno solo nella riforma dell'imposta sul reddito: nel bilancio restano gli sconti */
{const m=BMK.irpef3;if(m){m.nm='Sconti sull’imposta sul reddito per il ceto medio';m.d='Detrazioni più alte: le aliquote non cambiano.'}}
/* IRES, IRAP e IMU esistono solo in Italia, e solo da un certo anno: altrove e prima si usa il nome comune */
{const qui=a=>{try{return !S||CID()==='IT'&&2026+Math.floor(S.t/4)>=a}catch(e){return true}},nome=(o,k,a,v)=>{if(!o||o[k]==null)return;const n=o[k];Object.defineProperty(o,k,{get:()=>qui(a)?n:v,enumerable:true,configurable:true})};
 nome(BLK.ti_ires,'nm',2004,'Imposta sugli utili delle imprese');nome(BLK.ti_irap,'nm',1998,'Tasse sul valore prodotto');nome(BLK.pat_imm,'nm',2012,'Imposte sugli immobili');
 nome(BMK.ires,'nm',2004,'Imposta sugli utili più bassa per chi reinveste');nome(BMK.irap,'nm',1998,'Meno tasse sul valore prodotto');const i=Object.values(BMK).find(m=>/IMU/.test(m.nm));if(i)nome(i,'nm',2012,'Taglio delle imposte sulle seconde case')}
window.MAN206={proposte,scrivi,utile,applica,umori,righe,bozzaAI,presenta,chiudi,mie,pannello,netto,gru,livelli,oggi,frase,veste,scegli,attiva,prova};
GUIDE131.push(()=>[['Gli emendamenti alla manovra','Quando porti la manovra in Parlamento, alleati e opposizione chiedono di cambiarla voce per voce: più fondi a chi li vota, meno tasse, oppure togliere un taglio o una misura che hai messo tu. Chi tiene ai conti dice anche dove prendere i soldi. Tocca una richiesta per vedere quali voti si spostano e che cosa succede al deficit. Una linea rossa è la difesa di chi colpisci: respingerla costa di più.'],['La manovra degli altri','Quando governano altri, in autunno trovi la loro legge di bilancio in cima alla sezione Leggi. Sposta soldi da una voce all’altra senza cambiare il deficit, e ogni governo favorisce i suoi elettori. Puoi scrivere fino a due emendamenti: vedi prima la probabilità che passino.']]);
})();
