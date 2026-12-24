/* ===== v163: le promesse pesano per il potere che hai avuto davvero ===== */
(function(){
/* per ogni trimestre della legislatura: da capo del governo vale 1, da alleato .4, all'opposizione 0 */
const _eq=endQuarter;endQuarter=function(){try{const p=S.prog;if(p&&!p.done&&S.t>=p.t){p.q=(p.q||0)+1;p.pot=(p.pot||0)+(S.gov?S.gov.pm===S.me?1:S.gov.cab.includes(S.me)?.4:0:0)}}catch(e){}return _eq.apply(this,arguments)};
/* una legislatura breve da capo del governo pesa meno di una intera: in un anno non si mantiene un programma */
const quota=()=>{const p=S.prog;if(!p||!p.q)return 1;return clamp(p.pot/p.q,0,1)*clamp(p.q/8,.4,1)};
window.PESO156=id=>{const p=S.prog;if(!p)return 1;if(p.broken&&p.broken[id])return 1;return p.q?Math.max(.1,quota()):1};
window.TESTO156=()=>{const p=S.prog;if(!p||!p.q)return '';const q=Math.max(.1,quota());return q>=.97?'':' Hai avuto solo una parte del potere necessario: le promesse non realizzate pesano per il '+Math.round(q*100)+'%. Quelle tradite con un tuo voto pesano per intero.'};
GUIDE131.push(()=>[['Promesse e impegni','Le promesse agli elettori si pagano in proporzione al potere che hai avuto: per intero se hai guidato il governo per tutta la legislatura, molto meno se eri un alleato o se sei finito all’opposizione, niente se non hai mai governato. Fanno eccezione quelle che tradisci tu, per esempio alzando le tasse dopo aver promesso il contrario. L’impegno preso con il partito all’opposizione si giudica allo stesso modo: mancarlo di poco costa poco, e se gli elettori ti premiano ma gli altri ti lasciano fuori dal governo il partito aspetta una volta.']]);
})();
