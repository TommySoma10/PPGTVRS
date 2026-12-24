/* ===== v136: chi governa male rischia il posto — ultimatum del partito mentre governi e resa dei conti dopo il voto ===== */
(function(){
const E_=s=>esc(s),pc=x=>fmt1(x*100)+'%';
/* q = voti di oggi rispetto all'ultima elezione, ap = gradimento, w = trimestri di pazienza;
   el = calo che apre la resa dei conti anche per un alleato di governo, lost = calo che la apre a chi perde anche Palazzo */
const KD={arc:{q:.55,ap:22,w:4,el:.6,lost:.78,rec:.25},easy:{q:.68,ap:28,w:3,el:.7,lost:.84,rec:.3},norm:{q:.8,ap:33,w:2,el:.8,lost:.92,rec:.35},hard:{q:.85,ap:36,w:2,el:.87,lost:.96,rec:.4}};
const K=()=>KD[S.diff||'norm']||KD.norm;
const on=()=>!!(S&&S.P&&S.P[S.me]&&!S.preview&&!S.over&&!S.seg&&!S.hot&&S.elecT!=null&&!CO().city&&!(S.car&&S.car.phase)&&((S.startShare||0)>=.08||(S.stats.qPM||0)>0));
const pm=()=>!!(S.gov&&S.gov.pm===S.me);
/* un presidente eletto e un governo collegiale non si cambiano con un voto della direzione */
const canOust=()=>on()&&pm()&&S.const&&S.const.head!=='pres'&&!(window.collegial110&&collegial110());
const nowV=()=>computeShares().nat[S.me]||0;
const lastV=()=>S.lastRes&&S.lastRes.nat?S.lastRes.nat[S.me]||0:(S.startShare||0);
const cre=()=>window.ORG121?ORG121.get(S.me).cre:54,addC=v=>{if(window.ORG121)ORG121.add(S.me,'cre',v)};
const leg=()=>S.lastRes?S.lastRes.t:-1;

/* ---------- il congresso: la probabilità si vede prima di scegliere ---------- */
window.congP=()=>{initRival();const R=S.rival;return clamp(.55+(me().ch-R.ch)*.07+(S.unity-50)*.006-(R.str-65)*.008+(S.congMod||0),.05,.9)};
/* perdere la guida del partito passa sempre da qui */
window.loseLead=(why,by)=>{S.over={why,by};S.screen='over'};
const _sc=sfidaChoose;sfidaChoose=function(k){
 if(k!=='cong'&&k!=='lascia')return _sc.apply(this,arguments);
 const m=S.modal,R=S.rival;if(!m||m.res)return;
 if(k==='lascia'){m.res='Lasci la guida del partito a '+R.name+'.';loseLead('Hai lasciato la guida del partito a '+R.name+' per evitare la conta al congresso.',{n:R.name,k:'lascia'});return}
 if(RNG()<congP()){R.str=8;S.congMod=0;S.badQ=0;S.ult=null;S.ultCD=S.t+4;S.unity=clamp(S.unity+12,0,100);ch(S.me,.2);unlock('congress');m.res='Vinci il congresso straordinario. '+R.name+' riconosce la sconfitta: ora il partito è saldamente tuo.';logm('Vinci il congresso straordinario contro '+R.name+'.')}
 else{m.res=R.name+' vince il congresso straordinario e diventa il nuovo leader del partito.';loseLead('Hai perso il congresso straordinario: '+R.name+' è il nuovo leader di '+me().name+'.',{n:R.name,k:'cong'})}};

/* ---------- mentre governi ---------- */
const bad=()=>nowV()<lastV()*K().q||approval()<K().ap;
const goals=()=>{const v=nowV(),l=lastV(),a=approval(),k=K();return {gv:Math.min(l*(k.q+.05),v+Math.max(.012,(l-v)*k.rec)),ga:Math.min(Math.max(k.ap+3,a+6),46)}};
const fail=(tx,mod)=>{initRival();const R=S.rival;S.ult=null;S.badQ=0;S.ultCD=S.t+4;R.str=clamp(Math.max(R.str+20,72),0,100);S.congMod=mod;if(!/arc|easy/.test(S.diff||'norm'))S.viceT=leg();
 openModal({kind:'msg',kick:'Direzione del partito',t:'Il partito vuole cambiare capo',tx:tx+' '+R.name+' ha le firme per il congresso straordinario.'});openModal({kind:'sfida',res:null})};
function tick(){
 if(!canOust()){S.badQ=0;S.ult=null;return}
 const b=bad();S.badQ=b?(S.badQ||0)+1:Math.max(0,(S.badQ||0)-1);const u=S.ult;
 if(u){const v=nowV(),a=approval(),ok=v>=u.gv||a>=u.ga;
  if(ok&&S.t-u.t>=2){S.ult=null;S.badQ=0;S.ultCD=S.t+3;initRival();S.unity=clamp(S.unity+7,0,100);S.rival.str=clamp(S.rival.str-20,0,100);addC(4);logm('Impegno mantenuto: il governo ha ripreso quota.');openModal({kind:'msg',kick:'Direzione del partito',t:'Il partito torna a fidarsi',tx:'Avevi promesso risultati e sono arrivati: '+pc(v)+' nei sondaggi, gradimento '+Math.round(a)+'. Unità +7, '+S.rival.name+' perde forza.'})}
  else if(S.t>=u.due){logm('Impegno mancato: il governo non si è ripreso.');fail('Avevi promesso di arrivare al '+pc(u.gv)+' o a un gradimento di '+Math.round(u.ga)+'. Siete al '+pc(v)+' con gradimento '+Math.round(a)+'.',-.08)}
  return}
 if(S.badQ>=K().w&&S.elecT-S.t>=3&&S.t>=(S.ultCD==null?-1e9:S.ultCD)&&S.t-(leg()<0?S.t-9:leg())>=2)openModal({kind:'ult122'})}
const _eq=endQuarter;endQuarter=function(){const r=_eq.apply(this,arguments);try{if(S&&!S.over&&S.screen==='gov')tick()}catch(e){console.log('122',e.message)}return r};
const weak=()=>{const t=S.gov&&S.gov.team;return t?Object.values(t).sort((a,b)=>a.comp-b.comp).slice(0,3):[]};
function ultDo(k){const m=S.modal;if(!m||m.kind!=='ult122'||m.res)return;initRival();const R=S.rival;
 if(k==='passo'){const g=goals();S.ult={t:S.t,due:Math.min(S.t+4,S.elecT-1),...g};S.unity=clamp(S.unity+2,0,100);R.str=clamp(R.str-6,0,100);logm('Prometti al partito di rimettere in piedi il governo.');m.res='La direzione ti dà tempo fino a '+seasonLabel(S.ult.due).toLowerCase()+'. Devi arrivare al '+pc(g.gv)+' nei sondaggi oppure a un gradimento di '+Math.round(g.ga)+': basta uno dei due. Se manchi entrambi si va al congresso.'}
 else if(k==='rimpasto'){if(S.gov.rimp122)return;S.gov.rimp122=1;const L=weak(),out=[];L.forEach(x=>{const n=replaceMin(x.m);n.comp=Math.max(4,n.comp);n.risk=Math.min(n.risk,.3);out.push(x.nm+' → '+n.nm);if(x.p!==S.me&&S.gov.psat[x.p]!=null)S.gov.psat[x.p]=clamp(S.gov.psat[x.p]-5,0,100);else S.unity=clamp(S.unity-1.5,0,100)});R.str=clamp(R.str-12,0,100);S.badQ=0;S.ultCD=S.t+3;GROUPS.forEach(g=>S.sat[g.id]=clamp(S.sat[g.id]+1.2,0,100));logm('Rimpasto di governo: '+out.join(', ')+'.');newsAdd('event',{t:'Rimpasto a sorpresa: cambiano tre ministri',c:me().leader},2);m.res='Tre ministri nuovi e più capaci: '+out.join(', ')+'. Il partito respira, gli alleati colpiti meno. Se tra qualche mese i numeri sono ancora questi, la direzione tornerà a chiederti conto.'}
 else if(k==='dritto'){S.ultCD=S.t+3;S.badQ=1;S.unity=clamp(S.unity-7,0,100);R.str=clamp(R.str+22,0,100);logm('Respingi le critiche del partito: si va avanti così.');m.res='Esci dalla riunione senza concedere nulla. Il partito si divide e '+R.name+' raccoglie gli scontenti: la sua area sale a '+Math.round(R.str)+' su 100. Sopra 65 può chiedere il congresso.'}}
const why=()=>{const v=nowV(),l=lastV(),a=approval(),k=K(),o=[];if(v<l*k.q)o.push('alle ultime elezioni avevate il '+pc(l)+', oggi siete al '+pc(v));if(a<k.ap)o.push('il gradimento del governo è a '+Math.round(a));return o.join(' e ')||'i numeri restano deboli'};
const box=(kick,t,tx,body)=>`<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">${kick}</div><h2>${t}</h2><p class="lead" style="margin:10px 0">${tx}</p>${body}</div></div>`;
const B=(v,t,d,dis)=>`<button class="btn" style="text-align:left" data-a="gv122" data-v="${v}" ${dis?'disabled':''}><b>${t}</b><span>${d}</span></button>`;
const done=m=>`<p>${E_(m.res)}</p><button class="btn pri" data-a="mclose" style="width:100%;margin-top:12px">Continua</button>`;
function ultModal(){const m=S.modal,g=goals();initRival();
 return box('Direzione del partito','«Così andiamo a sbattere»',m.res?'':'I dirigenti chiedono una riunione urgente: '+E_(why())+'. Al voto '+(S.elecT-S.t>4?'manca tempo':'manca meno di un anno')+', e vogliono sapere che cosa intendi fare.',
 m.res?done(m):`<div class="stack">${B('ult:passo','Datemi tempo, vi porto risultati','Entro '+seasonLabel(Math.min(S.t+4,S.elecT-1)).toLowerCase()+': '+pc(g.gv)+' nei sondaggi o gradimento '+Math.round(g.ga)+'. Se non ci arrivi si va al congresso.')}${B('ult:rimpasto','Cambio tre ministri',S.gov.rimp122?'Già fatto con questo governo: non basta più.':'Escono i meno capaci: '+weak().map(x=>E_(x.nm)+' ('+E_(MINN[x.m])+')').join(', ')+'. Gli alleati colpiti perdono 5 di fiducia.',S.gov.rimp122)}${B('ult:dritto','Si va avanti così','Nessuna promessa, ma unità −7 e '+E_(S.rival.name)+' prende forza (+22).')}</div>`)}

/* ---------- dopo il voto ---------- */
const _st=startCampaign;startCampaign=function(){try{if(on())S.pre122={pm:pm()||(S.pmT122!=null&&S.t-S.pmT122<=2),r:govRole(S.me),v:lastV()};S.ult=null;S.badQ=0}catch(e){}return _st.apply(this,arguments)};
const _eq2=endQuarter;endQuarter=function(){if(S&&S.gov&&pm())S.pmT122=S.t;return _eq2.apply(this,arguments)};
const _fg=formGov;formGov=function(){const r=_fg.apply(this,arguments);try{const p=S.pre122,L=S.lastRes;if(p&&L&&L.nat&&L.t===S.t&&!S.over){S.pre122=null;const v=L.nat[S.me]||0,d=p.v?v/p.v:1,k=K();
  if(on()&&!S.conto&&govRole(S.me)<.5&&(p.pm&&d<k.lost||p.r>=.5&&d<k.el)){initRival();S.rival.str=clamp(Math.max(S.rival.str,45+(1-d)*80),0,100);S.congMod=-Math.max(0,1-d-.1)*.35;openModal({kind:'resa122',d,v,p:p.v,pm:p.pm})}}}catch(e){console.log('122r',e.message)}return r};
const L_=m=>1-m.d,canSv=m=>m.d>=(/arc|easy/.test(S.diff||'norm')?.45:.6)&&!(S.svT122!=null&&S.svN122===(S.stats.elections||0)-1);
const pCol=m=>clamp(.25+(cre()-50)*.008+(me().ch-5)*.03-(L_(m)-.2)*.6,.05,.6);
function resaDo(k){const m=S.modal;if(!m||m.kind!=='resa122'||m.res)return;const R=S.rival;
 if(k==='cong'){S.modal={kind:'sfida',res:null};sfidaChoose('cong');return}
 if(k==='lascia'){m.res='Ti assumi la responsabilità della sconfitta e lasci la guida a '+R.name+'.';loseLead('Dopo la sconfitta hai lasciato la guida del partito a '+R.name+'.',{n:R.name,k:'lascia'});return}
 if(k==='svolta'){if(!canSv(m))return;S.svT122=S.t;S.svN122=S.stats.elections||0;S.congMod=0;S.unity=clamp(S.unity-5,0,100);addC(-4);R.str=38;let ax=0,md=0;[0,1,2].forEach(a=>{const d=Math.abs(R.pos[a]-me().pos[a]);if(d>md){md=d;ax=a}});if(md>=1)me().pos[ax]+=Math.sign(R.pos[ax]-me().pos[ax]);
  const goal=Math.max(m.v+Math.max(.02,m.v*.1),m.p*.85);S.conto={k:'cre',t:S.t,goal};S.contoLast='cre';logm('Dopo la sconfitta cambi squadra e linea: il partito ti dà un’ultima possibilità.');m.res='Cambi la segreteria e accogli una parte delle critiche'+(md>=1?': la linea si sposta su '+AXES[ax].toLowerCase():'')+'. In cambio ti impegni ad arrivare almeno al '+pc(goal)+' alle prossime elezioni. La volta dopo questa strada non ci sarà più.';return}
 if(k==='colpa'){if(RNG()<pCol(m)){S.congMod=0;R.str=clamp(R.str-25,0,60);S.unity=clamp(S.unity+2,0,100);logm('Convinci il partito che la sconfitta non è colpa tua.');m.res='La direzione ti crede: era un voto difficile per chiunque. '+R.name+' resta isolato, per ora.'}
  else{R.str=clamp(R.str+10,0,100);S.congMod=(S.congMod||0)-.1;S.viceT=leg();addC(-3);logm('Il partito non accetta scuse: si va al congresso.');m.res='Nessuno ti crede. In sala volano parole grosse e '+R.name+' chiede il congresso straordinario: ci arrivi più debole.';S.queue.unshift({kind:'sfida',res:null})}}}
function resaModal(){const m=S.modal,R=S.rival;
 return box('Direzione del partito','La resa dei conti',m.res?'':(m.pm?'Hai perso il governo e il partito è sceso':'Siete fuori dal governo e il partito è sceso')+' dal '+pc(m.p)+' al '+pc(m.v)+'. La riunione comincia in silenzio, poi '+E_(R.name)+' chiede la parola: vuole la guida del partito.',
 m.res?done(m):`<div class="stack">${B('resa:cong','Vado al congresso e chiedo la fiducia','Possibilità di vincere: circa '+Math.round(congP()*100)+'%. Se vinci il partito è tuo, se perdi lo guida '+E_(R.name)+'.')}${B('resa:svolta','Cambio squadra e linea',canSv(m)?'Unità −5, credibilità −4 e un obiettivo scritto: almeno il '+pc(Math.max(m.v+Math.max(.02,m.v*.1),m.p*.85))+' alle prossime elezioni.':m.d<.6?'La sconfitta è troppo pesante: non basta.':'L’hai già fatto la volta scorsa: non basta più.',!canSv(m))}${B('resa:colpa','Non è colpa mia','Possibilità che ti credano: circa '+Math.round(pCol(m)*100)+'% (dipende da credibilità e carisma). Se non ti credono vai al congresso più debole.')}${B('resa:lascia','Mi dimetto','Lasci la guida a '+E_(R.name)+'.')}</div>`)}

/* se intanto il governo è caduto o la partita è cambiata, la finestra in coda non serve più */
const stale=()=>S&&S.modal&&!S.modal.res&&(S.modal.kind==='ult122'&&!canOust()||S.modal.kind==='resa122'&&(S.over||govRole(S.me)>=.5));
const _pm=popModal;popModal=function(){const r=_pm.apply(this,arguments);let g=0;while(g++<5&&stale())_pm();return r};
/* ---------- finestre, comandi, avvisi ---------- */
const _rm=renderModal;renderModal=function(){const m=S&&S.modal;if(stale()){popModal();return renderModal()}if(m&&m.kind==='ult122')return ultModal();if(m&&m.kind==='resa122')return resaModal();let h=_rm.apply(this,arguments);
 if(m&&m.kind==='sfida'&&!m.res)h=h.replace('Se vinci il partito è tuo. Se perdi, la tua carriera finisce','Possibilità di vincere: circa '+Math.round(congP()*100)+'%. Se vinci il partito è tuo, se perdi lo guida '+E_(S.rival.name));return h};
const _ac=act;act=function(a,v){if(a!=='gv122')return _ac.apply(this,arguments);const [k,x]=String(v).split(':');if(k==='ult')ultDo(x);if(k==='resa')resaDo(x);render()};
function card(){if(!canOust())return '';const k=K(),v=nowV(),l=lastV(),a=approval(),u=S.ult,row=(n,x,s,ok)=>`<div class="row sp" style="padding:3px 0"><span>${n}</span><span class="mono"><b class="${ok?'':'ko'}">${x}</b> <span class="muted">${s}</span></span></div>`;
 const c=!u&&S.badQ>0&&bad();
 return `<div class="card" ${u||c?'style="border-color:var(--bad)"':''}><h3>Il partito ti giudica</h3>${u?`<p style="margin-bottom:6px">Hai promesso risultati entro <b>${E_(seasonLabel(u.due).toLowerCase())}</b>. Basta uno dei due:</p>`+row('Sondaggi',pc(v),'serve '+pc(u.gv),v>=u.gv)+row('Gradimento',Math.round(a),'serve '+Math.round(u.ga),a>=u.ga)
 :row('Sondaggi',pc(v),'allarme sotto '+pc(l*k.q),v>=l*k.q)+row('Gradimento',Math.round(a),'allarme sotto '+k.ap,a>=k.ap)}<p class="note" style="margin-top:8px">${u?'Se manchi entrambi si va al congresso.':c?'Sei sotto la soglia da '+S.badQ+(S.badQ===1?' trimestre':' trimestri')+': la direzione può chiederti conto da un momento all’altro.':'Se uno dei due resta in allarme per '+k.w+' trimestri, la direzione ti chiede conto.'} Se perdi il governo e molti voti, la resa dei conti arriva subito dopo le elezioni.</p></div>`}
const _pt=partyTab;partyTab=function(){let h=_pt.apply(this,arguments);try{const c=card();if(c){const i=h.indexOf('<div class="card"><h3>Il tuo sfidante interno');h=i>=0?h.slice(0,i)+c+h.slice(i):h.replace('<div class="grid g2">','<div class="grid g2">'+c)}}catch(e){}return h};
const _ti=todoItems;todoItems=function(){const o=_ti.apply(this,arguments);try{if(canOust()){const u=S.ult;if(u)o.unshift(['dn','Promessa al partito: '+pc(u.gv)+' nei sondaggi o gradimento '+Math.round(u.ga)+' entro '+seasonLabel(u.due).toLowerCase()+'. Oggi '+pc(nowV())+' e '+Math.round(approval())+'.','par','Vai a Partito']);else if(S.badQ>0&&bad())o.unshift(['dn','Il tuo partito è preoccupato: '+why()+'. Se continua ti chiederà conto.','par','Vai a Partito'])}}catch(e){}return o};
const GD=['Il partito ti giudica','Se governi e i sondaggi scendono molto sotto l’ultimo voto, o il gradimento crolla, la direzione ti chiede conto: puoi promettere risultati entro un anno, cambiare tre ministri o tirare dritto. Le soglie sono nella scheda Partito e dipendono dalla difficoltà. Se perdi il governo e molti voti, la resa dei conti arriva subito dopo le elezioni. Prima di ogni congresso vedi la probabilità di vincerlo: contano carisma, unità, forza dello sfidante e quanto hai perso.'];
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>All’opposizione</b>');if(i>=0)h=h.slice(0,i)+`<div><b>${GD[0]}</b><p class="note" style="margin-top:2px">${GD[1]}</p></div>`+h.slice(i);return h};
})();
