/* ===== v149: tre difficoltà che si sentono in campagna ===== */
(function(){
const D=()=>S&&S.diff||'norm';
/* act = azioni a settimana, ai = forza delle mosse avversarie, neg = quanto pesano su di te colpi ed errori, tip = consiglio dello staff, eco = quanto un partito piccolo fatica a farsi notare */
const Z=window.LV139={arc:{act:5,ai:.65,neg:.4,tip:1,eco:.65},easy:{act:4,ai:.82,neg:.6,tip:1,eco:.56},norm:{act:3,ai:1,neg:1,tip:0,eco:.2},hard:{act:3,ai:1,neg:1,tip:0,eco:.27}};
const z=()=>Z[D()]||Z.norm,inC=()=>!!(S&&S.camp&&S.screen==='campaign'&&!S.preview);
BR.camp.easy=.085;
window.ACT139=()=>z().act;
const _di=DIFF;DIFF=function(){const d=_di.apply(this,arguments),k=inC()?z().ai:1;return k===1?d:{...d,ai:d.ai*k}};
/* in facile colpi ed errori pesano meno, ma pesano */
const eco=()=>{const q=(window.ECO139||{})[S.cid],e=q&&!S.saga&&q[D()]!=null?q[D()]:z().eco,b=S.camp.start;return !e||b==null?1:1-e*Math.max(0,1-b/.18)};
const cut=(p,v)=>typeof v!=='number'||!v||p!==S.me||!inC()?v:v<0?v*z().neg:v*eco();
const _cm=camp,_gm=gm,_ch=ch;
camp=function(p,r,v){return _cm(p,r,cut(p,v))};gm=function(p,g,v){return _gm(p,g,cut(p,v))};ch=function(p,v){return _ch(p,cut(p,v))};
/* le azioni della prima settimana dipendono dalla difficoltà, che si conosce solo a partita avviata */
const first=()=>{const c=S&&S.camp;if(c&&S.diff&&c.week===1&&!c.a139&&S.screen==='campaign'&&!S.preview){c.a139=1;if(c.act===3)c.act=z().act}};
const _a=act;act=function(a,v){
 if(a==='staff139'){const t=tip();if(t&&t.ok){if(t.m[0]==='campAction')campAction(t.m[1],t.m[2]);else campAction2(t.m[1],t.m[2]);S.camp.t139=null}render();return}
 const r=_a.apply(this,arguments);if(a==='start')first();return r};
const _sc=startCampaign;startCampaign=function(){const r=_sc.apply(this,arguments);first();return r};
/* ---------- il consiglio dello staff ----------
   prova davvero le mosse su una copia della partita e indica la più utile adesso */
const nat=()=>computeShares().nat[S.me]||0;
function moves(){const L=CO().regions.filter(r=>!r.fixed&&regionPresent(me(),r)).sort((a,b)=>b.seats-a.seats).slice(0,4),R=S.plist.filter(p=>p!==S.me&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>(S.camp.polls&&S.camp.polls[b]||0)-(S.camp.polls&&S.camp.polls[a]||0)).slice(0,2);
 return [...L.map(r=>({m:['campAction','rally',r.id],t:'Un comizio in '+r.name})),...L.slice(0,2).map(r=>({m:['campAction2','door',r.id],t:'Porta a porta in '+r.name})),...[0,1,2].map(i=>({m:['campAction','theme',i],t:'Porta il dibattito su '+AXES[i].toLowerCase()})),...R.map(p=>({m:['campAction','attack',p],t:'Attacca '+S.P[p].name}))]}
function tip(){const c=S.camp;if(!inC()||!z().tip||c.act<1||S.modal)return null;const k=c.week+':'+c.act+':'+c.funds;if(c.t139&&c.t139.k===k)return c.t139;
 const js=JSON.stringify(S),keep=S,mr=Math.random;let best=null;
 try{const v0=nat();moves().forEach(x=>{S=JSON.parse(js);let v=0;Math.random=()=>.5;try{const a0=S.camp.act;(x.m[0]==='campAction'?campAction:campAction2)(x.m[1],x.m[2]);v=S.camp.act<a0?nat()-v0:-1}catch(e){v=-1}if(!best||v>best.v)best={...x,v}})}finally{Math.random=mr;S=keep}
 if(!best)return null;return c.t139={k,...best,ok:best.v>-.5}}
const card=()=>{const t=tip();if(!t||!t.ok)return '';const g=t.v*100;return `<div class="card" style="margin-bottom:12px"><h3>Il consiglio dello staff</h3><div class="row sp wrapr" style="gap:8px"><span style="flex:1;min-width:180px"><b>${esc(t.t)}</b><br><span class="muted">${g>=.05?'Vale circa +'+fmt1(g)+' punti nel Paese.':'Oggi nessuna mossa sposta molto: questa è la più utile.'}</span></span><button class="btn sm pri" data-a="staff139">Fallo · 1 azione</button></div></div>`};
const _rc=renderCampaign;renderCampaign=function(){first();let h=_rc.apply(this,arguments);try{if(inC()&&(typeof CM!=='function'||CM().tab==='az'||!CM().tab)){const i=h.indexOf('<div class="grid g2">');if(i>=0)h=h.slice(0,i)+card()+h.slice(i)}}catch(e){console.log('139',e.message)}return h};
window.STAFF139={tip,moves,card};
GUIDE131.push(()=>[['I quattro livelli','Arcade: cinque azioni a settimana, i consigli dello staff, avversari deboli; dopo il voto quasi tutti ti aprono la porta. Facile: quattro azioni a settimana invece di tre, lo staff ti indica ogni volta la mossa più utile, gli avversari fanno campagna con meno forza, attacchi ed errori ti costano meno. Normale: tre azioni, nessun consiglio, avversari alla pari. Difficile: tre azioni, avversari che leggono i dati, si dividono il territorio e rispondono alle tue mosse; le campagne che crescono poco non bastano per governare. A ogni livello chi cresce di più viene cercato prima quando si forma il governo, e chi cala viene lasciato da parte.']]);
})();
