/* L'emiciclo del voto e le proposte degli altri partiti: un puntino per ogni seggio, colori e gruppi che tornano con i totali,
   proposte che arrivano da subito e non passano quasi sempre. Uso: node bots/prova-emiciclo.js [index.html] */
const path=require('path'),F=path.resolve(process.argv[2]||path.join(__dirname,'..','index.html'));
require(path.join(__dirname,'..','th.js'))(F,`{
const bad=[],B=x=>{if(bad.length<40)bad.push(x)};let nv=0,nd=0,seg=0,reb=0;const IDS='IT,DE,FR,ES,UK,US,PL,NL,GR,PT,JP,CA,CH,SE,DK,FI,AT,BE,IE,IT1994,IT1948,UK1997,FR2002,DE2005'.split(',').concat(Object.keys(C).filter(k=>C[k].city).slice(0,6));
const dots=(h,k)=>(h.match(new RegExp('<path class="h'+k+'"[^>]*','g'))||[]).reduce((a,x)=>a+(x.match(/h[.]01/g)||[]).length,0);
const out=c=>{const g=C[c].gov,L=C[c].parties.filter(p=>!p.np&&p.id!==g.pm&&!g.cab.includes(p.id)&&!(g.sup||[]).includes(p.id));SETUP.cid=c;SETUP.mode='now';for(const p of L){SETUP.pid=p.id;act('start');if((S.seats[p.id]||0)>0)return true}return false};
const start=(c,r)=>{if(r==='opp')return out(c);SETUP.cid=c;SETUP.pid=C[c].gov.pm;SETUP.mode='now';act('start');return true};
IDS.forEach(c=>['gov','opp'].forEach(r=>{if(!start(c,r)){return}if(S.screen!=='gov'&&S.screen!=='ai'){if(S.screen!=='campaign')B(c+' schermata '+S.screen);S.screen='gov';S.camp=null}
 const L=LAWS.filter(l=>lawAvail(l)&&!l.ct&&!l.elec);for(let i=0;i<L.length;i+=Math.ceil(L.length/25)){const l=draftOf(L[i].id);[[null,{prev:true}],[null,{real:true}],[S.me,{opp:true,real:true}],[null,{prev:true,fid:true}]].forEach(([p,o])=>{const vt=voteLaw(l,p,o);nv++;
  vt.ch.forEach(x=>{const s=split143(x);if(!s)B(c+' '+r+' '+l.id+' '+x.name+': i gruppi non tornano con i totali');else{if(s.some(g=>g.y<0||g.n<0||g.a<0))B(c+' '+l.id+' voti negativi');reb+=s.filter(g=>(g.y>0)+(g.n>0)+(g.a>0)>1).length}});
  const h=hemi143(vt,{prev:1});nd++;['y','n','a'].forEach(k=>{const w=vt.ch.reduce((a,x)=>a+(k==='y'?x.yes:k==='n'?x.no:x.abs||0),0),g=dots(h,k);seg+=g;if(g!==w)B(c+' '+l.id+' puntini '+k+' '+g+' invece di '+w)});
  if(vt.sec&&o.real){const q=hemi143(vt,{});if(!/Voto segreto/.test(q)||/<title>[^<]*:/.test(q))B(c+' '+l.id+' il voto segreto mostra chi ha votato')}})}}));
/* le proposte degli altri partiti */
let no0=[],al=0,ps=0,al2=0,ps2=0;IDS.slice(0,19).forEach(c=>['gov','opp'].forEach(r=>{if(!start(c,r))return;const oth=S.gov&&PIDS().some(p=>p!==S.me&&!S.P[p].np&&!S.P[p].abst&&!S.P[p].indep&&(S.seats[p]||0)>0&&(r==='gov'||![S.gov.pm,...govPartners()].includes(p)));if(oth&&!S.obill)no0.push(c+' '+r);
 if(S.obill){act('tab','aula');if(!/Proposte degli altri/.test(aulaTab())||!aulaTab().includes(esc(lawName(S.obill.l))))B(c+' '+r+' la proposta non si vede in Aula');if(VOTO136.on()&&!todoItems().some(x=>x[2]==='aula'&&/propone/.test(x[1])))B(c+' '+r+' manca in «Da fare ora»')}
 for(let i=0;i<24;i++){S.t++;S.elecT=S.t+9;const b=S.obill,h=S.passed.length;S.modal=null;S.queue=[];S.askv='all';VOTO136.stepBill();if(S.modal&&S.modal.kind==='voto136'){act('voto136',S.modal.nt);if(!b.ally){if(r==='gov'){al++;ps+=S.passed.length>h}else{al2++;ps2+=S.passed.length>h}}}S.modal=null;S.queue=[];VOTO136.draftBill()}}));
if(no0.length)B('nessuna proposta a inizio partita: '+no0.join(', '));const q=100*ps/al,q2=100*ps2/al2;if(!(q>=5&&q<=35))B('approvate quando governi: '+q.toFixed(0)+'%');if(!(q2>=5&&q2<=40))B('approvate quando sei all’opposizione: '+q2.toFixed(0)+'%');
/* chi non ha seggi */
{SETUP.cid='GR';SETUP.pid='TS';SETUP.mode='now';act('start');if((S.seats.TS||0)===0){if(!S.obill)B('senza seggi: nessuna proposta');else{const n=S.obill.id;if(!/Non hai seggi/.test(aulaTab()))B('senza seggi: manca la spiegazione');S.modal=null;S.queue=[];S.t=S.obill.due;VOTO136.stepBill();if(S.modal)B('senza seggi: chiede di votare');if(!(S.obh||[]).length)B('senza seggi: esito non registrato')}}}
/* la scelta colora l'aula prima del voto */
{SETUP.cid='IT';SETUP.pid=C.IT.gov.pm;act('start');S.modal=null;S.queue=[];S.askv='all';S.t=S.obill.due;VOTO136.stepBill();const n=S.seats[S.me],k=x=>{act('vsel136',x);const h=renderModal();return dots(h,'y')};const y=k('y'),z=k('n');if(!(y-z>=n))B('scegliere sì o no non cambia i colori ('+y+' '+z+')');if(!S.modal)B('scegliere non deve votare')}
console.log('PROVA EMICICLO: votazioni '+nv+', puntini contati '+seg+', gruppi divisi al loro interno '+reb+', proposte dell’opposizione approvate: '+ps+' su '+al+' se governi, '+ps2+' su '+al2+' se sei all’opposizione');bad.forEach(x=>console.log('NO '+x));console.log('FALLITE '+bad.length)}`);
