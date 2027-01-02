/* ===== v141: schermate più leggere — una riga per argomento con il dato che conta, i dettagli si aprono al tocco ===== */
(function(){
const E_=s=>esc(s),R=Math.round;
if(typeof document!=='undefined'&&document.createElement&&document.head){const st=document.createElement('style');st.id='fold128';st.textContent=`
.fd128{border-top:1px solid var(--line)}.fd128:first-of-type{border-top:0}
.fd128>summary{display:flex;align-items:center;gap:10px;min-height:58px;padding:9px 0;cursor:pointer;list-style:none}
.fd128>summary::-webkit-details-marker{display:none}
.fd128>summary::after{content:'›';flex:none;font-size:22px;line-height:1;color:var(--muted);transition:transform .15s}
.fd128[open]>summary::after{transform:rotate(90deg)}
.fd128>summary>span:first-child{flex:1;min-width:0}
.fd128>summary b{display:block;font-size:15.5px;line-height:1.3}
.fd128>summary small{display:block;font-size:13px;line-height:1.35;color:var(--muted);overflow-wrap:anywhere}
.fd128>summary .chip{flex:none}
.fd128>.fb{padding:2px 0 16px}
.fd128>.fb p.note,.fd128>.fb div.note{background:none;border:0;border-radius:0;padding:0;font-size:13px;line-height:1.45;color:var(--muted)}
.chip.wa{color:var(--warn);background:color-mix(in srgb,var(--warn) 14%,var(--surface));border-color:transparent}
.list128{padding-top:12px;padding-bottom:4px}.list128>h3{margin-bottom:2px}
.fd128.in>summary{min-height:48px}
.rel128 .btn{padding:8px 10px;min-height:46px}.rel128 .stack>.btn>span.row,.rel128 .stack>.btn b.row{display:flex!important;flex-wrap:nowrap;align-items:center;color:var(--ink)}.rel128 .stack>.btn b.row{font-size:14.5px;text-align:left}.rel128 .stack>.btn b.row>span{display:inline}.rel128 .btn .mono{flex:none;font-size:12.5px}
.rd128{border:2px solid var(--accent);border-top:0;border-radius:0 0 8px 8px;padding:12px;margin:-8px 0 6px}
.td128{gap:10px;align-items:center;border-top:1px solid var(--line);padding:9px 0;flex-wrap:nowrap}.td128:first-of-type{border-top:0}.td128>span{flex:1;min-width:0;line-height:1.4}.td128 .chip{margin-right:4px}.td128 .btn{flex:none}
.dos128{gap:8px;align-items:center;flex-wrap:nowrap;border-top:1px solid var(--line);padding-top:8px}.dos128>span:first-child{min-width:0}.dos128>span:last-child{flex:none;flex-wrap:wrap;justify-content:flex-end;max-width:60%}
@media (max-width:430px){.subtabs{gap:5px}.subtabs{gap:4px}.subtabs .stab{padding:8px 8px;font-size:13.5px}}
@media (prefers-reduced-motion:reduce){.fd128>summary::after{transition:none}}
`;document.head.appendChild(st)}
/* riquadri di primo livello, con la posizione nel testo */
function split(h){const out=[],re=/<div\b[^>]*>|<\/div>/g;let m,d=0,st=-1;
 while((m=re.exec(h))){if(m[0][1]!=='/'){d++;if(st<0&&/class="card[\s"]/.test(m[0])){st=m.index;d=1}}else{d--;if(st>=0&&d===0){const x=h.slice(st,re.lastIndex);out.push({a:st,b:re.lastIndex,x,t:((/<h3[^>]*>([\s\S]*?)<\/h3>/.exec(x)||[])[1]||'').replace(/<[^>]+>/g,'').trim()});st=-1}}}
 return out}
const low=()=>[...(S.cur||[])].sort((a,b)=>a.sat-b.sat)[0],tone=(v,bad,wa)=>v<bad?'dn':v<wa?'wa':'';
const n1=(x,re)=>{const m=re.exec(x);return m?m[1].replace(/<[^>]+>/g,'').trim():''};
/* m titolo del riquadro · k chiave · t titolo breve · s riassunto: [testo, avviso] */
const IT=[
 {m:/^L’impegno con il partito/,k:'conto',s:()=>['Il tuo obiettivo per le prossime elezioni','wa']},
 {m:/^Il partito ti giudica/,k:'giud',s:x=>/Hai promesso risultati/.test(x)?['Hai promesso risultati: guarda la scadenza','dn']:/class="card" style="border-color:var\(--bad\)"/.test(x)?['Sei sotto la soglia: possono chiederti conto','dn']:/<b class="ko">/.test(x)?['Un indicatore è in allarme','wa']:['Nessun allarme','']},
 {m:/^Le persone intorno a te/,k:'pers',s:()=>{const L=S.ppl||[],p=[...L].filter(p=>p.plot>=40).sort((a,b)=>b.plot-a.plot)[0],h=L.find(p=>p.her);return [p?p.n+' si muove contro di te':L.length+' figure, nessuna trama'+(h?' · erede: '+h.n:''),p?(p.plot>=65?'dn':'wa'):'']}},
 {m:/^Il tuo sfidante interno/,k:'sfid',s:()=>[S.rival.name+' · forza '+R(S.rival.str)+' su 100',S.rival.str>=65?'dn':S.rival.str>=45?'wa':'']},
 {m:/^Le correnti di/,k:'corr',t:'Le correnti',s:()=>{const c=low();return ['Unità '+R(S.unity)+(c?' · la meno contenta: '+c.name+', '+R(c.sat):''),S.unity<25||(c&&c.sat<20)?'dn':S.unity<38||(c&&c.sat<35)?'wa':'']}},
 {m:/^Il tuo gruppo parlamentare/,k:'grup',s:()=>{const L=S.mps||[];return [L.length+' parlamentari · fedeltà media '+fmt1(L.reduce((a,m)=>a+m.loy,0)/(L.length||1))+' su 5','']}},
 {m:/^La carta d’identità/,k:'iden',s:()=>INDIC202.riga()},
 {m:/^Com’è fatto il partito/,k:'orga',s:()=>{const o=ORG121.get(S.me);return ['Radicamento '+R(o.rad)+' · credibilità '+R(o.cre),o.cre<25?'dn':o.cre<35||o.rad<25?'wa':'']}},
 {m:/^Il tuo leader/,k:'lead',s:()=>[me().leader+' · carisma '+fmt1(me().ch),'']},
 {m:/^Le promesse/,k:'prom',s:()=>{const L=S.prog&&S.prog.list;if(!L)return ['Si presentano in campagna elettorale',''];const k=L.filter(i=>/^kept/.test(promStatus(i))).length,b=L.filter(i=>/^broken/.test(promStatus(i))).length;return [k+' mantenute su '+L.length+(b?' · '+b+(b===1?' tradita':' tradite'):''),b?'wa':'']}},
 {m:/^Sul territorio/,k:'terr',s:()=>{const L=Object.entries(S.seg.loc).sort((a,b)=>a[1]-b[1]),n=id=>(CO().regions.find(r=>r.id===id)||{name:''}).name;return ['Radicamento medio '+R(L.reduce((a,x)=>a+x[1],0)/L.length)+' · il più debole: '+n(L[0][0])+', '+R(L[0][1]),'']}},
 {m:/^Obiettivi di carriera/,k:'obie',s:()=>[Object.keys(S.goalsDone||{}).length+' raggiunti su '+(S.goals||[]).length,'']},
 {m:/^Carriera$/,k:'carr',t:'La tua carriera',s:()=>[fmt0(careerScore())+' punti storici','']},
 {m:/^Piazza e potere/,k:'piaz',s:()=>['Tensione sociale '+R(S.unrest||0)+' su 100',S.unrest>60?'dn':S.unrest>40?'wa':'']},
 {m:/^Indipendenza regionale/,k:'indi',s:x=>S.sec?['Una secessione è in corso','dn']:[n1(x,/<b>([^<]*)<\/b>/)+' · sostegno '+(n1(x,/indipendenza: (?:<b>)?(\d+)%/)||'?')+'%','']},
 {m:/^Riconoscimento internazionale/,k:'rico',s:()=>[R(S.recog)+' su 100','']},
 /* Oggi */
 {m:/^(La m|M)aggioranza$/,k:'magg',t:'La maggioranza',s:()=>{const L=govPartners().filter(p=>S.gov.psat&&S.gov.psat[p]!=null).sort((a,b)=>S.gov.psat[a]-S.gov.psat[b]),p=L[0],v=p&&S.gov.psat[p],mine=S.gov.pm===S.me;return [p?(L.length>1?'La fiducia più bassa: ':'Fiducia: ')+pn(p)+', '+R(v):'Un partito solo al governo',mine&&p?tone(v,28,42):'']}},
 {m:/^Consiglio dei ministri/,k:'cons',s:()=>{const L=Object.values(S.gov.team||{});return [L.length+' ministeri · capacità media '+fmt1(L.reduce((a,x)=>a+x.comp,0)/(L.length||1))+' su 5','']}},
 {m:/^Quirinale e calendario/,k:'quir',s:x=>[n1(x,/<div class="lbl">([^<]*)<\/div>/)||'Le prossime scadenze','']},
 {m:/^In sintesi/,k:'sint',t:'L’economia in sintesi',s:()=>['Crescita '+fmt1(E().g)+'% · disoccupazione '+fmt1(E().u)+'% · deficit '+fmt1(E().def)+'%','']},
 {m:/^Ultime notizie/,k:'noti',s:()=>{const l=(S.log||[])[0];return [l?l.s.length>70?l.s.slice(0,68).replace(/\s\S*$/,'')+'…':l.s:'','']}},
 /* Costituzione */
 {m:/^Forma dello Stato/,k:'form',s:x=>[n1(x,/<b[^>]*>([^<]*)<\/b>/),'']},
 {m:/^L’ordinamento oggi/,k:'ordi',s:()=>['Governo, Camere, sfiducia, età di voto, referendum','']},
 {m:/^Come si cambia la Costituzione/,k:'come',s:()=>['Passaggi e maggioranze che servono','']},
 {m:/^Numero dei parlamentari/,k:'nume',s:()=>['Oggi '+CS()+(CO().bicam&&SEN()?' deputati e '+CS2()+' senatori':' seggi'),'']},
 {m:/^Referendum propositivo/,k:'refp',s:()=>['Raccogli firme su una legge, anche dall’opposizione','']},
 {m:/^Scrivi un articolo/,k:'scri',s:x=>[/Ancora nessun articolo/.test(x)?'Inventa una riforma con le tue regole':'Le riforme che hai scritto tu','']},
 {m:/^Riforme autoritarie/,k:'auto',s:x=>['Indice di libertà: '+(n1(x,/Indice di libertà: <b>([^<]*)</)||'')+' · '+R(S.auth||0)+' su 100',S.auth>=50?'dn':S.auth>=15?'wa':'']},
 /* Dati */
 {m:/^Andamento$/,k:'anda',t:'Andamento dei sondaggi',s:()=>['Trimestre per trimestre','']},
 {m:/^Se si votasse oggi/,k:'sevo',s:()=>['I seggi con i sondaggi di oggi','']},
 {m:/^Mappa$/,k:'mapp',t:'Mappa',s:()=>['Il voto zona per zona','']},
 {m:/^Coalizioni$/,k:'coal',s:()=>['Quali maggioranze sarebbero possibili','']},
 {m:/^Governi regionali/,k:'regi',s:()=>['Chi governa i territori','']},
 {m:/^Il Parlamento oggi/,k:'parl',s:()=>['I seggi in carica','']},
 /* Media ed Esteri */
 {m:/^Le testate e te/,k:'test',s:()=>{const L=Object.entries(S.press||{}).sort((a,b)=>a[1]-b[1]);return [L.length?'La più ostile: '+L[0][0]+', la più vicina: '+L[L.length-1][0]:'Come ti trattano i giornali','']}},
 {m:/^Istituti di sondaggio/,k:'isti',s:()=>['La media ti dà al '+fmt1(((S.lastPoll||{})[S.me]||0)*100)+'%','']},
 {m:/^Personaggi$/,k:'char',s:()=>['Chi incontrerai in dossier, scioperi e inchieste','']},
 {m:/^Unione europea/,k:'ue',s:()=>[S.eu?'Rapporto con Bruxelles: '+R(S.eu.rel)+' su 100':'Partiti e Parlamento europeo',S.eu&&S.eu.rel<25?'dn':S.eu&&S.eu.rel<38?'wa':'']},
 {m:/^Organismi internazionali/,k:'orgi',s:x=>{const n=(x.match(/>Membro</g)||[]).length,p=/Nessuna direttiva in sospeso/.test(x);return ['Membro di '+n+(n===1?' organismo':' organismi')+(p?'':' · direttive da recepire'),p?'':'wa']}},
 /* Campagna: programma */
 {m:/^La tua coalizione/,k:'cco',s:()=>{const L=myCoal().filter(p=>p!==S.me);return L.length?['Con '+L.map(pn).join(', '),'']:['Nessun alleato: le liste si chiudono questa settimana','wa','Da decidere']}},
 {m:/^(Programma elettorale|Il tuo programma)/,k:'cpr',s:()=>S.prog&&S.prog.t===S.t?[S.prog.list.length+' promesse agli elettori','']:['Fino a '+PROG_MAX+' promesse agli elettori','wa','Da decidere']},
 {m:/^Le tue liste/,k:'cli',s:()=>S.camp.lists?[{con:'Gli uscenti confermati',rin:'Volti nuovi',fed:'Le persone più fedeli'}[S.camp.lists],'']:['Chi candidi: si sceglie solo questa settimana','wa','Da decidere']},
 {m:/^(Che campagna vuoi fare|Strategia)/,k:'cst',s:()=>S.camp.style?[CSTY[S.camp.style][0],'']:['Cambia il rendimento di tutte le azioni','wa','Da decidere']},
 {m:/^Slogan/,k:'csl',s:()=>CM().slog!=null?[CM_SLOG[CM().slog][0],'']:['Rende un po’ ogni settimana','wa','Da decidere']},
 {m:/^Posizionamento/,k:'cpo',s:()=>[AXES.map((a,i)=>a+' '+(me().pos[i]>0?'+':'')+me().pos[i]).join(' · '),'']}];
const find=t=>IT.find(i=>i.m.test(t));
const WORD={dn:'Attenzione',wa:'Da seguire'};
/* una voce chiusa contiene comunque tutto: i pulsanti restano nella pagina */
function row(i,c){let s=['',''];try{s=i.s(c.x)||s}catch(e){console.log('128',i.k,e.message)}const F=(S.ui&&S.ui.fold)||{},open=F[i.k]!=null?!!F[i.k]:s[1]==='dn';
 const body=c.x.replace(/^<div\b[^>]*>/,'').replace(/<\/div>$/,'').replace(/<h3[^>]*>[\s\S]*?<\/h3>/,'');
 /* le classi proprie del riquadro restano, altrimenti perde il suo stile */
 const cls=((/^<div\b[^>]*class="([^"]*)"/.exec(c.x)||[])[1]||'').split(/\s+/).filter(x=>x&&!['card','span'].includes(x)).join(' ');
 return `<details class="fd128" ${open?'open':''}><summary data-a="fold128" data-v="${i.k}"><span><b>${E_(i.t||c.t)}</b><small>${E_(s[0]||'')}</small></span>${s[1]?`<span class="chip ${s[1]}">${s[2]||WORD[s[1]]}</span>`:''}</summary><div class="fb ${cls}">${body}</div></details>`}
const list=(title,rows,cls)=>rows.length?`<div class="card list128 ${cls||''}"><h3>${title}</h3>${rows.join('')}</div>`:'';
/* toglie dal testo i riquadri conosciuti e li restituisce a parte */
function pull(h,keys){const got={},C=split(h).filter(c=>c.t).map(c=>({c,i:find(c.t)})).filter(o=>o.i&&keys.includes(o.i.k)&&!got[o.i.k]&&(got[o.i.k]=o));
 C.sort((a,b)=>b.c.a-a.c.a).forEach(o=>{h=h.slice(0,o.c.a)+h.slice(o.c.b)});return [h.replace(/<div class="grid g2">\s*<\/div>/g,''),got]}
/* prima le voci con un avviso */
const rows=(got,keys)=>{const w=h=>/<span class="chip dn">Attenzione/.test(h.slice(0,900))?0:/<span class="chip wa">/.test(h.slice(0,900))?1:2;return keys.filter(k=>got[k]).map(k=>row(got[k].i,got[k].c)).map((h,n)=>[h,w(h),n]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0])};
const inject=(h,x)=>{const i=h.lastIndexOf('</div>');return /<div class="grid g2">/.test(h)&&i>=0?h.slice(0,i)+x+h.slice(i):h+'<div class="grid g2" style="align-items:start">'+x+'</div>'};

/* ---------- Partito ---------- */
const PA=[['La tua segreteria',['terr']],['Chi conta nel partito',['conto','giud','pers','sfid','corr','grup']],['Il tuo partito',['iden','orga','lead','prom']],['La tua storia',['obie','carr']],['Piazza e territori',['piaz','indi','rico']]];
const _pt=partyTab;partyTab=function(){const h0=_pt.apply(this,arguments)+(window.INDIC202?INDIC202.carta():'');try{const [h,g]=pull(h0,PA.flatMap(x=>x[1]));return inject(h,PA.map(([t,k])=>list(t,rows(g,k))).join(''))}catch(e){console.log('128 par',e.message);return h0}};
/* il gruppo parlamentare: righe basse, prima i più in vista */
const _mc=mpsCard;mpsCard=function(){const h=_mc.apply(this,arguments);if(!h)return h;try{const note=(/<p class="note"[\s\S]*?<\/p>/.exec(h)||[''])[0],L=S.mps,free=Object.keys(MPROLE).some(r=>!L.some(x=>x.role===r)),v=m=>(m.role?20:0)+(m.star?10:0)+m.sk,all=S.ui.mp128;
 const P=L.map((m,i)=>[m,i]).sort((a,b)=>v(b[0])-v(a[0])).slice(0,all?12:5);
 return `<div class="card span"><h3>Il tuo gruppo parlamentare</h3>${note}${P.map(([m,i])=>`<div class="row sp" style="gap:8px;align-items:center;border-top:1px solid var(--line);padding:8px 0"><span style="min-width:0"><b>${E_(m.n)}</b>${m.role?` <span class="chip up">${MPROLE[m.role]}</span>`:m.star?' <span class="chip">promessa</span>':''}<br><small class="muted">${E_(((S.cur||[]).find(k=>k.id===m.cur)||{name:''}).name)} · ${R(m.age)} anni<br>Capacità ${m.sk} · fedeltà ${m.loy}</small></span>${m.role?`<button class="btn sm" style="flex:none" data-a="mp" data-v="down:${i}">Togli</button>`:`<button class="btn sm" style="flex:none" data-a="mp" data-v="promo:${i}" ${!free||S.cap<1?'disabled':''}>Incarico · 1</button>`}</div>`).join('')}${L.length>5?`<button class="btn sm" style="margin-top:8px" data-a="mp128">${all?'Mostra solo i primi':'Mostra altri '+Math.min(7,L.length-5)}</button>`:''}</div>`}catch(e){console.log('128 mps',e.message);return h}};
/* ---------- Oggi ---------- */
const OG=['magg','cons','sint','quir','noti'];
/* la linea del partito si cambia di rado: si apre quando serve */
function line(h){const a=h.search(/<div class="lbl"[^>]*>La tua linea/);if(a<0)return h;const c=split(h).find(c=>c.a<a&&c.b>a);if(!c)return h;const b=c.b-6,x=h.slice(a,b),o=(x.match(/<div\b/g)||[]).length,z=(x.match(/<\/div>/g)||[]).length;if(o!==z)return h;const open=S.ui.fold&&S.ui.fold.line;
 return h.slice(0,a)+`<details class="fd128 in" ${open?'open':''}><summary data-a="fold128" data-v="line"><span><b>La tua linea</b><small>Dove si colloca il partito su economia, valori e identità</small></span></summary><div class="fb">${x}</div></details>`+h.slice(b)}
const how=h=>h.replace(/<p class="note"[^>]*>(Ogni iniziativa si può fare una volta a trimestre[\s\S]*?)<\/p>/,(m,x)=>det('azio','Come funzionano le azioni','',`<p class="note">${x}</p>`));
function today(h0){try{let [h,g]=pull(how(line(h0)),OG);const L=list('Il quadro',rows(g,OG));if(!L)return h0;const C=split(h),z=C[C.length-1];return z?h.slice(0,z.b)+L+h.slice(z.b):h+L}catch(e){console.log('128 oggi',e.message);return h0}}
const _gp=govPan;govPan=function(){const h=_gp.apply(this,arguments);return S&&S.tab==='pan'?today(h):h};
const _ra=renderAI;renderAI=function(){const h=_ra.apply(this,arguments);return S&&S.tab==='pan'&&S.gov?today(h):h};
/* ---------- Costituzione ---------- */
const CO_=['form','ordi','come','nume','refp','scri','auto'];
const _ct=constTab;constTab=function(){const h0=_ct.apply(this,arguments);try{let h=h0,au='';const a=h.indexOf('<div class="card span"><h3>Riforme autoritarie');if(a>=0){const c=split(h.slice(a))[0];if(c&&c.a===0){au=c.x;h=h.slice(0,a)+h.slice(a+c.b)}}
 const [r,g]=pull(h,CO_);if(au)g.auto={i:find('Riforme autoritarie'),c:{t:'Riforme autoritarie',x:au}};return r.replace('<h3 style="margin:16px 0 4px">Riforme possibili','<h3 style="margin:4px 0 4px">Riforme possibili')+'<div style="height:14px"></div>'+list('Regole e strumenti',rows(g,CO_))}catch(e){console.log('128 cos',e.message);return h0}};
/* ---------- Dati, sezione Voto ---------- */
const DA=['anda','sevo','coal','mapp','regi','parl'];
const _et=electTab;electTab=function(){const h0=_et.apply(this,arguments);try{const [h,g]=pull(h0,DA);const L=rows(g,DA);return L.length?inject(h,list('Nel dettaglio',L)):h0}catch(e){console.log('128 dati',e.message);return h0}};
/* ---------- Media ed Esteri: in alto le azioni, il resto in elenco ---------- */
const later=(f,keys,title)=>function(){const h0=f.apply(this,arguments);try{const [h,g]=pull(h0,keys),L=rows(g,keys);return L.length?inject(h,list(title,L)):h0}catch(e){console.log('128',title,e.message);return h0}};
mediaTab=later(mediaTab,['test','isti','char'],'Da consultare');fpTab=later(fpTab,['ue','orgi'],'Europa e organismi');
/* ---------- Rapporti: la scheda del partito si apre sotto il suo nome, non in fondo alla pagina ---------- */
const bal=x=>(x.match(/<div\b/g)||[]).length===(x.match(/<\/div>/g)||[]).length;
const det=(k,t,s,x)=>`<details class="fd128 in" ${S.ui.fold&&S.ui.fold[k]?'open':''}><summary data-a="fold128" data-v="${k}"><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span></summary><div class="fb">${x}</div></details>`;
const _rt=rapTab;rapTab=function(){const h0=_rt.apply(this,arguments);try{const C=split(h0),li=C.findIndex(c=>c.t==='I tuoi rapporti'),A=C[li],D=C[li+1];if(!A||!D)return h0;const sel=(/data-v="polem:([A-Za-z0-9_]+)"/.exec(D.x)||[])[1],open=S.ui.rapSel===sel;
 let d=D.x.replace(/^<div\b[^>]*>/,'').replace(/<\/div>$/,'');
 const a=d.indexOf('</div></div></div>')+18,b=d.indexOf('<div class="row sp" style="margin-top:10px"><span>Rapporto con te');if(a>18&&b>a&&bal(d.slice(a,b))&&d.slice(a,b).trim())d=d.slice(0,a)+det('rell','Il partito e chi lo guida','Idee, forza, elettori, correnti e leader',d.slice(a,b))+d.slice(b);
 const o=d.search(/<div class="lbl"[^>]*>I suoi rapporti con gli altri/);if(o>=0&&bal(d.slice(o)))d=d.slice(0,o)+det('relo','I suoi rapporti con gli altri partiti','',d.slice(o).replace(/^<div class="lbl"[^>]*>[^<]*<\/div>/,''));
 let l=A.x.replace('class="card"','class="card span rel128"').replace('Tocca un partito per trattare.','Tocca un partito per trattare.');const i=l.indexOf('data-a="rapsel" data-v="'+sel+'"'),e=l.indexOf('</button>',i)+9;if(i<0||e<9)return h0;if(!open)l=l.slice(0,i).replace(/on" $/,'" ')+l.slice(i);
 const e2=l.indexOf('</button>',l.indexOf('data-a="rapsel" data-v="'+sel+'"'))+9;l=l.slice(0,e2)+`<div class="rd128" ${open?'':'hidden'}>${d}</div>`+l.slice(e2);
 return h0.slice(0,A.a)+l+h0.slice(A.b,D.a)+h0.slice(D.b)}catch(e){console.log('128 rap',e.message);return h0}};
/* ---------- Da fare ora: testo largo, una sola voce sulla manovra, prima le urgenti ---------- */
const _ti=todoItems;todoItems=function(){let L=_ti.apply(this,arguments);if(L.some(x=>/sessione di bilancio/.test(x[1])))L=L.filter(x=>!/^La manovra va approvata entro/.test(x[1]));const w=x=>x[0]==='dn'?0:x[0]==='ok'?2:1;return L.map((x,i)=>[x,w(x),i]).sort((a,b)=>a[1]-b[1]||a[2]-b[2]).map(x=>x[0])};
const _tc=todoCard;todoCard=function(){return _tc.apply(this,arguments).replace(/<div class="row" style="gap:8px;align-items:flex-start;margin:8px 0">(<span class="chip[^>]*>[^<]*<\/span>)<span style="flex:1">([^<]*)<\/span>/g,'<div class="row td128"><span>$1 $2</span>')};
/* ---------- Campagna: programma a elenco, dossier su una riga ---------- */
const _cp=cmTabPro;cmTabPro=function(){const h0=_cp.apply(this,arguments);try{const K=['cco','cpr','cli','cst','csl','cpo'],[h,g]=pull(h0,K),L=rows(g,K);return L.length?inject(h,list('Le scelte della campagna',L,'span')):h0}catch(e){console.log('128p',e.message);return h0}};
/* senza dossier non c'è niente da rendere pubblico: il pulsante compare quando serve */
const _ca=cmTabAvv;cmTabAvv=function(){return _ca.apply(this,arguments).replace(/<div class="row sp wrapr">(<span><b class="row"[\s\S]*?)<button class="btn sm" data-a="cmleak" data-v="([^"]*)" (disabled)?>Rendi pubblico<\/button>/g,(m,a,p,d)=>'<div class="row sp dos128">'+a+((CM().dos[p]||0)<1?'':'<button class="btn sm" data-a="cmleak" data-v="'+p+'" '+(d||'')+'>Rendi pubblico</button>'))};
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>Le persone intorno a te</b>');if(i>=0)h=h.slice(0,i)+'<div><b>Leggere le schermate</b><p class="note" style="margin-top:2px">In alto trovi quello che puoi decidere, sotto le voci da consultare: ogni riga riassume la situazione e si apre toccandola. «Attenzione» e «Da seguire» segnalano dove guardare prima, e quelle righe salgono in cima. In Rapporti le trattative si aprono sotto il nome del partito.</p></div>'+h.slice(i);return h};
window.FOLD128={IT,split,find};
const _ac=act;act=function(a,v){if(a==='fold128'){if(!S||!S.ui)return;const F=S.ui.fold||(S.ui.fold={}),el=typeof document!=='undefined'&&document.querySelector&&document.querySelector('summary[data-a="fold128"][data-v="'+v+'"]');F[v]=el&&el.parentNode?(el.parentNode.open?0:1):(F[v]?0:1);return}
 if(a==='rapsel'&&S&&S.ui&&S.ui.rapSel===v){S.ui.rapSel='';render();return}
 if(a==='mp128'){S.ui.mp128=!S.ui.mp128;render();return}return _ac.apply(this,arguments)};
})();
