/* ===== v161: chi sei — il leader in carica, tu con il tuo nome, un deputato che scala il partito, un attivista di città ===== */
(function(){
const E_=s=>esc(s),N=()=>MIN125,A=()=>N().A(),LD=()=>N().LD(),pick=a=>a[Math.floor(RNG()*a.length)],share=p=>computeShares().nat[p]||0,sg=x=>(x>0?'+':'−')+Math.abs(x);
/* da dove vieni: c = carisma, u = unità del partito quando lo guidi, f = iscritti che ti seguono da deputato */
const BG={dir:['Dirigente di partito','Ti conoscono in tutte le sedi, fuori quasi nessuno',{c:4.2,u:8,f:6,sty:'dial',tr:['navig','fedele'],val:['ist','soc']}],
 sin:['Sindaco di provincia','Amato dove hai governato, forte nei comizi',{c:4.9,u:0,f:2,sty:'pop',tr:['terr','orat'],val:['inf','lav']}],
 tv:['Volto televisivo','Ti riconoscono tutti, il partito non si fida',{c:5.7,u:-10,f:-4,sty:'pop',tr:['tv','social'],val:['dir','eco']}],
 pro:['Professore','Preparato sui dossier, freddo in piazza',{c:4.4,u:2,f:0,sty:'tec',tr:['tecn','med'],val:['eco','ist']}],
 att:['Sindacalista','Voce forte, avversari ovunque',{c:5.1,u:-4,f:3,sty:'aggr',tr:['orat','duro'],val:['lav','soc']}]};
const ME=()=>SETUP.me154||(SETUP.me154={n:'',age:44,bg:'sin'});
const nome=()=>{const v=String(ME().n||'').trim().slice(0,40);return v||nome138()};
const profilo=P=>{const b=BG[ME().bg]||BG.sin,x=b[2],rs=CO().regions.filter(r=>!r.fixed),old=P.home;return {sty:x.sty,tr:[...x.tr],val:[...x.val],age:clamp(+ME().age||44,25,80),home:old&&rs.some(r=>r.id===old)?old:rs.length?pick(rs).id:null,bio:b[0]+'. '+b[1]+'.'}};
const carisma=()=>(BG[ME().bg]||BG.sin)[2].c;

/* ---------- tu, al posto del leader ---------- */
function io(){const P=me(),old={n:P.leader,ch:P.ch,pos:[...P.pos]},b=BG[ME().bg]||BG.sin;P.leader=nome();P.ch=carisma();Object.assign(P,profilo(P));try{homeB(P)}catch(e){}
 S.unity=clamp((S.unity==null?65:S.unity)+b[2].u,25,90);S.rival={name:old.n,ch:old.ch,str:clamp(24-b[2].u*.8,10,40),pos:old.pos};S.io154={t:S.t,old:old.n};
 if(S.camp)S.camp.polls=pollNow();S.startShare=share(S.me);logm(P.leader+' prende la guida di '+P.name+' al posto di '+old.n+'.');newsAdd('leader',{n:P.name,a:P.leader,b:old.n,pm:!!(S.gov&&S.gov.pm===S.me)},2)}

/* ---------- la scalata: si parte da deputato semplice ---------- */
const R=[[0,'Deputato semplice'],[20,'Responsabile di settore'],[35,'Capogruppo']];
const ruolo=a=>a.out?'Fuori dal Parlamento':a.min?'Ministro':[...R].reverse().find(r=>a.f>=r[0])[1];
/* chi parte dall'ultimo banco cresce più piano di chi ha già guidato il partito */
const passo=(f0,f)=>f>f0?f0+(f-f0)*({arc:.8,easy:.66,hard:.38}[S.diff]||.5):f;
const mosse=a=>{if(a.min&&!(S.gov&&(S.gov.pm===a.p||(S.gov.cab||[]).includes(a.p)))){a.min=0;logm(a.you.nm+' lascia il ministero: '+S.P[a.p].name+' non è più al governo.')}return 2+(!a.out&&a.f>=20?1:0)};
function dep(){const p=S.me,P=me(),pr=N().prof(P),old={n:P.leader,ch:P.ch,pos:[...P.pos]},b=BG[ME().bg]||BG.sin,camp=S.screen==='campaign'?S.camp:null,ge=JSON.stringify(P.gm),log=S.log.length;
 S.dopo125={why:'',k:'scal',scal:1,you:{nm:nome(),ch:clamp(carisma()-.5,0,10),prof:profilo(P)},ldr:{n:old.n,ch:old.ch,sty:pr.sty},tried:0};
 N().enter();const a=A(),Q=S.P[p];Object.assign(Q,pr);Q.ch=old.ch;Q.gm=JSON.parse(ge);S.log.splice(0,Math.max(0,S.log.length-log));
 Object.assign(a,{scal:1,due:1e9,f:11+b[2].f,n:2,mod:({arc:.04,easy:0,norm:-.07,hard:-.13}[S.diff||'norm']),cd:-1e9,perse:0,out:0,min:0,v0:share(p),nom:a.you.nm});
 logm(a.you.nm+', '+b[0].toLowerCase()+', entra nel gruppo di '+Q.name+'. Il partito lo guida '+old.n+'.');
 if(camp){S.camp=camp;S.screen='campaign';a.primo=1;voto(null);S.queue=[];S.modal=a.notte;a.notte=null}}
/* il voto: la campagna la fa il computer, tu ti giochi il seggio */
function voto(go){const a=A(),p=a.p,s0=S.seats[p]||0,v0=S.lastRes&&S.lastRes.nat?S.lastRes.nat[p]||0:a.v0,old=LD().leader;if(go)go();let g=0;
 while(S.screen==='campaign'&&g++<14){S.modal=null;S.queue=[];act0('endweek')}S.modal=null;S.queue=[];if(S.screen==='results'){try{startFormation()}catch(e){console.log('154',e.message)}}
 g=0;while(S.screen==='formation'&&g++<14){if(S.form&&S.form.invite)inviteAnswer(false);else if(S.form){S.form.i++;nextFormateur()}else break;S.modal=null}
 S.queue=[];S.screen='ai';S.over=null;const s1=S.seats[p]||0,v1=share(p),pr=clamp(.42+a.f*.007+(a.you.ch-4.5)*.07+(s1-s0)/Math.max(8,s0)*.5,.12,.96),ok=a.primo||RNG()<pr;let tx=S.P[p].name+' passa da '+s0+' a '+s1+' seggi. ';
 if(ok){a.out=0;tx+=a.primo?'Tu entri in Parlamento per la prima volta.':'Tu tieni il seggio.'}else{a.out=1;a.min=0;a.f=clamp(a.f-6,3,90);tx+='Tu resti fuori per poche centinaia di voti: senza un seggio niente interventi in aula, e una mossa in meno.'}
 if(!a.primo&&v1<v0-.015){a.f=clamp(a.f+6,3,90);a.cd=-1e9;tx+=' '+old+' ha perso, e in sede qualcuno pronuncia già il tuo nome.'}else if(!a.primo&&v1>v0+.015){a.f=clamp(a.f-4,3,90);tx+=' '+old+' ha vinto: oggi nessuno vuole cambiare capo.'}
 a.min=0;a.v0=v1;a.primo=0;a.voto={t:S.t,ok:ok?1:0};a.notte={kind:'dopo125',t:ok?'Hai un seggio':'Senza seggio',res:tx,kk:'La notte del voto'}}

/* ---------- episodi della scalata ---------- */
const al=()=>S.gov&&(S.gov.pm===A().p||(S.gov.cab||[]).includes(A().p));
const X=[
 {id:'s_osp',t:'L’ospedale del tuo collegio',tx:a=>'Il partito vota la chiusura del reparto dove sono nati metà dei tuoi elettori. '+LD().leader+' chiede disciplina.',ok:a=>!a.out,ch:[['Vota contro il partito',a=>{a.f+=5;a.un-=4;a.you.ch=clamp(a.you.ch+.12,0,10);return 'Al mercato ti fermano per stringerti la mano. Il capogruppo non ti saluta.'}],['Segui la linea',a=>{a.un+=4;a.f-=2;return 'Il reparto chiude in autunno. In sede si ricordano che ci sei stato.'}]]},
 {id:'s_legge',t:'La tua prima legge',tx:a=>'Hai un testo breve e utile. Da solo resta in un cassetto: serve una firma pesante.',ok:a=>!a.out,ch:[['Cerca firme negli altri partiti',a=>{if(RNG()<.6){a.you.ch=clamp(a.you.ch+.3,0,10);a.f+=4;return 'Passa in commissione con il tuo nome sopra. Ne parlano perfino i giornali.'}a.un-=2;return 'Nessuno firma. In compenso tutti sanno che ci hai provato.'}],['Cedi la firma a '+'chi guida il partito',a=>{a.un+=5;a.mod+=.03;return 'La legge passa. Sul manifesto il tuo nome è in piccolo, ma c’è.'}]]},
 {id:'s_spese',t:'La nota spese',tx:a=>'Il tuo assistente ha messo in conto tre cene che non hai fatto. La scoperta è di un cronista.',ch:[['Licenzialo e restituisci tutto',a=>{a.f+=1;return 'Una giornata di titoli piccoli. Poi basta.'}],['Difendilo: è un errore',a=>{if(RNG()<.45){a.f+=4;return 'Era davvero un errore. Chi lavora per te adesso farebbe qualunque cosa.'}a.f-=7;a.you.ch=clamp(a.you.ch-.3,0,10);return 'Le cene erano undici.'}]]},
 {id:'s_corr',t:'Una corrente ti vuole',tx:a=>'Un vecchio capocorrente offre trecento tessere e molti consigli non richiesti.',ch:[['Entra nella corrente',a=>{a.f+=8;a.deb++;return 'Le tessere arrivano davvero. Anche i consigli.'}],['Resta per conto tuo',a=>{a.f+=1.5;a.mod+=.02;return '«Peccato», dice. Non sembra dispiaciuto.'}]]},
 {id:'s_tv',t:'Il posto vuoto in studio',tx:a=>LD().leader+' ha dato buca a un dibattito in prima serata. Ti chiamano due ore prima.',ch:[['Vai tu',a=>{if(RNG()<clamp(.3+(a.you.ch-3)*.13,.15,.85)){a.f+=7;a.you.ch=clamp(a.you.ch+.35,0,10);return 'Una frase tua diventa il titolo del giorno dopo.'}a.f-=4;return 'Confondi due cifre. Il video gira per una settimana.'}],['Lascia perdere',a=>{a.un+=2;return 'Al tuo posto mandano una pianta. Prende applausi.'}]]},
 {id:'s_vice',t:'La vicesegreteria',tx:a=>LD().leader+' preferisce averti accanto che di fronte.',ok:a=>a.f>=30,ch:[['Accetta',a=>{a.un+=6;a.mod+=.05;a.f-=3;return 'Hai le chiavi della sede. Alcuni dei tuoi pensano che ti abbiano comprato.'}],['Rifiuta e parla al congresso',a=>{a.f+=5;a.un-=4;return 'La sala capisce che non è un no: è un appuntamento.'}]]},
 {id:'s_min',t:'Un ministero per te',tx:a=>'Al governo si libera un posto. '+LD().leader+' fa il tuo nome, forse per tenerti occupato.',ok:a=>a.f>=26&&!a.out&&!a.min&&al(),ch:[['Accetta il ministero',a=>{a.min=1;a.you.ch=clamp(a.you.ch+.4,0,10);a.f+=5;a.un+=4;return 'Giuri con la giacca prestata. Finché sei ministro non puoi attaccare il partito in pubblico.'}],['Resta in Parlamento',a=>{a.f+=3;return 'Dici che non sei in vendita. Qualcuno ci crede.'}]]},
 {id:'s_piazza',t:'La piazza chiama',tx:a=>'Fuori dal Parlamento protestano contro una scelta del tuo partito. Ti hanno riconosciuto.',ch:[['Scendi a parlare con loro',a=>{a.f+=4;a.un-=3;a.you.ch=clamp(a.you.ch+.1,0,10);return 'Prendi fischi per dieci minuti e applausi per due. La foto è dei due minuti.'}],['Esci dal retro',a=>{a.un+=1;a.f-=3;return 'C’era un fotografo anche sul retro.'}]]}
];
const list=S0=>[...X,...S0.filter(s=>['intervista','corteggio','tessere','giovane'].includes(s.id))];

/* ---------- congresso ---------- */
const CF=30,CP=()=>window.T155?T155[S.diff||'norm'].cp:10,ANNI=()=>({10:'due anni e mezzo',12:'tre anni',14:'tre anni e mezzo',16:'quattro anni'})[CP()]||CP()+' trimestri',libero=a=>a.f>=CF&&S.t>=a.cd;
function speak(k){const m=S.modal,a=A();if(!m||m.kind!=='cong125'||m.res||!a)return;const x=N().SP().find(q=>q[0]===k);if(!x)return;const nm=S.P[a.p].name,ln=LD().leader;
 if(RNG()<N().prob(x[2])){a.un+=4;N().back(true);const pm=S.gov&&S.gov.pm===S.me;S.stats.scal=(S.stats.scal||0)+1;S.modal={kind:'cong125',t:'Il partito è tuo',kk:'Congresso',res:'La sala si alza prima della fine dello spoglio. '+ln+' ti porge la mano, poi il microfono. '+(pm?'Con il partito prendi anche il governo.':'Da oggi la linea di '+nm+' la decidi tu.')+(a.deb?' Chi ti ha portato fin qui ha già chiesto un appuntamento.':'')}}
 else{a.perse++;a.cd=S.t+CP();a.f=clamp(a.f*({arc:.85,easy:.75,hard:.55}[S.diff]||.65),8,60);a.un-=4;S.modal={kind:'cong125',t:'Non è bastato',kk:'Congresso',res:ln+' resta alla guida. Metà dei tuoi cambia posto a sedere durante il discorso finale. Potrai riprovare in '+seasonLabel(Math.floor(a.cd)).toLowerCase()+'.'}}}
function doM(k,x){const a=A();if(k==='congr'&&!S.modal&&libero(a))S.modal={kind:'cong125'};else if(k==='vai'&&!S.modal){S.modal={kind:'esci154'}}else if(k==='resta')S.modal=null;else if(k==='nonora'&&S.modal&&S.modal.kind==='cong125'&&!S.modal.res)S.modal=null}

/* ---------- schermata ---------- */
function screen(){const a=A(),P=LD(),B=N().B,MV=N().MV,v=share(a.p),p=N().prob(),nx=R.find(r=>r[0]>a.f),pm=S.gov&&S.gov.pm===a.p;
 const bar=(l,x,t)=>`<div><div class="row sp"><span>${l}</span><b class="mono">${t}</b></div><div class="meter"><i style="width:${clamp(x,0,100)}%;background:var(--accent)"></i></div></div>`;
 let h=`<div class="card stack" id="scal154"><div class="lbl">${E_(P.name)} · ${E_(seasonLabel(S.t))}</div><h2>${E_(a.you.nm)}</h2><p><b>${ruolo(a)}.</b> ${E_(P.leader)} guida il partito${pm?' e il governo':''}. Tu vuoi arrivarci.</p>${bar('Iscritti con te',a.f,Math.round(a.f)+'%')}${bar('Il tuo carisma',a.you.ch*10,fmt1(a.you.ch)+' su 10')}<p class="note">${a.out?'Fuori dal Parlamento hai due mosse e niente aula: il prossimo voto può riportarti dentro.':nx?'Dal '+nx[0]+'% di iscritti diventi '+nx[1].toLowerCase()+(nx[0]===20?': una mossa in più ogni trimestre.':': in aula conti il doppio.'):'Sei il numero due del partito, nei fatti.'}</p></div>`;
 h+=`<div class="card" style="margin-top:12px"><h3>Il congresso</h3><p class="note" style="margin-bottom:8px">${a.f<CF?'Per chiederlo servono almeno il '+CF+'% degli iscritti.':S.t<a.cd?'Hai appena perso: potrai chiederlo di nuovo in '+seasonLabel(Math.floor(a.cd)).toLowerCase()+'.':'Se perdi, una parte dei tuoi ti lascia e devi aspettare '+ANNI()+'.'} Il partito è al ${pct(v)} nei sondaggi${v<a.v0-.004?': sotto l’ultimo voto, e questo ti aiuta':v>a.v0+.004?': sopra l’ultimo voto, e questo aiuta '+E_(P.leader):''}.</p><div class="stack">${B('congr','Sfida '+E_(P.leader)+' al congresso','Possibilità di vincere: circa '+Math.round(p*100)+'%, più quello che aggiunge il discorso',!libero(a),libero(a)&&p>=.5?'pri':'')}</div></div>`;
 h+=`<div class="card" style="margin-top:12px"><h3>Che cosa fai in questo trimestre</h3><p class="note" style="margin-bottom:8px">${a.n===0?'Hai fatto le tue mosse.':a.n===1?'Ti resta una mossa.':'Hai '+(a.n===3?'tre':'due')+' mosse, diverse tra loro.'}</p>${a.last?`<p style="margin-bottom:10px"><b>${E_(a.last.t)}.</b> ${E_(a.last.r)}</p>`:''}<div class="stack">${Object.entries(MV).map(([k,x])=>{const no=k==='aula'&&a.out?'Serve un seggio':k==='critica'&&a.min?'Un ministro non può':'';return B('mv:'+k,E_(x[0]),E_(no||(a.did[k]?'Fatto':x[3]&&x[3](a)?'Hai già promesso troppo':k==='leale'?'Pochi voti subito, ma chi eredita il partito lo trova unito':x[1])),no||a.n<1||a.did[k]||(x[3]&&x[3](a)))}).join('')}</div></div>`;
 h+=`<div class="card" style="margin-top:12px"><h3>Intanto nel Paese</h3>${S.log.slice(0,4).map(l=>`<p style="font-size:14px;line-height:1.4;padding:7px 0;border-top:1px solid var(--line)">${E_(l.s)}</p>`).join('')}<button class="btn sm" data-a="d125" data-v="vai" style="margin-top:6px">Lascia la scalata</button></div>`;
 return h+`<div class="dock"><div class="in"><span class="note">${E_(seasonLabel(S.t))} · si vota: ${E_(seasonLabel(S.elecT).toLowerCase())}</span><button class="btn pri" data-a="d125" data-v="avanti">Passa al trimestre dopo</button></div></div>`}
/* capogruppo: l'aula vale doppio */
{const f=MIN125.MV.aula[2];MIN125.MV.aula[2]=a=>{const f0=a.f,r=f(a);if(a.scal){a.you.ch=clamp(a.you.ch+(a.f>=35?.16:0),0,10);if(a.f>=35)a.f+=a.f-f0}return r}}
window.SC154={panel,passo,list,mosse,voto,screen,speak,doM,ruolo,io,dep,BG,X,libero};
const _rm=renderModal;renderModal=function(){if(S&&S.modal&&S.modal.kind==='esci154')return N().box('La scalata','Vuoi smettere?',`<p style="margin:10px 0">Se lasci, scegli come continuare: fondare un partito tuo, giocare nei panni di chi guida oggi o chiudere qui.</p><div class="stack">${N().B('resta','Resto e ci provo ancora','',0,'pri')}<button class="btn" data-a="d125" data-v="molla154">Lascio la scalata</button></div>`);return _rm.apply(this,arguments)};

/* ---------- la scelta nel menu ---------- */
const who=()=>SETUP.mode==='car'?'att':SETUP.who||'ldr';
const P0=()=>{const c=C[SETUP.cid];if(!c)return null;const cu=allCustoms()[SETUP.cid]||{},o=cu[SETUP.pid]||{},n=(cu.newp||[]).find(x=>x.id===SETUP.pid),p=c.parties.find(x=>x.id===SETUP.pid)||n;return p?{l:o.leader||p.leader,s:p.seats||0,n:o.name||p.name,mio:!!n}:null};
function panel(){const c=C[SETUP.cid],p=P0();if(!p)return '';const w=who(),city=!!c.city,cit=!c.scen&&!c.custom&&((c.city?1:0)||(C[SETUP.cid].cityIds||[]).length),b=(k,t,d,dis)=>`<button class="btn ${w===k?'on':''}" data-a="who154" data-v="${k}" aria-pressed="${w===k}" ${dis?'disabled':''}><b>${t}</b><span>${d}</span></button>`;
 let h='<div id="who154"><h3 style="margin-top:6px">3 · Chi sei</h3><div class="opts o2">'+b('ldr',E_(p.l),'Guidi il partito nei panni di chi lo guida già')+b('io','Tu, con il tuo nome','Prendi il posto di '+E_(p.l)+', che resta nel partito e può sfidarti');
 if(!city)h+=b('dep','Un deputato qualunque',p.s<3?'Servono almeno tre seggi: scegli un altro partito':'Il partito lo guida '+E_(p.l)+': per arrivarci devi vincere un congresso',p.s<3);
 if(cit)h+=b('att','Un attivista di città','Cominci in un consiglio comunale, senza incarichi');h+='</div>';
 if(w==='io'||w==='dep'){const m=ME();h+=`<div class="stack" style="margin-top:10px"><div><label class="f138" for="me154n">Il tuo nome</label><input type="text" id="me154n" maxlength="40" autocomplete="off" placeholder="Se lo lasci vuoto lo sceglie il gioco" value="${E_(m.n)}" style="width:100%;font-size:16px;min-height:42px;border:1px solid var(--line);border-radius:5px;padding:6px 8px;background:var(--raised);color:var(--ink);font-family:inherit"></div><div class="row sp"><span><b>Età</b></span><span class="row" style="gap:10px"><button class="btn sm" data-a="eta154" data-v="-1" aria-label="Meno anni">−</button><b class="mono">${m.age}</b><button class="btn sm" data-a="eta154" data-v="1" aria-label="Più anni">+</button></span></div><div><b>Da dove vieni</b><div class="opts o2" style="margin-top:6px">${Object.entries(BG).map(([k,x])=>`<button class="btn sm ${m.bg===k?'on':''}" data-a="bg154" data-v="${k}" aria-pressed="${m.bg===k}"><b>${x[0]}</b><span>${x[1]}. Carisma ${fmt1(x[2].c-(w==='dep'?.5:0))}${w==='dep'?', iscritti con te '+(11+x[2].f)+'%':x[2].u?', unità '+sg(x[2].u):''}</span></button>`).join('')}</div></div></div>`}
 return h+'</div>'}
const _rs=renderSetup;renderSetup=function(){let h=_rs.apply(this,arguments);try{if(!SETUP.cid||!SETUP.pid)return h;if(SETUP.who==='dep'&&(P0()||{s:9}).s<3)SETUP.who='ldr';
 const x=h.indexOf('3 · Da dove cominci');if(x>=0){const i=h.lastIndexOf('<h3',x);let t=h.slice(i).replace('3 · Da dove cominci','4 · Da dove cominci').replace(/<button class="btn [^"]*" data-a="setm" data-v="car">[\s\S]*?<\/button>/,'');if(who()==='dep')t=t.replace(/<button class="btn [^"]*" data-a="setm" data-v="seg">[\s\S]*?<\/button>/,'');
   if(who()==='att')t=t.replace(/(<h3[^>]*>)4 · Da dove cominci<\/h3><div class="opts">[\s\S]*?<\/div>/,'');h=h.slice(0,i)+panel()+t}
 else{const j=h.indexOf(setupExtra().slice(0,60));if(j>0)h=h.slice(0,j)+panel()+h.slice(j)}}catch(e){console.log('154',e.message)}return h};
if(typeof document!=='undefined'&&document.addEventListener)['input','change'].forEach(t=>document.addEventListener(t,e=>{if(e.target&&e.target.id==='me154n')ME().n=e.target.value},true));
const act0=(a,v)=>act(a,v);
const _a=act;act=function(a,v){
 if(a==='who154'){if(v==='att'){SETUP.who='ldr';SETUP.mode='car'}else{if(SETUP.mode==='car')SETUP.mode='camp';if(v==='dep'&&SETUP.mode==='seg')SETUP.mode='now';SETUP.who=v}render();return}
 if(a==='bg154'){ME().bg=v;render();return}if(a==='eta154'){ME().age=clamp((+ME().age||44)+(+v),25,80);render();return}
 if(a==='d125'&&v==='molla154'){const q=A();if(q&&q.scal){const r=N().back(false);S.dopo125={why:'Hai lasciato la scalata.',k:'cong',you:q.you,ldr:r.l,tried:1};S.modal={kind:'dopo125'}}render();return}
 if(a==='d125'&&A()&&A().scal&&/^mv:/.test(v)&&((v==='mv:aula'&&A().out)||(v==='mv:critica'&&A().min)))return;
 const w=a==='start'?who():null,r=_a.apply(this,arguments);
 if(a==='start'&&S&&!S.preview&&(w==='io'||w==='dep'))try{if(w==='io')io();else if((S.seats[S.me]||0)>=3&&!CO().city)dep();if(typeof render==='function')render()}catch(e){console.log('154',e.message)}
 return r};
ACH.push(['scalata154','Dall’ultimo banco','Conquista la guida del partito partendo da deputato semplice']);
GUIDE131.push(()=>[['Chi sei nella partita','Nel menu, dopo il partito, scegli chi sei. Il leader in carica: guidi subito. Tu, con il tuo nome: prendi il suo posto, ma il vecchio leader resta e prepara la rivincita; carisma e unità dipendono da dove vieni. Un deputato qualunque: il partito lo guida il computer, anche in campagna elettorale. Ogni trimestre fai due mosse, tre dal 20% di iscritti. Dal 30% puoi chiedere il congresso; dal 35% sei capogruppo. A ogni voto ti giochi anche il seggio. Un attivista di città: cominci in un consiglio comunale e scali da lì.']]);
})();
