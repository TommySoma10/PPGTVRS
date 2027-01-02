/* ===== v130: ogni evento al suo posto — niente NATO per chi non c'è, niente fondi di Bruxelles fuori dall'Unione, niente esteri per un sindaco ===== */
(function(){
const TXT={};
const text=e=>{if(TXT[e.id]!=null)return TXT[e.id];let s=e.id+' ';try{s+=e.t+' '}catch(x){}try{s+=e.tx.toString()+' '}catch(x){}try{s+=e.ch.map(c=>c[0]).join(' ')}catch(x){}return TXT[e.id]=s};
const G7=['IT','DE','FR','UK','US','CA','JP'];
const land=()=>{const c=CO();return c.city?(c.cc||'IT'):(c._split||c.base||CID())};
/* eventi che parlano di luoghi o corpi di un Paese preciso */
const ONLY={e5quake:['IT'],e3tax:['IT'],e3shipwreck:['IT','ES','GR'],e5mafia:['IT'],e3mafia:['IT'],e7maxi:['IT'],gsport:null};
const EUROPA=c=>!['US','CA','JP','AU','NZ','BR','KR','AR'].includes(c);
/* un Comune non ha esercito, dogane, titoli di Stato né dazi */
const STATE=/^(rec|mig|market|tariffs|births|troika|nato|g7|gascut|warnear|stockcrash|refugees|leak|rating|eu|energy|energ|e3border|e3tax|e3shipwreck|e3games|e5debt|e5usa|e5chip|di\d|e7pens|e7dazi|e7amb|e7spia|e7tv|e7carceri|e7blackout|e7dogane|e7gas|e7trattori|e7rimpasto|e7lampo|m7est|m7imm|m7ue|m7tax|m7pens|e5ref|bank|bk\d|e5bank|ukeu|comm|football|gsport|rivolta|e5expense|pand|n7\w+|g7\w+|o7fiducia|o7bilancio|o7debito|o7migranti|o7estero|o7sindaco)$/;
window.evFits=function(e){
 if(!e||!S)return true;const L=land();
 try{
  if(/^k_/.test(e.id))return !!S.car&&(!e.cond||!!e.cond());
  if(CO().city&&STATE.test(e.id))return false;
  if(ONLY[e.id]&&!ONLY[e.id].includes(L))return false;
  const t=text(e);
  if(e.id==='gsport'||/confini d.Europa/.test(t))if(!EUROPA(L))return false;
  if(/NATO|\bn7/.test(t)&&S.intl&&!S.intl.nato)return false;
  if(e.id==='e5usa'&&L==='US')return false;
  if(/^g7/.test(e.id)&&!G7.includes(L))return false;
  if(/Bruxelles|Fondi europei|Unione europea|Commissione europea|Appello all.Unione/.test(t)&&e.id!=='ukeu'&&S.intl&&!S.intl.eu)return false;
 }catch(x){}
 return true};
[GEV,OEV,CEV].forEach(P=>P.forEach(e=>{if(e.__fit)return;e.__fit=1;const tx=e.tx;if(typeof tx==='function')e.tx=function(){const s=tx.apply(this,arguments);return typeof s==='string'?s.replace(/ \((?=[A-ZÀ-Ú])[^)]*\)/g,''):s}}));
const _pe=pickEv;pickEv=function(pool,gap){const f=(pool||[]).filter(evFits);return _pe.call(this,f,gap)};
/* anche gli eventi decisi dai governi avversari passano dal filtro */
GEV.forEach(e=>{const c=e.cond;e.cond=function(){return evFits(e)&&(!c||c.apply(this,arguments))}});
/* gli eventi da chiamare per nome (vertici NATO e G7) non partono se il Paese non c'entra */
const _oe=openEvent;openEvent=function(ev,kind){if(ev&&kind!=='c'&&!evFits(ev)&&/^(nato|n7|g7|gfund|e7fondi)/.test(ev.id))return;return _oe.apply(this,arguments)};

/* ---------- città: la politica estera non è affar tuo, il resto usa parole da Comune ---------- */
const city=()=>!!(S&&S.cid&&CO().city);
const _gh=govHeader;govHeader=function(){const h=_gh.apply(this,arguments);return city()?h.replace('<h2>Governo ','<h2>Giunta '):h};
const _rg=renderGov;renderGov=function(){if(city()&&S.tab==='est')S.tab='par';let h=_rg.apply(this,arguments);
 return city()?h.replace(/<button class="stab[^>]*data-v="(est|mon)">[^<]*<\/button>/g,'').replace('Sistema presidenziale: niente fiducia e niente elezioni anticipate.','Sei eletto direttamente dai cittadini: la giunta non ha bisogno della fiducia del consiglio.'):h};
const _ra=renderAI;renderAI=function(){if(city()&&S.tab==='est')S.tab='par';let h=_ra.apply(this,arguments);return city()?h.replace(/<button class="stab[^>]*data-v="(est|mon)">[^<]*<\/button>/g,''):h};

/* ---------- singolare e plurale nelle notizie ---------- */
const sing=s=>typeof s==='string'?s.replace(/\b1 deputati\b/g,'un deputato').replace(/\b1 parlamentari\b/g,'un parlamentare').replace(/\b1 seggi\b/g,'un seggio').replace(/\b1 trimestri\b/g,'un trimestre').replace(/\b1 settimane\b/g,'una settimana').replace(/\b1 voti\b/g,'un voto').replace(/\b1 punti\b/g,'1 punto'):s;
const _lm=logm;logm=function(s){return _lm.call(this,sing(s))};
const _om=openModal;openModal=function(m){if(m&&m.tx)m.tx=sing(m.tx);if(m&&m.t)m.t=sing(m.t);return _om.apply(this,arguments)};

/* ---------- riepilogo del trimestre: la causa deve andare nella stessa direzione del risultato ---------- */
window.qsCause=function(m){const P=POP();const s=Math.sign(m.myd);if(Math.abs(m.myd)<.0005)return '';
 const all=(m.all||m.gr).filter(g=>Math.sign(g.d)===s).map(g=>({...g,w:Math.abs(g.d)*(P[g.id]||.08)})).sort((a,b)=>b.w-a.w);const g=all[0];
 if(g&&Math.abs(g.d)>=.8&&m.gov)return ' Pesa soprattutto '+(s>0?'la soddisfazione che cresce':'il malcontento che cresce')+' fra «'+g.n.toLowerCase()+'» ('+(g.d>0?'+':'−')+fmt1(Math.abs(g.d))+').';
 const riv=Object.keys(m.now.sh).filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed).map(p=>[p,(m.now.sh[p]||0)-(m.pre.sh[p]||0)]).sort((a,b)=>s>0?a[1]-b[1]:b[1]-a[1])[0];
 return riv&&Math.abs(riv[1])>=.004?(s>0?' I voti arrivano soprattutto da ':' I voti vanno soprattutto a ')+pn(riv[0])+' ('+(riv[1]>0?'+':'−')+fmt1(Math.abs(riv[1])*100)+').':''};
})();
