/* Quanto spesso un partito piccolo entra al governo o lo guida: solo voto e formazione, senza giocare la legislatura.
   Uso: node bots/piccoli.js index.html [CS=..] [N=12] */
const path=require('path'),arg=(k,d)=>{const x=process.argv.find(a=>a.startsWith(k+'='));return x?x.slice(k.length+1):d};
require(path.join(__dirname,'..','th.js'))(path.resolve(process.argv[2]),`(()=>{
const CS='${arg('CS','IT,DE,ES,PL,GR,PT,NL,AT,SE,BE,IE,DK,FI,NO,CZ,RO')}'.split(','),N=${+arg('N','6')},T={},W={};
for(const d of ['easy','norm','hard'])for(const mode of ['att','si']){let n=0,inn=0,led=0,inv=0,z=0;const per={};
 for(const c of CS){const L=(C[c].parties).filter(p=>!p.np&&!p.fixed&&p.tgt>=3&&p.tgt<=10).map(p=>p.id);let a=0,b=0;
  for(let k=0;k<N;k++){const me=L[k%L.length];newGame(c,me,'now');initPrel();S.diff=d;S.modal=null;S.queue=[];S.elecT=S.t;PIDS().forEach(p=>{S.P[p].ch+=(RNG()-.5)*.6});try{runElection()}catch(e){console.log(c,e.message);continue}if(S.screen!=='results')continue;
   if(!(S.seats[me]>0)){z++;continue}n++;a++;if(mode==='si'&&window.DISP152){if(!DISP152.can()){W['non può scegliere']=(W['non può scegliere']||0)+1}else act('disp152','si')}
   S.screen='formation';startFormation();if(S.form&&S.form.invite&&S.screen==='formation'){inv++;const i=S.form.invite;if(!i.tec){act('pm137','inv:me')}if(S.form&&S.form.invite&&S.screen==='formation')act('invite','1')}
   if(S.gov&&S.gov.pm===me)led++;if(govRole(me)>0){inn++;b++}else if(mode==='si'&&S.gov){const f=S.gov.pm,w=willing(me,f),x=[f,...S.gov.cab].some(p=>vetoed(p,me))?'veto':w<44?'troppo lontani':S.gov.cab.length===0&&(S.seats[f]||0)>=majority()?'maggioranza da soli':S.disp&&S.disp.r>.75?'caso':'altro';W[d+' '+x]=(W[d+' '+x]||0)+1}}
  per[c]=a?Math.round(100*b/a):'-'}
 T[d+' '+mode]={casi:n,'in maggioranza %':Math.round(100*inn/n),'guida %':(100*led/n).toFixed(1),inviti:inv,'senza seggi':z,per:JSON.stringify(per).replace(/"/g,'')}}
console.log(JSON.stringify(T,null,1).replace(/\\n  /g,' '));console.log(JSON.stringify(W))})()`);
