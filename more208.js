/* ===== v186 (4): proteste e trattative sulle riforme dure =====
   Chi perde molto da una legge si organizza. Puoi aprire un tavolo e cambiare il testo, pagare un aiuto, tirare dritto o ritirare tutto.
   La protesta ha una forza che sale e scende di trimestre in trimestre. Anche quando governano altri, e tu scegli da che parte stare. */
(function(){
const W={lav:1,dip:1,pen:1,pre:.6,stu:.6,agr:.8},CAT=['eco','lav','soc','ist','inf'],n2=v=>Math.abs(v).toFixed(2).replace('.',',');
const gn=g=>{const x=GROUPS.find(q=>q.id===g);return x?x.name.toLowerCase().replace(/\biva\b/,'IVA'):g},cap=s=>s[0].toUpperCase()+s.slice(1),bassa=s=>/^[A-Z]{2}/.test(s)?s:s.replace(/^./,c=>c.toLowerCase());
const duo=L=>L.join(L.some(x=>/ e /.test(x))?', poi ':' e ');
const dem=()=>!S.regime||S.regime==='dem',pm=()=>!!(S.gov&&S.gov.pm===S.me);
const CHI={lav:()=>'i sindacati',dip:()=>'i sindacati del pubblico impiego',pen:()=>'i sindacati dei pensionati',pre:()=>'i sindacati dei precari',stu:()=>'gli studenti',agr:()=>'gli agricoltori',imp:()=>'le associazioni delle imprese'};
const MOD={lav:'lo sciopero generale',dip:'lo sciopero di scuole e uffici',pen:'una grande manifestazione',pre:'lo sciopero',stu:'l’occupazione di scuole e università',agr:'il blocco delle strade con i trattori',imp:'la serrata dei negozi e delle fabbriche'};
/* ---------- quanto fa male, e a chi ---------- */
function dura(l,g0,k){k=k||1;const g=expandG(g0||l.g||{});let s=0,m=0,b=null;const gr=[];Object.entries(W).forEach(([k,w])=>{const v=-(g[k]||0)*w;if(v>.8){s+=v;gr.push(k)}if(v>m){m=v;b=k}});const i=-(g.imp||0);
 if(i>=6*k&&i>m)return {sev:i,chi:'imp',gr:['imp']};return s>=5.5*k&&m>=3.5*k?{sev:s,chi:b,gr:gr.sort((a,c)=>(g[a]||0)-(g[c]||0))}:null}
const adatta=l=>l&&!l.elec&&!l.ct&&!l.revise&&CAT.includes(l.cat);
const libera=()=>!S.pr208||S.pr208.st==='fine'&&S.t-S.pr208.tf>=3;
/* la modifica che toglie più male a chi protesta */
function richiesta(l,gr){try{const a=expandG(l.g||{}),L=COMM204.modifiche(l).map(m=>{const b=expandG(m.L.g||{});return {m,d:gr.reduce((x,g)=>x+((b[g]||0)-(a[g]||0))*(W[g]||1),0)*m.peso}}).sort((x,y)=>y.d-x.d)[0];return L&&L.d>.35?{k:L.m.k,to:L.m.to,t:L.m.t}:null}catch(e){return null}}
const pezzo=id=>(S.pipe||[]).find(x=>x.id===id),viva=p=>p&&p.st!=='fine'&&(p.man||pezzo(p.id)||S.passed.includes(p.id));
function nasce(l,g0,o){if(!S.gov||!dem()||CO().city||!libera())return;const d=dura(l,g0,o&&o.ai?.6:1);if(!d)return;
 S.pr208={id:l.id,n:l.id==='_budget'?'la legge di bilancio':'«'+lawName(l)+'»',sev:+d.sev.toFixed(1),chi:d.chi,gr:d.gr.slice(0,3),f:Math.round(clamp(22+d.sev*2.6+(50-approval())*.4+(S.unrest||0)*.15,20,75)),st:'ann',t:S.t,on:0,...(o||{})};
 logm(cap(CHI[d.chi]())+' annunciano battaglia contro '+S.pr208.n+'.')}
const _pe=pipeEnter;pipeEnter=function(l){const n0=(S.pipe||[]).length,r=_pe.apply(this,arguments);try{if(pm()&&(S.pipe||[]).length>n0&&adatta(l))nasce(l)}catch(e){console.log('208',e.message)}return r};
const _sb=submitBudget;submitBudget=function(d){const b0=S.budgetT,bl={...(S.bl||{})},r=_sb.apply(this,arguments);try{if(pm()&&S.budgetT===S.t&&b0!==S.t){const ch=BL.map(l=>[l.k,((S.bl||{})[l.k]||0)-(bl[l.k]||0)]).filter(x=>Math.abs(x[1])>.01),g=MAN206.gru(ch);const q=dura({id:'_budget',g},g);if(q){const k=ch.map(x=>[x[0],x[1],q.gr.reduce((a,z)=>a+((BLK[x[0]].fx[z]||0)*x[1]),0)]).sort((a,b)=>a[2]-b[2])[0];nasce({id:'_budget',g},g,{man:k&&k[2]<0?[k[0],+(-k[1]*.6).toFixed(3)]:['',0]})}}}catch(e){console.log('208b',e.message)}return r};
/* ---------- il testo cambia davvero ---------- */
function testo(p){const it=pezzo(p.id);if(it)return it.l||it.l0;const b=getLaw(p.id);return b&&S.passed.includes(p.id)?composeLaw(b,S.lawLv&&S.lawLv[p.id],(S.lawCls&&S.lawCls[p.id])||[],AMD[p.id]?{...emDef(p.id),...((S.lawEm&&S.lawEm[p.id])||{})}:null):null}
function cambiaTesto(p,q){if(p.man){const [k,v]=p.man,l=BLK[k];if(!l)return false;S.bl=S.bl||{};S.bl[k]=+((S.bl[k]||0)+v).toFixed(4);S.budget[l.agg]=+(S.budget[l.agg]+v).toFixed(4);satG(MAN206.gru([[k,v]]));econDerived();return true}
 const it=pezzo(p.id);if(it){const c=x=>{const n=COMM204.cambia(x,q);return n||x};it.l0=c(it.l0);if(it.l)it.l=c(it.l);return true}
 if(S.passed.includes(p.id)){const b=getLaw(p.id);if(q.k==='lv')applyLaw(reviseLaw(b,q.to),false);else{S.ui.em={...(S.ui.em||{}),[p.id]:{[q.k]:q.to}};applyLaw(reviseLaw(b),false)}return true}return false}
function ritira(p){if(p.man){const [k,v]=p.man;if(k)cambiaTesto({man:[k,+(v/.6).toFixed(3)]});return}const it=pezzo(p.id);if(it)S.pipe=S.pipe.filter(x=>x!==it);else if(S.passed.includes(p.id)){revertLaw(getLaw(p.id),1);if(S.lawFx)delete S.lawFx[p.id];econDerived()}}
const fine=(p,c)=>{p.st='fine';p.tf=S.t;p.come=c};
const favore=p=>p.gr[0]==='imp'?{lav:1}:{imp:1.5,cet:1};
const sg=(p,v)=>Object.fromEntries(p.gr.map(g=>[g,v]));
/* ---------- le scelte di chi governa ---------- */
function scelte(p){const L=[],q=p.q;
 if(p.man?p.man[0]:q)L.push(['Apri un tavolo: '+(p.man?'restituisci parte dei soldi a '+bassa(BLK[p.man[0]].nm.replace(/\s*\([^)]*\)/,'')):bassa(q.t)),()=>{cambiaTesto(p,q);satG(sg(p,2));S.sat.imp=clamp(S.sat.imp-1,0,100);ch(S.me,.03);fine(p,'accordo');return 'Dopo una notte di trattativa si firma. Il testo cambia, '+CHI[p.chi]()+' fermano la protesta.'}]);
 const c=p.on>1?.16:.1;L.push(['Lascia il testo e paga un aiuto a chi ci perde ('+n2(c)+'% del PIL per un anno)',()=>{tempCost(c,4);const ok=RNG()<clamp(.75-p.f/160,.2,.7);satG(sg(p,ok?2:.8));if(ok){fine(p,'aiuto');return 'L’aiuto basta: la maggior parte torna al lavoro, le piazze si svuotano.'}p.f=Math.max(15,p.f-10);p.st='dura';return 'I soldi dividono il fronte, ma i più decisi restano in piazza.'}]);
 L.push(['Tira dritto',()=>{const k=p.sev/10*(p.on>1?1.3:1);E().dem-=.07*k;satG({...sg(p,-1.2*k),...favore(p)});S.unrest=clamp((S.unrest||8)+5*k,0,100);govPartners().forEach(x=>{if(x!==S.me&&S.gov.psat[x]!=null)S.gov.psat[x]=clamp(S.gov.psat[x]-((S.P[x].pos[0]<0)===(p.chi!=='imp')?2.5:.5),0,100)});if(E().def>3)M().prem-=3;p.f=clamp(p.f+RNG()*14-6,10,100);p.st='dura';return cap(MOD[p.chi])+' ferma mezzo Paese. Tu non cambi una riga: se reggi, la protesta può spegnersi, oppure crescere.'}]);
 L.push([p.man?'Ritira i tagli contestati':'Ritira la legge',()=>{ritira(p);satG(sg(p,2.5));ch(S.me,-.22);S.unity=clamp(S.unity-3,0,100);fine(p,'ritiro');return 'Hanno vinto loro. In piazza si festeggia, nel tuo partito molti si chiedono a che cosa serva governare.'}]);return L}
/* ---------- da che parte stai, se governano altri ---------- */
const socio=()=>!!(S.gov&&(S.gov.cab.includes(S.me)||S.gov.sup.includes(S.me)));
function parti(p){return [['Vai in piazza con loro',()=>{p.gr.slice(0,2).forEach(g=>gm(S.me,g,.03));gm(S.me,p.chi==='imp'?'lav':'imp',-.02);S.unrest=clamp((S.unrest||8)+2,0,100);if(socio()&&S.gov.psat[S.me]!=null){S.gov.psat[S.me]=clamp(S.gov.psat[S.me]-8,0,100);return 'Sfili contro il tuo stesso governo. Chi protesta applaude, gli alleati molto meno.'}return 'Le tue bandiere sono in mezzo alle altre. Chi ci perde se ne ricorderà.'}],
 ['Proponi una mediazione: '+(p.q?bassa(p.q.t):'un aiuto a chi ci perde'),()=>{const ok=RNG()<(socio()?.5:.25);ch(S.me,ok?.14:.05);if(ok&&p.bil){const m=S.man206;if(p.q&&m&&!m.ok){const o={};m.v.concat(p.q.man).forEach(([k,v])=>o[k]=+((o[k]||0)+v).toFixed(3));m.v=Object.entries(o).filter(x=>Math.abs(x[1])>.004)}gm(S.me,p.gr[0],.015);return 'Il governo corregge la manovra come chiedevi. Il merito, in parte, è tuo.'}if(ok){const it=(S.apipe||[]).find(x=>x.id===p.id);if(it&&p.q){const n=COMM204.cambia(it.l,p.q);if(n)it.l=n}gm(S.me,p.gr[0],.015);return 'Il governo prende la tua proposta per chiudere la partita. Il merito, in parte, è tuo.'}return 'Il governo ringrazia e va avanti. Almeno hai parlato di soluzioni.'}],
 [p.bil?'Difendi la manovra':'Difendi la riforma',()=>{(p.chi==='imp'?['lav','dip']:['imp','cet']).forEach(g=>gm(S.me,g,.02));gm(S.me,p.gr[0],-.03);try{bump(S.me,S.gov.pm,8)}catch(e){}return 'Dici che prima o poi qualcuno doveva farla. Il governo apprezza, la piazza ti fischia.'}]]}
/* le etichette restano quelle viste, anche dopo la scelta */
const etichette=f=>{const p=S.pr208;if(!p)return [['Continua',()=>'']];const L=f(p),v=p.vo;return v&&p.vt===p.on?v.map((t,i)=>[t,(L.find(x=>x[0]===t)||L[i]||L[0])[1]]):L};
const ev=(id,f,t,tx)=>GEV.push({id,cat:'eco',cond:()=>false,get t(){return t(S&&S.pr208||{n:'',chi:'lav'})},tx:()=>tx(S.pr208||{n:'',chi:'lav',gr:['lav']}),get ch(){return etichette(f)}});
ev('pr208',scelte,p=>p.on>1?'Il Paese è fermo':'La protesta',p=>p.on>1?'La protesta contro '+p.n+' è cresciuta. '+cap(CHI[p.chi]())+' sono di nuovo in strada e i giornali non parlano d’altro. Che cosa fai?':cap(CHI[p.chi]())+' proclamano '+MOD[p.chi]+' contro '+p.n+'. A perderci sono soprattutto '+duo(p.gr.slice(0,2).map(gn))+'. Forza della protesta: '+Math.round(p.f)+' su 100.');
ev('pr208_o',parti,p=>'In piazza contro il governo',p=>cap(CHI[p.chi]())+' proclamano '+MOD[p.chi]+' contro '+p.n+(p.bil?'':', la riforma del governo')+'. Da che parte stai?');
function mostra(id,f){const p=S.pr208;p.on++;p.vt=p.on;p.vo=f(p).map(x=>x[0]);if(S.modal)S.queue.push({kind:'evq',id,ek:id==='pr208'?'g':'o'});else openEvent(evById(id),id==='pr208'?'g':'o')}
/* i tagli della manovra altrui: protesta chi perde di più */
const PESI={...W,imp:1};
function taglioAI(m){const g=MAN206.gru(m.v),x=Object.entries(PESI).map(([k,w])=>[k,-(g[k]||0)*w]).sort((a,b)=>b[1]-a[1]);if(x[0][1]<.59)return null;
 const gr=x.filter(y=>y[1]>.3).slice(0,2).map(y=>y[0]),male=m.v.map(([k,v])=>[k,v,gr.reduce((a,z)=>a+(MAN206.gru([[k,v]])[z]||0),0)]).sort((a,b)=>a[2]-b[2])[0];if(!male||male[2]>=0)return null;
 const r=[male[0],+(-male[1]/2).toFixed(3)],c=m.v.filter(y=>y[0]!==r[0]).map(([k,v])=>[k,+(-v/2).toFixed(3)]).find(y=>Math.abs(MAN206.netto([r,y]))<.002);
 return {chi:x[0][0],gr,sev:+(4+x[0][1]*2).toFixed(1),q:c?{t:'dimezzare '+(BLK[r[0]].agg==='tax'||/^(iva|tl|pat)_/.test(r[0])?'l’aumento su ':'il taglio a ')+'«'+BLK[r[0]].nm.replace(/\s*\([^)]*\)/,'')+'»',man:[r,c]}:null}}
function protestaManovra(){const m=S.man206;if(!m||m.ok||m.t!==S.t||pm()||!dem()||CO().city||S.pr208&&(S.pr208.st!=='fine'||S.t-S.pr208.t<5))return;const d=taglioAI(m);if(!d||RNG()>(d.sev>=6?.7:.4))return;
 S.pr208={id:'_budget',n:'la legge di bilancio',ai:1,bil:1,sev:d.sev,chi:d.chi,gr:d.gr,q:d.q,f:Math.round(clamp(24+d.sev*2.6+(50-approval())*.4,20,75)),st:'ann',t:S.t,on:0};logm(cap(CHI[d.chi]())+' annunciano battaglia contro la legge di bilancio.')}
/* ---------- trimestre per trimestre ---------- */
function passo(){const p=S.pr208;if(!p||p.st==='fine'||!S.gov||S.screen==='campaign')return;if(!dem()){fine(p,'regime');return}
 if(p.ai){if(p.st==='ann'){p.st='visto';mostra('pr208_o',parti);p.scad=S.t+1}else if(S.t>=p.scad)fine(p,'passata');return}
 if(!pm()){fine(p,'caduta');return}if(!viva(p)){if(p.on)logm('Finisce la protesta contro '+p.n+': il testo non c’è più.');fine(p,'sparita');return}
 if(p.st==='ann'){if(S.t<=p.t)return;if(!p.man){const l=testo(p);if(!l){fine(p,'sparita');return}const d=dura(l);if(!d&&p.sev>0){logm('Il testo di '+p.n+' è cambiato: la protesta rientra prima di cominciare.');fine(p,'rientrata');return}p.q=richiesta(l,p.gr)}mostra('pr208',scelte);return}
 if(p.st==='dura'){const a=approval();p.f=clamp(p.f+RNG()*24-14+(a<38?8:a>52?-7:-1)+(p.sev-8)*.5,0,100);
  if(p.f<24){ch(S.me,.12);S.unity=clamp(S.unity+2,0,100);S.unrest=clamp((S.unrest||8)-6,0,100);logm('La protesta contro '+p.n+' si spegne: hai tenuto il punto e qualcuno te lo riconosce.');fine(p,'vinta');return}
  if(p.f>62&&p.on<2){if(!p.man){const l=testo(p);p.q=l?richiesta(l,p.gr):null}mostra('pr208',scelte);return}
  satG(sg(p,-.5));E().dem-=.02;if(S.t-p.t>=6){logm('Dopo mesi di cortei la protesta contro '+p.n+' si esaurisce senza un accordo.');fine(p,'esaurita')}}}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&!S.over){if(S.gov&&S.screen!=='campaign')protestaManovra();passo()}}catch(e){console.log('208q',e.message)}return r};
const _pa=proposeLawAI;proposeLawAI=function(l){const n0=(S.apipe||[]).length,r=_pa.apply(this,arguments);try{const it=(S.apipe||[]).length>n0?S.apipe[S.apipe.length-1]:null;if(it&&!pm()&&adatta(it.l)&&(!S.pr208||S.t-S.pr208.t>=5)&&RNG()<.75){nasce(it.l,null,{ai:1});const p=S.pr208;if(p&&p.ai&&p.id===it.l.id&&p.t===S.t)p.q=richiesta(it.l,p.gr)}}catch(e){console.log('208a',e.message)}return r};
/* ---------- dove si vede ---------- */
const barra=p=>`<div class="row sp" style="gap:8px;margin-top:6px"><span class="note">Protesta: ${esc(CHI[p.chi]())}</span><b class="mono ${p.f>55?'ko':''}">forza ${Math.round(p.f)}</b></div>`;
const _pc=pipeCard;pipeCard=function(it){const h=_pc.apply(this,arguments),p=S.pr208;if(!p||p.ai||p.st==='fine'||p.id!==it.id)return h;const i=h.indexOf('</p>');return i<0?h:h.slice(0,i+4)+(p.st==='ann'?`<p class="note wa" style="margin:4px 0">${esc(cap(CHI[p.chi]()))} preparano una protesta: il prossimo trimestre dovrai scegliere. Cambiare il testo ora può evitarla.</p>`:barra(p))+h.slice(i+4)};
const _ti=todoItems;todoItems=function(){const L=_ti.apply(this,arguments);try{const p=S.pr208;if(p&&!p.ai&&p.st==='dura'&&pm())L.push(['dn','Protesta in corso contro '+p.n+': forza '+Math.round(p.f)+' su 100.','leg','Vedi le leggi'])}catch(e){}return L};
window.PROT208={protestaManovra,taglioAI,dura,nasce,richiesta,scelte,parti,passo,testo,cambiaTesto,CHI,MOD,adatta};
GUIDE131.push(()=>[['Le proteste sulle riforme dure','Se una legge o la manovra toglie molto a lavoratori, pensionati, dipendenti pubblici, studenti, agricoltori o imprese, chi ci perde si organizza. Hai un trimestre per ammorbidire il testo, poi scegli: aprire un tavolo e cambiare una voce, pagare un aiuto, tirare dritto o ritirare tutto. Tirare dritto costa consensi e un po’ di crescita, ma se reggi la protesta si spegne e ti rispettano di più; se cresce, il Paese si ferma e devi scegliere di nuovo. Quando governano altri, decidi da che parte stare.']]);
})();
