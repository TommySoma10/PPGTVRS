/* ===== v83: tema sobrio (1-2 colori) e bandiera in funzione del paese scelto ===== */
(function(){
if(typeof document==='undefined')return;
const R=(x,y,w,h,f)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"/>`;
const V=(a,b,c)=>R(0,0,10,20,a)+R(10,0,10,20,b)+R(20,0,10,20,c);
const H=(a,b,c)=>R(0,0,30,7,a)+R(0,7,30,6,b)+R(0,13,30,7,c);
const cross=(bg,fg,w)=>R(0,0,30,20,bg)+R(9,0,w,20,fg)+R(0,(20-w)/2,30,w,fg);
const FL={
IT:V('#009246','#fff','#ce2b37'),DE:H('#000','#dd0000','#ffce00'),FR:V('#0055a4','#fff','#ef4135'),
ES:R(0,0,30,20,'#aa151b')+R(0,5,30,10,'#f1bf00'),NL:H('#ae1c28','#fff','#21468b'),AT:H('#ed2939','#fff','#ed2939'),
PL:R(0,0,30,10,'#fff')+R(0,10,30,10,'#dc143c'),BE:V('#000','#fae042','#ed2939'),IE:V('#169b62','#fff','#ff883e'),
PT:R(0,0,12,20,'#060')+R(12,0,18,20,'#f00')+'<circle cx="12" cy="10" r="3.4" fill="#ffd400"/>',
SE:R(0,0,30,20,'#006aa7')+R(9,0,4,20,'#fecc00')+R(0,8,30,4,'#fecc00'),
DK:R(0,0,30,20,'#c8102e')+R(9,0,4,20,'#fff')+R(0,8,30,4,'#fff'),
FI:R(0,0,30,20,'#fff')+R(8,0,5,20,'#003580')+R(0,7.5,30,5,'#003580'),
JP:R(0,0,30,20,'#fff')+'<circle cx="15" cy="10" r="5.5" fill="#bc002d"/>',
CA:R(0,0,30,20,'#fff')+R(0,0,7.5,20,'#d80621')+R(22.5,0,7.5,20,'#d80621')+'<polygon points="15,4 16.3,7 19,6.2 18.2,10 20,10.8 16,13.5 16.3,15 15.3,14.8 15.3,17 14.7,17 14.7,14.8 13.7,15 14,13.5 10,10.8 11.8,10 11,6.2 13.7,7" fill="#d80621"/>',
GR:'<rect width="30" height="20" fill="#0d5eaf"/>'+[2.2,6.6,11,15.5].map(y=>R(0,y+.0,30,2.2,'#fff')).join('')+R(0,0,11,11,'#0d5eaf')+R(4.4,0,2.2,11,'#fff')+R(0,4.4,11,2.2,'#fff'),
UK:R(0,0,30,20,'#012169')+'<path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.6"/>'+R(12,0,6,20,'#fff')+R(0,7,30,6,'#fff')+R(13,0,4,20,'#c8102e')+R(0,8,30,4,'#c8102e')
};
FL.RO=R(0,0,10,20,'#002b7f')+R(10,0,10,20,'#fcd116')+R(20,0,10,20,'#ce1126');
FL.CZ=R(0,0,30,10,'#fff')+R(0,10,30,10,'#d7141a')+'<path d="M0 0L15 10L0 20Z" fill="#11457e"/>';
FL.NO=R(0,0,30,20,'#ba0c2f')+R(8,0,6,20,'#fff')+R(0,7,30,6,'#fff')+R(9.5,0,3,20,'#00205b')+R(0,8.5,30,3,'#00205b');
FL.CH=R(0,0,30,20,'#d52b1e')+R(12.5,4,5,12,'#fff')+R(9,7.5,12,5,'#fff');
FL.US=R(0,0,30,20,'#fff')+[0,2,4,6,8,10,12].map(i=>R(0,i*20/13,30,20/13,'#b22234')).join('')+R(0,0,13,10.8,'#3c3b6e')+[1,2,3].flatMap(r=>[1,2,3,4].map(c=>`<circle cx="${c*2.9}" cy="${r*2.5}" r=".55" fill="#fff"/>`)).join('');
FL.BR=R(0,0,30,20,'#009739')+'<path d="M15 2L28 10 15 18 2 10Z" fill="#fedd00"/><circle cx="15" cy="10" r="4.4" fill="#012169"/><path d="M10.8 8.9A11 11 0 0 1 19.1 11.6" fill="none" stroke="#fff" stroke-width=".8"/><g fill="#fff"><circle cx="13" cy="11.6" r=".3"/><circle cx="15.2" cy="12.8" r=".3"/><circle cx="16.8" cy="12.2" r=".25"/><circle cx="14.2" cy="13.4" r=".25"/><circle cx="16.4" cy="7.8" r=".3"/></g>';
FL.KR=R(0,0,30,20,'#fff')+'<g transform="rotate(33.7 15 10)"><path d="M10 10A5 5 0 0 1 20 10Z" fill="#cd2e3a"/><path d="M10 10A5 5 0 0 0 20 10Z" fill="#0047a0"/><circle cx="12.5" cy="10" r="2.5" fill="#cd2e3a"/><circle cx="17.5" cy="10" r="2.5" fill="#0047a0"/></g><g stroke="#111" stroke-width=".55"><g transform="translate(6.2 4.2) rotate(-56.3)"><path d="M-1.7 -1.15H1.7"/><path d="M-1.7 -0.3H1.7"/><path d="M-1.7 0.55H1.7"/></g><g transform="translate(23.8 15.8) rotate(-56.3)"><path d="M-1.7 -1.15H-.2M.2 -1.15H1.7"/><path d="M-1.7 -0.3H-.2M.2 -0.3H1.7"/><path d="M-1.7 0.55H-.2M.2 0.55H1.7"/></g><g transform="translate(23.8 4.2) rotate(56.3)"><path d="M-1.7 -1.15H-.2M.2 -1.15H1.7"/><path d="M-1.7 -0.3H1.7"/><path d="M-1.7 0.55H-.2M.2 0.55H1.7"/></g><g transform="translate(6.2 15.8) rotate(56.3)"><path d="M-1.7 -1.15H1.7"/><path d="M-1.7 -0.3H-.2M.2 -0.3H1.7"/><path d="M-1.7 0.55H1.7"/></g></g>';
FL.AR=R(0,0,30,20,'#74acdf')+R(0,6.67,30,6.66,'#fff')+'<g transform="translate(15 10)" stroke="#f6b40e" stroke-width=".4"><path d="M0 0L2.9 0.0" /><path d="M0 0L2.68 1.11" /><path d="M0 0L2.05 2.05" /><path d="M0 0L1.11 2.68" /><path d="M0 0L0.0 2.9" /><path d="M0 0L-1.11 2.68" /><path d="M0 0L-2.05 2.05" /><path d="M0 0L-2.68 1.11" /><path d="M0 0L-2.9 0.0" /><path d="M0 0L-2.68 -1.11" /><path d="M0 0L-2.05 -2.05" /><path d="M0 0L-1.11 -2.68" /><path d="M0 0L-0.0 -2.9" /><path d="M0 0L1.11 -2.68" /><path d="M0 0L2.05 -2.05" /><path d="M0 0L2.68 -1.11" /><circle r="1.5" fill="#f6b40e" stroke="#85340a" stroke-width=".15"/></g>';
FL.AU=R(0,0,30,20,'#012169')+'<svg x="0" y="0" width="15" height="10" viewBox="0 0 15 10">'+R(0,0,15,10,'#012169')+'<path d="M0 0L15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M0 0L15 10M15 0L0 10" stroke="#c8102e" stroke-width=".8"/>'+R(6,0,3,10,'#fff')+R(0,3.5,15,3,'#fff')+R(6.6,0,1.8,10,'#c8102e')+R(0,4.1,15,1.8,'#c8102e')+'</svg>'+'<polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(7.5 15) scale(2.1)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(22.5 16.6) scale(1.25)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(18.9 9.4) scale(1.25)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(22.5 3.6) scale(1.25)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(25.8 8.2) scale(1.25)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(23.9 11.2) scale(0.7)"/>';
FL.NZ=R(0,0,30,20,'#00247d')+'<svg x="0" y="0" width="15" height="10" viewBox="0 0 15 10">'+R(0,0,15,10,'#012169')+'<path d="M0 0L15 10M15 0L0 10" stroke="#fff" stroke-width="2"/><path d="M0 0L15 10M15 0L0 10" stroke="#c8102e" stroke-width=".8"/>'+R(6,0,3,10,'#fff')+R(0,3.5,15,3,'#fff')+R(6.6,0,1.8,10,'#c8102e')+R(0,4.1,15,1.8,'#c8102e')+'</svg>'+'<polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(22.5 16.2) scale(1.7)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#cc142b" transform="translate(22.5 16.2) scale(1.2)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(19 9.2) scale(1.5)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#cc142b" transform="translate(19 9.2) scale(1.0)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(22.5 4) scale(1.5)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#cc142b" transform="translate(22.5 4) scale(1.0)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#fff" transform="translate(25.7 8.2) scale(1.4)"/><polygon points="0,-1 .22,-.31 .95,-.31 .36,.12 .59,.81 0,.38 -.59,.81 -.36,.12 -.95,-.31 -.22,-.31" fill="#cc142b" transform="translate(25.7 8.2) scale(0.8999999999999999)"/>';
FL.AL=R(0,0,30,20,'#e41e20')+'<path d="M15 4.2L14.2 5.6 12.3 4.3 10.8 4.4 11.3 5.3 10.3 5.6 12.2 6.6 12.6 7.7 11 7.4 8 5.6 8.6 7.4 7.2 7.3 8.4 8.8 7.3 9.2 9 10.2 8.3 10.9 10.4 11.2 9.9 12.1 12 11.9 11.6 13.4 10.4 14.5 12.6 14.2 13.2 13.4 13.9 14.6 15 16.4 16.1 14.6 16.8 13.4 17.4 14.2 19.6 14.5 18.4 13.4 18 11.9 20.1 12.1 19.6 11.2 21.7 10.9 21 10.2 22.7 9.2 21.6 8.8 22.8 7.3 21.4 7.4 22 5.6 19 7.4 17.4 7.7 17.8 6.6 19.7 5.6 18.7 5.3 19.2 4.4 17.7 4.3 15.8 5.6Z" fill="#111"/>';
FL.SM=R(0,0,30,10,'#fff')+R(0,10,30,10,'#5eb6e4')+'<path d="M11.2 6.5Q15 4.6 18.8 6.5V10.2Q18.4 13.2 15 14.6 11.6 13.2 11.2 10.2Z" fill="#73b9e6" stroke="#d9a520" stroke-width=".7"/><path d="M12.2 11.8 13 9.2 13.6 11.2 14.4 8.4 15.6 8.4 16.4 11.2 17 9.2 17.8 11.8 15 13.3Z" fill="#3d9b46"/><path d="M12.7 9.2V7.9H13.4V9.2M14.6 8.4V6.9H15.4V8.4M16.6 9.2V7.9H17.3V9.2" fill="#fff" stroke="#777" stroke-width=".15"/><path d="M13.4 5.3 14 3.7 15 4.5 16 3.7 16.6 5.3Z" fill="#d9a520"/>';
FL.LU=H('#ea141d','#fff','#51adda');
FL.IS=R(0,0,30,20,'#02529c')+R(8.4,0,4.8,20,'#fff')+R(0,7.8,30,4.4,'#fff')+R(9.6,0,2.4,20,'#dc1e35')+R(0,8.9,30,2.2,'#dc1e35');
/* Andorra: fascia gialla più larga (8-9-8) e stemma in quattro quarti: mitra e pastorale, tre pali, quattro pali, due mucche */
FL.AD=R(0,0,9.6,20,'#10069f')+R(9.6,0,10.8,20,'#fedd00')+R(20.4,0,9.6,20,'#d50032')+'<clipPath id="adst"><path d="M11.8 6H18.2V11.6Q18.2 13.6 15 14.6Q11.8 13.6 11.8 11.6Z"/></clipPath><g clip-path="url(#adst)">'+R(11.8,6,3.2,4.3,'#d50032')+R(15,6,3.2,4.3,'#ffe14d')+R(11.8,10.3,3.2,4.5,'#ffe14d')+R(15,10.3,3.2,4.5,'#ffe14d')+[15.5,16.5,17.5].map(x=>R(x-.2,6,.5,4.3,'#d50032')).join('')+[12.1,12.9,13.7,14.5].map(x=>R(x-.1,10.3,.4,4.5,'#d50032')).join('')+R(15.5,11,2.2,.8,'#d50032')+R(15.5,12.5,2,.8,'#d50032')+'<path d="M12.6 9.4V8L13.4 6.8L14.2 8V9.4Z" fill="#ffe14d"/></g><path d="M11.8 6H18.2V11.6Q18.2 13.6 15 14.6Q11.8 13.6 11.8 11.6Z" fill="none" stroke="#8a5a1c" stroke-width=".45"/>';
/* Malta: la Croce di Giorgio, d’argento bordata di rosso, in alto a sinistra */
FL.MT=R(0,0,15,20,'#fff')+R(15,0,15,20,'#cf142b')+'<path d="M3.9 1.6H6.1V3.9H8.4V6.1H6.1V8.4H3.9V6.1H1.6V3.9H3.9Z" fill="#b9bdc2" stroke="#cf142b" stroke-width=".45"/><circle cx="5" cy="5" r="1" fill="#8d9298"/>';
const flag=(k,h)=>FL[k]?`<svg class="pflag" viewBox="0 0 30 20" height="${h||14}" width="${(h||14)*1.5}" role="img" aria-label="Bandiera" style="vertical-align:-2px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.25)">${FL[k]}</svg>`:'';
window.flagSVG=flag;
// due colori sobri per paese: [principale, secondario]
const PAL={BR:['#1f7a45','#2b4f8a'],KR:['#2a5298','#b03a48'],AR:['#3f80b5','#a8801f'],AU:['#1f3a7a','#a8272e'],NZ:['#22407f','#a82c3a'],AL:['#9a2230','#3a3a3a'],SM:['#3f7ea3','#5a6470'],LU:['#2b6f8a','#a8272e'],IS:['#1f5288','#a92c3c'],AD:['#2a2688','#a31f3c'],MT:['#98283a','#5f6570'],RO:['#2a4a8a','#a8842a'],CZ:['#28508a','#a02a30'],NO:['#8f2438','#2b4470'],CH:['#a32a2a','#5f6b78'],IT:['#2f6b4f','#8c3b3b'],DE:['#8a2f2f','#8f7424'],ES:['#8f2f2f','#a8862a'],UK:['#1f3a68','#8f2f35'],GR:['#2a5d8f','#6b7f8f'],PT:['#2f6a4a','#8f3434'],FR:['#2a4a7f','#8f3b3b'],NL:['#9c3b2e','#2d4a7a'],PL:['#9a2f45','#5f6b78'],AT:['#9a3030','#5f6b78'],SE:['#1f5f86','#a98a28'],BE:['#8a6d1a','#8f3030'],IE:['#2f7a54','#b86b2e'],CA:['#a32a2a','#5f6b78'],JP:['#a8323a','#4a5560'],US:['#2b3f6e','#9a3030'],DK:['#a02a3a','#5f6b78'],FI:['#2a5a8f','#6b7a8a']};
const DEF=['#2f5d7c','#6b7a8a'];
const css=`
html{--pc:${DEF[0]};--sc:${DEF[1]}}
html:root{--accent:var(--pc);--pt:var(--pc);--st:color-mix(in srgb,var(--sc) 66%,#000)}
@media (prefers-color-scheme:dark){html:root:not([data-theme="light"]){--accent:color-mix(in srgb,var(--pc) 58%,#fff);--pt:color-mix(in srgb,var(--pc) 58%,#fff);--st:color-mix(in srgb,var(--sc) 58%,#fff)}}
html:root[data-theme="dark"]{--accent:color-mix(in srgb,var(--pc) 58%,#fff);--pt:color-mix(in srgb,var(--pc) 58%,#fff);--st:color-mix(in srgb,var(--sc) 58%,#fff)}
html:root[data-theme="light"]{--pt:var(--pc);--st:color-mix(in srgb,var(--sc) 66%,#000)}
.wrap:has(>.hero) .hero{background:linear-gradient(135deg,var(--pc) 0%,color-mix(in srgb,var(--pc) 80%,var(--sc)) 60%,color-mix(in srgb,var(--pc) 62%,var(--sc)) 100%);position:relative;overflow:hidden}
.wrap:has(>.hero) .hero .bigflag{display:block;margin:0 0 10px;line-height:0}.wrap:has(>.hero) .hero .bigflag svg{box-shadow:0 2px 10px rgba(0,0,0,.35);border-radius:4px}
.wrap:has(>.hero)>.card{--cc:var(--pt)!important}
.wrap:has(>.hero)>.card:nth-child(even){--cc:var(--st)!important}
.wrap:has(>.hero)>#realbox{--cc:var(--st)!important}
.wrap:has(>.hero)>.card .btn.on{border-color:var(--pc);background:color-mix(in srgb,var(--pc) 12%,var(--surface))}
.wrap:has(>.hero)>.card .btn.pri{background:var(--pc);border-color:var(--pc)}
.brand .pflag{margin-right:7px}
p.note,div.note{font-size:14px;line-height:1.45;color:var(--ink);background:color-mix(in srgb,var(--accent) 9%,var(--surface));border:1px solid color-mix(in srgb,var(--accent) 30%,var(--line));border-left:5px solid var(--accent);border-radius:8px;padding:9px 12px}
p.note.ok,div.note.ok{background:color-mix(in srgb,var(--good) 11%,var(--surface));border-color:color-mix(in srgb,var(--good) 40%,var(--line));border-left-color:var(--good);color:var(--ink)}
p.note.ko,div.note.ko,p.note.bad{background:color-mix(in srgb,var(--bad) 10%,var(--surface));border-left-color:var(--bad);color:var(--ink)}
p.note.wa{background:color-mix(in srgb,var(--warn) 12%,var(--surface));border-left-color:var(--warn);color:var(--ink)}
#realbox .note{background:none;border:0;padding:0;font-size:13px;color:var(--muted)}
.mkparty{display:flex;align-items:center;gap:12px;width:100%;text-align:left;margin:14px 0;padding:14px 16px;border-radius:12px;border:2px solid var(--pt);background:color-mix(in srgb,var(--pc) 11%,var(--surface));color:var(--ink);cursor:pointer;font:inherit;box-shadow:0 3px 10px rgba(0,0,0,.12)}
.mkparty .st{font-size:30px;line-height:1;color:var(--pt)}
.mkparty b{display:block;font-size:17px}
.mkparty span.s{display:block;font-size:13px;color:var(--muted);margin-top:2px}
.mkparty:hover,.mkparty:focus-visible{background:color-mix(in srgb,var(--pc) 20%,var(--surface))}
.top .btn.mk{background:var(--accent);color:var(--accent-ink);border-color:var(--accent);font-weight:700}
.opts .btn b .pflag{margin-right:6px}
`;
const st=document.createElement('style');st.id='ctrystyle';st.textContent=css;document.head.appendChild(st);
const cur=()=>{try{const c=document.querySelector('.hero')?((typeof SETUP!=='undefined'&&SETUP&&SETUP.cid)||null):((typeof S!=='undefined'&&S&&S.cid)||null);if(!c)return null;const b=(C[c]&&C[c].base)||(SCENX&&SCENX[c]&&SCENX[c].base)||(SCEN&&SCEN[c]&&SCEN[c].base)||c;return FL[b]?b:(FL[c]?c:null)}catch(e){return null}};
if(document.addEventListener)document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.mkparty');if(b&&typeof SETUP!=='undefined'&&!SETUP.cid){SETUP.cid='IT';SETUP.pid=null}},true);
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{const k=cur(),root=document.documentElement,p=PAL[k]||DEF;root.style.setProperty('--pc',p[0]);root.style.setProperty('--sc',p[1]);
  if(k)root.setAttribute('data-ctry',k);else root.removeAttribute('data-ctry');
  const app=document.getElementById('app');if(!app)return r;
  const hero=app.querySelector('.hero');
  if(hero){if(k&&!hero.querySelector('.bigflag')){const d=document.createElement('span');d.className='bigflag';d.innerHTML=flag(k,44);hero.insertBefore(d,hero.firstChild)}
   app.querySelectorAll('[data-a="setc"]').forEach(b=>{if(b.querySelector('.pflag'))return;const v=b.getAttribute('data-v');const base=(C[v]&&C[v].base)||(SCENX&&SCENX[v]&&SCENX[v].base)||(SCEN&&SCEN[v]&&SCEN[v].base)||v;const f=flag(base,12);const bb=b.querySelector('b');if(f&&bb)bb.insertAdjacentHTML('afterbegin',f)})}
  if(hero&&!app.querySelector('.mkparty')){const b=document.createElement('button');b.className='mkparty';b.setAttribute('data-a','cusprev');b.innerHTML='<span class="st" aria-hidden="true">★</span><span><b>Crea il tuo partito</b><span class="s">Scegli nome, leader, colori e simbolo: il tuo partito entra in gioco accanto a quelli esistenti.</span></span>';const h2=[...app.querySelectorAll('h3')].find(h=>/Scegli il tuo partito/i.test(h.textContent));
  if(h2){const top=h2.parentElement.classList.contains('row')?h2.parentElement:h2;let n=top.nextElementSibling,last=top;while(n&&n.tagName!=='H3'&&!(n.querySelector&&n.querySelector('h3'))){last=n;n=n.nextElementSibling}last.insertAdjacentElement('afterend',b)}
  else{const w=hero.parentElement;const c1=[...w.children].find(c=>/Scegli il Paese/.test((c.querySelector&&c.querySelector('h3')||{}).textContent||''));if(c1)c1.insertAdjacentElement('afterend',b);else w.insertBefore(b,null)}}
  if(!hero){const mb=app.querySelector('.top [data-a="cusopen"]');if(mb){mb.classList.remove('sec');mb.classList.add('mk');mb.textContent='★ Crea il tuo partito';mb.title='Crea un nuovo partito, cambia nomi, leader e simboli'}}
  if(!hero){const br=app.querySelector('.brand');if(br&&k&&!br.querySelector('.pflag'))br.insertAdjacentHTML('afterbegin',flag(k,16))}
 }catch(e){}
 try{const lum=(h)=>{const f=x=>{x/=255;return x<=.03928?x/12.92:((x+.055)/1.055)**2.4};return .2126*f(h[0])+.7152*f(h[1])+.0722*f(h[2])};
  document.querySelectorAll('#app [style*="background"]').forEach(e=>{const bg=e.style.backgroundColor;if(!bg||!e.textContent.trim())return;const m=bg.match(/\d+/g);if(!m||m.length<3)return;const L=lum(m.map(Number));const dark=(1.05)/(L+.05),light=(L+.05)/.05;e.style.color=dark>=light?'#fff':'#000'})}catch(e){}
 return r};
})();
