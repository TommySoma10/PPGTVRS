/* ===== v186 (1): una sola imposta sul reddito =====
   Prima si cambiava in due posti, la legge e la scheda Imposte, e gli effetti si sommavano.
   Ora gli scaglioni sono uno solo insieme: la scheda Imposte apre la stessa riforma della sezione Leggi, con la stessa bozza.
   IVA e imposta sulle imprese restano nella scheda. I salvataggi vecchi si uniscono da soli, senza cambiare i conti. */
(function(){
const ID='irpef',L0=()=>LAWS.find(l=>l.id===ID),E_=s=>esc(String(s));
const uguali=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const vigore=()=>({...emDef(ID),...((S.lawEm&&S.lawEm[ID])||{})});
const bozza=()=>{const a=taxSch(vigore()),b=taxSch(curEm(ID));return uguali(a.b,b.b)&&a.nt===b.nt?null:curEm(ID)};
/* ---------- salvataggi vecchi: gli scaglioni della scheda diventano quelli della legge ---------- */
function unisci(){if(!S||!S.fisc||!S.fisc.br||!window.FISC||!S.econ)return false;const B=FISC.base();if(uguali(S.fisc.br,B.br)){return false}
 const br=S.fisc.br,pit=FISC.delta(S.fisc).pit,rif=S.lawEm&&S.lawEm[ID]&&S.passed.includes(ID)?S.lawEm[ID]:null,T=taxBase(),k=T.med/B.med;
 const mar=(b,y)=>{let r=0;b.forEach(x=>{if(y>x[0])r=x[1]});return r};let em;
 if(rif){/* c'erano tutte e due le riforme: alle aliquote della legge si aggiunge quello che cambiava la scheda */
  em={...vigore()};const L=SCAG201.lista(em);L.forEach((x,i)=>{const m=(x.hi==null?(x.lo||T.med)*1.3:(Math.max(x.lo,em.nt||0)+x.hi)/2)/k;em['r'+i]=clamp(Math.round((x.r+mar(br,m)-mar(B.br,m))*2)/2,0,75)})}
 else{const z=br[0][1]===0&&br.length>1,R=z?br.slice(1):br,t=x=>{const v=x*k,p=Math.pow(10,Math.max(0,Math.floor(Math.log10(v||1))-2));return Math.round(v/p)*p};em={nt:z?t(br[1][0]):0,ns:R.length};R.forEach((x,i)=>{em['r'+i]=x[1];if(i<R.length-1)em['t'+i]=t(R[i+1][0])})}
 S.fisc={...S.fisc,br:FISC.clone(B).br};S.lawEm={...(S.lawEm||{}),[ID]:em};M().rev+=pit;S.lawFx=S.lawFx||{};const f=S.lawFx[ID]||{g:{},x:{},cost:0,rev:0,reg:{}};S.lawFx[ID]={...f,rev:(f.rev||0)+pit};
 if(!S.passed.includes(ID))S.passed.push(ID);S.ui.fd=null;S.ui.scm=null;try{econDerived()}catch(e){}return true}
const _re=render;render=function(){try{if(S&&S.fisc&&!S.preview)unisci()}catch(e){console.log('205',e.message)}return _re.apply(this,arguments)};
const _eq=endQuarter;endQuarter=function(){try{if(S&&S.fisc)unisci()}catch(e){console.log('205q',e.message)}return _eq.apply(this,arguments)};
/* ---------- la sezione nella scheda Imposte ---------- */
const eu=x=>MON135.num(Math.round(x),'€')+' '+CO().cur,pz=x=>fmt1(x).replace(',0','')+'%';
const elenco=()=>{const v=vigore(),s=taxSch(v),h=[];let lo=s.nt||0;if(lo>0)h.push(['Fino a '+eu(lo),'0%']);s.b.forEach(([hi,r])=>{if(hi!=null&&hi<=lo)return;h.push([hi==null?(lo>0?'Oltre '+eu(lo):'Su tutto il reddito'):(lo>0?'Da '+eu(lo)+' a '+eu(hi):'Fino a '+eu(hi)),pz(r)]);lo=hi});
 return h.map(([a,b])=>`<div class="row sp" style="gap:8px;padding:5px 0;border-bottom:1px solid var(--line)"><span>${a}</span><b class="mono">${b}</b></div>`).join('')};
const paga=()=>{const s=taxSch(vigore()),m=taxBase().med;return `<table class="tbl" style="margin-top:8px"><tbody>${[['Reddito basso',.5],['Reddito mediano',1],['Reddito alto',3],['Molto ricco',10]].map(([t,k])=>{const y=Math.round(m*k/1000)*1000,x=taxOf(y,s);return `<tr><td>${t}<br><small class="muted">${eu(y)}</small></td><td class="r">${eu(x)}<br><small class="muted">${pz(x/y*100)} medio</small></td></tr>`}).join('')}</tbody></table>`};
function sezione(pm){const l0=L0();let h='<div class="lbl" style="margin-top:8px">Imposta sul reddito</div>';if(!l0)return h+elenco()+paga();
 const it=(S.pipe||[]).find(x=>x.id===ID),mio=pm&&!CO().city;
 if(!mio)return h+elenco()+paga();
 if(it)return h+elenco()+`<p class="note" style="margin-top:8px">La riforma è già in Parlamento: la segui in Leggi.</p>`;
 const ap=S.ui.emo&&S.ui.emo[ID],b=bozza();
 if(!ap)h+=elenco()+paga()+`<div style="margin-top:8px"><button class="btn sm" data-a="emopen" data-v="${ID}">${b?'Riprendi la bozza della riforma':'Cambia aliquote e scaglioni'}</button></div>`;
 else h+=emUI(l0);
 if(b){const done=S.passed.includes(ID);let l=null,vt=null;try{l=done?reviseLaw(l0):draftOf(ID);vt=voteLaw(l,null,{prev:true})}catch(e){}
  const cap=done?1:(l&&l.cap)||1,g=l?Object.entries(l.g||{}).filter(x=>Math.abs(x[1])>.05).sort((a,c)=>Math.abs(c[1])-Math.abs(a[1])).slice(0,6):[];
  h+=`<div style="margin-top:10px">${g.length?`<div class="row wrapr" style="gap:5px">${g.map(([k,v])=>`<span class="chip ${v>0?'up':'dn'}">${v>0?'+':'−'} ${E_(GN[k]?GN[k].name:k)}</span>`).join('')}</div>`:''}${vt?voteBar(vt):''}<button class="btn pri" style="margin-top:8px" data-a="law" data-v="${ID}:${done?'rev':'ddl'}" ${S.cap<cap?'disabled':''}>Porta la riforma in Parlamento · ${cap}</button></div>`}
 return h+'<p class="note" style="margin-top:8px">È la stessa «Riforma dell’imposta sul reddito» che trovi in Leggi: la bozza è una sola.</p>'}
/* dalla legge si passa alla scheda Imposte, dove c'è tutto insieme */
{const _ui=emUI;emUI=function(l0){const h=_ui.apply(this,arguments);return l0&&l0.id===ID&&typeof h==='string'&&h&&S.tab==='leg'&&S.screen==='gov'&&!CO().city?h+'<button class="btn sm" style="margin-top:8px" data-a="tab" data-v="imp">Apri la scheda Imposte, con IVA e imprese ›</button>':h}}
/* «Ripristina» è spento quando la bozza è già uguale a quello che si ripristinerebbe */
{const _ui=emUI;emUI=function(l0){const h=_ui.apply(this,arguments);try{if(!l0||typeof h!=='string'||Object.keys((S.ui.em&&S.ui.em[l0.id])||{}).length)return h;return h.replace('data-a="emreset"','disabled data-a="emreset"')}catch(e){return h}}}
window.IRPEF205={sezione,unisci,bozza,vigore};
GUIDE131.push(()=>[['Una sola imposta sul reddito','Aliquote e scaglioni si cambiano con la «Riforma dell’imposta sul reddito». Il posto giusto è Economia, scheda «Imposte», insieme a IVA e imposta sulle imprese. La trovi anche in Leggi: è la stessa bozza, quindi quello che cambi da una parte lo ritrovi dall’altra. La riforma passa in commissione come le altre leggi. IVA e imposta sulle imprese si cambiano solo nella scheda Imposte, una volta all’anno.']]);
})();
