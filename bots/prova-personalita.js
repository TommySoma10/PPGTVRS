/* Prova esatta (senza caso) degli effetti di tratti, stili, temi, incarichi e caratteristiche del partito.
   Uso: node bots/prova-personalita.js [index.html] */
const path=require('path');const FILE=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));
require(path.join(__dirname,'..','th.js'))(FILE,`
let bad=0;const ok=(n,c,x)=>{if(!c)bad++;console.log((c?'OK  ':'NO  ')+n+(x!=null?' · '+x:''))};
const R0=n=>{let s=n;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}};
const go=(cid,gov)=>{R0(5);const inn=[C[cid].gov.pm,...C[cid].gov.cab,...(C[cid].gov.sup||[])];SETUP.cid=cid;SETUP.pid=gov?C[cid].gov.pm:C[cid].parties.filter(p=>!p.np&&!p.fixed&&!inn.includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0].id;SETUP.mode='now';SETUP.diff='norm';act('start');S.modal=null;S.queue=[];const P=me();P.tr=[];P.val=[];P.sty='tec';Object.assign(ORG121.get(S.me),{rad:50,r0:50,cre:54,fin:'pub',gui:'col'})};
const f=x=>Math.round(x*100)/100;
go('IT',true);
/* temi */
Object.keys(VALS).forEach(v=>{me().val=[v];const L=LAWS.filter(l=>!l.ct&&themeOf121(l,S.me));let n=0;L.forEach(l=>{me().val=[];const a=support(S.me,l);me().val=[v];if(Math.abs(support(S.me,l)-a)>.01)n++});ok('tema '+v,L.length>=5&&n>=5,L.length+' leggi a tema, su '+n+' cambia la posizione del partito')});me().val=[];
/* legge a tema: unità e credibilità */
me().val=['soc'];{const l=LAWS.find(l=>l.cat==='soc'&&!l.ct&&!S.passed.includes(l.id)&&partyCost(l)>=0);const o=ORG121.get(S.me),c=o.cre,u=S.unity;if(l){applyLaw(l,true);ok('legge sul tema del leader',o.cre>c&&S.unity>u,'credibilità +'+f(o.cre-c)+', unità +'+f(S.unity-u))}else ok('legge a tema trovata',false)}me().val=[];
/* fedeltà e capogruppo: ribelli */
{syncMPs();S.unity=50;const m=()=>{let t=0;for(let i=0;i<LAWS.length;i++){const l=LAWS[i];if(l.ct||support(S.me,l)<1)continue;const v=voteLaw(l,null,{prev:true});t+=v.reb}return t};const set=x=>S.mps.forEach(p=>{p.loy=x;p.role=null});set(2);const a=m();set(5);const b=m();set(2);S.mps[0].role='capo';S.mps[0].sk=5;const c=m();S.mps[0].role=null;ok('gruppo fedele: meno ribelli',b<a*.8,'fedeltà 2: '+a+', fedeltà 5: '+b);ok('capogruppo capace: meno ribelli',c<a*.9,a+' -> '+c);set(3)}
/* incarichi */
['port','capo','eco'].forEach(r=>{const run=on=>{go('IT',true);syncMPs();S.mps.forEach(m=>{m.role=null;m.loy=4});if(on){S.mps[0].role=r;S.mps[0].sk=5}S.unity=60;const g={...me().gm},p=M().prem,c=ORG121.get(S.me).cre;R0(9);quarterMPs();return [GROUPS.reduce((a,x)=>a+(me().gm[x.id]||0)-(g[x.id]||0),0),S.unity-60,M().prem-p,ORG121.get(S.me).cre-c].map(f)};const a=run(0),b=run(1);ok('incarico '+r,a.join()!==b.join(),'gruppi '+f(b[0]-a[0])+', unità '+f(b[1]-a[1])+', spread '+f(b[2]-a[2])+', credibilità '+f(b[3]-a[3]))});
/* stile del giocatore */
go('IT',false);{const F=PIDS().filter(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed),w=()=>f(F.reduce((a,p)=>a+willing(p,S.me),0)/F.length);const b=w();me().sty='dial';const d=w();me().sty='aggr';const a=w();me().sty='tec';ok('stile dialogante e combattivo nelle trattative',d>b&&a<b,a+' < '+b+' < '+d)}
['tec','pop','aggr'].forEach(s=>{const run=x=>{go('IT',false);startCampaign(8,S.t+1);S.modal=null;S.queue=[];me().sty=x;const t=S.plist.find(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed),g={...me().gm},h={...S.P[t].gm};if(s==='aggr'){R0(3);campAction('attack',t);return GROUPS.reduce((a,x)=>a+(h[x.id]||0)-(S.P[t].gm[x.id]||0),0)}R0(3);campTraits();return GROUPS.reduce((a,x)=>a+Math.abs((me().gm[x.id]||0)-(g[x.id]||0)),0)};const a=run('dial'),b=run(s);ok('stile '+s+' in campagna',b>a+.001,f(a)+' -> '+f(b))});
/* capopartito camaleonte, regione, inchieste */
{const mv=t=>{go('IT',false);startCampaign(8,S.t+1);S.modal=null;S.queue=[];me().tr=t;const c=me().ch;campAction('move',[0,1]);return f(c-me().ch)};const a=mv([]),b=mv(['camal']);ok('camaleonte: cambiare linea costa meno carisma',b<a,b+' < '+a)}
{const h=t=>{go('IT',false);me().tr=t;homeB(me());return computeShares().reg[me().home||CO().regions[0].id][S.me]};const a=h([]),b=h(['terr']);ok('radici nella regione',b>a,f(a*100)+'% -> '+f(b*100)+'%')}
{const q=(t,fin)=>{go('IT',true);me().tr=t;ORG121.get(S.me).fin=fin;let n=0;const sv=JSON.stringify(S);for(let i=0;i<15000;i++){S.probes=[];S.modal=null;S.queue=[];R0(i*977+3);quarterJustice();n+=(S.probes||[]).filter(x=>x.k==='lea'&&x.p===S.me).length;if(i%250===0){S=JSON.parse(sv)}}return n};const a=q([],'pub'),b=q(['scand'],'pub'),c=q([],'don');ok('ombre giudiziarie: più inchieste',b>a*1.5,a+' -> '+b+' su 15000 trimestri');ok('grandi donatori: più inchieste',c>a*1.15,a+' -> '+c)}
{const q=r=>{go('IT',false);ORG121.get(S.me).rad=r;GROUPS.forEach(g=>me().gm[g.id]=.12);R0(3);endQuarter();return GROUPS.reduce((a,g)=>a+me().gm[g.id],0)/GROUPS.length};const a=q(20),b=q(80);ok('radicamento: i voti conquistati restano',b>a*1.03,'da 0,12 restano '+a.toFixed(3)+' (20) e '+b.toFixed(3)+' (80)')}
/* regole del partito: costo, limite annuale, partite vecchie */
{go('IT',false);const o=()=>ORG121.get(S.me);S.cap=3;act('org121','gui:lea');ok('primo trimestre gratis',S.cap===3&&o().gui==='lea');S.t+=2;S.unity=60;S.cap=3;act('org121','fin:isc');ok('dopo costa 2 azioni e 5 unità',S.cap===1&&S.unity===55&&o().fin==='isc');S.cap=3;act('org121','gui:dem');ok('una volta l’anno',o().gui==='lea'&&S.cap===3);const r=o().rad;act('org121','rad');act('org121','rad');ok('nuovi circoli una volta a trimestre',S.cap===2&&o().rad>r,'+'+f(o().rad-r));
 ['org','org0','orgA','orgT'].forEach(k=>delete S[k]);S=JSON.parse(JSON.stringify(S));render();endQuarter();ok('salvataggio di una versione precedente',!!S.org)}
{let n=0;Object.keys(C).forEach(cid=>{if(!C[cid].gov||!C[cid].parties)return;try{go(cid,true);S.ui.tab='par';render();const h=partyTab();if(CO().city||h.includes('Com’è fatto il partito'))n++;else ok('scheda in '+cid,false);PIDS().forEach(p=>leaderBlock(p));endQuarter()}catch(e){ok('Paese '+cid,false,e.message)}});ok('scheda e trimestre in tutti i Paesi e scenari',n>0,n)}
console.log('FALLITE '+bad);`);
