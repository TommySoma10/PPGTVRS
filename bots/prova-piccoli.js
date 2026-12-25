/* v159: come ti presenti alle consultazioni, guida di compromesso, rischio di recessione, governi romeni. Uso: node bots/prova-piccoli.js index.html */
const path=require('path'),PZ=(process.argv.find(x=>/^PEZZO=/.test(x))||'').slice(6);
/* gli inviti si contano in quattro processi, 8 tentativi l'uno, e poi si sommano */
const inviti=PZ?null:Promise.all([1,2,3,4].map(i=>new Promise(r=>require('child_process').execFile(process.execPath,[__filename,process.argv[2],'PEZZO='+i],{maxBuffer:1e7},(e,o)=>r({e,o:String(o)})))));
require(path.join(__dirname,'..','th.js'))(path.resolve(process.argv[2]),`(()=>{let bad=0;const ok=(t,c,x)=>{if(!c)bad++;console.log((c?'ok ':'NO ')+t+(x!==undefined?' · '+x:''))};
const vote=(c,me,d)=>{newGame(c,me,'now');initPrel();S.diff=d||'norm';S.modal=null;S.queue=[];S.elecT=S.t;runElection();return S.screen==='results'&&S.seats[me]>0};
const small=c=>C[c].parties.filter(p=>!p.np&&!p.fixed&&p.tgt>=4&&p.tgt<=11).map(p=>p.id);
const CS=['IT','NL','AT','SE','DK','FI','PT','CZ','NO'],R={no:[0,0],att:[0,0],si:[0,0]};let crash=[];
CS.forEach(c=>small(c).slice(0,2).forEach(me=>['no','att','si'].forEach(m=>{for(let k=0;k<(${PZ?8:1});k++){try{if(!vote(c,me)||!DISP152.can())continue;act('disp152',m);const h=renderResults();if(k===0&&!h.includes('id="disp152"'))crash.push(c+' scheda assente');const u=S.unity;startFormation();R[m][1]++;const i=S.form&&S.form.invite;if(i){R[m][0]++;const p=PME137(i).p;if(!(p>=.01&&p<=.55))crash.push('probabilità '+p);renderFormation()}else if(m==='no'&&S.gov&&govRole(me)>0)crash.push(c+' '+me+' al governo da opposizione')}catch(e){crash.push(c+' '+me+' '+e.message)}}})));
ok('chi sceglie l’opposizione non riceve inviti',R.no[0]===0,R.no.join(' su '));
${PZ?"console.log('CONTI '+JSON.stringify([R,crash]));return;":''}
ok('nessun errore',!crash.length,crash.slice(0,4).join(' | '));
/* si salva e si ricarica con la scelta fatta */
{let done=0;for(let k=0;k<20&&!done;k++)if(vote('NL','CDV')&&DISP152.can()){act('disp152','no');S=JSON.parse(JSON.stringify(S));done=DISP152.v()==='no'?1:-1}ok('la scelta resta dopo il salvataggio',done===1)}
/* la scelta vale solo per quel voto */
{let v=0;for(let k=0;k<20&&!v;k++)if(vote('NL','CDV')&&DISP152.can()){act('disp152','no');S.lastRes={...S.lastRes,t:S.t+9};v=DISP152.v()===''?1:-1}ok('al voto dopo si sceglie di nuovo',v===1)}
/* Romania: i socialdemocratici non cedono quasi mai ai nazionalisti */
{let n=0,k=0;for(;k<40;k++){vote('RO','RSO');startFormation();if(S.gov&&S.gov.pm==='RAU'&&[...S.gov.cab,...S.gov.sup].includes('RPS')||S.gov&&S.gov.pm==='RPS'&&S.gov.cab.includes('RAU'))n++}ok('Romania: accordo tra socialdemocratici e nazionalisti raro',n<=8,n+' su '+k)}
/* recessioni */
{newGame('IT',C.IT.gov.pm,'now');const a=MONDO149.risk().p;E().pol+=4;const b=MONDO149.risk();ok('tassi alti alzano il rischio e il motivo si legge',b.p>a+.01&&/tassi/.test(b.L[0][2]),a.toFixed(3)+' → '+b.p.toFixed(3));ok('scheda del rischio in Economia',/id="rec149"/.test(ecoTab()));S.modal=null;MONDO149.casa();ok('recessione in casa: finestra e scheda',S.modal&&/recessione/.test(S.modal.t)&&/Recessione nel Paese/.test(ecoTab()))}
{let q=0,g=0;for(const c of ['IT','DE','UK','FR','ES','PL','NO','CZ','RO','JP','US','SE'])for(let i=0;i<24;i++){newGame(c,C[c].gov.pm,'now');S.elecT=S.t+99;for(let j=0;j<60;j++){S.modal=null;S.queue=[];econStep();S.t++;q++;if(E().g<0)g++}}ok('circa un trimestre su dieci in recessione',g/q>.065&&g/q<.13,(100*g/q).toFixed(1)+'%')}
console.log('FALLITE '+bad)})()`);
if(!PZ)inviti.then(L=>{const T={att:[0,0],si:[0,0],no:[0,0]};let rotti=0;L.forEach(({o})=>{const m=/CONTI (.*)/.exec(o);if(!m){rotti++;return}const [R,c]=JSON.parse(m[1]);if(c.length)rotti++;for(const k in T)T[k]=T[k].map((v,i)=>v+R[k][i])});
const buono=!rotti&&T.no[0]===0&&T.att[1]>400&&T.si[0]/T.si[1]>T.att[0]/T.att[1]+.05;console.log((buono?'ok ':'NO ')+'chi si dice pronto è invitato più spesso · aspetta '+T.att.join('/')+', pronto '+T.si.join('/')+', processi con errori '+rotti);console.log('FALLITE '+(buono?0:1))});
