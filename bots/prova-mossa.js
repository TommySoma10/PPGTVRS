/* La mossa personale di ogni provenienza: in campagna, al governo, all'opposizione e nella scalata. node bots/prova-mossa.js index.html */
require('../th.js')(process.argv[2]||'index.html',`
let bad=0;const ok=(c,t)=>{console.log((c?'OK ':'NO ')+t);if(!c)bad++};let e=[],n=0;
const start=(cid,pid,mode,who,bg,d)=>{SETUP.cid=cid;SETUP.pid=pid;SETUP.mode=mode;SETUP.who=who;SETUP.diff=d||'norm';SETUP.me154={n:'Ada Prova',age:41,bg};act('start');initPrel();S.modal=null;S.queue=[]};
const semi=x=>{let s=x;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}};
const CC=[['IT','PDP'],['IT','PL'],['DE','SDA'],['UK','LAB'],['RO','RPN'],['CZ1998','COD'],['FR','REN'],['NO','NHO']];
const EF={};
for(const bg of Object.keys(SC155.MIO)){EF[bg]={camp:0,gov:0,opp:0};for(const [c,p] of CC)for(const mode of C[c].scen?['camp']:['camp','now']){try{let dv=0;for(let k=1;k<=3;k++){semi(k*991+5);start(c,p,mode,'io',bg);const cam=S.screen==='campaign';S.tab='pan';const h=cam?renderCampaign():S.screen==='gov'?renderGov():renderAI();if(!/id="mio155"/.test(h)||/NaN|undefined/.test(h))e.push(c+' '+bg+' scheda');
   const u0=S.unity,v0=computeShares().nat[S.me],a0=cam?S.camp.act:S.cap,s0=S.screen;act('mio155');const M=S.modal;if(!M||M.kind!=='mio155'||/NaN|undefined/.test(renderModal()))e.push(c+' '+bg+' finestra');act('mclose');if((cam?S.camp.act:S.cap)!==a0-1)e.push(c+' '+bg+' costo');dv+=(computeShares().nat[S.me]-v0)*100/3;
   const a1=cam?S.camp.act:S.cap;act('mio155');if((cam?S.camp.act:S.cap)!==a1)e.push(c+' '+bg+' due volte');n++;if(k===3){const q=cam?'camp':s0==='gov'?'gov':'opp';EF[bg][q]=Math.max(EF[bg][q],dv)}}}catch(x){e.push(c+' '+bg+' '+x.message)}}}
Object.entries(EF).forEach(([k,x])=>console.log('  '+k+': campagna +'+x.camp.toFixed(1)+' punti, governo '+x.gov.toFixed(2)+', opposizione '+x.opp.toFixed(2)));
ok(!e.length,n+' mosse provate, errori '+e.length+' '+[...new Set(e)].slice(0,6).join(' ; '));ok(Object.values(EF).every(x=>x.camp>.15&&x.camp<3),'in campagna ogni mossa sposta voti, senza esagerare');
semi(3);start('IT','PL','now','io','pro');{const l=LAWS.find(l=>l.g&&lawAvail(l)),p=S.gov.cab.find(x=>x!==S.me),a=support(p,l,S.me);S.dos155=S.t;const b=support(p,l,S.me);ok(b>a,'il dossier del professore convince gli altri partiti: '+a.toFixed(1)+' → '+b.toFixed(1));S.t+=1;ok(support(p,l,S.me)===a||Math.abs(support(p,l,S.me)-a)<.01,'e dopo un trimestre finisce')}
start('IT','PDP','now','ldr','sin');S.tab='pan';ok(!/mio155/.test(renderAI()),'chi gioca il leader in carica non ha la mossa');
/* episodi: ogni scelta di ogni episodio, in ogni livello */
{let er=[],m=0;for(const d of ['arc','easy','norm','hard'])for(const s of [...SC155.EP,...SC154.X])s.ch.forEach((c,i)=>{for(let k=0;k<1;k++){semi(k*77+i+3);start('IT','PDP','now','dep',s.bg||'sin',d);const a=S.min125;a.f=36;a.deb=1;a.riv.f=36;S.modal={kind:'scn125',s:s.id,tx:s.tx(a)};if(/NaN|undefined/.test(renderModal()))er.push(s.id);act('d125','sc:'+i);if(!S.modal||!S.modal.res||/NaN|undefined/.test(renderModal()+S.modal.res)||!isFinite(a.f)||a.all.some(x=>!isFinite(x.t)))er.push(s.id+':'+i);act('mclose');if(/NaN|undefined/.test(SC154.screen()))er.push(s.id+' schermo');S=JSON.parse(JSON.stringify(S));m++}});ok(!er.length,m+' scelte negli episodi, errori '+er.length+' '+[...new Set(er)].slice(0,6).join(' ; '))}
console.log('FALLITE '+bad)`);
