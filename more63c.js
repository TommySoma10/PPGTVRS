/* ===== v63: Carriera politica ===== */
(function(){
const RANKS_G=['Attivista','Consigliere comunale','Assessore','Vicesindaco'];
const RANKS_O=['Attivista','Consigliere comunale','Consigliere in vista','Capogruppo di opposizione'];
const TH=[0,25,45,65];
const byCC=()=>{const o={};(window.CITYIDS||[]).forEach(k=>{const cc=C[k].cc||'IT';(o[cc]=o[cc]||[]).push(k)});return o};
window.carBtn=function(){
 const on=SETUP.mode==='car';
 let h=`<button class="btn ${on?'on':''}" data-a="setm" data-v="car"><b>Carriera politica</b><span>Parti come attivista di una città vera, diventi consigliere e assessore, vinci le primarie del partito e poi guidi il partito alle elezioni nazionali.</span></button></div>`;
 if(on&&SETUP.cid){const c=C[SETUP.cid];const cc=c.city?c.cc:SETUP.cid;const L=byCC()[cc]||[];
  if(c.city)h+=`<p class="note">Cominci a ${esc(c.name)}.</p>`;
  else if(L.length)h+=`<div class="lbl" style="margin-top:8px">In quale città cominci</div><div class="opts">`+L.map((k,i)=>`<button class="btn ${(SETUP.car||L[0])===k?'on':''}" data-a="setcar" data-v="${k}"><b>${esc(C[k].name)}</b><span>${C[k].seats} seggi · ${C[k].regions.length} ${esc(UNIT[k][1])}</span></button>`).join('')+'</div>';
  else h+='<p class="note">Per questo Paese non ci sono città: la carriera parte come “Legislatura in corso”.</p>'}
 return h};
const nm=cc=>{const N=NAMES[cc]||NAMES.IT;return N[0][Math.floor(RNG()*N[0].length)]+' '+N[1][Math.floor(RNG()*N[1].length)]};
const _ng=newGame;newGame=function(cid,pid,mode){
 if(mode!=='car')return _ng.apply(this,arguments);
 const c0=C[cid];const cc=c0.city?c0.cc:cid;const L=byCC()[cc]||[];
 if(!L.length)return _ng.call(this,cid,pid,'now');
 const city=c0.city?cid:((typeof SETUP!=='undefined'&&SETUP.car&&L.includes(SETUP.car))?SETUP.car:L[0]);
 const Cc=C[city];let p2=pid;
 if(!Cc.parties.some(p=>p.id===p2&&!p.np)){const src=(C[cc].parties.find(p=>p.id===pid)||Cc.parties[0]);const d=p=>p.pos.reduce((a,x,i)=>a+Math.abs(x-src.pos[i]),0);p2=Cc.parties.filter(p=>!p.np).sort((a,b)=>d(a)-d(b))[0].id}
 const r=_ng.call(this,city,p2,'now');
 S.car={cc,city,pid:p2,natPid:(C[cc].parties.some(p=>p.id===pid)?pid:p2),phase:'loc',rep:14,ally:15,media:8,base:20,name:nm(cc),pri:null,lastPri:-99,act:{},pass0:S.passed.length,evalT:-1,role:null,hist:[]};
 logm('Cominci la carriera politica a '+Cc.name+' con '+S.P[p2].name+': sei un attivista senza incarichi.');
 return r};
function role(){return S.gov&&(S.gov.pm===S.me||(S.gov.cab||[]).includes(S.me))}
function rank(){const r=S.car.rep;let k=0;TH.forEach((t,i)=>{if(r>=t)k=i});return S.car.mayor?Math.max(k,3):k}
function rname(){if(S.car.mayor)return 'Sindaco';if(S.car.mayorCand)return 'Candidato sindaco';return (role()?RANKS_G:RANKS_O)[rank()]}
const bar=(v,c)=>`<div class="meter"><i style="width:${clamp(v,0,100)}%;background:${c||'var(--accent)'}"></i></div>`;
function meligible(){const c=S.car;return c.phase==='loc'&&!c.pri&&!c.mayorCand&&!c.mayor&&c.rep>=40&&rank()>=1&&S.elecT-S.t>=2&&S.elecT-S.t<=8&&S.t-(c.lastMPri??-9999)>=4}
function eligible(){const c=S.car;return c.phase==='loc'&&!c.pri&&c.rep>=55&&rank()>=2&&S.t-c.lastPri>=4}
function carCard(){const c=S.car;const can=k=>S.cap>=1&&c.act[k]!==S.t;
 if(c.phase==='loc'){
  let h=`<div class="card span"><h3>Carriera · ${esc(C[c.city].name)}</h3><div class="row sp"><span>${esc(c.name)} · <b>${esc(rname())}</b></span><b class="mono">${Math.round(c.rep)}</b></div>${bar(c.rep)}<p class="note">Reputazione. Cresce con incarichi, leggi approvate e risultati del partito; da 55 puoi sfidare il segretario alle primarie del partito.</p>
  <div class="row sp wrapr" style="margin-top:6px"><span>Alleanze nel partito: <b>${Math.round(c.ally)}</b></span><span>Visibilità: <b>${Math.round(c.media)}</b></span><span>Base di iscritti: <b>${Math.round(c.base)}</b></span></div>`;
  if(c.pri){const p=c.pri;h+=`<div class="lbl" style="margin-top:10px">${p.type==='mayor'?'Primarie per il candidato sindaco':'Primarie del partito'} · si chiudono ${esc(seasonLabel(p.end).toLowerCase())}</div><p class="note">Sfidanti: ${p.rivals.map(r=>esc(r.name)+' ('+esc(r.note)+')').join(' · ')}.</p><div class="opts">
   <button class="btn sm" data-a="car" data-v="p_tour" ${can('p_tour')?'':'disabled'}><b>Giro delle sezioni · 1</b><span>Iscritti e reputazione</span></button>
   <button class="btn sm" data-a="car" data-v="p_tv" ${can('p_tv')?'':'disabled'}><b>Confronto televisivo · 1</b><span>Visibilità: se va bene molto, se va male perdi qualcosa</span></button>
   <button class="btn sm" data-a="car" data-v="p_acc" ${can('p_acc')?'':'disabled'}><b>Accordo con le correnti · 1</b><span>Alleanze nel partito, un po’ di reputazione in meno</span></button>
   <button class="btn sm" data-a="car" data-v="p_att" ${can('p_att')?'':'disabled'}><b>Attacco al favorito · 1</b><span>Lo indebolisce, ma il partito se ne accorge</span></button></div>`}
  else{h+=`<div class="lbl" style="margin-top:10px">Azioni di carriera</div><div class="opts">
   <button class="btn sm" data-a="car" data-v="inc" ${can('inc')?'':'disabled'}><b>Incontri di quartiere · 1</b><span>Reputazione e radicamento</span></button>
   <button class="btn sm" data-a="car" data-v="soc" ${can('soc')?'':'disabled'}><b>Campagna sui social · 1</b><span>Più visibilità</span></button>
   <button class="btn sm" data-a="car" data-v="circ" ${can('circ')?'':'disabled'}><b>Circolo e tesseramento · 1</b><span>Più iscritti che ti seguono</span></button>
   <button class="btn sm" data-a="car" data-v="moz" ${can('moz')?'':'disabled'}><b>Mozione in consiglio · 1</b><span>${role()?'Una proposta da assessore: reputazione':'Una battaglia di opposizione: visibilità'}</span></button>
   <button class="btn sm" data-a="car" data-v="cena" ${can('cena')?'':'disabled'}><b>Cena con i capicorrente · 1</b><span>Alleanze nel partito</span></button>
   <button class="btn sm" data-a="car" data-v="mpri" ${meligible()?'':'disabled'}><b>${c.mayor?'Sei il sindaco':c.mayorCand?'Sei il candidato sindaco':'Candidati a sindaco'}</b><span>${meligible()?'Primarie cittadine: se le vinci corri per la fascia tricolore':c.mayor||c.mayorCand?'Il voto decide':'Servono reputazione 40, un incarico e il voto cittadino entro due anni'}</span></button>
   <button class="btn sm" data-a="car" data-v="refl" ${can('refl')&&!c.refl&&c.rep>=20?'':'disabled'}><b>Referendum cittadino · 1</b><span>${c.refl?'Raccolta firme in corso: si vota '+esc(seasonLabel(c.refl.t).toLowerCase())+' su «'+esc(c.refl.topic)+'»':'Raccogli le firme su un tema della città'}</span></button>
   <button class="btn sm" data-a="car" data-v="pri" ${eligible()?'':'disabled'}><b>Candidati alle primarie</b><span>${eligible()?'Sfidi il segretario nazionale':'Servono reputazione 55 e un incarico da assessore (o capogruppo)'}</span></button></div>`}
  return h+`</div>`}
 const g=S.seg;let h=`<div class="card span"><h3>Carriera · ${c.role==='cand'?'candidato premier':'segretario-regista'}</h3><p class="note">${c.role==='cand'?'Sei il volto del partito: se il voto va male la sconfitta è tua.':'Gestisci il partito, ma il volto della campagna è un altro.'} Lavori sul programma, sulle liste (azioni di partito qui sotto), sulle alleanze (tab Rapporti) e sulla legge elettorale (tab Legge elettorale).</p>
 <div class="lbl" style="margin-top:6px">Programma elettorale</div><div class="opts">`+
 [['lav','Lavoro e salari','lav',['lav','dip']],['fam','Famiglie e pensioni','fam',['pen','cet']],['gio','Giovani, scuola e casa','gio',['gio','stu']],['imp','Imprese e partite Iva','imp',['imp','agr']]].map(([k,t,_,gs])=>`<button class="btn sm" data-a="car" data-v="prog:${k}" ${can('prog'+k)?'':'disabled'}><b>${t} · 1</b><span>Il programma spinge su questi gruppi</span></button>`).join('')+'</div>';
 h+=`<div class="lbl" style="margin-top:10px">Referendum e riforme</div><div class="opts">
  <button class="btn sm" data-a="car" data-v="refabr" ${can('refabr')&&S.cap>=2&&(S.passed||[]).length&&!(c.refN)?'':'disabled'}><b>Referendum abrogativo · 2</b><span>${c.refN?'Firme depositate: si vota in primavera':S.gov&&S.gov.pm===S.me?'Non contro il tuo governo':'Raccogli le firme contro l’ultima legge del governo'}</span></button>
  <button class="btn sm" data-a="car" data-v="constp" ${can('constp')&&!c.constp?'':'disabled'}><b>Riforma costituzionale nel programma · 1</b><span>${c.constp?'Nel programma: «'+esc(c.constp)+'»':'Una riforma bandiera: sposta il voto dei gruppi interessati'}</span></button></div>`;
 if(c.role==='seg'&&!S.camp)h+=`<div class="lbl" style="margin-top:10px">Candidato premier${c.cand?' · '+esc(c.cand):''}</div><div class="opts">
  <button class="btn sm" data-a="car" data-v="cand:vet" ${c.cand?'disabled':''}><b>Il leader uscente · 1</b><span>Compattezza del partito, nessuna novità</span></button>
  <button class="btn sm" data-a="car" data-v="cand:civ" ${c.cand?'disabled':''}><b>Un volto civico · 1</b><span>Più voti ai moderati, malumori dei quadri</span></button>
  <button class="btn sm" data-a="car" data-v="cand:mayor" ${c.cand?'disabled':''}><b>Un sindaco popolare · 1</b><span>Forte consenso, un po’ più di rischio di divisioni</span></button></div>`;
 return h+'</div>'}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);if(S&&S.car&&S.car.phase)h=h.replace('<div class="grid g2">','<div class="grid g2">'+carCard());return h};
window.carModal=function(m){
 if(m.k==='res')return `<div class="kick">Carriera</div><h2>${esc(m.t)}</h2><p class="lead" style="margin:10px 0">${esc(m.tx)}</p><button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`;
 if(m.k==='offer')return `<div class="kick">Primarie</div><h2>Puoi candidarti alla guida del partito</h2><p class="lead" style="margin:10px 0">La tua reputazione (${Math.round(S.car.rep)}) ti rende un nome credibile. Il partito nazionale va alle primarie: ti candidi contro il segretario uscente?</p><div class="stack"><button class="btn pri" data-a="car" data-v="pri"><b>Mi candido</b><span>Due trimestri di campagna interna</span></button><button class="btn" data-a="car" data-v="later"><b>Non ancora</b><span>Se ne riparla tra un anno</span></button></div>`;
 if(m.k==='win')return `<div class="kick">Primarie vinte</div><h2>Sei il nuovo leader</h2><p class="lead" style="margin:10px 0">${esc(m.tx)} Ora scegli come guidare il partito verso le elezioni nazionali.</p><div class="stack"><button class="btn pri" data-a="car" data-v="go:cand"><b>Mi candido a premier</b><span>Sei il volto della campagna: più consenso se la tua reputazione è alta, ma la sconfitta è tua.</span></button><button class="btn" data-a="car" data-v="go:seg"><b>Resto segretario e scelgo il candidato</b><span>Gestisci liste, alleanze e programma. Il candidato premier lo scegli tu.</span></button></div>`;
 return ''};
function rivals(){const a=[{name:nm(S.car.cc),str:55+RNG()*18,note:'segretario uscente'},{name:nm(S.car.cc),str:38+RNG()*20,note:'area di minoranza'}];return a}
function startPri(){const c=S.car;if(!eligible())return;c.pri={start:S.t,end:S.t+2,rivals:rivals(),bonus:0};logm('Ti candidi alle primarie del partito: due trimestri di campagna interna.');newsAdd('event',{t:c.name+' si candida alle primarie di '+me().name,c:'Sfida il segretario nazionale'},2)}
function startMPri(){const c=S.car;if(!meligible())return;c.pri={start:S.t,end:S.t+1,rivals:[{name:nm(c.cc),str:50+RNG()*18,note:'assessore uscente'},{name:nm(c.cc),str:36+RNG()*18,note:'candidato civico'}],bonus:0,type:'mayor'};c.lastMPri=S.t;logm('Ti candidi alle primarie per il candidato sindaco di '+me().name+'.')}
function resolveMPri(){const c=S.car,p=c.pri;const sc=.35*c.rep+.2*c.ally+.15*c.media+.3*c.base+p.bonus;
 const cand=[{n:c.name,s:sc,me:1},...p.rivals.map(r=>({n:r.name,s:r.str+gauss()*3,me:0}))];const w=cand.map(x=>Math.exp(x.s/14)),tot=w.reduce((a,b)=>a+b,0);let u=RNG()*tot,i=0;while(i<w.length-1&&u>w[i]){u-=w[i];i++}
 const sh=cand.map((x,k)=>Math.round(w[k]/tot*100));c.pri=null;const res=cand.map((x,k)=>x.n+' '+sh[k]+'%').join(' · ');
 if(cand[i].me){c.mayorCand=true;c.mayorSince=S.t;c.oldLeader=me().leader;me().leader=c.name;ch(S.me,clamp((c.rep-45)/140+.08,-.1,.4));openModal({kind:'carm',k:'res',t:'Sei il candidato sindaco',tx:'Hai vinto le primarie cittadine: '+res+'. Ora conta il voto di '+C[c.city].name+'.'});logm('Vinci le primarie per il candidato sindaco: '+res+'.')}
 else{c.rep=Math.max(0,c.rep-6);c.ally=Math.max(0,c.ally-3);openModal({kind:'carm',k:'res',t:'Primarie perse',tx:'Ha vinto '+cand[i].n+' ('+res+'). Perdi un po’ di reputazione: potrai riprovarci alla prossima occasione.'});logm('Perdi le primarie per il candidato sindaco: '+res+'.')}}
function resolvePri(){const c=S.car,p=c.pri;if(p.type==='mayor')return resolveMPri();const sc=.45*c.rep+.2*c.ally+.15*c.media+.2*c.base+p.bonus;
 const cand=[{n:c.name,s:sc,me:1},...p.rivals.map(r=>({n:r.name,s:r.str+gauss()*3,me:0}))];
 const w=cand.map(x=>Math.exp(x.s/14)),tot=w.reduce((a,b)=>a+b,0);let u=RNG()*tot,i=0;while(i<w.length-1&&u>w[i]){u-=w[i];i++}
 const sh=cand.map((x,k)=>Math.round(w[k]/tot*100));c.pri=null;c.lastPri=S.t;
 const res=cand.map((x,k)=>x.n+' '+sh[k]+'%').join(' · ');
 if(cand[i].me){openModal({kind:'carm',k:'win',tx:'Hai vinto le primarie: '+res+'.'});logm('Vinci le primarie: '+res+'.')}
 else{c.rep=Math.max(0,c.rep-10);c.ally=Math.max(0,c.ally-4);openModal({kind:'carm',k:'res',t:'Primarie perse',tx:'Ha vinto '+cand[i].n+' ('+res+'). Perdi reputazione e alleati, ma resti in gioco: potrai riprovarci tra un anno.'});logm('Perdi le primarie: '+res+'.')}}
function carAct(v){const c=S.car;if(!c)return;const p=v.split(':');const k=p[0];
 const sp=(n,key)=>{if(S.cap<n||(key&&c.act[key]===S.t))return false;S.cap-=n;if(key)c.act[key]=S.t;return true};
 const up=(o,x)=>{c[o]=clamp(c[o]+x,0,100)};
 if(k==='inc'&&sp(1,'inc')){up('rep',2.5+RNG()*2);up('base',1.5);logm('Giri i quartieri: più gente ti riconosce.')}
 else if(k==='soc'&&sp(1,'soc')){up('media',5+RNG()*3);up('rep',1);logm('La campagna sui social ti dà visibilità.')}
 else if(k==='circ'&&sp(1,'circ')){up('base',5+RNG()*3);up('ally',1);logm('Il circolo cresce: nuovi iscritti dalla tua parte.')}
 else if(k==='moz'&&sp(1,'moz')){if(role()){up('rep',3);up('media',1)}else{up('media',4);up('rep',1.5)}logm('Presenti una mozione in consiglio comunale.')}
 else if(k==='cena'&&sp(1,'cena')){up('ally',6);up('rep',-.5);logm('Una cena con i capicorrente: nel partito si fa il tuo nome.')}
 else if(k==='pri'){S.modal=null;startPri()}
 else if(k==='later'){c.offerT=S.t+2;S.modal=null}
 else if(k==='p_tour'&&c.pri&&sp(1,'p_tour')){up('base',6);up('rep',2);logm('Giro delle sezioni: la base ti ascolta.')}
 else if(k==='p_tv'&&c.pri&&sp(1,'p_tv')){if(RNG()<.55){up('media',9);up('rep',2);logm('Il confronto televisivo va bene.')}else{up('media',2);up('rep',-3);logm('Il confronto televisivo va male.')}}
 else if(k==='p_acc'&&c.pri&&sp(1,'p_acc')){up('ally',10);up('rep',-1);logm('Accordo con le correnti.')}
 else if(k==='p_att'&&c.pri&&sp(1,'p_att')){c.pri.rivals[0].str-=6;up('ally',-3);up('media',3);logm('Attacchi il favorito: il partito se ne accorge.')}
 else if(k==='mpri'){S.modal=null;startMPri()}
 else if(k==='refl'&&c.phase==='loc'&&!c.refl&&sp(1,'refl')){const T=['la pedonalizzazione del centro','il nuovo stadio','la tramvia','il termovalorizzatore','le tariffe dei parcheggi','la gestione pubblica dell’acqua','il piano casa'];c.refl={t:S.t+2,topic:T[Math.floor(RNG()*T.length)]};up('media',3);logm('Depositi le firme per un referendum cittadino su '+c.refl.topic+': si vota tra due trimestri.')}
 else if(k==='refabr'&&c.phase==='nat'&&!c.refN&&S.cap>=2&&(S.passed||[]).length&&!(S.gov&&S.gov.pm===S.me)&&sp(2,'refabr')){const id=[...S.passed].reverse().find(i=>{const l=getLaw(i);return l&&!l.ct&&!l.elec});if(id&&!S.refs.some(r=>r.id===id)){const t=nextSpring(S.t);S.refs.push({id,t,by:S.me});c.refN=id;logm('Il tuo partito deposita le firme per un referendum abrogativo su «'+lawName(getLaw(id))+'»: si vota in '+seasonLabel(t).toLowerCase()+'.')}else{S.cap+=2;c.act.refabr=null}}
 else if(k==='constp'&&c.phase==='nat'&&!c.constp&&sp(1,'constp')){const L=LAWS.filter(l=>l.ct&&lawAvail(l)&&!S.passed.includes(l.id));const l=L.length?L[Math.floor(RNG()*L.length)]:null;if(l){c.constp=lawName(l);const g=l.g||{};Object.keys(g).forEach(k2=>{try{gm(S.me,k2,Math.max(-.3,Math.min(.3,g[k2]*.08)))}catch(e){}});S.unity=clamp(S.unity-1,0,100);logm('Nel programma entra una riforma costituzionale: '+c.constp+'.')}else{S.cap+=1}}
 else if(k==='go'){goNat(p[1])}
 else if(k==='prog'&&S.car.phase==='nat'){const m={lav:['lav','dip'],fam:['pen','cet'],gio:['gio','stu'],imp:['imp','agr']}[p[1]];if(m&&sp(1,'prog'+p[1])){m.forEach(g=>gm(S.me,g,.3));S.unity=clamp(S.unity+.5,0,100);logm('Il programma del partito insiste su: '+({lav:'lavoro e salari',fam:'famiglie e pensioni',gio:'giovani, scuola e casa',imp:'imprese e partite Iva'})[p[1]]+'.')}}
 else if(k==='cand'&&c.phase==='nat'&&!c.cand&&sp(1,null)){setCand(p[1])}
 render()}
window.carAct=carAct;
function setCand(t){const c=S.car;const P=S.P[S.me];
 if(t==='vet'){c.cand=P.leader;S.unity=clamp(S.unity+4,0,100);logm('Il candidato premier resta '+P.leader+'.')}
 else if(t==='civ'){c.cand=nm(c.cc);P.leader=c.cand;ch(S.me,.18);S.unity=clamp(S.unity-4,0,100);if(S.seg)S.seg.conf=clamp(S.seg.conf-3,0,100);logm('Candidato premier: il volto civico '+c.cand+'.')}
 else{c.cand=nm(c.cc);P.leader=c.cand;ch(S.me,.14);S.unity=clamp(S.unity-1.5,0,100);logm('Candidato premier: il sindaco '+c.cand+'.')}}
function goNat(r){const old=S;const c=S.car;const opt=old.opt,diff=old.diff;
 newGame(c.cc,c.natPid,'seg');
 S.opt=opt;S.diff=diff;S.cap=OPT('cap',3);S.tut=null;
 const P=S.P[S.me],rp=c.rep;
 S.car={...c,phase:'nat',role:r,pri:null,cand:null,act:{}};
 if(r==='cand'){P.leader=c.name;ch(S.me,clamp((rp-50)/120+.08,-.1,.5));if(S.seg)S.seg.conf=clamp(S.seg.conf+4,0,100);S.car.cand=c.name}
 else{P.leader=c.name;if(S.seg){S.seg.conf=clamp(S.seg.conf+8,0,100);S.seg.funds+=3;Object.keys(S.seg.loc).forEach(k=>S.seg.loc[k]=clamp(S.seg.loc[k]+4,0,95))}}
 S.unity=clamp(S.unity+3,0,100);
 logm((r==='cand'?'Sei il candidato premier di ':'Sei il segretario di ')+P.name+'. Il partito è nelle tue mani.')}
const _qp=quarterPendLaws;quarterPendLaws=function(){_qp.apply(this,arguments);
 try{const c=S.car;if(!c)return;
  if(c.phase==='loc'){
   const gr=role();let d=gr?.9:.1;d+=(approval()-50)*.05*(gr?1:-.3);
   const np=S.passed.length-(c.pass0||0);c.pass0=S.passed.length;if(gr)d+=Math.min(5,np*1.2);
   if(S.lastRes&&c.evalT!==S.lastRes.t){c.evalT=S.lastRes.t;const pv=(S.lastRes.prev&&S.lastRes.prev[S.me])||0;const dd=(S.seats[S.me]||0)-pv;d+=dd>0?6:dd<0?-4:1;if(S.gov.pm===S.me)d+=4;c.base=clamp(c.base+(dd>0?4:-2),0,100)}
   d-=1.3;if(rank()>=3&&!c.pri)d-=.4;
   c.rep=clamp(c.rep+d+gauss()*.6,0,100);c.ally=clamp(c.ally-1.3,0,100);c.media=clamp(c.media*.93,0,100);
   if(c.refl&&S.t>=c.refl.t){const r=c.refl;c.refl=null;const y=clamp(.5+(c.rep-50)/260+(c.media-10)/500+(c.base-20)/400+gauss()*.07,.2,.8);const turn=.34+RNG()*.2;const q=turn>=.4;const ok=q&&y>.5;
    if(ok){c.rep=clamp(c.rep+6,0,100);c.base=clamp(c.base+4,0,100);c.media=clamp(c.media+5,0,100)}else{c.rep=clamp(c.rep-(q?4:2),0,100)}
    logm('Referendum cittadino su '+r.topic+': '+(q?'Sì al '+Math.round(y*100)+'%, affluenza '+Math.round(turn*100)+'%'+(ok?'. Vince il Sì.':'. Vince il No.'):'affluenza al '+Math.round(turn*100)+'%, sotto il quorum del 40%.'));
    openModal({kind:'carm',k:'res',t:'Referendum cittadino',tx:'«'+r.topic+'»: '+(q?'Sì al '+Math.round(y*100)+'%, affluenza '+Math.round(turn*100)+'%. ':'affluenza al '+Math.round(turn*100)+'%, quorum del 40% non raggiunto. ')+(ok?'La tua battaglia vince: reputazione e radicamento crescono.':'Il risultato non ti aiuta.')})}
   if(c.mayorCand&&S.direct&&S.direct.t!=null&&S.direct.t>=(c.mayorSince??0)&&c.mayorT!==S.direct.t){c.mayorT=S.direct.t;if(S.direct.win===S.me){c.mayor=true;c.mayorCand=false;c.rep=clamp(c.rep+22,0,100);c.ally=clamp(c.ally+8,0,100);c.media=clamp(c.media+15,0,100);openModal({kind:'carm',k:'res',t:'Sei il sindaco di '+C[c.city].name,tx:'La città ti ha scelto. Da sindaco la tua reputazione cresce e puoi puntare alle primarie nazionali.'});logm('Vinci le elezioni: sei il sindaco di '+C[c.city].name+'.')}
    else{c.mayorCand=false;c.rep=clamp(c.rep-8,0,100);if(c.oldLeader)me().leader=c.oldLeader;openModal({kind:'carm',k:'res',t:'Elezione persa',tx:'Non sei stato eletto sindaco. Perdi reputazione, ma resti un nome del partito.'});logm('Perdi le elezioni a sindaco.')}}
   if(c.pri){c.pri.bonus+=(c.pri.bonus>0?-.5:0);if(S.t>=c.pri.end)resolvePri()}
   else if(eligible()&&S.t>=(c.offerT??-9999)+2){openModal({kind:'carm',k:'offer'});c.offerT=S.t}}
  else if(c.phase==='nat'&&c.role==='cand'&&S.lastRes&&c.evalT!==S.lastRes.t){c.evalT=S.lastRes.t;const pv=(S.lastRes.prev&&S.lastRes.prev[S.me])||0;const dd=pv?((S.seats[S.me]||0)-pv)/pv:0;if(dd<-.1&&S.seg){S.seg.conf=clamp(S.seg.conf-12,0,100);logm('Come candidato premier, la sconfitta pesa su di te.')}}
 }catch(e){console.error&&console.error('car',e)}};
const _sc2=startCampaign;startCampaign=function(){if(S&&S.car&&S.car.phase==='nat'&&S.car.role==='seg'&&!S.car.cand)setCand('vet');return _sc2.apply(this,arguments)};
})();
