require('./th.js')(process.argv[2],`
console.log('bad',JSON.stringify(CITYBAD),JSON.stringify(CITYBAD2),'coll',JSON.stringify(CITYCOLL),'n',CITYIDS.length,'laws',LAWS.length);
const by={};CITYIDS.forEach(k=>{const c=C[k].cc||'IT';by[c]=(by[c]||0)+1});console.log(JSON.stringify(by));
console.log('pop units',CAL2.IT.pop,CAL2.JP.pop,CAL2.US.pop);
const errs=[];let n=0;
for(const id of CITYIDS){const c=C[id];const sr=c.regions.reduce((a,r)=>a+r.seats,0),sp=c.parties.reduce((a,p)=>a+p.seats,0);
 try{newGame(id,c.gov.pm,'now');const tot=Object.values(S.seats).reduce((a,b)=>a+b,0);if(tot!==c.seats||sr!==c.seats||sp!==c.seats)errs.push(id+' seats '+tot+'/'+sr+'/'+sp+'/'+c.seats);
  const f=c.parties.filter(p=>!p.np);if(!c.gov.pm||!S.gov.pm)errs.push(id+' nogov')
  n++}catch(e){errs.push(id+' '+e.stack.split('\\n').slice(0,3).join('|'))}}
console.log('ok',n,'ERRS',JSON.stringify(errs.slice(0,15)));
`);
