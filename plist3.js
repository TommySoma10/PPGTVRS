require('./th.js')(process.argv[2],`
const nat=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city&&C[k].parties);
const P=[];for(const k of nat){for(const p of C[k].parties){if(p.np&&p.id!=='ALT')continue;P.push([k,C[k].name,p.id,p.name,p.leader||'',p.fam||'',p.pos[0],p.pos[1],p.pos[2],p.ch,p.tgt,p.seats,p.s||0,p.only||'',p.fixed?'sì':'',p.color||''])}}
const CI=CITYIDS.map(k=>[k,C[k].name,C[C[k].cc].name,C[k].seats,C[k].regions.length,C[k].gov.pm,C[k].regions.map(r=>r.name).join('; ')]);
const SC=Object.keys(C).filter(k=>C[k].scen).map(k=>[k,C[k].label,seasonLabel(C[k].t0),C[k].seats,C[k].parties.filter(p=>!p.np).map(p=>p.name).join('; ')]);
console.log('@@@'+JSON.stringify({P,CI,SC}));
`);
