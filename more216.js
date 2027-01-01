/* ===== v187: Arcade perdona di più =====
   Solo in Arcade. Chi gioca con attenzione vinceva già 22 volte su 24; chi sceglie a istinto molto meno, soprattutto con un partito piccolo o da secondo.
   In campagna, a fine settimana, i volontari recuperano una parte del ritardo rispetto a un buon passo. Chi va già forte non riceve niente. Facile, Normale e Difficile non passano mai di qui. */
(function(){
const V=window.VOL216={fr:.45,mx:.016,big:.088,k:.75,min:.016};
const share=()=>computeShares().nat[S.me]||0;
const passo=b=>clamp(b*V.k,V.min,V.big);
function volontari(c,sett){
 if(!S||S.diff!=='arc'||S.screen!=='campaign'||!S.camp||S.camp!==c||S.camp.rec216===sett)return;c.rec216=sett;
 const b=c.start!=null?c.start:share(),s=share(),att=b+passo(b)*Math.min(1,sett/(c.N||8)),man=att-s;if(man<.002)return;
 const d=Math.min(V.mx,man*V.fr),v=d/Math.max(.02,s*(1-s));GROUPS.forEach(g=>gm(S.me,g.id,v));
 c.vol216=(c.vol216||0)+1;if(c.vol216===1||c.vol216===4)logm('I volontari bussano a più porte: una parte del ritardo è recuperata.')}
const _ew=endWeek;endWeek=function(){const c=S&&S.camp,w=c?c.week:0;if(c&&c.start==null)c.start=share();const r=_ew.apply(this,arguments);try{volontari(c,w)}catch(e){console.log('216',e.message)}return r};
/* un alleato che vuole uscire avvisa una volta: se entro due anni lo scontenti ancora, se ne va davvero */
const _pl=partnerLeaves;partnerLeaves=function(p){
 if(S&&S.diff==='arc'&&S.gov&&S.gov.pm===S.me&&p!==S.me&&S.P[p]&&S.gov.psat&&S.gov.psat[p]!=null){const A=S.avv216||(S.avv216={});
  if(A[p]==null||S.t-A[p]>=8){A[p]=S.t;S.gov.psat[p]=Math.max(48,S.gov.psat[p]);const n=S.P[p].name;logm(n+' minaccia di lasciare il governo, poi resta: è l’ultimo avviso.');
   const m={kind:'msg',kick:'Maggioranza',t:'L’ultimo avviso',tx:n+' aveva la lettera di dimissioni già scritta. '+S.P[p].leader+' la rimette in tasca: «La prossima volta la spedisco». Dai qualcosa anche a loro: una legge che vogliono, un emendamento, un ministero.'};
   if(S.modal)(S.queue=S.queue||[]).push(m);else openModal(m);return}}
 return _pl.apply(this,arguments)};
window.ARC216=volontari;
GUIDE131.push(()=>[['Se vuoi solo giocare: Arcade','In Arcade si può scegliere anche a istinto. In campagna, se resti indietro rispetto a un buon passo, a fine settimana i volontari recuperano una parte del ritardo. Al governo hai due punti di capitale in più ogni trimestre, gli errori pesano meno di un terzo, gli alleati hanno più pazienza e prima di andarsene avvisano una volta, gli altri partiti votano più volentieri le tue leggi e la manovra. Si può ancora perdere: se fai arrabbiare tutti, il governo cade lo stesso. Facile, Normale e Difficile non hanno questi aiuti.']]);
})();
