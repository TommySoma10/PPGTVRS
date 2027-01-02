/* ===== v112: gestione economica dello Stato (conti, copertura delle leggi, evasione, Laffer, privatizzazioni, sostenibilità del debito) ===== */
(function(){
const E_=s=>esc(s);
const f2=x=>Math.abs(x)<.1&&x!==0?x.toFixed(2).replace('.',','):fmt1(x);
const tes=()=>{S.tes=S.tes||{rev:{},evas:.18,evas0:.18,priv:0,cd:{}};return S.tes};
const SKEYS=()=>Object.keys(SPEND),TKEYS=()=>Object.keys(TAX);
const mld2=x=>{const v=x*(CO().gdp||2000)/100;return (Math.abs(v)>=10?fmt0(v):fmt1(v))+' mld'};
/* --- curva di Laffer, evasione, dividendi delle partecipate cedute --- */
const _ed=econDerived;
econDerived=function(){
 _ed.apply(this,arguments);
 try{const e=E(),c=CO(),b=S.budget;const T=tes();let laf=0;
  TKEYS().forEach(k=>{const base=c.tax[k];if(!base)return;const x=(base+b[k])/base;if(x>1.05)laf+=base*Math.pow(x-1.05,1.5)*1.2;
   if(x<.95)laf-=base*Math.pow(.95-x,1.5)*.4});/* tagliare molto genera un po' di base imponibile in più */
  const evg=(T.evas0-T.evas)*.35*(c.tax.tl+c.tax.ti+c.tax.iva);
  e.laf=laf;e.evg=evg;e.rev=e.rev-laf+evg;e.def=e.interest-(e.rev-e.spend)}catch(x){}
};
/* --- qualità dei servizi: chi taglia (o investe) in modo stabile ne vede gli effetti nel tempo --- */
const _eq=endQuarter;
endQuarter=function(){const r=_eq.apply(this,arguments);
 try{if(S&&S.gov&&S.budget&&S.screen!=='over'){const T=tes();SKEYS().forEach(k=>{const dev=S.budget[k]-(T.rev[k]||0)*0;if(Math.abs(dev)>.1&&BFX[k]){const o={};Object.entries(BFX[k]).forEach(([g,v])=>o[g]=v*dev*.012);satG(o)}})}}catch(x){}
 return r};
/* --- copertura finanziaria delle leggi --- */
const covOf=id=>(S.cov&&S.cov[id])||{m:'def',k:'',sh:1};
function covEffects(m,k,amt){const o={};const dd=m==='sp'?-amt:amt;Object.entries(BFX[k]||{}).forEach(([g,v])=>o[g]=v*dd);return o}
window.covUI=function(l0,l){
 const cost=(l&&l.cost)||0;if(cost<=.004||S.passed.includes(l0.id))return '';
 const cv=covOf(l0.id);const id=l0.id;
 const btn=(m,k,sh,t,on)=>`<button class="btn sm ${on?'on pri':''}" data-a="cov" data-v="${id}:${m}:${k}:${sh}">${t}</button>`;
 let row2='';
 if(cv.m==='sp')row2=`<div class="row wrapr" style="gap:5px;margin-top:6px"><span class="note">Taglia:</span>${SKEYS().map(k=>btn('sp',k,cv.sh,E_(SPEND[k]),cv.k===k)).join('')}</div>`;
 if(cv.m==='tx')row2=`<div class="row wrapr" style="gap:5px;margin-top:6px"><span class="note">Aumenta:</span>${TKEYS().map(k=>btn('tx',k,cv.sh,E_(TAX[k]),cv.k===k)).join('')}</div>`;
 const sh=cv.m==='def'?0:cv.sh;const unc=cost*(1-sh);const amt=cost*sh;
 const fx=cv.m==='def'?{}:covEffects(cv.m,cv.k,amt);
 const fxs=Object.entries(fx).filter(x=>Math.abs(x[1])>.15).sort((a,b)=>Math.abs(b[1])-Math.abs(a[1])).slice(0,4).map(([g,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E_(GN[g]?GN[g].name:g)}</span>`).join('');
 const nd=E().def+unc*(1);
 return `<div class="card" style="margin:10px 0;padding:10px"><div class="lbl">Copertura finanziaria</div><p class="note" style="margin:4px 0 6px">La legge costa ${f2(cost)}% del PIL (${mld2(cost)}) l’anno. Come la finanzi?</p><div class="row wrapr" style="gap:5px">${btn('def','',1,'Con il deficit',cv.m==='def')}${btn('sp',cv.k&&cv.m==='sp'?cv.k:'alt',cv.sh,'Con tagli di spesa',cv.m==='sp')}${btn('tx',cv.k&&cv.m==='tx'?cv.k:'iva',cv.sh,'Con nuove imposte',cv.m==='tx')}</div>${row2}${cv.m!=='def'?`<div class="row wrapr" style="gap:5px;margin-top:6px"><span class="note">Quota coperta:</span>${btn(cv.m,cv.k,.5,'50%',cv.sh===.5)}${btn(cv.m,cv.k,1,'100%',cv.sh===1)}</div>`:''}<p class="note" style="margin:8px 0 2px">${unc>.004?`Resta scoperto ${f2(unc)}% del PIL (${mld2(unc)}): a regime il deficit sale a circa ${fmt1(nd)}%.`:'Coperta per intero: il deficit non peggiora.'}</p>${fxs?`<div class="row wrapr" style="gap:5px">${fxs}</div>`:''}</div>`};
const _ap=applyLaw;
applyLaw=function(l,byPlayer){
 const r=_ap.apply(this,arguments);
 try{const cv=l&&S.cov&&S.cov[l.id];const cost=(l&&l.cost)||0;
  if(cv&&cv.m!=='def'&&cost>0&&cv.k&&BFX[cv.k]){const amt=cost*cv.sh;S.covd=S.covd||{};
   if(cv.m==='sp'){M().cost-=amt;E().dem+=MULT[cv.k]*(-amt)*.8}else{M().rev+=amt;E().dem-=MULT[cv.k]*amt*.8}
   satG(covEffects(cv.m,cv.k,amt));S.covd[l.id]={m:cv.m,k:cv.k,amt};
   logm('Copertura di «'+lawName(l)+'»: '+(cv.m==='sp'?'tagli a '+SPEND[cv.k].toLowerCase():'più entrate da '+TAX[cv.k].toLowerCase())+' per '+f2(amt)+'% del PIL.')}}catch(x){}
 return r};
const _rl=revertLaw;
revertLaw=function(l,f){const r=_rl.apply(this,arguments);
 try{const d=l&&S.covd&&S.covd[l.id];if(d){if(d.m==='sp')M().cost+=d.amt;else M().rev-=d.amt;delete S.covd[l.id]}}catch(x){}
 return r};
/* il consenso dei partiti dipende da come si paga */
const _sup=support;
support=function(pid,l,proposer,opts){
 let s=_sup.apply(this,arguments);
 try{if(l&&S.cov&&S.cov[l.id]&&!S.passed.includes(l.id)&&pid!==S.me&&S.P[pid]){const cv=S.cov[l.id],cost=l.cost||0;if(cost>0){
  const p0=S.P[pid].pos[0];const unc=cost*(cv.m==='def'?1:1-cv.sh),amt=cv.m==='def'?0:cost*cv.sh;
  if(p0>=3&&unc>.1)s-=Math.min(3,unc*6);
  if(cv.m==='tx'){if(p0>=2)s-=Math.min(2.5,amt*8);else if(p0<=-2)s+=Math.min(1,amt*3)}
  if(cv.m==='sp'){if(p0<=-2)s-=Math.min(2.5,amt*8);else if(p0>=3)s+=Math.min(1,amt*3)}}}}catch(x){}
 return s};
/* --- scheda «Conti» --- */
function proj(){const e=E(),c=CO();const T=tes();let debt=e.debt,r=e.avgR;const pb=e.rev-e.spend;const g=(e.g+gpotEff())/2,i=e.i;const out=[debt];
 for(let q=1;q<=20;q++){r+=.08*(e.yld-r);const def=r*debt/100-pb;debt+=(def-debt*(g+i)/100)/4;if(q%4===0)out.push(debt)}return {out,pb,g,i}}
function row(l,v,k,note,cls){return `<tr><td>${l}${note?`<br><small class="muted">${note}</small>`:''}</td><td class="r ${cls||''}">${v}</td><td class="r"><small>${k}</small></td></tr>`}
function tesTab(){
 if(!S.gov)return '<div class="card">In attesa delle consultazioni…</div>';
 const e=E(),c=CO(),b=S.budget,T=tes();const pm=S.gov.pm===S.me;
 const kpi=(l,v,s)=>`<div class="kpi"><div class="lbl">${l}</div><div class="n">${v}</div>${s?`<small class="muted">${s}</small>`:''}</div>`;
 const pb=e.rev-e.spend;
 let h=`<div class="grid g2"><div class="card span"><h3>Conti dello Stato</h3><div class="row wrapr" style="gap:14px">${kpi('Saldo',(e.def<=0?'+':'−')+f2(Math.abs(e.def))+'%',mld2(Math.abs(e.def)))}${kpi('Saldo primario',(pb>=0?'+':'−')+f2(Math.abs(pb))+'%',mld2(Math.abs(pb)))}${kpi('Debito',fmt1(e.debt)+'%','del PIL')}${kpi('Interessi',f2(e.interest)+'%',mld2(e.interest))}${kpi('Rendimento 10 anni',f2(e.yld)+'%','spread '+fmt0(premium())+' pb')}</div></div>`;
 const tr=[];
 TKEYS().forEach(k=>tr.push(row(E_(TAX[k]),f2(c.tax[k]+b[k])+'%',mld2(c.tax[k]+b[k]),b[k]?`${b[k]>0?'+':'−'}${f2(Math.abs(b[k]))} rispetto al livello di partenza`:'' )));
 tr.push(row('Altre entrate (contributi, imprese pubbliche)',f2(c.tax.tal)+'%',mld2(c.tax.tal)));
 if(M().rev)tr.push(row('Leggi in vigore',(M().rev>0?'+':'−')+f2(Math.abs(M().rev))+'%',mld2(Math.abs(M().rev))));
 if(e.evg)tr.push(row('Recupero dell’evasione',(e.evg>0?'+':'−')+f2(Math.abs(e.evg))+'%',mld2(Math.abs(e.evg))));
 if(e.fiscD)tr.push(row('Riforme fiscali',(e.fiscD>0?'+':'−')+f2(Math.abs(e.fiscD))+'%',mld2(Math.abs(e.fiscD))));
 if(e.cyc&&Math.abs(e.cyc)>=.05)tr.push(row('Effetto del ciclo economico',(e.cyc>0?'+':'−')+f2(Math.abs(e.cyc))+'%',mld2(Math.abs(e.cyc))));
 if(e.laf)tr.push(row('Perdita per aliquote troppo alte (curva di Laffer)',(e.laf>0?'−':'+')+f2(Math.abs(e.laf))+'%',mld2(Math.abs(e.laf)),'',e.laf>0?'ko':'ok'));
 tr.push(`<tr><td><b>Entrate totali</b></td><td class="r"><b>${f2(e.rev)}%</b></td><td class="r"><small>${mld2(e.rev)}</small></td></tr>`);
 h+=`<div class="card"><h3>Entrate</h3><table class="tbl"><tbody>${tr.join('')}</tbody></table>${window.taxCard?'<button class="btn sm" style="margin-top:10px" data-a="tab" data-v="imp">Vai alla scheda Imposte ›</button>':''}</div>`;
 const sr=[];
 if(e.epoca&&Math.abs(e.epoca)>=.05)sr.push(row('Spesa dell’epoca',(e.epoca>0?'+':'−')+f2(Math.abs(e.epoca))+'%',mld2(Math.abs(e.epoca)),'la storia vera spinge i conti: qui non decidi tu'));
 SKEYS().forEach(k=>{const dev=b[k];sr.push(row(E_(SPEND[k]),f2(c.spend[k]+b[k])+'%',mld2(c.spend[k]+b[k]),dev?`${dev>0?'+':'−'}${f2(Math.abs(dev))} rispetto al livello di partenza · servizi ${dev<-.1?'in peggioramento':dev>.1?'in miglioramento':''}`:'')) });
 if(M().cost)sr.push(row('Leggi in vigore',(M().cost>0?'+':'−')+f2(Math.abs(M().cost))+'%',mld2(Math.abs(M().cost))));
 const tmp=S.temp.reduce((a,t)=>a+t.c,0);if(tmp)sr.push(row('Misure temporanee',f2(tmp)+'%',mld2(tmp)));
 sr.push(row('Interessi sul debito',f2(e.interest)+'%',mld2(e.interest),'Tasso medio '+f2(e.avgR)+'%'));
 sr.push(`<tr><td><b>Uscite totali</b></td><td class="r"><b>${f2(e.spend+e.interest)}%</b></td><td class="r"><small>${mld2(e.spend+e.interest)}</small></td></tr>`);
 h+=`<div class="card"><h3>Uscite</h3><table class="tbl"><tbody>${sr.join('')}</tbody></table></div>`;
 const P=proj();const need=(e.avgR-(P.g+P.i))*e.debt/100;const gap=need-P.pb;
 h+=`<div class="card span"><h3>Sostenibilità del debito</h3><p class="note">Con la politica di oggi e la crescita attuale (${f2(P.g)}% reale, inflazione ${f2(P.i)}%), il debito va da ${fmt1(e.debt)}% a ${fmt1(P.out[5])}% del PIL tra cinque anni.</p><div class="row wrapr" style="gap:6px">${P.out.map((d,i)=>`<span class="chip ${d>e.debt+1?'dn':d<e.debt-1?'up':''}">${i?'+'+i+' anni':'oggi'} · ${fmt1(d)}%</span>`).join('')}</div><p class="note" style="margin-top:8px">${gap>.05?`Per stabilizzare il debito servirebbe un saldo primario di ${f2(need)}% del PIL: oggi è ${f2(pb)}%. Mancano ${f2(gap)} punti (${mld2(gap)}) di manovra strutturale.`:'Il saldo primario di oggi basta a stabilizzare il debito: gli interessi non lo fanno crescere più della ricchezza prodotta.'}</p>${sparkline(S.ehist.map(x=>x.debt))}</div>`;
 if(pm){
  const can=(t,q)=>S.t-(T.cd[t]??-9999)>=q&&S.cap>=2;
  const cd=(t,q)=>{const r=q-(S.t-(T.cd[t]??-9999));return r>0?` (tra ${r} trim.)`:''};
  h+=`<div class="card span"><h3>Interventi sui conti</h3><p class="note">Ogni intervento costa 2 capitale politico e ha un prezzo politico. Si possono fare in qualsiasi trimestre, a differenza della legge di bilancio.</p>`;
  h+=`<div class="lbl" style="margin-top:10px">Revisione della spesa (risparmio per voce: 0,15 → 0,10 → 0,05 punti di PIL)</div><div class="row wrapr" style="gap:6px">${SKEYS().map(k=>{const n=T.rev[k]||0;return `<button class="btn sm" data-a="tesdo" data-v="rev:${k}" ${n>=3||!can('rev',2)?'disabled':''}>${E_(SPEND[k])}${n?' ('+n+'/3)':''}</button>`}).join('')}</div><p class="note">Risparmia subito, ma tocca i servizi (metà dell’effetto di un taglio vero). ${cd('rev',2)}</p>`;
  h+=`<div class="lbl" style="margin-top:10px">Lotta all’evasione fiscale</div><div class="row wrapr" style="gap:8px;align-items:center"><button class="btn sm" data-a="tesdo" data-v="evas" ${T.evas<=.08||!can('evas',4)?'disabled':''}>Piano anti-evasione · 2</button><span class="note">Evasione stimata ${Math.round(T.evas*100)}% del gettito potenziale (minimo realistico 8%). Recupera ≈ ${f2(.025*.35*(c.tax.tl+c.tax.ti+c.tax.iva))}% del PIL l’anno; autonomi e imprese protestano. ${cd('evas',4)}</span></div>`;
  h+=`<div class="lbl" style="margin-top:10px">Privatizzazioni</div><div class="row wrapr" style="gap:8px;align-items:center"><button class="btn sm" data-a="tesdo" data-v="priv" ${T.priv>=6||!can('priv',6)?'disabled':''}>Cedi partecipazioni · 2</button><span class="note">Incassi una tantum del 2% del PIL (${mld2(2)}) che riducono il debito, ma perdi 0,06% l’anno di dividendi. Già cedute: ${fmt1(T.priv)}% del PIL (max 6%). Piacciono alle imprese, meno ai sindacati. ${cd('priv',6)}</span></div>`;
  h+=`<p class="note ${T.msg?'':'muted'}" style="margin-top:10px">${E_(T.msg||'')}</p></div>`}
 return h}
window.tesTab=tesTab;
/* v192: le imposte hanno una scheda tutta loro. Prima stavano in fondo a «Conti», in un riquadro chiuso */
const impTab=()=>S.gov?`<div class="grid g2 imp192">${taxCard()}</div>`:'<div class="card">In attesa delle consultazioni…</div>';window.impTab=impTab;
const _tabs=tabs;
tabs=function(list){list=list.flatMap(t=>t[0]==='bil'?[t,['imp','Imposte'],['tes','Conti']]:[t]);return _tabs(list)};
const _gp=govPan;govPan=function(){if(S&&S.tab==='tes')return tesTab();if(S&&S.tab==='imp'&&window.taxCard)return impTab();return _gp()};
const _act=act;
act=function(a,v){
 if(a==='cov'){const [id,m,k,sh]=String(v).split(':');S.cov=S.cov||{};if(m==='def')delete S.cov[id];else S.cov[id]={m,k,sh:+sh};render();return}
 if(a==='tesdo'){const T=tes();const [t,k]=String(v).split(':');if(!S.gov||S.gov.pm!==S.me||S.cap<2){render();return}
  if(t==='rev'){if((T.cd.rev!=null&&S.t-T.cd.rev<2)||(T.rev[k]||0)>=3){render();return}const sv=[.15,.1,.05][T.rev[k]||0];S.cap-=2;T.cd.rev=S.t;T.rev[k]=(T.rev[k]||0)+1;M().cost-=sv;
   const o={};Object.entries(BFX[k]||{}).forEach(([g,x])=>o[g]=-x*sv*.5);satG(o);econDerived();T.msg='Revisione della spesa su '+SPEND[k].toLowerCase()+': risparmi '+f2(sv)+'% del PIL ('+mld2(sv)+').';logm(T.msg)}
  if(t==='evas'){if(T.evas<=.08||(T.cd.evas!=null&&S.t-T.cd.evas<4)){render();return}S.cap-=2;T.cd.evas=S.t;T.evas=Math.max(.08,T.evas-.025);satG({imp:-2,cet:-1,agr:-1});econDerived();T.msg='Piano anti-evasione avviato: l’evasione stimata scende al '+Math.round(T.evas*100)+'%.';logm(T.msg)}
  if(t==='priv'){if(T.priv>=6||(T.cd.priv!=null&&S.t-T.cd.priv<6)){render();return}S.cap-=2;T.cd.priv=S.t;T.priv+=2;E().debt=Math.max(0,E().debt-2);M().rev-=.06;M().prem-=8;satG({imp:2,lav:-2,dip:-3});econDerived();T.msg='Privatizzazioni: incassi pari al 2% del PIL, debito in calo di due punti.';logm(T.msg)}
  render();return}
 return _act.apply(this,arguments)};
})();
