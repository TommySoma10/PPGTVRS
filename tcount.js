// Conteggi verificati dal gioco costruito. Uso: node tcount.js index.html
require('./th.js')(process.argv[2],`
const paesi=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city);
const citta=Object.keys(C).filter(k=>C[k].city);
const scen=Object.keys({...SCEN,...SCENX});
const per={};LAWS.forEach(l=>{[].concat(l.only||[]).forEach(c=>per[c]=(per[c]||0)+1)});
const cittaPer={};citta.forEach(k=>{const c=C[k].cc||'IT';cittaPer[c]=(cittaPer[c]||0)+1});
const uniq=a=>new Set(a.map(e=>e.id)).size;
console.log(JSON.stringify({paesi:paesi.length,elenco:paesi.join(' '),citta:citta.length,cittaPerPaese:cittaPer,scenari:scen.length,leggi:LAWS.length,leggiSoloPaese:Object.values(per).reduce((a,b)=>a+b,0),eventiGoverno:uniq(GEV),eventiCampagna:uniq(CEV),eventiOpposizione:uniq(OEV),eventiConsiglioEuropeo:uniq(EUEV),leggiElettorali:Object.keys(ELAWS).length,partiti:paesi.reduce((a,k)=>a+C[k].parties.filter(p=>!p.np).length,0)},null,1));
`);
