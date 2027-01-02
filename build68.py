open('cor195_gen.js','w').write('window.COR195='+__import__('json').dumps([open(f).read().split('\n',1)[1].strip() for f in ('correnti195.txt','famiglie195.txt')],ensure_ascii=False)+';')

txt=''.join(open('cities64%s.txt'%x).read()+'\n' for x in 'abcdefgh');h=open('palazzo_v52.html').read();m=open('more53.js').read()+'\n'+open('more54.js').read()+'\n'+open('more55.js').read()+'\n'+open('more56.js').read()+'\n'+open('clone57_gen.js').read()+'\n'+open('at57.js').read()+'\n'+open('more58.js').read()+'\n'+open('more59.js').read()+'\n'+open('more60.js').read()+'\n'+open('more79.js').read()+'\n'+open('more109.js').read()+'\n'+open('more145.js').read()+'\n'+open('more147.js').read()+'\n'+open('more150.js').read()+'\n'+open('more210.js').read()+'\n'+open('more220.js').read()+'\n'+open('more223.js').read()+'\n'+open('more61.js').read()+'\n'+open('more62.js').read()+'\n'+open('more63.js').read()+'\n'+'window.__CITYTXT='+__import__('json').dumps(txt)+';\n'+open('more64.js').read()+'\n'+open('more63c.js').read()+'\n'+open('more65.js').read()+''.join('\n'+open(f).read() for f in ['more66.js','more67.js','more68.js','more69.js','more70.js','more71.js','more72.js','more73.js','more74.js','more75.js','more76.js','more77.js','more78.js','more80.js','more81.js','more82.js','more83.js','more84.js','more85.js','more86.js','more87.js','more88.js','more89.js','more90.js','more91.js','more92.js','more93.js','more94.js','more95.js','more96.js','more97.js','more98.js','more99.js','more100.js','more101.js','more102.js','more103.js','more104.js','more105.js','more106.js','more107.js','more108.js','more110.js','more111.js','more112.js','more113.js','more114.js','more115.js','more116.js','more117.js','more118.js','more119.js','more120.js','more121.js','more122.js','more123.js','more124.js','more125.js','more126.js','more127.js','more128.js','more129.js','more130.js','more131.js','more132.js','more133.js','more134.js','more135.js','more136.js','more137.js','more138.js','more139.js','more140.js','more141.js','more213.js','more188.js','more142.js','more143.js','more144.js','more146.js','more148.js','more149.js','more151.js','more211.js','more152.js','more153.js','more154.js','more155.js','more156.js','more165.js','more166.js','more167.js','more168.js','more169.js','more170.js','more171.js','more172.js','more173.js','more174.js','more175.js','more176.js','more177.js','more178.js','more179.js','more180.js','more181.js','more182.js','more183.js','more184.js','more185.js','more186.js','more187.js','more189.js','more190.js','more191.js','more192.js','more193.js','more194.js','cor195_gen.js','more195.js','more196.js','more197.js','more198.js','more199.js','more200.js','more201.js','more202.js','more203.js','more204.js','more205.js','more206.js','more207.js','more208.js','more209.js','more214.js','more215.js','more216.js','more217.js','more218.js','more219.js','more221.js','more222.js','more224.js'] if __import__('os').path.exists(f));s=open('lx11.js').read()
a='/* ===== Statistiche (v49) ===== */';assert h.count(a)==1;h=h.replace(a,m+'\n'+a)
b=" if(S.tab==='leg'){h+=catChips();const ls=LAWS.filter(l=>lawAvail(l)&&!l.ct&&(!S.ui.lcat";assert h.count(b)==1
h=h.replace(b,b.replace("h+=catChips();","h+=apipePanel();h+=catChips();"))
c=" if(S.tab==='ele')h+=electTab('ai');";assert h.count(c)==1
h=h.replace(c,c+"\n if(S.tab==='cal')h+=calTab();\n if(S.tab==='aula')h+=aulaTab();\n if(S.tab==='tes')h+=tesTab();\n if(S.tab==='mon')h+=monTab();")
v0="'sto','rap','sta'].includes(S.tab))S.tab='pan'";assert h.count(v0)==1
h=h.replace(v0,"'sto','rap','sta','cal','aula','tes','mon','dec','min'].includes(S.tab))S.tab='pan'")
d="\nLX.forEach(([id,name,cat,d,pos,g,ex,its])=>{";assert h.count(d)==1
h=h.replace(d,"\n"+s+d)
x="q=clamp(presDLRefuse()*.35+(R?R.r*.4:0)+(it.qm||0),0,.25)";assert h.count(x)==1
h=h.replace(x,"q=clamp((presDLRefuse()*.35+(R?R.r*.4:0))*OPT('rinv')+(it.qm||0),0,.25)")
h=h.replace("if(k==='PT'){const vt=mark(voteLaw(l),2/3)","if(k==='CA'){const vt=voteLaw(l,null,{only:['C']});if(!vt.pass)return fail(vt,'La maggioranza dei Comuni vota contro.');const f=caFormula(l);if(!f.ok)return fail(vt,'Formula 7/50: servono almeno sette province con metà della popolazione. Ne hai '+f.n+' su dieci, con il '+Math.round(f.pop)+'% degli abitanti.');S.modal={kind:'vote',l:id,vt,note:done('Approvata dai Comuni e da sette province su dieci con oltre metà della popolazione.')};return}\n if(k==='JP'){const vt=mark(voteLaw(l),2/3);if(!vt.pass)return fail(vt,'Servivano i due terzi della Camera.');return toRef(vt,'Approvata con i due terzi: ora serve il referendum confermativo, il prossimo trimestre.')}\n if(k==='US'){const vt=mark(voteLaw(l,null,{only:['C','S'],cons:true}),2/3);if(!vt.pass)return fail(vt,'Servono i due terzi di Camera e Senato.');const ys=usStatesYes(l);if(ys<38)return fail(vt,'Il Congresso approva, ma gli Stati non ratificano: ne servono 38 su 50 e solo '+ys+' sono a favore.');S.modal={kind:'vote',l:id,vt,note:done('Approvato dal Congresso con i due terzi e ratificato da '+ys+' Stati su 50.')};return}\n if(k==='PT'||k==='AT'||k==='SE'||k==='BE'||k==='DK'||k==='FI'){const vt=mark(voteLaw(l),2/3)").replace("if(k==='PT')return mark(voteLaw(l),2/3);","if(k==='CA')return voteLaw(l,null,{only:['C']});if(k==='JP')return mark(voteLaw(l),2/3);if(k==='US')return mark(voteLaw(l,null,{only:['C','S'],cons:true}),2/3);if(k==='PT'||k==='AT'||k==='SE'||k==='BE'||k==='DK'||k==='FI')return mark(voteLaw(l),2/3);")
# US: nessun ballottaggio, Senato nella scheda del Parlamento, testo snap Giappone
h=h.replace("const dv=directVote(S.const.head==='pres')","const dv=directVote(S.const.head==='pres'&&CID()!=='US')")
h=h.replace("I ${T==='First Minister'?'First Minister':T.split(' ')[0]+' più popolari'}","I ${T==='First Minister'?'First Minister':(({US:'governatori',JP:'governatori',CA:'premier provinciali',AT:'Landeshauptleute',BE:'ministri-presidenti',SE:'presidenti regionali',IE:'presidenti regionali',DK:'presidenti di Regione',FI:'presidenti di Regione'})[CID()]||T.split(' ')[0].replace(/^presidente$/,'presidenti'))+' più popolari'}")
h=h.replace("if(SEN()||(c.id==='ES'&&S.const.sen!=='none'))h+=","if(SEN()||c.id==='US'||(c.id==='ES'&&S.const.sen!=='none'))h+=")
h=h.replace("${c.bicam?'Senato della Repubblica':'Senado'}</div>${hemi(S.sseats","${c.bicam?'Senato della Repubblica':c.id==='US'?'Senato (100 seggi)':'Senado'}</div>${hemi(S.sseats")
h=h.replace("<p class=\"note\" style=\"text-align:center\">${c.bicam?(S.const.sen==='regioni'","<p class=\"note\" style=\"text-align:center\">${c.id==='US'?'Le leggi ordinarie richiedono 60 voti (ostruzionismo); quelle di spesa e di entrata passano con 51. Il Presidente può porre il veto: per superarlo servono i due terzi di entrambi i rami.':c.bicam?(S.const.sen==='regioni'")
h=h.replace("Si vota tra cinque settimane. Se perdi, il governo è finito. Oggi","${CID()==='JP'?'In Giappone il Primo Ministro sceglie il momento del voto: con un buon gradimento ne trae vantaggio. ':''}Si vota tra cinque settimane. Se perdi, il governo è finito. Oggi")
h=h.replace("PT:'OT'})[CID()]","PT:'OT',AT:'Bundesanleihen',CA:'Titoli canadesi',JP:'JGB',US:'Treasury',SE:'Statsobligationer',BE:'OLO',IE:'Gilt irlandesi',DK:'Statsobligationer danesi',FI:'Titoli di Stato finlandesi'})[CID()]")
h=h.replace("const isEU=()=>isEuro()||CID()==='PL'","const isEU=()=>(S&&S.intl&&S.intl.eu!=null)?!!S.intl.eu:(isEuro()&&CID()!=='AD'&&CID()!=='SM')||((CID()==='SE'&&YR0()>=1995)||(CID()==='PL'&&YR0()>=2004)||(CID()==='DK'&&YR0()>=1973)||(['DE','FR','BE'].includes(CID())&&YR0()>=1958)||(CID()==='AT'&&YR0()>=1995)||(CID()==='CZ'&&YR0()>=2004)||(CID()==='RO'&&YR0()>=2007))||(CID()==='UK'&&YR0()<2020&&YR0()>=1973)||(CID()==='IT'&&YR0()>=1993)")
t="const isEuro=()=>!!CO().euro;";assert h.count(t)==1
h=h.replace(t,"const YR0=()=>{const m=/(\\d{4})$/.exec(String((S&&S.cid)||''));return m?+m[1]:2026};"+t)
for a,b in (("['Lascia gestire all’Unione europea',","['Lascia fare ai mediatori internazionali',"),("['Bruxelles prende tempo.',1,2]","['I mediatori prendono tempo.',1,2]")):
 assert h.count(a)==1;h=h.replace(a,b)
t="Bruxelles vigila sugli aiuti di Stato.'";assert h.count(t)==1
h=h.replace(t,"'+(isEU()?'Bruxelles vigila sugli aiuti di Stato.':'Un salvataggio pubblico va spiegato ai contribuenti.')")
h=h.replace("isEuro()?'BCE':'Bank of England'","isEuro()?'BCE':MON135.bank()")

def P(a,c,n=1):
    global h
    assert h.count(a)==n,(a,h.count(a))
    h=h.replace(a,c)
P("const ua=largestRem(rw,nUni);","const ua=(ch==='C'&&law.col)?colFix(law.col,rw,nUni):largestRem(rw,nUni);")
P("const i=collegio(reg[r.id]);wins[i]=(wins[i]||0)+1}});","const i=collegio(gerryAdj(reg[r.id],r.id,law));wins[i]=(wins[i]||0)+1}});")
P("if(m.kind==='manovra')h=manovraModal(m);","if(m.kind==='manovra')h=manovraModal(m);if(m.kind==='bdaula')h=bdAulaModal(m);if(m.kind==='segm')h=segModal(m);")
P("else if(a==='bvote')budgetFinal(v==='fid');","else if(a==='bvote')budgetFinal(v==='fid');else if(a==='bda')bdaAct(v);else if(a==='seg')segAct(v);else if(a==='colset'||a==='gmset')x61act(a,v);")
P("Autunno 2026, con il Parlamento e il governo di oggi.</span></button></div>`+","Autunno 2026, con il Parlamento e il governo di oggi.</span></button>`+`<button class=\"btn ${SETUP.mode==='seg'?'on':''}\" data-a=\"setm\" data-v=\"seg\"><b>Segretario di partito</b><span>Governo e Parlamento di oggi, ma sei il segretario: la direzione e il congresso possono mandarti a casa.</span></button></div>`+")
P("h+=`<div class=\"sep\"></div><div class=\"note\"><b>${esc(L.desc)}</b></div>","h+=colPanel(d,c);h+=`<div class=\"sep\"></div><div class=\"note\"><b>${esc(L.desc)}</b></div>")
P("Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom).map(","Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city).map(")

P("role:S.const.head==='pres'?'Presidente':'capo del governo'","role:S.const.head==='pres'?(CO().city?'Sindaco':'Presidente'):'capo del governo'")
P("IE:'Gilt irlandesi',DK:'Statsobligationer danesi',FI:'Titoli di Stato finlandesi'})[CID()];","IE:'Gilt irlandesi',DK:'Statsobligationer danesi',FI:'Titoli di Stato finlandesi',CH:'Titoli della Confederazione',NO:'Titoli di Stato norvegesi',CZ:'Titoli di Stato cechi',RO:'Titoli di Stato romeni',BR:'Titoli di Stato brasiliani',KR:'Titoli di Stato coreani',AR:'Titoli di Stato argentini',AU:'Titoli di Stato australiani',NZ:'Titoli di Stato neozelandesi',AL:'Titoli di Stato albanesi',SM:'Titoli di Stato sammarinesi',LU:'Titoli di Stato lussemburghesi',IS:'Titoli di Stato islandesi',AD:'Titoli di Stato andorrani',MT:'Titoli di Stato maltesi'})[CID()]||'titoli comunali';")

P("data-v=\"seg\"><b>Segretario di partito</b><span>Governo e Parlamento di oggi, ma sei il segretario: la direzione e il congresso possono mandarti a casa.</span></button></div>`+","data-v=\"seg\"><b>Segretario di partito</b><span>Governo e Parlamento di oggi, ma sei il segretario: la direzione e il congresso possono mandarti a casa.</span></button>`+carBtn()+")
P("if(m.kind==='segm')h=segModal(m);","if(m.kind==='segm')h=segModal(m);if(m.kind==='carm')h=carModal(m);")
P("else if(a==='seg')segAct(v);","else if(a==='seg')segAct(v);else if(a==='car')carAct(v);else if(a==='setcar')SETUP.car=v;else if(a==='setcg')SETUP.cshow=!SETUP.cshow;")
P("if(a==='setc'){SETUP.cid=v;SETUP.pid=null}","if(a==='setc'){SETUP.cid=v;SETUP.pid=null;SETUP.car=null;SETUP.cshow=!!C[v].city}")
P("Nove Paesi e nove scenari storici","Sedici Paesi, oltre duecento città e gli scenari storici")
P("h+=`<p class=\"note\">${esc(c.sys)}</p>`;","h+=`<p class=\"note\">${esc(c.sys)}</p>`+cityPanel();")

P('<div class="lbl" style="margin-top:6px">Scenari storici</div><div class="opts">\'+Object.entries({...SCEN,...SCENX}).sort((a,b)=>a[1].t0-b[1].t0).map(([k,s])=>`<button class="btn ${SETUP.cid===k?\'on\':\'\'}" data-a="setc" data-v="${k}"><b>${esc(s.label)}</b><span>${esc(s.sub)}</span></button>`).join(\'\')+\'</div>',"'+scenPanel()+'")
P("<div class=\"sep\" style=\"margin:14px 0\"></div><h3>Fondi due partiti</h3>","${partyAdminHtml()}<div class=\"sep\" style=\"margin:14px 0\"></div><h3>Fondi due partiti</h3>")
P("[...c.parties.filter(p=>!p.np),...mine]","[...c.parties.filter(p=>!p.np&&!(((allCustoms()[SETUP.cid]||{}).removed)||[]).includes(p.id)),...mine]")
P("['rap','Rapporti'],","['rap','Rapporti'],['min','Ministri'],",2)
P("if(S.tab==='rap')h+=rapTab();","if(S.tab==='rap')h+=rapTab();if(S.tab==='min')h+=minTab();")
P("rap:rapTab,","rap:rapTab,min:minTab,")
P("if(RNG()<.6){const pool=CEV.filter(e=>(!e.cond||e.cond())&&!(c.seen||[]).includes(e.id));if(pool.length){const ev=pool[Math.floor(RNG()*pool.length)];c.seen=[...(c.seen||[]),ev.id];openEvent(ev,'c')}}","if(RNG()<.6){const ev=pickCampEv(c);if(ev)openEvent(ev,'c')}")
P("const pool=GEV.filter(e=>(!e.cond||e.cond())&&e.id!=='tension');const ev=pool[Math.floor(RNG()*pool.length)];\n   bumpIssue","const ev=pickAIGovEv();if(!ev)return;\n   bumpIssue")
# --- v74: sistemi elettorali e coalizioni ---
P("   formGov(f,co.cab,[]);return;","   formGov(f,co.cab,co.sup||[]);return;")
P("logm('Il Presidente non scioglie: in Parlamento c’è una maggioranza alternativa.');formGov(f,co.cab,[]);return}}","logm('Il Presidente non scioglie: in Parlamento c’è una maggioranza alternativa.');formGov(f,co.cab,co.sup||[]);return}}")
P("if(co){formGov(inv.f,co.cab,[]);return}","if(co){formGov(inv.f,co.cab,co.sup||[]);return}")
P("if(co){alt={f,cab:co.cab};break}","if(co){alt={f,cab:co.cab,sup:co.sup||[]};break}")
P("formGov(alt.f,alt.cab,[]);return}","formGov(alt.f,alt.cab,alt.sup||[]);return}")
P("${c.rule==='absolute'?'Serve la maggioranza assoluta dei seggi.':'Servono più sì che no","${c.rule==='negative'?'Il governo cade solo se la maggioranza assoluta dei seggi vota contro: astenuti e assenti non contano.':c.rule==='absolute'?'Serve la maggioranza assoluta dei seggi.':'Servono più sì che no")
OLDTR="if(law.tr&&xs.length>1){xs.sort((a,b)=>b[1]-a[1]);const tot=xs.reduce((a,x)=>a+x[1],0);if(xs[0][1]/(tot||1)<.5){const A=xs[0],B=xs[1];const la=elig(S.coal[A[0]])[0],lb=elig(S.coal[B[0]])[0];let a=A[1],b=B[1];xs.slice(2).forEach(([j,x])=>{const o=elig(S.coal[j])[0];if(!o)return;const wa=1/(1+dist(o,la)+(vetoed(o,la)?2:0)),wb=1/(1+dist(o,lb)+(vetoed(o,lb)?2:0));a+=x*.75*wa/(wa+wb);b+=x*.75*wb/(wa+wb)});best=a*Math.exp(gauss()*.05)>=b*Math.exp(gauss()*.05)?A[0]:B[0]}}"
P(OLDTR,"if(law.tr&&xs.length>1){best=trWinner(xs,elig)}")
P("logm('Il Presidente non incarica il primo partito: sceglie '","logm(hosU()+' non incarica il primo partito: sceglie '")
P("'Il Presidente della Repubblica non ti affida l’incarico pur avendo più seggi: ha scelto '","hosU()+' non ti affida l’incarico pur avendo più seggi: ha scelto '")
P("if(CO().bicam&&!F.tecTried)","if(window.tecOK&&tecOK()&&!F.tecTried)")
P("(pm==='TEC'?'Il Presidente della Repubblica ha affidato l’incarico a '","(pm==='TEC'?hosU()+' ha affidato l’incarico a '")
t="+(p.camp[r.id]||0)+(p.gm[g.id]||0)";assert h.count(t)==1
h=h.replace(t,"+(typeof CK==='function'?CK():1)*((p.camp[r.id]||0)+(p.gm[g.id]||0))")
t="if(S.tab==='leg'){h+=apipePanel();h+=catChips();const ls=LAWS.filter(l=>lawAvail(l)&&!l.ct&&(!S.ui.lcat||l.cat===S.ui.lcat));const open=ls.filter(l=>!S.passed.includes(l.id)).map(l=>({l,s:support(S.me,l)})).sort((a,b)=>b.s-a.s).map(x=>x.l);"
assert h.count(t)==1
i=h.index(t);j=h.index("\n if(S.tab==='ele')h+=electTab('ai');",i);h=h[:i]+"if(S.tab==='leg')h+=apipePanel()+oppLawsTab(partner);"+h[j:]
t="function tabs(list){return";assert h.count(t)==1
h=h.replace(t,"function tabs(list){if(typeof window.groupTabs==='function')return window.groupTabs(list);return")
t="const dx=Math.max(0,e.def-3.5);";assert h.count(t)==1
h=h.replace(t,"const dx=Math.min(4,Math.max(0,e.def-3.5));")
t="if(S.gov&&!playerPM&&E().def>3.2){M().cost-=(S.gov.pm==='TEC'?.2:.12)+.04*(E().def-3.2)}";assert h.count(t)==1
h=h.replace(t,"const sdef=E().def+(E().cyc||0)-S.temp.reduce((a,x)=>a+x.c,0);if(S.gov&&!playerPM){if(sdef>3.2)M().cost-=(S.gov.pm==='TEC'?.2:.12)+.04*(sdef-3.2);else if(sdef<0&&M().cost<0)M().cost=Math.min(0,M().cost+.15)}")
t="const isEuro=()=>!!CO().euro;";assert h.count(t)==1
h=h.replace(t,"const isEuro=()=>(S&&S.intl&&S.intl.euro!=null)?!!S.intl.euro:!!CO().euro;")
# --- v147: il nome di chi guida il governo (puo' non essere il leader del partito) ---
P("S.gov={pm,cab:[...cab],sup:[...sup],since:S.t,psat:{}};","S.gov={pm,cab:[...cab],sup:[...sup],since:S.t,psat:{},pmn:window.PM137?PM137.take(pm):null};")
i=h.index("newsAdd('govnew',{n:S.P[pm].leader");j=h.index("applyProm();",i);x=h[i:j];assert x.count("S.P[pm].leader")==3;h=h[:i]+x.replace("S.P[pm].leader","PMN()")+h[j:]
P("' viene eletto al posto di '+S.P[was].leader","' viene eletto al posto di '+PMN()")
assert h.count("S.P[S.gov.pm].leader")>=7;h=h.replace("esc(S.P[S.gov.pm].leader||'Premier')","esc(PMN()||'Premier')").replace("S.P[S.gov.pm].leader","PMN()")
P("esc(S.P[g.pm].leader)}</div><h2>","esc(PMN())}</div><h2>")
P("esc(COG(S.P[g.pm].leader))","esc(COG(PMN()))")
P("const pm=S.gov&&S.gov.pm===p;logm(","const pm=S.gov&&S.gov.pm===p&&!S.gov.pmn;logm(")
# --- v147: sigle reali e successori con un nome fisso ---
P("const lab=p=>p==='ALT'?","const lab=p=>window.REALAB&&REALAB(p)?REALAB(p):p==='SVA'?'a vita':p==='ALT'?")
P("[g.pm,...g.cab].map(p=>p).join(' + ')","[g.pm,...g.cab].map(p=>esc(lab(p))).join(' + ')")
P("g.sup.join(', ')","g.sup.map(p=>esc(lab(p))).join(', ')")
P("function genName(pid){","function genName(pid,raw){const bq=window.BENCH137&&S.P&&!raw?BENCH137.free(pid||S.me):[];if(bq.length)return BENCH137.use(bq[Math.floor(RNG()*Math.min(2,bq.length))]);")
P("S.govs[r.id]={p,name:genName(p),pop:Math.round","S.govs[r.id]={p,name:genName(p,1),pop:Math.round")
P("S.govs[r.id]={p,name:genName(p),pop:55}","S.govs[r.id]={p,name:genName(p,1),pop:55}")
P("S.govs[x.r]={p:x.p,name:genName(x.p),pop:40}","S.govs[x.r]={p:x.p,name:genName(x.p,1),pop:40}")
P("· rapporto ${esc(relLab(rel2(p,S.me)).toLowerCase())}","· rapporti ${esc(relLab(rel2(p,S.me)).toLowerCase())}")
# --- v149: azioni a settimana e testi delle difficoltà ---
P("c.week++;c.act=3;","c.week++;c.act=window.ACT139?ACT139():3;")
P('<div class="pips">${[0,1,2].map(i=>`<i class="${i<c.act','<div class="pips">${Array.from({length:Math.max(c.act,window.ACT139?ACT139():3)},(_,i)=>i).map(i=>`<i class="${i<c.act')
P('Array.from({length:Math.max(3,c.act)},(_,i)=>','Array.from({length:Math.max(window.ACT139?ACT139():3,c.act)},(_,i)=>')
P("'Hai tre azioni a settimana. I comizi","'Hai tre azioni a settimana, quattro in facile, cinque in Arcade. I comizi")
P("'Avversari meno aggressivi, mercati e alleati più pazienti.'","'Quattro azioni a settimana in campagna, i consigli dello staff, errori che costano meno. Avversari più deboli, mercati e alleati pazienti.'")
P("'L’equilibrio pensato per il gioco.'","'Tre azioni a settimana e nessun consiglio: gli avversari giocano alla pari.'")
P("'Avversari agguerriti, mercati nervosi, alleati litigiosi.'","'Tre azioni a settimana. Gli avversari leggono i dati e rispondono alle tue mosse; mercati nervosi, alleati litigiosi.'")
# --- v148: il partito creato da te sta in cima alla lista ---
P("[...c.parties.filter(p=>!p.np&&!(((allCustoms()[SETUP.cid]||{}).removed)||[]).includes(p.id)),...mine]","[...mine,...c.parties.filter(p=>!p.np&&!(((allCustoms()[SETUP.cid]||{}).removed)||[]).includes(p.id))]")
# --- v176: prima del 2026 t è negativo e -205%4 fa -1, non 3: la sessione di bilancio non si apriva mai negli scenari storici ---
import re as _re
h,_n=_re.subn(r"S\.t%4===3(?=&&S\.budgetT|\)it\.push\(\['Sessione)","QT4(S.t)===3",h);assert _n>=11,_n
P("while(t%4!==3)t++;","while(QT4(t)!==3)t++;")
P("while(x%4!==1)x++;","while(QT4(x)!==1)x++;")
P("if(!CO().city){let t=S.t+1;while(t%4!==1)t++;","if(!CO().city&&S.t>=0){let t=S.t+1;while(t%4!==1)t++;")
P("function nextSpring(t){","/* il trimestre dell'anno, 0-3, anche prima del 2026 */\nfunction QT4(t){return((t%4)+4)%4}\nfunction nextSpring(t){")
P("Mercati e Bruxelles reagiscono male.'","'+(isEU()?'Mercati e Bruxelles reagiscono male.':'I mercati reagiscono male.')")
h=h.replace("S.budgetT===S.t?'Manovra approvata per quest’anno.':","S.budgetT===S.t?'Manovra approvata per quest’anno.':S.budgetTry===S.t&&QT4(S.t)===3?'Il Parlamento ha già bocciato la manovra in questa sessione: si va all’esercizio provvisorio e se ne riparla il prossimo autunno.':")
# --- v176: un governo tecnico non è un partito: niente carisma né consensi da muovere ---
P("function gm(p,g,v){S.P[p].gm","function gm(p,g,v){if(!S.P[p])return;S.P[p].gm")
P("function ch(p,v){S.P[p].ch=","function ch(p,v){if(!S.P[p])return;S.P[p].ch=")
P("euCouncil=function(){const pm=S.gov&&S.gov.pm;if(!pm)return;","euCouncil=function(){const pm=S.gov&&S.gov.pm;if(!pm||!S.P[pm])return;")
# --- v177: Arcade e Facile anche al governo ---
P("+.06*(47-fat-S.sat[g.id])","+VERSO194(fat,S.sat[g.id],g.id)")
P("<span>${esc(p.leader)} · ${esc(p.fam)}</span><span class=\"mono\">Sondaggi","<span>${esc(p.leader)} · ${esc(RIGA195(p))}</span><span class=\"mono\">Sondaggi")
P("+role*(S.sat[g.id]-50)*.026","+role*(VOTO194(g.id)-50)*.026")
P("govRole(p.id)*(S.sat[g.id]-50)*CONS.role","govRole(p.id)*(VOTO194(g.id)-50)*CONS.role")
P("GROUPS.forEach(g=>S.sat[g.id]=S.sat[g.id]*(1-k)+56*k)}","GROUPS.forEach(g=>S.sat[g.id]=S.sat[g.id]*(1-k)+56*k);TAGLIA194(1-k)}")
P("'Cinque azioni a settimana e i consigli dello staff. Gli avversari perdonano quasi tutto.'","'Cinque azioni a settimana e i consigli dello staff. In campagna i volontari recuperano se resti indietro. Al governo hai due punti in più a trimestre e gli errori pesano meno di un terzo.'")
# --- v186: «mai» era scritto -99, ma negli scenari prima del 2001 il tempo è già sotto -99: scioglimento del Presidente, catene di eventi e interventi sui conti restavano bloccati ---
for _a,_b in (("lastDiss:-99}","lastDiss:-9999}"),("lastChain||-99)","lastChain||-9999)"),("budgetT=-99","budgetT=-9999"),("S.t-S.semi.lastDiss<4","S.semi.lastDiss!==-99&&S.t-S.semi.lastDiss<4")):
  assert h.count(_a)>=1,_a;h=h.replace(_a,_b)
# --- v187: Andorra usa l'euro ma non è nell'Unione: niente procedure, pareri o regole di Bruxelles. Nei Paesi piccoli le cifre sotto il miliardo si leggono in milioni ---
h=h.replace("const isEU=()=>","const ueReg=()=>isEuro()&&((CID()!=='AD'&&CID()!=='SM')||isEU());const isEU=()=>",1)
for _a in ("cond:()=>isEuro()&&!S.eu.edp","${isEuro()?`<tr><td>Procedura per deficit","${isEuro()?'Le regole europee fissano","${isEuro()?' Dopo il voto arriva il parere","if(isEuro()&&S.t%4===3)euYearEnd()","if((isEuro()&&(S.t%4===1","${isEuro()?'<p class=\"note\" style=\"margin-top:8px\">Le regole europee chiedono"):
  assert h.count(_a)>=1,_a;h=h.replace(_a,_a.replace("isEuro()","ueReg()"))
P("const mld=pctv=>{const v=pctv*(CO().gdp||2000)/100;","const mln187=v=>['LU','AD','MT','SM'].includes(CID())&&!CO().city&&Math.abs(v)<.95?String(Math.round(Math.abs(v)<.01?v*1000:Math.round(v*200)*5)).replace(/^-?0$/,'0').replace('-','−')+' mln':null;const mld=pctv=>{const v=pctv*(CO().gdp||2000)/100;const z=mln187(v);if(z)return z;")
P("const mld2=x=>{const v=x*(CO().gdp||2000)/100;","const mld2=x=>{const v=x*(CO().gdp||2000)/100;const z=mln187(v);if(z)return z;")
P("${fmt1(cost)} mld ${CO().cur} l’anno","${mln187(cost)||fmt1(cost)+' mld'} ${CO().cur} l’anno")
# le versioni «di destra» e «di sinistra» dei testi avevano numeri pensati per 59 milioni di abitanti: 30.000 medici assunti anche ad Andorra
P("Object.assign(o,AMD[id].pre[side]||{})","Object.assign(o,pre187(id,side))")
P("function emDef(id,pm){","function pre187(id,side){const o={...(AMD[id].pre[side]||{})};if(AMD[id].it)AMD[id].it.forEach(it=>{if(it._sc&&o[it.k]!=null){const st=it.step||1;o[it.k]=clamp(Math.round(o[it.k]*C2().pop/59/st)*st,it.min,it.max)}});return o}\nfunction emDef(id,pm){")
# i vertici NATO solo per chi sta nell'Alleanza
P("if(S.t%4===2){if(S.modal)S.queue.push({kind:'evq',id:'nato',ek:'g'})","if(S.t%4===2&&!(S.intl&&!S.intl.nato)){if(S.modal)S.queue.push({kind:'evq',id:'nato',ek:'g'})")
P("Ogni anno c’è il vertice NATO${['IT','DE','UK'].includes(CID())?' e il G7':''}.","${S.intl&&!S.intl.nato?(['IT','DE','UK'].includes(CID())?'Ogni anno c’è il G7.':'Il Paese non fa parte della NATO.'):`Ogni anno c’è il vertice NATO${['IT','DE','UK'].includes(CID())?' e il G7':''}.`}")
P("una fabbrica con 3.000 lavoratori in","una fabbrica con '+((CO().gdp||2000)<110?'300':'3.000')+' lavoratori in")
open('palazzo_v68.html','w').write(h)
