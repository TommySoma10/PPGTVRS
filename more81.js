/* ===== v80: schermata principale più colorata e ordinata ===== */
(function(){
if(typeof document==='undefined')return;
const css=`
.wrap:has(>.hero) .hero{background:linear-gradient(135deg,#0d6b66 0%,#1d4f91 55%,#5b3a9c 100%);color:#fff;border-radius:16px;padding:22px 18px 22px;margin:8px 0 14px;box-shadow:0 8px 22px rgba(20,50,90,.28)}
.wrap:has(>.hero) .hero h1{color:#fff;margin-top:6px}
.wrap:has(>.hero) .hero .lbl{color:rgba(255,255,255,.85)}
.wrap:has(>.hero) .hero p{color:rgba(255,255,255,.92)}
.wrap:has(>.hero) .hero #gamever{display:inline-block;margin-top:8px;padding:2px 10px;border-radius:99px;background:rgba(255,255,255,.18);color:#fff}
.wrap:has(>.hero) .hero .btn{background:rgba(255,255,255,.16);color:#fff;border-color:rgba(255,255,255,.45)}
.wrap:has(>.hero)>.card{--cc:#0d6b66;border-left:6px solid var(--cc);border-radius:10px;margin-bottom:14px;box-shadow:0 2px 8px rgba(20,40,60,.07)}
.wrap:has(>.hero)>.card:nth-child(5n+3){--cc:#e07a1f}
.wrap:has(>.hero)>.card:nth-child(5n+4){--cc:#7b4fc4}
.wrap:has(>.hero)>.card:nth-child(5n+5){--cc:#d1456b}
.wrap:has(>.hero)>.card:nth-child(5n+6){--cc:#1d7fc4}
.wrap:has(>.hero)>.card>h3,.wrap:has(>.hero)>.card .row>h3{color:var(--cc)}
.wrap:has(>.hero)>.card .btn{border-radius:8px}
.wrap:has(>.hero)>.card .btn:hover{border-color:var(--cc)}
.wrap:has(>.hero)>.card .btn.on{border-color:var(--cc);box-shadow:inset 0 0 0 1px var(--cc);background:color-mix(in srgb,var(--cc) 13%,var(--surface))}
.wrap:has(>.hero)>.card .btn.pri{background:var(--cc);border-color:var(--cc);color:#fff}
.wrap:has(>.hero)>#realbox{--cc:#6b7a8a}
@media (prefers-reduced-motion:no-preference){.wrap:has(>.hero)>.card{transition:box-shadow .2s}.wrap:has(>.hero)>.card:hover{box-shadow:0 6px 16px rgba(20,40,60,.14)}}
`;
const st=document.createElement('style');st.id='setupstyle';st.textContent=css;document.head.appendChild(st);
const _r=render;
render=function(){const r=_r.apply(this,arguments);
 try{const app=document.getElementById('app');const wrap=app&&app.querySelector('.wrap');if(wrap&&wrap.querySelector(':scope>.hero')){
  const sb=wrap.querySelector(':scope>#savebox'),rb=wrap.querySelector(':scope>#realbox');
  const dati=[...wrap.children].find(c=>c.classList.contains('card')&&/I tuoi dati/.test((c.querySelector('h3')||{}).textContent||''));
  if(sb){if(dati)wrap.insertBefore(sb,dati);else wrap.appendChild(sb)}
  if(rb)wrap.appendChild(rb)}}catch(e){}
 return r};
})();
