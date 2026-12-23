// Leggi nuove (v75): disponibilità per Paese, voto e dettagli senza errori. Uso: node tlaw.js index.html
require('./th.js')(process.argv[2],`
const NEW=LAWS.filter(l=>/^(at|se|be|ie|ca|jp|us|gr|pt|pl|nl|es|fr|uk|de|ch|dk|fi)_/.test(l.id)&&l.only&&LAWS.indexOf(l)>=LAWS.findIndex(x=>x.id==='at_hack'));
const errs=[];let n=0,voted=0,det=0;const per={};
const GID=GROUPS.map(g=>g.id);
for(const l of NEW){const id=l.only[0];per[id]=(per[id]||0)+1;
 try{
  for(const k of Object.keys(l.g))if(!GID.includes(k))errs.push(l.id+' gruppo sconosciuto '+k);
  if(!CATS.some(c=>c[0]===l.cat))errs.push(l.id+' categoria '+l.cat);
  if(l.reg){const rg=C[id].regions.map(r=>r.id);for(const k of Object.keys(l.reg))if(!rg.includes(k))errs.push(l.id+' regione '+k)}
  newGame(id,C[id].gov.pm,'now');S.me=S.gov.pm;S.screen='gov';S.cap=9;
  if(!lawAvail(l)&&!LAW134.inF(l.id,id))errs.push(l.id+' non disponibile nel suo Paese');
  const other=id==='IT'?'DE':'IT';newGame(other,C[other].gov.pm,'now');if(lawAvail(l))errs.push(l.id+' disponibile anche in '+other);
  newGame(id,C[id].gov.pm,'now');S.me=S.gov.pm;S.screen='gov';S.cap=9;
  const s=support(S.me,l);if(!isFinite(s))errs.push(l.id+' support NaN');
  openIter(l);if(!(S.modal&&S.modal.kind==='iter'))errs.push(l.id+' non si apre');
  n++;
  const am=AMD[l.id];if(!am||am.it.length<2)errs.push(l.id+' dettagli');else det++;
  iterVote('now');voted++;
  for(const g of GID)if(!isFinite(S.sat[g]))errs.push(l.id+' sat '+g);
 }catch(e){errs.push(l.id+' '+e.message.slice(0,100))}}
console.log('leggi nuove',NEW.length,'aperte',n,'votate',voted,'con dettagli',det,'per Paese',JSON.stringify(per),'errori',errs.length,JSON.stringify(errs.slice(0,6)));
// disponibili per Paese dopo
const ids=Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city);const so=ids.map(k=>k+':'+LAWS.filter(l=>l.only&&l.only.includes(k)).length);console.log('leggi solo-paese',so.join(' '));
`);
