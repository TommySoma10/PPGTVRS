/* Prova dei bivi storici (v165): ogni scelta di ogni bivio, da governo e da opposizione, e gli anacronismi. node bots/prova-bivi.js index.html */
require('../th.js')(process.argv[2],`let bad=0,n=0;const no=(x)=>{bad++;console.log('NO',x)};
const num=()=>{const e=S.econ;if([e.g,e.u,e.i,e.debt,e.def,e.pol].some(x=>!isFinite(x)))no('econ '+S.cid)};
for(const q of SC166.E){for(let c=0;c<3;c++)for(const role of ['g','o'])for(let r=0;r<6;r++){
 const ps=C[q.sc].parties.filter(p=>!p.np&&!p.fixed),pm=C[q.sc].gov.pm;newGame(q.sc,role==='g'?pm:ps.find(p=>p.id!==pm).id,'now');S.screen='gov';S.modal=null;S.queue=[];S.t=q.t;S.v165={};SC166.E.forEach(x=>{if(x.sc===q.sc&&x.t<q.t)S.v165[x.id]=x.ch[0][0]});SC166.step();n++;
 const id=role==='g'?q.id:q.id+'_o';if(!S.modal||S.modal.id!==id){no(q.id+' '+role+' non compare '+(S.modal&&S.modal.id));continue}
 const ev=evById(id);if(!ev.tx()||/undefined|NaN|\\?»/.test(ev.tx()))no('testo '+id);
 const a=JSON.stringify([S.econ,S.sat,S.P[S.me].ch,S.P[S.me].gm,S.mod,S.temp,S.mil,S.fp,S.rel]);const t=ev.ch[c][1]();if(typeof t!=='string'||t.length<20||/undefined|NaN/.test(t))no('esito '+id+c);
 if(JSON.stringify([S.econ,S.sat,S.P[S.me].ch,S.P[S.me].gm,S.mod,S.temp,S.mil,S.fp,S.rel])===a)no('nessun effetto '+id+c);num();S.modal=null;const v=S.v165[q.id];SC166.step();if(S.modal&&S.modal.id===id)no('si ripete '+id)}}
let si=0,k=0;for(let i=0;i<300;i++){newGame('ES1982','PSE','now');S.gov.pm='PSE';S.v165={};const t=SC166.nato(['si','no','zit'][i%3]);if(i%3===0){k++;if(S.v165.nato.y>.5)si++}if(S.v165.nato.y<=.5&&S.intl.nato)no('NATO ancora dentro')}
console.log('referendum NATO con il governo per il Sì: vince',Math.round(si/k*100)+'%');
/* nulla che non esista ancora */
for(const k of Object.keys(C).filter(k=>/^[A-Z]{2}\\d{4}$/.test(k))){newGame(k,C[k].parties.find(p=>!p.np).id,'now');const y=ETA165.yr();LAWS.forEach(l=>{n++;if(lawAvail(l)&&ETA165.DAL[l.id]>y)no(k+' '+l.id)});[...GEV,...OEV].forEach(e=>{n++;if(evFits(e)&&ETA165.EVY[e.id]>y)no(k+' ev '+e.id)});
 const w=Object.values(S.seats).reduce((a,b)=>a+b,0);if(w!==CO().seats)no(k+' seggi '+w+'/'+CO().seats);const v=C[k].parties.reduce((a,p)=>a+(p.tgt||0),0);if(v<90||v>104)no(k+' voti '+v);S.P[S.gov.pm]||no(k+' premier')}
newGame('IT1948','UCD','camp');for(const [a,b] of [['<p>La tua campagna social diventa virale.</p>','social'],['<button data-v="social">Spot TV mirato</button>','TV mir'],['<b>Animale televisivo</b>','televis']]){n++;if(ETA165.tx(a).includes(b)&&b!=='social')no('parola '+b);}if(!ETA165.tx('<button data-v="social">x</button>').includes('data-v="social"'))no('comando toccato');
newGame('IT',C.IT.parties[0].id,'now');if(ETA165.tx('campagna social')!=='campagna social')no('oggi cambiato');
console.log('bivi e anacronismi, controlli:',n,'FALLITE',bad)`)
