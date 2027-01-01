/* ===== v177: la difficoltà si sente anche a Palazzo =====
   Arcade e Facile aiutavano in campagna e nelle trattative, ma una volta al governo gradimento, voti in aula e punti di capitale erano quelli di Normale.
   su = dove tende il gradimento, st = quanto pesa la stanchezza, ri = quanto in fretta si recupera, neg = quanto pesano gli errori, al = quanto pesano gli sgarbi agli alleati (sotto 1 il governo non cadeva mai), cap = punti in più ogni trimestre,
   sup = quanto sono ben disposti in aula gli altri partiti verso le tue leggi, man = lo stesso per la legge di bilancio, bis = si può ripresentare la manovra bocciata */
(function(){
const L=window.LV194={arc:{su:21,st:.18,ri:.17,neg:.3,al:.7,cap:2,sup:3.2,man:6.5,bis:1},easy:{su:7,st:.65,ri:.08,neg:.7,al:1,cap:0,sup:.7,man:1.8,bis:1}};
const lv=()=>S&&L[S.diff]&&S.gov&&S.gov.pm===S.me&&S.P&&S.P[S.me]?L[S.diff]:null;
/* gli aiuti rendono più facile governare, non vincere: S.li194 tiene, gruppo per gruppo, quanta soddisfazione viene dagli aiuti, e il voto non la conta */
const li=()=>S.li194||(S.li194={}),NV=(fat,s)=>.06*(47-fat-s);
window.VOTO194=g=>S.sat[g]-(S.li194&&S.li194[g]||0);
window.TAGLIA194=x=>{if(S.li194)for(const g in S.li194)S.li194[g]*=x};
/* il conto del gradimento di ogni trimestre: verso dove si muove un gruppo e quanto in fretta */
window.VERSO194=(fat,s,g)=>{const k=lv(),L0=S.li194&&S.li194[g]||0;let v=NV(fat,s);if(k){const d=47+k.su-fat*k.st-s;v=(d>0?k.ri:.06)*d}if(k||L0)li()[g]=clamp(L0+v-NV(fat,s-L0),-100,100);return v};
/* un colpo attutito: la differenza resta fuori dal voto */
const attutito=(f,a,k,pieno)=>{const s0={...S.sat};f.apply(null,a);const s1={...S.sat};Object.keys(pieno).forEach(g=>{if(s0[g]==null)return;const L0=li()[g]||0,v0=s0[g]-L0;li()[g]=s1[g]-clamp(v0+pieno[g],0,100)})};
const _g=satG;satG=function(o){const k=lv();if(!k||!o||!Object.values(o).some(v=>v<0))return _g.apply(this,arguments);const q={};Object.entries(o).forEach(([a,v])=>q[a]=v<0?v*k.neg:v);attutito(_g,[q],k,expandG(o))};
const _a=satAll;satAll=function(d){const k=lv();if(!k||!(d<0))return _a.apply(this,arguments);const q={};GROUPS.forEach(g=>q[g.id]=d);attutito(_a,[d*k.neg],k,q)};
const _p=partnersSat;partnersSat=function(d){const k=lv();return _p.call(this,k&&d<0?d*k.al:d)};
const _o=OPT;OPT=function(c){const v=_o.apply(this,arguments),k=c==='cap'&&lv();return k&&S.screen!=='setup'?v+k.cap:v};
const _s=support;support=function(p,l,pr){const s=_s.apply(this,arguments),k=lv();return !k||p===S.me||typeof s!=='number'||!l||pr!=null&&pr!==S.me?s:s+(l.id==='_budget'?k.man:k.sup)};
/* la manovra bocciata si può correggere e ripresentare, con un altro punto di capitale */
const _b=submitBudget;submitBudget=function(){const r=_b.apply(this,arguments),k=lv();if(k&&k.bis&&S.budgetTry===S.t&&S.budgetT!==S.t)S.budgetTry=-999;return r};
GUIDE131.push(()=>[['Governare in Arcade e in Facile','La difficoltà vale anche dopo le elezioni. In Arcade, se guidi il governo, hai due punti di capitale politico in più ogni trimestre, gli errori pesano meno di un terzo, il gradimento risale in fretta e tende verso l’alto, gli altri partiti votano più volentieri le tue leggi. Questi aiuti servono a governare, non a vincere: alle urne il voto si conta con le regole di sempre. In Facile gli stessi aiuti ci sono, più leggeri e senza i punti in più. In tutti e due, se il Parlamento boccia la legge di bilancio puoi correggerla e ripresentarla nello stesso trimestre. In Normale e Difficile non cambia nulla.']]);
})();
