/* ===== v104: indipendenza di una regione e nascita di un nuovo Stato ===== */
(function(){
const LS='pp_states';
const ls={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const reg=()=>{try{return JSON.parse(ls.get(LS)||'[]')}catch(e){return []}};
reg().forEach(x=>{if(x&&x.key&&x.def&&!C[x.key])C[x.key]=x.def});
const tw=()=>S.t+(S.wk||0)/13;const pm=()=>S.gov&&S.gov.pm===S.me;
function cands(){
 const out=[];const sh=computeShares();const c=CO();const by={};
 c.parties.forEach(p=>{if(!p.only||p.only.length>2||p.np||p.fixed)return;p.only.forEach(r=>{const rg=c.regions.find(x=>x.id===r);if(!rg||rg.fixed)return;const s=(sh.reg[r]||{})[p.id]||0;(by[r]=by[r]||{rg,tot:0,ps:[]});by[r].tot+=s;by[r].ps.push([p.id,s])})});
 Object.entries(by).forEach(([r,o])=>{if(o.tot<.2)return;o.ps.sort((a,b)=>b[1]-a[1]);const mine=o.ps.find(x=>x[0]===S.me);out.push({p:(mine||o.ps[0])[0],r,share:o.tot,seats:o.rg.seats,rn:o.rg.name,mine:!!mine})});
 return out}
function support(r){const c=CO();const sh=computeShares().reg[r]||{};let y=0;
 c.parties.forEach(p=>{if(p.only&&p.only.includes(r)&&p.only.length<=2)y+=sh[p.id]||0});
 y+=Math.max(0,(50-(S.sat.rur||50))*.002)+(S.unrest||0)*.0008;return Math.max(.05,Math.min(.95,y*1.05))}
function startRef(r){S.sec={r,stage:'ref',due:tw()+1,p:S.me}}
function request(r){
 if(S.cap<3)return;S.cap-=3;const allow=S.gov&&S.gov.pm!==S.me&&(S.gov.cab.includes(S.me)||S.gov.sup.includes(S.me))?.65:.2;
 if(RNG()<allow){startRef(r);logm('Il governo concede il referendum sull’indipendenza.');S.ui.secMsg='Referendum concesso: si vota tra 13 settimane.'}
 else{S.sec={r,stage:'blocked',p:S.me};S.unrest=Math.min(100,(S.unrest||0)+8);logm('Il governo nega il referendum sull’indipendenza.');S.ui.secMsg='Il governo nega il referendum. Puoi proclamare l’indipendenza unilateralmente, a tuo rischio.'}}
function unilateral(r){
 if(S.cap<3)return;S.cap-=3;const y=support(r);const p=Math.max(.05,Math.min(.6,.1+(y-.5)*1.2+((S.mil||60)<50?.2:0)));
 if(RNG()<p){S.sec={r,stage:'terms',p:S.me,opts:{cur:'new',debt:'assume',name:regName(r)},unil:true};S.ui.secMsg='Lo Stato centrale non riesce a fermarti: definisci i termini.'}
 else{S.over={why:'La proclamazione unilaterale d’indipendenza viene stroncata: i leader sono arrestati e il partito è sciolto.'};S.screen='over'}}
const regName=r=>{const g=CO().regions.find(x=>x.id===r);return g?g.name:r};
function secTick(){
 const s=S.sec;if(!s)return;
 if(s.stage==='ref'&&tw()+1e-9>=s.due){const y=Math.max(.05,Math.min(.95,support(s.r)+gauss()*.03));
  if(y>.5){S.sec={...s,stage:'terms',opts:{cur:'new',debt:'assume',name:regName(s.r)},y};
   if(s.p===S.me)openModal({kind:'msg',kick:'Referendum',t:'Vince l’indipendenza ('+Math.round(y*100)+'%)',tx:'Gli elettori scelgono l’indipendenza. Definisci ora i termini dello Stato (scheda Partito).'});
   else{loseRegion(s.r,y)}}
  else{openModal({kind:'msg',kick:'Referendum',t:'Vince il No ('+Math.round((1-y)*100)+'%)',tx:'La regione resta nello Stato. Il fronte indipendentista esce indebolito.'});logm('Il referendum sull’indipendenza di '+regName(s.r)+' si chiude con il No.');if(S.P[s.p])S.P[s.p].base-=.15;S.sec=null}}}
function loseRegion(r,y){
 const c=CO();const tot=c.regions.reduce((a,x)=>a+x.seats,0);const sh=(c.regions.find(x=>x.id===r)||{seats:0}).seats/tot;
 E().dem-=sh*9;E().debt*=1/(1-sh*.5);satAll(-3);M().prem+=60*sh*3;ch(S.me,-.4);
 openModal({kind:'msg',kick:'Referendum',t:regName(r)+' lascia il Paese',tx:'Con il '+Math.round(y*100)+'% di Sì la regione diventa indipendente: perdi circa il '+Math.round(sh*100)+'% di popolazione e PIL. Il debito pesa di più.'});
 logm(regName(r)+' diventa indipendente.');S.sec=null}
function terms(k,v){if(S.sec&&S.sec.stage==='terms'){S.sec.opts[k]=v}}
function build(){
 const s=S.sec;if(!s||s.stage!=='terms')return;const base=CO();const r=base.regions.find(x=>x.id===s.r);const o=s.opts;
 const share=r.seats/base.regions.reduce((a,x)=>a+x.seats,0);const key='SEC'+Date.now();
 const nc=JSON.parse(JSON.stringify(base));const sh=computeShares().reg[s.r]||{};
 nc.name=o.name||regName(s.r);nc.base=base.base||base.id;nc.gdp=Math.round(base.gdp*share*1.1);
 nc.seats=Math.max(60,Math.round(r.seats*2.5));delete nc.seats2;nc.bicam=false;nc.regions=[{...r,seats:nc.seats}];nc.rcal=null;nc.cityIds=[];nc.scen=false;
 nc.chamber='Parlamento di '+nc.name;nc.short='Parlamento';delete nc.now;delete nc.coal;delete nc.landGov;
 nc.parties=base.parties.filter(p=>!p.fixed&&(!p.only||p.only.includes(s.r))).map(p=>({...p,only:p.only?p.only:undefined,tgt:Math.max(.5,(sh[p.id]||.01)*100)}));
 const tg=nc.parties.reduce((a,p)=>a+p.tgt,0);nc.parties.forEach(p=>{p.seats=Math.round(p.tgt/tg*nc.seats);p.s=0});
 nc.veto={};nc.gov={pm:s.p,cab:[],sup:[],sat:48};
 const e=JSON.parse(JSON.stringify(base.econ));e.debt=o.debt==='assume'?e.debt*.9:35;e.basePrem=(e.basePrem||5)+60+(o.debt==='assume'?0:120);nc.econ=e;
 if(o.cur==='keep'){nc.euro=false;nc.cur=base.cur;e.basePrem+=80}
 else if(o.cur==='peg'){nc.euro=false;nc.cur=(o.sym||'₡');e.basePrem+=30}
 else{nc.euro=false;nc.cur=o.sym||'Ǥ';e.basePrem+=50}
 MON135.born(nc,base,o);nc.t0=S.t;nc.elecT=S.t+3;nc.id=base.id;
 C[key]=nc;const L=reg();L.push({key,def:nc});ls.set(LS,JSON.stringify(L.slice(-6)));
 const pid=s.p;S.sec=null;const POPM={BR:213.5,KR:51.6,AR:46.5,AU:27.8,NZ:5.3,AL:2.36,SM:.034,LU:.69,IS:.4,AD:.09,MT:.57,RO:19,CZ:10.9,NO:5.6,CH:9.1,IT:59,DE:83,ES:48,UK:67,FR:68,NL:17.5,PL:38,GR:10.5,PT:10.3,AT:9,SE:10.4,BE:11.6,IE:5,CA:39,JP:125,US:335,DK:5.9,FI:5.6};const info={name:nc.name,pop:(POPM[base.id]||30)*share,gdp:nc.gdp,debt:e.debt,cur:nc.cur,seats:nc.seats};
 newGame(key,pid,'now');S.screen=S.gov?'gov':'ai';S.me=pid;S.regime='dem';S.moneyKind=s.opts&&s.opts.cur;
 S.intl={eu:0,euro:0,nato:0,wto:1};S.recog=s.unil?25:60;S.vetoParent=!!s.unil;S.regime='dem';
 const nm=info.name;logm('Nasce lo Stato di '+nm+'.');
 openModal({kind:'msg',kick:'Nuovo Stato',t:'Nasce '+nm,tx:'Popolazione '+info.pop.toFixed(1).replace('.',',')+' milioni · PIL '+info.gdp+' miliardi · debito ereditato '+Math.round(info.debt)+'% del PIL · valuta '+MON135.sy(C[key])+' · '+info.seats+' seggi in Parlamento. Fuori da UE, euro e NATO: dovrai chiedere l’adesione, con rapporti freddi con i vicini.'});
 render()}
function card(){
 const c=CO();const cs=cands();if(!cs.length&&!S.sec)return '';
 const s=S.sec;
 let h=`<div class="card span"><h3>Indipendenza regionale</h3>`;
 if(s&&s.stage==='terms'&&s.p===S.me){const o=s.opts;
  h+=`<p class="note">${esc(regName(s.r))} sceglie l’indipendenza. Definisci i termini del nuovo Stato.</p><div class="lbl">Nome</div><input type="text" id="secname" value="${esc(o.name)}" maxlength="28" style="max-width:260px">
  <div class="lbl" style="margin-top:8px">Valuta</div><div class="row wrapr" style="gap:5px">${[['keep','Continuare a usare la vecchia (senza banca centrale)'],['peg','Nuova valuta agganciata'],['new','Nuova valuta libera']].map(([k,t])=>`<button class="btn sm ${o.cur===k?'pri':''}" data-a="sectk" data-v="cur:${k}">${t}</button>`).join('')}</div>
  <div class="lbl" style="margin-top:8px">Debito pubblico</div><div class="row wrapr" style="gap:5px"><button class="btn sm ${o.debt==='assume'?'pri':''}" data-a="sectk" data-v="debt:assume">Assumi la tua quota</button><button class="btn sm ${o.debt==='repud'?'pri':''}" data-a="sectk" data-v="debt:repud">Ripudia il debito</button></div>
  <p class="note" style="margin-top:8px">Il nuovo Stato nasce fuori da UE, euro e NATO. Ripudiare il debito fa crollare la fiducia dei mercati; usare la vecchia valuta senza accordo aumenta il rischio di crisi bancaria.</p><button class="btn pri" data-a="secgo">Proclama lo Stato</button>`}
 else if(s&&s.stage==='ref'){h+=`<p class="note">Referendum in ${regName(s.r)}: mancano ${Math.max(0,Math.ceil((s.due-tw())*13-1e-9))} settimane. Sostegno stimato all’indipendenza: <b>${Math.round(support(s.r)*100)}%</b>.</p>`}
 else if(s&&s.stage==='blocked'&&s.p===S.me){h+=`<p class="note ko">Referendum negato dal governo centrale.</p><button class="btn sm" data-a="secuni" data-v="${s.r}" ${S.cap<3?'disabled':''}>Proclama l’indipendenza unilaterale · 3</button>`}
 else{
  h+=`<div class="stack">${cs.map(x=>`<div class="law"><div><b>${esc(x.rn)}</b> <span class="chip">Partiti regionali: ${Math.round(x.share*100)}% in regione</span><div class="note">Sostegno stimato all’indipendenza: ${Math.round(support(x.r)*100)}%.</div></div>${x.mine&&!pm()?`<button class="btn sm" data-a="secreq" data-v="${x.r}" ${S.cap<3?'disabled':''}>Chiedi il referendum · 3</button>`:''}${pm()?`<div class="row wrapr" style="gap:5px"><button class="btn sm" data-a="secaut" data-v="${x.r}:${x.p}" ${S.cap<2?'disabled':''}>Negozia autonomia · 2</button><button class="btn sm" data-a="secban" data-v="${x.r}" ${S.cap<1?'disabled':''}>Vieta il referendum · 1</button><button class="btn sm" data-a="secyes" data-v="${x.r}" ${S.cap<2?'disabled':''}>Concedi il referendum · 2</button></div>`:''}</div>`).join('')}</div>`}
 if(S.ui.secMsg)h+=`<p class="note" style="margin-top:6px">${esc(S.ui.secMsg)}</p>`;
 return h+'</div>'}
const _pt=partyTab;partyTab=function(){const h=_pt.apply(this,arguments);if(!S.gov)return h;let c=card();if(S.recog!=null)c+=`<div class="card span"><h3>Riconoscimento internazionale</h3><div class="row sp"><span class="note">Stati che riconoscono il tuo Paese</span><b class="mono">${Math.round(S.recog)}/100</b></div><div class="meter"><i style="width:${S.recog}%"></i></div><p class="note">Sotto 50 non puoi entrare in UE e NATO, lo spread è più alto e gli scambi più difficili. ${S.vetoParent?'Lo Stato da cui ti sei separato blocca l’ingresso nell’UE.':'La separazione concordata aiuta i riconoscimenti.'}</p><button class="btn sm" data-a="secdip" ${S.cap<2?'disabled':''}>Campagna diplomatica · 2</button></div>`;const i=h.lastIndexOf('</div>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&S.gov&&S.screen!=='over'){secTick();if(S.recog!=null){M().prem+=(100-S.recog)*.05;E().dem-=(100-S.recog)*.0015;S.recog=Math.min(100,S.recog+1)}}}catch(e){}return r};
const _wt=window.INTL_TICK;window.INTL_TICK=function(){if(_wt)_wt();secTick()};
const _act=act;
act=function(a,v){
 if(a==='secdip'){if(S.cap>=2){S.cap-=2;S.recog=Math.min(100,(S.recog||0)+8);if(S.vetoParent&&RNG()<.15){S.vetoParent=false;logm('Lo Stato di origine toglie il veto sull’adesione all’UE.')}}render();return}
 if(a==='secreq'){request(v);render();return}
 if(a==='secuni'){unilateral(v);render();return}
 if(a==='sectk'){const [k,x]=v.split(':');terms(k,x);const i=document.getElementById('secname');if(i&&S.sec&&S.sec.opts)S.sec.opts.name=i.value;render();return}
 if(a==='secgo'){const i=document.getElementById('secname');if(i&&S.sec&&S.sec.opts)S.sec.opts.name=i.value.trim()||S.sec.opts.name;build();return}
 if(a==='secaut'){const [r,p]=v.split(':');if(S.cap>=2){S.cap-=2;S.P[p].base-=.25;S.regGov[r]=(S.regGov[r]||0)+.1;M().cost+=.03;S.ui.secMsg='Intesa su più autonomia: il fronte indipendentista perde slancio. Costo di bilancio lieve.'}render();return}
 if(a==='secban'){if(S.cap>=1){S.cap--;S.unrest=Math.min(100,(S.unrest||0)+8);ch(S.me,-.15);S.ui.secMsg='Referendum vietato: la regione protesta, la tensione sale.'}render();return}
 if(a==='secyes'){if(S.cap>=2){S.cap-=2;S.sec={r:v,stage:'ref',due:tw()+1,p:S.me};S.ui.secMsg='Referendum concesso: si vota tra 13 settimane.';logm('Concesso un referendum sull’indipendenza di '+regName(v)+'.')}render();return}
 return _act.apply(this,arguments)};
})();
