/* I dati della storia lunga di ogni Paese: nomi unici, date in ordine, riferimenti che esistono, nomi veri per ogni volto, scelte che non rompono la finestra.
   node bots/prova-saga-dati.js index.html [AT,BE]   (Paesi facoltativi: senza, tutti) */
const src=require('fs').readFileSync(require('path').join(__dirname,'..','more77.js'),'utf8');
global.VERI=(()=>{const i=src.indexOf('const D=')+8;let d=0,j=i,q=false;for(;j<src.length;j++){const c=src[j];if(q){if(c==='\\')j++;else if(c==='"')q=false}else if(c==='"')q=true;else if(c==='{')d++;else if(c==='}'&&!--d)break}return JSON.parse(src.slice(i,j+1))})();
require('../th.js')(require('path').resolve(process.argv[2]||'index.html'),`(function(){let ko=0;/* somma oltre 100: prima e dopo una fusione valgono tutte e due le sigle */const no=x=>{ko++;console.log('NO '+x)},D=SAGA171.DATI,visti={},ev={};
let sd=5;RNG=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
const SOLO='${process.argv[3]||''}'.split(',').filter(Boolean);for(const c in D){if(SOLO.length&&!SOLO.includes(c))continue;const d=D[c],V=new Set(),falsi=(d.cap.map(z=>z[0]).concat(c+'LUNGA')).flatMap(k=>(VERI[k]||[]).map(x=>x[0]));const vero=n=>falsi.includes(n);
 d.cap.forEach(([k,t],i)=>{if(!C[k])no(c+' capitolo '+k);else if((C[k].t0||0)!==t&&!(d.presto||[]).includes(k))no(c+' '+k+' comincia a '+C[k].t0+', non a '+t);if(i&&d.cap[i-1][1]>=t)no(c+' capitoli in disordine');C[k].parties.forEach(p=>V.add(SAGA171.conC?(d.chi&&d.chi[k+':'+p.id]||p.id):p.id))});
 d.fatti.forEach(f=>{if(visti[f.id])no('fatto doppio '+f.id+' in '+c+' e '+visti[f.id]);visti[f.id]=c;if(!isFinite(f.t))no(c+' '+f.id+' senza data');if(f.n)V.add(f.n);
  if(f.ref){const [k,p]=f.ref.split(':');if(!C[k]||!C[k].parties.some(x=>x.id===p))no(c+' '+f.id+' rimanda a '+f.ref)}
  if((f.k==='nasce'||f.k==='scinde')&&!f.ref&&!(f.o&&f.o.name&&f.o.leader&&f.o.pos&&f.o.color))no(c+' '+f.id+' carta incompleta');
  if(f.n&&['nasce','scinde','cambia'].includes(f.k)){const r=f.ref&&(()=>{const [q,k]=f.ref.split(':');return C[q]&&C[q].parties.find(p=>p.id===k)})()||{},o=f.o||{};if(!(o.name||r.name)||!(o.pos||r.pos))no(c+' '+f.id+' senza nome o posizione')}
  if(f.o&&f.o.leader&&!vero(f.o.leader))no(c+' '+f.id+' senza nome vero: '+f.o.leader)});
 d.fatti.forEach(f=>{[f.p,f.a,f.b,...Object.keys(f.da||{}),...Object.keys(f.verso||{})].filter(Boolean).forEach(k=>{if(!V.has(k))no(c+' '+f.id+' parla di '+k+', che non esiste')});if(/\\{([A-Z0-9]+)\\}/.test(f.x)&&!V.has(RegExp.$1))no(c+' '+f.id+' testo con '+RegExp.$1);if(/ \\{?undefined/.test(f.h+f.x))no(c+' '+f.id+' testo')});
 (d.volti||[]).forEach(v=>{if(!V.has(v[2]))no(c+' volto di '+v[2]);if(!vero(v[3]))no(c+' senza nome vero: '+v[3])});
 d.voti.forEach(([t,o],i)=>{const s=Object.values(o).reduce((a,b)=>a+b,0);if(i&&d.voti[i-1][0]>t)no(c+' voti in disordine');if(s<70||s>170)no(c+' voti '+t+' somma '+s);Object.keys(o).forEach(k=>{if(!V.has(k))no(c+' voti di '+k)})});
 (d.eventi||[]).forEach(e=>{if(ev[e.id])no('evento doppio '+e.id);ev[e.id]=1;if(e.ch.length!==3)no(e.id+' ha '+e.ch.length+' scelte');if(e.t<d.cap[0][1])no(e.id+' prima dell’inizio');
  /* ogni effetto di ogni scelta deve essere uno che il gioco conosce */
  const cl=console.log;e.ch.forEach((z,i)=>{let err='';console.log=(...x)=>{if(/errore interno/.test(x.join(' ')))err=x.join(' ')};try{newGame(d.cap[0][0],C[d.cap[0][0]].parties[0].id,'now');SAGA171.avvia(c);z[2]()}catch(q){err=q.message}finally{console.log=cl}if(err)no(e.id+' scelta '+i+' '+err)})});
 console.log(c,'capitoli',d.cap.length,'fatti',d.fatti.length,'eventi',(d.eventi||[]).length,'volti',(d.volti||[]).length,'elezioni vere',d.voti.length);
 /* ogni scelta di ogni fatto, dal partito che la riceve */
 let n=0;d.fatti.forEach(f=>{const k=f.p||f.a;if(!k||f.k==='colpo')return;for(let i=0;i<4;i++){const k0=d.cap.filter(z=>z[1]<=f.t).pop()[0],pid=(C[k0].parties.find(p=>(d.chi&&d.chi[k0+':'+p.id]||p.id)===k)||{}).id;if(!pid)return;
  try{newGame(k0,pid,'now');SAGA171.avvia(c);S.t=f.t;S.modal=null;S.queue=[];S.saga.ap=f.id;S.saga.ap2=0;openEvent(evById('sg_'+f.id),'x');const L=evById('sg_'+f.id).ch.length;if(i>=L)return;eventChoose(i);n++;const h=renderModal?String(renderModal()):'';if(S.modal&&S.modal.res==null||/undefined|NaN/.test(S.modal&&S.modal.res||''))no(c+' '+f.id+' scelta '+i+' senza esito')}catch(e){no(c+' '+f.id+' scelta '+i+' '+e.message)}finally{SAGA171.pulisci()}}});
 console.log(c,'scelte provate',n)}
/* i comunisti greci che escono dalla lista comune non devono cancellarla */
newGame('GR1974','PA','now');SAGA171.avvia('GR');const q=D.GR.fatti,F=i=>q.find(f=>f.id===i);S.t=F('gr_syn').t;q.forEach(f=>{if(!/gr_(syn|kk91|kes)$/.test(f.id))S.saga.f[f.id]=1});let g=0;while(!S.saga.f.gr_kk91&&g++<90){SAGA171.passo();S.modal=null;S.queue=[];S.t++}
const syn=SAGA171.loc('SYN'),kk=SAGA171.loc('KK');if(!syn||!kk||syn===kk||S.P[syn].name===S.P[kk].name)no('GR 1991: '+syn+' '+kk);else console.log('ok GR 1991:',S.P[syn].name,'e',S.P[kk].name);SAGA171.pulisci();
/* Belgio: dopo le tre divisioni ogni partito resta nella sua parte del Paese; se il tuo trattiene l'altra metà resta nazionale e la metà non nasce più */
const be=(tieni)=>{sd=5;newGame('BE1946','CDV','now');SAGA171.avvia('BE');let g=0;while(S.t<-8&&g++<400){if(tieni&&!S.saga.f.be_lovanio&&S.t>=D.BE.fatti.find(f=>f.id==='be_lovanio').t-1){S.saga.f.be_lovanio=-1}SAGA171.passo();if(S.modal&&S.modal.kind==='event'&&S.modal.res==null)eventChoose(1);S.modal=null;S.queue=[];SAGA171.capitolo();S.t++}const o=k=>{const p=SAGA171.loc(k);return p?(S.P[p].only||[]).join('+')||'ovunque':'non c’è'};return ['CDV','EN','VLD','MR','VRU','PS','NVA','VB','GRN','ECO','PVDA'].map(k=>k+' '+o(k))};
if(!SOLO.length||SOLO.includes('BE')){const a=be(false).join(', '),A1='CDV FL+BR, EN WA+BR, VLD FL+BR, MR WA+BR, VRU FL+BR, PS WA+BR, NVA FL+BR, VB FL+BR, GRN FL+BR, ECO WA+BR, PVDA ovunque';if(a!==A1)no('BE divisi: '+a);else console.log('ok BE divisi');const b=be(true);if(b[0]!=='CDV ovunque'||b[1]!=='EN non c’è')no('BE uniti: '+b.join(', '));else console.log('ok BE uniti');SAGA171.pulisci()}
console.log('FALLITE',ko)})()`);
