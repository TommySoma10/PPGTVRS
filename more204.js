/* ===== v185: la commissione vera — ogni partito emenda le voci di quella legge =====
   Prima gli alleati avevano quattro richieste uguali per tutte le leggi e l'opposizione una frase sola.
   Ora ogni partito prova tutte le modifiche possibili del testo e chiede quella che conviene di più a lui e ai suoi elettori.
   Vale anche al contrario: quando governano altri, gli emendamenti li scrivi tu. */
/* due Camere: se la seconda boccia, la previsione lo dice */
{const _pf=pipeForecast;pipeForecast=function(it){const h=_pf.apply(this,arguments);try{if(!h||CID()==='IT')return h;const l=it.l||pipeLaw(it),v=voteLaw(l,null,{prev:true});if(v.pass||!v.ch[0].pass)return h;const x=v.ch.find(c=>!c.pass);return x?h.replace('Previsione: non passa','Previsione: si ferma ('+esc(x.name)+')').replace(/<\/div>$/,'<p class="note" style="margin:4px 0">'+esc(x.name)+': '+x.yes+' sì, '+x.no+' no.'+(v.note?' '+esc(v.note):'')+'</p></div>'):h}catch(e){return h}}}
(function(){
const ST='style="margin:4px 0;font-size:.92em;opacity:.82"';
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s;
const n2=v=>Math.abs(v).toFixed(2).replace('.',',');
const vero=p=>!!(S.P[p]&&!S.P[p].np&&!S.P[p].abst&&p!=='TEC'&&(S.seats[p]||0)>0);
const alleati=()=>[...new Set(govPartners())].filter(p=>p!==S.me&&p!==S.gov.pm&&vero(p));
const fuori=()=>PIDS().filter(p=>p!==S.me&&p!==(S.gov&&S.gov.pm)&&govRole(p)<=0&&vero(p)).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0));
const gn=g=>{const x=GROUPS.find(q=>q.id===g);return x?x.name.toLowerCase().replace(/\biva\b/,'IVA'):g};
/* ---------- 1. cambiare una voce senza perdere quello che il testo ha già guadagnato o ceduto per strada ---------- */
function cambia(l,ch){const b=getLaw(l.id);if(!b||!l.em)return null;const em={...l.em},lv=ch.k==='lv'?ch.to:l.lv;if(ch.k!=='lv')em[ch.k]=ch.to;
 const A=composeLaw(b,l.lv,l.cls||[],l.em),B=composeLaw(b,lv,l.cls||[],em),o=JSON.parse(JSON.stringify(l));
 ['cost','rev','gross','soft'].forEach(k=>{const d=(B[k]||0)-(A[k]||0);if(d)o[k]=(o[k]||0)+d});if(B.cov!=null)o.cov=B.cov;
 ['g','x','reg','pos'].forEach(k=>{if(!A[k]&&!B[k])return;o[k]={...(o[k]||{})};new Set([...Object.keys(A[k]||{}),...Object.keys(B[k]||{})]).forEach(q=>{const a=(A[k]||{})[q],z=(B[k]||{})[q];if(typeof a==='object'||typeof z==='object'){o[k][q]=z;return}const d=(z||0)-(a||0);if(d)o[k][q]=(o[k][q]||0)+d;if(k==='pos')o[k][q]=clamp(o[k][q]||0,-10,10)})});
 Object.keys(B).forEach(k=>{if(!(k in o))o[k]=B[k]});o.em=B.em||em;o.lv=B.lv;if(B.k!=null)o.k=B.k;o.name=B.name;['rl','rlItems','stance'].forEach(k=>delete o[k]);return o}
/* ---------- 2. tutte le modifiche possibili di un testo ---------- */
function modifiche(l){const its=emItems(l.id)||[],em=l.em;if(!em)return [];const out=[],P=parOf(l),add=(k,to,t,peso)=>{const L=cambia(l,{k,to});if(L&&Math.abs(((L.cost||0)-(l.cost||0))-((L.rev||0)-(l.rev||0)))<.8)out.push({k,to,t,peso:peso||1,L})};
 its.forEach(i=>{const v=em[i.k];if(i.k==='_par')return;
  if(i.tg){add(i.k,v?0:1,v?'Togliere «'+i.nm+'»':'Aggiungere «'+i.nm+'»');return}
  if(l.id==='irpef'&&!/^(nt|r\d+)$/.test(i.k))return;
  const c=v!=null?+v:i.d!=null?i.d:i.n,sp=i.max-i.min,st=i.step||1,pa=l.id==='irpef'?(i.k==='nt'?1000:2):i.k==='_int'?30:i.k==='_lag'?1:i.k==='_cop'||i.k==='_comp'?50:Math.max(st,Math.round(sp*.25/st)*st);
  (i.k[0]==='_'&&i.k!=='_int'?[1]:[-1,1]).forEach(d=>{const to=+clamp(c+d*pa,i.min,i.max).toFixed(4);if(to===c)return;const u=i.u?(i.u==='%'?'%':' '+i.u.replace(/\{c\}/g,'€')):'',f=x=>String(x).replace('.',',')+u;
   add(i.k,to,i.k==='_int'?(d<0?'Ridurre la misura di un terzo':'Rafforzare la misura di un terzo'):i.k==='_lag'?'Farla partire un anno dopo':i.k==='_cop'?'Coprire metà del costo con tagli ad altre spese':i.k==='_comp'?cap(i.nm)+': coprire metà delle perdite':'«'+i.nm+'»: da '+f(c)+' a '+f(to),i.k==='_lag'?.45:i.k==='_int'?.6:.9)})});
 if(P&&l.lv!=null)[-1,1].forEach(d=>{const to=+(Math.round((l.lv+d*Math.max(P.step,Math.abs(P.d-P.n)*.3))/P.step)*P.step).toFixed(4);if(to<P.min||to>P.max||to===l.lv)return;add('lv',to,'Cambiare il livello: '+lvName(P,to).replace(/^./,c=>c.toLowerCase()))});
 return out}
/* quanto conviene a un partito, e perché */
const util=(p,L)=>partyU(p,L);
function perche(p,l,L){const P=S.P[p],a=expandG(l.g||{}),b=expandG(L.g||{});let best=null,v=.03;new Set([...Object.keys(a),...Object.keys(b)]).forEach(g=>{const d=(b[g]||0)-(a[g]||0),w=.35*gAff(p,g)*d;if(w>v){v=w;best=d>0?['aiuta '+gn(g),g]:['non vuole favori a '+gn(g),g]}});
 const dc=((L.cost||0)-(l.cost||0))-((L.rev||0)-(l.rev||0)),sp=support(p,L,null,{norl:1})-support(p,l,null,{norl:1});
 if(sp>v*1.3)return ['è più vicino alla sua linea'];if(!best)return dc<-.004&&P.pos[0]>0?['costa meno allo Stato']:['corregge un testo che non lo convince'];return best}
function voglie(l,p,M,min){const u0=util(p,l);return (M||modifiche(l)).map(m=>({m,d:(util(p,m.L)-u0)*m.peso})).filter(x=>x.d>(min||.12)).sort((a,b)=>b.d-a.d)}
/* ---------- 3. le richieste ---------- */
const DONI={gio:['un fondo affitti per chi ha meno di trent’anni','sale prova e biblioteche aperte la sera'],lav:['un fondo per chi perde il posto','corsi pagati per gli operai'],cet:['meno spese per la prima casa','un aiuto alle famiglie con mutuo'],pen:['assistenza a casa per gli anziani soli','visite mediche gratuite dopo i settant’anni'],imp:['prestiti garantiti ai piccoli negozi','un fondo per le imprese che investono'],rur:['strade e ambulatori nei piccoli paesi','autobus per i paesi senza stazione'],stu:['borse di studio in più','posti letto per chi studia fuori casa'],pre:['un assegno tra un contratto e l’altro','contributi pagati nei mesi senza lavoro'],dip:['nuove assunzioni negli uffici in difficoltà','straordinari pagati negli ospedali'],agr:['un fondo contro siccità e gelate','aiuti ai giovani che aprono un’azienda agricola']};
/* chi non si fida chiede di frenare: ogni argomento ha i suoi freni */
const FRENI={eco:['Provarla tre anni e poi decidere di nuovo','Partire solo dalle imprese più grandi','Farla valere per metà dell’importo'],lav:['Provarla solo dove sindacati e imprese sono d’accordo','Valida solo per i nuovi contratti','Provarla tre anni e poi decidere di nuovo'],soc:['Provarla prima in tre zone del Paese','Aprirla prima a chi ne ha più bisogno','Partire da poche città, con una verifica dopo un anno'],dir:['Lasciare più casi alla decisione del giudice','Limitarla ai casi più gravi','Farla partire solo dopo un anno di informazione'],sic:['Limitarla ai reati più gravi','Farla scadere dopo due anni, salvo conferma','Provarla prima nelle grandi città'],amb:['Obblighi solo per gli impianti più grandi','Più tempo a chi deve adeguarsi','Provarla prima nelle zone più inquinate'],inf:['Partire solo dai lavori già progettati','Decidere i cantieri insieme ai sindaci','Partire da poche città, con una verifica dopo un anno'],ist:['Farla valere dalla prossima legislatura','Provarla prima negli uffici più grandi','Farla scadere dopo tre anni, salvo conferma']};
const caro=p=>GROUPS.slice().sort((a,b)=>gAff(p,b.id)-gAff(p,a.id)).slice(0,3)[Math.floor(RNG()*3)].id;
function richiesta(l,p,all,M,usati){const s=support(p,l),V=voglie(l,p,M).filter(x=>!usati.has(x.m.k+':'+x.m.to)),out=[];
 /* chi ottiene quello che chiede non può votare peggio di prima */
 const calo=L=>{try{return Math.max(0,support(p,l)-support(p,L))}catch(e){return 0}};
 const voce=(x,o)=>{const w=perche(p,l,x.m.L);usati.add(x.m.k+':'+x.m.to);return {p,type:'voce',k:x.m.k,to:x.m.to,bonus:+Math.max(clamp((all?1.5:1.2)+x.d*.9,all?1.5:1.2,all?4:3.4),calo(x.m.L)+.4).toFixed(2),txt:x.m.t,why:w[0],...(o||{})}};
 const rossa=all&&l.rlItems&&l.rlItems[p]&&l.rlItems[p][0]&&V.find(x=>x.m.k===l.rlItems[p][0].k);
 if(rossa)out.push(voce(rossa,{rossa:1}));else if(V.length){const n=Math.min(V.length,3);let r=RNG()*V.slice(0,n).reduce((a,x)=>a+x.d,0),x=V[0];for(const q of V.slice(0,n)){r-=q.d;if(r<=0){x=q;break}}out.push(voce(x))}
 if(all&&s<=1.4&&s>-8){const c=[],e=S.P[p].pos[0],nt=(l.cost||0)-(l.rev||0);
  if(nt>.05&&e<0)c.push({p,type:'tax',r:+(nt*.4).toFixed(3),bonus:2.6,txt:'Coprire parte del costo con un contributo sui redditi alti',why:'non vuole tagli per pagarla'});
  const g=caro(p),d=DONI[g]||DONI.lav;c.push({p,type:'comp',g,cost:.07,bonus:2.8,txt:cap(d[Math.floor(RNG()*d.length)]),why:'aiuta '+gn(g)+'; costa lo 0,07% del PIL'});
  const busy=id=>(S.pipe||[]).some(x=>x.id===id),F=LAWS.filter(x=>lawAvail(x)&&!x.ct&&!x.rep&&!x.elec&&!x.br&&x.id!==l.id&&!S.passed.includes(x.id)&&!S.blocked[x.id]&&!busy(x.id)).map(x=>[x,support(p,lawInst(x))+(x.cat===l.cat?1:0)+RNG()*2]).sort((a,b)=>b[1]-a[1])[0];
  if(F)c.push({p,type:'quid',law:F[0].id,bonus:4.5,txt:'In cambio vuole «'+lawName(lawInst(F[0]))+'» entro un anno',why:'è una sua battaglia'});
  if(!out.length||s<-.5||RNG()<.6)out.push(c[Math.floor(RNG()*c.length)])}
 return out}
function scrivi(l){const l1=l;if(l1.em&&l1.rl===undefined)try{ensureRl(l1)}catch(e){}
 const M=modifiche(l1),out=[],us=new Set();
 /* chi vuole la stessa cosa firma insieme */
 const firma=(p,op)=>{const V=voglie(l1,p,M)[0];const a=V&&out.find(x=>x.type==='voce'&&x.k===V.m.k&&x.to===V.m.to&&x.op===op&&(x.con||[]).length<2);if(a){a.con=[...(a.con||[]),p];return true}return false};
 let na=0;alleati().sort((a,b)=>support(a,l1)-support(b,l1)).forEach(p=>{const s=support(p,l1);if(na>=4||s>4&&RNG()<.4)return;if(firma(p,0))return;richiesta(l1,p,1,M,us).forEach(a=>{if(na<4){a.op=0;out.push(a);na++}})});
 let no=0;fuori().forEach(p=>{if(no>=5)return;const s=support(p,l1);if(firma(p,1))return;const R=richiesta(l1,p,0,M,us);R.forEach(a=>{a.op=1;out.push(a);no++});
  const sh=(S.seats[p]||0)/Math.max(1,CS());if(sh>.12&&no<5){const b=richiesta(l1,p,0,M,us)[0];if(b){b.op=1;out.push(b);no++}}
  if(s<-1&&s>-7&&sh>.06&&no<5&&RNG()<.45&&!out.some(a=>a.type==='opp')){const f=FRENI[l1.cat]||FRENI.eco,x=f[Math.floor(RNG()*f.length)];out.push({p,op:1,n185:1,type:'opp',bonus:2.2,txt:x+' (effetti ridotti del 15%)',why:'non si fida della riforma'});no++}});
 return out.sort((a,b)=>a.op-b.op)}
makeAmends=function(l){try{return scrivi(l)}catch(e){console.log('204',e.message);return []}};
const _pe=pipeEnter;pipeEnter=function(l){const n0=(S.pipe||[]).length,r=_pe.apply(this,arguments),it=(S.pipe||[])[n0];
 if(it){it.ams=it.ams.filter(a=>a.type!=='opp'||a.n185);prepara(it)}return r};
/* testi già in commissione da prima della v185: chi sta fuori dal governo va sotto «Opposizione» */
const vecchi=it=>{if(it.n204==null&&it.ams)it.ams.forEach(a=>{if(a.op==null)a.op=a.type==='opp'||govRole(a.p)<=0?1:0})};
/* quanti fogli arrivano davvero in commissione, e chi fa muro */
function prepara(it){if(it.n204!=null)return;it.n204=it.ams.length;fuori().forEach(p=>{const s=support(p,it.l0),k=S.seats[p]||0;it.n204+=Math.round(k*(s<-3?(it.ob?6:1.6):s<1?.5:.15))});
 if(it.ob){const a=it.ams.filter(x=>x.op&&x.type==='voce').sort((x,y)=>(S.seats[y.p]||0)-(S.seats[x.p]||0))[0];if(a)a.ob=1}}
/* ---------- 4. il testo che esce dalla commissione ---------- */
const _il=iterLaw;iterLaw=function(m){let l=m.l;const V=m.ams.filter((a,i)=>m.acc[i]===true&&a.type==='voce');V.forEach(a=>{const n=cambia(l,a);if(n)l=n});
 const o=_il({...m,l});m.ams.forEach((a,i)=>{if(m.acc[i]!==true)return;(a.con||[]).forEach(p=>o.party[p]=(o.party[p]||0)+a.bonus*.8);if(a.type==='tax'){o.rev=(o.rev||0)+a.r;o.g={...(o.g||{})};o.g.cet=(o.g.cet||0)-.8;o.g.imp=(o.g.imp||0)-.8}});return o};
/* ordine del giorno: una promessa scritta, che vale meno ogni volta che la usi */
const odg=()=>.5*Math.pow(.75,(S.odg204||[]).filter(t=>S.t-t<4).length);
const _pl=pipeLaw;pipeLaw=function(it){const a0=it.acc,t={},od=[];it.ams.forEach((a,i)=>{if(a0[i]===true)t[i]=true;else if(a0[i]==='odg')od.push(a)});it.acc=t;try{const l=_pl(it);if(od.length){const f=it.odgF||odg();l.party={...(l.party||{})};od.forEach(a=>[a.p,...(a.con||[])].forEach(p=>l.party[p]=(l.party[p]||0)+a.bonus*f))}return l}finally{it.acc=a0}};
const _pc=pipeClose;pipeClose=function(it,auto){const d=!!it.dec204;it.odgF=odg();const a0=it.acc;let no=0;
 if(d){let u=0;it.ams.forEach((a,i)=>{const v=a0[i],ps=S.gov.psat;[a.p,...(a.con||[])].forEach(p=>{if(!a.op&&ps[p]!=null)ps[p]=clamp(ps[p]+(v===true?1.5:v==='odg'?.3:a.rossa?-2:-.8),0,100)});if(v==='odg')u++;if(v===true&&a.ob){it.ob=false;it.prio=true;no=1}});if(u)S.odg204=[...(S.odg204||[]).filter(t=>S.t-t<4),...Array(u).fill(S.t)]}
 const r=_pc.call(this,it,auto&&!d);if(no)logm(pn(it.ams.find(a=>a.ob).p)+' ritira gli emendamenti di ostruzionismo: «'+lawName(it.l)+'» passa davanti agli altri testi.');return r};
/* il pact «in cambio vuole» vale solo se accolto davvero, non con un ordine del giorno */
{const _c=pipeClose;pipeClose=function(it){const a0=it.acc,t={...a0};const q=it.ams.map((a,i)=>a.type==='quid'&&a0[i]==='odg'?i:-1).filter(i=>i>=0);const n0=(S.pacts||[]).length,r=_c.apply(this,arguments);if(q.length&&S.pacts)S.pacts=S.pacts.filter((x,i)=>i<n0||!q.some(k=>it.ams[k].law===x.law));return r}}
/* se hai già scelto, la commissione chiude da sola alla scadenza e tiene conto delle tue scelte */
const _nm=pipeNeedsMe;pipeNeedsMe=function(it){if(it.stage==='comm'&&it.ready&&it.dec204&&!it.pareri.some(p=>p.st==='open'))return false;return _nm.apply(this,arguments)};
/* ---------- 5. la scheda della commissione ---------- */
const vt=(p,L)=>{const s=support(p,L);return s>1?1:s<-1?-1:0};
function mosse(it,i){const a0=it.acc[i],go=v=>{it.acc[i]=v;const L=pipeLaw(it);if(L.em&&L.rl===undefined)try{ensureRl(L)}catch(e){}return L},A=go(false),B=go(true);it.acc[i]=a0;const su=[],giu=[];
 PIDS().filter(p=>p!==S.me&&vero(p)).forEach(p=>{const x=vt(p,A),y=vt(p,B);if(y>x)su.push([p,y]);else if(y<x)giu.push([p,y])});return {su,giu,dc:((B.cost||0)-(A.cost||0))-((B.rev||0)-(A.rev||0)),a:vt(it.ams[i].p,A),b:vt(it.ams[i].p,B)}}
const DV={1:'a favore',0:'astensione','-1':'contro'};
const stato=v=>v===true?'<span class="chip up">Accolto</span>':v==='odg'?'<span class="chip">Promesso</span>':v===false?'<span class="chip dn">Respinto</span>':'<span class="chip">Da decidere</span>';
function riga(it,i){const a=it.ams[i],ap=S.ui.em204===it.id+':'+i,b=(v,t,on)=>`<button class="btn sm ${on?'on pri':''}" data-a="em204" data-v="${it.id}:${i}:${v}">${t}</button>`;
 const nomi=a.cor?esc(a.cn):[a.p,...(a.con||[])].map(p=>esc(pn(p))).join(', ').replace(/, ([^,]*)$/,' e $1');
 let h=`<div class="em204" style="border-top:1px solid var(--line);padding:8px 0"><button type="button" data-a="em204" data-v="${it.id}:${i}:apri" aria-expanded="${ap}" style="display:flex;gap:8px;align-items:flex-start;width:100%;text-align:left;background:none;border:0;padding:4px 0;color:inherit;font:inherit;min-height:44px;cursor:pointer"><span style="flex:none">${sym(a.p)}</span><span style="flex:1;min-width:0"><b>${nomi}</b>${a.rossa?' <span class="chip dn">Linea rossa</span>':''}${a.ob?' <span class="chip dn">Fa muro</span>':''}<br>${esc(a.txt)}</span><span style="flex:none">${stato(it.acc[i])}</span></button>`;
 if(ap){let m=null;try{m=mosse(it,i)}catch(e){}
  h+=`<p ${ST}>${esc(cap(a.why||'migliora il testo'))}.${a.ob?' Se passa, ritira gli emendamenti di ostruzionismo e la legge va davanti alle altre.':''}</p>`;
  if(m){const c=(L,k)=>L.map(([p,y])=>`<span class="chip ${k}" style="white-space:normal">${esc(pn(p))}: ${DV[y]} (${S.seats[p]||0})</span>`).join('');
   h+=`<div class="row wrapr" style="gap:5px;margin:6px 0"><span class="note">Se lo accogli:</span>${c(m.su,'up')}${c(m.giu,'dn')}${window.COR209?(a.cor?COR209.chip(a):COR209.chipOp(a)):''}${!a.cor&&!m.su.length&&!m.giu.length?`<span class="chip" style="white-space:normal">nessun voto cambia${m.b===1?', è già a favore':m.b===0?', resta astenuto':', resta contrario'}</span>`:''}${Math.abs(m.dc)>=.005?`<span class="chip ${m.dc>0?'dn':'up'}">${m.dc>0?'costa':'risparmia'} ${n2(m.dc)}% del PIL</span>`:''}</div>`}
  h+=`<div class="row wrapr" style="gap:6px">${b('no','Respingi',it.acc[i]===false)}${b('odg','Prometti',it.acc[i]==='odg')}${b('si','Accogli',it.acc[i]===true)}</div>`}
 return h+'</div>'}
function blocco(it){if(!it.ams.length)return '';const K=it.ams.map((a,i)=>i).filter(i=>it.ams[i].cor),A=it.ams.map((a,i)=>i).filter(i=>!it.ams[i].op&&!it.ams[i].cor),O=it.ams.map((a,i)=>i).filter(i=>it.ams[i].op),b=(v,t)=>`<button class="btn sm" data-a="em204" data-v="${it.id}:x:${v}">${t}</button>`;
 return `<div class="lbl" style="margin-top:10px">Emendamenti</div><p ${ST}>${it.n204>it.ams.length?`Depositati ${it.n204}: questi ${it.ams.length} contano davvero, gli altri cadono in commissione. `:''}Tocca una richiesta per vedere chi conquisti e chi perdi.</p>${K.length?`<div style="margin:10px 0 4px"><b>Il tuo partito</b></div>`+K.map(i=>riga(it,i)).join(''):''}${A.length?`<div style="margin:10px 0 4px"><b>Alleati</b></div>`+A.map(i=>riga(it,i)).join(''):''}${O.length?`<div style="margin:12px 0 4px"><b>Opposizione</b></div>`+O.map(i=>riga(it,i)).join(''):''}<div class="row wrapr" style="gap:6px;margin-top:8px">${A.length>1?b('all','Accogli gli alleati'):''}${it.ams.length>1?b('none','Respingi tutto'):''}</div><p ${ST}>«Prometti» lascia il testo com’è e vale ${Math.round(odg()*100)}% di un sì: dopo ogni promessa, per un anno, le altre pesano meno.</p>`}
const _card=pipeCard;pipeCard=function(it){try{vecchi(it)}catch(e){}let h=_card.apply(this,arguments);if(it.stage!=='comm'||!it.ams.length&&h.includes('Previsione:'))return h;const B=it.ams.length?blocco(it):'<p class="note" style="margin:8px 0 0">Nessuno ha chiesto modifiche che contino.</p>',a=h.indexOf('<div class="lbl" style="margin-top:10px">Emendamenti</div>'),z='può astenersi o votare contro.</p>';
 if(a>=0){const e=h.indexOf(z,a);return e<0?h:h.slice(0,a)+B+h.slice(e+z.length)}
 const q=h.indexOf('<div class="row wrapr" style="gap:6px;margin-top:8px"><button class="btn sm" data-a="pipeacc"');return q<0?h:h.slice(0,q)+B+pipeForecast(it)+h.slice(q)};
/* ---------- 6. quando governano altri: gli emendamenti li scrivi tu ---------- */
const testoAI=l0=>{let l=l0;if(AMD[l0.id]&&!l0.em)l=aiPrune(composeLaw(getLaw(l0.id),parOf(l0)?aiLv(l0,S.gov.pm):null,[],emDef(l0.id,S.gov.pm)));return parOf(l)&&l.lv==null?lawInst(l,aiLv(l,S.gov.pm)):l};
const socio=()=>!!(S.gov&&(S.gov.cab.includes(S.me)||S.gov.sup.includes(S.me)));
const prob=(l,L,p,all)=>{const pm=S.gov.pm,d=util(pm,L)-util(pm,l),mg=govPartners().concat(pm).reduce((a,q)=>a+(S.seats[q]||0),0)/Math.max(1,CS());return clamp((all?.5:.24)+d*.16+(mg<.53?.12:0)+(all?((S.gov.psat[p]??55)<40?.12:0):0)+((S.P[p].ch||5)-5)*.02,.05,.9)};
function mie(it){if(it.m204&&it.m204.t===S.t+'|'+(it.done.amend||0))return it.m204.L;const l=testoAI(it.l),M=modifiche(l),V=voglie(l,S.me,M,.015),L=V.slice(0,4).map(x=>{const g=perche(S.me,l,x.m.L);return {k:x.m.k,to:x.m.to,t:x.m.t,w:g[0],g:g[1]||null,p:+prob(l,x.m.L,S.me,socio()).toFixed(2)}});it.m204={t:S.t+'|'+(it.done.amend||0),L};return L}
/* anche gli altri partiti ci provano sui testi del governo */
const _pa=proposeLawAI;proposeLawAI=function(l){const n0=(S.apipe||[]).length,r=_pa.apply(this,arguments),it=(S.apipe||[]).length>n0?S.apipe[S.apipe.length-1]:null;
 if(it&&!it.al204)try{const T=testoAI(it.l),M=modifiche(T),us=new Set(),o=[];const via=(L,all)=>{const p=L[Math.floor(RNG()*Math.min(3,L.length))];if(!p)return;const a=richiesta(T,p,all,M,us).find(x=>x.type==='voce');if(a)o.push({p,k:a.k,to:a.to,txt:a.txt,why:a.why,all:all?1:0})};via(alleati(),1);via(fuori(),0);it.al204=o}catch(e){it.al204=[]}return r};
const _as=apipeStep;apipeStep=function(){(S.apipe||[]).forEach(it=>{if(it.f204||!it.al204||S.t<it.due||!S.gov||it.pm!==S.gov.pm)return;it.f204=1;try{it.al204.forEach(a=>{const l=testoAI(it.l),L=cambia(l,a);if(!L)return;a.ok=RNG()<prob(l,L,a.p,a.all)?1:0;if(a.ok){L.party={...(L.party||{})};L.party[a.p]=(L.party[a.p]||0)+1.5;it.l=L;logm('In commissione passa l’emendamento di '+pn(a.p)+' su «'+lawName(it.l)+'»: '+a.txt.replace(/^./,c=>c.toLowerCase())+'.')}})}catch(e){}});return _as.apply(this,arguments)};
function mioBlocco(it){const ap=S.ui.ae204===it.id,n=it.done.amend||0;let h='';
 const al=(it.al204||[]).filter(a=>S.P[a.p]);if(al.length)h+=`<div class="lbl" style="margin-top:8px">Gli altri chiedono</div>`+al.map(a=>`<p ${ST}><b>${esc(pn(a.p))}</b> (${a.all?'alleato':'opposizione'}): ${esc(a.txt.replace(/^./,c=>c.toLowerCase()))}</p>`).join('');
 (it.mio204||[]).forEach(x=>h+=`<p ${ST}><span class="chip ${x.ok?'up':'dn'}">${x.ok?'Passato':'Respinto'}</span> Il tuo emendamento: ${esc(x.t.replace(/^./,c=>c.toLowerCase()))}</p>`);
 if(n<2)h+=`<div style="margin-top:8px"><button class="btn sm ${ap?'on':''}" data-a="ae204" data-v="${it.id}:apri" aria-expanded="${ap}">Scrivi un emendamento${n?' (ultimo)':''}</button></div>`;
 if(ap&&n<2){let L=[];try{L=mie(it)}catch(e){}h+=L.length?`<p ${ST}>Scegli che cosa cambiare. ${socio()?'Sei nella maggioranza: ti ascoltano di più.':'Dall’opposizione è difficile: conta quanto la modifica va bene anche a chi governa.'}</p>`+L.map((x,i)=>`<div style="border-top:1px solid var(--line);padding:8px 0"><div>${esc(x.t)}</div><p ${ST}>${esc(cap(x.w==='è più vicino alla sua linea'?'è più vicino alla tua linea':x.w))}. Probabilità: <b>${Math.round(x.p*100)}%</b></p><button class="btn sm" data-a="ae204" data-v="${it.id}:${i}" ${S.cap<1?'disabled':''}>Presenta · 1</button></div>`).join(''):`<p ${ST}>Il testo ti va bene così: non c’è una modifica che ti convenga.</p>`}
 return h}
const _ap=apipePanel;apipePanel=function(){let h=_ap.apply(this,arguments);if(!S||!S.apipe||!S.apipe.length||!S.gov||S.gov.pm===S.me)return h;
 h=h.replace('ogni azione costa 1 punto di capitale e si può usare una volta per testo.','ogni azione costa 1 punto di capitale e si usa una volta per testo; gli emendamenti, due.');
 S.apipe.forEach(it=>{const k=`<div><b>${esc(lawName(it.l))}</b> <span class="chip">${esc(pn(it.pm))}</span>`,a=h.indexOf(k);if(a<0)return;
  const bt=h.indexOf('data-v="'+it.id+':amend"',a);if(bt>=0){const s=h.lastIndexOf('<button',bt),e=h.indexOf('</button>',bt)+9;h=h.slice(0,s)+h.slice(e)}
  const f=h.indexOf('in aula.</p>',a);if(f<0)return;const ins=mioBlocco(it);h=h.slice(0,f+12)+ins+h.slice(f+12)});return h};
/* ---------- 7. comandi ---------- */
const _ac=act;act=function(a,v){
 if(a==='pipeam'){const [id,i]=String(v).split(':'),it=(S.pipe||[]).find(x=>x.id===id);if(it)return act('em204',id+':'+i+':'+(it.acc[+i]===true?'no':'si'));}
 if(a==='em204'){const q=String(v).split(':'),o=q.pop(),i=q.pop(),id=q.join(':'),it=(S.pipe||[]).find(x=>x.id===id);if(!it||it.stage!=='comm'){render();return}
  if(o==='apri'){const k=id+':'+i;S.ui.em204=S.ui.em204===k?null:k}
  else if(o==='none'){it.ams.forEach((x,n)=>it.acc[n]=false);it.dec204=1}
  else{const metti=(n,x)=>{it.acc[n]=x;it.dec204=1;/* due modifiche alla stessa voce non stanno insieme */if(x===true&&it.ams[n].type==='voce')it.ams.forEach((b,j)=>{if(j!==n&&b.type==='voce'&&b.k===it.ams[n].k)it.acc[j]=false})};
   if(o==='all')it.ams.forEach((x,n)=>{if(!x.op&&!x.cor&&!it.ams.some((y,j)=>j<n&&!y.op&&!y.cor&&y.type==='voce'&&x.type==='voce'&&y.k===x.k))metti(n,true)});else if(it.ams[+i])metti(+i,o==='si'?true:o==='odg'?'odg':false)}
  render();return}
 if(a==='ae204'){const q=String(v).split(':'),o=q.pop(),id=q.join(':'),it=(S.apipe||[]).find(x=>x.id===id);if(!it||!S.gov||S.gov.pm===S.me){render();return}
  if(o==='apri'){S.ui.ae204=S.ui.ae204===id?null:id;render();return}
  const x=mie(it)[+o];if(!x||S.cap<1||(it.done.amend||0)>=2){render();return}
  S.cap--;it.done.amend=(it.done.amend||0)+1;const ok=RNG()<x.p;it.mio204=[...(it.mio204||[]),{t:x.t,ok:ok?1:0}];S.ui.ae204=null;
  if(ok){const L=cambia(testoAI(it.l),x);if(L){L.party={...(L.party||{})};L.party[S.me]=(L.party[S.me]||0)+1.5;it.l=L}ch(S.me,.08);if(x.g)gm(S.me,x.g,.012);logm('Passa il tuo emendamento su «'+lawName(it.l)+'»: '+x.t.replace(/^./,c=>c.toLowerCase())+'.')}
  else{ch(S.me,.02);logm('La maggioranza respinge il tuo emendamento su «'+lawName(it.l)+'».')}
  render();return}
 return _ac.apply(this,arguments)};
/* ---------- 8. pensioni e tagli di spesa a portata di mano ---------- */
const PEN=/^pn_/,TAG=/^(sp_|spending$|cnel$|bloccopub$|penscong$|vitalizi$|stipmanager$|vendimm$|cl_part$)/;
const _ok=ecoOk174;window.ecoOk174=(k,V,l)=>k==='pens'?PEN.test(l.id)||/pension/i.test(l.name||''):k==='tag'?TAG.test(l.id)||((V.cost||0)<=-.02):_ok(k,V,l);
if(typeof ecoTab==='function'){const _et=ecoTab;ecoTab=function(){const h=_et.apply(this,arguments);if(!S||!S.gov||(C[S.cid]||{}).city)return h;return h+`<div class="card" id="sp204"><h3>Spesa e pensioni</h3><p class="note">Le leggi che fanno risparmiare lo Stato e quelle che cambiano le pensioni, con quanto costano o rendono.</p><div class="row wrapr" style="gap:6px"><button class="btn" data-a="cre174" data-v="tag">Revisione della spesa</button><button class="btn" data-a="cre174" data-v="pens">Riforme delle pensioni</button></div></div>`}}
/* voci d'attuazione rimaste da vecchie versioni con numeri senza senso: non si vedevano, ma un salvataggio antico poteva averle accese */
Object.values(AMD).forEach(A=>{if(A&&A.it)A.it=A.it.filter(i=>!(i.e&&(Math.abs(i.e.cost||0)>5||Math.abs(i.e.rev||0)>5)))});
window.COMM204={scrivi,cambia,modifiche,voglie,richiesta,prob,mie,alleati,fuori,mosse,odg};
GUIDE131.push(()=>[['In commissione','Quando presenti una legge, alleati e opposizione chiedono di cambiarne le voci: ognuno propone quello che serve ai suoi elettori. Tocca una richiesta e vedi chi voterebbe a favore e chi perderesti, e quanto costa. Puoi respingere, accogliere o promettere: la promessa non cambia il testo, e dopo ogni promessa, per un anno, le altre pesano meno. Una linea rossa respinta fa arrabbiare l’alleato. Se chi «fa muro» ottiene la sua modifica, ritira gli emendamenti di ostruzionismo e la legge va davanti alle altre. Se scegli subito, la commissione chiude alla scadenza senza aspettarti.'],['Emendare i testi del governo','Quando governano altri puoi scrivere fino a due emendamenti per ogni testo, scegliendo quale voce cambiare. Vedi la probabilità che passi: è più alta se sei nella maggioranza o se la modifica va bene anche a chi governa.'],['Revisione della spesa e pensioni','In Economia due pulsanti portano alle leggi che tagliano la spesa e a quelle sulle pensioni. Tagliare libera soldi ma scontenta qualcuno: ogni legge dice chi. Le riforme arrivano nella loro epoca.']]);
})();
