/* ===== v100: emissione di titoli di Stato (bond) ===== */
(function(){
const TYPES={
 btp:{n:'Titoli a 10 anni',d:'Il classico: costo certo, effetto sui rendimenti.',prem:5,dem:.35,cov:0,max:3},
 brevi:{n:'Titoli a breve (12 mesi)',d:'Costano meno oggi, ma vanno rinnovati tra otto trimestri: rischio di rifinanziamento.',prem:2,dem:.35,cov:.1,max:3,roll:true},
 cit:{n:'Bond per i cittadini',d:'Piccoli risparmiatori: massimo 1% del PIL, nessun effetto sui mercati, piacciono a pensionati e ceto medio.',prem:0,dem:.2,cov:.3,max:1,sat:{pen:1.6,cet:1.2}},
 verde:{n:'Green bond',d:'Finanziano investimenti verdi: piacciono ai giovani e agli studenti, la domanda è buona.',prem:3,dem:.3,cov:.15,max:2,sat:{gio:1.4,stu:1.2}}};
const SIZES=[.5,1,2,3];
const ui=()=>{S.ui.bond=S.ui.bond||{size:1,type:'btp'};return S.ui.bond};
function cover(size,T){const e=E();return 2.05-premium()/600-Math.max(0,e.def-4)*.06-.012*(S.rating?S.rating.i:0)-.12*size+T.cov}
function card(){
 if(!S.gov||S.gov.pm!==S.me)return '';
 const u=ui();const T=TYPES[u.type];const size=Math.min(u.size,T.max);const e=E();const cv=cover(size,T);
 const risk=cv<1.25?'alto':cv<1.55?'medio':'basso';
 return `<div class="card span"><h3>Titoli di Stato</h3><p class="note">Debito attuale ${fmt1(e.debt)}% del PIL · rendimento a 10 anni ${fmt1(e.yld)}% · spread ${Math.round(premium())} punti. Emettere titoli finanzia uno stimolo immediato ma aumenta il debito e può far salire i rendimenti.</p>
 <div class="lbl">Tipo</div><div class="row wrapr" style="gap:5px;margin:4px 0">${Object.entries(TYPES).map(([k,t])=>`<button class="btn sm ${u.type===k?'pri':''}" data-a="bondtype" data-v="${k}" title="${esc(t.d)}">${esc(t.n)}</button>`).join('')}</div>
 <p class="note" style="margin:2px 0 6px">${esc(T.d)}</p>
 <div class="lbl">Importo (% del PIL)</div><div class="row wrapr" style="gap:5px;margin:4px 0">${SIZES.filter(s=>s<=T.max).map(s=>`<button class="btn sm ${size===s?'pri':''}" data-a="bondsize" data-v="${s}">${fmt1(s)}%</button>`).join('')}</div>
 <p class="note">Rischio che l’asta vada male: <b class="${risk==='alto'?'ko':risk==='basso'?'ok':''}">${risk}</b> (copertura attesa ${fmt1(cv)}).</p>
 <div class="row wrapr" style="gap:6px"><button class="btn pri sm" data-a="bondgo" ${S.cap<1?'disabled':''}>Emetti · 1 punto</button><button class="btn sm" data-a="bondback" ${S.cap<1||e.debt<20?'disabled':''}>Riacquista titoli (1% PIL) · 1 punto</button></div>
 ${S.ui.bondMsg?`<p class="note" style="margin-top:6px">${esc(S.ui.bondMsg)}</p>`:''}</div>`}
const _bt=budgetTab;
budgetTab=function(){const h=_bt.apply(this,arguments);const c=card();if(!c)return h;const i=h.lastIndexOf('</div>');return i<0?h+c:h.slice(0,i)+c+h.slice(i)};
function issue(){
 const u=ui();const T=TYPES[u.type];const size=Math.min(u.size,T.max);const e=E();
 if(S.cap<1)return;S.cap--;
 const cv=cover(size,T)+gauss()*.1;let msg;
 if(cv<1.25){M().prem+=15*size;e.debt+=size*.4;e.dem+=size*.1;logm('Asta dei titoli flop: collocato solo una parte dell’emissione da '+fmt1(size)+'% del PIL.');newsAdd('asta',{},1.4);
  msg='Asta andata male (copertura '+fmt1(cv)+'): collocata solo una parte dei titoli, rendimenti in rialzo.'}
 else{e.debt+=size;e.dem+=T.dem*size;M().prem+=T.prem*size;
  if(T.sat)Object.entries(T.sat).forEach(([g,v])=>{if(S.sat[g]!=null)S.sat[g]=clamp(S.sat[g]+v*size,0,100)});
  satAll(.5*size);
  if(T.roll){S.bondRoll=S.bondRoll||[];S.bondRoll.push({t:S.t+8,size})}
  e.avgR+=size/Math.max(20,e.debt)*(e.yld-e.avgR)*.5;
  logm('Emessi '+T.n.toLowerCase()+' per '+fmt1(size)+'% del PIL: asta ben coperta ('+fmt1(cv)+'). Arriva lo stimolo.');
  msg='Emissione riuscita (copertura '+fmt1(cv)+'): stimolo immediato, debito più alto.'}
 econDerived();S.ui.bondMsg=msg;ch(S.me,size>=2&&cv>=1.25?-.05:0)}
function buyback(){
 if(S.cap<1)return;S.cap--;const e=E();const size=1;
 e.debt=Math.max(0,e.debt-size);e.def+=.35*size;e.dem-=.15*size;M().prem-=4;econDerived();
 logm('Riacquisto di titoli per 1% del PIL: il debito scende, ma il deficit sale per quest’anno.');S.ui.bondMsg='Riacquisto fatto: debito −1% del PIL, spread un po’ più basso.'}
const _eco=econStep;
econStep=function(){const r=_eco.apply(this,arguments);
 try{if(S.bondRoll&&S.bondRoll.length){const due=S.bondRoll.filter(x=>x.t<=S.t);S.bondRoll=S.bondRoll.filter(x=>x.t>S.t);
  due.forEach(x=>{const bad=premium()>180||E().def>4;if(bad){M().prem+=12*x.size;logm('Rinnovo dei titoli a breve: i mercati chiedono rendimenti più alti.');openModal({kind:'msg',kick:'Mercati',t:'Rinnovo difficile',tx:'I titoli a breve emessi in passato vanno rinnovati con conti in disordine: lo spread sale.'})}else logm('Rinnovo dei titoli a breve senza problemi.')})}}catch(e){}
 return r};
const _act=act;
act=function(a,v){
 if(a==='bondtype'){ui().type=v;if(ui().size>TYPES[v].max)ui().size=TYPES[v].max;S.ui.bondMsg=null;render();return}
 if(a==='bondsize'){ui().size=+v;S.ui.bondMsg=null;render();return}
 if(a==='bondgo'){issue();render();return}
 if(a==='bondback'){buyback();render();return}
 return _act.apply(this,arguments)};
})();
