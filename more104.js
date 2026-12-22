/* ===== v117: Sfide storiche — obiettivi da raggiungere negli scenari ===== */
(function(){
const SF=[
 {id:'uk2010',k:'UK2010',p:'CON',n:'Londra 2010: rimettere in ordine i conti',d:'Il deficit è vicino al 10% del PIL.',g:[['def',3.8],['debt',86],['appr',40]]},
 {id:'fr2012',k:'FR2012',p:'PSD',n:'Parigi 2012: lavoro e rigore insieme',d:'Vinci da sinistra e tieni i conti sotto controllo.',g:[['def',3.5],['u',8.3],['appr',40]]},
 {id:'es2011',k:'ES2011',p:'UP',n:'Madrid 2011: un giovane su due senza lavoro',d:'Disoccupazione al 22%, spread alle stelle.',g:[['u',19],['def',5.5],['appr',35]]},
 {id:'ie2011',k:'IE2011',p:'FG',n:'Dublino 2011: uscire dal salvataggio',d:'Banche al collasso e deficit a due cifre.',g:[['def',5],['u',12.5],['appr',38]]},
 {id:'us2008',k:'US2008',p:'ADA',n:'Washington 2008: la grande recessione',d:'La crisi scoppia appena arrivi.',g:[['u',7],['def',3.5],['appr',42]]},
 {id:'gr2012',k:'GR2012',p:'ND',n:'Atene 2012: restare nell’euro',d:'Il caso più difficile: debito enorme e piazze piene.',g:[['def',5],['u',21],['appr',33]]}
];
window.SFIDE=SF;const DUR=16;
const G={def:['Deficit al massimo','% del PIL',()=>E().def,(v,t)=>v<=t],debt:['Debito al massimo','% del PIL',()=>E().debt,(v,t)=>v<=t],
 u:['Disoccupazione al massimo','%',()=>E().u,(v,t)=>v<=t],appr:['Gradimento almeno','',()=>approval(),(v,t)=>v>=t]};
const done=()=>{try{return JSON.parse(localStorage.getItem('pp_sfide')||'{}')}catch(e){return {}}};
const mark=id=>{try{const o=done();o[id]=1;localStorage.setItem('pp_sfide',JSON.stringify(o))}catch(e){}};
const def_=()=>S&&S.sfida&&SF.find(x=>x.id===S.sfida.id);
function home(){const d=done();return `<div class="card" style="margin-bottom:12px"><details ${Object.keys(d).length?'':''}><summary><b>Sfide storiche</b> <span class="muted">· ${SF.filter(x=>d[x.id]).length} su ${SF.length} vinte</span></summary><p class="note" style="margin:8px 0">Devi vincere le elezioni, governare e raggiungere tutti gli obiettivi entro quattro anni.</p><div class="opts">${SF.filter(x=>C[x.k]).map(x=>`<button class="btn" data-a="sfida" data-v="${x.id}"><b>${d[x.id]?'★ ':''}${esc(x.n)}</b><span>${esc(x.d)}</span></button>`).join('')}</div></details></div>`}
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);if(typeof h!=='string'||SETUP.ed)return h;
 const k='<div class="card stack"><h3>1 · Scegli il Paese';const i=h.indexOf(k);return i<0?h:h.slice(0,i)+home()+h.slice(i)};
window.sfidaCard=function(){const x=def_();if(!x)return '';const s=S.sfida,left=Math.max(0,s.end-Math.floor(S.t));
 return `<div class="card" style="margin-bottom:12px;border-color:var(--accent)"><div class="lbl">Sfida storica</div><h3>${esc(x.n)}</h3>${x.g.map(([m,t])=>{const v=G[m][2](),ok=G[m][3](v,t);return `<div class="row sp" style="gap:8px;margin:4px 0"><span>${G[m][0]} ${fmt1(t)}${G[m][1]?' '+G[m][1]:''}</span><span class="chip ${ok?'ok':'dn'}">ora ${fmt1(v)}</span></div>`}).join('')}<p class="note" style="margin:8px 0 0">${s.res?(s.res==='win'?'Sfida vinta.':'Sfida persa. Puoi continuare la partita.'):left+(left===1?' trimestre':' trimestri')+' alla scadenza.'}</p></div>`};
const _td=todoCard;todoCard=function(){return sfidaCard()+_td.apply(this,arguments)};
function finish(win,why){const x=def_();S.sfida.res=win?'win':'lose';if(win)mark(x.id);
 openModal({kind:'msg',kick:'Sfida storica',t:win?'Sfida vinta':'Sfida persa',tx:why});logm((win?'Sfida vinta: ':'Sfida persa: ')+x.n+'.')}
const _eq=endQuarter;
endQuarter=function(){const r=_eq.apply(this,arguments);
 try{const x=def_();if(x&&!S.sfida.res){const s=S.sfida,pm=S.gov&&S.gov.pm===S.me;
  if(!pm&&S.screen!=='campaign'&&S.screen!=='results'&&S.screen!=='formation')finish(false,'Non sei alla guida del governo.');
  else if(S.t>=s.end){const bad=x.g.filter(([m,t])=>!G[m][3](G[m][2](),t));finish(!bad.length,bad.length?'Obiettivi mancati: '+bad.map(([m,t])=>G[m][0].toLowerCase()+' '+fmt1(t)).join(', ')+'.':'Hai raggiunto tutti gli obiettivi in quattro anni.')}
  render()}}catch(e){}
 return r};
const _act=act;
act=function(a,v){
 if(a==='sfida'){const x=SF.find(q=>q.id===v);if(!x)return;SETUP.cid=x.k;SETUP.pid=x.p;SETUP.mode='camp';_act.call(this,'start');if(S){S.sfida={id:x.id,end:Math.floor(S.t)+DUR+1};S.opt={...(S.opt||{}),real:1};
   openModal({kind:'msg',kick:'Sfida storica',t:x.n,tx:x.d+' Prima vinci le elezioni e forma il governo, poi hai quattro anni. Gli obiettivi sono nella scheda Oggi.'});render()}return}
 return _act.apply(this,arguments)};
})();
