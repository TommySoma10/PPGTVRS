/* ===== v120: moneta nazionale e banca centrale ===== */
(function(){
const NAMES_={IT:['Lira','₤'],DE:['Marco','DM'],FR:['Franco','FF'],ES:['Peseta','Pta'],GR:['Dracma','₯'],PT:['Escudo','Esc'],NL:['Fiorino','ƒ'],AT:['Scellino','öS'],BE:['Franco belga','FB'],IE:['Sterlina irlandese','IR£'],FI:['Marco finlandese','mk']};
const OWN={'CHF':'Franco svizzero','£':'Sterlina','$':'Dollaro','zł':'Złoty','Kč':'Corona ceca','lei':'Leu romeno','kr':'Corona','C$':'Dollaro canadese','¥':'Yen','CHF':'Franco svizzero'};
const GOV={falco:['Falco','alza il tasso presto: meno inflazione, meno crescita',.12],neutro:['Equilibrato','segue l’inflazione',0],colomba:['Colomba','tiene il tasso basso: più lavoro, più rischio di inflazione',-.12]};
const origCur={};
const euro=()=>isEuro();
const none=()=>!!S&&S.moneyKind==='keep';
function M_(){
 if(!S.mon){const base=(origCur[S.cid]!=null?origCur[S.cid]:CO().cur)||'';
  S.mon={fx:100,res:10,cbh:15,indep:true,gov:'neutro',target:2,regime:S.moneyKind==='peg'?'peg':'float',rate:null,cred:75,capctl:false,sym:base,name:MON135.nm()||OWN[base]||'Moneta nazionale',hist:[],t:-999,q:{}}}
 return S.mon}
window.monState=M_;
/* quando si lascia l'euro nasce la moneta nazionale */
function exitSetup(){const m=M_(),n=NAMES_[CID()]||MON135.old()||['Nuova moneta','¤'];m.name=n[0];m.sym=n[1];m.fx=88;m.cred=55;m.res=8;m.regime='float';m.fdebt=.35;m.indep=true;
 E().shockI+=2.5;logm('Torna la '+m.name+': conversione alla pari e subito una svalutazione del 12%.')}
const usable=()=>!euro()&&!none();
const can=(cost)=>S.gov&&S.gov.pm===S.me&&S.cap>=cost;
const once=k=>{const m=M_();return (m.q[k]??-999)!==S.t};
const used=k=>{M_().q[k]=S.t};
/* --- ogni trimestre --- */
const _es=econStep;
econStep=function(){
 let p0=null;try{p0=E().pol}catch(e){}
 const r=_es.apply(this,arguments);
 try{
  if(!S)return r;
  if(S.intl&&S.intl.euro)S.eurJ=1;
  if(S.intl&&(CO().euro||S.eurJ)&&!S.intl.euro&&!S.monExit){S.monExit=1;exitSetup()}
  if(S.intl&&S.intl.euro){if(S.mon&&S.monExit){S.monExit=0;S.mon=null}return r}
  if(none())return r;
  const m=M_(),e=E(),world=2.5,old=m.fx;
  if(m.regime==='peg'){e.pol=clamp(2+Math.max(0,premium()-100)/150,0,14);
   const press=Math.max(0,e.i-3)*.8+Math.max(0,premium()-150)/120+(m.capctl?-1:0)+Math.max(0,e.def-4)*.2;m.res=clamp(m.res-press+(press<=0?.3:0),0,40);
   if(m.res<=0){m.regime='float';m.fx*=.75;m.cred=Math.max(5,m.cred-30);M().prem+=80;logm('Riserve finite: il cambio fisso salta e la '+m.name+' perde un quarto del valore.');openModal({kind:'msg',kick:'Mercati',t:'Crisi valutaria',tx:'Le riserve sono finite. Il cambio fisso salta: la moneta crolla e i prezzi delle importazioni salgono.'})}
  }else{
   if(!m.indep&&m.rate!=null)e.pol=m.rate;
   else e.pol=clamp(e.pol+GOV[m.gov][2]-.04*(m.target-2),0,polMax());
   const noise=gauss()*(m.regime==='managed'?.6:1.6)*(m.capctl?.5:1);
   const carry=(e.pol-e.i)-(world-2);
   m.fx=clamp(m.fx*(1+(.45*carry-Math.max(0,premium()-100)/220*(m.capctl?.4:1)+(m.cred-75)*.02+noise+.08*(100-m.fx))/100),20,220);
  }
  const d=(m.fx-old)/old*100;
  e.shockI+=-d*.03;e.dem+=-d*.025;
  /* inflazione fuori controllo: i mercati chiedono di più e l’economia si inceppa */
  if(e.i>6){M().prem+=Math.min(40,(e.i-6)*3);e.dem-=Math.min(1.2,(e.i-6)*.05)}
  if(m.fdebt&&d)e.debt*=1+m.fdebt*(-d/100);
  if(!m.indep){const real=e.pol-e.i;m.cred=clamp(m.cred+(real<0?-2.5:real>1?1:-.5),5,100);if(real<0)e.shockI+=-real*.08*(1.4-m.cred/100)}
  else m.cred=clamp(m.cred+(Math.abs(e.i-m.target)<1?1.2:e.i>m.target+3?-1.5:.3),5,100);
  /* credibilità bassa: aspettative d'inflazione più alte */
  if(m.cred<45)e.shockI+=(45-m.cred)*.006;
  if(m.capctl){M().gpot-=.01;M().prem+=1}
  /* gli utili della banca centrale tornano allo Stato */
  e.seign=m.cbh*.02;
  m.hist.push({t:S.t,fx:m.fx,pol:e.pol,i:e.i});if(m.hist.length>40)m.hist.shift();
 }catch(x){console.log('mon',x.message)}
 return r};
const _ed=econDerived;
econDerived=function(){_ed.apply(this,arguments);try{if(S&&S.mon&&usable()){const e=E(),s=S.mon.cbh*.02;e.seign=s;e.rev+=s;e.def-=s}else E().seign=0}catch(x){}};
/* il simbolo della moneta segue la partita in corso */
const _r=render;
render=function(){try{if(S&&S.cid&&CO()){const c=CO();if(origCur[S.cid]==null)origCur[S.cid]=c.cur;c.cur=c.mon?'€':(S.mon&&usable())?S.mon.sym:origCur[S.cid]}}catch(x){}return _r.apply(this,arguments)};
/* --- comandi --- */
function doit(k,v){
 const m=M_(),e=E();let msg='';
 if(!usable()||!(S.gov&&S.gov.pm===S.me))return;
 const pay=c=>{if(S.cap<c){msg='Serve '+c+' di capitale politico.';return false}S.cap-=c;return true};
 if(k==='rate'){if(m.indep){msg='La banca centrale è indipendente: il tasso lo decide lei.'}else if(m.regime==='peg'){msg='Con il cambio fisso il tasso serve a difendere la parità.'}else{const base=m.rate==null?e.pol:m.rate;m.rate=clamp(Math.round((base+ +v)*4)/4,0,20);msg='Tasso fissato al '+m.rate.toFixed(2).replace('.',',')+'%. Vale dal prossimo trimestre.'}}
 else if(k==='gov'){if(m.gov===v)return;if(!once('gov')){msg='Il governatore è appena stato nominato.'}else if(pay(1)){m.gov=v;used('gov');msg='Nuovo governatore: '+GOV[v][0].toLowerCase()+'.'}}
 else if(k==='indep'){const sh=[S.gov.pm,...S.gov.cab,...S.gov.sup].reduce((a,p)=>a+(S.seats[p]||0),0)/Object.values(S.seats).reduce((a,b)=>a+b,0);
  if(sh<.5){msg='Serve la maggioranza in Parlamento.'}else if(pay(3)){m.indep=!m.indep;if(!m.indep){m.rate=Math.round(e.pol*4)/4;m.cred=Math.max(5,m.cred-20);M().prem+=30;satG({cet:-3,imp:-2});logm('La banca centrale passa sotto il controllo del governo.')}else{m.rate=null;M().prem-=12;logm('La banca centrale torna indipendente.')}msg=m.indep?'Banca centrale indipendente.':'Ora il tasso lo decidi tu. I mercati non gradiscono.'}}
 else if(k==='target'){if(m.indep&&!once('target')){msg='L’obiettivo è già stato cambiato in questo trimestre.'}else if(pay(1)){m.target=clamp(m.target+ +v,0,6);used('target');msg='Obiettivo d’inflazione: '+m.target+'%.'}}
 else if(k==='qe'){if(!once('qe')){msg='Un solo intervento sui titoli a trimestre.'}else if(pay(1)){used('qe');if(+v>0){m.cbh=Math.min(90,m.cbh+3);M().prem-=25;e.dem+=.4;e.shockI+=.4*(1.6-m.cred/100);m.fx*=.97;if(!m.indep)m.cred=Math.max(5,m.cred-4);msg='La banca centrale compra titoli: rendimenti giù, moneta più debole, prezzi in salita.'}else{if(m.cbh<3){msg='La banca centrale non ha titoli da vendere.';S.cap++}else{m.cbh-=3;M().prem+=20;e.dem-=.35;e.shockI-=.3;m.fx*=1.025;msg='La banca centrale vende titoli: moneta più forte, credito più caro.'}}}}
 else if(k==='print'){if(m.indep){msg='Una banca indipendente non finanzia il deficit stampando moneta.'}else if(!once('print')){msg='Già fatto in questo trimestre.'}else if(pay(1)){used('print');e.debt=Math.max(0,e.debt-3);m.cbh=Math.min(90,m.cbh+3);e.shockI+=2.2*(1.7-m.cred/100);m.fx*=.93;m.cred=Math.max(5,m.cred-9);satG({pen:-4,lav:-3,pre:-3});msg='Il Tesoro stampa moneta per 3% di PIL: meno debito, ma inflazione e svalutazione.'}}
 else if(k==='fx'){if(m.regime==='peg'){msg='Con il cambio fisso usa svalutazione o rivalutazione.'}else if(!once('fx')){msg='Un solo intervento sul cambio a trimestre.'}else if(+v>0&&m.res<2){msg='Riserve insufficienti.'}else if(pay(1)){used('fx');m.fx*=+v>0?1.05:.95;m.res=clamp(m.res-2*+v,0,40);e.shockI+=+v>0?-.25:.25;e.dem+=+v>0?-.15:.15;msg=+v>0?'Vendi riserve per sostenere la moneta.':'Compri valuta estera: la moneta si indebolisce e l’export respira.';if(+v<0&&S.fp)S.fp.us=clamp(S.fp.us-3,0,100)}}
 else if(k==='regime'){if(v===m.regime)return;if(!once('regime')){msg='Il regime di cambio è appena cambiato.'}else if(v==='peg'&&m.res<5){msg='Per il cambio fisso servono riserve almeno al 5% del PIL.'}else if(pay(2)){used('regime');m.regime=v;if(v==='peg'){M().prem-=15;m.cred=Math.min(100,m.cred+10);m.rate=null}msg={float:'Cambio libero: decide il mercato.',managed:'Cambio controllato: oscilla di meno.',peg:'Cambio fisso: stabilità, ma le riserve devono reggere.'}[v];logm('Nuovo regime di cambio per la '+m.name+': '+msg)}}
 else if(k==='parity'){if(m.regime!=='peg'){return}if(!once('parity')){msg='La parità è appena stata cambiata.'}else if(pay(2)){used('parity');const d=+v;m.fx*=1+d/100;e.shockI+=-d*.15;e.dem+=-d*.06;m.res=clamp(m.res+(d<0?3:-2),0,40);m.cred=Math.max(5,m.cred-(d<0?12:2));msg=d<0?'Svalutazione del 10%: export più competitivo, prezzi più alti.':'Rivalutazione del 10%: prezzi più bassi, export in difficoltà.';if(m.fdebt)e.debt*=1+m.fdebt*(-d/100)}}
 else if(k==='capctl'){if(pay(2)){m.capctl=!m.capctl;if(m.capctl){M().prem+=20;satG({imp:-4,cet:-3});if(S.eu&&window.intlIn&&intlIn('eu'))S.eu.rel=clamp(S.eu.rel-10,0,100);msg='Controlli sui capitali: la moneta si calma, gli investimenti calano.'}else{M().prem-=10;satG({imp:3,cet:2});msg='Capitali di nuovo liberi.'}}}
 econDerived();S.ui.monMsg=msg}
const _act=act;
act=function(a,v){if(a==='mon'){const i=String(v).indexOf(':');doit(String(v).slice(0,i),String(v).slice(i+1));render();return}return _act.apply(this,arguments)};
/* --- schermata --- */
function monTab(){
 const e=E(),pm=S.gov&&S.gov.pm===S.me;
 if(euro())return `<div class="card span"><h3>La tua moneta è l’euro</h3><div class="kpis">${kpi('Tasso della BCE',fmt1(e.pol)+'%')}${kpi('Inflazione',fmt1(e.i)+'%','i')}</div><p class="note" style="margin-top:10px">Tasso, cambio e acquisti di titoli li decide la Banca centrale europea per tutta l’area: il governo non ha leve. Per averle devi uscire dall’euro (Politica → Esteri → organismi internazionali), con un costo alto e subito.</p></div>`;
 if(none())return `<div class="card span"><h3>Moneta altrui</h3><p class="note">Usi la moneta di un altro Stato senza accordo: non hai una banca centrale e non puoi decidere nulla.</p></div>`;
 const m=M_(),dis=pm?'':'disabled';
 const b=(k,v,label,sub,on)=>`<button class="btn ${on?'on':''}" data-a="mon" data-v="${k}:${v}" ${dis}><b>${label}</b>${sub?`<span>${sub}</span>`:''}</button>`;
 const spark=(key)=>{const h=m.hist.slice(-16);if(h.length<2)return '';const vs=h.map(x=>x[key]),lo=Math.min(...vs),hi=Math.max(...vs),r=hi-lo||1;return `<svg viewBox="0 0 100 28" preserveAspectRatio="none" style="width:100%;height:36px"><polyline fill="none" stroke="var(--accent)" stroke-width="2" vector-effect="non-scaling-stroke" points="${vs.map((v,i)=>(i*100/(vs.length-1)).toFixed(1)+','+(25-(v-lo)/r*22).toFixed(1)).join(' ')}"/></svg>`};
 let h=`<div class="grid g2"><div class="card span"><h3>${esc(m.name)} (${esc(MON135.mark()||m.sym)})</h3><div class="kpis">
 <div class="kpi"><div class="lbl">Valore (inizio = 100)</div><div class="n">${fmt0(m.fx)}</div>${spark('fx')}</div>
 <div class="kpi"><div class="lbl">Tasso ufficiale</div><div class="n">${fmt1(e.pol)}%</div>${spark('pol')}</div>
 <div class="kpi"><div class="lbl">Inflazione</div><div class="n">${fmt1(e.i)}%</div>${spark('i')}</div>
 ${kpi('Riserve in valuta',fmt1(m.res)+'% PIL')}${kpi('Credibilità',fmt0(m.cred)+'/100')}${kpi('Titoli in pancia alla banca',fmt0(m.cbh)+'% PIL')}</div>
 ${S.ui.monMsg?`<p class="note" style="margin-top:10px">${esc(S.ui.monMsg)}</p>`:''}${pm?'':'<p class="note">Sei all’opposizione: puoi solo guardare.</p>'}${m.fdebt?`<p class="note wa">Il ${fmt0(m.fdebt*100)}% del debito è rimasto in euro: se la moneta scende, il debito sale.</p>`:''}</div>
 <div class="card stack"><h3>${esc(MON135.bank(1))}</h3><p class="note">${m.indep?'Indipendente: fissa da sola il tasso per tenere l’inflazione vicina all’obiettivo.':'Controllata dal governo: il tasso lo decidi tu. Con tassi sotto l’inflazione la credibilità crolla.'}</p>
 ${b('indep','x',m.indep?'Mettila sotto il governo · 3':'Ridalle l’indipendenza · 3','Serve la maggioranza')}
 <div class="lbl">Tasso</div><div class="row" style="gap:8px">${b('rate','-0.5','− 0,5')}${b('rate','0.5','+ 0,5')}</div>${m.indep?'<p class="note">Bloccato finché la banca è indipendente.</p>':''}
 <div class="lbl">Governatore · 1</div><div class="opts">${Object.entries(GOV).map(([k,g])=>b('gov',k,g[0],g[1],m.gov===k)).join('')}</div>
 <div class="lbl">Obiettivo d’inflazione: ${m.target}% · 1</div><div class="row" style="gap:8px">${b('target','-1','− 1')}${b('target','1','+ 1')}</div></div>
 <div class="card stack"><h3>Cambio</h3><div class="opts">${b('regime','float','Libero · 2','Lo decide il mercato',m.regime==='float')}${b('regime','managed','Controllato · 2','Oscilla di meno',m.regime==='managed')}${b('regime','peg','Fisso · 2','Legato a una moneta forte: servono riserve',m.regime==='peg')}</div>
 ${m.regime==='peg'?`<div class="row" style="gap:8px">${b('parity','-10','Svaluta 10% · 2')}${b('parity','10','Rivaluta 10% · 2')}</div>`:`<div class="row" style="gap:8px">${b('fx','1','Sostieni la moneta · 1','Vendi 2% di riserve')}${b('fx','-1','Indeboliscila · 1','Compra valuta estera')}</div>`}
 ${b('capctl','x',m.capctl?'Togli i controlli sui capitali · 2':'Controlli sui capitali · 2','Frena le fughe, frena anche gli investimenti',m.capctl)}</div>
 <div class="card stack span"><h3>Creazione di moneta</h3><div class="opts">${b('qe','1','Compra titoli di Stato · 1','Rendimenti giù, inflazione e moneta più debole')}${b('qe','-1','Vendi titoli · 1','Il contrario')}${b('print','x','Stampa per pagare il debito · 1',m.indep?'Solo con la banca sotto il governo':'3% di PIL: pericoloso')}</div></div></div>`;
 return h}
window.monTab=monTab;
const _tabs=tabs;tabs=function(list){list=list.flatMap(t=>t[0]==='bil'?[t,['mon','Moneta']]:[t]);return _tabs(list)};
const _gp=govPan;govPan=function(){if(S&&S.tab==='mon')return monTab();return _gp()};
})();
