/* ===== v138: perdere il partito non è la fine — minoranza interna, nuovo partito, passaggio di consegne ===== */
(function(){
const E_=s=>esc(s),pick=a=>a[Math.floor(RNG()*a.length)],pc=x=>fmt1(x*100)+'%',Z='ZZ';
const can=()=>!!(S&&S.P&&S.P[S.me]&&!S.preview&&!S.hot&&!CO().city&&!(S.car&&S.car.phase==='loc')&&(!S.regime||S.regime==='dem'));
const A=()=>S&&S.min125,share=p=>computeShares().nat[p]||0;
const PF=['sty','tr','val','age','home','bio'];const prof=P=>{const o={};PF.forEach(k=>o[k]=P[k]===undefined?null:JSON.parse(JSON.stringify(P[k])));return o};
const you=()=>({nm:me().leader,ch:me().ch,prof:prof(me())});
/* un'altra persona alla guida di un partito */
function lead(p,d){const P=S.P[p],old=P.leader;P.leader=d.n;P.ch=clamp(d.ch,0,10);P.sty=d.sty||pick(['aggr','dial','pop','tec']);genProfile(P);if(d.pos)P.pos=P.pos.map((x,i)=>clamp(Math.round((x+d.pos[i])/2),-10,10));GROUPS.forEach(g=>gm(p,g.id,.02));
 if(S.gov&&S.gov.pm===p)govPartners().forEach(q=>{if(S.gov.psat[q]!=null)S.gov.psat[q]=clamp(S.gov.psat[q]-5,0,100)});
 logm((S.gov&&S.gov.pm===p?'Cambio al vertice del governo: ':'Cambio di leader: ')+P.leader+' sostituisce '+old+' alla guida di '+P.name+'.');newsAdd('leader',{n:P.name,a:P.leader,b:old,pm:!!(S.gov&&S.gov.pm===p)},2)}
const screen=()=>{if(S.screen!=='campaign'&&S.screen!=='results'&&S.screen!=='formation')S.screen=S.gov&&S.gov.pm===S.me?'gov':'ai';if(S.screen==='gov'&&S.budgetT==null)S.budgetT=-99};
const wipe=()=>{S.ult=null;S.badQ=0;S.congMod=0;S.conto=null;S.arc=null;S.pre122=null};

/* ---------- la guida è persa: che cosa fai? ---------- */
window.loseLead=(why,by)=>{by=by||{};if(!can()||S.dopo125){S.over={why,by};S.screen='over';return}
 initRival();const R=S.rival;S.stats.lost125=(S.stats.lost125||0)+1;S.stats.lossStreak=0;wipe();
 S.dopo125={why,k:by.k||'cong',you:you(),ldr:{n:R.name,ch:R.ch,pos:[...R.pos]},tried:0};S.queue=S.queue.filter(m=>!/^(sfida|ult122|resa122|conto|arc123|pers124)$/.test(m.kind));S.queue.unshift({kind:'dopo125'});if(!S.modal)popModal()};
const D=()=>S.dopo125;
const minOk=()=>D()&&!D().tried&&S.screen!=='campaign'&&S.screen!=='results'&&S.screen!=='formation'&&S.elecT-S.t>=3;
const F0=()=>{const d=D();return clamp(Math.round(20+(S.unity-30)*.12+(d.you.ch-5)*3.2+(window.PPL124?PPL124.loyal().length*2.2:4)),14,46)};
const crew=()=>{const n=S.seats[S.me]||0,L=(S.mps||[]).filter(m=>m.loy>=4).length/(S.mps&&S.mps.length||1),f=clamp(.08+L*.35+(D().you.ch-5)*.035+(window.PPL124?PPL124.loyal().length*.018:0),.08,.48);const k=Math.max(1,Math.round(n*f));return {f:clamp(k/Math.max(n,1),.05,.5),n:k,tot:n}};
const heirP=()=>{const h=window.PPL124&&PPL124.heir();return h?clamp(.3+h.st*.007+(h.b-50)*.002-((S.rival&&S.rival.str||40)-50)*.004,.1,.9):0};
const nameN=()=>{const u=Object.values(S.P).map(p=>p.name),A0=splitPool(),L=A0.filter(n=>!u.includes(n)),Q=L.length?L:A0;return Q[((D().ni||0)+S.nx)%Q.length]};
/* nome del segretario: il tuo di sempre, o quello che scrivi */
const RT=n=>window.realText?realText(n):n,ld125=()=>{const d=D();return d.nl||RT(d.you.nm)};
const nl125=()=>{try{const e=document.getElementById('nl125'),d=D();if(e&&typeof e.value==='string'&&d){const v=e.value.trim().slice(0,40);d.nl=v&&v!==RT(d.you.nm)?v:null}}catch(e){}};
const F125=(id,l,v,m)=>`<label for="${id}" style="display:block;font-weight:600;margin-bottom:4px">${l}</label><input id="${id}" value="${E_(v)}" maxlength="${m}" autocomplete="off" style="width:100%;margin-bottom:10px;padding:10px;font:inherit;font-size:16px;border:1px solid var(--line);border-radius:6px;background:var(--card,transparent);color:inherit">`;
const box=(k,t,b)=>`<div class="modal" role="dialog" aria-modal="true"><div class="box"><div class="kick">${k}</div><h2>${t}</h2>${b}</div></div>`;
const B=(v,t,d,dis,c)=>`<button class="btn ${c||''}" style="text-align:left" data-a="d125" data-v="${v}" ${dis?'disabled':''}><b>${t}</b>${d?`<span>${d}</span>`:''}</button>`;
const fin=m=>box(E_(m.kk||'Il tuo partito'),E_(m.t),`<p style="margin:10px 0">${E_(m.res)}</p><button class="btn pri" data-a="mclose" style="width:100%">Continua</button>`);
function dopo(){const m=S.modal,d=D();if(m.res)return fin(m);if(!d)return fin({t:'Si va avanti',res:'La questione è chiusa.'});
 const L=d.ldr,h=window.PPL124&&PPL124.heir(),c=crew(),v=share(S.me);
 if(m.st==='new')return box('Un nuovo partito','Come si chiama e chi lo guida?',`<p style="margin:10px 0">Ti seguono ${c.n} parlamentari su ${c.tot} e, all’inizio, una parte dei voti: circa il ${pc(v*c.f*.8)}. ${E_(me().name)} resta a ${E_(L.n)}.</p>${F125('np125','Nome del partito',nameN(),34)}${F125('nl125','Nome del segretario',ld125(),40)}<div class="stack">${B('fonda','Fonda il partito','Si riparte dall’opposizione, con chi crede in te',0,'pri')}${B('altro','Proponi un altro nome per il partito','')}${B('indietro','Torna indietro','')}</div>`);
 return box('Il giorno dopo',E_(L.n)+' guida il partito',`<p class="lead" style="margin:10px 0">${E_(d.tried?'Anche stavolta il partito ha scelto '+L.n+'. Ma la partita non è finita.':d.why+' Ma la partita non è finita.')}</p><div class="stack">${d.k==='lascia'&&h&&!d.tried&&!d.h?B('erede','Sostieni '+E_(h.n)+', che hai indicato come erede','Possibilità che il partito scelga chi vuoi tu: circa '+Math.round(heirP()*100)+'%. Se va bene continui nei suoi panni'):''}${B('min','Resta e prova a riprenderti il partito',minOk()?'Guidi la minoranza interna: oggi ti segue il '+F0()+'% del partito. Congresso in '+seasonLabel(due()).toLowerCase():d.tried?'Hai appena perso: il partito non riaprirà il congresso':'Si vota troppo presto: non c’è tempo per un altro congresso',!minOk())}${B('new','Fonda un nuovo partito',c.tot<3?'Servono almeno tre parlamentari':'Ti seguono '+c.n+' parlamentari su '+c.tot,c.tot<3)}${B('succ','Continua nei panni di '+E_(L.n),'Tu esci di scena, il partito resta tuo da giocare. Carisma '+fmt1(L.ch)+', '+E_(posText(L.pos)))}${B('fine','Chiudi qui la carriera','Vai al bilancio finale')}</div>`)}
const due=()=>Math.min(Math.floor(S.t)+5,Math.floor(S.elecT)-1);
const top=()=>{try{window.scrollTo(0,0)}catch(e){}};
const close=(t,res,kk)=>{const sn=D()&&D().snap;S.dopo125=null;S.queue=[];S.modal={kind:'dopo125',t,res,kk};if(sn){S.snap125=sn}};
function doD(k){const m=S.modal,d=D();if(!m||m.kind!=='dopo125'||m.res||!d)return;if(m.st==='new')nl125();const L=d.ldr;
 if(k==='new'){if((S.seats[S.me]||0)>=3)m.st='new'}
 else if(k==='indietro')m.st=null;else if(k==='altro')d.ni=(d.ni||0)+1;
 else if(k==='fine'){S.dopo125=null;S.modal=null;S.queue=[];S.over={why:d.why};S.screen='over'}
 else if(k==='succ'){succ(L,46);close('Tocca a '+L.n,'Da oggi guidi '+me().name+' nei panni di '+L.n+'. Il partito è diviso, ma chi arriva ha sempre qualche settimana di fiducia.')}
 else if(k==='erede'){const h=PPL124.heir();if(!h)return;if(RNG()<heirP()){passa(h);close(h.n+' prende il tuo posto','Il partito ti ascolta un’ultima volta. '+h.n+' sale sul palco e tu scendi: da oggi giochi nei suoi panni.')}else{d.h=1;d.why='Il partito non ti ha seguito: ha scelto '+L.n+', non '+h.n+'.'}}
 else if(k==='min'){if(minOk()){enter();top()}}
 else if(k==='fonda'){let n='';try{const e=document.getElementById('np125');n=e&&typeof e.value==='string'?e.value.trim():''}catch(e){}found((n||nameN()).slice(0,34))}}
function succ(L,un){lead(S.me,L);S.unity=un;S.rival=null;initRival();S.rival.str=18;S.stats.lossStreak=0;wipe();if(window.ORG121){const o=ORG121.get(S.me);ORG121.add(S.me,'cre',(54-o.cre)*.5)}if(S.ppl){S.ppl=S.ppl.filter(p=>p.n!==L.n);S.ppl.forEach(p=>{p.b=clamp(p.b*.5+27,0,100);p.plot=p.plot*.4;p.her=0;p.pr=null})}S.startShare=share(S.me);screen()}
function passa(h){const un=S.unity;succ({n:h.n,ch:clamp(3.7+h.sk*.36+h.st*.022,0,9.5),pos:[...me().pos]},clamp(Math.max(un,52)+6,0,90));S.stats.heirs=(S.stats.heirs||0)+1;unlock('erede125')}
window.passa125=h=>{const n=h.n;passa(h);S.modal={kind:'dopo125',t:n+' prende il tuo posto',res:'Un abbraccio sul palco, poi le chiavi dell’ufficio. Hai scelto tu il momento, e non capita spesso. Da oggi giochi nei panni di '+n+'.',kk:'Passaggio di consegne'}};

/* ---------- un nuovo partito ---------- */
function found(name){const d=D(),old=S.me,O=S.P[old],c=crew(),pmo=S.gov&&S.gov.pm===old,ins=S.gov&&(S.gov.cab.includes(old)||S.gov.sup.includes(old)),v=share(old),lr=S.lastRes&&S.lastRes.nat?S.lastRes.nat[old]||0:v;
 const loyal=(S.mps||[]).slice().sort((a,b)=>b.loy-a.loy),rest=S.mps||[];
 const o0=d.you.nm;if(d.nl)d.you.nm=d.nl;const id=splitParty(old,{name,leader:d.you.nm,pos:[...O.pos],frac:c.f}),N=S.P[id];N.ch=d.you.ch;N.mano=d.nl?2:1;Object.assign(N,JSON.parse(JSON.stringify(d.you.prof)));N.fam=O.fam;if(!(S.seats[id]>0)&&S.seats[old]>1){S.seats[old]--;S.seats[id]=1}
 if(S.org&&S.org[old]){const o=JSON.parse(JSON.stringify(S.org[old]));o.rad=clamp(o.rad*.45,5,60);if(o.r0!=null)o.r0=o.rad;S.org[id]=o}
 lead(old,d.ldr);S.me=id;S.mps=loyal.slice(0,S.seats[id]);syncMPs();
 if(S.gov){S.gov.cab=S.gov.cab.filter(p=>p!==id);S.gov.sup=S.gov.sup.filter(p=>p!==id);if(S.gov.psat)delete S.gov.psat[id]}
 S.deals=(S.deals||[]).filter(x=>x.p!==id&&x.p!==old);if(S.vd)S.vd=[];S.prog=null;S.unity=74;S.rival=null;wipe();initRival();S.rival.str=8;
 if(S.ppl)S.ppl=S.ppl.filter(p=>p.b>=52).slice(0,Math.max(4,Math.min(10,S.seats[id])));S.ppl&&S.ppl.forEach(p=>{p.b=clamp(p.b+8,0,100);p.plot=0;p.pr=null});
 /* chi se ne va porta via voti soprattutto alla casa di prima */
 {let g=0;while(g++<40&&share(old)>v-share(id)*.7)O.base-=.02}
 const nv=share(id);S.startShare=nv;if(S.lastRes&&S.lastRes.nat){S.lastRes.nat[id]=lr*clamp(nv/Math.max(v,.001),0,1);S.lastRes.nat[old]=lr-S.lastRes.nat[id]}if(S.lastRes&&S.lastRes.seats)S.lastRes.seats[id]=S.seats[id];
 S.stats.founded=(S.stats.founded||0)+1;S.stats.noSeats=0;unlock('fonda125');screen();logm('Nasce '+name+', guidato da '+d.you.nm+': '+o0+' lascia '+O.name+' con '+S.seats[id]+' parlamentari.');
 close('Nasce '+name,'In sala ci sono metà delle sedie che servivano, ma nessuno se ne va prima della fine. Parti con '+S.seats[id]+(S.seats[id]===1?' seggio':' seggi')+' e il '+pc(nv)+' nei sondaggi. '+O.name+(pmo?' resta al governo con '+d.ldr.n+'.':ins?' resta nella maggioranza con '+d.ldr.n+'.':' adesso è di '+d.ldr.n+'.'),'Un nuovo partito')}

/* ---------- la minoranza interna: il partito lo guida il computer ---------- */
function enter(){const d=D(),p=S.me;const K={};['unity','mps','stats','rival','ppl','cap','startShare','deals','vd','opp','orgA','prog','goals','goalsDone'].forEach(k=>{if(S[k]!==undefined)K[k]=JSON.parse(JSON.stringify(S[k]))});
 const a={p,you:d.you,why:d.why,t0:S.t,due:due(),v0:share(p),f:F0(),un:0,deb:0,mod:0,n:2,did:{},sc:[],hist:[],K,wk:S.wkmode,ldr:d.ldr.n};
 lead(p,d.ldr);a.v0=(a.v0+share(p)*2)/3;const P=JSON.parse(JSON.stringify(S.P[p]));P.id=Z;P.name='La tua corrente';P.leader=d.you.nm;P.ch=d.you.ch;P.base=-30;P.camp={};P.gm={};S.P[Z]=P;S.seats[Z]=0;if(S.sseats)S.sseats[Z]=0;S.rel[Z]=0;
 S.me=Z;S.min125=a;S.dopo125=null;S.mps=[];S.ppl=[];S.stats={...JSON.parse(JSON.stringify(K.stats)),qPM:0,lossStreak:0};S.startShare=0;S.deals=[];S.wkmode='q';S.wk=0;wipe();S.screen='ai';S.tab='pan';S.modal=null;S.queue=[];
 if(!d.scal)logm(d.you.nm+' resta in '+S.P[p].name+' e guida la minoranza interna.')}
const LD=()=>S.P[A().p];
const prob=x=>{const a=A(),im=q=>a.scal&&window.IMPR155?IMPR155(q):q;return im(clamp(.05+(a.f-29)*.0148+(a.you.ch-LD().ch)*.04+a.mod+({arc:.14,easy:.08,hard:-.07}[S.diff]||0)+clamp((a.v0-share(a.p))*2.2,-.12,.15)+(x||0),.04,.92))};
const rip=(a,k)=>a.prev&&a.prev[k]?.5:1;
const MV={giro:['Gira i circoli','Più iscritti dalla tua parte',a=>{const v=(3.4+RNG()*2.6+(a.you.ch-5)*.6)*rip(a,'giro');a.f+=v;return rip(a,'giro')<1?'Gli stessi circoli del mese scorso. Ti ascoltano, ma sanno già che cosa dirai.':'Trenta circoli in un mese. Molti ti danno ancora del tu.'}],
 critica:['Attacca la linea in pubblico','Funziona se il partito sta perdendo voti, altrimenti ti si ritorce contro',a=>{a.un-=4;gmAll(a.p,-.01);if(share(a.p)<a.v0-.004){a.f+=6.5;return 'Dici quello che pensano in tanti. Il silenzio in sala vale più di un applauso.'}a.f-=4;return 'Il partito va bene, e tu sembri solo in cerca di rivincita.'}],
 patto:['Accordo con un’altra corrente','Molti voti al congresso, ma poi dovrai saldare il conto',a=>{a.f+=a.deb?4.5:8;a.deb++;return 'Due incarichi promessi, una stretta di mano. Quando tornerai, busseranno.'},a=>a.deb>1],
 aula:['Fatti valere in Parlamento','Cresce il tuo carisma',a=>{a.you.ch=clamp(a.you.ch+.16*rip(a,'aula'),0,10);a.f+=2*rip(a,'aula');return 'Il tuo intervento lo citano anche gli avversari.'}],
 leale:['Sostieni il partito senza sconti','Pochi voti subito, ma al ritorno trovi un partito unito',a=>{a.un+=5*rip(a,'leale');a.f+=1.6*rip(a,'leale');a.mod+=.014;gmAll(a.p,.006);return 'Voti con il gruppo e lo dici. Chi ti aspettava al varco resta deluso.'}]};
const gmAll=(p,v)=>GROUPS.forEach(g=>gm(p,g.id,v));
const SCN=[
 {id:'posto',t:'Un ufficio con vista',tx:a=>LD().leader+' ti offre la presidenza del partito: targa, segreteria, nessun potere.',ch:[['Accetta',a=>{a.f-=4;a.un+=7;a.you.ch=clamp(a.you.ch+.1,0,10);return 'La targa è lucida. I tuoi si chiedono se combatti ancora.'}],['Rifiuta',a=>{a.f+=4;return '«Ti ringrazio, ma io voglio il congresso.» La frase gira in un’ora.'}]]},
 {id:'fedeli',t:'Chi resta con te',tx:a=>'Tre dei tuoi hanno ricevuto offerte dalla nuova segreteria. Ti chiedono che cosa devono fare.',ch:[['Prometti che ci sarà posto per loro',a=>{a.f+=4;a.deb++;return 'Restano. Hanno preso appunti.'}],['«Fate quello che sentite»',a=>{a.un+=3;if(RNG()<.5){a.f-=3;return 'Due se ne vanno, uno resta. Quello che resta vale per tre.'}a.f+=2;return 'Nessuno se ne va.'}]]},
 {id:'intervista',t:'La domanda più facile',tx:a=>'In diretta: «Oggi voterebbe per il suo partito?»',ch:[['«Certo che sì»',a=>{a.un+=4;return 'La risposta dura un secondo. In sede tirano il fiato.'}],['«Dipende da dove va»',a=>{a.f+=5.5;a.un-=4;gmAll(a.p,-.008);return 'La frase apre i giornali. '+LD().leader+' ti toglie il saluto.'}]]},
 {id:'corteggio',t:'Un invito dall’altra parte',tx:a=>'Un partito rivale ti offre un posto da capolista. Qualcuno ha già avvisato i giornali.',ch:[['«La mia casa è questa»',a=>{a.un+=4;a.f+=3;return 'Gli iscritti più anziani si commuovono. Anche qualcuno più giovane.'}],['Lascia che se ne parli',a=>{a.f+=6;a.un-=6;return 'La segreteria corre ai ripari e ti concede due poltrone. La fiducia, no.'}]]},
 {id:'tessere',t:'Tessere fantasma',tx:a=>'In una federazione gli iscritti sono raddoppiati in una settimana. Votano tutti per '+LD().leader+'.',ch:[['Denuncia tutto',a=>{a.un-=3;if(RNG()<.6){a.f+=7;return 'Il controllo annulla quattrocento tessere. Intestate, tra gli altri, a due defunti.'}return 'Le carte sono in regola, o almeno così dicono.'}],['Fai lo stesso',a=>{a.f+=5;a.deb++;a.mod-=.02;return 'Adesso le federazioni raddoppiate sono due.'}],['Lascia perdere',a=>{a.un+=2;return 'Hai altre battaglie.'}]]},
 {id:'giovane',t:'C’è anche una terza strada',tx:a=>newName()+' ha trentadue anni e vuole candidarsi contro tutti e due. Ha già pieno il teatro.',ch:[['Proponi un patto: insieme',a=>{a.f+=7;a.deb++;return 'Una sola candidatura, la tua. La vicesegreteria è già promessa.'}],['Che si candidi',a=>{if(RNG()<.5){a.f-=2;a.mod+=.05;return 'Toglie voti soprattutto a '+LD().leader+'.'}a.f-=5;return 'Porta via i più giovani, cioè i tuoi.'}]]},
 {id:'telefonata',t:'Una telefonata dopo mezzanotte',tx:a=>'È '+LD().leader+': «Stiamo facendo del male al partito. Troviamo un accordo».',ch:[['Ascolta la proposta',a=>{a.un+=6;a.mod+=.03;return 'Regole chiare, confronti pubblici, niente colpi bassi. Forse conviene più a te.'}],['«Ci vediamo al congresso»',a=>{a.f+=3;a.un-=3;return 'Clic.'}]]}
];
const pool125=()=>A()&&A().scal&&window.SC154?SC154.list(SCN):SCN;
const say=(t,r)=>{const a=A();a.last={t,r};a.hist.push(t)};
function quarter(){const a=A();a.prev=a.did;a.did={};a.n=a.scal&&window.SC154?SC154.mosse(a):2;a.sq=null;S.unity=65;S.cap=0;const v1=share(a.p);
 endQuarter();
 /* le finestre riguardano chi guida il partito: decide il computer. Quelle con una conseguenza vengono eseguite */
 let g=0;while((S.modal||S.queue.length)&&g++<80){if(!S.modal){S.modal=S.queue.shift();continue}const m=S.modal;if(m.after){try{_act('mclose')}catch(e){S.modal=null}if(S.modal===m)S.modal=null}else S.modal=null}
 g=0;while(S.screen==='formation'&&g++<8){if(S.form&&S.form.invite)inviteAnswer(false);else if(S.form){S.form.i++;nextFormateur()}else break;S.modal=null;S.queue=[]}
 if(!A())return;if(S.over){S.over=null}S.stats.lossStreak=0;if(S.screen!=='campaign')S.screen='ai';S.log=S.log.filter(l=>!/La tua corrente/.test(l.s||''));
 if(!S.P[a.p]||!S.plist.includes(a.p)){back(false);S.over={why:'Il partito che volevi riprenderti non esiste più.'};S.screen='over';return}
 const v=share(a.p);a.f=clamp(a.f-2.5+clamp((a.v0-v)*90,-3,4),3,90);a.dv=v-v1;a.last=null;
 if(a.snap){S.screen='ai';S.modal={kind:'cong125',early:1};return}
 if(a.notte){S.modal=a.notte;a.notte=null;return}
 if(S.t>=a.due){S.modal={kind:'cong125'};return}
 const L=pool125().filter(s=>!a.sc.includes(s.id)&&(!s.ok||s.ok(a)));if(L.length&&RNG()<.8){const s=pick(L);a.sc.push(s.id);S.modal={kind:'scn125',s:s.id,tx:s.tx(a)}}}
/* si torna a guidare il partito (o a scegliere che cosa fare dopo) */
function back(win){const a=A(),K=a.K,p=a.p,P=S.P[p],l=P?{n:P.leader,ch:P.ch,pos:[...P.pos]}:null;S.me=p;Object.keys(S).forEach(k=>{const o=S[k];if(o&&typeof o==='object'&&!Array.isArray(o)&&Object.prototype.hasOwnProperty.call(o,Z))delete o[Z]});if(S.plist.includes(Z))S.plist=S.plist.filter(x=>x!==Z);
 const el=S.stats;['mps','ppl','deals','vd','opp','orgA','goals','goalsDone','startShare','stats'].forEach(k=>{if(K[k]!==undefined)S[k]=K[k]});S.stats.lossStreak=0;S.min125=null;S.wkmode=a.wk;S.wk=0;S.cap=3;S.tab='pan';S.unity=clamp(50+a.un*1.4-a.deb*4,28,80);wipe();if(P)syncMPs();
 if(!win||!P)return {l,snap:a.snap,a};
 P.leader=a.you.nm;P.ch=a.you.ch;Object.assign(P,JSON.parse(JSON.stringify(a.you.prof)));S.rival={name:l.n,ch:l.ch,str:clamp(26+a.deb*8,0,62),pos:l.pos};if(!a.scal)S.stats.back=(S.stats.back||0)+1;GROUPS.forEach(g=>gm(p,g.id,.03));S.ppl&&S.ppl.forEach(x=>{x.b=clamp(x.b+(x.b>=50?6:-2),0,100);x.plot=0});screen();unlock(a.scal?'scalata154':'ritorno125');
 logm(a.you.nm+(a.scal?' conquista la guida di ':' riprende la guida di ')+P.name+'.');newsAdd('leader',{n:P.name,a:P.leader,b:l.n,pm:S.gov&&S.gov.pm===p},2.4);return {l,snap:a.snap,a}}
const SP=()=>{const a=A(),dn=a.v0-share(a.p);return [a.scal?['scusa','Racconta da dove vieni',clamp((a.you.ch-4.5)*.05,-.06,.12),a.you.ch>5?'Hai la voce per farti ascoltare':'Funziona se hai carisma']:['scusa','Ammetti i tuoi errori',clamp(.05+(window.ORG121?(ORG121.get(a.p).cre-50)*.002:0),0,.12),'Piace a chi ti aveva lasciato'],['attacca','Presenta il conto a '+LD().leader,clamp(dn*4,-.08,.14),dn>.004?'Il partito ha perso '+fmt1(dn*100)+' punti':'Ma il partito non ha perso voti'],['squadra','Porta sul palco una squadra',clamp(.03+a.un*.006-a.deb*.015,-.06,.12),a.un>4?'Hai lavorato per l’unità, e si vede':'Conta quanto hai unito il partito']]};
function cong(){const m=S.modal,a=A();if(m.res)return fin(m);if(!a)return fin({t:'Congresso',res:'Il congresso è già finito.'});
 return box('Congresso di '+E_(S.P[a.p].name),m.early?'Congresso anticipato':'Tu o '+E_(LD().leader),`<p class="lead" style="margin:10px 0">${m.early?'Il governo è caduto e si torna al voto: il partito deve scegliere subito chi lo guida. ':''}Ti segue il ${Math.round(a.f)}% degli iscritti. Hai dieci minuti di discorso: che cosa dici?</p><div class="stack">${SP().map(x=>B('disc:'+x[0],E_(x[1]),E_(x[3])+'. Possibilità di vincere: circa '+Math.round(prob(x[2])*100)+'%')).join('')}${a.scal?'<button class="btn" data-a="d125" data-v="nonora">Non ancora</button>':''}</div>`)}
function speak(k){const m=S.modal,a=A();if(!m||m.kind!=='cong125'||m.res||!a)return;const x=SP().find(q=>q[0]===k);if(!x)return;const w=RNG()<prob(x[2]),nm=S.P[a.p].name,ln=LD().leader;
 if(w){const r=back(true),pm=S.gov&&S.gov.pm===S.me;S.modal={kind:'cong125',t:'Il partito è di nuovo tuo',kk:'Congresso',res:'Alla terza sezione scrutinata il distacco è chiaro. '+ln+' ti stringe la mano e lascia il palco. '+(pm?'Torni anche a capo del governo.':'Si riparte dall’opposizione, con un partito che ha scelto te due volte.')+(a.deb?' Chi ti ha aiutato aspetta la sua parte.':'')};if(r.snap)S.snap125=r.snap}
 else{const r=back(false);S.dopo125={why:'Hai perso anche questo congresso.',k:'cong',you:a.you,ldr:r.l,tried:1,snap:r.snap};S.modal={kind:'dopo125'}}}
function scn(){const m=S.modal,a=A(),s=pool125().find(x=>x.id===m.s);if(m.res)return fin(m);if(!a||!s)return fin({t:'Il partito',res:'Il momento è passato.'});return box(a.scal?'La scalata':'Nella minoranza',E_(s.t),`<p class="lead" style="margin:10px 0">${E_(m.tx)}</p><div class="stack">${s.ch.map((c,i)=>B('sc:'+i,E_(c[0]),'')).join('')}</div>`)}
/* schermata */
function minScreen(){const a=A(),P=LD(),v=share(a.p),dv=v-a.v0,p=prob(),ql=Math.max(0,a.due-Math.floor(S.t)),pm=S.gov&&S.gov.pm===a.p;
 let h=`<div class="card stack"><div class="lbl">${E_(P.name)} · ${E_(seasonLabel(S.t))}</div><h2>Minoranza interna</h2><p>${E_(P.leader)} guida il partito${pm?' e il governo':''}. Tu, ${E_(a.you.nm)}, vuoi riprenderti il posto.</p><div><div class="row sp"><span>Iscritti con te</span><b class="mono">${Math.round(a.f)}%</b></div><div class="meter"><i style="width:${Math.round(a.f)}%;background:var(--accent)"></i></div></div><div class="row wrapr" style="gap:6px"><span class="chip">Possibilità al congresso ${Math.round(p*100)}%</span><span class="chip ${dv<-.002?'dn':dv>.002?'up':''}">Partito ${pc(v)} (${dv>=0?'+':'−'}${fmt1(Math.abs(dv)*100)} da quando non lo guidi)</span><span class="chip">Il tuo carisma ${fmt1(a.you.ch)} · ${fmt1(P.ch)} chi guida</span></div><p class="note">Congresso: ${E_(seasonLabel(a.due).toLowerCase())}${ql<=1?', il prossimo trimestre':''}. Se il partito perde voti gli iscritti guardano a te, altrimenti chi guida si rafforza. La stessa mossa due volte di fila rende la metà.</p></div>`;
 h+=`<div class="card" style="margin-top:12px"><h3>Che cosa fai in questo trimestre</h3><p class="note" style="margin-bottom:8px">${a.n===0?'Hai fatto le tue mosse.':a.n===1?'Ti resta una mossa.':'Hai due mosse, diverse tra loro.'}</p>${a.last?`<p style="margin-bottom:10px"><b>${E_(a.last.t)}.</b> ${E_(a.last.r)}</p>`:''}<div class="stack">${Object.entries(MV).map(([k,x])=>B('mv:'+k,E_(x[0]),E_(a.did[k]?'Fatto':x[3]&&x[3](a)?'Hai già promesso troppo':x[1]),a.n<1||a.did[k]||(x[3]&&x[3](a)))).join('')}</div></div>`;
 h+=`<div class="card" style="margin-top:12px"><h3>Intanto nel Paese</h3>${S.log.slice(0,4).map(l=>`<p style="font-size:14px;line-height:1.4;padding:7px 0;border-top:1px solid var(--line)">${E_(l.s)}</p>`).join('')}<button class="btn sm" data-a="d125" data-v="molla" style="margin-top:6px">Rinuncia al congresso</button></div>`;
 return h+`<div class="dock"><div class="in"><span class="note">${E_(seasonLabel(S.t))}</span><button class="btn pri" data-a="d125" data-v="avanti">Passa al trimestre dopo</button></div></div>`}
function doM(v){const a=A();if(!a)return;const [k,x]=v.split(':');
 if(k==='mv'){const q=MV[x];if(!q||S.modal||a.n<1||a.did[x]||(q[3]&&q[3](a)))return;a.n--;a.did[x]=1;const f0=a.f,r=q[2](a);if(a.scal)a.f=SC154.passo(f0,a.f);a.f=clamp(a.f,3,90);say(q[0],r)}
 else if(k==='sc'){const m=S.modal,s=m&&m.kind==='scn125'&&pool125().find(q=>q.id===m.s);if(!s||m.res||!s.ch[+x])return;m.t=s.t;m.kk=s.ch[+x][0];const f0=a.f;m.res=s.ch[+x][1](a);if(a.scal)a.f=SC154.passo(f0,a.f);a.f=clamp(a.f,3,90);const d=Math.round(a.f-f0);if(d)m.res+=' Iscritti con te: '+(d>0?'+':'−')+Math.abs(d)+'.';a.hist.push(s.t)}
 else if(k==='avanti'){if(!S.modal){quarter();top()}}
 else if(k==='molla'){if(S.modal)return;const r=back(false);S.dopo125={why:'Hai rinunciato al congresso.',k:'cong',you:a.you,ldr:r.l,tried:1};S.modal={kind:'dopo125'}}
 else if(k==='disc'){if(a.scal&&window.SC154)SC154.speak(x);else speak(x)}else if(window.SC154&&a.scal)SC154.doM(k,x)}
window.MIN125={A,LD,back,SP,scn,box,B,fin,prof,speak,enter,quarter,prob,found,SCN,MV,can,crew};

/* ---------- agganci ---------- */
const _sc=startCampaign;startCampaign=function(N,T){if(A()&&A().scal&&window.SC154){SC154.voto(()=>_sc.call(this,N,T));return}if(A()){A().snap=[N,T];S.screen='campaign';return}return _sc.apply(this,arguments)};
const _ra=renderAI;renderAI=function(){return A()?(A().scal&&window.SC154?SC154.screen():minScreen()):_ra.apply(this,arguments)};
const _pm=popModal;popModal=function(){const r=_pm.apply(this,arguments);if(S&&D()&&!S.modal&&!S.over)S.modal={kind:'dopo125'};
 if(S&&!S.modal&&!D()&&!A()&&S.snap125){const s=S.snap125;S.snap125=null;if(S.screen==='ai'||S.screen==='gov')startCampaign(s[0],Math.max(s[1],S.t))}return r};
const _rm=renderModal;renderModal=function(){const k=S&&S.modal&&S.modal.kind;return k==='dopo125'?dopo():k==='cong125'?cong():k==='scn125'?scn():_rm.apply(this,arguments)};
const _act=act;act=function(a,v){if(a==='d125'){v=String(v);if(S.modal&&S.modal.kind==='dopo125')doD(v);else doM(v);render();return}
 if(A()&&a==='endq'){if(!S.modal)quarter();render();top();return}
 if(a==='mclose'&&S&&S.modal&&S.modal.kind==='dopo125'&&!S.modal.res)return;
 return _act.apply(this,arguments)};
const _cs=careerScore;careerScore=function(){const s=S&&S.stats||{};return Math.max(0,_cs.apply(this,arguments)-(s.lost125||0)*150+(s.back||0)*250+(s.founded||0)*50)};
ACH.push(['ritorno125','Il ritorno','Riprendi la guida del partito dopo averla persa'],['fonda125','Daccapo','Fonda un nuovo partito dopo aver perso il tuo'],['erede125','Al momento giusto','Passa il testimone a chi hai indicato come erede']);
const _hm=helpModal;helpModal=function(){let h=_hm.apply(this,arguments);const i=h.indexOf('<div><b>Le persone intorno a te</b>');if(i>=0)h=h.slice(0,i)+'<div><b>Perdere il partito non è la fine</b><p class="note" style="margin-top:2px">Se perdi un congresso, se il partito ti sfiducia o dopo tre sconfitte di fila, scegli tu come continuare. Puoi restare in minoranza e preparare il congresso successivo mentre il partito lo guida il computer, fondare un nuovo partito con chi ti è fedele, continuare nei panni di chi ha preso il tuo posto oppure chiudere la carriera. Se hai indicato un erede puoi passare il testimone quando vuoi tu. Perdere la guida costa 150 punti, riprendersela ne vale 250.</p></div>'+h.slice(i);return h};
})();
