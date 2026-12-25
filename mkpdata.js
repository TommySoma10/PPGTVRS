// Rigenera pdata.json (usato da mkxlsx.py) dal gioco costruito. Uso: node mkpdata.js index.html
const fs=require('fs');
require('./th.js')(process.argv[2],`
const paesi=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city);
const P=[];paesi.forEach(k=>{C[k].parties.filter(p=>!p.np).forEach(p=>P.push([k,C[k].name,p.id,p.name,p.leader,p.fam,p.pos[0],p.pos[1],p.pos[2],p.ch,Math.round(p.tgt*10)/10,p.seats||0,p.s||0,p.only?[].concat(p.only).join(','):'',p.fixed?'sì':'',p.color||'']))});
const CI=Object.keys(C).filter(k=>C[k].city).map(k=>{const c=C[k];const rg=(c.regions||[]).filter(r=>!r.fixed);return [k,c.name,C[c.cc||'IT'].name,c.seats,rg.length,(c.gov&&c.gov.pm)||'',rg.map(r=>r.name).join('; ')]});
const SC=Object.entries({...SCEN,...SCENX}).map(([k,s])=>[k,s.label,seasonLabel(s.t0),s.seats||(C[k]&&C[k].seats)||0,(C[k]?C[k].parties.filter(p=>!p.np).map(p=>p.name).join('; '):'')]);
const SP=[];Object.keys({...SCEN,...SCENX}).sort().forEach(k=>{const c=C[k];if(!c)return;c.parties.filter(p=>!p.np&&p.leader&&p.leader!=='—').forEach(p=>SP.push([k,c.name,p.id,p.name,p.leader]))});
const LG=[];if(window.SAGA171)Object.keys(SAGA171.DATI).forEach(k=>{const d=SAGA171.DATI[k];d.fatti.forEach(f=>{if(f.o)[f.o.name,f.o.leader].forEach(n=>n&&LG.push([k,n]))});(d.volti||[]).forEach(v=>LG.push([k,v[3]]))});
globalThis.__OUT=JSON.stringify({P,CI,SC,SP,LG});
`);
fs.writeFileSync('pdata.json',globalThis.__OUT);console.log('pdata.json scritto',globalThis.__OUT.length)
