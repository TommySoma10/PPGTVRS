/* ===== v184: gli indicatori di un partito =====
   Idee, forza, elettori, voto in aula e alleanze: tutti numeri che il gioco usa già per i suoi conti.
   Si leggono in tre posti: alla scelta del partito (solo quello scelto), in Rapporti (gli altri, a confronto col tuo) e in Partito (il tuo). */
(function(){
const E_=s=>esc(String(s)),R=Math.round,N1=v=>fmt1(v),pct=v=>N1(v*100)+'%';
const ASSI=[['Economia','più Stato','più mercato'],['Valori','progressisti','conservatori'],['Identità','aperti al mondo','nazione prima']];
const vero=p=>!!(S&&S.P&&S.P[p]&&!S.P[p].np&&!S.P[p].fixed&&p!=='TEC'&&p!=='ALT');
const PAR=[['molto più Stato','più Stato','un po’ più Stato','un po’ più mercato','più mercato','molto più mercato'],['molto progressisti','progressisti','un po’ progressisti','un po’ conservatori','conservatori','molto conservatori'],['molto aperti','aperti','un po’ aperti','un po’ nazionali','nazionali','molto nazionali']];
const parola=(i,v)=>{const a=Math.abs(v),k=a<1.5?-1:a<4?0:a<7?1:2;return k<0?'al centro':PAR[i][v<0?2-k:3+k]};
/* un asse: il pallino pieno è il partito, il cerchio vuoto sei tu */
function asse(i,v,col,mio){const x=z=>(clamp(z,-10,10)+10)*5,a=ASSI[i];
 return '<div class="as202" role="img" aria-label="'+a[0]+': '+E_(parola(i,v))+(mio!=null?'; tu: '+E_(parola(i,mio)):'')+'"><div class="row sp"><b>'+a[0]+'</b><span>'+E_(parola(i,v))+'</span></div><div class="ln202">'+(mio!=null?'<u style="left:'+x(mio)+'%"></u>':'')+'<i style="left:'+x(v)+'%;background:'+E_(col)+'"></i></div><div class="row sp es202"><span>'+a[1]+'</span><span>'+a[2]+'</span></div></div>'}
/* una riga per tema: il testo a destra dice già da che parte sta */
const riga8=(i,v,col,mio)=>{const x=z=>(clamp(z,-10,10)+10)*5,t=TEMI203.T[i],w=TEMI203.parte(i,v);return '<div class="as202 te202" role="img" aria-label="'+E_(t.n+': '+w)+(mio!=null?'; tu: '+E_(TEMI203.parte(i,mio)):'')+'"><div class="row sp"><b>'+E_(t.n)+'</b><span>'+E_(w)+'</span></div><div class="ln202">'+(mio!=null?'<u style="left:'+x(mio)+'%"></u>':'')+'<i style="left:'+x(v)+'%;background:'+E_(col)+'"></i></div></div>'};
const otto=(P,M)=>{const a=TEMI203.di(P),m=M&&TEMI203.di(M);return '<h4>Sui temi</h4>'+a.map((v,i)=>riga8(i,v,P.color,m?m[i]:null)).join('')};
/* una barra da 0 a max; tacca = dove sei tu, o la media del Paese */
const barra=(n,v,max,t,tacca)=>'<div class="ba202"><div class="row sp"><b>'+E_(n)+'</b><span>'+t+'</span></div><div class="bx202"><div class="meter"><i style="width:'+clamp(v/max*100,0,100)+'%"></i></div>'+(tacca!=null?'<u style="left:'+clamp(tacca/max*100,0,100)+'%"></u>':'')+'</div></div>';
const posto=(L,p,f)=>{const v=f(p);return L.length>2&&L.includes(p)?' <span class="nw202">· '+(1+L.filter(q=>f(q)>v+1e-9).length)+'° su '+L.length+'</span>':''};
const nomi=L=>L.join(', ').replace(/, ([^,]*)$/,' e $1');
const carisma=v=>v>=7?'alto':v>=5?'discreto':v>=3.5?'basso':'molto basso';
/* ---------- i conti ---------- */
let memo=null;
function dati(){const V=PARTITI195.voto(),k=V;if(memo&&memo.k===k)return memo;return memo={k,V,L:S.plist.filter(p=>vero(p)&&(V.sh.nat[p]||0)>=.01),leg:{}}}
/* ogni 100 suoi elettori, quanti vengono da ciascun gruppo; m = quanto pesa il gruppo nel Paese */
function gente(p){const V=dati().V,PP=POP();let s=0,t=0;const L=GROUPS.map(g=>{const w=PP[g.id]||0,v=w*(V.g[p][g.id]||0);s+=v;t+=w;return {g,v,w}});return s>0?L.map(x=>({n:x.g.name,v:x.v/s,m:x.w/t})).sort((a,b)=>b.v-a.v):[]}
/* con chi si contende gli stessi elettori: gruppo per gruppo, quanti voti ha l'altro là dove li ha lui, in rapporto a quanti ne ha in tutto */
function contesi(p){const V=dati().V,G=gente(p),id=Object.fromEntries(GROUPS.map(g=>[g.name,g.id]));return dati().L.filter(q=>q!==p).map(q=>{const n=V.sh.nat[q];return {q,x:G.reduce((a,z)=>a+z.v*(V.g[q][id[z.n]]||0),0)/n*Math.sqrt(n)}}).sort((a,b)=>b.x-a.x)}
function territorio(p){const V=dati().V,L=CO().regions.filter(r=>!r.fixed&&V.sh.reg[r.id]).map(r=>({n:r.name,v:V.sh.reg[r.id][p]||0})).sort((a,b)=>b.v-a.v);if(L.length<3)return null;const n=V.sh.nat[p]||1e-6,a=L[0],z=L[L.length-1],k=a.v/n;return {a,z,t:z.v<=0?'solo in una parte del Paese':k>2?'molto concentrato':k>1.35?'più forte in alcune zone':'distribuito in tutto il Paese'}}
/* le leggi non ancora in vigore nel suo Paese, giudicate solo con idee e temi del leader: il governo del momento non conta. Soglia del voto vero: sì sopra 1, no sotto −1 */
function aula(p){const D=dati();if(D.leg[p])return D.leg[p];const o={},T=[],g=S.gov;try{S.gov=null;LAWS.forEach(l=>{if(l.elec||l.inst||l.ct||l.rep||!l.pos||!lawAvail(l)||S.passed.includes(l.id))return;let s;try{s=support(p,l,null,{norl:1})}catch(e){return}if(typeof s!=='number'||isNaN(s))return;const k=l.cat,x=o[k]||(o[k]={n:0,s:0});x.n++;if(s>1)x.s++;T.push([l,s])})}finally{S.gov=g}
 T.sort((a,b)=>b[1]-a[1]);const cat=CATS.filter(c=>o[c[0]]&&o[c[0]].n>=5).map(c=>({n:c[1],v:o[c[0]].s/o[c[0]].n,k:o[c[0]].n})).sort((a,b)=>b.v-a.v);
 return D.leg[p]={cat,n:T.length,si:T.filter(x=>x[1]>1).length,no:T.filter(x=>x[1]<-1).length,su:T.filter(x=>x[1]>1&&Object.keys(x[0].pos).length).slice(0,3).map(x=>x[0]),giu:T.filter(x=>x[1]<-1).slice(-3).reverse().map(x=>x[0])}}
function vicini(p){const L=dati().L.filter(q=>q!==p).map(q=>[q,(dist(p,q)+TEMI203.lont(p,q))/2]).sort((a,b)=>a[1]-b[1]);return L}
/* un anno fa */
function anno(p){const H=S.hist||[],h=H.filter(x=>x.t<=S.t-4).pop();return h&&h.sh&&h.sh[p]!=null?dati().V.sh.nat[p]-h.sh[p]:null}
/* ---------- in partita ---------- */
function html(p){if(!vero(p)||S.t==null||!window.ORG121)return '';const D=dati(),P=S.P[p],o=ORG121.get(p),me_=p!==S.me&&vero(S.me)?S.me:null,M=me_&&S.P[me_],om=me_&&ORG121.get(me_),n=D.V.sh.nat[p]||0,d=anno(p),L=D.L,sg=S.seats[p]||0;
 let h='<div class="in202">';
 if(me_)h+='<p class="le202"><u></u> il segno vuoto sei tu ('+E_(pn(me_))+')</p>';
 h+='<h4>La linea</h4>'+[0,1,2].map(i=>asse(i,P.pos[i],P.color,M?M.pos[i]:null)).join('')+otto(P,M);
 h+='<h4>La forza</h4>'+barra('Consensi',n*100,Math.max(40,n*100),pct(n)+(d!=null&&Math.abs(d)>=.0005?' <small class="'+(d<0?'ko':'ok')+'">'+(d<0?'−':'+')+N1(Math.abs(d)*100)+' in un anno</small>':'')+posto(L,p,q=>D.V.sh.nat[q]),me_?D.V.sh.nat[me_]*100:null)
  +barra('Radicamento',o.rad,100,R(o.rad)+' · '+ORG121.wd(o.rad)+posto(L,p,q=>ORG121.get(q).rad),om?om.rad:null)
  +barra('Credibilità',o.cre,100,R(o.cre)+' · '+ORG121.wdF(o.cre)+posto(L,p,q=>ORG121.get(q).cre),om?om.cre:null)
  +barra('Carisma',P.ch,10,N1(P.ch)+' · '+carisma(P.ch)+posto(L,p,q=>S.P[q].ch),M?M.ch:null)
  +'<p>'+(sg?sg+(sg===1?' seggio':' seggi'):'Nessun seggio')+' · '+E_(ORG121.FIN[o.fin][0].toLowerCase())+' · '+E_(ORG121.GUI[o.gui][0].toLowerCase())+'.</p>';
 const G=gente(p).slice(0,4),T=territorio(p),K=contesi(p).slice(0,2),W=vicini(p),A=aula(p),fold=(t,x)=>'<details><summary>'+t+'</summary>'+x+'</details>';
 if(W.length>1)h+='<p><b>Più vicino a:</b> '+E_(S.P[W[0][0]].name)+'. <b>Più lontano da:</b> '+E_(S.P[W[W.length-1][0]].name)+'.</p>';
 {let x='';if(G.length){const mx=Math.max(...G.map(z=>Math.max(z.v,z.m)),.5);x+='<p>Su 100 voti che prende, da dove arrivano. La tacca è il peso del gruppo nel Paese.</p>'+G.map(z=>barra(z.n,z.v,mx,R(z.v*100)+' <small class="muted nw202">nel Paese '+R(z.m*100)+'</small>',z.m)).join('')}
  if(T)x+='<p><b>Territorio:</b> '+T.t+', da '+pct(T.z.v)+' ('+E_(T.z.n)+') a '+pct(T.a.v)+' ('+E_(T.a.n)+').</p>';
  if(K.length)x+='<p><b>Si contende gli elettori con:</b> '+E_(nomi(K.map(z=>S.P[z.q].name)))+'.</p>';if(x)h+=fold('I suoi elettori',x)}
 if(!CO().city&&A.cat.length>3){const c=A.cat;h+=fold('Come vota in aula','<p>Su '+A.n+' leggi possibili oggi, per convinzione direbbe sì a '+A.si+' e no a '+A.no+'; sulle altre si asterrebbe. Quante ne voterebbe su 100:</p>'+[...c.slice(0,2),...c.slice(-2)].map(z=>barra(z.n,z.v,1,R(z.v*100))).join('')
  +(A.su.length?'<p><b>Vorrebbe:</b> '+E_(A.su.map(lawName).join(' · '))+'.</p>':'')+(A.giu.length?'<p><b>Respingerebbe:</b> '+E_(A.giu.map(lawName).join(' · '))+'.</p>':''))}
 return h+'</div>'}
/* il tuo partito, nella scheda Partito */
const carta=()=>{try{return vero(S.me)&&!S.preview?'<div class="card"><h3>La carta d’identità</h3>'+PARTITI195.identikit(S.me,0)+'</div>':''}catch(e){console.log('202c',e.message);return ''}};
const riga=()=>{const G=gente(S.me)[0],p=S.P[S.me].pos;return [N1(dati().V.sh.nat[S.me]*100)+'%'+(G?' · più elettori: '+G.n.toLowerCase():''),'']};
/* ---------- prima di cominciare: il partito scelto ---------- */
function scelta(cid,p,altri){if(!p||!p.pos||p.id==='ALT'||!window.ORG121)return '';const l=(typeof LD!=='undefined'&&LD[cid]&&LD[cid][p.id])||null,tr=p.tr||(l&&l.tr)||[],o=ORG121.calc(p.id,{...p,sty:p.sty||(l&&l.sty)},cid,tr),
 tm=TEMI203.di({...p,val:p.val||(l&&l.val)||[]}),L=altri.filter(q=>q.pos&&q.id!==p.id&&q.id!=='ALT'&&!q.np&&!q.fixed&&(q.tgt||0)>=1).map(q=>{const z=(typeof LD!=='undefined'&&LD[cid]&&LD[cid][q.id])||{},t=TEMI203.di({...q,val:q.val||z.val||[]});return [q,p.pos.reduce((a,v,i)=>a+Math.abs(v-q.pos[i]),0)/3+tm.reduce((a,v,i)=>a+Math.abs(v-t[i]),0)/8]}).sort((a,b)=>a[1]-b[1]),ch=+p.ch||5;
 return '<details class="i195 in202 sc202" id="ind202" '+(INDIC202.ap?'open':'')+' ontoggle="INDIC202.ap=this.open"><summary>'+E_(p.name)+' in cifre</summary><h4>La linea</h4>'+[0,1,2].map(i=>asse(i,p.pos[i],p.color,null)).join('')+otto({...p,val:p.val||(l&&l.val)||[]})+'<h4>La forza</h4>'+barra('Radicamento',o.rad,100,R(o.rad)+' · '+ORG121.wd(o.rad))+(l||p.tr?barra('Credibilità',o.cre,100,R(o.cre)+' · '+ORG121.wdF(o.cre)):'')+barra('Carisma',ch,10,N1(ch)+' · '+carisma(ch))
  +'<p>'+E_(ORG121.FIN[o.fin][0])+' · '+E_(ORG121.GUI[o.gui][0].toLowerCase())+'.</p>'+(tr.length?'<p><b>Il leader:</b> '+E_(tr.map(t=>TRAITS[t]?TRAITS[t][0].toLowerCase():'').filter(x=>x).join(', '))+'.</p>':'')+(L.length>1?'<p><b>Più vicino a:</b> '+E_(L[0][0].name)+'. <b>Più lontano da:</b> '+E_(L[L.length-1][0].name)+'.</p>':'')+'</details>'}
const _rs=renderSetup;renderSetup=function(){const h=_rs.apply(this,arguments);try{const i=h.indexOf('data-a="setp" data-v="'+SETUP.pid+'"'),j=h.indexOf('</button>',i)+9;if(i<0||j<9)return h;const cus=(allCustoms()[SETUP.cid]||{}),f=q=>({...q,...(cus[q.id]||{}),id:q.id}),P=PSCEL()&&f(PSCEL());if(!P)return h;return h.slice(0,j)+scelta(SETUP.cid,P,C[SETUP.cid].parties.map(f))+h.slice(j)}catch(e){console.log('202s',e.message);return h}};
let ult=null;const _r195=RIGA195;window.RIGA195=function(p){if(p&&p.id===SETUP.pid)ult=p;return _r195.apply(this,arguments)};const PSCEL=()=>ult&&ult.id===SETUP.pid?ult:null;
if(typeof document!=='undefined'&&document.createElement&&document.head){const st=document.createElement('style');st.textContent=`
.in202 h4{margin:16px 0 6px;font-size:1rem}.in202 p{margin:8px 0;line-height:1.45}
.as202,.ba202{margin:10px 0}.as202 .row,.ba202 .row{gap:8px;align-items:baseline;flex-wrap:nowrap}.as202 .row>span,.ba202 .row>span{text-align:right;font-size:.92em}
.ln202{position:relative;height:6px;border-radius:3px;background:var(--line);margin:9px 12px}.ln202:before{content:"";position:absolute;left:50%;top:-3px;width:2px;height:12px;margin-left:-1px;background:var(--muted)}
.ln202 i,.ln202 u{position:absolute;top:50%;border-radius:50%;box-sizing:border-box;transform:translate(-50%,-50%)}.ln202 i{width:16px;height:16px;border:2px solid var(--card,#fff)}.ln202 u{width:22px;height:22px;border:2px solid var(--ink);background:none}
.te202 .ln202{margin:7px 12px 10px}.es202{font-size:.82em;color:var(--muted)}.es202>span{font-size:1em!important}
.bx202{position:relative;margin-top:5px}.bx202 .meter{height:8px}.bx202 u{position:absolute;top:-3px;height:14px;width:3px;margin-left:-1.5px;background:var(--ink);border-radius:2px}
.nw202{white-space:nowrap}.le202{display:flex;align-items:center;gap:8px;font-size:.9em}.le202 u{width:16px;height:16px;border:2px solid var(--ink);border-radius:50%;flex:none}
.sc202{grid-column:1/-1;margin:0 0 6px;border:1px solid var(--line);border-radius:10px;padding:2px 12px}.sc202[open]{padding-bottom:8px}.sc202[open]>summary:before{content:"▾"!important}.sc202>h4:first-of-type{margin-top:0}`;document.head.appendChild(st)}
GUIDE131.push(()=>[['Gli indicatori di un partito','Quando scegli un partito, sotto il suo nome ne vedi le idee e la forza. In partita trovi la scheda completa in Partito, alla voce «La carta d’identità», e in Rapporti per gli altri partiti, dove il segno vuoto sei tu. La linea ha tre assi: più Stato o più mercato, progressisti o conservatori, aperti al mondo o nazione prima. Sotto ci sono gli otto temi del dibattito. Più due partiti sono vicini, più è facile governare insieme. La forza comprende consensi, radicamento, credibilità e carisma del leader, con il posto in classifica tra i partiti sopra l’1%. «I suoi elettori» dice da quali gruppi arrivano i voti, dove è forte e con chi se li contende. «Come vota in aula» conta le leggi non ancora in vigore che voterebbe per convinzione: nel voto vero contano anche governo, accordi e pressioni.']]);
window.INDIC202={ap:true,html,carta,riga,scelta,gente,contesi,territorio,aula,vicini,dati,parola};
})();
