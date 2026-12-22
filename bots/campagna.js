// Curva della campagna settimana per settimana (punti nazionali): chi sceglie bene, a caso, ripete, non fa niente. Uso: node bots/campagna.js
const k=+(process.argv[2]||1),th=+(process.argv[3]||1);const R=require('path').join(__dirname,'..');
require(R+'/th.js')(R+'/index.html',`
Object.keys(CONS.dm).forEach(d=>CONS.dm[d]*=${k});const TH=${th};
const _x=campAction;campAction=function(a,v){const s0=[...S.sal];_x.apply(this,arguments);if(a==='theme')S.sal=S.sal.map((x,i)=>x>s0[i]?s0[i]+(x-s0[i])*TH:x)};
const mine=()=>computeShares().nat[S.me];const R={};
for(const d of ['easy','norm','hard'])for(const st of ['bene','caso','uguale','niente'])for(const cid of ['IT','DE','UK','ES'])for(let k=0;k<2;k++){SETUP.cid=cid;SETUP.pid=C[cid].gov.pm;SETUP.mode='camp';SETUP.diff=d;act('start');S.modal=null;S.queue=[];const w=[mine()];const L=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r)).sort((p,q)=>q.seats-p.seats);const riv=S.plist.filter(p=>p!==S.me&&!S.P[p].np&&!S.P[p].fixed);
 const mv=()=>[...L.slice(0,5).map(r=>['campAction','rally',r.id]),...L.slice(0,3).map(r=>['campAction2','door',r.id]),...riv.slice(0,4).map(p=>['campAction','attack',p]),[ 'campAction','theme',0],['campAction','theme',1],['campAction','theme',2],['campAction2','social','gio']];
 const go=m=>(m[0]==='campAction'?campAction:campAction2)(m[1],m[2]);let g=0;
 while(S.screen==='campaign'&&g++<12){if(st!=='niente'){let h=0;while(S.camp.act>0&&h++<6){let m;if(st==='bene'){const M=mv();let bv=-9;const js=JSON.stringify(S);M.forEach(x=>{S=JSON.parse(js);try{go(x);const v=mine();if(v>bv){bv=v;m=x}}catch(e){}});S=JSON.parse(js)}else if(st==='caso'){const M=mv();m=M[Math.floor(RNG()*M.length)]}else m=['campAction','rally',L[0].id];go(m);S.modal=null}
   while(st==='bene'&&S.camp.funds>=2){const gg=GROUPS[(g+h++)%GROUPS.length].id;const f=S.camp.funds;campAction('spot',gg);if(S.camp.funds===f)break}}
  S.modal=null;S.queue=[];if(S.camp.week===S.camp.N)w.push(mine());endWeek();S.modal=null;if(S.camp)w.push(mine())}
 const key=d+' '+st;(R[key]=R[key]||[]).push(w.map(x=>(x-w[0])*100))}
Object.entries(R).forEach(([k,v])=>{const n=v[0].length;console.log(k.padEnd(12),[1,2,4,6,n-1].map(i=>(v.reduce((a,b)=>a+(b[i]??b[b.length-1]),0)/v.length).toFixed(1).padStart(5)).join(' '))});`);
