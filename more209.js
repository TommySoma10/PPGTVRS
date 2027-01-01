/* ===== v186 (5): le correnti del tuo partito in commissione =====
   Anche i tuoi vogliono cambiare il testo. Serve soprattutto dove governi da solo, perché lì non ci sono alleati che emendano.
   Una corrente ascoltata vota compatta; una respinta ti lascia qualche voto contrario in aula e l'umore peggiora. */
(function(){
const cap=s=>s?s[0].toUpperCase()+s.slice(1):s,gn=g=>{const x=GROUPS.find(q=>q.id===g);return x?x.name.toLowerCase().replace(/\biva\b/,'IVA'):g};
const IX={e:0,s:1,v:2},vivi=()=>(S.cur||[]).filter(c=>c.g&&c.v&&(c.w||0)>.05);
const solo=()=>!govPartners().some(p=>p!==S.me&&S.P[p]&&!S.P[p].np);
/* quanto una legge va bene a una corrente: la sua gente, il suo tema, le sue idee */
const voglia=(c,l)=>{const ax=Object.keys(l.pos||{});let d=0;ax.forEach(a=>d+=Math.abs(c.pos[IX[a]]-l.pos[a]));return EFF195(c,l)-(ax.length?.22*d/ax.length:0)};
const PESO=.055;
function richieste(l,us){const C=vivi();if(!C.length||!window.COMM204)return [];const M=COMM204.modifiche(l),out=[],max=solo()?2:1;
 const R=C.map(c=>{const u0=voglia(c,l),b=M.filter(m=>!us.has(m.k+':'+m.to)).map(m=>({m,d:(voglia(c,m.L)-u0)*m.peso})).sort((a,b)=>b.d-a.d)[0];return {c,u0,b}}).filter(x=>x.b&&x.b.d>.1&&!(x.c.id==='lea'&&x.u0>-.5)).sort((a,b)=>(a.u0-a.c.w)-(b.u0-b.c.w));
 R.forEach(x=>{if(out.length>=max||us.has(x.b.m.k+':'+x.b.m.to))return;if(RNG()>(x.u0<-.5||x.c.sat<45?.95:solo()?.75:.45))return;us.add(x.b.m.k+':'+x.b.m.to);
  const a=expandG(l.g||{}),b=expandG(x.b.m.L.g||{}),g=x.c.g.map(k=>[k,(b[k]||0)-(a[k]||0)]).sort((p,q)=>q[1]-p[1])[0];
  out.push({p:S.me,cor:x.c.id,cn:x.c.name,type:'voce',op:0,k:x.b.m.k,to:x.b.m.to,bonus:0,txt:x.b.m.t,why:g&&g[1]>.03?'è la corrente legata a '+gn(g[0])+', e così li aiuta':'è più vicino alle idee della corrente'})});return out}
const _ma=makeAmends;makeAmends=function(l){const o=_ma.apply(this,arguments);try{if(S.gov&&S.gov.pm===S.me&&S.cur&&!CO().city){const us=new Set(o.filter(a=>a.type==='voce').map(a=>a.k+':'+a.to));return richieste(l,us).concat(o)}}catch(e){console.log('209',e.message)}return o};
/* ---------- la stessa cosa sulla manovra ---------- */
function manovra(liv,cur,meas){try{if(!S.gov||S.gov.pm!==S.me||CO().city||RNG()>(solo()?.9:.6))return [];const c=vivi().slice().sort((a,b)=>(a.sat-b.sat)+RNG()*24-12)[0];if(!c)return [];
 S.P._c={...S.P[S.me],pos:c.pos};try{const L=MAN206.proposte('_c',liv,cur,meas,0).filter(x=>{const g=MAN206.gru(x.ch);return c.g.some(k=>(g[k]||0)>.1)});const x=L[Math.floor(RNG()*Math.min(3,L.length))];if(!x)return [];
  const a=MAN206.veste('_c',x,liv,0);return [{...a,p:S.me,cor:c.id,cn:c.name,bonus:0,op:0,con:[]}]}finally{delete S.P._c}}catch(e){console.log('209m',e.message);return []}}
/* ---------- che cosa succede dopo ---------- */
function esito(ams,acc){let reb=0;ams.forEach((a,i)=>{if(!a.cor)return;const c=(S.cur||[]).find(z=>z.id===a.cor),v=acc?acc[i]:a.acc;if(!c)return;const no=!(v===true||v==='odg');
  c.sat=clamp(c.sat+(v===true?4:v==='odg'?.5:c.sat<40?-4:-2.5),0,100);S.unity=clamp(S.unity+(v===true?1:no?-1:0),0,100);reb+=v===true?-PESO*c.w*.6:no?PESO*c.w*2:0;c.u={d:v===true?4:no?-3:1,l:v===true?'il vostro emendamento accolto':no?'il vostro emendamento respinto':'una promessa scritta',t:S.t}});return reb}
/* dire sì all'opposizione ha un prezzo: il merito è anche suo, e nel tuo partito qualcuno mugugna */
const PREZZO=.7;
function merito(L,g){if(!L.length)return;const P=new Set();L.forEach(a=>[a.p,...(a.con||[]).slice(0,1)].forEach(p=>P.add(p)));P.forEach(p=>{const k=GROUPS.slice().sort((x,y)=>gAff(p,y.id)-gAff(p,x.id))[0];if(k)gm(p,k.id,.015);ch(p,.04)});S.unity=clamp(S.unity-PREZZO*L.length,0,100)}
const chipOp=a=>a.op?`<span class="chip dn" style="white-space:normal">merito anche a ${esc(pn(a.p))}, meno unità nel tuo partito</span>`:'';
const _pm=pipeClose;pipeClose=function(it){const L=it.ams.filter((a,i)=>a.op&&!a.cor&&it.acc[i]===true),r=_pm.apply(this,arguments);try{merito(L)}catch(e){console.log('209p',e.message)}return r};
{const _bf=budgetFinal;budgetFinal=function(){const m=S.modal,L=m&&m.dem?m.dem.filter(a=>a.op&&!a.cor&&a.acc===true):[],b0=S.budgetT,r=_bf.apply(this,arguments);try{if(S.budgetT===S.t&&b0!==S.t)merito(L)}catch(e){console.log('209b',e.message)}return r}}
const _pc=pipeClose;pipeClose=function(it){const a0={...it.acc},r=_pc.apply(this,arguments);try{if(it.ams.some(a=>a.cor)){const x=esito(it.ams,a0);it.r209=x;if(it.l)it.l.r209=x}}catch(e){console.log('209c',e.message)}return r};
/* i voti contrari tra i tuoi, su quel testo */
let ora=0;const _mr=window.mpReb;window.mpReb=()=>(_mr?_mr():0)+ora;
const _vl=voteLaw;voteLaw=function(l){const p=ora;ora=l&&l.r209||0;try{return _vl.apply(this,arguments)}finally{ora=p}};
const chip=a=>{const c=(S.cur||[]).find(z=>z.id===a.cor);if(!c)return '';const n=Math.round((S.seats[S.me]||0)*PESO*c.w*2.6);return `<span class="chip up" style="white-space:normal">${n>0?(n===1?'un voto contrario in meno tra i tuoi':'circa '+n+' voti contrari in meno tra i tuoi'):'umore migliore nel partito'}</span>`};
window.COR209={chipOp,merito,richieste,manovra,esito,chip,voglia,solo};
GUIDE131.push(()=>[['Le correnti in commissione','Anche dentro il tuo partito c’è chi vuole cambiare le tue leggi e la tua manovra. La corrente chiede quello che serve alla sua gente. Se accogli, è più contenta e vota compatta. Se respingi, l’umore scende e in aula qualcuno dei tuoi vota contro. Dove governi da solo le correnti si fanno sentire di più. Attento anche a dire sempre sì all’opposizione: porta voti, ma il merito va in parte a lei e l’unità del tuo partito scende un po’ a ogni sì.']]);
})();
