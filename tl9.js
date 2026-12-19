require('./th.js')(process.argv[2],`
const ids=${JSON.stringify([...require('fs').readFileSync('lx11.js','utf8').matchAll(/^\['([a-z0-9]+)'/gm)].map(m=>m[1]))};
console.log('laws',LAWS.length,'nuove',ids.length);
const seen={},dupN={};LAWS.forEach(l=>{if(seen[l.id])console.log('DUP id',l.id);seen[l.id]=1;dupN[l.name]=(dupN[l.name]||0)+1});Object.keys(dupN).filter(n=>dupN[n]>1).forEach(n=>console.log('DUP nome',n));
let bad=[];
for(const k of ['IT','FR','UK','DE','ES','PL']){newGame(k,C[k].gov.pm,'now');S.cap=7;
 for(const id of ids){const l=LAWS.find(x=>x.id===id);if(!l){bad.push('manca '+id);continue}
  try{
   if(!lawAvail(l))continue;
   const s=support(S.me,l);if(!isFinite(s))bad.push(k+' support NaN '+id);
   const its=emItems(id);if(!its||its.length<4)bad.push(k+' items '+id+' '+(its&&its.length));
   openIter(l);const m=S.modal;if(!m||m.kind!=='iter')bad.push(k+' noiter '+id);
   const L=iterLaw(m);if(JSON.stringify(L).includes('null')&&0)bad.push('null '+id);
   const r=ccRisk(L);if(!isFinite(r.r))bad.push(k+' cc '+id);
   const vt=voteLaw(L,null,{prev:true});if(!vt)bad.push('vote '+id);
   const cost=tempCost?0:0;
   S.modal=null;
   const b0=JSON.stringify(S.sat);applyLaw(L,true);if(JSON.stringify(S.sat).includes('NaN')||/NaN/.test(JSON.stringify(E())))bad.push(k+' NaN dopo apply '+id);
   revertLaw(L,1);S.passed=S.passed.filter(x=>x!==id);
  }catch(e){bad.push(k+' '+id+' '+e.message)}}}
console.log('BAD',JSON.stringify(bad.slice(0,15)),bad.length);
`);
