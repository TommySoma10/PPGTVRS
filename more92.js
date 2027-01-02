/* ===== v101: organismi internazionali (UE, euro, NATO, WTO), uscite, adesioni e direttive europee ===== */
(function(){
const NATO_NO=['BR','KR','AR','AU','NZ','SM','CH','AT','IE','JP','AD','MT'];
/* Finlandia nella NATO dal 2023, Svezia dal 2024; l’alleanza nasce nel 1949 */
const natoNo=c=>NATO_NO.includes(c)||YR0()<1949||(c==='FI'&&YR0()<2023)||(c==='SE'&&YR0()<2024)||(c==='ES'&&YR0()<1982)||(c==='DE'&&YR0()<1955)||(c==='CZ'&&YR0()<1999)||(c==='PL'&&YR0()<1999)||(c==='RO'&&YR0()<2004);
const ORG={
 eu:{n:'Unione europea',short:'UE',ex:'Mercato unico, fondi europei e peso nelle decisioni comuni; in cambio regole di bilancio e direttive da recepire.',quarters:4,ref:true},
 euro:{n:'Euro',short:'Euro',ex:'Moneta comune e scudo della BCE; in cambio niente politica monetaria propria.',quarters:4,ref:true},
 nato:{n:'NATO',short:'NATO',ex:'Ombrello di sicurezza e rapporto con Washington; in cambio obiettivi di spesa militare.',quarters:2,ref:false},
 wto:{n:'Organizzazione mondiale del commercio',short:'OMC',ex:'Regole certe per l’export; in cambio limiti ai dazi.',quarters:2,ref:false}};
const STANCE={rur:.58,agr:.5,lav:.55,pen:.5,pre:.58,dip:.42,imp:.32,cet:.4,stu:.3,gio:.36}; // quota favorevole all'uscita
const tw=()=>S.t+(S.wk||0)/13;
const CIDB=()=>CID();
function init(){
 if(S.intl)return;const c=CIDB();
 S.intl={eu:(typeof isEU==='function'&&isEU())?1:0,euro:CO().euro?1:0,nato:(!natoNo(c)&&c!=='UK1')?1:0,wto:(c==='AD'||c==='SM')?0:1};
 S.intlPend=null;S.dirs=[];S.dirN=0;S.dirNext=S.t+1}
const isIn=k=>{init();return !!S.intl[k]};
window.intlIn=isIn;
function yesShare(k){const PP=POP();let y=0;GROUPS.forEach(g=>{const st=STANCE[g.id]??.45;y+=PP[g.id]*Math.max(.05,Math.min(.95,st+(50-S.sat[g.id])*.004))});
 const ap=approval();y+=(50-ap)*.003;if(k==='euro')y-=.04;return Math.max(.05,Math.min(.95,y))}
function exitFx(k){const e=E();
 if(k==='eu'){e.dem-=2.2;M().prem+=40;satG({imp:-8,cet:-6,agr:-5,stu:-4,gio:-3,rur:3,pre:2});S.eu.rel=5;S.intl.eu=0;if(S.intl.euro){S.intl.euro=0;exitFx('euro')}
  logm('Il Paese esce dall’Unione europea: shock commerciale e rendimenti in rialzo.');newsAdd('event',{t:'Uscita dall’UE',c:'completata'},2)}
 if(k==='euro'){S.intl.euro=0;e.dem-=1.2;M().prem+=120;e.debt*=1.08;satAll(-4);satG({cet:-4,pen:-3,imp:-2});S.euroRecT=S.t+4;
  logm('Si torna alla moneta nazionale: svalutazione, debito più pesante e fuga di capitali.')}
 if(k==='nato'){initForeign();S.fp.us=clamp(S.fp.us-25,0,100);S.fp.ru=clamp(S.fp.ru+8,0,100);M().cost-=.08;satG({pen:-2,dip:-2});S.intl.nato=0;S.secRisk=(S.secRisk||0)+1;
  logm('Il Paese lascia la NATO: risparmi sulla difesa, ma Washington è ostile e cresce il rischio di provocazioni.')}
 if(k==='wto'){e.dem-=1.2;M().prem+=15;initForeign();S.fp.us=clamp(S.fp.us-10,0,100);S.fp.cn=clamp(S.fp.cn-10,0,100);S.intl.wto=0;logm('Uscita dall’OMC: dazi e controdazi colpiscono l’export.')}
 S.intl[k]=0;econDerived()}
function joinFx(k){const e=E();
 if(k==='eu'){S.intl.eu=1;e.dem+=1.5;M().prem-=20;satG({imp:4,cet:4,stu:3,agr:3});S.eu.rel=70;logm('Adesione all’Unione europea: mercato unico e fondi.')}
 if(k==='euro'){S.intl.euro=1;M().prem-=40;e.dem+=.5;logm('Adozione dell’euro.')}
 if(k==='nato'){initForeign();S.fp.us=clamp(S.fp.us+10,0,100);S.fp.ru=clamp(S.fp.ru-10,0,100);M().cost+=.08;S.intl.nato=1;logm('Adesione alla NATO: ombrello di sicurezza e maggiori spese militari.')}
 if(k==='wto'){S.intl.wto=1;e.dem+=1;logm('Adesione all’OMC.')}
 S.intl[k]=1;econDerived()}
window.INTL92=()=>init();
window.EXIT92=k=>{init();if(S.intl[k])exitFx(k)};
window.APRI92=k=>{init();if(!S.intl[k]&&!S.intlPend)S.intlPend={kind:'join',k,due:tw()+ORG[k].quarters+(k==='eu'?4:0),start:tw(),est:null}};
window.JOIN92=k=>{init();if(!S.intl[k])joinFx(k)};
function startProc(kind,k){
 init();if(S.cap<2||S.intlPend)return;S.cap-=2;
 const q=kind==='exit'?ORG[k].quarters:ORG[k].quarters+(k==='eu'?4:0);
 S.intlPend={kind,k,due:tw()+q,start:tw(),est:kind==='exit'?yesShare(k):null};
 if(kind==='exit'&&(k==='eu'||k==='euro')){M().prem+=30;E().dem-=.4;logm('Annuncio di uscita: fuga di capitali e spread in rialzo.')}
 logm((kind==='exit'?'Avviata la procedura di uscita da: ':'Avviata la richiesta di adesione a: ')+ORG[k].n+'.');
 S.ui.intlMsg=(kind==='exit'?'Procedura di uscita avviata':'Richiesta di adesione presentata')+': conclusione tra circa '+q*13+' settimane.'}
function resolveProc(){const p=S.intlPend;if(!p)return;
 if(p.kind==='exit'){
  if(ORG[p.k].ref){const y=Math.max(.05,Math.min(.95,yesShare(p.k)+(p.push||0)+gauss()*.03));
   if(y>.5){openModal({kind:'msg',kick:'Referendum',t:'Vince l’uscita ('+Math.round(y*100)+'%)',tx:'Gli elettori scelgono di lasciare: '+ORG[p.k].n+'.'});exitFx(p.k)}
   else{openModal({kind:'msg',kick:'Referendum',t:'Vince il restare ('+Math.round((1-y)*100)+'%)',tx:'Gli elettori respingono l’uscita da '+ORG[p.k].n+'. La procedura si chiude.'});ch(S.me,-.35);logm('Il referendum respinge l’uscita da '+ORG[p.k].n+'.')}}
  else{exitFx(p.k);openModal({kind:'msg',kick:'Politica estera',t:'Uscita completata',tx:'Il Paese non fa più parte di: '+ORG[p.k].n+'.'})}}
 else{const e=E();let ok=true,why='';
  if(S.recog!=null&&S.recog<50){ok=false;why='riconoscimento internazionale insufficiente'}
  if(p.k==='eu'&&S.vetoParent){ok=false;why='lo Stato da cui ti sei separato pone il veto'}
  if(p.k==='eu'&&(e.def>3.2||e.debt>100)){ok=false;why='conti pubblici fuori dai parametri'}
  if(p.k==='euro'&&(e.def>3.2||e.debt>90||premium()>200)){ok=false;why='conti pubblici fuori dai parametri'}
  /* in Islanda l'ultima parola sull'Unione è degli elettori */
  if(ok&&p.k==='eu'&&CID()==='IS'&&window.SIEU187){const y=Math.max(.25,Math.min(.75,SIEU187()+.01+gauss()*.03));if(y<=.5){ok=false;why='al referendum il sì si ferma al '+Math.round(y*100)+'%'}}
  if(p.k==='nato'&&S.fp.us<45){ok=false;why='rapporti freddi con Washington'}
  if(ok){joinFx(p.k);openModal({kind:'msg',kick:'Politica estera',t:'Adesione approvata',tx:'Il Paese entra in: '+ORG[p.k].n+'.'})}
  else{openModal({kind:'msg',kick:'Politica estera',t:'Adesione respinta',tx:'La richiesta per '+ORG[p.k].n+' viene respinta: '+why+'.'});logm('Adesione a '+ORG[p.k].n+' respinta.')}}
 S.intlPend=null}
/* direttive europee */
/* solo materie che l'Unione regola davvero; prima degli anni Duemila l'elenco è più corto */
const DU0='animali fitofarm economiacirc aria depuratori biologico etichetta privacy telemark termine ispettori paternita donnelav disab concorr evasione logistica accessib acquedotti subappalti maternitaaut'.split(' '),
 DU1='rinnov auto suolo efficienza elettrodotti cauzione riparazione microplastiche plasticatax impollinatori ecomafie comunitaen idrogeno ccs fotovolt caldaie oralegale querele ddlviolenza violgen classaction whistle sicuroweb minori salmin rider notte caporalato tirocini crypto pagapa crisimp banda 5g digitpa colonnine merci trenninotte busel affittibrevi'.split(' ');
const DIRUE=()=>new Set(YR0()<2006?DU0:YR0()<2018?DU0.concat('rinnov efficienza cauzione elettrodotti ecomafie classaction whistle banda digitpa merci pagapa comunitaen'.split(' ')):DU0.concat(DU1));
window.DIR92={pick:()=>pickDirective(),set:DIRUE};
function pickDirective(){
 const pool=LAWS.filter(l=>lawAvail(l)&&!l.rep&&!l.only&&!S.passed.includes(l.id)&&!l.ct&&DIRUE().has(l.id)&&!S.dirs.some(d=>d.id===l.id));
 if(!pool.length)return;const l=pool[Math.floor(RNG()*pool.length)];
 S.dirs.push({id:l.id,due:tw()+2,n:++S.dirN,waived:0});
 logm('La Commissione europea propone una direttiva: «'+lawName(l)+'». Va recepita entro 26 settimane.');
 if(S.gov&&S.gov.pm===S.me)newsAdd('event',{t:'Direttiva europea',c:lawName(l)},1.2)}
function tick(){
 init();const now=tw();const EPS=1e-9;
 if(S.intlPend&&now+EPS>=S.intlPend.due)resolveProc();
 if(S.intl.euro===0&&S.euroRecT!=null&&S.t>=S.euroRecT){S.euroRecT=null;E().dem+=.8;logm('Con la moneta nazionale l’export riparte: lieve ripresa.')}
 if(S.secRisk&&RNG()<.012*S.secRisk&&S.gov&&S.gov.pm===S.me&&!S.modal){satG({pen:-2,dip:-2});M().prem+=10;openModal({kind:'msg',kick:'Sicurezza',t:'Provocazione ai confini',tx:'Senza ombrello NATO una provocazione militare scuote il Paese: più paura e spesa per la difesa.'});logm('Provocazione militare ai confini.')}
 if(S.intl.eu){
  if(now+EPS>=S.dirNext){S.dirNext=now+1.2+RNG()*.8;if(S.dirs.length<3)pickDirective()}
  S.dirs.slice().forEach(d=>{if(now+EPS<d.due)return;
   if(S.passed.includes(d.id)){S.dirs=S.dirs.filter(x=>x!==d);S.eu.rel=clamp(S.eu.rel+2,0,100);return}
   S.dirs=S.dirs.filter(x=>x!==d);const pm=S.gov&&S.gov.pm===S.me;
   if(!pm&&RNG()<.6){logm('Il governo recepisce la direttiva «'+lawName(getLaw(d.id))+'».');return}
   tempCost(.1,4);S.eu.rel=clamp(S.eu.rel-6,0,100);M().prem+=8;if(pm)ch(S.me,-.1);
   logm('Procedura d’infrazione per la direttiva «'+lawName(getLaw(d.id))+'»: sanzione di 0,1% del PIL.');
   if(pm&&!S.modal)openModal({kind:'msg',kick:'Bruxelles',t:'Procedura d’infrazione',tx:'La direttiva «'+lawName(getLaw(d.id))+'» non è stata recepita in tempo: sanzione e rapporti più freddi con la Commissione.'})})}}
window.INTL_TICK=tick;
/* paletti di bilancio dell'UE */
const _ap=afterPass;
afterPass=function(l){const r=_ap.apply(this,arguments);
 try{init();if(S.intl.eu&&S.gov&&S.gov.pm===S.me&&l&&(l.cost||0)>.005&&(E().def>3||S.eu.edp)){S.eu.rel=clamp(S.eu.rel-2,0,100);M().prem+=8;logm('La Commissione contesta la spesa per «'+lawName(l)+'»: il deficit supera i limiti europei.')}}catch(e){}
 return r};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&S.gov)tick()}catch(e){}try{if(S&&S.econ&&S.econ.debt<0)S.econ.debt=0}catch(e){}return r};
/* interfaccia */
function card(){
 init();const pm=S.gov&&S.gov.pm===S.me;const P=S.intlPend;
 const rows=Object.entries(ORG).map(([k,o])=>{const inn=!!S.intl[k];
  if(k==='euro'&&!inn&&(!S.intl.eu||2026+Math.floor(S.t/4)<1999))return '';
  const busy=P&&P.k===k;
  const est=inn&&k!=='nato'&&k!=='wto'?`<span class="note"> · favorevoli all’uscita: ${Math.round(yesShare(k)*100)}%</span>`:'';
  const act=!pm?'':busy?`<button class="btn sm" data-a="intlcancel">Annulla la procedura</button>`:(inn?`<button class="btn sm" data-a="intlexit" data-v="${k}" ${S.cap<2||P?'disabled':''}>Avvia l’uscita · 2</button>`:`<button class="btn sm" data-a="intljoin" data-v="${k}" ${S.cap<2||P||(k==='euro'&&!S.intl.eu)?'disabled':''}>Chiedi l’adesione · 2</button>`);
  return `<div class="law"><div><b>${o.n}</b> <span class="chip ${inn?'up':'dn'}">${inn?'Membro':'Non membro'}</span>${busy?` <span class="chip">${P.kind==='exit'?'Uscita':'Adesione'} in corso: ${Math.max(0,Math.ceil((P.due-tw())*13-1e-9))} settimane</span>`:''}<div class="note">${esc(o.ex)}${est}</div></div>${act}</div>`}).join('');
 const dirs=S.intl.eu?`<h4 style="margin:12px 0 4px">Direttive europee da recepire</h4>${S.dirs.length?S.dirs.map(d=>{const l=getLaw(d.id);const wl=Math.max(0,Math.ceil((d.due-tw())*13-1e-9));return `<div class="law"><div><b>${esc(lawName(l))}</b><div class="note">Scadenza tra ${wl} settimane. Se non la recepisci: sanzione, spread e rapporti peggiori con Bruxelles.</div></div>${pm?`<div class="row wrapr" style="gap:6px"><button class="btn pri sm" data-a="dirdo" data-v="${d.id}">Prepara la legge</button><button class="btn sm" data-a="dirwaive" data-v="${d.id}" ${S.cap<1||d.waived?'disabled':''}>Chiedi una deroga · 1</button></div>`:''}</div>`}).join(''):'<p class="note">Nessuna direttiva in sospeso.</p>'}`:'';
 return `<div class="card span"><h3>Organismi internazionali</h3><div class="stack">${rows}</div>${S.ui.intlMsg?`<p class="note" style="margin-top:6px">${esc(S.ui.intlMsg)}</p>`:''}${dirs}</div>`}
const _fp=fpTab;
fpTab=function(){const h=_fp.apply(this,arguments);const c=card();const i=h.lastIndexOf('</div>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
const _act=act;
act=function(a,v){
 if(a==='intlexit'){startProc('exit',v);render();return}
 if(a==='intljoin'){startProc('join',v);render();return}
 if(a==='intlcancel'){if(S.cap>=1){S.cap--;logm('Procedura internazionale annullata.');S.intlPend=null;S.ui.intlMsg='Procedura annullata.'}render();return}
 if(a==='dirdo'){S.tab='leg';S.ui.dr=v;S.ui.drs=0;render();window.scrollTo(0,0);return}
 if(a==='dirwaive'){if(S.cap<1)return;S.cap--;const d=S.dirs.find(x=>x.id===v);if(d){d.waived=1;if(RNG()<.35+.004*S.eu.rel){d.due+=2;S.ui.intlMsg='Deroga concessa: altre 26 settimane.'}else{S.eu.rel=clamp(S.eu.rel-4,0,100);S.ui.intlMsg='La Commissione respinge la deroga.'}}render();return}
 return _act.apply(this,arguments)};
})();
