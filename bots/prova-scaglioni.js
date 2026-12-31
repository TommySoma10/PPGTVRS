/* Scaglioni variabili dell'imposta sul reddito (legge e scheda Imposte) e cognomi che sono anche parole comuni.
   node bots/prova-scaglioni.js index.html */
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`(function(){let ok=0,ko=0;const ex={};const T=(c,m,x)=>{if(c)ok++;else{ko++;ex[m]=ex[m]||[];if(ex[m].length<4)ex[m].push(x)}};
const Q=SCAG201,L0=()=>LAWS.find(l=>l.id==='irpef'),K=Object.keys(C).filter(k=>!C[k].city);
const bad=h=>/\\b(undefined|NaN|null|Infinity)\\b/.test(String(h).replace(/<[^>]*>/g,' '));
const cresce=v=>Q.lista(v).every(x=>x.hi==null||x.hi>x.lo);
const uguali=(a,b)=>{const m=taxBase().med,A=taxSch(a),B=taxSch(b);return [.2,.5,.8,1,1.3,2,3,5,9,20,60].every(k=>Math.abs(taxOf(m*k,A)-taxOf(m*k,B))<1e-6)};
K.forEach(cid=>{Object.assign(SETUP,{cid,pid:C[cid].parties[0].id,mode:'now',saga:null});try{newGame(cid,C[cid].parties[0].id,'now')}catch(e){T(0,'partita non avviata',cid);return}
 const d=emDef('irpef'),n0=taxBase().b.length;T(d.ns===n0,'numero di partenza',cid);T(n0<2||taxBase().b[0][0]>taxBase().nt,'primo scaglione vuoto',cid);T(Math.abs(taxSim(d).rev)<1e-9,'la legge non toccata non cambia niente',cid);
 const {ns,...old}=d;T(uguali(old,d),'partite salvate senza numero di scaglioni',cid);
 let v=d;for(let g=0;g<14;g++){const i=[...Array(Q.num(v)).keys()].find(i=>Q.taglio(v,(i+g)%Q.num(v))!=null);if(i==null)break;const w=Q.dividi(v,(i+g)%Q.num(v));T(uguali(v,w),'dividere non cambia le tasse',cid);T(w.ns===Q.num(v)+1&&cresce(w),'dividere: uno in più, in ordine',cid+' '+JSON.stringify(w));v=w}
 T(v.ns===10||Q.lista(v).every((x,i)=>Q.taglio(v,i)==null),'si arriva a dieci',cid+' '+v.ns);T(Q.dividi(v,0)===v||v.ns<=10,'mai più di dieci',cid);
 while(v.ns>1){const i=(v.ns*7)%v.ns,w=Q.togli(v,v.ns%2?0:v.ns-1);T(w.ns===v.ns-1&&(w.ns===1||cresce(w))&&w['t'+(w.ns-1)]==null,'togliere: uno in meno, in ordine',cid+' '+JSON.stringify(w));v=w}
 T(Q.togli(v,0)===v,'l’ultimo scaglione resta',cid);
 const u=Q.unica(d),ru=taxSim(u).rev;T(u.ns===1&&(Math.abs(ru)<.3||u.r0===5||u.r0===60),'aliquota unica a gettito quasi uguale',cid+' '+u.r0+' '+ru);
 const l={g:{}};applyEm(l,'irpef',u);T(/per tutti/.test(l.name)&&!bad(l.name)&&l.em.ns===1,'nome con aliquota unica',cid+' '+l.name);T(Object.values(l.g).every(x=>isFinite(x)&&Math.abs(x)<=9)&&isFinite(l.rev),'effetti finiti',cid);
 /* una riforma progressiva: chi ha di più paga di più */
 const su=Q.dividi(d,n0-1),top={...su};top['r'+(su.ns-1)]=Q.limiti(Q.lista(su)[su.ns-1]).max;const s=taxSim(top),m=taxBase().med;if(Q.num(su)>n0&&top['r'+(su.ns-1)]>su['r'+(su.ns-1)]){T(taxOf(m*400,s.s1)>taxOf(m*400,s.s0)&&Math.abs(taxOf(m*.5,s.s1)-taxOf(m*.5,s.s0))<1,'nuovo scaglione alto: pagano solo i più ricchi',cid);T(s.rev>-.05&&s.rev<3,'gettito del nuovo scaglione',cid+' '+s.rev)}
 S.ui={emo:{irpef:true}};[d,su,v,u].forEach(x=>{S.ui.em={irpef:x};const h=emUI(L0())+Q.lista(x).map((_,i)=>{S.ui.sca=i;return '~'+emUI(L0())}).join('');S.ui.sca=null;T(!bad(h)&&(h.split('~')[0].match(/class="sca[ "]/g)||[]).length===Q.num(x),'scheda della legge',cid);const inp=[...h.matchAll(/min="([^"]+)" max="([^"]+)" step="[^"]+" value="([^"]+)"/g)];T(inp.length&&inp.every(z=>+z[1]<=+z[3]&&+z[3]<=+z[2]),'cursori nei limiti',cid+' '+inp.filter(z=>+z[1]>+z[3]||+z[3]>+z[2]).map(z=>z.slice(1)).join('|'))})});
/* il giro vero: si modifica con i pulsanti, si approva, si salva, si ricarica, si ritocca */
['IT','DE','US','PL','RO','JP'].forEach(cid=>{const p=C[cid].gov.pm;newGame(cid,p,'now');S.screen='gov';S.ui={emo:{irpef:true}};const n=taxBase().b.length;act('sca201','su:0');act('sca201','div:0');T(curEm('irpef').ns===Math.min(10,n+2),'pulsanti',cid+' '+curEm('irpef').ns);act('sca201','via:0');T(curEm('irpef').ns===n+1,'pulsante togli',cid);
 const l=composeLaw(L0(),null,[],curEm('irpef')),r0=E().rev;applyLaw(l,true);T(S.lawEm.irpef&&S.lawEm.irpef.ns===n+1,'la legge approvata tiene gli scaglioni',cid);S=JSON.parse(JSON.stringify(S));T(curEm('irpef').ns===n+1,'dopo il salvataggio',cid);
 S.ui={emo:{irpef:true}};act('sca201','uno:0');const rv=reviseLaw(L0());T(rv&&rv.em.ns===1&&isFinite(rv.rev),'si può ritoccare dopo',cid);act('emreset','irpef');T(curEm('irpef').ns===n+1,'ripristina',cid);
 for(let i=0;i<3;i++){S.modal=null;S.queue=[];S.elecT=S.t+9;endQuarter()}T(isFinite(E().def)&&isFinite(E().rev),'i conti reggono',cid);
 /* scheda Imposte */
 S.screen='gov';S.modal=null;S.gov.pm=S.me;S.ui={};const c0=FISC.cur().br.length;const F=()=>S.ui.fd||FISC.cur();act('tax','spl:0:0');T(S.ui.fd.br.length===Math.min(10,c0+1)&&S.ui.fd.br.every((b,i)=>!i||b[0]>S.ui.fd.br[i-1][0]),'Imposte: dividi',cid);S.ui.scm=1;T(!bad(taxCard())&&/rm:0:0/.test(taxCard()),'Imposte: scheda',cid);S.ui.scm=0;T(!/rm:0:0/.test(taxCard()),'Imposte: scheda semplice',cid);act('tax','rm:1:0');T(F().br.length===c0,'Imposte: togli',cid);act('tax','rm:0:0');T(F().br[0][0]===0,'Imposte: togliere il primo',cid)});
/* cognomi che sono anche parole */
{const M={};global.localStorage={getItem:k=>k in M?M[k]:null,setItem:(k,v)=>{M[k]=String(v)},removeItem:k=>{delete M[k]}}}localStorage.setItem('pp_realnames_on','1');REALRESET();
[['IT2018',[['Grandi opere','Grandi opere'],['GRANDI OPERE','GRANDI OPERE'],['Le Grandi opere e i porti','Le Grandi opere e i porti'],['Governo Grandi','Governo Grasso'],['Grandi ha detto no','Grasso ha detto no'],['Piero Grandi','Pietro Grasso'],['l’accordo con Grandi','l’accordo con Grasso'],['Grandi','Grasso'],['Quaranta giorni dopo','Quaranta giorni dopo'],['Governo Quaranta','Governo Carfagna']]],
 ['IT',[['Vertice. Paesi Bassi e Belgio','Vertice. Paesi Bassi e Belgio'],['Quaranta ore','Quaranta ore'],['Governo Bassi','Governo Salvini'],['Bassi ha vinto','Salvini ha vinto']]]].forEach(([cid,X])=>{newGame(cid,C[cid].parties[0].id,'now');REALRESET();X.forEach(([a,b])=>{const r=realText(a);T(r===b,'cognomi e parole comuni',cid+': '+a+' → '+r)})});
/* tutti i nomi, le descrizioni delle leggi e gli argomenti, in ogni scenario italiano e nei Paesi */
let testi=0;K.forEach(cid=>{newGame(cid,C[cid].parties[0].id,'now');REALRESET();const R=realMap().filter(x=>x[2]).map(x=>x[0]).filter(x=>x.toUpperCase()!==x),A=new Set();LAWS.forEach(l=>{A.add(l.name);A.add(l.d||'');(emItems(l.id)||[]).forEach(i=>A.add(i.nm))});if(window.LTH)Object.values(LTH.N).forEach(x=>A.add(x[2]));A.forEach(t=>{if(!t)return;testi++;R.forEach(w=>{const i=t.indexOf(w);if(i<0||/[A-Za-zÀ-ÿ]/.test(t[i+w.length]||'')||/[A-Za-zÀ-ÿ]/.test(t[i-1]||''))return;const r=realText(t);T(r===t,'una legge con un cognome vero dentro',cid+': '+t.slice(0,60)+' → '+r.slice(0,60))})})});
localStorage.setItem('pp_realnames_on','0');
console.log('PROVA SCAGLIONI: Paesi e scenari',K.length,'controlli',ok+ko,'testi di legge letti',testi,'FALLITE',ko,JSON.stringify(ex))})()`)
