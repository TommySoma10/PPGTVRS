/* ===== v179: partiti specifici — chi sono, chi li vota, quali correnti hanno dentro =====
   I testi stanno in correnti195.txt (partiti scritti uno per uno, con le epoche) e famiglie195.txt (tutti gli altri, per famiglia politica).
   Le correnti hanno un tema e una base sociale, e reagiscono alle leggi che li toccano. */
(function(){
const E_=s=>esc(String(s)),RIGHE=COR195[0].split('\n').filter(x=>x).map(l=>{const a=l.split('|'),m=/^([A-Z]{2}) (\w+)(?:([<>])(\d+))?$/.exec(a[0]);return {cc:m[1],id:m[2],da:m[3]==='>'?+m[4]:0,a:m[3]==='<'?+m[4]:9999,x:a[1],c:a.slice(2).map(cor)}}),
 FAM=COR195[1].split('\n').filter(x=>x).map(l=>{const a=l.split('|'),n=a.length;return {k:a[0],re:new RegExp(a.slice(1,n-5).join('|'),'i'),x:a[n-5],v:a[n-4],c:a.slice(n-3).map(z=>z.split('/').map(cor))}});
function cor(z){const [n,t,g,v]=z.split(':');return {n,t,g:g.split(','),v}}
const hash=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))%9973;return h/9973},ID=['mod','rad','lea'];
/* il clima, prima del 1988, non era ancora una parola da comizio */
const epoca=(o,y)=>y>=1988?o:{...o,v:o.v.replace(/\bclima\b/g,'aria e fiumi')};
const G=k=>GROUPS.find(g=>g.id===k),anno=()=>S?2026+Math.floor(S.t/4):2026;
/* k = capitolo o Paese, P = partito, y = anno */
function carta(k,id,P,y){const cc=(C[k]&&C[k].cc)||String(k).slice(0,2),L=RIGHE.filter(r=>r.cc===cc&&r.id===id&&!P.custom);
 const r=L.filter(r=>r.a<9999&&y<r.a).sort((a,b)=>a.a-b.a)[0]||L.filter(r=>r.da&&y>=r.da)[0]||L.find(r=>!r.da&&r.a===9999);
 if(r)return {x:r.x,c:r.c.map(o=>epoca(o,y)),mano:1};
 const f=String(P.fam||''),m=FAM.find(z=>z.re.test(f))||FAM[FAM.length-1],h=hash(cc+id);
 const tr=tratti(P,cc);return {x:f+(tr?' '+tr:'')+'. '+(y<1990&&m.v!=='='?m.v:m.x),fam:f+(tr?' · '+tr:''),c:m.c.map((v,i)=>epoca(v[Math.floor(hash('abc'[i]+id+cc+'·#')*v.length)],y)),mano:0,k:m.k,h}}
/* i tratti che distinguono due partiti con la stessa etichetta, letti dalle loro posizioni */
function tratti(P,cc){const [e,v,i]=P.pos||[0,0,0],f=String(P.fam||'');if(f.split(' ').length>3||!P.pos)return '';const eu=!['US','JP','CA','CH'].includes(cc),T=[];
 T.push([Math.abs(e),e<=-6?'per molto più Stato':e<=-3?'per più Stato':e>=7?'per molto meno Stato':e>=4?'per meno Stato':'moderati in economia']);
 if(!/tradiz|religi/i.test(f))T.push([Math.abs(v)*.9,v<=-6?'molto aperti sui diritti':v<=-3?'aperti sui diritti':v>=7?'tradizionalisti':v>=4?'prudenti sui costumi':'']);
 if(!/nazional|sovran|euro/i.test(f))T.push([Math.abs(i)*.95,i<=-5?(eu?'europeisti convinti':'internazionalisti'):i<=-3?(eu?'europeisti':'aperti al mondo'):i>=7?'contro l’immigrazione':i>=4?'legati alla nazione':'']);
 return T.filter(x=>x[1]).sort((a,b)=>b[0]-a[0]).slice(0,2).map(x=>x[1]).join(', ')}
const conc=p=>window.SAGA171&&SAGA171.sg()?SAGA171.conc(p):p;
const ok=p=>!!(S&&S.P&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&p!=='TEC'&&p!=='ALT');
const di=p=>carta(S.cid,conc(p),S.P[p],anno());
/* quanto pesa ogni corrente dipende da chi comanda nel partito */
function pesi(p){const g=window.ORG121?ORG121.get(p).gui:'col',b=g==='lea'?[.24,.2,.56]:g==='dem'?[.34,.28,.38]:[.32,.25,.43],j=(hash(conc(p)+'w')-.5)*.06;return [b[0]+j,b[1]-j,b[2]]}
/* le tre correnti del tuo partito prendono nome, tema e base di quello che il partito è oggi */
function vesti(){if(!S||!S.cur||!S.cur.length||!ok(S.me)||S.preview)return;const d=di(S.me),k=S.me+'|'+d.c.map(x=>x.n).join();if(S.cur195===k&&S.cur.every(c=>c.t))return;
 const nuovo=!S.cur195,w=nuovo&&S.cur.length===3?pesi(S.me):null;S.cur.forEach(c=>{const i=ID.indexOf(c.id),o=d.c[i];if(!o)return;c.name=o.n;c.t=o.t;c.g=o.g;c.v=o.v;if(w)c.w=w[i]});S.cur195=k}
const _ng=newGame;newGame=function(){const r=_ng.apply(this,arguments);try{vesti()}catch(e){console.log('195n',e.message)}return r};
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{vesti()}catch(e){console.log('195q',e.message)}return r};
const _re=render;render=function(){try{vesti()}catch(e){}return _re.apply(this,arguments)};
/* ---------- le leggi viste dalle correnti ---------- */
const temaDi=(c,l)=>{const v=VALS[c.t];if(!v)return false;return v[1]?v[1]===l.cat:c.t==='eur'?(l.pos||{}).v<=-2:c.t==='sov'?(l.pos||{}).v>=2:c.t==='fam'?(l.pos||{}).s>=2:c.t==='lib'?(l.pos||{}).s<=-2:c.t==='leg'?l.cat==='giu':false};
/* + se tocca il loro tema senza danneggiare la loro gente, e secondo quanto la legge aiuta o colpisce i gruppi a cui sono legate */
const effetto=(c,l)=>{if(!c.g||!l)return 0;let g={};try{g=expandG(l.g||{})}catch(e){g=l.g||{}}const b=c.g.reduce((a,k)=>a+(g[k]||0),0)/c.g.length;return clamp((temaDi(c,l)&&b>=0?1.5:0)+b*.5,-5,4)};
window.EFF195=effetto;
const _al=applyLaw;applyLaw=function(l,by){const mio=S&&S.cur&&S.gov&&(S.gov.pm===S.me||S.gov.cab.includes(S.me))&&l&&!l._pop&&!l.elec;const L=mio?S.cur.map(c=>[c,effetto(c,l)]):[];const r=_al.apply(this,arguments);
 L.forEach(([c,d])=>{if(!d)return;c.sat=clamp(c.sat+d,0,100);if(Math.abs(d)>=2)c.u={d:Math.round(d),l:lawName(l),t:S.t}});return r};
/* dare spazio a una corrente parla anche alla sua gente */
const _pa=partyAction;partyAction=function(k,x){const n=S.cap,c=k==='concedi'&&S.cur.find(z=>z.id===x);const r=_pa.apply(this,arguments);if(c&&c.g&&S.cap<n){const y=S.cur195c||(S.cur195c={}),f=y[x]!=null&&S.t-y[x]<4?0:1;y[x]=S.t;if(f)c.g.forEach(g=>gm(S.me,g,.02))}return r};
/* chi se ne va porta con sé il nome della corrente */
const _sp=splitParty;splitParty=function(p,o){const id=_sp.apply(this,arguments);try{const c=p===S.me&&o&&S.cur&&S.cur.find(z=>z.lead===o.leader);if(c&&S.P[id])S.P[id].fam='Usciti da '+pn(p)+': '+c.name.toLowerCase()}catch(e){}return id};
/* ---------- chi li vota e dove ---------- */
let memo=null;
function voto(){const k=S.t+S.cid+S.plist.length+(S.screen==='campaign'&&S.camp?S.camp.week:'');if(memo&&memo.s===S&&memo.k===k)return memo;const sh=computeShares(),c=CO(),g={};
 S.plist.forEach(p=>g[p]={});GROUPS.forEach(q=>{let W=0;const t={};c.regions.forEach(r=>{if(r.fixed)return;const ps=S.plist.map(i=>S.P[i]).filter(p=>regionPresent(p,r)),us=ps.map(p=>util(p,q,r)),m=Math.max(...us),ex=us.map(u=>Math.exp(u-m)),s=ex.reduce((a,b)=>a+b,0);ps.forEach((p,i)=>t[p.id]=(t[p.id]||0)+r.seats*ex[i]/s);W+=r.seats});Object.keys(t).forEach(p=>g[p][q.id]=t[p]/W)});
 return memo={s:S,k,sh,g}}
const nomi=L=>L.join(', ').replace(/, ([^,]*)$/,' e $1');
function chi(p){const v=voto(),n=v.sh.nat[p]||1e-6,PP=POP(),L=GROUPS.filter(q=>(PP[q.id]||0)>=.03).sort((a,b)=>v.g[p][b.id]-v.g[p][a.id]);const su=L.slice(0,3).filter((q,i)=>i<2||v.g[p][q.id]>n*1.2),giu=L[L.length-1];
 const R=CO().regions.filter(r=>!r.fixed&&v.sh.reg[r.id]),rs=R.slice().sort((a,b)=>(v.sh.reg[b.id][p]||0)-(v.sh.reg[a.id][p]||0)),re=R.length>2?rs.slice(0,2).filter(r=>(v.sh.reg[r.id][p]||0)>n*1.05):[];
 return {su:su.map(q=>q.name.toLowerCase()),giu:giu.name.toLowerCase(),re:re.map(r=>r.name)}}
/* la carta d'identità: c = con le correnti */
function identikit(p,c){if(!ok(p))return '';const d=di(p);let h='<div class="i195"><p>'+E_(d.x)+'.</p>';try{const q=chi(p);h+='<p><b>Lo votano soprattutto</b> '+E_(q.su.join(', '))+(q.re.length?', con le percentuali più alte in '+E_(nomi(q.re)):'')+'. Fatica di più con: '+E_(q.giu)+'.</p>'}catch(e){console.log('195v',e.message)}
 try{if(window.INDIC202)h+=INDIC202.html(p)}catch(e){console.log('202i',e.message)}
 if(c){const w=pesi(p);h+='<details><summary>Le sue correnti</summary>'+d.c.map((o,i)=>'<p><b>'+E_(o.n)+'</b> · '+Math.round(w[i]*100)+'%<br>Vogliono: '+E_(o.v)+'.</p>').join('')+'</details>'}return h+'</div>'}
/* ---------- sullo schermo ---------- */
const _lb=leaderBlock;leaderBlock=function(p,full){const h=_lb.apply(this,arguments);return full||p===S.me||!ok(p)||S.t==null?h:identikit(p,1)+h};
const riga=c=>'<p class="v195">Vogliono: '+E_(c.v)+'.<br><small class="muted">Legati a '+E_(c.g.map(k=>(G(k)||{name:k}).name.toLowerCase()).join(', '))+' · tema: '+E_((VALS[c.t]||[c.t])[0].toLowerCase())+'</small>'+(c.u&&S.t-c.u.t<4?'<br><small class="'+(c.u.d<0?'ko':'ok')+'">'+(c.u.d<0?'Scontenti':'Contenti')+' per «'+E_(c.u.l)+'» ('+(c.u.d>0?'+':'−')+Math.abs(c.u.d)+')</small>':'')+'</p>';
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);if(!S.cur||!S.cur.length||!S.cur[0].v)return h;
 S.cur.forEach(c=>{const m='<small class="muted">Guidata da '+E_(c.lead);h=h.replace(m,()=>riga(c)+m)});
 return h.replace('Leggi e cambi di linea lontani da una corrente la scontentano.','Una legge sul tema di una corrente, o che aiuta la sua gente, la rende contenta; una legge che la colpisce la allontana. Dare spazio a una corrente avvicina un po’ anche i suoi elettori.')};
/* al momento di scegliere: una riga per tutti, le correnti solo per il partito scelto */
window.RIGA195=p=>{try{const k=SETUP.cid,y=2026+Math.floor((C[k].t0||0)/4),d=carta(k,p.id,p,y);return p.mineP||p.custom||p.id==='ALT'?p.fam:SETUP.pid===p.id?d.x+'. Correnti: '+nomi(d.c.map(o=>o.n))+'.':d.mano?d.x:d.fam}catch(e){return p.fam}};
const st=typeof document!=='undefined'&&document.createElement?document.createElement('style'):null;
if(st&&document.head){st.textContent='.i195{margin:10px 0;line-height:1.45}.i195 p{margin:6px 0}.i195 summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:700}.i195 summary:before{content:"▸";margin-right:8px}.i195 details[open]>summary:before{content:"▾"}.v195{margin:6px 0;line-height:1.4}.v195 small{font-size:.9em}';document.head.appendChild(st)}
GUIDE131.push(()=>[['Le correnti e l’identità dei partiti','Ogni partito ha una descrizione, un elettorato e tre correnti proprie: le tue sono in Partito, quelle degli altri in Rapporti. Ogni corrente ha un tema e una base sociale. Se al governo approvi una legge sul suo tema, o che aiuta la sua gente, è più contenta; se la colpisci si allontana, e una corrente molto scontenta può andarsene e fondare un partito. Il peso delle correnti dipende da chi decide nel partito: con un leader solo al comando pesa di più la sua area, con le primarie contano di più le altre. Dare spazio a una corrente avvicina un poco anche i suoi elettori, una volta all’anno. Chi vota un partito e dove è forte sono calcolati sulla tua partita e cambiano nel tempo.']]);
window.PARTITI195={voto,carta,di,vesti,effetto,chi,identikit,RIGHE,FAM,pesi};
})();
