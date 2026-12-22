/* Quanto conta il carattere del leader: stesse partite e stesso caso, cambia solo un tratto, uno stile o un tema.
   Uso: node bots/personalita.js [index.html] [SEEDS=6] [CS=IT,DE,ES] [SOLO=partito] */
const path=require('path'),cp=require('child_process'),fs=require('fs'),os=require('os');
const arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
const FILE=path.resolve(process.argv.slice(2).find(a=>/\.html$/.test(a))||path.join(__dirname,'..','index.html'));
if(process.env.PJ){const J=JSON.parse(process.env.PJ);console.error=()=>{};const log=console.log;global.JP=J;global.OUTP=x=>fs.writeFileSync(J.out,JSON.stringify(x));
require(path.join(__dirname,'..','th.js'))(FILE,`
const R0=n=>{let s=n>>>0||1;Math.random=()=>{s=(s*1664525+1013904223)%4294967296;return s/4294967296}};
const clear=()=>{let g=0;while((S.modal||S.queue.length)&&g++<60){S.modal=null;S.queue=[]}};
const nat=()=>computeShares().nat[S.me]||0;
const res=[];
JP.v.forEach(v=>{for(let k=1;k<=JP.seeds;k++)JP.cs.forEach(cid=>{const o={v};
 const go=(gov)=>{R0(k*7919+cid.charCodeAt(0));const pm=C[cid].gov.pm,inn=[pm,...C[cid].gov.cab,...(C[cid].gov.sup||[])];const fu=C[cid].parties.filter(p=>!p.np&&!p.fixed&&!inn.includes(p.id)).sort((a,b)=>b.tgt-a.tgt)[0];
  SETUP.cid=cid;SETUP.pid=gov?pm:fu.id;SETUP.mode='now';SETUP.diff='norm';act('start');S.wkmode='q';clear();const P=me();P.tr=[];P.val=[];P.sty='tec';const [t,x]=v.split(':');if(t==='tr')P.tr=[x];if(t==='val')P.val=[x];if(t==='sty')P.sty=x;if(window.ORG121){const O=ORG121.get(S.me);Object.assign(O,{rad:50,r0:50,cre:54,fin:'pub',gui:'col'});if(t==='rad'||t==='cre')O[t]=+x;if(t==='fin'||t==='gui')O[t]=x}homeB(P);R0(k*104729)};
 go(true);const u0=S.unity;let ps=()=>{const a=govPartners().filter(p=>p!==S.me).map(p=>S.gov.psat[p]).filter(x=>x!=null);return a.length?a.reduce((x,y)=>x+y,0)/a.length:null};let cap=0,n=0;
 for(let q=0;q<8&&S.screen==='gov'&&S.gov.pm===S.me;q++){R0(k*7+q*131);endQuarter();clear();if(S.screen==='gov'){cap+=S.cap;n++}}
 o.un=S.unity;o.al=S.gov?ps():null;o.cap=n?cap/n:null;o.gpot=S.econ.gpot+(M().gpot||0);o.spr=S.econ.basePrem+(M().prem||0);o.vg=nat()*100;o.riv=S.rival?S.rival.str:0;
 go(false);o.will=0;const F=PIDS().filter(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed);o.will=F.reduce((a,p)=>a+willing(p,S.me),0)/F.length;
 startCampaign(8,S.t+1);clear();const v0=nat();let g=0;while(S.screen==='campaign'&&g++<8){R0(k*11+g*177);const c=S.camp;const r=CO().regions.filter(r=>!r.fixed)[g%3].id;let z=0;while(S.screen==='campaign'&&c.act>0&&z++<6){const R=CO().regions.filter(r=>!r.fixed);campAction('rally',R[(g*3+z)%R.length].id);clear()}z=0;while(S.screen==='campaign'&&c.funds>=2&&z++<9)campAction('spot',GROUPS[(g*2+z)%GROUPS.length].id);clear();endWeek();clear()}
 o.camp=((S.lastRes?S.lastRes.nat[S.me]:nat())-v0)*100;o.ch=me().ch;res.push(o)})});OUTP(res)`);
}else{const TR='orat tv med duro tecn pop social scand camal fedele gaff stra terr navig stak debole'.split(' ').map(x=>'tr:'+x),ST='aggr dial pop'.split(' ').map(x=>'sty:'+x),VA='eco lav soc dir sic amb inf ist eur sov fam leg lib aut'.split(' ').map(x=>'val:'+x);
 const PA='rad:20 rad:80 cre:25 cre:80 fin:isc fin:don gui:lea gui:dem'.split(' ');const only=arg('SOLO','');const V=['base',...(only==='partito'?PA:[...TR,...ST,...VA,...PA])];const seeds=+arg('SEEDS','6'),cs=arg('CS','IT,DE,ES').split(',');const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'pers-'));const N=os.cpus().length;const ch=Array.from({length:N},(_,i)=>V.filter((_,j)=>j%N===i));let left=N;const all=[];
 ch.forEach((v,i)=>{const j={v,seeds,cs,out:path.join(tmp,i+'.json')};const c=cp.spawn(process.execPath,[__filename,FILE],{env:{...process.env,PJ:JSON.stringify(j)},stdio:['ignore','ignore','pipe']});let e='';c.stderr.on('data',x=>e+=x);c.on('exit',()=>{try{all.push(...JSON.parse(fs.readFileSync(j.out)))}catch(x){console.log('FALLITO',v.join(' '),e.slice(0,600))}if(!--left)fine()})});
 const fine=()=>{const K=['un','al','cap','gpot','spr','riv','vg','will','camp','ch'],D={un:1,al:1,cap:2,gpot:3,spr:1,riv:1,vg:2,will:1,camp:2,ch:2};const m=(v,k)=>{const a=all.filter(x=>x.v===v&&x[k]!=null).map(x=>x[k]);return a.length?a.reduce((x,y)=>x+y,0)/a.length:NaN};const T={};
  T.base=Object.fromEntries(K.map(k=>[k,m('base',k).toFixed(D[k])]));V.slice(1).forEach(v=>T[v]=Object.fromEntries(K.map(k=>{const d=m(v,k)-m('base',k);return [k,Math.abs(d)<.5*10**-D[k]?'·':(d>0?'+':'')+d.toFixed(D[k])]})));
  console.log('un unità, al alleati, cap azioni a trimestre, gpot crescita potenziale, spr spread, riv sfidante, vg voti dopo 2 anni di governo, will disponibilità altrui, camp punti in campagna, ch carisma. Differenze dalla riga base.');console.table(T)}}
