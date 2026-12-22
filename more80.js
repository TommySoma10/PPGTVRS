/* ===== numero di versione, mostrato nella schermata iniziale ===== */
window.GAME_VERSION='133';
(function(){
const _rs=renderSetup;
renderSetup=function(){const h=_rs.apply(this,arguments);return h.replace('</h1>','</h1><div class="mono muted" id="gamever" style="font-size:.8rem;margin-top:4px">Versione '+window.GAME_VERSION+'</div>')};
})();
