// Leggi elettorali e regole di fiducia: prove su voti sintetici. Uso: node tel.js index.html
require('./th.js')(process.argv[2],`
let ok=0,ko=0;const fail=[];
const T=(name,cond,info)=>{if(cond)ok++;else{ko++;fail.push(name+(info?' ['+info+']':''))}};
const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
// voti uniformi in tutte le regioni: share = {partito: quota}
function alloc(id,share,seed){newGame(id,C[id].gov.pm,'now');const c=CO();const sh=computeShares();const ids=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed);
 const nat={};ids.forEach(p=>nat[p]=share[p]||0);const t=sum(nat);ids.forEach(p=>nat[p]/=t);
 const reg={};c.regions.forEach(r=>{reg[r.id]={};S.plist.forEach(p=>reg[r.id][p]=nat[p]||0)});
 sh.nat={...nat};sh.reg=reg;return {a:allocate(sh,mulberry(seed||7)),ids,nat}}
function three(id){newGame(id,C[id].gov.pm,'now');return S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&!S.P[p].minority).slice(0,4)}
// --- Svezia e Austria: soglia nazionale del 4%, totale seggi ---
for(const [id,seats] of [['SE',349],['AT',183]]){const [A,B,X,Y]=three(id);
 const r=alloc(id,{[A]:.52,[B]:.40,[X]:.038,[Y]:.042});const s=r.a.seats;
 T(id+' soglia 4%: 3,8% resta fuori',(s[X]||0)===0,s[X]);T(id+' soglia 4%: 4,2% entra',(s[Y]||0)>=1,s[Y]);T(id+' seggi totali',sum(s)===seats,sum(s));
 T(id+' legge attiva',CO().elaw===(id==='SE'?'se4':'at4'),CO().elaw)}
// --- Irlanda: nessuna soglia nazionale, ma una quota diffusa del 3% non vince seggi ---
{const [A,B,X]=three('IE');const r=alloc('IE',{[A]:.45,[B]:.45,[X]:.03},3);T('IE totale 174',sum(r.a.seats)===174,sum(r.a.seats));T('IE soglia nazionale assente (legge stv)',ELAWS[CO().elaw].thr===0,CO().elaw)}
// --- Belgio: soglia del 5% per circoscrizione ---
{const [A,B,X,Y]=three('BE');const r=alloc('BE',{[A]:.5,[B]:.44,[X]:.04,[Y]:.06});const s=r.a.seats;T('BE totale 150',sum(s)===150,sum(s));T('BE 4% fuori',(s[X]||0)===0,s[X]);T('BE 6% dentro',(s[Y]||0)>=1,s[Y])}
// --- Giappone: 289 collegi uninominali e 176 proporzionali ---
{newGame('JP',C.JP.gov.pm,'now');const L=ELAWS[CO().elaw];const regs=CO().regions.filter(r=>!r.fixed);const tot=regs.reduce((a,r)=>a+r.seats,0);
 T('JP legge mista',L.uni>.6&&L.uni<.64,L.uni);T('JP seggi uninominali ~289',Math.abs(Math.round(tot*L.uni)-289)<=2,Math.round(tot*L.uni));T('JP 465 seggi',tot===465,tot)}
// --- Francia: ballottaggio con triangolari ---
{newGame('FR',C.FR.gov.pm,'now');const elig=cl=>cl.filter(p=>!S.P[p].fixed&&!S.P[p].noseat);const n=S.coal.length;let three=0,wins={};
 const xs0=()=>[[0,.34],[1,.31],[2,.27],[3,.08]];RNG=mulberry(11);
 for(let k=0;k<2000;k++){const w=trWinner(xs0(),elig);wins[w]=(wins[w]||0)+1}
 T('FR ballottaggio: il primo blocco vince più spesso del terzo',(wins[0]||0)>(wins[2]||0),JSON.stringify(wins));
 T('FR nessun candidato sotto il 18% vince',!wins[3],JSON.stringify(wins));
 const w1=trWinner([[0,.55],[1,.3],[2,.15]],elig);T('FR chi supera il 50% vince subito',w1===0,w1)}
// --- fiducia: regola negativa (Svezia, Portogallo, Francia, Paesi Bassi) ---
for(const id of ['SE','PT','FR','NL']){newGame(id,C[id].gov.pm,'now');T(id+' regola negativa',(S.const&&S.const.rule||CO().rule)==='negative',CO().rule)}
for(const id of ['AT','IE','BE']){newGame(id,C[id].gov.pm,'now');T(id+' regola semplice',CO().rule==='simple',CO().rule)}
// sfiducia costruttiva solo in DE, ES, PL, BE
for(const id of Object.keys(C).filter(k=>!C[k].scen&&!C[k].custom&&!C[k].city)){newGame(id,C[id].gov.pm,'now');const want=['DE','ES','PL','BE'].includes(id);T(id+' sfiducia costruttiva '+(want?'sì':'no'),!!S.const.constr===want,S.const.constr)}
// fiducia negativa: un governo di minoranza passa se i contrari non sono la maggioranza assoluta
{newGame('SE',C.SE.gov.pm,'now');const sh=S.seats;const ps=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed&&(sh[p]||0)>0);const f=ps.sort((a,b)=>sh[b]-sh[a])[0];const v=confidence(f,[],[]);
 const no=v.ch[0].no;T('SE negativa coerente con i voti contrari',v.pass===(no<Math.floor(v.ch[0].tot/2)+1),'no '+no)}
// governo tecnico disponibile in IT, GR, BE
for(const id of ['IT','GR','BE']){newGame(id,C[id].gov.pm,'now');T(id+' governo tecnico disponibile',tecOK(),id)}
for(const id of ['DE','SE','UK']){newGame(id,C[id].gov.pm,'now');T(id+' niente governo tecnico',!tecOK(),id)}
// capo dello Stato
newGame('ES',C.ES.gov.pm,'now');T('ES: il Re',hosU()==='Il Re',hosU());newGame('DE',C.DE.gov.pm,'now');T('DE: Presidente federale',hosU()==='Il Presidente federale',hosU());newGame('IT',C.IT.gov.pm,'now');T('IT: Presidente della Repubblica',/Presidente della Repubblica/.test(hosU()),hosU());
// scioglimento anticipato: regole per Paese
{const tryS=(id,setup)=>{newGame(id,C[id].gov.pm,'now');S.me=S.gov.pm;S.screen='gov';if(setup)setup();S.modal=null;render=()=>{};act('askSnap');return S.modal};
 let m=tryS('ES',()=>{S.lastRes={t:S.t-2,nat:{}}});T('ES: niente scioglimento a meno di un anno dal voto',m&&m.kind==='msg'&&/anno/.test(m.tx),m&&m.kind);
 m=tryS('ES',()=>{S.lastRes={t:S.t-8,nat:{}}});T('ES: dopo un anno si può chiedere',m&&m.kind==='confirmSnap',m&&m.kind);
 m=tryS('PT',()=>{S.lastRes={t:S.t-1,nat:{}}});T('PT: niente scioglimento nei sei mesi dopo il voto',m&&m.kind==='msg',m&&m.kind);
 m=tryS('GR',()=>{S.lastRes={t:S.t-3,nat:{}}});T('GR: niente scioglimento nei primi 18 mesi',m&&m.kind==='msg',m&&m.kind);
 m=tryS('PL',()=>{S.lastRes={t:S.t-8,nat:{PIO:.95}}});T('PL: il primo partito di opposizione in calo non vota lo scioglimento',m&&m.kind==='msg'&&/non ha interesse/.test(m.tx),m&&(m.kind+' '+m.tx));
 m=tryS('PL',()=>{S.lastRes={t:S.t-8,nat:{}}});T('PL: se l opposizione è in crescita i due terzi bastano',m&&m.kind==='confirmSnap',m&&m.kind);
 m=tryS('PL',()=>{S.lastRes={t:S.t-8,nat:{}};const o=['PIO','KW','KN','LS','ALT'];const tot=o.reduce((a,p)=>a+(S.seats[p]||0),0);o.forEach((p,k)=>S.seats[p]=Math.floor(tot/5)+(k<tot%5?1:0))});T('PL: senza i due terzi niente scioglimento',m&&m.kind==='msg'&&/due terzi/.test(m.tx),m&&(m.kind+' '+(m.tx||'')));
 m=tryS('UK',()=>{S.lastRes={t:S.t-1,nat:{}}});T('UK: il Primo Ministro può sempre chiedere',m&&m.kind==='confirmSnap',m&&m.kind)}
// tempo di calcolo della formazione (ms per chiamata a aiCoalition)
{let worst=0,wid='';for(const id of ['FR','NL','IE','BE','SE','PL','IT']){newGame(id,C[id].gov.pm,'now');const f=S.plist.filter(p=>!S.P[p].np&&!S.P[p].fixed).sort((a,b)=>(S.seats[b]||0)-(S.seats[a]||0))[0];const t0=Date.now();for(let i=0;i<3;i++)aiCoalition(f,[]);const ms=(Date.now()-t0)/3;if(ms>worst){worst=ms;wid=id}}
 T('aiCoalition sotto i 300 ms (peggiore '+wid+' '+Math.round(worst)+' ms)',worst<300,Math.round(worst))}
console.log('PASS',ok,'FAIL',ko);if(fail.length)console.log(JSON.stringify(fail,null,1));
`);
