/* Prova dei bivi storici (v165): ogni scelta di ogni bivio, da governo e da opposizione, e gli anacronismi. node bots/prova-bivi.js index.html */
require('../th.js')(process.argv[2],`const PA=${JSON.stringify((process.argv.find(a=>/^PARTE=/.test(a))||'').slice(6))};let bad=0,n=0;const no=(x)=>{bad++;console.log('NO',x)};
const num=()=>{const e=S.econ;if([e.g,e.u,e.i,e.debt,e.def,e.pol].some(x=>!isFinite(x)))no('econ '+S.cid)};
const KS=Object.keys(C).filter(k=>/^[A-Z]{2}\\d{4}$/.test(k)),SN=()=>JSON.stringify([S.econ,S.sat,Object.values(S.P).map(p=>[p.ch,p.gm]),S.mod,S.temp,S.mil,S.fp,S.rel,S.unity,S.unrest,S.gov.psat,S.eu]);
const casa=q=>q.sc==='*'?KS.find(k=>(C[k].t0??0)<q.t&&!(q.no&&q.no.test(k))):q.sc;
if(PA!=='2'){for(const q of SC166.E){if(S)delete S.saga;const sg=window.SAGA171&&/^sg([a-z]{2})\\d/.exec(q.id),cc=sg&&sg[1].toUpperCase(),sc=sg?SAGA171.DATI[cc].cap[0][0]:casa(q);if(!sc||!C[sc]){no('scenario '+q.id);continue}if(q.ch.length!==3)no('scelte '+q.id);if(q.t<(C[sc].t0??0)&&q.sc!=='*')no('prima dell’inizio '+q.id);
 for(const role of ['g','o']){let CP=null;for(let c=0;c<3;c++)for(let r=0;r<2;r++){if(CP)S=JSON.parse(CP);else{const ps=C[sc].parties.filter(p=>!p.np&&!p.fixed),pm=C[sc].gov.pm==='TEC'?ps[0].id:C[sc].gov.pm;newGame(sc,role==='g'?pm:ps.find(p=>p.id!==pm).id,'now');if(sg)SAGA171.avvia(cc);S.gov.pm=pm;S.screen='gov';S.modal=null;S.queue=[];S.t=q.t;if(sg){/* le condizioni vere: prima i passaggi della storia, poi la legge elettorale di allora */if(q.id==='sgit19633b'){if(role==='o')S.me='PRI';for(let t=S.saga.t0;t<=q.t;t++){S.t=t;S.modal=null;S.queue=[];SAGA171.passo()}}if(['sgit20053','sgit20173'].includes(q.id))S.elaw='matt';SAGA171.capitolo();SAGA171.scena();S.gov.pm=pm;S.modal=null;S.queue=[]}if(q.id==='sgpt19863')S.intl={...(S.intl||{}),eu:1};if(q.id==='sggr20093')S.econ.debt=110;S.v165={};SC166.mine().forEach(x=>{if(x!==q)S.v165[x.id]=x.ch[0][0]});SC166.step();CP=JSON.stringify(S)}n++;
 const id=role==='g'?q.id:q.id+'_o';if(!S.modal||S.modal.id!==id){no(q.id+' '+role+' non compare '+(S.modal&&S.modal.id));continue}
 const ev=evById(id);if(!ev.tx()||/undefined|NaN/.test(ev.tx()))no('testo '+id);const a=SN();let t='';try{t=ev.ch[c][1]()}catch(e){no('errore '+id+c+' '+e.message)}
 if(typeof t!=='string'||t.length<12||/undefined|NaN|@/.test(t))no('esito '+id+c);if(SN()===a)no('nessun effetto '+id+c);num();if([...Object.values(S.sat),...Object.values(S.mod),S.unity??0,S.unrest??0].some(x=>typeof x==='number'&&!isFinite(x)))no('numeri '+id+c);
 S.modal=null;SC166.step();if(S.modal&&S.modal.id===id)no('si ripete '+id)}}}
/* il terremoto generico tace quando c'è quello vero; niente di moderno nel passato */
{newGame('IT2008',C.IT2008.parties.find(p=>!p.np).id,'now');S.t=SC166.E.find(q=>q.id==='st_IT2008_20091').t;if(evFits(evById('quake')))no('terremoto doppio');S.t+=22;if(!evFits(evById('quake')))no('terremoto generico mai');
newGame('IT1948',C.IT1948.parties.find(p=>!p.np).id,'now');for(const i of ['aijobs','e3cyber','pand','rating'])if(evFits(evById(i)))no('nel 1948 '+i);for(const e of CEV)if(['crowd','c7post','fake','c3bot'].includes(e.id)&&(!e.cond||e.cond()))no('campagna 1948 '+e.id)}
let mi=99;KS.forEach(k=>{newGame(k,C[k].parties.find(p=>!p.np).id,'now');const m=SC166.mine().filter(q=>q.sc===k).length+(TAV168.T[k]?1:0);mi=Math.min(mi,m);if(m<2)no('pochi eventi '+k+' '+m)});console.log('scenari',KS.length,'eventi',SC166.E.length,'minimo per scenario',mi);
}
if(PA!=='1'){/* il tavolo con i creditori: tutte le strade, da governo e da opposizione */
const FN={};for(const k of Object.keys(TAV168.T))for(let r=0;r<40;r++){const ps=C[k].parties.filter(p=>!p.np&&!p.fixed),pm=ps[r%2].id,io=r%5===4?ps[(r%2)+1].id:pm;newGame(k,io,'now');S.gov.pm=pm;S.gov.cab=S.gov.cab.filter(x=>x!==pm);S.screen='gov';S.modal=null;S.queue=[];S.t=Math.max(S.t+(TAV168.T[k].abs?0:TAV168.T[k].t),TAV168.T[k].abs?TAV168.T[k].t:-999);if(S.t===(C[k].t0??0))S.t++;S.tv168=null;
 TAV168.init();const c=TAV168.T[k];if(io!==pm){TAV168.ai();for(let q=0;q<7;q++){S.t++;S.modal=null;TAV168.quarter()}FN[S.tv168.st+' altrui']=(FN[S.tv168.st+' altrui']||0)+1;if(S.tv168.st==='open')no(k+' il governo non decide');num();continue}
 S.modal={kind:'tav168',ph:'tav'};let g=0;while(g++<60&&S.tv168.st!=='fuori'&&S.tv168.st!=='soli'){const h=renderModal();n++;if(/undefined|NaN|null/.test(h.replace(/<[^>]*>/g,' ')))no(k+' finestra '+S.tv168.st);if(!S.modal){S.t++;S.cap=3;TAV168.quarter();if(S.tv168.st==='deal'&&S.tv168.rv>=2&&!S.modal)break;if(!S.modal)continue}
  const vs=[...renderModal().matchAll(/data-a="tav168" data-v="([^"]+)" (?!disabled)/g)].map(m=>m[1]);if(!vs.length&&!/mclose/.test(renderModal()))no(k+' finestra senza uscita');if(S.modal.kind!=='tav168'){S.modal=null;continue}TAV168.go(vs[Math.floor(Math.random()*vs.length)]||'ok')}
 FN[S.tv168.st]=(FN[S.tv168.st]||0)+1;num()}
console.log('tavolo, come finisce',JSON.stringify(FN));for(const x of ['deal','fuori','soli'])if(!FN[x])no('strada mai vista '+x);
}
if(PA!=='1'){let si=0,k=0;for(let i=0;i<300;i++){newGame('ES1982','PSE','now');S.gov.pm='PSE';S.v165={};const t=SC166.nato(['si','no','zit'][i%3]);if(i%3===0){k++;if(S.v165.nato.y>.5)si++}if(S.v165.nato.y<=.5&&S.intl.nato)no('NATO ancora dentro')}
console.log('referendum NATO con il governo per il Sì: vince',Math.round(si/k*100)+'%');
/* nulla che non esista ancora */
for(const k of Object.keys(C).filter(k=>/^[A-Z]{2}\\d{4}$/.test(k))){newGame(k,C[k].parties.find(p=>!p.np).id,'now');const y=ETA165.yr();LAWS.forEach(l=>{n++;if(lawAvail(l)&&ETA165.DAL[l.id]>y)no(k+' '+l.id)});[...GEV,...OEV].forEach(e=>{n++;if(evFits(e)&&ETA165.EVY[e.id]>y)no(k+' ev '+e.id)});
 const w=Object.values(S.seats).reduce((a,b)=>a+b,0);if(w!==CO().seats)no(k+' seggi '+w+'/'+CO().seats);const v=C[k].parties.reduce((a,p)=>a+(p.tgt||0),0);if(v<90||v>104)no(k+' voti '+v);S.P[S.gov.pm]||no(k+' premier')}
newGame('IT1948','UCD','camp');for(const [a,b] of [['<p>La tua campagna social diventa virale.</p>','social'],['<button data-v="social">Spot TV mirato</button>','TV mir'],['<b>Animale televisivo</b>','televis']]){n++;if(ETA165.tx(a).includes(b)&&b!=='social')no('parola '+b);}if(!ETA165.tx('<button data-v="social">x</button>').includes('data-v="social"'))no('comando toccato');
newGame('IT',C.IT.parties[0].id,'now');if(ETA165.tx('campagna social')!=='campagna social')no('oggi cambiato');
}
console.log('bivi e anacronismi, controlli:',n,'FALLITE',bad)`)
