/* ===== v168: la storia lunga — un solo motore per tutti i Paesi =====
   Una partita che parte dalla prima elezione utile e arriva a oggi. Gli scenari storici diventano capitoli: quando la data li raggiunge
   cambia S.cid, e con lui lessico, prezzi, fatti dell'epoca, nomi reali. I partiti nascono, si dividono, si fondono e spariscono
   solo se nel tuo Paese ci sono le condizioni; se tocca al tuo, scegli tu.
   I dati di ogni Paese stanno in un modulo a parte: SAGA171.add('IT',{…}). */
(function(){
const DATI={},Q=(y,q)=>4*(y-2026)+(q||0),sg=()=>S&&S.saga&&DATI[S.saga.c]?S.saga:null,dt=()=>DATI[S.saga.c];
const lerp=(a,b,f)=>a+(b-a)*f,J=o=>JSON.parse(JSON.stringify(o));
/* ---------- 1) i capitoli: C[...] segue la partita e torna com'era quando si gioca altro ---------- */
const PRI={};let sporco=null;
const puro=k=>PRI[k]||(PRI[k]=k.includes('#')?taglia(k):J({regions:C[k].regions,veto:C[k].veto||{},econ:C[k].econ,mon:C[k].mon||null,gdp:C[k].gdp,cur:C[k].cur,seats:C[k].seats,seats2:C[k].seats2??null,est:C[k].est??null,sva:C[k].sva??null,name:C[k].name,term:C[k].term,ec:C[k].ec||null}));
/* 'PT1976#250' = i collegi di quello scenario con un altro numero di seggi */
function taglia(k){const [c,n]=k.split('#'),o=J(puro(c)),w={};let fx=0;o.regions.forEach(r=>{if(r.fixed)fx+=r.seats;else w[r.id]=r.seats});const a=largestRem(w,+n-fx);o.regions.forEach(r=>{if(!r.fixed)r.seats=a[r.id]});o.seats=+n;return o}
/* la stessa sigla può essere un altro partito in un altro capitolo: chi={'ES1982:CDL':'CDS'}; '-' = partito che la storia lunga chiama in altro modo */
const CH_=()=>dt().chi||{},conC=(k,id)=>CH_()[k+':'+id]||id,sigC=(k,c)=>{const X=CH_();for(const q in X)if(X[q]===c&&q.startsWith(k+':'))return q.slice(k.length+1);return X[k+':'+c]?null:c};
const refC=(k,c)=>{const z=sigC(k,c);return z==null?null:refP(k+':'+z)};
const tr=(k,o)=>{if(!dt().chi)return o;const r={};Object.keys(o||{}).forEach(i=>r[conC(k,i)]=o[i]);return r};
function pulisci(){if(!sporco)return;const c=C[sporco],p=J(puro(sporco));sporco=null;c.term=p.term;if(p.ec)c.ec=p.ec;Object.values(DATI).forEach(x=>x.via&&x.via());c.regions.forEach((r,i)=>{r.b=p.regions[i].b;r.seats=p.regions[i].seats;if(p.regions[i].sen!=null)r.sen=p.regions[i].sen});
 c.veto=p.veto;Object.keys(c.econ).forEach(k=>{if(!(k in p.econ))delete c.econ[k]});Object.assign(c.econ,p.econ);if(p.mon)c.mon=p.mon;else delete c.mon;c.gdp=p.gdp;c.cur=p.cur;c.name=p.name;['seats','seats2','est','sva'].forEach(k=>{if(p[k]==null)delete c[k];else c[k]=p[k]})}
/* valore di una tabella [[t,{…}],…] a una data, in proporzione tra i due punti vicini (geo = crescita composta) */
function tra(T,t,geo){let i=0;while(i<T.length-1&&T[i+1][0]<=t)i++;const a=T[i],b=T[Math.min(i+1,T.length-1)],f=b[0]>a[0]?clamp((t-a[0])/(b[0]-a[0]),0,1):0,o={};
 Object.keys(a[1]).forEach(k=>{const x=a[1][k],y=b[1][k];o[k]=y==null||typeof x!=='number'?x:geo?x*Math.pow(y/x,f):lerp(x,y,f)});return o}
const NUM=['gpot','ustar','pit','rn'];
function econT(d){if(d.econT)return d.econT;const L=d.cap.map(([k,t])=>[t,Object.fromEntries(NUM.map(n=>[n,puro(k).econ[n]]))]);(d.econ||[]).forEach(([y,o])=>L.push([Q(y),o]));L.sort((a,b)=>a[0]-b[0]);
 L.forEach((x,i)=>NUM.forEach(n=>{if(x[1][n]==null)x[1][n]=n==='rn'?2.5:n==='pit'?2:L[Math.max(0,i-1)][1][n]}));return d.econT=L}
function scena(){if(MUTO)return;const s=sg();if(!s||!C[S.cid]){pulisci();return}
 if(sporco&&sporco!==S.cid)pulisci();const d=dt(),c=C[S.cid],p=puro(S.cid),sz=puro(s.sz||S.cid);sporco=S.cid;
 /* regioni: seggi della riforma in vigore, radicamento dei partiti che qui hanno un'altra sigla */
 c.regions.forEach((r,i)=>{const q=sz.regions.find(x=>x.id===r.id);if(q){r.seats=q.seats;if(q.sen!=null)r.sen=q.sen}const b={...tr(S.cid,p.regions[i].b)};S.plist.forEach(x=>{const k=conc(x);if(b[x]==null&&k!==x&&b[k]!=null)b[x]=b[k];if(b[x]==null){const v=radici(x,r.id);if(v!=null)b[x]=v}});
  /* il radicamento cambia con gli anni anche dentro il primo capitolo */
  if(S.cid===d.cap[0][0])(d.luoghi||[]).forEach(([t,o])=>{if(S.t>=t)S.plist.forEach(x=>{const z=o[conc(x)];if(z&&z[r.id]!=null)b[x]=z[r.id]})});r.b=b});
 ['seats','seats2','est','sva'].forEach(k=>{if(sz[k]!=null)c[k]=sz[k]});
 const V={...(d.veti?J(d.veti):{}),...tr(S.cid,J(p.veto))};if(d.chi)Object.keys(V).forEach(k=>V[k]=V[k].map(x=>x==='*'?x:conC(S.cid,x)));S.plist.forEach(x=>{const k=conc(x);if(k!==x&&V[k]&&!V[x])V[x]=V[k]});Object.keys(V).forEach(k=>{S.plist.forEach(x=>{const z=conc(x);if(z!==x&&V[k].includes(z)&&!V[k].includes(x))V[k].push(x)})});c.veto=V;
 if(d.nome)c.name=d.nome;if(d.durata)c.term=d.durata.filter(z=>z[0]<=S.t).pop()[1];
 if(S.t<0){Object.assign(c.econ,tra(econT(d),S.t));/* v175: dove i tassi di partenza sono da inflazione altissima, il livello di riferimento scende con gli anni */if(d.tassi&&S.cid===d.cap[0][0])Object.assign(c.econ,tra(d.tassi.map(([y,base,pol])=>[Q(y),{base,pol}]),S.t))}
 if(d.mon&&S.t<0){const m=tra(d.mon,S.t,1),eu=isEuro();const base=d.monC&&d.monC()||p.mon||d.monB;if(p.mon||!eu)c.mon={...base,k:m.k,gdp:m.gdp<30?+m.gdp.toFixed(2):Math.round(m.gdp)/* v176: nell'Irlanda del 1948 il PIL arrotondato era zero */}}
 /* v182: seggi per area, data per data, e ritocchi di un solo Paese (i grandi elettori americani) */
 if(d.posti&&S.t<0&&!(s.sz)){const o=(d.posti.filter(x=>x[0]<=S.t).pop()||d.posti[0])[1];c.regions.forEach(r=>{if(o[r.id]!=null)r.seats=o[r.id]})}
 if(d.scena)d.scena(c);
 if(window.MON135)MON135.sync()}
/* un partito senza dati in questo capitolo tiene il radicamento dell'ultimo in cui c'era */
function radici(x,r){const d=dt(),k=conc(x),L=d.cap.map(z=>z[0]);let i=L.indexOf(S.cid);for(let n=1;n<L.length;n++)for(const j of [i-n,i+n]){if(!L[j])continue;const q=puro(L[j]).regions.find(z=>z.id===r),z=q&&q.b&&tr(L[j],q.b)[k];if(z!=null)return z}return null}
/* ---------- 2) chi è chi: la sigla nella partita e quella nei libri ---------- */
const conc=x=>{const s=sg();return s&&s.al[x]||x};
const loc=k=>{if(!S)return null;return S.plist.find(x=>conc(x)===k)||null};
const refP=r=>{if(!r)return null;const [c,k]=r.split(':');const q=C[c]&&C[c].parties.find(p=>p.id===k)||null,o=q&&S&&S.saga&&DATI[S.saga.c]&&DATI[S.saga.c].nom;return o&&o[r]?{...q,...o[r]}:q};
const quota=p=>computeShares().nat[p]||0;
/* porta un partito a una certa quota di voti */
let MUTO=false;/* v176: negli anni ripercorsi in silenzio i voti si calcolano solo alla fine */
function metti(p,v){if(!S.P[p]||MUTO)return;v=clamp(v,.001,.9);for(let i=0;i<14;i++){const c=clamp(quota(p),1e-6,.999);S.P[p].base+=.95*(Math.log(v/(1-v))-Math.log(c/(1-c)))}}
const vuoti=o=>(S.pollsters||[]).forEach(ps=>{if(ps.h&&ps.h[o]==null)ps.h[o]=gauss()*.005});
/* identità di un partito dai dati: ref prende uno scenario, o aggiunge o corregge */
const carta=f=>{const r=refP(f.ref)||{},o=f.o||{};return {name:o.name||r.name,leader:o.leader||r.leader,fam:o.fam||r.fam,color:o.color||r.color,sg:o.sg||null,pos:[...(o.pos||r.pos||[0,0,0])],...(f.reg&&(o.only||r.only)?{only:[...(o.only||r.only)]}:{})}};
function nasci(f,id,v){const o=carta(f);S.P[id]={id,...o,ch:o.ch||5,tgt:0,base:0,camp:{},gm:{},saga:1};if(!S.plist.includes(id))S.plist.push(id);S.rel[id]=S.rel[id]||0;S.seats[id]=S.seats[id]||0;if(S.sseats)S.sseats[id]=S.sseats[id]||0;
 S.coal=S.coal.map(c=>c.filter(x=>x!==id)).filter(c=>c.length);S.coal.push([id]);vuoti(id);try{genProfile(S.P[id])}catch(e){}scena();
 metti(id,v);return id}
/* i voti si spostano: da = {sigla: parte dei suoi voti}; senza da vengono un po' da tutti */
/* chi nasce non prende il posto di chi porta ancora quella sigla con un altro nome (i comunisti greci del 1991, usciti dalla lista che era nata dalla loro) */
function libero(k){let i=k,n=2;while(S.plist.includes(i))i=k+n++;segna(i,k);return i}
function parte(f,id){id=libero(id);const n0=computeShares().nat;let v=0;const via={};Object.entries(f.da||{}).forEach(([k,w])=>{const x=loc(k);if(x){if(x===S.me&&f.k==='nasce')w*=.55;via[x]=n0[x]*(1-w);v+=n0[x]*w}});
 if(f.v)v=Math.max(v,f.v/100);nasci(f,id,v);for(let i=0;i<4;i++){Object.entries(via).forEach(([x,w])=>metti(x,w));metti(id,v)}
 const da=loc(Object.keys(f.da||{})[0]);if(da)seggi(da,id,f.mp==null?Object.values(f.da)[0]*.6:f.mp);return id}
function seggi(a,b,q){[S.seats,S.sseats].forEach(m=>{if(!m)return;const n=Math.round((m[a]||0)*q);m[a]=(m[a]||0)-n;m[b]=(m[b]||0)+n});
 if(S.gov&&S.gov.pm!==b&&!govPartners().includes(b)&&(S.gov.pm===a||govPartners().includes(a))&&q>.02&&(S.seats[b]||0)>0){S.gov.sup.push(b);S.gov.psat[b]=42}}
function identita(p,f){const P=S.P[p],o=carta(f),old=P.name,v=quota(p);P.name=o.name;P.color=o.color||P.color;P.fam=o.fam||P.fam;P.ab=f.n&&f.n!==p?f.n:null;P.sg=o.sg||null;
 if(p===S.me)P.pos=P.pos.map((x,i)=>Math.round((x+o.pos[i])/2));else{P.pos=o.pos.map(x=>clamp(Math.round(x),-10,10));if(o.leader&&f.capo!==0)P.leader=o.leader}
 scena();metti(p,v);return old}
const segna=(p,k)=>{const s=sg();if(!k||p===k)delete s.al[p];else s.al[p]=k};
/* ---------- 3) i fatti ---------- */
const IDX=()=>dt().fatti;
const detto=(f,ok,x)=>{const s=sg();s.f[f.id]=ok?1:-1;if(!ok&&f.altro)f.altro();s.st.push({i:f.id,t:Math.max(S.t,Math.min(f.t,S.t+1)),ok:ok?1:0,x:x||''})};
const avviso=(f,t,x)=>{logm(t+'.');newsAdd('event',{t,c:x||''},2.2);if(!f.piano)openModal({kind:'msg',kick:'La storia lunga',t,tx:x})};
const P_=k=>{const x=loc(k);return x?S.P[x].name:null};
/* testo: {PSI} diventa il nome che quel partito ha in questa partita */
const testo=x=>String(typeof x==='function'?x():x||'').replace(/\{([A-Z0-9]+)\}/g,(m,k)=>P_(k)||(s=>s||'un partito')(nomeStorico(k)));
const nomeStorico=k=>{for(const [c] of dt().cap){const p=refC(c,k);if(p)return p.name}const f=IDX().find(z=>z.n===k);return f?carta(f).name:null};
/* chi c'è davvero tra i protagonisti di un fatto */
const chi=f=>f.k==='fonde'||f.k==='lista'?[loc(f.a),loc(f.b)]:f.p?[loc(f.p)]:[];
/* un fatto può legare i partiti a una parte del Paese (dove: il Belgio che si divide per lingua) e dare un nome nuovo a chi resta (resta) */
function esegui(f){const n0=f.dove?computeShares().nat:null,r=esegui0(f);
 if(f.dove){const L=Object.keys(f.dove).map(k=>[loc(k),k]).filter(x=>x[0]);const v={};L.forEach(([p])=>v[p]=quota(p));L.forEach(([p,k])=>{S.P[p].only=[...f.dove[k]]});for(let i=0;i<5;i++)L.forEach(([p])=>metti(p,v[p]));L.forEach(([a])=>L.forEach(([b])=>{if(a<b)try{bump(a,b,14)}catch(e){}}))}
 if(f.resta){const p=loc(f.p);if(p&&p!==loc(f.n))identita(p,{...f.resta,capo:f.resta.o&&f.resta.o.leader||f.resta.ref?1:0})}
 return r}
function esegui0(f){const s=sg();
 if(f.k==='scinde'){parte(f,f.n);if(f.f)f.f();return}
 if(f.k==='nasce'){parte(f,f.n);if(f.f)f.f();return}
 if(f.k==='cambia'){const p=loc(f.p);identita(p,f);segna(p,f.n||f.p);scena();if(f.f)f.f();return}
 if(f.k==='fonde'){const a=loc(f.a),b=loc(f.b);if(a&&b)fondi(a,b,f);const p=loc(f.a)||loc(f.b);if(p&&(f.ref||f.o)&&!(p===S.me&&s.mio===f.id))identita(p,f);if(p)segna(p,f.n||(p===a?f.a:conc(p)));/* v174: senza un nome nuovo resta quello che era: prima un partito nato da una fusione, alla seconda fusione, perdeva il filo della sua storia */scena();if(f.f)f.f();return}
 if(f.k==='muore'){const p=loc(f.p);sciogli(p,f);if(f.f)f.f();return}
 if(f.k==='lista'){const a=loc(f.a),b=loc(f.b);if(a&&b){S.coal=S.coal.map(c=>c.filter(x=>x!==a&&x!==b)).filter(c=>c.length);S.coal.push([a,b]);try{bump(a,b,12)}catch(e){}}if(f.f)f.f();return}
 if(f.k==='colpo'){if(f.f)f.f()}}
function fondi(a,b,f){const v=quota(a)+quota(b)*(f&&f.tieni||.92),io=S.me===a||S.me===b,capo=io?S.P[S.me].leader:null,pos=[...S.P[a].pos],mia=S.me===a;mergeParties(a,b,null,false);if(io){S.P[a].leader=capo;if(!mia)S.mps=[]}else S.P[a].pos=pos;delete sg().al[b];scena();metti(a,v);if(io)try{syncMPs()}catch(e){}}
function sciogli(p,f){const n0=computeShares().nat,v=n0[p],V=Object.entries(f.verso||{}).map(([k,w])=>[loc(k),w]).filter(x=>x[0]&&x[0]!==p);const to=V.length?V.slice().sort((a,b)=>b[1]-a[1])[0][0]:null;
 if(to){/* chi raccoglie i resti di un altro resta nelle Regioni in cui era */
  const pos=[...S.P[to].pos],ch0=S.P[to].ch,on=S.P[to].only;mergeParties(to,p,null,false);S.P[to].pos=pos;S.P[to].ch=ch0;if(on&&on.length)S.P[to].only=on}
 else{[S.seats,S.sseats].forEach(m=>{if(m){m.ALT=(m.ALT||0)+(m[p]||0);m[p]=0}});S.plist=S.plist.filter(x=>x!==p);S.coal=S.coal.map(c=>c.filter(x=>x!==p)).filter(c=>c.length);if(S.gov){S.gov.cab=S.gov.cab.filter(x=>x!==p);S.gov.sup=S.gov.sup.filter(x=>x!==p);delete S.gov.psat[p];if(S.gov.pm===p)S.gov.pm=govPartners().sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0]||S.plist.slice().sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0]}
  if(S.landGov)Object.keys(S.landGov).forEach(r=>S.landGov[r]=S.landGov[r].filter(x=>x!==p))}
 delete sg().al[p];scena();for(let i=0;i<3;i++)V.forEach(([x,w])=>metti(x,n0[x]+v*w))}
/* passare alla guida di un altro partito, con la propria faccia */
function vai(id,u){const old=S.me,capo=S.P[old].leader;S.me=id;S.P[id].leader=capo;try{S.P[old].leader=genName(old)}catch(e){}
 S.mps=[];try{syncMPs()}catch(e){}S.unity=u||70;S.coal=S.coal.map(c=>c.filter(x=>x!==id)).filter(c=>c.length);S.coal.push([id]);sg().mossa=S.t;const pos=S.P[id].pos;(S.cur||[]).forEach((c,i)=>{c.pos=pos.map(x=>i===2?x:clamp(Math.round(x*(i?1.4:.5)),-10,10));c.sat=64});scena()}
/* ---------- 4) le scelte quando la storia bussa alla tua porta ---------- */
const mio=f=>chi(f).includes(S.me);
function scelte(f){const n=()=>carta(f).name;
 if(f.k==='scinde')return [
  ['Trattenerli a ogni costo',()=>{const ok=RNG()<.22+S.unity/170;if(ok){S.unity=clamp(S.unity-6,0,100);ch(S.me,-.1);detto(f,false,'li hai trattenuti');return 'Notti di riunioni, un posto in direzione per ciascuno e un documento che non dice niente. Restano tutti. La storia, qui, prende un’altra strada.'}
    esegui({...f,da:Object.fromEntries(Object.entries(f.da).map(([k,w])=>[k,w*1.15]))});S.unity=clamp(S.unity-8,0,100);detto(f,true,'hai provato a fermarli');return 'Non basta. Se ne vanno sbattendo la porta, e portano via più gente del previsto: nasce '+n()+'.'}],
  ['Lasciarli andare',()=>{esegui(f);S.unity=clamp(S.unity+9,0,100);detto(f,true,'li hai lasciati andare');return 'Vi salutate con freddezza. Nasce '+n()+'. Chi resta la pensa allo stesso modo, ed è già qualcosa.'}],
  ['Andare con loro',()=>{esegui({...f,da:Object.fromEntries(Object.entries(f.da).map(([k,w])=>[k,Math.min(.6,w*1.35)]))});const old=S.P[S.me].name;vai(f.n,78);detto(f,true,'hai guidato la scissione');return 'Ti alzi, prendi il cappotto e metà della sala si alza con te. Da oggi guidi '+S.P[S.me].name+'. '+old+' va avanti senza di te.'}]];
 if(f.k==='cambia')return [
  [f.si||'Cambiare nome e simbolo',()=>{const old=S.P[S.me].name;esegui(f);const v=quota(S.me);S.unity=clamp(S.unity-7,0,100);metti(S.me,v*(f.guad||1.06));detto(f,true,'hai cambiato nome');return 'Si vota per alzata di mano, qualcuno piange. '+old+' diventa '+S.P[S.me].name+', un po’ più vicino ai tempi. I vecchi iscritti riconsegnano la tessera, qualcuno nuovo la prende.'}],
  [f.no2||'Restare quello che siamo',()=>{const v=quota(S.me);segna(S.me,f.n);S.unity=clamp(S.unity+7,0,100);metti(S.me,v*(f.perd||.94));scena();detto(f,false,'hai tenuto il vecchio nome');return 'Il nome non si tocca. In sala cantano, fuori molti scuotono la testa. La storia vera andò diversamente.'}]];
 if(f.k==='fonde'){const o=chi(f).find(x=>x&&x!==S.me);return [
  ['Fondersi',()=>{esegui(f);S.unity=clamp(S.unity-6,0,100);detto(f,true,'hai unito i due partiti');return 'Due sedi, due casse, due inni: da domani uno solo. '+S.P[S.me].name+' ha '+(S.seats[S.me]||0)+' deputati e tu sei alla guida.'}],
  ['Restare da soli',()=>{S.unity=clamp(S.unity+5,0,100);detto(f,false,'hai rifiutato la fusione');if(o)try{bump(S.me,o,-6)}catch(e){}return 'Meglio piccoli che annacquati, dici. '+(o?pn(o)+' ci resta male.':'')+' La fusione dei libri di storia qui non avviene.'}],
  ['Solo un’alleanza',()=>{detto(f,false,'hai scelto l’alleanza, non la fusione');if(o){S.coal=S.coal.map(c=>c.filter(x=>x!==S.me&&x!==o)).filter(c=>c.length);S.coal.push([S.me,o]);try{bump(S.me,o,8)}catch(e){}}return 'Stesse liste, due tessere. '+(o?'Con '+pn(o)+' ci si presenta insieme e poi si vede.':'')}]]}
 if(f.k==='lista'){const o=chi(f).find(x=>x&&x!==S.me);return [
  ['Lista comune con '+(o?pn(o):'l’alleato'),()=>{esegui(f);S.unity=clamp(S.unity-4,0,100);detto(f,true,'hai firmato l’alleanza');return 'Un solo simbolo sui manifesti, due segretari che si dividono i minuti di comizio. Alle urne ci si presenta insieme.'}],
  ['Ognuno con il suo simbolo',()=>{S.unity=clamp(S.unity+5,0,100);detto(f,false,'hai rifiutato l’alleanza');if(o)try{bump(S.me,o,-5)}catch(e){}return 'Meglio contarsi, dici. Nella storia vera, quell’anno, i due partiti andarono al voto insieme.'}]]}
 if(f.k==='muore'){const V=Object.keys(f.verso||{}).map(loc).filter(x=>x&&x!==S.me&&portata(x))[0];return [
  ['Resistere',()=>{const v=quota(S.me);metti(S.me,v*.86);S.unity=clamp(S.unity+4,0,100);detto(f,false,'non hai chiuso il partito');return 'La sede resta aperta, con meno sedie e la stessa targa. Nella storia vera, in questi mesi, il partito chiudeva.'}],
  ['Rifondarlo con facce nuove',()=>{const P=S.P[S.me],v=quota(S.me);P.name=/^Nuov/.test(P.name)?P.name:(/^(Unione|Lega|Sinistra|Alleanza|Socialdemocrazia|Democrazia|Rete|La )/.test(P.name)?'Nuova ':'Nuovo ')+P.name.replace(/^(Il|La) /,'');P.ch=clamp(P.ch+.7,0,10);S.unity=clamp(S.unity-12,0,100);metti(S.me,v*.97);scena();detto(f,false,'hai rifondato il partito');return 'Fuori i volti di sempre, dentro trentenni e un nome ripulito: '+P.name+'. Metà degli iscritti storici non si presenta.'}]].concat(V?[
  ['Confluire in '+pn(V),()=>{const n=pn(V);const v=quota(S.me);sg().mio=f.id;const old=S.P[S.me].name;fondi(V,S.me,{tieni:.75});S.unity=52;scena();detto(f,true,'sei confluito in '+n);return old+' chiude. Porti in dote voti e uomini, e nel giro di un congresso la guida di '+n+' è tua. Non tutti applaudono.'}]]:[])}
 return [['Avanti',()=>{esegui(f);detto(f,true);return ''}]]}
/* un partito nuovo che promette: puoi lasciare il tuo, ma la gente se lo ricorda */
/* si cambia partito solo verso casa di gente che la pensa in modo simile, e si prende la guida solo di partiti alla tua portata */
const vicino=(a,b)=>a&&b&&dist3(a,b)<=5;
const diqui=p=>{const o=S.P[p].only,m=me().only;return !(o&&o.length)||!!(m&&m.some(r=>o.includes(r)))};
const portata=p=>p&&S.P[p]&&diqui(p)&&vicino(S.P[p].pos,me().pos)&&quota(p)<=Math.max(.06,quota(S.me)*3);
const puoi=f=>f.casa&&(sg().mossa==null||S.t-sg().mossa>=40)&&vicino((carta(f)||{}).pos,me().pos);
const casa=f=>[['Buona fortuna a loro',()=>{return 'Mandi un telegramma di auguri. Da domani è un avversario in più.'}],
 ['Lasciare tutto e guidarlo tu',()=>{const id=loc(f.n);if(!id)return '';const old=S.P[S.me].name;vai(id,58);S.P[id].ch=clamp(S.P[id].ch-.4,0,10);sg().st[sg().st.length-1].x='sei passato alla sua guida';return 'Lasci '+old+' con una lettera di mezza pagina. I giornali contano quante volte hai detto «mai». Ora guidi '+S.P[id].name+'.'}]];
const eid=f=>'sg_'+f.id;
function registra(d){d.fatti.forEach(f=>{if(evById(eid(f)))return;f.t=Q(f.y,f.q);
 GEV.push({id:eid(f),cat:'par',cond:()=>false,t:f.h,tx:()=>testo(f.x),get ch(){return S&&S.saga&&S.saga.ap===f.id?S.saga.ap2?casa(f):scelte(f):scelte(f)}})})}
const apri=(f,due)=>{const s=sg();s.ap=f.id;s.ap2=due?1:0;const id=eid(f);if(S.modal)S.queue.push({kind:'evq',id,ek:'x'});else openEvent(evById(id),'x')};
/* si può ancora scegliere una volta sola: la risposta data resta */
function passo(){const s=sg();if(!s||S.over||(S.regime&&S.regime!=='dem'))return;
 for(const f of IDX()){if(s.f[f.id]||f.t>S.t+1)continue;
  if(s.ap===f.id&&(S.modal&&S.modal.id===eid(f)||S.queue.some(q=>q.id===eid(f))))return;
  const ci=f.k==='lista'?!!(loc(f.a)&&loc(f.b)):f.k==='fonde'?chi(f).filter(Boolean).length>=1&&loc(f.a)!==loc(f.b):f.p?!!loc(f.p):true,gia=f.n&&f.k!=='cambia'&&f.k!=='fonde'&&loc(f.n);
  if(!ci||gia){if(gia)s.f[f.id]=2;else if(f.non===''||f.piano)s.f[f.id]=-1;else detto(f,false,'mancava il protagonista');continue}
  let ok=true;try{ok=!f.se||f.se()}catch(e){console.log('171 se',f.id,e.message)}
  if(!ok){if(S.t>f.t+(f.fino||4)){if(f.non===''){s.f[f.id]=-1;continue}detto(f,false,testo(f.non)||'non c’erano le condizioni');if(f.non)avviso({piano:f.k!=='colpo'&&!f.casa},'Non succede: '+f.h.toLowerCase(),testo(f.non))}continue}
  if(mio(f)&&f.k!=='colpo'&&f.k!=='nasce'){if(f.k==='fonde'&&chi(f).filter(Boolean).length<2){esegui(f);detto(f,true);continue}apri(f);return}
  const x=testo(f.x);esegui(f);detto(f,true);
  if(puoi(f)&&loc(f.n)&&loc(f.n)!==S.me&&!(S.gov&&S.gov.pm===S.me)){apri(f,1);logm(f.h+'.');newsAdd('event',{t:f.h,c:''},2.2);return}
  avviso(f,f.h,x)}}
/* i volti: chi guida i partiti cambia alle date dei libri, se il partito c'è e non è il tuo */
function volti(){const s=sg();(dt().volti||[]).forEach(([y,q,k,n],i)=>{const t=Q(y,q);if(S.t<t||S.t>t+3||(s.v=s.v||{})[i])return;s.v[i]=1;const p=loc(k);if(!p||S.P[p].leader===n)return;if(p===S.me){testimone(n);return}const o=S.P[p].leader;S.P[p].leader=n;S.P[p].ch=clamp(4.8+RNG()*1.6,0,10);try{genProfile(S.P[p])}catch(e){}logm('Cambio di leader: '+n+' sostituisce '+o+' alla guida di '+S.P[p].name+'.')})}
/* ---------- il testimone: nessuno guida un partito per ottant'anni ---------- */
const mioNome=()=>{const a=SETUP.me154;return !!(a&&a.n&&me().leader===a.n)||S.saga.io===me().leader};
function testimone(n){const s=sg();if(!S.P[S.me]||S.P[S.me].np||!S.plist.includes(S.me))return;s.nuovo=n;s.capoT=S.t;openEvent(evById('sg_volto'),'x')}
function guida(){const s=sg(),l=me()&&me().leader;if(!l)return;if(s.capo!==l){s.capo=l;s.capoT=S.t;return}const v=S.t-(s.capoT||S.t),d=dt().volti||[];if(v<72||S.modal||S.elecT-S.t<2)return;
 if(d.some(([y,q,k])=>loc(k)===S.me&&Q(y,q)>S.t&&Q(y,q)-S.t<12))return;testimone(genName())}
const passaA=n=>{const o=me().leader;if(S.saga.pot&&S.saga.pot[S.me])S.saga.pot[S.me]*=.4;me().leader=n;S.saga.capo=n;S.saga.capoT=S.t;me().ch=clamp(5+RNG()*1.8,0,10);try{genProfile(me())}catch(e){}logm('Passaggio del testimone: '+n+' prende il posto di '+o+'.');return o};
GEV.push({id:'sg_volto',cat:'par',cond:()=>false,t:'Il passaggio del testimone',tx:()=>{const s=S&&S.saga;return s?me().leader+' guida il partito da tempo, e nelle sezioni gira un altro nome: '+s.nuovo+'. Il congresso è convocato.':''},get ch(){const s=S&&S.saga;if(!s)return [];const n=s.nuovo||'';return [
 ['Lasciare il posto a '+n,()=>{const o=passaA(n);S.unity=clamp(S.unity+7,0,100);if(S.rival)S.rival.str=clamp(S.rival.str-25,0,100);return o+' saluta dal palco e riceve l’applauso più lungo della sua vita. Da domani tratti, voti e comizi passano da '+n+'. La strategia resta tua.'}],
 ['Restare ancora',()=>{initRival();S.rival.name=n;S.rival.str=clamp(S.rival.str+30,0,100);S.unity=clamp(S.unity-6,0,100);ch(S.me,-.3);return n+' stringe le mani in fondo alla sala e conta i delegati. Il congresso lo vinci tu, ma da stasera hai uno sfidante vero.'}],
 ['Farne il tuo vice',()=>{const ok=RNG()<.35+S.unity/200;S.unity=clamp(S.unity+(ok?4:-3),0,100);if(ok){S.saga.capoT=S.t-52;return n+' accetta. Tra qualche anno toccherà a lui o a lei, e lo sapete tutti e due.'}initRival();S.rival.name=n;S.rival.str=clamp(S.rival.str+18,0,100);return n+' ringrazia e rifiuta: «Non faccio il vice a nessuno». Esce dalla sala con metà dei giovani.'}]]}});
/* ---------- i conti dell'epoca: il debito vero come vento, le tue scelte come timone ---------- */
function debT(d){if(d.debT)return d.debT;const L=d.cap.map(([k,t])=>[t,{d:puro(k).econ.debt}]);(d.debito||[]).forEach(([y,v])=>L.push([Q(y),{d:v}]));L.push([0,{d:puro(d.oggi||sg().c).econ.debt}]);return d.debT=L.sort((a,b)=>a[0]-b[0])}
function epoca(){const s=sg();if(!s||S.t>=0||!C[S.cid])return 0;const d=dt(),c=C[S.cid],e=E(),T=debT(d),a=tra(T,S.t).d,b=tra(T,Math.min(0,S.t+4)).d;
 const serve=b-a+a*(c.econ.gpot+(c.econ.pit||2))/100,sp=Object.keys(SPEND).reduce((x,k)=>x+c.spend[k],0),en=Object.keys(TAX).reduce((x,k)=>x+c.tax[k],0)+c.tax.tal;
 return clamp(serve-(e.avgR*(a*.25+e.debt*.75)/100+sp-en),-9,14)}
const _edE=econDerived;econDerived=function(){_edE.apply(this,arguments);try{const s=sg();if(s&&S.t<0){const e=E(),v=Math.min(epoca(),Math.max(0,15-e.def)/* v176: nemmeno la recessione peggiore porta il deficit oltre il 15% */);e.epoca=v;e.spend+=v;e.def+=v}else if(S&&S.econ)S.econ.epoca=0}catch(x){}};
const raffredda=(k,j)=>{Object.keys(S.rel).forEach(p=>S.rel[p]=clamp(S.rel[p]*(S.rel[p]<0?k:1),-60,60));S.plist.forEach(p=>{if(p!==S.me&&!S.P[p].np){const v=rel2(p,S.me);if(v<0)bump(S.me,p,-v*(1-k)*j)}})};
/* la campagna di un partito piccolo: chi vota altrove da anni si sposta piano */
const _ewk=endWeek;endWeek=function(){const s=sg(),c=S&&S.camp;if(!s||S.t>=0||!c)return _ewk.apply(this,arguments);
 try{const i=c.v171==null?(c.v171=c.start!=null?c.start:quota(S.me)):c.v171,f=S.saga.cima>=.18?Math.max(liv().cre,stk().rim):liv().cre;if(i<.1&&S.P[S.me]){const k=f+(1-f)*clamp((i-.06)/.04,0,1),a=c.w171==null?i:c.w171,b=quota(S.me);if(b>a&&b>i)S.P[S.me].base-=Math.log(b/(a+(b-a)*k))}}catch(e){console.log('171w',e.message)}
 const r=_ewk.apply(this,arguments);
 try{if(S.screen==='campaign')c.w171=quota(S.me);
  /* finita la campagna si torna a parlarsi */
  if(S.screen==='results'&&s.pace!==S.t){s.pace=S.t;raffredda((S.cs155!=null?S.cs155:quota(S.me))>=.2?liv().gr:liv().pace,.8)}}catch(e){console.log('171w',e.message)}return r};
/* lo zoccolo duro: tra un voto e l'altro un partito piccolo non evapora, resta vicino all'ultimo risultato e a quello dei libri */
const zoccolo=()=>{const n=quota(S.me),L=S.lastRes&&S.lastRes.nat&&S.lastRes.nat[S.me];if(!S.P[S.me]||n>=.12)return;const r=bersagli(S.t)[conc(S.me)],u=L==null?n:L,o=clamp(.6*u+.4*(r==null?u:r),.012,.12);if(n<o)S.P[S.me].base+=clamp(liv().zoc*Math.log(o/Math.max(n,1e-4)),0,.2)};
/* le leggi vecchie, nei decenni, diventano normale amministrazione: i governi altrui restano vicini ai conti veri, i tuoi se ne allontanano */
/* i rancori sbiadiscono: nessun leader ricorda per trent'anni un voto contrario. Più lungo il livello, più lunga la memoria */
const TAR=window.TAR171={arc:{mem:.84,gr:.22,pace:.35,cre:.8,zoc:.14},easy:{mem:.88,gr:.35,pace:.5,cre:.6,zoc:.08},norm:{mem:.89,gr:.36,pace:.54,cre:.63,zoc:.08},hard:{mem:.91,gr:.21,pace:.51,cre:.34,zoc:.05}},CRE={easy:.86,norm:.92,hard:.95},/* fuori dall'Italia i partiti piccoli partivano svantaggiati: misure in bots/misura-v170-saga.txt */
 liv=()=>{const d=TAR[S.diff]?S.diff:'norm',c=S.saga&&S.saga.c!=='IT'&&CRE[d];return c?{...TAR[d],cre:c}:TAR[d]};
const sbiadisce=()=>{const k=liv().mem;Object.keys(S.rel).forEach(p=>S.rel[p]=clamp(S.rel[p]*k,-60,60));S.plist.forEach(p=>{if(p!==S.me&&!S.P[p].np){const v=rel2(p,S.me);if(v)bump(S.me,p,-v*(1-k)*.6)}})};
/* la stanchezza del potere (v171): chi guida il governo da oltre due anni perde elettori ogni trimestre, chiunque sia. Prima chi partiva forte restava in testa per decenni.
   io = quanto pesa su di te, lui = quanto pesa sull'avversario che governa mentre tu insegui, all e alt = quanto si raffreddano i tuoi alleati e i loro, rim = quanto rende la campagna a un partito che è stato grande e oggi è piccolo, med = diffidenza verso un partito medio che vuole entrare al governo, fuori = quante volte chi forma il governo prova prima una maggioranza senza di lui */
const STANCA=window.STANCA171={arc:{io:0,lui:.01,all:0,alt:0,rim:1,med:0},easy:{io:.02,lui:.022,all:16,alt:10,rim:1.2,med:8,gra:5,fuori:.25},/* v181: chi parte da un anno a scelta entra in un sistema già formato; la storia intera dal dopoguerra è più dura e vuole valori più miti */easyA:{io:.03,lui:.022,all:30,alt:12,rim:1.3,med:26,gra:14,fuori:.8},norm:{io:.04,lui:.03,all:42,alt:24,rim:1.6,med:13,fuori:.4},hard:{io:.044,lui:.017,all:42,alt:4,rim:1.4,med:11,fuori:.6}};
/* v174: un Paese può avere i suoi valori (dove i grandi partono fortissimi e restano in testa) */
function stk(){const a=(S.diff==='easy'&&s_da()?STANCA.easyA:STANCA[S.diff])||STANCA.norm;try{const f=sg()&&dt().fatica,b=f&&f[S.diff];const r=b?{...a,...b}:a;/* v176: chi parte da un anno a scelta può guidare qualunque partito medio, non solo quelli usati per tarare: meno diffidenza */return s_da()?{...r,med:Math.max(0,(r.med||0)-(S.diff==='hard'?11:8)),fuori:(r.fuori||0)*(S.diff==='hard'?.2:.3)}:r}catch(e){return a}}
const s_da=()=>{const s=sg();return s&&s.da!=null};
const anniPot=p=>{const s=sg(),x=s&&s.pot;return x&&x[p]||0},peso=p=>clamp((anniPot(p)-2)/8,0,1);
/* anche gli alleati si stancano: quando si forma il governo chiedono un volto diverso */
const _wiS=willing;willing=function(p,f){const w=_wiS.apply(this,arguments);if(!w||p===f||!sg()||S.screen!=='formation')return w;const k=stk(),q=S.cs155!=null?S.cs155:quota(S.me),md=(p===S.me||f===S.me)&&q>=.08&&q<.2?k.med:f===S.me&&q>=.2&&q<.45?k.gra||0:0;return clamp(w-md-stk()[f===S.me?'all':'alt']*peso(f),0,100)};
const _aiS=aiCoalition;aiCoalition=function(f,ex){const s=sg(),k=s&&stk().fuori;if(!k||f===S.me||f==='TEC'||(ex||[]).includes(S.me))return _aiS.apply(this,arguments);
 const q=S.cs155!=null?S.cs155:quota(S.me);if(q<.08||q>=.2)return _aiS.apply(this,arguments);const e=S.lastRes?S.lastRes.t:S.t;if(!s.fuo||s.fuo.e!==e)s.fuo={e,r:RNG()};
 return s.fuo.r<k&&_aiS.call(this,f,[...(ex||[]),S.me])||_aiS.apply(this,arguments)};
function stanca(){const s=sg();s.cima=Math.max(s.cima||0,quota(S.me));const o=s.pot=s.pot||{},pm=S.gov&&S.gov.pm,k=stk(),n=computeShares().nat;
 S.plist.forEach(p=>{if(p===pm)o[p]=Math.min(16,(o[p]||0)+.25);else if(o[p])o[p]=Math.max(0,o[p]-.5)});Object.keys(o).forEach(p=>{if(!o[p]||!S.plist.includes(p))delete o[p]});
 if(!pm||!S.P[pm]||S.P[pm].np)return;const mio=pm===S.me;if(!mio&&govRole(S.me)!==0)return;
 /* si scende verso il venti per cento, non nel nulla; chi se ne va sceglie soprattutto il primo degli avversari */
 const v=n[pm]||0,d=(mio?k.io:k.lui)*peso(pm)*clamp((v-.2)/.1,0,1);if(!d)return;S.P[pm].base-=d;
 const r=S.plist.filter(p=>p!==pm&&!S.P[p].np&&!S.P[p].fixed&&!(S.P[p].only&&S.P[p].only.length)&&govRole(p)===0&&(n[p]||0)>.06).sort((a,b)=>n[b]-n[a])[0];if(r)S.P[r].base+=Math.min(d,.6*d*v/n[r])}
const assorbi=()=>{const m=M(),k=S.gov&&S.gov.pm===S.me?.965:.86;m.cost*=k;m.rev*=k;m.gpot*=.99;m.ustar*=.99};
/* ---------- 5) il vento: gli avversari tendono ai risultati veri, corretti da quanto la tua storia è diversa ---------- */
function bersagli(t){const V=dt().voti;let i=0;while(i<V.length-1&&V[i+1][0]<=t)i++;const a=V[i],b=V[Math.min(i+1,V.length-1)],f=b[0]>a[0]?clamp((t-a[0])/(b[0]-a[0]),0,1):0,o={};
 new Set([...Object.keys(a[1]),...Object.keys(b[1])]).forEach(k=>{const x=a[1][k],y=b[1][k];o[k]=(x==null?y:y==null?x:lerp(x,y,f))/100});return o}
function vento(){const d=dt(),s=sg(),n=computeShares().nat,B=bersagli(S.t),ids=S.plist.filter(p=>!S.P[p].fixed&&(n[p]||0)>0);const T={};let sm=0;
 ids.forEach(p=>{const k=conc(p);let v=B[k];(s.so&&s.so[p]||[]).forEach(z=>{if(!loc(z)&&B[z]!=null)v=(v||0)+B[z]});if(v==null||p===S.me)v=p===S.me?n[p]:k==='ALT'?.03:n[p];else if(d.spinta&&d.spinta[k])v*=clamp(d.spinta[k](),.55,1.6);T[p]=Math.max(.002,v)});
 const io=n[S.me]||0,ot=ids.filter(p=>p!==S.me).reduce((a,p)=>a+T[p],0)||1;
 ids.forEach(p=>{if(p===S.me)return;const v=T[p]/ot*(1-io);S.P[p].base+=clamp(.1*Math.log(v/Math.max(n[p],1e-4)),-.2,.2)});
 /* le basi non scivolano tutte insieme nel tempo */
 const m=ids.reduce((a,p)=>a+S.P[p].base,0)/ids.length;if(Math.abs(m)>.5)S.plist.forEach(p=>S.P[p].base-=m)}
/* v175: dove si governa solo in coalizione, se un alleato se ne va e i seggi non bastano più il governo cade */
let uscita=0;const _plM=partnerLeaves;partnerLeaves=function(){uscita++;try{return _plM.apply(this,arguments)}finally{uscita--}};
/* e chi riceve l’incarico cerca prima una maggioranza vera: il governo di minoranza nasce solo se non la trova nessuno di quelli che vengono dopo */
const _aiM=aiCoalition;aiCoalition=function(f,ex){if(uscita||!S||!S.gov&&!S.form||!sg()||!dt().maggioranza||S.const&&S.const.head==='pres')return _aiM.apply(this,arguments);const vera=x=>{uscita++;try{return _aiM.call(this,x,ex)}finally{uscita--}};const r=vera(f);if(r)return r;const F=S.form;if(F&&F.order&&F.order.slice(F.i+1).some(x=>x!==S.me&&S.P[x]&&vera(x)))return null;return _aiM.apply(this,arguments)};
const _cfM=confidence;confidence=function(f,cab,sup){const r=_cfM.apply(this,arguments);if(!uscita||r.pres||!r.pass||!sg()||!dt().maggioranza||r.ch&&!r.ch.length)return r;return [f,...(cab||[]),...(sup||[])].reduce((a,p)=>a+(S.seats[p]||0),0)>=majority()?r:{...r,pass:false}};

/* ---------- 6) il capitolo nuovo ---------- */
/* chi manca perché la tua storia è diversa non ricompare da solo */
const visto=k=>{const v=dt().voti.find(x=>x[1][k]!=null);return !!v&&S.t-v[0]>16};
function capitolo(){const s=sg(),d=dt();let k=null;for(const [c,t] of d.cap)if(S.t>=t)k=c;if(!k||k===S.cid)return;
 const e=E(),yld=e.yld,sh=computeShares().nat,eu=isEuro();pulisci();S.cid=k;if(S.intl)S.intl.euro=eu?1:0;scena();
 S.plist.slice().forEach(p=>{const r=refC(k,conc(p));if(!r||S.P[p].fixed||S.P[p].np||p===S.me)return;const P=S.P[p];if(P.name!==r.name&&!(s.st.some(x=>x.ok===0&&IDX().some(f=>f.id===x.i&&f.n===conc(p))))){delete P.sg;logm(P.name+' ora si chiama '+r.name+'.');P.name=r.name;P.color=r.color||P.color}
  P.leader=r.leader;P.fam=r.fam||P.fam;P.pos=P.pos.map((x,i)=>Math.round((x+r.pos[i])/2))});
 if(d.auto!==0)C[k].parties.forEach(r=>{const z=conC(k,r.id);if(z==='-'||r.np||r.fixed||loc(z)||S.P[z]&&S.plist.includes(z)||IDX().some(f=>f.n===z)||visto(z))return;nasci({ref:k+':'+r.id,reg:d.chi||d.reg},z,Math.min(.03,(r.tgt||1)/100));logm('Nasce '+r.name+'.')});
 const nw=computeShares().reg;if(S.regColor)C[k].regions.forEach(r=>{if(!S.regColor[r.id]&&nw[r.id])S.regColor[r.id]=Object.keys(nw[r.id]).sort((a,b)=>nw[r.id][b]-nw[r.id][a])[0]});
 for(let i=0;i<3;i++)S.plist.forEach(p=>{if(!S.P[p].fixed&&sh[p])metti(p,sh[p])});
 econDerived();M().prem+=(yld-E().yld)*100;econDerived();
 s.cap=(s.cap||0)+1}
/* il numero dei parlamentari segue le riforme, a meno che non l'abbiate già cambiato voi */
function camere(){const s=sg(),d=dt();for(const [y,q,k,c] of d.camere||[]){const t=Q(y,q);if(S.t<t||s.szt>=t)continue;s.szt=t;if(c&&!c())continue;const a=puro(s.sz||d.cap[0][0]),b=puro(k),x=S.const;if(x.sizeC!==a.seats)continue;s.sz=k;scena();x.sizeC=b.seats;if(b.seats2!=null)x.sizeS=b.seats2-(b.sva||0);
  if(a.seats!==b.seats)logm('Dalle prossime elezioni la Camera avrà '+b.seats+' deputati'+(b.seats2?' e il Senato '+(b.seats2-(b.sva||0))+' senatori':'')+'.')}}
/* ---------- 7) il trimestre ---------- */
let VELOCE=false;
function memoria(){const s=sg();s.g=s.g||{};const G=S.gov?[S.gov.pm,...S.gov.cab]:[];S.plist.forEach(p=>{const k=conc(p);s.g[k]=(s.g[k]||0)*.99+(G.includes(p)?.01:0)});
 if(S.log.length>260)S.log.length=260;if(S.t>=0&&!s.oggi){s.oggi=1;const si=s.st.filter(x=>x.ok).length,no=s.st.length-si;logm('La storia lunga arriva ai giorni nostri.');if(!(window.FINE196&&FINE196.apri()))openModal({kind:'msg',kick:'La storia lunga',t:'Sei arrivato a oggi',tx:'Dal '+(s.da||dt().da)+' sono passate '+S.stats.elections+' elezioni. Dei '+s.st.length+' passaggi della storia dei partiti, '+si+' sono avvenuti come nei libri e '+no+' no. Hai guidato il governo per '+Math.round(S.stats.qPM/4)+' anni. Da qui in avanti il futuro è scritto solo da te.'})}}
const _eq=endQuarter;
endQuarter=function(){const s=sg();if(!s)return _eq.apply(this,arguments);let r;
 try{scena();if(S.screen==='gov'||S.screen==='ai'){capitolo();camere();passo()}}catch(e){console.log('171a',e.message)}
 /* la legge elettorale cambia alle date della storia, non per capriccio di un governo altrui */
 const ek=CID(),eo=ELOPT[ek],fr=S.t<0&&eo&&!(S.gov&&S.gov.pm===S.me);if(fr)ELOPT[ek]=[S.elaw];
 if(dt().noeuro&&!S.eurNo&&!isEuro())S.eurNo=1;/* corona danese e ceca: l'euro si può chiedere da Esteri, non arriva da solo */
 if(dt().euro&&S.t<Q(dt().euro,0)-1&&!S.eurNo){S.eurNo=1;s.euF=1}else if(s.euF&&S.t>=Q(dt().euro,0)-1){delete S.eurNo;s.euF=0}
 try{r=_eq.apply(this,arguments)}finally{if(fr)ELOPT[ek]=eo}
 try{if(sg()&&!S.over){scena();if(S.screen==='gov'||S.screen==='ai'){vento();volti();guida();sbiadisce();if(S.t<0)zoccolo();stanca();memoria();if(S.t<0)assorbi()}econDerived()}}catch(e){console.log('171b',e.message)}
 return r};
/* due volte fuori dal Parlamento: in una storia di ottant'anni non è la fine, è un bivio */
/* un partito che esiste in una sola regione non accoglie chi viene da un'altra */
const casaV=()=>S.plist.filter(p=>p!==S.me&&diqui(p)&&!S.P[p].np&&!S.P[p].fixed&&(S.seats[p]||0)>4&&vicino(S.P[p].pos,me().pos)&&quota(p)<.16).sort((a,b)=>dist3(S.P[a].pos,me().pos)-dist3(S.P[b].pos,me().pos))[0];
GEV.push({id:'sg_chiude',cat:'par',cond:()=>false,t:'La sede costa più dei voti',tx:()=>'Per due elezioni di fila nessun seggio. Il tesoriere ha messo sul tavolo le chiavi, la bolletta della luce e tre strade.',get ch(){const v=S&&S.saga&&casaV();return [
 ['Resistere: ancora una legislatura',()=>{S.unity=clamp(S.unity-6,0,100);const q=quota(S.me);metti(S.me,Math.max(q,.012));return 'Si taglia il telefono, si tiene il ciclostile. Tra i pochi rimasti nasce quella testardaggine che a volte, dopo anni, diventa un partito.'}]].concat(v?[
 ['Portare tutti in '+pn(v),()=>{const o=me().name,n=pn(v);fondi(v,S.me,{tieni:.6});S.unity=48;S.stats.noSeats=0;S.stats.noSeatMsg=0;return o+' chiude. In '+n+' entri dalla porta di servizio, e in un congresso confuso ne esci segretario. Metà del partito non ti ha votato.'}]]:[]).concat([
 ['Chiudere qui la carriera',()=>{S.over={why:'La sede chiude, e tu con lei. Hai attraversato '+Math.round((S.t-S.saga.t0)/4)+' anni di storia.'};S.screen='over';return 'Consegni le chiavi al portiere. Ti chiede chi eri.'}]])}});
const _cg=checkGameOver;checkGameOver=function(){if(sg()&&S.stats&&(S.stats.noSeats||0)>=(S.stats.hadSeats===0?3:2)){S.stats.noSeats=S.stats.hadSeats===0?2:1;S.stats.noSeatMsg=1;const id='sg_chiude';if(S.modal)S.queue.push({kind:'evq',id,ek:'x'});else openEvent(evById(id),'x')}return _cg.apply(this,arguments)};
/* niente scissioni inventate: nella storia lunga i partiti hanno già una vita loro */
const _as=aiSplits;aiSplits=function(){if(sg()&&S.t<0)return;return _as.apply(this,arguments)};
/* una minoranza linguistica che si fonde con un partito nazionale non è più una minoranza (prima bloccava il conteggio dei seggi, in ogni partita) */
const _qu=qualify;qualify=function(){S.plist.forEach(p=>{const P=S.P[p];if(P&&P.minority&&!(P.only&&P.only.length))P.minority=false});return _qu.apply(this,arguments)};
const _ng=newGame;newGame=function(){pulisci();return _ng.apply(this,arguments)};
function avvia(c){const d=DATI[c];S.saga={c,al:{...(d.al||{})},f:{},st:[],g:{...(d.gov0||{})},t0:S.t};S.plist.forEach(p=>{const k=(d.chi||{})[S.cid+':'+p];if(k&&k!=='-'&&k!==p)S.saga.al[p]=k});if(d.inizio)d.inizio();scena();if(window.REALRESET)REALRESET()}
const _r=render;render=function(){try{scena()}catch(e){console.log('171r',e.message)}return _r.apply(this,arguments)};
/* ---------- 8) anni veloci ---------- */
const _er=evRoll;evRoll=function(){const r=_er.apply(this,arguments);return VELOCE&&r?RNG()<.2:r};
const gioco=()=>S&&(S.screen==='gov'||S.screen==='ai')&&!S.over;
/* negli anni veloci le faccende ordinarie si risolvono da sole: il gruppo segue la linea del partito; leggi elettorali e riforme costituzionali restano a te */
function sbriga(m,L){const via=()=>{if(S.modal===m){S.modal=null;if(S.queue.length)popModal()}return S.modal!==m};
 if(m.kind==='voto136'){try{renderModal()}catch(e){}if(S.modal!==m)return true;if(m.src==='elec'||m.src==='cost')return false;act('voto136',m.nt||'a');return via()}
 if(m.kind==='msg'&&!m.fine196){L.push([m.t]);act('mclose');return via()}
 if(m.kind==='qsum'||m.kind==='vote'){act('mclose');return via()}
 if(m.kind==='pers124'&&m.res==null)return via();
 return false}
function veloce(){if(!sg()||!gioco()||S.modal)return;const t0=S.t,rd=render,L=[];let perche='';const rit=S.wkmode;VELOCE=true;render=()=>{};
 try{let n=0;while(n++<70&&gioco()&&!S.modal&&S.t<t0+4){const pm=S.gov&&S.gov.pm===S.me;if(pm&&S.t%4===3&&S.budgetT!==S.t){perche='C’è la legge di bilancio da approvare.';break}
   if(!S.arc&&S.arcN!=null)S.arcN=Math.max(S.arcN,S.t*13+(S.wk||0)+16);if(rit==='w'&&!(S.wk>0))S.wkmode='q';const a=S.t;act('endq');if(!gioco())break;
   let g=0;while(S.modal&&g++<30&&sbriga(S.modal,L));
   S.queue=S.queue.filter(m=>m.kind!=='qsum'&&m.kind!=='vote'&&m.kind!=='pers124');if(S.modal){perche='Serve una tua decisione.';break}
   if((S.pipe||[]).some(x=>typeof pipeNeedsMe==='function'&&pipeNeedsMe(x))){perche='Un provvedimento aspetta una tua decisione.';break}}
 }finally{VELOCE=false;render=rd;if(S&&rit)S.wkmode=rit}
 if(sg())S.saga.ril={a:t0,b:S.t,L:L.slice(0,9),p:perche||(S.screen==='campaign'?'Si torna alle urne.':'')};render()}
/* ---------- 9) sullo schermo ---------- */
function stancaTx(){const pm=S.gov&&S.gov.pm;if(!pm||!S.P[pm]||S.P[pm].np)return '';const a=anniPot(pm),io=pm===S.me;if(a<=2||!stk()[io?'io':'lui'])return '';const g=peso(pm);
 return '<p class="l171"><b>Stanchezza del potere'+(g>.66?': alta':g>.33?': media':': bassa')+'.</b> '+(io?'Guidi il governo da tempo: ogni trimestre qualche elettore passa agli avversari e gli alleati, dopo il voto, sono più esigenti. Un leader nuovo o qualche anno all’opposizione la fanno scendere.':esc(pn(pm))+' governa da tempo e perde qualche elettore ogni trimestre: è il momento di farsi avanti.')+'</p>'}
function scheda(){const s=sg();if(!s)return '';const d=dt(),R=s.ril&&S.t-s.ril.b<1?s.ril:null,st=s.st.slice().reverse();
 const rg=st.map(x=>{const f=IDX().find(z=>z.id===x.i);if(!f)return '';return '<div class="r171"><span class="chip '+(x.ok?'':'ko')+'">'+(x.ok?'Come nei libri':'Diverso')+'</span> <b>'+esc(f.h)+'</b> <small>'+seasonLabel(x.t).toLowerCase()+(x.x?' · '+esc(testo(x.x)):'')+'</small>'+(x.ok?'':'<small class="v171">Nella realtà: '+seasonLabel(f.t).toLowerCase()+'.</small>')+'</div>'}).join('');
 return '<div class="card c171"><div class="row sp"><h3>La storia lunga</h3><span class="chip">'+(2026+Math.floor(S.t/4))+'</span></div>'+
 (R?'<p class="l171" role="status"><b>'+(R.b>R.a?'Da '+seasonLabel(R.a).toLowerCase()+' a '+seasonLabel(R.b).toLowerCase():'Nello stesso trimestre')+'.</b> '+(R.L.length?R.L.map(x=>esc(x[0])).join(' · ')+'. ':'Mesi tranquilli. ')+esc(R.p)+'</p>':'')+
 (S.t<0?'<button class="btn pri" data-a="veloce171" style="width:100%;margin-top:8px;justify-content:center">Un anno in avanti ▸▸</button><p class="l171 pic">Si ferma se serve una tua scelta, al bilancio e alle elezioni.</p>':'')+
 stancaTx()+(window.FINE196&&s.fin&&S.t-s.fin.da>=4?'<button class="btn" data-a="storia196" style="width:100%;margin-top:8px;justify-content:center">La tua storia fin qui</button>':'')+(rg?'<details class="d171"><summary>La tua storia e quella vera <small>'+s.st.length+'</small></summary>'+rg+'</details>':'')+'</div>'}
const testa=h=>{if(!sg()||S.tab!=='pan')return h;const k=scheda();const m=h.indexOf('<div class="dock"');return m>0?h.slice(0,m)+k+h.slice(m):h+k};
const _rg=renderGov;renderGov=function(){return testa(_rg.apply(this,arguments))};
const _ra=renderAI;renderAI=function(){return testa(_ra.apply(this,arguments))};
const _sp=scenPanel;scenPanel=function(){let h=_sp.apply(this,arguments);const K=Object.keys(DATI);if(!K.length)return h;
 const on=SETUP.saga;return '<div class="s171"><div class="row sp"><b>La storia lunga</b><span class="chip">novità</span></div><p class="l171">Una partita sola, dalla prima elezione a oggi. I partiti nascono, si dividono e spariscono mentre giochi, se nel tuo Paese ci sono le condizioni.</p>'+(()=>{const B=c=>'<button class="btn '+(on===c?'on':'')+'" aria-pressed="'+(on===c)+'" data-a="saga171" data-v="'+c+'">'+(window.flagSVG?flagSVG(c,13):'')+' '+esc(DATI[c].nome)+', dal '+DATI[c].da+' a oggi</button>',x=C[SETUP.cid],q=x&&(x.cc||SETUP.cid),qui=K.includes(on)?on:K.includes(q)?q:null,A=K.filter(c=>c!==qui).sort((a,b)=>DATI[a].nome.localeCompare(DATI[b].nome,'it'));
 return (qui?B(qui):'')+(A.length?'<details class="d171"><summary>'+(qui?'Gli altri Paesi':'Scegli il Paese')+' ('+A.length+')</summary><div class="g171">'+A.map(B).join('')+'</div></details>':'')})()+'</div>'+h};
const _ac=act;act=function(a,v){
 if(a==='saga171'){const d=DATI[v];if(!d)return;_ac('setc',d.cap[0][0]);SETUP.saga=v;render();return}
 if(a==='setc'&&typeof SETUP!=='undefined')SETUP.saga=null;
 if(a==='veloce171'){veloce();return}
 const w=a==='start'&&SETUP.saga&&DATI[SETUP.saga]&&DATI[SETUP.saga].cap[0][0]===SETUP.cid?SETUP.saga:null,vecchio=S;
 const r=_ac.apply(this,arguments);if(w&&S&&S!==vecchio&&!S.saga){avvia(w);if(S.screen!=='setup')render()}return r};
/* sigle e successori veri anche per chi ha cambiato nome */
const ultima=p=>{const c=conc(p),L=dt().cap.slice().sort((a,b)=>(a[0]===S.cid?-1:Math.abs(a[1]-S.t))-(b[0]===S.cid?-1:Math.abs(b[1]-S.t)));const nm=S.P[p]&&S.P[p].name,g=(k,z)=>z&&window.REALSG?REALSG(k,z):null;for(const [k] of L){const z=sigC(k,c),x=z&&refP(k+':'+z);if(x&&x.name===nm){const r=g(k,z);if(r)return r}}
 const n=window.REALSG&&dt().fatti.find(f=>f.n===c&&f.o&&f.o.name===nm);if(n){const r=n.o.sg||REALSG(sg().c+'LUNGA',c);if(r)return r}for(const [k] of L){const r=g(k,sigC(k,c));if(r)return r}return null};
const sig=p=>{const k=conc(p);if(!sg()||!dt().chi)return k;const z=sigC(S.cid,k);return z==null?'':z};
if(window.REALAB){const _ab=REALAB;window.REALAB=p=>S&&S.saga&&S.P&&S.P[p]&&S.P[p].sg&&REALON()?S.P[p].sg:sg()&&dt().chi?(REALON()?ultima(p):null):_ab(conc(p))||_ab(p)}
if(window.BENCH137){const _b=BENCH137.all;BENCH137.all=p=>{const k=sg()&&dt().chi?sig(p)||'-':conc(p);const r=_b(k);return r&&r.length?r:_b(p)}}
const st=typeof document!=='undefined'&&document.createElement?document.createElement('style'):null;
if(st&&document.head){st.textContent='.s171{border:1.5px solid var(--accent);border-radius:14px;padding:12px;margin:0 0 12px}.s171 .btn{width:100%;min-height:46px;justify-content:center;margin-top:6px}.c171{margin-top:12px}.r171{border-top:1px solid var(--line);padding:9px 0;line-height:1.4}.r171 small{color:var(--muted)}.v171{display:block}.l171{margin:6px 0;line-height:1.45;font-size:15px}.l171.pic{font-size:13.5px;color:var(--muted)}.g171{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:8px}.g171>.btn{margin:0;text-align:left}.d171{margin-top:10px}.d171>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;justify-content:space-between;font-weight:700}';document.head.appendChild(st)}
GUIDE131.push(()=>[['La storia lunga','Si sceglie tra gli scenari. È una partita unica dalla prima elezione a oggi: cambiano prezzi, moneta, leggi, parole e numero dei parlamentari. I partiti nascono, si dividono, si uniscono o chiudono alle date vere, ma solo se nel tuo Paese ci sono le condizioni. Se tocca al tuo partito decidi tu: cambiare nome, tenerlo, seguire chi se ne va, fonderti o restare solo. Se resti due volte senza seggi puoi resistere o portare tutti in un partito vicino. Ogni dieci anni puoi anche lasciare il tuo partito per guidarne uno appena nato, se la pensa come te.'],
 ['Il testimone e i conti di un’epoca','Nella storia lunga nessuno guida un partito per sempre: a certe date il congresso propone un nome nuovo. Cedere il posto unisce il partito, restare crea uno sfidante. I conti pubblici seguono la storia vera: la voce «Spesa dell’epoca» in Conti dice quanto pesa. Le tue leggi e le tue manovre portano il debito sopra o sotto quello dei libri.'],
 ['Gli altri partiti, nel tempo','Nella storia lunga i rancori sbiadiscono: un voto contrario pesa oggi, non tra vent’anni. Dopo ogni elezione i toni si abbassano e si torna a trattare. Più alta è la difficoltà, più lunga è la memoria. Un partito piccolo ha elettori fedeli che restano anche negli anni magri, ma in campagna conquista gli altri più lentamente.'],
 ['Il vento della storia','Ogni trimestre gli altri partiti si spostano un poco verso i risultati veri di quegli anni. Il tuo no: per te contano come giochi e, se governi a lungo, la stanchezza del potere. Se la tua storia prende un’altra strada, il vento si adatta.'],
 ['La stanchezza del potere','Chi guida il governo da più di due anni di fila stanca: perde un po’ di elettori ogni trimestre, sempre di più fino a dieci anni, e dopo il voto gli alleati accettano meno volentieri di tornare con lui. Vale per te e per gli avversari, e pesa di più in Normale e Difficile. Cambiare leader al congresso la dimezza abbondantemente; all’opposizione svanisce in pochi anni. La trovi nel Quadro, nella scheda «La storia lunga». Un partito che è stato grande e oggi è piccolo, in campagna elettorale rimonta più in fretta. Per un partito medio, tra l’8 e il 20%, c’è un ostacolo in più: chi ha vinto può provare prima a fare una maggioranza senza di te, e ti chiama solo se i numeri non bastano: di rado in Facile, spesso in Normale e Difficile. In Finlandia, Irlanda e Giappone, in Normale e Difficile, anche un partito grande trova alleati più esigenti: curare i rapporti prima del voto conta di più.'],
 ['Un anno in avanti','Nella storia lunga, nel Quadro, il pulsante «Un anno in avanti» fa passare fino a quattro trimestri con pochi imprevisti. Il tuo gruppo vota secondo la linea del partito, tranne che su leggi elettorali e Costituzione. Si ferma per una scelta, per la legge di bilancio e per le elezioni. Il capitale politico oltre il massimo va perso.']].concat(S&&sg()&&dt().guida||[]));
/* le scelte di un fatto si fissano nel momento in cui rispondi: dopo, con un partito in meno, l'elenco sarebbe un altro e la finestra si romperebbe */
let FISSO=null;const _ev=evById;evById=function(id){const e=_ev.apply(this,arguments);if(!e||String(id).slice(0,3)!=='sg_')return e;const m=S&&S.modal;if(FISSO&&FISSO.id===id)return Object.create(e,{ch:{value:FISSO.L}});if(m&&m.id===id&&m.lab&&m.res!=null)return Object.create(e,{ch:{value:m.lab.map(x=>[x,()=>''])}});return e};
const _ec=eventChoose;eventChoose=function(i){const m=S.modal;if(!m||String(m.id).slice(0,3)!=='sg_')return _ec.apply(this,arguments);const L=evById(m.id).ch;m.lab=L.map(c=>c[0]);FISSO={id:m.id,L};try{return _ec.apply(this,arguments)}finally{FISSO=null}};
/* il premio nascosto della proporzionale rafforzata greca: chi arriva primo prende molto più della sua parte */
const _du=distUnits;distUnits=function(pool,v,q,m){if(m!=='pot')return _du.apply(this,arguments);const w={...v};S.coal.forEach(c=>{const L=c.filter(p=>q.has(p)),t=L.reduce((a,p)=>a+(v[p]||0),0);if(t>0)L.forEach(p=>w[p]=(v[p]||0)*Math.pow(t,.6))});return _du(pool,w,q,'hare')};
window.SAGA171={stanca,DATI,refC,conC,sigC,Q,loc,conc,quota,metti,sg,scena,pulisci,passo,avvia,capitolo,camere,volti,esegui,muto:x=>{MUTO=x},debito:t=>tra(debT(dt()),t).d,bersagli,veloce,testo,scheda,tolti:()=>sporco,parte,gov:k=>(sg()&&sg().g[k])||0,
 add:(c,d)=>{DATI[c]=d;d.voti=d.voti.map(([y,q,o])=>[Q(y,q),o]);if(d.luoghi)d.luoghi=d.luoghi.map(([y,o])=>[Q(y),o]);d.fatti.sort((a,b)=>Q(a.y,a.q)-Q(b.y,b.q));registra(d);
  (d.eventi||[]).forEach(q=>{Object.defineProperty(q,'sc',{get(){return S&&!S.saga&&d.solo&&S.cid===d.cap[0][0]&&q.y<=d.da+8&&(!q.se||q.se())/* lo scenario giocato da solo ha i momenti dei suoi primi anni */||S&&S.saga&&S.saga.c===c&&(!q.se||q.se())?S.cid:'—'}});SC166.add(q)});SC166.sort()},
 /* fatti del Paese scritti come nella v166: @anno|stagione|tema|titolo|testo|scelta IA    -scelta|gradimento|effetti|gruppi|esito */
 leggi:(pre,raw,X)=>{const L=[];let q=null;raw.trim().split('\n').forEach(r=>{const f=r.slice(1).split('|');if(r[0]==='@'){const ai=f[5];q={id:pre+f[0]+f[1]+(L.some(z=>z.id===pre+f[0]+f[1])?'b':''),y:+f[0],t:Q(+f[0],+f[1]),cat:f[2],n:f[3],x:f[4],ai:p=>+ai[p.e<-2?0:p.e>2?2:1],ch:[]};L.push(q)}
  else{const id=q.id,i=q.ch.length;q.ch.push([f[0],+f[1],()=>{const pu=/(?:^|\s)pul([-+][.\d]+)/.exec(f[2]||'');if(pu&&S.saga)S.saga.pul=(S.saga.pul||0)+ +pu[1];FX166((f[2]||'').replace(/(^|\s)pul[-+][.\d]+/,''),f[3]);const z=X&&X[id+':'+i];const o=z&&z();return typeof o==='string'?o:f[4]}])}});return L}};
})();

/* v175: i temi del dibattito hanno il nome della loro epoca (nel 1946 nessuno parlava di clima) */
(function(){const N={2:[[1975,'Frontiere e migrazioni']],4:[[1965,'Diritti e costumi']],5:[[1950,'Politica estera'],[1958,'Europa e alleanze']],6:[[1975,'Energia e materie prime'],[1990,'Energia e ambiente']]};
Object.keys(N).forEach(i=>{const a=AGENDA[i];if(!a)return;const oggi=a[0];Object.defineProperty(a,0,{configurable:true,enumerable:true,get:()=>{const y=S&&typeof S.t==='number'?2026+S.t/4:2026,x=N[i].find(z=>y<z[0]);return x?x[1]:oggi}})})})();
