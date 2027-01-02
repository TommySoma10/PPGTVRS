/* v143: imparare giocando. Due righe la prima volta che incontri una novità, e la Guida a elenco */
(function(){
if(typeof S==='undefined')return;
const E_=s=>esc(String(s));
/* ---------- che cosa hai già visto: vale per tutte le partite su questo dispositivo ---------- */
let V=null;const load=()=>{if(V)return V;V={};try{V=JSON.parse(localStorage.getItem('pp_visti')||'{}')||{}}catch(e){}return V};
const keep=()=>{try{localStorage.setItem('pp_visti',JSON.stringify(V))}catch(e){}};
const seen=k=>!!load()[k],mark=k=>{if(!load()[k]){V[k]=1;keep()}};
const live=()=>!!(S&&S.P&&S.tut&&!S.preview&&!S.hot);

/* ---------- finestre ---------- */
const TM={
 piano126:'Gli altri leader preparano mosse contro di te. Prima rispondi, più è facile fermarle.',
 att144:'Il rimedio concreto costa un’azione ma limita i danni. Le percentuali sono quelle vere.',
 sf144:'Contano i seggi: se un alleato in bilico ti lascia, il governo può cadere.',
 colpo126:'Il piano è arrivato in fondo: non lo fermi più, ma scegli quanto ti costa.',
 voce127:'Smentire una cosa vera funziona subito. Se poi escono le prove, paghi il doppio.',
 att127:'Con i documenti rischi poco. Con una bugia fai più male, finché non ti scoprono.',
 exp127:'Ogni scandalo pesa più del precedente. Scusarsi costa subito, negare forse dopo.',
 scena129:'Nelle ultime tre settimane succede sempre qualcosa. Le probabilità scritte sono vere.',
 arc123:'Questa vicenda ha più puntate: quello che scegli ora torna tra qualche settimana.',
 pers124:'Le persone del partito ricordano come le tratti. Chi si sente tradito può tramare.',
 ult122:'Se prometti risultati e non arrivano si va al congresso. Però prendi tempo.',
 resa122:'Il partito ti chiede conto del voto. Perdere la guida non chiude la partita.',
 dopo125:'La partita continua: riprenditi il partito, passa il testimone o fondane uno nuovo.',
 sfida:'Contano il tuo carisma, l’unità del partito e la forza di chi ti sfida.',
 cong130:'Se vinci ti rafforzi e chi ti sfida si ferma. Se perdi, il partito cambia guida.',
 conto:'Il partito vuole un impegno per il voto. Puntare in alto unisce, ma va mantenuto.',
 mozione:'Il governo cade solo con la maggioranza dei seggi. Conta prima gli alleati scontenti.',
 crisis:'Un alleato minaccia di uscire. Senza i suoi seggi il governo può cadere.',
 manovra:'La legge di bilancio si fa una volta l’anno. Se non passa, il governo rischia.',
 debate:'Scegli il tono che somiglia al tuo leader: è quello che rende di più.',
 inchiesta:'Difendere, prendere le distanze o attaccare: cambiano voti e credibilità.',
 council:'A Bruxelles si decide insieme. Un favore oggi può servirti domani.',
 refcamp:'Vince chi sposta gli indecisi. Se si perde, paga chi ha voluto il referendum.'};
/* ---------- schede di gioco ---------- */
const TT={
 aula:'Qui i testi si votano. Guarda quanti seggi hai e quanti ne servono.',
 cos:'Le regole dello Stato chiedono più voti di una legge, a volte anche un referendum.',
 eco:'Imposte e spesa cambiano crescita, lavoro e prezzi, ma con qualche mese di ritardo.',
 bil:'Decidi quanto spendere e per cosa. Ogni gruppo di elettori guarda la sua voce.',
 tes:'Lo Stato si finanzia vendendo titoli. Se i mercati si fidano poco, gli interessi salgono.',
 mon:'Cambio, tassi e riserve. Con l’euro quasi tutto lo decide la Banca centrale europea.',
 par:'Unità, persone e chi vuole il tuo posto. Un partito diviso perde voti.',
 rap:'Tocca un partito per vedere che cosa vuole. Chi è amico oggi è alleato domani.',
 dec:'Decisioni che firmi da solo, senza voto in aula. Un po’ per trimestre: scegli quelle che servono adesso.',
 min:'Chi è capace fa funzionare le leggi del suo settore. Chi sbaglia si può sostituire.',
 med:'I giornali amici ti aiutano, gli altri no. Qui trovi anche le voci su di te.',
 est:'Gli altri Stati ricordano le tue scelte: pesano su commercio, mercati e sicurezza.',
 ele:'Sondaggi, elettori e mappa. Guarda dove perdi: lì conviene lavorare.'};
/* ---------- schede della campagna ---------- */
const TC={
 son:'Conta la tendenza più del numero: ogni sondaggio ha un margine di errore.',
 ter:'Le regioni in bilico valgono di più: lì pochi voti spostano un seggio.',
 pro:'Le promesse portano voti subito. Se governi, dovrai mantenerle.',
 med:'Interviste e pubblicità arrivano a gruppi diversi. Scegli chi oggi ti manca.',
 sq:'Ogni persona dello staff migliora un tipo di azione: scegli quella che usi di più.',
 fon:'I soldi pagano spot e sondaggi. I grandi donatori danno molto, ma se ne parla.',
 avv:'Che cosa hanno fatto gli altri e che cosa preparano. Rispondere presto costa meno.'};
const line=x=>`<p class="tip131" role="note">${E_(x)}</p>`;
let shown=null; /* scheda con la nota aperta: si dà per letta quando la lasci */
const cur=()=>!live()?null:S.screen==='campaign'?'c:'+CM().tab:(S.screen==='gov'||S.screen==='ai')?'t:'+S.tab:null;
const txt=k=>k?(k[0]==='c'?TC:TT)[k.slice(2)]:null;
function under(h,k){const x=txt(k);if(!x||seen(k))return h;const c=line(x);
 /* sotto l'ultima barra di schede */
 const a=h.lastIndexOf('class="subtabs"'),b=h.indexOf('role="tablist"'),i=a>=0?a:b;if(i<0)return h;const j=h.indexOf('</div>',i);if(j<0)return h;shown=k;return h.slice(0,j+6)+c+h.slice(j+6)}
['renderGov','renderAI','renderCampaign'].forEach(n=>{const f=window[n]||(typeof globalThis!=='undefined'?globalThis[n]:null);if(!f)return;const g=function(){const h=f.apply(this,arguments);if(typeof h!=='string'||S.modal&&S.modal.kind)return h;try{return under(h,cur())}catch(e){console.log('131',n,e.message);return h}};
 if(n==='renderGov')renderGov=g;else if(n==='renderAI')renderAI=g;else renderCampaign=g});
const _rm=renderModal;renderModal=function(){const h=_rm.apply(this,arguments),m=S&&S.modal;if(!m||!live()||typeof h!=='string'||!TM[m.kind]||seen('m:'+m.kind)||m.res!=null)return h;const i=h.indexOf('</h2>');return i<0?h:h.slice(0,i+5)+line(TM[m.kind])+h.slice(i+5)};
const _a=act;act=function(a,v){
 if(a==='rivedi131'){V={};keep();if(S&&!S.tut)S.tut={};if(S)S.modal=null;render();return}
 if(a==='g131'){S.ui.g131=S.ui.g131===v?'':v;return}
 const m=S&&S.modal,k=m&&TM[m.kind]&&live()&&m.res==null?'m:'+m.kind:null,t=shown;const r=_a.apply(this,arguments);
 if(k&&(!S||S.modal!==m||m.res!=null))mark(k);if(t&&cur()!==t){mark(t);shown=null}return r};

/* ---------- la Guida a elenco ---------- */
const G=[['Per cominciare',/^(Come si vince|Leggere le schermate|Settimane e capitale|Quanto si può crescere|Che cosa cambia con la difficoltà|Salvataggi|Scenari e traguardi)/],
 ['Governare',/^(Governo|Parlamento$|La seconda camera|Cambiare la Costituzione|Popolo e Cantoni|Leggi già in vigore|Bilancio|Emendamenti|Trattative di governo|Consenso|Il partito ti giudica)/],
 ['Stare all’opposizione',/^(All’opposizione|Le vicende dell’opposizione)/],
 ['Il partito e le persone',/^(Le persone|Chi vuole il tuo posto|Perdere il partito|Leader|Com’è fatto il partito|Parlamentari)/],
 ['Campagna ed elezioni',/^(Campagna|Una campagna|I piani degli altri|Informazione e notizie|Elezioni intermedie|Media)/],
 ['Il Paese e il mondo',/./]];
/* voci aggiunte dai moduli successivi: ognuno mette qui una funzione che restituisce [titolo, testo] */
window.GUIDE131=[];let NEW=new Set();
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);try{const o=h.indexOf('<div><b>All’opposizione</b>'),at=o>=0?o:h.indexOf('<div><b>Le persone intorno a te</b>');if(at>=0){let n='';NEW=new Set();GUIDE131.forEach(f=>f().forEach(([t,x])=>{NEW.add(t);n+=`<div><b>${t}</b><p class="note">${x}</p></div>`}));h=h.slice(0,at)+n+h.slice(at)}
 const RX=/<div><b>([\s\S]*?)<\/b><p class="note"[^>]*>([\s\S]*?)<\/p><\/div>/g,L=[...h.matchAll(RX)];if(L.length<8)return h;
 const a=L[0].index,z=L[L.length-1].index+L[L.length-1][0].length,B=G.map(g=>[]);L.forEach(m=>B[G.findIndex(g=>g[1].test(m[1].replace(/<[^>]*>/g,'')))].push(m));
 B.forEach((x,i)=>B[i]=x.filter(m=>!NEW.has(m[1])).concat(x.filter(m=>NEW.has(m[1]))));
 const body='<div>'+G.map((g,i)=>B[i].length?`<h3 class="g131">${g[0]}</h3>`+B[i].map(m=>`<details class="fd128"><summary><span><b>${m[1]}</b></span></summary><div class="fb"><p class="note">${m[2]}</p></div></details>`).join(''):'').join('')+'</div>';
 return h.slice(0,a)+body+h.slice(z).replace('<button class="btn pri" data-a="mclose"','<button class="btn" data-a="rivedi131" style="width:100%;margin-bottom:8px">Rivedi le spiegazioni della prima volta</button><button class="btn pri" data-a="mclose"')}catch(e){console.log('131g',e.message);return h}};
if(typeof document!=='undefined'&&document.createElement&&document.head){const st=document.createElement('style');st.id='tip131';st.textContent=`
.tip131{margin:0 0 12px;padding:9px 12px;border-radius:12px;background:color-mix(in srgb,var(--accent) 10%,transparent);border-left:3px solid var(--accent);font-size:14px;line-height:1.4;color:var(--ink)}
.box .tip131{margin:10px 0 6px}
.g131{margin:18px 0 2px}.g131:first-child{margin-top:0}`;document.head.appendChild(st)}
window.TIP131={TM,TT,TC,seen,mark,reset:()=>{V={};keep()}};
})();
