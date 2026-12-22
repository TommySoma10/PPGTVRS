/* ===== v135: Elettorato, Statistiche e Storia in una sola scheda «Dati», senza grafici ripetuti ===== */
(function(){
const SEC=[['voto','Voto'],['grp','Elettori'],['gov','Governo e Paese'],['sto','Storia']];
/* ogni riquadro ha un posto; uno sconosciuto finisce in «Governo e Paese», così nulla si perde */
const PLACE={
 voto:['Quanto puoi ancora crescere','Intenzioni di voto','Andamento','Se si votasse oggi','Mappa','Coalizioni','Governi regionali','Il Parlamento oggi'],
 grp:['Gruppi sociali','Cosa preoccupa gli elettori','Gradimento per gruppo sociale','Sondaggi per fasce','Bussola politica','Come cambia il Paese'],
 gov:['Gradimento: governo e leader','Bilancio del mandato','Efficacia del Parlamento','Fiducia nelle istituzioni','Crescita, disoccupazione, deficit','Debito pubblico e spread','Confronto con i governi precedenti'],
 sto:['I sondaggi, trimestre per trimestre','Cronologia']};
/* stessi dati di «Andamento» e di «Gradimento: governo e leader» */
const DUP=['Sondaggi e risultati','Gradimento del governo'];
function cards(h){const out=[],re=/<div\b[^>]*>|<\/div>/g;let m,d=0,st=-1;
 while((m=re.exec(h))){if(m[0][1]!=='/'){d++;if(st<0&&/class="card[\s"]/.test(m[0])){st=m.index;d=1}}else{d--;if(st>=0&&d===0){const x=h.slice(st,re.lastIndex);out.push({t:((/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(x)||[])[1]||'').replace(/<[^>]+>/g,'').trim(),x});st=-1}}}
 return out}
window.cards118=cards;
const cur=()=>SEC.some(s=>s[0]===(S.ui&&S.ui.dat))?S.ui.dat:'voto';
const _et=electTab;
electTab=function(){const s=cur(),L=[];
 const add=h=>{if(typeof h==='string')cards(h).forEach(c=>{if(!DUP.includes(c.t)&&!L.some(o=>o.t===c.t&&c.t))L.push(c)})};
 add(_et.apply(this,arguments));add(stTab());add(histTab());
 const of=t=>SEC.map(x=>x[0]).find(k=>PLACE[k].includes(t))||'gov',ix=t=>{const i=PLACE[s].indexOf(t);return i<0?99:i};
 const mine=L.filter(c=>of(c.t)===s).sort((a,b)=>ix(a.t)-ix(b.t)).map(c=>{
  let x=c.x;
  if(c.t==='I sondaggi, trimestre per trimestre'){x=x.replace(/<div class="lbl">Bilancio della partita<\/div>/,'').replace(/<h3>[^<]*<\/h3>/,'<h3>Bilancio della partita</h3>').replace(/<div class="scroll"><svg[\s\S]*?<\/svg><\/div>(<div class="legend"[\s\S]*?<\/div>)?/,'').replace('max-width:640px;margin-top:12px','')}
  if(c.t==='Gradimento per gruppo sociale')x=x.replace(/(<h3>[^<]*<\/h3>)([\s\S]*)<\/div>$/,(m,a,b)=>`<details class="det118" ${S.ui.gh118?'open':''}><summary data-a="gh118"><b>Come è cambiato il gradimento di ogni gruppo</b></summary><div style="margin-top:10px">${b}</div></details></div>`);
  return x});
 return `<div class="subtabs" role="tablist" aria-label="Sezioni dei dati">${SEC.map(([k,n])=>`<button class="stab ${k===s?'on':''}" role="tab" aria-selected="${k===s}" data-a="tab" data-v="ele:${k}">${n}</button>`).join('')}</div><div class="grid g2" style="align-items:start">${mine.join('')}</div>`};
/* i vecchi nomi portano alla sezione giusta (anche nelle partite salvate) */
const OLD={sta:'gov',sto:'sto'};
const fix=()=>{if(S&&OLD[S.tab]){S.ui.dat=OLD[S.tab];S.tab='ele'}};
const _rg=renderGov;renderGov=function(){fix();return _rg.apply(this,arguments)};
const _ra=renderAI;renderAI=function(){fix();return _ra.apply(this,arguments)};
const _act=act;act=function(a,v){
 if(a==='gh118'){S.ui.gh118=!S.ui.gh118;return}
 if(a==='tab'&&S){if(OLD[v])v='ele:'+OLD[v];const m=/^ele:(\w+)$/.exec(v||'');if(m){S.ui.dat=m[1];return _act.call(this,a,'ele')}}
 return _act.apply(this,arguments)};
const _ti=todoItems;todoItems=function(){return _ti.apply(this,arguments).map(x=>x[2]==='ele'?[x[0],x[1],'ele:voto','Vai a Dati']:x)};
})();
