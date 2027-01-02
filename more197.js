/* ===== v181: le coalizioni guidate da altri possono rompersi =====
   Misurato con bots/alleato.js: con un altro partito a palazzo il governo arrivava sempre in fondo (304 partite, cadute 0-3%). */
(function(){
/* quante volte, in un trimestre qualunque, un governo di coalizione rischia: Italia, Belgio e Finlandia del dopoguerra ne cambiavano uno ogni uno o due anni */
const BASE=()=>{const c=CID(),y=2026+S.t/4;return c==='IT'?(y<1994?.075:.04):c==='FI'?(y<1983?.06:.012):c==='BE'?.035:c==='DK'?(y<1995?.035:.02):c==='NL'?.028:c==='JP'?.02:c==='PT'||c==='GR'?.025:c==='NO'?.022:.014};
const altri=()=>S.gov.cab.filter(p=>p!==S.me&&p!==S.gov.pm&&S.P[p]&&!S.P[p].np&&S.gov.psat[p]!=null);
function rischio(){
 if(!S||!S.gov||S.over||S.preview||S.form||S.screen!=='gov'&&S.screen!=='ai'||CO().city||CID()==='CH')return null;
 const g=S.gov;if(g.pm===S.me||g.pm==='TEC'||!S.P[g.pm]||S.const&&S.const.head==='pres'||S.regime&&S.regime!=='dem')return null;
 const A=altri();if(!A.length||S.elecT-S.t<3)return null;const q=A.slice().sort((a,b)=>g.psat[a]-g.psat[b])[0];
 const n=A.length+(g.cab.includes(S.me)?1:0);
 return {q,p:clamp(2*BASE()*clamp((68-g.psat[q])/14,.3,2.6)*clamp(1+(46-approval())/22,.5,2)*(1+.2*(n-1)),0,.3)}}
window.CRISI197={rischio,BASE};
const nome=p=>S.P[p].name;
/* senza più i seggi il governo cade, tranne dove i governi di minoranza sono la normalità */
let forte=0;const _cf=confidence;confidence=function(f,cab,sup){const r=_cf.apply(this,arguments);if(!forte||r.pres||!r.pass||['DK','NO','ES','PT','SE','CA'].includes(CID()))return r;return [f,...(cab||[]),...(sup||[])].reduce((a,p)=>a+(S.seats[p]||0),0)>=majority()?r:{...r,pass:false}};
/* con la sfiducia costruttiva nasce subito un altro governo: chi ha appena staccato la spina non ci si ritrova dentro senza averlo chiesto */
let fuori=null;const _ai=aiCoalition;aiCoalition=function(f,ex){if(fuori)return _ai.call(this,f,[...(ex||[]),fuori]);const r=_ai.apply(this,arguments);return r};
const cercaVera=()=>!forte&&S&&S.cr197f===S.t&&S.form&&!S.gov;
const _ai2=aiCoalition;aiCoalition=function(f,ex){if(!cercaVera())return _ai2.apply(this,arguments);forte++;let r;try{r=_ai2.apply(this,arguments)}finally{forte--}if(r)return r;
 /* dopo una crisi si cerca prima una maggioranza vera; un governo di minoranza nasce solo se non la trova nessuno di quelli che vengono dopo */
 const F=S.form;forte++;try{if(F.order.slice(F.i+1).some(x=>x===S.me||S.P[x]&&_ai2.call(this,x,ex)))return null}finally{forte--}return _ai2.apply(this,arguments)};
const _ar=aiCrisisResolve;aiCrisisResolve=function(){S.cr197f=S.t;return _ar.apply(this,arguments)};
const via=p=>{forte++;if(p===S.me)fuori=p;try{partnerLeaves(p)}finally{forte--;fuori=null}};
const rompe=q=>{const x=S.gov.pm;ch(x,-.08);via(q)};
const MOT=['Ha chiesto una verifica e nessuno gliel’ha data.','Al vertice si è alzato prima del caffè.','I suoi sottosegretari hanno già svuotato i cassetti.','Dice che il programma firmato insieme è rimasto in un cassetto.'];
GEV.push({id:'crisi197',cat:'pol',cond:()=>false,t:'La coalizione scricchiola',
 tx:()=>{const c=S.cr197;return !c||!S.P[c.q]?'Un alleato minaccia di andarsene.':nome(c.q)+' minaccia di uscire dal governo. '+c.m+' Il capo del governo ti chiama: da che parte stai?'},
 ch:[['Fai da mediatore (costa 1 punto di capitale politico)',()=>{const c=S.cr197;if(!c||!S.gov||!S.gov.cab.includes(c.q))return 'La crisi è già rientrata.';if(S.cap>=1)S.cap--;else return prova(c,.3,'Hai provato a mediare senza avere niente da offrire. ');return prova(c,.62,'')}],
  ['Stai con il capo del governo',()=>{const c=S.cr197;if(!c||!S.gov||!S.gov.cab.includes(c.q))return 'La crisi è già rientrata.';S.rel[S.gov.pm]=clamp((S.rel[S.gov.pm]||0)+9,-60,60);S.rel[c.q]=clamp((S.rel[c.q]||0)-10,-60,60);if(S.gov.psat[S.me]!=null)S.gov.psat[S.me]=clamp(S.gov.psat[S.me]+5,0,100);return prova(c,.36,'Il capo del governo se ne ricorderà. ')}],
  ['Stacca la spina anche tu',()=>{const c=S.cr197,ap=approval();if(!S.gov||!S.gov.cab.includes(S.me))return 'Il governo non c’è già più.';S.rel[S.gov.pm]=clamp((S.rel[S.gov.pm]||0)-14,-60,60);ch(S.me,ap<40?.12:-.18);via(S.me);return ap<40?'Il governo piaceva a pochi: gli elettori capiscono la scelta.':'Il governo piaceva ancora: molti si chiedono perché l’hai fatto.'}]]});
function prova(c,p,pre){const s=S.gov.psat[c.q]||30;if(RNG()<clamp(p+(s-35)/160+(S.rel[c.q]||0)/250,.1,.9)){S.gov.psat[c.q]=clamp(s+18,0,100);return pre+'Dopo una notte di riunioni '+nome(c.q)+' resta. Per ora.'}
 const n=nome(c.q);rompe(c.q);return pre+n+' se ne va lo stesso.'}
const _eq=endQuarter;endQuarter=function(){const t=S&&S.t,g=S&&S.gov&&S.gov.pm;const r=_eq.apply(this,arguments);
 try{if(S&&S.t!==t&&S.gov&&S.gov.pm===g){const c=rischio();if(c&&!(S.cr197&&S.t-S.cr197.t<3)&&!(S.modal&&S.modal.after)&&RNG()<c.p){S.cr197={q:c.q,t:S.t,m:MOT[Math.floor(RNG()*MOT.length)]};
   if(S.gov.cab.includes(S.me)){if(S.modal)S.queue.push({kind:'evq',id:'crisi197',ek:'x'});else openEvent(evById('crisi197'),'x')}
   else if(!S.modal)rompe(c.q);else S.gov.psat[c.q]=clamp(S.gov.psat[c.q]-15,0,100)}}}catch(e){console.log('197',e.message)}return r};
/* chi riceve i partiti quando cade un governo: il Quirinale c'è solo in Italia */
const CHI=()=>{const c=CID(),y=2026+S.t/4;if(S.const&&S.const.head==='pres')return['Capo dello Stato','Il Capo dello Stato'];
 return {FR:['Eliseo','Il Presidente della Repubblica'],DE:[y<1994?'Villa Hammerschmidt':'Bellevue','Il Presidente federale'],AT:['Hofburg','Il Presidente federale'],PT:['Belém','Il Presidente della Repubblica'],GR:['Presidenza','Il Presidente della Repubblica'],CZ:['Castello di Praga','Il Presidente della Repubblica'],PL:['Palazzo presidenziale','Il Presidente della Repubblica'],BR:['Palazzo del Planalto','Il Presidente'],KR:['Casa Blu','Il Presidente'],AR:['Casa Rosada','Il Presidente'],AU:['Yarralumla','Il Governatore generale'],NZ:['Government House','Il Governatore generale'],AL:['Palazzo delle Brigate','Il Presidente della Repubblica'],SM:['Palazzo Pubblico','I Capitani Reggenti'],LU:['Palazzo granducale','Il Granduca'],IS:['Bessastaðir','Il Presidente della Repubblica'],AD:['Casa de la Vall','Il Presidente del Consiglio Generale'],MT:['Palazzo Sant’Antonio','Il Presidente della Repubblica'],RO:['Palazzo Cotroceni','Il Presidente della Repubblica'],
  FI:y<2000?['Palazzo presidenziale','Il Presidente della Repubblica']:['Parlamento','Il Presidente del Parlamento'],SE:y<1975?['Palazzo reale','Il Re']:['Parlamento','Il Presidente del Parlamento'],NL:y<2012?['Palazzo reale','La Regina']:['Camera','Il Presidente della Camera'],
  BE:y<1950.6?['Palazzo reale','Il Reggente']:['Palazzo reale','Il Re'],DK:y>1972&&y<2024?['Palazzo reale','La Regina']:['Palazzo reale','Il Re'],NO:['Palazzo reale','Il Re'],ES:['Zarzuela','Il Re'],UK:y>1952.1&&y<2022.7?['Buckingham Palace','La Regina']:['Buckingham Palace','Il Re'],CA:['Rideau Hall','Il Governatore generale'],IE:['Dáil','Il Presidente della Camera'],JP:['Dieta','Il Presidente della Camera']}[c]||['Capo dello Stato','Il Capo dello Stato']};
const giusto=h=>{if(CID()==='IT')return h;const [k,n]=CHI(),fem=n.startsWith('La '),b=n.replace(/^(Il|La) /,'');const a=fem?'alla '+b:'al '+b;
 return String(h).replace(/Quirinale/g,k).replace(/Salita al Colle/g,'Consultazioni').replace(/Il Presidente della Repubblica(?= riceve)/g,'\u0001').replace(/\b(la|una) scelta del Colle\b/g,'$1 scelta').replace(/scioglie le Camere/g,'scioglie il Parlamento').replace(/le Camere/g,'il Parlamento').replace(/Lasci fare al Presidente/g,'Lasci fare '+a).replace(/dal Colle|del Colle/g,fem?'dalla '+b:'dal '+b).replace(/\b[Ii]l (Colle|Presidente)\b(?! (del|della|federale))/g,m=>m[0]==='I'?n:n[0].toLowerCase()+n.slice(1)).replace(/\u0001/g,n)};
window.DOVE197=giusto;
if(typeof GUIDE131!=='undefined')GUIDE131.push(()=>[['Le crisi degli altri','Anche un governo guidato da un altro partito può rompersi. Il rischio cresce se un alleato è scontento, se il governo piace poco e se i partiti in maggioranza sono tanti; in Paesi come l’Italia, il Belgio e la Finlandia di una volta capita più spesso. Se sei nel governo puoi mediare (1 punto di capitale), schierarti con chi lo guida o uscire anche tu. Se il governo cade si aprono le consultazioni e può toccare a te.']]);
})();
