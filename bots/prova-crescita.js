/* L'economia risponde alle leggi. Uso: node bots/prova-crescita.js index.html
   Senza caso: stessa partita con e senza una legge. Spesa e tagli muovono il PIL, le riforme arrivano piano, l'abrogazione toglie tutto, i filtri e il riquadro dicono il vero. */
const path=require('path');require('../th.js')(path.resolve(process.argv[2]||'index.html'),`{const err=[];gauss=()=>0;const bad=t=>err.push(t);let n=0;const ok=(c,t)=>{n++;if(!c)bad(t)};
const go=c=>{SETUP.cid=c;SETUP.pid=C[c].gov.pm;SETUP.mode='now';act('start')};
const L=i=>{const l=LAWS.find(q=>q.id===i);return composeLaw(l,parOf(l)?defLv(l):null,[],AMD[i]?emDef(i):null)};
/* v180: stesse crisi mondiali nelle due partite a confronto, altrimenti si misura il caso */let sd=11;RNG=()=>{sd=(sd*1103515245+12345)%2147483648;return sd/2147483648};
const run=(c,f,q)=>{sd=11;go(c);f();const o=[];let y=0;for(let i=0;i<q;i++){econStep();S.t++;y+=E().g/4;o.push({g:E().g,u:E().u,i:E().i,d:E().debt,def:E().def,y})}return o};
['IT','DE','US','JP','PL','IT1948'].forEach(c=>{const b=run(c,()=>{},20),sp=run(c,()=>applyLaw({id:'_x',cat:'inf',pos:{},g:{},cost:1},false),20),tg=run(c,()=>applyLaw({id:'_x',cat:'inf',pos:{},g:{},cost:-1},false),20),tx=run(c,()=>applyLaw({id:'_x',cat:'eco',pos:{},g:{},rev:1},false),20);
 const D=(a,q)=>a[q].y-b[q].y;ok(D(sp,3)>.2&&D(sp,3)<1.3,c+' spesa 1%: PIL '+D(sp,3).toFixed(2));ok(D(tg,3)<-.2&&D(tg,3)>-1.3,c+' tagli 1%: PIL '+D(tg,3).toFixed(2));ok(D(tx,3)<-.05&&D(tx,3)>-.8,c+' tasse 1%: PIL '+D(tx,3).toFixed(2));
 ok(sp[7].u<b[7].u,c+' la spesa non dà lavoro');ok(sp[19].def>b[19].def+.4,c+' lo stimolo non pesa sui conti');console.log(c,'PIL dopo un anno: spesa',D(sp,3).toFixed(2),'tagli',D(tg,3).toFixed(2),'tasse',D(tx,3).toFixed(2))});
/* riforme: poco subito, tutto dopo quattro anni, nulla dopo l'abrogazione */
go('IT');const g0=M().gpot,r=L('ricerca');applyLaw(r,false);S.passed.push('ricerca');ok(Math.abs(M().gpot-g0)<1e-9,'riforma subito a regime');for(let i=0;i<4;i++)econStep();const a1=M().gpot-g0;for(let i=0;i<14;i++)econStep();const a4=M().gpot-g0;const tot=a4+(S.gr||0);ok(a1>.3*tot&&a1<.6*tot,'dopo un anno '+(a1/tot).toFixed(2));ok(a4>.85*tot,'dopo quattro anni '+(a4/tot).toFixed(2));revertLaw(LAWS.find(l=>l.id==='ricerca'),1);ok(Math.abs(M().gpot+(S.gr||0)-g0)<.002,'abrogata: resta '+(M().gpot+(S.gr||0)-g0).toFixed(4));
/* partita salvata prima: manca S.gr */
go('IT');delete S.gr;S=JSON.parse(JSON.stringify(S));econStep();applyLaw(L('concorr'),false);econStep();ok(isFinite(E().g)&&isFinite(M().gpot),'partita vecchia rotta');
/* tutte le leggi insieme non raddoppiano la crescita */
go('IT');const c0=gpotEff();LAWS.filter(l=>!l.ct&&!l.rep&&!l.base&&!l.elec&&!l.inst&&lawAvail(l)).forEach(l=>{const x=L(l.id).x;if(x&&x.gpot)M().gpot+=x.gpot});ok(gpotEff()-c0<1.7,'troppa crescita da leggi '+(gpotEff()-c0).toFixed(2));ok(/Effetti sull/.test(ecoFx174(L('ricerca'))),'riquadro mancante');ok(ecoTab({}).includes('cre174'),'scheda Economia senza riquadro');
/* il pallino dell'elenco dice lo stesso voto che si vede aprendo la legge */
['IT','DE','FI','FI1945'].forEach(c=>{go(c);if(S.screen==='campaign'){S.screen='gov';S.camp=null}let k=0,viste=0;LAWS.filter(l=>lawAvail(l)&&!l.ct&&!l.rep).forEach(l=>{let v;try{v=voteLaw(composeLaw(l,parOf(l)?curLv(l.id):null,clsOf(l.id)),null,{prev:true});const w=v;v=v.pass;const h=lrow96(l);viste+=h.includes('passa<')||(h.includes('Sì '+w.yes)&&h.includes('No '+w.no));if(h.includes('passa<')&&(h.includes('non passa<')===!!v))k++}catch(e){return}n++;if((fdot96(l)==='y')!==!!v){k++;if(k<4)console.log(c,l.id)}});ok(viste>100,c+' previsioni non lette '+viste);if(k)bad(c+' pallini sbagliati '+k)});
err.forEach(x=>console.log('NO '+x));console.log('PROVA CRESCITA: controlli',n);console.log('FALLITE',err.length)}`);
