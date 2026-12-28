/* ===== v177: la difficoltà si sente anche a Palazzo =====
   Arcade e Facile aiutavano in campagna e nelle trattative, ma una volta al governo gradimento, voti in aula e punti di capitale erano quelli di Normale.
   su = dove tende il gradimento, st = quanto pesa la stanchezza, ri = quanto in fretta si recupera, neg = quanto pesano gli errori, cap = punti in più ogni trimestre,
   sup = quanto sono ben disposti in aula gli altri partiti verso le tue leggi, man = lo stesso per la legge di bilancio, bis = si può ripresentare la manovra bocciata, pre = voti guadagnati ogni trimestre per dieci punti di gradimento sopra 45 */
(function(){
const L=window.LV194={arc:{su:16,st:.3,ri:.13,neg:.45,cap:1,sup:2,man:4.6,bis:1,pre:.016},easy:{su:7,st:.65,ri:.08,neg:.7,cap:0,sup:.7,man:1.8,bis:1,pre:.007}};
const lv=()=>S&&L[S.diff]&&S.gov&&S.gov.pm===S.me&&S.P&&S.P[S.me]?L[S.diff]:null;
/* la chiama il conto del gradimento di ogni trimestre: verso dove si muove un gruppo e quanto in fretta */
window.VERSO194=(fat,s)=>{const k=lv();if(!k)return .06*(47-fat-s);const d=47+k.su-fat*k.st-s;return (d>0?k.ri:.06)*d};
const _g=satG;satG=function(o){const k=lv();if(!k||!o)return _g.apply(this,arguments);const q={};Object.entries(o).forEach(([a,v])=>q[a]=v<0?v*k.neg:v);return _g.call(this,q)};
const _a=satAll;satAll=function(d){const k=lv();return _a.call(this,k&&d<0?d*k.neg:d)};
const _p=partnersSat;partnersSat=function(d){const k=lv();return _p.call(this,k&&d<0?d*k.neg:d)};
const _o=OPT;OPT=function(c){const v=_o.apply(this,arguments),k=c==='cap'&&lv();return k&&S.screen!=='setup'?v+k.cap:v};
const _s=support;support=function(p,l,pr){const s=_s.apply(this,arguments),k=lv();return !k||p===S.me||typeof s!=='number'||!l||pr!=null&&pr!==S.me?s:s+(l.id==='_budget'?k.man:k.sup)};
/* la manovra bocciata si può correggere e ripresentare, con un altro punto di capitale */
const _b=submitBudget;submitBudget=function(){const r=_b.apply(this,arguments),k=lv();if(k&&k.bis&&S.budgetTry===S.t&&S.budgetT!==S.t)S.budgetTry=-999;return r};
/* chi governa bene raccoglie: il gradimento sopra 45 diventa voti un po' alla volta */
const _e=endQuarter;endQuarter=function(){const k=lv();if(k&&S.screen==='gov'){const a=approval();if(a>45)S.P[S.me].base=clamp((S.P[S.me].base||0)+k.pre*Math.min(2,(a-45)/10),-12,12)}return _e.apply(this,arguments)};
GUIDE131.push(()=>[['Governare in Arcade e in Facile','La difficoltà vale anche dopo le elezioni. In Arcade, se guidi il governo, hai un punto di capitale politico in più ogni trimestre, gli errori pesano meno della metà, il gradimento risale in fretta e tende verso l’alto, gli altri partiti votano più volentieri le tue leggi e chi governa con più di 45 di gradimento guadagna voti ogni trimestre. In Facile gli stessi aiuti ci sono, a metà forza e senza il punto in più. In tutti e due, se il Parlamento boccia la legge di bilancio puoi correggerla e ripresentarla nello stesso trimestre. In Normale e Difficile non cambia nulla.']]);
})();
