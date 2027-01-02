/* ===== v119: aspetto più vivace — colori del Paese, testata colorata, schede arrotondate ===== */
(function(){
if(typeof document==='undefined')return;
const PAL={BR:['#007a33','#012169'],KR:['#0047a0','#cd2e3a'],AR:['#2b6ea6','#b57f0c'],AU:['#012169','#e4002b'],NZ:['#00247d','#cc142b'],AL:['#c8102e','#2b2b2b'],SM:['#2a75a3','#4a5560'],LU:['#1a78a8','#d8121b'],IS:['#02529c','#dc1e35'],AD:['#10069f','#d50032'],MT:['#cf142b','#6b6f78'],RO:['#0a3a8c','#c79a10'],CZ:['#11457e','#c8161d'],NO:['#ba0c2f','#1d3f8a'],CH:['#c5161d','#8a1c3a'],IT:['#08795a','#d9482b'],DE:['#b3262a','#c98a00'],FR:['#2148b0','#d6334a'],ES:['#c0262c','#d98e04'],UK:['#1f3f94','#c8253a'],US:['#24439a','#c22f3e'],
GR:['#0b62b5','#0c8fa8'],PT:['#0a7442','#cf2f2f'],NL:['#c2471a','#1f4ea8'],PL:['#c01f4a','#7a3fb0'],AT:['#c22a35','#7a3fb0'],SE:['#0367a6','#c99400'],
BE:['#9a6a00','#c62f34'],IE:['#10804e','#e0731c'],CA:['#c31f26','#1d5f9c'],JP:['#bc1f47','#3b4a8c'],DK:['#c1193a','#1d5f9c'],FI:['#0b4ea2','#0c8fa8']};
let css=Object.entries(PAL).map(([k,[a,b]])=>`html[data-ctry="${k}"]{--pc:${a}!important;--sc:${b}!important}`).join('\n');
const L='html:root:not([data-theme="dark"])';
css+=`
html:not([data-ctry]){--pc:#5b3fd1!important;--sc:#ef5b3c!important}
.wrap:has(>.hero) .hero{background:radial-gradient(260px 200px at 92% 8%,#ffb63d,transparent 70%),radial-gradient(380px 300px at 100% 100%,#ef4f6b,transparent 70%),linear-gradient(140deg,var(--pc),color-mix(in srgb,var(--pc) 70%,#1c6fd8));border-radius:24px;box-shadow:0 12px 30px color-mix(in srgb,var(--pc) 35%,transparent)}
.wrap:has(>.hero)>.card{border-radius:16px}
${L}{--bg:#fbf6ee;--surface:#ffffff;--raised:#f7f2ea;--line:#eadfce;--ink:#1f1a2e;--muted:#635c72}
@media (prefers-color-scheme:dark){html:root:not([data-theme="light"]){--bg:#13111f;--surface:#1e1b30;--raised:#282440;--line:#37325a;--ink:#efecfa;--muted:#aaa4c4}}
html:root[data-theme="dark"]{--bg:#13111f;--surface:#1e1b30;--raised:#282440;--line:#37325a;--ink:#efecfa;--muted:#aaa4c4}
html,body{background:var(--bg)}
body{background-image:radial-gradient(900px 420px at 0% -60px,color-mix(in srgb,var(--pc) 16%,transparent),transparent 70%),radial-gradient(700px 380px at 100% 0,color-mix(in srgb,var(--sc) 14%,transparent),transparent 70%);background-repeat:no-repeat}
/* testata */
.wrap>.top{background:radial-gradient(420px 200px at 100% 0,color-mix(in srgb,var(--sc) 85%,transparent),transparent 62%),radial-gradient(360px 180px at 0 100%,rgba(255,255,255,.22),transparent 70%),linear-gradient(135deg,var(--pc),color-mix(in srgb,var(--pc) 72%,#1a1240));color:#fff;border-radius:20px;padding:12px 14px;margin:4px 0 10px;align-items:center;box-shadow:0 8px 22px color-mix(in srgb,var(--pc) 32%,transparent)}
.wrap>.top .when,.wrap>.top .muted{color:rgba(255,255,255,.88)}
.wrap>.top .brand,.wrap>.top .brand small{color:#fff}
.wrap>.top .btn,.wrap>.top .btn.mk{background:rgba(255,255,255,.17);border:1px solid rgba(255,255,255,.45);color:#fff;border-radius:999px;min-height:38px;padding:6px 12px}
.wrap>.top .btn:hover{background:rgba(255,255,255,.28)}
.strip{height:12px;border-radius:999px}
.wrap h2{color:color-mix(in srgb,var(--accent) 78%,var(--ink))}
/* riquadri */
.card{border-radius:16px;border-color:color-mix(in srgb,var(--line) 80%,transparent);box-shadow:0 3px 14px rgba(70,45,20,.08)}
.wrap:not(:has(>.hero)) .card{--cc:var(--accent)}
.wrap:not(:has(>.hero)) .grid>.card:nth-child(4n+2){--cc:var(--sc)}
.wrap:not(:has(>.hero)) .grid>.card:nth-child(4n+3){--cc:#7a4fc9}
.wrap:not(:has(>.hero)) .grid>.card:nth-child(4n+4){--cc:#1781b8}
.wrap:not(:has(>.hero)) .card{border-top:4px solid var(--cc)}
.wrap:not(:has(>.hero)) .card>h3,.wrap:not(:has(>.hero)) .card>.row>h3{color:color-mix(in srgb,var(--cc) 80%,var(--ink))}
.law,.lrow{border-radius:14px}
.lrow{box-shadow:0 2px 8px rgba(70,45,20,.06)}
.kpi{border-radius:14px;background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 13%,var(--surface)),color-mix(in srgb,var(--sc) 7%,var(--surface)));border:1px solid color-mix(in srgb,var(--accent) 18%,transparent)}
.big{color:color-mix(in srgb,var(--accent) 80%,var(--ink))}
/* pulsanti, etichette, barre */
.btn{border-radius:12px}
.btn.pri,.wrap:not(:has(>.hero)) .btn.pri{background:linear-gradient(135deg,color-mix(in srgb,var(--accent) 88%,#fff),var(--accent));border-color:transparent;box-shadow:0 4px 12px color-mix(in srgb,var(--accent) 30%,transparent)}
.chip{border-radius:999px;padding:2px 9px}
.chip.ok,.chip.up{background:color-mix(in srgb,var(--good) 15%,var(--surface));border-color:transparent}
.chip.dn,.chip.ko{background:color-mix(in srgb,var(--bad) 13%,var(--surface));border-color:transparent;color:var(--bad)}
.meter,.vote,.pbar .tr{border-radius:999px}
.pips i{box-shadow:0 0 0 3px color-mix(in srgb,var(--accent) 18%,transparent)}
.dock{background:color-mix(in srgb,var(--surface) 90%,transparent);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);border-top:0;border-radius:20px 20px 0 0;box-shadow:0 -6px 24px rgba(40,25,60,.13)}
.modal .box{border-radius:22px;border-top:6px solid var(--accent)}
.modal .kick{font-weight:600}
/* schede principali */
.gtabs{background:var(--surface);border-radius:18px;padding:5px;gap:3px;box-shadow:0 3px 14px rgba(70,45,20,.09);margin-bottom:10px}
.gtabs .tab{--g:var(--accent);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border:0;border-radius:13px;font-weight:500}
.gtabs .tab[data-g="gov"]{--g:#a0661b}.gtabs .tab[data-g="parl"]{--g:#7a4fc9}.gtabs .tab[data-g="conti"]{--g:#0f7b54}.gtabs .tab[data-g="pol"]{--g:#c2462e}.gtabs .tab[data-g="arch"]{--g:#1770a6}
.gtabs .tab.on{background:var(--g);color:#fff}
.gic{font-style:normal;font-size:19px;line-height:1.1}
.subtabs .stab{border-radius:999px}
@media (max-width:560px){.dock{padding-top:8px}.dock .in{flex-wrap:wrap;gap:6px}.dock .in>.note{flex:1 1 100%;text-align:center;font-size:11.5px;line-height:1.3}.dock .in>.btn{min-width:0;min-height:42px}.dock .in>.btn.pri{flex:1}}
.card:has(>table){overflow-x:auto}@media (max-width:480px){.card table td,.card table th{padding-left:4px;padding-right:4px;font-size:12.5px}}
@media (max-width:480px){.wrap>.top .btn{padding:5px 8px!important;font-size:11.5px!important;min-height:34px}.wrap>.top .row{flex-wrap:wrap!important;gap:4px!important;width:100%}.wrap>.top .row>.btn{flex:1 0 auto;white-space:nowrap;width:auto!important}}
@media (min-width:700px){.gtabs .tab{flex-direction:row;gap:7px}}
@media (min-width:1100px){.gtabs{background:var(--surface)}}
`;
const st=document.createElement('style');st.id='look119';st.textContent=css;document.head.appendChild(st);
})();
